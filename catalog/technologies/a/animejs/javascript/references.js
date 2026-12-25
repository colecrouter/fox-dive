// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/adapters/registry.js
 * @license MIT
 */
/** @line 121 */
(function resolveAdapterEntry(target, name) {
	if (!target) return null;
	const adapterCount = adapters.length;
	outer: for (let i = 0; i < adapterCount; i++) {
		const adapter = adapters[i];
		if (adapter.detect && !adapter.detect(target)) continue;
		const targetAdapters = adapter.targetAdapters;
		for (let j = 0, m = targetAdapters.length; j < m; j++) {
			const targetAdapter = targetAdapters[j];
			if (targetAdapter.detect(target)) {
				const entry = targetAdapter.props[name];
				if (entry && (!entry.gate || entry.gate(target))) return entry;
				break outer;
			}
		}
	}
	for (let i = 0; i < adapterCount; i++) {
		const adapter = adapters[i];
		if (adapter.detect && !adapter.detect(target)) continue;
		const resolvers = adapter.propertyResolvers;
		for (let j = 0, m = resolvers.length; j < m; j++) {
			const entry = resolvers[j](target, name);
			if (entry) return entry;
		}
	}
	return null;
});
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/animatable/animatable.js
 * @license MIT
 */
/** @line 31 */
({
	method(targets, parameters) {
		if (scope.current) scope.current.register(this);
		const beginHandler = () => {
			if (this.callbacks.completed) this.callbacks.reset();
			this.callbacks.play();
		};
		const pauseHandler = () => {
			if (this.callbacks.completed) return;
			let paused = true;
			for (let name in this.animations) {
				const anim = this.animations[name];
				if (!anim.paused && paused) {
					paused = false;
					break;
				}
			}
			if (paused) {
				this.callbacks.complete();
			}
		};
		const globalParams = {
			onBegin: beginHandler,
			onComplete: pauseHandler,
			onPause: pauseHandler,
		};
		const callbacksAnimationParams = { v: 1, autoplay: false };
		const properties = {};
		this.targets = [];
		this.animations = {};
		this.callbacks = null;
		if (isUnd(targets) || isUnd(parameters)) return;
		for (let propName in parameters) {
			const paramValue = parameters[propName];
			if (isKey(propName)) {
				properties[propName] = paramValue;
			} else if (stringStartsWith(propName, "on")) {
				callbacksAnimationParams[propName] = paramValue;
			} else {
				globalParams[propName] = paramValue;
			}
		}
		this.callbacks = new JSAnimation({ v: 0 }, callbacksAnimationParams);
		for (let propName in properties) {
			const propValue = properties[propName];
			const isObjValue = isObj(propValue);
			let propParams = {};
			let to = "+=0";
			if (isObjValue) {
				const unit = propValue.unit;
				if (isStr(unit)) to += unit;
			} else {
				propParams.duration = propValue;
			}
			propParams[propName] = isObjValue ? mergeObjects({ to }, propValue) : to;
			const animParams = mergeObjects(globalParams, propParams);
			animParams.composition = compositionTypes.replace;
			animParams.autoplay = false;
			const animation = (this.animations[propName] = new JSAnimation(
				targets,
				animParams,
				null,
				0,
				false,
			).init());
			if (!this.targets.length) this.targets.push(...animation.targets);
			this[propName] = (to2, duration, ease) => {
				const tween =
					/** @type {Tween} */
					animation._head;
				if (isUnd(to2) && tween) {
					const numbers = tween._numbers;
					if (numbers && numbers.length) {
						return numbers;
					} else {
						return tween._modifier(tween._number);
					}
				} else {
					forEachChildren(animation, (tween2) => {
						if (isArr(to2)) {
							for (
								let i = 0,
									l =
										/** @type {Array} */
										to2.length;
								i < l;
								i++
							) {
								if (!isUnd(tween2._numbers[i])) {
									tween2._fromNumbers[i] =
										/** @type {Number} */
										tween2._modifier(tween2._numbers[i]);
									tween2._toNumbers[i] = to2[i];
								}
							}
						} else {
							tween2._fromNumber = /** @type {Number} */ tween2._modifier(tween2._number);
							tween2._toNumber = /** @type {Number} */ to2;
						}
						if (!isUnd(ease)) tween2._ease = parseEase(ease);
						tween2._currentTime = 0;
					});
					if (!isUnd(duration)) animation.stretch(duration);
					animation.reset(true).resume();
					return this;
				}
			};
		}
	},
});
/** @line 31 */
({
	method(t, s) {
		xt.current && xt.current.register(this);
		let i = () => {
				(this.callbacks.completed && this.callbacks.reset(), this.callbacks.play());
			},
			r = () => {
				if (this.callbacks.completed) return;
				let l = !0;
				for (let c in this.animations)
					if (!this.animations[c].paused && l) {
						l = !1;
						break;
					}
				l && this.callbacks.complete();
			},
			o = { onBegin: i, onComplete: r, onPause: r },
			n = { v: 1, autoplay: !1 },
			a = {};
		if (((this.targets = []), (this.animations = {}), (this.callbacks = null), !(v(t) || v(s)))) {
			for (let l in s) {
				let c = s[l];
				Xe(l) ? (a[l] = c) : kt(l, "on") ? (n[l] = c) : (o[l] = c);
			}
			this.callbacks = new ce({ v: 0 }, n);
			for (let l in a) {
				let c = a[l],
					h = Ct(c),
					u = {},
					d = "+=0";
				if (h) {
					let f = c.unit;
					bt(f) && (d += f);
				} else u.duration = c;
				u[l] = h ? se({ to: d }, c) : d;
				let m = se(o, u);
				((m.composition = tt.replace), (m.autoplay = !1));
				let p = (this.animations[l] = new ce(t, m, null, 0, !1).init());
				(this.targets.length || this.targets.push(...p.targets),
					(this[l] = (f, g, T) => {
						let b = p._head;
						if (v(f) && b) {
							let w = b._numbers;
							return w && w.length ? w : b._modifier(b._number);
						} else
							return (
								rt(p, (w) => {
									if (Nt(f))
										for (let x = 0, N = f.length; x < N; x++)
											v(w._numbers[x]) ||
												((w._fromNumbers[x] = w._modifier(w._numbers[x])),
												(w._toNumbers[x] = f[x]));
									else ((w._fromNumber = w._modifier(w._number)), (w._toNumber = f));
									(v(T) || (w._ease = ie(T)), (w._currentTime = 0));
								}),
								v(g) || p.stretch(g),
								p.reset(!0).resume(),
								this
							);
					}));
			}
		}
	},
});
/** @line 37 */
() => {
	if (this.callbacks.completed) return;
	let paused = true;
	for (let name in this.animations) {
		const anim = this.animations[name];
		if (!anim.paused && paused) {
			paused = false;
			break;
		}
	}
	if (paused) {
		this.callbacks.complete();
	}
};
/** @line 37 */
() => {
	if (this.callbacks.completed) return;
	let l = !0;
	for (let c in this.animations)
		if (!this.animations[c].paused && l) {
			l = !1;
			break;
		}
	l && this.callbacks.complete();
};
/** @line 96 */
(to2, duration, ease) => {
	const tween =
		/** @type {Tween} */
		animation._head;
	if (isUnd(to2) && tween) {
		const numbers = tween._numbers;
		if (numbers && numbers.length) {
			return numbers;
		} else {
			return tween._modifier(tween._number);
		}
	} else {
		forEachChildren(animation, (tween2) => {
			if (isArr(to2)) {
				for (
					let i = 0,
						l =
							/** @type {Array} */
							to2.length;
					i < l;
					i++
				) {
					if (!isUnd(tween2._numbers[i])) {
						tween2._fromNumbers[i] = /** @type {Number} */ tween2._modifier(tween2._numbers[i]);
						tween2._toNumbers[i] = to2[i];
					}
				}
			} else {
				tween2._fromNumber = /** @type {Number} */ tween2._modifier(tween2._number);
				tween2._toNumber = /** @type {Number} */ to2;
			}
			if (!isUnd(ease)) tween2._ease = parseEase(ease);
			tween2._currentTime = 0;
		});
		if (!isUnd(duration)) animation.stretch(duration);
		animation.reset(true).resume();
		return this;
	}
};
/** @line 96 */
(f, g, T) => {
	let b = p._head;
	if (v(f) && b) {
		let w = b._numbers;
		return w && w.length ? w : b._modifier(b._number);
	} else
		return (
			rt(p, (w) => {
				if (Nt(f))
					for (let x = 0, N = f.length; x < N; x++)
						v(w._numbers[x]) ||
							((w._fromNumbers[x] = w._modifier(w._numbers[x])), (w._toNumbers[x] = f[x]));
				else ((w._fromNumber = w._modifier(w._number)), (w._toNumber = f));
				(v(T) || (w._ease = ie(T)), (w._currentTime = 0));
			}),
			v(g) || p.stretch(g),
			p.reset(!0).resume(),
			this
		);
};
/** @line 96 */
(e, t, i) => {
	let s = h._head;
	if (!W(e) || !s)
		return (
			eL(h, (t) => {
				if (F(e))
					for (let i = 0, s = e.length; i < s; i++)
						W(t._numbers[i]) ||
							((t._fromNumbers[i] = t._modifier(t._numbers[i])), (t._toNumbers[i] = e[i]));
				else ((t._fromNumber = t._modifier(t._number)), (t._toNumber = e));
				(W(i) || (t._ease = tZ(i)), (t._currentTime = 0));
			}),
			W(t) || h.stretch(t),
			h.reset(!0).resume(),
			this
		);
	{
		let e = s._numbers;
		return e && e.length ? e : s._modifier(s._number);
	}
};
/** @line 106 */
(tween2) => {
	if (isArr(to2)) {
		for (
			let i = 0,
				l =
					/** @type {Array} */
					to2.length;
			i < l;
			i++
		) {
			if (!isUnd(tween2._numbers[i])) {
				tween2._fromNumbers[i] = /** @type {Number} */ tween2._modifier(tween2._numbers[i]);
				tween2._toNumbers[i] = to2[i];
			}
		}
	} else {
		tween2._fromNumber = /** @type {Number} */ tween2._modifier(tween2._number);
		tween2._toNumber = /** @type {Number} */ to2;
	}
	if (!isUnd(ease)) tween2._ease = parseEase(ease);
	tween2._currentTime = 0;
};
/** @line 106 */
(w) => {
	if (Nt(f))
		for (let x = 0, N = f.length; x < N; x++)
			v(w._numbers[x]) ||
				((w._fromNumbers[x] = w._modifier(w._numbers[x])), (w._toNumbers[x] = f[x]));
	else ((w._fromNumber = w._modifier(w._number)), (w._toNumber = f));
	(v(T) || (w._ease = ie(T)), (w._currentTime = 0));
};
/** @line 129 */
({
	method() {
		for (let propName in this.animations) {
			this[propName] = noop;
			this.animations[propName].revert();
		}
		this.animations = {};
		this.targets.length = 0;
		if (this.callbacks) this.callbacks.revert();
		return this;
	},
});
/** @line 129 */
({
	method() {
		for (let t in this.animations) ((this[t] = V), this.animations[t].revert());
		return (
			(this.animations = {}),
			(this.targets.length = 0),
			this.callbacks && this.callbacks.revert(),
			this
		);
	},
});
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/animation/additive.js
 * @license MIT
 */
/** @line 39 */
() => {
	const animation = additive.animation;
	for (let lookupTween = animation._head; lookupTween; lookupTween = lookupTween._next) {
		const valueType = lookupTween._valueType;
		const additiveValues =
			valueType === valueTypes.COMPLEX || valueType === valueTypes.COLOR
				? lookupTween._toNumbers
				: null;
		if (additiveValues) {
			const fromNumbers = lookupTween._fromNumbers;
			for (let i = 0, l = additiveValues.length; i < l; i++) additiveValues[i] = fromNumbers[i];
		}
		let additiveValue = lookupTween._fromNumber;
		for (let tween = lookupTween._prevSibling; tween; tween = tween._prevSibling) {
			if (additiveValues) {
				for (let i = 0, l = tween._numbers.length; i < l; i++)
					additiveValues[i] += tween._numbers[i];
			} else {
				additiveValue += tween._number;
			}
		}
		lookupTween._toNumber = additiveValue;
	}
	render(animation, 1, 1, 0, tickModes.FORCE);
};
/** @line 39 */
() => {
	let e = Be.animation;
	for (let t = e._head; t; t = t._next) {
		let s = t._valueType,
			i = s === dt.COMPLEX || s === dt.COLOR ? t._toNumbers : null;
		if (i) {
			let o = t._fromNumbers;
			for (let n = 0, a = i.length; n < a; n++) i[n] = o[n];
		}
		let r = t._fromNumber;
		for (let o = t._prevSibling; o; o = o._prevSibling)
			if (i) for (let n = 0, a = o._numbers.length; n < a; n++) i[n] += o._numbers[n];
			else r += o._number;
		t._toNumber = r;
	}
	je(e, 1, 1, 0, Ot.FORCE);
};
/** @line 65 */
(tween) => {
	let properties = additiveLookups.get(tween.target);
	if (!properties) {
		properties = {};
		additiveLookups.set(tween.target, properties);
	}
	if (!additive.animation)
		additive.animation = {
			_duration: minValue,
			_offset: 0,
			_delay: 0,
			_head: null,
			_tail: null,
			// Blend tweens need the general loop and a progress per tween, so both render shortcuts stay off.
			_hasSharedProgress: false,
			_hasSimpleTweens: false,
		};
	const animation = additive.animation;
	let lookupTween = properties[tween.property];
	if (!lookupTween) {
		lookupTween = { ...tween };
		lookupTween._composition = compositionTypes.replace;
		lookupTween._updateDuration = minValue;
		lookupTween._startTime = 0;
		lookupTween._numbers = cloneArray(tween._fromNumbers);
		lookupTween._number = 0;
		lookupTween._next = null;
		lookupTween._prev = null;
		properties[tween.property] = lookupTween;
		addChild(animation, lookupTween);
	}
	const toNumber = tween._toNumber;
	tween._fromNumber = lookupTween._fromNumber - toNumber;
	tween._toNumber = 0;
	tween._numbers = cloneArray(tween._fromNumbers);
	tween._number = 0;
	lookupTween._fromNumber = toNumber;
	if (tween._toNumbers.length) {
		const toNumbers = cloneArray(tween._toNumbers);
		toNumbers.forEach((value, i) => {
			tween._fromNumbers[i] = lookupTween._fromNumbers[i] - value;
			tween._toNumbers[i] = 0;
		});
		lookupTween._fromNumbers = toNumbers;
		lookupTween._toNumbers = cloneArray(toNumbers);
	}
	tween._prevSibling = lookupTween._prevSibling;
	lookupTween._prevSibling = tween;
	additive.update = updateAdditive;
};
/** @line 65 */
(e) => {
	let t = Hi.get(e.target);
	(t || ((t = {}), Hi.set(e.target, t)),
		Be.animation ||
			(Be.animation = {
				_duration: W,
				_offset: 0,
				_delay: 0,
				_head: null,
				_tail: null,
				_hasSharedProgress: !1,
				_hasSimpleTweens: !1,
			}));
	let s = Be.animation,
		i = t[e.property];
	i ||
		((i = { ...e }),
		(i._composition = tt.replace),
		(i._updateDuration = W),
		(i._startTime = 0),
		(i._numbers = Xt(e._fromNumbers)),
		(i._number = 0),
		(i._next = null),
		(i._prev = null),
		(t[e.property] = i),
		le(s, i));
	let r = e._toNumber;
	if (
		((e._fromNumber = i._fromNumber - r),
		(e._toNumber = 0),
		(e._numbers = Xt(e._fromNumbers)),
		(e._number = 0),
		(i._fromNumber = r),
		e._toNumbers.length)
	) {
		let o = Xt(e._toNumbers);
		(o.forEach((n, a) => {
			((e._fromNumbers[a] = i._fromNumbers[a] - n), (e._toNumbers[a] = 0));
		}),
			(i._fromNumbers = o),
			(i._toNumbers = Xt(o)));
	}
	((e._prevSibling = i._prevSibling), (i._prevSibling = e), (Be.update = fa));
};
/** @line 125 */
(tween) => {
	const properties = additiveLookups.get(tween.target);
	const lookupTween = properties && properties[tween.property];
	let linkingTween = lookupTween;
	while (linkingTween && linkingTween._prevSibling !== tween)
		linkingTween = linkingTween._prevSibling;
	if (!linkingTween) return;
	linkingTween._prevSibling = tween._prevSibling;
	tween._prevSibling = null;
	if (!lookupTween._prevSibling) {
		removeChild(additive.animation, lookupTween);
		delete properties[tween.property];
		if (!Object.keys(properties).length) additiveLookups.delete(tween.target);
		if (!additive.animation._head) additive.update = noop;
	}
};
/** @line 125 */
(e) => {
	let t = Hi.get(e.target),
		s = t && t[e.property],
		i = s;
	for (; i && i._prevSibling !== e;) i = i._prevSibling;
	i &&
		((i._prevSibling = e._prevSibling),
		(e._prevSibling = null),
		s._prevSibling ||
			(he(Be.animation, s),
			delete t[e.property],
			Object.keys(t).length || Hi.delete(e.target),
			Be.animation._head || (Be.update = V)));
};
/** @line 125 */
(e) => {
	let t = tp.get(e.target),
		i = t && t[e.property],
		s = i;
	for (; s && s._prevSibling !== e;) s = s._prevSibling;
	s &&
		((s._prevSibling = e._prevSibling),
		(e._prevSibling = null),
		!i._prevSibling &&
			(eB(tc.animation, i),
			delete t[e.property],
			Object.keys(t).length || tp.delete(e.target),
			tc.animation._head || (tc.update = b)));
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/animation/animation.js
 * @license MIT
 */
/** @line 75 */
(duration, index, length) => {
	const part = duration / length;
	return index < length - 1 ? part : duration - (length - 1) * fromMs(toMs(part));
};
/** @line 85 */
(keyframes, parameters) => {
	const properties = {};
	if (isArr(keyframes)) {
		const frames =
			/** @type {DurationKeyframes} */
			keyframes;
		for (let i = 0, l = frames.length; i < l; i++) {
			const frame = frames[i];
			for (let name in frame) {
				if (isKey(name)) properties[name] = null;
			}
		}
		for (let propName in properties) {
			const propArray = frames.map((key) => {
				const newKey = {};
				for (let p in key) {
					const keyValue =
						/** @type {TweenPropValue} */
						key[p];
					if (isKey(p)) {
						if (p === propName) {
							newKey.to = keyValue;
						}
					} else {
						newKey[p] = keyValue;
					}
				}
				return newKey;
			});
			properties[propName] = /** @type {ArraySyntaxValue} */ propArray;
		}
	} else {
		const totalDuration =
			/** @type {Number} */
			setValue(parameters.duration, globals.defaults.duration);
		const keys = Object.keys(keyframes)
			.map((key) => {
				return { o: parseFloat(key) / 100, p: keyframes[key] };
			})
			.sort((a, b) => a.o - b.o);
		keys.forEach((key) => {
			const offset = key.o;
			const prop = key.p;
			for (let name in prop) {
				if (isKey(name)) {
					let propArray =
						/** @type {Array} */
						properties[name];
					if (!propArray) propArray = properties[name] = [];
					const duration = fromMs(toMs(offset * totalDuration));
					const length = propArray.length;
					const keyObj = { to: prop[name] };
					let durProgress = 0;
					for (let i = 0; i < length; i++) {
						durProgress += propArray[i].duration;
					}
					if (length === 1) {
						keyObj.from = propArray[0].to;
					}
					if (prop.ease) {
						keyObj.ease = prop.ease;
					}
					keyObj.duration = duration - durProgress;
					propArray.push(keyObj);
				}
			}
		});
		for (let name in properties) {
			const propArray =
				/** @type {Array} */
				properties[name];
			let prevEase;
			for (let i = 0, l = propArray.length; i < l; i++) {
				const prop = propArray[i];
				const currentEase = prop.ease;
				prop.ease = prevEase ? prevEase : void 0;
				prevEase = currentEase;
			}
			if (!propArray[0].duration) {
				propArray.shift();
			}
		}
	}
	return properties;
};
/** @line 85 */
(e, t) => {
	let s = {};
	if (Nt(e)) {
		let i = e;
		for (let r = 0, o = i.length; r < o; r++) {
			let n = i[r];
			for (let a in n) Xe(a) && (s[a] = null);
		}
		for (let r in s) {
			let o = i.map((n) => {
				let a = {};
				for (let l in n) {
					let c = n[l];
					Xe(l) ? l === r && (a.to = c) : (a[l] = c);
				}
				return a;
			});
			s[r] = o;
		}
	} else {
		let i = C(t.duration, O.defaults.duration);
		Object.keys(e)
			.map((o) => ({ o: parseFloat(o) / 100, p: e[o] }))
			.sort((o, n) => o.o - n.o)
			.forEach((o) => {
				let n = o.o,
					a = o.p;
				for (let l in a)
					if (Xe(l)) {
						let c = s[l];
						c || (c = s[l] = []);
						let h = ct(ht(n * i)),
							u = c.length,
							d = { to: a[l] },
							m = 0;
						for (let p = 0; p < u; p++) m += c[p].duration;
						(u === 1 && (d.from = c[0].to),
							a.ease && (d.ease = a.ease),
							(d.duration = h - m),
							c.push(d));
					}
			});
		for (let o in s) {
			let n = s[o],
				a;
			for (let l = 0, c = n.length; l < c; l++) {
				let h = n[l],
					u = h.ease;
				((h.ease = a || void 0), (a = u));
			}
			n[0].duration || n.shift();
		}
	}
	return s;
};
/** @line 85 */
(e, t) => {
	let i = {};
	if (F(e)) {
		for (let t = 0, s = e.length; t < s; t++) {
			let s = e[t];
			for (let e in s) ee(e) && (i[e] = null);
		}
		for (let t in i) {
			let s = e.map((e) => {
				let i = {};
				for (let s in e) {
					let r = e[s];
					ee(s) ? s === t && (i.to = r) : (i[s] = r);
				}
				return i;
			});
			i[t] = s;
		}
	} else {
		let s = eJ(t.duration, L.defaults.duration);
		for (let t in (Object.keys(e)
			.map((t) => ({ o: parseFloat(t) / 100, p: e[t] }))
			.sort((e, t) => e.o - t.o)
			.forEach((e) => {
				let t = e.o,
					r = e.p;
				for (let e in r)
					if (ee(e)) {
						let n = i[e];
						n || (n = i[e] = []);
						let a = eC(e$(t * s)),
							l = n.length,
							o = { to: r[e] },
							h = 0;
						for (let e = 0; e < l; e++) h += n[e].duration;
						(1 === l && (o.from = n[0].to),
							r.ease && (o.ease = r.ease),
							(o.duration = a - h),
							n.push(o));
					}
			}),
		i)) {
			let e,
				s = i[t];
			for (let t = 0, i = s.length; t < i; t++) {
				let i = s[t],
					r = i.ease;
				((i.ease = e || void 0), (e = r));
			}
			s[0].duration || s.shift();
		}
	}
	return i;
};
/** @line 98 */
(key) => {
	const newKey = {};
	for (let p in key) {
		const keyValue =
			/** @type {TweenPropValue} */
			key[p];
		if (isKey(p)) {
			if (p === propName) {
				newKey.to = keyValue;
			}
		} else {
			newKey[p] = keyValue;
		}
	}
	return newKey;
};
/** @line 98 */
(n) => {
	let a = {};
	for (let l in n) {
		let c = n[l];
		Xe(l) ? l === r && (a.to = c) : (a[l] = c);
	}
	return a;
};
/** @line 121 */
(key) => {
	const offset = key.o;
	const prop = key.p;
	for (let name in prop) {
		if (isKey(name)) {
			let propArray =
				/** @type {Array} */
				properties[name];
			if (!propArray) propArray = properties[name] = [];
			const duration = fromMs(toMs(offset * totalDuration));
			const length = propArray.length;
			const keyObj = { to: prop[name] };
			let durProgress = 0;
			for (let i = 0; i < length; i++) {
				durProgress += propArray[i].duration;
			}
			if (length === 1) {
				keyObj.from = propArray[0].to;
			}
			if (prop.ease) {
				keyObj.ease = prop.ease;
			}
			keyObj.duration = duration - durProgress;
			propArray.push(keyObj);
		}
	}
};
/** @line 121 */
(o) => {
	let n = o.o,
		a = o.p;
	for (let l in a)
		if (Xe(l)) {
			let c = s[l];
			c || (c = s[l] = []);
			let h = ct(ht(n * i)),
				u = c.length,
				d = { to: a[l] },
				m = 0;
			for (let p = 0; p < u; p++) m += c[p].duration;
			(u === 1 && (d.from = c[0].to), a.ease && (d.ease = a.ease), (d.duration = h - m), c.push(d));
		}
};
/** @line 121 */
(e) => {
	let t = e.o,
		r = e.p;
	for (let e in r)
		if (ee(e)) {
			let n = i[e];
			n || (n = i[e] = []);
			let a = eC(e$(t * s)),
				l = n.length,
				o = { to: r[e] },
				h = 0;
			for (let e = 0; e < l; e++) h += n[e].duration;
			(1 === l && (o.from = n[0].to), r.ease && (o.ease = r.ease), (o.duration = a - h), n.push(o));
		}
};
/** @line 178 */
(animation, iterationDuration) => {
	const head = animation._head;
	let shared = !!(head && head._next && head._ease !== none);
	let simple = !!head;
	let previous = null;
	let tween = head;
	while (tween) {
		const duration = iterationDuration - tween._startTime;
		if (
			tween._changeDuration === tween._updateDuration &&
			abs(duration - tween._updateDuration) <= minValue
		)
			tween._changeDuration = tween._updateDuration = duration;
		if (
			shared &&
			(tween._ease !== head._ease ||
				tween._startTime !== head._startTime ||
				tween._updateDuration !== head._updateDuration)
		)
			shared = false;
		if (
			simple &&
			(tween._valueType !== valueTypes.NUMBER ||
				tween._tweenType !== tweenTypes.OBJECT ||
				tween._composition === compositionTypes.blend ||
				tween._isOverridden ||
				(previous && previous.target === tween.target && previous.property === tween.property))
		)
			simple = false;
		previous = tween;
		tween = tween._next;
	}
	animation._hasSharedProgress = shared;
	animation._hasSimpleTweens = simple;
};
/** @line 178 */
(e, t) => {
	let s = e._head,
		i = !!(s && s._next && s._ease !== Jt),
		r = !!s,
		o = null,
		n = s;
	for (; n;) {
		let a = t - n._startTime;
		(n._changeDuration === n._updateDuration &&
			Pt(a - n._updateDuration) <= W &&
			(n._changeDuration = n._updateDuration = a),
			i &&
				(n._ease !== s._ease ||
					n._startTime !== s._startTime ||
					n._updateDuration !== s._updateDuration) &&
				(i = !1),
			r &&
				(n._valueType !== dt.NUMBER ||
					n._tweenType !== Et.OBJECT ||
					n._composition === tt.blend ||
					n._isOverridden ||
					(o && o.target === n.target && o.property === n.property)) &&
				(r = !1),
			(o = n),
			(n = n._next));
	}
	((e._hasSharedProgress = i), (e._hasSimpleTweens = r));
};
/** @line 217 */
(animation, duration) => {
	const timeScale = stretchTimer(animation, duration);
	if (!isUnd(timeScale))
		forEachChildren(animation, (tween) => {
			const startTime = roundTime(tween._startTime * timeScale);
			tween._updateDuration =
				roundTime((tween._startTime + tween._updateDuration) * timeScale) - startTime || minValue;
			tween._changeDuration =
				roundTime((tween._startTime + tween._changeDuration) * timeScale) - startTime || minValue;
			tween._currentTime *= timeScale;
			tween._startTime = startTime;
			tween._keyStart = roundTime(tween._keyStart * timeScale);
			tween._keyEnd = roundTime(tween._keyEnd * timeScale);
		});
	return timeScale;
};
/** @line 217 */
(e, t) => {
	let s = Gs(e, t);
	return (
		v(s) ||
			rt(e, (i) => {
				let r = ae(i._startTime * s);
				((i._updateDuration = ae((i._startTime + i._updateDuration) * s) - r || W),
					(i._changeDuration = ae((i._startTime + i._changeDuration) * s) - r || W),
					(i._currentTime *= s),
					(i._startTime = r),
					(i._keyStart = ae(i._keyStart * s)),
					(i._keyEnd = ae(i._keyEnd * s)));
			}),
		s
	);
};
/** @line 219 */
(tween) => {
	const startTime = roundTime(tween._startTime * timeScale);
	tween._updateDuration =
		roundTime((tween._startTime + tween._updateDuration) * timeScale) - startTime || minValue;
	tween._changeDuration =
		roundTime((tween._startTime + tween._changeDuration) * timeScale) - startTime || minValue;
	tween._currentTime *= timeScale;
	tween._startTime = startTime;
	tween._keyStart = roundTime(tween._keyStart * timeScale);
	tween._keyEnd = roundTime(tween._keyEnd * timeScale);
};
/** @line 219 */
(i) => {
	let r = ae(i._startTime * s);
	((i._updateDuration = ae((i._startTime + i._updateDuration) * s) - r || W),
		(i._changeDuration = ae((i._startTime + i._changeDuration) * s) - r || W),
		(i._currentTime *= s),
		(i._startTime = r),
		(i._keyStart = ae(i._keyStart * s)),
		(i._keyEnd = ae(i._keyEnd * s)));
};
/** @line 237 */
(animation) => {
	forEachChildren(animation, (tween) => {
		const toFunc = tween._toFunc;
		const fromFunc = tween._fromFunc;
		const hasFromFunc = fromFunc && fromFunc !== noop && fromFunc !== toFunc;
		if (toFunc || hasFromFunc) {
			tween._currentTime = NaN;
			setFromValue(
				tween,
				hasFromFunc
					? fromFunc()
					: getOriginalAnimatableValue(tween.target, tween.property, tween._tweenType),
			);
			if (toFunc) {
				const computedToValue = toFunc();
				const toValue =
					isObj(computedToValue) && !isUnd(computedToValue.to)
						? computedToValue.to
						: computedToValue;
				if (isArr(toValue)) {
					const { t, n: n2, u, o: o2, d: d2 } = decomposeRawValue(toValue[0]);
					let number = n2;
					if (u !== tween._unit && tween.target[isDomSymbol]) {
						number = convertValueUnit(
							/** @type {DOMTarget} */
							tween.target,
							n2,
							u,
							tween._unit,
							t,
							true,
						);
					}
					tween._fromNumbers = cloneArray(d2);
					tween._fromNumber = o2 ? getRelativeValue(tween._fromNumber, number, o2) : number;
					decomposeRawValue(toValue[1]);
				} else {
					decomposeRawValue(toValue);
				}
				const { d, s, o, n } = decomposedOriginalValue;
				tween._toNumbers = cloneArray(d);
				tween._strings = cloneArray(s);
				tween._toNumber = o ? getRelativeValue(tween._fromNumber, n, o) : n;
				if (fromFunc === toFunc) {
					tween._fromNumber = tween._toNumber;
					tween._fromNumbers = cloneArray(tween._toNumbers);
				}
			}
		}
	});
	if (animation._duration === minValue && !(animation.parent && animation._currentTime < 0))
		animation.reset(true).resume();
};
/** @line 237 */
(e) => {
	(rt(e, (t) => {
		let s = t._toFunc,
			i = t._fromFunc,
			r = i && i !== V && i !== s;
		if (
			(s || r) &&
			((t._currentTime = NaN), zi(t, r ? i() : Ie(t.target, t.property, t._tweenType)), s)
		) {
			let o = s(),
				n = Ct(o) && !v(o.to) ? o.to : o;
			if (Nt(n)) {
				let { t: u, n: d, u: m, o: p, d: f } = Ut(n[0]),
					g = d;
				(m !== t._unit && t.target[ye] && (g = Fe(t.target, d, m, t._unit, u, !0)),
					(t._fromNumbers = Xt(f)),
					(t._fromNumber = p ? ve(t._fromNumber, g, p) : g),
					Ut(n[1]));
			} else Ut(n);
			let { d: a, s: l, o: c, n: h } = Yt;
			((t._toNumbers = Xt(a)),
				(t._strings = Xt(l)),
				(t._toNumber = c ? ve(t._fromNumber, h, c) : h),
				i === s && ((t._fromNumber = t._toNumber), (t._fromNumbers = Xt(t._toNumbers))));
		}
	}),
		e._duration === W && !(e.parent && e._currentTime < 0) && e.reset(!0).resume());
};
/** @line 238 */
(tween) => {
	const toFunc = tween._toFunc;
	const fromFunc = tween._fromFunc;
	const hasFromFunc = fromFunc && fromFunc !== noop && fromFunc !== toFunc;
	if (toFunc || hasFromFunc) {
		tween._currentTime = NaN;
		setFromValue(
			tween,
			hasFromFunc
				? fromFunc()
				: getOriginalAnimatableValue(tween.target, tween.property, tween._tweenType),
		);
		if (toFunc) {
			const computedToValue = toFunc();
			const toValue =
				isObj(computedToValue) && !isUnd(computedToValue.to) ? computedToValue.to : computedToValue;
			if (isArr(toValue)) {
				const { t, n: n2, u, o: o2, d: d2 } = decomposeRawValue(toValue[0]);
				let number = n2;
				if (u !== tween._unit && tween.target[isDomSymbol]) {
					number = convertValueUnit(
						/** @type {DOMTarget} */
						tween.target,
						n2,
						u,
						tween._unit,
						t,
						true,
					);
				}
				tween._fromNumbers = cloneArray(d2);
				tween._fromNumber = o2 ? getRelativeValue(tween._fromNumber, number, o2) : number;
				decomposeRawValue(toValue[1]);
			} else {
				decomposeRawValue(toValue);
			}
			const { d, s, o, n } = decomposedOriginalValue;
			tween._toNumbers = cloneArray(d);
			tween._strings = cloneArray(s);
			tween._toNumber = o ? getRelativeValue(tween._fromNumber, n, o) : n;
			if (fromFunc === toFunc) {
				tween._fromNumber = tween._toNumber;
				tween._fromNumbers = cloneArray(tween._toNumbers);
			}
		}
	}
};
/** @line 238 */
(t) => {
	let s = t._toFunc,
		i = t._fromFunc,
		r = i && i !== V && i !== s;
	if (
		(s || r) &&
		((t._currentTime = NaN), zi(t, r ? i() : Ie(t.target, t.property, t._tweenType)), s)
	) {
		let o = s(),
			n = Ct(o) && !v(o.to) ? o.to : o;
		if (Nt(n)) {
			let { t: u, n: d, u: m, o: p, d: f } = Ut(n[0]),
				g = d;
			(m !== t._unit && t.target[ye] && (g = Fe(t.target, d, m, t._unit, u, !0)),
				(t._fromNumbers = Xt(f)),
				(t._fromNumber = p ? ve(t._fromNumber, g, p) : g),
				Ut(n[1]));
		} else Ut(n);
		let { d: a, s: l, o: c, n: h } = Yt;
		((t._toNumbers = Xt(a)),
			(t._strings = Xt(l)),
			(t._toNumber = c ? ve(t._fromNumber, h, c) : h),
			i === s && ((t._fromNumber = t._toNumber), (t._fromNumbers = Xt(t._toNumbers))));
	}
};
/** @line 238 */
(e) => {
	let t = e._toFunc,
		i = e._fromFunc,
		s = i && i !== b && i !== t;
	if (
		(t || s) &&
		((e._currentTime = 0 / 0), e4(e, s ? i() : e3(e.target, e.property, e._tweenType)), t)
	) {
		let s = t(),
			r = X(s) && !W(s.to) ? s.to : s;
		if (F(r)) {
			let { t, n: i, u: s, o: n, d: a } = e7(r[0]),
				l = i;
			(s !== e._unit && e.target[o] && (l = eG(e.target, i, s, e._unit, t, !0)),
				(e._fromNumbers = eE(a)),
				(e._fromNumber = n ? e5(e._fromNumber, l, n) : l),
				e7(r[1]));
		} else e7(r);
		let { d: n, s: a, o: l, n: h } = eQ;
		((e._toNumbers = eE(n)),
			(e._strings = eE(a)),
			(e._toNumber = l ? e5(e._fromNumber, h, l) : h),
			i === t && ((e._fromNumber = e._toNumber), (e._fromNumbers = eE(e._toNumbers))));
	}
};
/** @line 291 */
(class extends Object {
	constructor(targets, parameters, parent, parentPosition, fastSet = false, index = 0, allTargets) {
		super(
			/** @type {TimerParams & AnimationParams} */
			parameters,
			parent,
			parentPosition,
		);
		this._head;
		this._tail;
		this._hasSharedProgress = false;
		this._hasSimpleTweens = false;
		++JSAnimationId;
		const parsedTargets = registerTargets(targets);
		const targetsLength = parsedTargets.length;
		const kfParams =
			/** @type {AnimationParams} */
			parameters.keyframes;
		const params =
			/** @type {AnimationParams} */
			kfParams
				? mergeObjects(
						generateKeyframes(
							/** @type {DurationKeyframes} */
							kfParams,
							parameters,
						),
						parameters,
					)
				: parameters;
		const { id, delay, duration, ease, playbackEase, modifier, composition, onRender } = params;
		const animDefaults = parent ? parent.defaults : globals.defaults;
		const animEase = setValue(ease, animDefaults.ease);
		const animPlaybackEase = setValue(playbackEase, animDefaults.playbackEase);
		const parsedAnimPlaybackEase = animPlaybackEase ? parseEase(animPlaybackEase) : null;
		this._ease = parsedAnimPlaybackEase;
		const hasSpring = !isUnd(
			/** @type {Spring} */
			animEase.ease,
		);
		const tEasing = hasSpring
			? /** @type {Spring} */
				animEase.ease
			: setValue(ease, parsedAnimPlaybackEase ? "linear" : animDefaults.ease);
		const tDuration = hasSpring
			? /** @type {Spring} */
				animEase.settlingDuration
			: setValue(duration, animDefaults.duration);
		const tDelay = setValue(delay, animDefaults.delay);
		const tModifier = modifier || animDefaults.modifier;
		const tComposition =
			isUnd(composition) && targetsLength >= K
				? compositionTypes.none
				: !isUnd(composition)
					? composition
					: animDefaults.composition;
		if (hasSpring) animEase.parent = this;
		const animationMuted = this.muted;
		let iterationDuration = NaN;
		let iterationDelay = NaN;
		let shouldTriggerRender = 0;
		const tl = allTargets || parsedTargets;
		for (let targetIndex = 0; targetIndex < targetsLength; targetIndex++) {
			const target = parsedTargets[targetIndex];
			const ti = index || targetIndex;
			for (let p in params) {
				if (isKey(p)) {
					const tweenType = getTweenType(target, p);
					const adapterProp = resolveAdapterEntry(target, p);
					const propName = sanitizePropertyName(p, target, tweenType);
					const propValue =
						/** @type {TweenPropValue} */
						params[p];
					const isPropValueArray = isArr(propValue);
					let keyframes = null;
					let firstFromValue;
					let firstToValue;
					let hasFirstFrameValues = false;
					const isSetValue = fastSet && !isPropValueArray && !isObj(propValue);
					if (isSetValue) {
						firstFromValue = firstToValue = propValue;
						hasFirstFrameValues = true;
					}
					if (isPropValueArray) {
						const arrayLength =
							/** @type {Array} */
							propValue.length;
						const isNotObjectValue = !isObj(propValue[0]);
						if (arrayLength > 2 && isNotObjectValue) {
							keyframes = [];
							propValue.forEach((v, i) => {
								if (!i) {
									firstFromValue = v;
								} else if (i === 1) {
									firstToValue = v;
									hasFirstFrameValues = true;
									keyframes.push(v);
								} else {
									keyframes.push(v);
								}
							});
						} else if (arrayLength !== 2 || !isNotObjectValue) {
							keyframes = /** @type {Array.<TweenPropValue>} */ propValue;
						}
					}
					let prevTween = null;
					let prevKeyTween = null;
					let lastTweenChangeEndTime = 0;
					let tweenIndex = 0;
					let firstTween = null;
					for (let l = keyframes ? keyframes.length : 1; tweenIndex < l; tweenIndex++) {
						const keyframe = keyframes ? keyframes[tweenIndex] : propValue;
						const isFirstFrameValues = !tweenIndex && hasFirstFrameValues;
						let key =
							!isFirstFrameValues && isObj(keyframe)
								? /** @type {TweenParamsOptions & TweenValues} */
									keyframe
								: null;
						const computedComposition = getFunctionValue(
							setValue(key?.composition, tComposition),
							target,
							ti,
							tl,
							null,
						);
						let tweenComposition = isNum(computedComposition)
							? computedComposition
							: compositionNames[computedComposition];
						const tweenMuted = animationMuted || !!key?.muted;
						if (tweenMuted) tweenComposition = compositionTypes.none;
						const tailTween =
							tweenComposition !== compositionTypes.none
								? getReplaceLookups(target)[propName]
								: null;
						const prevSiblingTween =
							parent && tailTween && tailTween.parent.parent === parent ? tailTween : prevTween;
						const isSampled = prevSiblingTween && prevSiblingTween.parent !== this;
						let sampledTime = isSampled
							? parent.sampleAtCut(prevSiblingTween, this, lastTweenChangeEndTime)
							: NaN;
						let tweenDelay = toMs(
							getFunctionValue(
								setValue(key?.delay, !tweenIndex ? tDelay : 0),
								target,
								ti,
								tl,
								prevSiblingTween,
							),
						);
						if (isSampled)
							sampledTime = parent.sampleAtCut(
								prevSiblingTween,
								this,
								lastTweenChangeEndTime + tweenDelay,
								sampledTime,
							);
						const rawToValue = isFirstFrameValues ? firstToValue : key ? key.to : keyframe;
						let toFunc = isFirstFrameValues
							? null
							: getValueResolver(rawToValue, target, ti, tl, prevSiblingTween);
						let computedToValue = toFunc ? toFunc() : rawToValue;
						let tweenToValue;
						if (!isFirstFrameValues && isObj(computedToValue) && !isUnd(computedToValue.to)) {
							tweenDelay =
								isUnd(computedToValue.delay) && isUnd(key?.delay)
									? tweenDelay
									: toMs(
											getFunctionValue(
												setValue(computedToValue.delay, !tweenIndex ? tDelay : 0),
												target,
												ti,
												tl,
												prevSiblingTween,
											),
										);
							if (
								isSampled &&
								parent.sampleAtCut(
									prevSiblingTween,
									this,
									lastTweenChangeEndTime + tweenDelay,
									sampledTime,
								) !== sampledTime &&
								toFunc
							)
								computedToValue = toFunc();
							key = computedToValue;
							tweenToValue = computedToValue.to;
						} else {
							tweenToValue = computedToValue;
						}
						const rawFromValue = key?.from;
						let fromFunc = getValueResolver(rawFromValue, target, ti, tl, prevSiblingTween);
						const tweenFromValue = fromFunc ? fromFunc() : rawFromValue;
						const easeToParse = key?.ease || tEasing;
						const easeFunctionResult = getFunctionValue(
							easeToParse,
							target,
							ti,
							tl,
							prevSiblingTween,
						);
						const keyEasing =
							isFnc(easeFunctionResult) || isStr(easeFunctionResult)
								? easeFunctionResult
								: easeToParse;
						const hasSpring2 =
							!isUnd(keyEasing) &&
							!isUnd(
								/** @type {Spring} */
								keyEasing.ease,
							);
						const tweenEasing = hasSpring2
							? /** @type {Spring} */
								keyEasing.ease
							: keyEasing;
						const tweenDuration = hasSpring2
							? /** @type {Spring} */
								keyEasing._settlingDuration
							: toMs(
									getFunctionValue(
										setValue(
											key?.duration,
											l > 1
												? getKeyframeDuration(
														getFunctionValue(tDuration, target, ti, tl, prevSiblingTween),
														tweenIndex,
														l,
													)
												: tDuration,
										),
										target,
										ti,
										tl,
										prevSiblingTween,
									),
								);
						const hasFromValue = !isUnd(tweenFromValue);
						const hasToValue = isFirstFrameValues || !isUnd(tweenToValue);
						const isFromToArray = isArr(tweenToValue);
						const isFromToValue =
							isFirstFrameValues || isFromToArray || (hasFromValue && hasToValue);
						const tweenStartTime = tweenIndex ? lastTweenChangeEndTime + tweenDelay : tweenDelay;
						if (
							!shouldTriggerRender &&
							!tweenMuted &&
							(hasFromValue || isFromToArray || isFirstFrameValues)
						)
							shouldTriggerRender = 1;
						let prevSibling = prevTween;
						if (!prevTween && tweenComposition !== compositionTypes.none)
							prevSibling = getPreviousSibling(target, propName, this, tweenStartTime);
						let fromType, toType;
						let fromNumber, toNumber;
						let fromUnit, toUnit, fromOperator, toOperator;
						let fromNumbers, toNumbers;
						let fromStrings, toStrings;
						let inlineValue = noOriginalValueSymbol;
						let toValue = tweenToValue;
						if (isFromToValue) {
							const fromValue = isFirstFrameValues
								? firstFromValue
								: isFromToArray
									? tweenToValue[0]
									: tweenFromValue;
							const fromValueFunc =
								isFirstFrameValues || isFromToArray
									? getValueResolver(fromValue, target, ti, tl, prevSiblingTween)
									: null;
							if (fromValueFunc) fromFunc = fromValueFunc;
							const resolvedFromValue = fromValueFunc ? fromValueFunc() : fromValue;
							({
								t: fromType,
								n: fromNumber,
								u: fromUnit,
								o: fromOperator,
								d: fromNumbers,
								s: fromStrings,
							} = decomposeRawValue(resolvedFromValue));
							toValue = isFirstFrameValues
								? firstToValue
								: isFromToArray
									? tweenToValue[1]
									: tweenToValue;
							const toValueFunc = isSetValue
								? fromValueFunc
								: isFirstFrameValues || isFromToArray
									? getValueResolver(toValue, target, ti, tl, prevSiblingTween)
									: null;
							if (toValueFunc) toFunc = toValueFunc;
							toValue = isSetValue ? resolvedFromValue : toValueFunc ? toValueFunc() : toValue;
							({
								t: toType,
								n: toNumber,
								u: toUnit,
								o: toOperator,
								d: toNumbers,
								s: toStrings,
							} = decomposeRawValue(toValue));
							const originalValue = prevTween
								? void 0
								: getOriginalAnimatableValue(target, propName, tweenType, inlineValueStore);
							if (!prevTween) {
								inlineValue = inlineValueStore.value;
							}
							if (fromType === valueTypes.NUMBER) {
								if (!prevSibling) decomposeRawValue(originalValue);
								if (
									(prevSibling ? prevSibling._valueType : decomposedOriginalValue.t) ===
									valueTypes.UNIT
								) {
									fromType = valueTypes.UNIT;
									fromUnit = prevSibling ? prevSibling._unit : decomposedOriginalValue.u;
								}
							}
						} else {
							if (hasToValue) {
								decomposeRawValue(tweenToValue);
							} else if (prevTween) {
								decomposeTweenValue(prevTween);
							} else {
								const useSibling = parent && prevSibling && prevSibling.parent.parent === parent;
								const originalValue = useSibling
									? prevSibling._value
									: getOriginalAnimatableValue(target, propName, tweenType, inlineValueStore);
								if (!useSibling) {
									inlineValue = inlineValueStore.value;
								}
								decomposeRawValue(originalValue);
							}
							({
								t: toType,
								n: toNumber,
								u: toUnit,
								o: toOperator,
								d: toNumbers,
								s: toStrings,
							} = decomposedOriginalValue);
							if (hasFromValue) {
								decomposeRawValue(tweenFromValue);
							} else if (prevTween) {
								decomposeTweenValue(prevTween);
							} else {
								const useSibling = parent && prevSibling && prevSibling.parent.parent === parent;
								const originalValue = useSibling
									? prevSibling._value
									: getOriginalAnimatableValue(target, propName, tweenType, inlineValueStore);
								if (!useSibling) {
									inlineValue = inlineValueStore.value;
								}
								decomposeRawValue(originalValue);
							}
							({
								t: fromType,
								n: fromNumber,
								u: fromUnit,
								o: fromOperator,
								d: fromNumbers,
								s: fromStrings,
							} = decomposedOriginalValue);
						}
						if (fromOperator) {
							let originalNumber;
							if (!prevSibling) {
								const originalValue = getOriginalAnimatableValue(
									target,
									propName,
									tweenType,
									inlineValueStore,
								);
								inlineValue = inlineValueStore.value;
								originalNumber = decomposeRawValue(originalValue).n;
							} else {
								originalNumber = prevSibling._toNumber;
							}
							fromNumber = getRelativeValue(originalNumber, fromNumber, fromOperator);
						}
						if (toOperator) {
							toNumber = isSetValue
								? fromNumber
								: getRelativeValue(fromNumber, toNumber, toOperator);
						}
						if (fromType !== toType) {
							if (fromType === valueTypes.COMPLEX || toType === valueTypes.COMPLEX) {
								if (fromType === valueTypes.COMPLEX) {
									toStrings = cloneArray(fromStrings);
									toNumbers = fromNumbers.map(() => toNumber);
								} else {
									fromStrings = cloneArray(toStrings);
									fromNumbers = toNumbers.map(() => fromNumber);
								}
								fromType = toType = valueTypes.COMPLEX;
							} else if (fromType === valueTypes.UNIT || toType === valueTypes.UNIT) {
								if (fromType === valueTypes.UNIT) toUnit = fromUnit;
								else fromUnit = toUnit;
								fromType = toType = valueTypes.UNIT;
							} else {
								if (fromType === valueTypes.COLOR) toNumbers = [0, 0, 0, 1];
								else fromNumbers = [0, 0, 0, 1];
								fromType = toType = valueTypes.COLOR;
							}
						}
						if (fromUnit !== toUnit) {
							if (toUnit) {
								fromNumber = convertValueUnit(
									/** @type {DOMTarget} */
									target,
									fromNumber,
									fromUnit,
									toUnit,
									fromType,
								);
								fromUnit = toUnit;
							} else {
								toNumber = convertValueUnit(
									/** @type {DOMTarget} */
									target,
									toNumber,
									toUnit,
									fromUnit,
									toType,
								);
								toUnit = fromUnit;
							}
						}
						if (toNumbers && fromNumbers && toNumbers.length !== fromNumbers.length) {
							if (fromNumbers.length > toNumbers.length) {
								toNumbers = fromNumbers.map((_, i) => (isUnd(toNumbers[i]) ? 0 : toNumbers[i]));
								toStrings = cloneArray(fromStrings);
							} else {
								fromNumbers = toNumbers.map((_, i) => (isUnd(fromNumbers[i]) ? 0 : fromNumbers[i]));
								fromStrings = cloneArray(toStrings);
							}
						}
						const tweenModifier =
							key?.modifier ||
							(typeof toValue === "boolean" &&
							(tweenType === tweenTypes.OBJECT || tweenType === tweenTypes.ATTRIBUTE)
								? toBoolean
								: tModifier);
						const tweenUpdateDuration = tweenDuration || minValue;
						const tweenSetter = adapterProp ? adapterProp.set : null;
						lastTweenChangeEndTime = round(tweenStartTime + tweenUpdateDuration, 7);
						const tween = {
							parent: this,
							property: propName,
							target,
							_value: null,
							_toFunc: toFunc,
							// Store noop in _fromFunc for a literal start value so no tween needs a _hasFromValue field.
							_fromFunc:
								fromFunc || (hasFromValue || isFromToArray || isFirstFrameValues ? noop : null),
							_ease: parseEase(tweenEasing),
							_fromNumbers: fromNumbers ? cloneArray(fromNumbers) : emptyArray,
							_toNumbers: toNumbers ? cloneArray(toNumbers) : emptyArray,
							_strings: toStrings ? cloneArray(toStrings) : emptyArray,
							_fromNumber: fromNumber,
							_toNumber: toNumber,
							_numbers: fromNumbers ? cloneArray(fromNumbers) : emptyArray,
							// For additive tween and animatables
							_number: fromNumber,
							// For additive tween and animatables
							_unit: toUnit,
							_modifier: tweenModifier,
							_currentTime: 0,
							_startTime: tweenStartTime,
							_updateDuration: tweenUpdateDuration,
							_changeDuration: tweenUpdateDuration,
							// NOTE: Investigate bit packing to stores ENUM / BOOL
							_tweenType: tweenType,
							_setter: tweenSetter,
							_valueType: toType,
							// Encode muting in fields the render gate reads, so render needs no mute check.
							_composition: tweenMuted ? compositionTypes.muted : tweenComposition,
							_isOverridden: tweenMuted ? overrideTypes.PERMANENT : overrideTypes.NONE,
							_keyStart:
								prevKeyTween && tweenComposition !== compositionTypes.blend
									? tweenStartTime
									: -Infinity,
							_keyEnd: Infinity,
							_prevSibling: null,
							// The previous owner of the property in a timeline, or the blend tween added before this one
							_inlineValue: inlineValue,
							_prev: null,
							_next: null,
						};
						if (tweenComposition !== compositionTypes.none) {
							composeTween(tween);
						}
						if (!tweenMuted) {
							const vt = tween._valueType;
							if (vt === valueTypes.COMPLEX) {
								tween._value = composeComplexValue(tween, 1, -1);
							} else if (vt === valueTypes.UNIT) {
								tween._value = `${tweenModifier(tween._toNumber)}${tween._unit}`;
							} else if (vt === valueTypes.COLOR) {
								tween._value = `rgba(${round(tweenModifier(toNumbers[0]), 0)},${round(tweenModifier(toNumbers[1]), 0)},${round(tweenModifier(toNumbers[2]), 0)},${tweenModifier(toNumbers[3])})`;
							} else {
								tween._value = tweenModifier(tween._toNumber);
							}
						}
						if (!firstTween) firstTween = tween;
						if (!tweenMuted) {
							prevTween = tween;
							if (tweenComposition !== compositionTypes.blend) {
								if (prevKeyTween) prevKeyTween._keyEnd = tweenStartTime;
								prevKeyTween = tween;
							}
						}
						addChild(this, tween);
					}
					if (firstTween && (isNaN(iterationDelay) || firstTween._startTime < iterationDelay)) {
						iterationDelay = firstTween._startTime;
					}
					if (isNaN(iterationDuration) || lastTweenChangeEndTime > iterationDuration) {
						iterationDuration = lastTweenChangeEndTime;
					}
				}
			}
		}
		if (!targetsLength) {
			console.warn(
				`No target found. Make sure the element you're trying to animate is accessible before creating your animation.`,
			);
		}
		if (iterationDelay) {
			forEachChildren(this, (tween) => {
				tween._startTime -= iterationDelay;
				tween._keyStart -= iterationDelay;
				tween._keyEnd -= iterationDelay;
			});
			iterationDuration = round(iterationDuration - iterationDelay, 7);
		}
		if (!iterationDuration) {
			iterationDuration = minValue;
			this.iterationCount = 0;
		}
		this.targets = parsedTargets;
		this.id = !isUnd(id) ? id : JSAnimationId;
		this._duration =
			iterationDuration === minValue
				? minValue
				: getTotalDuration(iterationDuration, this._loopDelay, this.iterationCount);
		this.onRender = animationMuted ? noop : onRender || animDefaults.onRender;
		initTweens(this, iterationDuration);
		this._delay = iterationDelay || 0;
		this._iterationDuration = iterationDuration;
		if (!this._autoplay && shouldTriggerRender) this.onRender(this);
	}
});
/** @line 291 */
(class extends Object {
	constructor(t, s, i, r, o = !1, n = 0, a) {
		(super(s, i, r),
			this._head,
			this._tail,
			(this._hasSharedProgress = !1),
			(this._hasSimpleTweens = !1),
			++Tn);
		let l = de(t),
			c = l.length,
			h = s.keyframes,
			u = h ? se(xa(h, s), s) : s,
			{
				id: d,
				delay: m,
				duration: p,
				ease: f,
				playbackEase: g,
				modifier: T,
				composition: b,
				onRender: w,
			} = u,
			x = i ? i.defaults : O.defaults,
			N = C(f, x.ease),
			X = C(g, x.playbackEase),
			k = X ? ie(X) : null;
		this._ease = k;
		let st = !v(N.ease),
			J = st ? N.ease : C(f, k ? "linear" : x.ease),
			L = st ? N.settlingDuration : C(p, x.duration),
			Y = C(m, x.delay),
			Z = T || x.modifier,
			G = v(b) && c >= Mt ? tt.none : v(b) ? x.composition : b;
		st && (N.parent = this);
		let P = this.muted,
			M = NaN,
			ot = NaN,
			nt = 0,
			K = a || l;
		for (let gt = 0; gt < c; gt++) {
			let U = l[gt],
				yt = n || gt;
			for (let y in u)
				if (Xe(y)) {
					let _ = qs(U, y),
						A = Bi(U, y),
						I = Ns(y, U, _),
						z = u[y],
						D = Nt(z),
						B = null,
						q,
						Rt,
						Dt = !1,
						Q = o && !D && !Ct(z);
					if ((Q && ((q = Rt = z), (Dt = !0)), D)) {
						let wt = z.length,
							$t = !Ct(z[0]);
						wt > 2 && $t
							? ((B = []),
								z.forEach((St, at) => {
									at ? (at === 1 && ((Rt = St), (Dt = !0)), B.push(St)) : (q = St);
								}))
							: (wt !== 2 || !$t) && (B = z);
					}
					let j = null,
						mt = null,
						It = 0,
						ut = 0,
						pt = null;
					for (let wt = B ? B.length : 1; ut < wt; ut++) {
						let $t = B ? B[ut] : z,
							St = !ut && Dt,
							at = !St && Ct($t) ? $t : null,
							Lt = Vt(C(at?.composition, G), U, yt, K, null),
							vt = At(Lt) ? Lt : Mo[Lt],
							_t = P || !!at?.muted;
						_t && (vt = tt.none);
						let E = vt !== tt.none ? ns(U)[I] : null,
							H = i && E && E.parent.parent === i ? E : j,
							it = H && H.parent !== this,
							$ = it ? i.sampleAtCut(H, this, It) : NaN,
							Tt = ht(Vt(C(at?.delay, ut ? 0 : Y), U, yt, K, H));
						it && ($ = i.sampleAtCut(H, this, It + Tt, $));
						let lt = St ? Rt : at ? at.to : $t,
							Wt = St ? null : js(lt, U, yt, K, H),
							zt = Wt ? Wt() : lt,
							ge;
						!St && Ct(zt) && !v(zt.to)
							? ((Tt =
									v(zt.delay) && v(at?.delay) ? Tt : ht(Vt(C(zt.delay, ut ? 0 : Y), U, yt, K, H))),
								it && i.sampleAtCut(H, this, It + Tt, $) !== $ && Wt && (zt = Wt()),
								(at = zt),
								(ge = zt.to))
							: (ge = zt);
						let Bs = at?.from,
							Ei = js(Bs, U, yt, K, H),
							Nr = Ei ? Ei() : Bs,
							$o = at?.ease || J,
							Ar = Vt($o, U, yt, K, H),
							Xs = et(Ar) || bt(Ar) ? Ar : $o,
							Vo = !v(Xs) && !v(Xs.ease),
							Qn = Vo ? Xs.ease : Xs,
							ta = Vo
								? Xs._settlingDuration
								: ht(Vt(C(at?.duration, wt > 1 ? va(Vt(L, U, yt, K, H), ut, wt) : L), U, yt, K, H)),
							ki = !v(Nr),
							Oo = St || !v(ge),
							ds = Nt(ge),
							ea = St || ds || (ki && Oo),
							zs = ut ? It + Tt : Tt;
						!nt && !_t && (ki || ds || St) && (nt = 1);
						let fe = j;
						!j && vt !== tt.none && (fe = Wi(U, I, this, zs));
						let me,
							$e,
							ke,
							Ze,
							Ve,
							Ne,
							Ni,
							Ai,
							re,
							Gt,
							_s,
							Ge,
							Ys = Je,
							bs = ge;
						if (ea) {
							let Kt = St ? q : ds ? ge[0] : Nr,
								Qt = St || ds ? js(Kt, U, yt, K, H) : null;
							Qt && (Ei = Qt);
							let Lo = Qt ? Qt() : Kt;
							(({ t: me, n: ke, u: Ve, o: Ni, d: re, s: _s } = Ut(Lo)),
								(bs = St ? Rt : ds ? ge[1] : ge));
							let Ri = Q ? Qt : St || ds ? js(bs, U, yt, K, H) : null;
							(Ri && (Wt = Ri),
								(bs = Q ? Lo : Ri ? Ri() : bs),
								({ t: $e, n: Ze, u: Ne, o: Ai, d: Gt, s: Ge } = Ut(bs)));
							let ia = j ? void 0 : Ie(U, I, _, qe);
							(j || (Ys = qe.value),
								me === dt.NUMBER &&
									(fe || Ut(ia),
									(fe ? fe._valueType : Yt.t) === dt.UNIT &&
										((me = dt.UNIT), (Ve = fe ? fe._unit : Yt.u))));
						} else {
							if (Oo) Ut(ge);
							else if (j) jr(j);
							else {
								let Kt = i && fe && fe.parent.parent === i,
									Qt = Kt ? fe._value : Ie(U, I, _, qe);
								(Kt || (Ys = qe.value), Ut(Qt));
							}
							if ((({ t: $e, n: Ze, u: Ne, o: Ai, d: Gt, s: Ge } = Yt), ki)) Ut(Nr);
							else if (j) jr(j);
							else {
								let Kt = i && fe && fe.parent.parent === i,
									Qt = Kt ? fe._value : Ie(U, I, _, qe);
								(Kt || (Ys = qe.value), Ut(Qt));
							}
							({ t: me, n: ke, u: Ve, o: Ni, d: re, s: _s } = Yt);
						}
						if (Ni) {
							let Kt;
							if (fe) Kt = fe._toNumber;
							else {
								let Qt = Ie(U, I, _, qe);
								((Ys = qe.value), (Kt = Ut(Qt).n));
							}
							ke = ve(Kt, ke, Ni);
						}
						(Ai && (Ze = Q ? ke : ve(ke, Ze, Ai)),
							me !== $e &&
								(me === dt.COMPLEX || $e === dt.COMPLEX
									? (me === dt.COMPLEX
											? ((Ge = Xt(_s)), (Gt = re.map(() => Ze)))
											: ((_s = Xt(Ge)), (re = Gt.map(() => ke))),
										(me = $e = dt.COMPLEX))
									: me === dt.UNIT || $e === dt.UNIT
										? (me === dt.UNIT ? (Ne = Ve) : (Ve = Ne), (me = $e = dt.UNIT))
										: (me === dt.COLOR ? (Gt = [0, 0, 0, 1]) : (re = [0, 0, 0, 1]),
											(me = $e = dt.COLOR))),
							Ve !== Ne &&
								(Ne
									? ((ke = Fe(U, ke, Ve, Ne, me)), (Ve = Ne))
									: ((Ze = Fe(U, Ze, Ne, Ve, $e)), (Ne = Ve))),
							Gt &&
								re &&
								Gt.length !== re.length &&
								(re.length > Gt.length
									? ((Gt = re.map((Kt, Qt) => (v(Gt[Qt]) ? 0 : Gt[Qt]))), (Ge = Xt(_s)))
									: ((re = Gt.map((Kt, Qt) => (v(re[Qt]) ? 0 : re[Qt]))), (_s = Xt(Ge)))));
						let us =
								at?.modifier ||
								(typeof bs == "boolean" && (_ === Et.OBJECT || _ === Et.ATTRIBUTE) ? ba : Z),
							Rr = ta || W,
							sa = A ? A.set : null;
						It = S(zs + Rr, 7);
						let pe = {
							parent: this,
							property: I,
							target: U,
							_value: null,
							_toFunc: Wt,
							_fromFunc: Ei || (ki || ds || St ? V : null),
							_ease: ie(Qn),
							_fromNumbers: re ? Xt(re) : Us,
							_toNumbers: Gt ? Xt(Gt) : Us,
							_strings: Ge ? Xt(Ge) : Us,
							_fromNumber: ke,
							_toNumber: Ze,
							_numbers: re ? Xt(re) : Us,
							_number: ke,
							_unit: Ne,
							_modifier: us,
							_currentTime: 0,
							_startTime: zs,
							_updateDuration: Rr,
							_changeDuration: Rr,
							_tweenType: _,
							_setter: sa,
							_valueType: $e,
							_composition: _t ? tt.muted : vt,
							_isOverridden: _t ? ne.PERMANENT : ne.NONE,
							_keyStart: mt && vt !== tt.blend ? zs : -1 / 0,
							_keyEnd: 1 / 0,
							_prevSibling: null,
							_inlineValue: Ys,
							_prev: null,
							_next: null,
						};
						if ((vt !== tt.none && ps(pe), !_t)) {
							let Kt = pe._valueType;
							Kt === dt.COMPLEX
								? (pe._value = Zs(pe, 1, -1))
								: Kt === dt.UNIT
									? (pe._value = `${us(pe._toNumber)}${pe._unit}`)
									: Kt === dt.COLOR
										? (pe._value = `rgba(${S(us(Gt[0]), 0)},${S(us(Gt[1]), 0)},${S(us(Gt[2]), 0)},${us(Gt[3])})`)
										: (pe._value = us(pe._toNumber));
						}
						(pt || (pt = pe),
							_t || ((j = pe), vt !== tt.blend && (mt && (mt._keyEnd = zs), (mt = pe))),
							le(this, pe));
					}
					(pt && (isNaN(ot) || pt._startTime < ot) && (ot = pt._startTime),
						(isNaN(M) || It > M) && (M = It));
				}
		}
		(c ||
			console.warn(
				"No target found. Make sure the element you're trying to animate is accessible before creating your animation.",
			),
			ot &&
				(rt(this, (gt) => {
					((gt._startTime -= ot), (gt._keyStart -= ot), (gt._keyEnd -= ot));
				}),
				(M = S(M - ot, 7))),
			M || ((M = W), (this.iterationCount = 0)),
			(this.targets = l),
			(this.id = v(d) ? Tn : d),
			(this._duration = M === W ? W : Es(M, this._loopDelay, this.iterationCount)),
			(this.onRender = P ? V : w || x.onRender),
			Sa(this, M),
			(this._delay = ot || 0),
			(this._iterationDuration = M),
			!this._autoplay && nt && this.onRender(this));
	}
});
/** @line 395 */
(v, i) => {
	if (!i) {
		firstFromValue = v;
	} else if (i === 1) {
		firstToValue = v;
		hasFirstFrameValues = true;
		keyframes.push(v);
	} else {
		keyframes.push(v);
	}
};
/** @line 395 */
(St, at) => {
	at ? (at === 1 && ((Rt = St), (Dt = !0)), B.push(St)) : (q = St);
};
/** @line 395 */
(e, t) => {
	t ? (1 === t && ((a = e), (_ = !0)), g.push(e)) : (n = e);
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/animation/composition.js
 * @license MIT
 */
/** @line 36 */
(tween) => {
	let firstKeyframe = tween;
	for (
		let keyframe = tween._prev;
		keyframe && keyframe.target === tween.target && keyframe.property === tween.property;
		keyframe = keyframe._prev
	) {
		if (keyframe._composition !== compositionTypes.muted) firstKeyframe = keyframe;
	}
	return firstKeyframe;
};
/** @line 36 */
(e) => {
	let t = e;
	for (let s = e._prev; s && s.target === e.target && s.property === e.property; s = s._prev)
		s._composition !== tt.muted && (t = s);
	return t;
};
/** @line 48 */
(tween) => {
	tween = getFirstKeyframe(tween);
	for (
		let keyframe = tween;
		keyframe && keyframe.target === tween.target && keyframe.property === tween.property;
		keyframe = keyframe._next
	) {
		keyframe._isOverridden = overrideTypes.PERMANENT;
		keyframe._changeDuration = keyframe._currentTime = minValue;
	}
	tween.parent._hasSimpleTweens = false;
	const timeline =
		/** @type {Timeline} */
		tween.parent.parent;
	if (timeline) timeline.removeTakeover(tween);
};
/** @line 48 */
(e) => {
	e = Is(e);
	for (let s = e; s && s.target === e.target && s.property === e.property; s = s._next)
		((s._isOverridden = ne.PERMANENT), (s._changeDuration = s._currentTime = W));
	e.parent._hasSimpleTweens = !1;
	let t = e.parent.parent;
	t && t.removeTakeover(e);
};
/** @line 69 */
(target, property, animation, tweenStartTime) => {
	const lookups = getReplaceLookups(target);
	const sibling = lookups[property];
	const timeline = animation.parent;
	if (!sibling || !timeline || sibling.parent.parent !== timeline) return sibling;
	return (lookups[property] =
		/** @type {Timeline} */
		timeline.getSiblingAtCut(sibling, animation, tweenStartTime));
};
/** @line 69 */
(e, t, s, i) => {
	let r = ns(e),
		o = r[t],
		n = s.parent;
	return !o || !n || o.parent.parent !== n ? o : (r[t] = n.getSiblingAtCut(o, s, i));
};
/** @line 69 */
(e, t, i, s) => {
	let r = ts(e),
		n = r[t],
		a = i.parent;
	return n && a && n.parent.parent === a ? (r[t] = a.getSiblingAtCut(n, i, s)) : n;
};
/** @line 81 */
(renderable) => {
	let child = renderable._tail;
	while (child) {
		if (renderable._hasChildren) {
			if (
				hasRenderingTweens(
					/** @type {Renderable} */
					child,
				)
			)
				return true;
		} else if (
			/** @type {Tween} */
			child._isOverridden !== overrideTypes.PERMANENT
		) {
			return true;
		}
		child = child._prev;
	}
	return false;
};
/** @line 81 */
(e) => {
	let t = e._tail;
	for (; t;) {
		if (e._hasChildren) {
			if (hn(t)) return !0;
		} else if (t._isOverridden !== ne.PERMANENT) return !0;
		t = t._prev;
	}
	return !1;
};
/** @line 101 */
(tween, tweenStartTime = tween._startTime) => {
	const tweenCompositionType = tween._composition;
	if (tweenCompositionType === compositionTypes.replace) {
		const lookups = getReplaceLookups(tween.target);
		const prevSibling = lookups[tween.property];
		const animation = tween.parent;
		lookups[tween.property] = tween;
		if (prevSibling) {
			const prevAnimation = prevSibling.parent;
			const timeline =
				/** @type {Timeline} */
				animation.parent;
			if (prevAnimation === animation) {
				tween._isOverridden = prevSibling._isOverridden;
			} else if (timeline && timeline === prevAnimation.parent) {
				timeline.addTakeover(tween, prevSibling, tweenStartTime);
			} else {
				const previous = prevAnimation.parent || prevAnimation;
				const previousEndTime =
					previous._offset + (previous._delay + previous._duration) / previous._speed;
				if (round(previousEndTime - (timeline || animation)._offset, 7) > 0) {
					overrideTween(prevSibling);
					if (!hasRenderingTweens(previous)) previous.cancel();
				}
			}
		}
	} else if (tweenCompositionType === compositionTypes.blend) {
		addAdditiveTween(tween);
	}
};
/** @line 101 */
(e, t = e._startTime) => {
	let s = e._composition;
	if (s === tt.replace) {
		let i = ns(e.target),
			r = i[e.property],
			o = e.parent;
		if (((i[e.property] = e), r)) {
			let n = r.parent,
				a = o.parent;
			if (n === o) e._isOverridden = r._isOverridden;
			else if (a && a === n.parent) a.addTakeover(e, r, t);
			else {
				let l = n.parent || n,
					c = l._offset + (l._delay + l._duration) / l._speed;
				S(c - (a || o)._offset, 7) > 0 && (Gr(r), hn(l) || l.cancel());
			}
		}
	} else s === tt.blend && on(e);
};
/** @line 157 */
(tween) => {
	const tweenComposition = tween._composition;
	if (tweenComposition === compositionTypes.replace) {
		const tweenProperty = tween.property;
		const replaceTargetProps = getReplaceLookups(tween.target);
		if (replaceTargetProps[tweenProperty] === tween) replaceTargetProps[tweenProperty] = null;
	} else if (tweenComposition === compositionTypes.blend) {
		removeAdditiveTween(tween);
	}
};
/** @line 157 */
(e) => {
	let t = e._composition;
	if (t === tt.replace) {
		let s = e.property,
			i = ns(e.target);
		i[s] === e && (i[s] = null);
	} else t === tt.blend && nn(e);
};
/** @line 176 */
(targetsSet, animation, propertyName) => {
	let tweensMatchesTargets = false;
	forEachChildren(
		animation,
		(tween) => {
			const tweenTarget = tween.target;
			if (targetsSet.has(tweenTarget)) {
				const tweenName = tween.property;
				const tweenType = tween._tweenType;
				if (
					!propertyName ||
					sanitizePropertyName(propertyName, tweenTarget, tweenType) === tweenName
				) {
					removeChild(animation, tween);
					removeTweenSiblings(tween);
					tweensMatchesTargets = true;
				}
			}
		},
		true,
	);
	return tweensMatchesTargets;
};
/** @line 176 */
(e, t, s) => {
	let i = !1;
	return (
		rt(
			t,
			(r) => {
				let o = r.target;
				if (e.has(o)) {
					let n = r.property,
						a = r._tweenType;
					(!s || Ns(s, o, a) === n) && (he(t, r), Kr(r), (i = !0));
				}
			},
			!0,
		),
		i
	);
};
/** @line 176 */
(e, t, i) => {
	let s = !1;
	return (
		eL(
			t,
			(r) => {
				let n = r.target;
				if (e.has(n)) {
					let e = r.property,
						a = r._tweenType;
					(i && to(i, n, a) !== e) || (eB(t, r), t$(r), (s = !0));
				}
			},
			!0,
		),
		s
	);
};
/** @line 178 */
(tween) => {
	const tweenTarget = tween.target;
	if (targetsSet.has(tweenTarget)) {
		const tweenName = tween.property;
		const tweenType = tween._tweenType;
		if (!propertyName || sanitizePropertyName(propertyName, tweenTarget, tweenType) === tweenName) {
			removeChild(animation, tween);
			removeTweenSiblings(tween);
			tweensMatchesTargets = true;
		}
	}
};
/** @line 178 */
(r) => {
	let o = r.target;
	if (e.has(o)) {
		let n = r.property,
			a = r._tweenType;
		(!s || Ns(s, o, a) === n) && (he(t, r), Kr(r), (i = !0));
	}
};
/** @line 178 */
(r) => {
	let n = r.target;
	if (e.has(n)) {
		let e = r.property,
			a = r._tweenType;
		(i && to(i, n, a) !== e) || (eB(t, r), t$(r), (s = !0));
	}
};
/** @line 200 */
(targets, renderable, propertyName) => {
	const targetsSet = targets instanceof Set ? targets : new Set(targets);
	const parent =
		/** @type {Renderable|typeof engine} **/
		renderable ? renderable : engine;
	let removeMatches;
	if (parent._hasChildren) {
		let duration = 0,
			hasRemoved = false;
		forEachChildren(
			parent,
			(child) => {
				if (!child._hasChildren) {
					removeMatches = removeTargetsFromJSAnimation(
						targetsSet,
						/** @type {JSAnimation} */
						child,
						propertyName,
					);
					if (removeMatches) hasRemoved = true;
					if (removeMatches && !child._head) {
						child.cancel();
						removeChild(parent, child);
						return;
					}
				} else if (child._head) {
					removeTargetsFromRenderable(targetsSet, child, propertyName);
				} else {
					child._hasChildren = false;
				}
				const end = child._offset + child._delay + child._duration;
				if (end > duration) duration = end;
			},
			true,
		);
		if (
			!isUnd(
				/** @type {Renderable} */
				parent._iterationDuration,
			)
		) {
			const timeline =
				/** @type {Timeline} */
				parent;
			hasRemoved
				? timeline.updateDurationAndTakeovers(duration)
				: timeline.updateDuration(duration);
		}
	} else {
		removeMatches = removeTargetsFromJSAnimation(
			targetsSet,
			/** @type {JSAnimation} */
			parent,
			propertyName,
		);
		if (removeMatches && /** @type {Renderable} */ parent.parent)
			parent.parent.updateDurationAndTakeovers();
	}
	if (removeMatches && !parent._head) {
		parent._hasChildren = false;
		if (
			/** @type {Renderable} */
			parent.cancel
		)
			parent.cancel();
	}
};
/** @line 200 */
(e, t, s) => {
	let i = e instanceof Set ? e : new Set(e),
		r = t || ft,
		o;
	if (r._hasChildren) {
		let n = 0,
			a = !1;
		if (
			(rt(
				r,
				(l) => {
					if (l._hasChildren) l._head ? xe(i, l, s) : (l._hasChildren = !1);
					else if (((o = cn(i, l, s)), o && (a = !0), o && !l._head)) {
						(l.cancel(), he(r, l));
						return;
					}
					let c = l._offset + l._delay + l._duration;
					c > n && (n = c);
				},
				!0,
			),
			!v(r._iterationDuration))
		) {
			let l = r;
			a ? l.updateDurationAndTakeovers(n) : l.updateDuration(n);
		}
	} else ((o = cn(i, r, s)), o && r.parent && r.parent.updateDurationAndTakeovers());
	o && !r._head && ((r._hasChildren = !1), r.cancel && r.cancel());
};
/** @line 200 */
(e, t, i) => {
	let s,
		r = e instanceof Set ? e : new Set(e),
		n = t || t_;
	if (n._hasChildren) {
		let e = 0,
			t = !1;
		(eL(
			n,
			(a) => {
				if (a._hasChildren) a._head ? tE(r, a, i) : (a._hasChildren = !1);
				else if (((s = tC(r, a, i)) && (t = !0), s && !a._head)) {
					(a.cancel(), eB(n, a));
					return;
				}
				let l = a._offset + a._delay + a._duration;
				l > e && (e = l);
			},
			!0,
		),
			W(n._iterationDuration) || (t ? n.updateDurationAndTakeovers(e) : n.updateDuration(e)));
	} else (s = tC(r, n, i)) && n.parent && n.parent.updateDurationAndTakeovers();
	s && !n._head && ((n._hasChildren = !1), n.cancel && n.cancel());
};
/** @line 208 */
(child) => {
	if (!child._hasChildren) {
		removeMatches = removeTargetsFromJSAnimation(
			targetsSet,
			/** @type {JSAnimation} */
			child,
			propertyName,
		);
		if (removeMatches) hasRemoved = true;
		if (removeMatches && !child._head) {
			child.cancel();
			removeChild(parent, child);
			return;
		}
	} else if (child._head) {
		removeTargetsFromRenderable(targetsSet, child, propertyName);
	} else {
		child._hasChildren = false;
	}
	const end = child._offset + child._delay + child._duration;
	if (end > duration) duration = end;
};
/** @line 208 */
(l) => {
	if (l._hasChildren) l._head ? xe(i, l, s) : (l._hasChildren = !1);
	else if (((o = cn(i, l, s)), o && (a = !0), o && !l._head)) {
		(l.cancel(), he(r, l));
		return;
	}
	let c = l._offset + l._delay + l._duration;
	c > n && (n = c);
};
/** @line 208 */
(a) => {
	if (a._hasChildren) a._head ? tE(r, a, i) : (a._hasChildren = !1);
	else if (((s = tC(r, a, i)) && (t = !0), s && !a._head)) {
		(a.cancel(), eB(n, a));
		return;
	}
	let l = a._offset + a._delay + a._duration;
	l > e && (e = l);
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/core/clock.js
 * @license MIT
 */
/** @line 26 */
({
	method(initTime = 0) {
		this._deltaTime = -0;
		this._deltaTime = 0;
		this._currentTime = initTime;
		this._lastTickTime = initTime;
		this._startTime = initTime;
		this._skippedTime = -0;
		this._skippedTime = 0;
		this._fps = maxFps;
		this._speed = 1;
		this._hasChildren = false;
		this._head = null;
		this._tail = null;
	},
});
/** @line 26 */
({
	method(t = 0) {
		((this._deltaTime = -0),
			(this._deltaTime = 0),
			(this._currentTime = t),
			(this._lastTickTime = t),
			(this._startTime = t),
			(this._skippedTime = -0),
			(this._skippedTime = 0),
			(this._fps = Pi),
			(this._speed = 1),
			(this._hasChildren = !1),
			(this._head = null),
			(this._tail = null));
	},
});
/** @line 61 */
({
	method(frameRate) {
		const fr = +frameRate;
		const fps = fr < minValue ? minValue : fr;
		if (fps > defaults.frameRate) defaults.frameRate = fps;
		this._fps = fps;
	},
});
/** @line 61 */
({
	method(t) {
		let s = +t,
			i = s < W ? W : s;
		(i > Qe.frameRate && (Qe.frameRate = i), (this._fps = i));
	},
});
/** @line 82 */
({
	method(time, period = K / this._fps) {
		const frameDuration = K / this._fps;
		const elapsed = time - this._lastTickTime;
		const tolerance = (period < frameDuration ? period : frameDuration) * 0.5;
		if (elapsed + tolerance < frameDuration) return tickModes.NONE;
		const lead = clamp(frameDuration - elapsed, 0, frameDuration * 0.01);
		const isNearSlot = elapsed < frameDuration + tolerance * 1.5;
		this._lastTickTime = isNearSlot ? this._lastTickTime + frameDuration - lead : time;
		return tickModes.AUTO;
	},
});
/** @line 82 */
({
	method(t, s = Mt / this._fps) {
		let i = Mt / this._fps,
			r = t - this._lastTickTime,
			o = (s < i ? s : i) * 0.5;
		if (r + o < i) return Ot.NONE;
		let n = R(i - r, 0, i * 0.01),
			a = r < i + o * 1.5;
		return ((this._lastTickTime = a ? this._lastTickTime + i - n : t), Ot.AUTO);
	},
});
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/core/colors.js
 * @license MIT
 */
/** @line 22 */
(hexValue) => {
	const hexLength = hexValue.length;
	const isShort = hexLength === 4 || hexLength === 5;
	return [
		+("0x" + hexValue[1] + hexValue[isShort ? 1 : 2]),
		+("0x" + hexValue[isShort ? 2 : 3] + hexValue[isShort ? 2 : 4]),
		+("0x" + hexValue[isShort ? 3 : 5] + hexValue[isShort ? 3 : 6]),
		hexLength === 5 || hexLength === 9
			? +(+("0x" + hexValue[isShort ? 4 : 7] + hexValue[isShort ? 4 : 8]) / 255).toFixed(3)
			: 1,
	];
};
/** @line 22 */
(e) => {
	let t = e.length,
		s = t === 4 || t === 5;
	return [
		+("0x" + e[1] + e[s ? 1 : 2]),
		+("0x" + e[s ? 2 : 3] + e[s ? 2 : 4]),
		+("0x" + e[s ? 3 : 5] + e[s ? 3 : 6]),
		t === 5 || t === 9 ? +(+("0x" + e[s ? 4 : 7] + e[s ? 4 : 8]) / 255).toFixed(3) : 1,
	];
};
/** @line 39 */
(p, q, t) => {
	if (t < 0) t += 1;
	if (t > 1) t -= 1;
	return t < 1 / 6
		? p + (q - p) * 6 * t
		: t < 1 / 2
			? q
			: t < 2 / 3
				? p + (q - p) * (2 / 3 - t) * 6
				: p;
};
/** @line 39 */
(e, t, s) => (
	s < 0 && (s += 1),
	s > 1 && (s -= 1),
	s < 1 / 6 ? e + (t - e) * 6 * s : s < 1 / 2 ? t : s < 2 / 3 ? e + (t - e) * (2 / 3 - s) * 6 : e
);
/** @line 39 */
(e, t, i) => (
	i < 0 && (i += 1),
	i > 1 && (i -= 1),
	i < 1 / 6 ? e + (t - e) * 6 * i : i < 0.5 ? t : i < 2 / 3 ? e + (t - e) * (2 / 3 - i) * 6 : e
);
/** @line 56 */
(h, s, l, alpha) => {
	const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
	const p = 2 * l - q;
	return [
		round(hue2rgb(p, q, h + 1 / 3) * 255, 0),
		round(hue2rgb(p, q, h) * 255, 0),
		round(hue2rgb(p, q, h - 1 / 3) * 255, 0),
		alpha,
	];
};
/** @line 56 */
(e, t, s, i) => {
	let r = s < 0.5 ? s * (1 + t) : s + t - s * t,
		o = 2 * s - r;
	return [
		S(Ur(o, r, e + 1 / 3) * 255, 0),
		S(Ur(o, r, e) * 255, 0),
		S(Ur(o, r, e - 1 / 3) * 255, 0),
		i,
	];
};
/** @line 79 */
(linear2) => {
	const c = clamp(linear2, 0, 1);
	return srgbChannel(c <= 31308e-7 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
};
/** @line 99 */
(L, a, b, alpha) => {
	const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
	return [
		linearToSrgbChannel(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
		linearToSrgbChannel(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
		linearToSrgbChannel(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
		alpha,
	];
};
/** @line 99 */
(e, t, s, i) => {
	let r = (e + 0.3963377774 * t + 0.2158037573 * s) ** 3,
		o = (e - 0.1055613458 * t - 0.0638541728 * s) ** 3,
		n = (e - 0.0894841775 * t - 1.291485548 * s) ** 3;
	return [
		We(4.0767416621 * r - 3.3077115913 * o + 0.2309699292 * n),
		We(-1.2684380046 * r + 2.6097574011 * o - 0.3413193965 * n),
		We(-0.0041960863 * r - 0.7034186147 * o + 1.707614701 * n),
		i,
	];
};
/** @line 132 */
(token) =>
	parseChannel(token, 360) /
	(token.endsWith("turn")
		? 1
		: token.endsWith("grad")
			? 400
			: token.endsWith("rad")
				? 2 * PI
				: 360);
/** @line 139 */
(colorString) => {
	const tokens = colorFunctionExecRgx.exec(colorString);
	if (!tokens) return isHex(colorString) ? hexToRgba(colorString) : [0, 0, 0, 1];
	const first = isColorFn(colorString) ? 2 : 1;
	const t0 = tokens[first],
		t1 = tokens[first + 1],
		t2 = tokens[first + 2],
		t3 = tokens[first + 3];
	const alpha = isUnd(t3) ? 1 : clampedChannel(t3, 1);
	if (isRgb(colorString))
		return [clampedChannel(t0, 255), clampedChannel(t1, 255), clampedChannel(t2, 255), alpha];
	if (isHsl(colorString))
		return hslChannelsToRgba(
			parseHue(t0),
			clampedChannel(t1, 100) / 100,
			clampedChannel(t2, 100) / 100,
			alpha,
		);
	if (isOklab(colorString))
		return oklabChannelsToRgba(
			parseChannel(t0, 1),
			parseChannel(t1, 0.4),
			parseChannel(t2, 0.4),
			alpha,
		);
	if (isOklch(colorString)) {
		const chroma = parseChannel(t1, 0.4);
		const hue = parseHue(t2) * 2 * PI;
		return oklabChannelsToRgba(parseChannel(t0, 1), chroma * cos(hue), chroma * sin(hue), alpha);
	}
	if (first === 2) {
		const space = tokens[1];
		const c0 = parseChannel(t0, 1),
			c1 = parseChannel(t1, 1),
			c2 = parseChannel(t2, 1);
		if (space === "srgb") return [srgbChannel(c0), srgbChannel(c1), srgbChannel(c2), alpha];
		if (space === "srgb-linear")
			return [linearToSrgbChannel(c0), linearToSrgbChannel(c1), linearToSrgbChannel(c2), alpha];
		if (space === "display-p3") {
			const r = srgbToLinear(c0),
				g = srgbToLinear(c1),
				b = srgbToLinear(c2);
			return [
				linearToSrgbChannel(1.2249401762805 * r - 0.2249401762805 * g),
				linearToSrgbChannel(-0.042056954709 * r + 1.042056954709 * g),
				linearToSrgbChannel(-0.01963755459 * r - 0.07863604555 * g + 1.09827360014 * b),
				alpha,
			];
		}
	}
	return [0, 0, 0, 1];
};
/** @line 139 */
(e) => {
	let t = zo.exec(e);
	if (!t) return Lr(e) ? la(e) : [0, 0, 0, 1];
	let s = zr(e) ? 2 : 1,
		i = t[s],
		r = t[s + 1],
		o = t[s + 2],
		n = t[s + 3],
		a = v(n) ? 1 : ks(n, 1);
	if (Mr(e)) return [ks(i, 255), ks(r, 255), ks(o, 255), a];
	if (Fr(e)) return ca(Qo(i), ks(r, 100) / 100, ks(o, 100) / 100, a);
	if (Br(e)) return Jo(Me(i, 1), Me(r, 0.4), Me(o, 0.4), a);
	if (Xr(e)) {
		let l = Me(r, 0.4),
			c = Qo(o) * 2 * ee;
		return Jo(Me(i, 1), l * ss(c), l * es(c), a);
	}
	if (s === 2) {
		let l = t[1],
			c = Me(i, 1),
			h = Me(r, 1),
			u = Me(o, 1);
		if (l === "srgb") return [Xi(c), Xi(h), Xi(u), a];
		if (l === "srgb-linear") return [We(c), We(h), We(u), a];
		if (l === "display-p3") {
			let d = Hr(c),
				m = Hr(h),
				p = Hr(u);
			return [
				We(1.2249401762805 * d - 0.2249401762805 * m),
				We(-0.042056954709 * d + 1.042056954709 * m),
				We(-0.01963755459 * d - 0.07863604555 * m + 1.09827360014 * p),
				a,
			];
		}
	}
	return [0, 0, 0, 1];
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/core/globals.js
 * @license MIT
 */
/** @line 93 */
(type, name, fn) =>
	function () {
		const result = fn.apply(null, arguments);
		const editor = globals.editor;
		return editor
			? editor.createTweak(result, type, name, Array.prototype.slice.call(arguments))
			: result;
	};
/** @line 93 */
(e, t, s) =>
	function () {
		let i = s.apply(null, arguments),
			r = O.editor;
		return r ? r.createTweak(i, e, t, Array.prototype.slice.call(arguments)) : i;
	};
/** @line 93 */
(function () {
	const result = fn.apply(null, arguments);
	const editor = globals.editor;
	return editor
		? editor.createTweak(result, type, name, Array.prototype.slice.call(arguments))
		: result;
});
/** @line 93 */
(function () {
	let i = s.apply(null, arguments),
		r = O.editor;
	return r ? r.createTweak(i, e, t, Array.prototype.slice.call(arguments)) : i;
});
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/core/helpers.js
 * @license MIT
 */
/** @line 69 */
(a) =>
	isHex(a) ||
	((isRgb(a) || isHsl(a) || isOklab(a) || isOklch(a) || isColorFn(a)) &&
		(a[a.length - 1] === ")" || !validRgbHslRgx.test(a)));
/** @line 85 */
(el, propertyName) => {
	if (svgCssReservedProperties.includes(propertyName)) return false;
	if (el.getAttribute(propertyName) || propertyName in el) {
		if (propertyName === "scale") {
			const elParentNode =
				/** @type {SVGGeometryElement} */
				/** @type {DOMTarget} */
				el.parentNode;
			return elParentNode && elParentNode.tagName === "filter";
		}
		return true;
	}
};
/** @line 85 */
(e, t) => {
	if (oa.includes(t)) return !1;
	if (e.getAttribute(t) || t in e) {
		if (t === "scale") {
			let s = e.parentNode;
			return s && s.tagName === "filter";
		}
		return !0;
	}
};
/** @line 85 */
(e, t) => {
	if (et.includes(t)) return !1;
	if (e.getAttribute(t) || t in e) {
		if ("scale" === t) {
			let t = e.parentNode;
			return t && "filter" === t.tagName;
		}
		return !0;
	}
};
/** @line 144 */
(v, decimalLength) => {
	if (decimalLength < 0) return v;
	if (!decimalLength) return _round(v);
	const p = powersOfTen[decimalLength] || 10 ** decimalLength;
	return _round(v * p) / p;
};
/** @line 158 */
(v, increment) =>
	isArr(increment)
		? increment.reduce((closest, cv) => (abs(cv - v) < abs(closest - v) ? cv : closest))
		: increment
			? _round(v / increment) * increment
			: v;
/** @line 245 */
(o1, o2) => {
	const merged =
		/** @type {T & U} */
		{ ...o1 };
	for (let p in o2) {
		const o1p =
			/** @type {T & U} */
			o1[p];
		merged[p] = isUnd(o1p)
			? /** @type {T & U} */
				o2[p]
			: o1p;
	}
	return merged;
};
/** @line 262 */
(function completionThen(callback = noopModifier) {
	const instance = this;
	return new Promise((resolve, reject) => {
		if (
			/** @type {Timer} */
			instance.muted
		)
			return;
		const onResolve = () => {
			const previous = resolvingCompletion;
			resolvingCompletion = instance;
			try {
				resolve(callback(instance));
			} catch (error) {
				reject(error);
			}
			resolvingCompletion = previous;
		};
		if (instance.completed) {
			onResolve();
		} else {
			if (instance._resolve === noop) {
				const callbacks = [];
				instance._resolve = (listener) => {
					if (isFnc(listener)) {
						callbacks.push(listener);
					} else {
						listener._resolve = noop;
						for (let i = 0, l = callbacks.length; i < l; i++) callbacks[i]();
					}
				};
			}
			instance._resolve(onResolve);
		}
	});
});
/** @line 262 */
(function aa(e = Di) {
	let t = this;
	return new Promise((s, i) => {
		if (t.muted) return;
		let r = () => {
			let o = Oi;
			Oi = t;
			try {
				s(e(t));
			} catch (n) {
				i(n);
			}
			Oi = o;
		};
		if (t.completed) r();
		else {
			if (t._resolve === V) {
				let o = [];
				t._resolve = (n) => {
					if (et(n)) o.push(n);
					else {
						n._resolve = V;
						for (let a = 0, l = o.length; a < l; a++) o[a]();
					}
				};
			}
			t._resolve(r);
		}
	});
});
/** @line 264 */
(resolve, reject) => {
	if (
		/** @type {Timer} */
		instance.muted
	)
		return;
	const onResolve = () => {
		const previous = resolvingCompletion;
		resolvingCompletion = instance;
		try {
			resolve(callback(instance));
		} catch (error) {
			reject(error);
		}
		resolvingCompletion = previous;
	};
	if (instance.completed) {
		onResolve();
	} else {
		if (instance._resolve === noop) {
			const callbacks = [];
			instance._resolve = (listener) => {
				if (isFnc(listener)) {
					callbacks.push(listener);
				} else {
					listener._resolve = noop;
					for (let i = 0, l = callbacks.length; i < l; i++) callbacks[i]();
				}
			};
		}
		instance._resolve(onResolve);
	}
};
/** @line 264 */
(s, i) => {
	if (t.muted) return;
	let r = () => {
		let o = Oi;
		Oi = t;
		try {
			s(e(t));
		} catch (n) {
			i(n);
		}
		Oi = o;
	};
	if (t.completed) r();
	else {
		if (t._resolve === V) {
			let o = [];
			t._resolve = (n) => {
				if (et(n)) o.push(n);
				else {
					n._resolve = V;
					for (let a = 0, l = o.length; a < l; a++) o[a]();
				}
			};
		}
		t._resolve(r);
	}
};
/** @line 267 */
() => {
	const previous = resolvingCompletion;
	resolvingCompletion = instance;
	try {
		resolve(callback(instance));
	} catch (error) {
		reject(error);
	}
	resolvingCompletion = previous;
};
/** @line 284 */
(listener) => {
	if (isFnc(listener)) {
		callbacks.push(listener);
	} else {
		listener._resolve = noop;
		for (let i = 0, l = callbacks.length; i < l; i++) callbacks[i]();
	}
};
/** @line 284 */
(n) => {
	if (et(n)) o.push(n);
	else {
		n._resolve = V;
		for (let a = 0, l = o.length; a < l; a++) o[a]();
	}
};
/** @line 315 */
(parent, callback, reverse) => {
	let next = reverse ? parent._tail : parent._head;
	while (next) {
		const currentNext = reverse ? next._prev : next._next;
		callback(next);
		next = currentNext;
	}
};
/** @line 315 */
(e, t, s) => {
	let i = s ? e._tail : e._head;
	for (; i;) {
		let r = s ? i._prev : i._next;
		(t(i), (i = r));
	}
};
/** @line 329 */
(parent, child) => {
	const prev = child._prev;
	const next = child._next;
	prev ? (prev._next = next) : (parent._head = next);
	next ? (next._prev = prev) : (parent._tail = prev);
	child._prev = null;
	child._next = null;
};
/** @line 329 */
(e, t) => {
	let s = t._prev,
		i = t._next;
	(s ? (s._next = i) : (e._head = i),
		i ? (i._prev = s) : (e._tail = s),
		(t._prev = null),
		(t._next = null));
};
/** @line 344 */
(parent, child, sortMethod) => {
	let prev = parent._tail;
	while (prev && sortMethod && sortMethod(prev, child)) prev = prev._prev;
	const next = prev ? prev._next : parent._head;
	prev ? (prev._next = child) : (parent._head = child);
	next ? (next._prev = child) : (parent._tail = child);
	child._prev = prev;
	child._next = next;
};
/** @line 344 */
(e, t, s) => {
	let i = e._tail;
	for (; i && s && s(i, t);) i = i._prev;
	let r = i ? i._next : e._head;
	(i ? (i._next = t) : (e._head = t),
		r ? (r._prev = t) : (e._tail = t),
		(t._prev = i),
		(t._next = r));
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/core/render.js
 * @license MIT
 */
/** @line 45 */
(tween, iterationTime, forcedRender, internalRender, hasSharedProgress, muteCallbacks) => {
	let hasRendered = 0;
	let sharedProgress = NaN;
	while (tween) {
		const tweenCurrentTime = tween._currentTime;
		const tweenChangeDuration = tween._changeDuration;
		const tweenStartTime = tween._startTime;
		if (
			forcedRender ||
			((tweenCurrentTime !== tweenChangeDuration ||
				iterationTime <= tweenStartTime + tweenChangeDuration) &&
				(tweenCurrentTime !== 0 || iterationTime >= tweenStartTime))
		) {
			const tweenNewTime = clamp(iterationTime - tweenStartTime, 0, tweenChangeDuration);
			const tweenProgress = !hasSharedProgress
				? tween._ease(tweenNewTime / tween._updateDuration)
				: sharedProgress === sharedProgress
					? sharedProgress
					: (sharedProgress = tween._ease(tweenNewTime / tween._updateDuration));
			const value =
				/** @type {Number} */
				tween._modifier(lerp(tween._fromNumber, tween._toNumber, tweenProgress));
			if (tween._composition !== compositionTypes.none) tween._number = value;
			if (internalRender) {
				tween._value = value;
			} else {
				tween._currentTime = tweenNewTime;
				if (tween._setter) tween._setter(tween.target, value, tween, muteCallbacks);
				else tween.target[tween.property] = value;
				hasRendered = 1;
			}
		}
		tween = tween._next;
	}
	return hasRendered;
};
/** @line 45 */
(e, t, s, i, r, o) => {
	let n = 0,
		a = NaN;
	for (; e;) {
		let l = e._currentTime,
			c = e._changeDuration,
			h = e._startTime;
		if (s || ((l !== c || t <= h + c) && (l !== 0 || t >= h))) {
			let u = R(t - h, 0, c),
				d = r
					? a === a
						? a
						: (a = e._ease(u / e._updateDuration))
					: e._ease(u / e._updateDuration),
				m = e._modifier(be(e._fromNumber, e._toNumber, d));
			(e._composition !== tt.none && (e._number = m),
				i
					? (e._value = m)
					: ((e._currentTime = u),
						e._setter ? e._setter(e.target, m, e, o) : (e.target[e.property] = m),
						(n = 1)));
		}
		e = e._next;
	}
	return n;
};
/** @line 90 */
(tickable, time, muteCallbacks, internalRender, tickMode) => {
	const parent = tickable.parent;
	const duration = tickable._duration;
	const completed = tickable.completed;
	const iterationDuration = tickable._iterationDuration;
	const iterationCount = tickable.iterationCount;
	const _currentIteration = tickable._currentIteration;
	const _loopDelay = tickable._loopDelay;
	const _reversed = tickable._reversed;
	const _alternate = tickable._alternate;
	const _hasChildren = tickable._hasChildren;
	const tickableDelay = tickable._delay;
	const tickablePrevAbsoluteTime = tickable._currentTime;
	const tickableAbsoluteTime = +time;
	const tickableStartTime = tickableDelay > 0 ? -tickableDelay : 0;
	const tickablePrevTime = clamp(tickablePrevAbsoluteTime, tickableStartTime, duration);
	const tickableCurrentTime = clamp(tickableAbsoluteTime, tickableStartTime, duration);
	const deltaTime = tickableAbsoluteTime - tickablePrevAbsoluteTime;
	const isCurrentTimeAboveZero = tickableCurrentTime > 0;
	const isCurrentTimeEqualOrAboveDuration = tickableCurrentTime >= duration;
	const isSetter = duration <= minValue;
	const forcedTick = tickMode === tickModes.FORCE;
	let isOdd = 0;
	let iterationElapsedTime = tickableAbsoluteTime;
	let hasRendered = 0;
	if (iterationCount > 1) {
		const period = iterationDuration + _loopDelay;
		const iterationProgress = (tickableCurrentTime + _reversed * _loopDelay) / period;
		const currentIteration = min(
			~~(iterationProgress + abs(iterationProgress) * 1e-15),
			iterationCount - 1,
		);
		tickable._currentIteration = isCurrentTimeEqualOrAboveDuration
			? iterationCount - 1
			: max(currentIteration, 0);
		isOdd = tickable._currentIteration % 2;
		iterationElapsedTime = tickableCurrentTime - currentIteration * period || 0;
	}
	const isReversed = _reversed ^ (_alternate && isOdd);
	const _ease =
		/** @type {Renderable} */
		tickable._ease;
	let iterationTime = isCurrentTimeEqualOrAboveDuration
		? isReversed
			? 0
			: duration
		: isReversed
			? iterationDuration - iterationElapsedTime
			: iterationElapsedTime;
	if (_ease && iterationTime > 0 && iterationTime < iterationDuration)
		iterationTime = iterationDuration * _ease(iterationTime / iterationDuration) || 0;
	const isRunningBackwards = (
		parent ? parent.backwards : tickableAbsoluteTime < tickablePrevAbsoluteTime
	)
		? !isReversed
		: !!isReversed;
	tickable._currentTime = tickableAbsoluteTime;
	tickable._iterationTime = iterationTime;
	tickable.backwards = isRunningBackwards;
	if (isCurrentTimeAboveZero && !tickable.began && !(parent && !parent.began)) {
		tickable.began = true;
		if (!muteCallbacks && !(parent && isRunningBackwards)) {
			tickable.onBegin(tickable);
		}
	} else if (tickableAbsoluteTime <= 0 && !_hasChildren) {
		tickable.began = false;
	}
	if (
		!muteCallbacks &&
		!_hasChildren &&
		isCurrentTimeAboveZero &&
		tickable._currentIteration !== _currentIteration
	) {
		tickable.onLoop(tickable);
	}
	const renderStartTime = parent ? tickableStartTime : 0;
	const tickableLaterTime =
		tickableAbsoluteTime > tickablePrevAbsoluteTime
			? tickableAbsoluteTime
			: tickablePrevAbsoluteTime;
	const tickableEarlierTime =
		tickableAbsoluteTime < tickablePrevAbsoluteTime
			? tickableAbsoluteTime
			: tickablePrevAbsoluteTime;
	if (
		forcedTick || // Skip a move that stays before the start or past the end, it changes no value.
		// Render the end also on a frame that the frame rate skips.
		// Render a move back to the start on that frame too, the next update stays before the start and writes no value.
		((tickMode === tickModes.AUTO ||
			isCurrentTimeEqualOrAboveDuration ||
			(!isCurrentTimeAboveZero && tickablePrevTime > 0)) &&
			tickableLaterTime >= renderStartTime &&
			tickableEarlierTime <= duration)
	) {
		const tickableSkippedTime = tickable._skippedTime;
		tickable._skippedTime = 0;
		const isPrevOrCurrentTimeAboveZero = isCurrentTimeAboveZero || tickablePrevTime > 0;
		if (isPrevOrCurrentTimeAboveZero) {
			tickable._deltaTime = tickableCurrentTime - tickablePrevTime + tickableSkippedTime;
			if (!muteCallbacks && tickable.onBeforeUpdate !== noop) {
				tickable.onBeforeUpdate(tickable);
				if (parent)
					parent.updateTakeovers(tickable._offset + (time + tickableDelay) / tickable._speed);
			}
		}
		if (!_hasChildren) {
			const forcedRender =
				forcedTick || (isRunningBackwards ? deltaTime * -1 : deltaTime) >= globals.tickThreshold;
			let tween =
				/** @type {Tween} */
				/** @type {JSAnimation} */
				tickable._head;
			let tweenTarget;
			let tweenStyle;
			let tweenTargetTransforms;
			let tweenTargetTransformsProperties;
			let tweenTargetTransformsStyle;
			let tweenTransformsNeedUpdate = 0;
			const hasSharedProgress =
				/** @type {JSAnimation} */
				tickable._hasSharedProgress;
			if (
				/** @type {JSAnimation} */
				tickable._hasSimpleTweens
			) {
				hasRendered =
					/*#__NOINLINE__*/
					renderSimpleTweens(
						tween,
						iterationTime,
						forcedRender,
						internalRender,
						hasSharedProgress,
						muteCallbacks,
					);
			} else {
				let sharedProgress = NaN;
				for (; tween; tween = tween._next) {
					if (
						!internalRender &&
						(tween._isOverridden ||
							iterationTime < tween._keyStart ||
							iterationTime >= tween._keyEnd)
					) {
						tween._currentTime = NaN;
						continue;
					}
					const tweenComposition = tween._composition;
					const tweenHasComposition = tweenComposition !== compositionTypes.none;
					const tweenTimeFromStart = iterationTime - tween._startTime;
					const tweenNewTime = clamp(tweenTimeFromStart, 0, tween._changeDuration);
					if (
						internalRender ||
						forcedRender ||
						tweenNewTime !== tween._currentTime ||
						tweenTimeFromStart === 0
					) {
						if (!internalRender) tween._currentTime = tweenNewTime;
						const tweenProgress = !hasSharedProgress
							? tween._ease(tweenNewTime / tween._updateDuration)
							: sharedProgress === sharedProgress
								? sharedProgress
								: (sharedProgress = tween._ease(tweenNewTime / tween._updateDuration));
						const tweenModifier = tween._modifier;
						const tweenValueType = tween._valueType;
						const tweenType = tween._tweenType;
						const tweenIsObject = tweenType === tweenTypes.OBJECT;
						const tweenIsNumber = tweenValueType === valueTypes.NUMBER;
						const tweenPrecision =
							(tweenIsNumber && tweenIsObject) || tweenProgress === 0 || tweenProgress === 1
								? -1
								: globals.precision;
						let value;
						let number;
						if (tweenIsNumber) {
							value = number =
								/** @type {Number} */
								tweenModifier(
									round(lerp(tween._fromNumber, tween._toNumber, tweenProgress), tweenPrecision),
								);
						} else if (tweenValueType === valueTypes.UNIT) {
							number =
								/** @type {Number} */
								tweenModifier(
									round(lerp(tween._fromNumber, tween._toNumber, tweenProgress), tweenPrecision),
								);
							value = `${number}${tween._unit}`;
						} else if (tweenValueType === valueTypes.COLOR) {
							const tweenNumbers = tween._numbers;
							const tweenFromNumbers = tween._fromNumbers;
							const tweenToNumbers = tween._toNumbers;
							const tweenRemaining = 1 - tweenProgress;
							const fromRed = tweenFromNumbers[0],
								fromGreen = tweenFromNumbers[1],
								fromBlue = tweenFromNumbers[2];
							const toRed = tweenToNumbers[0],
								toGreen = tweenToNumbers[1],
								toBlue = tweenToNumbers[2];
							tweenNumbers[0] =
								/** @type {Number} */
								tweenModifier(
									Math.sqrt(fromRed * fromRed * tweenRemaining + toRed * toRed * tweenProgress),
								);
							tweenNumbers[1] =
								/** @type {Number} */
								tweenModifier(
									Math.sqrt(
										fromGreen * fromGreen * tweenRemaining + toGreen * toGreen * tweenProgress,
									),
								);
							tweenNumbers[2] =
								/** @type {Number} */
								tweenModifier(
									Math.sqrt(fromBlue * fromBlue * tweenRemaining + toBlue * toBlue * tweenProgress),
								);
							tweenNumbers[3] =
								/** @type {Number} */
								tweenModifier(lerp(tweenFromNumbers[3], tweenToNumbers[3], tweenProgress));
							if (!tween._setter || internalRender) {
								value = `rgba(${round(tweenNumbers[0], 0)},${round(tweenNumbers[1], 0)},${round(tweenNumbers[2], 0)},${tweenNumbers[3]})`;
							}
						} else if (tweenValueType === valueTypes.COMPLEX) {
							value = composeComplexValue(
								tween,
								tweenProgress,
								tweenPrecision,
								!tween._setter || !!internalRender || tweenComposition === compositionTypes.blend,
							);
						}
						if (tweenHasComposition) {
							tween._number = number;
						}
						if (!internalRender && tweenComposition !== compositionTypes.blend) {
							const tweenProperty = tween.property;
							tweenTarget = tween.target;
							if (tween._setter) {
								tween._setter(tweenTarget, number, tween, muteCallbacks);
							} else if (tweenIsObject) {
								tweenTarget[tweenProperty] = value;
							} else if (tweenType === tweenTypes.ATTRIBUTE) {
								tweenTarget.setAttribute(
									tweenProperty,
									/** @type {String} */
									value,
								);
							} else {
								tweenStyle = /** @type {DOMTarget} */ tweenTarget.style;
								if (tweenType === tweenTypes.TRANSFORM) {
									if (tweenTarget !== tweenTargetTransforms) {
										if (tweenTransformsNeedUpdate) {
											tweenTargetTransformsStyle.transform = buildTransformString(
												tweenTargetTransformsProperties,
											);
											tweenTransformsNeedUpdate = 0;
										}
										tweenTargetTransforms = tweenTarget;
										tweenTargetTransformsStyle = tweenStyle;
										tweenTargetTransformsProperties = tweenTarget[transformsSymbol];
									}
									tweenTargetTransformsProperties[tweenProperty] = value;
									tweenTransformsNeedUpdate = 1;
								} else if (tweenType === tweenTypes.CSS) {
									tweenStyle[tweenProperty] = value;
								} else if (tweenType === tweenTypes.CSS_VAR) {
									tweenStyle.setProperty(
										tweenProperty,
										/** @type {String} */
										value,
									);
								}
							}
							hasRendered = 1;
						} else {
							tween._value = value;
						}
					}
				}
				if (tweenTransformsNeedUpdate)
					tweenTargetTransformsStyle.transform = buildTransformString(
						tweenTargetTransformsProperties,
					);
			}
			if (!isPrevOrCurrentTimeAboveZero) hasRendered = 0;
			if (!muteCallbacks && hasRendered && /** @type {JSAnimation} */ tickable.onRender !== noop) {
				tickable.onRender(
					/** @type {JSAnimation} */
					tickable,
				);
			}
		}
		if (!muteCallbacks && isPrevOrCurrentTimeAboveZero && tickable.onUpdate !== noop) {
			tickable.onUpdate(tickable);
		}
	} else if (tickMode === tickModes.NONE) {
		tickable._skippedTime = isCurrentTimeAboveZero
			? tickable._skippedTime + tickableCurrentTime - tickablePrevTime
			: 0;
	}
	if (parent && isSetter) {
		if (
			// (tickableAbsoluteTime > 0 instead) of (tickableAbsoluteTime >= duration) to prevent floating point precision issues
			// see: https://github.com/juliangarnier/anime/issues/1088
			parent.began &&
			completed === isRunningBackwards &&
			(isRunningBackwards ? tickableAbsoluteTime <= minValue : tickableAbsoluteTime > 0)
		) {
			if (!muteCallbacks) tickable.onComplete(tickable);
			tickable.completed = !isRunningBackwards;
		}
	} else if (isCurrentTimeAboveZero && isCurrentTimeEqualOrAboveDuration) {
		if (iterationCount === Infinity) {
			tickable._startTime += tickable._duration;
		} else if (tickable._currentIteration >= iterationCount - 1) {
			tickable.paused = true;
			if (!completed && !_hasChildren) {
				tickable.completed = true;
				if (!muteCallbacks && !(parent && (isRunningBackwards || !parent.began))) {
					tickable.onComplete(tickable);
					tickable._resolve(tickable);
				}
			}
		}
	} else {
		tickable.completed = false;
	}
	return hasRendered;
};
/** @line 90 */
(e, t, s, i, r) => {
	let o = e.parent,
		n = e._duration,
		a = e.completed,
		l = e._iterationDuration,
		c = e.iterationCount,
		h = e._currentIteration,
		u = e._loopDelay,
		d = e._reversed,
		m = e._alternate,
		p = e._hasChildren,
		f = e._delay,
		g = e._currentTime,
		T = +t,
		b = f > 0 ? -f : 0,
		w = R(g, b, n),
		x = R(T, b, n),
		N = T - g,
		X = x > 0,
		k = x >= n,
		st = n <= W,
		J = r === Ot.FORCE,
		L = 0,
		Y = T,
		Z = 0;
	if (c > 1) {
		let U = l + u,
			yt = (x + d * u) / U,
			y = Re(~~(yt + Pt(yt) * 1e-15), c - 1);
		((e._currentIteration = k ? c - 1 : Ue(y, 0)),
			(L = e._currentIteration % 2),
			(Y = x - y * U || 0));
	}
	let G = d ^ (m && L),
		P = e._ease,
		M = k ? (G ? 0 : n) : G ? l - Y : Y;
	P && M > 0 && M < l && (M = l * P(M / l) || 0);
	let ot = (o ? o.backwards : T < g) ? !G : !!G;
	((e._currentTime = T),
		(e._iterationTime = M),
		(e.backwards = ot),
		X && !e.began && !(o && !o.began)
			? ((e.began = !0), !s && !(o && ot) && e.onBegin(e))
			: T <= 0 && !p && (e.began = !1),
		!s && !p && X && e._currentIteration !== h && e.onLoop(e));
	let nt = o ? b : 0,
		K = T > g ? T : g,
		gt = T < g ? T : g;
	if (J || ((r === Ot.AUTO || k || (!X && w > 0)) && K >= nt && gt <= n)) {
		let U = e._skippedTime;
		e._skippedTime = 0;
		let yt = X || w > 0;
		if (
			(yt &&
				((e._deltaTime = x - w + U),
				!s &&
					e.onBeforeUpdate !== V &&
					(e.onBeforeUpdate(e), o && o.updateTakeovers(e._offset + (t + f) / e._speed))),
			!p)
		) {
			let y = J || (ot ? N * -1 : N) >= O.tickThreshold,
				_ = e._head,
				A,
				I,
				z,
				D,
				B,
				q = 0,
				Rt = e._hasSharedProgress;
			if (e._hasSimpleTweens) Z = da(_, M, y, i, Rt, s);
			else {
				let Dt = NaN;
				for (; _; _ = _._next) {
					if (!i && (_._isOverridden || M < _._keyStart || M >= _._keyEnd)) {
						_._currentTime = NaN;
						continue;
					}
					let Q = _._composition,
						j = Q !== tt.none,
						mt = M - _._startTime,
						It = R(mt, 0, _._changeDuration);
					if (i || y || It !== _._currentTime || mt === 0) {
						i || (_._currentTime = It);
						let ut = Rt
								? Dt === Dt
									? Dt
									: (Dt = _._ease(It / _._updateDuration))
								: _._ease(It / _._updateDuration),
							pt = _._modifier,
							wt = _._valueType,
							$t = _._tweenType,
							St = $t === Et.OBJECT,
							at = wt === dt.NUMBER,
							Lt = (at && St) || ut === 0 || ut === 1 ? -1 : O.precision,
							vt,
							_t;
						if (at) vt = _t = pt(S(be(_._fromNumber, _._toNumber, ut), Lt));
						else if (wt === dt.UNIT)
							((_t = pt(S(be(_._fromNumber, _._toNumber, ut), Lt))), (vt = `${_t}${_._unit}`));
						else if (wt === dt.COLOR) {
							let E = _._numbers,
								H = _._fromNumbers,
								it = _._toNumbers,
								$ = 1 - ut,
								Tt = H[0],
								lt = H[1],
								Wt = H[2],
								zt = it[0],
								ge = it[1],
								Bs = it[2];
							((E[0] = pt(Math.sqrt(Tt * Tt * $ + zt * zt * ut))),
								(E[1] = pt(Math.sqrt(lt * lt * $ + ge * ge * ut))),
								(E[2] = pt(Math.sqrt(Wt * Wt * $ + Bs * Bs * ut))),
								(E[3] = pt(be(H[3], it[3], ut))),
								(!_._setter || i) &&
									(vt = `rgba(${S(E[0], 0)},${S(E[1], 0)},${S(E[2], 0)},${E[3]})`));
						} else wt === dt.COMPLEX && (vt = Zs(_, ut, Lt, !_._setter || !!i || Q === tt.blend));
						if ((j && (_._number = _t), !i && Q !== tt.blend)) {
							let E = _.property;
							((A = _.target),
								_._setter
									? _._setter(A, _t, _, s)
									: St
										? (A[E] = vt)
										: $t === Et.ATTRIBUTE
											? A.setAttribute(E, vt)
											: ((I = A.style),
												$t === Et.TRANSFORM
													? (A !== z &&
															(q && ((B.transform = Ws(D)), (q = 0)),
															(z = A),
															(B = I),
															(D = A[Oe])),
														(D[E] = vt),
														(q = 1))
													: $t === Et.CSS
														? (I[E] = vt)
														: $t === Et.CSS_VAR && I.setProperty(E, vt)),
								(Z = 1));
						} else _._value = vt;
					}
				}
				q && (B.transform = Ws(D));
			}
			(yt || (Z = 0), !s && Z && e.onRender !== V && e.onRender(e));
		}
		!s && yt && e.onUpdate !== V && e.onUpdate(e);
	} else r === Ot.NONE && (e._skippedTime = X ? e._skippedTime + x - w : 0);
	return (
		o && st
			? o.began && a === ot && (ot ? T <= W : T > 0) && (s || e.onComplete(e), (e.completed = !ot))
			: X && k
				? c === 1 / 0
					? (e._startTime += e._duration)
					: e._currentIteration >= c - 1 &&
						((e.paused = !0),
						!a &&
							!p &&
							((e.completed = !0),
							!s && !(o && (ot || !o.began)) && (e.onComplete(e), e._resolve(e))))
				: (e.completed = !1),
		Z
	);
};
/** @line 410 */
(tickable, time, muteCallbacks, internalRender, tickMode) => {
	const previousIteration = tickable._currentIteration;
	render(tickable, time, muteCallbacks, internalRender, tickMode);
	if (tickable._hasChildren)
		tickable.renderChildren(time, muteCallbacks, internalRender, tickMode, previousIteration);
};
/** @line 410 */
(e, t, s, i, r) => {
	let o = e._currentIteration;
	(je(e, t, s, i, r), e._hasChildren && e.renderChildren(t, s, i, r, o));
};
/** @line 423 */
(tween, progress) => {
	const modifier = tween._modifier;
	const valueType = tween._valueType;
	const isNumber = valueType === valueTypes.NUMBER;
	const precision =
		(isNumber && tween._tweenType === tweenTypes.OBJECT) || progress === 0 || progress === 1
			? -1
			: globals.precision;
	if (valueType === valueTypes.COMPLEX)
		return (tween._value = composeComplexValue(tween, progress, precision));
	if (valueType === valueTypes.COLOR) {
		const fromNumbers = tween._fromNumbers;
		const toNumbers = tween._toNumbers;
		const channel = (i) =>
			round(
				/** @type {Number} */
				modifier(
					Math.sqrt(
						fromNumbers[i] * fromNumbers[i] * (1 - progress) +
							toNumbers[i] * toNumbers[i] * progress,
					),
				),
				0,
			);
		return (tween._value = `rgba(${channel(0)},${channel(1)},${channel(2)},${modifier(lerp(fromNumbers[3], toNumbers[3], progress))})`);
	}
	const number = modifier(round(lerp(tween._fromNumber, tween._toNumber, progress), precision));
	return (tween._value = isNumber ? number : `${number}${tween._unit}`);
};
/** @line 423 */
(e, t) => {
	let s = e._modifier,
		i = e._valueType,
		r = i === dt.NUMBER,
		o = (r && e._tweenType === Et.OBJECT) || t === 0 || t === 1 ? -1 : O.precision;
	if (i === dt.COMPLEX) return (e._value = Zs(e, t, o));
	if (i === dt.COLOR) {
		let a = e._fromNumbers,
			l = e._toNumbers,
			c = (h) => S(s(Math.sqrt(a[h] * a[h] * (1 - t) + l[h] * l[h] * t)), 0);
		return (e._value = `rgba(${c(0)},${c(1)},${c(2)},${s(be(a[3], l[3], t))})`);
	}
	let n = s(S(be(e._fromNumber, e._toNumber, t), o));
	return (e._value = r ? n : `${n}${e._unit}`);
};
/** @line 432 */
(i) =>
	round(
		/** @type {Number} */
		modifier(
			Math.sqrt(
				fromNumbers[i] * fromNumbers[i] * (1 - progress) + toNumbers[i] * toNumbers[i] * progress,
			),
		),
		0,
	);
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/core/styles.js
 * @license MIT
 */
/** @line 36 */
((propertyName, target, tweenType) => {
    if (tweenType === tweenTypes.TRANSFORM) {
      const t = shortTransforms.get(propertyName);
      return t ? t : propertyName;
    } else if (tweenType === tweenTypes.CSS || // Handle special cases where properties like "strokeDashoffset" needs to be set as "stroke-dashoffset"
    // but properties like "baseFrequency" should stay in lowerCamelCase
    tweenType === tweenTypes.ATTRIBUTE && (isSvg(target) && propertyName in /** @type {DOMTarget} */
    target.style)) {
      return propertyNamesCache[propertyName] || (propertyNamesCache[propertyName] = toLowerCase(propertyName));
    } else {
      return propertyName;
    }
  });
/** @line 36 */
(e, t, s) => {
	if (s === Et.TRANSFORM) {
		let i = Ss.get(e);
		return i || e;
	} else
		return s === Et.CSS || (s === Et.ATTRIBUTE && ts(t) && e in t.style)
			? rn[e] || (rn[e] = ws(e))
			: e;
};
/** @line 58 */
(renderable, inlineStylesOnly = false) => {
	if (renderable._hasChildren) {
		forEachChildren(renderable, (child) => revertValues(child, inlineStylesOnly), true);
	} else {
		const animation =
			/** @type {JSAnimation} */
			renderable;
		animation.pause();
		let previousTween = null;
		forEachChildren(animation, (tween) => {
			if (tween._composition === compositionTypes.muted) return;
			const tweenProperty = tween.property;
			const tweenTarget = tween.target;
			const restoresProperty =
				!previousTween ||
				tweenTarget !== previousTween.target ||
				tweenProperty !== previousTween.property;
			previousTween = tween;
			if (restoresProperty) {
				const tweenType = tween._tweenType;
				const originalInlinedValue = tween._inlineValue;
				const tweenHadNoInlineValue =
					originalInlinedValue === noOriginalValueSymbol ||
					isNil(originalInlinedValue) ||
					originalInlinedValue === emptyString;
				if (tween._setter) {
					if (!inlineStylesOnly && !tweenHadNoInlineValue) {
						const { d, n } = decomposeRawValue(originalInlinedValue);
						if (d) {
							const numbers = tween._numbers;
							for (let i = 0, l = d.length; i < l; i++) numbers[i] = d[i];
						} else {
							tween._number = n;
						}
						tween._setter(tweenTarget, tween._number, tween, 1);
					}
				} else if (tweenType === tweenTypes.OBJECT) {
					if (!inlineStylesOnly && originalInlinedValue !== noOriginalValueSymbol) {
						tweenTarget[tweenProperty] = originalInlinedValue;
					}
				} else if (tweenTarget[isDomSymbol]) {
					if (tweenType === tweenTypes.ATTRIBUTE) {
						if (!inlineStylesOnly) {
							if (tweenHadNoInlineValue) {
								tweenTarget.removeAttribute(tweenProperty);
							} else {
								tweenTarget.setAttribute(
									tweenProperty,
									/** @type {String} */
									originalInlinedValue,
								);
							}
						}
					} else {
						const targetStyle =
							/** @type {DOMTarget} */
							tweenTarget.style;
						if (tweenType === tweenTypes.TRANSFORM) {
							const cachedTransforms = tweenTarget[transformsSymbol];
							if (tweenHadNoInlineValue) {
								delete cachedTransforms[tweenProperty];
							} else {
								cachedTransforms[tweenProperty] = originalInlinedValue;
							}
							if (!Object.keys(cachedTransforms).length) {
								targetStyle.removeProperty("transform");
							} else {
								targetStyle.transform = buildTransformString(cachedTransforms);
							}
						} else {
							if (tweenHadNoInlineValue) {
								targetStyle.removeProperty(toLowerCase(tweenProperty));
							} else {
								targetStyle[tweenProperty] = originalInlinedValue;
							}
						}
					}
				}
			}
			if (tweenTarget[isDomSymbol] && animation._tail === tween) {
				animation.targets.forEach((t) => {
					if (t.getAttribute && t.getAttribute("style") === emptyString) {
						t.removeAttribute("style");
					}
				});
			}
		});
	}
	return renderable;
};
/** @line 58 */
(e, t = !1) => {
	if (e._hasChildren) rt(e, (s) => As(s, t), !0);
	else {
		let s = e;
		s.pause();
		let i = null;
		rt(s, (r) => {
			if (r._composition === tt.muted) return;
			let o = r.property,
				n = r.target,
				a = !i || n !== i.target || o !== i.property;
			if (((i = r), a)) {
				let l = r._tweenType,
					c = r._inlineValue,
					h = c === Je || ms(c) || c === Te;
				if (r._setter) {
					if (!t && !h) {
						let { d: u, n: d } = Ut(c);
						if (u) {
							let m = r._numbers;
							for (let p = 0, f = u.length; p < f; p++) m[p] = u[p];
						} else r._number = d;
						r._setter(n, r._number, r, 1);
					}
				} else if (l === Et.OBJECT) !t && c !== Je && (n[o] = c);
				else if (n[ye])
					if (l === Et.ATTRIBUTE) t || (h ? n.removeAttribute(o) : n.setAttribute(o, c));
					else {
						let u = n.style;
						if (l === Et.TRANSFORM) {
							let d = n[Oe];
							(h ? delete d[o] : (d[o] = c),
								Object.keys(d).length ? (u.transform = Ws(d)) : u.removeProperty("transform"));
						} else h ? u.removeProperty(ws(o)) : (u[o] = c);
					}
			}
			n[ye] &&
				s._tail === r &&
				s.targets.forEach((l) => {
					l.getAttribute && l.getAttribute("style") === Te && l.removeAttribute("style");
				});
		});
	}
	return e;
};
/** @line 68 */
(tween) => {
	if (tween._composition === compositionTypes.muted) return;
	const tweenProperty = tween.property;
	const tweenTarget = tween.target;
	const restoresProperty =
		!previousTween ||
		tweenTarget !== previousTween.target ||
		tweenProperty !== previousTween.property;
	previousTween = tween;
	if (restoresProperty) {
		const tweenType = tween._tweenType;
		const originalInlinedValue = tween._inlineValue;
		const tweenHadNoInlineValue =
			originalInlinedValue === noOriginalValueSymbol ||
			isNil(originalInlinedValue) ||
			originalInlinedValue === emptyString;
		if (tween._setter) {
			if (!inlineStylesOnly && !tweenHadNoInlineValue) {
				const { d, n } = decomposeRawValue(originalInlinedValue);
				if (d) {
					const numbers = tween._numbers;
					for (let i = 0, l = d.length; i < l; i++) numbers[i] = d[i];
				} else {
					tween._number = n;
				}
				tween._setter(tweenTarget, tween._number, tween, 1);
			}
		} else if (tweenType === tweenTypes.OBJECT) {
			if (!inlineStylesOnly && originalInlinedValue !== noOriginalValueSymbol) {
				tweenTarget[tweenProperty] = originalInlinedValue;
			}
		} else if (tweenTarget[isDomSymbol]) {
			if (tweenType === tweenTypes.ATTRIBUTE) {
				if (!inlineStylesOnly) {
					if (tweenHadNoInlineValue) {
						tweenTarget.removeAttribute(tweenProperty);
					} else {
						tweenTarget.setAttribute(
							tweenProperty,
							/** @type {String} */
							originalInlinedValue,
						);
					}
				}
			} else {
				const targetStyle =
					/** @type {DOMTarget} */
					tweenTarget.style;
				if (tweenType === tweenTypes.TRANSFORM) {
					const cachedTransforms = tweenTarget[transformsSymbol];
					if (tweenHadNoInlineValue) {
						delete cachedTransforms[tweenProperty];
					} else {
						cachedTransforms[tweenProperty] = originalInlinedValue;
					}
					if (!Object.keys(cachedTransforms).length) {
						targetStyle.removeProperty("transform");
					} else {
						targetStyle.transform = buildTransformString(cachedTransforms);
					}
				} else {
					if (tweenHadNoInlineValue) {
						targetStyle.removeProperty(toLowerCase(tweenProperty));
					} else {
						targetStyle[tweenProperty] = originalInlinedValue;
					}
				}
			}
		}
	}
	if (tweenTarget[isDomSymbol] && animation._tail === tween) {
		animation.targets.forEach((t) => {
			if (t.getAttribute && t.getAttribute("style") === emptyString) {
				t.removeAttribute("style");
			}
		});
	}
};
/** @line 68 */
(r) => {
	if (r._composition === tt.muted) return;
	let o = r.property,
		n = r.target,
		a = !i || n !== i.target || o !== i.property;
	if (((i = r), a)) {
		let l = r._tweenType,
			c = r._inlineValue,
			h = c === Je || ms(c) || c === Te;
		if (r._setter) {
			if (!t && !h) {
				let { d: u, n: d } = Ut(c);
				if (u) {
					let m = r._numbers;
					for (let p = 0, f = u.length; p < f; p++) m[p] = u[p];
				} else r._number = d;
				r._setter(n, r._number, r, 1);
			}
		} else if (l === Et.OBJECT) !t && c !== Je && (n[o] = c);
		else if (n[ye])
			if (l === Et.ATTRIBUTE) t || (h ? n.removeAttribute(o) : n.setAttribute(o, c));
			else {
				let u = n.style;
				if (l === Et.TRANSFORM) {
					let d = n[Oe];
					(h ? delete d[o] : (d[o] = c),
						Object.keys(d).length ? (u.transform = Ws(d)) : u.removeProperty("transform"));
				} else h ? u.removeProperty(ws(o)) : (u[o] = c);
			}
	}
	n[ye] &&
		s._tail === r &&
		s.targets.forEach((l) => {
			l.getAttribute && l.getAttribute("style") === Te && l.removeAttribute("style");
		});
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/core/targets.js
 * @license MIT
 */
/** @line 36 */
(target) => {
	const lookups = target[replaceLookupsSymbol];
	if (lookups !== true && lookups[lookupsOwnerSymbol] === target) return lookups;
	let own = proxyLookups.get(target);
	if (!own) proxyLookups.set(target, (own = /* @__PURE__ */ Object.create(null)));
	return own;
};
/** @line 36 */
(e) => {
	let t = e[Ke];
	if (t !== !0 && t[Ir] === e) return t;
	let s = qr.get(e);
	return (s || qr.set(e, (s = Object.create(null))), s);
};
/** @line 36 */
(e) => {
	let t = e[p];
	if (!0 !== t && t[c] === e) return t;
	let i = ti.get(e);
	return (i || ti.set(e, (i = Object.create(null))), i);
};
/** @line 55 */
(function getNodeList(v) {
	const n = isStr(v) ? scope.root.querySelectorAll(v) : v;
	if (n instanceof NodeList || n instanceof HTMLCollection) return n;
});
/** @line 75 */
(function parseTargets(targets) {
	if (isNil(targets))
		return (
			/** @type {TargetsArray} */
			[]
		);
	if (!isBrowser)
		return (
			/** @type {JSTargetsArray} */
			(isArr(targets) && targets.flat(Infinity)) || [targets]
		);
	if (isArr(targets)) {
		const flattened =
			/** @type {TargetSelector[]} */
			targets.flat(Infinity);
		const parsed = [];
		let seen = null;
		for (let i = 0, l = flattened.length; i < l; i++) {
			const item = flattened[i];
			const nodeList2 = getNodeList(item);
			for (let j = 0, jl = nodeList2 ? nodeList2.length : 1; j < jl; j++) {
				const target =
					/** @type {Target} */
					nodeList2 ? nodeList2[j] : item;
				if (isNil(target) || (seen ? seen.has(target) : parsed.includes(target))) continue;
				parsed.push(target);
				if (seen) seen.add(target);
				else if (parsed.length > dedupeSetThreshold) seen = new Set(parsed);
			}
		}
		return parsed;
	}
	const nodeList = getNodeList(targets);
	if (nodeList)
		return (
			/** @type {DOMTargetsArray} */
			Array.from(nodeList)
		);
	return (
		/** @type {TargetsArray} */
		[targets]
	);
});
/** @line 75 */
(function Ht(e) {
	if (ms(e)) return [];
	if (!oe) return (Nt(e) && e.flat(1 / 0)) || [e];
	if (Nt(e)) {
		let s = e.flat(1 / 0),
			i = [],
			r = null;
		for (let o = 0, n = s.length; o < n; o++) {
			let a = s[o],
				l = Yi(a);
			for (let c = 0, h = l ? l.length : 1; c < h; c++) {
				let u = l ? l[c] : a;
				ms(u) ||
					(r ? r.has(u) : i.includes(u)) ||
					(i.push(u), r ? r.add(u) : i.length > ua && (r = new Set(i)));
			}
		}
		return i;
	}
	let t = Yi(e);
	return t ? Array.from(t) : [e];
});
/** @line 75 */
(function tn(e) {
	if (U(e)) return [];
	if (!r) return (F(e) && e.flat(1 / 0)) || [e];
	if (F(e)) {
		let t = e.flat(1 / 0),
			i = [],
			s = null;
		for (let e = 0, r = t.length; e < r; e++) {
			let r = t[e],
				n = tr(r);
			for (let e = 0, t = n ? n.length : 1; e < t; e++) {
				let t = n ? n[e] : r;
				!(U(t) || (s ? s.has(t) : i.includes(t))) &&
					(i.push(t), s ? s.add(t) : i.length > 128 && (s = new Set(i)));
			}
		}
		return i;
	}
	let t = tr(e);
	return t ? Array.from(t) : [e];
});
/** @line 118 */
(function registerTargets(targets) {
	const parsedTargetsArray = parseTargets(targets);
	for (let i = 0, l = parsedTargetsArray.length; i < l; i++) {
		const target = parsedTargetsArray[i];
		if (!target[replaceLookupsSymbol]) {
			const lookups = /* @__PURE__ */ Object.create(null);
			lookups[lookupsOwnerSymbol] = target;
			target[replaceLookupsSymbol] = lookups;
			if (target[replaceLookupsSymbol] !== lookups) {
				target[replaceLookupsSymbol] = true;
				proxyLookups.set(target, lookups);
			}
			const isSvgType = isSvg(target);
			const isDom =
				/** @type {DOMTarget} */
				target.nodeType || isSvgType;
			if (isDom) {
				target[isDomSymbol] = true;
				target[isSvgSymbol] = isSvgType;
				target[transformsSymbol] = {};
			}
		}
	}
	return parsedTargetsArray;
});
/** @line 118 */
(function de(e) {
	let t = Ht(e);
	for (let s = 0, i = t.length; s < i; s++) {
		let r = t[s];
		if (!r[Ke]) {
			let o = Object.create(null);
			((o[Ir] = r), (r[Ke] = o), r[Ke] !== o && ((r[Ke] = !0), qr.set(r, o)));
			let n = ts(r);
			(r.nodeType || n) && ((r[ye] = !0), (r[xs] = n), (r[Oe] = {}));
		}
	}
	return t;
});
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/core/transforms.js
 * @license MIT
 */
/** @line 24 */
(target, propName, inlineValueStore2) => {
	const inlineTransforms = target.style.transform;
	if (inlineTransforms) {
		const cachedTransforms = target[transformsSymbol];
		let pos = 0;
		const len = inlineTransforms.length;
		while (pos < len) {
			while (pos < len && inlineTransforms.charCodeAt(pos) === 32) pos++;
			if (pos >= len) break;
			const nameStart = pos;
			while (pos < len && inlineTransforms.charCodeAt(pos) !== 40) pos++;
			if (pos >= len) break;
			const name = inlineTransforms.substring(nameStart, pos);
			let depth = 1;
			const valueStart = pos + 1;
			let c1 = -1,
				c2 = -1;
			pos++;
			while (pos < len && depth > 0) {
				const c = inlineTransforms.charCodeAt(pos);
				if (c === 40) depth++;
				else if (c === 41) depth--;
				else if (c === 44 && depth === 1) {
					if (c1 === -1) c1 = pos;
					else if (c2 === -1) c2 = pos;
				}
				pos++;
			}
			const valueEnd = pos - 1;
			const axes =
				name === "translate" || name === "translate3d"
					? "translate"
					: name === "scale" || name === "scale3d"
						? "scale"
						: null;
			if (!axes) {
				cachedTransforms[name] = inlineTransforms.substring(valueStart, valueEnd);
			} else if (c1 === -1) {
				cachedTransforms[axes === "scale" ? axes : "translateX"] = inlineTransforms
					.substring(valueStart, valueEnd)
					.trim();
			} else {
				cachedTransforms[axes + "X"] = inlineTransforms.substring(valueStart, c1).trim();
				cachedTransforms[axes + "Y"] = inlineTransforms
					.substring(c1 + 1, c2 === -1 ? valueEnd : c2)
					.trim();
				if (c2 !== -1)
					cachedTransforms[axes + "Z"] = inlineTransforms.substring(c2 + 1, valueEnd).trim();
			}
		}
		const cached = cachedTransforms[propName];
		if (!isUnd(cached)) {
			if (inlineValueStore2) inlineValueStore2.value = cached;
			return cached;
		}
	}
	return stringStartsWith(propName, "scale")
		? "1"
		: stringStartsWith(propName, "rotate") || stringStartsWith(propName, "skew")
			? "0deg"
			: "0px";
};
/** @line 24 */
(e, t, s) => {
	let i = e.style.transform;
	if (i) {
		let r = e[Oe],
			o = 0,
			n = i.length;
		for (; o < n;) {
			for (; o < n && i.charCodeAt(o) === 32;) o++;
			if (o >= n) break;
			let l = o;
			for (; o < n && i.charCodeAt(o) !== 40;) o++;
			if (o >= n) break;
			let c = i.substring(l, o),
				h = 1,
				u = o + 1,
				d = -1,
				m = -1;
			for (o++; o < n && h > 0;) {
				let g = i.charCodeAt(o);
				(g === 40
					? h++
					: g === 41
						? h--
						: g === 44 && h === 1 && (d === -1 ? (d = o) : m === -1 && (m = o)),
					o++);
			}
			let p = o - 1,
				f =
					c === "translate" || c === "translate3d"
						? "translate"
						: c === "scale" || c === "scale3d"
							? "scale"
							: null;
			f
				? d === -1
					? (r[f === "scale" ? f : "translateX"] = i.substring(u, p).trim())
					: ((r[f + "X"] = i.substring(u, d).trim()),
						(r[f + "Y"] = i.substring(d + 1, m === -1 ? p : m).trim()),
						m !== -1 && (r[f + "Z"] = i.substring(m + 1, p).trim()))
				: (r[c] = i.substring(u, p));
		}
		let a = r[t];
		if (!v(a)) return (s && (s.value = a), a);
	}
	return kt(t, "scale") ? "1" : kt(t, "rotate") || kt(t, "skew") ? "0deg" : "0px";
};
/** @line 24 */
(e, t, i) => {
	let s = e.style.transform;
	if (s) {
		let r = e[d],
			n = 0,
			a = s.length;
		for (; n < a;) {
			for (; n < a && 32 === s.charCodeAt(n);) n++;
			if (n >= a) break;
			let e = n;
			for (; n < a && 40 !== s.charCodeAt(n);) n++;
			if (n >= a) break;
			let t = s.substring(e, n),
				i = 1,
				l = n + 1,
				o = -1,
				h = -1;
			for (n++; n < a && i > 0;) {
				let e = s.charCodeAt(n);
				(40 === e
					? i++
					: 41 === e
						? i--
						: 44 === e && 1 === i && (-1 === o ? (o = n) : -1 === h && (h = n)),
					n++);
			}
			let d = n - 1,
				u =
					"translate" === t || "translate3d" === t
						? "translate"
						: "scale" === t || "scale3d" === t
							? "scale"
							: null;
			u
				? -1 === o
					? (r["scale" === u ? u : "translateX"] = s.substring(l, d).trim())
					: ((r[u + "X"] = s.substring(l, o).trim()),
						(r[u + "Y"] = s.substring(o + 1, -1 === h ? d : h).trim()),
						-1 !== h && (r[u + "Z"] = s.substring(h + 1, d).trim()))
				: (r[t] = s.substring(l, d));
		}
		let l = r[t];
		if (!W(l)) return (i && (i.value = l), l);
	}
	return O(t, "scale") ? "1" : O(t, "rotate") || O(t, "skew") ? "0deg" : "0px";
};
/** @line 87 */
(props) => {
	let str = emptyString;
	if (props.perspective !== void 0) str += `perspective(${props.perspective}) `;
	const x = props.translateX;
	const y = props.translateY;
	const z = props.translateZ;
	if (x !== void 0 && y !== void 0) {
		str += z !== void 0 ? `translate3d(${x},${y},${z}) ` : `translate(${x},${y}) `;
	} else {
		if (x !== void 0) str += `translateX(${x}) `;
		if (y !== void 0) str += `translateY(${y}) `;
		if (z !== void 0) str += `translateZ(${z}) `;
	}
	if (props.rotate !== void 0) str += `rotate(${props.rotate}) `;
	if (props.rotateX !== void 0) str += `rotateX(${props.rotateX}) `;
	if (props.rotateY !== void 0) str += `rotateY(${props.rotateY}) `;
	if (props.rotateZ !== void 0) str += `rotateZ(${props.rotateZ}) `;
	if (props.rotate3d !== void 0) str += `rotate3d(${props.rotate3d}) `;
	const scale = props.scale;
	const sx = props.scaleX;
	const sy = props.scaleY;
	const sz = props.scaleZ;
	if (scale !== void 0) str += `scale(${scale}) `;
	if (scale === void 0 && sx !== void 0 && sy !== void 0) {
		str += sz !== void 0 ? `scale3d(${sx},${sy},${sz}) ` : `scale(${sx},${sy}) `;
	} else {
		if (sx !== void 0) str += `scaleX(${sx}) `;
		if (sy !== void 0) str += `scaleY(${sy}) `;
		if (sz !== void 0) str += `scaleZ(${sz}) `;
	}
	if (props.skew !== void 0) str += `skew(${props.skew}) `;
	if (props.skewX !== void 0) str += `skewX(${props.skewX}) `;
	if (props.skewY !== void 0) str += `skewY(${props.skewY}) `;
	if (props.matrix !== void 0) str += `matrix(${props.matrix}) `;
	if (props.matrix3d !== void 0) str += `matrix3d(${props.matrix3d}) `;
	return str;
};
/** @line 87 */
(e) => {
	let t = Te;
	e.perspective !== void 0 && (t += `perspective(${e.perspective}) `);
	let s = e.translateX,
		i = e.translateY,
		r = e.translateZ;
	(s !== void 0 && i !== void 0
		? (t += r !== void 0 ? `translate3d(${s},${i},${r}) ` : `translate(${s},${i}) `)
		: (s !== void 0 && (t += `translateX(${s}) `),
			i !== void 0 && (t += `translateY(${i}) `),
			r !== void 0 && (t += `translateZ(${r}) `)),
		e.rotate !== void 0 && (t += `rotate(${e.rotate}) `),
		e.rotateX !== void 0 && (t += `rotateX(${e.rotateX}) `),
		e.rotateY !== void 0 && (t += `rotateY(${e.rotateY}) `),
		e.rotateZ !== void 0 && (t += `rotateZ(${e.rotateZ}) `),
		e.rotate3d !== void 0 && (t += `rotate3d(${e.rotate3d}) `));
	let o = e.scale,
		n = e.scaleX,
		a = e.scaleY,
		l = e.scaleZ;
	return (
		o !== void 0 && (t += `scale(${o}) `),
		o === void 0 && n !== void 0 && a !== void 0
			? (t += l !== void 0 ? `scale3d(${n},${a},${l}) ` : `scale(${n},${a}) `)
			: (n !== void 0 && (t += `scaleX(${n}) `),
				a !== void 0 && (t += `scaleY(${a}) `),
				l !== void 0 && (t += `scaleZ(${l}) `)),
		e.skew !== void 0 && (t += `skew(${e.skew}) `),
		e.skewX !== void 0 && (t += `skewX(${e.skewX}) `),
		e.skewY !== void 0 && (t += `skewY(${e.skewY}) `),
		e.matrix !== void 0 && (t += `matrix(${e.matrix}) `),
		e.matrix3d !== void 0 && (t += `matrix3d(${e.matrix3d}) `),
		t
	);
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/core/units.js
 * @license MIT
 */
/** @line 29 */
(el, currentNumber, currentUnit, unit, type, force = false) => {
	if (type === valueTypes.UNIT && currentUnit === unit) {
		return currentNumber;
	}
	const cachedKey = currentNumber + currentUnit + unit;
	const cached = convertedValuesCache[cachedKey];
	if (!isUnd(cached) && !force) {
		return cached;
	} else {
		let convertedValue;
		if (currentUnit in angleUnitsMap) {
			convertedValue = (currentNumber * angleUnitsMap[currentUnit]) / angleUnitsMap[unit];
		} else {
			const baseline = 100;
			const tempEl =
				/** @type {DOMTarget} */
				el.cloneNode();
			const parentNode = el.parentNode;
			const parentEl = parentNode && parentNode !== doc ? parentNode : doc.body;
			parentEl.appendChild(tempEl);
			const elStyle = tempEl.style;
			elStyle.cssText += "display:block;padding:0;border:0;min-width:0;max-width:none;flex:none;";
			elStyle.width = baseline + currentUnit;
			const currentUnitWidth =
				/** @type {HTMLElement} */
				tempEl.offsetWidth || baseline;
			elStyle.width = baseline + unit;
			const newUnitWidth =
				/** @type {HTMLElement} */
				tempEl.offsetWidth || baseline;
			const factor = currentUnitWidth / newUnitWidth;
			parentEl.removeChild(tempEl);
			convertedValue = factor * currentNumber;
		}
		convertedValuesCache[cachedKey] = convertedValue;
		return convertedValue;
	}
};
/** @line 29 */
(e, t, s, i, r, o = !1) => {
	if (r === dt.UNIT && s === i) return t;
	let n = t + s + i,
		a = tn[n];
	if (!v(a) && !o) return a;
	{
		let l;
		if (s in Wr) l = (t * Wr[s]) / Wr[i];
		else {
			let h = e.cloneNode(),
				u = e.parentNode,
				d = u && u !== F ? u : F.body;
			d.appendChild(h);
			let m = h.style;
			((m.cssText += "display:block;padding:0;border:0;min-width:0;max-width:none;flex:none;"),
				(m.width = 100 + s));
			let p = h.offsetWidth || 100;
			m.width = 100 + i;
			let f = h.offsetWidth || 100,
				g = p / f;
			(d.removeChild(h), (l = g * t));
		}
		return ((tn[n] = l), l);
	}
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/core/values.js
 * @license MIT
 */
/** @line 58 */
(value, target) => {
	const match = value.match(cssVariableMatchRgx);
	const element = target[isDomSymbol] ? target : document.documentElement;
	let computed = getComputedStyle(
		/** @type {HTMLElement} */
		element,
	)?.getPropertyValue(match[1]);
	if ((!computed || computed.trim() === emptyString) && match[2]) computed = match[2].trim();
	return computed || 0;
};
/** @line 58 */
(e, t) => {
	let s = e.match(Uo),
		i = t[ye] ? t : document.documentElement,
		r = getComputedStyle(i)?.getPropertyValue(s[1]);
	return ((!r || r.trim() === Te) && s[2] && (r = s[2].trim()), r || 0);
};
/** @line 75 */
(value, target, index, targets, prevTween) => {
	if (isFnc(value)) {
		const computed =
			/** @type {Function} */
			value(target, index, targets, prevTween);
		return !isNaN(+computed) ? +computed : computed || 0;
	}
	if (isStr(value) && stringStartsWith(value, cssVarPrefix)) {
		return resolveCssVar(
			/** @type {String} */
			value,
			target,
		);
	}
	return value;
};
/** @line 75 */
(e, t, s, i, r) => {
	if (et(e)) {
		let o = e(t, s, i, r);
		return isNaN(+o) ? o || 0 : +o;
	}
	return bt(e) && kt(e, Dr) ? ha(e, t) : e;
};
/** @line 95 */
(value, target, index, targets, prevTween) => {
	return isFnc(value) || (isStr(value) && stringStartsWith(value, cssVarPrefix))
		? () => getFunctionValue(value, target, index, targets, prevTween)
		: null;
};
/** @line 105 */
(target, prop) => {
	return !target[isDomSymbol]
		? tweenTypes.OBJECT
		: // Handle SVG attributes
			target[isSvgSymbol] && isValidSVGAttribute(target, prop)
			? tweenTypes.ATTRIBUTE
			: // Handle CSS Transform properties differently than CSS to allow individual animations
				validTransforms.includes(prop) || shortTransforms.get(prop)
				? tweenTypes.TRANSFORM
				: // CSS variables
					stringStartsWith(prop, "--")
					? tweenTypes.CSS_VAR
					: // All other CSS properties
						prop in /** @type {DOMTarget} */ target.style
						? tweenTypes.CSS
						: // Handle other DOM Attributes
							prop in target
							? tweenTypes.OBJECT
							: tweenTypes.ATTRIBUTE;
};
/** @line 105 */
(e, t) =>
	e[ye]
		? e[xs] && Wo(e, t)
			? Et.ATTRIBUTE
			: fs.includes(t) || Ss.get(t)
				? Et.TRANSFORM
				: kt(t, "--")
					? Et.CSS_VAR
					: t in e.style
						? Et.CSS
						: t in e
							? Et.OBJECT
							: Et.ATTRIBUTE
		: Et.OBJECT;
/** @line 126 */
(target, propName, inlineValueStore2) => {
	const inlineStyles = target.style[propName];
	if (inlineStyles && inlineValueStore2) {
		inlineValueStore2.value = inlineStyles;
	}
	const value =
		inlineStyles && !keywordTestRgx.test(inlineStyles)
			? inlineStyles
			: getComputedStyle(target[proxyTargetSymbol] || target).getPropertyValue(propName);
	return value === "auto" ? (globalThis.CSS?.supports(propName, "1px") ? "0px" : "0") : value;
};
/** @line 126 */
(e, t, s) => {
	let i = e.style[t];
	i && s && (s.value = i);
	let r = i && !Ho.test(i) ? i : getComputedStyle(e[Ii] || e).getPropertyValue(t);
	return r === "auto" ? (globalThis.CSS?.supports(t, "1px") ? "0px" : "0") : r;
};
/** @line 126 */
(e, t, i) => {
	let s = e.style[t];
	s && i && (i.value = s);
	let r = s && !D.test(s) ? s : getComputedStyle(e[u] || e).getPropertyValue(t);
	return "auto" === r ? (globalThis.CSS?.supports(t, "1px") ? "0px" : "0") : r;
};
/** @line 145 */
(target, propName, tweenType, inlineValueStore2) => {
	if (inlineValueStore2) inlineValueStore2.value = noOriginalValueSymbol;
	const type = !isUnd(tweenType) ? tweenType : getTweenType(target, propName);
	const adapterProp = resolveAdapterEntry(target, propName);
	if (adapterProp) {
		const value = adapterProp.get(target);
		if (inlineValueStore2) inlineValueStore2.value = value;
		return value == null ? 0 : value;
	}
	if (type === tweenTypes.OBJECT) {
		const value = target[propName];
		if (inlineValueStore2) inlineValueStore2.value = value;
		return value || 0;
	}
	if (type === tweenTypes.ATTRIBUTE) {
		const value =
			/** @type {DOMTarget} */
			target.getAttribute(propName);
		if (value && inlineValueStore2) inlineValueStore2.value = value;
		return value;
	}
	return type === tweenTypes.TRANSFORM
		? parseInlineTransforms(
				/** @type {DOMTarget} */
				target,
				propName,
				inlineValueStore2,
			)
		: type === tweenTypes.CSS_VAR
			? getCSSValue(
					/** @type {DOMTarget} */
					target,
					propName,
					inlineValueStore2,
				).trimStart()
			: getCSSValue(
					/** @type {DOMTarget} */
					target,
					propName,
					inlineValueStore2,
				);
};
/** @line 145 */
(e, t, s, i) => {
	i && (i.value = Je);
	let r = v(s) ? qs(e, t) : s,
		o = Bi(e, t);
	if (o) {
		let n = o.get(e);
		return (i && (i.value = n), n ?? 0);
	}
	if (r === Et.OBJECT) {
		let n = e[t];
		return (i && (i.value = n), n || 0);
	}
	if (r === Et.ATTRIBUTE) {
		let n = e.getAttribute(t);
		return (n && i && (i.value = n), n);
	}
	return r === Et.TRANSFORM
		? Ko(e, t, i)
		: r === Et.CSS_VAR
			? en(e, t, i).trimStart()
			: en(e, t, i);
};
/** @line 186 */
(rawValue) => {
	let type = valueTypes.NUMBER;
	let number = 0;
	let unit = null;
	let operator = null;
	let numbers = null;
	let strings = null;
	if (rawValue) {
		const num = +rawValue;
		if (!isNaN(num)) {
			number = num;
		} else {
			let str =
				/** @type {String} */
				rawValue;
			if (str[1] === "=") {
				operator = str[0];
				str = str.slice(2);
			}
			const unitMatch = str.includes(" ") ? false : unitsExecRgx.exec(str);
			if (unitMatch) {
				type = valueTypes.UNIT;
				number = +unitMatch[1];
				unit = unitMatch[2];
			} else if (operator) {
				number = +str;
			} else if (isCol(str)) {
				type = valueTypes.COLOR;
				numbers = convertColorStringValuesToRgbaArray(str);
			} else {
				const matchedNumbers = str.match(digitWithExponentRgx);
				type = valueTypes.COMPLEX;
				numbers = matchedNumbers ? matchedNumbers.map(Number) : [];
				strings = str.split(digitWithExponentRgx);
			}
		}
	}
	decomposedOriginalValue.t = type;
	decomposedOriginalValue.n = number;
	decomposedOriginalValue.u = unit;
	decomposedOriginalValue.o = operator;
	decomposedOriginalValue.d = numbers;
	decomposedOriginalValue.s = strings;
	return decomposedOriginalValue;
};
/** @line 186 */
(e) => {
	let t = dt.NUMBER,
		s = 0,
		i = null,
		r = null,
		o = null,
		n = null;
	if (e) {
		let a = +e;
		if (!isNaN(a)) s = a;
		else {
			let l = e;
			l[1] === "=" && ((r = l[0]), (l = l.slice(2)));
			let c = l.includes(" ") ? !1 : $i.exec(l);
			if (c) ((t = dt.UNIT), (s = +c[1]), (i = c[2]));
			else if (r) s = +l;
			else if (Mi(l)) ((t = dt.COLOR), (o = rs(l)));
			else {
				let h = l.match($r);
				((t = dt.COMPLEX), (o = h ? h.map(Number) : []), (n = l.split($r)));
			}
		}
	}
	return ((Yt.t = t), (Yt.n = s), (Yt.u = i), (Yt.o = r), (Yt.d = o), (Yt.s = n), Yt);
};
/** @line 244 */
(tween, value) => {
	const { t, n, u, o, d } = decomposeRawValue(value);
	if (d) tween._fromNumbers = tween._toNumbers.map((_, i) => (isUnd(d[i]) ? 0 : d[i]));
	const number = o
		? getRelativeValue(
				decomposeRawValue(
					getOriginalAnimatableValue(tween.target, tween.property, tween._tweenType),
				).n,
				n,
				o,
			)
		: n;
	tween._fromNumber =
		u !== tween._unit && tween.target[isDomSymbol]
			? convertValueUnit(
					/** @type {DOMTarget} */
					tween.target,
					number,
					u,
					tween._unit,
					t,
					true,
				)
			: number;
};
/** @line 244 */
(e, t) => {
	let { t: s, n: i, u: r, o, d: n } = Ut(t);
	n && (e._fromNumbers = e._toNumbers.map((l, c) => (v(n[c]) ? 0 : n[c])));
	let a = o ? ve(Ut(Ie(e.target, e.property, e._tweenType)).n, i, o) : i;
	e._fromNumber = r !== e._unit && e.target[ye] ? Fe(e.target, a, r, e._unit, s, !0) : a;
};
/** @line 257 */
(tween) => {
	decomposedOriginalValue.t = tween._valueType;
	decomposedOriginalValue.n = tween._toNumber;
	decomposedOriginalValue.u = tween._unit;
	decomposedOriginalValue.o = null;
	decomposedOriginalValue.d = cloneArray(tween._toNumbers);
	decomposedOriginalValue.s = cloneArray(tween._strings);
	return decomposedOriginalValue;
};
/** @line 257 */
(e) => (
	(Yt.t = e._valueType),
	(Yt.n = e._toNumber),
	(Yt.u = e._unit),
	(Yt.o = null),
	(Yt.d = Xt(e._toNumbers)),
	(Yt.s = Xt(e._strings)),
	Yt
);
/** @line 274 */
(tween, progress, precision, stringify = true) => {
	const mod = tween._modifier;
	const fn = tween._fromNumbers;
	const tn = tween._toNumbers;
	const ns = tween._numbers;
	const l = tn.length;
	for (let j = 0; j < l; j++) {
		ns[j] = /** @type {Number} */ mod(round(lerp(fn[j], tn[j], progress), precision));
	}
	if (!stringify) return;
	const ts = tween._strings;
	let v = ts[0];
	for (let j = 0; j < l; j++) {
		const n = ns[j];
		const s = ts[j + 1];
		v += `${s ? n + s : n}`;
	}
	return v;
};
/** @line 274 */
(e, t, s, i = !0) => {
	let r = e._modifier,
		o = e._fromNumbers,
		n = e._toNumbers,
		a = e._numbers,
		l = n.length;
	for (let u = 0; u < l; u++) a[u] = r(S(be(o[u], n[u], t), s));
	if (!i) return;
	let c = e._strings,
		h = c[0];
	for (let u = 0; u < l; u++) {
		let d = a[u],
			m = c[u + 1];
		h += `${m ? d + m : d}`;
	}
	return h;
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/draggable/draggable.js
 * @license MIT
 */
/** @line 48 */
({
	method(el) {
		this.el = el;
		this.zIndex = 0;
		this.parentElement = null;
		this.classList = {
			add: noop,
			remove: noop,
		};
	},
});
/** @line 84 */
({
	method($el) {
		this.$el = $el;
		this.inlineTransforms = [];
		this.point = new DOMPoint();
		this.inversedMatrix = this.getMatrix().inverse();
	},
});
/** @line 84 */
({
	method(t) {
		((this.$el = t),
			(this.inlineTransforms = []),
			(this.point = new DOMPoint()),
			(this.inversedMatrix = this.getMatrix().inverse()));
	},
});
/** @line 111 */
({
	method(cb) {
		let $el =
				/** @type {DOMTarget|Document} */
				this.$el.parentElement,
			i = 0;
		while ($el && $el !== doc) {
			cb(
				/** @type {DOMTarget} */
				$el,
				i,
			);
			$el = /** @type {DOMTarget} */ $el.parentElement;
			i++;
		}
	},
});
/** @line 111 */
({
	method(t) {
		let s = this.$el.parentElement,
			i = 0;
		for (; s && s !== F;) (t(s, i), (s = s.parentElement), i++);
	},
});
/** @line 120 */
({
	method() {
		const matrix = new DOMMatrix();
		this.traverseUp(($el) => {
			const transformValue = getComputedStyle($el).transform;
			if (transformValue) {
				const elMatrix = new DOMMatrix(transformValue);
				matrix.preMultiplySelf(elMatrix);
			}
		});
		return matrix;
	},
});
/** @line 120 */
({
	method() {
		let t = new DOMMatrix();
		return (
			this.traverseUp((s) => {
				let i = getComputedStyle(s).transform;
				if (i) {
					let r = new DOMMatrix(i);
					t.preMultiplySelf(r);
				}
			}),
			t
		);
	},
});
/** @line 132 */
({
	method() {
		this.traverseUp(($el, i) => {
			this.inlineTransforms[i] = $el.style.transform;
			$el.style.transform = "none";
		});
	},
});
/** @line 132 */
({
	method() {
		this.traverseUp((t, s) => {
			((this.inlineTransforms[s] = t.style.transform), (t.style.transform = "none"));
		});
	},
});
/** @line 139 */
({
	method() {
		this.traverseUp(($el, i) => {
			const ct = this.inlineTransforms[i];
			if (ct === "") {
				$el.style.removeProperty("transform");
			} else {
				$el.style.transform = ct;
			}
		});
	},
});
/** @line 139 */
({
	method() {
		this.traverseUp((t, s) => {
			let i = this.inlineTransforms[s];
			i === "" ? t.style.removeProperty("transform") : (t.style.transform = i);
		});
	},
});
/** @line 139 */
({
	method() {
		this.traverseUp((e, t) => {
			let i = this.inlineTransforms[t];
			"" === i ? e.style.removeProperty("transform") : (e.style.transform = i);
		});
	},
});
/** @line 140 */
($el, i) => {
	const ct = this.inlineTransforms[i];
	if (ct === "") {
		$el.style.removeProperty("transform");
	} else {
		$el.style.transform = ct;
	}
};
/** @line 166 */
({
	method(target, parameters = {}) {
		if (!target) return;
		if (scope.current) scope.current.register(this);
		const paramX = parameters.x;
		const paramY = parameters.y;
		const trigger = parameters.trigger;
		const modifier = parameters.modifier;
		const ease = parameters.releaseEase;
		const customEase = ease && parseEase(ease);
		const hasSpring =
			!isUnd(ease) &&
			!isUnd(
				/** @type {Spring} */
				ease.ease,
			);
		const xProp =
			/** @type {String} */
			isObj(paramX) &&
			!isUnd(
				/** @type {Object} */
				paramX.mapTo,
			)
				? /** @type {Object} */
					paramX.mapTo
				: "translateX";
		const yProp =
			/** @type {String} */
			isObj(paramY) &&
			!isUnd(
				/** @type {Object} */
				paramY.mapTo,
			)
				? /** @type {Object} */
					paramY.mapTo
				: "translateY";
		const container = parseDraggableFunctionParameter(parameters.container, this);
		this.containerArray = isArr(container) ? container : null;
		this.$container =
			/** @type {HTMLElement} */
			container && !this.containerArray
				? parseTargets(
						/** @type {DOMTarget} */
						container,
					)[0]
				: doc.body;
		this.useWin = this.$container === doc.body;
		this.$scrollContainer = this.useWin ? win : this.$container;
		this.$target =
			/** @type {HTMLElement} */
			isObj(target) ? new DOMProxy(target) : parseTargets(target)[0];
		this.$trigger = /** @type {HTMLElement} */ parseTargets(trigger ? trigger : target)[0];
		this.fixed = get(this.$target, "position") === "fixed";
		this.isFinePointer = true;
		this.containerPadding = [0, 0, 0, 0];
		this.containerFriction = 0;
		this.releaseContainerFriction = 0;
		this.snapX = 0;
		this.snapY = 0;
		this.scrollSpeed = 0;
		this.scrollThreshold = 0;
		this.dragSpeed = 0;
		this.dragThreshold = 3;
		this.maxVelocity = 0;
		this.minVelocity = 0;
		this.velocityMultiplier = 0;
		this.cursor = false;
		this.releaseXSpring = hasSpring
			? /** @type {Spring} */
				ease
			: new Spring({
					mass: setValue(parameters.releaseMass, 1),
					stiffness: setValue(parameters.releaseStiffness, 80),
					damping: setValue(parameters.releaseDamping, 20),
				});
		this.releaseYSpring = hasSpring
			? /** @type {Spring} */
				ease
			: new Spring({
					mass: setValue(parameters.releaseMass, 1),
					stiffness: setValue(parameters.releaseStiffness, 80),
					damping: setValue(parameters.releaseDamping, 20),
				});
		this.releaseEase = customEase || eases.outQuint;
		this.hasReleaseSpring = hasSpring;
		this.onGrab = parameters.onGrab || noop;
		this.onDrag = parameters.onDrag || noop;
		this.onRelease = parameters.onRelease || noop;
		this.onUpdate = parameters.onUpdate || noop;
		this.onSettle = parameters.onSettle || noop;
		this.onSnap = parameters.onSnap || noop;
		this.onResize = parameters.onResize || noop;
		this.onAfterResize = parameters.onAfterResize || noop;
		this.disabled = [0, 0];
		const animatableParams = {};
		if (modifier) animatableParams.modifier = modifier;
		if (isUnd(paramX) || paramX === true) {
			animatableParams[xProp] = 0;
		} else if (isObj(paramX)) {
			const paramXObject =
				/** @type {DraggableAxisParam} */
				paramX;
			const animatableXParams = {};
			if (paramXObject.modifier) animatableXParams.modifier = paramXObject.modifier;
			if (paramXObject.composition) animatableXParams.composition = paramXObject.composition;
			animatableParams[xProp] = animatableXParams;
		} else if (paramX === false) {
			animatableParams[xProp] = 0;
			this.disabled[0] = 1;
		}
		if (isUnd(paramY) || paramY === true) {
			animatableParams[yProp] = 0;
		} else if (isObj(paramY)) {
			const paramYObject =
				/** @type {DraggableAxisParam} */
				paramY;
			const animatableYParams = {};
			if (paramYObject.modifier) animatableYParams.modifier = paramYObject.modifier;
			if (paramYObject.composition) animatableYParams.composition = paramYObject.composition;
			animatableParams[yProp] = animatableYParams;
		} else if (paramY === false) {
			animatableParams[yProp] = 0;
			this.disabled[1] = 1;
		}
		this.animate = /** @type {AnimatableObject} */ new Animatable(this.$target, animatableParams);
		this.xProp = xProp;
		this.yProp = yProp;
		this.destX = 0;
		this.destY = 0;
		this.deltaX = 0;
		this.deltaY = 0;
		this.scroll = { x: 0, y: 0 };
		this.coords = [this.x, this.y, 0, 0];
		this.snapped = [0, 0];
		this.pointer = [0, 0, 0, 0, 0, 0, 0, 0];
		this.scrollView = [0, 0];
		this.dragArea = [0, 0, 0, 0];
		this.containerBounds = [-maxValue, maxValue, maxValue, -maxValue];
		this.scrollBounds = [0, 0, 0, 0];
		this.targetBounds = [0, 0, 0, 0];
		this.window = [0, 0];
		this.velocityStack = [0, 0, 0];
		this.velocityStackIndex = 0;
		this.velocityTime = now();
		this._velocity = 0;
		this.angle = 0;
		this.cursorStyles = null;
		this.triggerStyles = null;
		this.bodyStyles = null;
		this.targetStyles = null;
		this.touchActionStyles = null;
		this.transforms = new Transforms(this.$target);
		this.overshootCoords = { x: 0, y: 0 };
		const overshootDuration = fromMs(1);
		this.overshootTicker = new Timer(
			{
				autoplay: false,
				onUpdate: () => {
					this.updated = true;
					this.manual = true;
					if (!this.disabled[0])
						this.animate[this.xProp](this.overshootCoords.x, overshootDuration);
					if (!this.disabled[1])
						this.animate[this.yProp](this.overshootCoords.y, overshootDuration);
				},
				onComplete: () => {
					this.manual = false;
					if (!this.disabled[0]) this.animate[this.xProp](this.overshootCoords.x, 0);
					if (!this.disabled[1]) this.animate[this.yProp](this.overshootCoords.y, 0);
				},
			},
			null,
			0,
		).init();
		this.updateTicker = new Timer(
			{ autoplay: false, onUpdate: () => this.update() },
			null,
			0,
		).init();
		this.contained = !isUnd(container);
		this.manual = false;
		this.grabbed = false;
		this.dragged = false;
		this.updated = false;
		this.released = false;
		this.canScroll = false;
		this.enabled = false;
		this.initialized = false;
		this.activeProp = this.disabled[1] ? xProp : yProp;
		this.animate.callbacks.onRender = () => {
			const hasUpdated = this.updated;
			const hasMoved = this.grabbed && hasUpdated;
			const hasReleased = !hasMoved && this.released;
			const x = this.x;
			const y = this.y;
			const dx = x - this.coords[2];
			const dy = y - this.coords[3];
			this.deltaX = dx;
			this.deltaY = dy;
			this.coords[2] = x;
			this.coords[3] = y;
			if (hasUpdated && (dx || dy)) {
				this.onUpdate(this);
			}
			if (!hasReleased) {
				this.updated = false;
			} else {
				this.computeVelocity(dx, dy);
				this.angle = atan2(dy, dx);
			}
		};
		this.animate.callbacks.onComplete = () => {
			if (!this.grabbed && this.released) {
				this.released = false;
			}
			if (!this.manual) {
				this.deltaX = 0;
				this.deltaY = 0;
				this._velocity = 0;
				this.velocityStack[0] = 0;
				this.velocityStack[1] = 0;
				this.velocityStack[2] = 0;
				this.velocityStackIndex = 0;
				this.onSettle(this);
			}
		};
		this.resizeTicker = new Timer({
			autoplay: false,
			duration: fromMs(150),
			onComplete: () => {
				this.onResize(this);
				this.refresh();
				this.onAfterResize(this);
			},
		}).init();
		this.parameters = parameters;
		this.resizeObserver = new ResizeObserver(() => {
			if (this.initialized) {
				this.resizeTicker.restart();
			} else {
				this.initialized = true;
			}
		});
		this.enable();
		this.refresh();
		this.resizeObserver.observe(this.$container);
		if (!isObj(target)) this.resizeObserver.observe(this.$target);
	},
});
/** @line 166 */
({
	method(t, s = {}) {
		if (!t) return;
		xt.current && xt.current.register(this);
		let i = s.x,
			r = s.y,
			o = s.trigger,
			n = s.modifier,
			a = s.releaseEase,
			l = a && ie(a),
			c = !v(a) && !v(a.ease),
			h = Ct(i) && !v(i.mapTo) ? i.mapTo : "translateX",
			u = Ct(r) && !v(r.mapTo) ? r.mapTo : "translateY",
			d = ue(s.container, this);
		((this.containerArray = Nt(d) ? d : null),
			(this.$container = d && !this.containerArray ? Ht(d)[0] : F.body),
			(this.useWin = this.$container === F.body),
			(this.$scrollContainer = this.useWin ? jt : this.$container),
			(this.$target = Ct(t) ? new co(t) : Ht(t)[0]),
			(this.$trigger = Ht(o || t)[0]),
			(this.fixed = Se(this.$target, "position") === "fixed"),
			(this.isFinePointer = !0),
			(this.containerPadding = [0, 0, 0, 0]),
			(this.containerFriction = 0),
			(this.releaseContainerFriction = 0),
			(this.snapX = 0),
			(this.snapY = 0),
			(this.scrollSpeed = 0),
			(this.scrollThreshold = 0),
			(this.dragSpeed = 0),
			(this.dragThreshold = 3),
			(this.maxVelocity = 0),
			(this.minVelocity = 0),
			(this.velocityMultiplier = 0),
			(this.cursor = !1),
			(this.releaseXSpring = c
				? a
				: new De({
						mass: C(s.releaseMass, 1),
						stiffness: C(s.releaseStiffness, 80),
						damping: C(s.releaseDamping, 20),
					})),
			(this.releaseYSpring = c
				? a
				: new De({
						mass: C(s.releaseMass, 1),
						stiffness: C(s.releaseStiffness, 80),
						damping: C(s.releaseDamping, 20),
					})),
			(this.releaseEase = l || Pe.outQuint),
			(this.hasReleaseSpring = c),
			(this.onGrab = s.onGrab || V),
			(this.onDrag = s.onDrag || V),
			(this.onRelease = s.onRelease || V),
			(this.onUpdate = s.onUpdate || V),
			(this.onSettle = s.onSettle || V),
			(this.onSnap = s.onSnap || V),
			(this.onResize = s.onResize || V),
			(this.onAfterResize = s.onAfterResize || V),
			(this.disabled = [0, 0]));
		let m = {};
		if ((n && (m.modifier = n), v(i) || i === !0)) m[h] = 0;
		else if (Ct(i)) {
			let f = i,
				g = {};
			(f.modifier && (g.modifier = f.modifier),
				f.composition && (g.composition = f.composition),
				(m[h] = g));
		} else i === !1 && ((m[h] = 0), (this.disabled[0] = 1));
		if (v(r) || r === !0) m[u] = 0;
		else if (Ct(r)) {
			let f = r,
				g = {};
			(f.modifier && (g.modifier = f.modifier),
				f.composition && (g.composition = f.composition),
				(m[u] = g));
		} else r === !1 && ((m[u] = 0), (this.disabled[1] = 1));
		((this.animate = new Ts(this.$target, m)),
			(this.xProp = h),
			(this.yProp = u),
			(this.destX = 0),
			(this.destY = 0),
			(this.deltaX = 0),
			(this.deltaY = 0),
			(this.scroll = { x: 0, y: 0 }),
			(this.coords = [this.x, this.y, 0, 0]),
			(this.snapped = [0, 0]),
			(this.pointer = [0, 0, 0, 0, 0, 0, 0, 0]),
			(this.scrollView = [0, 0]),
			(this.dragArea = [0, 0, 0, 0]),
			(this.containerBounds = [-te, te, te, -te]),
			(this.scrollBounds = [0, 0, 0, 0]),
			(this.targetBounds = [0, 0, 0, 0]),
			(this.window = [0, 0]),
			(this.velocityStack = [0, 0, 0]),
			(this.velocityStackIndex = 0),
			(this.velocityTime = Ae()),
			(this._velocity = 0),
			(this.angle = 0),
			(this.cursorStyles = null),
			(this.triggerStyles = null),
			(this.bodyStyles = null),
			(this.targetStyles = null),
			(this.touchActionStyles = null),
			(this.transforms = new ho(this.$target)),
			(this.overshootCoords = { x: 0, y: 0 }));
		let p = ct(1);
		((this.overshootTicker = new Ft(
			{
				autoplay: !1,
				onUpdate: () => {
					((this.updated = !0),
						(this.manual = !0),
						this.disabled[0] || this.animate[this.xProp](this.overshootCoords.x, p),
						this.disabled[1] || this.animate[this.yProp](this.overshootCoords.y, p));
				},
				onComplete: () => {
					((this.manual = !1),
						this.disabled[0] || this.animate[this.xProp](this.overshootCoords.x, 0),
						this.disabled[1] || this.animate[this.yProp](this.overshootCoords.y, 0));
				},
			},
			null,
			0,
		).init()),
			(this.updateTicker = new Ft({ autoplay: !1, onUpdate: () => this.update() }, null, 0).init()),
			(this.contained = !v(d)),
			(this.manual = !1),
			(this.grabbed = !1),
			(this.dragged = !1),
			(this.updated = !1),
			(this.released = !1),
			(this.canScroll = !1),
			(this.enabled = !1),
			(this.initialized = !1),
			(this.activeProp = this.disabled[1] ? h : u),
			(this.animate.callbacks.onRender = () => {
				let f = this.updated,
					T = !(this.grabbed && f) && this.released,
					b = this.x,
					w = this.y,
					x = b - this.coords[2],
					N = w - this.coords[3];
				((this.deltaX = x),
					(this.deltaY = N),
					(this.coords[2] = b),
					(this.coords[3] = w),
					f && (x || N) && this.onUpdate(this),
					T ? (this.computeVelocity(x, N), (this.angle = Cs(N, x))) : (this.updated = !1));
			}),
			(this.animate.callbacks.onComplete = () => {
				(!this.grabbed && this.released && (this.released = !1),
					this.manual ||
						((this.deltaX = 0),
						(this.deltaY = 0),
						(this._velocity = 0),
						(this.velocityStack[0] = 0),
						(this.velocityStack[1] = 0),
						(this.velocityStack[2] = 0),
						(this.velocityStackIndex = 0),
						this.onSettle(this)));
			}),
			(this.resizeTicker = new Ft({
				autoplay: !1,
				duration: ct(150),
				onComplete: () => {
					(this.onResize(this), this.refresh(), this.onAfterResize(this));
				},
			}).init()),
			(this.parameters = s),
			(this.resizeObserver = new ResizeObserver(() => {
				this.initialized ? this.resizeTicker.restart() : (this.initialized = !0);
			})),
			this.enable(),
			this.refresh(),
			this.resizeObserver.observe(this.$container),
			Ct(t) || this.resizeObserver.observe(this.$target));
	},
});
/** @line 329 */
() => {
	this.updated = true;
	this.manual = true;
	if (!this.disabled[0]) this.animate[this.xProp](this.overshootCoords.x, overshootDuration);
	if (!this.disabled[1]) this.animate[this.yProp](this.overshootCoords.y, overshootDuration);
};
/** @line 329 */
() => {
	((this.updated = !0),
		(this.manual = !0),
		this.disabled[0] || this.animate[this.xProp](this.overshootCoords.x, p),
		this.disabled[1] || this.animate[this.yProp](this.overshootCoords.y, p));
};
/** @line 337 */
() => {
	this.manual = false;
	if (!this.disabled[0]) this.animate[this.xProp](this.overshootCoords.x, 0);
	if (!this.disabled[1]) this.animate[this.yProp](this.overshootCoords.y, 0);
};
/** @line 337 */
() => {
	((this.manual = !1),
		this.disabled[0] || this.animate[this.xProp](this.overshootCoords.x, 0),
		this.disabled[1] || this.animate[this.yProp](this.overshootCoords.y, 0));
};
/** @line 354 */
() => {
	const hasUpdated = this.updated;
	const hasMoved = this.grabbed && hasUpdated;
	const hasReleased = !hasMoved && this.released;
	const x = this.x;
	const y = this.y;
	const dx = x - this.coords[2];
	const dy = y - this.coords[3];
	this.deltaX = dx;
	this.deltaY = dy;
	this.coords[2] = x;
	this.coords[3] = y;
	if (hasUpdated && (dx || dy)) {
		this.onUpdate(this);
	}
	if (!hasReleased) {
		this.updated = false;
	} else {
		this.computeVelocity(dx, dy);
		this.angle = atan2(dy, dx);
	}
};
/** @line 354 */
() => {
	let f = this.updated,
		T = !(this.grabbed && f) && this.released,
		b = this.x,
		w = this.y,
		x = b - this.coords[2],
		N = w - this.coords[3];
	((this.deltaX = x),
		(this.deltaY = N),
		(this.coords[2] = b),
		(this.coords[3] = w),
		f && (x || N) && this.onUpdate(this),
		T ? (this.computeVelocity(x, N), (this.angle = Cs(N, x))) : (this.updated = !1));
};
/** @line 378 */
() => {
	if (!this.grabbed && this.released) {
		this.released = false;
	}
	if (!this.manual) {
		this.deltaX = 0;
		this.deltaY = 0;
		this._velocity = 0;
		this.velocityStack[0] = 0;
		this.velocityStack[1] = 0;
		this.velocityStack[2] = 0;
		this.velocityStackIndex = 0;
		this.onSettle(this);
	}
};
/** @line 378 */
() => {
	(!this.grabbed && this.released && (this.released = !1),
		this.manual ||
			((this.deltaX = 0),
			(this.deltaY = 0),
			(this._velocity = 0),
			(this.velocityStack[0] = 0),
			(this.velocityStack[1] = 0),
			(this.velocityStack[2] = 0),
			(this.velocityStackIndex = 0),
			this.onSettle(this)));
};
/** @line 422 */
({
	method(dx, dy) {
		const prevTime = this.velocityTime;
		const curTime = now();
		const elapsed = curTime - prevTime;
		if (elapsed < 17) return this._velocity;
		this.velocityTime = curTime;
		const velocityStack = this.velocityStack;
		const vMul = this.velocityMultiplier;
		const minV = fromMs(this.minVelocity);
		const maxV = fromMs(this.maxVelocity);
		const vi = this.velocityStackIndex;
		velocityStack[vi] = round(clamp((sqrt(dx * dx + dy * dy) / elapsed) * vMul, minV, maxV), 5);
		const velocity = max(velocityStack[0], velocityStack[1], velocityStack[2]);
		this._velocity = velocity;
		this.velocityStackIndex = (vi + 1) % 3;
		return velocity;
	},
});
/** @line 422 */
({
	method(t, s) {
		let i = this.velocityTime,
			r = Ae(),
			o = r - i;
		if (o < 17) return this._velocity;
		this.velocityTime = r;
		let n = this.velocityStack,
			a = this.velocityMultiplier,
			l = ct(this.minVelocity),
			c = ct(this.maxVelocity),
			h = this.velocityStackIndex;
		n[h] = S(R((Zt(t * t + s * s) / o) * a, l, c), 5);
		let u = Ue(n[0], n[1], n[2]);
		return ((this._velocity = u), (this.velocityStackIndex = (h + 1) % 3), u);
	},
});
/** @line 446 */
({
	method(x, muteUpdateCallback = false) {
		if (this.disabled[0]) return;
		const v = round(x, 5);
		this.overshootTicker.pause();
		this.manual = true;
		this.updated = !muteUpdateCallback;
		this.destX = v;
		this.snapped[0] = snap(v, this.snapX);
		this.animate[this.xProp](v, 0);
		this.manual = false;
		return this;
	},
});
/** @line 446 */
({
	method(t, s = !1) {
		if (this.disabled[0]) return;
		let i = S(t, 5);
		return (
			this.overshootTicker.pause(),
			(this.manual = !0),
			(this.updated = !s),
			(this.destX = i),
			(this.snapped[0] = He(i, this.snapX)),
			this.animate[this.xProp](i, 0),
			(this.manual = !1),
			this
		);
	},
});
/** @line 464 */
({
	method(y, muteUpdateCallback = false) {
		if (this.disabled[1]) return;
		const v = round(y, 5);
		this.overshootTicker.pause();
		this.manual = true;
		this.updated = !muteUpdateCallback;
		this.destY = v;
		this.snapped[1] = snap(v, this.snapY);
		this.animate[this.yProp](v, 0);
		this.manual = false;
		return this;
	},
});
/** @line 464 */
({
	method(t, s = !1) {
		if (this.disabled[1]) return;
		let i = S(t, 5);
		return (
			this.overshootTicker.pause(),
			(this.manual = !0),
			(this.updated = !s),
			(this.destY = i),
			(this.snapped[1] = He(i, this.snapY)),
			this.animate[this.yProp](i, 0),
			(this.manual = !1),
			this
		);
	},
});
/** @line 514 */
({
	method() {
		const sx = round(this.useWin ? win.scrollX : this.$container.scrollLeft, 0);
		const sy = round(this.useWin ? win.scrollY : this.$container.scrollTop, 0);
		const [cpt, cpr, cpb, cpl] = this.containerPadding;
		const threshold = this.scrollThreshold;
		this.scroll.x = sx;
		this.scroll.y = sy;
		this.scrollBounds[0] = sy - this.targetBounds[0] + cpt - threshold;
		this.scrollBounds[1] = sx - this.targetBounds[1] - cpr + threshold;
		this.scrollBounds[2] = sy - this.targetBounds[2] - cpb + threshold;
		this.scrollBounds[3] = sx - this.targetBounds[3] + cpl - threshold;
	},
});
/** @line 514 */
({
	method() {
		let t = S(this.useWin ? jt.scrollX : this.$container.scrollLeft, 0),
			s = S(this.useWin ? jt.scrollY : this.$container.scrollTop, 0),
			[i, r, o, n] = this.containerPadding,
			a = this.scrollThreshold;
		((this.scroll.x = t),
			(this.scroll.y = s),
			(this.scrollBounds[0] = s - this.targetBounds[0] + i - a),
			(this.scrollBounds[1] = t - this.targetBounds[1] - r + a),
			(this.scrollBounds[2] = s - this.targetBounds[2] - o + a),
			(this.scrollBounds[3] = t - this.targetBounds[3] + n - a));
	},
});
/** @line 527 */
({
	method() {
		const $container = this.$container;
		if (!$container) return;
		const cx = this.x;
		const cy = this.y;
		const cx2 = this.coords[2];
		const cy2 = this.coords[3];
		this.coords[2] = 0;
		this.coords[3] = 0;
		this.setX(0, true);
		this.setY(0, true);
		this.transforms.remove();
		const iw = (this.window[0] = win.innerWidth);
		const ih = (this.window[1] = win.innerHeight);
		const uw = this.useWin;
		const sw = $container.scrollWidth;
		const sh = $container.scrollHeight;
		const fx = this.fixed;
		const transformContainerRect = $container.getBoundingClientRect();
		const [cpt, cpr, cpb, cpl] = this.containerPadding;
		this.dragArea[0] = uw ? 0 : transformContainerRect.left;
		this.dragArea[1] = uw ? 0 : transformContainerRect.top;
		this.scrollView[0] = uw ? clamp(sw, iw, sw) : sw;
		this.scrollView[1] = uw ? clamp(sh, ih, sh) : sh;
		this.updateScrollCoords();
		const { width, height, left, top, right, bottom } = $container.getBoundingClientRect();
		this.dragArea[2] = round(uw ? clamp(width, iw, iw) : width, 0);
		this.dragArea[3] = round(uw ? clamp(height, ih, ih) : height, 0);
		const containerOverflow = get($container, "overflow");
		const visibleOverflow = containerOverflow === "visible";
		const hiddenOverflow = containerOverflow === "hidden";
		this.canScroll = fx
			? false
			: this.contained &&
				(($container === doc.body && visibleOverflow) || (!hiddenOverflow && !visibleOverflow)) &&
				(sw > this.dragArea[2] + cpl - cpr || sh > this.dragArea[3] + cpt - cpb) &&
				(!this.containerArray || (this.containerArray && !isArr(this.containerArray)));
		if (this.contained) {
			const sx = this.scroll.x;
			const sy = this.scroll.y;
			const canScroll = this.canScroll;
			const targetRect = this.$target.getBoundingClientRect();
			const hiddenLeft = canScroll ? (uw ? 0 : $container.scrollLeft) : 0;
			const hiddenTop = canScroll ? (uw ? 0 : $container.scrollTop) : 0;
			const hiddenRight = canScroll ? this.scrollView[0] - hiddenLeft - width : 0;
			const hiddenBottom = canScroll ? this.scrollView[1] - hiddenTop - height : 0;
			this.targetBounds[0] = round(targetRect.top + sy - (uw ? 0 : top), 0);
			this.targetBounds[1] = round(targetRect.right + sx - (uw ? iw : right), 0);
			this.targetBounds[2] = round(targetRect.bottom + sy - (uw ? ih : bottom), 0);
			this.targetBounds[3] = round(targetRect.left + sx - (uw ? 0 : left), 0);
			if (this.containerArray) {
				this.containerBounds[0] = this.containerArray[0] + cpt;
				this.containerBounds[1] = this.containerArray[1] - cpr;
				this.containerBounds[2] = this.containerArray[2] - cpb;
				this.containerBounds[3] = this.containerArray[3] + cpl;
			} else {
				this.containerBounds[0] = -round(
					targetRect.top - (fx ? clamp(top, 0, ih) : top) + hiddenTop - cpt,
					0,
				);
				this.containerBounds[1] = -round(
					targetRect.right - (fx ? clamp(right, 0, iw) : right) - hiddenRight + cpr,
					0,
				);
				this.containerBounds[2] = -round(
					targetRect.bottom - (fx ? clamp(bottom, 0, ih) : bottom) - hiddenBottom + cpb,
					0,
				);
				this.containerBounds[3] = -round(
					targetRect.left - (fx ? clamp(left, 0, iw) : left) + hiddenLeft - cpl,
					0,
				);
			}
		}
		this.transforms.revert();
		this.coords[2] = cx2;
		this.coords[3] = cy2;
		this.setX(cx, true);
		this.setY(cy, true);
	},
});
/** @line 527 */
({
	method() {
		let t = this.$container;
		if (!t) return;
		let s = this.x,
			i = this.y,
			r = this.coords[2],
			o = this.coords[3];
		((this.coords[2] = 0),
			(this.coords[3] = 0),
			this.setX(0, !0),
			this.setY(0, !0),
			this.transforms.remove());
		let n = (this.window[0] = jt.innerWidth),
			a = (this.window[1] = jt.innerHeight),
			l = this.useWin,
			c = t.scrollWidth,
			h = t.scrollHeight,
			u = this.fixed,
			d = t.getBoundingClientRect(),
			[m, p, f, g] = this.containerPadding;
		((this.dragArea[0] = l ? 0 : d.left),
			(this.dragArea[1] = l ? 0 : d.top),
			(this.scrollView[0] = l ? R(c, n, c) : c),
			(this.scrollView[1] = l ? R(h, a, h) : h),
			this.updateScrollCoords());
		let { width: T, height: b, left: w, top: x, right: N, bottom: X } = t.getBoundingClientRect();
		((this.dragArea[2] = S(l ? R(T, n, n) : T, 0)), (this.dragArea[3] = S(l ? R(b, a, a) : b, 0)));
		let k = Se(t, "overflow"),
			st = k === "visible",
			J = k === "hidden";
		if (
			((this.canScroll = u
				? !1
				: this.contained &&
					((t === F.body && st) || (!J && !st)) &&
					(c > this.dragArea[2] + g - p || h > this.dragArea[3] + m - f) &&
					(!this.containerArray || (this.containerArray && !Nt(this.containerArray)))),
			this.contained)
		) {
			let L = this.scroll.x,
				Y = this.scroll.y,
				Z = this.canScroll,
				G = this.$target.getBoundingClientRect(),
				P = Z ? (l ? 0 : t.scrollLeft) : 0,
				M = Z ? (l ? 0 : t.scrollTop) : 0,
				ot = Z ? this.scrollView[0] - P - T : 0,
				nt = Z ? this.scrollView[1] - M - b : 0;
			((this.targetBounds[0] = S(G.top + Y - (l ? 0 : x), 0)),
				(this.targetBounds[1] = S(G.right + L - (l ? n : N), 0)),
				(this.targetBounds[2] = S(G.bottom + Y - (l ? a : X), 0)),
				(this.targetBounds[3] = S(G.left + L - (l ? 0 : w), 0)),
				this.containerArray
					? ((this.containerBounds[0] = this.containerArray[0] + m),
						(this.containerBounds[1] = this.containerArray[1] - p),
						(this.containerBounds[2] = this.containerArray[2] - f),
						(this.containerBounds[3] = this.containerArray[3] + g))
					: ((this.containerBounds[0] = -S(G.top - (u ? R(x, 0, a) : x) + M - m, 0)),
						(this.containerBounds[1] = -S(G.right - (u ? R(N, 0, n) : N) - ot + p, 0)),
						(this.containerBounds[2] = -S(G.bottom - (u ? R(X, 0, a) : X) - nt + f, 0)),
						(this.containerBounds[3] = -S(G.left - (u ? R(w, 0, n) : w) + P - g, 0))));
		}
		(this.transforms.revert(),
			(this.coords[2] = r),
			(this.coords[3] = o),
			this.setX(s, !0),
			this.setY(i, !0));
	},
});
/** @line 527 */
({
	method() {
		let e = this.$container;
		if (!e) return;
		let t = this.x,
			i = this.y,
			s = this.coords[2],
			r = this.coords[3];
		((this.coords[2] = 0),
			(this.coords[3] = 0),
			this.setX(0, !0),
			this.setY(0, !0),
			this.transforms.remove());
		let l = (this.window[0] = n.innerWidth),
			o = (this.window[1] = n.innerHeight),
			h = this.useWin,
			d = e.scrollWidth,
			u = e.scrollHeight,
			p = this.fixed,
			c = e.getBoundingClientRect(),
			[m, g, f, _] = this.containerPadding;
		((this.dragArea[0] = h ? 0 : c.left),
			(this.dragArea[1] = h ? 0 : c.top),
			(this.scrollView[0] = h ? e_(d, l, d) : d),
			(this.scrollView[1] = h ? e_(u, o, u) : u),
			this.updateScrollCoords());
		let { width: y, height: v, left: b, top: T, right: S, bottom: x } = e.getBoundingClientRect();
		((this.dragArea[2] = ev(h ? e_(y, l, l) : y, 0)),
			(this.dragArea[3] = ev(h ? e_(v, o, o) : v, 0)));
		let w = iL(e, "overflow"),
			k = "visible" === w;
		if (
			((this.canScroll =
				!p &&
				this.contained &&
				((e === a.body && k) || ("hidden" !== w && !k)) &&
				(d > this.dragArea[2] + _ - g || u > this.dragArea[3] + m - f) &&
				(!this.containerArray || (this.containerArray && !F(this.containerArray)))),
			this.contained)
		) {
			let t = this.scroll.x,
				i = this.scroll.y,
				s = this.canScroll,
				r = this.$target.getBoundingClientRect(),
				n = s ? (h ? 0 : e.scrollLeft) : 0,
				a = s ? (h ? 0 : e.scrollTop) : 0,
				d = s ? this.scrollView[0] - n - y : 0,
				u = s ? this.scrollView[1] - a - v : 0;
			((this.targetBounds[0] = ev(r.top + i - (h ? 0 : T), 0)),
				(this.targetBounds[1] = ev(r.right + t - (h ? l : S), 0)),
				(this.targetBounds[2] = ev(r.bottom + i - (h ? o : x), 0)),
				(this.targetBounds[3] = ev(r.left + t - (h ? 0 : b), 0)),
				this.containerArray
					? ((this.containerBounds[0] = this.containerArray[0] + m),
						(this.containerBounds[1] = this.containerArray[1] - g),
						(this.containerBounds[2] = this.containerArray[2] - f),
						(this.containerBounds[3] = this.containerArray[3] + _))
					: ((this.containerBounds[0] = -ev(r.top - (p ? e_(T, 0, o) : T) + a - m, 0)),
						(this.containerBounds[1] = -ev(r.right - (p ? e_(S, 0, l) : S) - d + g, 0)),
						(this.containerBounds[2] = -ev(r.bottom - (p ? e_(x, 0, o) : x) - u + f, 0)),
						(this.containerBounds[3] = -ev(r.left - (p ? e_(b, 0, l) : b) + n - _, 0))));
		}
		(this.transforms.revert(),
			(this.coords[2] = s),
			(this.coords[3] = r),
			this.setX(t, !0),
			this.setY(i, !0));
	},
});
/** @line 606 */
({
	method(bounds, x, y) {
		if (!this.contained) return 0;
		const [bt, br, bb, bl] = bounds;
		const [dx, dy] = this.disabled;
		const obx = (!dx && x < bl) || (!dx && x > br);
		const oby = (!dy && y < bt) || (!dy && y > bb);
		return obx && !oby ? 1 : !obx && oby ? 2 : obx && oby ? 3 : 0;
	},
});
/** @line 606 */
({
	method(t, s, i) {
		if (!this.contained) return 0;
		let [r, o, n, a] = t,
			[l, c] = this.disabled,
			h = (!l && s < a) || (!l && s > o),
			u = (!c && i < r) || (!c && i > n);
		return h && !u ? 1 : !h && u ? 2 : h && u ? 3 : 0;
	},
});
/** @line 616 */
({
	method() {
		const params = this.parameters;
		const paramX = params.x;
		const paramY = params.y;
		const container = parseDraggableFunctionParameter(params.container, this);
		const cp = parseDraggableFunctionParameter(params.containerPadding, this) || 0;
		const containerPadding =
			/** @type {[Number, Number, Number, Number]} */
			isArr(cp) ? cp : [cp, cp, cp, cp];
		const cx = this.x;
		const cy = this.y;
		const parsedCursorStyles = parseDraggableFunctionParameter(params.cursor, this);
		const cursorStyles = { onHover: "grab", onGrab: "grabbing" };
		if (parsedCursorStyles) {
			const { onHover, onGrab } =
				/** @type {DraggableCursorParams} */
				parsedCursorStyles;
			if (onHover) cursorStyles.onHover = onHover;
			if (onGrab) cursorStyles.onGrab = onGrab;
		}
		const parsedDragThreshold = parseDraggableFunctionParameter(params.dragThreshold, this);
		const dragThreshold = { mouse: 3, touch: 7 };
		if (isNum(parsedDragThreshold)) {
			dragThreshold.mouse = parsedDragThreshold;
			dragThreshold.touch = parsedDragThreshold;
		} else if (parsedDragThreshold) {
			const { mouse, touch } = parsedDragThreshold;
			if (!isUnd(mouse)) dragThreshold.mouse = mouse;
			if (!isUnd(touch)) dragThreshold.touch = touch;
		}
		this.containerArray = isArr(container) ? container : null;
		this.$container =
			/** @type {HTMLElement} */
			container && !this.containerArray
				? parseTargets(
						/** @type {DOMTarget} */
						container,
					)[0]
				: doc.body;
		this.useWin = this.$container === doc.body;
		this.$scrollContainer = this.useWin ? win : this.$container;
		this.isFinePointer = matchMedia("(pointer:fine)").matches;
		this.containerPadding = setValue(containerPadding, [0, 0, 0, 0]);
		this.containerFriction = clamp(
			setValue(parseDraggableFunctionParameter(params.containerFriction, this), 0.8),
			0,
			1,
		);
		this.releaseContainerFriction = clamp(
			setValue(
				parseDraggableFunctionParameter(params.releaseContainerFriction, this),
				this.containerFriction,
			),
			0,
			1,
		);
		this.snapX = parseDraggableFunctionParameter(
			isObj(paramX) && !isUnd(paramX.snap) ? paramX.snap : params.snap,
			this,
		);
		this.snapY = parseDraggableFunctionParameter(
			isObj(paramY) && !isUnd(paramY.snap) ? paramY.snap : params.snap,
			this,
		);
		this.scrollSpeed = setValue(parseDraggableFunctionParameter(params.scrollSpeed, this), 1.5);
		this.scrollThreshold = setValue(
			parseDraggableFunctionParameter(params.scrollThreshold, this),
			20,
		);
		this.dragSpeed = setValue(parseDraggableFunctionParameter(params.dragSpeed, this), 1);
		this.dragThreshold = this.isFinePointer ? dragThreshold.mouse : dragThreshold.touch;
		this.minVelocity = setValue(parseDraggableFunctionParameter(params.minVelocity, this), 0);
		this.maxVelocity = setValue(
			parseDraggableFunctionParameter(params.maxVelocity, this),
			toMs(50),
		);
		this.velocityMultiplier = setValue(
			parseDraggableFunctionParameter(params.velocityMultiplier, this),
			1,
		);
		this.cursor = parsedCursorStyles === false ? false : cursorStyles;
		this.updateBoundingValues();
		const [bt, br, bb, bl] = this.containerBounds;
		this.setX(clamp(cx, bl, br), true);
		this.setY(clamp(cy, bt, bb), true);
	},
});
/** @line 616 */
({
	method() {
		let t = this.parameters,
			s = t.x,
			i = t.y,
			r = ue(t.container, this),
			o = ue(t.containerPadding, this) || 0,
			n = Nt(o) ? o : [o, o, o, o],
			a = this.x,
			l = this.y,
			c = ue(t.cursor, this),
			h = { onHover: "grab", onGrab: "grabbing" };
		if (c) {
			let { onHover: T, onGrab: b } = c;
			(T && (h.onHover = T), b && (h.onGrab = b));
		}
		let u = ue(t.dragThreshold, this),
			d = { mouse: 3, touch: 7 };
		if (At(u)) ((d.mouse = u), (d.touch = u));
		else if (u) {
			let { mouse: T, touch: b } = u;
			(v(T) || (d.mouse = T), v(b) || (d.touch = b));
		}
		((this.containerArray = Nt(r) ? r : null),
			(this.$container = r && !this.containerArray ? Ht(r)[0] : F.body),
			(this.useWin = this.$container === F.body),
			(this.$scrollContainer = this.useWin ? jt : this.$container),
			(this.isFinePointer = matchMedia("(pointer:fine)").matches),
			(this.containerPadding = C(n, [0, 0, 0, 0])),
			(this.containerFriction = R(C(ue(t.containerFriction, this), 0.8), 0, 1)),
			(this.releaseContainerFriction = R(
				C(ue(t.releaseContainerFriction, this), this.containerFriction),
				0,
				1,
			)),
			(this.snapX = ue(Ct(s) && !v(s.snap) ? s.snap : t.snap, this)),
			(this.snapY = ue(Ct(i) && !v(i.snap) ? i.snap : t.snap, this)),
			(this.scrollSpeed = C(ue(t.scrollSpeed, this), 1.5)),
			(this.scrollThreshold = C(ue(t.scrollThreshold, this), 20)),
			(this.dragSpeed = C(ue(t.dragSpeed, this), 1)),
			(this.dragThreshold = this.isFinePointer ? d.mouse : d.touch),
			(this.minVelocity = C(ue(t.minVelocity, this), 0)),
			(this.maxVelocity = C(ue(t.maxVelocity, this), ht(50))),
			(this.velocityMultiplier = C(ue(t.velocityMultiplier, this), 1)),
			(this.cursor = c === !1 ? !1 : h),
			this.updateBoundingValues());
		let [m, p, f, g] = this.containerBounds;
		(this.setX(R(a, g, p), !0), this.setY(R(l, m, f), !0));
	},
});
/** @line 616 */
({
	method() {
		let e = this.parameters,
			t = e.x,
			i = e.y,
			s = iV(e.container, this),
			r = iV(e.containerPadding, this) || 0,
			l = F(r) ? r : [r, r, r, r],
			o = this.x,
			h = this.y,
			d = iV(e.cursor, this),
			u = { onHover: "grab", onGrab: "grabbing" };
		if (d) {
			let { onHover: e, onGrab: t } = d;
			(e && (u.onHover = e), t && (u.onGrab = t));
		}
		let p = iV(e.dragThreshold, this),
			c = { mouse: 3, touch: 7 };
		if (z(p)) ((c.mouse = p), (c.touch = p));
		else if (p) {
			let { mouse: e, touch: t } = p;
			(W(e) || (c.mouse = e), W(t) || (c.touch = t));
		}
		((this.containerArray = F(s) ? s : null),
			(this.$container = s && !this.containerArray ? tn(s)[0] : a.body),
			(this.useWin = this.$container === a.body),
			(this.$scrollContainer = this.useWin ? n : this.$container),
			(this.isFinePointer = matchMedia("(pointer:fine)").matches),
			(this.containerPadding = eJ(l, [0, 0, 0, 0])),
			(this.containerFriction = e_(eJ(iV(e.containerFriction, this), 0.8), 0, 1)),
			(this.releaseContainerFriction = e_(
				eJ(iV(e.releaseContainerFriction, this), this.containerFriction),
				0,
				1,
			)),
			(this.snapX = iV(X(t) && !W(t.snap) ? t.snap : e.snap, this)),
			(this.snapY = iV(X(i) && !W(i.snap) ? i.snap : e.snap, this)),
			(this.scrollSpeed = eJ(iV(e.scrollSpeed, this), 1.5)),
			(this.scrollThreshold = eJ(iV(e.scrollThreshold, this), 20)),
			(this.dragSpeed = eJ(iV(e.dragSpeed, this), 1)),
			(this.dragThreshold = this.isFinePointer ? c.mouse : c.touch),
			(this.minVelocity = eJ(iV(e.minVelocity, this), 0)),
			(this.maxVelocity = eJ(iV(e.maxVelocity, this), e$(50))),
			(this.velocityMultiplier = eJ(iV(e.velocityMultiplier, this), 1)),
			(this.cursor = !1 !== d && u),
			this.updateBoundingValues());
		let [m, g, f, _] = this.containerBounds;
		(this.setX(e_(o, _, g), !0), this.setY(e_(h, m, f), !0));
	},
});
/** @line 677 */
({
	method() {
		this.updateScrollCoords();
		if (this.canScroll) {
			const [cpt, cpr, cpb, cpl] = this.containerPadding;
			const [sw, sh] = this.scrollView;
			const daw = this.dragArea[2];
			const dah = this.dragArea[3];
			const csx = this.scroll.x;
			const csy = this.scroll.y;
			const nsw = this.$container.scrollWidth;
			const nsh = this.$container.scrollHeight;
			const csw = this.useWin ? clamp(nsw, this.window[0], nsw) : nsw;
			const csh = this.useWin ? clamp(nsh, this.window[1], nsh) : nsh;
			const swd = sw - csw;
			const shd = sh - csh;
			if (this.dragged && swd > 0) {
				this.coords[0] -= swd;
				this.scrollView[0] = csw;
			}
			if (this.dragged && shd > 0) {
				this.coords[1] -= shd;
				this.scrollView[1] = csh;
			}
			const s = this.scrollSpeed * 10;
			const threshold = this.scrollThreshold;
			const [x, y] = this.coords;
			const [st, sr, sb, sl] = this.scrollBounds;
			const t = round(clamp((y - st + cpt) / threshold, -1, 0) * s, 0);
			const r = round(clamp((x - sr - cpr) / threshold, 0, 1) * s, 0);
			const b = round(clamp((y - sb - cpb) / threshold, 0, 1) * s, 0);
			const l = round(clamp((x - sl + cpl) / threshold, -1, 0) * s, 0);
			if (t || b || l || r) {
				const [nx, ny] = this.disabled;
				let scrollX = csx;
				let scrollY = csy;
				if (!nx) {
					scrollX = round(clamp(csx + (l || r), 0, sw - daw), 0);
					this.coords[0] -= csx - scrollX;
				}
				if (!ny) {
					scrollY = round(clamp(csy + (t || b), 0, sh - dah), 0);
					this.coords[1] -= csy - scrollY;
				}
				if (this.useWin) {
					this.$scrollContainer.scrollBy(-(csx - scrollX), -(csy - scrollY));
				} else {
					this.$scrollContainer.scrollTo(scrollX, scrollY);
				}
			}
		}
		const [ct, cr, cb, cl] = this.containerBounds;
		const [px1, py1, px2, py2, px3, py3] = this.pointer;
		this.coords[0] += (px1 - px3) * this.dragSpeed;
		this.coords[1] += (py1 - py3) * this.dragSpeed;
		this.pointer[4] = px1;
		this.pointer[5] = py1;
		const [cx, cy] = this.coords;
		const [sx, sy] = this.snapped;
		const cf = (1 - this.containerFriction) * this.dragSpeed;
		this.setX(cx > cr ? cr + (cx - cr) * cf : cx < cl ? cl + (cx - cl) * cf : cx, false);
		this.setY(cy > cb ? cb + (cy - cb) * cf : cy < ct ? ct + (cy - ct) * cf : cy, false);
		this.computeVelocity(px1 - px3, py1 - py3);
		this.angle = atan2(py1 - py2, px1 - px2);
		const [nsx, nsy] = this.snapped;
		if ((nsx !== sx && this.snapX) || (nsy !== sy && this.snapY)) {
			this.onSnap(this);
		}
	},
});
/** @line 677 */
({
	method() {
		if ((this.updateScrollCoords(), this.canScroll)) {
			let [b, w, x, N] = this.containerPadding,
				[X, k] = this.scrollView,
				st = this.dragArea[2],
				J = this.dragArea[3],
				L = this.scroll.x,
				Y = this.scroll.y,
				Z = this.$container.scrollWidth,
				G = this.$container.scrollHeight,
				P = this.useWin ? R(Z, this.window[0], Z) : Z,
				M = this.useWin ? R(G, this.window[1], G) : G,
				ot = X - P,
				nt = k - M;
			(this.dragged && ot > 0 && ((this.coords[0] -= ot), (this.scrollView[0] = P)),
				this.dragged && nt > 0 && ((this.coords[1] -= nt), (this.scrollView[1] = M)));
			let K = this.scrollSpeed * 10,
				gt = this.scrollThreshold,
				[U, yt] = this.coords,
				[y, _, A, I] = this.scrollBounds,
				z = S(R((yt - y + b) / gt, -1, 0) * K, 0),
				D = S(R((U - _ - w) / gt, 0, 1) * K, 0),
				B = S(R((yt - A - x) / gt, 0, 1) * K, 0),
				q = S(R((U - I + N) / gt, -1, 0) * K, 0);
			if (z || B || q || D) {
				let [Rt, Dt] = this.disabled,
					Q = L,
					j = Y;
				(Rt || ((Q = S(R(L + (q || D), 0, X - st), 0)), (this.coords[0] -= L - Q)),
					Dt || ((j = S(R(Y + (z || B), 0, k - J), 0)), (this.coords[1] -= Y - j)),
					this.useWin
						? this.$scrollContainer.scrollBy(-(L - Q), -(Y - j))
						: this.$scrollContainer.scrollTo(Q, j));
			}
		}
		let [t, s, i, r] = this.containerBounds,
			[o, n, a, l, c, h] = this.pointer;
		((this.coords[0] += (o - c) * this.dragSpeed),
			(this.coords[1] += (n - h) * this.dragSpeed),
			(this.pointer[4] = o),
			(this.pointer[5] = n));
		let [u, d] = this.coords,
			[m, p] = this.snapped,
			f = (1 - this.containerFriction) * this.dragSpeed;
		(this.setX(u > s ? s + (u - s) * f : u < r ? r + (u - r) * f : u, !1),
			this.setY(d > i ? i + (d - i) * f : d < t ? t + (d - t) * f : d, !1),
			this.computeVelocity(o - c, n - h),
			(this.angle = Cs(n - l, o - a)));
		let [g, T] = this.snapped;
		((g !== m && this.snapX) || (T !== p && this.snapY)) && this.onSnap(this);
	},
});
/** @line 677 */
({
	method() {
		if ((this.updateScrollCoords(), this.canScroll)) {
			let [e, t, i, s] = this.containerPadding,
				[r, n] = this.scrollView,
				a = this.dragArea[2],
				l = this.dragArea[3],
				o = this.scroll.x,
				h = this.scroll.y,
				d = this.$container.scrollWidth,
				u = this.$container.scrollHeight,
				p = this.useWin ? e_(d, this.window[0], d) : d,
				c = this.useWin ? e_(u, this.window[1], u) : u,
				m = r - p,
				g = n - c;
			(this.dragged && m > 0 && ((this.coords[0] -= m), (this.scrollView[0] = p)),
				this.dragged && g > 0 && ((this.coords[1] -= g), (this.scrollView[1] = c)));
			let f = 10 * this.scrollSpeed,
				_ = this.scrollThreshold,
				[y, v] = this.coords,
				[b, T, S, x] = this.scrollBounds,
				w = ev(e_((v - b + e) / _, -1, 0) * f, 0),
				k = ev(e_((y - T - t) / _, 0, 1) * f, 0),
				$ = ev(e_((v - S - i) / _, 0, 1) * f, 0),
				C = ev(e_((y - x + s) / _, -1, 0) * f, 0);
			if (w || $ || C || k) {
				let [e, t] = this.disabled,
					i = o,
					s = h;
				(e || ((i = ev(e_(o + (C || k), 0, r - a), 0)), (this.coords[0] -= o - i)),
					t || ((s = ev(e_(h + (w || $), 0, n - l), 0)), (this.coords[1] -= h - s)),
					this.useWin
						? this.$scrollContainer.scrollBy(-(o - i), -(h - s))
						: this.$scrollContainer.scrollTo(i, s));
			}
		}
		let [e, t, i, s] = this.containerBounds,
			[r, n, a, l, o, h] = this.pointer;
		((this.coords[0] += (r - o) * this.dragSpeed),
			(this.coords[1] += (n - h) * this.dragSpeed),
			(this.pointer[4] = r),
			(this.pointer[5] = n));
		let [d, u] = this.coords,
			[p, c] = this.snapped,
			m = (1 - this.containerFriction) * this.dragSpeed;
		(this.setX(d > t ? t + (d - t) * m : d < s ? s + (d - s) * m : d, !1),
			this.setY(u > i ? i + (u - i) * m : u < e ? e + (u - e) * m : u, !1),
			this.computeVelocity(r - o, n - h),
			(this.angle = em(n - l, r - a)));
		let [g, f] = this.snapped;
		((g !== p && this.snapX) || (f !== c && this.snapY)) && this.onSnap(this);
	},
});
/** @line 749 */
({
	method() {
		this.updateTicker.pause();
		this.overshootTicker.pause();
		for (let prop in this.animate.animations) this.animate.animations[prop].pause();
		removeTargetsFromRenderable([this], null, "x");
		removeTargetsFromRenderable([this], null, "y");
		removeTargetsFromRenderable([this], null, "progressX");
		removeTargetsFromRenderable([this], null, "progressY");
		removeTargetsFromRenderable([this.scroll]);
		removeTargetsFromRenderable([this.overshootCoords]);
		return this;
	},
});
/** @line 749 */
({
	method() {
		(this.updateTicker.pause(), this.overshootTicker.pause());
		for (let t in this.animate.animations) this.animate.animations[t].pause();
		return (
			xe([this], null, "x"),
			xe([this], null, "y"),
			xe([this], null, "progressX"),
			xe([this], null, "progressY"),
			xe([this.scroll]),
			xe([this.overshootCoords]),
			this
		);
	},
});
/** @line 749 */
({
	method() {
		for (let e in (this.updateTicker.pause(),
		this.overshootTicker.pause(),
		this.animate.animations))
			this.animate.animations[e].pause();
		return (
			tE([this], null, "x"),
			tE([this], null, "y"),
			tE([this], null, "progressX"),
			tE([this], null, "progressY"),
			tE([this.scroll]),
			tE([this.overshootCoords]),
			this
		);
	},
});
/** @line 769 */
({
	method(duration, gap = 0, ease = eases.inOutQuad) {
		this.updateScrollCoords();
		const x = this.destX;
		const y = this.destY;
		const scroll = this.scroll;
		const scrollBounds = this.scrollBounds;
		const canScroll = this.canScroll;
		if (!this.containerArray && this.isOutOfBounds(scrollBounds, x, y)) {
			const [st, sr, sb, sl] = scrollBounds;
			const t = round(clamp(y - st, -maxValue, 0), 0);
			const r = round(clamp(x - sr, 0, maxValue), 0);
			const b = round(clamp(y - sb, 0, maxValue), 0);
			const l = round(clamp(x - sl, -maxValue, 0), 0);
			new JSAnimation(scroll, {
				x: round(scroll.x + (l ? l - gap : r ? r + gap : 0), 0),
				y: round(scroll.y + (t ? t - gap : b ? b + gap : 0), 0),
				duration: isUnd(duration) ? fromMs(350) : duration,
				ease,
				onUpdate: () => {
					this.canScroll = false;
					this.$scrollContainer.scrollTo(scroll.x, scroll.y);
				},
			})
				.init()
				.then(() => {
					this.canScroll = canScroll;
				});
		}
		return this;
	},
});
/** @line 769 */
({
	method(t, s = 0, i = Pe.inOutQuad) {
		this.updateScrollCoords();
		let r = this.destX,
			o = this.destY,
			n = this.scroll,
			a = this.scrollBounds,
			l = this.canScroll;
		if (!this.containerArray && this.isOutOfBounds(a, r, o)) {
			let [c, h, u, d] = a,
				m = S(R(o - c, -te, 0), 0),
				p = S(R(r - h, 0, te), 0),
				f = S(R(o - u, 0, te), 0),
				g = S(R(r - d, -te, 0), 0);
			new ce(n, {
				x: S(n.x + (g ? g - s : p ? p + s : 0), 0),
				y: S(n.y + (m ? m - s : f ? f + s : 0), 0),
				duration: v(t) ? ct(350) : t,
				ease: i,
				onUpdate: () => {
					((this.canScroll = !1), this.$scrollContainer.scrollTo(n.x, n.y));
				},
			})
				.init()
				.then(() => {
					this.canScroll = l;
				});
		}
		return this;
	},
});
/** @line 798 */
({
	method() {
		if (this.isFinePointer && this.cursor && !this.cursorStyles) {
			this.cursorStyles = set(this.$trigger, {
				cursor:
					/** @type {DraggableCursorParams} */
					this.cursor.onHover,
			});
		}
	},
});
/** @line 798 */
({
	method() {
		this.isFinePointer &&
			this.cursor &&
			!this.cursorStyles &&
			(this.cursorStyles = _e(this.$trigger, { cursor: this.cursor.onHover }));
	},
});
/** @line 812 */
({
	method(duration, gap = 0, ease = eases.inOutQuad) {
		this.stop();
		this.updateBoundingValues();
		const x = this.x;
		const y = this.y;
		const [cpt, cpr, cpb, cpl] = this.containerPadding;
		const bt = this.scroll.y - this.targetBounds[0] + cpt + gap;
		const br = this.scroll.x - this.targetBounds[1] - cpr - gap;
		const bb = this.scroll.y - this.targetBounds[2] - cpb - gap;
		const bl = this.scroll.x - this.targetBounds[3] + cpl + gap;
		const ob = this.isOutOfBounds([bt, br, bb, bl], x, y);
		if (ob) {
			const [disabledX, disabledY] = this.disabled;
			const destX = clamp(snap(x, this.snapX), bl, br);
			const destY = clamp(snap(y, this.snapY), bt, bb);
			const dur = isUnd(duration) ? fromMs(350) : duration;
			if (!disabledX && (ob === 1 || ob === 3)) this.animate[this.xProp](destX, dur, ease);
			if (!disabledY && (ob === 2 || ob === 3)) this.animate[this.yProp](destY, dur, ease);
		}
		return this;
	},
});
/** @line 812 */
({
	method(t, s = 0, i = Pe.inOutQuad) {
		(this.stop(), this.updateBoundingValues());
		let r = this.x,
			o = this.y,
			[n, a, l, c] = this.containerPadding,
			h = this.scroll.y - this.targetBounds[0] + n + s,
			u = this.scroll.x - this.targetBounds[1] - a - s,
			d = this.scroll.y - this.targetBounds[2] - l - s,
			m = this.scroll.x - this.targetBounds[3] + c + s,
			p = this.isOutOfBounds([h, u, d, m], r, o);
		if (p) {
			let [f, g] = this.disabled,
				T = R(He(r, this.snapX), m, u),
				b = R(He(o, this.snapY), h, d),
				w = v(t) ? ct(350) : t;
			(!f && (p === 1 || p === 3) && this.animate[this.xProp](T, w, i),
				!g && (p === 2 || p === 3) && this.animate[this.yProp](b, w, i));
		}
		return this;
	},
});
/** @line 812 */
({
	method(e, t = 0, i = tU.inOutQuad) {
		(this.stop(), this.updateBoundingValues());
		let s = this.x,
			r = this.y,
			[n, a, l, o] = this.containerPadding,
			h = this.scroll.y - this.targetBounds[0] + n + t,
			d = this.scroll.x - this.targetBounds[1] - a - t,
			u = this.scroll.y - this.targetBounds[2] - l - t,
			p = this.scroll.x - this.targetBounds[3] + o + t,
			c = this.isOutOfBounds([h, d, u, p], s, r);
		if (c) {
			let [t, n] = this.disabled,
				a = e_(eb(s, this.snapX), p, d),
				l = e_(eb(r, this.snapY), h, u),
				o = W(e) ? eC(350) : e;
			(t || (1 !== c && 3 !== c) || this.animate[this.xProp](a, o, i),
				n || (2 !== c && 3 !== c) || this.animate[this.yProp](l, o, i));
		}
		return this;
	},
});
/** @line 837 */
({
	method(e) {
		const $eTarget =
			/** @type {HTMLElement} */
			e.target;
		if (this.grabbed || /** @type {HTMLInputElement} */ $eTarget.type === "range") return;
		e.stopPropagation();
		this.grabbed = true;
		this.released = false;
		this.stop();
		this.updateBoundingValues();
		const touches =
			/** @type {TouchEvent} */
			e.changedTouches;
		const eventX = touches
			? touches[0].clientX
			: /** @type {MouseEvent} */
				e.clientX;
		const eventY = touches
			? touches[0].clientY
			: /** @type {MouseEvent} */
				e.clientY;
		const { x, y } = this.transforms.normalizePoint(eventX, eventY);
		const [ct, cr, cb, cl] = this.containerBounds;
		const cf = (1 - this.containerFriction) * this.dragSpeed;
		const cx = this.x;
		const cy = this.y;
		this.coords[0] = this.coords[2] = !cf
			? cx
			: cx > cr
				? cr + (cx - cr) / cf
				: cx < cl
					? cl + (cx - cl) / cf
					: cx;
		this.coords[1] = this.coords[3] = !cf
			? cy
			: cy > cb
				? cb + (cy - cb) / cf
				: cy < ct
					? ct + (cy - ct) / cf
					: cy;
		this.pointer[0] = x;
		this.pointer[1] = y;
		this.pointer[2] = x;
		this.pointer[3] = y;
		this.pointer[4] = x;
		this.pointer[5] = y;
		this.pointer[6] = x;
		this.pointer[7] = y;
		this.deltaX = 0;
		this.deltaY = 0;
		this._velocity = 0;
		this.velocityStack[0] = 0;
		this.velocityStack[1] = 0;
		this.velocityStack[2] = 0;
		this.velocityStackIndex = 0;
		this.angle = 0;
		if (this.targetStyles) {
			this.targetStyles.revert();
			this.targetStyles = null;
		}
		const z =
			/** @type {Number} */
			get(this.$target, "zIndex", false);
		zIndex = (z > zIndex ? z : zIndex) + 1;
		this.targetStyles = set(this.$target, { zIndex });
		if (this.triggerStyles) {
			this.triggerStyles.revert();
			this.triggerStyles = null;
		}
		if (this.cursorStyles) {
			this.cursorStyles.revert();
			this.cursorStyles = null;
		}
		if (this.isFinePointer && this.cursor) {
			this.bodyStyles = set(doc.body, {
				cursor:
					/** @type {DraggableCursorParams} */
					this.cursor.onGrab,
			});
		}
		this.scrollInView(100, 0, eases.out(3));
		this.onGrab(this);
		doc.addEventListener("touchmove", this);
		doc.addEventListener("touchend", this);
		doc.addEventListener("touchcancel", this);
		doc.addEventListener("mousemove", this);
		doc.addEventListener("mouseup", this);
		doc.addEventListener("selectstart", this);
	},
});
/** @line 837 */
({
	method(t) {
		let s = t.target;
		if (this.grabbed || s.type === "range") return;
		(t.stopPropagation(),
			(this.grabbed = !0),
			(this.released = !1),
			this.stop(),
			this.updateBoundingValues());
		let i = t.changedTouches,
			r = i ? i[0].clientX : t.clientX,
			o = i ? i[0].clientY : t.clientY,
			{ x: n, y: a } = this.transforms.normalizePoint(r, o),
			[l, c, h, u] = this.containerBounds,
			d = (1 - this.containerFriction) * this.dragSpeed,
			m = this.x,
			p = this.y;
		((this.coords[0] = this.coords[2] =
			d ? (m > c ? c + (m - c) / d : m < u ? u + (m - u) / d : m) : m),
			(this.coords[1] = this.coords[3] =
				d ? (p > h ? h + (p - h) / d : p < l ? l + (p - l) / d : p) : p),
			(this.pointer[0] = n),
			(this.pointer[1] = a),
			(this.pointer[2] = n),
			(this.pointer[3] = a),
			(this.pointer[4] = n),
			(this.pointer[5] = a),
			(this.pointer[6] = n),
			(this.pointer[7] = a),
			(this.deltaX = 0),
			(this.deltaY = 0),
			(this._velocity = 0),
			(this.velocityStack[0] = 0),
			(this.velocityStack[1] = 0),
			(this.velocityStack[2] = 0),
			(this.velocityStackIndex = 0),
			(this.angle = 0),
			this.targetStyles && (this.targetStyles.revert(), (this.targetStyles = null)));
		let f = Se(this.$target, "zIndex", !1);
		((ir = (f > ir ? f : ir) + 1),
			(this.targetStyles = _e(this.$target, { zIndex: ir })),
			this.triggerStyles && (this.triggerStyles.revert(), (this.triggerStyles = null)),
			this.cursorStyles && (this.cursorStyles.revert(), (this.cursorStyles = null)),
			this.isFinePointer &&
				this.cursor &&
				(this.bodyStyles = _e(F.body, { cursor: this.cursor.onGrab })),
			this.scrollInView(100, 0, Pe.out(3)),
			this.onGrab(this),
			F.addEventListener("touchmove", this),
			F.addEventListener("touchend", this),
			F.addEventListener("touchcancel", this),
			F.addEventListener("mousemove", this),
			F.addEventListener("mouseup", this),
			F.addEventListener("selectstart", this));
	},
});
/** @line 837 */
({
	method(e) {
		let t = e.target;
		if (this.grabbed || "range" === t.type) return;
		(e.stopPropagation(),
			(this.grabbed = !0),
			(this.released = !1),
			this.stop(),
			this.updateBoundingValues());
		let i = e.changedTouches,
			s = i ? i[0].clientX : e.clientX,
			r = i ? i[0].clientY : e.clientY,
			{ x: n, y: l } = this.transforms.normalizePoint(s, r),
			[o, h, d, u] = this.containerBounds,
			p = (1 - this.containerFriction) * this.dragSpeed,
			c = this.x,
			m = this.y;
		((this.coords[0] = this.coords[2] =
			p ? (c > h ? h + (c - h) / p : c < u ? u + (c - u) / p : c) : c),
			(this.coords[1] = this.coords[3] =
				p ? (m > d ? d + (m - d) / p : m < o ? o + (m - o) / p : m) : m),
			(this.pointer[0] = n),
			(this.pointer[1] = l),
			(this.pointer[2] = n),
			(this.pointer[3] = l),
			(this.pointer[4] = n),
			(this.pointer[5] = l),
			(this.pointer[6] = n),
			(this.pointer[7] = l),
			(this.deltaX = 0),
			(this.deltaY = 0),
			(this._velocity = 0),
			(this.velocityStack[0] = 0),
			(this.velocityStack[1] = 0),
			(this.velocityStack[2] = 0),
			(this.velocityStackIndex = 0),
			(this.angle = 0),
			this.targetStyles && (this.targetStyles.revert(), (this.targetStyles = null)));
		let g = iL(this.$target, "zIndex", !1);
		((iF = (g > iF ? g : iF) + 1),
			(this.targetStyles = iB(this.$target, { zIndex: iF })),
			this.triggerStyles && (this.triggerStyles.revert(), (this.triggerStyles = null)),
			this.cursorStyles && (this.cursorStyles.revert(), (this.cursorStyles = null)),
			this.isFinePointer &&
				this.cursor &&
				(this.bodyStyles = iB(a.body, { cursor: this.cursor.onGrab })),
			this.scrollInView(100, 0, tU.out(3)),
			this.onGrab(this),
			a.addEventListener("touchmove", this),
			a.addEventListener("touchend", this),
			a.addEventListener("touchcancel", this),
			a.addEventListener("mousemove", this),
			a.addEventListener("mouseup", this),
			a.addEventListener("selectstart", this));
	},
});
/** @line 907 */
({
	method(e) {
		if (!this.grabbed) return;
		const touches =
			/** @type {TouchEvent} */
			e.changedTouches;
		const eventX = touches
			? touches[0].clientX
			: /** @type {MouseEvent} */
				e.clientX;
		const eventY = touches
			? touches[0].clientY
			: /** @type {MouseEvent} */
				e.clientY;
		const { x, y } = this.transforms.normalizePoint(eventX, eventY);
		const movedX = x - this.pointer[6];
		const movedY = y - this.pointer[7];
		let $parent =
			/** @type {HTMLElement} */
			e.target;
		let isAtTop = false;
		let isAtBottom = false;
		let canTouchScroll = false;
		while (touches && $parent && $parent !== this.$trigger) {
			const overflowY = get($parent, "overflow-y");
			if (overflowY !== "hidden" && overflowY !== "visible") {
				const { scrollTop, scrollHeight, clientHeight } = $parent;
				if (scrollHeight > clientHeight) {
					canTouchScroll = true;
					isAtTop = scrollTop <= 3;
					isAtBottom = scrollTop >= scrollHeight - clientHeight - 3;
					break;
				}
			}
			$parent = $parent.parentElement;
		}
		if (
			canTouchScroll &&
			((!isAtTop && !isAtBottom) || (isAtTop && movedY < 0) || (isAtBottom && movedY > 0))
		) {
			this.pointer[0] = x;
			this.pointer[1] = y;
			this.pointer[2] = x;
			this.pointer[3] = y;
			this.pointer[4] = x;
			this.pointer[5] = y;
			this.pointer[6] = x;
			this.pointer[7] = y;
		} else {
			preventDefault(e);
			if (!this.triggerStyles) this.triggerStyles = set(this.$trigger, { pointerEvents: "none" });
			this.$trigger.addEventListener("touchstart", preventDefault, { passive: false });
			this.$trigger.addEventListener("touchmove", preventDefault, { passive: false });
			this.$trigger.addEventListener("touchend", preventDefault);
			if (
				this.dragged ||
				(!this.disabled[0] && abs(movedX) > this.dragThreshold) ||
				(!this.disabled[1] && abs(movedY) > this.dragThreshold)
			) {
				this.updateTicker.resume();
				this.pointer[2] = this.pointer[0];
				this.pointer[3] = this.pointer[1];
				this.pointer[0] = x;
				this.pointer[1] = y;
				this.dragged = true;
				this.released = false;
				this.onDrag(this);
			}
		}
	},
});
/** @line 907 */
({
	method(t) {
		if (!this.grabbed) return;
		let s = t.changedTouches,
			i = s ? s[0].clientX : t.clientX,
			r = s ? s[0].clientY : t.clientY,
			{ x: o, y: n } = this.transforms.normalizePoint(i, r),
			a = o - this.pointer[6],
			l = n - this.pointer[7],
			c = t.target,
			h = !1,
			u = !1,
			d = !1;
		for (; s && c && c !== this.$trigger;) {
			let m = Se(c, "overflow-y");
			if (m !== "hidden" && m !== "visible") {
				let { scrollTop: p, scrollHeight: f, clientHeight: g } = c;
				if (f > g) {
					((d = !0), (h = p <= 3), (u = p >= f - g - 3));
					break;
				}
			}
			c = c.parentElement;
		}
		d && ((!h && !u) || (h && l < 0) || (u && l > 0))
			? ((this.pointer[0] = o),
				(this.pointer[1] = n),
				(this.pointer[2] = o),
				(this.pointer[3] = n),
				(this.pointer[4] = o),
				(this.pointer[5] = n),
				(this.pointer[6] = o),
				(this.pointer[7] = n))
			: (as(t),
				this.triggerStyles || (this.triggerStyles = _e(this.$trigger, { pointerEvents: "none" })),
				this.$trigger.addEventListener("touchstart", as, { passive: !1 }),
				this.$trigger.addEventListener("touchmove", as, { passive: !1 }),
				this.$trigger.addEventListener("touchend", as),
				(this.dragged ||
					(!this.disabled[0] && Pt(a) > this.dragThreshold) ||
					(!this.disabled[1] && Pt(l) > this.dragThreshold)) &&
					(this.updateTicker.resume(),
					(this.pointer[2] = this.pointer[0]),
					(this.pointer[3] = this.pointer[1]),
					(this.pointer[0] = o),
					(this.pointer[1] = n),
					(this.dragged = !0),
					(this.released = !1),
					this.onDrag(this)));
	},
});
/** @line 907 */
({
	method(e) {
		if (!this.grabbed) return;
		let t = e.changedTouches,
			i = t ? t[0].clientX : e.clientX,
			s = t ? t[0].clientY : e.clientY,
			{ x: r, y: n } = this.transforms.normalizePoint(i, s),
			a = r - this.pointer[6],
			l = n - this.pointer[7],
			o = e.target,
			h = !1,
			d = !1,
			u = !1;
		for (; t && o && o !== this.$trigger;) {
			let e = iL(o, "overflow-y");
			if ("hidden" !== e && "visible" !== e) {
				let { scrollTop: e, scrollHeight: t, clientHeight: i } = o;
				if (t > i) {
					((u = !0), (h = e <= 3), (d = e >= t - i - 3));
					break;
				}
			}
			o = o.parentElement;
		}
		u && ((!h && !d) || (h && l < 0) || (d && l > 0))
			? ((this.pointer[0] = r),
				(this.pointer[1] = n),
				(this.pointer[2] = r),
				(this.pointer[3] = n),
				(this.pointer[4] = r),
				(this.pointer[5] = n),
				(this.pointer[6] = r),
				(this.pointer[7] = n))
			: (iR(e),
				this.triggerStyles || (this.triggerStyles = iB(this.$trigger, { pointerEvents: "none" })),
				this.$trigger.addEventListener("touchstart", iR, { passive: !1 }),
				this.$trigger.addEventListener("touchmove", iR, { passive: !1 }),
				this.$trigger.addEventListener("touchend", iR),
				(this.dragged ||
					(!this.disabled[0] && el(a) > this.dragThreshold) ||
					(!this.disabled[1] && el(l) > this.dragThreshold)) &&
					(this.updateTicker.resume(),
					(this.pointer[2] = this.pointer[0]),
					(this.pointer[3] = this.pointer[1]),
					(this.pointer[0] = r),
					(this.pointer[1] = n),
					(this.dragged = !0),
					(this.released = !1),
					this.onDrag(this)));
	},
});
/** @line 971 */
({
	method() {
		if (!this.grabbed) return;
		this.updateTicker.pause();
		if (this.triggerStyles) {
			this.triggerStyles.revert();
			this.triggerStyles = null;
		}
		if (this.bodyStyles) {
			this.bodyStyles.revert();
			this.bodyStyles = null;
		}
		const [disabledX, disabledY] = this.disabled;
		const [px1, py1, px2, py2, px3, py3] = this.pointer;
		const [ct, cr, cb, cl] = this.containerBounds;
		const [sx, sy] = this.snapped;
		const springX = this.releaseXSpring;
		const springY = this.releaseYSpring;
		const releaseEase = this.releaseEase;
		const hasReleaseSpring = this.hasReleaseSpring;
		const overshootCoords = this.overshootCoords;
		const cx = this.x;
		const cy = this.y;
		const pv = this.computeVelocity(px1 - px3, py1 - py3);
		const pa = (this.angle = atan2(py1 - py2, px1 - px2));
		const ds = pv * 150;
		const cf = (1 - this.releaseContainerFriction) * this.dragSpeed;
		const nx = cx + cos(pa) * ds;
		const ny = cy + sin(pa) * ds;
		const bx = nx > cr ? cr + (nx - cr) * cf : nx < cl ? cl + (nx - cl) * cf : nx;
		const by = ny > cb ? cb + (ny - cb) * cf : ny < ct ? ct + (ny - ct) * cf : ny;
		const dx = (this.destX = clamp(round(snap(bx, this.snapX), 5), cl, cr));
		const dy = (this.destY = clamp(round(snap(by, this.snapY), 5), ct, cb));
		const ob = this.isOutOfBounds(this.containerBounds, nx, ny);
		let durationX = 0;
		let durationY = 0;
		let easeX = releaseEase;
		let easeY = releaseEase;
		let longestReleaseDuration = 0;
		overshootCoords.x = cx;
		overshootCoords.y = cy;
		if (!disabledX) {
			const directionX = dx === cr ? (cx > cr ? -1 : 1) : cx < cl ? -1 : 1;
			const distanceX = round(cx - dx, 0);
			springX.velocity =
				disabledY && hasReleaseSpring ? (distanceX ? (ds * directionX) / abs(distanceX) : 0) : pv;
			const { ease, settlingDuration, minSettlingDuration } = springX;
			durationX =
				cx === dx
					? 0
					: hasReleaseSpring
						? settlingDuration
						: settlingDuration - minSettlingDuration;
			if (hasReleaseSpring) easeX = ease;
			if (durationX > longestReleaseDuration) longestReleaseDuration = durationX;
		}
		if (!disabledY) {
			const directionY = dy === cb ? (cy > cb ? -1 : 1) : cy < ct ? -1 : 1;
			const distanceY = round(cy - dy, 0);
			springY.velocity =
				disabledX && hasReleaseSpring ? (distanceY ? (ds * directionY) / abs(distanceY) : 0) : pv;
			const { ease, settlingDuration, minSettlingDuration } = springY;
			durationY =
				cy === dy
					? 0
					: hasReleaseSpring
						? settlingDuration
						: settlingDuration - minSettlingDuration;
			if (hasReleaseSpring) easeY = ease;
			if (durationY > longestReleaseDuration) longestReleaseDuration = durationY;
		}
		if (!hasReleaseSpring && ob && cf && (durationX || durationY)) {
			const composition = compositionTypes.blend;
			new JSAnimation(overshootCoords, {
				x: { to: bx, duration: durationX * 0.65 },
				y: { to: by, duration: durationY * 0.65 },
				ease: releaseEase,
				composition,
			}).init();
			new JSAnimation(overshootCoords, {
				x: { to: dx, duration: durationX },
				y: { to: dy, duration: durationY },
				ease: releaseEase,
				composition,
			}).init();
			this.overshootTicker.stretch(max(durationX, durationY)).restart();
		} else {
			if (!disabledX) this.animate[this.xProp](dx, durationX, easeX);
			if (!disabledY) this.animate[this.yProp](dy, durationY, easeY);
		}
		this.scrollInView(longestReleaseDuration, this.scrollThreshold, releaseEase);
		let hasSnapped = false;
		if (dx !== sx) {
			this.snapped[0] = dx;
			if (this.snapX) hasSnapped = true;
		}
		if (dy !== sy && this.snapY) {
			this.snapped[1] = dy;
			if (this.snapY) hasSnapped = true;
		}
		if (hasSnapped) this.onSnap(this);
		this.grabbed = false;
		this.dragged = false;
		this.updated = true;
		this.released = true;
		this.onRelease(this);
		this.$trigger.removeEventListener("touchstart", preventDefault);
		this.$trigger.removeEventListener("touchmove", preventDefault);
		this.$trigger.removeEventListener("touchend", preventDefault);
		doc.removeEventListener("touchmove", this);
		doc.removeEventListener("touchend", this);
		doc.removeEventListener("touchcancel", this);
		doc.removeEventListener("mousemove", this);
		doc.removeEventListener("mouseup", this);
		doc.removeEventListener("selectstart", this);
	},
});
/** @line 971 */
({
	method() {
		if (!this.grabbed) return;
		(this.updateTicker.pause(),
			this.triggerStyles && (this.triggerStyles.revert(), (this.triggerStyles = null)),
			this.bodyStyles && (this.bodyStyles.revert(), (this.bodyStyles = null)));
		let [t, s] = this.disabled,
			[i, r, o, n, a, l] = this.pointer,
			[c, h, u, d] = this.containerBounds,
			[m, p] = this.snapped,
			f = this.releaseXSpring,
			g = this.releaseYSpring,
			T = this.releaseEase,
			b = this.hasReleaseSpring,
			w = this.overshootCoords,
			x = this.x,
			N = this.y,
			X = this.computeVelocity(i - a, r - l),
			k = (this.angle = Cs(r - n, i - o)),
			st = X * 150,
			J = (1 - this.releaseContainerFriction) * this.dragSpeed,
			L = x + ss(k) * st,
			Y = N + es(k) * st,
			Z = L > h ? h + (L - h) * J : L < d ? d + (L - d) * J : L,
			G = Y > u ? u + (Y - u) * J : Y < c ? c + (Y - c) * J : Y,
			P = (this.destX = R(S(He(Z, this.snapX), 5), d, h)),
			M = (this.destY = R(S(He(G, this.snapY), 5), c, u)),
			ot = this.isOutOfBounds(this.containerBounds, L, Y),
			nt = 0,
			K = 0,
			gt = T,
			U = T,
			yt = 0;
		if (((w.x = x), (w.y = N), !t)) {
			let _ = P === h ? (x > h ? -1 : 1) : x < d ? -1 : 1,
				A = S(x - P, 0);
			f.velocity = s && b ? (A ? (st * _) / Pt(A) : 0) : X;
			let { ease: I, settlingDuration: z, minSettlingDuration: D } = f;
			((nt = x === P ? 0 : b ? z : z - D), b && (gt = I), nt > yt && (yt = nt));
		}
		if (!s) {
			let _ = M === u ? (N > u ? -1 : 1) : N < c ? -1 : 1,
				A = S(N - M, 0);
			g.velocity = t && b ? (A ? (st * _) / Pt(A) : 0) : X;
			let { ease: I, settlingDuration: z, minSettlingDuration: D } = g;
			((K = N === M ? 0 : b ? z : z - D), b && (U = I), K > yt && (yt = K));
		}
		if (!b && ot && J && (nt || K)) {
			let _ = tt.blend;
			(new ce(w, {
				x: { to: Z, duration: nt * 0.65 },
				y: { to: G, duration: K * 0.65 },
				ease: T,
				composition: _,
			}).init(),
				new ce(w, {
					x: { to: P, duration: nt },
					y: { to: M, duration: K },
					ease: T,
					composition: _,
				}).init(),
				this.overshootTicker.stretch(Ue(nt, K)).restart());
		} else (t || this.animate[this.xProp](P, nt, gt), s || this.animate[this.yProp](M, K, U));
		this.scrollInView(yt, this.scrollThreshold, T);
		let y = !1;
		(P !== m && ((this.snapped[0] = P), this.snapX && (y = !0)),
			M !== p && this.snapY && ((this.snapped[1] = M), this.snapY && (y = !0)),
			y && this.onSnap(this),
			(this.grabbed = !1),
			(this.dragged = !1),
			(this.updated = !0),
			(this.released = !0),
			this.onRelease(this),
			this.$trigger.removeEventListener("touchstart", as),
			this.$trigger.removeEventListener("touchmove", as),
			this.$trigger.removeEventListener("touchend", as),
			F.removeEventListener("touchmove", this),
			F.removeEventListener("touchend", this),
			F.removeEventListener("touchcancel", this),
			F.removeEventListener("mousemove", this),
			F.removeEventListener("mouseup", this),
			F.removeEventListener("selectstart", this));
	},
});
/** @line 1102 */
({
	method() {
		this.stop();
		this.resizeTicker.pause();
		this.grabbed = false;
		this.dragged = false;
		this.updated = false;
		this.released = false;
		this.canScroll = false;
		this.setX(0, true);
		this.setY(0, true);
		this.coords[0] = 0;
		this.coords[1] = 0;
		this.pointer[0] = 0;
		this.pointer[1] = 0;
		this.pointer[2] = 0;
		this.pointer[3] = 0;
		this.pointer[4] = 0;
		this.pointer[5] = 0;
		this.pointer[6] = 0;
		this.pointer[7] = 0;
		this._velocity = 0;
		this.velocityStack[0] = 0;
		this.velocityStack[1] = 0;
		this.velocityStack[2] = 0;
		this.velocityStackIndex = 0;
		this.angle = 0;
		return this;
	},
});
/** @line 1102 */
({
	method() {
		return (
			this.stop(),
			this.resizeTicker.pause(),
			(this.grabbed = !1),
			(this.dragged = !1),
			(this.updated = !1),
			(this.released = !1),
			(this.canScroll = !1),
			this.setX(0, !0),
			this.setY(0, !0),
			(this.coords[0] = 0),
			(this.coords[1] = 0),
			(this.pointer[0] = 0),
			(this.pointer[1] = 0),
			(this.pointer[2] = 0),
			(this.pointer[3] = 0),
			(this.pointer[4] = 0),
			(this.pointer[5] = 0),
			(this.pointer[6] = 0),
			(this.pointer[7] = 0),
			(this._velocity = 0),
			(this.velocityStack[0] = 0),
			(this.velocityStack[1] = 0),
			(this.velocityStack[2] = 0),
			(this.velocityStackIndex = 0),
			(this.angle = 0),
			this
		);
	},
});
/** @line 1131 */
({
	method() {
		if (!this.enabled) {
			this.enabled = true;
			this.$target.classList.remove("is-disabled");
			this.touchActionStyles = set(this.$trigger, {
				touchAction: this.disabled[0] ? "pan-x" : this.disabled[1] ? "pan-y" : "none",
			});
			this.$trigger.addEventListener("touchstart", this, { passive: true });
			this.$trigger.addEventListener("mousedown", this, { passive: true });
			this.$trigger.addEventListener("mouseenter", this);
		}
		return this;
	},
});
/** @line 1131 */
({
	method() {
		return (
			this.enabled ||
				((this.enabled = !0),
				this.$target.classList.remove("is-disabled"),
				(this.touchActionStyles = _e(this.$trigger, {
					touchAction: this.disabled[0] ? "pan-x" : this.disabled[1] ? "pan-y" : "none",
				})),
				this.$trigger.addEventListener("touchstart", this, { passive: !0 }),
				this.$trigger.addEventListener("mousedown", this, { passive: !0 }),
				this.$trigger.addEventListener("mouseenter", this)),
			this
		);
	},
});
/** @line 1145 */
({
	method() {
		this.enabled = false;
		this.grabbed = false;
		this.dragged = false;
		this.updated = false;
		this.released = false;
		this.canScroll = false;
		this.touchActionStyles.revert();
		if (this.cursorStyles) {
			this.cursorStyles.revert();
			this.cursorStyles = null;
		}
		if (this.triggerStyles) {
			this.triggerStyles.revert();
			this.triggerStyles = null;
		}
		if (this.bodyStyles) {
			this.bodyStyles.revert();
			this.bodyStyles = null;
		}
		if (this.targetStyles) {
			this.targetStyles.revert();
			this.targetStyles = null;
		}
		this.$target.classList.add("is-disabled");
		this.$trigger.removeEventListener("touchstart", this);
		this.$trigger.removeEventListener("mousedown", this);
		this.$trigger.removeEventListener("mouseenter", this);
		doc.removeEventListener("touchmove", this);
		doc.removeEventListener("touchend", this);
		doc.removeEventListener("touchcancel", this);
		doc.removeEventListener("mousemove", this);
		doc.removeEventListener("mouseup", this);
		doc.removeEventListener("selectstart", this);
		return this;
	},
});
/** @line 1145 */
({
	method() {
		return (
			(this.enabled = !1),
			(this.grabbed = !1),
			(this.dragged = !1),
			(this.updated = !1),
			(this.released = !1),
			(this.canScroll = !1),
			this.touchActionStyles.revert(),
			this.cursorStyles && (this.cursorStyles.revert(), (this.cursorStyles = null)),
			this.triggerStyles && (this.triggerStyles.revert(), (this.triggerStyles = null)),
			this.bodyStyles && (this.bodyStyles.revert(), (this.bodyStyles = null)),
			this.targetStyles && (this.targetStyles.revert(), (this.targetStyles = null)),
			this.$target.classList.add("is-disabled"),
			this.$trigger.removeEventListener("touchstart", this),
			this.$trigger.removeEventListener("mousedown", this),
			this.$trigger.removeEventListener("mouseenter", this),
			F.removeEventListener("touchmove", this),
			F.removeEventListener("touchend", this),
			F.removeEventListener("touchcancel", this),
			F.removeEventListener("mousemove", this),
			F.removeEventListener("mouseup", this),
			F.removeEventListener("selectstart", this),
			this
		);
	},
});
/** @line 1182 */
({
	method() {
		this.reset();
		this.disable();
		this.$target.classList.remove("is-disabled");
		this.updateTicker.revert();
		this.overshootTicker.revert();
		this.resizeTicker.revert();
		this.animate.revert();
		this.resizeObserver.disconnect();
		return this;
	},
});
/** @line 1182 */
({
	method() {
		return (
			this.reset(),
			this.disable(),
			this.$target.classList.remove("is-disabled"),
			this.updateTicker.revert(),
			this.overshootTicker.revert(),
			this.resizeTicker.revert(),
			this.animate.revert(),
			this.resizeObserver.disconnect(),
			this
		);
	},
});
/** @line 1197 */
({
	method(e) {
		switch (e.type) {
			case "mousedown":
				this.handleDown(
					/** @type {MouseEvent} */
					e,
				);
				break;
			case "touchstart":
				this.handleDown(
					/** @type {TouchEvent} */
					e,
				);
				break;
			case "mousemove":
				this.handleMove(
					/** @type {MouseEvent} */
					e,
				);
				break;
			case "touchmove":
				this.handleMove(
					/** @type {TouchEvent} */
					e,
				);
				break;
			case "mouseup":
				this.handleUp();
				break;
			case "touchend":
				this.handleUp();
				break;
			case "touchcancel":
				this.handleUp();
				break;
			case "mouseenter":
				this.handleHover();
				break;
			case "selectstart":
				preventDefault(e);
				break;
		}
	},
});
/** @line 1197 */
({
	method(e) {
		switch (e.type) {
			case "mousedown":
			case "touchstart":
				this.handleDown(e);
				break;
			case "mousemove":
			case "touchmove":
				this.handleMove(e);
				break;
			case "mouseup":
			case "touchend":
			case "touchcancel":
				this.handleUp();
				break;
			case "mouseenter":
				this.handleHover();
				break;
			case "selectstart":
				iR(e);
		}
	},
});
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/easings/cubic-bezier/index.js
 * @license MIT
 */
/** @line 29 */
(aT, aA1, aA2) => (((1 - 3 * aA2 + 3 * aA1) * aT + (3 * aA2 - 6 * aA1)) * aT + 3 * aA1) * aT;
/** @line 37 */
(aX, mX1, mX2) => {
	let aA = 0,
		aB = 1,
		currentX,
		currentT,
		i = 0;
	do {
		currentT = aA + (aB - aA) / 2;
		currentX = calcBezier(currentT, mX1, mX2) - aX;
		if (currentX > 0) {
			aB = currentT;
		} else {
			aA = currentT;
		}
	} while (abs(currentX) > 1e-7 && ++i < 100);
	return currentT;
};
/** @line 37 */
(e, t, s) => {
	let i = 0,
		r = 1,
		o,
		n,
		a = 0;
	do ((n = i + (r - i) / 2), (o = Pn(n, t, s) - e), o > 0 ? (r = n) : (i = n));
	while (Pt(o) > 1e-7 && ++a < 100);
	return n;
};
/** @line 37 */
(e, t, i) => {
	let s = 0,
		r = 1,
		n,
		a,
		l = 0;
	do (n = i5((a = s + (r - s) / 2), t, i) - e) > 0 ? (r = a) : (s = a);
	while (el(n) > 1e-7 && ++l < 100);
	return a;
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/easings/eases/parser.js
 * @license MIT
 */
/** @line 43 */
(easeIn) => (t) => (t < 0.5 ? easeIn(t * 2) / 2 : 1 - easeIn(t * -2 + 2) / 2);
/** @line 43 */
(e) => (t) => (t < 0.5 ? e(2 * t) / 2 : 1 - e(-2 * t + 2) / 2);
/** @line 44 */
(easeIn) => (t) => (t < 0.5 ? (1 - easeIn(1 - t * 2)) / 2 : (easeIn(t * 2 - 1) + 1) / 2);
/** @line 44 */
(e) => (t) => (t < 0.5 ? (1 - e(1 - 2 * t)) / 2 : (e(2 * t - 1) + 1) / 2);
/** @line 44 */
(t) => (t < 0.5 ? (1 - easeIn(1 - t * 2)) / 2 : (easeIn(t * 2 - 1) + 1) / 2);
/** @line 44 */
(t) => (t < 0.5 ? (1 - e(1 - 2 * t)) / 2 : (e(2 * t - 1) + 1) / 2);
/** @line 53 */
(easeIn) => (t) => {
	const eased = easeIn(t < 0.5 ? t * 2 : t * -2 + 2);
	return t < 0.5 ? eased / 2 : 1 - eased / 2;
};
/** @line 53 */
(e) => (t) => {
	let i = e(t < 0.5 ? 2 * t : -2 * t + 2);
	return t < 0.5 ? i / 2 : 1 - i / 2;
};
/** @line 53 */
(t) => {
	const eased = easeIn(t < 0.5 ? t * 2 : t * -2 + 2);
	return t < 0.5 ? eased / 2 : 1 - eased / 2;
};
/** @line 53 */
(t) => {
	let i = e(t < 0.5 ? 2 * t : -2 * t + 2);
	return t < 0.5 ? i / 2 : 1 - i / 2;
};
/** @line 57 */
(easeIn) => (t) => {
	const eased = easeIn(t < 0.5 ? 1 - t * 2 : t * 2 - 1);
	return t < 0.5 ? (1 - eased) / 2 : (eased + 1) / 2;
};
/** @line 57 */
(e) => (t) => {
	let i = e(t < 0.5 ? 1 - 2 * t : 2 * t - 1);
	return t < 0.5 ? (1 - i) / 2 : (i + 1) / 2;
};
/** @line 57 */
(t) => {
	const eased = easeIn(t < 0.5 ? 1 - t * 2 : t * 2 - 1);
	return t < 0.5 ? (1 - eased) / 2 : (eased + 1) / 2;
};
/** @line 57 */
(t) => {
	let i = e(t < 0.5 ? 1 - 2 * t : 2 * t - 1);
	return t < 0.5 ? (1 - i) / 2 : (i + 1) / 2;
};
/** @line 87 */
(t) => {
	let pow2,
		b = 4;
	while (t < ((pow2 = pow(2, --b)) - 1) / 11 && b);
	return 1 / pow(4, 3 - b) - 7.5625 * pow((pow2 * 3 - 2) / 22 - t, 2);
};
/** @line 87 */
(e) => {
	let t,
		s = 4;
	for (; e < ((t = Le(2, --s)) - 1) / 11 && s;);
	return 1 / Le(4, 3 - s) - 7.5625 * Le((t * 3 - 2) / 22 - e, 2);
};
/** @line 87 */
(e) => {
	let t,
		i = 4;
	for (; e < ((t = es(2, --i)) - 1) / 11 && i;);
	return 1 / es(4, 3 - i) - 7.5625 * es((3 * t - 2) / 22 - e, 2);
};
/** @line 95 */
(amplitude = 1, period = 0.3) => {
	const a = clamp(+amplitude, 1, 10);
	const p = clamp(+period, minValue, 2);
	const s = (p / doublePI) * asin(1 / a);
	const e = doublePI / p;
	return (t) => -a * easeInExpo(t) * sin((1 - t - s) * e);
};
/** @line 95 */
(e = 1, t = 0.3) => {
	let s = R(+e, 1, 10),
		i = R(+t, W, 2),
		r = (i / gn) * qo(1 / s),
		o = gn / i;
	return (n) => -s * mn(n) * es((1 - n - r) * o);
};
/** @line 159 */
() => {
	const list = { linear: none, none };
	for (let type in easeTypes) {
		const powerEaseType = powerEaseTypes[type];
		list[type] = makeTweakable("Ease", type, (p = 1.68) => powerEaseType(easeInPower(+p)));
		for (let name in powers) {
			list[type + name] = powerEaseType(easeInPower(powers[name]));
		}
		for (let name in easeInFunctions) {
			const easeIn = easeInFunctions[name];
			const easeType = easeTypes[type];
			list[type + name] =
				/** @type {EasingFunctionWithParams|EasingFunction} */
				name === "Back" || name === "Elastic"
					? makeTweakable("Ease", type + name, (a, b) =>
							easeType(
								/** @type {EasingFunctionWithParams} */
								easeIn(a, b),
							),
						)
					: easeType(
							/** @type {EasingFunction} */
							easeIn,
						);
		}
	}
	return (
		/** @type {EasesFunctions} */
		list
	);
};
/** @line 159 */
() => {
	let e = { linear: Jt, none: Jt };
	for (let t in to) {
		let s = Ta[t];
		e[t] = qt("Ease", t, (i = 1.68) => s(fn(+i)));
		for (let i in pn) e[t + i] = s(fn(pn[i]));
		for (let i in yn) {
			let r = yn[i],
				o = to[t];
			e[t + i] = i === "Back" || i === "Elastic" ? qt("Ease", t + i, (n, a) => o(r(n, a))) : o(r);
		}
	}
	return e;
};
/** @line 159 */
() => {
	let e = { linear: tM, none: tM };
	for (let t in tF) {
		let i = tX[t];
		for (let s in ((e[t] = B("Ease", t, (e = 1.68) => i(tO(+e)))), tz)) e[t + s] = i(tO(tz[s]));
		for (let i in tW) {
			let s = tW[i],
				r = tF[t];
			e[t + i] = "Back" === i || "Elastic" === i ? B("Ease", t + i, (e, t) => r(s(e, t))) : r(s);
		}
	}
	return e;
};
/** @line 192 */
(string) => {
	if (easesLookups[string]) return easesLookups[string];
	const split2 = string.slice(0, -1).split("(");
	const hasParams = split2.length > 1;
	const name = hasParams ? split2[0] : string;
	const ease = Object.hasOwn(eases, name) && eases[name];
	const isFactory = easeTypes[name] || name.includes("Back") || name.includes("Elastic");
	if (!ease || (hasParams && !isFactory)) return none;
	return (easesLookups[string] = isFactory
		? ease(...(hasParams ? split2[1].split(",") : []))
		: ease);
};
/** @line 192 */
(e) => {
	if (Qr[e]) return Qr[e];
	let t = e.slice(0, -1).split("("),
		s = t.length > 1,
		i = s ? t[0] : e,
		r = Object.hasOwn(Pe, i) && Pe[i],
		o = to[i] || i.includes("Back") || i.includes("Elastic");
	return !r || (s && !o) ? Jt : (Qr[e] = o ? r(...(s ? t[1].split(",") : [])) : r);
};
/** @line 192 */
(e) => {
	if (tq[e]) return tq[e];
	let t = e.slice(0, -1).split("("),
		i = t.length > 1,
		s = i ? t[0] : e,
		r = Object.hasOwn(tU, s) && tU[s],
		n = tF[s] || s.includes("Back") || s.includes("Elastic");
	return r && (!i || n) ? (tq[e] = n ? r(...(i ? t[1].split(",") : [])) : r) : tM;
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/easings/irregular/index.js
 * @license MIT
 */
/** @line 26 */
(length = 10, randomness = 1, seed) => {
	const total = max(length - 1, 1);
	const draw = isNum(seed) ? createSeededRandom(seed, 0, 1, 9) : Math.random;
	const values = [0];
	for (let i = 0; i < total; i++) values.push(values[i] + pow(draw(), randomness));
	const sum = values[total];
	return linearFactory(...values.map((value) => value / sum));
};
/** @line 26 */
(e = 10, t = 1, s) => {
	let i = Ue(e - 1, 1),
		r = At(s) ? we(s, 0, 1, 9) : Math.random,
		o = [0];
	for (let a = 0; a < i; a++) o.push(o[a] + Le(r(), t));
	let n = o[i];
	return lr(...o.map((a) => a / n));
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/easings/linear/factory.js
 * @license MIT
 */
/** @line 22 */
(...args) => {
	const argsLength = args.length;
	if (!argsLength) return none;
	const totalPoints = argsLength - 1;
	const firstArg = args[0];
	const lastArg = args[totalPoints];
	const xPoints = [0];
	const yPoints = [parseNumber(firstArg)];
	for (let i = 1; i < totalPoints; i++) {
		const arg = args[i];
		const splitValue = isStr(arg)
			? /** @type {String} */
				arg.trim().split(" ")
			: [arg];
		const value = splitValue[0];
		const percent = splitValue[1];
		xPoints.push(!isUnd(percent) ? parseNumber(percent) / 100 : i / totalPoints);
		yPoints.push(parseNumber(value));
	}
	yPoints.push(parseNumber(lastArg));
	xPoints.push(1);
	return function easeLinear(t) {
		for (let i = 1, l = xPoints.length; i < l; i++) {
			const currentX = xPoints[i];
			if (t <= currentX) {
				const prevX = xPoints[i - 1];
				const prevY = yPoints[i - 1];
				return prevY + ((yPoints[i] - prevY) * (t - prevX)) / (currentX - prevX);
			}
		}
		return yPoints[yPoints.length - 1];
	};
};
/** @line 22 */
(...e) => {
	let t = e.length;
	if (!t) return Jt;
	let s = t - 1,
		i = e[0],
		r = e[s],
		o = [0],
		n = [ze(i)];
	for (let a = 1; a < s; a++) {
		let l = e[a],
			c = bt(l) ? l.trim().split(" ") : [l],
			h = c[0],
			u = c[1];
		(o.push(v(u) ? a / s : ze(u) / 100), n.push(ze(h)));
	}
	return (
		n.push(ze(r)),
		o.push(1),
		function (l) {
			for (let c = 1, h = o.length; c < h; c++) {
				let u = o[c];
				if (l <= u) {
					let d = o[c - 1],
						m = n[c - 1];
					return m + ((n[c] - m) * (l - d)) / (u - d);
				}
			}
			return n[n.length - 1];
		}
	);
};
/** @line 42 */
(function easeLinear(t) {
	for (let i = 1, l = xPoints.length; i < l; i++) {
		const currentX = xPoints[i];
		if (t <= currentX) {
			const prevX = xPoints[i - 1];
			const prevY = yPoints[i - 1];
			return prevY + ((yPoints[i] - prevY) * (t - prevX)) / (currentX - prevX);
		}
	}
	return yPoints[yPoints.length - 1];
});
/** @line 42 */
(function (l) {
	for (let c = 1, h = o.length; c < h; c++) {
		let u = o[c];
		if (l <= u) {
			let d = o[c - 1],
				m = n[c - 1];
			return m + ((n[c] - m) * (l - d)) / (u - d);
		}
	}
	return n[n.length - 1];
});
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/easings/spring/index.js
 * @license MIT
 */
/** @line 40 */
({
	method(parameters = {}) {
		const hasBounceOrDuration = !isUnd(parameters.bounce) || !isUnd(parameters.duration);
		this.timeStep = 0.02;
		this.restThreshold = 5e-4;
		this.restDuration = 200;
		this.maxDuration = 6e4;
		this.maxRestSteps = this.restDuration / this.timeStep / K;
		this.maxIterations = this.maxDuration / this.timeStep / K;
		this.bn = clamp(setValue(parameters.bounce, 0.5), -1, 1);
		this.pd = clamp(
			isUnd(parameters.duration) ? 628 : toMs(parameters.duration),
			10,
			maxSpringParamValue,
		);
		this.m = clamp(setValue(parameters.mass, 1), 1, maxSpringParamValue);
		this.s = clamp(setValue(parameters.stiffness, 100), minValue, maxSpringParamValue);
		this.d = clamp(setValue(parameters.damping, 10), minValue, maxSpringParamValue);
		this.v = clamp(setValue(parameters.velocity, 0), -maxSpringParamValue, maxSpringParamValue);
		this.w0 = 0;
		this.zeta = 0;
		this.wd = 0;
		this.b = 0;
		this.completed = false;
		this.solverDuration = 0;
		this._settlingDuration = 0;
		this.parent = null;
		this.onComplete = parameters.onComplete || noop;
		if (hasBounceOrDuration) this.calculateSDFromBD();
		this.compute();
		this.ease = (t) => {
			const currentTime = t * this._settlingDuration;
			const completed = this.completed;
			const perceivedTime = this.pd;
			if (currentTime >= perceivedTime && !completed) {
				this.completed = true;
				this.onComplete(this.parent);
			}
			if (currentTime < perceivedTime && completed) {
				this.completed = false;
			}
			return t === 0 || t === 1 ? t : this.solve(t * this.solverDuration);
		};
	},
});
/** @line 40 */
({
	method(t = {}) {
		let s = !v(t.bounce) || !v(t.duration);
		((this.timeStep = 0.02),
			(this.restThreshold = 5e-4),
			(this.restDuration = 200),
			(this.maxDuration = 6e4),
			(this.maxRestSteps = this.restDuration / this.timeStep / Mt),
			(this.maxIterations = this.maxDuration / this.timeStep / Mt),
			(this.bn = R(C(t.bounce, 0.5), -1, 1)),
			(this.pd = R(v(t.duration) ? 628 : ht(t.duration), 10, Bt)),
			(this.m = R(C(t.mass, 1), 1, Bt)),
			(this.s = R(C(t.stiffness, 100), W, Bt)),
			(this.d = R(C(t.damping, 10), W, Bt)),
			(this.v = R(C(t.velocity, 0), -Bt, Bt)),
			(this.w0 = 0),
			(this.zeta = 0),
			(this.wd = 0),
			(this.b = 0),
			(this.completed = !1),
			(this.solverDuration = 0),
			(this._settlingDuration = 0),
			(this.parent = null),
			(this.onComplete = t.onComplete || V),
			s && this.calculateSDFromBD(),
			this.compute(),
			(this.ease = (i) => {
				let r = i * this._settlingDuration,
					o = this.completed,
					n = this.pd;
				return (
					r >= n && !o && ((this.completed = !0), this.onComplete(this.parent)),
					r < n && o && (this.completed = !1),
					i === 0 || i === 1 ? i : this.solve(i * this.solverDuration)
				);
			}));
	},
});
/** @line 68 */
(t) => {
	const currentTime = t * this._settlingDuration;
	const completed = this.completed;
	const perceivedTime = this.pd;
	if (currentTime >= perceivedTime && !completed) {
		this.completed = true;
		this.onComplete(this.parent);
	}
	if (currentTime < perceivedTime && completed) {
		this.completed = false;
	}
	return t === 0 || t === 1 ? t : this.solve(t * this.solverDuration);
};
/** @line 68 */
(i) => {
	let r = i * this._settlingDuration,
		o = this.completed,
		n = this.pd;
	return (
		r >= n && !o && ((this.completed = !0), this.onComplete(this.parent)),
		r < n && o && (this.completed = !1),
		i === 0 || i === 1 ? i : this.solve(i * this.solverDuration)
	);
};
/** @line 68 */
(e) => {
	let t = e * this._settlingDuration,
		i = this.completed,
		s = this.pd;
	return (
		t >= s && !i && ((this.completed = !0), this.onComplete(this.parent)),
		t < s && i && (this.completed = !1),
		0 === e || 1 === e ? e : this.solve(e * this.solverDuration)
	);
};
/** @line 84 */
({
	method(time) {
		const { zeta, w0, wd, b } = this;
		let t = time;
		if (zeta < 1) {
			t = exp(-t * zeta * w0) * (1 * cos(wd * t) + b * sin(wd * t));
		} else if (zeta === 1) {
			t = (1 + b * t) * exp(-t * w0);
		} else {
			t = ((1 + b) * exp((-zeta * w0 + wd) * t) + (1 - b) * exp((-zeta * w0 - wd) * t)) / 2;
		}
		return 1 - t;
	},
});
/** @line 84 */
({
	method(t) {
		let { zeta: s, w0: i, wd: r, b: o } = this,
			n = t;
		return (
			s < 1
				? (n = Hs(-n * s * i) * (1 * ss(r * n) + o * es(r * n)))
				: s === 1
					? (n = (1 + o * n) * Hs(-n * i))
					: (n = ((1 + o) * Hs((-s * i + r) * n) + (1 - o) * Hs((-s * i - r) * n)) / 2),
			1 - n
		);
	},
});
/** @line 84 */
({
	method(e) {
		let { zeta: t, w0: i, wd: s, b: r } = this,
			n = e;
		return (
			1 -
			(n =
				t < 1
					? eo(-n * t * i) * (+ea(s * n) + r * en(s * n))
					: 1 === t
						? (1 + r * n) * eo(-n * i)
						: ((1 + r) * eo((-t * i + s) * n) + (1 - r) * eo((-t * i - s) * n)) / 2)
		);
	},
});
/** @line 102 */
({
	method() {
		const pds = this.pd / K;
		this.m = 1;
		this.v = 0;
		this.s = pow((2 * PI) / pds, 2);
		if (this.bn >= 0) {
			this.d = ((1 - this.bn) * 4 * PI) / pds;
		} else {
			this.d = (4 * PI) / (pds * (1 + this.bn));
		}
		this.s = round(clamp(this.s, minValue, maxSpringParamValue), 3);
		this.d = round(clamp(this.d, minValue, 300), 3);
	},
});
/** @line 102 */
({
	method() {
		let t = this.pd / Mt;
		((this.m = 1),
			(this.v = 0),
			(this.s = Le((2 * ee) / t, 2)),
			this.bn >= 0
				? (this.d = ((1 - this.bn) * 4 * ee) / t)
				: (this.d = (4 * ee) / (t * (1 + this.bn))),
			(this.s = S(R(this.s, W, Bt), 3)),
			(this.d = S(R(this.d, W, 300), 3)));
	},
});
/** @line 125 */
({
	method() {
		const pds = (2 * PI) / sqrt(this.s);
		this.pd = pds * K;
		const zeta = this.d / (2 * sqrt(this.s));
		if (zeta <= 1) {
			this.bn = 1 - (this.d * pds) / (4 * PI);
		} else {
			this.bn = (4 * PI) / (this.d * pds) - 1;
		}
		this.bn = round(clamp(this.bn, -1, 1), 3);
		this.pd = round(clamp(this.pd, 10, maxSpringParamValue), 3);
	},
});
/** @line 125 */
({
	method() {
		let t = (2 * ee) / Zt(this.s);
		((this.pd = t * Mt),
			this.d / (2 * Zt(this.s)) <= 1
				? (this.bn = 1 - (this.d * t) / (4 * ee))
				: (this.bn = (4 * ee) / (this.d * t) - 1),
			(this.bn = S(R(this.bn, -1, 1), 3)),
			(this.pd = S(R(this.pd, 10, Bt), 3)));
	},
});
/** @line 142 */
({
	method() {
		const { maxRestSteps, maxIterations, restThreshold, timeStep, m, d, s, v } = this;
		const w0 = (this.w0 = clamp(sqrt(s / m), minValue, K));
		const bouncedZeta = (this.zeta = d / (2 * sqrt(s * m)));
		if (bouncedZeta < 1) {
			this.wd = w0 * sqrt(1 - bouncedZeta * bouncedZeta);
			this.b = (bouncedZeta * w0 + -v) / this.wd;
		} else if (bouncedZeta === 1) {
			this.wd = 0;
			this.b = -v + w0;
		} else {
			this.wd = w0 * sqrt(bouncedZeta * bouncedZeta - 1);
			this.b = (bouncedZeta * w0 + -v) / this.wd;
		}
		let solverTime = 0;
		let restSteps = 0;
		let iterations = 0;
		while (restSteps <= maxRestSteps && iterations <= maxIterations) {
			if (abs(1 - this.solve(solverTime)) < restThreshold) {
				restSteps++;
			} else {
				restSteps = 0;
			}
			this.solverDuration = solverTime;
			solverTime += timeStep;
			iterations++;
		}
		this._settlingDuration = round(this.solverDuration * K, 0);
	},
});
/** @line 142 */
({
	method() {
		let {
				maxRestSteps: t,
				maxIterations: s,
				restThreshold: i,
				timeStep: r,
				m: o,
				d: n,
				s: a,
				v: l,
			} = this,
			c = (this.w0 = R(Zt(a / o), W, Mt)),
			h = (this.zeta = n / (2 * Zt(a * o)));
		h < 1
			? ((this.wd = c * Zt(1 - h * h)), (this.b = (h * c + -l) / this.wd))
			: h === 1
				? ((this.wd = 0), (this.b = -l + c))
				: ((this.wd = c * Zt(h * h - 1)), (this.b = (h * c + -l) / this.wd));
		let u = 0,
			d = 0,
			m = 0;
		for (; d <= t && m <= s;)
			(Pt(1 - this.solve(u)) < i ? d++ : (d = 0), (this.solverDuration = u), (u += r), m++);
		this._settlingDuration = S(this.solverDuration * Mt, 0);
	},
});
/** @line 197 */
({
	method(duration) {
		const rest = this.restDuration;
		const tolerance = this.timeStep * K;
		duration = toMs(duration);
		if (!(duration > rest)) return this;
		for (let i = 0; i < 8; i++) {
			const previous = this._settlingDuration;
			if (abs(previous - duration) <= tolerance) break;
			const lowest = max(
				sqrt(this.s / maxSpringParamValue),
				this.d / maxSpringParamValue,
				abs(this.v) / maxSpringParamValue,
			);
			const highest = min(sqrt(this.s / minValue), this.d / minValue);
			const factor = clamp((duration - rest) / (previous - rest), lowest, highest);
			if (!(factor > 0) || factor === Infinity || factor === 1) break;
			this.s = clamp(round(this.s / (factor * factor), 6), minValue, maxSpringParamValue);
			this.d = clamp(round(this.d / factor, 6), minValue, maxSpringParamValue);
			this.v = clamp(round(this.v / factor, 6), -maxSpringParamValue, maxSpringParamValue);
			this.pd = clamp(round(this.pd * factor, 3), 10, maxSpringParamValue);
			this.compute();
			if (this._settlingDuration === previous) break;
		}
		return this;
	},
});
/** @line 197 */
({
	method(t) {
		let s = this.restDuration,
			i = this.timeStep * Mt;
		if (((t = ht(t)), !(t > s))) return this;
		for (let r = 0; r < 8; r++) {
			let o = this._settlingDuration;
			if (Pt(o - t) <= i) break;
			let n = Ue(Zt(this.s / Bt), this.d / Bt, Pt(this.v) / Bt),
				a = Re(Zt(this.s / W), this.d / W),
				l = R((t - s) / (o - s), n, a);
			if (
				!(l > 0) ||
				l === 1 / 0 ||
				l === 1 ||
				((this.s = R(S(this.s / (l * l), 6), W, Bt)),
				(this.d = R(S(this.d / l, 6), W, Bt)),
				(this.v = R(S(this.v / l, 6), -Bt, Bt)),
				(this.pd = R(S(this.pd * l, 3), 10, Bt)),
				this.compute(),
				this._settlingDuration === o)
			)
				break;
		}
		return this;
	},
});
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/easings/steps/index.js
 * @license MIT
 */
/** @line 24 */
(steps2 = 10, fromStart) => {
	const roundMethod = fromStart ? ceil : floor;
	return (t) => roundMethod(clamp(t, 0, 1) * steps2) * (1 / steps2);
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/engine/engine.js
 * @license MIT
 */
/** @line 34 */
(class extends Object {
	constructor(initTime) {
		super(initTime);
		this.useDefaultMainLoop = true;
		this.pauseOnDocumentHidden = true;
		this.defaults = defaults;
		this.paused = false;
		this.reqId = 0;
		this._lastTime = initTime;
		this._lastStartTime = initTime;
		this._ticking = false;
	}
});
/** @line 34 */
(class extends Object {
	constructor(t) {
		(super(t),
			(this.useDefaultMainLoop = !0),
			(this.pauseOnDocumentHidden = !0),
			(this.defaults = Qe),
			(this.paused = !1),
			(this.reqId = 0),
			(this._lastTime = t),
			(this._lastStartTime = t),
			(this._ticking = !1));
	}
});
/** @line 52 */
({
	method(time = now()) {
		const period = time - this._currentTime;
		this._currentTime = time;
		if (this.requestTick(time, period)) {
			if (time < this._lastStartTime) holdLateTimers(time);
			const engineDeltaTime = (this._deltaTime = time - this._lastTime);
			this._lastTime = time;
			const engineFps = this._fps;
			this._ticking = true;
			let activeTickable =
				/** @type {Tickable} */
				this._head;
			while (activeTickable) {
				const nextTickable = activeTickable._next;
				if (!activeTickable.paused) {
					tick(
						activeTickable,
						(time - activeTickable._startTime) * activeTickable._speed * this._speed,
						0,
						// !muteCallbacks
						0,
						// !internalRender
						activeTickable._fps < engineFps
							? activeTickable.requestTick(time, engineDeltaTime)
							: tickModes.AUTO,
					);
				} else {
					removeChild(this, activeTickable);
					this._hasChildren = !!this._tail;
					activeTickable._running = false;
					if (activeTickable.completed && !activeTickable._cancelled) {
						activeTickable.cancel();
					}
				}
				activeTickable = nextTickable;
			}
			additive.update();
			this._ticking = false;
		}
	},
});
/** @line 52 */
({
	method(t = Ae()) {
		let s = t - this._currentTime;
		if (((this._currentTime = t), this.requestTick(t, s))) {
			t < this._lastStartTime && pa(t);
			let i = (this._deltaTime = t - this._lastTime);
			this._lastTime = t;
			let r = this._fps;
			this._ticking = !0;
			let o = this._head;
			for (; o;) {
				let n = o._next;
				(o.paused
					? (he(this, o),
						(this._hasChildren = !!this._tail),
						(o._running = !1),
						o.completed && !o._cancelled && o.cancel())
					: os(
							o,
							(t - o._startTime) * o._speed * this._speed,
							0,
							0,
							o._fps < r ? o.requestTick(t, i) : Ot.AUTO,
						),
					(o = n));
			}
			(Be.update(), (this._ticking = !1));
		}
	},
});
/** @line 88 */
({
	method() {
		if (this.useDefaultMainLoop && !this.reqId && !this.paused) {
			this.requestTick((this._currentTime = now()));
			this.reqId = engineTickMethod(wakeEngine);
		}
		return this;
	},
});
/** @line 88 */
({
	method() {
		return (
			this.useDefaultMainLoop &&
				!this.reqId &&
				!this.paused &&
				(this.requestTick((this._currentTime = Ae())), (this.reqId = an(ga))),
			this
		);
	},
});
/** @line 88 */
({
	method() {
		return (
			!this.useDefaultMainLoop ||
				this.reqId ||
				this.paused ||
				(this.requestTick((this._currentTime = V())), (this.reqId = tg(tb))),
			this
		);
	},
});
/** @line 115 */
({
	method(playbackRate) {
		const speed = +playbackRate || minValue;
		const previousSpeed = this._speed;
		if (previousSpeed === speed) return;
		this._speed = speed;
		forEachChildren(
			this,
			(child) =>
				(child._startTime += (child._currentTime * (1 / previousSpeed - 1 / speed)) / child._speed),
		);
	},
});
/** @line 115 */
({
	method(t) {
		let s = +t || W,
			i = this._speed;
		i !== s &&
			((this._speed = s),
			rt(this, (r) => (r._startTime += (r._currentTime * (1 / i - 1 / s)) / r._speed)));
	},
});
/** @line 130 */
({
	method(unit) {
		const timeScale = unit === "s" ? K : 1;
		if (globals.timeScale !== timeScale) {
			this.defaults.duration *= globals.timeScale / timeScale;
			globals.timeScale = timeScale;
		}
	},
});
/** @line 130 */
({
	method(t) {
		let s = t === "s" ? Mt : 1;
		O.timeScale !== s && ((this.defaults.duration *= O.timeScale / s), (O.timeScale = s));
	},
});
/** @line 150 */
() => {
	const engine2 = new Engine(now());
	if (isBrowser) {
		globalVersions.engine = engine2;
		doc.addEventListener("visibilitychange", () => {
			if (!engine2.pauseOnDocumentHidden) return;
			doc.hidden ? engine2.pause() : engine2.resume();
		});
	}
	return engine2;
};
/** @line 150 */
() => {
	let e = new Zr(Ae());
	return (
		oe &&
			((Or.engine = e),
			F.addEventListener("visibilitychange", () => {
				e.pauseOnDocumentHidden && (F.hidden ? e.pause() : e.resume());
			})),
		e
	);
};
/** @line 163 */
(time) => {
	for (
		let child =
			/** @type {Tickable} */
			engine._head;
		child;
		child = /** @type {Tickable} */ child._next
	) {
		const timeToLastRender = child._currentTime / (child._speed * engine._speed);
		if (time < child._startTime + timeToLastRender) child._startTime = time - timeToLastRender;
	}
};
/** @line 163 */
(e) => {
	for (let t = ft._head; t; t = t._next) {
		let s = t._currentTime / (t._speed * ft._speed);
		e < t._startTime + s && (t._startTime = e - s);
	}
};
/** @line 172 */
(timestamp) => {
	if (engine._head) {
		engine.reqId = engineTickMethod(tickEngine, K / engine._fps);
		engine.update(timestamp);
	} else {
		engine.reqId = 0;
	}
};
/** @line 172 */
(e) => {
	ft._head ? ((ft.reqId = an(ln, Mt / ft._fps)), ft.update(e)) : (ft.reqId = 0);
};
/** @line 185 */
(time = now()) => {
	if (time < engine._currentTime) time = engine._currentTime;
	engine._lastTickTime = -Infinity;
	engine._lastTime = time - engine._deltaTime;
	tickEngine(time);
};
/** @line 185 */
(e = Ae()) => {
	(e < ft._currentTime && (e = ft._currentTime),
		(ft._lastTickTime = -1 / 0),
		(ft._lastTime = e - ft._deltaTime),
		ln(e));
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/events/scroll.js
 * @license MIT
 */
/** @line 57 */
() => {
	const $el = doc.createElement("div");
	doc.body.appendChild($el);
	$el.style.height = "100lvh";
	const height = $el.offsetHeight;
	doc.body.removeChild($el);
	return height;
};
/** @line 57 */
() => {
	let e = F.createElement("div");
	(F.body.appendChild(e), (e.style.height = "100lvh"));
	let t = e.offsetHeight;
	return (F.body.removeChild(e), t);
};
/** @line 80 */
({
	method($el) {
		this.element = $el;
		this.useWin = this.element === doc.body;
		this.winWidth = 0;
		this.winHeight = 0;
		this.width = 0;
		this.height = 0;
		this.left = 0;
		this.top = 0;
		this.scale = 1;
		this.zIndex = 0;
		this.scrollX = 0;
		this.scrollY = 0;
		this.prevScrollX = 0;
		this.prevScrollY = 0;
		this.prevScrollTime = 0;
		this.scrollDeltaTime = 0;
		this.scrollWidth = 0;
		this.scrollHeight = 0;
		this.velocity = 0;
		this.backwardX = false;
		this.backwardY = false;
		this.scrollTicker = new Timer({
			autoplay: false,
			onUpdate: () => {
				const backwards = this.backwardX || this.backwardY;
				forEachChildren(this, (child) => child.handleScroll(), backwards);
			},
		}).init();
		this.dataTimer = new Timer({
			autoplay: false,
			onUpdate: () => {
				const time = engine._currentTime;
				this.scrollDeltaTime = this.prevScrollTime ? time - this.prevScrollTime : engine._deltaTime;
				const dt = fromMs(this.scrollDeltaTime);
				this.prevScrollTime = time;
				const px = this.prevScrollX;
				const py = this.prevScrollY;
				const nx = this.scrollX;
				const ny = this.scrollY;
				const dx = px - nx;
				const dy = py - ny;
				this.prevScrollX = nx;
				this.prevScrollY = ny;
				if (dx) this.backwardX = px > nx;
				if (dy) this.backwardY = py > ny;
				this.velocity = round(dt > 0 ? Math.sqrt(dx * dx + dy * dy) / dt : 0, 5);
			},
		}).init();
		this.resizeTicker = new Timer({
			autoplay: false,
			duration: fromMs(250),
			onComplete: () => {
				this.updateWindowBounds();
				this.refreshScrollObservers();
				this.handleScroll();
			},
		}).init();
		this.wakeTicker = new Timer({
			autoplay: false,
			duration: fromMs(500),
			onComplete: () => {
				this.prevScrollTime = 0;
				this.dataTimer.pause();
				this.scrollTicker.pause();
			},
		}).init();
		this._head = null;
		this._tail = null;
		this.updateScrollCoords();
		this.updateWindowBounds();
		this.updateBounds();
		this.refreshScrollObservers();
		this.handleScroll();
		this.resizeObserver = new ResizeObserver(() => this.resizeTicker.restart());
		this.resizeObserver.observe(this.element);
		(this.useWin ? win : this.element).addEventListener("scroll", this, false);
	},
});
/** @line 80 */
({
	method(t) {
		((this.element = t),
			(this.useWin = this.element === F.body),
			(this.winWidth = 0),
			(this.winHeight = 0),
			(this.width = 0),
			(this.height = 0),
			(this.left = 0),
			(this.top = 0),
			(this.scale = 1),
			(this.zIndex = 0),
			(this.scrollX = 0),
			(this.scrollY = 0),
			(this.prevScrollX = 0),
			(this.prevScrollY = 0),
			(this.prevScrollTime = 0),
			(this.scrollDeltaTime = 0),
			(this.scrollWidth = 0),
			(this.scrollHeight = 0),
			(this.velocity = 0),
			(this.backwardX = !1),
			(this.backwardY = !1),
			(this.scrollTicker = new Ft({
				autoplay: !1,
				onUpdate: () => {
					let s = this.backwardX || this.backwardY;
					rt(this, (i) => i.handleScroll(), s);
				},
			}).init()),
			(this.dataTimer = new Ft({
				autoplay: !1,
				onUpdate: () => {
					let s = ft._currentTime;
					this.scrollDeltaTime = this.prevScrollTime ? s - this.prevScrollTime : ft._deltaTime;
					let i = ct(this.scrollDeltaTime);
					this.prevScrollTime = s;
					let r = this.prevScrollX,
						o = this.prevScrollY,
						n = this.scrollX,
						a = this.scrollY,
						l = r - n,
						c = o - a;
					((this.prevScrollX = n),
						(this.prevScrollY = a),
						l && (this.backwardX = r > n),
						c && (this.backwardY = o > a),
						(this.velocity = S(i > 0 ? Math.sqrt(l * l + c * c) / i : 0, 5)));
				},
			}).init()),
			(this.resizeTicker = new Ft({
				autoplay: !1,
				duration: ct(250),
				onComplete: () => {
					(this.updateWindowBounds(), this.refreshScrollObservers(), this.handleScroll());
				},
			}).init()),
			(this.wakeTicker = new Ft({
				autoplay: !1,
				duration: ct(500),
				onComplete: () => {
					((this.prevScrollTime = 0), this.dataTimer.pause(), this.scrollTicker.pause());
				},
			}).init()),
			(this._head = null),
			(this._tail = null),
			this.updateScrollCoords(),
			this.updateWindowBounds(),
			this.updateBounds(),
			this.refreshScrollObservers(),
			this.handleScroll(),
			(this.resizeObserver = new ResizeObserver(() => this.resizeTicker.restart())),
			this.resizeObserver.observe(this.element),
			(this.useWin ? jt : this.element).addEventListener("scroll", this, !1));
	},
});
/** @line 80 */
({
	method(e) {
		((this.element = e),
			(this.useWin = this.element === a.body),
			(this.winWidth = 0),
			(this.winHeight = 0),
			(this.width = 0),
			(this.height = 0),
			(this.left = 0),
			(this.top = 0),
			(this.scale = 1),
			(this.zIndex = 0),
			(this.scrollX = 0),
			(this.scrollY = 0),
			(this.prevScrollX = 0),
			(this.prevScrollY = 0),
			(this.prevScrollTime = 0),
			(this.scrollDeltaTime = 0),
			(this.scrollWidth = 0),
			(this.scrollHeight = 0),
			(this.velocity = 0),
			(this.backwardX = !1),
			(this.backwardY = !1),
			(this.scrollTicker = new tP({
				autoplay: !1,
				onUpdate: () => {
					eL(this, (e) => e.handleScroll(), this.backwardX || this.backwardY);
				},
			}).init()),
			(this.dataTimer = new tP({
				autoplay: !1,
				onUpdate: () => {
					let e = t_._currentTime;
					this.scrollDeltaTime = this.prevScrollTime ? e - this.prevScrollTime : t_._deltaTime;
					let t = eC(this.scrollDeltaTime);
					this.prevScrollTime = e;
					let i = this.prevScrollX,
						s = this.prevScrollY,
						r = this.scrollX,
						n = this.scrollY,
						a = i - r,
						l = s - n;
					((this.prevScrollX = r),
						(this.prevScrollY = n),
						a && (this.backwardX = i > r),
						l && (this.backwardY = s > n),
						(this.velocity = ev(t > 0 ? Math.sqrt(a * a + l * l) / t : 0, 5)));
				},
			}).init()),
			(this.resizeTicker = new tP({
				autoplay: !1,
				duration: eC(250),
				onComplete: () => {
					(this.updateWindowBounds(), this.refreshScrollObservers(), this.handleScroll());
				},
			}).init()),
			(this.wakeTicker = new tP({
				autoplay: !1,
				duration: eC(500),
				onComplete: () => {
					((this.prevScrollTime = 0), this.dataTimer.pause(), this.scrollTicker.pause());
				},
			}).init()),
			(this._head = null),
			(this._tail = null),
			this.updateScrollCoords(),
			this.updateWindowBounds(),
			this.updateBounds(),
			this.refreshScrollObservers(),
			this.handleScroll(),
			(this.resizeObserver = new ResizeObserver(() => this.resizeTicker.restart())),
			this.resizeObserver.observe(this.element),
			(this.useWin ? n : this.element).addEventListener("scroll", this, !1));
	},
});
/** @line 135 */
() => {
	const time = engine._currentTime;
	this.scrollDeltaTime = this.prevScrollTime ? time - this.prevScrollTime : engine._deltaTime;
	const dt = fromMs(this.scrollDeltaTime);
	this.prevScrollTime = time;
	const px = this.prevScrollX;
	const py = this.prevScrollY;
	const nx = this.scrollX;
	const ny = this.scrollY;
	const dx = px - nx;
	const dy = py - ny;
	this.prevScrollX = nx;
	this.prevScrollY = ny;
	if (dx) this.backwardX = px > nx;
	if (dy) this.backwardY = py > ny;
	this.velocity = round(dt > 0 ? Math.sqrt(dx * dx + dy * dy) / dt : 0, 5);
};
/** @line 135 */
() => {
	let s = ft._currentTime;
	this.scrollDeltaTime = this.prevScrollTime ? s - this.prevScrollTime : ft._deltaTime;
	let i = ct(this.scrollDeltaTime);
	this.prevScrollTime = s;
	let r = this.prevScrollX,
		o = this.prevScrollY,
		n = this.scrollX,
		a = this.scrollY,
		l = r - n,
		c = o - a;
	((this.prevScrollX = n),
		(this.prevScrollY = a),
		l && (this.backwardX = r > n),
		c && (this.backwardY = o > a),
		(this.velocity = S(i > 0 ? Math.sqrt(l * l + c * c) / i : 0, 5)));
};
/** @line 188 */
({
	method() {
		const useWin = this.useWin;
		const $el = this.element;
		this.scrollX = round(useWin ? win.scrollX : $el.scrollLeft, 0);
		this.scrollY = round(useWin ? win.scrollY : $el.scrollTop, 0);
	},
});
/** @line 188 */
({
	method() {
		let t = this.useWin,
			s = this.element;
		((this.scrollX = S(t ? jt.scrollX : s.scrollLeft, 0)),
			(this.scrollY = S(t ? jt.scrollY : s.scrollTop, 0)));
	},
});
/** @line 200 */
({
	method() {
		const style = getComputedStyle(this.element);
		const $el = this.element;
		this.scrollWidth =
			$el.scrollWidth + parseFloat(style.marginLeft) + parseFloat(style.marginRight);
		this.scrollHeight =
			$el.scrollHeight + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
		this.updateWindowBounds();
		let width, height;
		if (this.useWin) {
			width = this.winWidth;
			height = this.winHeight;
		} else {
			const elRect = $el.getBoundingClientRect();
			width = $el.clientWidth;
			height = $el.clientHeight;
			this.top = elRect.top;
			this.left = elRect.left;
			this.scale = elRect.width ? width / elRect.width : elRect.height ? height / elRect.height : 1;
		}
		this.width = width;
		this.height = height;
	},
});
/** @line 200 */
({
	method() {
		let t = getComputedStyle(this.element),
			s = this.element;
		((this.scrollWidth = s.scrollWidth + parseFloat(t.marginLeft) + parseFloat(t.marginRight)),
			(this.scrollHeight = s.scrollHeight + parseFloat(t.marginTop) + parseFloat(t.marginBottom)),
			this.updateWindowBounds());
		let i, r;
		if (this.useWin) ((i = this.winWidth), (r = this.winHeight));
		else {
			let o = s.getBoundingClientRect();
			((i = s.clientWidth),
				(r = s.clientHeight),
				(this.top = o.top),
				(this.left = o.left),
				(this.scale = o.width ? i / o.width : o.height ? r / o.height : 1));
		}
		((this.width = i), (this.height = r));
	},
});
/** @line 200 */
({
	method() {
		let e,
			t,
			i = getComputedStyle(this.element),
			s = this.element;
		if (
			((this.scrollWidth = s.scrollWidth + parseFloat(i.marginLeft) + parseFloat(i.marginRight)),
			(this.scrollHeight = s.scrollHeight + parseFloat(i.marginTop) + parseFloat(i.marginBottom)),
			this.updateWindowBounds(),
			this.useWin)
		)
			((e = this.winWidth), (t = this.winHeight));
		else {
			let i = s.getBoundingClientRect();
			((e = s.clientWidth),
				(t = s.clientHeight),
				(this.top = i.top),
				(this.left = i.left),
				(this.scale = i.width ? e / i.width : i.height ? t / i.height : 1));
		}
		((this.width = e), (this.height = t));
	},
});
/** @line 222 */
({
	method() {
		forEachChildren(this, (child) => {
			if (!child.ready) return;
			if (child._debug && child.$debug) child.$debug.style.display = "none";
		});
		this.updateBounds();
		forEachChildren(this, (child) => {
			if (!child.ready) return;
			child.refresh();
			child.onResize(child);
		});
	},
});
/** @line 222 */
({
	method() {
		(rt(this, (t) => {
			t.ready && t._debug && t.$debug && (t.$debug.style.display = "none");
		}),
			this.updateBounds(),
			rt(this, (t) => {
				t.ready && (t.refresh(), t.onResize(t));
			}));
	},
});
/** @line 262 */
({
	method() {
		this.scrollTicker.cancel();
		this.dataTimer.cancel();
		this.resizeTicker.cancel();
		this.wakeTicker.cancel();
		this.resizeObserver.disconnect();
		(this.useWin ? win : this.element).removeEventListener("scroll", this);
		scrollContainers.delete(this.element);
	},
});
/** @line 262 */
({
	method() {
		(this.scrollTicker.cancel(),
			this.dataTimer.cancel(),
			this.resizeTicker.cancel(),
			this.wakeTicker.cancel(),
			this.resizeObserver.disconnect(),
			(this.useWin ? jt : this.element).removeEventListener("scroll", this),
			oi.delete(this.element));
	},
});
/** @line 277 */
(target) => {
	const $el =
		/** @type {HTMLElement} */
		target ? parseTargets(target)[0] || doc.body : doc.body;
	let scrollContainer = scrollContainers.get($el);
	if (!scrollContainer) {
		scrollContainer = new ScrollContainer($el);
		scrollContainers.set($el, scrollContainer);
	}
	return scrollContainer;
};
/** @line 277 */
(e) => {
	let t = e ? Ht(e)[0] || F.body : F.body,
		s = oi.get(t);
	return (s || ((s = new uo(t)), oi.set(t, s)), s);
};
/** @line 295 */
($el, v, size, under, over) => {
	const clampMin = v === "min";
	const clampMax = v === "max";
	const value =
		v === "top" || v === "left" || v === "start" || clampMin
			? 0
			: v === "bottom" || v === "right" || v === "end" || clampMax
				? "100%"
				: v === "center"
					? "50%"
					: v;
	const { t, n, u } = decomposeRawValue(value);
	let px = n;
	if (u === "%") {
		px = (n / 100) * size;
	} else if (u) {
		px = convertValueUnit($el, n, u, "px", t, true);
	}
	if (clampMax && under < 0) px += under;
	if (clampMin && over > 0) px += over;
	return px;
};
/** @line 295 */
(e, t, s, i, r) => {
	let o = t === "min",
		n = t === "max",
		a =
			t === "top" || t === "left" || t === "start" || o
				? 0
				: t === "bottom" || t === "right" || t === "end" || n
					? "100%"
					: t === "center"
						? "50%"
						: t,
		{ t: l, n: c, u: h } = Ut(a),
		u = c;
	return (
		h === "%" ? (u = (c / 100) * s) : h && (u = Fe(e, c, h, "px", l, !0)),
		n && i < 0 && (u += i),
		o && r > 0 && (u += r),
		u
	);
};
/** @line 295 */
(e, t, i, s, r) => {
	let n = "min" === t,
		a = "max" === t,
		{
			t: l,
			n: o,
			u: h,
		} = e7(
			"top" === t || "left" === t || "start" === t || n
				? 0
				: "bottom" === t || "right" === t || "end" === t || a
					? "100%"
					: "center" === t
						? "50%"
						: t,
		),
		d = o;
	return (
		"%" === h ? (d = (o / 100) * i) : h && (d = eG(e, o, h, "px", l, !0)),
		a && s < 0 && (d += s),
		n && r > 0 && (d += r),
		d
	);
};
/** @line 322 */
($el, v, size, under, over) => {
	let value;
	if (isStr(v)) {
		const matchedOperator = relativeValuesExecRgx.exec(
			/** @type {String} */
			v,
		);
		if (matchedOperator) {
			const splitter = matchedOperator[0];
			const operator = splitter[0];
			const splitted =
				/** @type {String} */
				v.split(splitter);
			const clampMin = splitted[0] === "min";
			const clampMax = splitted[0] === "max";
			const valueAPx = convertValueToPx($el, splitted[0], size, under, over);
			const valueBPx = convertValueToPx($el, splitted[1], size, under, over);
			if (clampMin) {
				const min2 = getRelativeValue(convertValueToPx($el, "min", size), valueBPx, operator);
				value = min2 < valueAPx ? valueAPx : min2;
			} else if (clampMax) {
				const max2 = getRelativeValue(convertValueToPx($el, "max", size), valueBPx, operator);
				value = max2 > valueAPx ? valueAPx : max2;
			} else {
				value = getRelativeValue(valueAPx, valueBPx, operator);
			}
		} else {
			value = convertValueToPx($el, v, size, under, over);
		}
	} else {
		value = /** @type {Number} */ v;
	}
	return round(value, 0);
};
/** @line 322 */
(e, t, s, i, r) => {
	let o;
	if (bt(t)) {
		let n = Vi.exec(t);
		if (n) {
			let a = n[0],
				l = a[0],
				c = t.split(a),
				h = c[0] === "min",
				u = c[0] === "max",
				d = ri(e, c[0], s, i, r),
				m = ri(e, c[1], s, i, r);
			if (h) {
				let p = ve(ri(e, "min", s), m, l);
				o = p < d ? d : p;
			} else if (u) {
				let p = ve(ri(e, "max", s), m, l);
				o = p > d ? d : p;
			} else o = ve(d, m, l);
		} else o = ri(e, t, s, i, r);
	} else o = t;
	return S(o, 0);
};
/** @line 322 */
(e, t, i, s, r) => {
	let n;
	if (Y(t)) {
		let a = E.exec(t);
		if (a) {
			let l = a[0],
				o = l[0],
				h = t.split(l),
				d = "min" === h[0],
				u = "max" === h[0],
				p = iG(e, h[0], i, s, r),
				c = iG(e, h[1], i, s, r);
			if (d) {
				let t = e5(iG(e, "min", i), c, o);
				n = t < p ? p : t;
			} else if (u) {
				let t = e5(iG(e, "max", i), c, o);
				n = t > p ? p : t;
			} else n = e5(p, c, o);
		} else n = iG(e, t, i, s, r);
	} else n = t;
	return ev(n, 0);
};
/** @line 357 */
(linked) => {
	let $linkedTarget;
	const linkedTargets = linked.targets;
	for (let i = 0, l = linkedTargets.length; i < l; i++) {
		const target = linkedTargets[i];
		if (target[isDomSymbol]) {
			$linkedTarget = /** @type {HTMLElement} */ target;
			break;
		}
	}
	return $linkedTarget;
};
/** @line 357 */
(e) => {
	let t,
		s = e.targets;
	for (let i = 0, r = s.length; i < r; i++) {
		let o = s[i];
		if (o[ye]) {
			t = o;
			break;
		}
	}
	return t;
};
/** @line 378 */
({method(parameters = {}) {
      if (scope.current) scope.current.register(this);
      const syncMode = setValue(parameters.sync, "play pause");
      const ease = syncMode ? parseEase(
        /** @type {EasingParam} */
        syncMode
      ) : null;
      const isLinear = syncMode && (syncMode === "linear" || syncMode === none);
      const isEase = syncMode && !(ease === none && !isLinear);
      const isSmooth = syncMode && (isNum(syncMode) || syncMode === true || isLinear);
      const isMethods = syncMode && (isStr(syncMode) && !isEase && !isSmooth);
      const syncMethods = isMethods ? (
        /** @type {String} */
        syncMode.split(" ").map(
          (m) => () => {
            const linked = this.linked;
            return linked && linked[m] ? linked[m]() : null;
          }
        )
      ) : null;
      const biDirSync = isMethods && syncMethods.length > 2;
      this.index = scrollerIndex++;
      this.id = !isUnd(parameters.id) ? parameters.id : this.index;
      this.container = registerAndGetScrollContainer(parameters.container);
      this.target = null;
      this.linked = null;
      this.repeat = null;
      this.horizontal = null;
      this.enter = null;
      this.leave = null;
      this.sync = isEase || isSmooth || !!syncMethods;
      this.syncEase = isEase ? ease : null;
      this.syncSmooth = isSmooth ? syncMode === true || isLinear ? 1 : (
        /** @type {Number} */
        syncMode
      ) : null;
      this.onSyncEnter = syncMethods && !biDirSync && syncMethods[0] ? syncMethods[0] : noop;
      this.onSyncLeave = syncMethods && !biDirSync && syncMethods[1] ? syncMethods[1] : noop;
      this.onSyncEnterForward = syncMethods && biDirSync && syncMethods[0] ? syncMethods[0] : noop;
      this.onSyncLeaveForward = syncMethods && biDirSync && syncMethods[1] ? syncMethods[1] : noop;
      this.onSyncEnterBackward = syncMethods && biDirSync && syncMethods[2] ? syncMethods[2] : noop;
      this.onSyncLeaveBackward = syncMethods && biDirSync && syncMethods[3] ? syncMethods[3] : noop;
      this.onEnter = parameters.onEnter || noop;
      this.onLeave = parameters.onLeave || noop;
      this.onEnterForward = parameters.onEnterForward || noop;
      this.onLeaveForward = parameters.onLeaveForward || noop;
      this.onEnterBackward = parameters.onEnterBackward || noop;
      this.onLeaveBackward = parameters.onLeaveBackward || noop;
      this.onUpdate = parameters.onUpdate || noop;
      this.onResize = parameters.onResize || noop;
      this.onSyncComplete = parameters.onSyncComplete || noop;
      this.reverted = false;
      this.ready = false;
      this.completed = false;
      this.began = false;
      this.isInView = false;
      this.isEdgeInView = true;
      this.offset = 0;
      this.offsetStart = 0;
      this.offsetEnd = 0;
      this.distance = 0;
      this.prevProgress = 0;
      this.thresholds = ["start", "end", "end", "start"];
      this.coords = [0, 0, 0, 0];
      this.debugStyles = null;
      this.$debug = null;
      this._params = parameters;
      this._debug = setValue(parameters.debug, false);
      this._next = null;
      this._prev = null;
      addChild(this.container, this);
      sync(() => {
        if (this.reverted) return;
        if (!this.target) {
          const target = (
            /** @type {HTMLElement} */
            parseTargets(parameters.target)[0]
          );
          this.target = target || doc.body;
          this.refresh();
        }
      });
    }});
/** @line 378 */
({
	method(t = {}) {
		xt.current && xt.current.register(this);
		let s = C(t.sync, "play pause"),
			i = s ? ie(s) : null,
			r = s && (s === "linear" || s === Jt),
			o = s && !(i === Jt && !r),
			n = s && (At(s) || s === !0 || r),
			a = s && bt(s) && !o && !n,
			l = a
				? s.split(" ").map((h) => () => {
						let u = this.linked;
						return u && u[h] ? u[h]() : null;
					})
				: null,
			c = a && l.length > 2;
		((this.index = Ma++),
			(this.id = v(t.id) ? this.index : t.id),
			(this.container = La(t.container)),
			(this.target = null),
			(this.linked = null),
			(this.repeat = null),
			(this.horizontal = null),
			(this.enter = null),
			(this.leave = null),
			(this.sync = o || n || !!l),
			(this.syncEase = o ? i : null),
			(this.syncSmooth = n ? (s === !0 || r ? 1 : s) : null),
			(this.onSyncEnter = l && !c && l[0] ? l[0] : V),
			(this.onSyncLeave = l && !c && l[1] ? l[1] : V),
			(this.onSyncEnterForward = l && c && l[0] ? l[0] : V),
			(this.onSyncLeaveForward = l && c && l[1] ? l[1] : V),
			(this.onSyncEnterBackward = l && c && l[2] ? l[2] : V),
			(this.onSyncLeaveBackward = l && c && l[3] ? l[3] : V),
			(this.onEnter = t.onEnter || V),
			(this.onLeave = t.onLeave || V),
			(this.onEnterForward = t.onEnterForward || V),
			(this.onLeaveForward = t.onLeaveForward || V),
			(this.onEnterBackward = t.onEnterBackward || V),
			(this.onLeaveBackward = t.onLeaveBackward || V),
			(this.onUpdate = t.onUpdate || V),
			(this.onResize = t.onResize || V),
			(this.onSyncComplete = t.onSyncComplete || V),
			(this.reverted = !1),
			(this.ready = !1),
			(this.completed = !1),
			(this.began = !1),
			(this.isInView = !1),
			(this.isEdgeInView = !0),
			(this.offset = 0),
			(this.offsetStart = 0),
			(this.offsetEnd = 0),
			(this.distance = 0),
			(this.prevProgress = 0),
			(this.thresholds = ["start", "end", "end", "start"]),
			(this.coords = [0, 0, 0, 0]),
			(this.debugStyles = null),
			(this.$debug = null),
			(this._params = t),
			(this._debug = C(t.debug, !1)),
			(this._next = null),
			(this._prev = null),
			le(this.container, this),
			$s(() => {
				if (!this.reverted && !this.target) {
					let h = Ht(t.target)[0];
					((this.target = h || F.body), this.refresh());
				}
			}));
	},
});
/** @line 487 */
() => {
	if (this.reverted) return;
	if (!this.target) {
		const target =
			/** @type {HTMLElement} */
			parseTargets(parameters.target)[0];
		this.target = target || doc.body;
		this.refresh();
	}
};
/** @line 487 */
() => {
	if (!this.reverted && !this.target) {
		let h = Ht(t.target)[0];
		((this.target = h || F.body), this.refresh());
	}
};
/** @line 500 */
({
	method(linked) {
		if (linked) {
			linked.pause();
			this.linked = linked;
			if (
				!isUnd(linked) &&
				!isUnd(
					/** @type {WAAPIAnimation} */
					linked.persist,
				)
			) {
				linked.persist = true;
			}
			if (!this._params.target) {
				let $linkedTarget;
				if (
					!isUnd(
						/** @type {JSAnimation} */
						linked.targets,
					)
				) {
					$linkedTarget = getAnimationDomTarget(
						/** @type {JSAnimation} */
						linked,
					);
				} else {
					forEachChildren(
						/** @type {Timeline} */
						linked,
						(child) => {
							if (child.targets && !$linkedTarget) {
								$linkedTarget = getAnimationDomTarget(
									/** @type {JSAnimation} */
									child,
								);
							}
						},
					);
				}
				this.target = $linkedTarget || doc.body;
				this.refresh();
			}
		}
		return this;
	},
});
/** @line 500 */
({
	method(t) {
		if (
			t &&
			(t.pause(),
			(this.linked = t),
			!v(t) && !v(t.persist) && (t.persist = !0),
			!this._params.target)
		) {
			let s;
			(v(t.targets)
				? rt(t, (i) => {
						i.targets && !s && (s = Rn(i));
					})
				: (s = Rn(t)),
				(this.target = s || F.body),
				this.refresh());
		}
		return this;
	},
});
/** @line 500 */
({
	method(e) {
		if (
			e &&
			(e.pause(), (this.linked = e), W(e) || W(e.persist) || (e.persist = !0), !this._params.target)
		) {
			let t;
			(W(e.targets)
				? eL(e, (e) => {
						e.targets && !t && (t = iJ(e));
					})
				: (t = iJ(e)),
				(this.target = t || a.body),
				this.refresh());
		}
		return this;
	},
});
/** @line 542 */
({
	method() {
		const p = (this.scroll - this.offsetStart) / this.distance;
		return p === Infinity || isNaN(p) ? 0 : round(clamp(p, 0, 1), 6);
	},
});
/** @line 542 */
({
	method() {
		let t = (this.scroll - this.offsetStart) / this.distance;
		return t === 1 / 0 || isNaN(t) ? 0 : S(R(t, 0, 1), 6);
	},
});
/** @line 542 */
({
	method() {
		let e = (this.scroll - this.offsetStart) / this.distance;
		return 1 / 0 === e || isNaN(e) ? 0 : ev(e_(e, 0, 1), 6);
	},
});
/** @line 547 */
({
	method() {
		this.ready = true;
		this.reverted = false;
		const params = this._params;
		this.repeat = setValue(parseScrollObserverFunctionParameter(params.repeat, this), true);
		this.horizontal =
			setValue(parseScrollObserverFunctionParameter(params.axis, this), "y") === "x";
		this.enter = setValue(parseScrollObserverFunctionParameter(params.enter, this), "end start");
		this.leave = setValue(parseScrollObserverFunctionParameter(params.leave, this), "start end");
		this.updateBounds();
		this.handleScroll();
		return this;
	},
});
/** @line 547 */
({
	method() {
		((this.ready = !0), (this.reverted = !1));
		let t = this._params;
		return (
			(this.repeat = C(rr(t.repeat, this), !0)),
			(this.horizontal = C(rr(t.axis, this), "y") === "x"),
			(this.enter = C(rr(t.enter, this), "end start")),
			(this.leave = C(rr(t.leave, this), "start end")),
			this.updateBounds(),
			this.handleScroll(),
			this
		);
	},
});
/** @line 547 */
({
	method() {
		((this.ready = !0), (this.reverted = !1));
		let e = this._params;
		return (
			(this.repeat = eJ(iq(e.repeat, this), !0)),
			(this.horizontal = "x" === eJ(iq(e.axis, this), "y")),
			(this.enter = eJ(iq(e.enter, this), "end start")),
			(this.leave = eJ(iq(e.leave, this), "start end")),
			this.updateBounds(),
			this.handleScroll(),
			this
		);
	},
});
/** @line 561 */
({
	method() {
		if (this.$debug) {
			this.$debug.parentNode.removeChild(this.$debug);
			this.$debug = null;
		}
		if (this.debugStyles) {
			this.debugStyles.revert();
			this.debugStyles = null;
		}
		return this;
	},
});
/** @line 561 */
({
	method() {
		return (
			this.$debug && (this.$debug.parentNode.removeChild(this.$debug), (this.$debug = null)),
			this.debugStyles && (this.debugStyles.revert(), (this.debugStyles = null)),
			this
		);
	},
});
/** @line 578 */
({
	method(previous) {
		if (previous && !this._debug) return this;
		if (
			previous &&
			!this.$debug &&
			previous.$debug &&
			previous.container.element === this.container.element
		) {
			this.$debug = previous.$debug;
			this.debugStyles = previous.debugStyles;
			previous.$debug = null;
			previous.debugStyles = null;
		}
		if (!this.ready) return this;
		const container = this.container;
		const isHori = this.horizontal;
		let $debug = this.$debug;
		let $containerMarkers;
		let $targetMarkers;
		if (!$debug) {
			$debug = doc.createElement("div");
			$containerMarkers = doc.createElement("div");
			$targetMarkers = doc.createElement("div");
			$debug.classList.add("animejs-onscroll-debug");
			for (let i = 0; i < 4; i++) {
				const $marker = doc.createElement("div");
				const $line = doc.createElement("div");
				const $text = doc.createElement("div");
				$marker.appendChild($line);
				$marker.appendChild($text);
				(i > 1 ? $containerMarkers : $targetMarkers).appendChild($marker);
			}
			$debug.appendChild($containerMarkers);
			$debug.appendChild($targetMarkers);
			this.$debug = $debug;
		} else {
			$containerMarkers = /** @type {HTMLElement} */ $debug.children[0];
			$targetMarkers = /** @type {HTMLElement} */ $debug.children[1];
		}
		const inset = 10;
		const containerSize = isHori ? container.width : container.height;
		const scrollSize = isHori ? container.scrollWidth : container.scrollHeight;
		const crossSize = Math.max(0, (isHori ? container.height : container.width) - inset * 2);
		const zIndex2 = $debug.style.zIndex || container.zIndex++;
		const baseCSS = (p, l, t, w, h) =>
			`position:${p};left:${l}px;top:${t}px;width:${w}px;height:${h}px;`;
		$debug.style.cssText = `${baseCSS("absolute", isHori ? 0 : inset, isHori ? inset : 0, isHori ? scrollSize : crossSize, isHori ? crossSize : scrollSize)}
      pointer-events: none;
      z-index: ${zIndex2};
    `;
		$containerMarkers.style.cssText = `${baseCSS("sticky", 0, 0, isHori ? containerSize : crossSize, isHori ? crossSize : containerSize)}`;
		$targetMarkers.style.cssText = `${baseCSS("absolute", 0, 0, isHori ? scrollSize : crossSize, isHori ? crossSize : scrollSize)}`;
		this.coords.forEach((v, i) => {
			const isContainer = i > 1;
			const isLeave = i % 2 === 1;
			const value = (isContainer ? 0 : this.offset) + v;
			const axisSize = isContainer ? containerSize : scrollSize;
			const alignBefore = value > axisSize / 2;
			const lineOffset = value === 0 ? 1 : alignBefore ? -1 : 0;
			const color = debugColors[+isLeave];
			const crossCSS = isHori
				? isContainer
					? "top:0;"
					: "bottom:0;"
				: isContainer
					? "left:0;"
					: "right:0;";
			const axisCSS = isHori
				? alignBefore
					? `right:${-lineOffset}px;`
					: `left:${lineOffset}px;`
				: alignBefore
					? `bottom:${-lineOffset}px;`
					: `top:${lineOffset}px;`;
			const $layer = isContainer ? $containerMarkers : $targetMarkers;
			const $marker =
				/** @type {HTMLElement} */
				$layer.children[+isLeave];
			const $line =
				/** @type {HTMLElement} */
				$marker.children[0];
			const $text =
				/** @type {HTMLElement} */
				$marker.children[1];
			$marker.style.cssText = isHori
				? baseCSS("absolute", value, 0, 0, crossSize)
				: baseCSS("absolute", 0, value, crossSize, 0);
			$line.style.cssText = isHori
				? `position:absolute;left:${lineOffset}px;top:0;width:1px;height:100%;background-image:repeating-linear-gradient(${color} 0 2px,transparent 2px 4px);background-position-y:${isContainer ? 0 : 2}px;`
				: `position:absolute;left:0;top:${lineOffset}px;width:100%;height:1px;background-image:repeating-linear-gradient(90deg,${color} 0 2px,transparent 2px 4px);background-position-x:${isContainer ? 0 : 2}px;`;
			$text.textContent = `${isContainer ? "container" : "target"}: ${this.thresholds[i]}`;
			$text.style.cssText = `
        position: absolute;
        ${crossCSS}
        ${axisCSS}
        max-width: 140px;
        overflow: hidden;
        padding: 2px 3px;
        border-radius: 2px;
        background-color: ${color};
        color: #000;
        font-family: ui-monospace, monospace;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: -.025em;
        line-height: 10px;
        text-overflow: ellipsis;
        white-space: nowrap;
      `;
		});
		if (!$debug.isConnected) container.element.appendChild($debug);
		if (!this.debugStyles && get(container.element, "position") === "static") {
			this.debugStyles = set(container.element, { position: "relative " });
		}
		return this;
	},
});
/** @line 578 */
({
	method(t) {
		if (t && !this._debug) return this;
		if (
			(t &&
				!this.$debug &&
				t.$debug &&
				t.container.element === this.container.element &&
				((this.$debug = t.$debug),
				(this.debugStyles = t.debugStyles),
				(t.$debug = null),
				(t.debugStyles = null)),
			!this.ready)
		)
			return this;
		let s = this.container,
			i = this.horizontal,
			r = this.$debug,
			o,
			n;
		if (r) ((o = r.children[0]), (n = r.children[1]));
		else {
			((r = F.createElement("div")),
				(o = F.createElement("div")),
				(n = F.createElement("div")),
				r.classList.add("animejs-onscroll-debug"));
			for (let m = 0; m < 4; m++) {
				let p = F.createElement("div"),
					f = F.createElement("div"),
					g = F.createElement("div");
				(p.appendChild(f), p.appendChild(g), (m > 1 ? o : n).appendChild(p));
			}
			(r.appendChild(o), r.appendChild(n), (this.$debug = r));
		}
		let a = 10,
			l = i ? s.width : s.height,
			c = i ? s.scrollWidth : s.scrollHeight,
			h = Math.max(0, (i ? s.height : s.width) - a * 2),
			u = r.style.zIndex || s.zIndex++,
			d = (m, p, f, g, T) => `position:${m};left:${p}px;top:${f}px;width:${g}px;height:${T}px;`;
		return (
			(r.style.cssText = `${d("absolute", i ? 0 : a, i ? a : 0, i ? c : h, i ? h : c)}
      pointer-events: none;
      z-index: ${u};
    `),
			(o.style.cssText = `${d("sticky", 0, 0, i ? l : h, i ? h : l)}`),
			(n.style.cssText = `${d("absolute", 0, 0, i ? c : h, i ? h : c)}`),
			this.coords.forEach((m, p) => {
				let f = p > 1,
					g = p % 2 === 1,
					T = (f ? 0 : this.offset) + m,
					w = T > (f ? l : c) / 2,
					x = T === 0 ? 1 : w ? -1 : 0,
					N = Fa[+g],
					X = i ? (f ? "top:0;" : "bottom:0;") : f ? "left:0;" : "right:0;",
					k = i ? (w ? `right:${-x}px;` : `left:${x}px;`) : w ? `bottom:${-x}px;` : `top:${x}px;`,
					J = (f ? o : n).children[+g],
					L = J.children[0],
					Y = J.children[1];
				((J.style.cssText = i ? d("absolute", T, 0, 0, h) : d("absolute", 0, T, h, 0)),
					(L.style.cssText = i
						? `position:absolute;left:${x}px;top:0;width:1px;height:100%;background-image:repeating-linear-gradient(${N} 0 2px,transparent 2px 4px);background-position-y:${f ? 0 : 2}px;`
						: `position:absolute;left:0;top:${x}px;width:100%;height:1px;background-image:repeating-linear-gradient(90deg,${N} 0 2px,transparent 2px 4px);background-position-x:${f ? 0 : 2}px;`),
					(Y.textContent = `${f ? "container" : "target"}: ${this.thresholds[p]}`),
					(Y.style.cssText = `
        position: absolute;
        ${X}
        ${k}
        max-width: 140px;
        overflow: hidden;
        padding: 2px 3px;
        border-radius: 2px;
        background-color: ${N};
        color: #000;
        font-family: ui-monospace, monospace;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: -.025em;
        line-height: 10px;
        text-overflow: ellipsis;
        white-space: nowrap;
      `));
			}),
			r.isConnected || s.element.appendChild(r),
			!this.debugStyles &&
				Se(s.element, "position") === "static" &&
				(this.debugStyles = _e(s.element, { position: "relative " })),
			this
		);
	},
});
/** @line 578 */
({
	method(e) {
		let t, i;
		if (
			(e && !this._debug) ||
			(e &&
				!this.$debug &&
				e.$debug &&
				e.container.element === this.container.element &&
				((this.$debug = e.$debug),
				(this.debugStyles = e.debugStyles),
				(e.$debug = null),
				(e.debugStyles = null)),
			!this.ready)
		)
			return this;
		let s = this.container,
			r = this.horizontal,
			n = this.$debug;
		if (n) ((t = n.children[0]), (i = n.children[1]));
		else {
			((n = a.createElement("div")),
				(t = a.createElement("div")),
				(i = a.createElement("div")),
				n.classList.add("animejs-onscroll-debug"));
			for (let e = 0; e < 4; e++) {
				let s = a.createElement("div"),
					r = a.createElement("div"),
					n = a.createElement("div");
				(s.appendChild(r), s.appendChild(n), (e > 1 ? t : i).appendChild(s));
			}
			(n.appendChild(t), n.appendChild(i), (this.$debug = n));
		}
		let l = r ? s.width : s.height,
			o = r ? s.scrollWidth : s.scrollHeight,
			h = Math.max(0, (r ? s.height : s.width) - 20),
			d = n.style.zIndex || s.zIndex++,
			u = (e, t, i, s, r) => `position:${e};left:${t}px;top:${i}px;width:${s}px;height:${r}px;`;
		return (
			(n.style.cssText = `${u("absolute", 10 * !r, 10 * !!r, r ? o : h, r ? h : o)}
      pointer-events: none;
      z-index: ${d};
    `),
			(t.style.cssText = `${u("sticky", 0, 0, r ? l : h, r ? h : l)}`),
			(i.style.cssText = `${u("absolute", 0, 0, r ? o : h, r ? h : o)}`),
			this.coords.forEach((e, s) => {
				let n = s > 1,
					a = s % 2 == 1,
					d = (n ? 0 : this.offset) + e,
					p = d > (n ? l : o) / 2,
					c = 0 === d ? 1 : p ? -1 : 0,
					m = i0[+a],
					g = r ? (p ? `right:${-c}px;` : `left:${c}px;`) : p ? `bottom:${-c}px;` : `top:${c}px;`,
					f = (n ? t : i).children[+a],
					_ = f.children[0],
					y = f.children[1];
				((f.style.cssText = r ? u("absolute", d, 0, 0, h) : u("absolute", 0, d, h, 0)),
					(_.style.cssText = r
						? `position:absolute;left:${c}px;top:0;width:1px;height:100%;background-image:repeating-linear-gradient(${m} 0 2px,transparent 2px 4px);background-position-y:${2 * !n}px;`
						: `position:absolute;left:0;top:${c}px;width:100%;height:1px;background-image:repeating-linear-gradient(90deg,${m} 0 2px,transparent 2px 4px);background-position-x:${2 * !n}px;`),
					(y.textContent = `${n ? "container" : "target"}: ${this.thresholds[s]}`),
					(y.style.cssText = `
        position: absolute;
        ${r ? (n ? "top:0;" : "bottom:0;") : n ? "left:0;" : "right:0;"}
        ${g}
        max-width: 140px;
        overflow: hidden;
        padding: 2px 3px;
        border-radius: 2px;
        background-color: ${m};
        color: #000;
        font-family: ui-monospace, monospace;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: -.025em;
        line-height: 10px;
        text-overflow: ellipsis;
        white-space: nowrap;
      `));
			}),
			n.isConnected || s.element.appendChild(n),
			this.debugStyles ||
				"static" !== iL(s.element, "position") ||
				(this.debugStyles = iB(s.element, { position: "relative " })),
			this
		);
	},
});
/** @line 635 */
(v, i) => {
	const isContainer = i > 1;
	const isLeave = i % 2 === 1;
	const value = (isContainer ? 0 : this.offset) + v;
	const axisSize = isContainer ? containerSize : scrollSize;
	const alignBefore = value > axisSize / 2;
	const lineOffset = value === 0 ? 1 : alignBefore ? -1 : 0;
	const color = debugColors[+isLeave];
	const crossCSS = isHori
		? isContainer
			? "top:0;"
			: "bottom:0;"
		: isContainer
			? "left:0;"
			: "right:0;";
	const axisCSS = isHori
		? alignBefore
			? `right:${-lineOffset}px;`
			: `left:${lineOffset}px;`
		: alignBefore
			? `bottom:${-lineOffset}px;`
			: `top:${lineOffset}px;`;
	const $layer = isContainer ? $containerMarkers : $targetMarkers;
	const $marker =
		/** @type {HTMLElement} */
		$layer.children[+isLeave];
	const $line =
		/** @type {HTMLElement} */
		$marker.children[0];
	const $text =
		/** @type {HTMLElement} */
		$marker.children[1];
	$marker.style.cssText = isHori
		? baseCSS("absolute", value, 0, 0, crossSize)
		: baseCSS("absolute", 0, value, crossSize, 0);
	$line.style.cssText = isHori
		? `position:absolute;left:${lineOffset}px;top:0;width:1px;height:100%;background-image:repeating-linear-gradient(${color} 0 2px,transparent 2px 4px);background-position-y:${isContainer ? 0 : 2}px;`
		: `position:absolute;left:0;top:${lineOffset}px;width:100%;height:1px;background-image:repeating-linear-gradient(90deg,${color} 0 2px,transparent 2px 4px);background-position-x:${isContainer ? 0 : 2}px;`;
	$text.textContent = `${isContainer ? "container" : "target"}: ${this.thresholds[i]}`;
	$text.style.cssText = `
        position: absolute;
        ${crossCSS}
        ${axisCSS}
        max-width: 140px;
        overflow: hidden;
        padding: 2px 3px;
        border-radius: 2px;
        background-color: ${color};
        color: #000;
        font-family: ui-monospace, monospace;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: -.025em;
        line-height: 10px;
        text-overflow: ellipsis;
        white-space: nowrap;
      `;
};
/** @line 635 */
(m, p) => {
	let f = p > 1,
		g = p % 2 === 1,
		T = (f ? 0 : this.offset) + m,
		w = T > (f ? l : c) / 2,
		x = T === 0 ? 1 : w ? -1 : 0,
		N = Fa[+g],
		X = i ? (f ? "top:0;" : "bottom:0;") : f ? "left:0;" : "right:0;",
		k = i ? (w ? `right:${-x}px;` : `left:${x}px;`) : w ? `bottom:${-x}px;` : `top:${x}px;`,
		J = (f ? o : n).children[+g],
		L = J.children[0],
		Y = J.children[1];
	((J.style.cssText = i ? d("absolute", T, 0, 0, h) : d("absolute", 0, T, h, 0)),
		(L.style.cssText = i
			? `position:absolute;left:${x}px;top:0;width:1px;height:100%;background-image:repeating-linear-gradient(${N} 0 2px,transparent 2px 4px);background-position-y:${f ? 0 : 2}px;`
			: `position:absolute;left:0;top:${x}px;width:100%;height:1px;background-image:repeating-linear-gradient(90deg,${N} 0 2px,transparent 2px 4px);background-position-x:${f ? 0 : 2}px;`),
		(Y.textContent = `${f ? "container" : "target"}: ${this.thresholds[p]}`),
		(Y.style.cssText = `
        position: absolute;
        ${X}
        ${k}
        max-width: 140px;
        overflow: hidden;
        padding: 2px 3px;
        border-radius: 2px;
        background-color: ${N};
        color: #000;
        font-family: ui-monospace, monospace;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: -.025em;
        line-height: 10px;
        text-overflow: ellipsis;
        white-space: nowrap;
      `));
};
/** @line 635 */
(e, s) => {
	let n = s > 1,
		a = s % 2 == 1,
		d = (n ? 0 : this.offset) + e,
		p = d > (n ? l : o) / 2,
		c = 0 === d ? 1 : p ? -1 : 0,
		m = i0[+a],
		g = r ? (p ? `right:${-c}px;` : `left:${c}px;`) : p ? `bottom:${-c}px;` : `top:${c}px;`,
		f = (n ? t : i).children[+a],
		_ = f.children[0],
		y = f.children[1];
	((f.style.cssText = r ? u("absolute", d, 0, 0, h) : u("absolute", 0, d, h, 0)),
		(_.style.cssText = r
			? `position:absolute;left:${c}px;top:0;width:1px;height:100%;background-image:repeating-linear-gradient(${m} 0 2px,transparent 2px 4px);background-position-y:${2 * !n}px;`
			: `position:absolute;left:0;top:${c}px;width:100%;height:1px;background-image:repeating-linear-gradient(90deg,${m} 0 2px,transparent 2px 4px);background-position-x:${2 * !n}px;`),
		(y.textContent = `${n ? "container" : "target"}: ${this.thresholds[s]}`),
		(y.style.cssText = `
        position: absolute;
        ${r ? (n ? "top:0;" : "bottom:0;") : n ? "left:0;" : "right:0;"}
        ${g}
        max-width: 140px;
        overflow: hidden;
        padding: 2px 3px;
        border-radius: 2px;
        background-color: ${m};
        color: #000;
        font-family: ui-monospace, monospace;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: -.025em;
        line-height: 10px;
        text-overflow: ellipsis;
        white-space: nowrap;
      `));
};
/** @line 692 */
({
	method() {
		if (this._debug && this.$debug) this.$debug.style.display = "none";
		let stickys;
		const $target = this.target;
		const container = this.container;
		const isHori = this.horizontal;
		const linked = this.linked;
		let linkedTime;
		let $el = $target;
		if (linked) {
			linkedTime = linked.currentTime;
			linked.seek(0, true);
		}
		while ($el && $el !== container.element && $el !== doc.body) {
			const isSticky = get($el, "position") === "sticky" ? set($el, { position: "static" }) : false;
			$el = $el.parentElement;
			if (isSticky) {
				if (!stickys) stickys = [];
				stickys.push(isSticky);
			}
		}
		const rect = $target.getBoundingClientRect();
		const scale = container.scale;
		const offset =
			(isHori
				? rect.left + container.scrollX - container.left
				: rect.top + container.scrollY - container.top) * scale;
		const targetSize = (isHori ? rect.width : rect.height) * scale;
		const containerSize = isHori ? container.width : container.height;
		const scrollSize = isHori ? container.scrollWidth : container.scrollHeight;
		const maxScroll = scrollSize - containerSize;
		const enter = this.enter;
		const leave = this.leave;
		let enterTarget = "start";
		let leaveTarget = "end";
		let enterContainer = "end";
		let leaveContainer = "start";
		if (isStr(enter)) {
			const splitted =
				/** @type {String} */
				enter.split(" ");
			enterContainer = splitted[0];
			enterTarget = splitted.length > 1 ? splitted[1] : enterTarget;
		} else if (isObj(enter)) {
			const e =
				/** @type {ScrollThresholdParam} */
				enter;
			if (!isUnd(e.container)) enterContainer = e.container;
			if (!isUnd(e.target)) enterTarget = e.target;
		} else if (isNum(enter)) {
			enterContainer = /** @type {Number} */ enter;
		}
		if (isStr(leave)) {
			const splitted =
				/** @type {String} */
				leave.split(" ");
			leaveContainer = splitted[0];
			leaveTarget = splitted.length > 1 ? splitted[1] : leaveTarget;
		} else if (isObj(leave)) {
			const t =
				/** @type {ScrollThresholdParam} */
				leave;
			if (!isUnd(t.container)) leaveContainer = t.container;
			if (!isUnd(t.target)) leaveTarget = t.target;
		} else if (isNum(leave)) {
			leaveContainer = /** @type {Number} */ leave;
		}
		const parsedEnterTarget = parseBoundValue($target, enterTarget, targetSize);
		const parsedLeaveTarget = parseBoundValue($target, leaveTarget, targetSize);
		const under = parsedEnterTarget + offset - containerSize;
		const over = parsedLeaveTarget + offset - maxScroll;
		const parsedEnterContainer = parseBoundValue(
			$target,
			enterContainer,
			containerSize,
			under,
			over,
		);
		const parsedLeaveContainer = parseBoundValue(
			$target,
			leaveContainer,
			containerSize,
			under,
			over,
		);
		const offsetStart = parsedEnterTarget + offset - parsedEnterContainer;
		const offsetEnd = parsedLeaveTarget + offset - parsedLeaveContainer;
		const scrollDelta = offsetEnd - offsetStart;
		this.offset = offset;
		this.offsetStart = offsetStart;
		this.offsetEnd = offsetEnd;
		this.distance = scrollDelta <= 0 ? 0 : scrollDelta;
		this.thresholds = [enterTarget, leaveTarget, enterContainer, leaveContainer];
		this.coords = [
			parsedEnterTarget,
			parsedLeaveTarget,
			parsedEnterContainer,
			parsedLeaveContainer,
		];
		if (stickys) {
			stickys.forEach((sticky) => sticky.revert());
		}
		if (linked) {
			linked.seek(linkedTime, true);
		}
		if (this._debug) {
			this.debug();
		}
	},
});
/** @line 692 */
({
	method() {
		this._debug && this.$debug && (this.$debug.style.display = "none");
		let t,
			s = this.target,
			i = this.container,
			r = this.horizontal,
			o = this.linked,
			n,
			a = s;
		for (o && ((n = o.currentTime), o.seek(0, !0)); a && a !== i.element && a !== F.body;) {
			let P = Se(a, "position") === "sticky" ? _e(a, { position: "static" }) : !1;
			((a = a.parentElement), P && (t || (t = []), t.push(P)));
		}
		let l = s.getBoundingClientRect(),
			c = i.scale,
			h = (r ? l.left + i.scrollX - i.left : l.top + i.scrollY - i.top) * c,
			u = (r ? l.width : l.height) * c,
			d = r ? i.width : i.height,
			p = (r ? i.scrollWidth : i.scrollHeight) - d,
			f = this.enter,
			g = this.leave,
			T = "start",
			b = "end",
			w = "end",
			x = "start";
		if (bt(f)) {
			let P = f.split(" ");
			((w = P[0]), (T = P.length > 1 ? P[1] : T));
		} else if (Ct(f)) {
			let P = f;
			(v(P.container) || (w = P.container), v(P.target) || (T = P.target));
		} else At(f) && (w = f);
		if (bt(g)) {
			let P = g.split(" ");
			((x = P[0]), (b = P.length > 1 ? P[1] : b));
		} else if (Ct(g)) {
			let P = g;
			(v(P.container) || (x = P.container), v(P.target) || (b = P.target));
		} else At(g) && (x = g);
		let N = or(s, T, u),
			X = or(s, b, u),
			k = N + h - d,
			st = X + h - p,
			J = or(s, w, d, k, st),
			L = or(s, x, d, k, st),
			Y = N + h - J,
			Z = X + h - L,
			G = Z - Y;
		((this.offset = h),
			(this.offsetStart = Y),
			(this.offsetEnd = Z),
			(this.distance = G <= 0 ? 0 : G),
			(this.thresholds = [T, b, w, x]),
			(this.coords = [N, X, J, L]),
			t && t.forEach((P) => P.revert()),
			o && o.seek(n, !0),
			this._debug && this.debug());
	},
});
/** @line 692 */
({
	method() {
		let e, t;
		this._debug && this.$debug && (this.$debug.style.display = "none");
		let i = this.target,
			s = this.container,
			r = this.horizontal,
			n = this.linked,
			l = i;
		for (n && ((t = n.currentTime), n.seek(0, !0)); l && l !== s.element && l !== a.body;) {
			let t = "sticky" === iL(l, "position") && iB(l, { position: "static" });
			((l = l.parentElement), t && (e || (e = []), e.push(t)));
		}
		let o = i.getBoundingClientRect(),
			h = s.scale,
			d = (r ? o.left + s.scrollX - s.left : o.top + s.scrollY - s.top) * h,
			u = (r ? o.width : o.height) * h,
			p = r ? s.width : s.height,
			c = (r ? s.scrollWidth : s.scrollHeight) - p,
			m = this.enter,
			g = this.leave,
			f = "start",
			_ = "end",
			y = "end",
			v = "start";
		if (Y(m)) {
			let e = m.split(" ");
			((y = e[0]), (f = e.length > 1 ? e[1] : f));
		} else
			X(m) ? (W(m.container) || (y = m.container), W(m.target) || (f = m.target)) : z(m) && (y = m);
		if (Y(g)) {
			let e = g.split(" ");
			((v = e[0]), (_ = e.length > 1 ? e[1] : _));
		} else
			X(g) ? (W(g.container) || (v = g.container), W(g.target) || (_ = g.target)) : z(g) && (v = g);
		let b = iQ(i, f, u),
			T = iQ(i, _, u),
			S = b + d - p,
			x = T + d - c,
			w = iQ(i, y, p, S, x),
			k = iQ(i, v, p, S, x),
			$ = b + d - w,
			C = T + d - k,
			E = C - $;
		((this.offset = d),
			(this.offsetStart = $),
			(this.offsetEnd = C),
			(this.distance = E <= 0 ? 0 : E),
			(this.thresholds = [f, _, y, v]),
			(this.coords = [b, T, w, k]),
			e && e.forEach((e) => e.revert()),
			n && n.seek(t, !0),
			this._debug && this.debug());
	},
});
/** @line 806 */
({method() {
      if (!this.ready) return;
      const linked = this.linked;
      const sync2 = this.sync;
      const syncEase = this.syncEase;
      const syncSmooth = this.syncSmooth;
      const shouldSeek = linked && (syncEase || syncSmooth);
      const isHori = this.horizontal;
      const container = this.container;
      const scroll = this.scroll;
      const isBefore = scroll <= this.offsetStart;
      const isAfter = scroll >= this.offsetEnd;
      const isInside = !isBefore && !isAfter;
      const isOnTheEdge = scroll === this.offsetStart || scroll === this.offsetEnd;
      const isInView = isInside || isOnTheEdge && this.isEdgeInView;
      const $debug = this._debug && this.$debug;
      let hasUpdated = false;
      let syncCompleted = false;
      let p = this.progress;
      if (isBefore && this.began) {
        this.began = false;
      }
      if (p > 0 && !this.began) {
        this.began = true;
      }
      if (shouldSeek) {
        const lp = linked.progress;
        if (syncSmooth && isNum(syncSmooth)) {
          if (
            /** @type {Number} */
            syncSmooth < 1
          ) {
            const step = 1e-4;
            const snap3 = lp < p && p === 1 ? step : lp > p && !p ? -step : 0;
            p = round(damp(lp, p, container.scrollDeltaTime, 4e-3 * 227 ** /** @type {Number} */
            syncSmooth) + snap3, 6);
          }
        } else if (syncEase) {
          p = syncEase(p);
        }
        hasUpdated = p !== this.prevProgress;
        syncCompleted = lp === 1;
        if (hasUpdated && !syncCompleted && (syncSmooth && lp)) {
          container.wakeTicker.restart();
        }
      }
      if ($debug) {
        const sticky = isHori ? container.scrollY : container.scrollX;
        $debug.style[isHori ? "top" : "left"] = sticky + 10 + "px";
      }
      if (isInView && !this.isInView) {
        this.isInView = true;
        if ($debug) $debug.style.zIndex = `${this.container.zIndex++}`;
        this.onSyncEnter(this);
        this.onEnter(this);
        if (this.backward) {
          this.onSyncEnterBackward(this);
          this.onEnterBackward(this);
        } else {
          this.onSyncEnterForward(this);
          this.onEnterForward(this);
        }
      }
      if (isInside || !isInView && this.isInView) {
        hasUpdated = true;
        this.isEdgeInView = false;
      }
      if (hasUpdated) {
        if (shouldSeek) linked.seek(linked.duration * p);
        this.onUpdate(this);
      }
      if (!isInView && this.isInView) {
        this.isInView = false;
        this.onSyncLeave(this);
        this.onLeave(this);
        if (this.backward) {
          this.onSyncLeaveBackward(this);
          this.onLeaveBackward(this);
        } else {
          this.onSyncLeaveForward(this);
          this.onLeaveForward(this);
        }
        if (sync2 && !syncSmooth) {
          syncCompleted = true;
        }
      }
      if (p >= 1 && this.began && !this.completed && (sync2 && syncCompleted || !sync2)) {
        if (sync2) {
          this.onSyncComplete(this);
        }
        this.completed = true;
        if (!this.repeat && !linked || !this.repeat && linked && linked.completed) {
          this.revert();
        }
      }
      if (p < 1 && this.completed) {
        this.completed = false;
      }
      this.prevProgress = p;
    }});
/** @line 806 */
({
	method() {
		if (!this.ready) return;
		let t = this.linked,
			s = this.sync,
			i = this.syncEase,
			r = this.syncSmooth,
			o = t && (i || r),
			n = this.horizontal,
			a = this.container,
			l = this.scroll,
			c = l <= this.offsetStart,
			h = l >= this.offsetEnd,
			u = !c && !h,
			d = l === this.offsetStart || l === this.offsetEnd,
			m = u || (d && this.isEdgeInView),
			p = this._debug && this.$debug,
			f = !1,
			g = !1,
			T = this.progress;
		if ((c && this.began && (this.began = !1), T > 0 && !this.began && (this.began = !0), o)) {
			let b = t.progress;
			if (r && At(r)) {
				if (r < 1) {
					let x = b < T && T === 1 ? 1e-4 : b > T && !T ? -1e-4 : 0;
					T = S(oo(b, T, a.scrollDeltaTime, 0.004 * 227 ** r) + x, 6);
				}
			} else i && (T = i(T));
			((f = T !== this.prevProgress), (g = b === 1), f && !g && r && b && a.wakeTicker.restart());
		}
		if (p) {
			let b = n ? a.scrollY : a.scrollX;
			p.style[n ? "top" : "left"] = b + 10 + "px";
		}
		(m &&
			!this.isInView &&
			((this.isInView = !0),
			p && (p.style.zIndex = `${this.container.zIndex++}`),
			this.onSyncEnter(this),
			this.onEnter(this),
			this.backward
				? (this.onSyncEnterBackward(this), this.onEnterBackward(this))
				: (this.onSyncEnterForward(this), this.onEnterForward(this))),
			(u || (!m && this.isInView)) && ((f = !0), (this.isEdgeInView = !1)),
			f && (o && t.seek(t.duration * T), this.onUpdate(this)),
			!m &&
				this.isInView &&
				((this.isInView = !1),
				this.onSyncLeave(this),
				this.onLeave(this),
				this.backward
					? (this.onSyncLeaveBackward(this), this.onLeaveBackward(this))
					: (this.onSyncLeaveForward(this), this.onLeaveForward(this)),
				s && !r && (g = !0)),
			T >= 1 &&
				this.began &&
				!this.completed &&
				((s && g) || !s) &&
				(s && this.onSyncComplete(this),
				(this.completed = !0),
				((!this.repeat && !t) || (!this.repeat && t && t.completed)) && this.revert()),
			T < 1 && this.completed && (this.completed = !1),
			(this.prevProgress = T));
	},
});
/** @line 806 */
({
	method() {
		if (!this.ready) return;
		let e = this.linked,
			t = this.sync,
			i = this.syncEase,
			s = this.syncSmooth,
			r = e && (i || s),
			n = this.horizontal,
			a = this.container,
			l = this.scroll,
			o = l <= this.offsetStart,
			h = l >= this.offsetEnd,
			d = !o && !h,
			u = l === this.offsetStart || l === this.offsetEnd,
			p = d || (u && this.isEdgeInView),
			c = this._debug && this.$debug,
			m = !1,
			g = !1,
			f = this.progress;
		if ((o && this.began && (this.began = !1), f > 0 && !this.began && (this.began = !0), r)) {
			let t = e.progress;
			if (s && z(s)) {
				if (s < 1) {
					let e = t < f && 1 === f ? 1e-4 : t > f && !f ? -1e-4 : 0;
					f = ev(i$(t, f, a.scrollDeltaTime, 0.004 * 227 ** s) + e, 6);
				}
			} else i && (f = i(f));
			((m = f !== this.prevProgress), (g = 1 === t), m && !g && s && t && a.wakeTicker.restart());
		}
		if (c) {
			let e = n ? a.scrollY : a.scrollX;
			c.style[n ? "top" : "left"] = e + 10 + "px";
		}
		(p &&
			!this.isInView &&
			((this.isInView = !0),
			c && (c.style.zIndex = `${this.container.zIndex++}`),
			this.onSyncEnter(this),
			this.onEnter(this),
			this.backward
				? (this.onSyncEnterBackward(this), this.onEnterBackward(this))
				: (this.onSyncEnterForward(this), this.onEnterForward(this))),
			(d || (!p && this.isInView)) && ((m = !0), (this.isEdgeInView = !1)),
			m && (r && e.seek(e.duration * f), this.onUpdate(this)),
			!p &&
				this.isInView &&
				((this.isInView = !1),
				this.onSyncLeave(this),
				this.onLeave(this),
				this.backward
					? (this.onSyncLeaveBackward(this), this.onLeaveBackward(this))
					: (this.onSyncLeaveForward(this), this.onLeaveForward(this)),
				t && !s && (g = !0)),
			f >= 1 &&
				this.began &&
				!this.completed &&
				((t && g) || !t) &&
				(t && this.onSyncComplete(this),
				(this.completed = !0),
				((this.repeat || e) && (this.repeat || !e || !e.completed)) || this.revert()),
			f < 1 && this.completed && (this.completed = !1),
			(this.prevProgress = f));
	},
});
/** @line 917 */
({
	method() {
		if (this.reverted) return;
		const container = this.container;
		removeChild(container, this);
		if (!container._head) {
			container.revert();
		}
		if (this._debug) {
			this.removeDebug();
		}
		this.reverted = true;
		this.ready = false;
		return this;
	},
});
/** @line 917 */
({
	method() {
		if (this.reverted) return;
		let t = this.container;
		return (
			he(t, this),
			t._head || t.revert(),
			this._debug && this.removeDebug(),
			(this.reverted = !0),
			(this.ready = !1),
			this
		);
	},
});
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/layout/layout.js
 * @license MIT
 */
/** @line 195 */
(function createLayoutTransitionBuilder(layout) {
	const transition = {
		oldState: layout.oldState,
		newState: layout.newState,
	};
	return (params) => {
		const editor = globals.editor;
		const previousTransition = activeLayoutTransition;
		globals.editor = null;
		activeLayoutTransition = transition;
		try {
			return layout.animate(params);
		} finally {
			activeLayoutTransition = previousTransition;
			globals.editor = editor;
		}
	};
});
/** @line 195 */
(function Ln(e) {
	let t = { oldState: e.oldState, newState: e.newState };
	return (s) => {
		let i = O.editor,
			r = Ms;
		((O.editor = null), (Ms = t));
		try {
			return e.animate(s);
		} finally {
			((Ms = r), (O.editor = i));
		}
	};
});
/** @line 200 */
(params) => {
	const editor = globals.editor;
	const previousTransition = activeLayoutTransition;
	globals.editor = null;
	activeLayoutTransition = transition;
	try {
		return layout.animate(params);
	} finally {
		activeLayoutTransition = previousTransition;
		globals.editor = editor;
	}
};
/** @line 200 */
(s) => {
	let i = O.editor,
		r = Ms;
	((O.editor = null), (Ms = t));
	try {
		return e.animate(s);
	} finally {
		((Ms = r), (O.editor = i));
	}
};
/** @line 228 */
($el) => {
	if (!$el) return null;
	const style = $el.style;
	const transition = style.transition || "";
	style.setProperty("transition", "none", "important");
	return transition;
};
/** @line 228 */
(e) => {
	if (!e) return null;
	let t = e.style,
		s = t.transition || "";
	return (t.setProperty("transition", "none", "important"), s);
};
/** @line 240 */
($el, transition) => {
	if (!$el) return;
	const style = $el.style;
	if (transition) {
		style.transition = transition;
	} else {
		style.removeProperty("transition");
	}
};
/** @line 253 */
(node) => {
	const store = node.layout.transitionMuteStore;
	const $el = node.$el;
	const $measure = node.$measure;
	if ($el && !store.has($el)) store.set($el, muteElementTransition($el));
	if ($measure && !store.has($measure)) store.set($measure, muteElementTransition($measure));
};
/** @line 253 */
(e) => {
	let t = e.layout.transitionMuteStore,
		s = e.$el,
		i = e.$measure;
	(s && !t.has(s) && t.set(s, Fs(s)), i && !t.has(i) && t.set(i, Fs(i)));
};
/** @line 280 */
(node) => {
	if (!node) return;
	const parent = node.parentNode;
	if (!parent) return;
	if (parent._head === node) parent._head = node._next;
	if (parent._tail === node) parent._tail = node._prev;
	if (node._prev) node._prev._next = node._next;
	if (node._next) node._next._prev = node._prev;
	node._prev = null;
	node._next = null;
	node.parentNode = null;
};
/** @line 280 */
(e) => {
	if (!e) return;
	let t = e.parentNode;
	t &&
		(t._head === e && (t._head = e._next),
		t._tail === e && (t._tail = e._prev),
		e._prev && (e._prev._next = e._next),
		e._next && (e._next._prev = e._prev),
		(e._prev = null),
		(e._next = null),
		(e.parentNode = null));
};
/** @line 300 */
($el, parentNode, state, recycledNode) => {
	let dataId = $el.dataset.layoutId;
	if (!dataId) dataId = $el.dataset.layoutId = `node-${nodeId++}`;
	const node = recycledNode
		? recycledNode
		: /** @type {LayoutNode} */
			{};
	node.$el = $el;
	node.$measure = $el;
	node.id = dataId;
	node.index = 0;
	node.targets = null;
	node.delay = 0;
	node.duration = 0;
	node.ease = null;
	node.state = state;
	node.layout = state.layout;
	node.parentNode = parentNode || null;
	node.isTarget = false;
	node.isEntering = false;
	node.isLeaving = false;
	node.isScaling = false;
	node.isInlined = false;
	node.hasTransform = false;
	node.inlineStyles = [];
	node.inlineTransforms = null;
	node.inlineTransition = null;
	node.branchAdded = false;
	node.branchRemoved = false;
	node.branchNotRendered = false;
	node.sizeChanged = false;
	node.hasVisibilitySwap = false;
	node.hasDisplayNone = false;
	node.hasVisibilityHidden = false;
	node.measuredInlineTransform = null;
	node.measuredInlineTransition = null;
	node.measuredDisplay = null;
	node.measuredVisibility = null;
	node.measuredPosition = null;
	node.measuredHasDisplayNone = false;
	node.measuredHasVisibilityHidden = false;
	node.measuredIsVisible = false;
	node.measuredIsRemoved = false;
	node.measuredIsInsideRoot = false;
	node.measuredIsScalable = false;
	node.measuredFillsBox = false;
	node.properties =
		/** @type {LayoutNodeProperties} */
		{
			transform: "none",
			x: 0,
			y: 0,
			left: 0,
			top: 0,
			clientLeft: 0,
			clientTop: 0,
			width: 0,
			height: 0,
			originX: 0,
			originY: 0,
		};
	node.layout.properties.forEach((prop) => (node.properties[prop] = 0));
	node._head = null;
	node._tail = null;
	node._prev = null;
	node._next = null;
	return node;
};
/** @line 300 */
(e, t, s, i) => {
	let r = e.dataset.layoutId;
	r || (r = e.dataset.layoutId = `node-${tl++}`);
	let o = i || {};
	return (
		(o.$el = e),
		(o.$measure = e),
		(o.id = r),
		(o.index = 0),
		(o.targets = null),
		(o.delay = 0),
		(o.duration = 0),
		(o.ease = null),
		(o.state = s),
		(o.layout = s.layout),
		(o.parentNode = t || null),
		(o.isTarget = !1),
		(o.isEntering = !1),
		(o.isLeaving = !1),
		(o.isScaling = !1),
		(o.isInlined = !1),
		(o.hasTransform = !1),
		(o.inlineStyles = []),
		(o.inlineTransforms = null),
		(o.inlineTransition = null),
		(o.branchAdded = !1),
		(o.branchRemoved = !1),
		(o.branchNotRendered = !1),
		(o.sizeChanged = !1),
		(o.hasVisibilitySwap = !1),
		(o.hasDisplayNone = !1),
		(o.hasVisibilityHidden = !1),
		(o.measuredInlineTransform = null),
		(o.measuredInlineTransition = null),
		(o.measuredDisplay = null),
		(o.measuredVisibility = null),
		(o.measuredPosition = null),
		(o.measuredHasDisplayNone = !1),
		(o.measuredHasVisibilityHidden = !1),
		(o.measuredIsVisible = !1),
		(o.measuredIsRemoved = !1),
		(o.measuredIsInsideRoot = !1),
		(o.measuredIsScalable = !1),
		(o.measuredFillsBox = !1),
		(o.properties = {
			transform: "none",
			x: 0,
			y: 0,
			left: 0,
			top: 0,
			clientLeft: 0,
			clientTop: 0,
			width: 0,
			height: 0,
			originX: 0,
			originY: 0,
		}),
		o.layout.properties.forEach((n) => (o.properties[n] = 0)),
		(o._head = null),
		(o._tail = null),
		(o._prev = null),
		(o._next = null),
		o
	);
};
/** @line 376 */
($el, style, transform) =>
	scalableTags.includes($el.tagName) &&
	style.paddingTop === "0px" &&
	style.paddingRight === "0px" &&
	style.paddingBottom === "0px" &&
	style.paddingLeft === "0px" &&
	style.borderTopWidth === "0px" &&
	style.borderRightWidth === "0px" &&
	style.borderBottomWidth === "0px" &&
	style.borderLeftWidth === "0px" &&
	style.borderRadius === "0px" &&
	style.boxShadow === "none" &&
	style.outlineStyle === "none" &&
	style.filter === "none" &&
	style.backdropFilter === "none" &&
	style.clipPath === "none" &&
	style.maskImage === "none" &&
	style.backgroundImage === "none" &&
	style.objectFit !== "none" &&
	style.objectFit !== "scale-down" &&
	!style.objectPosition.includes("px") &&
	style.scale === "none" &&
	style.rotate === "none" &&
	!transform.startsWith("matrix3d");
/** @line 401 */
(node, $measure, computedStyle, skipMeasurements) => {
	const $el = node.$el;
	const root = node.layout.root;
	const isRoot = root === $el;
	const properties = node.properties;
	const rootNode = node.state.rootNode;
	const parentNode = node.parentNode;
	const computedTransforms = computedStyle.transform;
	const inlineTransforms = $el.style.transform;
	const parentNotRendered = parentNode ? parentNode.measuredIsRemoved : false;
	const position = computedStyle.position;
	if (isRoot) node.layout.absoluteCoords = position === "fixed" || position === "absolute";
	node.$measure = $measure;
	node.inlineTransforms = inlineTransforms;
	node.hasTransform = computedTransforms && computedTransforms !== "none";
	node.measuredIsInsideRoot = isElementInRoot(root, $measure);
	node.measuredInlineTransform = null;
	node.measuredDisplay = computedStyle.display;
	node.measuredVisibility = computedStyle.visibility;
	node.measuredPosition = position;
	node.measuredHasDisplayNone = computedStyle.display === "none";
	node.measuredHasVisibilityHidden = computedStyle.visibility === "hidden";
	node.measuredIsVisible = !(node.measuredHasDisplayNone || node.measuredHasVisibilityHidden);
	node.measuredIsRemoved =
		node.measuredHasDisplayNone || node.measuredHasVisibilityHidden || parentNotRendered;
	node.measuredIsScalable =
		!skipMeasurements && isScalableElement($measure, computedStyle, computedTransforms);
	node.measuredFillsBox = node.measuredIsScalable && computedStyle.objectFit === "fill";
	let hasAdjacentText = false;
	let s = $el.previousSibling;
	while (
		s &&
		(s.nodeType === Node.COMMENT_NODE || (s.nodeType === Node.TEXT_NODE && !s.textContent.trim()))
	)
		s = s.previousSibling;
	if (s && s.nodeType === Node.TEXT_NODE) {
		hasAdjacentText = true;
	} else {
		s = $el.nextSibling;
		while (
			s &&
			(s.nodeType === Node.COMMENT_NODE || (s.nodeType === Node.TEXT_NODE && !s.textContent.trim()))
		)
			s = s.nextSibling;
		hasAdjacentText = s !== null && s.nodeType === Node.TEXT_NODE;
	}
	node.isInlined = hasAdjacentText;
	if (node.hasTransform && !skipMeasurements) {
		const transitionMuteStore = node.layout.transitionMuteStore;
		if (!transitionMuteStore.get($el)) node.inlineTransition = muteElementTransition($el);
		if ($measure === $el) {
			$el.style.transform = "none";
		} else {
			if (!transitionMuteStore.get($measure))
				node.measuredInlineTransition = muteElementTransition($measure);
			node.measuredInlineTransform = $measure.style.transform;
			$measure.style.transform = "none";
		}
	}
	let left = 0;
	let top = 0;
	let width = 0;
	let height = 0;
	if (!skipMeasurements) {
		const rect = $measure.getBoundingClientRect();
		left = rect.left;
		top = rect.top;
		width = rect.width;
		height = rect.height;
	}
	for (let name in properties) {
		const computedProp =
			name === "transform"
				? computedTransforms
				: computedStyle[name] ||
					(computedStyle.getPropertyValue && computedStyle.getPropertyValue(name));
		if (!isUnd(computedProp)) properties[name] = computedProp;
	}
	properties.left = left;
	properties.top = top;
	properties.clientLeft = skipMeasurements ? 0 : $measure.clientLeft;
	properties.clientTop = skipMeasurements ? 0 : $measure.clientTop;
	let absoluteLeft, absoluteTop;
	if (isRoot) {
		if (!node.layout.absoluteCoords) {
			absoluteLeft = 0;
			absoluteTop = 0;
		} else {
			absoluteLeft = left;
			absoluteTop = top;
		}
	} else {
		const p = parentNode || rootNode;
		const parentLeft = p.properties.left;
		const parentTop = p.properties.top;
		const borderLeft = p.properties.clientLeft;
		const borderTop = p.properties.clientTop;
		if (!node.layout.absoluteCoords) {
			if (p === rootNode) {
				const rootLeft = rootNode.properties.left;
				const rootTop = rootNode.properties.top;
				const rootBorderLeft = rootNode.properties.clientLeft;
				const rootBorderTop = rootNode.properties.clientTop;
				absoluteLeft = left - rootLeft - rootBorderLeft;
				absoluteTop = top - rootTop - rootBorderTop;
			} else {
				absoluteLeft = left - parentLeft - borderLeft;
				absoluteTop = top - parentTop - borderTop;
			}
		} else {
			absoluteLeft = left - parentLeft - borderLeft;
			absoluteTop = top - parentTop - borderTop;
		}
	}
	properties.x = absoluteLeft;
	properties.y = absoluteTop;
	properties.width = width;
	properties.height = height;
	const origin = node.measuredIsScalable ? computedStyle.transformOrigin.split(" ") : null;
	properties.originX = origin ? parseFloat(origin[0]) : 0;
	properties.originY = origin ? parseFloat(origin[1]) : 0;
	return node;
};
/** @line 401 */
(e, t, s, i) => {
	let r = e.$el,
		o = e.layout.root,
		n = o === r,
		a = e.properties,
		l = e.state.rootNode,
		c = e.parentNode,
		h = s.transform,
		u = r.style.transform,
		d = c ? c.measuredIsRemoved : !1,
		m = s.position;
	(n && (e.layout.absoluteCoords = m === "fixed" || m === "absolute"),
		(e.$measure = t),
		(e.inlineTransforms = u),
		(e.hasTransform = h && h !== "none"),
		(e.measuredIsInsideRoot = pr(o, t)),
		(e.measuredInlineTransform = null),
		(e.measuredDisplay = s.display),
		(e.measuredVisibility = s.visibility),
		(e.measuredPosition = m),
		(e.measuredHasDisplayNone = s.display === "none"),
		(e.measuredHasVisibilityHidden = s.visibility === "hidden"),
		(e.measuredIsVisible = !(e.measuredHasDisplayNone || e.measuredHasVisibilityHidden)),
		(e.measuredIsRemoved = e.measuredHasDisplayNone || e.measuredHasVisibilityHidden || d),
		(e.measuredIsScalable = !i && ol(t, s, h)),
		(e.measuredFillsBox = e.measuredIsScalable && s.objectFit === "fill"));
	let p = !1,
		f = r.previousSibling;
	for (
		;
		f &&
		(f.nodeType === Node.COMMENT_NODE || (f.nodeType === Node.TEXT_NODE && !f.textContent.trim()));
	)
		f = f.previousSibling;
	if (f && f.nodeType === Node.TEXT_NODE) p = !0;
	else {
		for (
			f = r.nextSibling;
			f &&
			(f.nodeType === Node.COMMENT_NODE ||
				(f.nodeType === Node.TEXT_NODE && !f.textContent.trim()));
		)
			f = f.nextSibling;
		p = f !== null && f.nodeType === Node.TEXT_NODE;
	}
	if (((e.isInlined = p), e.hasTransform && !i)) {
		let k = e.layout.transitionMuteStore;
		(k.get(r) || (e.inlineTransition = Fs(r)),
			t === r
				? (r.style.transform = "none")
				: (k.get(t) || (e.measuredInlineTransition = Fs(t)),
					(e.measuredInlineTransform = t.style.transform),
					(t.style.transform = "none")));
	}
	let g = 0,
		T = 0,
		b = 0,
		w = 0;
	if (!i) {
		let k = t.getBoundingClientRect();
		((g = k.left), (T = k.top), (b = k.width), (w = k.height));
	}
	for (let k in a) {
		let st = k === "transform" ? h : s[k] || (s.getPropertyValue && s.getPropertyValue(k));
		v(st) || (a[k] = st);
	}
	((a.left = g),
		(a.top = T),
		(a.clientLeft = i ? 0 : t.clientLeft),
		(a.clientTop = i ? 0 : t.clientTop));
	let x, N;
	if (n) e.layout.absoluteCoords ? ((x = g), (N = T)) : ((x = 0), (N = 0));
	else {
		let k = c || l,
			st = k.properties.left,
			J = k.properties.top,
			L = k.properties.clientLeft,
			Y = k.properties.clientTop;
		if (e.layout.absoluteCoords) ((x = g - st - L), (N = T - J - Y));
		else if (k === l) {
			let Z = l.properties.left,
				G = l.properties.top,
				P = l.properties.clientLeft,
				M = l.properties.clientTop;
			((x = g - Z - P), (N = T - G - M));
		} else ((x = g - st - L), (N = T - J - Y));
	}
	((a.x = x), (a.y = N), (a.width = b), (a.height = w));
	let X = e.measuredIsScalable ? s.transformOrigin.split(" ") : null;
	return ((a.originX = X ? parseFloat(X[0]) : 0), (a.originY = X ? parseFloat(X[1]) : 0), e);
};
/** @line 401 */
(e, t, i, s) => {
	let r,
		n,
		a = e.$el,
		l = e.layout.root,
		o = l === a,
		h = e.properties,
		d = e.state.rootNode,
		u = e.parentNode,
		p = i.transform,
		c = a.style.transform,
		m = !!u && u.measuredIsRemoved,
		g = i.position;
	(o && (e.layout.absoluteCoords = "fixed" === g || "absolute" === g),
		(e.$measure = t),
		(e.inlineTransforms = c),
		(e.hasTransform = p && "none" !== p),
		(e.measuredIsInsideRoot = sw(l, t)),
		(e.measuredInlineTransform = null),
		(e.measuredDisplay = i.display),
		(e.measuredVisibility = i.visibility),
		(e.measuredPosition = g),
		(e.measuredHasDisplayNone = "none" === i.display),
		(e.measuredHasVisibilityHidden = "hidden" === i.visibility),
		(e.measuredIsVisible = !(e.measuredHasDisplayNone || e.measuredHasVisibilityHidden)),
		(e.measuredIsRemoved = e.measuredHasDisplayNone || e.measuredHasVisibilityHidden || m),
		(e.measuredIsScalable =
			!s &&
			sA.includes(t.tagName) &&
			"0px" === i.paddingTop &&
			"0px" === i.paddingRight &&
			"0px" === i.paddingBottom &&
			"0px" === i.paddingLeft &&
			"0px" === i.borderTopWidth &&
			"0px" === i.borderRightWidth &&
			"0px" === i.borderBottomWidth &&
			"0px" === i.borderLeftWidth &&
			"0px" === i.borderRadius &&
			"none" === i.boxShadow &&
			"none" === i.outlineStyle &&
			"none" === i.filter &&
			"none" === i.backdropFilter &&
			"none" === i.clipPath &&
			"none" === i.maskImage &&
			"none" === i.backgroundImage &&
			"none" !== i.objectFit &&
			"scale-down" !== i.objectFit &&
			!i.objectPosition.includes("px") &&
			"none" === i.scale &&
			"none" === i.rotate &&
			!p.startsWith("matrix3d")),
		(e.measuredFillsBox = e.measuredIsScalable && "fill" === i.objectFit));
	let f = !1,
		_ = a.previousSibling;
	for (
		;
		_ &&
		(_.nodeType === Node.COMMENT_NODE || (_.nodeType === Node.TEXT_NODE && !_.textContent.trim()));
	)
		_ = _.previousSibling;
	if (_ && _.nodeType === Node.TEXT_NODE) f = !0;
	else {
		for (
			_ = a.nextSibling;
			_ &&
			(_.nodeType === Node.COMMENT_NODE ||
				(_.nodeType === Node.TEXT_NODE && !_.textContent.trim()));
		)
			_ = _.nextSibling;
		f = null !== _ && _.nodeType === Node.TEXT_NODE;
	}
	if (((e.isInlined = f), e.hasTransform && !s)) {
		let i = e.layout.transitionMuteStore;
		(i.get(a) || (e.inlineTransition = sk(a)),
			t === a
				? (a.style.transform = "none")
				: (i.get(t) || (e.measuredInlineTransition = sk(t)),
					(e.measuredInlineTransform = t.style.transform),
					(t.style.transform = "none")));
	}
	let y = 0,
		v = 0,
		b = 0,
		T = 0;
	if (!s) {
		let e = t.getBoundingClientRect();
		((y = e.left), (v = e.top), (b = e.width), (T = e.height));
	}
	for (let e in h) {
		let t = "transform" === e ? p : i[e] || (i.getPropertyValue && i.getPropertyValue(e));
		W(t) || (h[e] = t);
	}
	if (
		((h.left = y),
		(h.top = v),
		(h.clientLeft = s ? 0 : t.clientLeft),
		(h.clientTop = s ? 0 : t.clientTop),
		o)
	)
		e.layout.absoluteCoords ? ((r = y), (n = v)) : ((r = 0), (n = 0));
	else {
		let t = u || d,
			i = t.properties.left,
			s = t.properties.top,
			a = t.properties.clientLeft,
			l = t.properties.clientTop;
		if (e.layout.absoluteCoords) ((r = y - i - a), (n = v - s - l));
		else if (t === d) {
			let e = d.properties.left,
				t = d.properties.top,
				i = d.properties.clientLeft,
				s = d.properties.clientTop;
			((r = y - e - i), (n = v - t - s));
		} else ((r = y - i - a), (n = v - s - l));
	}
	((h.x = r), (h.y = n), (h.width = b), (h.height = T));
	let S = e.measuredIsScalable ? i.transformOrigin.split(" ") : null;
	return ((h.originX = S ? parseFloat(S[0]) : 0), (h.originY = S ? parseFloat(S[1]) : 0), e);
};
/** @line 533 */
(node, params) => {
	const easeFunctionResult = getFunctionValue(
		params.ease,
		node.$el,
		node.index,
		node.targets,
		null,
	);
	const keyEasing = isFnc(easeFunctionResult) ? easeFunctionResult : params.ease;
	const hasSpring =
		!isUnd(keyEasing) &&
		!isUnd(
			/** @type {Spring} */
			keyEasing.ease,
		);
	node.ease = hasSpring
		? /** @type {Spring} */
			keyEasing.ease
		: keyEasing;
	node.duration = hasSpring
		? /** @type {Spring} */
			keyEasing.settlingDuration
		: getFunctionValue(params.duration, node.$el, node.index, node.targets, null);
	node.delay = getFunctionValue(params.delay, node.$el, node.index, node.targets, null);
};
/** @line 533 */
(e, t) => {
	let s = Vt(t.ease, e.$el, e.index, e.targets, null),
		i = et(s) ? s : t.ease,
		r = !v(i) && !v(i.ease);
	((e.ease = r ? i.ease : i),
		(e.duration = r ? i.settlingDuration : Vt(t.duration, e.$el, e.index, e.targets, null)),
		(e.delay = Vt(t.delay, e.$el, e.index, e.targets, null)));
};
/** @line 545 */
(node) => {
	const style = node.$el.style;
	const stylesStore = node.inlineStyles;
	stylesStore.length = 0;
	node.layout.recordedProperties.forEach((prop) => {
		stylesStore.push(prop, style[prop] || "");
	});
};
/** @line 545 */
(e) => {
	let t = e.$el.style,
		s = e.inlineStyles;
	((s.length = 0),
		e.layout.recordedProperties.forEach((i) => {
			s.push(i, t[i] || "");
		}));
};
/** @line 557 */
(node) => {
	const style = node.$el.style;
	const stylesStore = node.inlineStyles;
	for (let i = 0, l = stylesStore.length; i < l; i += 2) {
		const property = stylesStore[i];
		const styleValue = stylesStore[i + 1];
		if (styleValue && styleValue !== "") {
			style[property] = styleValue;
		} else {
			style[property] = "";
			style.removeProperty(property);
		}
	}
};
/** @line 557 */
(e) => {
	let t = e.$el.style,
		s = e.inlineStyles;
	for (let i = 0, r = s.length; i < r; i += 2) {
		let o = s[i],
			n = s[i + 1];
		n && n !== "" ? (t[o] = n) : ((t[o] = ""), t.removeProperty(o));
	}
};
/** @line 557 */
(e) => {
	let t = e.$el.style,
		i = e.inlineStyles;
	for (let e = 0, s = i.length; e < s; e += 2) {
		let s = i[e],
			r = i[e + 1];
		r && "" !== r ? (t[s] = r) : ((t[s] = ""), t.removeProperty(s));
	}
};
/** @line 575 */
(node) => {
	const inlineTransforms = node.inlineTransforms;
	const nodeStyle = node.$el.style;
	if (
		!node.hasTransform ||
		!inlineTransforms ||
		(node.hasTransform && nodeStyle.transform === "none") ||
		(inlineTransforms && inlineTransforms === "none")
	) {
		nodeStyle.removeProperty("transform");
	} else if (inlineTransforms) {
		nodeStyle.transform = inlineTransforms;
	}
	const $measure = node.$measure;
	if (node.hasTransform && $measure !== node.$el) {
		const measuredStyle = $measure.style;
		const measuredInline = node.measuredInlineTransform;
		if (measuredInline && measuredInline !== "") {
			measuredStyle.transform = measuredInline;
		} else {
			measuredStyle.removeProperty("transform");
		}
	}
	node.measuredInlineTransform = null;
	if (node.inlineTransition !== null) {
		restoreElementTransition(node.$el, node.inlineTransition);
		node.inlineTransition = null;
	}
	if ($measure !== node.$el && node.measuredInlineTransition !== null) {
		restoreElementTransition($measure, node.measuredInlineTransition);
		node.measuredInlineTransition = null;
	}
};
/** @line 575 */
(e) => {
	let t = e.inlineTransforms,
		s = e.$el.style;
	!e.hasTransform || !t || (e.hasTransform && s.transform === "none") || (t && t === "none")
		? s.removeProperty("transform")
		: t && (s.transform = t);
	let i = e.$measure;
	if (e.hasTransform && i !== e.$el) {
		let r = i.style,
			o = e.measuredInlineTransform;
		o && o !== "" ? (r.transform = o) : r.removeProperty("transform");
	}
	((e.measuredInlineTransform = null),
		e.inlineTransition !== null && (gr(e.$el, e.inlineTransition), (e.inlineTransition = null)),
		i !== e.$el &&
			e.measuredInlineTransition !== null &&
			(gr(i, e.measuredInlineTransition), (e.measuredInlineTransition = null)));
};
/** @line 575 */
(e) => {
	let t = e.inlineTransforms,
		i = e.$el.style;
	!e.hasTransform || !t || (e.hasTransform && "none" === i.transform) || (t && "none" === t)
		? i.removeProperty("transform")
		: t && (i.transform = t);
	let s = e.$measure;
	if (e.hasTransform && s !== e.$el) {
		let t = s.style,
			i = e.measuredInlineTransform;
		i && "" !== i ? (t.transform = i) : t.removeProperty("transform");
	}
	((e.measuredInlineTransform = null),
		null !== e.inlineTransition && (s$(e.$el, e.inlineTransition), (e.inlineTransition = null)),
		s !== e.$el &&
			null !== e.measuredInlineTransition &&
			(s$(s, e.measuredInlineTransition), (e.measuredInlineTransition = null)));
};
/** @line 607 */
(node) => {
	if (node.measuredIsRemoved || node.hasVisibilitySwap) {
		node.$el.style.removeProperty("display");
		node.$el.style.removeProperty("visibility");
		if (node.hasVisibilitySwap) {
			node.$measure.style.removeProperty("display");
			node.$measure.style.removeProperty("visibility");
		}
	}
	node.layout.pendingRemoval.delete(node.$el);
};
/** @line 607 */
(e) => {
	((e.measuredIsRemoved || e.hasVisibilitySwap) &&
		(e.$el.style.removeProperty("display"),
		e.$el.style.removeProperty("visibility"),
		e.hasVisibilitySwap &&
			(e.$measure.style.removeProperty("display"), e.$measure.style.removeProperty("visibility"))),
		e.layout.pendingRemoval.delete(e.$el));
};
/** @line 627 */
(node, targetNode, newState) => {
	targetNode.properties = /** @type {LayoutNodeProperties} */ { ...node.properties };
	targetNode.state = newState;
	targetNode.isTarget = node.isTarget;
	targetNode.hasTransform = node.hasTransform;
	targetNode.inlineTransforms = node.inlineTransforms;
	targetNode.measuredIsVisible = node.measuredIsVisible;
	targetNode.measuredDisplay = node.measuredDisplay;
	targetNode.measuredIsRemoved = node.measuredIsRemoved;
	targetNode.measuredHasDisplayNone = node.measuredHasDisplayNone;
	targetNode.measuredHasVisibilityHidden = node.measuredHasVisibilityHidden;
	targetNode.measuredIsScalable = node.measuredIsScalable;
	targetNode.measuredFillsBox = node.measuredFillsBox;
	targetNode.hasDisplayNone = node.hasDisplayNone;
	targetNode.isInlined = node.isInlined;
	targetNode.hasVisibilityHidden = node.hasVisibilityHidden;
	return targetNode;
};
/** @line 627 */
(e, t, s) => (
	(t.properties = { ...e.properties }),
	(t.state = s),
	(t.isTarget = e.isTarget),
	(t.hasTransform = e.hasTransform),
	(t.inlineTransforms = e.inlineTransforms),
	(t.measuredIsVisible = e.measuredIsVisible),
	(t.measuredDisplay = e.measuredDisplay),
	(t.measuredIsRemoved = e.measuredIsRemoved),
	(t.measuredHasDisplayNone = e.measuredHasDisplayNone),
	(t.measuredHasVisibilityHidden = e.measuredHasVisibilityHidden),
	(t.measuredIsScalable = e.measuredIsScalable),
	(t.measuredFillsBox = e.measuredFillsBox),
	(t.hasDisplayNone = e.hasDisplayNone),
	(t.isInlined = e.isInlined),
	(t.hasVisibilityHidden = e.hasVisibilityHidden),
	t
);
/** @line 650 */
($el, properties) => {
	const style = $el.style;
	style.width = `${properties.width}px`;
	style.height = `${properties.height}px`;
	style.minWidth = `auto`;
	style.minHeight = `auto`;
	style.maxWidth = `none`;
	style.maxHeight = `none`;
};
/** @line 650 */
(e, t) => {
	let s = e.style;
	((s.width = `${t.width}px`),
		(s.height = `${t.height}px`),
		(s.minWidth = "auto"),
		(s.minHeight = "auto"),
		(s.maxWidth = "none"),
		(s.maxHeight = "none"));
};
/** @line 669 */
(oldNode, newNode) => {
	const { width: oldWidth, height: oldHeight } = oldNode.properties;
	const { width: newWidth, height: newHeight } = newNode.properties;
	if (
		!oldNode.measuredIsScalable ||
		!newNode.measuredIsScalable ||
		!oldWidth ||
		!oldHeight ||
		!newWidth ||
		!newHeight
	)
		return false;
	if (oldNode.measuredFillsBox && newNode.measuredFillsBox) return true;
	const ratio = oldWidth / newWidth / (oldHeight / newHeight);
	return ratio > 0.99 && ratio < 1.01;
};
/** @line 669 */
(e, t) => {
	let { width: s, height: i } = e.properties,
		{ width: r, height: o } = t.properties;
	if (!e.measuredIsScalable || !t.measuredIsScalable || !s || !i || !r || !o) return !1;
	if (e.measuredFillsBox && t.measuredFillsBox) return !0;
	let n = s / r / (i / o);
	return n > 0.99 && n < 1.01;
};
/** @line 704 */
(oldProperties, newProperties) => {
	const { a, b, c, d } = new DOMMatrix(
		/** @type {String} */
		oldProperties.transform,
	);
	const scaledOriginX =
		(oldProperties.width / newProperties.width) * newProperties.originX - oldProperties.originX;
	const scaledOriginY =
		(oldProperties.height / newProperties.height) * newProperties.originY - oldProperties.originY;
	const x =
		oldProperties.x +
		oldProperties.originX -
		newProperties.originX +
		a * scaledOriginX +
		c * scaledOriginY;
	const y =
		oldProperties.y +
		oldProperties.originY -
		newProperties.originY +
		b * scaledOriginX +
		d * scaledOriginY;
	return `${x}px ${y}px`;
};
/** @line 704 */
(e, t) => {
	let { a: s, b: i, c: r, d: o } = new DOMMatrix(e.transform),
		n = (e.width / t.width) * t.originX - e.originX,
		a = (e.height / t.height) * t.originY - e.originY,
		l = e.x + e.originX - t.originX + s * n + r * a,
		c = e.y + e.originY - t.originY + i * n + o * a;
	return `${l}px ${c}px`;
};
/** @line 718 */
({
	method(layout) {
		this.layout = layout;
		this.rootNode = null;
		this.rootNodes = /* @__PURE__ */ new Set();
		this.nodes = /* @__PURE__ */ new Map();
		this.scrollX = 0;
		this.scrollY = 0;
	},
});
/** @line 718 */
({
	method(t) {
		((this.layout = t),
			(this.rootNode = null),
			(this.rootNodes = new Set()),
			(this.nodes = new Map()),
			(this.scrollX = 0),
			(this.scrollY = 0));
	},
});
/** @line 736 */
({
	method() {
		this.forEachNode((node) => {
			this.layout.pendingRemoval.delete(node.$el);
			node.$el.removeAttribute("data-layout-id");
			node.$measure.removeAttribute("data-layout-id");
		});
		this.rootNode = null;
		this.rootNodes.clear();
		this.nodes.clear();
		return this;
	},
});
/** @line 736 */
({
	method() {
		return (
			this.forEachNode((t) => {
				(this.layout.pendingRemoval.delete(t.$el),
					t.$el.removeAttribute("data-layout-id"),
					t.$measure.removeAttribute("data-layout-id"));
			}),
			(this.rootNode = null),
			this.rootNodes.clear(),
			this.nodes.clear(),
			this
		);
	},
});
/** @line 772 */
({
	method(rootNode, cb) {
		let node = rootNode;
		let i = 0;
		while (node) {
			cb(node, i++);
			if (node._head) {
				node = node._head;
			} else if (node._next) {
				node = node._next;
			} else {
				while (node && !node._next) {
					node = node.parentNode;
				}
				if (node) node = node._next;
			}
		}
	},
});
/** @line 772 */
({
	method(t, s) {
		let i = t,
			r = 0;
		for (; i;)
			if ((s(i, r++), i._head)) i = i._head;
			else if (i._next) i = i._next;
			else {
				for (; i && !i._next;) i = i.parentNode;
				i && (i = i._next);
			}
	},
});
/** @line 811 */
({
	method($el, parentNode) {
		if (!$el || $el.nodeType !== 1) return null;
		if (!this.layout.transitionMuteStore.has($el))
			this.layout.transitionMuteStore.set($el, muteElementTransition($el));
		const stack = [$el, parentNode];
		const root = this.layout.root;
		let firstNode = null;
		while (stack.length) {
			const $parent =
				/** @type {LayoutNode|null} */
				stack.pop();
			const $current =
				/** @type {DOMTarget|null} */
				stack.pop();
			if (!$current || $current.nodeType !== 1 || isSvg($current)) continue;
			const skipMeasurements = $parent ? $parent.measuredIsRemoved : false;
			const computedStyle = skipMeasurements ? hiddenComputedStyle : getComputedStyle($current);
			const hasDisplayNone = skipMeasurements ? true : computedStyle.display === "none";
			const hasVisibilityHidden = skipMeasurements ? true : computedStyle.visibility === "hidden";
			const isVisible = !hasDisplayNone && !hasVisibilityHidden;
			const existingId = $current.dataset.layoutId;
			const isInsideRoot = isElementInRoot(root, $current);
			let node = existingId ? this.nodes.get(existingId) : null;
			if (node && node.$el !== $current) {
				const nodeInsideRoot = isElementInRoot(root, node.$el);
				const measuredVisible = node.measuredIsVisible;
				const shouldReassignNode =
					!nodeInsideRoot && (isInsideRoot || (!isInsideRoot && !measuredVisible && isVisible));
				const shouldReuseMeasurements = nodeInsideRoot && !measuredVisible && isVisible;
				if (shouldReassignNode) {
					detachNode(node);
					node = createNode($current, $parent, this, node);
				} else if (shouldReuseMeasurements) {
					recordNodeState(node, $current, computedStyle, skipMeasurements);
					let $child2 = $current.lastElementChild;
					while ($child2) {
						stack.push(
							/** @type {DOMTarget} */
							$child2,
							node,
						);
						$child2 = $child2.previousElementSibling;
					}
					if (!firstNode) firstNode = node;
					continue;
				} else {
					let $child2 = $current.lastElementChild;
					while ($child2) {
						stack.push(
							/** @type {DOMTarget} */
							$child2,
							$parent,
						);
						$child2 = $child2.previousElementSibling;
					}
					if (!firstNode) firstNode = node;
					continue;
				}
			} else {
				node = createNode($current, $parent, this, node);
			}
			node.branchAdded = false;
			node.branchRemoved = false;
			node.branchNotRendered = false;
			node.isTarget = false;
			node.sizeChanged = false;
			node.hasVisibilityHidden = hasVisibilityHidden;
			node.hasDisplayNone = hasDisplayNone;
			node.hasVisibilitySwap =
				(hasVisibilityHidden && !node.measuredHasVisibilityHidden) ||
				(hasDisplayNone && !node.measuredHasDisplayNone);
			this.nodes.set(node.id, node);
			node.parentNode = $parent || null;
			node._prev = null;
			node._next = null;
			if ($parent) {
				this.rootNodes.delete(node);
				if (!$parent._head) {
					$parent._head = node;
					$parent._tail = node;
				} else {
					$parent._tail._next = node;
					node._prev = $parent._tail;
					$parent._tail = node;
				}
			} else {
				this.rootNodes.add(node);
			}
			recordNodeState(node, node.$el, computedStyle, skipMeasurements);
			let $child = $current.lastElementChild;
			while ($child) {
				stack.push(
					/** @type {DOMTarget} */
					$child,
					node,
				);
				$child = $child.previousElementSibling;
			}
			if (!firstNode) firstNode = node;
		}
		return firstNode;
	},
});
/** @line 811 */
({
	method(t, s) {
		if (!t || t.nodeType !== 1) return null;
		this.layout.transitionMuteStore.has(t) || this.layout.transitionMuteStore.set(t, Fs(t));
		let i = [t, s],
			r = this.layout.root,
			o = null;
		for (; i.length;) {
			let n = i.pop(),
				a = i.pop();
			if (!a || a.nodeType !== 1 || ts(a)) continue;
			let l = n ? n.measuredIsRemoved : !1,
				c = l ? sl : getComputedStyle(a),
				h = l ? !0 : c.display === "none",
				u = l ? !0 : c.visibility === "hidden",
				d = !h && !u,
				m = a.dataset.layoutId,
				p = pr(r, a),
				f = m ? this.nodes.get(m) : null;
			if (f && f.$el !== a) {
				let T = pr(r, f.$el),
					b = f.measuredIsVisible,
					w = !T && (p || (!p && !b && d)),
					x = T && !b && d;
				if (w) (il(f), (f = Mn(a, n, this, f)));
				else if (x) {
					Fn(f, a, c, l);
					let N = a.lastElementChild;
					for (; N;) (i.push(N, f), (N = N.previousElementSibling));
					o || (o = f);
					continue;
				} else {
					let N = a.lastElementChild;
					for (; N;) (i.push(N, n), (N = N.previousElementSibling));
					o || (o = f);
					continue;
				}
			} else f = Mn(a, n, this, f);
			((f.branchAdded = !1),
				(f.branchRemoved = !1),
				(f.branchNotRendered = !1),
				(f.isTarget = !1),
				(f.sizeChanged = !1),
				(f.hasVisibilityHidden = u),
				(f.hasDisplayNone = h),
				(f.hasVisibilitySwap =
					(u && !f.measuredHasVisibilityHidden) || (h && !f.measuredHasDisplayNone)),
				this.nodes.set(f.id, f),
				(f.parentNode = n || null),
				(f._prev = null),
				(f._next = null),
				n
					? (this.rootNodes.delete(f),
						n._head
							? ((n._tail._next = f), (f._prev = n._tail), (n._tail = f))
							: ((n._head = f), (n._tail = f)))
					: this.rootNodes.add(f),
				Fn(f, f.$el, c, l));
			let g = a.lastElementChild;
			for (; g;) (i.push(g, f), (g = g.previousElementSibling));
			o || (o = f);
		}
		return o;
	},
});
/** @line 811 */
({
	method(e, t) {
		if (!e || 1 !== e.nodeType) return null;
		this.layout.transitionMuteStore.has(e) || this.layout.transitionMuteStore.set(e, sk(e));
		let i = [e, t],
			s = this.layout.root,
			r = null;
		for (; i.length;) {
			let e = i.pop(),
				t = i.pop();
			if (!t || 1 !== t.nodeType || q(t)) continue;
			let n = !!e && e.measuredIsRemoved,
				a = n ? sN : getComputedStyle(t),
				l = !!n || "none" === a.display,
				o = !!n || "hidden" === a.visibility,
				h = !l && !o,
				d = t.dataset.layoutId,
				u = sw(s, t),
				p = d ? this.nodes.get(d) : null;
			if (p && p.$el !== t) {
				let l = sw(s, p.$el),
					o = p.measuredIsVisible,
					d = !l && (u || (!u && !o && h)),
					c = l && !o && h;
				if (d) (sD(p), (p = sI(t, e, this, p)));
				else if (c) {
					sL(p, t, a, n);
					let e = t.lastElementChild;
					for (; e;) (i.push(e, p), (e = e.previousElementSibling));
					r || (r = p);
					continue;
				} else {
					let s = t.lastElementChild;
					for (; s;) (i.push(s, e), (s = s.previousElementSibling));
					r || (r = p);
					continue;
				}
			} else p = sI(t, e, this, p);
			((p.branchAdded = !1),
				(p.branchRemoved = !1),
				(p.branchNotRendered = !1),
				(p.isTarget = !1),
				(p.sizeChanged = !1),
				(p.hasVisibilityHidden = o),
				(p.hasDisplayNone = l),
				(p.hasVisibilitySwap =
					(o && !p.measuredHasVisibilityHidden) || (l && !p.measuredHasDisplayNone)),
				this.nodes.set(p.id, p),
				(p.parentNode = e || null),
				(p._prev = null),
				(p._next = null),
				e
					? (this.rootNodes.delete(p),
						e._head ? ((e._tail._next = p), (p._prev = e._tail)) : (e._head = p),
						(e._tail = p))
					: this.rootNodes.add(p),
				sL(p, p.$el, a, n));
			let c = t.lastElementChild;
			for (; c;) (i.push(c, p), (c = c.previousElementSibling));
			r || (r = p);
		}
		return r;
	},
});
/** @line 921 */
({
	method($el, candidates) {
		if (!$el || $el === this.layout.root) return null;
		const existingId = $el.dataset.layoutId;
		const existingNode = existingId ? this.nodes.get(existingId) : null;
		if (existingNode && existingNode.$el === $el) return existingNode;
		let parentNode = null;
		let $ancestor = $el.parentElement;
		while ($ancestor && $ancestor !== this.layout.root) {
			if (candidates.has($ancestor)) {
				parentNode = this.ensureDetachedNode($ancestor, candidates);
				break;
			}
			$ancestor = $ancestor.parentElement;
		}
		return this.registerElement($el, parentNode);
	},
});
/** @line 921 */
({
	method(t, s) {
		if (!t || t === this.layout.root) return null;
		let i = t.dataset.layoutId,
			r = i ? this.nodes.get(i) : null;
		if (r && r.$el === t) return r;
		let o = null,
			n = t.parentElement;
		for (; n && n !== this.layout.root;) {
			if (s.has(n)) {
				o = this.ensureDetachedNode(n, s);
				break;
			}
			n = n.parentElement;
		}
		return this.registerElement(t, o);
	},
});
/** @line 941 */
({
	method() {
		const layout = this.layout;
		const children = layout.children;
		const root = layout.root;
		const toParse = isArr(children) ? children : [children];
		const scoped = [];
		const scopeRoot = children === "*" ? root : scope.root;
		const rootAncestorTransformStore = [];
		let $ancestor = root.parentElement;
		while ($ancestor && $ancestor.nodeType === 1) {
			const computedStyle = getComputedStyle($ancestor);
			if (computedStyle.transform && computedStyle.transform !== "none") {
				const inlineTransform = $ancestor.style.transform || "";
				const inlineTransition = muteElementTransition($ancestor);
				rootAncestorTransformStore.push($ancestor, inlineTransform, inlineTransition);
				$ancestor.style.transform = "none";
			}
			$ancestor = $ancestor.parentElement;
		}
		for (let i = 0, l = toParse.length; i < l; i++) {
			const child = toParse[i];
			scoped[i] = isStr(child) ? scopeRoot.querySelectorAll(child) : child;
		}
		const parsedChildren = registerTargets(scoped);
		this.nodes.clear();
		this.rootNodes.clear();
		const rootNode = this.registerElement(root, null);
		rootNode.isTarget = true;
		this.rootNode = rootNode;
		const inRootNodeIds = /* @__PURE__ */ new Set();
		let index = 0;
		const allNodeTargets = [];
		this.nodes.forEach((node) => {
			allNodeTargets.push(node.$el);
		});
		this.nodes.forEach((node, id) => {
			node.index = index++;
			node.targets = allNodeTargets;
			if (node && node.measuredIsInsideRoot) {
				inRootNodeIds.add(id);
			}
		});
		const detachedElementsLookup = /* @__PURE__ */ new Set();
		const orderedDetachedElements = [];
		for (let i = 0, l = parsedChildren.length; i < l; i++) {
			const $el = parsedChildren[i];
			if (!$el || $el.nodeType !== 1 || $el === root) continue;
			const insideRoot = isElementInRoot(root, $el);
			if (!insideRoot) {
				const layoutNodeId = $el.dataset.layoutId;
				if (!layoutNodeId || !inRootNodeIds.has(layoutNodeId)) continue;
			}
			if (!detachedElementsLookup.has($el)) {
				detachedElementsLookup.add($el);
				orderedDetachedElements.push($el);
			}
		}
		for (let i = 0, l = orderedDetachedElements.length; i < l; i++) {
			this.ensureDetachedNode(orderedDetachedElements[i], detachedElementsLookup);
		}
		for (let i = 0, l = parsedChildren.length; i < l; i++) {
			const $el = parsedChildren[i];
			const node = this.getNode($el);
			if (node) {
				let cur = node;
				while (cur) {
					if (cur.isTarget) break;
					cur.isTarget = true;
					cur = cur.parentNode;
				}
			}
		}
		this.scrollX = window.scrollX;
		this.scrollY = window.scrollY;
		this.forEachNode(restoreNodeTransform);
		for (let i = 0, l = rootAncestorTransformStore.length; i < l; i += 3) {
			const $el =
				/** @type {DOMTarget} */
				rootAncestorTransformStore[i];
			const inlineTransform =
				/** @type {String} */
				rootAncestorTransformStore[i + 1];
			const inlineTransition =
				/** @type {String|null} */
				rootAncestorTransformStore[i + 2];
			if (inlineTransform && inlineTransform !== "") {
				$el.style.transform = inlineTransform;
			} else {
				$el.style.removeProperty("transform");
			}
			restoreElementTransition($el, inlineTransition);
		}
		return this;
	},
});
/** @line 941 */
({
	method() {
		let t = this.layout,
			s = t.children,
			i = t.root,
			r = Nt(s) ? s : [s],
			o = [],
			n = s === "*" ? i : xt.root,
			a = [],
			l = i.parentElement;
		for (; l && l.nodeType === 1;) {
			let g = getComputedStyle(l);
			if (g.transform && g.transform !== "none") {
				let T = l.style.transform || "",
					b = Fs(l);
				(a.push(l, T, b), (l.style.transform = "none"));
			}
			l = l.parentElement;
		}
		for (let g = 0, T = r.length; g < T; g++) {
			let b = r[g];
			o[g] = bt(b) ? n.querySelectorAll(b) : b;
		}
		let c = de(o);
		(this.nodes.clear(), this.rootNodes.clear());
		let h = this.registerElement(i, null);
		((h.isTarget = !0), (this.rootNode = h));
		let u = new Set(),
			d = 0,
			m = [];
		(this.nodes.forEach((g) => {
			m.push(g.$el);
		}),
			this.nodes.forEach((g, T) => {
				((g.index = d++), (g.targets = m), g && g.measuredIsInsideRoot && u.add(T));
			}));
		let p = new Set(),
			f = [];
		for (let g = 0, T = c.length; g < T; g++) {
			let b = c[g];
			if (!b || b.nodeType !== 1 || b === i) continue;
			if (!pr(i, b)) {
				let x = b.dataset.layoutId;
				if (!x || !u.has(x)) continue;
			}
			p.has(b) || (p.add(b), f.push(b));
		}
		for (let g = 0, T = f.length; g < T; g++) this.ensureDetachedNode(f[g], p);
		for (let g = 0, T = c.length; g < T; g++) {
			let b = c[g],
				w = this.getNode(b);
			if (w) {
				let x = w;
				for (; x && !x.isTarget;) ((x.isTarget = !0), (x = x.parentNode));
			}
		}
		((this.scrollX = window.scrollX), (this.scrollY = window.scrollY), this.forEachNode(Yn));
		for (let g = 0, T = a.length; g < T; g += 3) {
			let b = a[g],
				w = a[g + 1],
				x = a[g + 2];
			(w && w !== "" ? (b.style.transform = w) : b.style.removeProperty("transform"), gr(b, x));
		}
		return this;
	},
});
/** @line 941 */
({
	method() {
		let e = this.layout,
			t = e.children,
			i = e.root,
			s = F(t) ? t : [t],
			r = [],
			n = "*" === t ? i : A.root,
			a = [],
			l = i.parentElement;
		for (; l && 1 === l.nodeType;) {
			let e = getComputedStyle(l);
			if (e.transform && "none" !== e.transform) {
				let e = l.style.transform || "",
					t = sk(l);
				(a.push(l, e, t), (l.style.transform = "none"));
			}
			l = l.parentElement;
		}
		for (let e = 0, t = s.length; e < t; e++) {
			let t = s[e];
			r[e] = Y(t) ? n.querySelectorAll(t) : t;
		}
		let o = ta(r);
		(this.nodes.clear(), this.rootNodes.clear());
		let h = this.registerElement(i, null);
		((h.isTarget = !0), (this.rootNode = h));
		let d = new Set(),
			u = 0,
			p = [];
		(this.nodes.forEach((e) => {
			p.push(e.$el);
		}),
			this.nodes.forEach((e, t) => {
				((e.index = u++), (e.targets = p), e && e.measuredIsInsideRoot && d.add(t));
			}));
		let c = new Set(),
			m = [];
		for (let e = 0, t = o.length; e < t; e++) {
			let t = o[e];
			if (t && 1 === t.nodeType && t !== i) {
				if (!sw(i, t)) {
					let e = t.dataset.layoutId;
					if (!e || !d.has(e)) continue;
				}
				c.has(t) || (c.add(t), m.push(t));
			}
		}
		for (let e = 0, t = m.length; e < t; e++) this.ensureDetachedNode(m[e], c);
		for (let e = 0, t = o.length; e < t; e++) {
			let t = o[e],
				i = this.getNode(t);
			if (i) {
				let e = i;
				for (; e && !e.isTarget;) ((e.isTarget = !0), (e = e.parentNode));
			}
		}
		((this.scrollX = window.scrollX), (this.scrollY = window.scrollY), this.forEachNode(sO));
		for (let e = 0, t = a.length; e < t; e += 3) {
			let t = a[e],
				i = a[e + 1],
				s = a[e + 2];
			(i && "" !== i ? (t.style.transform = i) : t.style.removeProperty("transform"), s$(t, s));
		}
		return this;
	},
});
/** @line 1056 */
(function splitPropertiesFromParams(params) {
	const properties = {};
	const parameters = {};
	for (let name in params) {
		const value = params[name];
		const isEase = name === "ease";
		const isTiming = name === "duration" || name === "delay";
		if (isTiming || isEase) {
			if (isEase) {
				parameters[name] = /** @type {EasingParam} */ value;
			} else {
				parameters[name] = /** @type {Number|FunctionValue} */ value;
			}
		} else {
			properties[name] = /** @type {Number|String} */ value;
		}
	}
	return [properties, parameters];
});
/** @line 1056 */
(function Os(e) {
	let t = {},
		s = {};
	for (let i in e) {
		let r = e[i],
			o = i === "ease";
		i === "duration" || i === "delay" || o ? (s[i] = r) : (t[i] = r);
	}
	return [t, s];
});
/** @line 1056 */
(function sU(e) {
	let t = {},
		i = {};
	for (let s in e) {
		let r = e[s],
			n = "ease" === s;
		"duration" === s || "delay" === s || n ? (i[s] = r) : (t[s] = r);
	}
	return [t, i];
});
/** @line 1083 */
({
	method(root, params = {}) {
		if (scope.current) scope.current.register(this);
		const swapAtSplitParams = splitPropertiesFromParams(params.swapAt);
		const enterFromSplitParams = splitPropertiesFromParams(params.enterFrom);
		const leaveToSplitParams = splitPropertiesFromParams(params.leaveTo);
		const transitionProperties = params.properties;
		params.duration = setValue(params.duration, fromMs(350));
		params.delay = setValue(params.delay, 0);
		params.ease = setValue(params.ease, "inOut(3.5)");
		this.params = params;
		this.root = /** @type {DOMTarget} */ registerTargets(root)[0];
		this.id = params.id || layoutId++;
		this.children = params.children || "*";
		this.absoluteCoords = false;
		this.swapAtParams = mergeObjects(params.swapAt || { opacity: 0 }, { ease: "inOut(1.75)" });
		this.enterFromParams = params.enterFrom || { opacity: 0 };
		this.leaveToParams = params.leaveTo || { opacity: 0 };
		this.properties = /* @__PURE__ */ new Set([
			"opacity",
			"fontSize",
			"color",
			"backgroundColor",
			"borderRadius",
			"border",
			"filter",
			"clipPath",
		]);
		if (swapAtSplitParams[0]) for (let name in swapAtSplitParams[0]) this.properties.add(name);
		if (enterFromSplitParams[0])
			for (let name in enterFromSplitParams[0]) this.properties.add(name);
		if (leaveToSplitParams[0]) for (let name in leaveToSplitParams[0]) this.properties.add(name);
		if (transitionProperties)
			for (let i = 0, l = transitionProperties.length; i < l; i++)
				this.properties.add(transitionProperties[i]);
		this.recordedProperties = /* @__PURE__ */ new Set([
			"display",
			"visibility",
			"translate",
			"position",
			"left",
			"top",
			"marginLeft",
			"marginTop",
			"width",
			"height",
			"maxWidth",
			"maxHeight",
			"minWidth",
			"minHeight",
		]);
		this.properties.forEach((prop) => this.recordedProperties.add(prop));
		this.pendingRemoval = /* @__PURE__ */ new WeakSet();
		this.transitionMuteStore = /* @__PURE__ */ new Map();
		this.oldState = new LayoutSnapshot(this);
		this.newState = new LayoutSnapshot(this);
		this.timeline = null;
		this.transformAnimation = null;
		this.animating = [];
		this.swapping = [];
		this.leaving = [];
		this.entering = [];
		this.oldState.record();
		restoreLayoutTransition(this.transitionMuteStore);
	},
});
/** @line 1083 */
({
	method(t, s = {}) {
		xt.current && xt.current.register(this);
		let i = Os(s.swapAt),
			r = Os(s.enterFrom),
			o = Os(s.leaveTo),
			n = s.properties;
		if (
			((s.duration = C(s.duration, ct(350))),
			(s.delay = C(s.delay, 0)),
			(s.ease = C(s.ease, "inOut(3.5)")),
			(this.params = s),
			(this.root = de(t)[0]),
			(this.id = s.id || Qa++),
			(this.children = s.children || "*"),
			(this.absoluteCoords = !1),
			(this.swapAtParams = se(s.swapAt || { opacity: 0 }, { ease: "inOut(1.75)" })),
			(this.enterFromParams = s.enterFrom || { opacity: 0 }),
			(this.leaveToParams = s.leaveTo || { opacity: 0 }),
			(this.properties = new Set([
				"opacity",
				"fontSize",
				"color",
				"backgroundColor",
				"borderRadius",
				"border",
				"filter",
				"clipPath",
			])),
			i[0])
		)
			for (let a in i[0]) this.properties.add(a);
		if (r[0]) for (let a in r[0]) this.properties.add(a);
		if (o[0]) for (let a in o[0]) this.properties.add(a);
		if (n) for (let a = 0, l = n.length; a < l; a++) this.properties.add(n[a]);
		((this.recordedProperties = new Set([
			"display",
			"visibility",
			"translate",
			"position",
			"left",
			"top",
			"marginLeft",
			"marginTop",
			"width",
			"height",
			"maxWidth",
			"maxHeight",
			"minWidth",
			"minHeight",
		])),
			this.properties.forEach((a) => this.recordedProperties.add(a)),
			(this.pendingRemoval = new WeakSet()),
			(this.transitionMuteStore = new Map()),
			(this.oldState = new Ls(this)),
			(this.newState = new Ls(this)),
			(this.timeline = null),
			(this.transformAnimation = null),
			(this.animating = []),
			(this.swapping = []),
			(this.leaving = []),
			(this.entering = []),
			this.oldState.record(),
			mr(this.transitionMuteStore));
	},
});
/** @line 1173 */
({
	method() {
		this.root.classList.remove("is-animated");
		if (this.timeline) {
			this.timeline.complete();
			this.timeline = null;
		}
		if (this.transformAnimation) {
			this.transformAnimation.complete();
			this.transformAnimation = null;
		}
		this.animating.length = this.swapping.length = this.leaving.length = this.entering.length = 0;
		this.oldState.revert();
		this.newState.revert();
		requestAnimationFrame(() => restoreLayoutTransition(this.transitionMuteStore));
		return this;
	},
});
/** @line 1173 */
({
	method() {
		return (
			this.root.classList.remove("is-animated"),
			this.timeline && (this.timeline.complete(), (this.timeline = null)),
			this.transformAnimation &&
				(this.transformAnimation.complete(), (this.transformAnimation = null)),
			(this.animating.length =
				this.swapping.length =
				this.leaving.length =
				this.entering.length =
					0),
			this.oldState.revert(),
			this.newState.revert(),
			requestAnimationFrame(() => mr(this.transitionMuteStore)),
			this
		);
	},
});
/** @line 1193 */
({
	method() {
		if (this.transformAnimation) {
			this.transformAnimation.cancel();
			this.transformAnimation = null;
		}
		const useFreshSnapshots = !!(globals.editor && globals.editor.addLayoutTransition);
		if (useFreshSnapshots) this.oldState = new LayoutSnapshot(this);
		this.oldState.record();
		if (this.timeline) {
			this.timeline.cancel();
			this.timeline = null;
		}
		this.newState.forEachRootNode(restoreNodeInlineStyles);
		if (useFreshSnapshots) this.newState = new LayoutSnapshot(this);
		return this;
	},
});
/** @line 1193 */
({
	method() {
		this.transformAnimation && (this.transformAnimation.cancel(), (this.transformAnimation = null));
		let t = !!(O.editor && O.editor.addLayoutTransition);
		return (
			t && (this.oldState = new Ls(this)),
			this.oldState.record(),
			this.timeline && (this.timeline.cancel(), (this.timeline = null)),
			this.newState.forEachRootNode(go),
			t && (this.newState = new Ls(this)),
			this
		);
	},
});
/** @line 1217 */
({
	method(params = {}) {
		const editor = globals.editor;
		if (editor && editor.addLayoutTransition)
			return editor.addLayoutTransition(
				this,
				params,
				"animate",
				createLayoutTransitionBuilder(this),
			);
		const editorTransition =
			activeLayoutTransition && activeLayoutTransition.oldState.layout === this
				? activeLayoutTransition
				: null;
		const editorControlled = !!(editorTransition && !isUnd(params.id));
		const oldState = editorTransition ? editorTransition.oldState : this.oldState;
		const newState = editorTransition ? editorTransition.newState : this.newState;
		if (editorTransition && newState.rootNode) {
			if (this.transformAnimation) {
				this.transformAnimation.cancel();
				this.transformAnimation = null;
			}
			newState.forEachRootNode(restoreNodeInlineStyles);
			newState.forEachNode(restoreNodeTransform);
			this.root.classList.remove("is-animated");
		}
		let transformAnimation = null;
		let timeline = null;
		const animationTimings = {
			ease: setValue(params.ease, this.params.ease),
			delay: setValue(params.delay, this.params.delay),
			duration: setValue(params.duration, this.params.duration),
		};
		const tlParams = {
			id: this.id,
		};
		const onComplete = setValue(params.onComplete, this.params.onComplete);
		const onPause = setValue(params.onPause, this.params.onPause);
		for (let name in defaults) {
			if (name !== "ease" && name !== "duration" && name !== "delay") {
				if (!isUnd(params[name])) {
					tlParams[name] = params[name];
				} else if (!isUnd(this.params[name])) {
					tlParams[name] = this.params[name];
				}
			}
		}
		tlParams.muted = false;
		tlParams.onComplete = () => {
			const ap =
				/** @type {ScrollObserver} */
				params.autoplay;
			if (ap && ap.linked) {
				if (onComplete) onComplete(timeline);
				return;
			}
			if (transformAnimation) transformAnimation.cancel();
			newState.forEachRootNode((node) => {
				restoreNodeVisualState(node);
				restoreNodeInlineStyles(node);
			});
			for (let i = 0, l = transformed.length; i < l; i++) {
				const $el = transformed[i];
				const inlineTransforms = newState.getNode($el).inlineTransforms;
				if (inlineTransforms) {
					$el.style.transform = inlineTransforms;
				} else {
					$el.style.removeProperty("transform");
				}
			}
			if (this.root.classList.contains("is-animated")) {
				this.root.classList.remove("is-animated");
				if (onComplete) onComplete(timeline);
			}
			requestAnimationFrame(() => {
				if (this.root.classList.contains("is-animated")) return;
				restoreLayoutTransition(this.transitionMuteStore);
			});
		};
		tlParams.onPause = () => {
			const ap =
				/** @type {ScrollObserver} */
				params.autoplay;
			const isScrollLinked = ap && ap.linked;
			if (isScrollLinked) {
				if (onComplete) onComplete(timeline);
				if (onPause) onPause(timeline);
				return;
			}
			if (editorControlled) {
				if (onPause && this.root.classList.contains("is-animated")) onPause(timeline);
				return;
			}
			if (!this.root.classList.contains("is-animated")) return;
			if (transformAnimation) transformAnimation.cancel();
			newState.forEachRootNode(restoreNodeVisualState);
			this.root.classList.remove("is-animated");
			if (onComplete) onComplete(timeline);
			if (onPause) onPause(timeline);
		};
		tlParams.composition = false;
		const swapAtParams = mergeObjects(
			mergeObjects(params.swapAt || {}, this.swapAtParams),
			animationTimings,
		);
		const enterFromParams = mergeObjects(
			mergeObjects(params.enterFrom || {}, this.enterFromParams),
			animationTimings,
		);
		const leaveToParams = mergeObjects(
			mergeObjects(params.leaveTo || {}, this.leaveToParams),
			animationTimings,
		);
		const [swapAtProps, swapAtTimings] = splitPropertiesFromParams(swapAtParams);
		const [enterFromProps, enterFromTimings] = splitPropertiesFromParams(enterFromParams);
		const [leaveToProps, leaveToTimings] = splitPropertiesFromParams(leaveToParams);
		const animating = this.animating;
		const swapping = this.swapping;
		const entering = this.entering;
		const leaving = this.leaving;
		const pendingRemoval = this.pendingRemoval;
		animating.length = swapping.length = entering.length = leaving.length = 0;
		oldState.forEachRootNode(muteNodeTransition);
		if (!editorTransition || !newState.rootNode) {
			newState.record();
			newState.forEachRootNode(recordNodeInlineStyles);
		}
		if (editorControlled) {
			this.oldState = oldState;
			this.newState = newState;
		}
		const targets = [];
		const animated = [];
		const transformed = [];
		const animatedSwap = [];
		const rootNode = newState.rootNode;
		const $root = rootNode.$el;
		newState.forEachRootNode((node) => {
			const $el = node.$el;
			const id = node.id;
			const parent = node.parentNode;
			const parentAdded = parent ? parent.branchAdded : false;
			const parentRemoved = parent ? parent.branchRemoved : false;
			const parentNotRendered = parent ? parent.branchNotRendered : false;
			let oldStateNode = oldState.nodes.get(id);
			const hasNoOldState = !oldStateNode;
			if (hasNoOldState) {
				oldStateNode = cloneNodeProperties(
					node,
					/** @type {LayoutNode} */
					{},
					oldState,
				);
				oldState.nodes.set(id, oldStateNode);
				oldStateNode.measuredIsRemoved = true;
			} else if (oldStateNode.measuredIsRemoved && !node.measuredIsRemoved) {
				cloneNodeProperties(node, oldStateNode, oldState);
				oldStateNode.measuredIsRemoved = true;
			}
			const oldParentNode = oldStateNode.parentNode;
			const oldParentId = oldParentNode ? oldParentNode.id : null;
			const newParentId = parent ? parent.id : null;
			const parentChanged = oldParentId !== newParentId;
			const elementChanged = oldStateNode.$el !== node.$el;
			const wasRemovedBefore = oldStateNode.measuredIsRemoved;
			const isRemovedNow = node.measuredIsRemoved;
			if (
				!oldStateNode.measuredIsRemoved &&
				!isRemovedNow &&
				!hasNoOldState &&
				(parentChanged || elementChanged)
			) {
				const oldAbsoluteLeft = oldStateNode.properties.left;
				const oldAbsoluteTop = oldStateNode.properties.top;
				const newParent = parent || newState.rootNode;
				const oldParent = newParent.id ? oldState.nodes.get(newParent.id) : null;
				const parentLeft = oldParent ? oldParent.properties.left : newParent.properties.left;
				const parentTop = oldParent ? oldParent.properties.top : newParent.properties.top;
				const borderLeft = oldParent
					? oldParent.properties.clientLeft
					: newParent.properties.clientLeft;
				const borderTop = oldParent
					? oldParent.properties.clientTop
					: newParent.properties.clientTop;
				oldStateNode.properties.x = oldAbsoluteLeft - parentLeft - borderLeft;
				oldStateNode.properties.y = oldAbsoluteTop - parentTop - borderTop;
			}
			if (node.hasVisibilitySwap) {
				if (node.hasVisibilityHidden) {
					node.$el.style.visibility = "visible";
					node.$measure.style.visibility = "hidden";
				}
				if (node.hasDisplayNone) {
					node.$el.style.display = oldStateNode.measuredDisplay || node.measuredDisplay || "";
					node.$measure.style.visibility = "hidden";
				}
			}
			const wasPendingRemoval = pendingRemoval.has($el);
			const wasVisibleBefore = oldStateNode.measuredIsVisible;
			const isVisibleNow = node.measuredIsVisible;
			const becomeVisible = !wasVisibleBefore && isVisibleNow && !parentNotRendered;
			const topLevelAdded =
				!isRemovedNow && (wasRemovedBefore || wasPendingRemoval) && !parentAdded;
			const newlyRemoved = isRemovedNow && !wasRemovedBefore && !parentRemoved;
			const topLevelRemoved = newlyRemoved || (isRemovedNow && wasPendingRemoval && !parentRemoved);
			node.branchAdded = parentAdded || topLevelAdded;
			node.branchRemoved = parentRemoved || topLevelRemoved;
			node.branchNotRendered = parentNotRendered || isRemovedNow;
			if (isRemovedNow && wasVisibleBefore) {
				node.$el.style.display = oldStateNode.measuredDisplay;
				node.$el.style.visibility = "visible";
				cloneNodeProperties(oldStateNode, node, newState);
			}
			if (newlyRemoved) {
				if (node.isTarget) {
					leaving.push($el);
					node.isLeaving = true;
				}
				pendingRemoval.add($el);
			} else if (!isRemovedNow && wasPendingRemoval) {
				pendingRemoval.delete($el);
			}
			if ((topLevelAdded && !parentNotRendered) || becomeVisible) {
				updateNodeProperties(oldStateNode, enterFromProps);
				if (node.isTarget) {
					entering.push($el);
					node.isEntering = true;
				}
			} else if (topLevelRemoved && !parentNotRendered) {
				updateNodeProperties(node, leaveToProps);
			}
			if (node !== rootNode && node.isTarget && !node.isEntering && !node.isLeaving) {
				animating.push($el);
			}
			targets.push($el);
		});
		let enteringIndex = 0;
		let leavingIndex = 0;
		let animatingIndex = 0;
		newState.forEachRootNode((node) => {
			const $el = node.$el;
			const parent = node.parentNode;
			const oldStateNode = oldState.nodes.get(node.id);
			const nodeProperties = node.properties;
			const oldStateNodeProperties = oldStateNode.properties;
			let animatedParent = parent !== rootNode && parent;
			while (animatedParent && !animatedParent.isTarget && animatedParent !== rootNode) {
				animatedParent = animatedParent.parentNode;
			}
			if (node === rootNode) {
				node.index = 0;
				node.targets = animating;
				updateNodeTimingParams(node, animationTimings);
			} else if (node.isEntering) {
				node.index = animatedParent ? animatedParent.index : enteringIndex;
				node.targets = animatedParent ? animating : entering;
				updateNodeTimingParams(node, enterFromTimings);
				enteringIndex++;
			} else if (node.isLeaving) {
				node.index = animatedParent ? animatedParent.index : leavingIndex;
				node.targets = animatedParent ? animating : leaving;
				leavingIndex++;
				updateNodeTimingParams(node, leaveToTimings);
			} else if (node.isTarget) {
				node.index = animatingIndex++;
				node.targets = animating;
				updateNodeTimingParams(node, animationTimings);
			} else {
				node.index = animatedParent ? animatedParent.index : 0;
				node.targets = animating;
				updateNodeTimingParams(node, swapAtTimings);
			}
			oldStateNode.index = node.index;
			oldStateNode.targets = node.targets;
			for (let prop in nodeProperties) {
				nodeProperties[prop] = getFunctionValue(
					nodeProperties[prop],
					$el,
					node.index,
					node.targets,
					null,
				);
				oldStateNodeProperties[prop] = getFunctionValue(
					oldStateNodeProperties[prop],
					$el,
					oldStateNode.index,
					oldStateNode.targets,
					null,
				);
			}
			const sizeTolerance = 1;
			const widthChanged =
				Math.abs(nodeProperties.width - oldStateNodeProperties.width) > sizeTolerance;
			const heightChanged =
				Math.abs(nodeProperties.height - oldStateNodeProperties.height) > sizeTolerance;
			node.sizeChanged = widthChanged || heightChanged;
			if (
				node.isTarget &&
				((!node.measuredIsRemoved && oldStateNode.measuredIsVisible) ||
					(node.measuredIsRemoved && node.measuredIsVisible))
			) {
				node.isScaling =
					node.sizeChanged &&
					node !== rootNode &&
					!node.isEntering &&
					!node.isLeaving &&
					!node.isInlined &&
					canScaleBetween(oldStateNode, node);
				if (
					nodeProperties.transform !== "none" ||
					oldStateNodeProperties.transform !== "none" ||
					node.isScaling
				) {
					node.hasTransform = true;
					transformed.push($el);
				}
				for (let prop in nodeProperties) {
					if (prop !== "transform" && nodeProperties[prop] !== oldStateNodeProperties[prop]) {
						animated.push($el);
						break;
					}
				}
			}
			if (!node.isTarget) {
				swapping.push($el);
				if (node.sizeChanged && parent && parent.isTarget && parent.sizeChanged) {
					if (swapAtProps.transform) {
						node.hasTransform = true;
						transformed.push($el);
					}
					animatedSwap.push($el);
				}
			}
		});
		const timingParams = {
			// Keep the child animations unmuted so a muted global default does not stop the layout.
			muted: false,
			delay: ($el) => newState.getNode($el).delay,
			duration: ($el) => newState.getNode($el).duration,
			ease: ($el) => newState.getNode($el).ease,
		};
		tlParams.defaults = timingParams;
		timeline = this.timeline = createTimeline(tlParams);
		if (!animated.length && !transformed.length && !swapping.length) {
			restoreLayoutTransition(this.transitionMuteStore);
			return this.timeline.complete();
		}
		if (targets.length) {
			this.root.classList.add("is-animated");
			for (let i = 0, l = targets.length; i < l; i++) {
				const $el = targets[i];
				const id = $el.dataset.layoutId;
				const oldNode = oldState.nodes.get(id);
				const newNode = newState.nodes.get(id);
				const oldNodeState = oldNode.properties;
				if (!newNode.isInlined) {
					if (oldNode.measuredDisplay === "grid" || newNode.measuredDisplay === "grid")
						$el.style.setProperty("display", "block", "important");
					if ($el !== $root || this.absoluteCoords) {
						$el.style.position = this.absoluteCoords ? "fixed" : "absolute";
						$el.style.left = "0px";
						$el.style.top = "0px";
						$el.style.marginLeft = "0px";
						$el.style.marginTop = "0px";
						$el.style.translate = `${oldNodeState.x}px ${oldNodeState.y}px`;
					}
					if ($el === $root && newNode.measuredPosition === "static") {
						$el.style.position = "relative";
						$el.style.left = "0px";
						$el.style.top = "0px";
					}
				}
				setElementSize($el, newNode.isScaling ? newNode.properties : oldNodeState);
			}
			if (oldState.scrollX !== window.scrollX || oldState.scrollY !== window.scrollY) {
				requestAnimationFrame(() => window.scrollTo(oldState.scrollX, oldState.scrollY));
			}
			for (let i = 0, l = animated.length; i < l; i++) {
				const $el = animated[i];
				const id = $el.dataset.layoutId;
				const oldNode = oldState.nodes.get(id);
				const newNode = newState.nodes.get(id);
				const oldNodeState = oldNode.properties;
				const newNodeState = newNode.properties;
				let nodeHasChanged = false;
				const animatedProps = {
					composition: "none",
				};
				if (!newNode.isScaling && oldNodeState.width !== newNodeState.width) {
					animatedProps.width = [oldNodeState.width, newNodeState.width];
					nodeHasChanged = true;
				}
				if (!newNode.isScaling && oldNodeState.height !== newNodeState.height) {
					animatedProps.height = [oldNodeState.height, newNodeState.height];
					nodeHasChanged = true;
				}
				if (!newNode.hasTransform && !newNode.isInlined) {
					animatedProps.translate = [
						`${oldNodeState.x}px ${oldNodeState.y}px`,
						`${newNodeState.x}px ${newNodeState.y}px`,
					];
					nodeHasChanged = true;
				}
				this.properties.forEach((prop) => {
					const oldVal = oldNodeState[prop];
					const newVal = newNodeState[prop];
					if (prop !== "transform" && oldVal !== newVal) {
						animatedProps[prop] = [oldVal, newVal];
						nodeHasChanged = true;
					}
				});
				if (nodeHasChanged) {
					this.timeline.add($el, animatedProps, 0);
				}
			}
		}
		if (swapping.length) {
			for (let i = 0, l = swapping.length; i < l; i++) {
				const $el = swapping[i];
				const oldNode = oldState.getNode($el);
				const oldNodeProps = oldNode.properties;
				setElementSize($el, oldNodeProps);
				if (!oldNode.isInlined) {
					$el.style.translate = `${oldNodeProps.x}px ${oldNodeProps.y}px`;
				}
				this.properties.forEach((prop) => {
					if (prop !== "transform") {
						$el.style[prop] = `${oldState.getComputedValue($el, prop)}`;
					}
				});
			}
			for (let i = 0, l = swapping.length; i < l; i++) {
				const $el = swapping[i];
				const newNode = newState.getNode($el);
				const newNodeProps = newNode.properties;
				this.timeline.call(
					() => {
						setElementSize($el, newNodeProps);
						if (!newNode.isInlined) {
							$el.style.translate = `${newNodeProps.x}px ${newNodeProps.y}px`;
						}
						this.properties.forEach((prop) => {
							if (prop !== "transform") {
								$el.style[prop] = `${newState.getComputedValue($el, prop)}`;
							}
						});
					},
					newNode.delay + newNode.duration / 2,
				);
			}
			if (animatedSwap.length) {
				const ease = parseEase(newState.nodes.get(animatedSwap[0].dataset.layoutId).ease);
				const inverseEased = (t) => 1 - ease(1 - t);
				const animatedSwapParams =
					/** @type {AnimationParams} */
					{};
				if (swapAtProps) {
					for (let prop in swapAtProps) {
						if (prop !== "transform") {
							animatedSwapParams[prop] = [
								{ from: ($el) => oldState.getComputedValue($el, prop), to: swapAtProps[prop] },
								{
									from: swapAtProps[prop],
									to: ($el) => newState.getComputedValue($el, prop),
									ease: inverseEased,
								},
							];
						}
					}
				}
				this.timeline.add(animatedSwap, animatedSwapParams, 0);
			}
		}
		const transformedLength = transformed.length;
		if (transformedLength) {
			for (let i = 0; i < transformedLength; i++) {
				const $el = transformed[i];
				const node = newState.getNode($el);
				const oldProperties = oldState.getNode($el).properties;
				if (node.isScaling) {
					$el.style.translate = getScaledStartTranslate(oldProperties, node.properties);
				} else if (!node.isInlined) {
					$el.style.translate = `${oldProperties.x}px ${oldProperties.y}px`;
				}
				$el.style.transform = node.isScaling
					? getScaledStartTransform(oldProperties, node.properties)
					: oldProperties.transform;
				if (animatedSwap.includes($el)) {
					node.ease = getFunctionValue(swapAtParams.ease, $el, node.index, node.targets, null);
					node.duration = getFunctionValue(
						swapAtParams.duration,
						$el,
						node.index,
						node.targets,
						null,
					);
				}
			}
			transformAnimation = this.transformAnimation = waapi.animate(transformed, {
				translate: ($el) => {
					const node = newState.getNode($el);
					if (node.isInlined) return "0px 0px";
					return `${newState.getComputedValue($el, "x")}px ${newState.getComputedValue($el, "y")}px`;
				},
				transform: ($el) => {
					const newValue = newState.getComputedValue($el, "transform");
					const oldValue = oldState.getComputedValue($el, "transform");
					const node = newState.getNode($el);
					if (node.isScaling)
						return [
							getScaledStartTransform(oldState.getNode($el).properties, node.properties),
							getScaledTransform(
								/** @type {String} */
								newValue,
								1,
								1,
							),
						];
					if (!animatedSwap.includes($el)) return [oldValue, newValue];
					return [
						oldValue,
						getFunctionValue(swapAtProps.transform, $el, node.index, node.targets, null),
						newValue,
					];
				},
				autoplay: false,
				// persist: true,
				...timingParams,
			});
			this.timeline.sync(transformAnimation, 0);
		}
		return this.timeline.init();
	},
});
/** @line 1217 */
({
	method(t = {}) {
		let s = O.editor;
		if (s && s.addLayoutTransition) return s.addLayoutTransition(this, t, "animate", Ln(this));
		let i = Ms && Ms.oldState.layout === this ? Ms : null,
			r = !!(i && !v(t.id)),
			o = i ? i.oldState : this.oldState,
			n = i ? i.newState : this.newState;
		i &&
			n.rootNode &&
			(this.transformAnimation &&
				(this.transformAnimation.cancel(), (this.transformAnimation = null)),
			n.forEachRootNode(go),
			n.forEachNode(Yn),
			this.root.classList.remove("is-animated"));
		let a = null,
			l = null,
			c = {
				ease: C(t.ease, this.params.ease),
				delay: C(t.delay, this.params.delay),
				duration: C(t.duration, this.params.duration),
			},
			h = { id: this.id },
			u = C(t.onComplete, this.params.onComplete),
			d = C(t.onPause, this.params.onPause);
		for (let y in Qe)
			y !== "ease" &&
				y !== "duration" &&
				y !== "delay" &&
				(v(t[y]) ? v(this.params[y]) || (h[y] = this.params[y]) : (h[y] = t[y]));
		((h.muted = !1),
			(h.onComplete = () => {
				let y = t.autoplay;
				if (y && y.linked) {
					u && u(l);
					return;
				}
				(a && a.cancel(),
					n.forEachRootNode((_) => {
						(Xn(_), go(_));
					}));
				for (let _ = 0, A = G.length; _ < A; _++) {
					let I = G[_],
						z = n.getNode(I).inlineTransforms;
					z ? (I.style.transform = z) : I.style.removeProperty("transform");
				}
				(this.root.classList.contains("is-animated") &&
					(this.root.classList.remove("is-animated"), u && u(l)),
					requestAnimationFrame(() => {
						this.root.classList.contains("is-animated") || mr(this.transitionMuteStore);
					}));
			}),
			(h.onPause = () => {
				let y = t.autoplay;
				if (y && y.linked) {
					(u && u(l), d && d(l));
					return;
				}
				if (r) {
					d && this.root.classList.contains("is-animated") && d(l);
					return;
				}
				this.root.classList.contains("is-animated") &&
					(a && a.cancel(),
					n.forEachRootNode(Xn),
					this.root.classList.remove("is-animated"),
					u && u(l),
					d && d(l));
			}),
			(h.composition = !1));
		let m = se(se(t.swapAt || {}, this.swapAtParams), c),
			p = se(se(t.enterFrom || {}, this.enterFromParams), c),
			f = se(se(t.leaveTo || {}, this.leaveToParams), c),
			[g, T] = Os(m),
			[b, w] = Os(p),
			[x, N] = Os(f),
			X = this.animating,
			k = this.swapping,
			st = this.entering,
			J = this.leaving,
			L = this.pendingRemoval;
		((X.length = k.length = st.length = J.length = 0),
			o.forEachRootNode(el),
			(!i || !n.rootNode) && (n.record(), n.forEachRootNode(nl)),
			r && ((this.oldState = o), (this.newState = n)));
		let Y = [],
			Z = [],
			G = [],
			P = [],
			M = n.rootNode,
			ot = M.$el;
		n.forEachRootNode((y) => {
			let _ = y.$el,
				A = y.id,
				I = y.parentNode,
				z = I ? I.branchAdded : !1,
				D = I ? I.branchRemoved : !1,
				B = I ? I.branchNotRendered : !1,
				q = o.nodes.get(A),
				Rt = !q;
			Rt
				? ((q = yo(y, {}, o)), o.nodes.set(A, q), (q.measuredIsRemoved = !0))
				: q.measuredIsRemoved && !y.measuredIsRemoved && (yo(y, q, o), (q.measuredIsRemoved = !0));
			let Dt = q.parentNode,
				Q = Dt ? Dt.id : null,
				j = I ? I.id : null,
				mt = Q !== j,
				It = q.$el !== y.$el,
				ut = q.measuredIsRemoved,
				pt = y.measuredIsRemoved;
			if (!q.measuredIsRemoved && !pt && !Rt && (mt || It)) {
				let E = q.properties.left,
					H = q.properties.top,
					it = I || n.rootNode,
					$ = it.id ? o.nodes.get(it.id) : null,
					Tt = $ ? $.properties.left : it.properties.left,
					lt = $ ? $.properties.top : it.properties.top,
					Wt = $ ? $.properties.clientLeft : it.properties.clientLeft,
					zt = $ ? $.properties.clientTop : it.properties.clientTop;
				((q.properties.x = E - Tt - Wt), (q.properties.y = H - lt - zt));
			}
			y.hasVisibilitySwap &&
				(y.hasVisibilityHidden &&
					((y.$el.style.visibility = "visible"), (y.$measure.style.visibility = "hidden")),
				y.hasDisplayNone &&
					((y.$el.style.display = q.measuredDisplay || y.measuredDisplay || ""),
					(y.$measure.style.visibility = "hidden")));
			let wt = L.has(_),
				$t = q.measuredIsVisible,
				St = y.measuredIsVisible,
				at = !$t && St && !B,
				Lt = !pt && (ut || wt) && !z,
				vt = pt && !ut && !D,
				_t = vt || (pt && wt && !D);
			((y.branchAdded = z || Lt),
				(y.branchRemoved = D || _t),
				(y.branchNotRendered = B || pt),
				pt &&
					$t &&
					((y.$el.style.display = q.measuredDisplay),
					(y.$el.style.visibility = "visible"),
					yo(q, y, n)),
				vt ? (y.isTarget && (J.push(_), (y.isLeaving = !0)), L.add(_)) : !pt && wt && L.delete(_),
				(Lt && !B) || at
					? (Bn(q, b), y.isTarget && (st.push(_), (y.isEntering = !0)))
					: _t && !B && Bn(y, x),
				y !== M && y.isTarget && !y.isEntering && !y.isLeaving && X.push(_),
				Y.push(_));
		});
		let nt = 0,
			K = 0,
			gt = 0;
		n.forEachRootNode((y) => {
			let _ = y.$el,
				A = y.parentNode,
				I = o.nodes.get(y.id),
				z = y.properties,
				D = I.properties,
				B = A !== M && A;
			for (; B && !B.isTarget && B !== M;) B = B.parentNode;
			(y === M
				? ((y.index = 0), (y.targets = X), ci(y, c))
				: y.isEntering
					? ((y.index = B ? B.index : nt), (y.targets = B ? X : st), ci(y, w), nt++)
					: y.isLeaving
						? ((y.index = B ? B.index : K), (y.targets = B ? X : J), K++, ci(y, N))
						: y.isTarget
							? ((y.index = gt++), (y.targets = X), ci(y, c))
							: ((y.index = B ? B.index : 0), (y.targets = X), ci(y, T)),
				(I.index = y.index),
				(I.targets = y.targets));
			for (let Q in z)
				((z[Q] = Vt(z[Q], _, y.index, y.targets, null)),
					(D[Q] = Vt(D[Q], _, I.index, I.targets, null)));
			let q = 1,
				Rt = Math.abs(z.width - D.width) > q,
				Dt = Math.abs(z.height - D.height) > q;
			if (
				((y.sizeChanged = Rt || Dt),
				y.isTarget &&
					((!y.measuredIsRemoved && I.measuredIsVisible) ||
						(y.measuredIsRemoved && y.measuredIsVisible)))
			) {
				((y.isScaling =
					y.sizeChanged && y !== M && !y.isEntering && !y.isLeaving && !y.isInlined && al(I, y)),
					(z.transform !== "none" || D.transform !== "none" || y.isScaling) &&
						((y.hasTransform = !0), G.push(_)));
				for (let Q in z)
					if (Q !== "transform" && z[Q] !== D[Q]) {
						Z.push(_);
						break;
					}
			}
			y.isTarget ||
				(k.push(_),
				y.sizeChanged &&
					A &&
					A.isTarget &&
					A.sizeChanged &&
					(g.transform && ((y.hasTransform = !0), G.push(_)), P.push(_)));
		});
		let U = {
			muted: !1,
			delay: (y) => n.getNode(y).delay,
			duration: (y) => n.getNode(y).duration,
			ease: (y) => n.getNode(y).ease,
		};
		if (((h.defaults = U), (l = this.timeline = Ji(h)), !Z.length && !G.length && !k.length))
			return (mr(this.transitionMuteStore), this.timeline.complete());
		if (Y.length) {
			this.root.classList.add("is-animated");
			for (let y = 0, _ = Y.length; y < _; y++) {
				let A = Y[y],
					I = A.dataset.layoutId,
					z = o.nodes.get(I),
					D = n.nodes.get(I),
					B = z.properties;
				(D.isInlined ||
					((z.measuredDisplay === "grid" || D.measuredDisplay === "grid") &&
						A.style.setProperty("display", "block", "important"),
					(A !== ot || this.absoluteCoords) &&
						((A.style.position = this.absoluteCoords ? "fixed" : "absolute"),
						(A.style.left = "0px"),
						(A.style.top = "0px"),
						(A.style.marginLeft = "0px"),
						(A.style.marginTop = "0px"),
						(A.style.translate = `${B.x}px ${B.y}px`)),
					A === ot &&
						D.measuredPosition === "static" &&
						((A.style.position = "relative"), (A.style.left = "0px"), (A.style.top = "0px"))),
					To(A, D.isScaling ? D.properties : B));
			}
			(o.scrollX !== window.scrollX || o.scrollY !== window.scrollY) &&
				requestAnimationFrame(() => window.scrollTo(o.scrollX, o.scrollY));
			for (let y = 0, _ = Z.length; y < _; y++) {
				let A = Z[y],
					I = A.dataset.layoutId,
					z = o.nodes.get(I),
					D = n.nodes.get(I),
					B = z.properties,
					q = D.properties,
					Rt = !1,
					Dt = { composition: "none" };
				(!D.isScaling && B.width !== q.width && ((Dt.width = [B.width, q.width]), (Rt = !0)),
					!D.isScaling && B.height !== q.height && ((Dt.height = [B.height, q.height]), (Rt = !0)),
					!D.hasTransform &&
						!D.isInlined &&
						((Dt.translate = [`${B.x}px ${B.y}px`, `${q.x}px ${q.y}px`]), (Rt = !0)),
					this.properties.forEach((Q) => {
						let j = B[Q],
							mt = q[Q];
						Q !== "transform" && j !== mt && ((Dt[Q] = [j, mt]), (Rt = !0));
					}),
					Rt && this.timeline.add(A, Dt, 0));
			}
		}
		if (k.length) {
			for (let y = 0, _ = k.length; y < _; y++) {
				let A = k[y],
					I = o.getNode(A),
					z = I.properties;
				(To(A, z),
					I.isInlined || (A.style.translate = `${z.x}px ${z.y}px`),
					this.properties.forEach((D) => {
						D !== "transform" && (A.style[D] = `${o.getComputedValue(A, D)}`);
					}));
			}
			for (let y = 0, _ = k.length; y < _; y++) {
				let A = k[y],
					I = n.getNode(A),
					z = I.properties;
				this.timeline.call(
					() => {
						(To(A, z),
							I.isInlined || (A.style.translate = `${z.x}px ${z.y}px`),
							this.properties.forEach((D) => {
								D !== "transform" && (A.style[D] = `${n.getComputedValue(A, D)}`);
							}));
					},
					I.delay + I.duration / 2,
				);
			}
			if (P.length) {
				let y = ie(n.nodes.get(P[0].dataset.layoutId).ease),
					_ = (I) => 1 - y(1 - I),
					A = {};
				if (g)
					for (let I in g)
						I !== "transform" &&
							(A[I] = [
								{ from: (z) => o.getComputedValue(z, I), to: g[I] },
								{ from: g[I], to: (z) => n.getComputedValue(z, I), ease: _ },
							]);
				this.timeline.add(P, A, 0);
			}
		}
		let yt = G.length;
		if (yt) {
			for (let y = 0; y < yt; y++) {
				let _ = G[y],
					A = n.getNode(_),
					I = o.getNode(_).properties;
				(A.isScaling
					? (_.style.translate = ll(I, A.properties))
					: A.isInlined || (_.style.translate = `${I.x}px ${I.y}px`),
					(_.style.transform = A.isScaling ? zn(I, A.properties) : I.transform),
					P.includes(_) &&
						((A.ease = Vt(m.ease, _, A.index, A.targets, null)),
						(A.duration = Vt(m.duration, _, A.index, A.targets, null))));
			}
			((a = this.transformAnimation =
				fr.animate(G, {
					translate: (y) =>
						n.getNode(y).isInlined
							? "0px 0px"
							: `${n.getComputedValue(y, "x")}px ${n.getComputedValue(y, "y")}px`,
					transform: (y) => {
						let _ = n.getComputedValue(y, "transform"),
							A = o.getComputedValue(y, "transform"),
							I = n.getNode(y);
						return I.isScaling
							? [zn(o.getNode(y).properties, I.properties), Un(_, 1, 1)]
							: P.includes(y)
								? [A, Vt(g.transform, y, I.index, I.targets, null), _]
								: [A, _];
					},
					autoplay: !1,
					...U,
				})),
				this.timeline.sync(a, 0));
		}
		return this.timeline.init();
	},
});
/** @line 1261 */
() => {
	const ap =
		/** @type {ScrollObserver} */
		params.autoplay;
	if (ap && ap.linked) {
		if (onComplete) onComplete(timeline);
		return;
	}
	if (transformAnimation) transformAnimation.cancel();
	newState.forEachRootNode((node) => {
		restoreNodeVisualState(node);
		restoreNodeInlineStyles(node);
	});
	for (let i = 0, l = transformed.length; i < l; i++) {
		const $el = transformed[i];
		const inlineTransforms = newState.getNode($el).inlineTransforms;
		if (inlineTransforms) {
			$el.style.transform = inlineTransforms;
		} else {
			$el.style.removeProperty("transform");
		}
	}
	if (this.root.classList.contains("is-animated")) {
		this.root.classList.remove("is-animated");
		if (onComplete) onComplete(timeline);
	}
	requestAnimationFrame(() => {
		if (this.root.classList.contains("is-animated")) return;
		restoreLayoutTransition(this.transitionMuteStore);
	});
};
/** @line 1261 */
() => {
	let y = t.autoplay;
	if (y && y.linked) {
		u && u(l);
		return;
	}
	(a && a.cancel(),
		n.forEachRootNode((_) => {
			(Xn(_), go(_));
		}));
	for (let _ = 0, A = G.length; _ < A; _++) {
		let I = G[_],
			z = n.getNode(I).inlineTransforms;
		z ? (I.style.transform = z) : I.style.removeProperty("transform");
	}
	(this.root.classList.contains("is-animated") &&
		(this.root.classList.remove("is-animated"), u && u(l)),
		requestAnimationFrame(() => {
			this.root.classList.contains("is-animated") || mr(this.transitionMuteStore);
		}));
};
/** @line 1293 */
() => {
	const ap =
		/** @type {ScrollObserver} */
		params.autoplay;
	const isScrollLinked = ap && ap.linked;
	if (isScrollLinked) {
		if (onComplete) onComplete(timeline);
		if (onPause) onPause(timeline);
		return;
	}
	if (editorControlled) {
		if (onPause && this.root.classList.contains("is-animated")) onPause(timeline);
		return;
	}
	if (!this.root.classList.contains("is-animated")) return;
	if (transformAnimation) transformAnimation.cancel();
	newState.forEachRootNode(restoreNodeVisualState);
	this.root.classList.remove("is-animated");
	if (onComplete) onComplete(timeline);
	if (onPause) onPause(timeline);
};
/** @line 1293 */
() => {
	let y = t.autoplay;
	if (y && y.linked) {
		(u && u(l), d && d(l));
		return;
	}
	if (r) {
		d && this.root.classList.contains("is-animated") && d(l);
		return;
	}
	this.root.classList.contains("is-animated") &&
		(a && a.cancel(),
		n.forEachRootNode(Xn),
		this.root.classList.remove("is-animated"),
		u && u(l),
		d && d(l));
};
/** @line 1349 */
(node) => {
	const $el = node.$el;
	const id = node.id;
	const parent = node.parentNode;
	const parentAdded = parent ? parent.branchAdded : false;
	const parentRemoved = parent ? parent.branchRemoved : false;
	const parentNotRendered = parent ? parent.branchNotRendered : false;
	let oldStateNode = oldState.nodes.get(id);
	const hasNoOldState = !oldStateNode;
	if (hasNoOldState) {
		oldStateNode = cloneNodeProperties(
			node,
			/** @type {LayoutNode} */
			{},
			oldState,
		);
		oldState.nodes.set(id, oldStateNode);
		oldStateNode.measuredIsRemoved = true;
	} else if (oldStateNode.measuredIsRemoved && !node.measuredIsRemoved) {
		cloneNodeProperties(node, oldStateNode, oldState);
		oldStateNode.measuredIsRemoved = true;
	}
	const oldParentNode = oldStateNode.parentNode;
	const oldParentId = oldParentNode ? oldParentNode.id : null;
	const newParentId = parent ? parent.id : null;
	const parentChanged = oldParentId !== newParentId;
	const elementChanged = oldStateNode.$el !== node.$el;
	const wasRemovedBefore = oldStateNode.measuredIsRemoved;
	const isRemovedNow = node.measuredIsRemoved;
	if (
		!oldStateNode.measuredIsRemoved &&
		!isRemovedNow &&
		!hasNoOldState &&
		(parentChanged || elementChanged)
	) {
		const oldAbsoluteLeft = oldStateNode.properties.left;
		const oldAbsoluteTop = oldStateNode.properties.top;
		const newParent = parent || newState.rootNode;
		const oldParent = newParent.id ? oldState.nodes.get(newParent.id) : null;
		const parentLeft = oldParent ? oldParent.properties.left : newParent.properties.left;
		const parentTop = oldParent ? oldParent.properties.top : newParent.properties.top;
		const borderLeft = oldParent
			? oldParent.properties.clientLeft
			: newParent.properties.clientLeft;
		const borderTop = oldParent ? oldParent.properties.clientTop : newParent.properties.clientTop;
		oldStateNode.properties.x = oldAbsoluteLeft - parentLeft - borderLeft;
		oldStateNode.properties.y = oldAbsoluteTop - parentTop - borderTop;
	}
	if (node.hasVisibilitySwap) {
		if (node.hasVisibilityHidden) {
			node.$el.style.visibility = "visible";
			node.$measure.style.visibility = "hidden";
		}
		if (node.hasDisplayNone) {
			node.$el.style.display = oldStateNode.measuredDisplay || node.measuredDisplay || "";
			node.$measure.style.visibility = "hidden";
		}
	}
	const wasPendingRemoval = pendingRemoval.has($el);
	const wasVisibleBefore = oldStateNode.measuredIsVisible;
	const isVisibleNow = node.measuredIsVisible;
	const becomeVisible = !wasVisibleBefore && isVisibleNow && !parentNotRendered;
	const topLevelAdded = !isRemovedNow && (wasRemovedBefore || wasPendingRemoval) && !parentAdded;
	const newlyRemoved = isRemovedNow && !wasRemovedBefore && !parentRemoved;
	const topLevelRemoved = newlyRemoved || (isRemovedNow && wasPendingRemoval && !parentRemoved);
	node.branchAdded = parentAdded || topLevelAdded;
	node.branchRemoved = parentRemoved || topLevelRemoved;
	node.branchNotRendered = parentNotRendered || isRemovedNow;
	if (isRemovedNow && wasVisibleBefore) {
		node.$el.style.display = oldStateNode.measuredDisplay;
		node.$el.style.visibility = "visible";
		cloneNodeProperties(oldStateNode, node, newState);
	}
	if (newlyRemoved) {
		if (node.isTarget) {
			leaving.push($el);
			node.isLeaving = true;
		}
		pendingRemoval.add($el);
	} else if (!isRemovedNow && wasPendingRemoval) {
		pendingRemoval.delete($el);
	}
	if ((topLevelAdded && !parentNotRendered) || becomeVisible) {
		updateNodeProperties(oldStateNode, enterFromProps);
		if (node.isTarget) {
			entering.push($el);
			node.isEntering = true;
		}
	} else if (topLevelRemoved && !parentNotRendered) {
		updateNodeProperties(node, leaveToProps);
	}
	if (node !== rootNode && node.isTarget && !node.isEntering && !node.isLeaving) {
		animating.push($el);
	}
	targets.push($el);
};
/** @line 1349 */
(y) => {
	let _ = y.$el,
		A = y.id,
		I = y.parentNode,
		z = I ? I.branchAdded : !1,
		D = I ? I.branchRemoved : !1,
		B = I ? I.branchNotRendered : !1,
		q = o.nodes.get(A),
		Rt = !q;
	Rt
		? ((q = yo(y, {}, o)), o.nodes.set(A, q), (q.measuredIsRemoved = !0))
		: q.measuredIsRemoved && !y.measuredIsRemoved && (yo(y, q, o), (q.measuredIsRemoved = !0));
	let Dt = q.parentNode,
		Q = Dt ? Dt.id : null,
		j = I ? I.id : null,
		mt = Q !== j,
		It = q.$el !== y.$el,
		ut = q.measuredIsRemoved,
		pt = y.measuredIsRemoved;
	if (!q.measuredIsRemoved && !pt && !Rt && (mt || It)) {
		let E = q.properties.left,
			H = q.properties.top,
			it = I || n.rootNode,
			$ = it.id ? o.nodes.get(it.id) : null,
			Tt = $ ? $.properties.left : it.properties.left,
			lt = $ ? $.properties.top : it.properties.top,
			Wt = $ ? $.properties.clientLeft : it.properties.clientLeft,
			zt = $ ? $.properties.clientTop : it.properties.clientTop;
		((q.properties.x = E - Tt - Wt), (q.properties.y = H - lt - zt));
	}
	y.hasVisibilitySwap &&
		(y.hasVisibilityHidden &&
			((y.$el.style.visibility = "visible"), (y.$measure.style.visibility = "hidden")),
		y.hasDisplayNone &&
			((y.$el.style.display = q.measuredDisplay || y.measuredDisplay || ""),
			(y.$measure.style.visibility = "hidden")));
	let wt = L.has(_),
		$t = q.measuredIsVisible,
		St = y.measuredIsVisible,
		at = !$t && St && !B,
		Lt = !pt && (ut || wt) && !z,
		vt = pt && !ut && !D,
		_t = vt || (pt && wt && !D);
	((y.branchAdded = z || Lt),
		(y.branchRemoved = D || _t),
		(y.branchNotRendered = B || pt),
		pt &&
			$t &&
			((y.$el.style.display = q.measuredDisplay),
			(y.$el.style.visibility = "visible"),
			yo(q, y, n)),
		vt ? (y.isTarget && (J.push(_), (y.isLeaving = !0)), L.add(_)) : !pt && wt && L.delete(_),
		(Lt && !B) || at
			? (Bn(q, b), y.isTarget && (st.push(_), (y.isEntering = !0)))
			: _t && !B && Bn(y, x),
		y !== M && y.isTarget && !y.isEntering && !y.isLeaving && X.push(_),
		Y.push(_));
};
/** @line 1349 */
(e) => {
	let t = e.$el,
		i = e.id,
		s = e.parentNode,
		a = !!s && s.branchAdded,
		l = !!s && s.branchRemoved,
		o = !!s && s.branchNotRendered,
		h = r.nodes.get(i),
		d = !h;
	d
		? ((h = sF(e, {}, r)), r.nodes.set(i, h), (h.measuredIsRemoved = !0))
		: h.measuredIsRemoved && !e.measuredIsRemoved && (sF(e, h, r), (h.measuredIsRemoved = !0));
	let u = h.parentNode,
		p = u ? u.id : null,
		c = s ? s.id : null,
		m = h.$el !== e.$el,
		g = h.measuredIsRemoved,
		f = e.measuredIsRemoved;
	if (!h.measuredIsRemoved && !f && !d && (p !== c || m)) {
		let e = h.properties.left,
			t = h.properties.top,
			i = s || n.rootNode,
			a = i.id ? r.nodes.get(i.id) : null,
			l = a ? a.properties.left : i.properties.left,
			o = a ? a.properties.top : i.properties.top,
			d = a ? a.properties.clientLeft : i.properties.clientLeft,
			u = a ? a.properties.clientTop : i.properties.clientTop;
		((h.properties.x = e - l - d), (h.properties.y = t - o - u));
	}
	e.hasVisibilitySwap &&
		(e.hasVisibilityHidden &&
			((e.$el.style.visibility = "visible"), (e.$measure.style.visibility = "hidden")),
		e.hasDisplayNone &&
			((e.$el.style.display = h.measuredDisplay || e.measuredDisplay || ""),
			(e.$measure.style.visibility = "hidden")));
	let y = k.has(t),
		b = h.measuredIsVisible,
		S = e.measuredIsVisible,
		C = !b && S && !o,
		E = !f && (g || y) && !a,
		N = f && !g && !l,
		I = N || (f && y && !l);
	((e.branchAdded = a || E),
		(e.branchRemoved = l || I),
		(e.branchNotRendered = o || f),
		f &&
			b &&
			((e.$el.style.display = h.measuredDisplay),
			(e.$el.style.visibility = "visible"),
			sF(h, e, n)),
		N ? (e.isTarget && (w.push(t), (e.isLeaving = !0)), k.add(t)) : !f && y && k.delete(t),
		(E && !o) || C
			? (sB(h, _), e.isTarget && (x.push(t), (e.isEntering = !0)))
			: I && !o && sB(e, v),
		e === D || !e.isTarget || e.isEntering || e.isLeaving || T.push(t),
		$.push(t));
};
/** @line 1462 */
(node) => {
	const $el = node.$el;
	const parent = node.parentNode;
	const oldStateNode = oldState.nodes.get(node.id);
	const nodeProperties = node.properties;
	const oldStateNodeProperties = oldStateNode.properties;
	let animatedParent = parent !== rootNode && parent;
	while (animatedParent && !animatedParent.isTarget && animatedParent !== rootNode) {
		animatedParent = animatedParent.parentNode;
	}
	if (node === rootNode) {
		node.index = 0;
		node.targets = animating;
		updateNodeTimingParams(node, animationTimings);
	} else if (node.isEntering) {
		node.index = animatedParent ? animatedParent.index : enteringIndex;
		node.targets = animatedParent ? animating : entering;
		updateNodeTimingParams(node, enterFromTimings);
		enteringIndex++;
	} else if (node.isLeaving) {
		node.index = animatedParent ? animatedParent.index : leavingIndex;
		node.targets = animatedParent ? animating : leaving;
		leavingIndex++;
		updateNodeTimingParams(node, leaveToTimings);
	} else if (node.isTarget) {
		node.index = animatingIndex++;
		node.targets = animating;
		updateNodeTimingParams(node, animationTimings);
	} else {
		node.index = animatedParent ? animatedParent.index : 0;
		node.targets = animating;
		updateNodeTimingParams(node, swapAtTimings);
	}
	oldStateNode.index = node.index;
	oldStateNode.targets = node.targets;
	for (let prop in nodeProperties) {
		nodeProperties[prop] = getFunctionValue(
			nodeProperties[prop],
			$el,
			node.index,
			node.targets,
			null,
		);
		oldStateNodeProperties[prop] = getFunctionValue(
			oldStateNodeProperties[prop],
			$el,
			oldStateNode.index,
			oldStateNode.targets,
			null,
		);
	}
	const sizeTolerance = 1;
	const widthChanged =
		Math.abs(nodeProperties.width - oldStateNodeProperties.width) > sizeTolerance;
	const heightChanged =
		Math.abs(nodeProperties.height - oldStateNodeProperties.height) > sizeTolerance;
	node.sizeChanged = widthChanged || heightChanged;
	if (
		node.isTarget &&
		((!node.measuredIsRemoved && oldStateNode.measuredIsVisible) ||
			(node.measuredIsRemoved && node.measuredIsVisible))
	) {
		node.isScaling =
			node.sizeChanged &&
			node !== rootNode &&
			!node.isEntering &&
			!node.isLeaving &&
			!node.isInlined &&
			canScaleBetween(oldStateNode, node);
		if (
			nodeProperties.transform !== "none" ||
			oldStateNodeProperties.transform !== "none" ||
			node.isScaling
		) {
			node.hasTransform = true;
			transformed.push($el);
		}
		for (let prop in nodeProperties) {
			if (prop !== "transform" && nodeProperties[prop] !== oldStateNodeProperties[prop]) {
				animated.push($el);
				break;
			}
		}
	}
	if (!node.isTarget) {
		swapping.push($el);
		if (node.sizeChanged && parent && parent.isTarget && parent.sizeChanged) {
			if (swapAtProps.transform) {
				node.hasTransform = true;
				transformed.push($el);
			}
			animatedSwap.push($el);
		}
	}
};
/** @line 1462 */
(y) => {
	let _ = y.$el,
		A = y.parentNode,
		I = o.nodes.get(y.id),
		z = y.properties,
		D = I.properties,
		B = A !== M && A;
	for (; B && !B.isTarget && B !== M;) B = B.parentNode;
	(y === M
		? ((y.index = 0), (y.targets = X), ci(y, c))
		: y.isEntering
			? ((y.index = B ? B.index : nt), (y.targets = B ? X : st), ci(y, w), nt++)
			: y.isLeaving
				? ((y.index = B ? B.index : K), (y.targets = B ? X : J), K++, ci(y, N))
				: y.isTarget
					? ((y.index = gt++), (y.targets = X), ci(y, c))
					: ((y.index = B ? B.index : 0), (y.targets = X), ci(y, T)),
		(I.index = y.index),
		(I.targets = y.targets));
	for (let Q in z)
		((z[Q] = Vt(z[Q], _, y.index, y.targets, null)),
			(D[Q] = Vt(D[Q], _, I.index, I.targets, null)));
	let q = 1,
		Rt = Math.abs(z.width - D.width) > q,
		Dt = Math.abs(z.height - D.height) > q;
	if (
		((y.sizeChanged = Rt || Dt),
		y.isTarget &&
			((!y.measuredIsRemoved && I.measuredIsVisible) ||
				(y.measuredIsRemoved && y.measuredIsVisible)))
	) {
		((y.isScaling =
			y.sizeChanged && y !== M && !y.isEntering && !y.isLeaving && !y.isInlined && al(I, y)),
			(z.transform !== "none" || D.transform !== "none" || y.isScaling) &&
				((y.hasTransform = !0), G.push(_)));
		for (let Q in z)
			if (Q !== "transform" && z[Q] !== D[Q]) {
				Z.push(_);
				break;
			}
	}
	y.isTarget ||
		(k.push(_),
		y.sizeChanged &&
			A &&
			A.isTarget &&
			A.sizeChanged &&
			(g.transform && ((y.hasTransform = !0), G.push(_)), P.push(_)));
};
/** @line 1462 */
(e) => {
	let t = e.$el,
		i = e.parentNode,
		s = r.nodes.get(e.id),
		n = e.properties,
		a = s.properties,
		l = i !== D && i;
	for (; l && !l.isTarget && l !== D;) l = l.parentNode;
	for (let i in (e === D
		? ((e.index = 0), (e.targets = T), sP(e, o))
		: e.isEntering
			? ((e.index = l ? l.index : B), (e.targets = l ? T : x), sP(e, y), B++)
			: e.isLeaving
				? ((e.index = l ? l.index : P), (e.targets = l ? T : w), P++, sP(e, b))
				: e.isTarget
					? ((e.index = R++), (e.targets = T), sP(e, o))
					: ((e.index = l ? l.index : 0), (e.targets = T), sP(e, f)),
	(s.index = e.index),
	(s.targets = e.targets),
	n))
		((n[i] = eK(n[i], t, e.index, e.targets, null)),
			(a[i] = eK(a[i], t, s.index, s.targets, null)));
	let h = Math.abs(n.width - a.width) > 1,
		d = Math.abs(n.height - a.height) > 1;
	if (
		((e.sizeChanged = h || d),
		e.isTarget &&
			((!e.measuredIsRemoved && s.measuredIsVisible) ||
				(e.measuredIsRemoved && e.measuredIsVisible)))
	) {
		for (let i in ((e.isScaling =
			e.sizeChanged &&
			e !== D &&
			!e.isEntering &&
			!e.isLeaving &&
			!e.isInlined &&
			((e, t) => {
				let { width: i, height: s } = e.properties,
					{ width: r, height: n } = t.properties;
				if (!e.measuredIsScalable || !t.measuredIsScalable || !i || !s || !r || !n) return !1;
				if (e.measuredFillsBox && t.measuredFillsBox) return !0;
				let a = i / r / (s / n);
				return a > 0.99 && a < 1.01;
			})(s, e)),
		("none" !== n.transform || "none" !== a.transform || e.isScaling) &&
			((e.hasTransform = !0), E.push(t)),
		n))
			if ("transform" !== i && n[i] !== a[i]) {
				C.push(t);
				break;
			}
	}
	!e.isTarget &&
		(S.push(t),
		e.sizeChanged &&
			i &&
			i.isTarget &&
			i.sizeChanged &&
			(g.transform && ((e.hasTransform = !0), E.push(t)), N.push(t)));
};
/** @line 1637 */
(prop) => {
	const oldVal = oldNodeState[prop];
	const newVal = newNodeState[prop];
	if (prop !== "transform" && oldVal !== newVal) {
		animatedProps[prop] = [oldVal, newVal];
		nodeHasChanged = true;
	}
};
/** @line 1637 */
(Q) => {
	let j = B[Q],
		mt = q[Q];
	Q !== "transform" && j !== mt && ((Dt[Q] = [j, mt]), (Rt = !0));
};
/** @line 1637 */
(e) => {
	let t = l[e],
		i = o[e];
	"transform" !== e && t !== i && ((d[e] = [t, i]), (h = !0));
};
/** @line 1674 */
() => {
	setElementSize($el, newNodeProps);
	if (!newNode.isInlined) {
		$el.style.translate = `${newNodeProps.x}px ${newNodeProps.y}px`;
	}
	this.properties.forEach((prop) => {
		if (prop !== "transform") {
			$el.style[prop] = `${newState.getComputedValue($el, prop)}`;
		}
	});
};
/** @line 1674 */
() => {
	(To(A, z),
		I.isInlined || (A.style.translate = `${z.x}px ${z.y}px`),
		this.properties.forEach((D) => {
			D !== "transform" && (A.style[D] = `${n.getComputedValue(A, D)}`);
		}));
};
/** @line 1674 */
() => {
	(sX(t, s),
		i.isInlined || (t.style.translate = `${s.x}px ${s.y}px`),
		this.properties.forEach((e) => {
			"transform" !== e && (t.style[e] = `${n.getComputedValue(t, e)}`);
		}));
};
/** @line 1728 */
($el) => {
	const node = newState.getNode($el);
	if (node.isInlined) return "0px 0px";
	return `${newState.getComputedValue($el, "x")}px ${newState.getComputedValue($el, "y")}px`;
};
/** @line 1734 */
($el) => {
	const newValue = newState.getComputedValue($el, "transform");
	const oldValue = oldState.getComputedValue($el, "transform");
	const node = newState.getNode($el);
	if (node.isScaling)
		return [
			getScaledStartTransform(oldState.getNode($el).properties, node.properties),
			getScaledTransform(
				/** @type {String} */
				newValue,
				1,
				1,
			),
		];
	if (!animatedSwap.includes($el)) return [oldValue, newValue];
	return [
		oldValue,
		getFunctionValue(swapAtProps.transform, $el, node.index, node.targets, null),
		newValue,
	];
};
/** @line 1734 */
(y) => {
	let _ = n.getComputedValue(y, "transform"),
		A = o.getComputedValue(y, "transform"),
		I = n.getNode(y);
	return I.isScaling
		? [zn(o.getNode(y).properties, I.properties), Un(_, 1, 1)]
		: P.includes(y)
			? [A, Vt(g.transform, y, I.index, I.targets, null), _]
			: [A, _];
};
/** @line 1757 */
({
	method(callback, params = {}) {
		this.record();
		callback(this);
		const editor = globals.editor;
		if (editor && editor.addLayoutTransition)
			return editor.addLayoutTransition(
				this,
				params,
				"update",
				createLayoutTransitionBuilder(this),
			);
		return this.animate(params);
	},
});
/** @line 1757 */
({
	method(t, s = {}) {
		(this.record(), t(this));
		let i = O.editor;
		return i && i.addLayoutTransition
			? i.addLayoutTransition(this, s, "update", Ln(this))
			: this.animate(s);
	},
});
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/scope/scope.js
 * @license MIT
 */
/** @line 33 */
({
	method(parameters = {}) {
		if (scope.current) scope.current.register(this);
		const rootParam = parameters.root;
		let root = doc;
		if (rootParam) {
			root =
				/** @type {ReactRef} */
				rootParam.current ||
				/** @type {AngularRef} */
				rootParam.nativeElement ||
				parseTargets(
					/** @type {DOMTargetSelector} */
					rootParam,
				)[0] ||
				doc;
		}
		const scopeDefaults = parameters.defaults;
		const globalDefault = globals.defaults;
		const mediaQueries = parameters.mediaQueries;
		this.defaults = scopeDefaults ? mergeObjects(scopeDefaults, globalDefault) : globalDefault;
		this.root = root;
		this.constructors = [];
		this.revertConstructors = [];
		this.revertibles = [];
		this.constructorsOnce = [];
		this.revertConstructorsOnce = [];
		this.revertiblesOnce = [];
		this.once = false;
		this.onceIndex = 0;
		this.methods = {};
		this.matches = {};
		this.mediaQueryLists = {};
		this.data = {};
		if (mediaQueries) {
			for (let mq in mediaQueries) {
				const _mq = win.matchMedia(mediaQueries[mq]);
				this.mediaQueryLists[mq] = _mq;
				_mq.addEventListener("change", this);
			}
		}
	},
});
/** @line 33 */
({
	method(t = {}) {
		xt.current && xt.current.register(this);
		let s = t.root,
			i = F;
		s && (i = s.current || s.nativeElement || Ht(s)[0] || F);
		let r = t.defaults,
			o = O.defaults,
			n = t.mediaQueries;
		if (
			((this.defaults = r ? se(r, o) : o),
			(this.root = i),
			(this.constructors = []),
			(this.revertConstructors = []),
			(this.revertibles = []),
			(this.constructorsOnce = []),
			(this.revertConstructorsOnce = []),
			(this.revertiblesOnce = []),
			(this.once = !1),
			(this.onceIndex = 0),
			(this.methods = {}),
			(this.matches = {}),
			(this.mediaQueryLists = {}),
			(this.data = {}),
			n)
		)
			for (let a in n) {
				let l = jt.matchMedia(n[a]);
				((this.mediaQueryLists[a] = l), l.addEventListener("change", this));
			}
	},
});
/** @line 97 */
({
	method(cb) {
		let activeScope = scope.current;
		let activeRoot = scope.root;
		let activeDefaults = globals.defaults;
		scope.current = this;
		scope.root = this.root;
		globals.defaults = this.defaults;
		const mqs = this.mediaQueryLists;
		for (let mq in mqs) this.matches[mq] = mqs[mq].matches;
		try {
			return cb(this);
		} finally {
			scope.current = activeScope;
			scope.root = activeRoot;
			globals.defaults = activeDefaults;
		}
	},
});
/** @line 97 */
({
	method(t) {
		let s = xt.current,
			i = xt.root,
			r = O.defaults;
		((xt.current = this), (xt.root = this.root), (O.defaults = this.defaults));
		let o = this.mediaQueryLists;
		for (let n in o) this.matches[n] = o[n].matches;
		try {
			return t(this);
		} finally {
			((xt.current = s), (xt.root = i), (O.defaults = r));
		}
	},
});
/** @line 119 */
({
	method() {
		this.onceIndex = 0;
		this.execute(() => {
			let i = this.revertibles.length;
			let y = this.revertConstructors.length;
			while (i--) this.revertibles[i].revert();
			while (y--) this.revertConstructors[y](this);
			this.revertibles.length = 0;
			this.revertConstructors.length = 0;
			this.constructors.forEach((constructor) => {
				const revertConstructor = constructor(this);
				if (isFnc(revertConstructor)) {
					this.revertConstructors.push(revertConstructor);
				}
			});
		});
		return this;
	},
});
/** @line 119 */
({
	method() {
		return (
			(this.onceIndex = 0),
			this.execute(() => {
				let t = this.revertibles.length,
					s = this.revertConstructors.length;
				for (; t--;) this.revertibles[t].revert();
				for (; s--;) this.revertConstructors[s](this);
				((this.revertibles.length = 0),
					(this.revertConstructors.length = 0),
					this.constructors.forEach((i) => {
						let r = i(this);
						et(r) && this.revertConstructors.push(r);
					}));
			}),
			this
		);
	},
});
/** @line 121 */
() => {
	let i = this.revertibles.length;
	let y = this.revertConstructors.length;
	while (i--) this.revertibles[i].revert();
	while (y--) this.revertConstructors[y](this);
	this.revertibles.length = 0;
	this.revertConstructors.length = 0;
	this.constructors.forEach((constructor) => {
		const revertConstructor = constructor(this);
		if (isFnc(revertConstructor)) {
			this.revertConstructors.push(revertConstructor);
		}
	});
};
/** @line 121 */
() => {
	let t = this.revertibles.length,
		s = this.revertConstructors.length;
	for (; t--;) this.revertibles[t].revert();
	for (; s--;) this.revertConstructors[s](this);
	((this.revertibles.length = 0),
		(this.revertConstructors.length = 0),
		this.constructors.forEach((i) => {
			let r = i(this);
			et(r) && this.revertConstructors.push(r);
		}));
};
/** @line 151 */
({
	method(a1, a2) {
		this.once = false;
		if (isFnc(a1)) {
			const constructor =
				/** @type {ScopeConstructorCallback} */
				a1;
			this.constructors.push(constructor);
			this.execute(() => {
				const revertConstructor = constructor(this);
				if (isFnc(revertConstructor)) {
					this.revertConstructors.push(revertConstructor);
				}
			});
		} else {
			this.methods[
				/** @type {String} */
				a1
			] = (...args) => this.execute(() => a2(...args));
		}
		return this;
	},
});
/** @line 151 */
({
	method(t, s) {
		if (((this.once = !1), et(t))) {
			let i = t;
			(this.constructors.push(i),
				this.execute(() => {
					let r = i(this);
					et(r) && this.revertConstructors.push(r);
				}));
		} else this.methods[t] = (...i) => this.execute(() => s(...i));
		return this;
	},
});
/** @line 151 */
({
	method(e, t) {
		return (
			(this.once = !1),
			H(e)
				? (this.constructors.push(e),
					this.execute(() => {
						let t = e(this);
						H(t) && this.revertConstructors.push(t);
					}))
				: (this.methods[e] = (...e) => this.execute(() => t(...e))),
			this
		);
	},
});
/** @line 172 */
({
	method(scopeConstructorCallback) {
		this.once = true;
		if (isFnc(scopeConstructorCallback)) {
			const currentIndex = this.onceIndex++;
			const tracked = this.constructorsOnce[currentIndex];
			if (tracked) return this;
			const constructor =
				/** @type {ScopeConstructorCallback} */
				scopeConstructorCallback;
			this.constructorsOnce[currentIndex] = constructor;
			this.execute(() => {
				const revertConstructor = constructor(this);
				if (isFnc(revertConstructor)) {
					this.revertConstructorsOnce.push(revertConstructor);
				}
			});
		}
		return this;
	},
});
/** @line 172 */
({
	method(t) {
		if (((this.once = !0), et(t))) {
			let s = this.onceIndex++;
			if (this.constructorsOnce[s]) return this;
			let r = t;
			((this.constructorsOnce[s] = r),
				this.execute(() => {
					let o = r(this);
					et(o) && this.revertConstructorsOnce.push(o);
				}));
		}
		return this;
	},
});
/** @line 172 */
({
	method(e) {
		if (((this.once = !0), H(e))) {
			let t = this.onceIndex++;
			if (this.constructorsOnce[t]) return this;
			((this.constructorsOnce[t] = e),
				this.execute(() => {
					let t = e(this);
					H(t) && this.revertConstructorsOnce.push(t);
				}));
		}
		return this;
	},
});
/** @line 194 */
({
	method(cb) {
		this.once = true;
		const currentIndex = this.onceIndex++;
		const tracked =
			/** @type {(scope: this) => Tickable} */
			this.constructorsOnce[currentIndex];
		if (isFnc(tracked)) return tracked(this);
		const constructor =
			/** @type {(scope: this) => Tickable} */
			keepTime(cb);
		this.constructorsOnce[currentIndex] = constructor;
		let trackedTickable;
		this.execute(() => {
			trackedTickable = constructor(this);
		});
		return trackedTickable;
	},
});
/** @line 194 */
({
	method(t) {
		this.once = !0;
		let s = this.onceIndex++,
			i = this.constructorsOnce[s];
		if (et(i)) return i(this);
		let r = ls(t);
		this.constructorsOnce[s] = r;
		let o;
		return (
			this.execute(() => {
				o = r(this);
			}),
			o
		);
	},
});
/** @line 194 */
({
	method(e) {
		let t;
		this.once = !0;
		let i = this.onceIndex++,
			s = this.constructorsOnce[i];
		if (H(s)) return s(this);
		let r = iH(e);
		return (
			(this.constructorsOnce[i] = r),
			this.execute(() => {
				t = r(this);
			}),
			t
		);
	},
});
/** @line 219 */
({
	method() {
		const revertibles = this.revertibles;
		const revertConstructors = this.revertConstructors;
		const revertiblesOnce = this.revertiblesOnce;
		const revertConstructorsOnce = this.revertConstructorsOnce;
		const mqs = this.mediaQueryLists;
		let i = revertibles.length;
		let j = revertConstructors.length;
		let k = revertiblesOnce.length;
		let l = revertConstructorsOnce.length;
		while (i--) revertibles[i].revert();
		while (j--) revertConstructors[j](this);
		while (k--) revertiblesOnce[k].revert();
		while (l--) revertConstructorsOnce[l](this);
		for (let mq in mqs) mqs[mq].removeEventListener("change", this);
		revertibles.length = 0;
		revertConstructors.length = 0;
		this.constructors.length = 0;
		revertiblesOnce.length = 0;
		revertConstructorsOnce.length = 0;
		this.constructorsOnce.length = 0;
		this.onceIndex = 0;
		this.matches = {};
		this.methods = {};
		this.mediaQueryLists = {};
		this.data = {};
	},
});
/** @line 219 */
({
	method() {
		let t = this.revertibles,
			s = this.revertConstructors,
			i = this.revertiblesOnce,
			r = this.revertConstructorsOnce,
			o = this.mediaQueryLists,
			n = t.length,
			a = s.length,
			l = i.length,
			c = r.length;
		for (; n--;) t[n].revert();
		for (; a--;) s[a](this);
		for (; l--;) i[l].revert();
		for (; c--;) r[c](this);
		for (let h in o) o[h].removeEventListener("change", this);
		((t.length = 0),
			(s.length = 0),
			(this.constructors.length = 0),
			(i.length = 0),
			(r.length = 0),
			(this.constructorsOnce.length = 0),
			(this.onceIndex = 0),
			(this.matches = {}),
			(this.methods = {}),
			(this.mediaQueryLists = {}),
			(this.data = {}));
	},
});
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/svg/drawable.js
 * @license MIT
 */
/** @line 23 */
($el) => {
	let scaleFactor = 1;
	if ($el && $el.getCTM) {
		const ctm = $el.getCTM();
		if (ctm) {
			const scaleX = sqrt(ctm.a * ctm.a + ctm.b * ctm.b);
			const scaleY = sqrt(ctm.c * ctm.c + ctm.d * ctm.d);
			scaleFactor = (scaleX + scaleY) / 2;
		}
	}
	return scaleFactor;
};
/** @line 23 */
(e) => {
	let t = 1;
	if (e && e.getCTM) {
		let s = e.getCTM();
		if (s) {
			let i = Zt(s.a * s.a + s.b * s.b),
				r = Zt(s.c * s.c + s.d * s.d);
			t = (i + r) / 2;
		}
	}
	return t;
};
/** @line 23 */
(e) => {
	let t = 1;
	if (e && e.getCTM) {
		let i = e.getCTM();
		i && (t = (er(i.a * i.a + i.b * i.b) + er(i.c * i.c + i.d * i.d)) / 2);
	}
	return t;
};
/** @line 43 */
($el, start, end) => {
	const pathLength = K;
	const computedStyles = getComputedStyle($el);
	const strokeLineCap = computedStyles.strokeLinecap;
	const $scalled = computedStyles.vectorEffect === "non-scaling-stroke" ? $el : null;
	let currentCap = strokeLineCap;
	const proxy = new Proxy($el, {
		get(target, property) {
			const value = target[property];
			if (property === proxyTargetSymbol) return target;
			if (property === "setAttribute") {
				return (...args) => {
					if (args[0] === "draw") {
						const value2 = args[1];
						const values = value2.split(" ");
						const v1 = +values[0];
						const v2 = +values[1];
						const scaleFactor = getScaleFactor($scalled);
						const os = v1 * -pathLength * scaleFactor;
						const d1 = v2 * pathLength * scaleFactor + os;
						const d2 =
							pathLength * scaleFactor +
							((v1 === 0 && v2 === 1) || (v1 === 1 && v2 === 0) ? 0 : 10 * scaleFactor) -
							d1;
						if (strokeLineCap !== "butt") {
							const newCap = v1 === v2 ? "butt" : strokeLineCap;
							if (currentCap !== newCap) {
								target.style.strokeLinecap = `${newCap}`;
								currentCap = newCap;
							}
						}
						target.setAttribute("stroke-dashoffset", `${os}`);
						target.setAttribute("stroke-dasharray", `${d1} ${d2}`);
					}
					return Reflect.apply(value, target, args);
				};
			}
			if (isFnc(value)) {
				return (...args) => Reflect.apply(value, target, args);
			} else {
				return value;
			}
		},
	});
	if ($el.getAttribute("pathLength") !== `${pathLength}`) {
		$el.setAttribute("pathLength", `${pathLength}`);
		proxy.setAttribute("draw", `${start} ${end}`);
	}
	return (
		/** @type {DrawableSVGGeometry} */
		proxy
	);
};
/** @line 43 */
(e, t, s) => {
	let i = Mt,
		r = getComputedStyle(e),
		o = r.strokeLinecap,
		n = r.vectorEffect === "non-scaling-stroke" ? e : null,
		a = o,
		l = new Proxy(e, {
			get(c, h) {
				let u = c[h];
				return h === Ii
					? c
					: h === "setAttribute"
						? (...d) => {
								if (d[0] === "draw") {
									let p = d[1].split(" "),
										f = +p[0],
										g = +p[1],
										T = dl(n),
										b = f * -i * T,
										w = g * i * T + b,
										x = i * T + ((f === 0 && g === 1) || (f === 1 && g === 0) ? 0 : 10 * T) - w;
									if (o !== "butt") {
										let N = f === g ? "butt" : o;
										a !== N && ((c.style.strokeLinecap = `${N}`), (a = N));
									}
									(c.setAttribute("stroke-dashoffset", `${b}`),
										c.setAttribute("stroke-dasharray", `${w} ${x}`));
								}
								return Reflect.apply(u, c, d);
							}
						: et(u)
							? (...d) => Reflect.apply(u, c, d)
							: u;
			},
		});
	return (
		e.getAttribute("pathLength") !== `${i}` &&
			(e.setAttribute("pathLength", `${i}`), l.setAttribute("draw", `${t} ${s}`)),
		l
	);
};
/** @line 52 */
({
	method(target, property) {
		const value = target[property];
		if (property === proxyTargetSymbol) return target;
		if (property === "setAttribute") {
			return (...args) => {
				if (args[0] === "draw") {
					const value2 = args[1];
					const values = value2.split(" ");
					const v1 = +values[0];
					const v2 = +values[1];
					const scaleFactor = getScaleFactor($scalled);
					const os = v1 * -pathLength * scaleFactor;
					const d1 = v2 * pathLength * scaleFactor + os;
					const d2 =
						pathLength * scaleFactor +
						((v1 === 0 && v2 === 1) || (v1 === 1 && v2 === 0) ? 0 : 10 * scaleFactor) -
						d1;
					if (strokeLineCap !== "butt") {
						const newCap = v1 === v2 ? "butt" : strokeLineCap;
						if (currentCap !== newCap) {
							target.style.strokeLinecap = `${newCap}`;
							currentCap = newCap;
						}
					}
					target.setAttribute("stroke-dashoffset", `${os}`);
					target.setAttribute("stroke-dasharray", `${d1} ${d2}`);
				}
				return Reflect.apply(value, target, args);
			};
		}
		if (isFnc(value)) {
			return (...args) => Reflect.apply(value, target, args);
		} else {
			return value;
		}
	},
});
/** @line 52 */
({
	method(c, h) {
		let u = c[h];
		return h === Ii
			? c
			: h === "setAttribute"
				? (...d) => {
						if (d[0] === "draw") {
							let p = d[1].split(" "),
								f = +p[0],
								g = +p[1],
								T = dl(n),
								b = f * -i * T,
								w = g * i * T + b,
								x = i * T + ((f === 0 && g === 1) || (f === 1 && g === 0) ? 0 : 10 * T) - w;
							if (o !== "butt") {
								let N = f === g ? "butt" : o;
								a !== N && ((c.style.strokeLinecap = `${N}`), (a = N));
							}
							(c.setAttribute("stroke-dashoffset", `${b}`),
								c.setAttribute("stroke-dasharray", `${w} ${x}`));
						}
						return Reflect.apply(u, c, d);
					}
				: et(u)
					? (...d) => Reflect.apply(u, c, d)
					: u;
	},
});
/** @line 56 */
(...args) => {
	if (args[0] === "draw") {
		const value2 = args[1];
		const values = value2.split(" ");
		const v1 = +values[0];
		const v2 = +values[1];
		const scaleFactor = getScaleFactor($scalled);
		const os = v1 * -pathLength * scaleFactor;
		const d1 = v2 * pathLength * scaleFactor + os;
		const d2 =
			pathLength * scaleFactor +
			((v1 === 0 && v2 === 1) || (v1 === 1 && v2 === 0) ? 0 : 10 * scaleFactor) -
			d1;
		if (strokeLineCap !== "butt") {
			const newCap = v1 === v2 ? "butt" : strokeLineCap;
			if (currentCap !== newCap) {
				target.style.strokeLinecap = `${newCap}`;
				currentCap = newCap;
			}
		}
		target.setAttribute("stroke-dashoffset", `${os}`);
		target.setAttribute("stroke-dasharray", `${d1} ${d2}`);
	}
	return Reflect.apply(value, target, args);
};
/** @line 56 */
(...d) => {
	if (d[0] === "draw") {
		let p = d[1].split(" "),
			f = +p[0],
			g = +p[1],
			T = dl(n),
			b = f * -i * T,
			w = g * i * T + b,
			x = i * T + ((f === 0 && g === 1) || (f === 1 && g === 0) ? 0 : 10 * T) - w;
		if (o !== "butt") {
			let N = f === g ? "butt" : o;
			a !== N && ((c.style.strokeLinecap = `${N}`), (a = N));
		}
		(c.setAttribute("stroke-dashoffset", `${b}`), c.setAttribute("stroke-dasharray", `${w} ${x}`));
	}
	return Reflect.apply(u, c, d);
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/svg/helpers.js
 * @license MIT
 */
/** @line 21 */
(path) => {
	const parsedTargets = parseTargets(path);
	const $parsedSvg =
		/** @type {SVGGeometryElement} */
		parsedTargets[0];
	if (!$parsedSvg || !isSvg($parsedSvg))
		return console.warn(`${path} is not a valid SVGGeometryElement`);
	return $parsedSvg;
};
/** @line 21 */
(e) => {
	let s = Ht(e)[0];
	return !s || !ts(s) ? console.warn(`${e} is not a valid SVGGeometryElement`) : s;
};
/** @line 21 */
(e) => {
	let t = tn(e)[0];
	return t && q(t) ? t : console.warn(`${e} is not a valid SVGGeometryElement`);
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/svg/morphto.js
 * @license MIT
 */
/** @line 23 */
(path2, precision = 0.33) =>
	($path1, index, total, prevTween) => {
		const tagName1 = ($path1.tagName || "").toLowerCase();
		if (!tagName1.match(/^(path|polygon|polyline)$/)) {
			throw new Error(
				`Can't morph a <${$path1.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`,
			);
		}
		const $path2 =
			/** @type {SVGGeometryElement} */
			getPath(path2);
		if (!$path2) {
			throw new Error(
				"Can't morph to an invalid target. 'path2' must resolve to an existing <path>, <polygon> or <polyline> SVG element.",
			);
		}
		const tagName2 = ($path2.tagName || "").toLowerCase();
		if (!tagName2.match(/^(path|polygon|polyline)$/)) {
			throw new Error(
				`Can't morph a <${$path2.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`,
			);
		}
		const isPath = $path1.tagName === "path";
		const separator = isPath ? " " : ",";
		const previousPoints = prevTween ? prevTween._value : null;
		if (previousPoints) $path1.setAttribute(isPath ? "d" : "points", previousPoints);
		let v1 = "",
			v2 = "";
		if (!precision) {
			v1 = $path1.getAttribute(isPath ? "d" : "points");
			v2 = $path2.getAttribute(isPath ? "d" : "points");
		} else {
			const length1 =
				/** @type {SVGGeometryElement} */
				$path1.getTotalLength();
			const length2 = $path2.getTotalLength();
			const maxPoints = Math.max(Math.ceil(length1 * precision), Math.ceil(length2 * precision));
			for (let i = 0; i < maxPoints; i++) {
				const t = i / (maxPoints - 1);
				const pointOnPath1 =
					/** @type {SVGGeometryElement} */
					$path1.getPointAtLength(length1 * t);
				const pointOnPath2 = $path2.getPointAtLength(length2 * t);
				const prefix = isPath ? (i === 0 ? "M" : "L") : "";
				v1 += prefix + round(pointOnPath1.x, 3) + separator + pointOnPath1.y + " ";
				v2 += prefix + round(pointOnPath2.x, 3) + separator + pointOnPath2.y + " ";
			}
		}
		return [v1, v2];
	};
/** @line 23 */
(e, t = 0.33) =>
	(s, i, r, o) => {
		if (!(s.tagName || "").toLowerCase().match(/^(path|polygon|polyline)$/))
			throw new Error(
				`Can't morph a <${s.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`,
			);
		let a = Tr(e);
		if (!a)
			throw new Error(
				"Can't morph to an invalid target. 'path2' must resolve to an existing <path>, <polygon> or <polyline> SVG element.",
			);
		if (!(a.tagName || "").toLowerCase().match(/^(path|polygon|polyline)$/))
			throw new Error(
				`Can't morph a <${a.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`,
			);
		let c = s.tagName === "path",
			h = c ? " " : ",",
			u = o ? o._value : null;
		u && s.setAttribute(c ? "d" : "points", u);
		let d = "",
			m = "";
		if (!t) ((d = s.getAttribute(c ? "d" : "points")), (m = a.getAttribute(c ? "d" : "points")));
		else {
			let p = s.getTotalLength(),
				f = a.getTotalLength(),
				g = Math.max(Math.ceil(p * t), Math.ceil(f * t));
			for (let T = 0; T < g; T++) {
				let b = T / (g - 1),
					w = s.getPointAtLength(p * b),
					x = a.getPointAtLength(f * b),
					N = c ? (T === 0 ? "M" : "L") : "";
				((d += N + S(w.x, 3) + h + w.y + " "), (m += N + S(x.x, 3) + h + x.y + " "));
			}
		}
		return [d, m];
	};
/** @line 23 */
(e, t = 0.33) =>
	(i, s, r, n) => {
		if (!(i.tagName || "").toLowerCase().match(/^(path|polygon|polyline)$/))
			throw Error(`Can't morph a <${i.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`);
		let a = rs(e);
		if (!a)
			throw Error(
				"Can't morph to an invalid target. 'path2' must resolve to an existing <path>, <polygon> or <polyline> SVG element.",
			);
		if (!(a.tagName || "").toLowerCase().match(/^(path|polygon|polyline)$/))
			throw Error(`Can't morph a <${a.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`);
		let l = "path" === i.tagName,
			o = l ? " " : ",",
			h = n ? n._value : null;
		h && i.setAttribute(l ? "d" : "points", h);
		let d = "",
			u = "";
		if (t) {
			let e = i.getTotalLength(),
				s = a.getTotalLength(),
				r = Math.max(Math.ceil(e * t), Math.ceil(s * t));
			for (let t = 0; t < r; t++) {
				let n = t / (r - 1),
					h = i.getPointAtLength(e * n),
					p = a.getPointAtLength(s * n),
					c = l ? (0 === t ? "M" : "L") : "";
				((d += c + ev(h.x, 3) + o + h.y + " "), (u += c + ev(p.x, 3) + o + p.y + " "));
			}
		} else ((d = i.getAttribute(l ? "d" : "points")), (u = a.getAttribute(l ? "d" : "points")));
		return [d, u];
	};
/** @line 23 */
($path1, index, total, prevTween) => {
	const tagName1 = ($path1.tagName || "").toLowerCase();
	if (!tagName1.match(/^(path|polygon|polyline)$/)) {
		throw new Error(
			`Can't morph a <${$path1.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`,
		);
	}
	const $path2 =
		/** @type {SVGGeometryElement} */
		getPath(path2);
	if (!$path2) {
		throw new Error(
			"Can't morph to an invalid target. 'path2' must resolve to an existing <path>, <polygon> or <polyline> SVG element.",
		);
	}
	const tagName2 = ($path2.tagName || "").toLowerCase();
	if (!tagName2.match(/^(path|polygon|polyline)$/)) {
		throw new Error(
			`Can't morph a <${$path2.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`,
		);
	}
	const isPath = $path1.tagName === "path";
	const separator = isPath ? " " : ",";
	const previousPoints = prevTween ? prevTween._value : null;
	if (previousPoints) $path1.setAttribute(isPath ? "d" : "points", previousPoints);
	let v1 = "",
		v2 = "";
	if (!precision) {
		v1 = $path1.getAttribute(isPath ? "d" : "points");
		v2 = $path2.getAttribute(isPath ? "d" : "points");
	} else {
		const length1 =
			/** @type {SVGGeometryElement} */
			$path1.getTotalLength();
		const length2 = $path2.getTotalLength();
		const maxPoints = Math.max(Math.ceil(length1 * precision), Math.ceil(length2 * precision));
		for (let i = 0; i < maxPoints; i++) {
			const t = i / (maxPoints - 1);
			const pointOnPath1 =
				/** @type {SVGGeometryElement} */
				$path1.getPointAtLength(length1 * t);
			const pointOnPath2 = $path2.getPointAtLength(length2 * t);
			const prefix = isPath ? (i === 0 ? "M" : "L") : "";
			v1 += prefix + round(pointOnPath1.x, 3) + separator + pointOnPath1.y + " ";
			v2 += prefix + round(pointOnPath2.x, 3) + separator + pointOnPath2.y + " ";
		}
	}
	return [v1, v2];
};
/** @line 23 */
(s, i, r, o) => {
	if (!(s.tagName || "").toLowerCase().match(/^(path|polygon|polyline)$/))
		throw new Error(
			`Can't morph a <${s.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`,
		);
	let a = Tr(e);
	if (!a)
		throw new Error(
			"Can't morph to an invalid target. 'path2' must resolve to an existing <path>, <polygon> or <polyline> SVG element.",
		);
	if (!(a.tagName || "").toLowerCase().match(/^(path|polygon|polyline)$/))
		throw new Error(
			`Can't morph a <${a.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`,
		);
	let c = s.tagName === "path",
		h = c ? " " : ",",
		u = o ? o._value : null;
	u && s.setAttribute(c ? "d" : "points", u);
	let d = "",
		m = "";
	if (!t) ((d = s.getAttribute(c ? "d" : "points")), (m = a.getAttribute(c ? "d" : "points")));
	else {
		let p = s.getTotalLength(),
			f = a.getTotalLength(),
			g = Math.max(Math.ceil(p * t), Math.ceil(f * t));
		for (let T = 0; T < g; T++) {
			let b = T / (g - 1),
				w = s.getPointAtLength(p * b),
				x = a.getPointAtLength(f * b),
				N = c ? (T === 0 ? "M" : "L") : "";
			((d += N + S(w.x, 3) + h + w.y + " "), (m += N + S(x.x, 3) + h + x.y + " "));
		}
	}
	return [d, m];
};
/** @line 23 */
(i, s, r, n) => {
	if (!(i.tagName || "").toLowerCase().match(/^(path|polygon|polyline)$/))
		throw Error(`Can't morph a <${i.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`);
	let a = rs(e);
	if (!a)
		throw Error(
			"Can't morph to an invalid target. 'path2' must resolve to an existing <path>, <polygon> or <polyline> SVG element.",
		);
	if (!(a.tagName || "").toLowerCase().match(/^(path|polygon|polyline)$/))
		throw Error(`Can't morph a <${a.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`);
	let l = "path" === i.tagName,
		o = l ? " " : ",",
		h = n ? n._value : null;
	h && i.setAttribute(l ? "d" : "points", h);
	let d = "",
		u = "";
	if (t) {
		let e = i.getTotalLength(),
			s = a.getTotalLength(),
			r = Math.max(Math.ceil(e * t), Math.ceil(s * t));
		for (let t = 0; t < r; t++) {
			let n = t / (r - 1),
				h = i.getPointAtLength(e * n),
				p = a.getPointAtLength(s * n),
				c = l ? (0 === t ? "M" : "L") : "";
			((d += c + ev(h.x, 3) + o + h.y + " "), (u += c + ev(p.x, 3) + o + p.y + " "));
		}
	} else ((d = i.getAttribute(l ? "d" : "points")), (u = a.getAttribute(l ? "d" : "points")));
	return [d, u];
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/svg/motionpath.js
 * @license MIT
 */
/** @line 30 */
(totalLength, progress, lookup, shouldClamp) => {
	const point = progress + lookup;
	return shouldClamp
		? Math.max(0, Math.min(point, totalLength))
		: ((point % totalLength) + totalLength) % totalLength;
};
/** @line 47 */
($path, pathProperty, offset, xLookup) => {
	return ($el) => {
		const totalLength = +$path.getTotalLength();
		const inSvg = $el[isSvgSymbol];
		const ctm = $path.getCTM();
		const shouldClamp = offset === 0;
		return {
			from: 0,
			to: totalLength,
			/** @type {TweenModifier} */
			modifier: (progress) => {
				const offsetLength = offset * totalLength;
				const newProgress = progress + offsetLength;
				if (pathProperty === "a") {
					const p0 = $path.getPointAtLength(
						getLengthOnPath(totalLength, newProgress, -1, shouldClamp),
					);
					const p1 = $path.getPointAtLength(
						getLengthOnPath(totalLength, newProgress, 1, shouldClamp),
					);
					return (atan2(p1.y - p0.y, p1.x - p0.x) * 180) / PI;
				} else {
					const length = getLengthOnPath(totalLength, newProgress, 0, shouldClamp);
					if (pathProperty === "x") {
						xLookup.length = length;
						xLookup.point = $path.getPointAtLength(length);
					}
					const p = length === xLookup.length ? xLookup.point : $path.getPointAtLength(length);
					return pathProperty === "x"
						? inSvg || !ctm
							? p.x
							: p.x * ctm.a + p.y * ctm.c + ctm.e
						: inSvg || !ctm
							? p.y
							: p.x * ctm.b + p.y * ctm.d + ctm.f;
				}
			},
		};
	};
};
/** @line 47 */
(e, t, s, i) => (r) => {
	let o = +e.getTotalLength(),
		n = r[xs],
		a = e.getCTM(),
		l = s === 0;
	return {
		from: 0,
		to: o,
		modifier: (c) => {
			let h = s * o,
				u = c + h;
			if (t === "a") {
				let d = e.getPointAtLength(bo(o, u, -1, l)),
					m = e.getPointAtLength(bo(o, u, 1, l));
				return (Cs(m.y - d.y, m.x - d.x) * 180) / ee;
			} else {
				let d = bo(o, u, 0, l);
				t === "x" && ((i.length = d), (i.point = e.getPointAtLength(d)));
				let m = d === i.length ? i.point : e.getPointAtLength(d);
				return t === "x"
					? n || !a
						? m.x
						: m.x * a.a + m.y * a.c + a.e
					: n || !a
						? m.y
						: m.x * a.b + m.y * a.d + a.f;
			}
		},
	};
};
/** @line 47 */
(e, t, i, s) => (r) => {
	let n = +e.getTotalLength(),
		a = r[h],
		l = e.getCTM(),
		o = 0 === i;
	return {
		from: 0,
		to: n,
		modifier: (r) => {
			let h = r + i * n;
			if ("a" === t) {
				let t = e.getPointAtLength(rr(n, h, -1, o)),
					i = e.getPointAtLength(rr(n, h, 1, o));
				return (180 * em(i.y - t.y, i.x - t.x)) / eg;
			}
			{
				let i = rr(n, h, 0, o);
				"x" === t && ((s.length = i), (s.point = e.getPointAtLength(i)));
				let r = i === s.length ? s.point : e.getPointAtLength(i);
				return "x" === t
					? a || !l
						? r.x
						: r.x * l.a + r.y * l.c + l.e
					: a || !l
						? r.y
						: r.x * l.b + r.y * l.d + l.f;
			}
		},
	};
};
/** @line 48 */
($el) => {
	const totalLength = +$path.getTotalLength();
	const inSvg = $el[isSvgSymbol];
	const ctm = $path.getCTM();
	const shouldClamp = offset === 0;
	return {
		from: 0,
		to: totalLength,
		/** @type {TweenModifier} */
		modifier: (progress) => {
			const offsetLength = offset * totalLength;
			const newProgress = progress + offsetLength;
			if (pathProperty === "a") {
				const p0 = $path.getPointAtLength(
					getLengthOnPath(totalLength, newProgress, -1, shouldClamp),
				);
				const p1 = $path.getPointAtLength(
					getLengthOnPath(totalLength, newProgress, 1, shouldClamp),
				);
				return (atan2(p1.y - p0.y, p1.x - p0.x) * 180) / PI;
			} else {
				const length = getLengthOnPath(totalLength, newProgress, 0, shouldClamp);
				if (pathProperty === "x") {
					xLookup.length = length;
					xLookup.point = $path.getPointAtLength(length);
				}
				const p = length === xLookup.length ? xLookup.point : $path.getPointAtLength(length);
				return pathProperty === "x"
					? inSvg || !ctm
						? p.x
						: p.x * ctm.a + p.y * ctm.c + ctm.e
					: inSvg || !ctm
						? p.y
						: p.x * ctm.b + p.y * ctm.d + ctm.f;
			}
		},
	};
};
/** @line 48 */
(r) => {
	let o = +e.getTotalLength(),
		n = r[xs],
		a = e.getCTM(),
		l = s === 0;
	return {
		from: 0,
		to: o,
		modifier: (c) => {
			let h = s * o,
				u = c + h;
			if (t === "a") {
				let d = e.getPointAtLength(bo(o, u, -1, l)),
					m = e.getPointAtLength(bo(o, u, 1, l));
				return (Cs(m.y - d.y, m.x - d.x) * 180) / ee;
			} else {
				let d = bo(o, u, 0, l);
				t === "x" && ((i.length = d), (i.point = e.getPointAtLength(d)));
				let m = d === i.length ? i.point : e.getPointAtLength(d);
				return t === "x"
					? n || !a
						? m.x
						: m.x * a.a + m.y * a.c + a.e
					: n || !a
						? m.y
						: m.x * a.b + m.y * a.d + a.f;
			}
		},
	};
};
/** @line 48 */
(r) => {
	let n = +e.getTotalLength(),
		a = r[h],
		l = e.getCTM(),
		o = 0 === i;
	return {
		from: 0,
		to: n,
		modifier: (r) => {
			let h = r + i * n;
			if ("a" === t) {
				let t = e.getPointAtLength(rr(n, h, -1, o)),
					i = e.getPointAtLength(rr(n, h, 1, o));
				return (180 * em(i.y - t.y, i.x - t.x)) / eg;
			}
			{
				let i = rr(n, h, 0, o);
				"x" === t && ((s.length = i), (s.point = e.getPointAtLength(i)));
				let r = i === s.length ? s.point : e.getPointAtLength(i);
				return "x" === t
					? a || !l
						? r.x
						: r.x * l.a + r.y * l.c + l.e
					: a || !l
						? r.y
						: r.x * l.b + r.y * l.d + l.f;
			}
		},
	};
};
/** @line 58 */
(progress) => {
	const offsetLength = offset * totalLength;
	const newProgress = progress + offsetLength;
	if (pathProperty === "a") {
		const p0 = $path.getPointAtLength(getLengthOnPath(totalLength, newProgress, -1, shouldClamp));
		const p1 = $path.getPointAtLength(getLengthOnPath(totalLength, newProgress, 1, shouldClamp));
		return (atan2(p1.y - p0.y, p1.x - p0.x) * 180) / PI;
	} else {
		const length = getLengthOnPath(totalLength, newProgress, 0, shouldClamp);
		if (pathProperty === "x") {
			xLookup.length = length;
			xLookup.point = $path.getPointAtLength(length);
		}
		const p = length === xLookup.length ? xLookup.point : $path.getPointAtLength(length);
		return pathProperty === "x"
			? inSvg || !ctm
				? p.x
				: p.x * ctm.a + p.y * ctm.c + ctm.e
			: inSvg || !ctm
				? p.y
				: p.x * ctm.b + p.y * ctm.d + ctm.f;
	}
};
/** @line 58 */
(c) => {
	let h = s * o,
		u = c + h;
	if (t === "a") {
		let d = e.getPointAtLength(bo(o, u, -1, l)),
			m = e.getPointAtLength(bo(o, u, 1, l));
		return (Cs(m.y - d.y, m.x - d.x) * 180) / ee;
	} else {
		let d = bo(o, u, 0, l);
		t === "x" && ((i.length = d), (i.point = e.getPointAtLength(d)));
		let m = d === i.length ? i.point : e.getPointAtLength(d);
		return t === "x"
			? n || !a
				? m.x
				: m.x * a.a + m.y * a.c + a.e
			: n || !a
				? m.y
				: m.x * a.b + m.y * a.d + a.f;
	}
};
/** @line 58 */
(r) => {
	let h = r + i * n;
	if ("a" === t) {
		let t = e.getPointAtLength(rr(n, h, -1, o)),
			i = e.getPointAtLength(rr(n, h, 1, o));
		return (180 * em(i.y - t.y, i.x - t.x)) / eg;
	}
	{
		let i = rr(n, h, 0, o);
		"x" === t && ((s.length = i), (s.point = e.getPointAtLength(i)));
		let r = i === s.length ? s.point : e.getPointAtLength(i);
		return "x" === t
			? a || !l
				? r.x
				: r.x * l.a + r.y * l.c + l.e
			: a || !l
				? r.y
				: r.x * l.b + r.y * l.d + l.f;
	}
};
/** @line 86 */
(path, offset = 0) => {
	const $path = getPath(path);
	if (!$path) return;
	const xLookup = {
		length: NaN,
		point:
			/** @type {DOMPoint} */
			null,
	};
	return {
		translateX: getPathProgress($path, "x", offset, xLookup),
		translateY: getPathProgress($path, "y", offset, xLookup),
		rotate: getPathProgress($path, "a", offset, xLookup),
	};
};
/** @line 86 */
(e, t = 0) => {
	let i = rs(e);
	if (!i) return;
	let s = { length: 0 / 0, point: null };
	return { translateX: rn(i, "x", t, s), translateY: rn(i, "y", t, s), rotate: rn(i, "a", t, s) };
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/text/scramble.js
 * @license MIT
 */
/** @line 35 */
(str) => {
	let result = "";
	for (let i = 0, l = str.length; i < l; i++) {
		if (i + 2 < l && str[i + 1] === "-" && str.charCodeAt(i) < str.charCodeAt(i + 2)) {
			const start = str.charCodeAt(i);
			const end = str.charCodeAt(i + 2);
			for (let c = start; c <= end; c++) result += String.fromCharCode(c);
			i += 2;
		} else {
			result += str[i];
		}
	}
	return result;
};
/** @line 35 */
(e) => {
	let t = "";
	for (let s = 0, i = e.length; s < i; s++)
		if (s + 2 < i && e[s + 1] === "-" && e.charCodeAt(s) < e.charCodeAt(s + 2)) {
			let r = e.charCodeAt(s),
				o = e.charCodeAt(s + 2);
			for (let n = r; n <= o; n++) t += String.fromCharCode(n);
			s += 2;
		} else t += e[s];
	return t;
};
/** @line 35 */
(e) => {
	let t = "";
	for (let i = 0, s = e.length; i < s; i++)
		if (i + 2 < s && "-" === e[i + 1] && e.charCodeAt(i) < e.charCodeAt(i + 2)) {
			let s = e.charCodeAt(i),
				r = e.charCodeAt(i + 2);
			for (let e = s; e <= r; e++) t += String.fromCharCode(e);
			i += 2;
		} else t += e[i];
	return t;
};
/** @line 69 */
(params = {}) => {
	if (!params) params = {};
	const charsParam = params.chars;
	const easeFn = parseEase(params.ease || "linear");
	const text = params.text;
	const fromParam = params.from;
	const reversed = params.reversed || false;
	const perturbation = params.perturbation || 0;
	const cursorParam = params.cursor;
	const cursorChars =
		cursorParam === true
			? "_"
			: typeof cursorParam === "number"
				? String.fromCharCode(cursorParam)
				: typeof cursorParam === "string"
					? cursorParam
					: "";
	const cursorLen = cursorChars.length;
	const seed = params.seed || 0;
	const override = params.override !== void 0 ? params.override : true;
	const revealRate = params.revealRate || 60;
	const interval = 1e3 / revealRate;
	const settleDuration = toMs(params.settleDuration) || 300;
	const settleRate = params.settleRate || 30;
	const durationParam = params.duration;
	const revealDelayParam = params.revealDelay;
	const delayParam = params.delay;
	const onChange = params.onChange || noop;
	return (target, index, targets, prevTween) => {
		const rawChars =
			typeof charsParam === "function"
				? charsParam(target, index, targets)
				: charsParam || "a-zA-Z0-9!%#_";
		const characters = expandCharRanges(charSets[rawChars] || rawChars);
		const totalChars = characters.length - 1;
		const duration = toMs(
			typeof durationParam === "function" ? durationParam(target, index, targets) : durationParam,
		);
		const revealDelay = toMs(
			typeof revealDelayParam === "function"
				? revealDelayParam(target, index, targets)
				: revealDelayParam || 0,
		);
		const delay =
			typeof delayParam === "function" ? delayParam(target, index, targets) : delayParam;
		const rng = seed ? createSeededRandom(seed) : createSeededRandom();
		if (!originalTexts.has(target)) originalTexts.set(target, target.textContent);
		const startingText = prevTween ? prevTween._value : target.textContent;
		const targetText =
			text !== void 0
				? typeof text === "function"
					? text(target, index, targets)
					: text
				: prevTween
					? prevTween._value
					: originalTexts.get(target);
		const settledText = targetText === " " || targetText === "&nbsp;" ? "\xA0" : targetText;
		const startLength = startingText === "\xA0" ? 0 : startingText.length;
		const endLength = settledText.length;
		const overrideChars =
			override === true
				? characters
				: typeof override === "string" && override.length > 0
					? expandCharRanges(
							charSets[
								/** @type {String} */
								override
							] || /** @type {String} */ override,
						)
					: null;
		const totalOverrideChars = overrideChars ? overrideChars.length - 1 : 0;
		const overrideChar = override === " " ? "\xA0" : null;
		const animLength = override === "" ? endLength : Math.max(startLength, endLength);
		const animDuration = duration > 0 ? duration : (animLength - 1) * interval + settleDuration;
		const computedDuration = round(animDuration + revealDelay, 0);
		const revealDelayRatio = revealDelay > 0 ? round(revealDelay / computedDuration, 12) : 0;
		const resolvedFrom =
			fromParam === void 0 || fromParam === "auto"
				? endLength < startLength
					? "right"
					: "left"
				: fromParam;
		const charOrder = new Int32Array(animLength);
		if (resolvedFrom === "random") {
			for (let i = 0; i < animLength; i++) charOrder[i] = i;
			for (let i = animLength - 1; i > 0; i--) {
				const j = rng(0, i);
				const t = charOrder[i];
				charOrder[i] = charOrder[j];
				charOrder[j] = t;
			}
		} else {
			const ref =
				resolvedFrom === "right"
					? (override === "" || !startLength ? animLength : startLength) - 1
					: resolvedFrom === "center"
						? ((override === "" || !startLength ? animLength : startLength) - 1) / 2
						: typeof resolvedFrom === "number"
							? resolvedFrom
							: 0;
			const abs2 = Math.abs;
			const indices = new Array(animLength);
			for (let i = 0; i < animLength; i++) indices[i] = i;
			indices.sort((a, b) => abs2(a - ref) - abs2(b - ref));
			for (let i = 0; i < animLength; i++) charOrder[indices[i]] = i;
		}
		if (reversed) {
			const last = animLength - 1;
			for (let i = 0; i < animLength; i++) charOrder[i] = last - charOrder[i];
		}
		const settleRatio = round(settleDuration / animDuration, 12);
		const settleSpacing = round((1 - settleRatio) / animLength, 12);
		const cursorZone = cursorLen * settleSpacing;
		const stepRatio = round(1e3 / (settleRate * computedDuration), 12);
		const charStarts = new Float32Array(animLength);
		const charEnds = new Float32Array(animLength);
		const scale = perturbation > 0 ? perturbation * settleRatio : 0;
		for (let c = 0; c < animLength; c++) {
			const so = scale > 0 ? ((rng(0, 2e3) - 1e3) / 1e3) * scale : 0;
			const eo = scale > 0 ? ((rng(0, 2e3) - 1e3) / 1e3) * scale : 0;
			charStarts[c] = charOrder[c] * settleSpacing + so;
			charEnds[c] = Math.ceil((charStarts[c] + settleRatio + eo) / stepRatio) * stepRatio;
		}
		if (
			endLength < animLength &&
			resolvedFrom !== "left" &&
			resolvedFrom !== "right" &&
			resolvedFrom !== "random"
		) {
			let maxExtraEnd = 0;
			for (let c = endLength; c < animLength; c++) {
				if (charEnds[c] > maxExtraEnd) maxExtraEnd = charEnds[c];
			}
			const targets2 = new Array(endLength);
			for (let c = 0; c < endLength; c++) targets2[c] = c;
			targets2.sort((a, b) => charOrder[a] - charOrder[b]);
			const targetSpacing = (1 - maxExtraEnd) / endLength;
			for (let i = 0; i < endLength; i++) {
				const revealTime = maxExtraEnd + i * targetSpacing;
				if (revealTime > charEnds[targets2[i]]) {
					charEnds[targets2[i]] = revealTime;
				}
			}
		}
		const charCache = new Array(animLength);
		for (let c = 0; c < animLength; c++) {
			charCache[c] = characters[rng(0, totalChars)];
		}
		const overrideCache = overrideChars
			? overrideChars === characters
				? charCache
				: new Array(animLength)
			: null;
		if (overrideCache && overrideCache !== charCache) {
			for (let c = 0; c < animLength; c++) {
				overrideCache[c] =
					overrideChar || /** @type {String} */ overrideChars[rng(0, overrideChars.length - 1)];
			}
		}
		let fillStartText = startingText;
		if (!prevTween) {
			if (override === "") {
				fillStartText = "";
			} else if (overrideChars) {
				fillStartText = "";
				for (let c = 0; c < startLength; c++) {
					fillStartText +=
						startingText[c] === " "
							? " "
							: /** @type {Array<String>} */
								overrideCache[c];
				}
			}
		}
		let lastValue = -1;
		let lastStep = -1;
		let scrambled = "";
		const hasOverride = override !== "";
		const hasOverrideChars = !!overrideChars;
		const hasCursor = cursorLen > 0;
		return {
			from: 0,
			to: 1,
			duration: fromMs(computedDuration),
			delay,
			ease: "linear",
			modifier: (v) => {
				if (v === lastValue) return scrambled;
				lastValue = v;
				if (delay > 0 && v <= 0) {
					scrambled = startingText;
					return startingText;
				}
				if (v <= 0) {
					scrambled = fillStartText;
					return fillStartText;
				}
				if (v >= 1) {
					scrambled = settledText;
					return settledText;
				}
				scrambled = "";
				const currentStep = (v / stepRatio) | 0;
				const refreshChars = currentStep !== lastStep;
				if (refreshChars) lastStep = currentStep;
				const linear2 = revealDelayRatio > 0 ? (v - revealDelayRatio) / (1 - revealDelayRatio) : v;
				const t = linear2 > 0 ? easeFn(linear2) : 0;
				for (let c = 0; c < animLength; c++) {
					const charStart = charStarts[c];
					const charEnd = charEnds[c];
					if (t >= charEnd) {
						if (c < endLength) scrambled += settledText[c];
						continue;
					}
					if (t <= 0 || t < charStart) {
						if (hasOverride && c < startLength) {
							if (hasOverrideChars) {
								if (startingText[c] === " ") {
									scrambled += " ";
								} else {
									if (refreshChars)
										overrideCache[c] =
											overrideChar ||
											/** @type {String} */
											overrideChars[rng(0, totalOverrideChars)];
									scrambled += /** @type {Array<String>} */ overrideCache[c];
								}
							} else {
								scrambled += startingText[c];
							}
						}
						continue;
					}
					const isSpace =
						(c < endLength && settledText[c] === " ") ||
						(c < startLength && startingText[c] === " ");
					if (isSpace) {
						scrambled += " ";
					} else if (hasCursor && t - charStart < cursorZone) {
						scrambled += cursorChars[cursorLen - 1 - (((t - charStart) / settleSpacing) | 0)];
					} else {
						if (refreshChars) charCache[c] = characters[rng(0, totalChars)];
						scrambled += charCache[c];
					}
				}
				if (refreshChars) onChange(scrambled, t);
				return scrambled;
			},
		};
	};
};
/** @line 69 */
(e = {}) => {
	e || (e = {});
	let t = e.chars,
		s = ie(e.ease || "linear"),
		i = e.text,
		r = e.from,
		o = e.reversed || !1,
		n = e.perturbation || 0,
		a = e.cursor,
		l =
			a === !0
				? "_"
				: typeof a == "number"
					? String.fromCharCode(a)
					: typeof a == "string"
						? a
						: "",
		c = l.length,
		h = e.seed || 0,
		u = e.override !== void 0 ? e.override : !0,
		m = 1e3 / (e.revealRate || 60),
		p = ht(e.settleDuration) || 300,
		f = e.settleRate || 30,
		g = e.duration,
		T = e.revealDelay,
		b = e.delay,
		w = e.onChange || V;
	return (x, N, X, k) => {
		let st = typeof t == "function" ? t(x, N, X) : t || "a-zA-Z0-9!%#_",
			J = Kn(Jn[st] || st),
			L = J.length - 1,
			Y = ht(typeof g == "function" ? g(x, N, X) : g),
			Z = ht(typeof T == "function" ? T(x, N, X) : T || 0),
			G = typeof b == "function" ? b(x, N, X) : b,
			P = h ? we(h) : we();
		Io.has(x) || Io.set(x, x.textContent);
		let M = k ? k._value : x.textContent,
			ot = i !== void 0 ? (typeof i == "function" ? i(x, N, X) : i) : k ? k._value : Io.get(x),
			nt = ot === " " || ot === "&nbsp;" ? "\xA0" : ot,
			K = M === "\xA0" ? 0 : M.length,
			gt = nt.length,
			U = u === !0 ? J : typeof u == "string" && u.length > 0 ? Kn(Jn[u] || u) : null,
			yt = U ? U.length - 1 : 0,
			y = u === " " ? "\xA0" : null,
			_ = u === "" ? gt : Math.max(K, gt),
			A = Y > 0 ? Y : (_ - 1) * m + p,
			I = S(A + Z, 0),
			z = Z > 0 ? S(Z / I, 12) : 0,
			D = r === void 0 || r === "auto" ? (gt < K ? "right" : "left") : r,
			B = new Int32Array(_);
		if (D === "random") {
			for (let E = 0; E < _; E++) B[E] = E;
			for (let E = _ - 1; E > 0; E--) {
				let H = P(0, E),
					it = B[E];
				((B[E] = B[H]), (B[H] = it));
			}
		} else {
			let E =
					D === "right"
						? (u === "" || !K ? _ : K) - 1
						: D === "center"
							? ((u === "" || !K ? _ : K) - 1) / 2
							: typeof D == "number"
								? D
								: 0,
				H = Math.abs,
				it = new Array(_);
			for (let $ = 0; $ < _; $++) it[$] = $;
			it.sort(($, Tt) => H($ - E) - H(Tt - E));
			for (let $ = 0; $ < _; $++) B[it[$]] = $;
		}
		if (o) {
			let E = _ - 1;
			for (let H = 0; H < _; H++) B[H] = E - B[H];
		}
		let q = S(p / A, 12),
			Rt = S((1 - q) / _, 12),
			Dt = c * Rt,
			Q = S(1e3 / (f * I), 12),
			j = new Float32Array(_),
			mt = new Float32Array(_),
			It = n > 0 ? n * q : 0;
		for (let E = 0; E < _; E++) {
			let H = It > 0 ? ((P(0, 2e3) - 1e3) / 1e3) * It : 0,
				it = It > 0 ? ((P(0, 2e3) - 1e3) / 1e3) * It : 0;
			((j[E] = B[E] * Rt + H), (mt[E] = Math.ceil((j[E] + q + it) / Q) * Q));
		}
		if (gt < _ && D !== "left" && D !== "right" && D !== "random") {
			let E = 0;
			for (let $ = gt; $ < _; $++) mt[$] > E && (E = mt[$]);
			let H = new Array(gt);
			for (let $ = 0; $ < gt; $++) H[$] = $;
			H.sort(($, Tt) => B[$] - B[Tt]);
			let it = (1 - E) / gt;
			for (let $ = 0; $ < gt; $++) {
				let Tt = E + $ * it;
				Tt > mt[H[$]] && (mt[H[$]] = Tt);
			}
		}
		let ut = new Array(_);
		for (let E = 0; E < _; E++) ut[E] = J[P(0, L)];
		let pt = U ? (U === J ? ut : new Array(_)) : null;
		if (pt && pt !== ut) for (let E = 0; E < _; E++) pt[E] = y || U[P(0, U.length - 1)];
		let wt = M;
		if (!k) {
			if (u === "") wt = "";
			else if (U) {
				wt = "";
				for (let E = 0; E < K; E++) wt += M[E] === " " ? " " : pt[E];
			}
		}
		let $t = -1,
			St = -1,
			at = "",
			Lt = u !== "",
			vt = !!U,
			_t = c > 0;
		return {
			from: 0,
			to: 1,
			duration: ct(I),
			delay: G,
			ease: "linear",
			modifier: (E) => {
				if (E === $t) return at;
				if ((($t = E), G > 0 && E <= 0)) return ((at = M), M);
				if (E <= 0) return ((at = wt), wt);
				if (E >= 1) return ((at = nt), nt);
				at = "";
				let H = (E / Q) | 0,
					it = H !== St;
				it && (St = H);
				let $ = z > 0 ? (E - z) / (1 - z) : E,
					Tt = $ > 0 ? s($) : 0;
				for (let lt = 0; lt < _; lt++) {
					let Wt = j[lt],
						zt = mt[lt];
					if (Tt >= zt) {
						lt < gt && (at += nt[lt]);
						continue;
					}
					if (Tt <= 0 || Tt < Wt) {
						Lt &&
							lt < K &&
							(vt
								? M[lt] === " "
									? (at += " ")
									: (it && (pt[lt] = y || U[P(0, yt)]), (at += pt[lt]))
								: (at += M[lt]));
						continue;
					}
					(lt < gt && nt[lt] === " ") || (lt < K && M[lt] === " ")
						? (at += " ")
						: _t && Tt - Wt < Dt
							? (at += l[c - 1 - (((Tt - Wt) / Rt) | 0)])
							: (it && (ut[lt] = J[P(0, L)]), (at += ut[lt]));
				}
				return (it && w(at, Tt), at);
			},
		};
	};
};
/** @line 69 */
(e = {}) => {
	e || (e = {});
	let t = e.chars,
		i = tZ(e.ease || "linear"),
		s = e.text,
		r = e.from,
		n = e.reversed || !1,
		a = e.perturbation || 0,
		l = e.cursor,
		o =
			!0 === l
				? "_"
				: "number" == typeof l
					? String.fromCharCode(l)
					: "string" == typeof l
						? l
						: "",
		h = o.length,
		d = e.seed || 0,
		u = void 0 === e.override || e.override,
		p = 1e3 / (e.revealRate || 60),
		c = e$(e.settleDuration) || 300,
		m = e.settleRate || 30,
		g = e.duration,
		f = e.revealDelay,
		_ = e.delay,
		y = e.onChange || b;
	return (e, l, v, b) => {
		let T = "function" == typeof t ? t(e, l, v) : t || "a-zA-Z0-9!%#_",
			S = rL(rB[T] || T),
			x = S.length - 1,
			w = e$("function" == typeof g ? g(e, l, v) : g),
			k = e$("function" == typeof f ? f(e, l, v) : f || 0),
			$ = "function" == typeof _ ? _(e, l, v) : _,
			C = d ? ss(d) : ss();
		rP.has(e) || rP.set(e, e.textContent);
		let E = b ? b._value : e.textContent,
			N = void 0 !== s ? ("function" == typeof s ? s(e, l, v) : s) : b ? b._value : rP.get(e),
			D = " " === N || "&nbsp;" === N ? " " : N,
			I = " " === E ? 0 : E.length,
			A = D.length,
			L = !0 === u ? S : "string" == typeof u && u.length > 0 ? rL(rB[u] || u) : null,
			B = L ? L.length - 1 : 0,
			P = " " === u ? " " : null,
			R = "" === u ? A : Math.max(I, A),
			M = w > 0 ? w : (R - 1) * p + c,
			O = ev(M + k, 0),
			V = k > 0 ? ev(k / O, 12) : 0,
			F = void 0 === r || "auto" === r ? (A < I ? "right" : "left") : r,
			X = new Int32Array(R);
		if ("random" === F) {
			for (let e = 0; e < R; e++) X[e] = e;
			for (let e = R - 1; e > 0; e--) {
				let t = C(0, e),
					i = X[e];
				((X[e] = X[t]), (X[t] = i));
			}
		} else {
			let e =
					"right" === F
						? ("" !== u && I ? I : R) - 1
						: "center" === F
							? (("" !== u && I ? I : R) - 1) / 2
							: "number" == typeof F
								? F
								: 0,
				t = Math.abs,
				i = Array(R);
			for (let e = 0; e < R; e++) i[e] = e;
			i.sort((i, s) => t(i - e) - t(s - e));
			for (let e = 0; e < R; e++) X[i[e]] = e;
		}
		if (n) {
			let e = R - 1;
			for (let t = 0; t < R; t++) X[t] = e - X[t];
		}
		let z = ev(c / M, 12),
			Y = ev((1 - z) / R, 12),
			H = h * Y,
			W = ev(1e3 / (m * O), 12),
			U = new Float32Array(R),
			q = new Float32Array(R),
			j = a > 0 ? a * z : 0;
		for (let e = 0; e < R; e++) {
			let t = j > 0 ? ((C(0, 2e3) - 1e3) / 1e3) * j : 0,
				i = j > 0 ? ((C(0, 2e3) - 1e3) / 1e3) * j : 0;
			((U[e] = X[e] * Y + t), (q[e] = Math.ceil((U[e] + z + i) / W) * W));
		}
		if (A < R && "left" !== F && "right" !== F && "random" !== F) {
			let e = 0;
			for (let t = A; t < R; t++) q[t] > e && (e = q[t]);
			let t = Array(A);
			for (let e = 0; e < A; e++) t[e] = e;
			t.sort((e, t) => X[e] - X[t]);
			let i = (1 - e) / A;
			for (let s = 0; s < A; s++) {
				let r = e + s * i;
				r > q[t[s]] && (q[t[s]] = r);
			}
		}
		let Z = Array(R);
		for (let e = 0; e < R; e++) Z[e] = S[C(0, x)];
		let G = L ? (L === S ? Z : Array(R)) : null;
		if (G && G !== Z) for (let e = 0; e < R; e++) G[e] = P || L[C(0, L.length - 1)];
		let Q = E;
		if (!b) {
			if ("" === u) Q = "";
			else if (L) {
				Q = "";
				for (let e = 0; e < I; e++) Q += " " === E[e] ? " " : G[e];
			}
		}
		let J = -1,
			K = -1,
			ee = "",
			et = "" !== u,
			ei = !!L,
			es = h > 0;
		return {
			from: 0,
			to: 1,
			duration: eC(O),
			delay: $,
			ease: "linear",
			modifier: (e) => {
				if (e === J) return ee;
				if (((J = e), $ > 0 && e <= 0)) return ((ee = E), E);
				if (e <= 0) return ((ee = Q), Q);
				if (e >= 1) return ((ee = D), D);
				ee = "";
				let t = (e / W) | 0,
					s = t !== K;
				s && (K = t);
				let r = V > 0 ? (e - V) / (1 - V) : e,
					n = r > 0 ? i(r) : 0;
				for (let e = 0; e < R; e++) {
					let t = U[e];
					if (n >= q[e]) {
						e < A && (ee += D[e]);
						continue;
					}
					if (n <= 0 || n < t) {
						et &&
							e < I &&
							(ei
								? " " === E[e]
									? (ee += " ")
									: (s && (G[e] = P || L[C(0, B)]), (ee += G[e]))
								: (ee += E[e]));
						continue;
					}
					(e < A && " " === D[e]) || (e < I && " " === E[e])
						? (ee += " ")
						: es && n - t < H
							? (ee += o[h - 1 - (((n - t) / Y) | 0)])
							: (s && (Z[e] = S[C(0, x)]), (ee += Z[e]));
				}
				return (s && y(ee, n), ee);
			},
		};
	};
};
/** @line 94 */
(target, index, targets, prevTween) => {
	const rawChars =
		typeof charsParam === "function"
			? charsParam(target, index, targets)
			: charsParam || "a-zA-Z0-9!%#_";
	const characters = expandCharRanges(charSets[rawChars] || rawChars);
	const totalChars = characters.length - 1;
	const duration = toMs(
		typeof durationParam === "function" ? durationParam(target, index, targets) : durationParam,
	);
	const revealDelay = toMs(
		typeof revealDelayParam === "function"
			? revealDelayParam(target, index, targets)
			: revealDelayParam || 0,
	);
	const delay = typeof delayParam === "function" ? delayParam(target, index, targets) : delayParam;
	const rng = seed ? createSeededRandom(seed) : createSeededRandom();
	if (!originalTexts.has(target)) originalTexts.set(target, target.textContent);
	const startingText = prevTween ? prevTween._value : target.textContent;
	const targetText =
		text !== void 0
			? typeof text === "function"
				? text(target, index, targets)
				: text
			: prevTween
				? prevTween._value
				: originalTexts.get(target);
	const settledText = targetText === " " || targetText === "&nbsp;" ? "\xA0" : targetText;
	const startLength = startingText === "\xA0" ? 0 : startingText.length;
	const endLength = settledText.length;
	const overrideChars =
		override === true
			? characters
			: typeof override === "string" && override.length > 0
				? expandCharRanges(
						charSets[
							/** @type {String} */
							override
						] || /** @type {String} */ override,
					)
				: null;
	const totalOverrideChars = overrideChars ? overrideChars.length - 1 : 0;
	const overrideChar = override === " " ? "\xA0" : null;
	const animLength = override === "" ? endLength : Math.max(startLength, endLength);
	const animDuration = duration > 0 ? duration : (animLength - 1) * interval + settleDuration;
	const computedDuration = round(animDuration + revealDelay, 0);
	const revealDelayRatio = revealDelay > 0 ? round(revealDelay / computedDuration, 12) : 0;
	const resolvedFrom =
		fromParam === void 0 || fromParam === "auto"
			? endLength < startLength
				? "right"
				: "left"
			: fromParam;
	const charOrder = new Int32Array(animLength);
	if (resolvedFrom === "random") {
		for (let i = 0; i < animLength; i++) charOrder[i] = i;
		for (let i = animLength - 1; i > 0; i--) {
			const j = rng(0, i);
			const t = charOrder[i];
			charOrder[i] = charOrder[j];
			charOrder[j] = t;
		}
	} else {
		const ref =
			resolvedFrom === "right"
				? (override === "" || !startLength ? animLength : startLength) - 1
				: resolvedFrom === "center"
					? ((override === "" || !startLength ? animLength : startLength) - 1) / 2
					: typeof resolvedFrom === "number"
						? resolvedFrom
						: 0;
		const abs2 = Math.abs;
		const indices = new Array(animLength);
		for (let i = 0; i < animLength; i++) indices[i] = i;
		indices.sort((a, b) => abs2(a - ref) - abs2(b - ref));
		for (let i = 0; i < animLength; i++) charOrder[indices[i]] = i;
	}
	if (reversed) {
		const last = animLength - 1;
		for (let i = 0; i < animLength; i++) charOrder[i] = last - charOrder[i];
	}
	const settleRatio = round(settleDuration / animDuration, 12);
	const settleSpacing = round((1 - settleRatio) / animLength, 12);
	const cursorZone = cursorLen * settleSpacing;
	const stepRatio = round(1e3 / (settleRate * computedDuration), 12);
	const charStarts = new Float32Array(animLength);
	const charEnds = new Float32Array(animLength);
	const scale = perturbation > 0 ? perturbation * settleRatio : 0;
	for (let c = 0; c < animLength; c++) {
		const so = scale > 0 ? ((rng(0, 2e3) - 1e3) / 1e3) * scale : 0;
		const eo = scale > 0 ? ((rng(0, 2e3) - 1e3) / 1e3) * scale : 0;
		charStarts[c] = charOrder[c] * settleSpacing + so;
		charEnds[c] = Math.ceil((charStarts[c] + settleRatio + eo) / stepRatio) * stepRatio;
	}
	if (
		endLength < animLength &&
		resolvedFrom !== "left" &&
		resolvedFrom !== "right" &&
		resolvedFrom !== "random"
	) {
		let maxExtraEnd = 0;
		for (let c = endLength; c < animLength; c++) {
			if (charEnds[c] > maxExtraEnd) maxExtraEnd = charEnds[c];
		}
		const targets2 = new Array(endLength);
		for (let c = 0; c < endLength; c++) targets2[c] = c;
		targets2.sort((a, b) => charOrder[a] - charOrder[b]);
		const targetSpacing = (1 - maxExtraEnd) / endLength;
		for (let i = 0; i < endLength; i++) {
			const revealTime = maxExtraEnd + i * targetSpacing;
			if (revealTime > charEnds[targets2[i]]) {
				charEnds[targets2[i]] = revealTime;
			}
		}
	}
	const charCache = new Array(animLength);
	for (let c = 0; c < animLength; c++) {
		charCache[c] = characters[rng(0, totalChars)];
	}
	const overrideCache = overrideChars
		? overrideChars === characters
			? charCache
			: new Array(animLength)
		: null;
	if (overrideCache && overrideCache !== charCache) {
		for (let c = 0; c < animLength; c++) {
			overrideCache[c] =
				overrideChar || /** @type {String} */ overrideChars[rng(0, overrideChars.length - 1)];
		}
	}
	let fillStartText = startingText;
	if (!prevTween) {
		if (override === "") {
			fillStartText = "";
		} else if (overrideChars) {
			fillStartText = "";
			for (let c = 0; c < startLength; c++) {
				fillStartText +=
					startingText[c] === " "
						? " "
						: /** @type {Array<String>} */
							overrideCache[c];
			}
		}
	}
	let lastValue = -1;
	let lastStep = -1;
	let scrambled = "";
	const hasOverride = override !== "";
	const hasOverrideChars = !!overrideChars;
	const hasCursor = cursorLen > 0;
	return {
		from: 0,
		to: 1,
		duration: fromMs(computedDuration),
		delay,
		ease: "linear",
		modifier: (v) => {
			if (v === lastValue) return scrambled;
			lastValue = v;
			if (delay > 0 && v <= 0) {
				scrambled = startingText;
				return startingText;
			}
			if (v <= 0) {
				scrambled = fillStartText;
				return fillStartText;
			}
			if (v >= 1) {
				scrambled = settledText;
				return settledText;
			}
			scrambled = "";
			const currentStep = (v / stepRatio) | 0;
			const refreshChars = currentStep !== lastStep;
			if (refreshChars) lastStep = currentStep;
			const linear2 = revealDelayRatio > 0 ? (v - revealDelayRatio) / (1 - revealDelayRatio) : v;
			const t = linear2 > 0 ? easeFn(linear2) : 0;
			for (let c = 0; c < animLength; c++) {
				const charStart = charStarts[c];
				const charEnd = charEnds[c];
				if (t >= charEnd) {
					if (c < endLength) scrambled += settledText[c];
					continue;
				}
				if (t <= 0 || t < charStart) {
					if (hasOverride && c < startLength) {
						if (hasOverrideChars) {
							if (startingText[c] === " ") {
								scrambled += " ";
							} else {
								if (refreshChars)
									overrideCache[c] =
										overrideChar || /** @type {String} */ overrideChars[rng(0, totalOverrideChars)];
								scrambled += /** @type {Array<String>} */ overrideCache[c];
							}
						} else {
							scrambled += startingText[c];
						}
					}
					continue;
				}
				const isSpace =
					(c < endLength && settledText[c] === " ") || (c < startLength && startingText[c] === " ");
				if (isSpace) {
					scrambled += " ";
				} else if (hasCursor && t - charStart < cursorZone) {
					scrambled += cursorChars[cursorLen - 1 - (((t - charStart) / settleSpacing) | 0)];
				} else {
					if (refreshChars) charCache[c] = characters[rng(0, totalChars)];
					scrambled += charCache[c];
				}
			}
			if (refreshChars) onChange(scrambled, t);
			return scrambled;
		},
	};
};
/** @line 94 */
(x, N, X, k) => {
	let st = typeof t == "function" ? t(x, N, X) : t || "a-zA-Z0-9!%#_",
		J = Kn(Jn[st] || st),
		L = J.length - 1,
		Y = ht(typeof g == "function" ? g(x, N, X) : g),
		Z = ht(typeof T == "function" ? T(x, N, X) : T || 0),
		G = typeof b == "function" ? b(x, N, X) : b,
		P = h ? we(h) : we();
	Io.has(x) || Io.set(x, x.textContent);
	let M = k ? k._value : x.textContent,
		ot = i !== void 0 ? (typeof i == "function" ? i(x, N, X) : i) : k ? k._value : Io.get(x),
		nt = ot === " " || ot === "&nbsp;" ? "\xA0" : ot,
		K = M === "\xA0" ? 0 : M.length,
		gt = nt.length,
		U = u === !0 ? J : typeof u == "string" && u.length > 0 ? Kn(Jn[u] || u) : null,
		yt = U ? U.length - 1 : 0,
		y = u === " " ? "\xA0" : null,
		_ = u === "" ? gt : Math.max(K, gt),
		A = Y > 0 ? Y : (_ - 1) * m + p,
		I = S(A + Z, 0),
		z = Z > 0 ? S(Z / I, 12) : 0,
		D = r === void 0 || r === "auto" ? (gt < K ? "right" : "left") : r,
		B = new Int32Array(_);
	if (D === "random") {
		for (let E = 0; E < _; E++) B[E] = E;
		for (let E = _ - 1; E > 0; E--) {
			let H = P(0, E),
				it = B[E];
			((B[E] = B[H]), (B[H] = it));
		}
	} else {
		let E =
				D === "right"
					? (u === "" || !K ? _ : K) - 1
					: D === "center"
						? ((u === "" || !K ? _ : K) - 1) / 2
						: typeof D == "number"
							? D
							: 0,
			H = Math.abs,
			it = new Array(_);
		for (let $ = 0; $ < _; $++) it[$] = $;
		it.sort(($, Tt) => H($ - E) - H(Tt - E));
		for (let $ = 0; $ < _; $++) B[it[$]] = $;
	}
	if (o) {
		let E = _ - 1;
		for (let H = 0; H < _; H++) B[H] = E - B[H];
	}
	let q = S(p / A, 12),
		Rt = S((1 - q) / _, 12),
		Dt = c * Rt,
		Q = S(1e3 / (f * I), 12),
		j = new Float32Array(_),
		mt = new Float32Array(_),
		It = n > 0 ? n * q : 0;
	for (let E = 0; E < _; E++) {
		let H = It > 0 ? ((P(0, 2e3) - 1e3) / 1e3) * It : 0,
			it = It > 0 ? ((P(0, 2e3) - 1e3) / 1e3) * It : 0;
		((j[E] = B[E] * Rt + H), (mt[E] = Math.ceil((j[E] + q + it) / Q) * Q));
	}
	if (gt < _ && D !== "left" && D !== "right" && D !== "random") {
		let E = 0;
		for (let $ = gt; $ < _; $++) mt[$] > E && (E = mt[$]);
		let H = new Array(gt);
		for (let $ = 0; $ < gt; $++) H[$] = $;
		H.sort(($, Tt) => B[$] - B[Tt]);
		let it = (1 - E) / gt;
		for (let $ = 0; $ < gt; $++) {
			let Tt = E + $ * it;
			Tt > mt[H[$]] && (mt[H[$]] = Tt);
		}
	}
	let ut = new Array(_);
	for (let E = 0; E < _; E++) ut[E] = J[P(0, L)];
	let pt = U ? (U === J ? ut : new Array(_)) : null;
	if (pt && pt !== ut) for (let E = 0; E < _; E++) pt[E] = y || U[P(0, U.length - 1)];
	let wt = M;
	if (!k) {
		if (u === "") wt = "";
		else if (U) {
			wt = "";
			for (let E = 0; E < K; E++) wt += M[E] === " " ? " " : pt[E];
		}
	}
	let $t = -1,
		St = -1,
		at = "",
		Lt = u !== "",
		vt = !!U,
		_t = c > 0;
	return {
		from: 0,
		to: 1,
		duration: ct(I),
		delay: G,
		ease: "linear",
		modifier: (E) => {
			if (E === $t) return at;
			if ((($t = E), G > 0 && E <= 0)) return ((at = M), M);
			if (E <= 0) return ((at = wt), wt);
			if (E >= 1) return ((at = nt), nt);
			at = "";
			let H = (E / Q) | 0,
				it = H !== St;
			it && (St = H);
			let $ = z > 0 ? (E - z) / (1 - z) : E,
				Tt = $ > 0 ? s($) : 0;
			for (let lt = 0; lt < _; lt++) {
				let Wt = j[lt],
					zt = mt[lt];
				if (Tt >= zt) {
					lt < gt && (at += nt[lt]);
					continue;
				}
				if (Tt <= 0 || Tt < Wt) {
					Lt &&
						lt < K &&
						(vt
							? M[lt] === " "
								? (at += " ")
								: (it && (pt[lt] = y || U[P(0, yt)]), (at += pt[lt]))
							: (at += M[lt]));
					continue;
				}
				(lt < gt && nt[lt] === " ") || (lt < K && M[lt] === " ")
					? (at += " ")
					: _t && Tt - Wt < Dt
						? (at += l[c - 1 - (((Tt - Wt) / Rt) | 0)])
						: (it && (ut[lt] = J[P(0, L)]), (at += ut[lt]));
			}
			return (it && w(at, Tt), at);
		},
	};
};
/** @line 94 */
(e, l, v, b) => {
	let T = "function" == typeof t ? t(e, l, v) : t || "a-zA-Z0-9!%#_",
		S = rL(rB[T] || T),
		x = S.length - 1,
		w = e$("function" == typeof g ? g(e, l, v) : g),
		k = e$("function" == typeof f ? f(e, l, v) : f || 0),
		$ = "function" == typeof _ ? _(e, l, v) : _,
		C = d ? ss(d) : ss();
	rP.has(e) || rP.set(e, e.textContent);
	let E = b ? b._value : e.textContent,
		N = void 0 !== s ? ("function" == typeof s ? s(e, l, v) : s) : b ? b._value : rP.get(e),
		D = " " === N || "&nbsp;" === N ? " " : N,
		I = " " === E ? 0 : E.length,
		A = D.length,
		L = !0 === u ? S : "string" == typeof u && u.length > 0 ? rL(rB[u] || u) : null,
		B = L ? L.length - 1 : 0,
		P = " " === u ? " " : null,
		R = "" === u ? A : Math.max(I, A),
		M = w > 0 ? w : (R - 1) * p + c,
		O = ev(M + k, 0),
		V = k > 0 ? ev(k / O, 12) : 0,
		F = void 0 === r || "auto" === r ? (A < I ? "right" : "left") : r,
		X = new Int32Array(R);
	if ("random" === F) {
		for (let e = 0; e < R; e++) X[e] = e;
		for (let e = R - 1; e > 0; e--) {
			let t = C(0, e),
				i = X[e];
			((X[e] = X[t]), (X[t] = i));
		}
	} else {
		let e =
				"right" === F
					? ("" !== u && I ? I : R) - 1
					: "center" === F
						? (("" !== u && I ? I : R) - 1) / 2
						: "number" == typeof F
							? F
							: 0,
			t = Math.abs,
			i = Array(R);
		for (let e = 0; e < R; e++) i[e] = e;
		i.sort((i, s) => t(i - e) - t(s - e));
		for (let e = 0; e < R; e++) X[i[e]] = e;
	}
	if (n) {
		let e = R - 1;
		for (let t = 0; t < R; t++) X[t] = e - X[t];
	}
	let z = ev(c / M, 12),
		Y = ev((1 - z) / R, 12),
		H = h * Y,
		W = ev(1e3 / (m * O), 12),
		U = new Float32Array(R),
		q = new Float32Array(R),
		j = a > 0 ? a * z : 0;
	for (let e = 0; e < R; e++) {
		let t = j > 0 ? ((C(0, 2e3) - 1e3) / 1e3) * j : 0,
			i = j > 0 ? ((C(0, 2e3) - 1e3) / 1e3) * j : 0;
		((U[e] = X[e] * Y + t), (q[e] = Math.ceil((U[e] + z + i) / W) * W));
	}
	if (A < R && "left" !== F && "right" !== F && "random" !== F) {
		let e = 0;
		for (let t = A; t < R; t++) q[t] > e && (e = q[t]);
		let t = Array(A);
		for (let e = 0; e < A; e++) t[e] = e;
		t.sort((e, t) => X[e] - X[t]);
		let i = (1 - e) / A;
		for (let s = 0; s < A; s++) {
			let r = e + s * i;
			r > q[t[s]] && (q[t[s]] = r);
		}
	}
	let Z = Array(R);
	for (let e = 0; e < R; e++) Z[e] = S[C(0, x)];
	let G = L ? (L === S ? Z : Array(R)) : null;
	if (G && G !== Z) for (let e = 0; e < R; e++) G[e] = P || L[C(0, L.length - 1)];
	let Q = E;
	if (!b) {
		if ("" === u) Q = "";
		else if (L) {
			Q = "";
			for (let e = 0; e < I; e++) Q += " " === E[e] ? " " : G[e];
		}
	}
	let J = -1,
		K = -1,
		ee = "",
		et = "" !== u,
		ei = !!L,
		es = h > 0;
	return {
		from: 0,
		to: 1,
		duration: eC(O),
		delay: $,
		ease: "linear",
		modifier: (e) => {
			if (e === J) return ee;
			if (((J = e), $ > 0 && e <= 0)) return ((ee = E), E);
			if (e <= 0) return ((ee = Q), Q);
			if (e >= 1) return ((ee = D), D);
			ee = "";
			let t = (e / W) | 0,
				s = t !== K;
			s && (K = t);
			let r = V > 0 ? (e - V) / (1 - V) : e,
				n = r > 0 ? i(r) : 0;
			for (let e = 0; e < R; e++) {
				let t = U[e];
				if (n >= q[e]) {
					e < A && (ee += D[e]);
					continue;
				}
				if (n <= 0 || n < t) {
					et &&
						e < I &&
						(ei
							? " " === E[e]
								? (ee += " ")
								: (s && (G[e] = P || L[C(0, B)]), (ee += G[e]))
							: (ee += E[e]));
					continue;
				}
				(e < A && " " === D[e]) || (e < I && " " === E[e])
					? (ee += " ")
					: es && n - t < H
						? (ee += o[h - 1 - (((n - t) / Y) | 0)])
						: (s && (Z[e] = S[C(0, x)]), (ee += Z[e]));
			}
			return (s && y(ee, n), ee);
		},
	};
};
/** @line 219 */
(v) => {
	if (v === lastValue) return scrambled;
	lastValue = v;
	if (delay > 0 && v <= 0) {
		scrambled = startingText;
		return startingText;
	}
	if (v <= 0) {
		scrambled = fillStartText;
		return fillStartText;
	}
	if (v >= 1) {
		scrambled = settledText;
		return settledText;
	}
	scrambled = "";
	const currentStep = (v / stepRatio) | 0;
	const refreshChars = currentStep !== lastStep;
	if (refreshChars) lastStep = currentStep;
	const linear2 = revealDelayRatio > 0 ? (v - revealDelayRatio) / (1 - revealDelayRatio) : v;
	const t = linear2 > 0 ? easeFn(linear2) : 0;
	for (let c = 0; c < animLength; c++) {
		const charStart = charStarts[c];
		const charEnd = charEnds[c];
		if (t >= charEnd) {
			if (c < endLength) scrambled += settledText[c];
			continue;
		}
		if (t <= 0 || t < charStart) {
			if (hasOverride && c < startLength) {
				if (hasOverrideChars) {
					if (startingText[c] === " ") {
						scrambled += " ";
					} else {
						if (refreshChars)
							overrideCache[c] =
								overrideChar || /** @type {String} */ overrideChars[rng(0, totalOverrideChars)];
						scrambled += /** @type {Array<String>} */ overrideCache[c];
					}
				} else {
					scrambled += startingText[c];
				}
			}
			continue;
		}
		const isSpace =
			(c < endLength && settledText[c] === " ") || (c < startLength && startingText[c] === " ");
		if (isSpace) {
			scrambled += " ";
		} else if (hasCursor && t - charStart < cursorZone) {
			scrambled += cursorChars[cursorLen - 1 - (((t - charStart) / settleSpacing) | 0)];
		} else {
			if (refreshChars) charCache[c] = characters[rng(0, totalChars)];
			scrambled += charCache[c];
		}
	}
	if (refreshChars) onChange(scrambled, t);
	return scrambled;
};
/** @line 219 */
(E) => {
	if (E === $t) return at;
	if ((($t = E), G > 0 && E <= 0)) return ((at = M), M);
	if (E <= 0) return ((at = wt), wt);
	if (E >= 1) return ((at = nt), nt);
	at = "";
	let H = (E / Q) | 0,
		it = H !== St;
	it && (St = H);
	let $ = z > 0 ? (E - z) / (1 - z) : E,
		Tt = $ > 0 ? s($) : 0;
	for (let lt = 0; lt < _; lt++) {
		let Wt = j[lt],
			zt = mt[lt];
		if (Tt >= zt) {
			lt < gt && (at += nt[lt]);
			continue;
		}
		if (Tt <= 0 || Tt < Wt) {
			Lt &&
				lt < K &&
				(vt
					? M[lt] === " "
						? (at += " ")
						: (it && (pt[lt] = y || U[P(0, yt)]), (at += pt[lt]))
					: (at += M[lt]));
			continue;
		}
		(lt < gt && nt[lt] === " ") || (lt < K && M[lt] === " ")
			? (at += " ")
			: _t && Tt - Wt < Dt
				? (at += l[c - 1 - (((Tt - Wt) / Rt) | 0)])
				: (it && (ut[lt] = J[P(0, L)]), (at += ut[lt]));
	}
	return (it && w(at, Tt), at);
};
/** @line 219 */
(e) => {
	if (e === J) return ee;
	if (((J = e), $ > 0 && e <= 0)) return ((ee = E), E);
	if (e <= 0) return ((ee = Q), Q);
	if (e >= 1) return ((ee = D), D);
	ee = "";
	let t = (e / W) | 0,
		s = t !== K;
	s && (K = t);
	let r = V > 0 ? (e - V) / (1 - V) : e,
		n = r > 0 ? i(r) : 0;
	for (let e = 0; e < R; e++) {
		let t = U[e];
		if (n >= q[e]) {
			e < A && (ee += D[e]);
			continue;
		}
		if (n <= 0 || n < t) {
			et &&
				e < I &&
				(ei
					? " " === E[e]
						? (ee += " ")
						: (s && (G[e] = P || L[C(0, B)]), (ee += G[e]))
					: (ee += E[e]));
			continue;
		}
		(e < A && " " === D[e]) || (e < I && " " === E[e])
			? (ee += " ")
			: es && n - t < H
				? (ee += o[h - 1 - (((n - t) / Y) | 0)])
				: (s && (Z[e] = S[C(0, x)]), (ee += Z[e]));
	}
	return (s && y(ee, n), ee);
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/text/split.js
 * @license MIT
 */
/** @line 79 */
($el) => {
	if (!$el.childElementCount && !$el.textContent.trim()) {
		const $parent = $el.parentElement;
		$el.remove();
		if ($parent) filterEmptyElements($parent);
	}
};
/** @line 79 */
(e) => {
	if (!e.childElementCount && !e.textContent.trim()) {
		let t = e.parentElement;
		(e.remove(), t && Zn(t));
	}
};
/** @line 93 */
($el, lineIndex, bin) => {
	const dataLineAttr = $el.getAttribute(dataLine);
	if ((dataLineAttr !== null && +dataLineAttr !== lineIndex) || $el.tagName === "BR") {
		bin.add($el);
		const prev = $el.previousSibling;
		const next = $el.nextSibling;
		if (prev && prev.nodeType === 3 && whiteSpaceRgx.test(prev.textContent)) {
			bin.add(prev);
		}
		if (next && next.nodeType === 3 && whiteSpaceRgx.test(next.textContent)) {
			bin.add(next);
		}
	}
	let i = $el.childElementCount;
	while (i--)
		filterLineElements(
			/** @type {HTMLElement} */
			$el.children[i],
			lineIndex,
			bin,
		);
	return bin;
};
/** @line 93 */
(e, t, s) => {
	let i = e.getAttribute(Ci);
	if ((i !== null && +i !== t) || e.tagName === "BR") {
		s.add(e);
		let o = e.previousSibling,
			n = e.nextSibling;
		(o && o.nodeType === 3 && Ao.test(o.textContent) && s.add(o),
			n && n.nodeType === 3 && Ao.test(n.textContent) && s.add(n));
	}
	let r = e.childElementCount;
	for (; r--;) Gn(e.children[r], t, s);
	return s;
};
/** @line 93 */
(e, t, i) => {
	let s = e.getAttribute(ry);
	if ((null !== s && +s !== t) || "BR" === e.tagName) {
		i.add(e);
		let t = e.previousSibling,
			s = e.nextSibling;
		(t && 3 === t.nodeType && rm.test(t.textContent) && i.add(t),
			s && 3 === s.nodeType && rm.test(s.textContent) && i.add(s));
	}
	let r = e.childElementCount;
	for (; r--;) rC(e.children[r], t, i);
	return i;
};
/** @line 117 */
(type, params = {}) => {
	let template = ``;
	if (!params) params = {};
	const classString = isStr(params.class) ? ` class="${params.class}"` : "";
	const cloneType = setValue(params.clone, false);
	const wrapType = setValue(params.wrap, false);
	const overflow = wrapType ? (wrapType === true ? "clip" : wrapType) : cloneType ? "clip" : false;
	if (wrapType) template += `<span${overflow ? ` style="overflow:${overflow};"` : ""}>`;
	template += `<span${classString}${cloneType ? ` style="position:relative;"` : ""} data-${type}="{i}">`;
	if (cloneType) {
		const left = cloneType === "left" ? "-100%" : cloneType === "right" ? "100%" : "0";
		const top = cloneType === "top" ? "-100%" : cloneType === "bottom" ? "100%" : "0";
		template += `<span>{value}</span>`;
		template += `<span inert style="position:absolute;top:${top};left:${left};white-space:nowrap;">{value}</span>`;
	} else {
		template += `{value}`;
	}
	template += `</span>`;
	if (wrapType) template += `</span>`;
	return template;
};
/** @line 117 */
(e, t = {}) => {
	let s = "";
	t || (t = {});
	let i = bt(t.class) ? ` class="${t.class}"` : "",
		r = C(t.clone, !1),
		o = C(t.wrap, !1),
		n = o ? (o === !0 ? "clip" : o) : r ? "clip" : !1;
	if (
		(o && (s += `<span${n ? ` style="overflow:${n};"` : ""}>`),
		(s += `<span${i}${r ? ' style="position:relative;"' : ""} data-${e}="{i}">`),
		r)
	) {
		let a = r === "left" ? "-100%" : r === "right" ? "100%" : "0",
			l = r === "top" ? "-100%" : r === "bottom" ? "100%" : "0";
		((s += "<span>{value}</span>"),
			(s += `<span inert style="position:absolute;top:${l};left:${a};white-space:nowrap;">{value}</span>`));
	} else s += "{value}";
	return ((s += "</span>"), o && (s += "</span>"), s);
};
/** @line 117 */
(e, t = {}) => {
	let i = "";
	t || (t = {});
	let s = Y(t.class) ? ` class="${t.class}"` : "",
		r = eJ(t.clone, !1),
		n = eJ(t.wrap, !1),
		a = n ? (!0 === n ? "clip" : n) : !!r && "clip";
	return (
		n && (i += `<span${a ? ` style="overflow:${a};"` : ""}>`),
		(i += `<span${s}${r ? ' style="position:relative;"' : ""} data-${e}="{i}">`),
		r
			? (i += `<span>{value}</span><span inert style="position:absolute;top:${"top" === r ? "-100%" : "bottom" === r ? "100%" : "0"};left:${"left" === r ? "-100%" : "right" === r ? "100%" : "0"};white-space:nowrap;">{value}</span>`)
			: (i += "{value}"),
		(i += "</span>"),
		n && (i += "</span>"),
		i
	);
};
/** @line 151 */
(htmlTemplate, store, node, $parentFragment, type, debug, lineIndex, wordIndex, charIndex) => {
	const isLine = type === lineType;
	const isChar = type === charType;
	const className = `_${type}_`;
	const template = isFnc(htmlTemplate) ? htmlTemplate(node) : htmlTemplate;
	const displayStyle = isLine ? "block" : "inline-block";
	$splitTemplate.innerHTML = template
		.replace(valueRgx, `<i class="${className}"></i>`)
		.replace(indexRgx, `${isChar ? charIndex : isLine ? lineIndex : wordIndex}`);
	const $content = $splitTemplate.content;
	const $highestParent =
		/** @type {HTMLElement} */
		$content.firstElementChild;
	const $split =
		/** @type {HTMLElement} */
		$content.querySelector(`[data-${type}]`) || $highestParent;
	const $replacables =
		/** @type {NodeListOf<HTMLElement>} */
		$content.querySelectorAll(`i.${className}`);
	const replacablesLength = $replacables.length;
	if (replacablesLength) {
		$highestParent.style.display = displayStyle;
		$split.style.display = displayStyle;
		$split.setAttribute(dataLine, `${lineIndex}`);
		if (!isLine) {
			$split.setAttribute("data-word", `${wordIndex}`);
			if (isChar) $split.setAttribute("data-char", `${charIndex}`);
		}
		let i = replacablesLength;
		while (i--) {
			const $replace = $replacables[i];
			const $closestParent = $replace.parentElement;
			$closestParent.style.display = displayStyle;
			if (isLine) {
				$closestParent.innerHTML = /** @type {HTMLElement} */ node.innerHTML;
			} else {
				$closestParent.replaceChild(node.cloneNode(true), $replace);
			}
		}
		store.push($split);
		$parentFragment.appendChild($content);
	} else {
		console.warn(`The expression "{value}" is missing from the provided template.`);
	}
	if (debug) $highestParent.style.outline = `1px dotted ${debugColors2[type]}`;
	return $highestParent;
};
/** @line 151 */
(e, t, s, i, r, o, n, a, l) => {
	let c = r === Ro,
		h = r === wi,
		u = `_${r}_`,
		d = et(e) ? e(s) : e,
		m = c ? "block" : "inline-block";
	wr.innerHTML = d.replace(fl, `<i class="${u}"></i>`).replace(ml, `${h ? l : c ? n : a}`);
	let p = wr.content,
		f = p.firstElementChild,
		g = p.querySelector(`[data-${r}]`) || f,
		T = p.querySelectorAll(`i.${u}`),
		b = T.length;
	if (b) {
		((f.style.display = m),
			(g.style.display = m),
			g.setAttribute(Ci, `${n}`),
			c || (g.setAttribute("data-word", `${a}`), h && g.setAttribute("data-char", `${l}`)));
		let w = b;
		for (; w--;) {
			let x = T[w],
				N = x.parentElement;
			((N.style.display = m), c ? (N.innerHTML = s.innerHTML) : N.replaceChild(s.cloneNode(!0), x));
		}
		(t.push(g), i.appendChild(p));
	} else console.warn('The expression "{value}" is missing from the provided template.');
	return (o && (f.style.outline = `1px dotted ${pl[r]}`), f);
};
/** @line 151 */
(e, t, i, s, r, n, a, l, o) => {
	let h = r === rg,
		d = r === r_,
		u = `_${r}_`,
		p = H(e) ? e(i) : e,
		c = h ? "block" : "inline-block";
	rT.innerHTML = p.replace(ru, `<i class="${u}"></i>`).replace(rp, `${d ? o : h ? a : l}`);
	let m = rT.content,
		g = m.firstElementChild,
		f = m.querySelector(`[data-${r}]`) || g,
		_ = m.querySelectorAll(`i.${u}`),
		y = _.length;
	if (y) {
		((g.style.display = c),
			(f.style.display = c),
			f.setAttribute(ry, `${a}`),
			!h && (f.setAttribute("data-word", `${l}`), d && f.setAttribute("data-char", `${o}`)));
		let e = y;
		for (; e--;) {
			let t = _[e],
				s = t.parentElement;
			((s.style.display = c), h ? (s.innerHTML = i.innerHTML) : s.replaceChild(i.cloneNode(!0), t));
		}
		(t.push(f), s.appendChild(m));
	} else console.warn('The expression "{value}" is missing from the provided template.');
	return (n && (g.style.outline = `1px dotted ${rk[r]}`), g);
};
/** @line 202 */
({method(target, parameters = {}) {
      if (!wordSegmenter) wordSegmenter = segmenter ? new segmenter([], { granularity: wordType }) : {
        segment: (text) => {
          const segments = [];
          const words2 = text.split(whiteSpaceGroupRgx);
          for (let i = 0, l = words2.length; i < l; i++) {
            const segment = words2[i];
            segments.push({
              segment,
              isWordLike: !whiteSpaceRgx.test(segment)
              // Consider non-whitespace as word-like
            });
          }
          return segments;
        }
      };
      if (!graphemeSegmenter) graphemeSegmenter = segmenter ? new segmenter([], { granularity: "grapheme" }) : {
        segment: (text) => [...text].map((char) => ({ segment: char }))
      };
      if (!$splitTemplate && isBrowser) $splitTemplate = doc.createElement("template");
      if (scope.current) scope.current.register(this);
      const { words, chars, lines, accessible, includeSpaces, debug } = parameters;
      const $target = (
        /** @type {HTMLElement} */
        (target = isArr(target) ? target[0] : target) && /** @type {Node} */
        target.nodeType ? target : (getNodeList(target) || [])[0]
      );
      const lineParams = lines === true ? {} : lines;
      const wordParams = words === true || isUnd(words) ? {} : words;
      const charParams = chars === true ? {} : chars;
      this.debug = setValue(debug, false);
      this.includeSpaces = setValue(includeSpaces, false);
      this.accessible = setValue(accessible, true);
      this.linesOnly = lineParams && (!wordParams && !charParams);
      this.lineTemplate = isObj(lineParams) ? generateTemplate(
        lineType,
        /** @type {SplitTemplateParams} */
        lineParams
      ) : lineParams;
      this.wordTemplate = isObj(wordParams) || this.linesOnly ? generateTemplate(
        wordType,
        /** @type {SplitTemplateParams} */
        wordParams
      ) : wordParams;
      this.charTemplate = isObj(charParams) ? generateTemplate(
        charType,
        /** @type {SplitTemplateParams} */
        charParams
      ) : charParams;
      this.$target = $target;
      this.html = $target && $target.innerHTML;
      this.lines = [];
      this.words = [];
      this.chars = [];
      this.effects = [];
      this.effectsCleanups = [];
      this.cache = null;
      this.ready = false;
      this.width = 0;
      this.resizeTimeout = null;
      const handleSplit = () => this.html && (lineParams || wordParams || charParams) && this.split();
      this.resizeObserver = new ResizeObserver(() => {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
          const currentWidth = (
            /** @type {HTMLElement} */
            $target.offsetWidth
          );
          if (currentWidth === this.width) return;
          this.width = currentWidth;
          handleSplit();
        }, 150);
      });
      if (this.lineTemplate && !this.ready) {
        doc.fonts.ready.then(handleSplit);
      } else {
        handleSplit();
      }
      $target ? this.resizeObserver.observe($target) : console.warn("No Text Splitter target found.");
    }});
/** @line 202 */
({
	method(t, s = {}) {
		(wo ||
			(wo = xr
				? new xr([], { granularity: Si })
				: {
						segment: (p) => {
							let f = [],
								g = p.split(So);
							for (let T = 0, b = g.length; T < b; T++) {
								let w = g[T];
								f.push({ segment: w, isWordLike: !Ao.test(w) });
							}
							return f;
						},
					}),
			Co ||
				(Co = xr
					? new xr([], { granularity: "grapheme" })
					: { segment: (p) => [...p].map((f) => ({ segment: f })) }),
			!wr && oe && (wr = F.createElement("template")),
			xt.current && xt.current.register(this));
		let { words: i, chars: r, lines: o, accessible: n, includeSpaces: a, debug: l } = s,
			c = (t = Nt(t) ? t[0] : t) && t.nodeType ? t : (Yi(t) || [])[0],
			h = o === !0 ? {} : o,
			u = i === !0 || v(i) ? {} : i,
			d = r === !0 ? {} : r;
		((this.debug = C(l, !1)),
			(this.includeSpaces = C(a, !1)),
			(this.accessible = C(n, !0)),
			(this.linesOnly = h && !u && !d),
			(this.lineTemplate = Ct(h) ? ko(Ro, h) : h),
			(this.wordTemplate = Ct(u) || this.linesOnly ? ko(Si, u) : u),
			(this.charTemplate = Ct(d) ? ko(wi, d) : d),
			(this.$target = c),
			(this.html = c && c.innerHTML),
			(this.lines = []),
			(this.words = []),
			(this.chars = []),
			(this.effects = []),
			(this.effectsCleanups = []),
			(this.cache = null),
			(this.ready = !1),
			(this.width = 0),
			(this.resizeTimeout = null));
		let m = () => this.html && (h || u || d) && this.split();
		((this.resizeObserver = new ResizeObserver(() => {
			(clearTimeout(this.resizeTimeout),
				(this.resizeTimeout = setTimeout(() => {
					let p = c.offsetWidth;
					p !== this.width && ((this.width = p), m());
				}, 150)));
		})),
			this.lineTemplate && !this.ready ? F.fonts.ready.then(m) : m(),
			c ? this.resizeObserver.observe(c) : console.warn("No Text Splitter target found."));
	},
});
/** @line 202 */
({
	method(e, t = {}) {
		(rv ||
			(rv = rd
				? new rd([], { granularity: rf })
				: {
						segment: (e) => {
							let t = [],
								i = e.split(rc);
							for (let e = 0, s = i.length; e < s; e++) {
								let s = i[e];
								t.push({ segment: s, isWordLike: !rm.test(s) });
							}
							return t;
						},
					}),
			rb ||
				(rb = rd
					? new rd([], { granularity: "grapheme" })
					: { segment: (e) => [...e].map((e) => ({ segment: e })) }),
			!rT && r && (rT = a.createElement("template")),
			A.current && A.current.register(this));
		let { words: i, chars: s, lines: n, accessible: l, includeSpaces: o, debug: h } = t,
			d = (e = F(e) ? e[0] : e) && e.nodeType ? e : (tr(e) || [])[0],
			u = !0 === n ? {} : n,
			p = !0 === i || W(i) ? {} : i,
			c = !0 === s ? {} : s;
		((this.debug = eJ(h, !1)),
			(this.includeSpaces = eJ(o, !1)),
			(this.accessible = eJ(l, !0)),
			(this.linesOnly = u && !p && !c),
			(this.lineTemplate = X(u) ? rE(rg, u) : u),
			(this.wordTemplate = X(p) || this.linesOnly ? rE(rf, p) : p),
			(this.charTemplate = X(c) ? rE(r_, c) : c),
			(this.$target = d),
			(this.html = d && d.innerHTML),
			(this.lines = []),
			(this.words = []),
			(this.chars = []),
			(this.effects = []),
			(this.effectsCleanups = []),
			(this.cache = null),
			(this.ready = !1),
			(this.width = 0),
			(this.resizeTimeout = null));
		let m = () => this.html && (u || p || c) && this.split();
		((this.resizeObserver = new ResizeObserver(() => {
			(clearTimeout(this.resizeTimeout),
				(this.resizeTimeout = setTimeout(() => {
					let e = d.offsetWidth;
					e !== this.width && ((this.width = e), m());
				}, 150)));
		})),
			this.lineTemplate && !this.ready ? a.fonts.ready.then(m) : m(),
			d ? this.resizeObserver.observe(d) : console.warn("No Text Splitter target found."));
	},
});
/** @line 205 */
(text) => {
	const segments = [];
	const words2 = text.split(whiteSpaceGroupRgx);
	for (let i = 0, l = words2.length; i < l; i++) {
		const segment = words2[i];
		segments.push({
			segment,
			isWordLike: !whiteSpaceRgx.test(segment),
			// Consider non-whitespace as word-like
		});
	}
	return segments;
};
/** @line 205 */
(p) => {
	let f = [],
		g = p.split(So);
	for (let T = 0, b = g.length; T < b; T++) {
		let w = g[T];
		f.push({ segment: w, isWordLike: !Ao.test(w) });
	}
	return f;
};
/** @line 251 */
() => {
	clearTimeout(this.resizeTimeout);
	this.resizeTimeout = setTimeout(() => {
		const currentWidth =
			/** @type {HTMLElement} */
			$target.offsetWidth;
		if (currentWidth === this.width) return;
		this.width = currentWidth;
		handleSplit();
	}, 150);
};
/** @line 251 */
() => {
	(clearTimeout(this.resizeTimeout),
		(this.resizeTimeout = setTimeout(() => {
			let p = c.offsetWidth;
			p !== this.width && ((this.width = p), m());
		}, 150)));
};
/** @line 274 */
({
	method(effect) {
		if (!isFnc(effect)) {
			console.warn("Effect must return a function.");
			return this;
		}
		const refreshableEffect = keepTime(effect);
		this.effects.push(refreshableEffect);
		if (this.ready) this.effectsCleanups[this.effects.length - 1] = refreshableEffect(this);
		return this;
	},
});
/** @line 274 */
({
	method(t) {
		if (!et(t)) return (console.warn("Effect must return a function."), this);
		let s = ls(t);
		return (
			this.effects.push(s),
			this.ready && (this.effectsCleanups[this.effects.length - 1] = s(this)),
			this
		);
	},
});
/** @line 282 */
({
	method() {
		clearTimeout(this.resizeTimeout);
		this.lines.length = this.words.length = this.chars.length = 0;
		this.resizeObserver.disconnect();
		this.effectsCleanups.forEach((cleanup) =>
			isFnc(cleanup) ? cleanup(this) : cleanup.revert && cleanup.revert(),
		);
		this.$target.innerHTML = this.html;
		return this;
	},
});
/** @line 282 */
({
	method() {
		return (
			clearTimeout(this.resizeTimeout),
			(this.lines.length = this.words.length = this.chars.length = 0),
			this.resizeObserver.disconnect(),
			this.effectsCleanups.forEach((t) => (et(t) ? t(this) : t.revert && t.revert())),
			(this.$target.innerHTML = this.html),
			this
		);
	},
});
/** @line 296 */
({method(node) {
      const wordTemplate = this.wordTemplate;
      const charTemplate = this.charTemplate;
      const includeSpaces = this.includeSpaces;
      const debug = this.debug;
      const nodeType = node.nodeType;
      if (nodeType === 3) {
        const nodeText = node.nodeValue;
        if (nodeText.trim()) {
          const tempWords = [];
          const words = this.words;
          const chars = this.chars;
          const wordSegments = wordSegmenter.segment(nodeText);
          const $wordsFragment = doc.createDocumentFragment();
          let prevSeg = null;
          for (const wordSegment of wordSegments) {
            const segment = wordSegment.segment;
            const isWordLike = isSegmentWordLike(wordSegment);
            if (!prevSeg || isWordLike && (prevSeg && isSegmentWordLike(prevSeg))) {
              tempWords.push(segment);
            } else {
              const lastWordIndex = tempWords.length - 1;
              const lastWord = tempWords[lastWordIndex];
              if (!whiteSpaceGroupRgx.test(lastWord) && !whiteSpaceGroupRgx.test(segment)) {
                tempWords[lastWordIndex] += segment;
              } else {
                tempWords.push(segment);
              }
            }
            prevSeg = wordSegment;
          }
          for (let i = 0, l = tempWords.length; i < l; i++) {
            const word = tempWords[i];
            if (!word.trim()) {
              if (i && includeSpaces) continue;
              $wordsFragment.appendChild(doc.createTextNode(word));
            } else {
              const nextWord = tempWords[i + 1];
              const hasWordFollowingSpace = includeSpaces && nextWord && !nextWord.trim();
              const wordToProcess = word;
              const charSegments = charTemplate ? graphemeSegmenter.segment(wordToProcess) : null;
              const $charsFragment = charTemplate ? doc.createDocumentFragment() : doc.createTextNode(hasWordFollowingSpace ? word + "\xA0" : word);
              if (charTemplate) {
                const charSegmentsArray = [...charSegments];
                for (let j = 0, jl = charSegmentsArray.length; j < jl; j++) {
                  const charSegment = charSegmentsArray[j];
                  const isLastChar = j === jl - 1;
                  const charText = isLastChar && hasWordFollowingSpace ? charSegment.segment + "\xA0" : charSegment.segment;
                  const $charNode = doc.createTextNode(charText);
                  processHTMLTemplate(
                    charTemplate,
                    chars,
                    $charNode,
                    /** @type {DocumentFragment} */
                    $charsFragment,
                    charType,
                    debug,
                    -1,
                    words.length,
                    chars.length
                  );
                }
              }
              if (wordTemplate) {
                processHTMLTemplate(wordTemplate, words, $charsFragment, $wordsFragment, wordType, debug, -1, words.length, chars.length);
              } else if (charTemplate) {
                $wordsFragment.appendChild($charsFragment);
              } else {
                $wordsFragment.appendChild(doc.createTextNode(word));
              }
              if (hasWordFollowingSpace) i++;
            }
          }
          node.parentNode.replaceChild($wordsFragment, node);
        }
      } else if (nodeType === 1) {
        const childNodes = (
          /** @type {Array<Node>} */
          [.../** @type {*} */
          node.childNodes]
        );
        for (let i = 0, l = childNodes.length; i < l; i++) this.splitNode(childNodes[i]);
      }
    }});
/** @line 296 */
({
	method(t) {
		let s = this.wordTemplate,
			i = this.charTemplate,
			r = this.includeSpaces,
			o = this.debug,
			n = t.nodeType;
		if (n === 3) {
			let a = t.nodeValue;
			if (a.trim()) {
				let l = [],
					c = this.words,
					h = this.chars,
					u = wo.segment(a),
					d = F.createDocumentFragment(),
					m = null;
				for (let p of u) {
					let f = p.segment,
						g = qn(p);
					if (!m || (g && m && qn(m))) l.push(f);
					else {
						let T = l.length - 1,
							b = l[T];
						!So.test(b) && !So.test(f) ? (l[T] += f) : l.push(f);
					}
					m = p;
				}
				for (let p = 0, f = l.length; p < f; p++) {
					let g = l[p];
					if (g.trim()) {
						let T = l[p + 1],
							b = r && T && !T.trim(),
							w = g,
							x = i ? Co.segment(w) : null,
							N = i ? F.createDocumentFragment() : F.createTextNode(b ? g + "\xA0" : g);
						if (i) {
							let X = [...x];
							for (let k = 0, st = X.length; k < st; k++) {
								let J = X[k],
									Y = k === st - 1 && b ? J.segment + "\xA0" : J.segment,
									Z = F.createTextNode(Y);
								No(i, h, Z, N, wi, o, -1, c.length, h.length);
							}
						}
						(s
							? No(s, c, N, d, Si, o, -1, c.length, h.length)
							: i
								? d.appendChild(N)
								: d.appendChild(F.createTextNode(g)),
							b && p++);
					} else {
						if (p && r) continue;
						d.appendChild(F.createTextNode(g));
					}
				}
				t.parentNode.replaceChild(d, t);
			}
		} else if (n === 1) {
			let a = [...t.childNodes];
			for (let l = 0, c = a.length; l < c; l++) this.splitNode(a[l]);
		}
	},
});
/** @line 296 */
({
	method(e) {
		let t = this.wordTemplate,
			i = this.charTemplate,
			s = this.includeSpaces,
			r = this.debug,
			n = e.nodeType;
		if (3 === n) {
			let n = e.nodeValue;
			if (n.trim()) {
				let l = [],
					o = this.words,
					h = this.chars,
					d = rv.segment(n),
					u = a.createDocumentFragment(),
					p = null;
				for (let e of d) {
					let t = e.segment,
						i = rS(e);
					if (!p || (i && p && rS(p))) l.push(t);
					else {
						let e = l.length - 1,
							i = l[e];
						rc.test(i) || rc.test(t) ? l.push(t) : (l[e] += t);
					}
					p = e;
				}
				for (let e = 0, n = l.length; e < n; e++) {
					let n = l[e];
					if (n.trim()) {
						let d = l[e + 1],
							p = s && d && !d.trim(),
							c = i ? rb.segment(n) : null,
							m = i ? a.createDocumentFragment() : a.createTextNode(p ? n + " " : n);
						if (i) {
							let e = [...c];
							for (let t = 0, s = e.length; t < s; t++) {
								let n = e[t],
									l = t === s - 1 && p ? n.segment + " " : n.segment;
								rN(i, h, a.createTextNode(l), m, r_, r, -1, o.length, h.length);
							}
						}
						(t
							? rN(t, o, m, u, rf, r, -1, o.length, h.length)
							: i
								? u.appendChild(m)
								: u.appendChild(a.createTextNode(n)),
							p && e++);
					} else {
						if (e && s) continue;
						u.appendChild(a.createTextNode(n));
					}
				}
				e.parentNode.replaceChild(u, e);
			}
		} else if (1 === n) {
			let t = [...e.childNodes];
			for (let e = 0, i = t.length; e < i; e++) this.splitNode(t[e]);
		}
	},
});
/** @line 379 */
({
	method(clearCache = false) {
		const $el = this.$target;
		const isCached = !!this.cache && !clearCache;
		const lineTemplate = this.lineTemplate;
		const wordTemplate = this.wordTemplate;
		const charTemplate = this.charTemplate;
		const fontsReady = doc.fonts.status !== "loading";
		const canSplitLines = lineTemplate && fontsReady;
		this.ready = !lineTemplate || fontsReady;
		if (canSplitLines || clearCache) {
			this.effectsCleanups.forEach((cleanup) => isFnc(cleanup) && cleanup(this));
		}
		if (!isCached) {
			if (clearCache) {
				$el.innerHTML = this.html;
				this.words.length = this.chars.length = 0;
			}
			this.splitNode($el);
			this.cache = $el.innerHTML;
		}
		if (canSplitLines) {
			if (isCached) $el.innerHTML = this.cache;
			this.lines.length = 0;
			if (wordTemplate) this.words = getAllTopLevelElements($el, wordType);
		}
		if (charTemplate && (canSplitLines || wordTemplate)) {
			this.chars = getAllTopLevelElements($el, charType);
		}
		const elementsArray = this.words.length ? this.words : this.chars;
		let y,
			linesCount = 0;
		for (let i = 0, l = elementsArray.length; i < l; i++) {
			const $el2 = elementsArray[i];
			const { top, height } = $el2.getBoundingClientRect();
			if (!isUnd(y) && top - y > height * 0.5) linesCount++;
			$el2.setAttribute(dataLine, `${linesCount}`);
			const nested = $el2.querySelectorAll(`[${dataLine}]`);
			let c = nested.length;
			while (c--) nested[c].setAttribute(dataLine, `${linesCount}`);
			y = top;
		}
		if (canSplitLines) {
			$el.querySelectorAll("br").forEach(($br) => $br.getClientRects().length || $br.remove());
			const linesFragment = doc.createDocumentFragment();
			const parents = /* @__PURE__ */ new Set();
			const clones = [];
			for (let lineIndex = 0; lineIndex < linesCount + 1; lineIndex++) {
				const $clone =
					/** @type {HTMLElement} */
					$el.cloneNode(true);
				filterLineElements($clone, lineIndex, /* @__PURE__ */ new Set()).forEach(($el2) => {
					const $parent = $el2.parentNode;
					if ($parent) {
						if ($el2.nodeType === 1)
							parents.add(
								/** @type {HTMLElement} */
								$parent,
							);
						$parent.removeChild($el2);
					}
				});
				clones.push($clone);
			}
			parents.forEach(filterEmptyElements);
			for (
				let cloneIndex = 0, clonesLength = clones.length;
				cloneIndex < clonesLength;
				cloneIndex++
			) {
				processHTMLTemplate(
					lineTemplate,
					this.lines,
					clones[cloneIndex],
					linesFragment,
					lineType,
					this.debug,
					cloneIndex,
				);
			}
			$el.innerHTML = "";
			$el.appendChild(linesFragment);
			if (wordTemplate) this.words = getAllTopLevelElements($el, wordType);
			if (charTemplate) this.chars = getAllTopLevelElements($el, charType);
		}
		if (this.linesOnly) {
			const words = this.words;
			let w = words.length;
			while (w--) {
				const $word = words[w];
				$word.replaceWith($word.textContent);
			}
			words.length = 0;
		}
		if (this.accessible && (canSplitLines || !isCached)) {
			const $accessible = doc.createElement("span");
			$accessible.style.cssText = `position:absolute;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);width:1px;height:1px;white-space:nowrap;`;
			$accessible.innerHTML = this.html;
			$el.insertBefore($accessible, $el.firstChild);
			this.lines.forEach(setAriaHidden);
			this.words.forEach(setAriaHidden);
			this.chars.forEach(setAriaHidden);
		}
		this.width = /** @type {HTMLElement} */ $el.offsetWidth;
		if (canSplitLines || clearCache) {
			this.effects.forEach((effect, i) => (this.effectsCleanups[i] = effect(this)));
		}
		return this;
	},
});
/** @line 379 */
({
	method(t = !1) {
		let s = this.$target,
			i = !!this.cache && !t,
			r = this.lineTemplate,
			o = this.wordTemplate,
			n = this.charTemplate,
			a = F.fonts.status !== "loading",
			l = r && a;
		((this.ready = !r || a),
			(l || t) && this.effectsCleanups.forEach((d) => et(d) && d(this)),
			i ||
				(t && ((s.innerHTML = this.html), (this.words.length = this.chars.length = 0)),
				this.splitNode(s),
				(this.cache = s.innerHTML)),
			l &&
				(i && (s.innerHTML = this.cache), (this.lines.length = 0), o && (this.words = Sr(s, Si))),
			n && (l || o) && (this.chars = Sr(s, wi)));
		let c = this.words.length ? this.words : this.chars,
			h,
			u = 0;
		for (let d = 0, m = c.length; d < m; d++) {
			let p = c[d],
				{ top: f, height: g } = p.getBoundingClientRect();
			(!v(h) && f - h > g * 0.5 && u++, p.setAttribute(Ci, `${u}`));
			let T = p.querySelectorAll(`[${Ci}]`),
				b = T.length;
			for (; b--;) T[b].setAttribute(Ci, `${u}`);
			h = f;
		}
		if (l) {
			s.querySelectorAll("br").forEach((f) => f.getClientRects().length || f.remove());
			let d = F.createDocumentFragment(),
				m = new Set(),
				p = [];
			for (let f = 0; f < u + 1; f++) {
				let g = s.cloneNode(!0);
				(Gn(g, f, new Set()).forEach((T) => {
					let b = T.parentNode;
					b && (T.nodeType === 1 && m.add(b), b.removeChild(T));
				}),
					p.push(g));
			}
			m.forEach(Zn);
			for (let f = 0, g = p.length; f < g; f++) No(r, this.lines, p[f], d, Ro, this.debug, f);
			((s.innerHTML = ""),
				s.appendChild(d),
				o && (this.words = Sr(s, Si)),
				n && (this.chars = Sr(s, wi)));
		}
		if (this.linesOnly) {
			let d = this.words,
				m = d.length;
			for (; m--;) {
				let p = d[m];
				p.replaceWith(p.textContent);
			}
			d.length = 0;
		}
		if (this.accessible && (l || !i)) {
			let d = F.createElement("span");
			((d.style.cssText =
				"position:absolute;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);width:1px;height:1px;white-space:nowrap;"),
				(d.innerHTML = this.html),
				s.insertBefore(d, s.firstChild),
				this.lines.forEach(Eo),
				this.words.forEach(Eo),
				this.chars.forEach(Eo));
		}
		return (
			(this.width = s.offsetWidth),
			(l || t) && this.effects.forEach((d, m) => (this.effectsCleanups[m] = d(this))),
			this
		);
	},
});
/** @line 379 */
({
	method(e = !1) {
		let t = this.$target,
			i = !!this.cache && !e,
			s = this.lineTemplate,
			r = this.wordTemplate,
			n = this.charTemplate,
			l = "loading" !== a.fonts.status,
			o = s && l;
		((this.ready = !s || l),
			(o || e) && this.effectsCleanups.forEach((e) => H(e) && e(this)),
			i ||
				(e && ((t.innerHTML = this.html), (this.words.length = this.chars.length = 0)),
				this.splitNode(t),
				(this.cache = t.innerHTML)),
			o &&
				(i && (t.innerHTML = this.cache), (this.lines.length = 0), r && (this.words = rw(t, rf))),
			n && (o || r) && (this.chars = rw(t, r_)));
		let h = this.words.length ? this.words : this.chars,
			d,
			u = 0;
		for (let e = 0, t = h.length; e < t; e++) {
			let t = h[e],
				{ top: i, height: s } = t.getBoundingClientRect();
			(!W(d) && i - d > 0.5 * s && u++, t.setAttribute(ry, `${u}`));
			let r = t.querySelectorAll(`[${ry}]`),
				n = r.length;
			for (; n--;) r[n].setAttribute(ry, `${u}`);
			d = i;
		}
		if (o) {
			t.querySelectorAll("br").forEach((e) => e.getClientRects().length || e.remove());
			let e = a.createDocumentFragment(),
				i = new Set(),
				l = [];
			for (let e = 0; e < u + 1; e++) {
				let s = t.cloneNode(!0);
				(rC(s, e, new Set()).forEach((e) => {
					let t = e.parentNode;
					t && (1 === e.nodeType && i.add(t), t.removeChild(e));
				}),
					l.push(s));
			}
			i.forEach(r$);
			for (let t = 0, i = l.length; t < i; t++) rN(s, this.lines, l[t], e, rg, this.debug, t);
			((t.innerHTML = ""),
				t.appendChild(e),
				r && (this.words = rw(t, rf)),
				n && (this.chars = rw(t, r_)));
		}
		if (this.linesOnly) {
			let e = this.words,
				t = e.length;
			for (; t--;) {
				let i = e[t];
				i.replaceWith(i.textContent);
			}
			e.length = 0;
		}
		if (this.accessible && (o || !i)) {
			let e = a.createElement("span");
			((e.style.cssText =
				"position:absolute;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);width:1px;height:1px;white-space:nowrap;"),
				(e.innerHTML = this.html),
				t.insertBefore(e, t.firstChild),
				this.lines.forEach(rx),
				this.words.forEach(rx),
				this.chars.forEach(rx));
		}
		return (
			(this.width = t.offsetWidth),
			(o || e) && this.effects.forEach((e, t) => (this.effectsCleanups[t] = e(this))),
			this
		);
	},
});
/** @line 430 */
($el2) => {
	const $parent = $el2.parentNode;
	if ($parent) {
		if ($el2.nodeType === 1)
			parents.add(
				/** @type {HTMLElement} */
				$parent,
			);
		$parent.removeChild($el2);
	}
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/timeline/composition.js
 * @license MIT
 */
/** @line 40 */
(tween, isOverridden) => {
	for (
		let keyframe = tween;
		keyframe && keyframe.target === tween.target && keyframe.property === tween.property;
		keyframe = keyframe._next
	) {
		keyframe._isOverridden = isOverridden;
		keyframe._currentTime = NaN;
	}
};
/** @line 40 */
(e, t) => {
	for (let s = e; s && s.target === e.target && s.property === e.property; s = s._next)
		((s._isOverridden = t), (s._currentTime = NaN));
};
/** @line 40 */
(e, t) => {
	for (let i = e; i && i.target === e.target && i.property === e.property; i = i._next)
		((i._isOverridden = t), (i._currentTime = 0 / 0));
};
/** @line 53 */
(timeline, time) => {
	const takeovers = timeline._takeovers;
	let index = timeline._takeoverIndex;
	while (index < takeovers.length && takeovers[index].time <= time) {
		const tween = takeovers[index++].tween;
		setPropertyOwner(tween._prevSibling, overrideTypes.TIMELINE);
		setPropertyOwner(tween, overrideTypes.NONE);
		timeline._changedOwners.push(tween);
	}
	while (index && takeovers[index - 1].time > time) {
		const tween = takeovers[--index].tween;
		setPropertyOwner(tween, overrideTypes.TIMELINE);
		setPropertyOwner(tween._prevSibling, overrideTypes.NONE);
		timeline._changedOwners.push(tween._prevSibling);
	}
	timeline._takeoverIndex = index;
};
/** @line 53 */
(e, t) => {
	let s = e._takeovers,
		i = e._takeoverIndex;
	for (; i < s.length && s[i].time <= t;) {
		let r = s[i++].tween;
		(Zi(r._prevSibling, ne.TIMELINE), Zi(r, ne.NONE), e._changedOwners.push(r));
	}
	for (; i && s[i - 1].time > t;) {
		let r = s[--i].tween;
		(Zi(r, ne.TIMELINE), Zi(r._prevSibling, ne.NONE), e._changedOwners.push(r._prevSibling));
	}
	e._takeoverIndex = i;
};
/** @line 88 */
(tween, time, isSampled) => {
	const animation = tween.parent;
	const duration = animation._duration;
	const iterationDuration = animation._iterationDuration;
	const period = iterationDuration + animation._loopDelay;
	const localTime = (time - animation._offset) * animation._speed - animation._delay;
	const animationTime =
		duration <= minValue && localTime > 0 ? duration : clamp(localTime, 0, duration);
	const isCompleted = animationTime === duration;
	const iterationProgress = (animationTime + animation._reversed * animation._loopDelay) / period;
	const iteration = Math.min(
		~~(iterationProgress + abs(iterationProgress) * 1e-15),
		animation.iterationCount - 1,
	);
	const elapsedTime = isCompleted ? duration : animationTime - iteration * period;
	let iterationTime =
		animation._reversed ^ (animation._alternate && iteration % 2)
			? iterationDuration - elapsedTime
			: elapsedTime;
	if (animation._ease && iterationTime > 0 && iterationTime < iterationDuration)
		iterationTime = iterationDuration * animation._ease(iterationTime / iterationDuration) || 0;
	let keyframe = getFirstKeyframe(tween);
	while (
		keyframe._keyEnd <= iterationTime &&
		keyframe._next &&
		keyframe._next.target === keyframe.target &&
		keyframe._next.property === keyframe.property
	)
		keyframe = keyframe._next;
	if (!isSampled)
		tween._value = composeTweenValue(
			keyframe,
			keyframe._ease(
				clamp(iterationTime - keyframe._startTime, 0, keyframe._changeDuration) /
					keyframe._updateDuration,
			),
		);
	return keyframe;
};
/** @line 88 */
(e, t, s) => {
	let i = e.parent,
		r = i._duration,
		o = i._iterationDuration,
		n = o + i._loopDelay,
		a = (t - i._offset) * i._speed - i._delay,
		l = r <= W && a > 0 ? r : R(a, 0, r),
		c = l === r,
		h = (l + i._reversed * i._loopDelay) / n,
		u = Math.min(~~(h + Pt(h) * 1e-15), i.iterationCount - 1),
		d = c ? r : l - u * n,
		m = i._reversed ^ (i._alternate && u % 2) ? o - d : d;
	i._ease && m > 0 && m < o && (m = o * i._ease(m / o) || 0);
	let p = Is(e);
	for (
		;
		p._keyEnd <= m && p._next && p._next.target === p.target && p._next.property === p.property;
	)
		p = p._next;
	return (
		s || (e._value = sn(p, p._ease(R(m - p._startTime, 0, p._changeDuration) / p._updateDuration))),
		p
	);
};
/** @line 113 */
(tween) => {
	const timeline =
		/** @type {Timeline} */
		tween.parent.parent;
	const takeovers = timeline._takeovers;
	for (let i = takeovers.length; i--;) {
		const takeover = takeovers[i];
		if (takeover.tween === tween) {
			takeovers.splice(i, 1);
			if (i < timeline._takeoverIndex) timeline._takeoverIndex--;
		} else if (takeover.tween._prevSibling === tween) {
			takeover.tween._prevSibling = tween._prevSibling;
		}
	}
};
/** @line 134 */
(sibling, cutTime) => {
	const tail = sibling;
	while (sibling) {
		const firstKeyframe = getFirstKeyframe(sibling);
		const siblingAnimation = firstKeyframe.parent;
		const siblingStartTime =
			siblingAnimation._offset +
			(siblingAnimation._delay + firstKeyframe._startTime) / siblingAnimation._speed;
		if (round(cutTime - siblingStartTime, 7) >= (firstKeyframe._fromFunc ? 0 : minValue)) break;
		sibling = firstKeyframe._prevSibling;
		overrideTween(firstKeyframe);
	}
	return sibling && sampleTween(sibling, cutTime, sibling === tail);
};
/** @line 134 */
(e, t) => {
	let s = e;
	for (; e;) {
		let i = Is(e),
			r = i.parent,
			o = r._offset + (r._delay + i._startTime) / r._speed;
		if (S(t - o, 7) >= (i._fromFunc ? 0 : W)) break;
		((e = i._prevSibling), Gr(i));
	}
	return e && Gi(e, t, e === s);
};
/** @line 155 */
(tween, prevSibling, tweenStartTime) => {
	const animation = tween.parent;
	const timeline =
		/** @type {Timeline} */
		animation.parent;
	const takeovers = timeline._takeovers;
	const takeoverTime = round(
		tween._fromFunc
			? animation._offset + tweenStartTime / animation._speed
			: getCutTime(animation, tweenStartTime),
		7,
	);
	let index = takeovers.length;
	while (index && takeovers[index - 1].time > takeoverTime) index--;
	updateTimelineTakeovers(timeline, -Infinity);
	takeovers.splice(index, 0, { time: takeoverTime, tween });
	tween._prevSibling = getFirstKeyframe(prevSibling);
	tween._isOverridden = overrideTypes.TIMELINE;
	animation._hasSimpleTweens = prevSibling.parent._hasSimpleTweens = false;
};
/** @line 155 */
(e, t, s) => {
	let i = e.parent,
		r = i.parent,
		o = r._takeovers,
		n = S(e._fromFunc ? i._offset + s / i._speed : ti(i, s), 7),
		a = o.length;
	for (; a && o[a - 1].time > n;) a--;
	(Qs(r, -1 / 0),
		o.splice(a, 0, { time: n, tween: e }),
		(e._prevSibling = Is(t)),
		(e._isOverridden = ne.TIMELINE),
		(i._hasSimpleTweens = t.parent._hasSimpleTweens = !1));
};
/** @line 179 */
(timeline, muteCallbacks) => {
	const changedOwners = timeline._changedOwners;
	let hasRendered = 0;
	while (changedOwners.length) {
		const owner = changedOwners.pop();
		const ownerAnimation = owner.parent;
		if (isNaN(owner._currentTime) && !owner._isOverridden) {
			hasRendered += render(
				ownerAnimation,
				ownerAnimation._currentTime,
				muteCallbacks,
				0,
				tickModes.FORCE,
			);
		}
	}
	return hasRendered;
};
/** @line 179 */
(e, t) => {
	let s = e._changedOwners,
		i = 0;
	for (; s.length;) {
		let r = s.pop(),
			o = r.parent;
		isNaN(r._currentTime) && !r._isOverridden && (i += je(o, o._currentTime, t, 0, Ot.FORCE));
	}
	return i;
};
/** @line 196 */
(tween) => {
	if (tween._composition === compositionTypes.replace && !tween._isOverridden) {
		const animation = tween.parent;
		const tweenStartTime = animation._delay + tween._startTime;
		const prevSibling =
			getFirstKeyframe(tween) === tween
				? getPreviousSibling(tween.target, tween.property, animation, tweenStartTime)
				: null;
		composeTween(tween, tweenStartTime);
		if (prevSibling && tween._prevSibling && !tween._fromFunc)
			setFromValue(tween, sampleTween(prevSibling, getCutTime(animation, tweenStartTime))._value);
	}
};
/** @line 196 */
(e) => {
	if (e._composition === tt.replace && !e._isOverridden) {
		let t = e.parent,
			s = t._delay + e._startTime,
			i = Is(e) === e ? Wi(e.target, e.property, t, s) : null;
		(ps(e, s), i && e._prevSibling && !e._fromFunc && zi(e, Gi(i, ti(t, s))._value));
	}
};
/** @line 212 */
(tween) => {
	if (tween._composition === compositionTypes.replace) {
		const lookups = getReplaceLookups(tween.target);
		const sibling = lookups[tween.property];
		if (sibling && sibling.parent.parent === tween.parent.parent) lookups[tween.property] = null;
		tween._isOverridden =
			sibling && sibling.parent.parent !== tween.parent.parent && !tween.parent.parent._cancelled
				? overrideTypes.PERMANENT
				: overrideTypes.NONE;
		tween._changeDuration = tween._updateDuration;
		tween._prevSibling = null;
		tween._currentTime = NaN;
	}
};
/** @line 212 */
(e) => {
	if (e._composition === tt.replace) {
		let t = ns(e.target),
			s = t[e.property];
		(s && s.parent.parent === e.parent.parent && (t[e.property] = null),
			(e._isOverridden =
				s && s.parent.parent !== e.parent.parent && !e.parent.parent._cancelled
					? ne.PERMANENT
					: ne.NONE),
			(e._changeDuration = e._updateDuration),
			(e._prevSibling = null),
			(e._currentTime = NaN));
	}
};
/** @line 229 */
(timeline) => {
	timeline._takeovers.length = timeline._takeoverIndex = 0;
	forEachChildren(timeline, (child) => forEachChildren(child, releaseTimelineTween));
	forEachChildren(timeline, (child) => forEachChildren(child, recomposeTimelineTween));
};
/** @line 229 */
(e) => {
	((e._takeovers.length = e._takeoverIndex = 0), rt(e, (t) => rt(t, Ea)), rt(e, (t) => rt(t, Ca)));
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/timeline/position.js
 * @license MIT
 */
/** @line 30 */
(timeline, duration) => {
	if (isUnd(duration)) {
		duration = 0;
		for (
			let child =
				/** @type {Renderable} */
				timeline._head;
			child;
			child = child._next
		) {
			const end = child._offset + child._delay + child._duration;
			if (end > duration) duration = end;
		}
	}
	timeline._iterationDuration = duration = roundTime(duration);
	timeline._duration = getTotalDuration(duration, timeline._loopDelay, timeline.iterationCount);
	if (timeline.parent) updateTimelineDuration(timeline.parent);
};
/** @line 30 */
(e, t) => {
	if (v(t)) {
		t = 0;
		for (let s = e._head; s; s = s._next) {
			let i = s._offset + s._delay + s._duration;
			i > t && (t = i);
		}
	}
	((e._iterationDuration = t = ae(t)),
		(e._duration = Es(t, e._loopDelay, e.iterationCount)),
		e.parent && Ps(e.parent));
};
/** @line 50 */
(timeline, timePosition) => {
	if (stringStartsWith(timePosition, "<")) {
		const prevAnimation =
			/** @type {Tickable} */
			timeline._tail;
		return prevAnimation
			? round(
					prevAnimation._offset +
						prevAnimation._delay +
						(timePosition[1] === "<" ? 0 : prevAnimation._duration),
					7,
				)
			: 0;
	}
};
/** @line 50 */
(e, t) => {
	if (O(t, "<")) {
		let i = e._tail;
		return i ? ev(i._offset + i._delay + ("<" === t[1] ? 0 : i._duration), 7) : 0;
	}
};
/** @line 63 */
(timeline, timePosition) => {
	let tlDuration = timeline._iterationDuration;
	if (tlDuration === minValue) tlDuration = 0;
	if (isUnd(timePosition)) return tlDuration;
	if (isNum(+timePosition)) return toMs(+timePosition);
	const timePosStr =
		/** @type {String} */
		timePosition;
	const prevOffset = getPrevChildOffset(timeline, timePosStr);
	const matchedRelativeOperator = relativeValuesExecRgx.exec(timePosStr);
	const split2 = matchedRelativeOperator
		? timePosStr.split(matchedRelativeOperator[0])
		: [timePosStr];
	const label = split2[0] ? timeline.labels[split2[0]] : void 0;
	const offset = !isUnd(prevOffset) ? prevOffset : isUnd(label) ? tlDuration : toMs(label);
	if (!matchedRelativeOperator) return offset;
	const operator = matchedRelativeOperator[0][0];
	return round(
		getRelativeValue(offset, operator === "*" ? +split2[1] : toMs(+split2[1]), operator),
		7,
	);
};
/** @line 63 */
(e, t) => {
	let s = e._iterationDuration;
	if ((s === W && (s = 0), v(t))) return s;
	if (At(+t)) return ht(+t);
	let i = t,
		r = wa(e, i),
		o = Vi.exec(i),
		n = o ? i.split(o[0]) : [i],
		a = n[0] ? e.labels[n[0]] : void 0,
		l = v(r) ? (v(a) ? s : ht(a)) : r;
	if (!o) return l;
	let c = o[0][0];
	return S(ve(l, c === "*" ? +n[1] : ht(+n[1]), c), 7);
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/timeline/timeline.js
 * @license MIT
 */
/** @line 60 */
(child) => {
	for (
		let tween =
			/** @type {JSAnimation} */
			child._head;
		tween;
		tween = tween._next
	) {
		if (tween._fromFunc && !tween._isOverridden && tween._keyStart === -Infinity) {
			render(child, 0, 1, 0, tickModes.FORCE);
			break;
		}
	}
};
/** @line 60 */
(e) => {
	for (let t = e._head; t; t = t._next)
		if (t._fromFunc && !t._isOverridden && t._keyStart === -1 / 0) {
			je(e, 0, 1, 0, Ot.FORCE);
			break;
		}
};
/** @line 103 */
(function addTlChild(childParams, tl, timePosition, targets, index, allTargets) {
	const isSetter =
		isNum(childParams.duration) &&
		toMs(
			/** @type {Number} */
			childParams.duration,
		) <= minValue;
	const adjustedPosition = isSetter ? Math.max(timePosition, 0) - minValue : timePosition;
	const tlChild = targets
		? new JSAnimation(
				targets,
				/** @type {AnimationParams} */
				childParams,
				tl,
				adjustedPosition,
				false,
				index,
				allTargets,
			)
		: new Timer(
				/** @type {TimerParams} */
				childParams,
				tl,
				adjustedPosition,
			);
	if ("currentTime" in childParams || "keyframes" in childParams)
		forEachChildren(tlChild, (tween) => {
			if (tween.property === "currentTime" && tween.target instanceof Timer)
				tween._setter = seekTimerTarget;
		});
	if (tlChild._iterationDuration <= minValue) tlChild._iterationDuration = 0;
	if (tl.composition) tlChild.init(true);
	tlChild._currentTime = min(tlChild._currentTime, 0);
	renderFromValue(tlChild);
	resetTimerProperties(tlChild, false, !!tl._reversed);
	addChild(tl, tlChild);
	updateTimelineDuration(
		tl,
		Math.max(tl._iterationDuration, tlChild._offset + tlChild._delay + tlChild._duration),
	);
	return tlChild;
});
/** @line 103 */
(function io(e, t, s, i, r, o) {
	let a = At(e.duration) && ht(e.duration) <= W ? Math.max(s, 0) - W : s,
		l = i ? new ce(i, e, t, a, !1, r, o) : new Ft(e, t, a);
	return (
		("currentTime" in e || "keyframes" in e) &&
			rt(l, (c) => {
				c.property === "currentTime" && c.target instanceof Ft && (c._setter = ka);
			}),
		l._iterationDuration <= W && (l._iterationDuration = 0),
		t.composition && l.init(!0),
		(l._currentTime = Re(l._currentTime, 0)),
		En(l),
		qi(l, !1, !!t._reversed),
		le(t, l),
		Ps(t, Math.max(t._iterationDuration, l._offset + l._delay + l._duration)),
		l
	);
});
/** @line 148 */
(function addTlAnimation(tl, targets, childParams, position, added) {
	const staggeredPosition = isFnc(position) ? position : null;
	if (staggeredPosition) {
		const parsedTargetsArray = parseTargets(targets);
		const tlDuration = tl._duration;
		const tlIterationDuration = tl._iterationDuration;
		const id = childParams.id;
		let i = 0;
		let firstAdded = null;
		parsedTargetsArray.forEach((target) => {
			const staggeredChildParams = { ...childParams };
			tl._duration = tlDuration;
			tl._iterationDuration = tlIterationDuration;
			if (!isUnd(id)) staggeredChildParams.id = id + "-" + i;
			const staggeredTimePosition = parseTimelinePosition(
				tl,
				staggeredPosition(target, i, parsedTargetsArray, null, tl),
			);
			const child = addTlChild(
				staggeredChildParams,
				tl,
				staggeredTimePosition,
				target,
				i,
				parsedTargetsArray,
			);
			if (added) added.push(child);
			if (!i) firstAdded = child;
			i++;
		});
		updateTimelineDuration(tl);
		return firstAdded;
	} else {
		const resolvedPosition =
			position && /** @type {TweakRegister} */ position.type
				? /** @type {TweakRegister} */
					position.defaultValue
				: position;
		const child = addTlChild(childParams, tl, parseTimelinePosition(tl, resolvedPosition), targets);
		if (added) added.push(child);
		return child;
	}
});
/** @line 148 */
(function ro(e, t, s, i, r) {
	let o = et(i) ? i : null;
	if (o) {
		let n = Ht(t),
			a = e._duration,
			l = e._iterationDuration,
			c = s.id,
			h = 0,
			u = null;
		return (
			n.forEach((d) => {
				let m = { ...s };
				((e._duration = a), (e._iterationDuration = l), v(c) || (m.id = c + "-" + h));
				let p = ys(e, o(d, h, n, null, e)),
					f = io(m, e, p, d, h, n);
				(r && r.push(f), h || (u = f), h++);
			}),
			Ps(e),
			u
		);
	} else {
		let n = i && i.type ? i.defaultValue : i,
			a = io(s, e, ys(e, n), t);
		return (r && r.push(a), a);
	}
});
/** @line 148 */
(function io(e, t, i, s, r) {
	let n = H(s) ? s : null;
	if (n) {
		let s = tn(t),
			a = e._duration,
			l = e._iterationDuration,
			o = i.id,
			h = 0,
			d = null;
		return (
			s.forEach((t) => {
				let u = { ...i };
				((e._duration = a), (e._iterationDuration = l), W(o) || (u.id = o + "-" + h));
				let p = t7(e, n(t, h, s, null, e)),
					c = ia(u, e, p, t, h, s);
				(r && r.push(c), h || (d = c), h++);
			}),
			t5(e),
			d
		);
	}
	{
		let n = ia(i, e, t7(e, s && s.type ? s.defaultValue : s), t);
		return (r && r.push(n), n);
	}
});
/** @line 162 */
(target) => {
	const staggeredChildParams = { ...childParams };
	tl._duration = tlDuration;
	tl._iterationDuration = tlIterationDuration;
	if (!isUnd(id)) staggeredChildParams.id = id + "-" + i;
	const staggeredTimePosition = parseTimelinePosition(
		tl,
		staggeredPosition(target, i, parsedTargetsArray, null, tl),
	);
	const child = addTlChild(
		staggeredChildParams,
		tl,
		staggeredTimePosition,
		target,
		i,
		parsedTargetsArray,
	);
	if (added) added.push(child);
	if (!i) firstAdded = child;
	i++;
};
/** @line 162 */
(d) => {
	let m = { ...s };
	((e._duration = a), (e._iterationDuration = l), v(c) || (m.id = c + "-" + h));
	let p = ys(e, o(d, h, n, null, e)),
		f = io(m, e, p, d, h, n);
	(r && r.push(f), h || (u = f), h++);
};
/** @line 208 */
(function syncChild(tl, child, position, muted, id, added) {
	if (isUnd(child) || (child && isUnd(child.pause))) return;
	muted = tl.muted || setValue(muted, tl.defaults.muted);
	if (!muted) child.pause();
	const effect =
		/** @type {globalThis.Animation} */
		child.effect;
	const time = effect
		? +effect.getTiming().duration
		: /** @type {Tickable} */
			child.duration;
	if (
		!muted &&
		!isUnd(
			/** @type {WAAPIAnimation} */
			child.persist,
		)
	)
		child.persist = true;
	tl._hasChildren = true;
	initAfterAdd(
		tl,
		addTlAnimation(
			tl,
			child,
			{
				id,
				muted,
				currentTime: [0, time],
				duration: effect ? fromMs(time) : time,
				delay: 0,
				ease: "linear",
				playbackEase: "linear",
			},
			position,
			added,
		),
	);
});
/** @line 208 */
(function wn(e, t, s, i, r, o) {
	if (v(t) || (t && v(t.pause))) return;
	((i = e.muted || C(i, e.defaults.muted)), i || t.pause());
	let n = t.effect,
		a = n ? +n.getTiming().duration : t.duration;
	(!i && !v(t.persist) && (t.persist = !0),
		(e._hasChildren = !0),
		Ki(
			e,
			ro(
				e,
				t,
				{
					id: r,
					muted: i,
					currentTime: [0, a],
					duration: n ? ct(a) : a,
					delay: 0,
					ease: "linear",
					playbackEase: "linear",
				},
				s,
				o,
			),
		));
});
/** @line 208 */
(function ih(e, t, i, s, r, n) {
	if (W(t) || (t && W(t.pause))) return;
	(s = e.muted || eJ(s, e.defaults.muted)) || t.pause();
	let a = t.effect,
		l = a ? +a.getTiming().duration : t.duration;
	(s || W(t.persist) || (t.persist = !0),
		(e._hasChildren = !0),
		il(
			e,
			io(
				e,
				t,
				{
					id: r,
					muted: s,
					currentTime: [0, l],
					duration: a ? eC(l) : l,
					delay: 0,
					ease: "linear",
					playbackEase: "linear",
				},
				i,
				n,
			),
		));
});
/** @line 227 */
(function addTlTimer(tl, parameters, position) {
	tl._hasChildren = true;
	const child = addTlChild(parameters, tl, parseTimelinePosition(tl, position));
	initAfterAdd(tl, child);
	return child;
});
/** @line 227 */
(function so(e, t, s) {
	e._hasChildren = !0;
	let i = io(t, e, ys(e, s));
	return (Ki(e, i), i);
});
/** @line 246 */
(class extends Object {
	constructor(parameters = {}) {
		super(
			/** @type {TimerParams&TimelineParams} */
			parameters,
			null,
			0,
		);
		this._head;
		this._tail;
		++TLId;
		this.id = !isUnd(parameters.id) ? parameters.id : TLId;
		this._duration = 0;
		this.labels = /* @__PURE__ */ Object.create(null);
		const defaultsParams = parameters.defaults;
		const globalDefaults = globals.defaults;
		this.defaults = defaultsParams ? mergeObjects(defaultsParams, globalDefaults) : globalDefaults;
		this.composition = setValue(parameters.composition, true);
		this.onRender = this.muted ? noop : parameters.onRender || globalDefaults.onRender;
		const tlPlaybackEase = setValue(parameters.playbackEase, globalDefaults.playbackEase);
		this._ease = tlPlaybackEase ? parseEase(tlPlaybackEase) : null;
		this._takeovers = [];
		this._takeoverIndex = 0;
		this._changedOwners = [];
		this._iterationDuration = 0;
	}
});
/** @line 246 */
(class extends Object {
	constructor(t = {}) {
		(super(t, null, 0),
			this._head,
			this._tail,
			++Cn,
			(this.id = v(t.id) ? Cn : t.id),
			(this._duration = 0),
			(this.labels = Object.create(null)));
		let s = t.defaults,
			i = O.defaults;
		((this.defaults = s ? se(s, i) : i),
			(this.composition = C(t.composition, !0)),
			(this.onRender = this.muted ? V : t.onRender || i.onRender));
		let r = C(t.playbackEase, i.playbackEase);
		((this._ease = r ? ie(r) : null),
			(this._takeovers = []),
			(this._takeoverIndex = 0),
			(this._changedOwners = []),
			(this._iterationDuration = 0));
	}
});
/** @line 297 */
({
	method(a1, a2, a3) {
		const isAnim = isObj(a2);
		const isTimer = isObj(a1);
		if (isAnim || isTimer) {
			this._hasChildren = true;
			if (isAnim) {
				const childParams =
					/** @type {AnimationParams} */
					a2;
				const editorHook = globals.editor && globals.editor.addTimelineChild;
				if (
					editorHook &&
					editorHook(
						this,
						/** @type {TargetsParam} */
						a1,
						childParams,
						a3,
						(targets, params, position) => {
							const added = [];
							initAfterAdd(this, addTlAnimation(this, targets, params, position, added));
							return added;
						},
					)
				)
					return this;
				initAfterAdd(
					this,
					addTlAnimation(
						this,
						/** @type {TargetsParam} */
						a1,
						childParams,
						a3,
					),
				);
			} else {
				const editorHook = globals.editor && globals.editor.addTimelineTimer;
				const timerPosition =
					/** @type {TimelinePosition} */
					a2;
				if (editorHook)
					editorHook(a1, timerPosition, this, (params, position = timerPosition) => [
						addTlTimer(this, params, position),
					]);
				else
					addTlTimer(
						this,
						/** @type {TimerParams} */
						a1,
						timerPosition,
					);
			}
			return this;
		}
	},
});
/** @line 297 */
({
	method(t, s, i) {
		let r = Ct(s),
			o = Ct(t);
		if (r || o) {
			if (((this._hasChildren = !0), r)) {
				let n = s,
					a = O.editor && O.editor.addTimelineChild;
				if (
					a &&
					a(this, t, n, i, (l, c, h) => {
						let u = [];
						return (Ki(this, ro(this, l, c, h, u)), u);
					})
				)
					return this;
				Ki(this, ro(this, t, n, i));
			} else {
				let n = O.editor && O.editor.addTimelineTimer,
					a = s;
				n ? n(t, a, this, (l, c = a) => [so(this, l, c)]) : so(this, t, a);
			}
			return this;
		}
	},
});
/** @line 297 */
({
	method(e, t, i) {
		let s = X(t),
			r = X(e);
		if (s || r) {
			if (((this._hasChildren = !0), s)) {
				let s = L.editor && L.editor.addTimelineChild;
				if (
					s &&
					s(this, e, t, i, (e, t, i) => {
						let s = [];
						return (il(this, io(this, e, t, i, s)), s);
					})
				)
					return this;
				il(this, io(this, e, t, i));
			} else {
				let i = L.editor && L.editor.addTimelineTimer,
					s = t;
				i ? i(e, s, this, (e, t = s) => [id(this, e, t)]) : id(this, e, s);
			}
			return this;
		}
	},
});
/** @line 330 */
({
	method(synced, position) {
		const parameters =
			/** @type {TimelineSyncParams} */
			isObj(synced) &&
			Object.hasOwn(synced, "target") &&
			!isFnc(
				/** @type {TimelineSyncTarget} */
				synced.pause,
			)
				? synced
				: { target: synced };
		const target = parameters.target;
		const multiple = isArr(target);
		if (isUnd(target) || (!multiple && target && isUnd(target.pause))) return this;
		const build = (resolved, options = parameters) => {
			const added = [];
			if (multiple) {
				const children =
					/** @type {Array<Tickable|WAAPIAnimation|globalThis.Animation>} */
					target;
				for (let i = 0, l = children.length; i < l; i++) {
					const child =
						/** @type {Tickable} */
						children[i];
					const childPosition =
						/** @type {TimelinePosition} */
						isFnc(resolved) ? resolved(child, i, children, null, this) : resolved;
					syncChild(this, child, childPosition, options.muted, void 0, added);
				}
			} else {
				syncChild(
					this,
					/** @type {Tickable|WAAPIAnimation|globalThis.Animation} */
					target,
					resolved,
					options.muted,
					options.id,
					added,
				);
			}
			return added;
		};
		const editor = globals.editor;
		const syncHook = editor && editor.addTimelineSync;
		if (syncHook) syncHook(target, parameters, position, this, build);
		else build(position);
		return this;
	},
});
/** @line 330 */
({
	method(t, s) {
		let i = Ct(t) && Object.hasOwn(t, "target") && !et(t.pause) ? t : { target: t },
			r = i.target,
			o = Nt(r);
		if (v(r) || (!o && r && v(r.pause))) return this;
		let n = (c, h = i) => {
				let u = [];
				if (o) {
					let d = r;
					for (let m = 0, p = d.length; m < p; m++) {
						let f = d[m],
							g = et(c) ? c(f, m, d, null, this) : c;
						wn(this, f, g, h.muted, void 0, u);
					}
				} else wn(this, r, c, h.muted, h.id, u);
				return u;
			},
			a = O.editor,
			l = a && a.addTimelineSync;
		return (l ? l(r, i, s, this, n) : n(s), this);
	},
});
/** @line 330 */
({
	method(e, t) {
		let i = X(e) && Object.hasOwn(e, "target") && !H(e.pause) ? e : { target: e },
			s = i.target,
			r = F(s);
		if (W(s) || (!r && s && W(s.pause))) return this;
		let n = (e, t = i) => {
				let n = [];
				if (r)
					for (let i = 0, r = s.length; i < r; i++) {
						let r = s[i],
							a = H(e) ? e(r, i, s, null, this) : e;
						ih(this, r, a, t.muted, void 0, n);
					}
				else ih(this, s, e, t.muted, t.id, n);
				return n;
			},
			a = L.editor,
			l = a && a.addTimelineSync;
		return (l ? l(s, i, t, this, n) : n(t), this);
	},
});
/** @line 342 */
(resolved, options = parameters) => {
	const added = [];
	if (multiple) {
		const children =
			/** @type {Array<Tickable|WAAPIAnimation|globalThis.Animation>} */
			target;
		for (let i = 0, l = children.length; i < l; i++) {
			const child =
				/** @type {Tickable} */
				children[i];
			const childPosition =
				/** @type {TimelinePosition} */
				isFnc(resolved) ? resolved(child, i, children, null, this) : resolved;
			syncChild(this, child, childPosition, options.muted, void 0, added);
		}
	} else {
		syncChild(
			this,
			/** @type {Tickable|WAAPIAnimation|globalThis.Animation} */
			target,
			resolved,
			options.muted,
			options.id,
			added,
		);
	}
	return added;
};
/** @line 342 */
(c, h = i) => {
	let u = [];
	if (o) {
		let d = r;
		for (let m = 0, p = d.length; m < p; m++) {
			let f = d[m],
				g = et(c) ? c(f, m, d, null, this) : c;
			wn(this, f, g, h.muted, void 0, u);
		}
	} else wn(this, r, c, h.muted, h.id, u);
	return u;
};
/** @line 342 */
(e, t = i) => {
	let n = [];
	if (r)
		for (let i = 0, r = s.length; i < r; i++) {
			let r = s[i],
				a = H(e) ? e(r, i, s, null, this) : e;
			ih(this, r, a, t.muted, void 0, n);
		}
	else ih(this, s, e, t.muted, t.id, n);
	return n;
};
/** @line 371 */
({
	method(targets, parameters, position) {
		if (isUnd(parameters)) return this;
		parameters.duration = 0;
		parameters.composition = compositionTypes.replace;
		return this.add(targets, parameters, position);
	},
});
/** @line 385 */
({
	method(callback, position) {
		const parameters =
			/** @type {TimelineCallParams<this>} */
			isObj(callback) ? callback : {};
		const onComplete = isFnc(callback) ? callback : parameters.callback;
		if (!isFnc(onComplete)) return this;
		const build = (resolved, options = parameters) => [
			addTlTimer(
				this,
				{
					id: options.id,
					muted: options.muted,
					duration: 0,
					delay: 0,
					onComplete: () => onComplete(this),
				},
				resolved,
			),
		];
		const editor = globals.editor;
		if (editor && editor.addTimelineCall)
			editor.addTimelineCall(onComplete, parameters, position, this, build);
		else build(position);
		return this;
	},
});
/** @line 385 */
({
	method(t, s) {
		let i = Ct(t) ? t : {},
			r = et(t) ? t : i.callback;
		if (!et(r)) return this;
		let o = (a, l = i) => [
				so(this, { id: l.id, muted: l.muted, duration: 0, delay: 0, onComplete: () => r(this) }, a),
			],
			n = O.editor;
		return (n && n.addTimelineCall ? n.addTimelineCall(r, i, s, this, o) : o(s), this);
	},
});
/** @line 408 */
({
	method(labelName, position) {
		if (isUnd(labelName) || (labelName && !isStr(labelName))) return this;
		const editor = globals.editor;
		if (editor && editor.addTimelineLabel)
			position = editor.addTimelineLabel(labelName, position, this);
		this.labels[labelName] = fromMs(parseTimelinePosition(this, position));
		return this;
	},
});
/** @line 408 */
({
	method(t, s) {
		if (v(t) || (t && !bt(t))) return this;
		let i = O.editor;
		return (
			i && i.addTimelineLabel && (s = i.addTimelineLabel(t, s, this)),
			(this.labels[t] = ct(ys(this, s))),
			this
		);
	},
});
/** @line 430 */
({
	method(newDuration) {
		const timeScale = newDuration > 0 && stretchTimer(this, normalizeTime(toMs(newDuration)));
		if (!timeScale) return this;
		const labels = this.labels;
		forEachChildren(this, (child) => {
			const end = roundTime((child._offset + child._delay + child._duration) * timeScale);
			stretchAnimation(child, child._iterationDuration ? child._duration * timeScale : minValue);
			child._offset = end - child._delay - child._duration;
		});
		for (let labelName in labels)
			labels[labelName] = fromMs(roundTime(labels[labelName] * globals.timeScale * timeScale));
		for (let i = 0, takeovers = this._takeovers, l = takeovers.length; i < l; i++)
			takeovers[i].time = roundTime(takeovers[i].time * timeScale);
		return this;
	},
});
/** @line 430 */
({
	method(t) {
		let s = t > 0 && Gs(this, is(ht(t)));
		if (!s) return this;
		let i = this.labels;
		rt(this, (r) => {
			let o = ae((r._offset + r._delay + r._duration) * s);
			(Ks(r, r._iterationDuration ? r._duration * s : W), (r._offset = o - r._delay - r._duration));
		});
		for (let r in i) i[r] = ct(ae(i[r] * O.timeScale * s));
		for (let r = 0, o = this._takeovers, n = o.length; r < n; r++) o[r].time = ae(o[r].time * s);
		return this;
	},
});
/** @line 435 */
(child) => {
	const end = roundTime((child._offset + child._delay + child._duration) * timeScale);
	stretchAnimation(child, child._iterationDuration ? child._duration * timeScale : minValue);
	child._offset = end - child._delay - child._duration;
};
/** @line 435 */
(r) => {
	let o = ae((r._offset + r._delay + r._duration) * s);
	(Ks(r, r._iterationDuration ? r._duration * s : W), (r._offset = o - r._delay - r._duration));
};
/** @line 458 */
({
	method(time, muteCallbacks, internalRender, tickMode, previousIteration) {
		const tlIsRunningBackwards = this.backwards;
		const tlChildrenTime = internalRender ? time : this._iterationTime;
		let tlChildrenHasRendered = 0;
		if (!internalRender && this._currentIteration !== previousIteration) {
			const tlIterationDuration = this._iterationDuration;
			const isTurn = !!(this._alternate && (this._currentIteration - previousIteration) & 1);
			const wasRunningBackwards = (this.backwards = isTurn !== tlIsRunningBackwards);
			forEachChildren(
				this,
				(child2) => {
					const isSetter = child2._duration <= minValue;
					const childEndTime = child2._offset + child2._delay + child2._duration;
					if (child2.completed === wasRunningBackwards && (isSetter || !wasRunningBackwards)) {
						render(
							child2,
							wasRunningBackwards ? -maxValue : maxValue,
							muteCallbacks,
							0,
							tickModes.FORCE,
						);
					}
					const isOnTurnEdge =
						isTurn &&
						isSetter &&
						(wasRunningBackwards ? childEndTime <= 0 : childEndTime >= tlIterationDuration);
					child2.began = child2.completed = isOnTurnEdge
						? !tlIsRunningBackwards
						: tlIsRunningBackwards;
				},
				wasRunningBackwards,
			);
			this.backwards = tlIsRunningBackwards;
			if (!muteCallbacks) this.onLoop(this);
		}
		if (!internalRender && this._takeovers.length) updateTimelineTakeovers(this, tlChildrenTime);
		const tlTakeoverIndex = this._takeoverIndex;
		let child =
			/** @type {JSAnimation} */
			tlIsRunningBackwards ? this._tail : this._head;
		while (child) {
			const next =
				/** @type {JSAnimation} */
				tlIsRunningBackwards ? child._prev : child._next;
			const childLocalTime = (tlChildrenTime - child._offset) * child._speed - child._delay;
			const childTime =
				childLocalTime > 0 && abs(childLocalTime - child._duration) < timeTolerance
					? child._duration
					: abs(childLocalTime) < timeTolerance
						? 0
						: childLocalTime;
			const childTickMode =
				child._fps < this._fps && tickMode !== tickModes.FORCE && engine._ticking
					? child.requestTick(engine._currentTime, engine._deltaTime)
					: tickMode;
			if (this._takeoverIndex !== tlTakeoverIndex) updateTimelineTakeovers(this, tlChildrenTime);
			tlChildrenHasRendered += render(
				child,
				childTime,
				muteCallbacks,
				internalRender,
				childTickMode,
			);
			child = next;
		}
		tlChildrenHasRendered += renderChangedOwners(this, muteCallbacks);
		if (!muteCallbacks && tlChildrenHasRendered) this.onRender(this);
		if (time <= 0) {
			this.began = false;
			forEachChildren(this, clearBegan);
		}
		if (this._currentTime >= this._duration) {
			this.paused = true;
			if (!this.completed) {
				this.completed = true;
				if (!muteCallbacks) {
					this.onComplete(this);
					this._resolve(this);
				}
			}
		}
	},
});
/** @line 458 */
({
	method(t, s, i, r, o) {
		let n = this.backwards,
			a = i ? t : this._iterationTime,
			l = 0;
		if (!i && this._currentIteration !== o) {
			let u = this._iterationDuration,
				d = !!(this._alternate && (this._currentIteration - o) & 1),
				m = (this.backwards = d !== n);
			(rt(
				this,
				(p) => {
					let f = p._duration <= W,
						g = p._offset + p._delay + p._duration;
					p.completed === m && (f || !m) && je(p, m ? -te : te, s, 0, Ot.FORCE);
					let T = d && f && (m ? g <= 0 : g >= u);
					p.began = p.completed = T ? !n : n;
				},
				m,
			),
				(this.backwards = n),
				s || this.onLoop(this));
		}
		!i && this._takeovers.length && Qs(this, a);
		let c = this._takeoverIndex,
			h = n ? this._tail : this._head;
		for (; h;) {
			let u = n ? h._prev : h._next,
				d = (a - h._offset) * h._speed - h._delay,
				m = d > 0 && Pt(d - h._duration) < Pr ? h._duration : Pt(d) < Pr ? 0 : d,
				p =
					h._fps < this._fps && r !== Ot.FORCE && ft._ticking
						? h.requestTick(ft._currentTime, ft._deltaTime)
						: r;
			(this._takeoverIndex !== c && Qs(this, a), (l += je(h, m, s, i, p)), (h = u));
		}
		((l += Sn(this, s)),
			!s && l && this.onRender(this),
			t <= 0 && ((this.began = !1), rt(this, Na)),
			this._currentTime >= this._duration &&
				((this.paused = !0),
				this.completed ||
					((this.completed = !0), s || (this.onComplete(this), this._resolve(this)))));
	},
});
/** @line 470 */
(child2) => {
	const isSetter = child2._duration <= minValue;
	const childEndTime = child2._offset + child2._delay + child2._duration;
	if (child2.completed === wasRunningBackwards && (isSetter || !wasRunningBackwards)) {
		render(child2, wasRunningBackwards ? -maxValue : maxValue, muteCallbacks, 0, tickModes.FORCE);
	}
	const isOnTurnEdge =
		isTurn &&
		isSetter &&
		(wasRunningBackwards ? childEndTime <= 0 : childEndTime >= tlIterationDuration);
	child2.began = child2.completed = isOnTurnEdge ? !tlIsRunningBackwards : tlIsRunningBackwards;
};
/** @line 470 */
(p) => {
	let f = p._duration <= W,
		g = p._offset + p._delay + p._duration;
	p.completed === m && (f || !m) && je(p, m ? -te : te, s, 0, Ot.FORCE);
	let T = d && f && (m ? g <= 0 : g >= u);
	p.began = p.completed = T ? !n : n;
};
/** @line 587 */
({
	method() {
		forEachChildren(this, (child) => {
			child._currentTime = min(child._currentTime, child._duration);
		});
		rebuildTimelineTakeovers(this);
		forEachChildren(this, (child) => {
			if (child._currentTime < 0) renderFromValue(child);
		});
	},
});
/** @line 587 */
({
	method() {
		(rt(this, (t) => {
			t._currentTime = Re(t._currentTime, t._duration);
		}),
			eo(this),
			rt(this, (t) => {
				t._currentTime < 0 && En(t);
			}));
	},
});
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/timer/timer.js
 * @license MIT
 */
/** @line 43 */
(timer, softReset, isPastEnd = false) => {
	if (softReset) timer._currentTime = min(timer._currentTime, timer._duration);
	if (isPastEnd) timer._currentTime = timer._duration;
	timer.paused = true;
	timer.began = timer.completed = isPastEnd;
	timer._deltaTime = 0;
};
/** @line 43 */
(e, t, s = !1) => {
	(t && (e._currentTime = Re(e._currentTime, e._duration)),
		s && (e._currentTime = e._duration),
		(e.paused = !0),
		(e.began = e.completed = s),
		(e._deltaTime = 0));
};
/** @line 56 */
(timer) => {
	if (!timer._cancelled) return;
	if (timer._hasChildren) {
		forEachChildren(timer, reviveTimer);
		timer.rebuildTakeovers();
	} else {
		forEachChildren(timer, (tween) => {
			if (
				tween._composition !== compositionTypes.blend ||
				(tween._currentTime > 0 && tween._currentTime < tween._changeDuration)
			)
				tween._currentTime = NaN;
			if (tween._composition === compositionTypes.blend) {
				composeTween(tween);
			} else if (tween._composition === compositionTypes.replace && !timer.parent) {
				tween._isOverridden = overrideTypes.NONE;
				tween._changeDuration = tween._updateDuration;
				composeTween(tween);
			}
		});
	}
	timer._cancelled = 0;
};
/** @line 56 */
(e) => {
	e._cancelled &&
		(e._hasChildren
			? (rt(e, ji), e.rebuildTakeovers())
			: rt(e, (t) => {
					((t._composition !== tt.blend ||
						(t._currentTime > 0 && t._currentTime < t._changeDuration)) &&
						(t._currentTime = NaN),
						t._composition === tt.blend
							? ps(t)
							: t._composition === tt.replace &&
								!e.parent &&
								((t._isOverridden = ne.NONE), (t._changeDuration = t._updateDuration), ps(t)));
				}),
		(e._cancelled = 0));
};
/** @line 62 */
(tween) => {
	if (
		tween._composition !== compositionTypes.blend ||
		(tween._currentTime > 0 && tween._currentTime < tween._changeDuration)
	)
		tween._currentTime = NaN;
	if (tween._composition === compositionTypes.blend) {
		composeTween(tween);
	} else if (tween._composition === compositionTypes.replace && !timer.parent) {
		tween._isOverridden = overrideTypes.NONE;
		tween._changeDuration = tween._updateDuration;
		composeTween(tween);
	}
};
/** @line 62 */
(t) => {
	((t._composition !== tt.blend || (t._currentTime > 0 && t._currentTime < t._changeDuration)) &&
		(t._currentTime = NaN),
		t._composition === tt.blend
			? ps(t)
			: t._composition === tt.replace &&
				!e.parent &&
				((t._isOverridden = ne.NONE), (t._changeDuration = t._updateDuration), ps(t)));
};
/** @line 87 */
(timer, time, muteCallbacks, internalRender) => {
	reviveTimer(timer);
	if (time < timer._duration) timer.completed = false;
	const isPaused = timer.paused;
	timer.paused = true;
	if (timer.parent && !internalRender)
		timer.parent.updateTakeovers(timer._offset + (time + timer._delay) / timer._speed);
	tick(timer, time, ~~muteCallbacks, ~~internalRender, tickModes.AUTO);
	return isPaused ? timer : timer.resume();
};
/** @line 87 */
(e, t, s, i) => {
	(ji(e), t < e._duration && (e.completed = !1));
	let r = e.paused;
	return (
		(e.paused = !0),
		e.parent && !i && e.parent.updateTakeovers(e._offset + (t + e._delay) / e._speed),
		os(e, t, ~~s, ~~i, Ot.AUTO),
		r ? e : e.resume()
	);
};
/** @line 108 */
(timer, duration) => {
	const currentDuration = timer._duration;
	const normalizedDuration = normalizeTime(duration);
	if (currentDuration === normalizedDuration) return;
	const timeScale = duration / currentDuration;
	const count = timer.iterationCount;
	timer._duration = normalizedDuration;
	timer._startTime -= (timer._currentTime * (timeScale - 1)) / (timer._speed * engine._speed);
	timer._currentTime = (timer._currentTime / currentDuration) * normalizedDuration;
	timer._delay = roundTime(timer._delay * timeScale);
	timer._loopDelay = roundTime(timer._loopDelay * timeScale);
	timer._iterationDuration =
		count === 1
			? normalizedDuration
			: normalizeTime(
					count > 1 && count < Infinity
						? (normalizedDuration + timer._loopDelay) / count - timer._loopDelay
						: timer._iterationDuration * timeScale,
				);
	return timeScale;
};
/** @line 108 */
(e, t) => {
	let s = e._duration,
		i = is(t);
	if (s === i) return;
	let r = t / s,
		o = e.iterationCount;
	return (
		(e._duration = i),
		(e._startTime -= (e._currentTime * (r - 1)) / (e._speed * ft._speed)),
		(e._currentTime = (e._currentTime / s) * i),
		(e._delay = ae(e._delay * r)),
		(e._loopDelay = ae(e._loopDelay * r)),
		(e._iterationDuration =
			o === 1
				? i
				: is(
						o > 1 && o < 1 / 0 ? (i + e._loopDelay) / o - e._loopDelay : e._iterationDuration * r,
					)),
		r
	);
};
/** @line 108 */
(e, t) => {
	let i = e._duration,
		s = ew(t);
	if (i === s) return;
	let r = t / i,
		n = e.iterationCount;
	return (
		(e._duration = s),
		(e._startTime -= (e._currentTime * (r - 1)) / (e._speed * t_._speed)),
		(e._currentTime = (e._currentTime / i) * s),
		(e._delay = ex(e._delay * r)),
		(e._loopDelay = ex(e._loopDelay * r)),
		(e._iterationDuration =
			1 === n
				? s
				: ew(
						n > 1 && n < 1 / 0 ? (s + e._loopDelay) / n - e._loopDelay : e._iterationDuration * r,
					)),
		r
	);
};
/** @line 142 */
(class extends Object {
	constructor(parameters = {}, parent = null, parentPosition = 0) {
		super(-0);
		this._currentTime = 0;
		++timerId;
		const {
			id,
			delay,
			duration,
			reversed,
			alternate,
			loop,
			loopDelay,
			autoplay,
			muted,
			frameRate,
			playbackRate,
			priority,
			onComplete,
			onLoop,
			onPause,
			onBegin,
			onBeforeUpdate,
			onUpdate,
		} = parameters;
		if (scope.current) scope.current.register(this);
		const timerInitTime = parent ? 0 : engine._lastTickTime;
		const timerDefaults = parent ? parent.defaults : globals.defaults;
		const timerDelay = toMs(
			/** @type {Number} */
			isFnc(delay) || isUnd(delay) ? timerDefaults.delay : +delay,
		);
		const timerDuration = isFnc(duration) || isUnd(duration) ? Infinity : toMs(+duration);
		const timerLoop = setValue(loop, timerDefaults.loop);
		const timerLoopDelay = toMs(setValue(loopDelay, timerDefaults.loopDelay));
		let timerIterationCount =
			timerLoop === true || timerLoop === Infinity || /** @type {Number} */ timerLoop < 0
				? Infinity
				: /** @type {Number} */
					timerLoop + 1;
		if (!parent && engine.useDefaultMainLoop && !engine.reqId) engine.requestTick(now());
		this.id = !isUnd(id) ? id : timerId;
		this.parent = parent;
		this._duration = getTotalDuration(timerDuration, timerLoopDelay, timerIterationCount);
		this.backwards = false;
		this.paused = true;
		this.muted = !!(parent && parent.muted) || !!setValue(muted, timerDefaults.muted);
		this.began = false;
		this.completed = false;
		this.onBegin = onBegin || timerDefaults.onBegin;
		this.onBeforeUpdate = onBeforeUpdate || timerDefaults.onBeforeUpdate;
		this.onUpdate = onUpdate || timerDefaults.onUpdate;
		this.onLoop = onLoop || timerDefaults.onLoop;
		this.onPause = onPause || timerDefaults.onPause;
		this.onComplete = onComplete || timerDefaults.onComplete;
		if (this.muted)
			this.onBegin =
				this.onBeforeUpdate =
				this.onUpdate =
				this.onLoop =
				this.onPause =
				this.onComplete =
					noop;
		this._iterationDuration = timerDuration;
		this.iterationCount = timerIterationCount;
		this._autoplay = parent ? false : setValue(autoplay, timerDefaults.autoplay);
		this._offset = parent ? parentPosition : engine._lastTickTime - engine._startTime;
		this._delay = timerDelay;
		this._loopDelay = timerLoopDelay;
		this._iterationTime = -0;
		this._iterationTime = 0;
		this._currentIteration = 0;
		this._resolve = noop;
		this._running = false;
		this._reversed = +setValue(reversed, timerDefaults.reversed);
		this._reverse = this._reversed;
		this._cancelled = 0;
		this._alternate = setValue(alternate, timerDefaults.alternate);
		this._prev = null;
		this._next = null;
		this._lastTickTime = timerInitTime;
		this._startTime = timerInitTime;
		this._fps = setValue(frameRate, timerDefaults.frameRate);
		this._speed = setValue(playbackRate, timerDefaults.playbackRate);
		this._priority = +setValue(priority, 1);
	}
});
/** @line 142 */
(class extends Object {
	constructor(t = {}, s = null, i = 0) {
		(super(-0), (this._currentTime = 0), ++dn);
		let {
			id: r,
			delay: o,
			duration: n,
			reversed: a,
			alternate: l,
			loop: c,
			loopDelay: h,
			autoplay: u,
			muted: d,
			frameRate: m,
			playbackRate: p,
			priority: f,
			onComplete: g,
			onLoop: T,
			onPause: b,
			onBegin: w,
			onBeforeUpdate: x,
			onUpdate: N,
		} = t;
		xt.current && xt.current.register(this);
		let X = s ? 0 : ft._lastTickTime,
			k = s ? s.defaults : O.defaults,
			st = ht(et(o) || v(o) ? k.delay : +o),
			J = et(n) || v(n) ? 1 / 0 : ht(+n),
			L = C(c, k.loop),
			Y = ht(C(h, k.loopDelay)),
			Z = L === !0 || L === 1 / 0 || L < 0 ? 1 / 0 : L + 1;
		(!s && ft.useDefaultMainLoop && !ft.reqId && ft.requestTick(Ae()),
			(this.id = v(r) ? dn : r),
			(this.parent = s),
			(this._duration = Es(J, Y, Z)),
			(this.backwards = !1),
			(this.paused = !0),
			(this.muted = !!(s && s.muted) || !!C(d, k.muted)),
			(this.began = !1),
			(this.completed = !1),
			(this.onBegin = w || k.onBegin),
			(this.onBeforeUpdate = x || k.onBeforeUpdate),
			(this.onUpdate = N || k.onUpdate),
			(this.onLoop = T || k.onLoop),
			(this.onPause = b || k.onPause),
			(this.onComplete = g || k.onComplete),
			this.muted &&
				(this.onBegin =
					this.onBeforeUpdate =
					this.onUpdate =
					this.onLoop =
					this.onPause =
					this.onComplete =
						V),
			(this._iterationDuration = J),
			(this.iterationCount = Z),
			(this._autoplay = s ? !1 : C(u, k.autoplay)),
			(this._offset = s ? i : ft._lastTickTime - ft._startTime),
			(this._delay = st),
			(this._loopDelay = Y),
			(this._iterationTime = -0),
			(this._iterationTime = 0),
			(this._currentIteration = 0),
			(this._resolve = V),
			(this._running = !1),
			(this._reversed = +C(a, k.reversed)),
			(this._reverse = this._reversed),
			(this._cancelled = 0),
			(this._alternate = C(l, k.alternate)),
			(this._prev = null),
			(this._next = null),
			(this._lastTickTime = X),
			(this._startTime = X),
			(this._fps = C(m, k.frameRate)),
			(this._speed = C(p, k.playbackRate)),
			(this._priority = +C(f, 1)));
	}
});
/** @line 142 */
(class extends Object {
	constructor(e = {}, t = null, i = 0) {
		(super(-0), (this._currentTime = 0), ++tL);
		let {
			id: s,
			delay: r,
			duration: n,
			reversed: a,
			alternate: l,
			loop: o,
			loopDelay: h,
			autoplay: d,
			muted: u,
			frameRate: p,
			playbackRate: c,
			priority: m,
			onComplete: g,
			onLoop: f,
			onPause: _,
			onBegin: y,
			onBeforeUpdate: v,
			onUpdate: T,
		} = e;
		A.current && A.current.register(this);
		let S = t ? 0 : t_._lastTickTime,
			x = t ? t.defaults : L.defaults,
			w = e$(H(r) || W(r) ? x.delay : +r),
			k = H(n) || W(n) ? 1 / 0 : e$(+n),
			$ = eJ(o, x.loop),
			C = e$(eJ(h, x.loopDelay)),
			E = !0 === $ || 1 / 0 === $ || $ < 0 ? 1 / 0 : $ + 1;
		(t || !t_.useDefaultMainLoop || t_.reqId || t_.requestTick(V()),
			(this.id = W(s) ? tL : s),
			(this.parent = t),
			(this._duration = ek(k, C, E)),
			(this.backwards = !1),
			(this.paused = !0),
			(this.muted = !!(t && t.muted) || !!eJ(u, x.muted)),
			(this.began = !1),
			(this.completed = !1),
			(this.onBegin = y || x.onBegin),
			(this.onBeforeUpdate = v || x.onBeforeUpdate),
			(this.onUpdate = T || x.onUpdate),
			(this.onLoop = f || x.onLoop),
			(this.onPause = _ || x.onPause),
			(this.onComplete = g || x.onComplete),
			this.muted &&
				(this.onBegin =
					this.onBeforeUpdate =
					this.onUpdate =
					this.onLoop =
					this.onPause =
					this.onComplete =
						b),
			(this._iterationDuration = k),
			(this.iterationCount = E),
			(this._autoplay = !t && eJ(d, x.autoplay)),
			(this._offset = t ? i : t_._lastTickTime - t_._startTime),
			(this._delay = w),
			(this._loopDelay = C),
			(this._iterationTime = -0),
			(this._iterationTime = 0),
			(this._currentIteration = 0),
			(this._resolve = b),
			(this._running = !1),
			(this._reversed = +eJ(a, x.reversed)),
			(this._reverse = this._reversed),
			(this._cancelled = 0),
			(this._alternate = eJ(l, x.alternate)),
			(this._prev = null),
			(this._next = null),
			(this._lastTickTime = S),
			(this._startTime = S),
			(this._fps = eJ(p, x.frameRate)),
			(this._speed = eJ(c, x.playbackRate)),
			(this._priority = +eJ(m, 1)));
	}
});
/** @line 337 */
({
	method(playbackRate) {
		const previousSpeed = this._speed;
		super.speed = playbackRate;
		if (this._running)
			this._startTime +=
				(this._currentTime * (1 / previousSpeed - 1 / this._speed)) / engine._speed;
	},
});
/** @line 337 */
({
	method(t) {
		let s = this._speed;
		((super.speed = t),
			this._running &&
				(this._startTime += (this._currentTime * (1 / s - 1 / this._speed)) / ft._speed));
	},
});
/** @line 348 */
({
	method(softReset = false) {
		reviveTimer(this);
		if (this._reversed && !this._reverse) this.reversed = false;
		tick(this, 0 - this._delay, 1, ~~softReset, tickModes.FORCE);
		resetTimerProperties(this, softReset);
		return this;
	},
});
/** @line 348 */
({
	method(t = !1) {
		return (
			ji(this),
			this._reversed && !this._reverse && (this.reversed = !1),
			os(this, 0 - this._delay, 1, ~~t, Ot.FORCE),
			qi(this, t),
			this
		);
	},
});
/** @line 364 */
({
	method(internalRender = false) {
		this.fps = this._fps;
		this.speed = this._speed;
		if (!internalRender && this._hasChildren) {
			tick(this, this._duration - this._delay, 1, ~~internalRender, tickModes.FORCE);
		}
		this.reset(internalRender);
		const autoplay = this._autoplay;
		if (autoplay === true) {
			this.resume();
		} else if (
			autoplay &&
			!isUnd(
				/** @type {ScrollObserver} */
				autoplay.linked,
			)
		) {
			autoplay.link(this);
		}
		return this;
	},
});
/** @line 364 */
({
	method(t = !1) {
		((this.fps = this._fps),
			(this.speed = this._speed),
			!t && this._hasChildren && os(this, this._duration - this._delay, 1, ~~t, Ot.FORCE),
			this.reset(t));
		let s = this._autoplay;
		return (s === !0 ? this.resume() : s && !v(s.linked) && s.link(this), this);
	},
});
/** @line 384 */
({
	method() {
		const timeScale = 1 / (this._speed * engine._speed);
		this._startTime = now() - this._currentTime * timeScale;
		return this;
	},
});
/** @line 384 */
({
	method() {
		let t = 1 / (this._speed * ft._speed);
		return ((this._startTime = Ae() - this._currentTime * t), this);
	},
});
/** @line 402 */
({
	method() {
		if (!this.paused) return this;
		reviveTimer(this);
		this.paused = false;
		if (this._duration <= minValue && this._delay <= 0 && !this._hasChildren) {
			tick(this, minValue - this._delay, 0, 0, tickModes.FORCE);
		} else {
			if (!this._running) {
				addChild(engine, this, sortByPriority);
				engine._hasChildren = true;
				this._running = true;
			}
			this.resetTime();
			this._startTime -= 12;
			engine._lastStartTime = this._startTime + this._currentTime / (this._speed * engine._speed);
			engine.wake();
		}
		return this;
	},
});
/** @line 402 */
({
	method() {
		return this.paused
			? (ji(this),
				(this.paused = !1),
				this._duration <= W && this._delay <= 0 && !this._hasChildren
					? os(this, W - this._delay, 0, 0, Ot.FORCE)
					: (this._running || (le(ft, this, ya), (ft._hasChildren = !0), (this._running = !0)),
						this.resetTime(),
						(this._startTime -= 12),
						(ft._lastStartTime = this._startTime + this._currentTime / (this._speed * ft._speed)),
						ft.wake()),
				this)
			: this;
	},
});
/** @line 442 */
({
	method() {
		const reversed = this._reversed;
		const count = this.iterationCount;
		const duration = this._iterationDuration;
		const timeScale = 1 / (this._speed * engine._speed);
		const lastRenderTime = this._startTime + this._currentTime * timeScale;
		const iterations = count === Infinity ? floor(maxValue / duration) : count;
		this._reversed = +(this._alternate && !(iterations % 2) ? reversed : !reversed);
		if (count === Infinity) {
			this.iterationProgress = this._reversed ? 1 - this.iterationProgress : this.iterationProgress;
		} else {
			this._currentIteration = count - 1 - this._currentIteration;
			seekTimer(this, this._duration - min(this._currentTime, this._duration), 0, 0);
		}
		this._startTime = lastRenderTime - this._currentTime * timeScale;
		return this;
	},
});
/** @line 442 */
({
	method() {
		let t = this._reversed,
			s = this.iterationCount,
			i = this._iterationDuration,
			r = 1 / (this._speed * ft._speed),
			o = this._startTime + this._currentTime * r,
			n = s === 1 / 0 ? Ye(te / i) : s;
		return (
			(this._reversed = +(this._alternate && !(n % 2) ? t : !t)),
			s === 1 / 0
				? (this.iterationProgress = this._reversed
						? 1 - this.iterationProgress
						: this.iterationProgress)
				: ((this._currentIteration = s - 1 - this._currentIteration),
					Jr(this, this._duration - Re(this._currentTime, this._duration), 0, 0)),
			(this._startTime = o - this._currentTime * r),
			this
		);
	},
});
/** @line 479 */
({
	method() {
		if (this._cancelled) return this.pause();
		if (this._hasChildren) {
			forEachChildren(this, (child) => child.cancel(), true);
		} else {
			forEachChildren(this, removeTweenSiblings);
		}
		this._cancelled = 1;
		return this.pause();
	},
});
/** @line 479 */
({
	method() {
		return this._cancelled
			? this.pause()
			: (this._hasChildren ? rt(this, (t) => t.cancel(), !0) : rt(this, Kr),
				(this._cancelled = 1),
				this.pause());
	},
});
/** @line 479 */
({
	method() {
		return (
			this._cancelled ||
				(this._hasChildren ? eL(this, (e) => e.cancel(), !0) : eL(this, t$), (this._cancelled = 1)),
			this.pause()
		);
	},
});
/** @line 507 */
({
	method(render2 = true) {
		if (render2) tick(this, 0 - this._delay, 1, 0, tickModes.AUTO);
		const ap =
			/** @type {ScrollObserver} */
			this._autoplay;
		if (ap && ap.linked === this) ap.revert();
		return this.cancel();
	},
});
/** @line 507 */
({
	method(t = !0) {
		t && os(this, 0 - this._delay, 1, 0, Ot.AUTO);
		let s = this._autoplay;
		return (s && s.linked === this && s.revert(), this.cancel());
	},
});
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/utils/chainable.js
 * @license MIT
 */
/** @line 31 */
(fn) => {
	return (...args) => {
		const result = fn(...args);
		return new Proxy(noop, {
			apply: (_, __, [v]) => result(v),
			get: (_, prop) => {
				if (!chainables[prop]) return void 0;
				return chain(
					/**@param {...Number|String} nextArgs */
					(...nextArgs) => {
						const nextResult = chainables[prop](...nextArgs);
						return (v) => nextResult(result(v));
					},
				);
			},
		});
	};
};
/** @line 31 */
(e) =>
	(...t) => {
		let s = e(...t);
		return new Proxy(V, {
			apply: (i, r, [o]) => s(o),
			get: (i, r) => {
				if (Wn[r])
					return jn((...o) => {
						let n = Wn[r](...o);
						return (a) => n(s(a));
					});
			},
		});
	};
/** @line 32 */
(...args) => {
	const result = fn(...args);
	return new Proxy(noop, {
		apply: (_, __, [v]) => result(v),
		get: (_, prop) => {
			if (!chainables[prop]) return void 0;
			return chain(
				/**@param {...Number|String} nextArgs */
				(...nextArgs) => {
					const nextResult = chainables[prop](...nextArgs);
					return (v) => nextResult(result(v));
				},
			);
		},
	});
};
/** @line 32 */
(...t) => {
	let s = e(...t);
	return new Proxy(V, {
		apply: (i, r, [o]) => s(o),
		get: (i, r) => {
			if (Wn[r])
				return jn((...o) => {
					let n = Wn[r](...o);
					return (a) => n(s(a));
				});
		},
	});
};
/** @line 36 */
(_, prop) => {
	if (!chainables[prop]) return void 0;
	return chain(
		/**@param {...Number|String} nextArgs */
		(...nextArgs) => {
			const nextResult = chainables[prop](...nextArgs);
			return (v) => nextResult(result(v));
		},
	);
};
/** @line 36 */
(i, r) => {
	if (Wn[r])
		return jn((...o) => {
			let n = Wn[r](...o);
			return (a) => n(s(a));
		});
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/utils/number.js
 * @license MIT
 */
/** @line 80 */
(start, end, deltaTime, factor) => {
	return !factor
		? start
		: factor === 1
			? end
			: lerp(start, end, 1 - Math.exp(-factor * deltaTime * 0.1));
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/utils/random.js
 * @license MIT
 */
/** @line 36 */
(min2 = 0, max2 = 1, decimalLength = 0) => {
	const m = 10 ** decimalLength;
	return Math.floor((Math.random() * (max2 - min2 + 1 / m) + min2) * m) / m;
};
/** @line 51 */
(seed, seededMin = 0, seededMax = 1, seededDecimalLength = 0) => {
	let t = seed === void 0 ? _seed++ : seed;
	const draw = (min2, max2, decimalLength) => {
		t += 1831565813;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		const m = 10 ** decimalLength;
		return (
			Math.floor(((((t ^ (t >>> 14)) >>> 0) / 4294967296) * (max2 - min2 + 1 / m) + min2) * m) / m
		);
	};
	function rng(minOrOpts = seededMin, max2 = seededMax, decimalLength = seededDecimalLength) {
		if (minOrOpts !== null && typeof minOrOpts === "object") {
			const opts = minOrOpts;
			const optsMin = opts.min == null ? seededMin : opts.min;
			const optsMax = opts.max == null ? seededMax : opts.max;
			const optsDecimals = opts.decimals == null ? seededDecimalLength : opts.decimals;
			return opts.perTarget
				? () => draw(optsMin, optsMax, optsDecimals)
				: draw(optsMin, optsMax, optsDecimals);
		}
		return draw(minOrOpts, max2, decimalLength);
	}
	return rng;
};
/** @line 51 */
(e, t = 0, s = 1, i = 0) => {
	let r = e === void 0 ? Wa++ : e,
		o = (a, l, c) => {
			((r += 1831565813),
				(r = Math.imul(r ^ (r >>> 15), r | 1)),
				(r ^= r + Math.imul(r ^ (r >>> 7), r | 61)));
			let h = 10 ** c;
			return Math.floor(((((r ^ (r >>> 14)) >>> 0) / 4294967296) * (l - a + 1 / h) + a) * h) / h;
		};
	function n(a = t, l = s, c = i) {
		if (a !== null && typeof a == "object") {
			let h = a,
				u = h.min == null ? t : h.min,
				d = h.max == null ? s : h.max,
				m = h.decimals == null ? i : h.decimals;
			return h.perTarget ? () => o(u, d, m) : o(u, d, m);
		}
		return o(a, l, c);
	}
	return n;
};
/** @line 51 */
(e, t = 0, i = 1, s = 0) => {
	let r = void 0 === e ? st++ : e,
		n = (e, t, i) => {
			((r += 0x6d2b79f5), (r = Math.imul(r ^ (r >>> 15), 1 | r)));
			let s = 10 ** i;
			return (
				Math.floor(
					(((((r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ (r >>> 14)) >>> 0) / 0x100000000) *
						(t - e + 1 / s) +
						e) *
						s,
				) / s
			);
		};
	return function (e = t, r = i, a = s) {
		if (null !== e && "object" == typeof e) {
			let r = null == e.min ? t : e.min,
				a = null == e.max ? i : e.max,
				l = null == e.decimals ? s : e.decimals;
			return e.perTarget ? () => n(r, a, l) : n(r, a, l);
		}
		return n(e, r, a);
	};
};
/** @line 53 */
(min2, max2, decimalLength) => {
	t += 1831565813;
	t = Math.imul(t ^ (t >>> 15), t | 1);
	t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
	const m = 10 ** decimalLength;
	return (
		Math.floor(((((t ^ (t >>> 14)) >>> 0) / 4294967296) * (max2 - min2 + 1 / m) + min2) * m) / m
	);
};
/** @line 53 */
(a, l, c) => {
	((r += 1831565813),
		(r = Math.imul(r ^ (r >>> 15), r | 1)),
		(r ^= r + Math.imul(r ^ (r >>> 7), r | 61)));
	let h = 10 ** c;
	return Math.floor(((((r ^ (r >>> 14)) >>> 0) / 4294967296) * (l - a + 1 / h) + a) * h) / h;
};
/** @line 53 */
(e, t, i) => {
	((r += 0x6d2b79f5), (r = Math.imul(r ^ (r >>> 15), 1 | r)));
	let s = 10 ** i;
	return (
		Math.floor(
			(((((r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ (r >>> 14)) >>> 0) / 0x100000000) *
				(t - e + 1 / s) +
				e) *
				s,
		) / s
	);
};
/** @line 88 */
(function rng(minOrOpts = seededMin, max2 = seededMax, decimalLength = seededDecimalLength) {
	if (minOrOpts !== null && typeof minOrOpts === "object") {
		const opts = minOrOpts;
		const optsMin = opts.min == null ? seededMin : opts.min;
		const optsMax = opts.max == null ? seededMax : opts.max;
		const optsDecimals = opts.decimals == null ? seededDecimalLength : opts.decimals;
		return opts.perTarget
			? () => draw(optsMin, optsMax, optsDecimals)
			: draw(optsMin, optsMax, optsDecimals);
	}
	return draw(minOrOpts, max2, decimalLength);
});
/** @line 88 */
(function n(a = t, l = s, c = i) {
	if (a !== null && typeof a == "object") {
		let h = a,
			u = h.min == null ? t : h.min,
			d = h.max == null ? s : h.max,
			m = h.decimals == null ? i : h.decimals;
		return h.perTarget ? () => o(u, d, m) : o(u, d, m);
	}
	return o(a, l, c);
});
/** @line 88 */
(function (e = t, r = i, a = s) {
	if (null !== e && "object" == typeof e) {
		let r = null == e.min ? t : e.min,
			a = null == e.max ? i : e.max,
			l = null == e.decimals ? s : e.decimals;
		return e.perTarget ? () => n(r, a, l) : n(r, a, l);
	}
	return n(e, r, a);
});
/** @line 106 */
(opts) => {
	const min2 = opts.min == null ? 0 : opts.min;
	const max2 = opts.max == null ? 1 : opts.max;
	const decimals = opts.decimals == null ? 0 : opts.decimals;
	if (opts.seed === void 0 || opts.seed === false) return () => randomNumber(min2, max2, decimals);
	const rng = createSeededRandom(
		/** @type {Number} */
		opts.seed,
		min2,
		max2,
		decimals,
	);
	return () =>
		/** @type {Number} */
		rng();
};
/** @line 106 */
(e) => {
	let t = e.min == null ? 0 : e.min,
		s = e.max == null ? 1 : e.max,
		i = e.decimals == null ? 0 : e.decimals;
	if (e.seed === void 0 || e.seed === !1) return () => Dn(t, s, i);
	let r = we(e.seed, t, s, i);
	return () => r();
};
/** @line 106 */
(e) => {
	let t = null == e.min ? 0 : e.min,
		i = null == e.max ? 1 : e.max,
		s = null == e.decimals ? 0 : e.decimals;
	if (void 0 === e.seed || !1 === e.seed) return () => si(t, i, s);
	let r = ss(e.seed, t, i, s);
	return () => r();
};
/** @line 119 */
(e) => {
	let t = ((e) => {
		let t = null == e.min ? 0 : e.min,
			i = null == e.max ? 1 : e.max,
			s = null == e.decimals ? 0 : e.decimals;
		if (void 0 === e.seed || !1 === e.seed) return () => si(t, i, s);
		let r = ss(e.seed, t, i, s);
		return () => r();
	})(e);
	return e.perTarget ? t : t();
};
/** @line 198 */
(
	items,
	/** @type {RandomFunction} */
	rng = random,
) => {
	let m = items.length,
		t,
		i;
	while (m) {
		i = rng(0, --m);
		t = items[m];
		items[m] = items[i];
		items[i] = t;
	}
	return items;
};
/** @line 198 */
(e, t = cs) => {
	let s = e.length,
		i,
		r;
	for (; s;) ((r = t(0, --s)), (i = e[s]), (e[s] = e[r]), (e[r] = i));
	return e;
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/utils/stagger.js
 * @license MIT
 */
/** @line 64 */
(val, params = {}) => {
	let values = [];
	let maxValue2 = 0;
	let cachedOffset;
	let timelineOffset;
	let jitterSamples = null;
	const from = params.from;
	const reversed = params.reversed;
	const ease = params.ease;
	const hasEasing = !isUnd(ease);
	const hasSpring =
		hasEasing &&
		!isUnd(
			/** @type {Spring} */
			ease.ease,
		);
	const staggerEase = hasSpring
		? /** @type {Spring} */
			ease.ease
		: hasEasing
			? parseEase(ease)
			: null;
	const grid = params.grid;
	const autoGrid = grid === true;
	const axis = params.axis;
	const customTotal = params.total;
	const fromFirst = isUnd(from) || from === 0 || from === "first";
	const fromCenter = from === "center";
	const fromLast = from === "last";
	const fromRandom = from === "random";
	const fromArr = isArr(from);
	const isRange = isArr(val);
	const useProp = params.use;
	const val1 = isRange ? parseNumber(val[0]) : parseNumber(val);
	const val2 = isRange ? parseNumber(val[1]) : 0;
	const unitMatch = unitsExecRgx.exec((isRange ? val[1] : val) + emptyString);
	const start = params.start || 0;
	const seed = params.seed;
	const hasSeed = !isUnd(seed) && seed !== false;
	const rng = hasSeed
		? createSeededRandom(
				seed === true
					? 0
					: /** @type {Number} */
						seed,
			)
		: random;
	const jitter = params.jitter;
	const hasJitter = !isUnd(jitter);
	const jitterIsArr = isArr(jitter);
	const jitterStart = jitterIsArr
		? /** @type {[Number,Number]} */
			jitter[0]
		: /** @type {Number} */
			jitter || 0;
	const jitterEnd = jitterIsArr
		? /** @type {[Number,Number]} */
			jitter[1]
		: /** @type {Number} */
			jitter || 0;
	let fromIndex = fromFirst ? 0 : isNum(from) ? from : 0;
	return (target, i, t, _, tl) => {
		const [registeredTarget] = registerTargets(target);
		const total = isUnd(customTotal) ? t.length : customTotal;
		const customIndex = !isUnd(useProp)
			? isFnc(useProp)
				? useProp(registeredTarget, i, total)
				: getOriginalAnimatableValue(registeredTarget, useProp)
			: false;
		const resolvedIndex =
			isNum(customIndex) || (isStr(customIndex) && isNum(+customIndex)) ? +customIndex : i;
		const staggerIndex = resolvedIndex >= 0 && resolvedIndex < total ? resolvedIndex : i;
		if (fromCenter) fromIndex = (total - 1) / 2;
		if (fromLast) fromIndex = total - 1;
		if (!values.length) {
			if (autoGrid) {
				let hasPositions = true;
				let has3D = false;
				let minPosX = Infinity;
				let minPosY = Infinity;
				let minPosZ = Infinity;
				let maxPosX = -Infinity;
				let maxPosY = -Infinity;
				let maxPosZ = -Infinity;
				const pxArr = [];
				const pyArr = [];
				const pzArr = [];
				for (let index = 0; index < total; index++) {
					const el = t[index];
					let px = 0;
					let py = 0;
					let pz = 0;
					let found = false;
					if (el && isFnc(el.getBoundingClientRect)) {
						const rect = el.getBoundingClientRect();
						px = rect.left + rect.width / 2;
						py = rect.top + rect.height / 2;
						found = true;
					} else {
						const obj =
							/** @type {JSTarget} */
							el;
						if (obj && isNum(obj.x) && isNum(obj.y)) {
							px = obj.x;
							py = obj.y;
							if (isNum(obj.z)) {
								pz = obj.z;
								has3D = true;
							}
							found = true;
						}
					}
					if (!found) {
						hasPositions = false;
						break;
					}
					pxArr.push(px);
					pyArr.push(py);
					pzArr.push(pz);
					if (px < minPosX) minPosX = px;
					if (py < minPosY) minPosY = py;
					if (pz < minPosZ) minPosZ = pz;
					if (px > maxPosX) maxPosX = px;
					if (py > maxPosY) maxPosY = py;
					if (pz > maxPosZ) maxPosZ = pz;
				}
				if (hasPositions) {
					let fX = pxArr[0];
					let fY = pyArr[0];
					let fZ = pzArr[0];
					if (fromArr) {
						fX = minPosX + from[0] * (maxPosX - minPosX);
						fY = minPosY + from[1] * (maxPosY - minPosY);
						fZ = has3D ? minPosZ + (from.length >= 3 ? from[2] : 0.5) * (maxPosZ - minPosZ) : 0;
					} else if (fromCenter) {
						fX = (minPosX + maxPosX) / 2;
						fY = (minPosY + maxPosY) / 2;
						fZ = (minPosZ + maxPosZ) / 2;
					} else if (fromLast) {
						fX = pxArr[total - 1];
						fY = pyArr[total - 1];
						fZ = pzArr[total - 1];
					} else if (isNum(from)) {
						fX = pxArr[from];
						fY = pyArr[from];
						fZ = pzArr[from];
					}
					for (let index = 0; index < total; index++) {
						const distanceX = fX - pxArr[index];
						const distanceY = fY - pyArr[index];
						const distanceZ = fZ - pzArr[index];
						let value = sqrt(
							distanceX * distanceX + distanceY * distanceY + (has3D ? distanceZ * distanceZ : 0),
						);
						if (axis === "x") value = -distanceX;
						if (axis === "y") value = -distanceY;
						if (axis === "z") value = -distanceZ;
						values.push(value);
					}
					let minDist = Infinity;
					for (let index = 0; index < total; index++) {
						const absVal = abs(values[index]);
						if (absVal > 0 && absVal < minDist) minDist = absVal;
					}
					if (minDist > 0 && minDist < Infinity) {
						for (let index = 0; index < total; index++) {
							values[index] = values[index] / minDist;
						}
					}
				} else {
					for (let index = 0; index < total; index++) {
						values.push(abs(fromIndex - index));
					}
				}
			} else {
				for (let index = 0; index < total; index++) {
					if (!grid) {
						values.push(abs(fromIndex - index));
					} else {
						const is3D = grid.length === 3;
						const layerSize = grid[0] * grid[1];
						let fromX, fromY, fromZ;
						if (fromArr) {
							fromX = from[0] * (grid[0] - 1);
							fromY = from[1] * (grid[1] - 1);
							fromZ = is3D ? (from.length >= 3 ? from[2] : 0.5) * (grid[2] - 1) : 0;
						} else if (fromCenter) {
							fromX = (grid[0] - 1) / 2;
							fromY = (grid[1] - 1) / 2;
							fromZ = is3D ? (grid[2] - 1) / 2 : 0;
						} else {
							fromX = fromIndex % grid[0];
							fromY = floor(fromIndex / grid[0]) % grid[1];
							fromZ = is3D ? floor(fromIndex / layerSize) : 0;
						}
						const toX = index % grid[0];
						const toY = floor(index / grid[0]) % grid[1];
						const toZ = is3D ? floor(index / layerSize) : 0;
						const distanceX = fromX - toX;
						const distanceY = fromY - toY;
						const distanceZ = fromZ - toZ;
						let value = sqrt(
							distanceX * distanceX + distanceY * distanceY + (is3D ? distanceZ * distanceZ : 0),
						);
						if (axis === "x") value = -distanceX;
						if (axis === "y") value = -distanceY;
						if (axis === "z") value = -distanceZ;
						values.push(value);
					}
				}
			}
			maxValue2 = values[0];
			for (let k = 1; k < total; k++) if (values[k] > maxValue2) maxValue2 = values[k];
			if (staggerEase || reversed) {
				for (let k = 0; k < total; k++) {
					let v = values[k];
					if (staggerEase) v = staggerEase(v / maxValue2) * maxValue2;
					if (reversed) v = axis ? -v : abs(maxValue2 - v);
					values[k] = v;
				}
			}
			if (hasJitter) {
				jitterSamples = new Array(total);
				for (let k = 0; k < total; k++) jitterSamples[k] = rng(-1, 1, 4);
			}
			if (fromRandom) values = shuffle(values, rng);
		}
		const spacing = isRange ? (val2 - val1) / maxValue2 : val1;
		if (isUnd(cachedOffset)) {
			const fromTimeline = tl && !isNum(params.start);
			timelineOffset = fromTimeline ? parseTimelinePosition(tl, params.start) : 0;
			cachedOffset = fromTimeline
				? 0
				: /** @type {Number} */
					start;
			if (isRange) cachedOffset += val1;
		}
		let output = cachedOffset + (spacing * round(values[staggerIndex], 2) || 0);
		if (hasJitter) {
			const progress = maxValue2 ? values[staggerIndex] / maxValue2 : 0;
			const jitterMagnitude = jitterStart + (jitterEnd - jitterStart) * progress;
			output = /** @type {Number} */ output + jitterSamples[staggerIndex] * jitterMagnitude;
		}
		output = round(
			/** @type {Number} */
			output,
			7,
		);
		if (timelineOffset) output = fromMs(timelineOffset + toMs(output));
		if (params.modifier)
			output = params.modifier(
				/** @type {Number} */
				output,
			);
		if (unitMatch) output = `${output}${unitMatch[2]}`;
		return output;
	};
};
/** @line 64 */
(e, t = {}) => {
	let s = [],
		i = 0,
		r,
		o,
		n = null,
		a = t.from,
		l = t.reversed,
		c = t.ease,
		h = !v(c),
		d = h && !v(c.ease) ? c.ease : h ? ie(c) : null,
		m = t.grid,
		p = m === !0,
		f = t.axis,
		g = t.total,
		T = v(a) || a === 0 || a === "first",
		b = a === "center",
		w = a === "last",
		x = a === "random",
		N = Nt(a),
		X = Nt(e),
		k = t.use,
		st = X ? ze(e[0]) : ze(e),
		J = X ? ze(e[1]) : 0,
		L = $i.exec((X ? e[1] : e) + Te),
		Y = t.start || 0,
		Z = t.seed,
		P = !v(Z) && Z !== !1 ? we(Z === !0 ? 0 : Z) : cs,
		M = t.jitter,
		ot = !v(M),
		nt = Nt(M),
		K = nt ? M[0] : M || 0,
		gt = nt ? M[1] : M || 0,
		U = T ? 0 : At(a) ? a : 0;
	return (yt, y, _, A, I) => {
		let [z] = de(yt),
			D = v(g) ? _.length : g,
			B = v(k) ? !1 : et(k) ? k(z, y, D) : Ie(z, k),
			q = At(B) || (bt(B) && At(+B)) ? +B : y,
			Rt = q >= 0 && q < D ? q : y;
		if ((b && (U = (D - 1) / 2), w && (U = D - 1), !s.length)) {
			if (p) {
				let j = !0,
					mt = !1,
					It = 1 / 0,
					ut = 1 / 0,
					pt = 1 / 0,
					wt = -1 / 0,
					$t = -1 / 0,
					St = -1 / 0,
					at = [],
					Lt = [],
					vt = [];
				for (let _t = 0; _t < D; _t++) {
					let E = _[_t],
						H = 0,
						it = 0,
						$ = 0,
						Tt = !1;
					if (E && et(E.getBoundingClientRect)) {
						let lt = E.getBoundingClientRect();
						((H = lt.left + lt.width / 2), (it = lt.top + lt.height / 2), (Tt = !0));
					} else {
						let lt = E;
						lt &&
							At(lt.x) &&
							At(lt.y) &&
							((H = lt.x), (it = lt.y), At(lt.z) && (($ = lt.z), (mt = !0)), (Tt = !0));
					}
					if (!Tt) {
						j = !1;
						break;
					}
					(at.push(H),
						Lt.push(it),
						vt.push($),
						H < It && (It = H),
						it < ut && (ut = it),
						$ < pt && (pt = $),
						H > wt && (wt = H),
						it > $t && ($t = it),
						$ > St && (St = $));
				}
				if (j) {
					let _t = at[0],
						E = Lt[0],
						H = vt[0];
					N
						? ((_t = It + a[0] * (wt - It)),
							(E = ut + a[1] * ($t - ut)),
							(H = mt ? pt + (a.length >= 3 ? a[2] : 0.5) * (St - pt) : 0))
						: b
							? ((_t = (It + wt) / 2), (E = (ut + $t) / 2), (H = (pt + St) / 2))
							: w
								? ((_t = at[D - 1]), (E = Lt[D - 1]), (H = vt[D - 1]))
								: At(a) && ((_t = at[a]), (E = Lt[a]), (H = vt[a]));
					for (let $ = 0; $ < D; $++) {
						let Tt = _t - at[$],
							lt = E - Lt[$],
							Wt = H - vt[$],
							zt = Zt(Tt * Tt + lt * lt + (mt ? Wt * Wt : 0));
						(f === "x" && (zt = -Tt), f === "y" && (zt = -lt), f === "z" && (zt = -Wt), s.push(zt));
					}
					let it = 1 / 0;
					for (let $ = 0; $ < D; $++) {
						let Tt = Pt(s[$]);
						Tt > 0 && Tt < it && (it = Tt);
					}
					if (it > 0 && it < 1 / 0) for (let $ = 0; $ < D; $++) s[$] = s[$] / it;
				} else for (let _t = 0; _t < D; _t++) s.push(Pt(U - _t));
			} else
				for (let j = 0; j < D; j++)
					if (!m) s.push(Pt(U - j));
					else {
						let mt = m.length === 3,
							It = m[0] * m[1],
							ut,
							pt,
							wt;
						N
							? ((ut = a[0] * (m[0] - 1)),
								(pt = a[1] * (m[1] - 1)),
								(wt = mt ? (a.length >= 3 ? a[2] : 0.5) * (m[2] - 1) : 0))
							: b
								? ((ut = (m[0] - 1) / 2), (pt = (m[1] - 1) / 2), (wt = mt ? (m[2] - 1) / 2 : 0))
								: ((ut = U % m[0]), (pt = Ye(U / m[0]) % m[1]), (wt = mt ? Ye(U / It) : 0));
						let $t = j % m[0],
							St = Ye(j / m[0]) % m[1],
							at = mt ? Ye(j / It) : 0,
							Lt = ut - $t,
							vt = pt - St,
							_t = wt - at,
							E = Zt(Lt * Lt + vt * vt + (mt ? _t * _t : 0));
						(f === "x" && (E = -Lt), f === "y" && (E = -vt), f === "z" && (E = -_t), s.push(E));
					}
			i = s[0];
			for (let j = 1; j < D; j++) s[j] > i && (i = s[j]);
			if (d || l)
				for (let j = 0; j < D; j++) {
					let mt = s[j];
					(d && (mt = d(mt / i) * i), l && (mt = f ? -mt : Pt(i - mt)), (s[j] = mt));
				}
			if (ot) {
				n = new Array(D);
				for (let j = 0; j < D; j++) n[j] = P(-1, 1, 4);
			}
			x && (s = Vs(s, P));
		}
		let Dt = X ? (J - st) / i : st;
		if (v(r)) {
			let j = I && !At(t.start);
			((o = j ? ys(I, t.start) : 0), (r = j ? 0 : Y), X && (r += st));
		}
		let Q = r + (Dt * S(s[Rt], 2) || 0);
		if (ot) {
			let j = i ? s[Rt] / i : 0,
				mt = K + (gt - K) * j;
			Q = Q + n[Rt] * mt;
		}
		return (
			(Q = S(Q, 7)),
			o && (Q = ct(o + ht(Q))),
			t.modifier && (Q = t.modifier(Q)),
			L && (Q = `${Q}${L[2]}`),
			Q
		);
	};
};
/** @line 100 */
(target, i, t, _, tl) => {
	const [registeredTarget] = registerTargets(target);
	const total = isUnd(customTotal) ? t.length : customTotal;
	const customIndex = !isUnd(useProp)
		? isFnc(useProp)
			? useProp(registeredTarget, i, total)
			: getOriginalAnimatableValue(registeredTarget, useProp)
		: false;
	const resolvedIndex =
		isNum(customIndex) || (isStr(customIndex) && isNum(+customIndex)) ? +customIndex : i;
	const staggerIndex = resolvedIndex >= 0 && resolvedIndex < total ? resolvedIndex : i;
	if (fromCenter) fromIndex = (total - 1) / 2;
	if (fromLast) fromIndex = total - 1;
	if (!values.length) {
		if (autoGrid) {
			let hasPositions = true;
			let has3D = false;
			let minPosX = Infinity;
			let minPosY = Infinity;
			let minPosZ = Infinity;
			let maxPosX = -Infinity;
			let maxPosY = -Infinity;
			let maxPosZ = -Infinity;
			const pxArr = [];
			const pyArr = [];
			const pzArr = [];
			for (let index = 0; index < total; index++) {
				const el = t[index];
				let px = 0;
				let py = 0;
				let pz = 0;
				let found = false;
				if (el && isFnc(el.getBoundingClientRect)) {
					const rect = el.getBoundingClientRect();
					px = rect.left + rect.width / 2;
					py = rect.top + rect.height / 2;
					found = true;
				} else {
					const obj =
						/** @type {JSTarget} */
						el;
					if (obj && isNum(obj.x) && isNum(obj.y)) {
						px = obj.x;
						py = obj.y;
						if (isNum(obj.z)) {
							pz = obj.z;
							has3D = true;
						}
						found = true;
					}
				}
				if (!found) {
					hasPositions = false;
					break;
				}
				pxArr.push(px);
				pyArr.push(py);
				pzArr.push(pz);
				if (px < minPosX) minPosX = px;
				if (py < minPosY) minPosY = py;
				if (pz < minPosZ) minPosZ = pz;
				if (px > maxPosX) maxPosX = px;
				if (py > maxPosY) maxPosY = py;
				if (pz > maxPosZ) maxPosZ = pz;
			}
			if (hasPositions) {
				let fX = pxArr[0];
				let fY = pyArr[0];
				let fZ = pzArr[0];
				if (fromArr) {
					fX = minPosX + from[0] * (maxPosX - minPosX);
					fY = minPosY + from[1] * (maxPosY - minPosY);
					fZ = has3D ? minPosZ + (from.length >= 3 ? from[2] : 0.5) * (maxPosZ - minPosZ) : 0;
				} else if (fromCenter) {
					fX = (minPosX + maxPosX) / 2;
					fY = (minPosY + maxPosY) / 2;
					fZ = (minPosZ + maxPosZ) / 2;
				} else if (fromLast) {
					fX = pxArr[total - 1];
					fY = pyArr[total - 1];
					fZ = pzArr[total - 1];
				} else if (isNum(from)) {
					fX = pxArr[from];
					fY = pyArr[from];
					fZ = pzArr[from];
				}
				for (let index = 0; index < total; index++) {
					const distanceX = fX - pxArr[index];
					const distanceY = fY - pyArr[index];
					const distanceZ = fZ - pzArr[index];
					let value = sqrt(
						distanceX * distanceX + distanceY * distanceY + (has3D ? distanceZ * distanceZ : 0),
					);
					if (axis === "x") value = -distanceX;
					if (axis === "y") value = -distanceY;
					if (axis === "z") value = -distanceZ;
					values.push(value);
				}
				let minDist = Infinity;
				for (let index = 0; index < total; index++) {
					const absVal = abs(values[index]);
					if (absVal > 0 && absVal < minDist) minDist = absVal;
				}
				if (minDist > 0 && minDist < Infinity) {
					for (let index = 0; index < total; index++) {
						values[index] = values[index] / minDist;
					}
				}
			} else {
				for (let index = 0; index < total; index++) {
					values.push(abs(fromIndex - index));
				}
			}
		} else {
			for (let index = 0; index < total; index++) {
				if (!grid) {
					values.push(abs(fromIndex - index));
				} else {
					const is3D = grid.length === 3;
					const layerSize = grid[0] * grid[1];
					let fromX, fromY, fromZ;
					if (fromArr) {
						fromX = from[0] * (grid[0] - 1);
						fromY = from[1] * (grid[1] - 1);
						fromZ = is3D ? (from.length >= 3 ? from[2] : 0.5) * (grid[2] - 1) : 0;
					} else if (fromCenter) {
						fromX = (grid[0] - 1) / 2;
						fromY = (grid[1] - 1) / 2;
						fromZ = is3D ? (grid[2] - 1) / 2 : 0;
					} else {
						fromX = fromIndex % grid[0];
						fromY = floor(fromIndex / grid[0]) % grid[1];
						fromZ = is3D ? floor(fromIndex / layerSize) : 0;
					}
					const toX = index % grid[0];
					const toY = floor(index / grid[0]) % grid[1];
					const toZ = is3D ? floor(index / layerSize) : 0;
					const distanceX = fromX - toX;
					const distanceY = fromY - toY;
					const distanceZ = fromZ - toZ;
					let value = sqrt(
						distanceX * distanceX + distanceY * distanceY + (is3D ? distanceZ * distanceZ : 0),
					);
					if (axis === "x") value = -distanceX;
					if (axis === "y") value = -distanceY;
					if (axis === "z") value = -distanceZ;
					values.push(value);
				}
			}
		}
		maxValue2 = values[0];
		for (let k = 1; k < total; k++) if (values[k] > maxValue2) maxValue2 = values[k];
		if (staggerEase || reversed) {
			for (let k = 0; k < total; k++) {
				let v = values[k];
				if (staggerEase) v = staggerEase(v / maxValue2) * maxValue2;
				if (reversed) v = axis ? -v : abs(maxValue2 - v);
				values[k] = v;
			}
		}
		if (hasJitter) {
			jitterSamples = new Array(total);
			for (let k = 0; k < total; k++) jitterSamples[k] = rng(-1, 1, 4);
		}
		if (fromRandom) values = shuffle(values, rng);
	}
	const spacing = isRange ? (val2 - val1) / maxValue2 : val1;
	if (isUnd(cachedOffset)) {
		const fromTimeline = tl && !isNum(params.start);
		timelineOffset = fromTimeline ? parseTimelinePosition(tl, params.start) : 0;
		cachedOffset = fromTimeline
			? 0
			: /** @type {Number} */
				start;
		if (isRange) cachedOffset += val1;
	}
	let output = cachedOffset + (spacing * round(values[staggerIndex], 2) || 0);
	if (hasJitter) {
		const progress = maxValue2 ? values[staggerIndex] / maxValue2 : 0;
		const jitterMagnitude = jitterStart + (jitterEnd - jitterStart) * progress;
		output = /** @type {Number} */ output + jitterSamples[staggerIndex] * jitterMagnitude;
	}
	output = round(
		/** @type {Number} */
		output,
		7,
	);
	if (timelineOffset) output = fromMs(timelineOffset + toMs(output));
	if (params.modifier)
		output = params.modifier(
			/** @type {Number} */
			output,
		);
	if (unitMatch) output = `${output}${unitMatch[2]}`;
	return output;
};
/** @line 100 */
(yt, y, _, A, I) => {
	let [z] = de(yt),
		D = v(g) ? _.length : g,
		B = v(k) ? !1 : et(k) ? k(z, y, D) : Ie(z, k),
		q = At(B) || (bt(B) && At(+B)) ? +B : y,
		Rt = q >= 0 && q < D ? q : y;
	if ((b && (U = (D - 1) / 2), w && (U = D - 1), !s.length)) {
		if (p) {
			let j = !0,
				mt = !1,
				It = 1 / 0,
				ut = 1 / 0,
				pt = 1 / 0,
				wt = -1 / 0,
				$t = -1 / 0,
				St = -1 / 0,
				at = [],
				Lt = [],
				vt = [];
			for (let _t = 0; _t < D; _t++) {
				let E = _[_t],
					H = 0,
					it = 0,
					$ = 0,
					Tt = !1;
				if (E && et(E.getBoundingClientRect)) {
					let lt = E.getBoundingClientRect();
					((H = lt.left + lt.width / 2), (it = lt.top + lt.height / 2), (Tt = !0));
				} else {
					let lt = E;
					lt &&
						At(lt.x) &&
						At(lt.y) &&
						((H = lt.x), (it = lt.y), At(lt.z) && (($ = lt.z), (mt = !0)), (Tt = !0));
				}
				if (!Tt) {
					j = !1;
					break;
				}
				(at.push(H),
					Lt.push(it),
					vt.push($),
					H < It && (It = H),
					it < ut && (ut = it),
					$ < pt && (pt = $),
					H > wt && (wt = H),
					it > $t && ($t = it),
					$ > St && (St = $));
			}
			if (j) {
				let _t = at[0],
					E = Lt[0],
					H = vt[0];
				N
					? ((_t = It + a[0] * (wt - It)),
						(E = ut + a[1] * ($t - ut)),
						(H = mt ? pt + (a.length >= 3 ? a[2] : 0.5) * (St - pt) : 0))
					: b
						? ((_t = (It + wt) / 2), (E = (ut + $t) / 2), (H = (pt + St) / 2))
						: w
							? ((_t = at[D - 1]), (E = Lt[D - 1]), (H = vt[D - 1]))
							: At(a) && ((_t = at[a]), (E = Lt[a]), (H = vt[a]));
				for (let $ = 0; $ < D; $++) {
					let Tt = _t - at[$],
						lt = E - Lt[$],
						Wt = H - vt[$],
						zt = Zt(Tt * Tt + lt * lt + (mt ? Wt * Wt : 0));
					(f === "x" && (zt = -Tt), f === "y" && (zt = -lt), f === "z" && (zt = -Wt), s.push(zt));
				}
				let it = 1 / 0;
				for (let $ = 0; $ < D; $++) {
					let Tt = Pt(s[$]);
					Tt > 0 && Tt < it && (it = Tt);
				}
				if (it > 0 && it < 1 / 0) for (let $ = 0; $ < D; $++) s[$] = s[$] / it;
			} else for (let _t = 0; _t < D; _t++) s.push(Pt(U - _t));
		} else
			for (let j = 0; j < D; j++)
				if (!m) s.push(Pt(U - j));
				else {
					let mt = m.length === 3,
						It = m[0] * m[1],
						ut,
						pt,
						wt;
					N
						? ((ut = a[0] * (m[0] - 1)),
							(pt = a[1] * (m[1] - 1)),
							(wt = mt ? (a.length >= 3 ? a[2] : 0.5) * (m[2] - 1) : 0))
						: b
							? ((ut = (m[0] - 1) / 2), (pt = (m[1] - 1) / 2), (wt = mt ? (m[2] - 1) / 2 : 0))
							: ((ut = U % m[0]), (pt = Ye(U / m[0]) % m[1]), (wt = mt ? Ye(U / It) : 0));
					let $t = j % m[0],
						St = Ye(j / m[0]) % m[1],
						at = mt ? Ye(j / It) : 0,
						Lt = ut - $t,
						vt = pt - St,
						_t = wt - at,
						E = Zt(Lt * Lt + vt * vt + (mt ? _t * _t : 0));
					(f === "x" && (E = -Lt), f === "y" && (E = -vt), f === "z" && (E = -_t), s.push(E));
				}
		i = s[0];
		for (let j = 1; j < D; j++) s[j] > i && (i = s[j]);
		if (d || l)
			for (let j = 0; j < D; j++) {
				let mt = s[j];
				(d && (mt = d(mt / i) * i), l && (mt = f ? -mt : Pt(i - mt)), (s[j] = mt));
			}
		if (ot) {
			n = new Array(D);
			for (let j = 0; j < D; j++) n[j] = P(-1, 1, 4);
		}
		x && (s = Vs(s, P));
	}
	let Dt = X ? (J - st) / i : st;
	if (v(r)) {
		let j = I && !At(t.start);
		((o = j ? ys(I, t.start) : 0), (r = j ? 0 : Y), X && (r += st));
	}
	let Q = r + (Dt * S(s[Rt], 2) || 0);
	if (ot) {
		let j = i ? s[Rt] / i : 0,
			mt = K + (gt - K) * j;
		Q = Q + n[Rt] * mt;
	}
	return (
		(Q = S(Q, 7)),
		o && (Q = ct(o + ht(Q))),
		t.modifier && (Q = t.modifier(Q)),
		L && (Q = `${Q}${L[2]}`),
		Q
	);
};
/** @line 100 */
(e, h, d, f, $) => {
	let [E] = ta(e),
		D = W(g) ? d.length : g,
		A = !W(S) && (H(S) ? S(E, h, D) : e3(E, S)),
		R = z(A) || (Y(A) && z(+A)) ? +A : h,
		M = R >= 0 && R < D ? R : h;
	if ((_ && (P = (D - 1) / 2), y && (P = D - 1), !r.length)) {
		if (c) {
			let e = !0,
				t = !1,
				i = 1 / 0,
				s = 1 / 0,
				n = 1 / 0,
				a = -1 / 0,
				o = -1 / 0,
				h = -1 / 0,
				u = [],
				p = [],
				c = [];
			for (let r = 0; r < D; r++) {
				let l = d[r],
					m = 0,
					g = 0,
					f = 0,
					_ = !1;
				if (l && H(l.getBoundingClientRect)) {
					let e = l.getBoundingClientRect();
					((m = e.left + e.width / 2), (g = e.top + e.height / 2), (_ = !0));
				} else
					l &&
						z(l.x) &&
						z(l.y) &&
						((m = l.x), (g = l.y), z(l.z) && ((f = l.z), (t = !0)), (_ = !0));
				if (!_) {
					e = !1;
					break;
				}
				(u.push(m),
					p.push(g),
					c.push(f),
					m < i && (i = m),
					g < s && (s = g),
					f < n && (n = f),
					m > a && (a = m),
					g > o && (o = g),
					f > h && (h = f));
			}
			if (e) {
				let e = u[0],
					d = p[0],
					g = c[0];
				b
					? ((e = i + l[0] * (a - i)),
						(d = s + l[1] * (o - s)),
						(g = t ? n + (l.length >= 3 ? l[2] : 0.5) * (h - n) : 0))
					: _
						? ((e = (i + a) / 2), (d = (s + o) / 2), (g = (n + h) / 2))
						: y
							? ((e = u[D - 1]), (d = p[D - 1]), (g = c[D - 1]))
							: z(l) && ((e = u[l]), (d = p[l]), (g = c[l]));
				for (let i = 0; i < D; i++) {
					let s = e - u[i],
						n = d - p[i],
						a = g - c[i],
						l = er(s * s + n * n + (t ? a * a : 0));
					("x" === m && (l = -s), "y" === m && (l = -n), "z" === m && (l = -a), r.push(l));
				}
				let f = 1 / 0;
				for (let e = 0; e < D; e++) {
					let t = el(r[e]);
					t > 0 && t < f && (f = t);
				}
				if (f > 0 && f < 1 / 0) for (let e = 0; e < D; e++) r[e] = r[e] / f;
			} else for (let e = 0; e < D; e++) r.push(el(P - e));
		} else
			for (let e = 0; e < D; e++)
				if (p) {
					let t,
						i,
						s,
						n = 3 === p.length,
						a = p[0] * p[1];
					b
						? ((t = l[0] * (p[0] - 1)),
							(i = l[1] * (p[1] - 1)),
							(s = n ? (l.length >= 3 ? l[2] : 0.5) * (p[2] - 1) : 0))
						: _
							? ((t = (p[0] - 1) / 2), (i = (p[1] - 1) / 2), (s = n ? (p[2] - 1) / 2 : 0))
							: ((t = P % p[0]), (i = ed(P / p[0]) % p[1]), (s = n ? ed(P / a) : 0));
					let o = e % p[0],
						h = ed(e / p[0]) % p[1],
						d = n ? ed(e / a) : 0,
						u = t - o,
						c = i - h,
						g = s - d,
						f = er(u * u + c * c + (n ? g * g : 0));
					("x" === m && (f = -u), "y" === m && (f = -c), "z" === m && (f = -g), r.push(f));
				} else r.push(el(P - e));
		n = r[0];
		for (let e = 1; e < D; e++) r[e] > n && (n = r[e]);
		if (u || o)
			for (let e = 0; e < D; e++) {
				let t = r[e];
				(u && (t = u(t / n) * n), o && (t = m ? -t : el(n - t)), (r[e] = t));
			}
		if (I) {
			a = Array(D);
			for (let e = 0; e < D; e++) a[e] = N(-1, 1, 4);
		}
		v && (r = sl(r, N));
	}
	let O = T ? (w - x) / n : x;
	if (W(i)) {
		let e = $ && !z(t.start);
		((s = e ? t7($, t.start) : 0), (i = e ? 0 : C), T && (i += x));
	}
	let V = i + (O * ev(r[M], 2) || 0);
	if (I) {
		let e = n ? r[M] / n : 0;
		V += a[M] * (L + (B - L) * e);
	}
	return (
		(V = ev(V, 7)),
		s && (V = eC(s + e$(V))),
		t.modifier && (V = t.modifier(V)),
		k && (V = `${V}${k[2]}`),
		V
	);
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/utils/target.js
 * @license MIT
 */
/** @line 68 */
(function get(targetSelector, propName, unit) {
	let target =
		targetSelector && /** @type {Target} */ targetSelector[replaceLookupsSymbol]
			? /** @type {Target} */
				targetSelector
			: null;
	if (!target) {
		const targets = registerTargets(targetSelector);
		if (!targets.length) return;
		target = targets[0];
	}
	const tweenType = getTweenType(target, propName);
	const normalizePropName = sanitizePropertyName(propName, target, tweenType);
	let originalValue = getOriginalAnimatableValue(target, normalizePropName);
	if (isUnd(unit)) {
		if (isStr(originalValue) && isCol(originalValue)) {
			const [r, g, b, a] = convertColorStringValuesToRgbaArray(originalValue);
			return `rgba(${r},${g},${b},${a})`;
		}
		return originalValue;
	} else {
		const { t, n, u } = decomposeRawValue(originalValue);
		if (t === valueTypes.NUMBER || t === valueTypes.UNIT) {
			if (unit === false) {
				return n;
			} else {
				const convertedValue = convertValueUnit(
					/** @type {DOMTarget} */
					target,
					n,
					u,
					/** @type {String} */
					unit,
					t,
					false,
				);
				return `${round(convertedValue, globals.precision)}${unit}`;
			}
		}
	}
});
/** @line 68 */
(function Se(e, t, s) {
	let i = e && e[Ke] ? e : null;
	if (!i) {
		let a = de(e);
		if (!a.length) return;
		i = a[0];
	}
	let r = qs(i, t),
		o = Ns(t, i, r),
		n = Ie(i, o);
	if (v(s)) {
		if (bt(n) && Mi(n)) {
			let [a, l, c, h] = rs(n);
			return `rgba(${a},${l},${c},${h})`;
		}
		return n;
	} else {
		let { t: a, n: l, u: c } = Ut(n);
		if (a === dt.NUMBER || a === dt.UNIT) {
			if (s === !1) return l;
			{
				let h = Fe(i, l, c, s, a, !1);
				return `${S(h, O.precision)}${s}`;
			}
		}
	}
});
/** @line 106 */
(targets, parameters) => {
	if (isUnd(parameters)) return;
	if (globals.editor && globals.editor.addSet) {
		return globals.editor.addSet(targets, parameters);
	}
	parameters.duration = 0;
	parameters.composition = setValue(parameters.composition, compositionTypes.none);
	return new JSAnimation(targets, parameters, null, 0, true).resume();
};
/** @line 106 */
(e, t) => {
	if (!v(t))
		return O.editor && O.editor.addSet
			? O.editor.addSet(e, t)
			: ((t.duration = 0),
				(t.composition = C(t.composition, tt.none)),
				new ce(e, t, null, 0, !0).resume());
};
/** @line 124 */
(targets, renderable, propertyName) => {
	const targetsArray = parseTargets(targets);
	for (let i = 0, l = targetsArray.length; i < l; i++) {
		removeWAAPIAnimation(
			/** @type {DOMTarget}  */
			targetsArray[i],
			propertyName,
			renderable &&
				/** @type {WAAPIAnimation} */
				renderable.controlAnimation &&
				/** @type {WAAPIAnimation} */
				renderable,
		);
	}
	removeTargetsFromRenderable(
		targetsArray,
		/** @type {Renderable} */
		renderable,
		propertyName,
	);
	return targetsArray;
};
/** @line 124 */
(e, t, s) => {
	let i = Ht(e);
	for (let r = 0, o = i.length; r < o; r++) er(i[r], s, t && t.controlAnimation && t);
	return (xe(i, t, s), i);
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/utils/time.js
 * @license MIT
 */
/** @line 32 */
(constructor) => {
	let tracked;
	return (
		/** @type {(...args: any[]) => T extends void ? () => void : T} */
		/** @type {*} */
		(
			(...args) => {
				let currentIteration, currentIterationProgress, reversed, alternate, startTime;
				if (tracked) {
					currentIteration = tracked.currentIteration;
					currentIterationProgress = tracked.iterationProgress;
					reversed = tracked.reversed;
					alternate = tracked._alternate;
					startTime = tracked._startTime;
					tracked.revert();
				}
				const cleanup = constructor(...args);
				if (cleanup && !isFnc(cleanup) && cleanup.revert) tracked = cleanup;
				if (!isUnd(currentIterationProgress)) {
					tracked.currentIteration = currentIteration;
					tracked.iterationProgress = (
						alternate ? (!(currentIteration % 2) ? reversed : !reversed) : reversed
					)
						? 1 - currentIterationProgress
						: currentIterationProgress;
					tracked._startTime = startTime;
				}
				return cleanup || noop;
			}
		)
	);
};
/** @line 32 */
(e) => {
	let t;
	return (...s) => {
		let i, r, o, n, a;
		t &&
			((i = t.currentIteration),
			(r = t.iterationProgress),
			(o = t.reversed),
			(n = t._alternate),
			(a = t._startTime),
			t.revert());
		let l = e(...s);
		return (
			l && !et(l) && l.revert && (t = l),
			v(r) ||
				((t.currentIteration = i),
				(t.iterationProgress = (n && i % 2 ? !o : o) ? 1 - r : r),
				(t._startTime = a)),
			l || V
		);
	};
};
/** @line 35 */
(...args) => {
	let currentIteration, currentIterationProgress, reversed, alternate, startTime;
	if (tracked) {
		currentIteration = tracked.currentIteration;
		currentIterationProgress = tracked.iterationProgress;
		reversed = tracked.reversed;
		alternate = tracked._alternate;
		startTime = tracked._startTime;
		tracked.revert();
	}
	const cleanup = constructor(...args);
	if (cleanup && !isFnc(cleanup) && cleanup.revert) tracked = cleanup;
	if (!isUnd(currentIterationProgress)) {
		tracked.currentIteration = currentIteration;
		tracked.iterationProgress = (
			alternate ? (!(currentIteration % 2) ? reversed : !reversed) : reversed
		)
			? 1 - currentIterationProgress
			: currentIterationProgress;
		tracked._startTime = startTime;
	}
	return cleanup || noop;
};
/** @line 35 */
(...s) => {
	let i, r, o, n, a;
	t &&
		((i = t.currentIteration),
		(r = t.iterationProgress),
		(o = t.reversed),
		(n = t._alternate),
		(a = t._startTime),
		t.revert());
	let l = e(...s);
	return (
		l && !et(l) && l.revert && (t = l),
		v(r) ||
			((t.currentIteration = i),
			(t.iterationProgress = (n && i % 2 ? !o : o) ? 1 - r : r),
			(t._startTime = a)),
		l || V
	);
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/waapi/composition.js
 * @license MIT
 */
/** @line 33 */
($el, property, parent) => {
	let nextLookup = WAAPIAnimationsLookups._head;
	let anim;
	while (nextLookup) {
		const next = nextLookup._next;
		const matchTarget = nextLookup.$el === $el;
		const matchProperty = !property || nextLookup.property === property;
		const matchParent = !parent || nextLookup.parent === parent;
		if (matchTarget && matchProperty && matchParent) {
			anim = nextLookup.animation;
			if (anim.playState !== "idle") {
				try {
					anim.commitStyles();
				} catch {}
			}
			anim.cancel();
			removeChild(WAAPIAnimationsLookups, nextLookup);
			const lookupParent = nextLookup.parent;
			if (lookupParent) {
				lookupParent._completed++;
				if (lookupParent.animations.length === lookupParent._completed) {
					lookupParent.completed = true;
					lookupParent.paused = true;
					if (!lookupParent.muteCallbacks) {
						lookupParent.onComplete(lookupParent);
						lookupParent._resolve(lookupParent);
					}
				}
			}
		}
		nextLookup = next;
	}
	return anim;
};
/** @line 33 */
(e, t, s) => {
	let i = ao._head,
		r;
	for (; i;) {
		let o = i._next,
			n = i.$el === e,
			a = !t || i.property === t,
			l = !s || i.parent === s;
		if (n && a && l) {
			if (((r = i.animation), r.playState !== "idle"))
				try {
					r.commitStyles();
				} catch {}
			(r.cancel(), he(ao, i));
			let c = i.parent;
			c &&
				(c._completed++,
				c.animations.length === c._completed &&
					((c.completed = !0),
					(c.paused = !0),
					c.muteCallbacks || (c.onComplete(c), c._resolve(c))));
		}
		i = o;
	}
	return r;
};
/** @line 33 */
(e, t, i) => {
	let s,
		r = iD._head;
	for (; r;) {
		let n = r._next,
			a = r.$el === e,
			l = !t || r.property === t,
			o = !i || r.parent === i;
		if (a && l && o) {
			if ("idle" !== (s = r.animation).playState)
				try {
					s.commitStyles();
				} catch {}
			(s.cancel(), eB(iD, r));
			let e = r.parent;
			e &&
				(e._completed++,
				e.animations.length === e._completed &&
					((e.completed = !0),
					(e.paused = !0),
					e.muteCallbacks || (e.onComplete(e), e._resolve(e))));
		}
		r = n;
	}
	return s;
};
/** @line 75 */
(parent, $el, property, keyframes, params) => {
	const animation = $el.animate(keyframes, params);
	const animTotalDuration = params.delay + +params.duration * params.iterations;
	animation.playbackRate = parent._speed;
	if (parent.paused) animation.pause();
	if (parent._duration < animTotalDuration) {
		parent._duration = animTotalDuration;
		parent.controlAnimation = animation;
	}
	parent.animations.push(animation);
	removeWAAPIAnimation($el, property);
	addChild(WAAPIAnimationsLookups, { parent, animation, $el, property, _next: null, _prev: null });
	const handleRemove = (event) => {
		if (
			event.type === "finish" &&
			animation.playState !== "finished" &&
			(parent.completed || animation.currentTime !== event.currentTime)
		)
			return;
		removeWAAPIAnimation($el, property, parent);
	};
	animation.oncancel = handleRemove;
	animation.onremove = handleRemove;
	if (!parent.persist) {
		animation.onfinish = handleRemove;
	}
	return animation;
};
/** @line 75 */
(e, t, s, i, r) => {
	let o = t.animate(i, r),
		n = r.delay + +r.duration * r.iterations;
	((o.playbackRate = e._speed),
		e.paused && o.pause(),
		e._duration < n && ((e._duration = n), (e.controlAnimation = o)),
		e.animations.push(o),
		er(t, s),
		le(ao, { parent: e, animation: o, $el: t, property: s, _next: null, _prev: null }));
	let a = (l) => {
		(l.type === "finish" &&
			o.playState !== "finished" &&
			(e.completed || o.currentTime !== l.currentTime)) ||
			er(t, s, e);
	};
	return ((o.oncancel = a), (o.onremove = a), e.persist || (o.onfinish = a), o);
};
/** @line 75 */
(e, t, i, s, r) => {
	let n = t.animate(s, r),
		a = r.delay + r.duration * r.iterations;
	((n.playbackRate = e._speed),
		e.paused && n.pause(),
		e._duration < a && ((e._duration = a), (e.controlAnimation = n)),
		e.animations.push(n),
		iI(t, i),
		eP(iD, { parent: e, animation: n, $el: t, property: i, _next: null, _prev: null }));
	let l = (s) => {
		("finish" === s.type &&
			"finished" !== n.playState &&
			(e.completed || n.currentTime !== s.currentTime)) ||
			iI(t, i, e);
	};
	return ((n.oncancel = l), (n.onremove = l), e.persist || (n.onfinish = l), n);
};
/** @line 87 */
(event) => {
	if (
		event.type === "finish" &&
		animation.playState !== "finished" &&
		(parent.completed || animation.currentTime !== event.currentTime)
	)
		return;
	removeWAAPIAnimation($el, property, parent);
};
/** @line 87 */
(l) => {
	(l.type === "finish" &&
		o.playState !== "finished" &&
		(e.completed || o.currentTime !== l.currentTime)) ||
		er(t, s, e);
};
/** @line 87 */
(s) => {
	("finish" === s.type &&
		"finished" !== n.playState &&
		(e.completed || n.currentTime !== s.currentTime)) ||
		iI(t, i, e);
};
/**
 * @package animejs
 * @version 5.1.0
 * @source https://unpkg.com/animejs@5.1.0/dist/modules/waapi/waapi.js
 * @license MIT
 */
/** @line 50 */
(fn, samples = 100) => {
	const points = [];
	for (let i = 0; i <= samples; i++) points.push(round(fn(i / samples), 4));
	return `linear(${points.join(", ")})`;
};
/** @line 63 */
(ease) => {
	let parsedEase = "linear";
	if (isStr(ease)) {
		if (WAAPIEasesLookups[ease]) return WAAPIEasesLookups[ease];
		if (
			stringStartsWith(ease, "linear") ||
			stringStartsWith(ease, "cubic-") ||
			stringStartsWith(ease, "steps") ||
			stringStartsWith(ease, "ease")
		) {
			parsedEase = ease;
		} else if (stringStartsWith(ease, "cubicB")) {
			parsedEase = toLowerCase(ease);
		} else {
			const parsed = parseEaseString(ease);
			parsedEase = parsed === none ? "linear" : easingToLinear(parsed);
		}
		WAAPIEasesLookups[ease] = parsedEase;
	} else if (isFnc(ease)) {
		const easing = easingToLinear(ease);
		if (easing) parsedEase = easing;
	} else if (
		/** @type {Spring} */
		ease.ease
	) {
		parsedEase = easingToLinear(
			/** @type {Spring} */
			ease.ease,
		);
	}
	return parsedEase;
};
/** @line 63 */
(e) => {
	let t = "linear";
	if (bt(e)) {
		if (mo[e]) return mo[e];
		if (kt(e, "linear") || kt(e, "cubic-") || kt(e, "steps") || kt(e, "ease")) t = e;
		else if (kt(e, "cubicB")) t = ws(e);
		else {
			let s = gs(e);
			t = s === Jt ? "linear" : ur(s);
		}
		mo[e] = t;
	} else if (et(e)) {
		let s = ur(e);
		s && (t = s);
	} else e.ease && (t = ur(e.ease));
	return t;
};
/** @line 120 */
(propName, value, $el, i, parsedTargets) => {
	let v = isStr(value)
		? value
		: getFunctionValue(
				/** @type {any} */
				value,
				$el,
				i,
				parsedTargets,
				null,
			);
	if (!isNum(v)) return v;
	if (commonDefaultPXProperties.includes(propName) || stringStartsWith(propName, "translate"))
		return `${v}px`;
	if (stringStartsWith(propName, "rotate") || stringStartsWith(propName, "skew")) return `${v}deg`;
	return `${v}`;
};
/** @line 120 */
(e, t, s, i, r) => {
	let o = bt(t) ? t : Vt(t, s, i, r, null);
	return At(o)
		? Ka.includes(e) || kt(e, "translate")
			? `${o}px`
			: kt(e, "rotate") || kt(e, "skew")
				? `${o}deg`
				: `${o}`
		: o;
};
/** @line 138 */
($el, propName, from, to, i, parsedTargets) => {
	let tweenValue = "0";
	const computedTo = !isUnd(to)
		? normalizeTweenValue(propName, to, $el, i, parsedTargets)
		: getComputedStyle($el)[propName];
	if (!isUnd(from)) {
		const computedFrom = normalizeTweenValue(propName, from, $el, i, parsedTargets);
		tweenValue = [computedFrom, computedTo];
	} else {
		tweenValue = isArr(to)
			? to.map((v) => normalizeTweenValue(propName, v, $el, i, parsedTargets))
			: computedTo;
	}
	return tweenValue;
};
/** @line 138 */
(e, t, s, i, r, o) => {
	let n = "0",
		a = v(i) ? getComputedStyle(e)[t] : ai(t, i, e, r, o);
	return (
		v(s) ? (n = Nt(i) ? i.map((l) => ai(t, l, e, r, o)) : a) : (n = [ai(t, s, e, r, o), a]), n
	);
};
/** @line 138 */
(e, t, i, s, r, n) => {
	let a = W(s) ? getComputedStyle(e)[t] : sf(t, s, e, r, n);
	return W(i) ? (F(s) ? s.map((i) => sf(t, i, e, r, n)) : a) : [sf(t, i, e, r, n), a];
};
/** @line 156 */
({
	method(targets, params) {
		if (scope.current) scope.current.register(this);
		if (isNil(transformsPropertiesRegistered)) {
			if (isBrowser && (isUnd(CSS) || !Object.hasOwnProperty.call(CSS, "registerProperty"))) {
				transformsPropertiesRegistered = false;
			} else {
				validTransforms.forEach((t) => {
					const isSkew = stringStartsWith(t, "skew");
					const isScale = stringStartsWith(t, "scale");
					const isRotate = stringStartsWith(t, "rotate");
					const isTranslate = stringStartsWith(t, "translate");
					const isAngle = isRotate || isSkew;
					const syntax = isAngle
						? "<angle>"
						: isScale
							? "<number>"
							: isTranslate
								? "<length-percentage>"
								: "*";
					try {
						CSS.registerProperty({
							name: "--" + t,
							syntax,
							inherits: false,
							initialValue: isTranslate ? "0px" : isAngle ? "0deg" : isScale ? "1" : "0",
						});
					} catch {}
				});
				transformsPropertiesRegistered = true;
			}
		}
		const parsedTargets = registerTargets(targets);
		if (!parsedTargets.length) {
			console.warn(
				`No target found. Make sure the element you're trying to animate is accessible before creating your animation.`,
			);
		}
		const autoplay = setValue(params.autoplay, globals.defaults.autoplay);
		const scroll = autoplay && /** @type {ScrollObserver} */ autoplay.link ? autoplay : false;
		const alternate = params.alternate && /** @type {Boolean} */ params.alternate === true;
		const reversed = params.reversed && /** @type {Boolean} */ params.reversed === true;
		const loop = setValue(params.loop, globals.defaults.loop);
		const iterations =
			/** @type {Number} */
			loop === true || loop === Infinity ? Infinity : isNum(loop) ? loop + 1 : 1;
		const direction = alternate
			? reversed
				? "alternate-reverse"
				: "alternate"
			: reversed
				? "reverse"
				: "normal";
		const fill = "both";
		this.targets = parsedTargets;
		this.animations = [];
		this.controlAnimation = null;
		this.onComplete =
			params.onComplete ||
			/** @type {Callback<WAAPIAnimation>} */
			/** @type {unknown} */
			globals.defaults.onComplete;
		this._duration = 0;
		this.muteCallbacks = false;
		this.completed = false;
		this.paused = !autoplay || scroll !== false;
		this.reversed = reversed;
		this.persist = setValue(params.persist, globals.defaults.persist);
		this.autoplay = autoplay;
		this._speed = setValue(params.playbackRate, globals.defaults.playbackRate);
		this._resolve = noop;
		this._completed = 0;
		this._inlineStyles = [];
		parsedTargets.forEach(($el, i) => {
			const cachedTransforms = $el[transformsSymbol];
			const hasIndividualTransforms = validIndividualTransforms.some((t) =>
				params.hasOwnProperty(t),
			);
			const elStyle = $el.style;
			const inlineStyles = (this._inlineStyles[i] = {});
			const easeToParse = setValue(params.ease, globals.defaults.ease);
			const easeFunctionResult = getFunctionValue(easeToParse, $el, i, parsedTargets, null);
			const keyEasing =
				isFnc(easeFunctionResult) || isStr(easeFunctionResult) ? easeFunctionResult : easeToParse;
			const spring2 =
				/** @type {Spring} */
				easeToParse.ease && easeToParse;
			const easing = parseWAAPIEasing(keyEasing);
			const duration = spring2
				? /** @type {Spring} */
					spring2._settlingDuration
				: toMs(
						getFunctionValue(
							setValue(params.duration, globals.defaults.duration),
							$el,
							i,
							parsedTargets,
							null,
						),
					);
			const delay = toMs(
				getFunctionValue(
					setValue(params.delay, globals.defaults.delay),
					$el,
					i,
					parsedTargets,
					null,
				),
			);
			const composite =
				/** @type {CompositeOperation} */
				setValue(params.composition, "replace");
			for (let name in params) {
				if (!isKey(name)) continue;
				const keyframes = {};
				const tweenParams = { iterations, direction, fill, easing, duration, delay, composite };
				const propertyValue = params[name];
				const individualTransformProperty = hasIndividualTransforms
					? validTransforms.includes(name)
						? name
						: shortTransforms.get(name)
					: false;
				const styleName = individualTransformProperty ? "transform" : name;
				if (!inlineStyles[styleName]) {
					inlineStyles[styleName] = elStyle[styleName];
				}
				let parsedPropertyValue;
				if (isObj(propertyValue)) {
					const tweenOptions =
						/** @type {WAAPITweenOptions} */
						propertyValue;
					const tweenOptionsEase = setValue(tweenOptions.ease, easing);
					const tweenOptionsSpring =
						/** @type {Spring} */
						tweenOptionsEase.ease && tweenOptionsEase;
					const to =
						/** @type {WAAPITweenOptions} */
						tweenOptions.to;
					const from =
						/** @type {WAAPITweenOptions} */
						tweenOptions.from;
					tweenParams.duration = tweenOptionsSpring
						? /** @type {Spring} */
							tweenOptionsSpring._settlingDuration
						: isUnd(tweenOptions.duration)
							? duration
							: toMs(getFunctionValue(tweenOptions.duration, $el, i, parsedTargets, null));
					tweenParams.delay = isUnd(tweenOptions.delay)
						? delay
						: toMs(getFunctionValue(tweenOptions.delay, $el, i, parsedTargets, null));
					tweenParams.composite =
						/** @type {CompositeOperation} */
						setValue(tweenOptions.composition, composite);
					tweenParams.easing = parseWAAPIEasing(tweenOptionsEase);
					parsedPropertyValue = parseIndividualTweenValue($el, name, from, to, i, parsedTargets);
					if (individualTransformProperty) {
						keyframes[`--${individualTransformProperty}`] = parsedPropertyValue;
						cachedTransforms[individualTransformProperty] = parsedPropertyValue;
					} else {
						keyframes[name] = parseIndividualTweenValue($el, name, from, to, i, parsedTargets);
					}
					addWAAPIAnimation(this, $el, name, keyframes, tweenParams);
					if (!isUnd(from)) {
						if (!individualTransformProperty) {
							elStyle[name] = keyframes[name][0];
						} else {
							const key = `--${individualTransformProperty}`;
							elStyle.setProperty(key, keyframes[key][0]);
						}
					}
				} else {
					parsedPropertyValue = isArr(propertyValue)
						? propertyValue.map((v) => normalizeTweenValue(name, v, $el, i, parsedTargets))
						: normalizeTweenValue(
								name,
								/** @type {any} */
								propertyValue,
								$el,
								i,
								parsedTargets,
							);
					if (individualTransformProperty) {
						keyframes[`--${individualTransformProperty}`] = parsedPropertyValue;
						cachedTransforms[individualTransformProperty] = parsedPropertyValue;
					} else {
						keyframes[name] = parsedPropertyValue;
					}
					addWAAPIAnimation(this, $el, name, keyframes, tweenParams);
				}
			}
			if (hasIndividualTransforms) {
				let transforms = emptyString;
				for (let t in cachedTransforms) {
					transforms += `${transformsFragmentStrings[t]}var(--${t})) `;
				}
				elStyle.transform = transforms;
			}
		});
		if (scroll) {
			this.autoplay.link(this);
		}
	},
});
/** @line 156 */
({
	method(t, s) {
		(xt.current && xt.current.register(this),
			ms(po) &&
				(oe && (v(CSS) || !Object.hasOwnProperty.call(CSS, "registerProperty"))
					? (po = !1)
					: (fs.forEach((d) => {
							let m = kt(d, "skew"),
								p = kt(d, "scale"),
								f = kt(d, "rotate"),
								g = kt(d, "translate"),
								T = f || m,
								b = T ? "<angle>" : p ? "<number>" : g ? "<length-percentage>" : "*";
							try {
								CSS.registerProperty({
									name: "--" + d,
									syntax: b,
									inherits: !1,
									initialValue: g ? "0px" : T ? "0deg" : p ? "1" : "0",
								});
							} catch {}
						}),
						(po = !0))));
		let i = de(t);
		i.length ||
			console.warn(
				"No target found. Make sure the element you're trying to animate is accessible before creating your animation.",
			);
		let r = C(s.autoplay, O.defaults.autoplay),
			o = r && r.link ? r : !1,
			n = s.alternate && s.alternate === !0,
			a = s.reversed && s.reversed === !0,
			l = C(s.loop, O.defaults.loop),
			c = l === !0 || l === 1 / 0 ? 1 / 0 : At(l) ? l + 1 : 1,
			h = n ? (a ? "alternate-reverse" : "alternate") : a ? "reverse" : "normal",
			u = "both";
		((this.targets = i),
			(this.animations = []),
			(this.controlAnimation = null),
			(this.onComplete = s.onComplete || O.defaults.onComplete),
			(this._duration = 0),
			(this.muteCallbacks = !1),
			(this.completed = !1),
			(this.paused = !r || o !== !1),
			(this.reversed = a),
			(this.persist = C(s.persist, O.defaults.persist)),
			(this.autoplay = r),
			(this._speed = C(s.playbackRate, O.defaults.playbackRate)),
			(this._resolve = V),
			(this._completed = 0),
			(this._inlineStyles = []),
			i.forEach((d, m) => {
				let p = d[Oe],
					f = Ja.some((L) => s.hasOwnProperty(L)),
					g = d.style,
					T = (this._inlineStyles[m] = {}),
					b = C(s.ease, O.defaults.ease),
					w = Vt(b, d, m, i, null),
					x = et(w) || bt(w) ? w : b,
					N = b.ease && b,
					X = $n(x),
					k = N ? N._settlingDuration : ht(Vt(C(s.duration, O.defaults.duration), d, m, i, null)),
					st = ht(Vt(C(s.delay, O.defaults.delay), d, m, i, null)),
					J = C(s.composition, "replace");
				for (let L in s) {
					if (!Xe(L)) continue;
					let Y = {},
						Z = {
							iterations: c,
							direction: h,
							fill: u,
							easing: X,
							duration: k,
							delay: st,
							composite: J,
						},
						G = s[L],
						P = f ? (fs.includes(L) ? L : Ss.get(L)) : !1,
						M = P ? "transform" : L;
					T[M] || (T[M] = g[M]);
					let ot;
					if (Ct(G)) {
						let nt = G,
							K = C(nt.ease, X),
							gt = K.ease && K,
							U = nt.to,
							yt = nt.from;
						if (
							((Z.duration = gt
								? gt._settlingDuration
								: v(nt.duration)
									? k
									: ht(Vt(nt.duration, d, m, i, null))),
							(Z.delay = v(nt.delay) ? st : ht(Vt(nt.delay, d, m, i, null))),
							(Z.composite = C(nt.composition, J)),
							(Z.easing = $n(K)),
							(ot = Vn(d, L, yt, U, m, i)),
							P ? ((Y[`--${P}`] = ot), (p[P] = ot)) : (Y[L] = Vn(d, L, yt, U, m, i)),
							lo(this, d, L, Y, Z),
							!v(yt))
						)
							if (!P) g[L] = Y[L][0];
							else {
								let y = `--${P}`;
								g.setProperty(y, Y[y][0]);
							}
					} else
						((ot = Nt(G) ? G.map((nt) => ai(L, nt, d, m, i)) : ai(L, G, d, m, i)),
							P ? ((Y[`--${P}`] = ot), (p[P] = ot)) : (Y[L] = ot),
							lo(this, d, L, Y, Z));
				}
				if (f) {
					let L = Te;
					for (let Y in p) L += `${Fo[Y]}var(--${Y})) `;
					g.transform = L;
				}
			}),
			o && this.autoplay.link(this));
	},
});
/** @line 165 */
(t) => {
	const isSkew = stringStartsWith(t, "skew");
	const isScale = stringStartsWith(t, "scale");
	const isRotate = stringStartsWith(t, "rotate");
	const isTranslate = stringStartsWith(t, "translate");
	const isAngle = isRotate || isSkew;
	const syntax = isAngle
		? "<angle>"
		: isScale
			? "<number>"
			: isTranslate
				? "<length-percentage>"
				: "*";
	try {
		CSS.registerProperty({
			name: "--" + t,
			syntax,
			inherits: false,
			initialValue: isTranslate ? "0px" : isAngle ? "0deg" : isScale ? "1" : "0",
		});
	} catch {}
};
/** @line 165 */
(d) => {
	let m = kt(d, "skew"),
		p = kt(d, "scale"),
		f = kt(d, "rotate"),
		g = kt(d, "translate"),
		T = f || m,
		b = T ? "<angle>" : p ? "<number>" : g ? "<length-percentage>" : "*";
	try {
		CSS.registerProperty({
			name: "--" + d,
			syntax: b,
			inherits: !1,
			initialValue: g ? "0px" : T ? "0deg" : p ? "1" : "0",
		});
	} catch {}
};
/** @line 165 */
(e) => {
	let t = O(e, "skew"),
		i = O(e, "scale"),
		s = O(e, "rotate"),
		r = O(e, "translate"),
		n = s || t;
	try {
		CSS.registerProperty({
			name: "--" + e,
			syntax: n ? "<angle>" : i ? "<number>" : r ? "<length-percentage>" : "*",
			inherits: !1,
			initialValue: r ? "0px" : n ? "0deg" : i ? "1" : "0",
		});
	} catch {}
};
/** @line 232 */
($el, i) => {
	const cachedTransforms = $el[transformsSymbol];
	const hasIndividualTransforms = validIndividualTransforms.some((t) => params.hasOwnProperty(t));
	const elStyle = $el.style;
	const inlineStyles = (this._inlineStyles[i] = {});
	const easeToParse = setValue(params.ease, globals.defaults.ease);
	const easeFunctionResult = getFunctionValue(easeToParse, $el, i, parsedTargets, null);
	const keyEasing =
		isFnc(easeFunctionResult) || isStr(easeFunctionResult) ? easeFunctionResult : easeToParse;
	const spring2 =
		/** @type {Spring} */
		easeToParse.ease && easeToParse;
	const easing = parseWAAPIEasing(keyEasing);
	const duration = spring2
		? /** @type {Spring} */
			spring2._settlingDuration
		: toMs(
				getFunctionValue(
					setValue(params.duration, globals.defaults.duration),
					$el,
					i,
					parsedTargets,
					null,
				),
			);
	const delay = toMs(
		getFunctionValue(setValue(params.delay, globals.defaults.delay), $el, i, parsedTargets, null),
	);
	const composite =
		/** @type {CompositeOperation} */
		setValue(params.composition, "replace");
	for (let name in params) {
		if (!isKey(name)) continue;
		const keyframes = {};
		const tweenParams = { iterations, direction, fill, easing, duration, delay, composite };
		const propertyValue = params[name];
		const individualTransformProperty = hasIndividualTransforms
			? validTransforms.includes(name)
				? name
				: shortTransforms.get(name)
			: false;
		const styleName = individualTransformProperty ? "transform" : name;
		if (!inlineStyles[styleName]) {
			inlineStyles[styleName] = elStyle[styleName];
		}
		let parsedPropertyValue;
		if (isObj(propertyValue)) {
			const tweenOptions =
				/** @type {WAAPITweenOptions} */
				propertyValue;
			const tweenOptionsEase = setValue(tweenOptions.ease, easing);
			const tweenOptionsSpring =
				/** @type {Spring} */
				tweenOptionsEase.ease && tweenOptionsEase;
			const to =
				/** @type {WAAPITweenOptions} */
				tweenOptions.to;
			const from =
				/** @type {WAAPITweenOptions} */
				tweenOptions.from;
			tweenParams.duration = tweenOptionsSpring
				? /** @type {Spring} */
					tweenOptionsSpring._settlingDuration
				: isUnd(tweenOptions.duration)
					? duration
					: toMs(getFunctionValue(tweenOptions.duration, $el, i, parsedTargets, null));
			tweenParams.delay = isUnd(tweenOptions.delay)
				? delay
				: toMs(getFunctionValue(tweenOptions.delay, $el, i, parsedTargets, null));
			tweenParams.composite =
				/** @type {CompositeOperation} */
				setValue(tweenOptions.composition, composite);
			tweenParams.easing = parseWAAPIEasing(tweenOptionsEase);
			parsedPropertyValue = parseIndividualTweenValue($el, name, from, to, i, parsedTargets);
			if (individualTransformProperty) {
				keyframes[`--${individualTransformProperty}`] = parsedPropertyValue;
				cachedTransforms[individualTransformProperty] = parsedPropertyValue;
			} else {
				keyframes[name] = parseIndividualTweenValue($el, name, from, to, i, parsedTargets);
			}
			addWAAPIAnimation(this, $el, name, keyframes, tweenParams);
			if (!isUnd(from)) {
				if (!individualTransformProperty) {
					elStyle[name] = keyframes[name][0];
				} else {
					const key = `--${individualTransformProperty}`;
					elStyle.setProperty(key, keyframes[key][0]);
				}
			}
		} else {
			parsedPropertyValue = isArr(propertyValue)
				? propertyValue.map((v) => normalizeTweenValue(name, v, $el, i, parsedTargets))
				: normalizeTweenValue(
						name,
						/** @type {any} */
						propertyValue,
						$el,
						i,
						parsedTargets,
					);
			if (individualTransformProperty) {
				keyframes[`--${individualTransformProperty}`] = parsedPropertyValue;
				cachedTransforms[individualTransformProperty] = parsedPropertyValue;
			} else {
				keyframes[name] = parsedPropertyValue;
			}
			addWAAPIAnimation(this, $el, name, keyframes, tweenParams);
		}
	}
	if (hasIndividualTransforms) {
		let transforms = emptyString;
		for (let t in cachedTransforms) {
			transforms += `${transformsFragmentStrings[t]}var(--${t})) `;
		}
		elStyle.transform = transforms;
	}
};
/** @line 232 */
(d, m) => {
	let p = d[Oe],
		f = Ja.some((L) => s.hasOwnProperty(L)),
		g = d.style,
		T = (this._inlineStyles[m] = {}),
		b = C(s.ease, O.defaults.ease),
		w = Vt(b, d, m, i, null),
		x = et(w) || bt(w) ? w : b,
		N = b.ease && b,
		X = $n(x),
		k = N ? N._settlingDuration : ht(Vt(C(s.duration, O.defaults.duration), d, m, i, null)),
		st = ht(Vt(C(s.delay, O.defaults.delay), d, m, i, null)),
		J = C(s.composition, "replace");
	for (let L in s) {
		if (!Xe(L)) continue;
		let Y = {},
			Z = { iterations: c, direction: h, fill: u, easing: X, duration: k, delay: st, composite: J },
			G = s[L],
			P = f ? (fs.includes(L) ? L : Ss.get(L)) : !1,
			M = P ? "transform" : L;
		T[M] || (T[M] = g[M]);
		let ot;
		if (Ct(G)) {
			let nt = G,
				K = C(nt.ease, X),
				gt = K.ease && K,
				U = nt.to,
				yt = nt.from;
			if (
				((Z.duration = gt
					? gt._settlingDuration
					: v(nt.duration)
						? k
						: ht(Vt(nt.duration, d, m, i, null))),
				(Z.delay = v(nt.delay) ? st : ht(Vt(nt.delay, d, m, i, null))),
				(Z.composite = C(nt.composition, J)),
				(Z.easing = $n(K)),
				(ot = Vn(d, L, yt, U, m, i)),
				P ? ((Y[`--${P}`] = ot), (p[P] = ot)) : (Y[L] = Vn(d, L, yt, U, m, i)),
				lo(this, d, L, Y, Z),
				!v(yt))
			)
				if (!P) g[L] = Y[L][0];
				else {
					let y = `--${P}`;
					g.setProperty(y, Y[y][0]);
				}
		} else
			((ot = Nt(G) ? G.map((nt) => ai(L, nt, d, m, i)) : ai(L, G, d, m, i)),
				P ? ((Y[`--${P}`] = ot), (p[P] = ot)) : (Y[L] = ot),
				lo(this, d, L, Y, Z));
	}
	if (f) {
		let L = Te;
		for (let Y in p) L += `${Fo[Y]}var(--${Y})) `;
		g.transform = L;
	}
};
/** @line 336 */
({
	method(callback) {
		try {
			const cb = isStr(callback) ? (a) => a[callback]() : callback;
			this.animations.forEach(cb);
		} catch {}
		return this;
	},
});
/** @line 356 */
({
	method() {
		const controlAnimation = this.controlAnimation;
		if (this.completed)
			return controlAnimation && controlAnimation.playbackRate < 0 ? 0 : this.duration;
		return controlAnimation ? fromMs(+controlAnimation.currentTime) : 0;
	},
});
/** @line 356 */
({
	method() {
		let t = this.controlAnimation;
		return this.completed
			? t && t.playbackRate < 0
				? 0
				: this.duration
			: t
				? ct(+t.currentTime)
				: 0;
	},
});
/** @line 362 */
({
	method(time) {
		const t = toMs(time);
		const mutedBoundary = !this.persist && this.muteCallbacks && (t <= 0 || t >= this._duration);
		this.forEach((anim) => {
			if (mutedBoundary) {
				anim.pause();
			} else if (!this.persist && (t >= this._duration || (anim.playbackRate < 0 && t <= 0))) {
				anim.play();
			}
			anim.currentTime = t;
			if (mutedBoundary) {
				if (anim.playbackRate < 0 ? t <= 0 : t >= this._duration) {
					this.completed = this.paused = true;
				} else if (!this.paused) {
					anim.play();
					anim.currentTime = t;
				}
			}
		});
	},
});
/** @line 362 */
({
	method(t) {
		let s = ht(t),
			i = !this.persist && this.muteCallbacks && (s <= 0 || s >= this._duration);
		this.forEach((r) => {
			(i
				? r.pause()
				: !this.persist && (s >= this._duration || (r.playbackRate < 0 && s <= 0)) && r.play(),
				(r.currentTime = s),
				i &&
					((r.playbackRate < 0 ? s <= 0 : s >= this._duration)
						? (this.completed = this.paused = !0)
						: this.paused || (r.play(), (r.currentTime = s))));
		});
	},
});
/** @line 365 */
(anim) => {
	if (mutedBoundary) {
		anim.pause();
	} else if (!this.persist && (t >= this._duration || (anim.playbackRate < 0 && t <= 0))) {
		anim.play();
	}
	anim.currentTime = t;
	if (mutedBoundary) {
		if (anim.playbackRate < 0 ? t <= 0 : t >= this._duration) {
			this.completed = this.paused = true;
		} else if (!this.paused) {
			anim.play();
			anim.currentTime = t;
		}
	}
};
/** @line 365 */
(r) => {
	(i
		? r.pause()
		: !this.persist && (s >= this._duration || (r.playbackRate < 0 && s <= 0)) && r.play(),
		(r.currentTime = s),
		i &&
			((r.playbackRate < 0 ? s <= 0 : s >= this._duration)
				? (this.completed = this.paused = !0)
				: this.paused || (r.play(), (r.currentTime = s))));
};
/** @line 429 */
({
	method(time, muteCallbacks = false) {
		this.muteCallbacks = muteCallbacks;
		if (time < this.duration) this.completed = false;
		this.currentTime = time;
		this.muteCallbacks = false;
		if (this.paused) this.pause();
		return this;
	},
});
/** @line 429 */
({
	method(t, s = !1) {
		return (
			(this.muteCallbacks = s),
			t < this.duration && (this.completed = !1),
			(this.currentTime = t),
			(this.muteCallbacks = !1),
			this.paused && this.pause(),
			this
		);
	},
});
/** @line 458 */
({
	method() {
		this.cancel().targets.forEach(($el, i) => {
			const targetStyle = $el.style;
			const targetInlineStyles = this._inlineStyles[i];
			for (let name in targetInlineStyles) {
				const originalInlinedValue = targetInlineStyles[name];
				if (isUnd(originalInlinedValue) || originalInlinedValue === emptyString) {
					targetStyle.removeProperty(toLowerCase(name));
				} else {
					$el.style[name] = originalInlinedValue;
				}
			}
			if ($el.getAttribute("style") === emptyString) $el.removeAttribute("style");
		});
		return this;
	},
});
/** @line 458 */
({
	method() {
		return (
			this.cancel().targets.forEach((t, s) => {
				let i = t.style,
					r = this._inlineStyles[s];
				for (let o in r) {
					let n = r[o];
					v(n) || n === Te ? i.removeProperty(ws(o)) : (t.style[o] = n);
				}
				t.getAttribute("style") === Te && t.removeAttribute("style");
			}),
			this
		);
	},
});
/** @line 464 */
($el, i) => {
	const targetStyle = $el.style;
	const targetInlineStyles = this._inlineStyles[i];
	for (let name in targetInlineStyles) {
		const originalInlinedValue = targetInlineStyles[name];
		if (isUnd(originalInlinedValue) || originalInlinedValue === emptyString) {
			targetStyle.removeProperty(toLowerCase(name));
		} else {
			$el.style[name] = originalInlinedValue;
		}
	}
	if ($el.getAttribute("style") === emptyString) $el.removeAttribute("style");
};
/** @line 464 */
(t, s) => {
	let i = t.style,
		r = this._inlineStyles[s];
	for (let o in r) {
		let n = r[o];
		v(n) || n === Te ? i.removeProperty(ws(o)) : (t.style[o] = n);
	}
	t.getAttribute("style") === Te && t.removeAttribute("style");
};
