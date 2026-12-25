// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package react-hook-form
 * @version 7.94.0
 * @source https://unpkg.com/react-hook-form@7.94.0/dist/index.esm.mjs
 * @license MIT
 */
/** @line 17 */
(event) =>
	isObject(event) && event.target
		? isCheckBoxInput(event.target)
			? event.target.checked
			: isFileInput(event.target)
				? event.target.files
				: event.target.value
		: event;
/** @line 28 */
(function getNullAncestorValue(control, name) {
	const segments = stringToPath(name);
	let formValues = control._formValues;
	let defaultValues = control._defaultValues;
	for (let i = 0; i < segments.length - 1; i++) {
		const key = segments[i];
		formValues = formValues == null ? formValues : formValues[key];
		defaultValues = defaultValues == null ? defaultValues : defaultValues[key];
		if (formValues === null || defaultValues === null) {
			return null;
		}
	}
	return void 0;
});
/** @line 28 */
(function zs(e, r) {
	let t = ke(r),
		s = e._formValues,
		i = e._defaultValues;
	for (let o = 0; o < t.length - 1; o++) {
		let l = t[o];
		if (((s = s == null ? s : s[l]), (i = i == null ? i : i[l]), s === null || i === null))
			return null;
	}
});
/** @line 49 */
(names, name) =>
	name
		.split(".")
		.some((part, index, arr) => !isNaN(Number(part)) && names.has(arr.slice(0, index).join(".")));
/** @line 59 */
(function cloneObject(data) {
	if (data === null || typeof data !== "object") {
		return data;
	}
	if (data instanceof Date) {
		return new Date(data);
	}
	if (isWeb && ((typeof Blob !== "undefined" && data instanceof Blob) || isFileList(data))) {
		return data;
	}
	const isArray = Array.isArray(data);
	const prototype = Object.getPrototypeOf(data);
	if (!isArray && prototype && prototype.constructor !== Object) {
		return data;
	}
	const copy = isArray ? new Array(data.length) : Object.create(prototype);
	for (const key of Object.keys(data)) {
		copy[key] = cloneObject(data[key]);
	}
	return copy;
});
/** @line 59 */
(function N(e) {
	if (e === null || typeof e != "object") return e;
	if (e instanceof Date) return new Date(e);
	if (jt && ((typeof Blob < "u" && e instanceof Blob) || it(e))) return e;
	let r = Array.isArray(e),
		t = Object.getPrototypeOf(e);
	if (!r && t && t.constructor !== Object) return e;
	let s = r ? new Array(e.length) : Object.create(t);
	for (let i of Object.keys(e)) s[i] = N(e[i]);
	return s;
});
/** @line 59 */
(function k(e) {
	if (null === e || "object" != typeof e) return e;
	if (e instanceof Date) return new Date(e);
	if (F && (("u" > typeof Blob && e instanceof Blob) || x(e))) return e;
	let t = Array.isArray(e),
		r = Object.getPrototypeOf(e);
	if (!t && r && r.constructor !== Object) return e;
	let a = t ? Array(e.length) : Object.create(r);
	for (let t of Object.keys(e)) a[t] = k(e[t]);
	return a;
});
/** @line 125 */
(object, path, defaultValue) => {
	if (!path || !isObject(object)) {
		return defaultValue;
	}
	const paths = isKey(path) ? [path] : stringToPath(path);
	if (paths.some((key) => PROTOTYPE_KEYWORDS.includes(key))) {
		return defaultValue;
	}
	const result = paths.reduce((result2, key) => {
		return isNullOrUndefined(result2) ? void 0 : result2[key];
	}, object);
	return isUndefined(result) || result === object
		? isUndefined(object[path])
			? defaultValue
			: object[path]
		: result;
};
/** @line 125 */
(e, r, t) => {
	if (!r || !z(e)) return t;
	let s = je(r) ? [r] : ke(r);
	if (s.some((o) => Bt.includes(o))) return t;
	let i = s.reduce((o, l) => (se(o) ? void 0 : o[l]), e);
	return O(i) || i === e ? (O(e[r]) ? t : e[r]) : i;
};
/** @line 125 */
(e, t, r) => {
	if (!t || !b(e)) return r;
	let a = L.test(t) ? [t] : A(t);
	if (a.some((e) => M.includes(e))) return r;
	let s = a.reduce((e, t) => (v(e) ? void 0 : e[t]), e);
	return $(s) || s === e ? ($(e[t]) ? r : e[t]) : s;
};
/** @line 149 */
(object, path, value) => {
	let index = -1;
	const tempPath = isKey(path) ? [path] : stringToPath(path);
	const length = tempPath.length;
	const lastIndex = length - 1;
	while (++index < length) {
		const key = tempPath[index];
		let newValue = value;
		if (index !== lastIndex) {
			const objValue = object[key];
			newValue =
				isObject(objValue) || Array.isArray(objValue)
					? objValue
					: !isNaN(+tempPath[index + 1])
						? []
						: {};
		}
		if (PROTOTYPE_KEYWORDS.includes(key)) {
			return;
		}
		object[key] = newValue;
		object = object[key];
	}
};
/** @line 149 */
(e, r, t) => {
	let s = -1,
		i = je(r) ? [r] : ke(r),
		o = i.length,
		l = o - 1;
	for (; ++s < o;) {
		let b = i[s],
			d = t;
		if (s !== l) {
			let y = e[b];
			d = z(y) || Array.isArray(y) ? y : isNaN(+i[s + 1]) ? {} : [];
		}
		if (Bt.includes(b)) return;
		((e[b] = d), (e = e[b]));
	}
};
/** @line 149 */
(e, t, r) => {
	let a = -1,
		s = L.test(t) ? [t] : A(t),
		l = s.length,
		i = l - 1;
	for (; ++a < l;) {
		let t = s[a],
			l = r;
		if (a !== i) {
			let r = e[t];
			l = b(r) || Array.isArray(r) ? r : isNaN(+s[a + 1]) ? {} : [];
		}
		if (M.includes(t)) return;
		((e[t] = l), (e = e[t]));
	}
};
/** @line 185 */
(formState, control, localProxyFormState, isRoot = true) => {
	const result = {};
	for (const key in formState) {
		Object.defineProperty(result, key, {
			get: () => {
				const _key = key;
				if (control._proxyFormState[_key] !== VALIDATION_MODE.all) {
					control._proxyFormState[_key] = !isRoot || VALIDATION_MODE.all;
				}
				localProxyFormState && (localProxyFormState[_key] = true);
				return formState[_key];
			},
		});
	}
	return result;
};
/** @line 185 */
(e, r, t, s = !0) => {
	let i = {};
	for (let o in e)
		Object.defineProperty(i, o, {
			get: () => {
				let l = o;
				return (
					r._proxyFormState[l] !== he.all && (r._proxyFormState[l] = !s || he.all),
					t && (t[l] = !0),
					e[l]
				);
			},
		});
	return i;
};
/** @line 185 */
(e, t, r, a = !0) => {
	let s = {};
	for (let l in e)
		Object.defineProperty(s, l, {
			get: () => (
				"all" !== t._proxyFormState[l] && (t._proxyFormState[l] = !a || "all"),
				r && (r[l] = !0),
				e[l]
			),
		});
	return s;
};
/** @line 189 */
() => {
	const _key = key;
	if (control._proxyFormState[_key] !== VALIDATION_MODE.all) {
		control._proxyFormState[_key] = !isRoot || VALIDATION_MODE.all;
	}
	localProxyFormState && (localProxyFormState[_key] = true);
	return formState[_key];
};
/** @line 189 */
() => {
	let l = o;
	return (
		r._proxyFormState[l] !== he.all && (r._proxyFormState[l] = !s || he.all), t && (t[l] = !0), e[l]
	);
};
/** @line 215 */
(function deepEqual(
	object1,
	object2,
	isErrorObject = false,
	visited = /* @__PURE__ */ new WeakMap(),
) {
	if (object1 === object2) {
		return true;
	}
	if (isPrimitive(object1) || isPrimitive(object2)) {
		return Object.is(object1, object2);
	}
	if (isDateObject(object1) && isDateObject(object2)) {
		return Object.is(object1.getTime(), object2.getTime());
	}
	if (Array.isArray(object1) && Array.isArray(object2) && object1.length !== object2.length) {
		return false;
	}
	const keys1 = Object.keys(object1);
	const keys2 = Object.keys(object2);
	if (keys1.length !== keys2.length) {
		return false;
	}
	if (
		isEmptyObjectWithCustomPrototype(object1, keys1) ||
		isEmptyObjectWithCustomPrototype(object2, keys2)
	) {
		return Object.is(object1, object2);
	}
	if (!keys1.length && Array.isArray(object1) !== Array.isArray(object2)) {
		return false;
	}
	const visitedPairs = visited.get(object1);
	if (visitedPairs && visitedPairs.has(object2)) {
		return true;
	}
	if (visitedPairs) {
		visitedPairs.add(object2);
	} else {
		const ws = /* @__PURE__ */ new WeakSet();
		ws.add(object2);
		visited.set(object1, ws);
	}
	for (const key of keys1) {
		const val1 = object1[key];
		if (!Object.prototype.hasOwnProperty.call(object2, key)) {
			return false;
		}
		if (!isErrorObject || key !== "ref") {
			const val2 = object2[key];
			if (
				(isDateObject(val1) && isDateObject(val2)) ||
				((isObject(val1) || Array.isArray(val1)) && (isObject(val2) || Array.isArray(val2)))
					? !deepEqual(val1, val2, isErrorObject, visited)
					: !Object.is(val1, val2)
			) {
				return false;
			}
		}
	}
	return true;
});
/** @line 215 */
(function ue(e, r, t = !1, s = new WeakMap()) {
	if (e === r) return !0;
	if (Nt(e) || Nt(r)) return Object.is(e, r);
	if (Fe(e) && Fe(r)) return Object.is(e.getTime(), r.getTime());
	if (Array.isArray(e) && Array.isArray(r) && e.length !== r.length) return !1;
	let i = Object.keys(e),
		o = Object.keys(r);
	if (i.length !== o.length) return !1;
	if (Fr(e, i) || Fr(r, o)) return Object.is(e, r);
	if (!i.length && Array.isArray(e) !== Array.isArray(r)) return !1;
	let l = s.get(e);
	if (l && l.has(r)) return !0;
	if (l) l.add(r);
	else {
		let b = new WeakSet();
		(b.add(r), s.set(e, b));
	}
	for (let b of i) {
		let d = e[b];
		if (!Object.prototype.hasOwnProperty.call(r, b)) return !1;
		if (!t || b !== "ref") {
			let y = r[b];
			if (
				(Fe(d) && Fe(y)) || ((z(d) || Array.isArray(d)) && (z(y) || Array.isArray(y)))
					? !ue(d, y, t, s)
					: !Object.is(d, y)
			)
				return !1;
		}
	}
	return !0;
});
/** @line 215 */
(function J(e, t, r = !1, a = new WeakMap()) {
	if (e === t) return !0;
	if (z(e) || z(t)) return Object.is(e, t);
	if (h(e) && h(t)) return Object.is(e.getTime(), t.getTime());
	if (Array.isArray(e) && Array.isArray(t) && e.length !== t.length) return !1;
	let s = Object.keys(e),
		l = Object.keys(t);
	if (s.length !== l.length) return !1;
	if (G(e, s) || G(t, l)) return Object.is(e, t);
	if (!s.length && Array.isArray(e) !== Array.isArray(t)) return !1;
	let i = a.get(e);
	if (i && i.has(t)) return !0;
	if (i) i.add(t);
	else {
		let r = new WeakSet();
		(r.add(t), a.set(e, r));
	}
	for (let l of s) {
		let s = e[l];
		if (!Object.prototype.hasOwnProperty.call(t, l)) return !1;
		if (!r || "ref" !== l) {
			let e = t[l];
			if (
				(h(s) && h(e)) || ((b(s) || Array.isArray(s)) && (b(e) || Array.isArray(e)))
					? !J(s, e, r, a)
					: !Object.is(s, e)
			)
				return !1;
		}
	}
	return !0;
});
/** @line 274 */
(function useResyncOnReconnect(getInitialValue, clone = cloneObject) {
	const _connected = import_react.default.useRef(false);
	const _initialized = import_react.default.useRef(false);
	const _prevValue = import_react.default.useRef(void 0);
	const _renderCount = import_react.default.useRef(0);
	_renderCount.current++;
	if (!_initialized.current && getInitialValue) {
		_initialized.current = true;
		_prevValue.current = clone(getInitialValue());
	}
	const resyncIfNeeded = import_react.default.useCallback((enabled, getCurrentValue, setValue) => {
		if (enabled && (_connected.current || (_initialized.current && _renderCount.current > 1))) {
			const currentValue = getCurrentValue();
			if (!deepEqual(_prevValue.current, currentValue)) {
				setValue(currentValue);
			}
		}
		_connected.current = true;
	}, []);
	const snapshot = import_react.default.useCallback(
		(enabled, getCurrentValue) => {
			if (enabled) {
				_prevValue.current = clone(getCurrentValue());
			}
		},
		[clone],
	);
	return { resyncIfNeeded, snapshot };
});
/** @line 274 */
(function ut(e, r = N) {
	let t = v.default.useRef(!1),
		s = v.default.useRef(!1),
		i = v.default.useRef(void 0),
		o = v.default.useRef(0);
	(o.current++, !s.current && e && ((s.current = !0), (i.current = r(e()))));
	let l = v.default.useCallback((d, y, T) => {
			if (d && (t.current || (s.current && o.current > 1))) {
				let S = y();
				ue(i.current, S) || T(S);
			}
			t.current = !0;
		}, []),
		b = v.default.useCallback(
			(d, y) => {
				d && (i.current = r(y()));
			},
			[r],
		);
	return { resyncIfNeeded: l, snapshot: b };
});
/** @line 274 */
(function K(e, t = k) {
	let r = y.default.useRef(!1),
		a = y.default.useRef(!1),
		s = y.default.useRef(void 0),
		l = y.default.useRef(0);
	return (
		l.current++,
		!a.current && e && ((a.current = !0), (s.current = t(e()))),
		{
			resyncIfNeeded: y.default.useCallback((e, t, i) => {
				if (e && (r.current || (a.current && l.current > 1))) {
					let e = t();
					J(s.current, e) || i(e);
				}
				r.current = !0;
			}, []),
			snapshot: y.default.useCallback(
				(e, r) => {
					e && (s.current = t(r()));
				},
				[t],
			),
		}
	);
});
/** @line 284 */
(enabled, getCurrentValue, setValue) => {
	if (enabled && (_connected.current || (_initialized.current && _renderCount.current > 1))) {
		const currentValue = getCurrentValue();
		if (!deepEqual(_prevValue.current, currentValue)) {
			setValue(currentValue);
		}
	}
	_connected.current = true;
};
/** @line 284 */
(d, y, T) => {
	if (d && (t.current || (s.current && o.current > 1))) {
		let S = y();
		ue(i.current, S) || T(S);
	}
	t.current = !0;
};
/** @line 314 */
(function useFormState(props) {
	const formControl = useFormControlContext();
	const { control = formControl, disabled, name, exact } = props || {};
	const getCurrentFormState = () => ({
		...control._formState,
		defaultValues: control._defaultValues,
	});
	const [formState, updateFormState] = import_react.default.useState(getCurrentFormState);
	const _localProxyFormState = import_react.default.useRef({
		isDirty: false,
		isLoading: false,
		dirtyFields: false,
		touchedFields: false,
		validatingFields: false,
		isValidating: false,
		isValid: false,
		errors: false,
	});
	const { resyncIfNeeded, snapshot } = useResyncOnReconnect(getCurrentFormState, cloneFormState);
	useIsomorphicLayoutEffect(() => {
		resyncIfNeeded(!disabled, getCurrentFormState, updateFormState);
		const unsubscribe = control._subscribe({
			name,
			formState: _localProxyFormState.current,
			exact,
			callback: (formState2) => {
				!disabled &&
					updateFormState({
						...control._formState,
						...formState2,
						defaultValues: control._defaultValues,
					});
			},
		});
		return () => {
			unsubscribe();
			snapshot(!disabled, getCurrentFormState);
		};
	}, [control, name, disabled, exact, resyncIfNeeded, snapshot]);
	import_react.default.useEffect(() => {
		_localProxyFormState.current.isValid && control._setValid(true);
	}, [control]);
	return import_react.default.useMemo(
		() => getProxyFormState(formState, control, _localProxyFormState.current, false),
		[formState, control],
	);
});
/** @line 314 */
(function at(e) {
	let r = Be(),
		{ control: t = r, disabled: s, name: i, exact: o } = e || {},
		l = () => ({ ...t._formState, defaultValues: t._defaultValues }),
		[b, d] = v.default.useState(l),
		y = v.default.useRef({
			isDirty: !1,
			isLoading: !1,
			dirtyFields: !1,
			touchedFields: !1,
			validatingFields: !1,
			isValidating: !1,
			isValid: !1,
			errors: !1,
		}),
		{ resyncIfNeeded: T, snapshot: S } = ut(l, jr);
	return (
		ot(() => {
			T(!s, l, d);
			let P = t._subscribe({
				name: i,
				formState: y.current,
				exact: o,
				callback: (K) => {
					!s && d({ ...t._formState, ...K, defaultValues: t._defaultValues });
				},
			});
			return () => {
				(P(), S(!s, l));
			};
		}, [t, i, s, o, T, S]),
		v.default.useEffect(() => {
			y.current.isValid && t._setValid(!0);
		}, [t]),
		v.default.useMemo(() => $r(b, t, y.current, !1), [b, t])
	);
});
/** @line 314 */
(function Q(e) {
	let t = y.default.useContext(B),
		{ control: r = t, disabled: a, name: s, exact: l } = e || {},
		i = () => ({ ...r._formState, defaultValues: r._defaultValues }),
		[n, u] = y.default.useState(i),
		o = y.default.useRef({
			isDirty: !1,
			isLoading: !1,
			dirtyFields: !1,
			touchedFields: !1,
			validatingFields: !1,
			isValidating: !1,
			isValid: !1,
			errors: !1,
		}),
		{ resyncIfNeeded: f, snapshot: d } = K(i, Y);
	return (
		q(() => {
			f(!a, i, u);
			let e = r._subscribe({
				name: s,
				formState: o.current,
				exact: l,
				callback: (e) => {
					a || u({ ...r._formState, ...e, defaultValues: r._defaultValues });
				},
			});
			return () => {
				(e(), d(!a, i));
			};
		}, [r, s, a, l, f, d]),
		y.default.useEffect(() => {
			o.current.isValid && r._setValid(!0);
		}, [r]),
		y.default.useMemo(() => W(n, r, o.current, !1), [n, r])
	);
});
/** @line 333 */
() => {
	resyncIfNeeded(!disabled, getCurrentFormState, updateFormState);
	const unsubscribe = control._subscribe({
		name,
		formState: _localProxyFormState.current,
		exact,
		callback: (formState2) => {
			!disabled &&
				updateFormState({
					...control._formState,
					...formState2,
					defaultValues: control._defaultValues,
				});
		},
	});
	return () => {
		unsubscribe();
		snapshot(!disabled, getCurrentFormState);
	};
};
/** @line 333 */
() => {
	T(!s, l, d);
	let P = t._subscribe({
		name: i,
		formState: y.current,
		exact: o,
		callback: (K) => {
			!s && d({ ...t._formState, ...K, defaultValues: t._defaultValues });
		},
	});
	return () => {
		(P(), S(!s, l));
	};
};
/** @line 333 */
() => {
	f(!a, i, u);
	let e = r._subscribe({
		name: s,
		formState: o.current,
		exact: l,
		callback: (e) => {
			a || u({ ...r._formState, ...e, defaultValues: r._defaultValues });
		},
	});
	return () => {
		(e(), d(!a, i));
	};
};
/** @line 361 */
(names, _names, formValues, isGlobal, defaultValue) => {
	if (isString(names)) {
		isGlobal && _names.watch.add(names);
		return get(formValues, names, defaultValue);
	}
	if (Array.isArray(names)) {
		return names.map(
			(fieldName) => (
				isGlobal && _names.watch.add(fieldName),
				get(formValues, fieldName, get(defaultValue, fieldName))
			),
		);
	}
	isGlobal && (_names.watchAll = true);
	return formValues;
};
/** @line 361 */
(e, r, t, s, i) =>
	ie(e)
		? (s && r.watch.add(e), h(t, e, i))
		: Array.isArray(e)
			? e.map((o) => (s && r.watch.add(o), h(t, o, h(i, o))))
			: (s && (r.watchAll = !0), t);
/** @line 386 */
(function useWatch(props) {
	const formControl = useFormControlContext();
	const { control = formControl, name, defaultValue, disabled, exact, compute } = props || {};
	const _defaultValue = import_react.default.useRef(defaultValue);
	const _compute = import_react.default.useRef(compute);
	const _prevControl = import_react.default.useRef(control);
	const _prevName = import_react.default.useRef(name);
	_compute.current = compute;
	const getInitialOutput = () => {
		const defaultValue2 = control._getWatch(name, _defaultValue.current);
		return _compute.current ? _compute.current(defaultValue2) : defaultValue2;
	};
	const [value, updateValue] = import_react.default.useState(getInitialOutput);
	const _computeFormValues = import_react.default.useRef(value);
	const getCurrentOutput = import_react.default.useCallback(
		(values) => {
			const formValues = generateWatchOutput(
				name,
				control._names,
				values || control._formValues,
				false,
				_defaultValue.current,
			);
			return _compute.current ? _compute.current(formValues) : formValues;
		},
		[control._formValues, control._names, name],
	);
	const refreshValue = import_react.default.useCallback(
		(values) => {
			if (!disabled) {
				const formValues = generateWatchOutput(
					name,
					control._names,
					values || control._formValues,
					false,
					_defaultValue.current,
				);
				if (_compute.current) {
					const computedFormValues = _compute.current(formValues);
					if (!deepEqual(computedFormValues, _computeFormValues.current)) {
						updateValue(() => computedFormValues);
						_computeFormValues.current = computedFormValues;
					}
				} else {
					updateValue(() => formValues);
					_computeFormValues.current = formValues;
				}
			}
		},
		[control._formValues, control._names, disabled, name],
	);
	const { resyncIfNeeded, snapshot } = useResyncOnReconnect(getInitialOutput);
	const _refreshValue = import_react.default.useRef(refreshValue);
	_refreshValue.current = refreshValue;
	const _getCurrentOutput = import_react.default.useRef(getCurrentOutput);
	_getCurrentOutput.current = getCurrentOutput;
	useIsomorphicLayoutEffect(() => {
		if (_prevControl.current !== control || !deepEqual(_prevName.current, name)) {
			_prevControl.current = control;
			_prevName.current = name;
			_refreshValue.current();
		} else {
			resyncIfNeeded(
				!disabled,
				() => _getCurrentOutput.current(),
				(currentValue) => {
					const nextValue = cloneObject(currentValue);
					updateValue(() => nextValue);
					_computeFormValues.current = nextValue;
				},
			);
		}
		const unsubscribe = control._subscribe({
			name,
			formState: {
				values: true,
			},
			exact,
			callback: (formState) => {
				_refreshValue.current(formState.values);
			},
		});
		return () => {
			unsubscribe();
			snapshot(!disabled, () =>
				_compute.current ? _computeFormValues.current : _getCurrentOutput.current(),
			);
		};
	}, [control, exact, name, disabled, resyncIfNeeded, snapshot]);
	import_react.default.useEffect(() => control._removeUnmounted());
	const controlChanged = _prevControl.current !== control;
	const prevName = _prevName.current;
	const nameChanged = import_react.default.useMemo(
		() => !controlChanged && !deepEqual(prevName, name),
		[controlChanged, name, prevName],
	);
	if (controlChanged || nameChanged) {
		_defaultValue.current = defaultValue;
	}
	const shouldReturnImmediate = !disabled && (controlChanged || nameChanged);
	return shouldReturnImmediate ? getCurrentOutput() : value;
});
/** @line 386 */
(function Wt(e) {
	let r = Be(),
		{ control: t = r, name: s, defaultValue: i, disabled: o, exact: l, compute: b } = e || {},
		d = v.default.useRef(i),
		y = v.default.useRef(b),
		T = v.default.useRef(t),
		S = v.default.useRef(s);
	y.current = b;
	let P = () => {
			let Q = t._getWatch(s, d.current);
			return y.current ? y.current(Q) : Q;
		},
		[K, Y] = v.default.useState(P),
		j = v.default.useRef(K),
		U = v.default.useCallback(
			(Q) => {
				let W = Mt(s, t._names, Q || t._formValues, !1, d.current);
				return y.current ? y.current(W) : W;
			},
			[t._formValues, t._names, s],
		),
		M = v.default.useCallback(
			(Q) => {
				if (!o) {
					let W = Mt(s, t._names, Q || t._formValues, !1, d.current);
					if (y.current) {
						let B = y.current(W);
						ue(B, j.current) || (Y(() => B), (j.current = B));
					} else (Y(() => W), (j.current = W));
				}
			},
			[t._formValues, t._names, o, s],
		),
		{ resyncIfNeeded: G, snapshot: V } = ut(P),
		k = v.default.useRef(M);
	k.current = M;
	let ee = v.default.useRef(U);
	((ee.current = U),
		ot(() => {
			T.current !== t || !ue(S.current, s)
				? ((T.current = t), (S.current = s), k.current())
				: G(
						!o,
						() => ee.current(),
						(W) => {
							let B = N(W);
							(Y(() => B), (j.current = B));
						},
					);
			let Q = t._subscribe({
				name: s,
				formState: { values: !0 },
				exact: l,
				callback: (W) => {
					k.current(W.values);
				},
			});
			return () => {
				(Q(), V(!o, () => (y.current ? j.current : ee.current())));
			};
		}, [t, l, s, o, G, V]),
		v.default.useEffect(() => t._removeUnmounted()));
	let w = T.current !== t,
		C = S.current,
		oe = v.default.useMemo(() => !w && !ue(C, s), [w, s, C]);
	return ((w || oe) && (d.current = i), !o && (w || oe) ? U() : K);
});
/** @line 386 */
(function ee(e) {
	let t = y.default.useContext(B),
		{ control: r = t, name: a, defaultValue: s, disabled: l, exact: i, compute: n } = e || {},
		u = y.default.useRef(s),
		o = y.default.useRef(n),
		f = y.default.useRef(r),
		d = y.default.useRef(a);
	o.current = n;
	let c = () => {
			let e = r._getWatch(a, u.current);
			return o.current ? o.current(e) : e;
		},
		[m, p] = y.default.useState(c),
		h = y.default.useRef(m),
		v = y.default.useCallback(
			(e) => {
				let t = Z(a, r._names, e || r._formValues, !1, u.current);
				return o.current ? o.current(t) : t;
			},
			[r._formValues, r._names, a],
		),
		_ = y.default.useCallback(
			(e) => {
				if (!l) {
					let t = Z(a, r._names, e || r._formValues, !1, u.current);
					if (o.current) {
						let e = o.current(t);
						J(e, h.current) || (p(() => e), (h.current = e));
					} else (p(() => t), (h.current = t));
				}
			},
			[r._formValues, r._names, l, a],
		),
		{ resyncIfNeeded: b, snapshot: g } = K(c),
		V = y.default.useRef(_);
	V.current = _;
	let A = y.default.useRef(v);
	((A.current = v),
		q(() => {
			f.current === r && J(d.current, a)
				? b(
						!l,
						() => A.current(),
						(e) => {
							let t = k(e);
							(p(() => t), (h.current = t));
						},
					)
				: ((f.current = r), (d.current = a), V.current());
			let e = r._subscribe({
				name: a,
				formState: { values: !0 },
				exact: i,
				callback: (e) => {
					V.current(e.values);
				},
			});
			return () => {
				(e(), g(!l, () => (o.current ? h.current : A.current())));
			};
		}, [r, i, a, l, b, g]),
		y.default.useEffect(() => r._removeUnmounted()));
	let S = f.current !== r,
		x = d.current,
		F = y.default.useMemo(() => !S && !J(x, a), [S, a, x]);
	return ((S || F) && (u.current = s), !l && (S || F) ? v() : m);
});
/** @line 400 */
(values) => {
	const formValues = generateWatchOutput(
		name,
		control._names,
		values || control._formValues,
		false,
		_defaultValue.current,
	);
	return _compute.current ? _compute.current(formValues) : formValues;
};
/** @line 400 */
(Q) => {
	let W = Mt(s, t._names, Q || t._formValues, !1, d.current);
	return y.current ? y.current(W) : W;
};
/** @line 406 */
(values) => {
	if (!disabled) {
		const formValues = generateWatchOutput(
			name,
			control._names,
			values || control._formValues,
			false,
			_defaultValue.current,
		);
		if (_compute.current) {
			const computedFormValues = _compute.current(formValues);
			if (!deepEqual(computedFormValues, _computeFormValues.current)) {
				updateValue(() => computedFormValues);
				_computeFormValues.current = computedFormValues;
			}
		} else {
			updateValue(() => formValues);
			_computeFormValues.current = formValues;
		}
	}
};
/** @line 406 */
(Q) => {
	if (!o) {
		let W = Mt(s, t._names, Q || t._formValues, !1, d.current);
		if (y.current) {
			let B = y.current(W);
			ue(B, j.current) || (Y(() => B), (j.current = B));
		} else (Y(() => W), (j.current = W));
	}
};
/** @line 427 */
() => {
	if (_prevControl.current !== control || !deepEqual(_prevName.current, name)) {
		_prevControl.current = control;
		_prevName.current = name;
		_refreshValue.current();
	} else {
		resyncIfNeeded(
			!disabled,
			() => _getCurrentOutput.current(),
			(currentValue) => {
				const nextValue = cloneObject(currentValue);
				updateValue(() => nextValue);
				_computeFormValues.current = nextValue;
			},
		);
	}
	const unsubscribe = control._subscribe({
		name,
		formState: {
			values: true,
		},
		exact,
		callback: (formState) => {
			_refreshValue.current(formState.values);
		},
	});
	return () => {
		unsubscribe();
		snapshot(!disabled, () =>
			_compute.current ? _computeFormValues.current : _getCurrentOutput.current(),
		);
	};
};
/** @line 427 */
() => {
	T.current !== t || !ue(S.current, s)
		? ((T.current = t), (S.current = s), k.current())
		: G(
				!o,
				() => ee.current(),
				(W) => {
					let B = N(W);
					(Y(() => B), (j.current = B));
				},
			);
	let Q = t._subscribe({
		name: s,
		formState: { values: !0 },
		exact: l,
		callback: (W) => {
			k.current(W.values);
		},
	});
	return () => {
		(Q(), V(!o, () => (y.current ? j.current : ee.current())));
	};
};
/** @line 427 */
() => {
	f.current === r && J(d.current, a)
		? b(
				!l,
				() => A.current(),
				(e) => {
					let t = k(e);
					(p(() => t), (h.current = t));
				},
			)
		: ((f.current = r), (d.current = a), V.current());
	let e = r._subscribe({
		name: a,
		formState: { values: !0 },
		exact: i,
		callback: (e) => {
			V.current(e.values);
		},
	});
	return () => {
		(e(), g(!l, () => (o.current ? h.current : A.current())));
	};
};
/** @line 485 */
(function useController(props) {
	const formControl = useFormControlContext();
	const {
		name,
		disabled,
		control = formControl,
		shouldUnregister,
		defaultValue,
		exact = true,
	} = props;
	const isArrayField = isNameInFieldArray(control._names.array, name);
	const defaultValueMemo = import_react.default.useMemo(() => {
		const resolved = get(
			control._formValues,
			name,
			get(control._defaultValues, name, defaultValue),
		);
		return isUndefined(resolved) ? getNullAncestorValue(control, name) : resolved;
	}, [control, name, defaultValue]);
	const value = useWatch({
		control,
		name,
		defaultValue: defaultValueMemo,
		exact,
	});
	const formState = useFormState({
		control,
		name,
		exact,
	});
	const _props = import_react.default.useRef(props);
	const _shouldUnregister = import_react.default.useRef(shouldUnregister);
	const _proxyRef = import_react.default.useRef(null);
	const _registeredName = import_react.default.useRef(void 0);
	const _registerProps = import_react.default.useRef(
		control.register(name, {
			...props.rules,
			value: _registeredName.current === name && !get(control._fields, name) ? void 0 : value,
			...(isBoolean(props.disabled) ? { disabled: props.disabled } : {}),
		}),
	);
	_registeredName.current = name;
	_props.current = props;
	const fieldState = import_react.default.useMemo(
		() =>
			Object.defineProperties(
				{},
				{
					invalid: {
						enumerable: true,
						get: () => !!get(formState.errors, name),
					},
					isDirty: {
						enumerable: true,
						get: () => !!get(formState.dirtyFields, name),
					},
					isTouched: {
						enumerable: true,
						get: () => !!get(formState.touchedFields, name),
					},
					isValidating: {
						enumerable: true,
						get: () => !!get(formState.validatingFields, name),
					},
					error: {
						enumerable: true,
						get: () => get(formState.errors, name),
					},
				},
			),
		[formState, name],
	);
	const onChange = import_react.default.useCallback(
		(event) => {
			const value2 = getEventValue(event);
			if (!get(control._fields, name)) {
				_registerProps.current = control.register(name, {
					..._props.current.rules,
					value: value2,
				});
			}
			return _registerProps.current.onChange({
				target: {
					value: getEventValue(event),
					name,
				},
				type: EVENTS.CHANGE,
			});
		},
		[name, control],
	);
	const onBlur = import_react.default.useCallback(() => {
		const value2 = get(control._formValues, name);
		if (!get(control._fields, name)) {
			_registerProps.current = control.register(name, {
				..._props.current.rules,
				value: value2,
			});
		}
		return _registerProps.current.onBlur({
			target: {
				value: value2,
				name,
			},
			type: EVENTS.BLUR,
		});
	}, [name, control]);
	const ref = import_react.default.useCallback(
		(elm) => {
			if (elm) {
				_proxyRef.current = {
					focus: () => isFunction(elm.focus) && elm.focus(),
					select: () => isFunction(elm.select) && elm.select(),
					setCustomValidity: (message) =>
						isFunction(elm.setCustomValidity) && elm.setCustomValidity(message),
					reportValidity: () => isFunction(elm.reportValidity) && elm.reportValidity(),
				};
			}
			const field2 = get(control._fields, name);
			if (field2 && field2._f && elm) {
				field2._f.ref = _proxyRef.current;
				field2._f._c = true;
			}
		},
		[control._fields, name],
	);
	const field = import_react.default.useMemo(
		() => ({
			name,
			value,
			...(isBoolean(disabled) || formState.disabled
				? { disabled: formState.disabled || disabled }
				: {}),
			onChange,
			onBlur,
			ref,
		}),
		[name, disabled, formState.disabled, onChange, onBlur, ref, value],
	);
	import_react.default.useEffect(() => {
		_shouldUnregister.current = shouldUnregister;
		if (control._options.shouldUnregister || shouldUnregister) {
			const value2 = cloneObject(
				get(
					shouldUnregister
						? control._defaultValues
						: control._options.values || control._defaultValues,
					name,
					get(control._options.defaultValues, name, _props.current.defaultValue),
				),
			);
			set(control._defaultValues, name, value2);
			if (isUndefined(get(control._formValues, name))) {
				set(control._formValues, name, value2);
				control._subjects.state.next({ isDirty: control._getDirty() });
			}
		} else if (
			!isArrayField &&
			!isUndefined(_props.current.defaultValue) &&
			isUndefined(get(control._defaultValues, name))
		) {
			set(control._defaultValues, name, cloneObject(_props.current.defaultValue));
			control._subjects.state.next({
				defaultValues: control._defaultValues,
			});
		}
	}, [control, name, isArrayField, shouldUnregister]);
	import_react.default.useEffect(() => {
		_registerProps.current = control.register(name, {
			..._props.current.rules,
			...(isBoolean(_props.current.disabled) ? { disabled: _props.current.disabled } : {}),
		});
		const updateMounted = (name2, value2) => {
			const field2 = get(control._fields, name2);
			if (field2 && field2._f) {
				field2._f.mount = value2;
				field2._f._c = value2;
			}
		};
		updateMounted(name, true);
		!isArrayField &&
			control.register(name, {
				..._props.current.rules,
				...(isBoolean(_props.current.disabled) ? { disabled: _props.current.disabled } : {}),
			});
		if (_proxyRef.current) {
			const field2 = get(control._fields, name);
			if (field2 && field2._f) {
				field2._f.ref = _proxyRef.current;
			}
		}
		return () => {
			const shouldUnregisterField = control._options.shouldUnregister || _shouldUnregister.current;
			(isArrayField ? shouldUnregisterField && !control._state.action : shouldUnregisterField)
				? control.unregister(name)
				: updateMounted(name, false);
		};
	}, [name, control, isArrayField]);
	import_react.default.useEffect(() => {
		control._setDisabledField({
			disabled,
			name,
		});
	}, [disabled, name, control]);
	return import_react.default.useMemo(
		() => ({
			field,
			formState,
			fieldState,
		}),
		[field, formState, fieldState],
	);
});
/** @line 485 */
(function Br(e) {
	let r = Be(),
		{
			name: t,
			disabled: s,
			control: i = r,
			shouldUnregister: o,
			defaultValue: l,
			exact: b = !0,
		} = e,
		d = Ur(i._names.array, t),
		y = v.default.useMemo(() => {
			let w = h(i._formValues, t, h(i._defaultValues, t, l));
			return O(w) ? zs(i, t) : w;
		}, [i, t, l]),
		T = Wt({ control: i, name: t, defaultValue: y, exact: b }),
		S = at({ control: i, name: t, exact: b }),
		P = v.default.useRef(e),
		K = v.default.useRef(o),
		Y = v.default.useRef(null),
		j = v.default.useRef(void 0),
		U = v.default.useRef(
			i.register(t, {
				...e.rules,
				value: j.current === t && !h(i._fields, t) ? void 0 : T,
				...(ce(e.disabled) ? { disabled: e.disabled } : {}),
			}),
		);
	((j.current = t), (P.current = e));
	let M = v.default.useMemo(
			() =>
				Object.defineProperties(
					{},
					{
						invalid: { enumerable: !0, get: () => !!h(S.errors, t) },
						isDirty: { enumerable: !0, get: () => !!h(S.dirtyFields, t) },
						isTouched: { enumerable: !0, get: () => !!h(S.touchedFields, t) },
						isValidating: { enumerable: !0, get: () => !!h(S.validatingFields, t) },
						error: { enumerable: !0, get: () => h(S.errors, t) },
					},
				),
			[S, t],
		),
		G = v.default.useCallback(
			(w) => {
				let C = It(w);
				return (
					h(i._fields, t) || (U.current = i.register(t, { ...P.current.rules, value: C })),
					U.current.onChange({ target: { value: It(w), name: t }, type: Ae.CHANGE })
				);
			},
			[t, i],
		),
		V = v.default.useCallback(() => {
			let w = h(i._formValues, t);
			return (
				h(i._fields, t) || (U.current = i.register(t, { ...P.current.rules, value: w })),
				U.current.onBlur({ target: { value: w, name: t }, type: Ae.BLUR })
			);
		}, [t, i]),
		k = v.default.useCallback(
			(w) => {
				w &&
					(Y.current = {
						focus: () => ne(w.focus) && w.focus(),
						select: () => ne(w.select) && w.select(),
						setCustomValidity: (oe) => ne(w.setCustomValidity) && w.setCustomValidity(oe),
						reportValidity: () => ne(w.reportValidity) && w.reportValidity(),
					});
				let C = h(i._fields, t);
				C && C._f && w && ((C._f.ref = Y.current), (C._f._c = !0));
			},
			[i._fields, t],
		),
		ee = v.default.useMemo(
			() => ({
				name: t,
				value: T,
				...(ce(s) || S.disabled ? { disabled: S.disabled || s } : {}),
				onChange: G,
				onBlur: V,
				ref: k,
			}),
			[t, s, S.disabled, G, V, k, T],
		);
	return (
		v.default.useEffect(() => {
			if (((K.current = o), i._options.shouldUnregister || o)) {
				let w = N(
					h(
						o ? i._defaultValues : i._options.values || i._defaultValues,
						t,
						h(i._options.defaultValues, t, P.current.defaultValue),
					),
				);
				(H(i._defaultValues, t, w),
					O(h(i._formValues, t)) &&
						(H(i._formValues, t, w), i._subjects.state.next({ isDirty: i._getDirty() })));
			} else
				!d &&
					!O(P.current.defaultValue) &&
					O(h(i._defaultValues, t)) &&
					(H(i._defaultValues, t, N(P.current.defaultValue)),
					i._subjects.state.next({ defaultValues: i._defaultValues }));
		}, [i, t, d, o]),
		v.default.useEffect(() => {
			U.current = i.register(t, {
				...P.current.rules,
				...(ce(P.current.disabled) ? { disabled: P.current.disabled } : {}),
			});
			let w = (C, oe) => {
				let ae = h(i._fields, C);
				ae && ae._f && ((ae._f.mount = oe), (ae._f._c = oe));
			};
			if (
				(w(t, !0),
				!d &&
					i.register(t, {
						...P.current.rules,
						...(ce(P.current.disabled) ? { disabled: P.current.disabled } : {}),
					}),
				Y.current)
			) {
				let C = h(i._fields, t);
				C && C._f && (C._f.ref = Y.current);
			}
			return () => {
				let C = i._options.shouldUnregister || K.current;
				(d ? C && !i._state.action : C) ? i.unregister(t) : w(t, !1);
			};
		}, [t, i, d]),
		v.default.useEffect(() => {
			i._setDisabledField({ disabled: s, name: t });
		}, [s, t, i]),
		v.default.useMemo(() => ({ field: ee, formState: S, fieldState: M }), [ee, S, M])
	);
});
/** @line 485 */
(function et(e) {
	let t = y.default.useContext(B),
		{
			name: r,
			disabled: a,
			control: s = t,
			shouldUnregister: l,
			defaultValue: i,
			exact: n = !0,
		} = e,
		u = S(s._names.array, r),
		o = y.default.useMemo(() => {
			let e = U(s._formValues, r, U(s._defaultValues, r, i));
			return $(e)
				? (function (e, t) {
						let r = A(t),
							a = e._formValues,
							s = e._defaultValues;
						for (let e = 0; e < r.length - 1; e++) {
							let t = r[e];
							if (
								((a = null == a ? a : a[t]), (s = null == s ? s : s[t]), null === a || null === s)
							)
								return null;
						}
					})(s, r)
				: e;
		}, [s, r, i]),
		f = ee({ control: s, name: r, defaultValue: o, exact: n }),
		d = Q({ control: s, name: r, exact: n }),
		c = y.default.useRef(e),
		m = y.default.useRef(l),
		p = y.default.useRef(null),
		h = y.default.useRef(void 0),
		v = y.default.useRef(
			s.register(r, {
				...e.rules,
				value: h.current !== r || U(s._fields, r) ? f : void 0,
				...(I(e.disabled) ? { disabled: e.disabled } : {}),
			}),
		);
	((h.current = r), (c.current = e));
	let _ = y.default.useMemo(
			() =>
				Object.defineProperties(
					{},
					{
						invalid: { enumerable: !0, get: () => !!U(d.errors, r) },
						isDirty: { enumerable: !0, get: () => !!U(d.dirtyFields, r) },
						isTouched: { enumerable: !0, get: () => !!U(d.touchedFields, r) },
						isValidating: { enumerable: !0, get: () => !!U(d.validatingFields, r) },
						error: { enumerable: !0, get: () => U(d.errors, r) },
					},
				),
			[d, r],
		),
		b = y.default.useCallback(
			(e) => {
				let t = g(e);
				return (
					U(s._fields, r) || (v.current = s.register(r, { ...c.current.rules, value: t })),
					v.current.onChange({ target: { value: g(e), name: r }, type: "change" })
				);
			},
			[r, s],
		),
		V = y.default.useCallback(() => {
			let e = U(s._formValues, r);
			return (
				U(s._fields, r) || (v.current = s.register(r, { ...c.current.rules, value: e })),
				v.current.onBlur({ target: { value: e, name: r }, type: w })
			);
		}, [r, s]),
		x = y.default.useCallback(
			(e) => {
				e &&
					(p.current = {
						focus: () => P(e.focus) && e.focus(),
						select: () => P(e.select) && e.select(),
						setCustomValidity: (t) => P(e.setCustomValidity) && e.setCustomValidity(t),
						reportValidity: () => P(e.reportValidity) && e.reportValidity(),
					});
				let t = U(s._fields, r);
				t && t._f && e && ((t._f.ref = p.current), (t._f._c = !0));
			},
			[s._fields, r],
		),
		F = y.default.useMemo(
			() => ({
				name: r,
				value: f,
				...(I(a) || d.disabled ? { disabled: d.disabled || a } : {}),
				onChange: b,
				onBlur: V,
				ref: x,
			}),
			[r, a, d.disabled, b, V, x, f],
		);
	return (
		y.default.useEffect(() => {
			if (((m.current = l), s._options.shouldUnregister || l)) {
				let e = k(
					U(
						l ? s._defaultValues : s._options.values || s._defaultValues,
						r,
						U(s._options.defaultValues, r, c.current.defaultValue),
					),
				);
				(H(s._defaultValues, r, e),
					$(U(s._formValues, r)) &&
						(H(s._formValues, r, e), s._subjects.state.next({ isDirty: s._getDirty() })));
			} else
				!u &&
					!$(c.current.defaultValue) &&
					$(U(s._defaultValues, r)) &&
					(H(s._defaultValues, r, k(c.current.defaultValue)),
					s._subjects.state.next({ defaultValues: s._defaultValues }));
		}, [s, r, u, l]),
		y.default.useEffect(() => {
			v.current = s.register(r, {
				...c.current.rules,
				...(I(c.current.disabled) ? { disabled: c.current.disabled } : {}),
			});
			let e = (e, t) => {
				let r = U(s._fields, e);
				r && r._f && ((r._f.mount = t), (r._f._c = t));
			};
			if (
				(e(r, !0),
				u ||
					s.register(r, {
						...c.current.rules,
						...(I(c.current.disabled) ? { disabled: c.current.disabled } : {}),
					}),
				p.current)
			) {
				let e = U(s._fields, r);
				e && e._f && (e._f.ref = p.current);
			}
			return () => {
				let t = s._options.shouldUnregister || m.current;
				(u ? t && !s._state.action : t) ? s.unregister(r) : e(r, !1);
			};
		}, [r, s, u]),
		y.default.useEffect(() => {
			s._setDisabledField({ disabled: a, name: r });
		}, [a, r, s]),
		y.default.useMemo(() => ({ field: F, formState: d, fieldState: _ }), [F, d, _])
	);
});
/** @line 489 */
() => {
	const resolved = get(control._formValues, name, get(control._defaultValues, name, defaultValue));
	return isUndefined(resolved) ? getNullAncestorValue(control, name) : resolved;
};
/** @line 489 */
() => {
	let e = U(s._formValues, r, U(s._defaultValues, r, i));
	return $(e)
		? (function (e, t) {
				let r = A(t),
					a = e._formValues,
					s = e._defaultValues;
				for (let e = 0; e < r.length - 1; e++) {
					let t = r[e];
					if (((a = null == a ? a : a[t]), (s = null == s ? s : s[t]), null === a || null === s))
						return null;
				}
			})(s, r)
		: e;
};
/** @line 517 */
() =>
	Object.defineProperties(
		{},
		{
			invalid: {
				enumerable: true,
				get: () => !!get(formState.errors, name),
			},
			isDirty: {
				enumerable: true,
				get: () => !!get(formState.dirtyFields, name),
			},
			isTouched: {
				enumerable: true,
				get: () => !!get(formState.touchedFields, name),
			},
			isValidating: {
				enumerable: true,
				get: () => !!get(formState.validatingFields, name),
			},
			error: {
				enumerable: true,
				get: () => get(formState.errors, name),
			},
		},
	);
/** @line 517 */
() =>
	Object.defineProperties(
		{},
		{
			invalid: { enumerable: !0, get: () => !!h(S.errors, t) },
			isDirty: { enumerable: !0, get: () => !!h(S.dirtyFields, t) },
			isTouched: { enumerable: !0, get: () => !!h(S.touchedFields, t) },
			isValidating: { enumerable: !0, get: () => !!h(S.validatingFields, t) },
			error: { enumerable: !0, get: () => h(S.errors, t) },
		},
	);
/** @line 539 */
(event) => {
	const value2 = getEventValue(event);
	if (!get(control._fields, name)) {
		_registerProps.current = control.register(name, {
			..._props.current.rules,
			value: value2,
		});
	}
	return _registerProps.current.onChange({
		target: {
			value: getEventValue(event),
			name,
		},
		type: EVENTS.CHANGE,
	});
};
/** @line 539 */
(w) => {
	let C = It(w);
	return (
		h(i._fields, t) || (U.current = i.register(t, { ...P.current.rules, value: C })),
		U.current.onChange({ target: { value: It(w), name: t }, type: Ae.CHANGE })
	);
};
/** @line 539 */
(e) => {
	let t = g(e);
	return (
		U(s._fields, r) || (v.current = s.register(r, { ...c.current.rules, value: t })),
		v.current.onChange({ target: { value: g(e), name: r }, type: "change" })
	);
};
/** @line 555 */
() => {
	const value2 = get(control._formValues, name);
	if (!get(control._fields, name)) {
		_registerProps.current = control.register(name, {
			..._props.current.rules,
			value: value2,
		});
	}
	return _registerProps.current.onBlur({
		target: {
			value: value2,
			name,
		},
		type: EVENTS.BLUR,
	});
};
/** @line 555 */
() => {
	let w = h(i._formValues, t);
	return (
		h(i._fields, t) || (U.current = i.register(t, { ...P.current.rules, value: w })),
		U.current.onBlur({ target: { value: w, name: t }, type: Ae.BLUR })
	);
};
/** @line 555 */
() => {
	let e = U(s._formValues, r);
	return (
		U(s._fields, r) || (v.current = s.register(r, { ...c.current.rules, value: e })),
		v.current.onBlur({ target: { value: e, name: r }, type: w })
	);
};
/** @line 571 */
(elm) => {
	if (elm) {
		_proxyRef.current = {
			focus: () => isFunction(elm.focus) && elm.focus(),
			select: () => isFunction(elm.select) && elm.select(),
			setCustomValidity: (message) =>
				isFunction(elm.setCustomValidity) && elm.setCustomValidity(message),
			reportValidity: () => isFunction(elm.reportValidity) && elm.reportValidity(),
		};
	}
	const field2 = get(control._fields, name);
	if (field2 && field2._f && elm) {
		field2._f.ref = _proxyRef.current;
		field2._f._c = true;
	}
};
/** @line 571 */
(w) => {
	w &&
		(Y.current = {
			focus: () => ne(w.focus) && w.focus(),
			select: () => ne(w.select) && w.select(),
			setCustomValidity: (oe) => ne(w.setCustomValidity) && w.setCustomValidity(oe),
			reportValidity: () => ne(w.reportValidity) && w.reportValidity(),
		});
	let C = h(i._fields, t);
	C && C._f && w && ((C._f.ref = Y.current), (C._f._c = !0));
};
/** @line 586 */
() => ({
	name,
	value,
	...(isBoolean(disabled) || formState.disabled
		? { disabled: formState.disabled || disabled }
		: {}),
	onChange,
	onBlur,
	ref,
});
/** @line 596 */
() => {
	_shouldUnregister.current = shouldUnregister;
	if (control._options.shouldUnregister || shouldUnregister) {
		const value2 = cloneObject(
			get(
				shouldUnregister
					? control._defaultValues
					: control._options.values || control._defaultValues,
				name,
				get(control._options.defaultValues, name, _props.current.defaultValue),
			),
		);
		set(control._defaultValues, name, value2);
		if (isUndefined(get(control._formValues, name))) {
			set(control._formValues, name, value2);
			control._subjects.state.next({ isDirty: control._getDirty() });
		}
	} else if (
		!isArrayField &&
		!isUndefined(_props.current.defaultValue) &&
		isUndefined(get(control._defaultValues, name))
	) {
		set(control._defaultValues, name, cloneObject(_props.current.defaultValue));
		control._subjects.state.next({
			defaultValues: control._defaultValues,
		});
	}
};
/** @line 596 */
() => {
	if (((K.current = o), i._options.shouldUnregister || o)) {
		let w = N(
			h(
				o ? i._defaultValues : i._options.values || i._defaultValues,
				t,
				h(i._options.defaultValues, t, P.current.defaultValue),
			),
		);
		(H(i._defaultValues, t, w),
			O(h(i._formValues, t)) &&
				(H(i._formValues, t, w), i._subjects.state.next({ isDirty: i._getDirty() })));
	} else
		!d &&
			!O(P.current.defaultValue) &&
			O(h(i._defaultValues, t)) &&
			(H(i._defaultValues, t, N(P.current.defaultValue)),
			i._subjects.state.next({ defaultValues: i._defaultValues }));
};
/** @line 617 */
() => {
	_registerProps.current = control.register(name, {
		..._props.current.rules,
		...(isBoolean(_props.current.disabled) ? { disabled: _props.current.disabled } : {}),
	});
	const updateMounted = (name2, value2) => {
		const field2 = get(control._fields, name2);
		if (field2 && field2._f) {
			field2._f.mount = value2;
			field2._f._c = value2;
		}
	};
	updateMounted(name, true);
	!isArrayField &&
		control.register(name, {
			..._props.current.rules,
			...(isBoolean(_props.current.disabled) ? { disabled: _props.current.disabled } : {}),
		});
	if (_proxyRef.current) {
		const field2 = get(control._fields, name);
		if (field2 && field2._f) {
			field2._f.ref = _proxyRef.current;
		}
	}
	return () => {
		const shouldUnregisterField = control._options.shouldUnregister || _shouldUnregister.current;
		(isArrayField ? shouldUnregisterField && !control._state.action : shouldUnregisterField)
			? control.unregister(name)
			: updateMounted(name, false);
	};
};
/** @line 617 */
() => {
	U.current = i.register(t, {
		...P.current.rules,
		...(ce(P.current.disabled) ? { disabled: P.current.disabled } : {}),
	});
	let w = (C, oe) => {
		let ae = h(i._fields, C);
		ae && ae._f && ((ae._f.mount = oe), (ae._f._c = oe));
	};
	if (
		(w(t, !0),
		!d &&
			i.register(t, {
				...P.current.rules,
				...(ce(P.current.disabled) ? { disabled: P.current.disabled } : {}),
			}),
		Y.current)
	) {
		let C = h(i._fields, t);
		C && C._f && (C._f.ref = Y.current);
	}
	return () => {
		let C = i._options.shouldUnregister || K.current;
		(d ? C && !i._state.action : C) ? i.unregister(t) : w(t, !1);
	};
};
/** @line 617 */
() => {
	v.current = s.register(r, {
		...c.current.rules,
		...(I(c.current.disabled) ? { disabled: c.current.disabled } : {}),
	});
	let e = (e, t) => {
		let r = U(s._fields, e);
		r && r._f && ((r._f.mount = t), (r._f._c = t));
	};
	if (
		(e(r, !0),
		u ||
			s.register(r, {
				...c.current.rules,
				...(I(c.current.disabled) ? { disabled: c.current.disabled } : {}),
			}),
		p.current)
	) {
		let e = U(s._fields, r);
		e && e._f && (e._f.ref = p.current);
	}
	return () => {
		let t = s._options.shouldUnregister || m.current;
		(u ? t && !s._state.action : t) ? s.unregister(r) : e(r, !1);
	};
};
/** @line 624 */
(name2, value2) => {
	const field2 = get(control._fields, name2);
	if (field2 && field2._f) {
		field2._f.mount = value2;
		field2._f._c = value2;
	}
};
/** @line 624 */
(C, oe) => {
	let ae = h(i._fields, C);
	ae && ae._f && ((ae._f.mount = oe), (ae._f._c = oe));
};
/** @line 645 */
() => {
	const shouldUnregisterField = control._options.shouldUnregister || _shouldUnregister.current;
	(isArrayField ? shouldUnregisterField && !control._state.action : shouldUnregisterField)
		? control.unregister(name)
		: updateMounted(name, false);
};
/** @line 645 */
() => {
	let C = i._options.shouldUnregister || K.current;
	(d ? C && !i._state.action : C) ? i.unregister(t) : w(t, !1);
};
/** @line 697 */
({ as, control, name, render }) => {
	const { errors } = useFormState({
		control,
		name,
	});
	const error = get(errors, name);
	if (!error) {
		return null;
	}
	const message = error.message || "";
	if (render) {
		return render({ message, messages: error.types });
	}
	return import_react.default.createElement(as || import_react.default.Fragment, null, message);
};
/** @line 697 */
({ as: e, control: r, name: t, render: s }) => {
	let { errors: i } = at({ control: r, name: t }),
		o = h(i, t);
	if (!o) return null;
	let l = o.message || "";
	return s
		? s({ message: l, messages: o.types })
		: v.default.createElement(e || v.default.Fragment, null, l);
};
/** @line 713 */
() =>
	typeof crypto !== "undefined" && crypto.randomUUID
		? crypto.randomUUID()
		: "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
				const r = (Math.random() * 16) | 0;
				return (c === "x" ? r : (r & 3) | 8).toString(16);
			});
/** @line 713 */
() =>
	typeof crypto < "u" && crypto.randomUUID
		? crypto.randomUUID()
		: "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
				let r = (Math.random() * 16) | 0;
				return (e === "x" ? r : (r & 3) | 8).toString(16);
			});
/** @line 713 */
() =>
	"u" > typeof crypto && crypto.randomUUID
		? crypto.randomUUID()
		: "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
				let t = (16 * Math.random()) | 0;
				return ("x" === e ? t : (3 & t) | 8).toString(16);
			});
/** @line 715 */
(c) => {
	const r = (Math.random() * 16) | 0;
	return (c === "x" ? r : (r & 3) | 8).toString(16);
};
/** @line 715 */
(e) => {
	let t = (16 * Math.random()) | 0;
	return ("x" === e ? t : (3 & t) | 8).toString(16);
};
/** @line 720 */
(name, index, options = {}) =>
	options.shouldFocus || isUndefined(options.shouldFocus)
		? options.focusName ||
			`${name}.${isUndefined(options.focusIndex) ? index : options.focusIndex}.`
		: "";
/** @line 725 */
(mode) => ({
	isOnSubmit: !mode || mode === VALIDATION_MODE.onSubmit,
	isOnBlur: mode === VALIDATION_MODE.onBlur,
	isOnChange: mode === VALIDATION_MODE.onChange,
	isOnAll: mode === VALIDATION_MODE.all,
	isOnTouch: mode === VALIDATION_MODE.onTouched,
});
/** @line 733 */
(name, _names, isBlurEvent) => {
	if (isBlurEvent) return false;
	if (_names.watchAll || _names.watch.has(name)) return true;
	for (const watchName of _names.watch) {
		if (
			(name.startsWith(watchName) && name.charAt(watchName.length) === ".") ||
			(watchName.startsWith(name) && watchName.charAt(name.length) === ".")
		)
			return true;
	}
	return false;
};
/** @line 733 */
(e, r, t) => {
	if (t) return !1;
	if (r.watchAll || r.watch.has(e)) return !0;
	for (let s of r.watch)
		if (
			(e.startsWith(s) && e.charAt(s.length) === ".") ||
			(s.startsWith(e) && s.charAt(e.length) === ".")
		)
			return !0;
	return !1;
};
/** @line 733 */
(e, t, r) => {
	if (r) return !1;
	if (t.watchAll || t.watch.has(e)) return !0;
	for (let r of t.watch)
		if (
			(e.startsWith(r) && "." === e.charAt(r.length)) ||
			(r.startsWith(e) && "." === r.charAt(e.length))
		)
			return !0;
	return !1;
};
/** @line 746 */
(fields, action, fieldsNames) => {
	var _a;
	for (const key of fieldsNames || Object.keys(fields)) {
		if (key === "_f") {
			continue;
		}
		const field = fieldsNames ? get(fields, key) : fields[key];
		if (field) {
			const { _f } = field;
			if (_f) {
				const groupRef =
					(_a = _f.refs) === null || _a === void 0 ? void 0 : _a.find((ref) => !ref.disabled);
				if (groupRef && action(groupRef, _f.name, _f)) {
					return true;
				} else if (_f.ref && action(_f.ref, _f.name, _f)) {
					return true;
				} else {
					if (iterateFieldsByAction(field, action)) {
						return true;
					}
				}
			} else if (isObject(field) || Array.isArray(field)) {
				if (iterateFieldsByAction(field, action)) {
					return true;
				}
			}
		}
	}
	return;
};
/** @line 746 */
(e, r, t) => {
	var s;
	for (let i of t || Object.keys(e)) {
		if (i === "_f") continue;
		let o = t ? h(e, i) : e[i];
		if (o) {
			let { _f: l } = o;
			if (l) {
				let b = (s = l.refs) === null || s === void 0 ? void 0 : s.find((d) => !d.disabled);
				if (b && r(b, l.name, l)) return !0;
				if (l.ref && r(l.ref, l.name, l)) return !0;
				if (pe(o, r)) return !0;
			} else if ((z(o) || Array.isArray(o)) && pe(o, r)) return !0;
		}
	}
};
/** @line 746 */
(e, t, r) => {
	var a;
	for (let s of r || Object.keys(e)) {
		if ("_f" === s) continue;
		let l = r ? U(e, s) : e[s];
		if (l) {
			let { _f: e } = l;
			if (e) {
				let r = null == (a = e.refs) ? void 0 : a.find((e) => !e.disabled);
				if (r && t(r, e.name, e)) return !0;
				if (e.ref && t(e.ref, e.name, e)) return !0;
				if (eu(l, t)) return !0;
			} else if ((b(l) || Array.isArray(l)) && eu(l, t)) return !0;
		}
	}
};
/** @line 779 */
(errors, error, name) => {
	const existingErrors = get(errors, name);
	const fieldArrayErrors = Array.isArray(existingErrors) ? existingErrors : [];
	set(fieldArrayErrors, ROOT_ERROR_TYPE, get(error[name], ROOT_ERROR_TYPE, error[name]));
	set(errors, name, fieldArrayErrors);
	return errors;
};
/** @line 779 */
(e, r, t) => {
	let s = h(e, t),
		i = Array.isArray(s) ? s : [];
	return (H(i, $e, h(r[t], $e, r[t])), H(e, t, i), e);
};
/** @line 789 */
(value) => {
	if (!isWeb) {
		return false;
	}
	const owner = value ? value.ownerDocument : 0;
	return (
		value instanceof (owner && owner.defaultView ? owner.defaultView.HTMLElement : HTMLElement)
	);
};
/** @line 789 */
(e) => {
	if (!jt) return !1;
	let r = e ? e.ownerDocument : 0;
	return e instanceof (r && r.defaultView ? r.defaultView.HTMLElement : HTMLElement);
};
/** @line 802 */
(name, validateAllFieldCriteria, errors, type, message) =>
	validateAllFieldCriteria
		? {
				...errors[name],
				types: {
					...(errors[name] && errors[name].types ? errors[name].types : {}),
					[type]: message || true,
				},
			}
		: {};
/** @line 802 */
(e, r, t, s, i) =>
	r ? { ...t[e], types: { ...(t[e] && t[e].types ? t[e].types : {}), [s]: i || !0 } } : {};
/** @line 817 */
(options) => {
	if (!Array.isArray(options)) {
		return defaultResult;
	}
	if (options.length > 1) {
		const values = options
			.filter((option2) => option2 && option2.checked && !option2.disabled)
			.map((option2) => option2.value);
		return { value: values, isValid: !!values.length };
	}
	const option = options[0];
	if (!option || !option.checked || option.disabled) {
		return defaultResult;
	}
	if (!option.attributes || !("value" in option.attributes)) {
		return validResult;
	}
	return isUndefined(option.value) || option.value === ""
		? validResult
		: { value: option.value, isValid: true };
};
/** @line 817 */
(e) => {
	if (!Array.isArray(e)) return Sr;
	if (e.length > 1) {
		let t = e.filter((s) => s && s.checked && !s.disabled).map((s) => s.value);
		return { value: t, isValid: !!t.length };
	}
	let r = e[0];
	return !r || !r.checked || r.disabled
		? Sr
		: !r.attributes || !("value" in r.attributes) || O(r.value) || r.value === ""
			? xr
			: { value: r.value, isValid: !0 };
};
/** @line 817 */
(e) => {
	if (!Array.isArray(e)) return em;
	if (e.length > 1) {
		let t = e.filter((e) => e && e.checked && !e.disabled).map((e) => e.value);
		return { value: t, isValid: !!t.length };
	}
	let t = e[0];
	return t && t.checked && !t.disabled
		? t.attributes && "value" in t.attributes
			? $(t.value) || "" === t.value
				? ep
				: { value: t.value, isValid: !0 }
			: ep
		: em;
};
/** @line 843 */
(options) =>
	Array.isArray(options)
		? options.reduce(
				(previous, option) =>
					option && option.checked && !option.disabled
						? {
								isValid: true,
								value: option.value,
							}
						: previous,
				defaultReturn,
			)
		: defaultReturn;
/** @line 843 */
(e) =>
	Array.isArray(e)
		? e.reduce((r, t) => (t && t.checked && !t.disabled ? { isValid: !0, value: t.value } : r), wr)
		: wr;
/** @line 852 */
(function getValidateError(result, ref, type = "validate") {
	if (
		isString(result) ||
		(Array.isArray(result) && !!result.length && result.every(isString)) ||
		(isBoolean(result) && !result)
	) {
		return {
			type,
			message: isString(result) ? result : "",
			ref,
		};
	}
});
/** @line 852 */
(function Cr(e, r, t = "validate") {
	if (ie(e) || (Array.isArray(e) && e.length && e.every(ie)) || (ce(e) && !e))
		return { type: t, message: ie(e) ? e : "", ref: r };
});
/** @line 871 */
async (
	field,
	disabledFieldNames,
	formValues,
	validateAllFieldCriteria,
	shouldUseNativeValidation,
	isFieldArray,
) => {
	const {
		ref,
		refs,
		required,
		maxLength,
		minLength,
		min,
		max,
		pattern,
		validate,
		name,
		valueAsNumber,
		mount,
		_c,
	} = field._f;
	const inputValue = get(formValues, name);
	if (!mount || disabledFieldNames.has(name)) {
		return {};
	}
	const inputRef = refs ? refs[0] : ref;
	const setCustomValidity = (message) => {
		if (shouldUseNativeValidation && isFunction(inputRef.reportValidity)) {
			const validationRef =
				(refs === null || refs === void 0
					? void 0
					: refs.find((ref2) => !ref2.disabled && isFunction(ref2.reportValidity))) || inputRef;
			const validityMessage = isBoolean(message) ? "" : message || "";
			if (refs) {
				refs.forEach(
					(ref2) => isFunction(ref2.setCustomValidity) && ref2.setCustomValidity(validityMessage),
				);
			} else {
				inputRef.setCustomValidity(validityMessage);
			}
			validationRef.reportValidity();
		}
	};
	const error = {};
	const isRadio = !_c && isRadioInput(ref);
	const isCheckBox = !_c && isCheckBoxInput(ref);
	const isRadioOrCheckbox2 = isRadio || isCheckBox;
	const isEmpty =
		((valueAsNumber || isFileInput(ref)) && isUndefined(ref.value) && isUndefined(inputValue)) ||
		(isHTMLElement(ref) && ref.value === "" && !_c) ||
		inputValue === "" ||
		((Array.isArray(inputValue) || isFileList(inputValue)) && !inputValue.length);
	const appendErrorsCurry = appendErrors.bind(null, name, validateAllFieldCriteria, error);
	const getMinMaxMessage = (
		exceedMax,
		maxLengthMessage,
		minLengthMessage,
		maxType = INPUT_VALIDATION_RULES.maxLength,
		minType = INPUT_VALIDATION_RULES.minLength,
	) => {
		const message = exceedMax ? maxLengthMessage : minLengthMessage;
		error[name] = {
			type: exceedMax ? maxType : minType,
			message,
			ref,
			...appendErrorsCurry(exceedMax ? maxType : minType, message),
		};
	};
	if (
		isFieldArray
			? !Array.isArray(inputValue) || !inputValue.length
			: required &&
				((!isRadioOrCheckbox2 && (isEmpty || isNullOrUndefined(inputValue))) ||
					(isBoolean(inputValue) && !inputValue) ||
					(isCheckBox && !getCheckboxValue(refs).isValid) ||
					(isRadio && !getRadioValue(refs).isValid))
	) {
		const { value, message } = isString(required)
			? { value: !!required, message: required }
			: getValueAndMessage(required);
		if (value) {
			error[name] = {
				type: INPUT_VALIDATION_RULES.required,
				message,
				ref: inputRef,
				...appendErrorsCurry(INPUT_VALIDATION_RULES.required, message),
			};
			if (!validateAllFieldCriteria) {
				setCustomValidity(message);
				return error;
			}
		}
	}
	if (!isEmpty && (!isNullOrUndefined(min) || !isNullOrUndefined(max))) {
		let exceedMax;
		let exceedMin;
		const maxOutput = getValueAndMessage(max);
		const minOutput = getValueAndMessage(min);
		if (!isNullOrUndefined(inputValue) && !isDateObject(inputValue) && !isNaN(inputValue)) {
			const valueNumber = (!_c && ref.valueAsNumber) || (inputValue ? +inputValue : inputValue);
			if (!isNullOrUndefined(maxOutput.value)) {
				exceedMax = valueNumber > maxOutput.value;
			}
			if (!isNullOrUndefined(minOutput.value)) {
				exceedMin = valueNumber < minOutput.value;
			}
		} else {
			const valueDate = (!_c && ref.valueAsDate) || new Date(inputValue);
			const convertTimeToDate = (time) =>
				/* @__PURE__ */ new Date(/* @__PURE__ */ new Date().toDateString() + " " + time);
			const isTime = ref.type == "time";
			const isWeek = ref.type == "week";
			if (isString(maxOutput.value) && inputValue) {
				exceedMax = isTime
					? convertTimeToDate(inputValue) > convertTimeToDate(maxOutput.value)
					: isWeek
						? inputValue > maxOutput.value
						: valueDate > new Date(maxOutput.value);
			}
			if (isString(minOutput.value) && inputValue) {
				exceedMin = isTime
					? convertTimeToDate(inputValue) < convertTimeToDate(minOutput.value)
					: isWeek
						? inputValue < minOutput.value
						: valueDate < new Date(minOutput.value);
			}
			if (
				isTime &&
				isString(maxOutput.value) &&
				isString(minOutput.value) &&
				convertTimeToDate(minOutput.value) > convertTimeToDate(maxOutput.value)
			) {
				exceedMax = exceedMax && exceedMin;
				exceedMin = false;
			}
		}
		if (exceedMax || exceedMin) {
			getMinMaxMessage(
				!!exceedMax,
				maxOutput.message,
				minOutput.message,
				INPUT_VALIDATION_RULES.max,
				INPUT_VALIDATION_RULES.min,
			);
			if (!validateAllFieldCriteria) {
				setCustomValidity(error[name].message);
				return error;
			}
		}
	}
	if (
		(!isNullOrUndefined(maxLength) || !isNullOrUndefined(minLength)) &&
		!isEmpty &&
		(isString(inputValue) || (isFieldArray && Array.isArray(inputValue)))
	) {
		const maxLengthOutput = getValueAndMessage(maxLength);
		const minLengthOutput = getValueAndMessage(minLength);
		const exceedMax =
			!isNullOrUndefined(maxLengthOutput.value) && inputValue.length > +maxLengthOutput.value;
		const exceedMin =
			!isNullOrUndefined(minLengthOutput.value) && inputValue.length < +minLengthOutput.value;
		if (exceedMax || exceedMin) {
			getMinMaxMessage(exceedMax, maxLengthOutput.message, minLengthOutput.message);
			if (!validateAllFieldCriteria) {
				setCustomValidity(error[name].message);
				return error;
			}
		}
	}
	if (pattern && !isEmpty && isString(inputValue)) {
		const { value: patternValue, message } = getValueAndMessage(pattern);
		if (isRegex(patternValue) && !inputValue.match(patternValue)) {
			error[name] = {
				type: INPUT_VALIDATION_RULES.pattern,
				message,
				ref,
				...appendErrorsCurry(INPUT_VALIDATION_RULES.pattern, message),
			};
			if (!validateAllFieldCriteria) {
				setCustomValidity(message);
				return error;
			}
		}
	}
	if (validate) {
		if (isFunction(validate)) {
			const result = await validate(inputValue, formValues);
			const validateError = getValidateError(result, inputRef);
			if (validateError) {
				error[name] = {
					...validateError,
					...appendErrorsCurry(INPUT_VALIDATION_RULES.validate, validateError.message),
				};
				if (!validateAllFieldCriteria) {
					setCustomValidity(validateError.message);
					return error;
				}
			}
		} else if (isObject(validate)) {
			let validationResult = {};
			for (const key in validate) {
				if (!isEmptyObject(validationResult) && !validateAllFieldCriteria) {
					break;
				}
				const validateError = getValidateError(
					await validate[key](inputValue, formValues),
					inputRef,
					key,
				);
				if (validateError) {
					validationResult = {
						...validateError,
						...appendErrorsCurry(key, validateError.message),
					};
					if (!validateAllFieldCriteria) {
						setCustomValidity(validateError.message);
					}
					if (validateAllFieldCriteria) {
						error[name] = validationResult;
					}
				}
			}
			if (!isEmptyObject(validationResult)) {
				error[name] = {
					ref: inputRef,
					...validationResult,
				};
				if (!validateAllFieldCriteria) {
					return error;
				}
			}
		}
	}
	const fieldError = error[name];
	setCustomValidity(fieldError ? fieldError.message : true);
	return error;
};
/** @line 871 */
async (e, r, t, s, i, o) => {
	let {
			ref: l,
			refs: b,
			required: d,
			maxLength: y,
			minLength: T,
			min: S,
			max: P,
			pattern: K,
			validate: Y,
			name: j,
			valueAsNumber: U,
			mount: M,
			_c: G,
		} = e._f,
		V = h(t, j);
	if (!M || r.has(j)) return {};
	let k = b ? b[0] : l,
		ee = (A) => {
			if (i && ne(k.reportValidity)) {
				let F = b?.find(($) => !$.disabled && ne($.reportValidity)) || k,
					x = ce(A) ? "" : A || "";
				(b
					? b.forEach(($) => ne($.setCustomValidity) && $.setCustomValidity(x))
					: k.setCustomValidity(x),
					F.reportValidity());
			}
		},
		w = {},
		C = !G && lt(l),
		oe = !G && De(l),
		ae = C || oe,
		Q =
			((U || st(l)) && O(l.value) && O(V)) ||
			(tt(l) && l.value === "" && !G) ||
			V === "" ||
			((Array.isArray(V) || it(V)) && !V.length),
		W = Hr.bind(null, j, s, w),
		B = (A, F, x, $ = fe.maxLength, X = fe.minLength) => {
			let le = A ? F : x;
			w[j] = { type: A ? $ : X, message: le, ref: l, ...W(A ? $ : X, le) };
		};
	if (
		o
			? !Array.isArray(V) || !V.length
			: d &&
				((!ae && (Q || se(V))) || (ce(V) && !V) || (oe && !Wr(b).isValid) || (C && !Yr(b).isValid))
	) {
		let { value: A, message: F } = ie(d) ? { value: !!d, message: d } : Ce(d);
		if (A && ((w[j] = { type: fe.required, message: F, ref: k, ...W(fe.required, F) }), !s))
			return (ee(F), w);
	}
	if (!Q && (!se(S) || !se(P))) {
		let A,
			F,
			x = Ce(P),
			$ = Ce(S);
		if (!se(V) && !Fe(V) && !isNaN(V)) {
			let X = (!G && l.valueAsNumber) || (V && +V);
			(se(x.value) || (A = X > x.value), se($.value) || (F = X < $.value));
		} else {
			let X = (!G && l.valueAsDate) || new Date(V),
				le = (ge) => new Date(new Date().toDateString() + " " + ge),
				_e = l.type == "time",
				de = l.type == "week";
			(ie(x.value) &&
				V &&
				(A = _e ? le(V) > le(x.value) : de ? V > x.value : X > new Date(x.value)),
				ie($.value) &&
					V &&
					(F = _e ? le(V) < le($.value) : de ? V < $.value : X < new Date($.value)),
				_e && ie(x.value) && ie($.value) && le($.value) > le(x.value) && ((A = A && F), (F = !1)));
		}
		if ((A || F) && (B(!!A, x.message, $.message, fe.max, fe.min), !s))
			return (ee(w[j].message), w);
	}
	if ((!se(y) || !se(T)) && !Q && (ie(V) || (o && Array.isArray(V)))) {
		let A = Ce(y),
			F = Ce(T),
			x = !se(A.value) && V.length > +A.value,
			$ = !se(F.value) && V.length < +F.value;
		if ((x || $) && (B(x, A.message, F.message), !s)) return (ee(w[j].message), w);
	}
	if (K && !Q && ie(V)) {
		let { value: A, message: F } = Ce(K);
		if (
			rt(A) &&
			!V.match(A) &&
			((w[j] = { type: fe.pattern, message: F, ref: l, ...W(fe.pattern, F) }), !s)
		)
			return (ee(F), w);
	}
	if (Y) {
		if (ne(Y)) {
			let A = await Y(V, t),
				F = Cr(A, k);
			if (F && ((w[j] = { ...F, ...W(fe.validate, F.message) }), !s)) return (ee(F.message), w);
		} else if (z(Y)) {
			let A = {};
			for (let F in Y) {
				if (!re(A) && !s) break;
				let x = Cr(await Y[F](V, t), k, F);
				x && ((A = { ...x, ...W(F, x.message) }), s || ee(x.message), s && (w[j] = A));
			}
			if (!re(A) && ((w[j] = { ref: k, ...A }), !s)) return w;
		}
	}
	let R = w[j];
	return (ee(R ? R.message : !0), w);
};
/** @line 871 */
async (e, t, r, a, s, l) => {
	let {
			ref: i,
			refs: n,
			required: u,
			maxLength: o,
			minLength: f,
			min: d,
			max: c,
			pattern: y,
			validate: _,
			name: g,
			valueAsNumber: V,
			mount: A,
			_c: S,
		} = e._f,
		F = U(r, g);
	if (!A || t.has(g)) return {};
	let k = n ? n[0] : i,
		w = (e) => {
			if (s && P(k.reportValidity)) {
				let t = (null == n ? void 0 : n.find((e) => !e.disabled && P(e.reportValidity))) || k,
					r = I(e) ? "" : e || "";
				(n
					? n.forEach((e) => P(e.setCustomValidity) && e.setCustomValidity(r))
					: k.setCustomValidity(r),
					t.reportValidity());
			}
		},
		E = {},
		O = !S && ec(i),
		j = !S && m(i),
		C =
			((V || p(i)) && $(i.value) && $(F)) ||
			(ed(i) && "" === i.value && !S) ||
			"" === F ||
			((Array.isArray(F) || x(F)) && !F.length),
		R = ey.bind(null, g, a, E),
		T = (e, t, r, a = D.maxLength, s = D.minLength) => {
			let l = e ? t : r;
			E[g] = { type: e ? a : s, message: l, ref: i, ...R(e ? a : s, l) };
		};
	if (
		l
			? !Array.isArray(F) || !F.length
			: u &&
				((!(O || j) && (C || v(F))) ||
					(I(F) && !F) ||
					(j && !eh(n).isValid) ||
					(O && !e_(n).isValid))
	) {
		let { value: e, message: t } = X(u) ? { value: !!u, message: u } : eg(u);
		if (e && ((E[g] = { type: D.required, message: t, ref: k, ...R(D.required, t) }), !a))
			return (w(t), E);
	}
	if (!C && (!v(d) || !v(c))) {
		let e,
			t,
			r = eg(c),
			s = eg(d);
		if (v(F) || h(F) || isNaN(F)) {
			let a = (!S && i.valueAsDate) || new Date(F),
				l = (e) => new Date(new Date().toDateString() + " " + e),
				n = "time" == i.type,
				u = "week" == i.type;
			(X(r.value) && F && (e = n ? l(F) > l(r.value) : u ? F > r.value : a > new Date(r.value)),
				X(s.value) && F && (t = n ? l(F) < l(s.value) : u ? F < s.value : a < new Date(s.value)),
				n && X(r.value) && X(s.value) && l(s.value) > l(r.value) && ((e = e && t), (t = !1)));
		} else {
			let a = (!S && i.valueAsNumber) || (F ? +F : F);
			(v(r.value) || (e = a > r.value), v(s.value) || (t = a < s.value));
		}
		if ((e || t) && (T(!!e, r.message, s.message, D.max, D.min), !a)) return (w(E[g].message), E);
	}
	if ((!v(o) || !v(f)) && !C && (X(F) || (l && Array.isArray(F)))) {
		let e = eg(o),
			t = eg(f),
			r = !v(e.value) && F.length > +e.value,
			s = !v(t.value) && F.length < +t.value;
		if ((r || s) && (T(r, e.message, t.message), !a)) return (w(E[g].message), E);
	}
	if (y && !C && X(F)) {
		let { value: e, message: t } = eg(y);
		if (
			e instanceof RegExp &&
			!F.match(e) &&
			((E[g] = { type: D.pattern, message: t, ref: i, ...R(D.pattern, t) }), !a)
		)
			return (w(t), E);
	}
	if (_) {
		if (P(_)) {
			let e = eb(await _(F, r), k);
			if (e && ((E[g] = { ...e, ...R(D.validate, e.message) }), !a)) return (w(e.message), E);
		} else if (b(_)) {
			let e = {};
			for (let t in _) {
				if (!ef(e) && !a) break;
				let s = eb(await _[t](F, r), k, t);
				s && ((e = { ...s, ...R(t, s.message) }), a || w(s.message), a && (E[g] = e));
			}
			if (!ef(e) && ((E[g] = { ref: k, ...e }), !a)) return E;
		}
	}
	let N = E[g];
	return (w(!N || N.message), E);
};
/** @line 878 */
(message) => {
	if (shouldUseNativeValidation && isFunction(inputRef.reportValidity)) {
		const validationRef =
			(refs === null || refs === void 0
				? void 0
				: refs.find((ref2) => !ref2.disabled && isFunction(ref2.reportValidity))) || inputRef;
		const validityMessage = isBoolean(message) ? "" : message || "";
		if (refs) {
			refs.forEach(
				(ref2) => isFunction(ref2.setCustomValidity) && ref2.setCustomValidity(validityMessage),
			);
		} else {
			inputRef.setCustomValidity(validityMessage);
		}
		validationRef.reportValidity();
	}
};
/** @line 878 */
(A) => {
	if (i && ne(k.reportValidity)) {
		let F = b?.find(($) => !$.disabled && ne($.reportValidity)) || k,
			x = ce(A) ? "" : A || "";
		(b
			? b.forEach(($) => ne($.setCustomValidity) && $.setCustomValidity(x))
			: k.setCustomValidity(x),
			F.reportValidity());
	}
};
/** @line 878 */
(e) => {
	if (s && P(k.reportValidity)) {
		let t = (null == n ? void 0 : n.find((e) => !e.disabled && P(e.reportValidity))) || k,
			r = I(e) ? "" : e || "";
		(n
			? n.forEach((e) => P(e.setCustomValidity) && e.setCustomValidity(r))
			: k.setCustomValidity(r),
			t.reportValidity());
	}
};
/** @line 905 */
(
	exceedMax,
	maxLengthMessage,
	minLengthMessage,
	maxType = INPUT_VALIDATION_RULES.maxLength,
	minType = INPUT_VALIDATION_RULES.minLength,
) => {
	const message = exceedMax ? maxLengthMessage : minLengthMessage;
	error[name] = {
		type: exceedMax ? maxType : minType,
		message,
		ref,
		...appendErrorsCurry(exceedMax ? maxType : minType, message),
	};
};
/** @line 1092 */
(data, from, to) => {
	if (!Array.isArray(data)) {
		return [];
	}
	if (isUndefined(data[to])) {
		data[to] = void 0;
	}
	data.splice(to, 0, data.splice(from, 1)[0]);
	return data;
};
/** @line 1092 */
(e, r, t) =>
	Array.isArray(e) ? (O(e[t]) && (e[t] = void 0), e.splice(t, 0, e.splice(r, 1)[0]), e) : [];
/** @line 1110 */
(function removeAtIndexes(data, indexes) {
	let i = 0;
	const temp = [...data];
	for (const index of indexes) {
		temp.splice(index - i, 1);
		i++;
	}
	return compact(temp).length ? temp : [];
});
/** @line 1127 */
(function baseGet(object, updatePath) {
	const length = updatePath.length - 1;
	let index = 0;
	while (index < length) {
		if (isNullOrUndefined(object)) {
			object = void 0;
			break;
		}
		object = object[updatePath[index]];
		index++;
	}
	return object;
});
/** @line 1140 */
(function isEmptyArray(obj) {
	for (const key in obj) {
		if (obj.hasOwnProperty(key) && !isUndefined(obj[key])) {
			return false;
		}
	}
	return true;
});
/** @line 1148 */
(function unset(object, path) {
	if (!isObject(object) && !Array.isArray(object)) {
		return object;
	}
	if (isString(path) && Object.prototype.hasOwnProperty.call(object, path)) {
		delete object[path];
		return object;
	}
	const paths = Array.isArray(path) ? path : isKey(path) ? [path] : stringToPath(path);
	if (paths.some((segment) => PROTOTYPE_KEYWORDS.includes(String(segment)))) {
		return object;
	}
	const childObject = paths.length === 1 ? object : baseGet(object, paths);
	const index = paths.length - 1;
	const key = paths[index];
	if (childObject && (isObject(childObject) || Array.isArray(childObject))) {
		delete childObject[key];
	}
	if (
		index !== 0 &&
		((isObject(childObject) && isEmptyObject(childObject)) ||
			(Array.isArray(childObject) && isEmptyArray(childObject)))
	) {
		unset(object, paths.slice(0, -1));
	}
	return object;
});
/** @line 1148 */
(function Z(e, r) {
	if (!z(e) && !Array.isArray(e)) return e;
	if (ie(r) && Object.prototype.hasOwnProperty.call(e, r)) return (delete e[r], e);
	let t = Array.isArray(r) ? r : je(r) ? [r] : ke(r);
	if (t.some((l) => Bt.includes(String(l)))) return e;
	let s = t.length === 1 ? e : en(e, t),
		i = t.length - 1,
		o = t[i];
	return (
		s && (z(s) || Array.isArray(s)) && delete s[o],
		i !== 0 && ((z(s) && re(s)) || (Array.isArray(s) && tn(s))) && Z(e, t.slice(0, -1)),
		e
	);
});
/** @line 1148 */
(function eD(e, t) {
	if (!b(e) && !Array.isArray(e)) return e;
	if (X(t) && Object.prototype.hasOwnProperty.call(e, t)) return (delete e[t], e);
	let r = Array.isArray(t) ? t : L.test(t) ? [t] : A(t);
	if (r.some((e) => M.includes(String(e)))) return e;
	let a =
			1 === r.length
				? e
				: (function (e, t) {
						let r = t.length - 1,
							a = 0;
						for (; a < r;) {
							if (v(e)) {
								e = void 0;
								break;
							}
							((e = e[t[a]]), a++);
						}
						return e;
					})(e, r),
		s = r.length - 1,
		l = r[s];
	return (
		a && (b(a) || Array.isArray(a)) && delete a[l],
		0 !== s &&
			((b(a) && ef(a)) ||
				(Array.isArray(a) &&
					(function (e) {
						for (let t in e) if (e.hasOwnProperty(t) && !$(e[t])) return !1;
						return !0;
					})(a))) &&
			eD(e, r.slice(0, -1)),
		e
	);
});
/** @line 1195 */
(function useFieldArray(props) {
	const formControl = useFormControlContext();
	const { control = formControl, name, keyName = "id", disabled, shouldUnregister, rules } = props;
	const getCurrentFieldArray = () => control._getFieldArray(name);
	const [fields, setFields] = import_react.default.useState(getCurrentFieldArray);
	const ids = import_react.default.useRef(control._getFieldArray(name).map(generateId));
	const _actioned = import_react.default.useRef(false);
	const _addedIds = import_react.default.useRef(/* @__PURE__ */ new Set());
	const generateAddedId = () => {
		const id = generateId();
		_addedIds.current.add(id);
		return id;
	};
	const { resyncIfNeeded, snapshot } = useResyncOnReconnect(getCurrentFieldArray);
	const _prevControl = import_react.default.useRef(control);
	const _prevName = import_react.default.useRef(name);
	const _rules = import_react.default.useRef({ control, name, rules });
	if (!disabled) {
		control._names.array.add(name);
	}
	import_react.default.useMemo(() => {
		if (!disabled && fields) {
			if (
				rules ||
				(_rules.current.rules && _rules.current.control === control && _rules.current.name === name)
			) {
				control.register(name, rules);
			}
			_rules.current = { control, name, rules };
		}
	}, [control, name, fields, rules, disabled]);
	useIsomorphicLayoutEffect(() => {
		if (disabled) {
			return;
		}
		if (_prevControl.current === control && _prevName.current === name) {
			resyncIfNeeded(true, getCurrentFieldArray, (fieldValues) => {
				setFields(fieldValues);
				ids.current = fieldValues.map(generateId);
			});
		} else {
			_prevControl.current = control;
			_prevName.current = name;
			const fieldValues = getCurrentFieldArray();
			if (!deepEqual(fields, fieldValues)) {
				setFields(fieldValues);
				ids.current = fieldValues.map(generateId);
			}
			snapshot(true, getCurrentFieldArray);
		}
		const unsubscribe = control._subjects.array.subscribe({
			next: ({ values, name: fieldArrayName }) => {
				if (fieldArrayName === name || !fieldArrayName) {
					const fieldValues = get(values, name);
					if (Array.isArray(fieldValues)) {
						setFields(fieldValues);
						ids.current = fieldValues.map(generateId);
					} else {
						setFields([]);
						ids.current = [];
					}
				}
			},
		}).unsubscribe;
		return () => {
			unsubscribe();
			snapshot(true, getCurrentFieldArray);
		};
	}, [control, name, disabled, resyncIfNeeded, snapshot]);
	const updateValues = import_react.default.useCallback(
		(updatedFieldArrayValues) => {
			_actioned.current = true;
			control._setFieldArray(name, updatedFieldArrayValues);
		},
		[control, name],
	);
	const append = (value, options) => {
		if (disabled) {
			return;
		}
		const appendValue = convertToArrayPayload(cloneObject(value));
		const updatedFieldArrayValues = appendAt(control._getFieldArray(name), appendValue);
		control._names.focus = getFocusFieldName(name, updatedFieldArrayValues.length - 1, options);
		ids.current = appendAt(ids.current, appendValue.map(generateAddedId));
		updateValues(updatedFieldArrayValues);
		setFields(updatedFieldArrayValues);
		control._setFieldArray(name, updatedFieldArrayValues, appendAt, {
			argA: fillEmptyArray(value),
		});
	};
	const prepend = (value, options) => {
		if (disabled) {
			return;
		}
		const prependValue = convertToArrayPayload(cloneObject(value));
		const updatedFieldArrayValues = prependAt(control._getFieldArray(name), prependValue);
		control._names.focus = getFocusFieldName(name, 0, options);
		ids.current = prependAt(ids.current, prependValue.map(generateAddedId));
		updateValues(updatedFieldArrayValues);
		setFields(updatedFieldArrayValues);
		control._setFieldArray(name, updatedFieldArrayValues, prependAt, {
			argA: fillEmptyArray(value),
		});
	};
	const remove = (index) => {
		if (disabled) {
			return;
		}
		const values = control._getFieldArray(name);
		const indexes = isUndefined(index)
			? void 0
			: convertToArrayPayload(index).map((i) => (i < 0 ? Math.max(0, values.length + i) : i));
		const updatedFieldArrayValues = removeArrayAt(values, indexes);
		ids.current = removeArrayAt(ids.current, indexes);
		updateValues(updatedFieldArrayValues);
		setFields(updatedFieldArrayValues);
		control._setFieldArray(name, updatedFieldArrayValues, removeArrayAt, {
			argA: indexes,
		});
	};
	const insert$1 = (index, value, options) => {
		if (disabled) {
			return;
		}
		const insertValue = convertToArrayPayload(cloneObject(value));
		const updatedFieldArrayValues = insert(control._getFieldArray(name), index, insertValue);
		control._names.focus = getFocusFieldName(name, index, options);
		ids.current = insert(ids.current, index, insertValue.map(generateAddedId));
		updateValues(updatedFieldArrayValues);
		setFields(updatedFieldArrayValues);
		control._setFieldArray(name, updatedFieldArrayValues, insert, {
			argA: index,
			argB: fillEmptyArray(value),
		});
	};
	const swap = (indexA, indexB) => {
		if (disabled) {
			return;
		}
		const updatedFieldArrayValues = control._getFieldArray(name);
		swapArrayAt(updatedFieldArrayValues, indexA, indexB);
		swapArrayAt(ids.current, indexA, indexB);
		updateValues(updatedFieldArrayValues);
		setFields(updatedFieldArrayValues);
		control._setFieldArray(
			name,
			updatedFieldArrayValues,
			swapArrayAt,
			{
				argA: indexA,
				argB: indexB,
			},
			false,
		);
	};
	const move = (from, to) => {
		if (disabled) {
			return;
		}
		const updatedFieldArrayValues = control._getFieldArray(name);
		moveArrayAt(updatedFieldArrayValues, from, to);
		moveArrayAt(ids.current, from, to);
		updateValues(updatedFieldArrayValues);
		setFields(updatedFieldArrayValues);
		control._setFieldArray(
			name,
			updatedFieldArrayValues,
			moveArrayAt,
			{
				argA: from,
				argB: to,
			},
			false,
		);
	};
	const update = (index, value) => {
		if (disabled) {
			return;
		}
		const updateValue = cloneObject(value);
		const updatedFieldArrayValues = updateAt(control._getFieldArray(name), index, updateValue);
		ids.current = [...updatedFieldArrayValues].map((item, i) =>
			!item || i === index ? generateId() : ids.current[i],
		);
		updateValues(updatedFieldArrayValues);
		setFields([...updatedFieldArrayValues]);
		control._setFieldArray(name, updatedFieldArrayValues, updateAt, {
			argA: index,
			argB: fillEmptyArray(value),
		});
	};
	const replace = (value) => {
		if (disabled) {
			return;
		}
		const updatedFieldArrayValues = convertToArrayPayload(cloneObject(value));
		ids.current = updatedFieldArrayValues.map(generateId);
		updateValues([...updatedFieldArrayValues]);
		setFields([...updatedFieldArrayValues]);
		control._setFieldArray(
			name,
			[...updatedFieldArrayValues],
			(data) => (Array.isArray(data) ? data.slice(0, updatedFieldArrayValues.length) : data),
			{},
		);
	};
	import_react.default.useEffect(() => {
		if (disabled) {
			control._state.actionArrayLengths.delete(name);
			return;
		}
		control._state.action = false;
		control._state.actionArrayLengths.delete(name);
		const addedIds = _addedIds.current;
		_addedIds.current = /* @__PURE__ */ new Set();
		isWatched(name, control._names) &&
			control._subjects.state.next({
				...control._formState,
			});
		const validationModes = getValidationModes(control._options.mode);
		const reValidateModes = getValidationModes(control._options.reValidateMode);
		if (
			_actioned.current &&
			(!validationModes.isOnSubmit || control._formState.isSubmitted) &&
			!(control._formState.isSubmitted && reValidateModes.isOnSubmit) &&
			(!validationModes.isOnBlur || (control._formState.isSubmitted && reValidateModes.isOnChange))
		) {
			const fieldArrayValues = get(control._formValues, name);
			const fieldArrayVersion = control._state.fieldArrayVersion;
			const isStale = () =>
				fieldArrayValues !== get(control._formValues, name) ||
				fieldArrayVersion !== control._state.fieldArrayVersion;
			if (control._options.resolver) {
				control._runSchema([name]).then((result) => {
					control._updateIsValidating([name]);
					if (isStale()) {
						return;
					}
					const existingError = get(control._formState.errors, name);
					const resultError = cloneObject(get(result.errors, name));
					if (resultError) {
						for (const key of Object.keys(resultError)) {
							if (
								!Number.isNaN(+key) &&
								addedIds.has(ids.current[+key]) &&
								!(existingError && existingError[key])
							) {
								delete resultError[key];
							}
						}
					}
					const error = resultError && Object.keys(resultError).length ? resultError : void 0;
					if (!deepEqual(existingError, error, true)) {
						if (error) {
							isObject(error) && !Object.keys(error).some((key) => !Number.isNaN(+key))
								? updateFieldArrayRootError(control._formState.errors, { [name]: error }, name)
								: set(control._formState.errors, name, error);
						} else {
							unset(control._formState.errors, name);
						}
						control._formState.errors = { ...control._formState.errors };
						control._subjects.state.next({
							errors: control._formState.errors,
						});
					}
				});
			} else {
				const field = get(control._fields, name);
				if (field && field._f) {
					validateField(
						field,
						control._names.disabled,
						control._formValues,
						control._options.criteriaMode === VALIDATION_MODE.all,
						control._options.shouldUseNativeValidation,
						true,
					).then((error) => {
						if (isStale()) {
							return;
						}
						if (!isEmptyObject(error)) {
							updateFieldArrayRootError(control._formState.errors, error, name);
							control._formState.errors = { ...control._formState.errors };
							control._subjects.state.next({
								errors: control._formState.errors,
							});
						} else {
							const existingError = get(control._formState.errors, name);
							if (existingError && existingError[ROOT_ERROR_TYPE]) {
								unset(control._formState.errors, `${name}.${ROOT_ERROR_TYPE}`);
								control._formState.errors = { ...control._formState.errors };
								control._subjects.state.next({
									errors: control._formState.errors,
								});
							}
						}
					});
				}
			}
		}
		_actioned.current &&
			control._subjects.state.next({
				name,
				values: cloneObject(control._formValues),
			});
		control._names.focus &&
			iterateFieldsByAction(control._fields, (ref, key) => {
				if (control._names.focus && key.startsWith(control._names.focus) && isFocusable(ref)) {
					ref.focus();
					return 1;
				}
				return;
			});
		control._names.focus = "";
		control._setValid();
		_actioned.current = false;
	}, [fields, name, control, disabled]);
	import_react.default.useEffect(() => {
		const updateMounted = (name2, value) => {
			const field = get(control._fields, name2);
			if (field && field._f) {
				field._f.mount = value;
			}
		};
		if (!disabled) {
			updateMounted(name, true);
			isUndefined(get(control._formValues, name)) && control._setFieldArray(name);
		}
		return () => {
			control._state.actionArrayLengths.delete(name);
			control._state.actionArrayLengths.size || (control._state.action = false);
			if (disabled) {
				return;
			}
			const shouldKeepFieldArrayValues = !(control._options.shouldUnregister || shouldUnregister);
			if (_actioned.current && shouldKeepFieldArrayValues) {
				control._subjects.state.next({
					name,
					values: cloneObject(control._formValues),
				});
			}
			if (
				!shouldKeepFieldArrayValues &&
				control._state.action &&
				[...control._state.actionArrayLengths.keys()].some((arrayName) =>
					name.startsWith(arrayName + "."),
				)
			) {
				return;
			}
			shouldKeepFieldArrayValues ? updateMounted(name, false) : control.unregister(name);
		};
	}, [name, control, keyName, shouldUnregister, disabled]);
	return {
		swap: import_react.default.useCallback(swap, [updateValues, name, control, disabled]),
		move: import_react.default.useCallback(move, [updateValues, name, control, disabled]),
		prepend: import_react.default.useCallback(prepend, [updateValues, name, control, disabled]),
		append: import_react.default.useCallback(append, [updateValues, name, control, disabled]),
		remove: import_react.default.useCallback(remove, [updateValues, name, control, disabled]),
		insert: import_react.default.useCallback(insert$1, [updateValues, name, control, disabled]),
		update: import_react.default.useCallback(update, [updateValues, name, control, disabled]),
		replace: import_react.default.useCallback(replace, [updateValues, name, control, disabled]),
		fields: import_react.default.useMemo(
			() =>
				fields.map((field, index) => ({
					...field,
					...(isBoolean(disabled) ? { disabled } : {}),
					[keyName]: ids.current[index] || generateId(),
				})),
			[fields, keyName, disabled],
		),
	};
});
/** @line 1195 */
(function zr(e) {
	let r = Be(),
		{ control: t = r, name: s, keyName: i = "id", disabled: o, shouldUnregister: l, rules: b } = e,
		d = () => t._getFieldArray(s),
		[y, T] = v.default.useState(d),
		S = v.default.useRef(t._getFieldArray(s).map(Ee)),
		P = v.default.useRef(!1),
		K = v.default.useRef(new Set()),
		Y = () => {
			let R = Ee();
			return (K.current.add(R), R);
		},
		{ resyncIfNeeded: j, snapshot: U } = ut(d),
		M = v.default.useRef(t),
		G = v.default.useRef(s),
		V = v.default.useRef({ control: t, name: s, rules: b });
	(o || t._names.array.add(s),
		v.default.useMemo(() => {
			!o &&
				y &&
				((b || (V.current.rules && V.current.control === t && V.current.name === s)) &&
					t.register(s, b),
				(V.current = { control: t, name: s, rules: b }));
		}, [t, s, y, b, o]),
		ot(() => {
			if (o) return;
			if (M.current === t && G.current === s)
				j(!0, d, (A) => {
					(T(A), (S.current = A.map(Ee)));
				});
			else {
				((M.current = t), (G.current = s));
				let A = d();
				(ue(y, A) || (T(A), (S.current = A.map(Ee))), U(!0, d));
			}
			let R = t._subjects.array.subscribe({
				next: ({ values: A, name: F }) => {
					if (F === s || !F) {
						let x = h(A, s);
						Array.isArray(x) ? (T(x), (S.current = x.map(Ee))) : (T([]), (S.current = []));
					}
				},
			}).unsubscribe;
			return () => {
				(R(), U(!0, d));
			};
		}, [t, s, o, j, U]));
	let k = v.default.useCallback(
			(R) => {
				((P.current = !0), t._setFieldArray(s, R));
			},
			[t, s],
		),
		ee = (R, A) => {
			if (o) return;
			let F = ye(N(R)),
				x = xt(t._getFieldArray(s), F);
			((t._names.focus = St(s, x.length - 1, A)),
				(S.current = xt(S.current, F.map(Y))),
				k(x),
				T(x),
				t._setFieldArray(s, x, xt, { argA: Qe(R) }));
		},
		w = (R, A) => {
			if (o) return;
			let F = ye(N(R)),
				x = Rt(t._getFieldArray(s), F);
			((t._names.focus = St(s, 0, A)),
				(S.current = Rt(S.current, F.map(Y))),
				k(x),
				T(x),
				t._setFieldArray(s, x, Rt, { argA: Qe(R) }));
		},
		C = (R) => {
			if (o) return;
			let A = t._getFieldArray(s),
				F = O(R) ? void 0 : ye(R).map(($) => ($ < 0 ? Math.max(0, A.length + $) : $)),
				x = Tt(A, F);
			((S.current = Tt(S.current, F)), k(x), T(x), t._setFieldArray(s, x, Tt, { argA: F }));
		},
		oe = (R, A, F) => {
			if (o) return;
			let x = ye(N(A)),
				$ = wt(t._getFieldArray(s), R, x);
			((t._names.focus = St(s, R, F)),
				(S.current = wt(S.current, R, x.map(Y))),
				k($),
				T($),
				t._setFieldArray(s, $, wt, { argA: R, argB: Qe(A) }));
		},
		ae = (R, A) => {
			if (o) return;
			let F = t._getFieldArray(s);
			(Ot(F, R, A),
				Ot(S.current, R, A),
				k(F),
				T(F),
				t._setFieldArray(s, F, Ot, { argA: R, argB: A }, !1));
		},
		Q = (R, A) => {
			if (o) return;
			let F = t._getFieldArray(s);
			(Ct(F, R, A),
				Ct(S.current, R, A),
				k(F),
				T(F),
				t._setFieldArray(s, F, Ct, { argA: R, argB: A }, !1));
		},
		W = (R, A) => {
			if (o) return;
			let F = N(A),
				x = Rr(t._getFieldArray(s), R, F);
			((S.current = [...x].map(($, X) => (!$ || X === R ? Ee() : S.current[X]))),
				k(x),
				T([...x]),
				t._setFieldArray(s, x, Rr, { argA: R, argB: Qe(A) }));
		},
		B = (R) => {
			if (o) return;
			let A = ye(N(R));
			((S.current = A.map(Ee)),
				k([...A]),
				T([...A]),
				t._setFieldArray(s, [...A], (F) => (Array.isArray(F) ? F.slice(0, A.length) : F), {}));
		};
	return (
		v.default.useEffect(() => {
			if (o) {
				t._state.actionArrayLengths.delete(s);
				return;
			}
			((t._state.action = !1), t._state.actionArrayLengths.delete(s));
			let R = K.current;
			((K.current = new Set()), Xe(s, t._names) && t._subjects.state.next({ ...t._formState }));
			let A = Oe(t._options.mode),
				F = Oe(t._options.reValidateMode);
			if (
				P.current &&
				(!A.isOnSubmit || t._formState.isSubmitted) &&
				!(t._formState.isSubmitted && F.isOnSubmit) &&
				(!A.isOnBlur || (t._formState.isSubmitted && F.isOnChange))
			) {
				let x = h(t._formValues, s),
					$ = t._state.fieldArrayVersion,
					X = () => x !== h(t._formValues, s) || $ !== t._state.fieldArrayVersion;
				if (t._options.resolver)
					t._runSchema([s]).then((le) => {
						if ((t._updateIsValidating([s]), X())) return;
						let _e = h(t._formState.errors, s),
							de = N(h(le.errors, s));
						if (de)
							for (let be of Object.keys(de))
								!Number.isNaN(+be) && R.has(S.current[+be]) && !(_e && _e[be]) && delete de[be];
						let ge = de && Object.keys(de).length ? de : void 0;
						ue(_e, ge, !0) ||
							(ge
								? z(ge) && !Object.keys(ge).some((be) => !Number.isNaN(+be))
									? et(t._formState.errors, { [s]: ge }, s)
									: H(t._formState.errors, s, ge)
								: Z(t._formState.errors, s),
							(t._formState.errors = { ...t._formState.errors }),
							t._subjects.state.next({ errors: t._formState.errors }));
					});
				else {
					let le = h(t._fields, s);
					le &&
						le._f &&
						Lt(
							le,
							t._names.disabled,
							t._formValues,
							t._options.criteriaMode === he.all,
							t._options.shouldUseNativeValidation,
							!0,
						).then((_e) => {
							if (!X())
								if (!re(_e))
									(et(t._formState.errors, _e, s),
										(t._formState.errors = { ...t._formState.errors }),
										t._subjects.state.next({ errors: t._formState.errors }));
								else {
									let de = h(t._formState.errors, s);
									de &&
										de[$e] &&
										(Z(t._formState.errors, `${s}.${$e}`),
										(t._formState.errors = { ...t._formState.errors }),
										t._subjects.state.next({ errors: t._formState.errors }));
								}
						});
				}
			}
			(P.current && t._subjects.state.next({ name: s, values: N(t._formValues) }),
				t._names.focus &&
					pe(t._fields, (x, $) => {
						if (t._names.focus && $.startsWith(t._names.focus) && qr(x)) return (x.focus(), 1);
					}),
				(t._names.focus = ""),
				t._setValid(),
				(P.current = !1));
		}, [y, s, t, o]),
		v.default.useEffect(() => {
			let R = (A, F) => {
				let x = h(t._fields, A);
				x && x._f && (x._f.mount = F);
			};
			return (
				o || (R(s, !0), O(h(t._formValues, s)) && t._setFieldArray(s)),
				() => {
					if (
						(t._state.actionArrayLengths.delete(s),
						t._state.actionArrayLengths.size || (t._state.action = !1),
						o)
					)
						return;
					let A = !(t._options.shouldUnregister || l);
					(P.current && A && t._subjects.state.next({ name: s, values: N(t._formValues) }),
						!(
							!A &&
							t._state.action &&
							[...t._state.actionArrayLengths.keys()].some((F) => s.startsWith(F + "."))
						) && (A ? R(s, !1) : t.unregister(s)));
				}
			);
		}, [s, t, i, l, o]),
		{
			swap: v.default.useCallback(ae, [k, s, t, o]),
			move: v.default.useCallback(Q, [k, s, t, o]),
			prepend: v.default.useCallback(w, [k, s, t, o]),
			append: v.default.useCallback(ee, [k, s, t, o]),
			remove: v.default.useCallback(C, [k, s, t, o]),
			insert: v.default.useCallback(oe, [k, s, t, o]),
			update: v.default.useCallback(W, [k, s, t, o]),
			replace: v.default.useCallback(B, [k, s, t, o]),
			fields: v.default.useMemo(
				() =>
					y.map((R, A) => ({ ...R, ...(ce(o) ? { disabled: o } : {}), [i]: S.current[A] || Ee() })),
				[y, i, o],
			),
		}
	);
});
/** @line 1195 */
(function eT(e) {
	let t = y.default.useContext(B),
		{ control: r = t, name: a, keyName: s = "id", disabled: l, shouldUnregister: i, rules: n } = e,
		u = () => r._getFieldArray(a),
		[o, f] = y.default.useState(u),
		d = y.default.useRef(r._getFieldArray(a).map(es)),
		c = y.default.useRef(!1),
		m = y.default.useRef(new Set()),
		p = () => {
			let e = es();
			return (m.current.add(e), e);
		},
		{ resyncIfNeeded: h, snapshot: v } = K(u),
		_ = y.default.useRef(r),
		g = y.default.useRef(a),
		V = y.default.useRef({ control: r, name: a, rules: n });
	(l || r._names.array.add(a),
		y.default.useMemo(() => {
			!l &&
				o &&
				((n || (V.current.rules && V.current.control === r && V.current.name === a)) &&
					r.register(a, n),
				(V.current = { control: r, name: a, rules: n }));
		}, [r, a, o, n, l]),
		q(() => {
			if (l) return;
			if (_.current === r && g.current === a)
				h(!0, u, (e) => {
					(f(e), (d.current = e.map(es)));
				});
			else {
				((_.current = r), (g.current = a));
				let e = u();
				(J(o, e) || (f(e), (d.current = e.map(es))), v(!0, u));
			}
			let e = r._subjects.array.subscribe({
				next: ({ values: e, name: t }) => {
					if (t === a || !t) {
						let t = U(e, a);
						Array.isArray(t) ? (f(t), (d.current = t.map(es))) : (f([]), (d.current = []));
					}
				},
			}).unsubscribe;
			return () => {
				(e(), v(!0, u));
			};
		}, [r, a, l, h, v]));
	let A = y.default.useCallback(
		(e) => {
			((c.current = !0), r._setFieldArray(a, e));
		},
		[r, a],
	);
	return (
		y.default.useEffect(() => {
			if (l) return void r._state.actionArrayLengths.delete(a);
			((r._state.action = !1), r._state.actionArrayLengths.delete(a));
			let e = m.current;
			((m.current = new Set()), en(a, r._names) && r._subjects.state.next({ ...r._formState }));
			let t = ei(r._options.mode),
				s = ei(r._options.reValidateMode);
			if (
				c.current &&
				(!t.isOnSubmit || r._formState.isSubmitted) &&
				!(r._formState.isSubmitted && s.isOnSubmit) &&
				(!t.isOnBlur || (r._formState.isSubmitted && s.isOnChange))
			) {
				let t = U(r._formValues, a),
					s = r._state.fieldArrayVersion,
					l = () => t !== U(r._formValues, a) || s !== r._state.fieldArrayVersion;
				if (r._options.resolver)
					r._runSchema([a]).then((t) => {
						if ((r._updateIsValidating([a]), l())) return;
						let s = U(r._formState.errors, a),
							i = k(U(t.errors, a));
						if (i)
							for (let t of Object.keys(i))
								!Number.isNaN(+t) && e.has(d.current[+t]) && !(s && s[t]) && delete i[t];
						let n = i && Object.keys(i).length ? i : void 0;
						J(s, n, !0) ||
							(n
								? b(n) && !Object.keys(n).some((e) => !Number.isNaN(+e))
									? eo(r._formState.errors, { [a]: n }, a)
									: H(r._formState.errors, a, n)
								: eD(r._formState.errors, a),
							(r._formState.errors = { ...r._formState.errors }),
							r._subjects.state.next({ errors: r._formState.errors }));
					});
				else {
					let e = U(r._fields, a);
					e &&
						e._f &&
						eV(
							e,
							r._names.disabled,
							r._formValues,
							"all" === r._options.criteriaMode,
							r._options.shouldUseNativeValidation,
							!0,
						).then((e) => {
							if (!l())
								if (ef(e)) {
									let e = U(r._formState.errors, a);
									e &&
										e[N] &&
										(eD(r._formState.errors, `${a}.${N}`),
										(r._formState.errors = { ...r._formState.errors }),
										r._subjects.state.next({ errors: r._formState.errors }));
								} else
									(eo(r._formState.errors, e, a),
										(r._formState.errors = { ...r._formState.errors }),
										r._subjects.state.next({ errors: r._formState.errors }));
						});
				}
			}
			(c.current && r._subjects.state.next({ name: a, values: k(r._formValues) }),
				r._names.focus &&
					eu(r._fields, (e, t) => {
						if (r._names.focus && t.startsWith(r._names.focus) && ek(e)) return (e.focus(), 1);
					}),
				(r._names.focus = ""),
				r._setValid(),
				(c.current = !1));
		}, [o, a, r, l]),
		y.default.useEffect(() => {
			let e = (e, t) => {
				let a = U(r._fields, e);
				a && a._f && (a._f.mount = t);
			};
			return (
				!l && (e(a, !0), $(U(r._formValues, a)) && r._setFieldArray(a)),
				() => {
					if (
						(r._state.actionArrayLengths.delete(a),
						r._state.actionArrayLengths.size || (r._state.action = !1),
						l)
					)
						return;
					let t = !(r._options.shouldUnregister || i);
					(c.current && t && r._subjects.state.next({ name: a, values: k(r._formValues) }),
						(!t &&
							r._state.action &&
							[...r._state.actionArrayLengths.keys()].some((e) => a.startsWith(e + "."))) ||
							(t ? e(a, !1) : r.unregister(a)));
				}
			);
		}, [a, r, s, i, l]),
		{
			swap: y.default.useCallback(
				(e, t) => {
					if (l) return;
					let s = r._getFieldArray(a);
					(eC(s, e, t),
						eC(d.current, e, t),
						A(s),
						f(s),
						r._setFieldArray(a, s, eC, { argA: e, argB: t }, !1));
				},
				[A, a, r, l],
			),
			move: y.default.useCallback(
				(e, t) => {
					if (l) return;
					let s = r._getFieldArray(a);
					(ew(s, e, t),
						ew(d.current, e, t),
						A(s),
						f(s),
						r._setFieldArray(a, s, ew, { argA: e, argB: t }, !1));
				},
				[A, a, r, l],
			),
			prepend: y.default.useCallback(
				(e, t) => {
					if (l) return;
					let s = eA(k(e)),
						i = eE(r._getFieldArray(a), s);
					((r._names.focus = el(a, 0, t)),
						(d.current = eE(d.current, s.map(p))),
						A(i),
						f(i),
						r._setFieldArray(a, i, eE, { argA: ex(e) }));
				},
				[A, a, r, l],
			),
			append: y.default.useCallback(
				(e, t) => {
					if (l) return;
					let s = eA(k(e)),
						i = eS(r._getFieldArray(a), s);
					((r._names.focus = el(a, i.length - 1, t)),
						(d.current = eS(d.current, s.map(p))),
						A(i),
						f(i),
						r._setFieldArray(a, i, eS, { argA: ex(e) }));
				},
				[A, a, r, l],
			),
			remove: y.default.useCallback(
				(e) => {
					if (l) return;
					let t = r._getFieldArray(a),
						s = $(e) ? void 0 : eA(e).map((e) => (e < 0 ? Math.max(0, t.length + e) : e)),
						i = ej(t, s);
					((d.current = ej(d.current, s)), A(i), f(i), r._setFieldArray(a, i, ej, { argA: s }));
				},
				[A, a, r, l],
			),
			insert: y.default.useCallback(
				(e, t, s) => {
					if (l) return;
					let i = eA(k(t)),
						n = eF(r._getFieldArray(a), e, i);
					((r._names.focus = el(a, e, s)),
						(d.current = eF(d.current, e, i.map(p))),
						A(n),
						f(n),
						r._setFieldArray(a, n, eF, { argA: e, argB: ex(t) }));
				},
				[A, a, r, l],
			),
			update: y.default.useCallback(
				(e, t) => {
					if (l) return;
					let s = k(t),
						i = eR(r._getFieldArray(a), e, s);
					((d.current = [...i].map((t, r) => (t && r !== e ? d.current[r] : es()))),
						A(i),
						f([...i]),
						r._setFieldArray(a, i, eR, { argA: e, argB: ex(t) }));
				},
				[A, a, r, l],
			),
			replace: y.default.useCallback(
				(e) => {
					if (l) return;
					let t = eA(k(e));
					((d.current = t.map(es)),
						A([...t]),
						f([...t]),
						r._setFieldArray(a, [...t], (e) => (Array.isArray(e) ? e.slice(0, t.length) : e), {}));
				},
				[A, a, r, l],
			),
			fields: y.default.useMemo(
				() =>
					o.map((e, t) => ({ ...e, ...(I(l) ? { disabled: l } : {}), [s]: d.current[t] || es() })),
				[o, s, l],
			),
		}
	);
});
/** @line 1215 */
() => {
	if (!disabled && fields) {
		if (
			rules ||
			(_rules.current.rules && _rules.current.control === control && _rules.current.name === name)
		) {
			control.register(name, rules);
		}
		_rules.current = { control, name, rules };
	}
};
/** @line 1215 */
() => {
	!o &&
		y &&
		((b || (V.current.rules && V.current.control === t && V.current.name === s)) &&
			t.register(s, b),
		(V.current = { control: t, name: s, rules: b }));
};
/** @line 1226 */
() => {
	if (disabled) {
		return;
	}
	if (_prevControl.current === control && _prevName.current === name) {
		resyncIfNeeded(true, getCurrentFieldArray, (fieldValues) => {
			setFields(fieldValues);
			ids.current = fieldValues.map(generateId);
		});
	} else {
		_prevControl.current = control;
		_prevName.current = name;
		const fieldValues = getCurrentFieldArray();
		if (!deepEqual(fields, fieldValues)) {
			setFields(fieldValues);
			ids.current = fieldValues.map(generateId);
		}
		snapshot(true, getCurrentFieldArray);
	}
	const unsubscribe = control._subjects.array.subscribe({
		next: ({ values, name: fieldArrayName }) => {
			if (fieldArrayName === name || !fieldArrayName) {
				const fieldValues = get(values, name);
				if (Array.isArray(fieldValues)) {
					setFields(fieldValues);
					ids.current = fieldValues.map(generateId);
				} else {
					setFields([]);
					ids.current = [];
				}
			}
		},
	}).unsubscribe;
	return () => {
		unsubscribe();
		snapshot(true, getCurrentFieldArray);
	};
};
/** @line 1226 */
() => {
	if (o) return;
	if (M.current === t && G.current === s)
		j(!0, d, (A) => {
			(T(A), (S.current = A.map(Ee)));
		});
	else {
		((M.current = t), (G.current = s));
		let A = d();
		(ue(y, A) || (T(A), (S.current = A.map(Ee))), U(!0, d));
	}
	let R = t._subjects.array.subscribe({
		next: ({ values: A, name: F }) => {
			if (F === s || !F) {
				let x = h(A, s);
				Array.isArray(x) ? (T(x), (S.current = x.map(Ee))) : (T([]), (S.current = []));
			}
		},
	}).unsubscribe;
	return () => {
		(R(), U(!0, d));
	};
};
/** @line 1247 */
({ values, name: fieldArrayName }) => {
	if (fieldArrayName === name || !fieldArrayName) {
		const fieldValues = get(values, name);
		if (Array.isArray(fieldValues)) {
			setFields(fieldValues);
			ids.current = fieldValues.map(generateId);
		} else {
			setFields([]);
			ids.current = [];
		}
	}
};
/** @line 1247 */
({ values: A, name: F }) => {
	if (F === s || !F) {
		let x = h(A, s);
		Array.isArray(x) ? (T(x), (S.current = x.map(Ee))) : (T([]), (S.current = []));
	}
};
/** @line 1270 */
(value, options) => {
	if (disabled) {
		return;
	}
	const appendValue = convertToArrayPayload(cloneObject(value));
	const updatedFieldArrayValues = appendAt(control._getFieldArray(name), appendValue);
	control._names.focus = getFocusFieldName(name, updatedFieldArrayValues.length - 1, options);
	ids.current = appendAt(ids.current, appendValue.map(generateAddedId));
	updateValues(updatedFieldArrayValues);
	setFields(updatedFieldArrayValues);
	control._setFieldArray(name, updatedFieldArrayValues, appendAt, {
		argA: fillEmptyArray(value),
	});
};
/** @line 1270 */
(R, A) => {
	if (o) return;
	let F = ye(N(R)),
		x = xt(t._getFieldArray(s), F);
	((t._names.focus = St(s, x.length - 1, A)),
		(S.current = xt(S.current, F.map(Y))),
		k(x),
		T(x),
		t._setFieldArray(s, x, xt, { argA: Qe(R) }));
};
/** @line 1284 */
(value, options) => {
	if (disabled) {
		return;
	}
	const prependValue = convertToArrayPayload(cloneObject(value));
	const updatedFieldArrayValues = prependAt(control._getFieldArray(name), prependValue);
	control._names.focus = getFocusFieldName(name, 0, options);
	ids.current = prependAt(ids.current, prependValue.map(generateAddedId));
	updateValues(updatedFieldArrayValues);
	setFields(updatedFieldArrayValues);
	control._setFieldArray(name, updatedFieldArrayValues, prependAt, {
		argA: fillEmptyArray(value),
	});
};
/** @line 1284 */
(R, A) => {
	if (o) return;
	let F = ye(N(R)),
		x = Rt(t._getFieldArray(s), F);
	((t._names.focus = St(s, 0, A)),
		(S.current = Rt(S.current, F.map(Y))),
		k(x),
		T(x),
		t._setFieldArray(s, x, Rt, { argA: Qe(R) }));
};
/** @line 1298 */
(index) => {
	if (disabled) {
		return;
	}
	const values = control._getFieldArray(name);
	const indexes = isUndefined(index)
		? void 0
		: convertToArrayPayload(index).map((i) => (i < 0 ? Math.max(0, values.length + i) : i));
	const updatedFieldArrayValues = removeArrayAt(values, indexes);
	ids.current = removeArrayAt(ids.current, indexes);
	updateValues(updatedFieldArrayValues);
	setFields(updatedFieldArrayValues);
	control._setFieldArray(name, updatedFieldArrayValues, removeArrayAt, {
		argA: indexes,
	});
};
/** @line 1298 */
(R) => {
	if (o) return;
	let A = t._getFieldArray(s),
		F = O(R) ? void 0 : ye(R).map(($) => ($ < 0 ? Math.max(0, A.length + $) : $)),
		x = Tt(A, F);
	((S.current = Tt(S.current, F)), k(x), T(x), t._setFieldArray(s, x, Tt, { argA: F }));
};
/** @line 1314 */
(index, value, options) => {
	if (disabled) {
		return;
	}
	const insertValue = convertToArrayPayload(cloneObject(value));
	const updatedFieldArrayValues = insert(control._getFieldArray(name), index, insertValue);
	control._names.focus = getFocusFieldName(name, index, options);
	ids.current = insert(ids.current, index, insertValue.map(generateAddedId));
	updateValues(updatedFieldArrayValues);
	setFields(updatedFieldArrayValues);
	control._setFieldArray(name, updatedFieldArrayValues, insert, {
		argA: index,
		argB: fillEmptyArray(value),
	});
};
/** @line 1314 */
(R, A, F) => {
	if (o) return;
	let x = ye(N(A)),
		$ = wt(t._getFieldArray(s), R, x);
	((t._names.focus = St(s, R, F)),
		(S.current = wt(S.current, R, x.map(Y))),
		k($),
		T($),
		t._setFieldArray(s, $, wt, { argA: R, argB: Qe(A) }));
};
/** @line 1357 */
(index, value) => {
	if (disabled) {
		return;
	}
	const updateValue = cloneObject(value);
	const updatedFieldArrayValues = updateAt(control._getFieldArray(name), index, updateValue);
	ids.current = [...updatedFieldArrayValues].map((item, i) =>
		!item || i === index ? generateId() : ids.current[i],
	);
	updateValues(updatedFieldArrayValues);
	setFields([...updatedFieldArrayValues]);
	control._setFieldArray(name, updatedFieldArrayValues, updateAt, {
		argA: index,
		argB: fillEmptyArray(value),
	});
};
/** @line 1357 */
(R, A) => {
	if (o) return;
	let F = N(A),
		x = Rr(t._getFieldArray(s), R, F);
	((S.current = [...x].map(($, X) => (!$ || X === R ? Ee() : S.current[X]))),
		k(x),
		T([...x]),
		t._setFieldArray(s, x, Rr, { argA: R, argB: Qe(A) }));
};
/** @line 1357 */
(e, t) => {
	if (l) return;
	let s = k(t),
		i = eR(r._getFieldArray(a), e, s);
	((d.current = [...i].map((t, r) => (t && r !== e ? d.current[r] : es()))),
		A(i),
		f([...i]),
		r._setFieldArray(a, i, eR, { argA: e, argB: ex(t) }));
};
/** @line 1371 */
(value) => {
	if (disabled) {
		return;
	}
	const updatedFieldArrayValues = convertToArrayPayload(cloneObject(value));
	ids.current = updatedFieldArrayValues.map(generateId);
	updateValues([...updatedFieldArrayValues]);
	setFields([...updatedFieldArrayValues]);
	control._setFieldArray(
		name,
		[...updatedFieldArrayValues],
		(data) => (Array.isArray(data) ? data.slice(0, updatedFieldArrayValues.length) : data),
		{},
	);
};
/** @line 1371 */
(R) => {
	if (o) return;
	let A = ye(N(R));
	((S.current = A.map(Ee)),
		k([...A]),
		T([...A]),
		t._setFieldArray(s, [...A], (F) => (Array.isArray(F) ? F.slice(0, A.length) : F), {}));
};
/** @line 1383 */
() => {
	if (disabled) {
		control._state.actionArrayLengths.delete(name);
		return;
	}
	control._state.action = false;
	control._state.actionArrayLengths.delete(name);
	const addedIds = _addedIds.current;
	_addedIds.current = /* @__PURE__ */ new Set();
	isWatched(name, control._names) &&
		control._subjects.state.next({
			...control._formState,
		});
	const validationModes = getValidationModes(control._options.mode);
	const reValidateModes = getValidationModes(control._options.reValidateMode);
	if (
		_actioned.current &&
		(!validationModes.isOnSubmit || control._formState.isSubmitted) &&
		!(control._formState.isSubmitted && reValidateModes.isOnSubmit) &&
		(!validationModes.isOnBlur || (control._formState.isSubmitted && reValidateModes.isOnChange))
	) {
		const fieldArrayValues = get(control._formValues, name);
		const fieldArrayVersion = control._state.fieldArrayVersion;
		const isStale = () =>
			fieldArrayValues !== get(control._formValues, name) ||
			fieldArrayVersion !== control._state.fieldArrayVersion;
		if (control._options.resolver) {
			control._runSchema([name]).then((result) => {
				control._updateIsValidating([name]);
				if (isStale()) {
					return;
				}
				const existingError = get(control._formState.errors, name);
				const resultError = cloneObject(get(result.errors, name));
				if (resultError) {
					for (const key of Object.keys(resultError)) {
						if (
							!Number.isNaN(+key) &&
							addedIds.has(ids.current[+key]) &&
							!(existingError && existingError[key])
						) {
							delete resultError[key];
						}
					}
				}
				const error = resultError && Object.keys(resultError).length ? resultError : void 0;
				if (!deepEqual(existingError, error, true)) {
					if (error) {
						isObject(error) && !Object.keys(error).some((key) => !Number.isNaN(+key))
							? updateFieldArrayRootError(control._formState.errors, { [name]: error }, name)
							: set(control._formState.errors, name, error);
					} else {
						unset(control._formState.errors, name);
					}
					control._formState.errors = { ...control._formState.errors };
					control._subjects.state.next({
						errors: control._formState.errors,
					});
				}
			});
		} else {
			const field = get(control._fields, name);
			if (field && field._f) {
				validateField(
					field,
					control._names.disabled,
					control._formValues,
					control._options.criteriaMode === VALIDATION_MODE.all,
					control._options.shouldUseNativeValidation,
					true,
				).then((error) => {
					if (isStale()) {
						return;
					}
					if (!isEmptyObject(error)) {
						updateFieldArrayRootError(control._formState.errors, error, name);
						control._formState.errors = { ...control._formState.errors };
						control._subjects.state.next({
							errors: control._formState.errors,
						});
					} else {
						const existingError = get(control._formState.errors, name);
						if (existingError && existingError[ROOT_ERROR_TYPE]) {
							unset(control._formState.errors, `${name}.${ROOT_ERROR_TYPE}`);
							control._formState.errors = { ...control._formState.errors };
							control._subjects.state.next({
								errors: control._formState.errors,
							});
						}
					}
				});
			}
		}
	}
	_actioned.current &&
		control._subjects.state.next({
			name,
			values: cloneObject(control._formValues),
		});
	control._names.focus &&
		iterateFieldsByAction(control._fields, (ref, key) => {
			if (control._names.focus && key.startsWith(control._names.focus) && isFocusable(ref)) {
				ref.focus();
				return 1;
			}
			return;
		});
	control._names.focus = "";
	control._setValid();
	_actioned.current = false;
};
/** @line 1383 */
() => {
	if (o) {
		t._state.actionArrayLengths.delete(s);
		return;
	}
	((t._state.action = !1), t._state.actionArrayLengths.delete(s));
	let R = K.current;
	((K.current = new Set()), Xe(s, t._names) && t._subjects.state.next({ ...t._formState }));
	let A = Oe(t._options.mode),
		F = Oe(t._options.reValidateMode);
	if (
		P.current &&
		(!A.isOnSubmit || t._formState.isSubmitted) &&
		!(t._formState.isSubmitted && F.isOnSubmit) &&
		(!A.isOnBlur || (t._formState.isSubmitted && F.isOnChange))
	) {
		let x = h(t._formValues, s),
			$ = t._state.fieldArrayVersion,
			X = () => x !== h(t._formValues, s) || $ !== t._state.fieldArrayVersion;
		if (t._options.resolver)
			t._runSchema([s]).then((le) => {
				if ((t._updateIsValidating([s]), X())) return;
				let _e = h(t._formState.errors, s),
					de = N(h(le.errors, s));
				if (de)
					for (let be of Object.keys(de))
						!Number.isNaN(+be) && R.has(S.current[+be]) && !(_e && _e[be]) && delete de[be];
				let ge = de && Object.keys(de).length ? de : void 0;
				ue(_e, ge, !0) ||
					(ge
						? z(ge) && !Object.keys(ge).some((be) => !Number.isNaN(+be))
							? et(t._formState.errors, { [s]: ge }, s)
							: H(t._formState.errors, s, ge)
						: Z(t._formState.errors, s),
					(t._formState.errors = { ...t._formState.errors }),
					t._subjects.state.next({ errors: t._formState.errors }));
			});
		else {
			let le = h(t._fields, s);
			le &&
				le._f &&
				Lt(
					le,
					t._names.disabled,
					t._formValues,
					t._options.criteriaMode === he.all,
					t._options.shouldUseNativeValidation,
					!0,
				).then((_e) => {
					if (!X())
						if (!re(_e))
							(et(t._formState.errors, _e, s),
								(t._formState.errors = { ...t._formState.errors }),
								t._subjects.state.next({ errors: t._formState.errors }));
						else {
							let de = h(t._formState.errors, s);
							de &&
								de[$e] &&
								(Z(t._formState.errors, `${s}.${$e}`),
								(t._formState.errors = { ...t._formState.errors }),
								t._subjects.state.next({ errors: t._formState.errors }));
						}
				});
		}
	}
	(P.current && t._subjects.state.next({ name: s, values: N(t._formValues) }),
		t._names.focus &&
			pe(t._fields, (x, $) => {
				if (t._names.focus && $.startsWith(t._names.focus) && qr(x)) return (x.focus(), 1);
			}),
		(t._names.focus = ""),
		t._setValid(),
		(P.current = !1));
};
/** @line 1383 */
() => {
	if (l) return void r._state.actionArrayLengths.delete(a);
	((r._state.action = !1), r._state.actionArrayLengths.delete(a));
	let e = m.current;
	((m.current = new Set()), en(a, r._names) && r._subjects.state.next({ ...r._formState }));
	let t = ei(r._options.mode),
		s = ei(r._options.reValidateMode);
	if (
		c.current &&
		(!t.isOnSubmit || r._formState.isSubmitted) &&
		!(r._formState.isSubmitted && s.isOnSubmit) &&
		(!t.isOnBlur || (r._formState.isSubmitted && s.isOnChange))
	) {
		let t = U(r._formValues, a),
			s = r._state.fieldArrayVersion,
			l = () => t !== U(r._formValues, a) || s !== r._state.fieldArrayVersion;
		if (r._options.resolver)
			r._runSchema([a]).then((t) => {
				if ((r._updateIsValidating([a]), l())) return;
				let s = U(r._formState.errors, a),
					i = k(U(t.errors, a));
				if (i)
					for (let t of Object.keys(i))
						!Number.isNaN(+t) && e.has(d.current[+t]) && !(s && s[t]) && delete i[t];
				let n = i && Object.keys(i).length ? i : void 0;
				J(s, n, !0) ||
					(n
						? b(n) && !Object.keys(n).some((e) => !Number.isNaN(+e))
							? eo(r._formState.errors, { [a]: n }, a)
							: H(r._formState.errors, a, n)
						: eD(r._formState.errors, a),
					(r._formState.errors = { ...r._formState.errors }),
					r._subjects.state.next({ errors: r._formState.errors }));
			});
		else {
			let e = U(r._fields, a);
			e &&
				e._f &&
				eV(
					e,
					r._names.disabled,
					r._formValues,
					"all" === r._options.criteriaMode,
					r._options.shouldUseNativeValidation,
					!0,
				).then((e) => {
					if (!l())
						if (ef(e)) {
							let e = U(r._formState.errors, a);
							e &&
								e[N] &&
								(eD(r._formState.errors, `${a}.${N}`),
								(r._formState.errors = { ...r._formState.errors }),
								r._subjects.state.next({ errors: r._formState.errors }));
						} else
							(eo(r._formState.errors, e, a),
								(r._formState.errors = { ...r._formState.errors }),
								r._subjects.state.next({ errors: r._formState.errors }));
				});
		}
	}
	(c.current && r._subjects.state.next({ name: a, values: k(r._formValues) }),
		r._names.focus &&
			eu(r._fields, (e, t) => {
				if (r._names.focus && t.startsWith(r._names.focus) && ek(e)) return (e.focus(), 1);
			}),
		(r._names.focus = ""),
		r._setValid(),
		(c.current = !1));
};
/** @line 1408 */
(result) => {
	control._updateIsValidating([name]);
	if (isStale()) {
		return;
	}
	const existingError = get(control._formState.errors, name);
	const resultError = cloneObject(get(result.errors, name));
	if (resultError) {
		for (const key of Object.keys(resultError)) {
			if (
				!Number.isNaN(+key) &&
				addedIds.has(ids.current[+key]) &&
				!(existingError && existingError[key])
			) {
				delete resultError[key];
			}
		}
	}
	const error = resultError && Object.keys(resultError).length ? resultError : void 0;
	if (!deepEqual(existingError, error, true)) {
		if (error) {
			isObject(error) && !Object.keys(error).some((key) => !Number.isNaN(+key))
				? updateFieldArrayRootError(control._formState.errors, { [name]: error }, name)
				: set(control._formState.errors, name, error);
		} else {
			unset(control._formState.errors, name);
		}
		control._formState.errors = { ...control._formState.errors };
		control._subjects.state.next({
			errors: control._formState.errors,
		});
	}
};
/** @line 1408 */
(le) => {
	if ((t._updateIsValidating([s]), X())) return;
	let _e = h(t._formState.errors, s),
		de = N(h(le.errors, s));
	if (de)
		for (let be of Object.keys(de))
			!Number.isNaN(+be) && R.has(S.current[+be]) && !(_e && _e[be]) && delete de[be];
	let ge = de && Object.keys(de).length ? de : void 0;
	ue(_e, ge, !0) ||
		(ge
			? z(ge) && !Object.keys(ge).some((be) => !Number.isNaN(+be))
				? et(t._formState.errors, { [s]: ge }, s)
				: H(t._formState.errors, s, ge)
			: Z(t._formState.errors, s),
		(t._formState.errors = { ...t._formState.errors }),
		t._subjects.state.next({ errors: t._formState.errors }));
};
/** @line 1447 */
(error) => {
	if (isStale()) {
		return;
	}
	if (!isEmptyObject(error)) {
		updateFieldArrayRootError(control._formState.errors, error, name);
		control._formState.errors = { ...control._formState.errors };
		control._subjects.state.next({
			errors: control._formState.errors,
		});
	} else {
		const existingError = get(control._formState.errors, name);
		if (existingError && existingError[ROOT_ERROR_TYPE]) {
			unset(control._formState.errors, `${name}.${ROOT_ERROR_TYPE}`);
			control._formState.errors = { ...control._formState.errors };
			control._subjects.state.next({
				errors: control._formState.errors,
			});
		}
	}
};
/** @line 1447 */
(_e) => {
	if (!X())
		if (!re(_e))
			(et(t._formState.errors, _e, s),
				(t._formState.errors = { ...t._formState.errors }),
				t._subjects.state.next({ errors: t._formState.errors }));
		else {
			let de = h(t._formState.errors, s);
			de &&
				de[$e] &&
				(Z(t._formState.errors, `${s}.${$e}`),
				(t._formState.errors = { ...t._formState.errors }),
				t._subjects.state.next({ errors: t._formState.errors }));
		}
};
/** @line 1447 */
(e) => {
	if (!l())
		if (ef(e)) {
			let e = U(r._formState.errors, a);
			e &&
				e[N] &&
				(eD(r._formState.errors, `${a}.${N}`),
				(r._formState.errors = { ...r._formState.errors }),
				r._subjects.state.next({ errors: r._formState.errors }));
		} else
			(eo(r._formState.errors, e, a),
				(r._formState.errors = { ...r._formState.errors }),
				r._subjects.state.next({ errors: r._formState.errors }));
};
/** @line 1481 */
(ref, key) => {
	if (control._names.focus && key.startsWith(control._names.focus) && isFocusable(ref)) {
		ref.focus();
		return 1;
	}
	return;
};
/** @line 1494 */
() => {
	const updateMounted = (name2, value) => {
		const field = get(control._fields, name2);
		if (field && field._f) {
			field._f.mount = value;
		}
	};
	if (!disabled) {
		updateMounted(name, true);
		isUndefined(get(control._formValues, name)) && control._setFieldArray(name);
	}
	return () => {
		control._state.actionArrayLengths.delete(name);
		control._state.actionArrayLengths.size || (control._state.action = false);
		if (disabled) {
			return;
		}
		const shouldKeepFieldArrayValues = !(control._options.shouldUnregister || shouldUnregister);
		if (_actioned.current && shouldKeepFieldArrayValues) {
			control._subjects.state.next({
				name,
				values: cloneObject(control._formValues),
			});
		}
		if (
			!shouldKeepFieldArrayValues &&
			control._state.action &&
			[...control._state.actionArrayLengths.keys()].some((arrayName) =>
				name.startsWith(arrayName + "."),
			)
		) {
			return;
		}
		shouldKeepFieldArrayValues ? updateMounted(name, false) : control.unregister(name);
	};
};
/** @line 1494 */
() => {
	let R = (A, F) => {
		let x = h(t._fields, A);
		x && x._f && (x._f.mount = F);
	};
	return (
		o || (R(s, !0), O(h(t._formValues, s)) && t._setFieldArray(s)),
		() => {
			if (
				(t._state.actionArrayLengths.delete(s),
				t._state.actionArrayLengths.size || (t._state.action = !1),
				o)
			)
				return;
			let A = !(t._options.shouldUnregister || l);
			(P.current && A && t._subjects.state.next({ name: s, values: N(t._formValues) }),
				!(
					!A &&
					t._state.action &&
					[...t._state.actionArrayLengths.keys()].some((F) => s.startsWith(F + "."))
				) && (A ? R(s, !1) : t.unregister(s)));
		}
	);
};
/** @line 1494 */
() => {
	let e = (e, t) => {
		let a = U(r._fields, e);
		a && a._f && (a._f.mount = t);
	};
	return (
		!l && (e(a, !0), $(U(r._formValues, a)) && r._setFieldArray(a)),
		() => {
			if (
				(r._state.actionArrayLengths.delete(a),
				r._state.actionArrayLengths.size || (r._state.action = !1),
				l)
			)
				return;
			let t = !(r._options.shouldUnregister || i);
			(c.current && t && r._subjects.state.next({ name: a, values: k(r._formValues) }),
				(!t &&
					r._state.action &&
					[...r._state.actionArrayLengths.keys()].some((e) => a.startsWith(e + "."))) ||
					(t ? e(a, !1) : r.unregister(a)));
		}
	);
};
/** @line 1506 */
() => {
	control._state.actionArrayLengths.delete(name);
	control._state.actionArrayLengths.size || (control._state.action = false);
	if (disabled) {
		return;
	}
	const shouldKeepFieldArrayValues = !(control._options.shouldUnregister || shouldUnregister);
	if (_actioned.current && shouldKeepFieldArrayValues) {
		control._subjects.state.next({
			name,
			values: cloneObject(control._formValues),
		});
	}
	if (
		!shouldKeepFieldArrayValues &&
		control._state.action &&
		[...control._state.actionArrayLengths.keys()].some((arrayName) =>
			name.startsWith(arrayName + "."),
		)
	) {
		return;
	}
	shouldKeepFieldArrayValues ? updateMounted(name, false) : control.unregister(name);
};
/** @line 1506 */
() => {
	if (
		(t._state.actionArrayLengths.delete(s),
		t._state.actionArrayLengths.size || (t._state.action = !1),
		o)
	)
		return;
	let A = !(t._options.shouldUnregister || l);
	(P.current && A && t._subjects.state.next({ name: s, values: N(t._formValues) }),
		!(
			!A &&
			t._state.action &&
			[...t._state.actionArrayLengths.keys()].some((F) => s.startsWith(F + "."))
		) && (A ? R(s, !1) : t.unregister(s)));
};
/** @line 1506 */
() => {
	if (
		(r._state.actionArrayLengths.delete(a),
		r._state.actionArrayLengths.size || (r._state.action = !1),
		l)
	)
		return;
	let t = !(r._options.shouldUnregister || i);
	(c.current && t && r._subjects.state.next({ name: a, values: k(r._formValues) }),
		(!t &&
			r._state.action &&
			[...r._state.actionArrayLengths.keys()].some((e) => a.startsWith(e + "."))) ||
			(t ? e(a, !1) : r.unregister(a)));
};
/** @line 1548 */
() =>
	fields.map((field, index) => ({
		...field,
		...(isBoolean(disabled) ? { disabled } : {}),
		[keyName]: ids.current[index] || generateId(),
	}));
/** @line 1592 */
(obj) => {
	const output = {};
	for (const key of Object.keys(obj)) {
		if (
			isObjectType(obj[key]) &&
			obj[key] !== null &&
			!isDateObject(obj[key]) &&
			!isFileLike(obj[key]) &&
			!isFileList(obj[key])
		) {
			const nested = flatten(obj[key]);
			for (const nestedKey of Object.keys(nested)) {
				output[`${key}.${nestedKey}`] = nested[nestedKey];
			}
		} else {
			output[key] = obj[key];
		}
	}
	return output;
};
/** @line 1592 */
(e) => {
	let r = {};
	for (let t of Object.keys(e))
		if (nt(e[t]) && e[t] !== null && !Fe(e[t]) && !sn(e[t]) && !it(e[t])) {
			let s = Gr(e[t]);
			for (let i of Object.keys(s)) r[`${t}.${i}`] = s[i];
		} else r[t] = e[t];
	return r;
};
/** @line 1592 */
(e) => {
	let t = {};
	for (let r of Object.keys(e))
		if (!_(e[r]) || null === e[r] || h(e[r]) || eM(e[r]) || x(e[r])) t[r] = e[r];
		else {
			let a = eL(e[r]);
			for (let e of Object.keys(a)) t[`${r}.${e}`] = a[e];
		}
	return t;
};
/** @line 1612 */
(function jsonToFormData(json) {
	const result = new FormData();
	const flattenFormValues = flatten(json);
	for (const key in flattenFormValues) {
		const value = flattenFormValues[key];
		if (isUndefined(value)) {
			continue;
		}
		if (isFileList(value)) {
			for (let index = 0; index < value.length; index++) {
				const file = value[index];
				file && result.append(key, file);
			}
			continue;
		}
		result.append(key, value);
	}
	return result;
});
/** @line 1661 */
(function Form(props) {
	const formControl = useFormControlContext();
	const [mounted, setMounted] = import_react.default.useState(false);
	const {
		control = formControl,
		onSubmit = noop,
		children,
		action,
		method = POST_REQUEST,
		headers,
		encType,
		onError = noop,
		render,
		onSuccess = noop,
		validateStatus = defaultValidateStatus,
		...rest
	} = props;
	const handleSubmit = import_react.default.useMemo(() => {
		return control.handleSubmit(async (data, event) => {
			const formData = jsonToFormData(data);
			const formDataJson = safeJSONStringify(data);
			if (onSubmit) {
				await onSubmit({
					data,
					event,
					method,
					formData,
					formDataJson,
				});
			}
			if (isString(action)) {
				try {
					const isMultipart = (value) => /^\s*multipart\/form-data\s*(;|$)/i.test(value);
					const contentType = encType && !isMultipart(encType) ? encType : void 0;
					const hasContentType = (type) =>
						contentType
							? type.test(contentType)
							: (headers &&
									Object.entries(headers).some(
										([name, value]) => name.toLowerCase() === "content-type" && type.test(value),
									)) ||
								(encType && type.test(encType));
					let body = formData;
					if (hasContentType(/json/i)) {
						body = formDataJson;
					} else if (hasContentType(/^\s*application\/x-www-form-urlencoded\s*(;|$)/i)) {
						body = new URLSearchParams(
							Array.from(formData, ([name, value]) => [name, isString(value) ? value : value.name]),
						);
					} else if (hasContentType(/^\s*text\/plain\s*(;|$)/i)) {
						body = Array.from(
							formData,
							([name, value]) => `${name}=${isString(value) ? value : value.name}\r
`,
						).join("");
					}
					const response = await fetch(action, {
						method,
						headers: {
							...Object.fromEntries(
								Object.entries(headers || {}).filter(
									([name, value]) =>
										name.toLowerCase() !== "content-type" || (!contentType && !isMultipart(value)),
								),
							),
							...(contentType && { "Content-Type": contentType }),
						},
						body,
					});
					if (response && !validateStatus(response.status)) {
						onError({ response });
						return { type: String(response.status) };
					} else {
						onSuccess({ response });
					}
				} catch (error) {
					onError({ error });
					return { type: "" };
				}
			}
			if (isFunction(action)) {
				try {
					await action(formData);
				} catch (error) {
					onError({ error });
					return { type: "" };
				}
			}
			return;
		});
	}, [control, onSubmit, method, action, headers, encType, validateStatus, onError, onSuccess]);
	const submit = import_react.default.useCallback(
		async (event) => {
			const err = await handleSubmit(event);
			if (err && control) {
				control._subjects.state.next({ isSubmitSuccessful: false });
				control.setError("root.server", err);
			}
		},
		[handleSubmit, control],
	);
	import_react.default.useEffect(() => {
		setMounted(true);
	}, []);
	if (render) {
		return render({ submit });
	}
	return import_react.default.createElement(
		"form",
		{
			noValidate: mounted,
			action,
			...(!isFunction(action) && { method, encType }),
			onSubmit: submit,
			...rest,
		},
		children,
	);
});
/** @line 1661 */
(function ln(e) {
	let r = Be(),
		[t, s] = v.default.useState(!1),
		{
			control: i = r,
			onSubmit: o = Dt,
			children: l,
			action: b,
			method: d = un,
			headers: y,
			encType: T,
			onError: S = Dt,
			render: P,
			onSuccess: K = Dt,
			validateStatus: Y = an,
			...j
		} = e,
		U = v.default.useMemo(
			() =>
				i.handleSubmit(async (G, V) => {
					let k = nn(G),
						ee = on(G);
					if (
						(o && (await o({ data: G, event: V, method: d, formData: k, formDataJson: ee })), ie(b))
					)
						try {
							let w = (W) => /^\s*multipart\/form-data\s*(;|$)/i.test(W),
								C = T && !w(T) ? T : void 0,
								oe = (W) =>
									C
										? W.test(C)
										: (y &&
												Object.entries(y).some(
													([B, R]) => B.toLowerCase() === "content-type" && W.test(R),
												)) ||
											(T && W.test(T)),
								ae = k;
							oe(/json/i)
								? (ae = ee)
								: oe(/^\s*application\/x-www-form-urlencoded\s*(;|$)/i)
									? (ae = new URLSearchParams(Array.from(k, ([W, B]) => [W, ie(B) ? B : B.name])))
									: oe(/^\s*text\/plain\s*(;|$)/i) &&
										(ae = Array.from(
											k,
											([W, B]) => `${W}=${ie(B) ? B : B.name}\r
`,
										).join(""));
							let Q = await fetch(b, {
								method: d,
								headers: {
									...Object.fromEntries(
										Object.entries(y || {}).filter(
											([W, B]) => W.toLowerCase() !== "content-type" || (!C && !w(B)),
										),
									),
									...(C && { "Content-Type": C }),
								},
								body: ae,
							});
							if (Q && !Y(Q.status)) return (S({ response: Q }), { type: String(Q.status) });
							K({ response: Q });
						} catch (w) {
							return (S({ error: w }), { type: "" });
						}
					if (ne(b))
						try {
							await b(k);
						} catch (w) {
							return (S({ error: w }), { type: "" });
						}
				}),
			[i, o, d, b, y, T, Y, S, K],
		),
		M = v.default.useCallback(
			async (G) => {
				let V = await U(G);
				V &&
					i &&
					(i._subjects.state.next({ isSubmitSuccessful: !1 }), i.setError("root.server", V));
			},
			[U, i],
		);
	return (
		v.default.useEffect(() => {
			s(!0);
		}, []),
		P
			? P({ submit: M })
			: v.default.createElement(
					"form",
					{ noValidate: t, action: b, ...(!ne(b) && { method: d, encType: T }), onSubmit: M, ...j },
					l,
				)
	);
});
/** @line 1661 */
(function eI(e) {
	let t = y.default.useContext(B),
		[r, a] = y.default.useState(!1),
		{
			control: s = t,
			onSubmit: l = e$,
			children: i,
			action: n,
			method: u = "post",
			headers: o,
			encType: f,
			onError: d = e$,
			render: c,
			onSuccess: m = e$,
			validateStatus: p = eU,
			...h
		} = e,
		v = y.default.useMemo(
			() =>
				s.handleSubmit(async (e, t) => {
					let r = (function (e) {
							let t = new FormData(),
								r = eL(e);
							for (let e in r) {
								let a = r[e];
								if (!$(a)) {
									if (x(a)) {
										for (let r = 0; r < a.length; r++) {
											let s = a[r];
											s && t.append(e, s);
										}
										continue;
									}
									t.append(e, a);
								}
							}
							return t;
						})(e),
						a = (function (e) {
							try {
								return JSON.stringify(e);
							} catch (e) {
								return "";
							}
						})(e);
					if (
						(l && (await l({ data: e, event: t, method: u, formData: r, formDataJson: a })), X(n))
					)
						try {
							let e = (e) => /^\s*multipart\/form-data\s*(;|$)/i.test(e),
								t = f && !e(f) ? f : void 0,
								s = (e) =>
									t
										? e.test(t)
										: (o &&
												Object.entries(o).some(
													([t, r]) => "content-type" === t.toLowerCase() && e.test(r),
												)) ||
											(f && e.test(f)),
								l = r;
							s(/json/i)
								? (l = a)
								: s(/^\s*application\/x-www-form-urlencoded\s*(;|$)/i)
									? (l = new URLSearchParams(Array.from(r, ([e, t]) => [e, X(t) ? t : t.name])))
									: s(/^\s*text\/plain\s*(;|$)/i) &&
										(l = Array.from(
											r,
											([e, t]) => `${e}=${X(t) ? t : t.name}\r
`,
										).join(""));
							let i = await fetch(n, {
								method: u,
								headers: {
									...Object.fromEntries(
										Object.entries(o || {}).filter(
											([r, a]) => "content-type" !== r.toLowerCase() || (!t && !e(a)),
										),
									),
									...(t && { "Content-Type": t }),
								},
								body: l,
							});
							if (i && !p(i.status)) return (d({ response: i }), { type: String(i.status) });
							m({ response: i });
						} catch (e) {
							return (d({ error: e }), { type: "" });
						}
					if (P(n))
						try {
							await n(r);
						} catch (e) {
							return (d({ error: e }), { type: "" });
						}
				}),
			[s, l, u, n, o, f, p, d, m],
		),
		_ = y.default.useCallback(
			async (e) => {
				let t = await v(e);
				t &&
					s &&
					(s._subjects.state.next({ isSubmitSuccessful: !1 }), s.setError("root.server", t));
			},
			[v, s],
		);
	return (y.default.useEffect(() => {
		a(!0);
	}, []),
	c)
		? c({ submit: _ })
		: y.default.createElement(
				"form",
				{ noValidate: r, action: n, ...(!P(n) && { method: u, encType: f }), onSubmit: _, ...h },
				i,
			);
});
/** @line 1665 */
() => {
	return control.handleSubmit(async (data, event) => {
		const formData = jsonToFormData(data);
		const formDataJson = safeJSONStringify(data);
		if (onSubmit) {
			await onSubmit({
				data,
				event,
				method,
				formData,
				formDataJson,
			});
		}
		if (isString(action)) {
			try {
				const isMultipart = (value) => /^\s*multipart\/form-data\s*(;|$)/i.test(value);
				const contentType = encType && !isMultipart(encType) ? encType : void 0;
				const hasContentType = (type) =>
					contentType
						? type.test(contentType)
						: (headers &&
								Object.entries(headers).some(
									([name, value]) => name.toLowerCase() === "content-type" && type.test(value),
								)) ||
							(encType && type.test(encType));
				let body = formData;
				if (hasContentType(/json/i)) {
					body = formDataJson;
				} else if (hasContentType(/^\s*application\/x-www-form-urlencoded\s*(;|$)/i)) {
					body = new URLSearchParams(
						Array.from(formData, ([name, value]) => [name, isString(value) ? value : value.name]),
					);
				} else if (hasContentType(/^\s*text\/plain\s*(;|$)/i)) {
					body = Array.from(
						formData,
						([name, value]) => `${name}=${isString(value) ? value : value.name}\r
`,
					).join("");
				}
				const response = await fetch(action, {
					method,
					headers: {
						...Object.fromEntries(
							Object.entries(headers || {}).filter(
								([name, value]) =>
									name.toLowerCase() !== "content-type" || (!contentType && !isMultipart(value)),
							),
						),
						...(contentType && { "Content-Type": contentType }),
					},
					body,
				});
				if (response && !validateStatus(response.status)) {
					onError({ response });
					return { type: String(response.status) };
				} else {
					onSuccess({ response });
				}
			} catch (error) {
				onError({ error });
				return { type: "" };
			}
		}
		if (isFunction(action)) {
			try {
				await action(formData);
			} catch (error) {
				onError({ error });
				return { type: "" };
			}
		}
		return;
	});
};
/** @line 1665 */
() =>
	i.handleSubmit(async (G, V) => {
		let k = nn(G),
			ee = on(G);
		if ((o && (await o({ data: G, event: V, method: d, formData: k, formDataJson: ee })), ie(b)))
			try {
				let w = (W) => /^\s*multipart\/form-data\s*(;|$)/i.test(W),
					C = T && !w(T) ? T : void 0,
					oe = (W) =>
						C
							? W.test(C)
							: (y &&
									Object.entries(y).some(
										([B, R]) => B.toLowerCase() === "content-type" && W.test(R),
									)) ||
								(T && W.test(T)),
					ae = k;
				oe(/json/i)
					? (ae = ee)
					: oe(/^\s*application\/x-www-form-urlencoded\s*(;|$)/i)
						? (ae = new URLSearchParams(Array.from(k, ([W, B]) => [W, ie(B) ? B : B.name])))
						: oe(/^\s*text\/plain\s*(;|$)/i) &&
							(ae = Array.from(
								k,
								([W, B]) => `${W}=${ie(B) ? B : B.name}\r
`,
							).join(""));
				let Q = await fetch(b, {
					method: d,
					headers: {
						...Object.fromEntries(
							Object.entries(y || {}).filter(
								([W, B]) => W.toLowerCase() !== "content-type" || (!C && !w(B)),
							),
						),
						...(C && { "Content-Type": C }),
					},
					body: ae,
				});
				if (Q && !Y(Q.status)) return (S({ response: Q }), { type: String(Q.status) });
				K({ response: Q });
			} catch (w) {
				return (S({ error: w }), { type: "" });
			}
		if (ne(b))
			try {
				await b(k);
			} catch (w) {
				return (S({ error: w }), { type: "" });
			}
	});
/** @line 1666 */
async (data, event) => {
	const formData = jsonToFormData(data);
	const formDataJson = safeJSONStringify(data);
	if (onSubmit) {
		await onSubmit({
			data,
			event,
			method,
			formData,
			formDataJson,
		});
	}
	if (isString(action)) {
		try {
			const isMultipart = (value) => /^\s*multipart\/form-data\s*(;|$)/i.test(value);
			const contentType = encType && !isMultipart(encType) ? encType : void 0;
			const hasContentType = (type) =>
				contentType
					? type.test(contentType)
					: (headers &&
							Object.entries(headers).some(
								([name, value]) => name.toLowerCase() === "content-type" && type.test(value),
							)) ||
						(encType && type.test(encType));
			let body = formData;
			if (hasContentType(/json/i)) {
				body = formDataJson;
			} else if (hasContentType(/^\s*application\/x-www-form-urlencoded\s*(;|$)/i)) {
				body = new URLSearchParams(
					Array.from(formData, ([name, value]) => [name, isString(value) ? value : value.name]),
				);
			} else if (hasContentType(/^\s*text\/plain\s*(;|$)/i)) {
				body = Array.from(
					formData,
					([name, value]) => `${name}=${isString(value) ? value : value.name}\r
`,
				).join("");
			}
			const response = await fetch(action, {
				method,
				headers: {
					...Object.fromEntries(
						Object.entries(headers || {}).filter(
							([name, value]) =>
								name.toLowerCase() !== "content-type" || (!contentType && !isMultipart(value)),
						),
					),
					...(contentType && { "Content-Type": contentType }),
				},
				body,
			});
			if (response && !validateStatus(response.status)) {
				onError({ response });
				return { type: String(response.status) };
			} else {
				onSuccess({ response });
			}
		} catch (error) {
			onError({ error });
			return { type: "" };
		}
	}
	if (isFunction(action)) {
		try {
			await action(formData);
		} catch (error) {
			onError({ error });
			return { type: "" };
		}
	}
	return;
};
/** @line 1666 */
async (G, V) => {
	let k = nn(G),
		ee = on(G);
	if ((o && (await o({ data: G, event: V, method: d, formData: k, formDataJson: ee })), ie(b)))
		try {
			let w = (W) => /^\s*multipart\/form-data\s*(;|$)/i.test(W),
				C = T && !w(T) ? T : void 0,
				oe = (W) =>
					C
						? W.test(C)
						: (y &&
								Object.entries(y).some(
									([B, R]) => B.toLowerCase() === "content-type" && W.test(R),
								)) ||
							(T && W.test(T)),
				ae = k;
			oe(/json/i)
				? (ae = ee)
				: oe(/^\s*application\/x-www-form-urlencoded\s*(;|$)/i)
					? (ae = new URLSearchParams(Array.from(k, ([W, B]) => [W, ie(B) ? B : B.name])))
					: oe(/^\s*text\/plain\s*(;|$)/i) &&
						(ae = Array.from(
							k,
							([W, B]) => `${W}=${ie(B) ? B : B.name}\r
`,
						).join(""));
			let Q = await fetch(b, {
				method: d,
				headers: {
					...Object.fromEntries(
						Object.entries(y || {}).filter(
							([W, B]) => W.toLowerCase() !== "content-type" || (!C && !w(B)),
						),
					),
					...(C && { "Content-Type": C }),
				},
				body: ae,
			});
			if (Q && !Y(Q.status)) return (S({ response: Q }), { type: String(Q.status) });
			K({ response: Q });
		} catch (w) {
			return (S({ error: w }), { type: "" });
		}
	if (ne(b))
		try {
			await b(k);
		} catch (w) {
			return (S({ error: w }), { type: "" });
		}
};
/** @line 1666 */
async (e, t) => {
	let r = (function (e) {
			let t = new FormData(),
				r = eL(e);
			for (let e in r) {
				let a = r[e];
				if (!$(a)) {
					if (x(a)) {
						for (let r = 0; r < a.length; r++) {
							let s = a[r];
							s && t.append(e, s);
						}
						continue;
					}
					t.append(e, a);
				}
			}
			return t;
		})(e),
		a = (function (e) {
			try {
				return JSON.stringify(e);
			} catch (e) {
				return "";
			}
		})(e);
	if ((l && (await l({ data: e, event: t, method: u, formData: r, formDataJson: a })), X(n)))
		try {
			let e = (e) => /^\s*multipart\/form-data\s*(;|$)/i.test(e),
				t = f && !e(f) ? f : void 0,
				s = (e) =>
					t
						? e.test(t)
						: (o &&
								Object.entries(o).some(
									([t, r]) => "content-type" === t.toLowerCase() && e.test(r),
								)) ||
							(f && e.test(f)),
				l = r;
			s(/json/i)
				? (l = a)
				: s(/^\s*application\/x-www-form-urlencoded\s*(;|$)/i)
					? (l = new URLSearchParams(Array.from(r, ([e, t]) => [e, X(t) ? t : t.name])))
					: s(/^\s*text\/plain\s*(;|$)/i) &&
						(l = Array.from(
							r,
							([e, t]) => `${e}=${X(t) ? t : t.name}\r
`,
						).join(""));
			let i = await fetch(n, {
				method: u,
				headers: {
					...Object.fromEntries(
						Object.entries(o || {}).filter(
							([r, a]) => "content-type" !== r.toLowerCase() || (!t && !e(a)),
						),
					),
					...(t && { "Content-Type": t }),
				},
				body: l,
			});
			if (i && !p(i.status)) return (d({ response: i }), { type: String(i.status) });
			m({ response: i });
		} catch (e) {
			return (d({ error: e }), { type: "" });
		}
	if (P(n))
		try {
			await n(r);
		} catch (e) {
			return (d({ error: e }), { type: "" });
		}
};
/** @line 1682 */
(type) =>
	contentType
		? type.test(contentType)
		: (headers &&
				Object.entries(headers).some(
					([name, value]) => name.toLowerCase() === "content-type" && type.test(value),
				)) ||
			(encType && type.test(encType));
/** @line 1682 */
(e) =>
	t
		? e.test(t)
		: (o && Object.entries(o).some(([t, r]) => "content-type" === t.toLowerCase() && e.test(r))) ||
			(f && e.test(f));
/** @line 1745 */
async (event) => {
	const err = await handleSubmit(event);
	if (err && control) {
		control._subjects.state.next({ isSubmitSuccessful: false });
		control.setError("root.server", err);
	}
};
/** @line 1745 */
async (G) => {
	let V = await U(G);
	V && i && (i._subjects.state.next({ isSubmitSuccessful: !1 }), i.setError("root.server", V));
};
/** @line 1768 */
() => {
	let _observers = /* @__PURE__ */ new Set();
	let _iterationCount = 0;
	const next = (value) => {
		const observers = _observers;
		_iterationCount++;
		for (const observer of observers) {
			observer.next && observer.next(value);
		}
		observers === _observers && _iterationCount--;
	};
	const subscribe = (observer) => {
		_observers.add(observer);
		return {
			unsubscribe: () => {
				if (_iterationCount) {
					_observers = new Set(_observers);
					_iterationCount = 0;
				}
				_observers.delete(observer);
			},
		};
	};
	const unsubscribe = () => {
		_observers = /* @__PURE__ */ new Set();
		_iterationCount = 0;
	};
	return {
		get observers() {
			return Array.from(_observers);
		},
		next,
		subscribe,
		unsubscribe,
	};
};
/** @line 1768 */
() => {
	let e = new Set(),
		r = 0;
	return {
		get observers() {
			return Array.from(e);
		},
		next: (o) => {
			let l = e;
			r++;
			for (let b of l) b.next && b.next(o);
			l === e && r--;
		},
		subscribe: (o) => (
			e.add(o),
			{
				unsubscribe: () => {
					(r && ((e = new Set(e)), (r = 0)), e.delete(o));
				},
			}
		),
		unsubscribe: () => {
			((e = new Set()), (r = 0));
		},
	};
};
/** @line 1768 */
() => {
	let e = new Set(),
		t = 0;
	return {
		get observers() {
			return Array.from(e);
		},
		next: (r) => {
			let a = e;
			for (let e of (t++, a)) e.next && e.next(r);
			a === e && t--;
		},
		subscribe: (r) => (
			e.add(r),
			{
				unsubscribe: () => {
					(t && ((e = new Set(e)), (t = 0)), e.delete(r));
				},
			}
		),
		unsubscribe: () => {
			((e = new Set()), (t = 0));
		},
	};
};
/** @line 1771 */
(value) => {
	const observers = _observers;
	_iterationCount++;
	for (const observer of observers) {
		observer.next && observer.next(value);
	}
	observers === _observers && _iterationCount--;
};
/** @line 1771 */
(o) => {
	let l = e;
	r++;
	for (let b of l) b.next && b.next(o);
	l === e && r--;
};
/** @line 1771 */
(r) => {
	let a = e;
	for (let e of (t++, a)) e.next && e.next(r);
	a === e && t--;
};
/** @line 1779 */
(observer) => {
	_observers.add(observer);
	return {
		unsubscribe: () => {
			if (_iterationCount) {
				_observers = new Set(_observers);
				_iterationCount = 0;
			}
			_observers.delete(observer);
		},
	};
};
/** @line 1779 */
(o) => (
	e.add(o),
	{
		unsubscribe: () => {
			(r && ((e = new Set(e)), (r = 0)), e.delete(o));
		},
	}
);
/** @line 1805 */
(function extractFormValues(fieldsState, formValues) {
	const values = Array.isArray(fieldsState) ? [] : {};
	for (const key in fieldsState) {
		if (Object.prototype.hasOwnProperty.call(fieldsState, key)) {
			const fieldState = fieldsState[key];
			const fieldValue = formValues[key];
			if (fieldState && (isObject(fieldState) || Array.isArray(fieldState)) && fieldValue) {
				values[key] = extractFormValues(fieldState, fieldValue);
			} else if (fieldsState[key]) {
				values[key] = fieldValue;
			}
		}
	}
	return values;
});
/** @line 1827 */
(object, path) => {
	if (!path) {
		return false;
	}
	let result = object;
	for (const key of isKey(path) ? [path] : stringToPath(path)) {
		if (!hasOwn(result, key)) {
			return hasOwn(object, path);
		}
		result = result[key];
	}
	return true;
};
/** @line 1827 */
(e, r) => {
	if (!r) return !1;
	let t = e;
	for (let s of je(r) ? [r] : ke(r)) {
		if (!Or(t, s)) return Or(e, r);
		t = t[s];
	}
	return !0;
};
/** @line 1827 */
(e, t) => {
	if (!t) return !1;
	let r = e;
	for (let a of L.test(t) ? [t] : A(t)) {
		if (!eW(r, a)) return eW(e, t);
		r = r[a];
	}
	return !0;
};
/** @line 1844 */
(select) => {
	const options = [...select.options];
	return !select.multiple && select.size < 2 && !options.some((option) => option.defaultSelected)
		? select.selectedIndex !==
				options.findIndex((option) => {
					var _a;
					return (
						!option.disabled &&
						!((_a = option.parentElement) === null || _a === void 0
							? void 0
							: _a.matches("optgroup[disabled]"))
					);
				})
		: options.some((option) => option.selected !== option.defaultSelected);
};
/** @line 1844 */
(e) => {
	let r = [...e.options];
	return !e.multiple && e.size < 2 && !r.some((t) => t.defaultSelected)
		? e.selectedIndex !==
				r.findIndex((t) => {
					var s;
					return (
						!t.disabled &&
						!(!((s = t.parentElement) === null || s === void 0) && s.matches("optgroup[disabled]"))
					);
				})
		: r.some((t) => t.selected !== t.defaultSelected);
};
/** @line 1850 */
(option) => {
	var _a;
	return (
		!option.disabled &&
		!((_a = option.parentElement) === null || _a === void 0
			? void 0
			: _a.matches("optgroup[disabled]"))
	);
};
/** @line 1850 */
(t) => {
	var s;
	return (
		!t.disabled &&
		!(!((s = t.parentElement) === null || s === void 0) && s.matches("optgroup[disabled]"))
	);
};
/** @line 1857 */
(ref) =>
	isCheckBoxInput(ref)
		? ref.checked !== ref.defaultChecked
		: ref.type === "select-one" || isMultipleSelect(ref)
			? isSelectEdited(ref)
			: !isRadioInput(ref) &&
				ref.type !== "range" &&
				ref.type !== "color" &&
				"defaultValue" in ref &&
				ref.value !== ref.defaultValue;
/** @line 1885 */
(function collectDirtyFieldNames(dirtyTree, cachedDirtyFields, prefix = "", names = []) {
	for (const key in dirtyTree) {
		const path = prefix ? `${prefix}.${key}` : key;
		const value = dirtyTree[key];
		if (isDirtyContainer(value) && isDirtyContainer(get(cachedDirtyFields, path))) {
			collectDirtyFieldNames(value, cachedDirtyFields, path, names);
		} else if (value) {
			names.push(path);
		}
	}
	return names;
});
/** @line 1918 */
(function markFieldsDirty(data, fields = {}, fieldRefs, fieldArrayNames) {
	for (const key in data) {
		const value = data[key];
		const fieldRef = fieldRefs && fieldRefs[key];
		if (isTraversable(value) && !isRegisteredLeaf(fieldRef, fieldArrayNames)) {
			fields[key] = Array.isArray(value) ? [] : {};
			markFieldsDirty(value, fields[key], fieldRef, fieldArrayNames);
			if (isEmptyDirtyContainer(fields[key])) {
				clearDirtyField(fields, key);
			}
		} else if (!isUndefined(value)) {
			fields[key] = true;
		}
	}
	return fields;
});
/** @line 1918 */
(function Ut(e, r = {}, t, s) {
	for (let i in e) {
		let o = e[i],
			l = t && t[i];
		zt(o) && !Xr(l, s)
			? ((r[i] = Array.isArray(o) ? [] : {}), Ut(o, r[i], l, s), Zr(r[i]) && Pt(r, i))
			: O(o) || (r[i] = !0);
	}
	return r;
});
/** @line 1935 */
(function getDirtyFields(data, formValues, dirtyFieldsFromValues, fieldRefs, fieldArrayNames) {
	if (!dirtyFieldsFromValues) {
		dirtyFieldsFromValues = markFieldsDirty(
			formValues,
			Array.isArray(isNullOrUndefined(formValues) ? data : formValues) ? [] : {},
			fieldRefs,
			fieldArrayNames,
		);
	}
	for (const key in data) {
		const value = data[key];
		const fieldRef = fieldRefs && fieldRefs[key];
		if (isTraversable(value) && !isRegisteredLeaf(fieldRef, fieldArrayNames)) {
			if (isUndefined(formValues) || isPrimitive(dirtyFieldsFromValues[key])) {
				dirtyFieldsFromValues[key] = markFieldsDirty(
					value,
					Array.isArray(value) ? [] : {},
					fieldRef,
					fieldArrayNames,
				);
			} else {
				getDirtyFields(
					value,
					isNullOrUndefined(formValues) ? {} : formValues[key],
					dirtyFieldsFromValues[key],
					fieldRef,
					fieldArrayNames,
				);
			}
			if (isEmptyDirtyContainer(dirtyFieldsFromValues[key])) {
				clearDirtyField(dirtyFieldsFromValues, key);
			}
		} else if (deepEqual(value, isNullOrUndefined(formValues) ? void 0 : formValues[key])) {
			clearDirtyField(dirtyFieldsFromValues, key);
		} else {
			dirtyFieldsFromValues[key] = true;
		}
	}
	return dirtyFieldsFromValues;
});
/** @line 1935 */
(function Ve(e, r, t, s, i) {
	t || (t = Ut(r, Array.isArray(se(r) ? e : r) ? [] : {}, s, i));
	for (let o in e) {
		let l = e[o],
			b = s && s[o];
		zt(l) && !Xr(b, i)
			? (O(r) || Nt(t[o])
					? (t[o] = Ut(l, Array.isArray(l) ? [] : {}, b, i))
					: Ve(l, se(r) ? {} : r[o], t[o], b, i),
				Zr(t[o]) && Pt(t, o))
			: ue(l, se(r) ? void 0 : r[o])
				? Pt(t, o)
				: (t[o] = !0);
	}
	return t;
});
/** @line 1935 */
(function e0(e, t, r, a, s) {
	for (let l in (r || (r = eZ(t, Array.isArray(v(t) ? e : t) ? [] : {}, a, s)), e)) {
		let i = e[l],
			n = a && a[l];
		eG(i) && !eK(n, s)
			? ($(t) || z(r[l])
					? (r[l] = eZ(i, Array.isArray(i) ? [] : {}, n, s))
					: e0(i, v(t) ? {} : t[l], r[l], n, s),
				eQ(r[l]) && eX(r, l))
			: J(i, v(t) ? void 0 : t[l])
				? eX(r, l)
				: (r[l] = !0);
	}
	return r;
});
/** @line 1965 */
(names, name) => {
	const segments = name.split(".");
	const matches = [];
	let prefix = segments[0];
	for (let i = 1; i < segments.length; prefix += "." + segments[i++]) {
		if (!isNaN(+segments[i]) && names.has(prefix)) {
			matches.push(`${prefix}.${segments[i]}`);
		}
	}
	return matches;
};
/** @line 1965 */
(e, r) => {
	let t = r.split("."),
		s = [],
		i = t[0];
	for (let o = 1; o < t.length; i += "." + t[o++])
		!isNaN(+t[o]) && e.has(i) && s.push(`${i}.${t[o]}`);
	return s;
};
/** @line 1977 */
(value, { valueAsNumber, valueAsDate, setValueAs }) =>
	isUndefined(value)
		? value
		: valueAsNumber
			? value === ""
				? NaN
				: value
					? +value
					: value
			: valueAsDate && isString(value)
				? new Date(value)
				: setValueAs
					? setValueAs(value)
					: value;
/** @line 1977 */
(e, { valueAsNumber: r, valueAsDate: t, setValueAs: s }) =>
	O(e) ? e : r ? (e === "" ? NaN : e && +e) : t && ie(e) ? new Date(e) : s ? s(e) : e;
/** @line 1977 */
(e, { valueAsNumber: t, valueAsDate: r, setValueAs: a }) =>
	$(e) ? e : t ? ("" === e ? 0 / 0 : e ? +e : e) : r && X(e) ? new Date(e) : a ? a(e) : e;
/** @line 1991 */
(function getFieldValue(_f) {
	const ref = _f.ref;
	if (isFileInput(ref)) {
		return ref.files;
	}
	if (isRadioInput(ref)) {
		return getRadioValue(_f.refs).value;
	}
	if (isMultipleSelect(ref)) {
		return [...ref.selectedOptions]
			.filter((option) => {
				var _a;
				return (
					!option.disabled &&
					!((_a = option.closest) === null || _a === void 0
						? void 0
						: _a.call(option, "optgroup[disabled]"))
				);
			})
			.map(({ value }) => value);
	}
	if (isCheckBoxInput(ref)) {
		return getCheckboxValue(_f.refs).value;
	}
	return getFieldValueAs(ref.value, _f);
});
/** @line 1991 */
(function kr(e) {
	let r = e.ref;
	return st(r)
		? r.files
		: lt(r)
			? Yr(e.refs).value
			: qt(r)
				? [...r.selectedOptions]
						.filter((t) => {
							var s;
							return (
								!t.disabled &&
								!(!((s = t.closest) === null || s === void 0) && s.call(t, "optgroup[disabled]"))
							);
						})
						.map(({ value: t }) => t)
				: De(r)
					? Wr(e.refs).value
					: $t(r.value, e);
});
/** @line 1991 */
(function e2(e) {
	let t = e.ref;
	return p(t)
		? t.files
		: ec(t)
			? e_(e.refs).value
			: ez(t)
				? [...t.selectedOptions]
						.filter((e) => {
							var t;
							return (
								!e.disabled && !(null == (t = e.closest) ? void 0 : t.call(e, "optgroup[disabled]"))
							);
						})
						.map(({ value: e }) => e)
				: m(t)
					? eh(e.refs).value
					: e1(t.value, e);
});
/** @line 2001 */
(option) => {
	var _a;
	return (
		!option.disabled &&
		!((_a = option.closest) === null || _a === void 0
			? void 0
			: _a.call(option, "optgroup[disabled]"))
	);
};
/** @line 2001 */
(t) => {
	var s;
	return (
		!t.disabled && !(!((s = t.closest) === null || s === void 0) && s.call(t, "optgroup[disabled]"))
	);
};
/** @line 2001 */
(e) => {
	var t;
	return !e.disabled && !(null == (t = e.closest) ? void 0 : t.call(e, "optgroup[disabled]"));
};
/** @line 2010 */
(fieldsNames, _fields, criteriaMode, shouldUseNativeValidation) => {
	const fields = {};
	for (const name of fieldsNames) {
		const field = get(_fields, name);
		field && set(fields, name, cloneObject(field._f));
	}
	return {
		criteriaMode,
		names: [...fieldsNames],
		fields,
		shouldUseNativeValidation,
	};
};
/** @line 2024 */
(rule) =>
	isUndefined(rule)
		? rule
		: isRegex(rule)
			? rule.source
			: isObject(rule)
				? isRegex(rule.value)
					? rule.value.source
					: rule.value
				: rule;
/** @line 2035 */
(fieldReference) => {
	if (!fieldReference || !fieldReference.validate) return false;
	if (isFunction(fieldReference.validate)) {
		return fieldReference.validate.constructor.name === ASYNC_FUNCTION;
	}
	if (isObject(fieldReference.validate)) {
		for (const key in fieldReference.validate) {
			if (fieldReference.validate[key].constructor.name === ASYNC_FUNCTION) {
				return true;
			}
		}
	}
	return false;
};
/** @line 2035 */
(e) => {
	if (!e || !e.validate) return !1;
	if (ne(e.validate)) return e.validate.constructor.name === Ir;
	if (z(e.validate)) {
		for (let r in e.validate) if (e.validate[r].constructor.name === Ir) return !0;
	}
	return !1;
};
/** @line 2051 */
(options) =>
	options.mount &&
	(options.required ||
		(!isUndefined(options.required) && options.required !== false) ||
		!isUndefined(options.min) ||
		!isUndefined(options.max) ||
		!isUndefined(options.maxLength) ||
		!isUndefined(options.minLength) ||
		options.pattern ||
		options.validate);
/** @line 2051 */
(e) =>
	e.mount &&
	(e.required ||
		(!O(e.required) && e.required !== !1) ||
		!O(e.min) ||
		!O(e.max) ||
		!O(e.maxLength) ||
		!O(e.minLength) ||
		e.pattern ||
		e.validate);
/** @line 2061 */
(function schemaErrorLookup(errors, _fields, name) {
	const error = get(errors, name);
	if ((error && (error.type || error.message)) || Array.isArray(error)) {
		return {
			error,
			name,
		};
	}
	const names = name.split(".");
	while (names.length) {
		const fieldName = names.join(".");
		const field = get(_fields, fieldName);
		const foundError = get(errors, fieldName);
		if (field && !Array.isArray(field) && name !== fieldName) {
			return { name };
		}
		if (foundError && foundError.type) {
			return {
				name: fieldName,
				error: foundError,
			};
		}
		if (foundError && foundError.root && foundError.root.type) {
			return {
				name: `${fieldName}.root`,
				error: foundError.root,
			};
		}
		names.pop();
	}
	return {
		name,
	};
});
/** @line 2061 */
(function Nr(e, r, t) {
	let s = h(e, t);
	if ((s && (s.type || s.message)) || Array.isArray(s)) return { error: s, name: t };
	let i = t.split(".");
	for (; i.length;) {
		let o = i.join("."),
			l = h(r, o),
			b = h(e, o);
		if (l && !Array.isArray(l) && t !== o) return { name: t };
		if (b && b.type) return { name: o, error: b };
		if (b && b.root && b.root.type) return { name: `${o}.root`, error: b.root };
		i.pop();
	}
	return { name: t };
});
/** @line 2061 */
(function e8(e, t, r) {
	let a = U(e, r);
	if ((a && (a.type || a.message)) || Array.isArray(a)) return { error: a, name: r };
	let s = r.split(".");
	for (; s.length;) {
		let a = s.join("."),
			l = U(t, a),
			i = U(e, a);
		if (l && !Array.isArray(l) && r !== a) break;
		if (i && i.type) return { name: a, error: i };
		if (i && i.root && i.root.type) return { name: `${a}.root`, error: i.root };
		s.pop();
	}
	return { name: r };
});
/** @line 2096 */
(formStateData, _proxyFormState, isRoot) => {
	const keys = Object.keys(formStateData).filter((key) => key !== "name");
	return (
		!keys.length ||
		(isRoot && keys.length >= Object.keys(_proxyFormState).length) ||
		keys.find((key) => _proxyFormState[key] === (!isRoot || VALIDATION_MODE.all))
	);
};
/** @line 2096 */
(e, t, r) => {
	let a = Object.keys(e).filter((e) => "name" !== e);
	return (
		!a.length || (r && a.length >= Object.keys(t).length) || a.find((e) => t[e] === (!r || "all"))
	);
};
/** @line 2107 */
(name, signalName, exact) => {
	if (!name || !signalName || name === signalName) {
		return true;
	}
	if (!Array.isArray(name)) {
		return isNameMatch(name, signalName, exact);
	}
	for (const currentName of name) {
		if (currentName && isNameMatch(currentName, signalName, exact)) {
			return true;
		}
	}
	return false;
};
/** @line 2107 */
(e, r, t) => {
	if (!e || !r || e === r) return !0;
	if (!Array.isArray(e)) return Mr(e, r, t);
	for (let s of e) if (s && Mr(s, r, t)) return !0;
	return !1;
};
/** @line 2122 */
(isBlurEvent, isTouched, isSubmitted, reValidateMode, mode) => {
	if (mode.isOnAll) {
		return false;
	} else if (!isSubmitted && mode.isOnTouch) {
		return !(isTouched || isBlurEvent);
	} else if (isSubmitted ? reValidateMode.isOnBlur : mode.isOnBlur) {
		return !isBlurEvent;
	} else if (isSubmitted ? reValidateMode.isOnChange : mode.isOnChange) {
		return isBlurEvent;
	}
	return true;
};
/** @line 2122 */
(e, r, t, s, i) =>
	i.isOnAll
		? !1
		: !t && i.isOnTouch
			? !(r || e)
			: (t ? s.isOnBlur : i.isOnBlur)
				? !e
				: (t ? s.isOnChange : i.isOnChange)
					? e
					: !0;
/** @line 2138 */
(ref, name) => {
	const array = get(ref, name);
	!compact(array).length && !(array && array.root) && unset(ref, name);
};
/** @line 2169 */
(function createFormControl(props = {}) {
	let _options = {
		...defaultOptions,
		...props,
	};
	let _formState = {
		...cloneObject(DEFAULT_FORM_STATE),
		isLoading: isFunction(_options.defaultValues),
		errors: cloneObject(_options.errors) || {},
		disabled: _options.disabled || false,
	};
	let _fields = {};
	let _defaultValues =
		isObject(_options.defaultValues) || isObject(_options.values)
			? cloneObject(_options.defaultValues || _options.values) || {}
			: {};
	let _formValues = _options.shouldUnregister ? {} : cloneObject(_defaultValues);
	let _state = {
		action: false,
		actionArrayLengths: /* @__PURE__ */ new Map(),
		fieldArrayVersion: 0,
		mount: false,
		watch: false,
		keepIsValid: false,
	};
	let _dirtyFieldsStale = false;
	let _names = {
		mount: /* @__PURE__ */ new Set(),
		disabled: /* @__PURE__ */ new Set(),
		unMount: /* @__PURE__ */ new Set(),
		array: /* @__PURE__ */ new Set(),
		watch: /* @__PURE__ */ new Set(),
		registerName: /* @__PURE__ */ new Set(),
	};
	const delayErrorCallbacks = {};
	const timers = {};
	const _valuesSubscribers = /* @__PURE__ */ new Set();
	let _validationModeBeforeSubmit = getValidationModes(_options.mode);
	let _validationModeAfterSubmit = getValidationModes(_options.reValidateMode);
	const defaultProxyFormState = {
		isDirty: false,
		dirtyFields: false,
		validatingFields: false,
		touchedFields: false,
		isValidating: false,
		isValid: false,
		errors: false,
	};
	const _proxyFormState = {
		...defaultProxyFormState,
	};
	const _proxySubscribeFormState = {};
	const _isTracked = (...keys) =>
		keys.some((key) => _proxyFormState[key] || _proxySubscribeFormState[key]);
	const _hasValuesSubscriber = (name) => {
		for (const subscriber of _valuesSubscribers) {
			if (shouldSubscribeByName(subscriber.name, name, subscriber.exact)) {
				return true;
			}
		}
		return false;
	};
	const _subjects = {
		array: createSubject(),
		state: createSubject(),
	};
	let _setValidCallId = 0;
	let _validateFormCallId = 0;
	let _validateFormValidCallId = 0;
	let _resetCallId = 0;
	let _fieldInvalidationId = 0;
	const _fieldInvalidationIds = {};
	let shouldDisplayAllAssociatedErrors = _options.criteriaMode === VALIDATION_MODE.all;
	const debounce = (name, callback) => (wait) => {
		clearTimeout(timers[name]);
		timers[name] = setTimeout(callback, wait);
	};
	const cancelDelayedError = (name) => {
		clearTimeout(timers[name]);
		delete timers[name];
		delete delayErrorCallbacks[name];
	};
	const cancelDelayedErrorTree = (name) => {
		cancelDelayedError(name);
		const prefix = `${name}.`;
		for (const key of Object.keys(delayErrorCallbacks)) {
			key.startsWith(prefix) && cancelDelayedError(key);
		}
	};
	const _setValid = async (shouldUpdateValid) => {
		if (_state.keepIsValid) {
			return;
		}
		if (!_options.disabled && (_isTracked("isValid") || shouldUpdateValid)) {
			const callId = ++_setValidCallId;
			const resetCallId = _resetCallId;
			let isValid;
			if (_options.resolver) {
				isValid = isEmptyObject((await _runSchema(void 0, true)).errors);
				callId === _setValidCallId && _updateIsValidating();
			} else {
				isValid = await executeBuiltInValidation({
					fields: _fields,
					onlyCheckValid: true,
					eventType: EVENTS.VALID,
				});
			}
			if (callId !== _setValidCallId) {
				return;
			}
			if (resetCallId !== _resetCallId) {
				return _setValid(shouldUpdateValid);
			}
			if (isValid !== _formState.isValid) {
				_subjects.state.next({
					isValid,
				});
			}
		}
	};
	const _updateValidatingFields = (names, isValidating) => {
		const fieldNames = [...names];
		if (
			!fieldNames.some(
				(name) =>
					name &&
					(isValidating
						? get(_formState.validatingFields, name) !== true
						: has(_formState.validatingFields, name)),
			)
		) {
			return;
		}
		const validatingFields = cloneObject(_formState.validatingFields);
		for (const name of fieldNames) {
			if (name) {
				isValidating ? set(validatingFields, name, true) : unset(validatingFields, name);
			}
		}
		if (!deepEqual(_formState.validatingFields, validatingFields)) {
			_formState.validatingFields = validatingFields;
		}
	};
	const _isStale = (name, callId) => _fieldInvalidationIds[name] > callId;
	const _namesNotStale = (names, callId) => names.filter((name) => !_isStale(name, callId));
	const _updateIsValidating = (names, isValidating) => {
		if (!_options.disabled && _isTracked("isValidating", "validatingFields")) {
			_updateValidatingFields(names || _names.mount, isValidating);
			_subjects.state.next({
				validatingFields: _formState.validatingFields,
				isValidating: !isEmptyObject(_formState.validatingFields),
			});
		}
	};
	const _updateDirtyFields = () => {
		_formState.dirtyFields = getDirtyFields(
			_defaultValues,
			_formValues,
			void 0,
			_fields,
			_names.array,
		);
	};
	const _bumpFieldArrayVersion = (name) => {
		for (const arrayName of _names.array) {
			if (name.startsWith(`${arrayName}.`)) {
				_state.fieldArrayVersion++;
				return;
			}
		}
	};
	const _setFieldArray = (
		name,
		values = [],
		method,
		args,
		shouldSetValues = true,
		shouldUpdateFieldsAndState = true,
	) => {
		if (args && method && !_options.disabled) {
			_state.action = true;
			_state.keepIsValid = false;
			const field = get(_fields, name);
			const rootField = field && field._f;
			const fields = rootField ? Object.assign([], field) : field;
			if (!_state.actionArrayLengths.has(name)) {
				_state.actionArrayLengths.set(name, Array.isArray(fields) ? fields.length : 0);
			}
			if (shouldUpdateFieldsAndState && Array.isArray(fields)) {
				const fieldValues = method(fields, args.argA, args.argB) || fields;
				rootField
					? set(_fields, name, { ...fieldValues, _f: rootField })
					: shouldSetValues && set(_fields, name, fieldValues);
			}
			const fieldArrayErrors = get(_formState.errors, name);
			if (shouldUpdateFieldsAndState && Array.isArray(fieldArrayErrors)) {
				const rootError = fieldArrayErrors.root;
				const errors = method(fieldArrayErrors, args.argA, args.argB) || fieldArrayErrors;
				if (rootError) {
					errors.root = rootError;
				}
				shouldSetValues && set(_formState.errors, name, errors);
				unsetEmptyArray(_formState.errors, name);
				_formState.errors = { ..._formState.errors };
			}
			const touchedFieldsArray = get(_formState.touchedFields, name);
			const shouldUpdateTouchedFields =
				shouldUpdateFieldsAndState && Array.isArray(touchedFieldsArray);
			if (shouldUpdateTouchedFields) {
				const touchedFields = method(touchedFieldsArray, args.argA, args.argB);
				shouldSetValues && set(_formState.touchedFields, name, touchedFields);
			}
			const dirtyFieldsArray = get(_formState.dirtyFields, name);
			if (shouldUpdateFieldsAndState && Array.isArray(dirtyFieldsArray)) {
				const dirtyFields = method(dirtyFieldsArray, args.argA, args.argB) || dirtyFieldsArray;
				shouldSetValues && set(_formState.dirtyFields, name, dirtyFields);
			}
			if (_isTracked("dirtyFields")) {
				_updateDirtyFields();
			} else {
				_dirtyFieldsStale = true;
			}
			_subjects.state.next({
				name,
				isDirty: _getDirty(name, values),
				dirtyFields: _formState.dirtyFields,
				...(shouldUpdateTouchedFields && {
					touchedFields: _formState.touchedFields,
				}),
				errors: _formState.errors,
				isValid: _formState.isValid,
			});
		} else {
			set(_formValues, name, values);
		}
	};
	const updateErrors = (name, error) => {
		set(_formState.errors, name, error);
		_formState.errors = { ..._formState.errors };
		_subjects.state.next({
			errors: _formState.errors,
		});
	};
	const _setErrors = (errors) => {
		Object.keys(delayErrorCallbacks).forEach(cancelDelayedError);
		const hasErrors = !isEmptyObject(errors);
		_formState.errors = cloneObject(errors);
		_subjects.state.next({
			errors: _formState.errors,
			...(hasErrors ? { isValid: false } : {}),
		});
		!hasErrors && _state.mount && _setValid();
	};
	const toPath = (name) => (isKey(name) ? [name] : stringToPath(name));
	const hasExplicitNullIntermediate = (name) => {
		const segments = toPath(name);
		let formValues = _formValues;
		let defaultValues = _defaultValues;
		for (let i = 0; i < segments.length - 1; i++) {
			const key = segments[i];
			formValues = isNullOrUndefined(formValues) ? formValues : formValues[key];
			defaultValues = isNullOrUndefined(defaultValues) ? defaultValues : defaultValues[key];
			if (formValues === null && defaultValues !== null) {
				return true;
			}
		}
		return false;
	};
	const isStaleArrayField = (name) => {
		if (!_state.actionArrayLengths.size) {
			return false;
		}
		const segments = toPath(name);
		let node = _formValues;
		let path = "";
		let ownerDepth = -1;
		let ownerPreActionLength = 0;
		for (let i = 0; i < segments.length; i++) {
			if (isNullOrUndefined(node)) {
				return false;
			}
			const key = segments[i];
			path = path ? `${path}.${key}` : key;
			if (Array.isArray(node) && +key >= node.length) {
				return ownerDepth === -1 ? false : i === ownerDepth ? +key < ownerPreActionLength : true;
			}
			if (_state.actionArrayLengths.has(path)) {
				ownerDepth = i + 1;
				ownerPreActionLength = _state.actionArrayLengths.get(path);
			}
			node = node[key];
			if (
				isUndefined(node) &&
				ownerDepth !== -1 &&
				i > ownerDepth &&
				+segments[ownerDepth] < ownerPreActionLength
			) {
				return true;
			}
		}
		return false;
	};
	const isPastArrayEnd = (name) => {
		let node = _formValues;
		for (const key of toPath(name)) {
			if (Array.isArray(node) && +key >= node.length) {
				return true;
			}
			node = node && node[key];
		}
		return false;
	};
	const updateValidAndValue = (name, shouldSkipSetValueAs, value, ref) => {
		const field = get(_fields, name);
		if (field) {
			if (hasExplicitNullIntermediate(name) || isStaleArrayField(name)) {
				return;
			}
			const wasUnsetInFormValues = isUndefined(get(_formValues, name));
			const defaultValue = get(
				_formValues,
				name,
				isUndefined(value) ? get(_defaultValues, name) : value,
			);
			const isEditedBeforeReady = !!ref && !_formState.isReady && isEdited(ref);
			if (
				isUndefined(defaultValue) ||
				(ref && ref.defaultChecked) ||
				isEditedBeforeReady ||
				shouldSkipSetValueAs
			) {
				const fieldValue = shouldSkipSetValueAs ? defaultValue : getFieldValue(field._f);
				if (!isUndefined(fieldValue) || !isPastArrayEnd(name)) {
					if (_isTracked("dirtyFields") && !deepEqual(get(_formValues, name), fieldValue)) {
						_dirtyFieldsStale = true;
					}
					set(_formValues, name, fieldValue);
					if (isEditedBeforeReady) {
						updateTouchAndDirty(name, fieldValue);
					}
				}
			} else {
				setFieldValue(name, defaultValue);
			}
			if (_state.mount && !_state.action) {
				if (_options.resolver && _isTracked("isValidating", "validatingFields")) {
					Promise.resolve().then(() => _setValid());
				} else {
					_setValid();
				}
				if (wasUnsetInFormValues && _formState.isDirty && _isTracked("isDirty")) {
					const isDirty = _getDirty();
					if (!isDirty) {
						_formState.isDirty = false;
						_subjects.state.next({ ..._formState });
					}
				}
				if (
					_options.shouldUnregister &&
					wasUnsetInFormValues &&
					!isUndefined(get(_formValues, name)) &&
					(isWatched(name, _names) || _hasValuesSubscriber(name))
				) {
					_state.watch = true;
				}
			}
		}
	};
	const updateTouchAndDirty = (name, fieldValue, isBlurEvent, shouldDirty, shouldRender) => {
		let shouldUpdateField = false;
		let isPreviousDirty = false;
		const output = {
			name,
		};
		if (!_options.disabled || shouldDirty === true) {
			if (!isBlurEvent || shouldDirty) {
				const isCurrentFieldPristine = deepEqual(get(_defaultValues, name), fieldValue);
				if (_isTracked("isDirty")) {
					isPreviousDirty = _formState.isDirty;
					_formState.isDirty = output.isDirty = !isCurrentFieldPristine || _getDirty();
					shouldUpdateField = isPreviousDirty !== output.isDirty;
				}
				isPreviousDirty = !!get(_formState.dirtyFields, name);
				if (isCurrentFieldPristine) {
					unset(_formState.dirtyFields, name);
				} else {
					const defaultFieldValue = get(_defaultValues, name);
					const field = get(_fields, name);
					const dirtyValue =
						(!(field && field._f) || _names.array.has(name)) && isTraversable(defaultFieldValue)
							? getDirtyFields(defaultFieldValue, fieldValue, void 0, field, _names.array)
							: true;
					set(_formState.dirtyFields, name, dirtyValue);
				}
				let didResyncDirtyFields = false;
				if (
					_dirtyFieldsStale ||
					(isCurrentFieldPristine && (_isTracked("isDirty") ? _formState.isDirty : _getDirty()))
				) {
					_dirtyFieldsStale = false;
					const nextDirtyFields = getDirtyFields(
						_defaultValues,
						_formValues,
						void 0,
						_fields,
						_names.array,
					);
					if (!deepEqual(_formState.dirtyFields, nextDirtyFields)) {
						didResyncDirtyFields = true;
						replaceDirtyFieldsInPlace(_formState.dirtyFields, nextDirtyFields);
					}
				}
				output.dirtyFields = _formState.dirtyFields;
				shouldUpdateField =
					shouldUpdateField ||
					(_isTracked("dirtyFields") &&
						(didResyncDirtyFields || isPreviousDirty !== !isCurrentFieldPristine));
			}
			if (isBlurEvent) {
				const isPreviousFieldTouched = has(_formState.touchedFields, name)
					? get(_formState.touchedFields, name)
					: void 0;
				if (!isPreviousFieldTouched) {
					set(_formState.touchedFields, name, isBlurEvent);
					output.touchedFields = _formState.touchedFields;
					shouldUpdateField =
						shouldUpdateField ||
						(_isTracked("touchedFields") && isPreviousFieldTouched !== isBlurEvent);
				}
			}
			shouldUpdateField && shouldRender && _subjects.state.next(output);
		}
		return shouldUpdateField ? output : {};
	};
	const shouldRenderByError = (name, isValid, error, fieldState) => {
		const previousFieldError = get(_formState.errors, name);
		const shouldUpdateValid =
			_isTracked("isValid") && isBoolean(isValid) && _formState.isValid !== isValid;
		if (_options.delayError && error) {
			delayErrorCallbacks[name] = debounce(name, () => updateErrors(name, error));
			delayErrorCallbacks[name](_options.delayError);
		} else {
			cancelDelayedError(name);
			error ? set(_formState.errors, name, error) : unset(_formState.errors, name);
			_formState.errors = { ..._formState.errors };
		}
		if (
			(error ? !deepEqual(previousFieldError, error, true) : previousFieldError) ||
			!isEmptyObject(fieldState) ||
			shouldUpdateValid
		) {
			const updatedFormState = {
				...fieldState,
				...(shouldUpdateValid && isBoolean(isValid) ? { isValid } : {}),
				errors: _formState.errors,
				name,
			};
			_subjects.state.next(updatedFormState);
		}
	};
	const _runSchema = async (name, onlyCheckValid) => {
		_updateIsValidating(name, true);
		return await _options.resolver(
			_formValues,
			_options.context,
			getResolverOptions(
				name || _names.mount,
				_fields,
				_options.criteriaMode,
				_options.shouldUseNativeValidation && !onlyCheckValid,
			),
		);
	};
	const executeSchemaAndUpdateState = async (names) => {
		const resetCallId = _resetCallId;
		const fieldInvalidationId = _fieldInvalidationId;
		const registeredNames = names ? names.filter((name) => get(_fields, name)) : [];
		const { errors } = await _runSchema(names);
		if (resetCallId !== _resetCallId) {
			return errors;
		}
		_updateIsValidating(_namesNotStale(names || [..._names.mount], fieldInvalidationId));
		if (names) {
			for (const name of names) {
				if (
					(registeredNames.includes(name) && !get(_fields, name)) ||
					_isStale(name, fieldInvalidationId)
				) {
					unset(errors, name);
					continue;
				}
				const error = get(errors, name);
				cancelDelayedErrorTree(name);
				const isFieldArrayRootError =
					_names.array.has(name) &&
					isObject(error) &&
					!Object.keys(error).some((key) => !Number.isNaN(Number(key)));
				const field = get(_fields, name);
				const hasNestedFields = isObject(field) && Object.keys(field).some((key) => key !== "_f");
				isFieldArrayRootError
					? updateFieldArrayRootError(_formState.errors, { [name]: error }, name)
					: (error && (error.type || error.message)) ||
						  Array.isArray(error) ||
						  (isObject(error) && hasNestedFields)
						? set(_formState.errors, name, error)
						: unset(_formState.errors, name);
			}
			_formState.errors = { ..._formState.errors };
		} else {
			Object.keys(delayErrorCallbacks).forEach(cancelDelayedError);
			for (const name of _names.mount) {
				if (_isStale(name, fieldInvalidationId)) {
					const error = get(_formState.errors, name);
					error ? set(errors, name, error) : unset(errors, name);
				}
			}
			_formState.errors = errors;
		}
		return errors;
	};
	const validateForm = async ({ name, eventType, onlyCheckValid }) => {
		if (_options.validate) {
			const resetCallId = _resetCallId;
			const validateFormCallId = onlyCheckValid ? _validateFormCallId : ++_validateFormCallId;
			const validateFormValidCallId = onlyCheckValid
				? ++_validateFormValidCallId
				: _validateFormValidCallId;
			const result = await _options.validate({
				formValues: _formValues,
				formState: _formState,
				name,
				eventType,
			});
			if (
				resetCallId !== _resetCallId ||
				(eventType !== EVENTS.SUBMIT && validateFormCallId !== _validateFormCallId) ||
				(onlyCheckValid && validateFormValidCallId !== _validateFormValidCallId)
			) {
				return true;
			}
			if (
				onlyCheckValid &&
				(isObject(result) ? Object.values(result).some(Boolean) : isString(result) || !result)
			) {
				return false;
			}
			if (isObject(result)) {
				let isValid = true;
				clearErrors(FORM_ERROR_TYPE);
				for (const key in result) {
					const error = result[key];
					if (error) {
						isValid = false;
						setError(`${FORM_ERROR_TYPE}.${key}`, {
							message: isString(error.message) ? error.message : "",
							type: error.type || INPUT_VALIDATION_RULES.validate,
						});
					}
				}
				return isValid;
			} else if (isString(result) || !result) {
				clearErrors(FORM_ERROR_TYPE);
				setError(FORM_ERROR_TYPE, {
					message: result || "",
					type: INPUT_VALIDATION_RULES.validate,
				});
				return false;
			} else {
				clearErrors(FORM_ERROR_TYPE);
				return true;
			}
		}
		return true;
	};
	const executeBuiltInValidation = async ({
		fields,
		onlyCheckValid,
		name,
		eventType,
		context = {
			valid: true,
			runRootValidation: false,
		},
	}) => {
		const resetCallId = _resetCallId;
		if (_options.validate && !context.runRootValidation) {
			context.runRootValidation = true;
			const result = await validateForm({
				name,
				eventType,
				onlyCheckValid,
			});
			if (!result) {
				context.valid = false;
				if (onlyCheckValid) {
					return context.valid;
				}
			}
		}
		for (const name2 in fields) {
			const field = fields[name2];
			if (field) {
				const { _f, ...fieldValue } = field;
				if (_f) {
					const isFieldArrayRoot = _names.array.has(_f.name);
					const isPromiseFunction = hasPromiseValidation(_f);
					const shouldTrackIsValidatingState = _isTracked("isValidating", "validatingFields");
					if (isPromiseFunction && shouldTrackIsValidatingState) {
						_updateIsValidating([_f.name], true);
					}
					const fieldInvalidationId = _fieldInvalidationId;
					const fieldError = await validateField(
						field,
						_names.disabled,
						_formValues,
						shouldDisplayAllAssociatedErrors,
						_options.shouldUseNativeValidation && !onlyCheckValid,
						isFieldArrayRoot,
					);
					if (resetCallId !== _resetCallId) {
						return context.valid;
					}
					if (isPromiseFunction && shouldTrackIsValidatingState) {
						_updateIsValidating(_namesNotStale([_f.name], fieldInvalidationId));
					}
					if (!get(_fields, _f.name) || _isStale(_f.name, fieldInvalidationId)) {
						continue;
					}
					if (fieldError[_f.name]) {
						context.valid = false;
						if (onlyCheckValid) {
							break;
						}
					}
					if (!onlyCheckValid) {
						cancelDelayedError(_f.name);
						get(fieldError, _f.name)
							? isFieldArrayRoot
								? updateFieldArrayRootError(_formState.errors, fieldError, _f.name)
								: set(_formState.errors, _f.name, fieldError[_f.name])
							: unset(_formState.errors, _f.name);
					}
					if (_options.shouldUseNativeValidation && fieldError[_f.name]) {
						context.hasNativeError = true;
						break;
					}
				}
				!isEmptyObject(fieldValue) &&
					(await executeBuiltInValidation({
						context,
						onlyCheckValid,
						fields: fieldValue,
						name: name2,
						eventType,
					}));
				if (context.hasNativeError || (onlyCheckValid && !context.valid)) {
					break;
				}
			}
		}
		return context.valid;
	};
	const _removeUnmounted = () => {
		const names = [];
		for (const name of _names.unMount) {
			const field = get(_fields, name);
			field &&
				(field._f.refs ? field._f.refs.every((ref) => !live(ref)) : !live(field._f.ref)) &&
				names.push(name);
		}
		names.length && unregister(names);
		_names.unMount = /* @__PURE__ */ new Set();
	};
	const _getDirty = (name, data) => (
		name && !isUndefined(data) && set(_formValues, name, data),
		!deepEqual(_state.mount ? _formValues : _defaultValues, _defaultValues)
	);
	const _getWatch = (names, defaultValue, isGlobal) => {
		const values = _state.mount
			? _formValues
			: isUndefined(defaultValue) || !isUndefined(names)
				? _defaultValues
				: defaultValue;
		return generateWatchOutput(
			names,
			_names,
			isUndefined(names) ? { ...values } : values,
			isGlobal,
			defaultValue,
		);
	};
	const _getFieldArray = (name) =>
		compact(
			get(
				_state.mount ? _formValues : _defaultValues,
				name,
				_options.shouldUnregister ? get(_defaultValues, name, []) : [],
			),
		);
	const setFieldValue = (
		name,
		value,
		options = {},
		skipClone = false,
		skipRender = false,
		skipValueRender = false,
	) => {
		const field = get(_fields, name);
		let fieldValue = value;
		if (field) {
			const fieldReference = field._f;
			if (fieldReference) {
				!fieldReference.disabled && set(_formValues, name, getFieldValueAs(value, fieldReference));
				fieldValue = isHTMLElement(fieldReference.ref) && isNullOrUndefined(value) ? "" : value;
				if (isMultipleSelect(fieldReference.ref)) {
					const selectedValues = isNullOrUndefined(value) ? [] : convertToArrayPayload(value);
					[...fieldReference.ref.options].forEach(
						(optionRef) => (optionRef.selected = selectedValues.includes(optionRef.value)),
					);
				} else if (fieldReference.refs) {
					if (isCheckBoxInput(fieldReference.ref)) {
						fieldReference.refs.forEach((checkboxRef) => {
							if (!checkboxRef.defaultChecked || !checkboxRef.disabled) {
								if (Array.isArray(fieldValue)) {
									checkboxRef.checked =
										!isUndefined(checkboxRef.value) && fieldValue.includes(checkboxRef.value);
								} else {
									checkboxRef.checked = fieldValue === checkboxRef.value || !!fieldValue;
								}
							}
						});
					} else {
						fieldReference.refs.forEach(
							(radioRef) => (radioRef.checked = radioRef.value === fieldValue),
						);
					}
				} else if (isFileInput(fieldReference.ref)) {
					fieldReference.ref.value = "";
				} else {
					fieldReference.ref.value = fieldValue;
					if (!fieldReference.ref.type && !skipRender && !skipValueRender) {
						_subjects.state.next({
							name,
							values: skipClone
								? _formValues
								: _hasValuesSubscriber(name)
									? cloneObject(_formValues)
									: void 0,
						});
					}
				}
			}
		}
		(options.shouldDirty || options.shouldTouch) &&
			updateTouchAndDirty(
				name,
				field &&
					field._f &&
					!field._f.disabled &&
					(field._f.valueAsNumber || field._f.valueAsDate || field._f.setValueAs)
					? getFieldValueAs(value, field._f)
					: fieldValue,
				options.shouldTouch,
				options.shouldDirty,
				!skipRender,
			);
		options.shouldValidate &&
			trigger(name, {
				delayError: options.delayError,
			});
		if (
			options.shouldValidate &&
			field &&
			field._f &&
			field._f.deps &&
			(!Array.isArray(field._f.deps) || field._f.deps.length > 0)
		) {
			trigger(field._f.deps);
		}
	};
	const setFieldValues = (
		name,
		value,
		options,
		skipClone = false,
		skipRender = false,
		skipValueRender = false,
	) => {
		for (const fieldKey in value) {
			if (!Object.prototype.hasOwnProperty.call(value, fieldKey)) {
				continue;
			}
			const fieldValue = value[fieldKey];
			const fieldName = name + "." + fieldKey;
			const field = get(_fields, fieldName);
			if (_names.array.has(fieldName)) {
				_subjects.array.next({
					name: fieldName,
					values: skipClone ? _formValues : cloneObject(_formValues),
				});
			}
			if (field && field._f && isObject(fieldValue)) {
				setFieldValues(fieldName, fieldValue, {}, skipClone, skipRender, skipValueRender);
				setFieldValue(fieldName, fieldValue, options, skipClone, skipRender, skipValueRender);
				continue;
			}
			(_names.array.has(name) || isObject(fieldValue) || (field && !field._f)) &&
			!isDateObject(fieldValue)
				? setFieldValues(fieldName, fieldValue, options, skipClone, skipRender, skipValueRender)
				: setFieldValue(fieldName, fieldValue, options, skipClone, skipRender, skipValueRender);
		}
	};
	const _setValue = (
		name,
		value,
		options,
		skipClone,
		skipStateEmit = false,
		previousFormValues,
	) => {
		const field = get(_fields, name);
		const isFieldArray = _names.array.has(name);
		const cloneValue = skipClone ? value : cloneObject(value);
		const previousValue = get(_formValues, name);
		const isValueUnchanged = deepEqual(previousValue, cloneValue);
		if (!isValueUnchanged) {
			_bumpFieldArrayVersion(name);
			set(_formValues, name, cloneValue);
		}
		if (isFieldArray) {
			if (!previousFormValues || !deepEqual(get(previousFormValues, name), cloneValue)) {
				_subjects.array.next({
					name,
					values: skipClone ? _formValues : cloneObject(_formValues),
				});
			}
			if (_isTracked("isDirty", "dirtyFields") && options.shouldDirty) {
				_updateDirtyFields();
				_formState.isDirty = _getDirty(name, cloneValue);
				if (!skipStateEmit) {
					_subjects.state.next({
						name,
						dirtyFields: _formState.dirtyFields,
						isDirty: _formState.isDirty,
					});
				}
			}
			options.shouldValidate &&
				trigger(name, {
					delayError: options.delayError,
				});
		} else {
			const isEmpty =
				(Array.isArray(cloneValue) && !cloneValue.length) || isEmptyObject(cloneValue);
			const skipValueRender = !isValueUnchanged && !skipStateEmit;
			if (!field || field._f || isNullOrUndefined(cloneValue) || isEmpty) {
				setFieldValue(name, cloneValue, options, skipClone, skipStateEmit, skipValueRender);
			} else {
				setFieldValues(name, cloneValue, options, skipClone, skipStateEmit, skipValueRender);
			}
		}
		if (!isValueUnchanged && !skipStateEmit) {
			const watched = isWatched(name, _names);
			const emittedName = _state.mount || watched ? name : void 0;
			const fieldArrayItemNames = isFieldArray ? [] : getFieldArrayItemNames(_names.array, name);
			const values = skipClone
				? _formValues
				: _hasValuesSubscriber(emittedName) || fieldArrayItemNames.some(_hasValuesSubscriber)
					? cloneObject(_formValues)
					: void 0;
			_subjects.state.next({
				...(watched && _formState),
				name: emittedName,
				values,
			});
			for (const itemName of fieldArrayItemNames) {
				_subjects.state.next({
					name: itemName,
					values: values && cloneObject(_formValues),
				});
			}
		}
	};
	const setValue = (name, value, options = {}) => _setValue(name, value, options, false);
	const setValues = (formValues, options = {}) => {
		const nextFormValues = isFunction(formValues) ? formValues(_formValues) : formValues;
		if (
			!deepEqual(_formValues, nextFormValues) ||
			options.shouldValidate ||
			options.shouldDirty ||
			options.shouldTouch
		) {
			const updatedFormValues = cloneObject(nextFormValues);
			const previousFormValues = _formValues;
			_formValues = {
				..._formValues,
				...updatedFormValues,
			};
			for (const fieldName of /* @__PURE__ */ new Set([..._names.mount, ..._names.array])) {
				if (has(updatedFormValues, fieldName)) {
					_setValue(
						fieldName,
						get(updatedFormValues, fieldName),
						options,
						true,
						true,
						previousFormValues,
					);
				}
			}
			if (options.shouldDirty && _isTracked("isDirty", "dirtyFields")) {
				for (const name of Object.keys(updatedFormValues)) {
					updateTouchAndDirty(name, _formValues[name], false, true);
				}
			}
			_subjects.state.next({
				..._formState,
				name: void 0,
				type: void 0,
				...(_valuesSubscribers.size ? { values: _formValues } : {}),
			});
			if (options.shouldValidate) {
				_setValid();
			}
		}
	};
	const onChange = async (event) => {
		_state.mount = true;
		const target = event.target;
		let name = target.name;
		let isFieldValueUpdated = true;
		const field = get(_fields, name);
		const fieldInvalidationId = _fieldInvalidationId;
		const changeResetCallId = _resetCallId;
		const _updateIsFieldValueUpdated = (fieldValue) => {
			isFieldValueUpdated =
				!!get(_fields, name) &&
				!_isStale(name, fieldInvalidationId) &&
				deepEqual(fieldValue, get(_formValues, name, fieldValue));
		};
		if (field) {
			_state.keepIsValid = false;
			let error;
			let isValid;
			let shouldFlushError = false;
			const fieldValue = target.type ? getFieldValue(field._f) : getEventValue(event);
			const isBlurEvent = event.type === EVENTS.BLUR || event.type === EVENTS.FOCUS_OUT;
			const hasNoValidationEffect =
				!hasValidation(field._f) &&
				!_options.validate &&
				!_options.resolver &&
				!get(_formState.errors, name) &&
				!field._f.deps;
			const shouldSkipValidation =
				hasNoValidationEffect ||
				skipValidation(
					isBlurEvent,
					get(_formState.touchedFields, name),
					_formState.isSubmitted,
					_validationModeAfterSubmit,
					_validationModeBeforeSubmit,
				);
			const watched = isWatched(name, _names, isBlurEvent);
			!isBlurEvent && _bumpFieldArrayVersion(name);
			set(_formValues, name, cloneObject(fieldValue));
			if (isBlurEvent) {
				if (!target || !target.readOnly) {
					field._f.onBlur && field._f.onBlur(event);
					if (Object.prototype.hasOwnProperty.call(delayErrorCallbacks, name)) {
						shouldFlushError = true;
						delayErrorCallbacks[name](0);
					}
				}
			} else if (field._f.onChange) {
				field._f.onChange(event);
			}
			const fieldState = updateTouchAndDirty(name, fieldValue, isBlurEvent);
			const shouldRender = !isEmptyObject(fieldState) || watched;
			!isBlurEvent &&
				_subjects.state.next({
					name,
					type: event.type,
					...(_hasValuesSubscriber(name) ? { values: cloneObject(_formValues) } : {}),
				});
			if (shouldSkipValidation) {
				if ((!hasNoValidationEffect || !_formState.isValid) && _isTracked("isValid")) {
					if (_options.mode === "onBlur") {
						if (isBlurEvent) {
							_setValid();
						}
					} else if (!isBlurEvent) {
						_setValid();
					}
				}
				return shouldRender && _subjects.state.next({ name, ...(watched ? {} : fieldState) });
			}
			if (!_options.resolver && _options.validate) {
				await validateForm({
					name,
					eventType: event.type,
				});
				if (changeResetCallId !== _resetCallId) {
					return;
				}
			}
			!isBlurEvent && watched && _subjects.state.next({ ..._formState });
			if (_options.resolver) {
				const resetCallId = _resetCallId;
				const { errors } = await _runSchema([name]);
				if (resetCallId !== _resetCallId) {
					return;
				}
				_updateIsValidating(_namesNotStale([name], fieldInvalidationId));
				_updateIsFieldValueUpdated(fieldValue);
				if (!isFieldValueUpdated) {
					!isEmptyObject(fieldState) && _subjects.state.next(fieldState);
					return;
				}
				const previousErrorLookupResult = schemaErrorLookup(_formState.errors, _fields, name);
				const errorLookupResult = schemaErrorLookup(
					errors,
					_fields,
					previousErrorLookupResult.name || name,
				);
				error = errorLookupResult.error;
				name = errorLookupResult.name;
				isValid = isEmptyObject(errors);
			} else {
				const resetCallId = _resetCallId;
				const setValidCallId = ++_setValidCallId;
				_updateIsValidating([name], true);
				error = (
					await validateField(
						field,
						_names.disabled,
						_formValues,
						shouldDisplayAllAssociatedErrors,
						_options.shouldUseNativeValidation,
					)
				)[name];
				if (resetCallId !== _resetCallId) {
					return;
				}
				_updateIsValidating(_namesNotStale([name], fieldInvalidationId));
				_updateIsFieldValueUpdated(fieldValue);
				if (isFieldValueUpdated) {
					if (error) {
						isValid = false;
					} else if (_isTracked("isValid")) {
						isValid = await executeBuiltInValidation({
							fields: _fields,
							onlyCheckValid: true,
							name,
							eventType: event.type,
						});
						if (resetCallId !== _resetCallId) {
							return;
						}
						_updateIsFieldValueUpdated(fieldValue);
						if (setValidCallId !== _setValidCallId) {
							isValid = void 0;
						}
					}
				}
			}
			if (isFieldValueUpdated) {
				field._f.deps &&
					(!Array.isArray(field._f.deps) || field._f.deps.length > 0) &&
					trigger(field._f.deps);
				shouldRenderByError(name, isValid, error, fieldState);
				shouldFlushError &&
					Object.prototype.hasOwnProperty.call(delayErrorCallbacks, name) &&
					delayErrorCallbacks[name](0);
			}
		}
	};
	const _focusInput = (ref, key) => {
		if (get(_formState.errors, key) && isFocusable(ref)) {
			ref.focus();
			return 1;
		}
		return;
	};
	const trigger = async (name, options = {}) => {
		_state.keepIsValid = false;
		let isValid;
		let validationResult;
		const fieldNames = convertToArrayPayload(name);
		const resetCallId = _resetCallId;
		if (_options.resolver) {
			const errors = await executeSchemaAndUpdateState(isUndefined(name) ? name : fieldNames);
			isValid = isEmptyObject(errors);
			validationResult = name ? !fieldNames.some((name2) => get(errors, name2)) : isValid;
		} else if (name) {
			const fields = fieldNames.map((fieldName) => {
				const field = get(_fields, fieldName);
				return field && field._f ? { [fieldName]: field } : field;
			});
			const formValid =
				!_options.validate ||
				(await validateForm({
					name,
					eventType: EVENTS.TRIGGER,
				}));
			validationResult =
				(
					await Promise.all(
						fields.map((field) =>
							executeBuiltInValidation({
								fields: field,
								context: { valid: true, runRootValidation: true },
								eventType: EVENTS.TRIGGER,
							}),
						),
					)
				).every(Boolean) && formValid;
			!(!validationResult && !_formState.isValid) && _setValid();
		} else {
			validationResult = isValid = await executeBuiltInValidation({
				fields: _fields,
				name,
				eventType: EVENTS.TRIGGER,
			});
		}
		if (resetCallId !== _resetCallId) {
			return validationResult;
		}
		if (options.delayError && _options.delayError && isString(name)) {
			const error = get(_formState.errors, name);
			if (error) {
				unset(_formState.errors, name);
				delayErrorCallbacks[name] = debounce(name, () => updateErrors(name, error));
				delayErrorCallbacks[name](_options.delayError);
			} else {
				cancelDelayedError(name);
			}
		}
		if (options.shouldTouch) {
			const touchField = (fieldName) => {
				!_names.array.has(fieldName) && set(_formState.touchedFields, fieldName, true);
			};
			for (const fieldName of name ? fieldNames : _names.mount) {
				const field = get(_fields, fieldName);
				isObject(field) || Array.isArray(field)
					? iterateFieldsByAction(_fields, (_, key) => touchField(key), [fieldName])
					: touchField(fieldName);
			}
		}
		_formState.errors = { ..._formState.errors };
		_subjects.state.next({
			...(!isString(name) || (_isTracked("isValid") && isValid !== _formState.isValid)
				? {}
				: { name }),
			...(_options.resolver || !name ? { isValid } : {}),
			...(options.shouldTouch && _isTracked("touchedFields")
				? { touchedFields: _formState.touchedFields }
				: {}),
			errors: _formState.errors,
		});
		options.shouldFocus &&
			!validationResult &&
			iterateFieldsByAction(_fields, _focusInput, name ? fieldNames : _names.mount);
		return validationResult;
	};
	const getValues = (fieldNames, config) => {
		const fieldsState = (config === null || config === void 0 ? void 0 : config.dirtyFields)
			? _formState.dirtyFields
			: (config === null || config === void 0 ? void 0 : config.touchedFields)
				? _formState.touchedFields
				: void 0;
		let values =
			isUndefined(fieldNames) && !fieldsState
				? { ...(_state.mount ? _formValues : _defaultValues) }
				: _state.mount
					? _formValues
					: _defaultValues;
		if (fieldsState) {
			values = extractFormValues(fieldsState, values);
		}
		return isUndefined(fieldNames)
			? values
			: isString(fieldNames)
				? get(values, fieldNames)
				: fieldNames.map((name) => get(values, name));
	};
	const getErrors = (fieldNames) =>
		isUndefined(fieldNames)
			? { ..._formState.errors }
			: isString(fieldNames)
				? get(_formState.errors, fieldNames)
				: fieldNames.map((name) => get(_formState.errors, name));
	const getFieldState = (name, formState) => {
		const targetFormState = formState || _formState;
		const error = get(targetFormState.errors, name);
		return {
			invalid: !!error,
			isDirty: !!get(targetFormState.dirtyFields, name),
			error,
			isValidating: !!get(targetFormState.validatingFields, name),
			isTouched: !!get(targetFormState.touchedFields, name),
		};
	};
	const clearCustomValidity = (fields, names) =>
		_options.shouldUseNativeValidation &&
		iterateFieldsByAction(
			fields,
			(ref, _, _f) =>
				(_f.refs || [ref]).forEach(
					(ref2) => isFunction(ref2.setCustomValidity) && ref2.setCustomValidity(""),
				),
			names,
		);
	const clearErrors = (name) => {
		const names = name ? convertToArrayPayload(name) : void 0;
		if (names) {
			names.forEach((inputName) => {
				cancelDelayedErrorTree(inputName);
				clearCustomValidity(_fields, [inputName]);
				unset(_formState.errors, inputName);
				_formState.errors = { ..._formState.errors };
				_subjects.state.next({
					name: inputName,
					errors: _formState.errors,
				});
			});
		} else {
			Object.keys(delayErrorCallbacks).forEach(cancelDelayedError);
			clearCustomValidity(_fields);
			_formState.errors = {};
			_subjects.state.next({
				errors: _formState.errors,
			});
		}
	};
	const setError = (name, error, options) => {
		var _a;
		cancelDelayedErrorTree(name);
		const field = get(_fields, name, { _f: {} });
		const ref = field._f && field._f.ref;
		const currentError = get(_formState.errors, name) || {};
		const { ref: currentRef, message, type, types, ...restOfErrorTree } = currentError;
		set(_formState.errors, name, {
			...restOfErrorTree,
			...error,
			ref,
		});
		_formState.errors = { ..._formState.errors };
		_subjects.state.next({
			name,
			errors: _formState.errors,
			isValid: false,
		});
		if (options && options.shouldFocus) {
			const fieldRef = ((_a = field._f) === null || _a === void 0 ? void 0 : _a.refs)
				? field._f.refs.find((ref2) => !ref2.disabled) || field._f.refs[0]
				: ref;
			fieldRef && fieldRef.focus && fieldRef.focus();
		}
	};
	const watch = (name, defaultValue) => {
		if (isFunction(name)) {
			const valuesSubscriber = {};
			_valuesSubscribers.add(valuesSubscriber);
			const { unsubscribe } = _subjects.state.subscribe({
				next: (payload) =>
					"values" in payload && name(payload.values || _getWatch(void 0, defaultValue), payload),
			});
			return {
				unsubscribe: () => {
					_valuesSubscribers.delete(valuesSubscriber);
					unsubscribe();
				},
			};
		}
		return _getWatch(name, defaultValue, true);
	};
	const _subscribe = (props2) => {
		const valuesSubscriber = { name: props2.name, exact: props2.exact };
		props2.formState && props2.formState.values && _valuesSubscribers.add(valuesSubscriber);
		const { unsubscribe } = _subjects.state.subscribe({
			next: (formState) => {
				if (
					shouldSubscribeByName(props2.name, formState.name, props2.exact) &&
					shouldRenderFormState(formState, props2.formState || _proxyFormState)
				) {
					const values = formState.values || { ..._formValues };
					props2.callback({
						..._formState,
						...formState,
						validatingFields: _formState.validatingFields,
						isValidating: _formState.isValidating,
						values,
						defaultValues: _defaultValues,
					});
				}
			},
		});
		return () => {
			_valuesSubscribers.delete(valuesSubscriber);
			unsubscribe();
		};
	};
	const subscribe = (props2) => {
		_state.mount = true;
		const trackedKeys = Object.keys(props2.formState || {}).filter(
			(key) => props2.formState && props2.formState[key],
		);
		for (const key of trackedKeys) {
			_proxySubscribeFormState[key] = (_proxySubscribeFormState[key] || 0) + 1;
		}
		const unsubscribe = _subscribe({
			...props2,
			formState: {
				...defaultProxyFormState,
				...props2.formState,
			},
		});
		return () => {
			for (const key of trackedKeys.splice(0)) {
				_proxySubscribeFormState[key]--;
			}
			unsubscribe();
		};
	};
	const unregister = (name, options = {}) => {
		const requestedNames = name ? convertToArrayPayload(name) : [..._names.mount];
		const fieldNames = new Set(requestedNames);
		if (name) {
			for (const fieldName of _names.mount) {
				if (requestedNames.some((parent) => fieldName.startsWith(`${parent}.`))) {
					fieldNames.add(fieldName);
				}
			}
		}
		if (!options.keepIsValidating) {
			_updateValidatingFields(fieldNames);
		}
		if (fieldNames.size) {
			const callId = ++_fieldInvalidationId;
			for (const fieldName of fieldNames) {
				_fieldInvalidationIds[fieldName] = callId;
			}
		}
		for (const fieldName of fieldNames) {
			_names.mount.delete(fieldName);
			_names.array.delete(fieldName);
			_names.disabled.delete(fieldName);
			unset(_fields, fieldName);
			!options.keepValue && unset(_formValues, fieldName);
			if (!options.keepError) {
				cancelDelayedErrorTree(fieldName);
				unset(_formState.errors, fieldName);
			}
			!options.keepDirty && unset(_formState.dirtyFields, fieldName);
			!options.keepTouched && unset(_formState.touchedFields, fieldName);
			!_options.shouldUnregister && !options.keepDefaultValue && unset(_defaultValues, fieldName);
		}
		if (!options.keepError) {
			_formState.errors = { ..._formState.errors };
		}
		_subjects.state.next({
			..._formState,
			...(options.keepDirty ? {} : { isDirty: _getDirty() }),
			...(options.keepIsValidating
				? {}
				: { isValidating: !isEmptyObject(_formState.validatingFields) }),
			...(_valuesSubscribers.size ? { values: cloneObject(_formValues) } : {}),
		});
		!options.keepIsValid && _setValid();
	};
	const _setDisabledField = ({ disabled, name }) => {
		if ((isBoolean(disabled) && _state.mount) || !!disabled || _names.disabled.has(name)) {
			const wasDisabled = _names.disabled.has(name);
			const isDisabled = !!disabled;
			const disabledStateChanged = wasDisabled !== isDisabled;
			disabled ? _names.disabled.add(name) : _names.disabled.delete(name);
			disabledStateChanged && _state.mount && !_state.action && _setValid();
		}
	};
	const register = (name, options = {}) => {
		let field = get(_fields, name);
		const disabledIsDefined = isBoolean(options.disabled) || isBoolean(_options.disabled);
		const shouldRevalidateRemount =
			!_names.registerName.has(name) && field && field._f && !field._f.mount;
		set(_fields, name, {
			...(field || {}),
			_f: {
				...(field && field._f ? field._f : { ref: { name } }),
				name,
				mount: true,
				...options,
			},
		});
		_names.mount.add(name);
		if (field && field._f) {
			const nextField = get(_fields, name);
			for (const rule of REGISTER_VALIDATION_RULES) {
				if (!(rule in options)) {
					delete nextField._f[rule];
				}
			}
			if (shouldRevalidateRemount) {
				nextField._f.ref = { name };
				delete nextField._f.refs;
			}
		}
		_setDisabledField({
			disabled: isBoolean(options.disabled) ? options.disabled : _options.disabled,
			name,
		});
		if (!field || shouldRevalidateRemount) {
			updateValidAndValue(name, true, options.value);
		}
		return {
			...(disabledIsDefined ? { disabled: options.disabled || _options.disabled } : {}),
			...(_options.progressive
				? {
						required: !!getRuleValue(options.required),
						min: getRuleValue(options.min),
						max: getRuleValue(options.max),
						minLength: getRuleValue(options.minLength),
						maxLength: getRuleValue(options.maxLength),
						pattern: getRuleValue(options.pattern),
					}
				: {}),
			name,
			onChange,
			onBlur: onChange,
			ref: (ref) => {
				if (ref) {
					_names.registerName.add(name);
					register(name, options);
					_names.registerName.delete(name);
					field = get(_fields, name);
					const fieldRef = isUndefined(ref.value)
						? ref.querySelectorAll
							? ref.querySelectorAll("input,select,textarea")[0] || ref
							: ref
						: ref;
					const radioOrCheckbox = isRadioOrCheckbox(fieldRef);
					const refs = field._f.refs || [];
					if (
						radioOrCheckbox ? refs.find((option) => option === fieldRef) : fieldRef === field._f.ref
					) {
						return;
					}
					const newField = {
						...field._f,
					};
					if (radioOrCheckbox) {
						newField.refs = [
							...refs.filter(live),
							fieldRef,
							...(Array.isArray(get(_defaultValues, name)) ? [{}] : []),
						];
						newField.ref = { type: fieldRef.type, name };
					} else {
						newField.ref = fieldRef;
						delete newField.refs;
					}
					set(_fields, name, {
						_f: newField,
					});
					updateValidAndValue(name, false, void 0, fieldRef);
				} else {
					field = get(_fields, name, {});
					if (field._f) {
						field._f.mount = false;
					}
					(_options.shouldUnregister || options.shouldUnregister) &&
						!(isNameInFieldArray(_names.array, name) && _state.action) &&
						_names.unMount.add(name);
				}
			},
		};
	};
	const _focusError = () =>
		_options.shouldFocusError &&
		!_options.shouldUseNativeValidation &&
		iterateFieldsByAction(_fields, _focusInput, _names.mount);
	const _disableForm = (disabled) => {
		if (isBoolean(disabled)) {
			_subjects.state.next({ disabled });
			iterateFieldsByAction(
				_fields,
				(ref, _, _f) => {
					ref.disabled = _f.disabled || disabled;
					if (Array.isArray(_f.refs)) {
						_f.refs.forEach((inputRef) => {
							inputRef.disabled = _f.disabled || disabled;
						});
					}
				},
				0,
			);
		}
	};
	const handleSubmit = (onValid, onInvalid) => async (e) => {
		let result = void 0;
		let onValidError = void 0;
		let onValidFailed = false;
		if (e) {
			e.preventDefault && e.preventDefault();
			e.persist && e.persist();
		}
		let fieldValues = cloneObject(_formValues);
		_subjects.state.next({
			isSubmitting: true,
		});
		const resetCallId = _resetCallId;
		const onSubmitError = (error) => {
			if (resetCallId === _resetCallId) {
				_subjects.state.next({ isSubmitting: false });
			}
			throw error;
		};
		if (_options.resolver) {
			let validationResult;
			try {
				validationResult = await _runSchema();
			} catch (error) {
				onSubmitError(error);
			}
			const { errors, values } = validationResult;
			if (resetCallId !== _resetCallId) {
				return;
			}
			_updateIsValidating();
			Object.keys(delayErrorCallbacks).forEach(cancelDelayedError);
			_formState.errors = errors;
			fieldValues = cloneObject(values);
		} else {
			try {
				await executeBuiltInValidation({
					fields: _fields,
					eventType: EVENTS.SUBMIT,
				});
			} catch (error) {
				onSubmitError(error);
			}
			if (resetCallId !== _resetCallId) {
				return;
			}
			unset(_formState.errors, ROOT_ERROR_TYPE);
			_formState.errors = { ..._formState.errors };
		}
		if (_names.disabled.size && (isObject(fieldValues) || Array.isArray(fieldValues))) {
			for (const name of _names.disabled) {
				unset(fieldValues, name);
			}
		}
		if (isEmptyObject(_formState.errors)) {
			_subjects.state.next({
				errors: {},
			});
			try {
				result = await onValid(fieldValues, e);
			} catch (error) {
				onValidFailed = true;
				onValidError = error;
			}
		} else {
			if (onInvalid) {
				try {
					await onInvalid({ ..._formState.errors }, e);
				} catch (error) {
					onSubmitError(error);
				}
			}
			if (resetCallId === _resetCallId) {
				_focusError();
				setTimeout(_focusError);
			}
		}
		if (resetCallId === _resetCallId) {
			_subjects.state.next({
				isSubmitted: true,
				isSubmitting: false,
				isSubmitSuccessful: isEmptyObject(_formState.errors) && !onValidFailed,
				submitCount: _formState.submitCount + 1,
				errors: _formState.errors,
			});
		}
		if (onValidFailed) {
			throw onValidError;
		}
		return result;
	};
	const resetField = (name, options = {}) => {
		if (get(_fields, name)) {
			const callId = ++_fieldInvalidationId;
			_fieldInvalidationIds[name] = callId;
			for (const fieldName of _names.mount) {
				if (fieldName.startsWith(`${name}.`)) {
					_fieldInvalidationIds[fieldName] = callId;
				}
			}
			_updateValidatingFields([name]);
			if (isUndefined(options.defaultValue)) {
				setValue(name, cloneObject(get(_defaultValues, name)));
			} else {
				setValue(name, options.defaultValue);
				_defaultValues = cloneObject(_defaultValues);
				set(_defaultValues, name, cloneObject(options.defaultValue));
			}
			if (!options.keepTouched) {
				unset(_formState.touchedFields, name);
			}
			if (!options.keepDirty) {
				unset(_formState.dirtyFields, name);
				_formState.isDirty = !isUndefined(options.defaultValue)
					? _getDirty(name, cloneObject(get(_defaultValues, name)))
					: _getDirty();
			}
			if (!options.keepError) {
				cancelDelayedErrorTree(name);
				clearCustomValidity(_fields, [name]);
				unset(_formState.errors, name);
				_formState.errors = { ..._formState.errors };
				_setValid();
			}
			_subjects.state.next({
				..._formState,
				isValidating: !isEmptyObject(_formState.validatingFields),
			});
		}
	};
	const _reset = (formValues, keepStateOptions = {}) => {
		_resetCallId++;
		const updatedValues = formValues ? cloneObject(formValues) : _defaultValues;
		const cloneUpdatedValues = cloneObject(updatedValues);
		const isEmptyResetValues = isEmptyObject(formValues);
		const values = cloneUpdatedValues;
		const fieldRefs = _fields;
		const fieldArrayNames = _names.array;
		Object.keys(delayErrorCallbacks).forEach(cancelDelayedError);
		if (!keepStateOptions.keepDefaultValues) {
			_defaultValues = updatedValues;
		}
		if (!keepStateOptions.keepValues) {
			if (keepStateOptions.keepDirtyValues) {
				const fieldsToCheck = /* @__PURE__ */ new Set([
					..._names.mount,
					...collectDirtyFieldNames(
						getDirtyFields(_defaultValues, _formValues, void 0, fieldRefs, fieldArrayNames),
						_formState.dirtyFields,
					),
				]);
				for (const fieldName of fieldsToCheck) {
					const isDirty = get(_formState.dirtyFields, fieldName);
					const existingValue = get(_formValues, fieldName);
					if (
						fieldArrayNames.has(fieldName) &&
						Array.isArray(existingValue) &&
						existingValue.length
					) {
						continue;
					}
					const newValue = get(values, fieldName);
					if (isDirty && (!isUndefined(existingValue) || has(_formValues, fieldName))) {
						set(values, fieldName, existingValue);
					} else if (!isDirty && (!isUndefined(newValue) || has(values, fieldName))) {
						setValue(fieldName, newValue);
					}
				}
			} else {
				if (isWeb && isUndefined(formValues)) {
					for (const name of _names.mount) {
						const field = get(_fields, name);
						if (field && field._f) {
							const fieldReference = Array.isArray(field._f.refs) ? field._f.refs[0] : field._f.ref;
							if (isHTMLElement(fieldReference)) {
								const form = fieldReference.closest("form");
								if (form) {
									if (isFunction(form.reset)) {
										form.reset();
									} else {
										HTMLFormElement.prototype.reset.call(form);
									}
									break;
								}
							}
						}
					}
				}
				if (keepStateOptions.keepFieldsRef) {
					for (const fieldName of _names.mount) {
						setValue(fieldName, get(values, fieldName));
					}
				} else {
					_fields = {};
				}
			}
			if (_options.shouldUnregister) {
				_formValues = keepStateOptions.keepDefaultValues ? cloneObject(values) : {};
				if (keepStateOptions.keepFieldsRef || keepStateOptions.keepDirtyValues) {
					for (const fieldName of _names.mount) {
						set(_formValues, fieldName, get(values, fieldName));
					}
				}
			} else {
				_formValues = cloneObject(values);
			}
			_subjects.array.next({
				values: { ...values },
			});
			_subjects.state.next({
				name: void 0,
				type: void 0,
				values: { ...values },
			});
		}
		const keepFieldRegistrations =
			keepStateOptions.keepValues ||
			keepStateOptions.keepDirtyValues ||
			keepStateOptions.keepFieldsRef;
		_names = {
			mount: keepFieldRegistrations ? _names.mount : /* @__PURE__ */ new Set(),
			unMount: /* @__PURE__ */ new Set(),
			array: keepFieldRegistrations ? _names.array : /* @__PURE__ */ new Set(),
			registerName: /* @__PURE__ */ new Set(),
			disabled: keepFieldRegistrations
				? new Set([..._names.disabled].filter((name) => get(_fields, name)))
				: /* @__PURE__ */ new Set(),
			watch: /* @__PURE__ */ new Set(),
			watchAll: false,
			focus: "",
		};
		_state.mount =
			!_proxyFormState.isValid ||
			!!keepStateOptions.keepIsValid ||
			!!keepStateOptions.keepValues ||
			!!keepStateOptions.keepDirtyValues ||
			(!_options.shouldUnregister && !isEmptyObject(values));
		_state.watch = !!_options.shouldUnregister;
		_state.keepIsValid = !!keepStateOptions.keepIsValid;
		_state.action = false;
		_state.actionArrayLengths.clear();
		_dirtyFieldsStale = false;
		if (!keepStateOptions.keepErrors) {
			clearCustomValidity(fieldRefs);
			_formState.errors = {};
		}
		_subjects.state.next({
			submitCount: keepStateOptions.keepSubmitCount ? _formState.submitCount : 0,
			isDirty: isEmptyResetValues
				? false
				: keepStateOptions.keepDirty
					? _formState.isDirty
					: keepStateOptions.keepValues
						? _getDirty()
						: !!(
								keepStateOptions.keepDefaultValues &&
								formValues &&
								!deepEqual(formValues, _defaultValues)
							),
			isSubmitted: keepStateOptions.keepIsSubmitted ? _formState.isSubmitted : false,
			dirtyFields: isEmptyResetValues
				? {}
				: keepStateOptions.keepDirtyValues
					? keepStateOptions.keepDefaultValues && _formValues
						? getDirtyFields(_defaultValues, _formValues, void 0, fieldRefs, fieldArrayNames)
						: _formState.dirtyFields
					: keepStateOptions.keepDefaultValues && formValues
						? getDirtyFields(_defaultValues, formValues, void 0, fieldRefs, fieldArrayNames)
						: keepStateOptions.keepDirty
							? _formState.dirtyFields
							: keepStateOptions.keepValues
								? getDirtyFields(_defaultValues, _formValues, void 0, fieldRefs, fieldArrayNames)
								: {},
			touchedFields: keepStateOptions.keepTouched ? _formState.touchedFields : {},
			...(!keepStateOptions.keepIsValidating &&
			(_formState.isValidating || !isEmptyObject(_formState.validatingFields))
				? { validatingFields: {}, isValidating: false }
				: null),
			errors: keepStateOptions.keepErrors ? _formState.errors : {},
			isSubmitSuccessful: keepStateOptions.keepIsSubmitSuccessful
				? _formState.isSubmitSuccessful
				: false,
			isSubmitting: false,
			defaultValues: _defaultValues,
		});
	};
	const reset = (formValues, keepStateOptions) =>
		_reset(isFunction(formValues) ? formValues(_formValues) : formValues, {
			..._options.resetOptions,
			...keepStateOptions,
		});
	const setFocus = (name, options = {}) => {
		const field = get(_fields, name);
		const fieldReference = field && field._f;
		if (fieldReference) {
			const fieldRef = fieldReference.refs
				? fieldReference.refs.find((ref) => !ref.disabled) || fieldReference.refs[0]
				: fieldReference.ref;
			if (fieldRef.focus) {
				setTimeout(() => {
					fieldRef.focus();
					options.shouldSelect && isFunction(fieldRef.select) && fieldRef.select();
				});
			}
		}
	};
	const _setFormState = (updatedFormState) => {
		const { name, type, values, ...formState } = updatedFormState;
		if (Object.keys(formState).length) {
			_formState = {
				..._formState,
				...formState,
			};
		}
	};
	_subjects.state.subscribe({ next: _setFormState });
	const _resetDefaultValues = () =>
		isFunction(_options.defaultValues) &&
		_options.defaultValues().then((values) => {
			reset(values, _options.resetOptions);
			_subjects.state.next({
				isLoading: false,
			});
		});
	const resetDefaultValues = (values, options = {}) => {
		_defaultValues = cloneObject(values);
		if (!options.keepDirty) {
			const newDirtyFields = getDirtyFields(
				_defaultValues,
				_formValues,
				void 0,
				_fields,
				_names.array,
			);
			_formState.dirtyFields = newDirtyFields;
			_formState.isDirty = !isEmptyObject(newDirtyFields);
		}
		if (!options.keepIsValid) {
			_setValid();
		}
		_subjects.state.next({
			..._formState,
			defaultValues: _defaultValues,
		});
	};
	const methods = {
		control: {
			register,
			unregister,
			getFieldState,
			handleSubmit,
			setError,
			_subscribe,
			_runSchema,
			_updateIsValidating,
			_focusError,
			_getWatch,
			_getDirty,
			_setValid,
			_setFieldArray,
			_setDisabledField,
			_setErrors,
			_getFieldArray,
			_reset,
			_resetDefaultValues,
			_removeUnmounted,
			_disableForm,
			_subjects,
			_proxyFormState,
			get _fields() {
				return _fields;
			},
			get _formValues() {
				return _formValues;
			},
			get _state() {
				return _state;
			},
			set _state(value) {
				_state = value;
			},
			get _defaultValues() {
				return _defaultValues;
			},
			get _names() {
				return _names;
			},
			set _names(value) {
				_names = value;
			},
			get _formState() {
				return _formState;
			},
			get _options() {
				return _options;
			},
			set _options(value) {
				_options = {
					..._options,
					...value,
				};
				_validationModeBeforeSubmit = getValidationModes(_options.mode);
				_validationModeAfterSubmit = getValidationModes(_options.reValidateMode);
				shouldDisplayAllAssociatedErrors = _options.criteriaMode === VALIDATION_MODE.all;
			},
		},
		subscribe,
		trigger,
		register,
		handleSubmit,
		watch,
		setValue,
		setValues,
		getValues,
		getErrors,
		reset,
		resetField,
		resetDefaultValues,
		clearErrors,
		unregister,
		setError,
		setFocus,
		getFieldState,
	};
	return {
		...methods,
		formControl: methods,
	};
});
/** @line 2169 */
(function rs(e = {}) {
	let r = { ...Ze, ...e },
		t = {
			...N(ts),
			isLoading: ne(r.defaultValues),
			errors: N(r.errors) || {},
			disabled: r.disabled || !1,
		},
		s = {},
		i = z(r.defaultValues) || z(r.values) ? N(r.defaultValues || r.values) || {} : {},
		o = r.shouldUnregister ? {} : N(i),
		l = {
			action: !1,
			actionArrayLengths: new Map(),
			fieldArrayVersion: 0,
			mount: !1,
			watch: !1,
			keepIsValid: !1,
		},
		b = !1,
		d = {
			mount: new Set(),
			disabled: new Set(),
			unMount: new Set(),
			array: new Set(),
			watch: new Set(),
			registerName: new Set(),
		},
		y = {},
		T = {},
		S = new Set(),
		P = Oe(r.mode),
		K = Oe(r.reValidateMode),
		Y = {
			isDirty: !1,
			dirtyFields: !1,
			validatingFields: !1,
			touchedFields: !1,
			isValidating: !1,
			isValid: !1,
			errors: !1,
		},
		j = { ...Y },
		U = {},
		M = (...n) => n.some((u) => j[u] || U[u]),
		G = (n) => {
			for (let u of S) if (Lr(u.name, n, u.exact)) return !0;
			return !1;
		},
		V = { array: Tr(), state: Tr() },
		k = 0,
		ee = 0,
		w = 0,
		C = 0,
		oe = 0,
		ae = {},
		Q = r.criteriaMode === he.all,
		W = (n, u) => (a) => {
			(clearTimeout(T[n]), (T[n] = setTimeout(u, a)));
		},
		B = (n) => {
			(clearTimeout(T[n]), delete T[n], delete y[n]);
		},
		R = (n) => {
			B(n);
			let u = `${n}.`;
			for (let a of Object.keys(y)) a.startsWith(u) && B(a);
		},
		A = async (n) => {
			if (!l.keepIsValid && !r.disabled && (M("isValid") || n)) {
				let u = ++k,
					a = C,
					f;
				if (
					(r.resolver
						? ((f = re((await Ie(void 0, !0)).errors)), u === k && X())
						: (f = await Se({ fields: s, onlyCheckValid: !0, eventType: Ae.VALID })),
					u !== k)
				)
					return;
				if (a !== C) return A(n);
				f !== t.isValid && V.state.next({ isValid: f });
			}
		},
		F = (n, u) => {
			let a = [...n];
			if (!a.some((c) => c && (u ? h(t.validatingFields, c) !== !0 : Ue(t.validatingFields, c))))
				return;
			let f = N(t.validatingFields);
			for (let c of a) c && (u ? H(f, c, !0) : Z(f, c));
			ue(t.validatingFields, f) || (t.validatingFields = f);
		},
		x = (n, u) => ae[n] > u,
		$ = (n, u) => n.filter((a) => !x(a, u)),
		X = (n, u) => {
			!r.disabled &&
				M("isValidating", "validatingFields") &&
				(F(n || d.mount, u),
				V.state.next({
					validatingFields: t.validatingFields,
					isValidating: !re(t.validatingFields),
				}));
		},
		le = () => {
			t.dirtyFields = Ve(i, o, void 0, s, d.array);
		},
		_e = (n) => {
			for (let u of d.array)
				if (n.startsWith(`${u}.`)) {
					l.fieldArrayVersion++;
					return;
				}
		},
		de = (n, u = [], a, f, c = !0, _ = !0) => {
			if (f && a && !r.disabled) {
				((l.action = !0), (l.keepIsValid = !1));
				let m = h(s, n),
					p = m && m._f,
					g = p ? Object.assign([], m) : m;
				if (
					(l.actionArrayLengths.has(n) ||
						l.actionArrayLengths.set(n, Array.isArray(g) ? g.length : 0),
					_ && Array.isArray(g))
				) {
					let te = a(g, f.argA, f.argB) || g;
					p ? H(s, n, { ...te, _f: p }) : c && H(s, n, te);
				}
				let E = h(t.errors, n);
				if (_ && Array.isArray(E)) {
					let te = E.root,
						me = a(E, f.argA, f.argB) || E;
					(te && (me.root = te),
						c && H(t.errors, n, me),
						Vn(t.errors, n),
						(t.errors = { ...t.errors }));
				}
				let D = h(t.touchedFields, n),
					q = _ && Array.isArray(D);
				if (q) {
					let te = a(D, f.argA, f.argB);
					c && H(t.touchedFields, n, te);
				}
				let L = h(t.dirtyFields, n);
				if (_ && Array.isArray(L)) {
					let te = a(L, f.argA, f.argB) || L;
					c && H(t.dirtyFields, n, te);
				}
				(M("dirtyFields") ? le() : (b = !0),
					V.state.next({
						name: n,
						isDirty: ve(n, u),
						dirtyFields: t.dirtyFields,
						...(q && { touchedFields: t.touchedFields }),
						errors: t.errors,
						isValid: t.isValid,
					}));
			} else H(o, n, u);
		},
		ge = (n, u) => {
			(H(t.errors, n, u), (t.errors = { ...t.errors }), V.state.next({ errors: t.errors }));
		},
		be = (n) => {
			Object.keys(y).forEach(B);
			let u = !re(n);
			((t.errors = N(n)),
				V.state.next({ errors: t.errors, ...(u ? { isValid: !1 } : {}) }),
				!u && l.mount && A());
		},
		ft = (n) => (je(n) ? [n] : ke(n)),
		ss = (n) => {
			let u = ft(n),
				a = o,
				f = i;
			for (let c = 0; c < u.length - 1; c++) {
				let _ = u[c];
				if (((a = se(a) ? a : a[_]), (f = se(f) ? f : f[_]), a === null && f !== null)) return !0;
			}
			return !1;
		},
		ns = (n) => {
			if (!l.actionArrayLengths.size) return !1;
			let u = ft(n),
				a = o,
				f = "",
				c = -1,
				_ = 0;
			for (let m = 0; m < u.length; m++) {
				if (se(a)) return !1;
				let p = u[m];
				if (((f = f ? `${f}.${p}` : p), Array.isArray(a) && +p >= a.length))
					return c === -1 ? !1 : m === c ? +p < _ : !0;
				if (
					(l.actionArrayLengths.has(f) && ((c = m + 1), (_ = l.actionArrayLengths.get(f))),
					(a = a[p]),
					O(a) && c !== -1 && m > c && +u[c] < _)
				)
					return !0;
			}
			return !1;
		},
		is = (n) => {
			let u = o;
			for (let a of ft(n)) {
				if (Array.isArray(u) && +a >= u.length) return !0;
				u = u && u[a];
			}
			return !1;
		},
		Jt = (n, u, a, f) => {
			let c = h(s, n);
			if (c) {
				if (ss(n) || ns(n)) return;
				let _ = O(h(o, n)),
					m = h(o, n, O(a) ? h(i, n) : a),
					p = !!f && !t.isReady && dn(f);
				if (O(m) || (f && f.defaultChecked) || p || u) {
					let g = u ? m : kr(c._f);
					(!O(g) || !is(n)) &&
						(M("dirtyFields") && !ue(h(o, n), g) && (b = !0), H(o, n, g), p && He(n, g));
				} else We(n, m);
				l.mount &&
					!l.action &&
					(r.resolver && M("isValidating", "validatingFields")
						? Promise.resolve().then(() => A())
						: A(),
					_ && t.isDirty && M("isDirty") && (ve() || ((t.isDirty = !1), V.state.next({ ...t }))),
					r.shouldUnregister && _ && !O(h(o, n)) && (Xe(n, d) || G(n)) && (l.watch = !0));
			}
		},
		He = (n, u, a, f, c) => {
			let _ = !1,
				m = !1,
				p = { name: n };
			if (!r.disabled || f === !0) {
				if (!a || f) {
					let g = ue(h(i, n), u);
					if (
						(M("isDirty") &&
							((m = t.isDirty), (t.isDirty = p.isDirty = !g || ve()), (_ = m !== p.isDirty)),
						(m = !!h(t.dirtyFields, n)),
						g)
					)
						Z(t.dirtyFields, n);
					else {
						let D = h(i, n),
							q = h(s, n),
							L = (!(q && q._f) || d.array.has(n)) && zt(D) ? Ve(D, u, void 0, q, d.array) : !0;
						H(t.dirtyFields, n, L);
					}
					let E = !1;
					if (b || (g && (M("isDirty") ? t.isDirty : ve()))) {
						b = !1;
						let D = Ve(i, o, void 0, s, d.array);
						ue(t.dirtyFields, D) || ((E = !0), bn(t.dirtyFields, D));
					}
					((p.dirtyFields = t.dirtyFields), (_ = _ || (M("dirtyFields") && (E || m !== !g))));
				}
				if (a) {
					let g = Ue(t.touchedFields, n) ? h(t.touchedFields, n) : void 0;
					g ||
						(H(t.touchedFields, n, a),
						(p.touchedFields = t.touchedFields),
						(_ = _ || (M("touchedFields") && g !== a)));
				}
				_ && c && V.state.next(p);
			}
			return _ ? p : {};
		},
		os = (n, u, a, f) => {
			let c = h(t.errors, n),
				_ = M("isValid") && ce(u) && t.isValid !== u;
			if (
				(r.delayError && a
					? ((y[n] = W(n, () => ge(n, a))), y[n](r.delayError))
					: (B(n), a ? H(t.errors, n, a) : Z(t.errors, n), (t.errors = { ...t.errors })),
				(a ? !ue(c, a, !0) : c) || !re(f) || _)
			) {
				let m = { ...f, ...(_ && ce(u) ? { isValid: u } : {}), errors: t.errors, name: n };
				V.state.next(m);
			}
		},
		Ie = async (n, u) => (
			X(n, !0),
			await r.resolver(
				o,
				r.context,
				hn(n || d.mount, s, r.criteriaMode, r.shouldUseNativeValidation && !u),
			)
		),
		us = async (n) => {
			let u = C,
				a = oe,
				f = n ? n.filter((_) => h(s, _)) : [],
				{ errors: c } = await Ie(n);
			if (u !== C) return c;
			if ((X($(n || [...d.mount], a)), n)) {
				for (let _ of n) {
					if ((f.includes(_) && !h(s, _)) || x(_, a)) {
						Z(c, _);
						continue;
					}
					let m = h(c, _);
					R(_);
					let p = d.array.has(_) && z(m) && !Object.keys(m).some((D) => !Number.isNaN(Number(D))),
						g = h(s, _),
						E = z(g) && Object.keys(g).some((D) => D !== "_f");
					p
						? et(t.errors, { [_]: m }, _)
						: (m && (m.type || m.message)) || Array.isArray(m) || (z(m) && E)
							? H(t.errors, _, m)
							: Z(t.errors, _);
				}
				t.errors = { ...t.errors };
			} else {
				Object.keys(y).forEach(B);
				for (let _ of d.mount)
					if (x(_, a)) {
						let m = h(t.errors, _);
						m ? H(c, _, m) : Z(c, _);
					}
				t.errors = c;
			}
			return c;
		},
		ct = async ({ name: n, eventType: u, onlyCheckValid: a }) => {
			if (r.validate) {
				let f = C,
					c = a ? ee : ++ee,
					_ = a ? ++w : w,
					m = await r.validate({ formValues: o, formState: t, name: n, eventType: u });
				if (f !== C || (u !== Ae.SUBMIT && c !== ee) || (a && _ !== w)) return !0;
				if (a && (z(m) ? Object.values(m).some(Boolean) : ie(m) || !m)) return !1;
				if (z(m)) {
					let p = !0;
					qe(Te);
					for (let g in m) {
						let E = m[g];
						E &&
							((p = !1),
							ze(`${Te}.${g}`, {
								message: ie(E.message) ? E.message : "",
								type: E.type || fe.validate,
							}));
					}
					return p;
				} else
					return ie(m) || !m
						? (qe(Te), ze(Te, { message: m || "", type: fe.validate }), !1)
						: (qe(Te), !0);
			}
			return !0;
		},
		Se = async ({
			fields: n,
			onlyCheckValid: u,
			name: a,
			eventType: f,
			context: c = { valid: !0, runRootValidation: !1 },
		}) => {
			let _ = C;
			if (
				r.validate &&
				!c.runRootValidation &&
				((c.runRootValidation = !0),
				!(await ct({ name: a, eventType: f, onlyCheckValid: u })) && ((c.valid = !1), u))
			)
				return c.valid;
			for (let m in n) {
				let p = n[m];
				if (p) {
					let { _f: g, ...E } = p;
					if (g) {
						let D = d.array.has(g.name),
							q = gn(g),
							L = M("isValidating", "validatingFields");
						q && L && X([g.name], !0);
						let te = oe,
							me = await Lt(p, d.disabled, o, Q, r.shouldUseNativeValidation && !u, D);
						if (_ !== C) return c.valid;
						if ((q && L && X($([g.name], te)), !h(s, g.name) || x(g.name, te))) continue;
						if (me[g.name] && ((c.valid = !1), u)) break;
						if (
							(u ||
								(B(g.name),
								h(me, g.name)
									? D
										? et(t.errors, me, g.name)
										: H(t.errors, g.name, me[g.name])
									: Z(t.errors, g.name)),
							r.shouldUseNativeValidation && me[g.name])
						) {
							c.hasNativeError = !0;
							break;
						}
					}
					if (
						(!re(E) &&
							(await Se({ context: c, onlyCheckValid: u, fields: E, name: m, eventType: f })),
						c.hasNativeError || (u && !c.valid))
					)
						break;
				}
			}
			return c.valid;
		},
		as = () => {
			let n = [];
			for (let u of d.unMount) {
				let a = h(s, u);
				a && (a._f.refs ? a._f.refs.every((f) => !kt(f)) : !kt(a._f.ref)) && n.push(u);
			}
			(n.length && _t(n), (d.unMount = new Set()));
		},
		ve = (n, u) => (n && !O(u) && H(o, n, u), !ue(l.mount ? o : i, i)),
		dt = (n, u, a) => {
			let f = l.mount ? o : O(u) || !O(n) ? i : u;
			return Mt(n, d, O(n) ? { ...f } : f, a, u);
		},
		ls = (n) => Yt(h(l.mount ? o : i, n, r.shouldUnregister ? h(i, n, []) : [])),
		We = (n, u, a = {}, f = !1, c = !1, _ = !1) => {
			let m = h(s, n),
				p = u;
			if (m) {
				let g = m._f;
				if (g)
					if ((!g.disabled && H(o, n, $t(u, g)), (p = tt(g.ref) && se(u) ? "" : u), qt(g.ref))) {
						let E = se(u) ? [] : ye(u);
						[...g.ref.options].forEach((D) => (D.selected = E.includes(D.value)));
					} else
						g.refs
							? De(g.ref)
								? g.refs.forEach((E) => {
										(!E.defaultChecked || !E.disabled) &&
											(Array.isArray(p)
												? (E.checked = !O(E.value) && p.includes(E.value))
												: (E.checked = p === E.value || !!p));
									})
								: g.refs.forEach((E) => (E.checked = E.value === p))
							: st(g.ref)
								? (g.ref.value = "")
								: ((g.ref.value = p),
									!g.ref.type &&
										!c &&
										!_ &&
										V.state.next({ name: n, values: f ? o : G(n) ? N(o) : void 0 }));
			}
			((a.shouldDirty || a.shouldTouch) &&
				He(
					n,
					m && m._f && !m._f.disabled && (m._f.valueAsNumber || m._f.valueAsDate || m._f.setValueAs)
						? $t(u, m._f)
						: p,
					a.shouldTouch,
					a.shouldDirty,
					!c,
				),
				a.shouldValidate && Me(n, { delayError: a.delayError }),
				a.shouldValidate &&
					m &&
					m._f &&
					m._f.deps &&
					(!Array.isArray(m._f.deps) || m._f.deps.length > 0) &&
					Me(m._f.deps));
		},
		yt = (n, u, a, f = !1, c = !1, _ = !1) => {
			for (let m in u) {
				if (!Object.prototype.hasOwnProperty.call(u, m)) continue;
				let p = u[m],
					g = n + "." + m,
					E = h(s, g);
				if (
					(d.array.has(g) && V.array.next({ name: g, values: f ? o : N(o) }), E && E._f && z(p))
				) {
					(yt(g, p, {}, f, c, _), We(g, p, a, f, c, _));
					continue;
				}
				(d.array.has(n) || z(p) || (E && !E._f)) && !Fe(p)
					? yt(g, p, a, f, c, _)
					: We(g, p, a, f, c, _);
			}
		},
		Qt = (n, u, a, f, c = !1, _) => {
			let m = h(s, n),
				p = d.array.has(n),
				g = f ? u : N(u),
				E = h(o, n),
				D = ue(E, g);
			if ((D || (_e(n), H(o, n, g)), p))
				((!_ || !ue(h(_, n), g)) && V.array.next({ name: n, values: f ? o : N(o) }),
					M("isDirty", "dirtyFields") &&
						a.shouldDirty &&
						(le(),
						(t.isDirty = ve(n, g)),
						c || V.state.next({ name: n, dirtyFields: t.dirtyFields, isDirty: t.isDirty })),
					a.shouldValidate && Me(n, { delayError: a.delayError }));
			else {
				let q = (Array.isArray(g) && !g.length) || re(g),
					L = !D && !c;
				!m || m._f || se(g) || q ? We(n, g, a, f, c, L) : yt(n, g, a, f, c, L);
			}
			if (!D && !c) {
				let q = Xe(n, d),
					L = l.mount || q ? n : void 0,
					te = p ? [] : mn(d.array, n),
					me = f ? o : G(L) || te.some(G) ? N(o) : void 0;
				V.state.next({ ...(q && t), name: L, values: me });
				for (let Le of te) V.state.next({ name: Le, values: me && N(o) });
			}
		},
		Ne = (n, u, a = {}) => Qt(n, u, a, !1),
		fs = (n, u = {}) => {
			let a = ne(n) ? n(o) : n;
			if (!ue(o, a) || u.shouldValidate || u.shouldDirty || u.shouldTouch) {
				let f = N(a),
					c = o;
				o = { ...o, ...f };
				for (let _ of new Set([...d.mount, ...d.array])) Ue(f, _) && Qt(_, h(f, _), u, !0, !0, c);
				if (u.shouldDirty && M("isDirty", "dirtyFields"))
					for (let _ of Object.keys(f)) He(_, o[_], !1, !0);
				(V.state.next({ ...t, name: void 0, type: void 0, ...(S.size ? { values: o } : {}) }),
					u.shouldValidate && A());
			}
		},
		Xt = async (n) => {
			l.mount = !0;
			let u = n.target,
				a = u.name,
				f = !0,
				c = h(s, a),
				_ = oe,
				m = C,
				p = (g) => {
					f = !!h(s, a) && !x(a, _) && ue(g, h(o, a, g));
				};
			if (c) {
				l.keepIsValid = !1;
				let g,
					E,
					D = !1,
					q = u.type ? kr(c._f) : It(n),
					L = n.type === Ae.BLUR || n.type === Ae.FOCUS_OUT,
					te = !vn(c._f) && !r.validate && !r.resolver && !h(t.errors, a) && !c._f.deps,
					me = te || An(L, h(t.touchedFields, a), t.isSubmitted, K, P),
					Le = Xe(a, d, L);
				(!L && _e(a),
					H(o, a, N(q)),
					L
						? (!u || !u.readOnly) &&
							(c._f.onBlur && c._f.onBlur(n),
							Object.prototype.hasOwnProperty.call(y, a) && ((D = !0), y[a](0)))
						: c._f.onChange && c._f.onChange(n));
				let Pe = He(a, q, L),
					As = !re(Pe) || Le;
				if ((!L && V.state.next({ name: a, type: n.type, ...(G(a) ? { values: N(o) } : {}) }), me))
					return (
						(!te || !t.isValid) && M("isValid") && (r.mode === "onBlur" ? L && A() : L || A()),
						As && V.state.next({ name: a, ...(Le ? {} : Pe) })
					);
				if (!r.resolver && r.validate && (await ct({ name: a, eventType: n.type }), m !== C))
					return;
				if ((!L && Le && V.state.next({ ...t }), r.resolver)) {
					let Ge = C,
						{ errors: Ke } = await Ie([a]);
					if (Ge !== C) return;
					if ((X($([a], _)), p(q), !f)) {
						!re(Pe) && V.state.next(Pe);
						return;
					}
					let Vs = Nr(t.errors, s, a),
						ur = Nr(Ke, s, Vs.name || a);
					((g = ur.error), (a = ur.name), (E = re(Ke)));
				} else {
					let Ge = C,
						Ke = ++k;
					if (
						(X([a], !0),
						(g = (await Lt(c, d.disabled, o, Q, r.shouldUseNativeValidation))[a]),
						Ge !== C)
					)
						return;
					if ((X($([a], _)), p(q), f)) {
						if (g) E = !1;
						else if (M("isValid")) {
							if (
								((E = await Se({ fields: s, onlyCheckValid: !0, name: a, eventType: n.type })),
								Ge !== C)
							)
								return;
							(p(q), Ke !== k && (E = void 0));
						}
					}
				}
				f &&
					(c._f.deps && (!Array.isArray(c._f.deps) || c._f.deps.length > 0) && Me(c._f.deps),
					os(a, E, g, Pe),
					D && Object.prototype.hasOwnProperty.call(y, a) && y[a](0));
			}
		},
		Zt = (n, u) => {
			if (h(t.errors, u) && qr(n)) return (n.focus(), 1);
		},
		Me = async (n, u = {}) => {
			l.keepIsValid = !1;
			let a,
				f,
				c = ye(n),
				_ = C;
			if (r.resolver) {
				let m = await us(O(n) ? n : c);
				((a = re(m)), (f = n ? !c.some((p) => h(m, p)) : a));
			} else if (n) {
				let m = c.map((g) => {
						let E = h(s, g);
						return E && E._f ? { [g]: E } : E;
					}),
					p = !r.validate || (await ct({ name: n, eventType: Ae.TRIGGER }));
				((f =
					(
						await Promise.all(
							m.map((g) =>
								Se({
									fields: g,
									context: { valid: !0, runRootValidation: !0 },
									eventType: Ae.TRIGGER,
								}),
							),
						)
					).every(Boolean) && p),
					!(!f && !t.isValid) && A());
			} else f = a = await Se({ fields: s, name: n, eventType: Ae.TRIGGER });
			if (_ !== C) return f;
			if (u.delayError && r.delayError && ie(n)) {
				let m = h(t.errors, n);
				m ? (Z(t.errors, n), (y[n] = W(n, () => ge(n, m))), y[n](r.delayError)) : B(n);
			}
			if (u.shouldTouch) {
				let m = (p) => {
					!d.array.has(p) && H(t.touchedFields, p, !0);
				};
				for (let p of n ? c : d.mount) {
					let g = h(s, p);
					z(g) || Array.isArray(g) ? pe(s, (E, D) => m(D), [p]) : m(p);
				}
			}
			return (
				(t.errors = { ...t.errors }),
				V.state.next({
					...(!ie(n) || (M("isValid") && a !== t.isValid) ? {} : { name: n }),
					...(r.resolver || !n ? { isValid: a } : {}),
					...(u.shouldTouch && M("touchedFields") ? { touchedFields: t.touchedFields } : {}),
					errors: t.errors,
				}),
				u.shouldFocus && !f && pe(s, Zt, n ? c : d.mount),
				f
			);
		},
		cs = (n, u) => {
			let a = u?.dirtyFields ? t.dirtyFields : u?.touchedFields ? t.touchedFields : void 0,
				f = O(n) && !a ? { ...(l.mount ? o : i) } : l.mount ? o : i;
			return (a && (f = Jr(a, f)), O(n) ? f : ie(n) ? h(f, n) : n.map((c) => h(f, c)));
		},
		ds = (n) => (O(n) ? { ...t.errors } : ie(n) ? h(t.errors, n) : n.map((u) => h(t.errors, u))),
		er = (n, u) => {
			let a = u || t,
				f = h(a.errors, n);
			return {
				invalid: !!f,
				isDirty: !!h(a.dirtyFields, n),
				error: f,
				isValidating: !!h(a.validatingFields, n),
				isTouched: !!h(a.touchedFields, n),
			};
		},
		Ye = (n, u) =>
			r.shouldUseNativeValidation &&
			pe(
				n,
				(a, f, c) =>
					(c.refs || [a]).forEach((_) => ne(_.setCustomValidity) && _.setCustomValidity("")),
				u,
			),
		qe = (n) => {
			let u = n ? ye(n) : void 0;
			u
				? u.forEach((a) => {
						(R(a),
							Ye(s, [a]),
							Z(t.errors, a),
							(t.errors = { ...t.errors }),
							V.state.next({ name: a, errors: t.errors }));
					})
				: (Object.keys(y).forEach(B), Ye(s), (t.errors = {}), V.state.next({ errors: t.errors }));
		},
		ze = (n, u, a) => {
			var f;
			R(n);
			let c = h(s, n, { _f: {} }),
				_ = c._f && c._f.ref,
				m = h(t.errors, n) || {},
				{ ref: p, message: g, type: E, types: D, ...q } = m;
			if (
				(H(t.errors, n, { ...q, ...u, ref: _ }),
				(t.errors = { ...t.errors }),
				V.state.next({ name: n, errors: t.errors, isValid: !1 }),
				a && a.shouldFocus)
			) {
				let L =
					!((f = c._f) === null || f === void 0) && f.refs
						? c._f.refs.find((te) => !te.disabled) || c._f.refs[0]
						: _;
				L && L.focus && L.focus();
			}
		},
		ys = (n, u) => {
			if (ne(n)) {
				let a = {};
				S.add(a);
				let { unsubscribe: f } = V.state.subscribe({
					next: (c) => "values" in c && n(c.values || dt(void 0, u), c),
				});
				return {
					unsubscribe: () => {
						(S.delete(a), f());
					},
				};
			}
			return dt(n, u, !0);
		},
		tr = (n) => {
			let u = { name: n.name, exact: n.exact };
			n.formState && n.formState.values && S.add(u);
			let { unsubscribe: a } = V.state.subscribe({
				next: (f) => {
					if (Lr(n.name, f.name, n.exact) && es(f, n.formState || j)) {
						let c = f.values || { ...o };
						n.callback({
							...t,
							...f,
							validatingFields: t.validatingFields,
							isValidating: t.isValidating,
							values: c,
							defaultValues: i,
						});
					}
				},
			});
			return () => {
				(S.delete(u), a());
			};
		},
		_s = (n) => {
			l.mount = !0;
			let u = Object.keys(n.formState || {}).filter((f) => n.formState && n.formState[f]);
			for (let f of u) U[f] = (U[f] || 0) + 1;
			let a = tr({ ...n, formState: { ...Y, ...n.formState } });
			return () => {
				for (let f of u.splice(0)) U[f]--;
				a();
			};
		},
		_t = (n, u = {}) => {
			let a = n ? ye(n) : [...d.mount],
				f = new Set(a);
			if (n) for (let c of d.mount) a.some((_) => c.startsWith(`${_}.`)) && f.add(c);
			if ((u.keepIsValidating || F(f), f.size)) {
				let c = ++oe;
				for (let _ of f) ae[_] = c;
			}
			for (let c of f)
				(d.mount.delete(c),
					d.array.delete(c),
					d.disabled.delete(c),
					Z(s, c),
					!u.keepValue && Z(o, c),
					u.keepError || (R(c), Z(t.errors, c)),
					!u.keepDirty && Z(t.dirtyFields, c),
					!u.keepTouched && Z(t.touchedFields, c),
					!r.shouldUnregister && !u.keepDefaultValue && Z(i, c));
			(u.keepError || (t.errors = { ...t.errors }),
				V.state.next({
					...t,
					...(u.keepDirty ? {} : { isDirty: ve() }),
					...(u.keepIsValidating ? {} : { isValidating: !re(t.validatingFields) }),
					...(S.size ? { values: N(o) } : {}),
				}),
				!u.keepIsValid && A());
		},
		rr = ({ disabled: n, name: u }) => {
			if ((ce(n) && l.mount) || n || d.disabled.has(u)) {
				let c = d.disabled.has(u) !== !!n;
				(n ? d.disabled.add(u) : d.disabled.delete(u), c && l.mount && !l.action && A());
			}
		},
		mt = (n, u = {}) => {
			let a = h(s, n),
				f = ce(u.disabled) || ce(r.disabled),
				c = !d.registerName.has(n) && a && a._f && !a._f.mount;
			if (
				(H(s, n, {
					...(a || {}),
					_f: { ...(a && a._f ? a._f : { ref: { name: n } }), name: n, mount: !0, ...u },
				}),
				d.mount.add(n),
				a && a._f)
			) {
				let _ = h(s, n);
				for (let m of Gs) m in u || delete _._f[m];
				c && ((_._f.ref = { name: n }), delete _._f.refs);
			}
			return (
				rr({ disabled: ce(u.disabled) ? u.disabled : r.disabled, name: n }),
				(!a || c) && Jt(n, !0, u.value),
				{
					...(f ? { disabled: u.disabled || r.disabled } : {}),
					...(r.progressive
						? {
								required: !!Re(u.required),
								min: Re(u.min),
								max: Re(u.max),
								minLength: Re(u.minLength),
								maxLength: Re(u.maxLength),
								pattern: Re(u.pattern),
							}
						: {}),
					name: n,
					onChange: Xt,
					onBlur: Xt,
					ref: (_) => {
						if (_) {
							(d.registerName.add(n), mt(n, u), d.registerName.delete(n), (a = h(s, n)));
							let m =
									(O(_.value) &&
										_.querySelectorAll &&
										_.querySelectorAll("input,select,textarea")[0]) ||
									_,
								p = yn(m),
								g = a._f.refs || [];
							if (p ? g.find((D) => D === m) : m === a._f.ref) return;
							let E = { ...a._f };
							(p
								? ((E.refs = [...g.filter(kt), m, ...(Array.isArray(h(i, n)) ? [{}] : [])]),
									(E.ref = { type: m.type, name: n }))
								: ((E.ref = m), delete E.refs),
								H(s, n, { _f: E }),
								Jt(n, !1, void 0, m));
						} else
							((a = h(s, n, {})),
								a._f && (a._f.mount = !1),
								(r.shouldUnregister || u.shouldUnregister) &&
									!(Ur(d.array, n) && l.action) &&
									d.unMount.add(n));
					},
				}
			);
		},
		ht = () => r.shouldFocusError && !r.shouldUseNativeValidation && pe(s, Zt, d.mount),
		ms = (n) => {
			ce(n) &&
				(V.state.next({ disabled: n }),
				pe(
					s,
					(u, a, f) => {
						((u.disabled = f.disabled || n),
							Array.isArray(f.refs) &&
								f.refs.forEach((c) => {
									c.disabled = f.disabled || n;
								}));
					},
					0,
				));
		},
		sr = (n, u) => async (a) => {
			let f,
				c,
				_ = !1;
			a && (a.preventDefault && a.preventDefault(), a.persist && a.persist());
			let m = N(o);
			V.state.next({ isSubmitting: !0 });
			let p = C,
				g = (E) => {
					throw (p === C && V.state.next({ isSubmitting: !1 }), E);
				};
			if (r.resolver) {
				let E;
				try {
					E = await Ie();
				} catch (L) {
					g(L);
				}
				let { errors: D, values: q } = E;
				if (p !== C) return;
				(X(), Object.keys(y).forEach(B), (t.errors = D), (m = N(q)));
			} else {
				try {
					await Se({ fields: s, eventType: Ae.SUBMIT });
				} catch (E) {
					g(E);
				}
				if (p !== C) return;
				(Z(t.errors, $e), (t.errors = { ...t.errors }));
			}
			if (d.disabled.size && (z(m) || Array.isArray(m))) for (let E of d.disabled) Z(m, E);
			if (re(t.errors)) {
				V.state.next({ errors: {} });
				try {
					f = await n(m, a);
				} catch (E) {
					((_ = !0), (c = E));
				}
			} else {
				if (u)
					try {
						await u({ ...t.errors }, a);
					} catch (E) {
						g(E);
					}
				p === C && (ht(), setTimeout(ht));
			}
			if (
				(p === C &&
					V.state.next({
						isSubmitted: !0,
						isSubmitting: !1,
						isSubmitSuccessful: re(t.errors) && !_,
						submitCount: t.submitCount + 1,
						errors: t.errors,
					}),
				_)
			)
				throw c;
			return f;
		},
		hs = (n, u = {}) => {
			if (h(s, n)) {
				let a = ++oe;
				ae[n] = a;
				for (let f of d.mount) f.startsWith(`${n}.`) && (ae[f] = a);
				(F([n]),
					O(u.defaultValue)
						? Ne(n, N(h(i, n)))
						: (Ne(n, u.defaultValue), (i = N(i)), H(i, n, N(u.defaultValue))),
					u.keepTouched || Z(t.touchedFields, n),
					u.keepDirty ||
						(Z(t.dirtyFields, n), (t.isDirty = O(u.defaultValue) ? ve() : ve(n, N(h(i, n))))),
					u.keepError || (R(n), Ye(s, [n]), Z(t.errors, n), (t.errors = { ...t.errors }), A()),
					V.state.next({ ...t, isValidating: !re(t.validatingFields) }));
			}
		},
		nr = (n, u = {}) => {
			C++;
			let a = n ? N(n) : i,
				f = N(a),
				c = re(n),
				_ = f,
				m = s,
				p = d.array;
			if ((Object.keys(y).forEach(B), u.keepDefaultValues || (i = a), !u.keepValues)) {
				if (u.keepDirtyValues) {
					let E = new Set([...d.mount, ...Qr(Ve(i, o, void 0, m, p), t.dirtyFields)]);
					for (let D of E) {
						let q = h(t.dirtyFields, D),
							L = h(o, D);
						if (p.has(D) && Array.isArray(L) && L.length) continue;
						let te = h(_, D);
						q && (!O(L) || Ue(o, D)) ? H(_, D, L) : !q && (!O(te) || Ue(_, D)) && Ne(D, te);
					}
				} else {
					if (jt && O(n))
						for (let E of d.mount) {
							let D = h(s, E);
							if (D && D._f) {
								let q = Array.isArray(D._f.refs) ? D._f.refs[0] : D._f.ref;
								if (tt(q)) {
									let L = q.closest("form");
									if (L) {
										ne(L.reset) ? L.reset() : HTMLFormElement.prototype.reset.call(L);
										break;
									}
								}
							}
						}
					if (u.keepFieldsRef) for (let E of d.mount) Ne(E, h(_, E));
					else s = {};
				}
				if (r.shouldUnregister) {
					if (((o = u.keepDefaultValues ? N(_) : {}), u.keepFieldsRef || u.keepDirtyValues))
						for (let E of d.mount) H(o, E, h(_, E));
				} else o = N(_);
				(V.array.next({ values: { ..._ } }),
					V.state.next({ name: void 0, type: void 0, values: { ..._ } }));
			}
			let g = u.keepValues || u.keepDirtyValues || u.keepFieldsRef;
			((d = {
				mount: g ? d.mount : new Set(),
				unMount: new Set(),
				array: g ? d.array : new Set(),
				registerName: new Set(),
				disabled: g ? new Set([...d.disabled].filter((E) => h(s, E))) : new Set(),
				watch: new Set(),
				watchAll: !1,
				focus: "",
			}),
				(l.mount =
					!j.isValid ||
					!!u.keepIsValid ||
					!!u.keepValues ||
					!!u.keepDirtyValues ||
					(!r.shouldUnregister && !re(_))),
				(l.watch = !!r.shouldUnregister),
				(l.keepIsValid = !!u.keepIsValid),
				(l.action = !1),
				l.actionArrayLengths.clear(),
				(b = !1),
				u.keepErrors || (Ye(m), (t.errors = {})),
				V.state.next({
					submitCount: u.keepSubmitCount ? t.submitCount : 0,
					isDirty: c
						? !1
						: u.keepDirty
							? t.isDirty
							: u.keepValues
								? ve()
								: !!(u.keepDefaultValues && n && !ue(n, i)),
					isSubmitted: u.keepIsSubmitted ? t.isSubmitted : !1,
					dirtyFields: c
						? {}
						: u.keepDirtyValues
							? u.keepDefaultValues && o
								? Ve(i, o, void 0, m, p)
								: t.dirtyFields
							: u.keepDefaultValues && n
								? Ve(i, n, void 0, m, p)
								: u.keepDirty
									? t.dirtyFields
									: u.keepValues
										? Ve(i, o, void 0, m, p)
										: {},
					touchedFields: u.keepTouched ? t.touchedFields : {},
					...(!u.keepIsValidating && (t.isValidating || !re(t.validatingFields))
						? { validatingFields: {}, isValidating: !1 }
						: null),
					errors: u.keepErrors ? t.errors : {},
					isSubmitSuccessful: u.keepIsSubmitSuccessful ? t.isSubmitSuccessful : !1,
					isSubmitting: !1,
					defaultValues: i,
				}));
		},
		ir = (n, u) => nr(ne(n) ? n(o) : n, { ...r.resetOptions, ...u }),
		gs = (n, u = {}) => {
			let a = h(s, n),
				f = a && a._f;
			if (f) {
				let c = f.refs ? f.refs.find((_) => !_.disabled) || f.refs[0] : f.ref;
				c.focus &&
					setTimeout(() => {
						(c.focus(), u.shouldSelect && ne(c.select) && c.select());
					});
			}
		},
		vs = (n) => {
			let { name: u, type: a, values: f, ...c } = n;
			Object.keys(c).length && (t = { ...t, ...c });
		};
	V.state.subscribe({ next: vs });
	let or = {
		control: {
			register: mt,
			unregister: _t,
			getFieldState: er,
			handleSubmit: sr,
			setError: ze,
			_subscribe: tr,
			_runSchema: Ie,
			_updateIsValidating: X,
			_focusError: ht,
			_getWatch: dt,
			_getDirty: ve,
			_setValid: A,
			_setFieldArray: de,
			_setDisabledField: rr,
			_setErrors: be,
			_getFieldArray: ls,
			_reset: nr,
			_resetDefaultValues: () =>
				ne(r.defaultValues) &&
				r.defaultValues().then((n) => {
					(ir(n, r.resetOptions), V.state.next({ isLoading: !1 }));
				}),
			_removeUnmounted: as,
			_disableForm: ms,
			_subjects: V,
			_proxyFormState: j,
			get _fields() {
				return s;
			},
			get _formValues() {
				return o;
			},
			get _state() {
				return l;
			},
			set _state(n) {
				l = n;
			},
			get _defaultValues() {
				return i;
			},
			get _names() {
				return d;
			},
			set _names(n) {
				d = n;
			},
			get _formState() {
				return t;
			},
			get _options() {
				return r;
			},
			set _options(n) {
				((r = { ...r, ...n }),
					(P = Oe(r.mode)),
					(K = Oe(r.reValidateMode)),
					(Q = r.criteriaMode === he.all));
			},
		},
		subscribe: _s,
		trigger: Me,
		register: mt,
		handleSubmit: sr,
		watch: ys,
		setValue: Ne,
		setValues: fs,
		getValues: cs,
		getErrors: ds,
		reset: ir,
		resetField: hs,
		resetDefaultValues: (n, u = {}) => {
			if (((i = N(n)), !u.keepDirty)) {
				let a = Ve(i, o, void 0, s, d.array);
				((t.dirtyFields = a), (t.isDirty = !re(a)));
			}
			(u.keepIsValid || A(), V.state.next({ ...t, defaultValues: i }));
		},
		clearErrors: qe,
		unregister: _t,
		setError: ze,
		setFocus: gs,
		getFieldState: er,
	};
	return { ...or, formControl: or };
});
/** @line 2169 */
(function tr(e = {}) {
	let t = { ...te, ...e },
		r = {
			...k(tt),
			isLoading: P(t.defaultValues),
			errors: k(t.errors) || {},
			disabled: t.disabled || !1,
		},
		a = {},
		s = ((b(t.defaultValues) || b(t.values)) && k(t.defaultValues || t.values)) || {},
		l = t.shouldUnregister ? {} : k(s),
		i = {
			action: !1,
			actionArrayLengths: new Map(),
			fieldArrayVersion: 0,
			mount: !1,
			watch: !1,
			keepIsValid: !1,
		},
		n = !1,
		u = {
			mount: new Set(),
			disabled: new Set(),
			unMount: new Set(),
			array: new Set(),
			watch: new Set(),
			registerName: new Set(),
		},
		o = {},
		f = {},
		d = new Set(),
		c = ei(t.mode),
		y = ei(t.reValidateMode),
		_ = {
			isDirty: !1,
			dirtyFields: !1,
			validatingFields: !1,
			touchedFields: !1,
			isValidating: !1,
			isValid: !1,
			errors: !1,
		},
		V = { ..._ },
		x = {},
		j = (...e) => e.some((e) => V[e] || x[e]),
		C = (e) => {
			for (let t of d) if (e7(t.name, e, t.exact)) return !0;
			return !1;
		},
		M = { array: eB(), state: eB() },
		B = 0,
		W = 0,
		q = 0,
		z = 0,
		G = 0,
		Y = {},
		K = "all" === t.criteriaMode,
		Q = (e, t) => (r) => {
			(clearTimeout(f[e]), (f[e] = setTimeout(t, r)));
		},
		ee = (e) => {
			(clearTimeout(f[e]), delete f[e], delete o[e]);
		},
		et = (e) => {
			ee(e);
			let t = `${e}.`;
			for (let e of Object.keys(o)) e.startsWith(t) && ee(e);
		},
		er = async (e) => {
			if (!i.keepIsValid && !t.disabled && (j("isValid") || e)) {
				let s,
					l = ++B,
					i = z;
				if (
					(t.resolver
						? ((s = ef((await eg(void 0, !0)).errors)), l === B && ey())
						: (s = await ex({ fields: a, onlyCheckValid: !0, eventType: "valid" })),
					l === B)
				) {
					if (i !== z) return er(e);
					s !== r.isValid && M.state.next({ isValid: s });
				}
			}
		},
		ea = (e, t) => {
			let a = [...e];
			if (!a.some((e) => e && (t ? !0 !== U(r.validatingFields, e) : eq(r.validatingFields, e))))
				return;
			let s = k(r.validatingFields);
			for (let e of a) e && (t ? H(s, e, !0) : eD(s, e));
			J(r.validatingFields, s) || (r.validatingFields = s);
		},
		es = (e, t) => Y[e] > t,
		el = (e, t) => e.filter((e) => !es(e, t)),
		ey = (e, a) => {
			!t.disabled &&
				j("isValidating", "validatingFields") &&
				(ea(e || u.mount, a),
				M.state.next({
					validatingFields: r.validatingFields,
					isValidating: !ef(r.validatingFields),
				}));
		},
		em = () => {
			r.dirtyFields = e0(s, l, void 0, a, u.array);
		},
		ep = (e) => {
			for (let t of u.array) if (e.startsWith(`${t}.`)) return void i.fieldArrayVersion++;
		},
		eh = (e, t) => {
			(H(r.errors, e, t), (r.errors = { ...r.errors }), M.state.next({ errors: r.errors }));
		},
		ev = (e) => (L.test(e) ? [e] : A(e)),
		e_ = (e, o, f, d) => {
			let c = U(a, e);
			if (c) {
				let a;
				if (
					((e) => {
						let t = ev(e),
							r = l,
							a = s;
						for (let e = 0; e < t.length - 1; e++) {
							let s = t[e];
							if (((r = v(r) ? r : r[s]), (a = v(a) ? a : a[s]), null === r && null !== a))
								return !0;
						}
						return !1;
					})(e) ||
					((e) => {
						if (!i.actionArrayLengths.size) return !1;
						let t = ev(e),
							r = l,
							a = "",
							s = -1,
							n = 0;
						for (let e = 0; e < t.length && !v(r); e++) {
							let l = t[e];
							if (((a = a ? `${a}.${l}` : l), Array.isArray(r) && +l >= r.length))
								return -1 !== s && (e !== s || +l < n);
							if (
								(i.actionArrayLengths.has(a) && ((s = e + 1), (n = i.actionArrayLengths.get(a))),
								$((r = r[l])) && -1 !== s && e > s && +t[s] < n)
							)
								return !0;
						}
						return !1;
					})(e)
				)
					return;
				let y = $(U(l, e)),
					p = U(l, e, $(f) ? U(s, e) : f),
					h =
						!!d &&
						!r.isReady &&
						(m(d)
							? d.checked !== d.defaultChecked
							: "select-one" === d.type || ez(d)
								? ((a = [...d.options]),
									d.multiple || !(d.size < 2) || a.some((e) => e.defaultSelected)
										? a.some((e) => e.selected !== e.defaultSelected)
										: d.selectedIndex !==
											a.findIndex((e) => {
												var t;
												return (
													!e.disabled &&
													!(null == (t = e.parentElement)
														? void 0
														: t.matches("optgroup[disabled]"))
												);
											}))
								: !ec(d) &&
									"range" !== d.type &&
									"color" !== d.type &&
									"defaultValue" in d &&
									d.value !== d.defaultValue);
				if ($(p) || (d && d.defaultChecked) || h || o) {
					let t = o ? p : e2(c._f);
					($(t) &&
						((e) => {
							let t = l;
							for (let r of ev(e)) {
								if (Array.isArray(t) && +r >= t.length) return !0;
								t = t && t[r];
							}
							return !1;
						})(e)) ||
						(j("dirtyFields") && !J(U(l, e), t) && (n = !0), H(l, e, t), h && eb(e, t));
				} else eE(e, p);
				i.mount &&
					!i.action &&
					(t.resolver && j("isValidating", "validatingFields")
						? Promise.resolve().then(() => er())
						: er(),
					y && r.isDirty && j("isDirty") && (eF() || ((r.isDirty = !1), M.state.next({ ...r }))),
					t.shouldUnregister && y && !$(U(l, e)) && (en(e, u) || C(e)) && (i.watch = !0));
			}
		},
		eb = (e, i, o, f, d) => {
			let c = !1,
				y = !1,
				m = { name: e };
			if (!t.disabled || !0 === f) {
				if (!o || f) {
					let t = J(U(s, e), i);
					if (
						(j("isDirty") &&
							((y = r.isDirty), (r.isDirty = m.isDirty = !t || eF()), (c = y !== m.isDirty)),
						(y = !!U(r.dirtyFields, e)),
						t)
					)
						eD(r.dirtyFields, e);
					else {
						let t = U(s, e),
							l = U(a, e),
							n = !((!(l && l._f) || u.array.has(e)) && eG(t)) || e0(t, i, void 0, l, u.array);
						H(r.dirtyFields, e, n);
					}
					let o = !1;
					if (n || (t && (j("isDirty") ? r.isDirty : eF()))) {
						n = !1;
						let e = e0(s, l, void 0, a, u.array);
						if (!J(r.dirtyFields, e)) {
							o = !0;
							var p = r.dirtyFields;
							for (let e in p) delete p[e];
							Object.assign(p, e);
						}
					}
					((m.dirtyFields = r.dirtyFields), (c = c || (j("dirtyFields") && (o || !t !== y))));
				}
				if (o) {
					let t = eq(r.touchedFields, e) ? U(r.touchedFields, e) : void 0;
					t ||
						(H(r.touchedFields, e, o),
						(m.touchedFields = r.touchedFields),
						(c = c || (j("touchedFields") && t !== o)));
				}
				c && d && M.state.next(m);
			}
			return c ? m : {};
		},
		eg = async (e, r) => (
			ey(e, !0),
			await t.resolver(
				l,
				t.context,
				((e, t, r, a) => {
					let s = {};
					for (let r of e) {
						let e = U(t, r);
						e && H(s, r, k(e._f));
					}
					return { criteriaMode: r, names: [...e], fields: s, shouldUseNativeValidation: a };
				})(e || u.mount, a, t.criteriaMode, t.shouldUseNativeValidation && !r),
			)
		),
		eS = async ({ name: e, eventType: a, onlyCheckValid: s }) => {
			if (t.validate) {
				let i = z,
					n = s ? W : ++W,
					u = s ? ++q : q,
					o = await t.validate({ formValues: l, formState: r, name: e, eventType: a });
				if (i !== z || (a !== E && n !== W) || (s && u !== q)) return !0;
				if (s && (b(o) ? Object.values(o).some(Boolean) : X(o) || !o)) return !1;
				if (b(o)) {
					let e = !0;
					for (let t in (eU(T), o)) {
						let r = o[t];
						r &&
							((e = !1),
							eI(`${T}.${t}`, {
								message: X(r.message) ? r.message : "",
								type: r.type || D.validate,
							}));
					}
					return e;
				}
				if (X(o) || !o) return (eU(T), eI(T, { message: o || "", type: D.validate }), !1);
				eU(T);
			}
			return !0;
		},
		ex = async ({
			fields: e,
			onlyCheckValid: s,
			name: i,
			eventType: n,
			context: o = { valid: !0, runRootValidation: !1 },
		}) => {
			let f = z;
			if (
				t.validate &&
				!o.runRootValidation &&
				((o.runRootValidation = !0), !(await eS({ name: i, eventType: n, onlyCheckValid: s }))) &&
				((o.valid = !1), s)
			)
				return o.valid;
			for (let i in e) {
				let d = e[i];
				if (d) {
					let { _f: e, ...c } = d;
					if (e) {
						let i = u.array.has(e.name),
							n = e4(e),
							c = j("isValidating", "validatingFields");
						n && c && ey([e.name], !0);
						let y = G,
							m = await eV(d, u.disabled, l, K, t.shouldUseNativeValidation && !s, i);
						if (f !== z) return o.valid;
						if ((n && c && ey(el([e.name], y)), !U(a, e.name) || es(e.name, y))) continue;
						if (m[e.name] && ((o.valid = !1), s)) break;
						if (
							(s ||
								(ee(e.name),
								U(m, e.name)
									? i
										? eo(r.errors, m, e.name)
										: H(r.errors, e.name, m[e.name])
									: eD(r.errors, e.name)),
							t.shouldUseNativeValidation && m[e.name])
						) {
							o.hasNativeError = !0;
							break;
						}
					}
					if (
						(ef(c) ||
							(await ex({ context: o, onlyCheckValid: s, fields: c, name: i, eventType: n })),
						o.hasNativeError || (s && !o.valid))
					)
						break;
				}
			}
			return o.valid;
		},
		eF = (e, t) => (e && !$(t) && H(l, e, t), !J(i.mount ? l : s, s)),
		ew = (e, t, r) => {
			let a = i.mount ? l : $(t) || !$(e) ? s : t;
			return Z(e, u, $(e) ? { ...a } : a, r, t);
		},
		eE = (e, t, r = {}, s = !1, i = !1, n = !1) => {
			let u = U(a, e),
				o = t;
			if (u) {
				let r = u._f;
				if (r)
					if ((r.disabled || H(l, e, e1(t, r)), (o = ed(r.ref) && v(t) ? "" : t), ez(r.ref))) {
						let e = v(t) ? [] : eA(t);
						[...r.ref.options].forEach((t) => (t.selected = e.includes(t.value)));
					} else
						r.refs
							? m(r.ref)
								? r.refs.forEach((e) => {
										(e.defaultChecked && e.disabled) ||
											(Array.isArray(o)
												? (e.checked = !$(e.value) && o.includes(e.value))
												: (e.checked = o === e.value || !!o));
									})
								: r.refs.forEach((e) => (e.checked = e.value === o))
							: p(r.ref)
								? (r.ref.value = "")
								: ((r.ref.value = o),
									r.ref.type ||
										i ||
										n ||
										M.state.next({ name: e, values: s ? l : C(e) ? k(l) : void 0 }));
			}
			((r.shouldDirty || r.shouldTouch) &&
				eb(
					e,
					u && u._f && !u._f.disabled && (u._f.valueAsNumber || u._f.valueAsDate || u._f.setValueAs)
						? e1(t, u._f)
						: o,
					r.shouldTouch,
					r.shouldDirty,
					!i,
				),
				r.shouldValidate && eM(e, { delayError: r.delayError }),
				r.shouldValidate &&
					u &&
					u._f &&
					u._f.deps &&
					(!Array.isArray(u._f.deps) || u._f.deps.length > 0) &&
					eM(u._f.deps));
		},
		ej = (e, t, r, s = !1, i = !1, n = !1) => {
			for (let o in t) {
				if (!Object.prototype.hasOwnProperty.call(t, o)) continue;
				let f = t[o],
					d = e + "." + o,
					c = U(a, d);
				if (
					(u.array.has(d) && M.array.next({ name: d, values: s ? l : k(l) }), c && c._f && b(f))
				) {
					(ej(d, f, {}, s, i, n), eE(d, f, r, s, i, n));
					continue;
				}
				(u.array.has(e) || b(f) || (c && !c._f)) && !h(f)
					? ej(d, f, r, s, i, n)
					: eE(d, f, r, s, i, n);
			}
		},
		eC = (e, t, s, n, o = !1, f) => {
			let d = U(a, e),
				c = u.array.has(e),
				y = n ? t : k(t),
				m = J(U(l, e), y);
			if ((m || (ep(e), H(l, e, y)), c))
				((f && J(U(f, e), y)) || M.array.next({ name: e, values: n ? l : k(l) }),
					j("isDirty", "dirtyFields") &&
						s.shouldDirty &&
						(em(),
						(r.isDirty = eF(e, y)),
						o || M.state.next({ name: e, dirtyFields: r.dirtyFields, isDirty: r.isDirty })),
					s.shouldValidate && eM(e, { delayError: s.delayError }));
			else {
				let t = (Array.isArray(y) && !y.length) || ef(y),
					r = !m && !o;
				!d || d._f || v(y) || t ? eE(e, y, s, n, o, r) : ej(e, y, s, n, o, r);
			}
			if (!m && !o) {
				let t = en(e, u),
					a = i.mount || t ? e : void 0,
					s = c
						? []
						: ((e, t) => {
								let r = t.split("."),
									a = [],
									s = r[0];
								for (let t = 1; t < r.length; s += "." + r[t++])
									!isNaN(+r[t]) && e.has(s) && a.push(`${s}.${r[t]}`);
								return a;
							})(u.array, e),
					o = n ? l : C(a) || s.some(C) ? k(l) : void 0;
				for (let e of (M.state.next({ ...(t && r), name: a, values: o }), s))
					M.state.next({ name: e, values: o && k(l) });
			}
		},
		eR = (e, t, r = {}) => eC(e, t, r, !1),
		eT = async (e) => {
			i.mount = !0;
			let s = e.target,
				n = s.name,
				f = !0,
				d = U(a, n),
				m = G,
				p = z,
				h = (e) => {
					f = !!U(a, n) && !es(n, m) && J(e, U(l, n, e));
				};
			if (d) {
				let E, O, D;
				i.keepIsValid = !1;
				let R = !1,
					T = s.type ? e2(d._f) : g(e),
					N = e.type === w || "focusout" === e.type,
					L =
						!(
							(D = d._f).mount &&
							(D.required ||
								(!$(D.required) && !1 !== D.required) ||
								!$(D.min) ||
								!$(D.max) ||
								!$(D.maxLength) ||
								!$(D.minLength) ||
								D.pattern ||
								D.validate)
						) &&
						!t.validate &&
						!t.resolver &&
						!U(r.errors, n) &&
						!d._f.deps,
					P =
						L ||
						((v = N),
						(_ = U(r.touchedFields, n)),
						(b = r.isSubmitted),
						(V = y),
						!(A = c).isOnAll &&
							(!b && A.isOnTouch
								? !(_ || v)
								: (b ? V.isOnBlur : A.isOnBlur)
									? !v
									: (b ? !V.isOnChange : !A.isOnChange) || v)),
					W = en(n, u, N);
				(N || ep(n),
					H(l, n, k(T)),
					N
						? (s && s.readOnly) ||
							(d._f.onBlur && d._f.onBlur(e),
							Object.prototype.hasOwnProperty.call(o, n) && ((R = !0), o[n](0)))
						: d._f.onChange && d._f.onChange(e));
				let q = eb(n, T, N),
					G = !ef(q) || W;
				if ((N || M.state.next({ name: n, type: e.type, ...(C(n) ? { values: k(l) } : {}) }), P))
					return (
						(!L || !r.isValid) && j("isValid") && ("onBlur" === t.mode ? N && er() : N || er()),
						G && M.state.next({ name: n, ...(W ? {} : q) })
					);
				if (!t.resolver && t.validate && (await eS({ name: n, eventType: e.type }), p !== z))
					return;
				if ((!N && W && M.state.next({ ...r }), t.resolver)) {
					let e = z,
						{ errors: t } = await eg([n]);
					if (e !== z) return;
					if ((ey(el([n], m)), h(T), !f)) {
						ef(q) || M.state.next(q);
						return;
					}
					let s = e8(r.errors, a, n),
						l = e8(t, a, s.name || n);
					((E = l.error), (n = l.name), (O = ef(t)));
				} else {
					let r = z,
						s = ++B;
					if (
						(ey([n], !0),
						(E = (await eV(d, u.disabled, l, K, t.shouldUseNativeValidation))[n]),
						r !== z)
					)
						return;
					if ((ey(el([n], m)), h(T), f)) {
						if (E) O = !1;
						else if (j("isValid")) {
							if (
								((O = await ex({ fields: a, onlyCheckValid: !0, name: n, eventType: e.type })),
								r !== z)
							)
								return;
							(h(T), s !== B && (O = void 0));
						}
					}
				}
				if (f) {
					d._f.deps && (!Array.isArray(d._f.deps) || d._f.deps.length > 0) && eM(d._f.deps);
					var v,
						_,
						b,
						V,
						A,
						S = n,
						x = O,
						F = E;
					let e = U(r.errors, S),
						a = j("isValid") && I(x) && r.isValid !== x;
					if (
						(t.delayError && F
							? ((o[S] = Q(S, () => eh(S, F))), o[S](t.delayError))
							: (ee(S), F ? H(r.errors, S, F) : eD(r.errors, S), (r.errors = { ...r.errors })),
						(F ? !J(e, F, !0) : e) || !ef(q) || a)
					) {
						let e = { ...q, ...(a && I(x) ? { isValid: x } : {}), errors: r.errors, name: S };
						M.state.next(e);
					}
					R && Object.prototype.hasOwnProperty.call(o, n) && o[n](0);
				}
			}
		},
		eN = (e, t) => {
			if (U(r.errors, t) && ek(e)) return (e.focus(), 1);
		},
		eM = async (e, s = {}) => {
			let l, n;
			i.keepIsValid = !1;
			let f = eA(e),
				d = z;
			if (t.resolver) {
				let t = await (async (e) => {
					let t = z,
						s = G,
						l = e ? e.filter((e) => U(a, e)) : [],
						{ errors: i } = await eg(e);
					if (t !== z) return i;
					if ((ey(el(e || [...u.mount], s)), e)) {
						for (let t of e) {
							if ((l.includes(t) && !U(a, t)) || es(t, s)) {
								eD(i, t);
								continue;
							}
							let e = U(i, t);
							et(t);
							let n =
									u.array.has(t) && b(e) && !Object.keys(e).some((e) => !Number.isNaN(Number(e))),
								o = U(a, t),
								f = b(o) && Object.keys(o).some((e) => "_f" !== e);
							n
								? eo(r.errors, { [t]: e }, t)
								: (e && (e.type || e.message)) || Array.isArray(e) || (b(e) && f)
									? H(r.errors, t, e)
									: eD(r.errors, t);
						}
						r.errors = { ...r.errors };
					} else {
						for (let e of (Object.keys(o).forEach(ee), u.mount))
							if (es(e, s)) {
								let t = U(r.errors, e);
								t ? H(i, e, t) : eD(i, e);
							}
						r.errors = i;
					}
					return i;
				})($(e) ? e : f);
				((l = ef(t)), (n = e ? !f.some((e) => U(t, e)) : l));
			} else if (e) {
				let s = f.map((e) => {
						let t = U(a, e);
						return t && t._f ? { [e]: t } : t;
					}),
					l = !t.validate || (await eS({ name: e, eventType: O }));
				((n =
					(
						await Promise.all(
							s.map((e) =>
								ex({ fields: e, context: { valid: !0, runRootValidation: !0 }, eventType: O }),
							),
						)
					).every(Boolean) && l) ||
					r.isValid) &&
					er();
			} else n = l = await ex({ fields: a, name: e, eventType: O });
			if (d !== z) return n;
			if (s.delayError && t.delayError && X(e)) {
				let a = U(r.errors, e);
				a ? (eD(r.errors, e), (o[e] = Q(e, () => eh(e, a))), o[e](t.delayError)) : ee(e);
			}
			if (s.shouldTouch) {
				let t = (e) => {
					u.array.has(e) || H(r.touchedFields, e, !0);
				};
				for (let r of e ? f : u.mount) {
					let e = U(a, r);
					b(e) || Array.isArray(e) ? eu(a, (e, r) => t(r), [r]) : t(r);
				}
			}
			return (
				(r.errors = { ...r.errors }),
				M.state.next({
					...(!X(e) || (j("isValid") && l !== r.isValid) ? {} : { name: e }),
					...(t.resolver || !e ? { isValid: l } : {}),
					...(s.shouldTouch && j("touchedFields") ? { touchedFields: r.touchedFields } : {}),
					errors: r.errors,
				}),
				s.shouldFocus && !n && eu(a, eN, e ? f : u.mount),
				n
			);
		},
		eL = (e, t) => {
			let a = t || r,
				s = U(a.errors, e);
			return {
				invalid: !!s,
				isDirty: !!U(a.dirtyFields, e),
				error: s,
				isValidating: !!U(a.validatingFields, e),
				isTouched: !!U(a.touchedFields, e),
			};
		},
		e$ = (e, r) =>
			t.shouldUseNativeValidation &&
			eu(
				e,
				(e, t, r) =>
					(r.refs || [e]).forEach((e) => P(e.setCustomValidity) && e.setCustomValidity("")),
				r,
			),
		eU = (e) => {
			let t = e ? eA(e) : void 0;
			t
				? t.forEach((e) => {
						(et(e),
							e$(a, [e]),
							eD(r.errors, e),
							(r.errors = { ...r.errors }),
							M.state.next({ name: e, errors: r.errors }));
					})
				: (Object.keys(o).forEach(ee), e$(a), (r.errors = {}), M.state.next({ errors: r.errors }));
		},
		eI = (e, t, s) => {
			var l;
			et(e);
			let i = U(a, e, { _f: {} }),
				n = i._f && i._f.ref,
				{ ref: u, message: o, type: f, types: d, ...c } = U(r.errors, e) || {};
			if (
				(H(r.errors, e, { ...c, ...t, ref: n }),
				(r.errors = { ...r.errors }),
				M.state.next({ name: e, errors: r.errors, isValid: !1 }),
				s && s.shouldFocus)
			) {
				let e = (null == (l = i._f) ? void 0 : l.refs)
					? i._f.refs.find((e) => !e.disabled) || i._f.refs[0]
					: n;
				e && e.focus && e.focus();
			}
		},
		eP = (e) => {
			let t = { name: e.name, exact: e.exact };
			e.formState && e.formState.values && d.add(t);
			let { unsubscribe: a } = M.state.subscribe({
				next: (t) => {
					if (e7(e.name, t.name, e.exact) && e9(t, e.formState || V)) {
						let a = t.values || { ...l };
						e.callback({
							...r,
							...t,
							validatingFields: r.validatingFields,
							isValidating: r.isValidating,
							values: a,
							defaultValues: s,
						});
					}
				},
			});
			return () => {
				(d.delete(t), a());
			};
		},
		eH = (e, i = {}) => {
			let n = e ? eA(e) : [...u.mount],
				o = new Set(n);
			if (e) for (let e of u.mount) n.some((t) => e.startsWith(`${t}.`)) && o.add(e);
			if ((i.keepIsValidating || ea(o), o.size)) {
				let e = ++G;
				for (let t of o) Y[t] = e;
			}
			for (let e of o)
				(u.mount.delete(e),
					u.array.delete(e),
					u.disabled.delete(e),
					eD(a, e),
					i.keepValue || eD(l, e),
					i.keepError || (et(e), eD(r.errors, e)),
					i.keepDirty || eD(r.dirtyFields, e),
					i.keepTouched || eD(r.touchedFields, e),
					t.shouldUnregister || i.keepDefaultValue || eD(s, e));
			(i.keepError || (r.errors = { ...r.errors }),
				M.state.next({
					...r,
					...(i.keepDirty ? {} : { isDirty: eF() }),
					...(i.keepIsValidating ? {} : { isValidating: !ef(r.validatingFields) }),
					...(d.size ? { values: k(l) } : {}),
				}),
				i.keepIsValid || er());
		},
		eW = ({ disabled: e, name: t }) => {
			if ((I(e) && i.mount) || e || u.disabled.has(t)) {
				let r = u.disabled.has(t),
					a = !!e;
				(e ? u.disabled.add(t) : u.disabled.delete(t), r !== a && i.mount && !i.action && er());
			}
		},
		eK = (e, r = {}) => {
			let l = U(a, e),
				n = I(r.disabled) || I(t.disabled),
				o = !u.registerName.has(e) && l && l._f && !l._f.mount;
			if (
				(H(a, e, {
					...(l || {}),
					_f: { ...(l && l._f ? l._f : { ref: { name: e } }), name: e, mount: !0, ...r },
				}),
				u.mount.add(e),
				l && l._f)
			) {
				let t = U(a, e);
				for (let e of R) e in r || delete t._f[e];
				o && ((t._f.ref = { name: e }), delete t._f.refs);
			}
			return (
				eW({ disabled: I(r.disabled) ? r.disabled : t.disabled, name: e }),
				(!l || o) && e_(e, !0, r.value),
				{
					...(n ? { disabled: r.disabled || t.disabled } : {}),
					...(t.progressive
						? {
								required: !!e3(r.required),
								min: e3(r.min),
								max: e3(r.max),
								minLength: e3(r.minLength),
								maxLength: e3(r.maxLength),
								pattern: e3(r.pattern),
							}
						: {}),
					name: e,
					onChange: eT,
					onBlur: eT,
					ref: (n) => {
						if (n) {
							(u.registerName.add(e), eK(e, r), u.registerName.delete(e), (l = U(a, e)));
							let t =
									($(n.value) &&
										n.querySelectorAll &&
										n.querySelectorAll("input,select,textarea")[0]) ||
									n,
								i = ec(t) || m(t),
								o = l._f.refs || [];
							if (i ? o.find((e) => e === t) : t === l._f.ref) return;
							let f = { ...l._f };
							(i
								? ((f.refs = [...o.filter(eJ), t, ...(Array.isArray(U(s, e)) ? [{}] : [])]),
									(f.ref = { type: t.type, name: e }))
								: ((f.ref = t), delete f.refs),
								H(a, e, { _f: f }),
								e_(e, !1, void 0, t));
						} else
							((l = U(a, e, {}))._f && (l._f.mount = !1),
								(t.shouldUnregister || r.shouldUnregister) &&
									!(S(u.array, e) && i.action) &&
									u.unMount.add(e));
					},
				}
			);
		},
		eQ = () => t.shouldFocusError && !t.shouldUseNativeValidation && eu(a, eN, u.mount),
		eX = (e, s) => async (i) => {
			let n,
				f,
				d = !1;
			i && (i.preventDefault && i.preventDefault(), i.persist && i.persist());
			let c = k(l);
			M.state.next({ isSubmitting: !0 });
			let y = z,
				m = (e) => {
					throw (y === z && M.state.next({ isSubmitting: !1 }), e);
				};
			if (t.resolver) {
				let e;
				try {
					e = await eg();
				} catch (e) {
					m(e);
				}
				let { errors: t, values: a } = e;
				if (y !== z) return;
				(ey(), Object.keys(o).forEach(ee), (r.errors = t), (c = k(a)));
			} else {
				try {
					await ex({ fields: a, eventType: E });
				} catch (e) {
					m(e);
				}
				if (y !== z) return;
				(eD(r.errors, N), (r.errors = { ...r.errors }));
			}
			if (u.disabled.size && (b(c) || Array.isArray(c))) for (let e of u.disabled) eD(c, e);
			if (ef(r.errors)) {
				M.state.next({ errors: {} });
				try {
					n = await e(c, i);
				} catch (e) {
					((d = !0), (f = e));
				}
			} else {
				if (s)
					try {
						await s({ ...r.errors }, i);
					} catch (e) {
						m(e);
					}
				y === z && (eQ(), setTimeout(eQ));
			}
			if (
				(y === z &&
					M.state.next({
						isSubmitted: !0,
						isSubmitting: !1,
						isSubmitSuccessful: ef(r.errors) && !d,
						submitCount: r.submitCount + 1,
						errors: r.errors,
					}),
				d)
			)
				throw f;
			return n;
		},
		eZ = (e, f = {}) => {
			z++;
			let d = e ? k(e) : s,
				c = k(d),
				y = ef(e),
				m = a,
				p = u.array;
			if ((Object.keys(o).forEach(ee), f.keepDefaultValues || (s = d), !f.keepValues)) {
				if (f.keepDirtyValues)
					for (let e of new Set([
						...u.mount,
						...(function e(t, r, a = "", s = []) {
							for (let l in t) {
								let i = a ? `${a}.${l}` : l,
									n = t[l];
								eY(n) && eY(U(r, i)) ? e(n, r, i, s) : n && s.push(i);
							}
							return s;
						})(e0(s, l, void 0, m, p), r.dirtyFields),
					])) {
						let t = U(r.dirtyFields, e),
							a = U(l, e);
						if (p.has(e) && Array.isArray(a) && a.length) continue;
						let s = U(c, e);
						t && (!$(a) || eq(l, e)) ? H(c, e, a) : !t && (!$(s) || eq(c, e)) && eR(e, s);
					}
				else {
					if (F && $(e))
						for (let e of u.mount) {
							let t = U(a, e);
							if (t && t._f) {
								let e = Array.isArray(t._f.refs) ? t._f.refs[0] : t._f.ref;
								if (ed(e)) {
									let t = e.closest("form");
									if (t) {
										P(t.reset) ? t.reset() : HTMLFormElement.prototype.reset.call(t);
										break;
									}
								}
							}
						}
					if (f.keepFieldsRef) for (let e of u.mount) eR(e, U(c, e));
					else a = {};
				}
				if (t.shouldUnregister) {
					if (((l = f.keepDefaultValues ? k(c) : {}), f.keepFieldsRef || f.keepDirtyValues))
						for (let e of u.mount) H(l, e, U(c, e));
				} else l = k(c);
				(M.array.next({ values: { ...c } }),
					M.state.next({ name: void 0, type: void 0, values: { ...c } }));
			}
			let h = f.keepValues || f.keepDirtyValues || f.keepFieldsRef;
			((u = {
				mount: h ? u.mount : new Set(),
				unMount: new Set(),
				array: h ? u.array : new Set(),
				registerName: new Set(),
				disabled: h ? new Set([...u.disabled].filter((e) => U(a, e))) : new Set(),
				watch: new Set(),
				watchAll: !1,
				focus: "",
			}),
				(i.mount =
					!V.isValid ||
					!!f.keepIsValid ||
					!!f.keepValues ||
					!!f.keepDirtyValues ||
					(!t.shouldUnregister && !ef(c))),
				(i.watch = !!t.shouldUnregister),
				(i.keepIsValid = !!f.keepIsValid),
				(i.action = !1),
				i.actionArrayLengths.clear(),
				(n = !1),
				f.keepErrors || (e$(m), (r.errors = {})),
				M.state.next({
					submitCount: f.keepSubmitCount ? r.submitCount : 0,
					isDirty:
						!y &&
						(f.keepDirty
							? r.isDirty
							: f.keepValues
								? eF()
								: !!(f.keepDefaultValues && e && !J(e, s))),
					isSubmitted: !!f.keepIsSubmitted && r.isSubmitted,
					dirtyFields: y
						? {}
						: f.keepDirtyValues
							? f.keepDefaultValues && l
								? e0(s, l, void 0, m, p)
								: r.dirtyFields
							: f.keepDefaultValues && e
								? e0(s, e, void 0, m, p)
								: f.keepDirty
									? r.dirtyFields
									: f.keepValues
										? e0(s, l, void 0, m, p)
										: {},
					touchedFields: f.keepTouched ? r.touchedFields : {},
					...(!f.keepIsValidating && (r.isValidating || !ef(r.validatingFields))
						? { validatingFields: {}, isValidating: !1 }
						: null),
					errors: f.keepErrors ? r.errors : {},
					isSubmitSuccessful: !!f.keepIsSubmitSuccessful && r.isSubmitSuccessful,
					isSubmitting: !1,
					defaultValues: s,
				}));
		},
		e6 = (e, r) => eZ(P(e) ? e(l) : e, { ...t.resetOptions, ...r });
	M.state.subscribe({
		next: (e) => {
			let { name: t, type: a, values: s, ...l } = e;
			Object.keys(l).length && (r = { ...r, ...l });
		},
	});
	let e5 = {
		control: {
			register: eK,
			unregister: eH,
			getFieldState: eL,
			handleSubmit: eX,
			setError: eI,
			_subscribe: eP,
			_runSchema: eg,
			_updateIsValidating: ey,
			_focusError: eQ,
			_getWatch: ew,
			_getDirty: eF,
			_setValid: er,
			_setFieldArray: (e, s = [], u, o, f = !0, d = !0) => {
				if (o && u && !t.disabled) {
					((i.action = !0), (i.keepIsValid = !1));
					let t = U(a, e),
						l = t && t._f,
						y = l ? Object.assign([], t) : t;
					if (
						(i.actionArrayLengths.has(e) ||
							i.actionArrayLengths.set(e, Array.isArray(y) ? y.length : 0),
						d && Array.isArray(y))
					) {
						let t = u(y, o.argA, o.argB) || y;
						l ? H(a, e, { ...t, _f: l }) : f && H(a, e, t);
					}
					let m = U(r.errors, e);
					if (d && Array.isArray(m)) {
						var c;
						let t,
							a = m.root,
							s = u(m, o.argA, o.argB) || m;
						(a && (s.root = a),
							f && H(r.errors, e, s),
							eO((t = U((c = r.errors), e))).length || (t && t.root) || eD(c, e),
							(r.errors = { ...r.errors }));
					}
					let p = U(r.touchedFields, e),
						h = d && Array.isArray(p);
					if (h) {
						let t = u(p, o.argA, o.argB);
						f && H(r.touchedFields, e, t);
					}
					let v = U(r.dirtyFields, e);
					if (d && Array.isArray(v)) {
						let t = u(v, o.argA, o.argB) || v;
						f && H(r.dirtyFields, e, t);
					}
					(j("dirtyFields") ? em() : (n = !0),
						M.state.next({
							name: e,
							isDirty: eF(e, s),
							dirtyFields: r.dirtyFields,
							...(h && { touchedFields: r.touchedFields }),
							errors: r.errors,
							isValid: r.isValid,
						}));
				} else H(l, e, s);
			},
			_setDisabledField: eW,
			_setErrors: (e) => {
				Object.keys(o).forEach(ee);
				let t = !ef(e);
				((r.errors = k(e)),
					M.state.next({ errors: r.errors, ...(t ? { isValid: !1 } : {}) }),
					!t && i.mount && er());
			},
			_getFieldArray: (e) => eO(U(i.mount ? l : s, e, t.shouldUnregister ? U(s, e, []) : [])),
			_reset: eZ,
			_resetDefaultValues: () =>
				P(t.defaultValues) &&
				t.defaultValues().then((e) => {
					(e6(e, t.resetOptions), M.state.next({ isLoading: !1 }));
				}),
			_removeUnmounted: () => {
				let e = [];
				for (let t of u.unMount) {
					let r = U(a, t);
					r && (r._f.refs ? r._f.refs.every((e) => !eJ(e)) : !eJ(r._f.ref)) && e.push(t);
				}
				(e.length && eH(e), (u.unMount = new Set()));
			},
			_disableForm: (e) => {
				I(e) &&
					(M.state.next({ disabled: e }),
					eu(
						a,
						(t, r, a) => {
							((t.disabled = a.disabled || e),
								Array.isArray(a.refs) &&
									a.refs.forEach((t) => {
										t.disabled = a.disabled || e;
									}));
						},
						0,
					));
			},
			_subjects: M,
			_proxyFormState: V,
			get _fields() {
				return a;
			},
			get _formValues() {
				return l;
			},
			get _state() {
				return i;
			},
			set _state(e) {
				i = e;
			},
			get _defaultValues() {
				return s;
			},
			get _names() {
				return u;
			},
			set _names(e) {
				u = e;
			},
			get _formState() {
				return r;
			},
			get _options() {
				return t;
			},
			set _options(e) {
				((c = ei((t = { ...t, ...e }).mode)),
					(y = ei(t.reValidateMode)),
					(K = "all" === t.criteriaMode));
			},
		},
		subscribe: (e) => {
			i.mount = !0;
			let t = Object.keys(e.formState || {}).filter((t) => e.formState && e.formState[t]);
			for (let e of t) x[e] = (x[e] || 0) + 1;
			let r = eP({ ...e, formState: { ..._, ...e.formState } });
			return () => {
				for (let e of t.splice(0)) x[e]--;
				r();
			};
		},
		trigger: eM,
		register: eK,
		handleSubmit: eX,
		watch: (e, t) => {
			if (P(e)) {
				let r = {};
				d.add(r);
				let { unsubscribe: a } = M.state.subscribe({
					next: (r) => "values" in r && e(r.values || ew(void 0, t), r),
				});
				return {
					unsubscribe: () => {
						(d.delete(r), a());
					},
				};
			}
			return ew(e, t, !0);
		},
		setValue: eR,
		setValues: (e, t = {}) => {
			let a = P(e) ? e(l) : e;
			if (!J(l, a) || t.shouldValidate || t.shouldDirty || t.shouldTouch) {
				let e = k(a),
					s = l;
				for (let r of ((l = { ...l, ...e }), new Set([...u.mount, ...u.array])))
					eq(e, r) && eC(r, U(e, r), t, !0, !0, s);
				if (t.shouldDirty && j("isDirty", "dirtyFields"))
					for (let t of Object.keys(e)) eb(t, l[t], !1, !0);
				(M.state.next({ ...r, name: void 0, type: void 0, ...(d.size ? { values: l } : {}) }),
					t.shouldValidate && er());
			}
		},
		getValues: (e, t) => {
			let a = (null == t ? void 0 : t.dirtyFields)
					? r.dirtyFields
					: (null == t ? void 0 : t.touchedFields)
						? r.touchedFields
						: void 0,
				n = $(e) && !a ? { ...(i.mount ? l : s) } : i.mount ? l : s;
			return (
				a &&
					(n = (function e(t, r) {
						let a = Array.isArray(t) ? [] : {};
						for (let s in t)
							if (Object.prototype.hasOwnProperty.call(t, s)) {
								let l = t[s],
									i = r[s];
								l && (b(l) || Array.isArray(l)) && i ? (a[s] = e(l, i)) : t[s] && (a[s] = i);
							}
						return a;
					})(a, n)),
				$(e) ? n : X(e) ? U(n, e) : e.map((e) => U(n, e))
			);
		},
		getErrors: (e) =>
			$(e) ? { ...r.errors } : X(e) ? U(r.errors, e) : e.map((e) => U(r.errors, e)),
		reset: e6,
		resetField: (e, t = {}) => {
			if (U(a, e)) {
				let l = ++G;
				for (let t of ((Y[e] = l), u.mount)) t.startsWith(`${e}.`) && (Y[t] = l);
				(ea([e]),
					$(t.defaultValue)
						? eR(e, k(U(s, e)))
						: (eR(e, t.defaultValue), H((s = k(s)), e, k(t.defaultValue))),
					t.keepTouched || eD(r.touchedFields, e),
					t.keepDirty ||
						(eD(r.dirtyFields, e), (r.isDirty = $(t.defaultValue) ? eF() : eF(e, k(U(s, e))))),
					t.keepError || (et(e), e$(a, [e]), eD(r.errors, e), (r.errors = { ...r.errors }), er()),
					M.state.next({ ...r, isValidating: !ef(r.validatingFields) }));
			}
		},
		resetDefaultValues: (e, t = {}) => {
			if (((s = k(e)), !t.keepDirty)) {
				let e = e0(s, l, void 0, a, u.array);
				((r.dirtyFields = e), (r.isDirty = !ef(e)));
			}
			(t.keepIsValid || er(), M.state.next({ ...r, defaultValues: s }));
		},
		clearErrors: eU,
		unregister: eH,
		setError: eI,
		setFocus: (e, t = {}) => {
			let r = U(a, e),
				s = r && r._f;
			if (s) {
				let e = s.refs ? s.refs.find((e) => !e.disabled) || s.refs[0] : s.ref;
				e.focus &&
					setTimeout(() => {
						(e.focus(), t.shouldSelect && P(e.select) && e.select());
					});
			}
		},
		getFieldState: eL,
	};
	return { ...e5, formControl: e5 };
});
/** @line 2251 */
(name) => {
	cancelDelayedError(name);
	const prefix = `${name}.`;
	for (const key of Object.keys(delayErrorCallbacks)) {
		key.startsWith(prefix) && cancelDelayedError(key);
	}
};
/** @line 2251 */
(n) => {
	B(n);
	let u = `${n}.`;
	for (let a of Object.keys(y)) a.startsWith(u) && B(a);
};
/** @line 2258 */
async (shouldUpdateValid) => {
	if (_state.keepIsValid) {
		return;
	}
	if (!_options.disabled && (_isTracked("isValid") || shouldUpdateValid)) {
		const callId = ++_setValidCallId;
		const resetCallId = _resetCallId;
		let isValid;
		if (_options.resolver) {
			isValid = isEmptyObject((await _runSchema(void 0, true)).errors);
			callId === _setValidCallId && _updateIsValidating();
		} else {
			isValid = await executeBuiltInValidation({
				fields: _fields,
				onlyCheckValid: true,
				eventType: EVENTS.VALID,
			});
		}
		if (callId !== _setValidCallId) {
			return;
		}
		if (resetCallId !== _resetCallId) {
			return _setValid(shouldUpdateValid);
		}
		if (isValid !== _formState.isValid) {
			_subjects.state.next({
				isValid,
			});
		}
	}
};
/** @line 2258 */
async (n) => {
	if (!l.keepIsValid && !r.disabled && (M("isValid") || n)) {
		let u = ++k,
			a = C,
			f;
		if (
			(r.resolver
				? ((f = re((await Ie(void 0, !0)).errors)), u === k && X())
				: (f = await Se({ fields: s, onlyCheckValid: !0, eventType: Ae.VALID })),
			u !== k)
		)
			return;
		if (a !== C) return A(n);
		f !== t.isValid && V.state.next({ isValid: f });
	}
};
/** @line 2258 */
async (e) => {
	if (!i.keepIsValid && !t.disabled && (j("isValid") || e)) {
		let s,
			l = ++B,
			i = z;
		if (
			(t.resolver
				? ((s = ef((await eg(void 0, !0)).errors)), l === B && ey())
				: (s = await ex({ fields: a, onlyCheckValid: !0, eventType: "valid" })),
			l === B)
		) {
			if (i !== z) return er(e);
			s !== r.isValid && M.state.next({ isValid: s });
		}
	}
};
/** @line 2290 */
(names, isValidating) => {
	const fieldNames = [...names];
	if (
		!fieldNames.some(
			(name) =>
				name &&
				(isValidating
					? get(_formState.validatingFields, name) !== true
					: has(_formState.validatingFields, name)),
		)
	) {
		return;
	}
	const validatingFields = cloneObject(_formState.validatingFields);
	for (const name of fieldNames) {
		if (name) {
			isValidating ? set(validatingFields, name, true) : unset(validatingFields, name);
		}
	}
	if (!deepEqual(_formState.validatingFields, validatingFields)) {
		_formState.validatingFields = validatingFields;
	}
};
/** @line 2290 */
(n, u) => {
	let a = [...n];
	if (!a.some((c) => c && (u ? h(t.validatingFields, c) !== !0 : Ue(t.validatingFields, c))))
		return;
	let f = N(t.validatingFields);
	for (let c of a) c && (u ? H(f, c, !0) : Z(f, c));
	ue(t.validatingFields, f) || (t.validatingFields = f);
};
/** @line 2290 */
(e, t) => {
	let a = [...e];
	if (!a.some((e) => e && (t ? !0 !== U(r.validatingFields, e) : eq(r.validatingFields, e))))
		return;
	let s = k(r.validatingFields);
	for (let e of a) e && (t ? H(s, e, !0) : eD(s, e));
	J(r.validatingFields, s) || (r.validatingFields = s);
};
/** @line 2312 */
(names, isValidating) => {
	if (!_options.disabled && _isTracked("isValidating", "validatingFields")) {
		_updateValidatingFields(names || _names.mount, isValidating);
		_subjects.state.next({
			validatingFields: _formState.validatingFields,
			isValidating: !isEmptyObject(_formState.validatingFields),
		});
	}
};
/** @line 2312 */
(n, u) => {
	!r.disabled &&
		M("isValidating", "validatingFields") &&
		(F(n || d.mount, u),
		V.state.next({ validatingFields: t.validatingFields, isValidating: !re(t.validatingFields) }));
};
/** @line 2332 */
(name, values = [], method, args, shouldSetValues = true, shouldUpdateFieldsAndState = true) => {
	if (args && method && !_options.disabled) {
		_state.action = true;
		_state.keepIsValid = false;
		const field = get(_fields, name);
		const rootField = field && field._f;
		const fields = rootField ? Object.assign([], field) : field;
		if (!_state.actionArrayLengths.has(name)) {
			_state.actionArrayLengths.set(name, Array.isArray(fields) ? fields.length : 0);
		}
		if (shouldUpdateFieldsAndState && Array.isArray(fields)) {
			const fieldValues = method(fields, args.argA, args.argB) || fields;
			rootField
				? set(_fields, name, { ...fieldValues, _f: rootField })
				: shouldSetValues && set(_fields, name, fieldValues);
		}
		const fieldArrayErrors = get(_formState.errors, name);
		if (shouldUpdateFieldsAndState && Array.isArray(fieldArrayErrors)) {
			const rootError = fieldArrayErrors.root;
			const errors = method(fieldArrayErrors, args.argA, args.argB) || fieldArrayErrors;
			if (rootError) {
				errors.root = rootError;
			}
			shouldSetValues && set(_formState.errors, name, errors);
			unsetEmptyArray(_formState.errors, name);
			_formState.errors = { ..._formState.errors };
		}
		const touchedFieldsArray = get(_formState.touchedFields, name);
		const shouldUpdateTouchedFields =
			shouldUpdateFieldsAndState && Array.isArray(touchedFieldsArray);
		if (shouldUpdateTouchedFields) {
			const touchedFields = method(touchedFieldsArray, args.argA, args.argB);
			shouldSetValues && set(_formState.touchedFields, name, touchedFields);
		}
		const dirtyFieldsArray = get(_formState.dirtyFields, name);
		if (shouldUpdateFieldsAndState && Array.isArray(dirtyFieldsArray)) {
			const dirtyFields = method(dirtyFieldsArray, args.argA, args.argB) || dirtyFieldsArray;
			shouldSetValues && set(_formState.dirtyFields, name, dirtyFields);
		}
		if (_isTracked("dirtyFields")) {
			_updateDirtyFields();
		} else {
			_dirtyFieldsStale = true;
		}
		_subjects.state.next({
			name,
			isDirty: _getDirty(name, values),
			dirtyFields: _formState.dirtyFields,
			...(shouldUpdateTouchedFields && {
				touchedFields: _formState.touchedFields,
			}),
			errors: _formState.errors,
			isValid: _formState.isValid,
		});
	} else {
		set(_formValues, name, values);
	}
};
/** @line 2332 */
(n, u = [], a, f, c = !0, _ = !0) => {
	if (f && a && !r.disabled) {
		((l.action = !0), (l.keepIsValid = !1));
		let m = h(s, n),
			p = m && m._f,
			g = p ? Object.assign([], m) : m;
		if (
			(l.actionArrayLengths.has(n) || l.actionArrayLengths.set(n, Array.isArray(g) ? g.length : 0),
			_ && Array.isArray(g))
		) {
			let te = a(g, f.argA, f.argB) || g;
			p ? H(s, n, { ...te, _f: p }) : c && H(s, n, te);
		}
		let E = h(t.errors, n);
		if (_ && Array.isArray(E)) {
			let te = E.root,
				me = a(E, f.argA, f.argB) || E;
			(te && (me.root = te),
				c && H(t.errors, n, me),
				Vn(t.errors, n),
				(t.errors = { ...t.errors }));
		}
		let D = h(t.touchedFields, n),
			q = _ && Array.isArray(D);
		if (q) {
			let te = a(D, f.argA, f.argB);
			c && H(t.touchedFields, n, te);
		}
		let L = h(t.dirtyFields, n);
		if (_ && Array.isArray(L)) {
			let te = a(L, f.argA, f.argB) || L;
			c && H(t.dirtyFields, n, te);
		}
		(M("dirtyFields") ? le() : (b = !0),
			V.state.next({
				name: n,
				isDirty: ve(n, u),
				dirtyFields: t.dirtyFields,
				...(q && { touchedFields: t.touchedFields }),
				errors: t.errors,
				isValid: t.isValid,
			}));
	} else H(o, n, u);
};
/** @line 2332 */
(e, s = [], u, o, f = !0, d = !0) => {
	if (o && u && !t.disabled) {
		((i.action = !0), (i.keepIsValid = !1));
		let t = U(a, e),
			l = t && t._f,
			y = l ? Object.assign([], t) : t;
		if (
			(i.actionArrayLengths.has(e) || i.actionArrayLengths.set(e, Array.isArray(y) ? y.length : 0),
			d && Array.isArray(y))
		) {
			let t = u(y, o.argA, o.argB) || y;
			l ? H(a, e, { ...t, _f: l }) : f && H(a, e, t);
		}
		let m = U(r.errors, e);
		if (d && Array.isArray(m)) {
			var c;
			let t,
				a = m.root,
				s = u(m, o.argA, o.argB) || m;
			(a && (s.root = a),
				f && H(r.errors, e, s),
				eO((t = U((c = r.errors), e))).length || (t && t.root) || eD(c, e),
				(r.errors = { ...r.errors }));
		}
		let p = U(r.touchedFields, e),
			h = d && Array.isArray(p);
		if (h) {
			let t = u(p, o.argA, o.argB);
			f && H(r.touchedFields, e, t);
		}
		let v = U(r.dirtyFields, e);
		if (d && Array.isArray(v)) {
			let t = u(v, o.argA, o.argB) || v;
			f && H(r.dirtyFields, e, t);
		}
		(j("dirtyFields") ? em() : (n = !0),
			M.state.next({
				name: e,
				isDirty: eF(e, s),
				dirtyFields: r.dirtyFields,
				...(h && { touchedFields: r.touchedFields }),
				errors: r.errors,
				isValid: r.isValid,
			}));
	} else H(l, e, s);
};
/** @line 2391 */
(name, error) => {
	set(_formState.errors, name, error);
	_formState.errors = { ..._formState.errors };
	_subjects.state.next({
		errors: _formState.errors,
	});
};
/** @line 2391 */
(n, u) => {
	(H(t.errors, n, u), (t.errors = { ...t.errors }), V.state.next({ errors: t.errors }));
};
/** @line 2398 */
(errors) => {
	Object.keys(delayErrorCallbacks).forEach(cancelDelayedError);
	const hasErrors = !isEmptyObject(errors);
	_formState.errors = cloneObject(errors);
	_subjects.state.next({
		errors: _formState.errors,
		...(hasErrors ? { isValid: false } : {}),
	});
	!hasErrors && _state.mount && _setValid();
};
/** @line 2398 */
(n) => {
	Object.keys(y).forEach(B);
	let u = !re(n);
	((t.errors = N(n)),
		V.state.next({ errors: t.errors, ...(u ? { isValid: !1 } : {}) }),
		!u && l.mount && A());
};
/** @line 2409 */
(name) => {
	const segments = toPath(name);
	let formValues = _formValues;
	let defaultValues = _defaultValues;
	for (let i = 0; i < segments.length - 1; i++) {
		const key = segments[i];
		formValues = isNullOrUndefined(formValues) ? formValues : formValues[key];
		defaultValues = isNullOrUndefined(defaultValues) ? defaultValues : defaultValues[key];
		if (formValues === null && defaultValues !== null) {
			return true;
		}
	}
	return false;
};
/** @line 2409 */
(n) => {
	let u = ft(n),
		a = o,
		f = i;
	for (let c = 0; c < u.length - 1; c++) {
		let _ = u[c];
		if (((a = se(a) ? a : a[_]), (f = se(f) ? f : f[_]), a === null && f !== null)) return !0;
	}
	return !1;
};
/** @line 2409 */
(e) => {
	let t = ev(e),
		r = l,
		a = s;
	for (let e = 0; e < t.length - 1; e++) {
		let s = t[e];
		if (((r = v(r) ? r : r[s]), (a = v(a) ? a : a[s]), null === r && null !== a)) return !0;
	}
	return !1;
};
/** @line 2425 */
(name) => {
	if (!_state.actionArrayLengths.size) {
		return false;
	}
	const segments = toPath(name);
	let node = _formValues;
	let path = "";
	let ownerDepth = -1;
	let ownerPreActionLength = 0;
	for (let i = 0; i < segments.length; i++) {
		if (isNullOrUndefined(node)) {
			return false;
		}
		const key = segments[i];
		path = path ? `${path}.${key}` : key;
		if (Array.isArray(node) && +key >= node.length) {
			return ownerDepth === -1 ? false : i === ownerDepth ? +key < ownerPreActionLength : true;
		}
		if (_state.actionArrayLengths.has(path)) {
			ownerDepth = i + 1;
			ownerPreActionLength = _state.actionArrayLengths.get(path);
		}
		node = node[key];
		if (
			isUndefined(node) &&
			ownerDepth !== -1 &&
			i > ownerDepth &&
			+segments[ownerDepth] < ownerPreActionLength
		) {
			return true;
		}
	}
	return false;
};
/** @line 2425 */
(n) => {
	if (!l.actionArrayLengths.size) return !1;
	let u = ft(n),
		a = o,
		f = "",
		c = -1,
		_ = 0;
	for (let m = 0; m < u.length; m++) {
		if (se(a)) return !1;
		let p = u[m];
		if (((f = f ? `${f}.${p}` : p), Array.isArray(a) && +p >= a.length))
			return c === -1 ? !1 : m === c ? +p < _ : !0;
		if (
			(l.actionArrayLengths.has(f) && ((c = m + 1), (_ = l.actionArrayLengths.get(f))),
			(a = a[p]),
			O(a) && c !== -1 && m > c && +u[c] < _)
		)
			return !0;
	}
	return !1;
};
/** @line 2425 */
(e) => {
	if (!i.actionArrayLengths.size) return !1;
	let t = ev(e),
		r = l,
		a = "",
		s = -1,
		n = 0;
	for (let e = 0; e < t.length && !v(r); e++) {
		let l = t[e];
		if (((a = a ? `${a}.${l}` : l), Array.isArray(r) && +l >= r.length))
			return -1 !== s && (e !== s || +l < n);
		if (
			(i.actionArrayLengths.has(a) && ((s = e + 1), (n = i.actionArrayLengths.get(a))),
			$((r = r[l])) && -1 !== s && e > s && +t[s] < n)
		)
			return !0;
	}
	return !1;
};
/** @line 2461 */
(name) => {
	let node = _formValues;
	for (const key of toPath(name)) {
		if (Array.isArray(node) && +key >= node.length) {
			return true;
		}
		node = node && node[key];
	}
	return false;
};
/** @line 2461 */
(n) => {
	let u = o;
	for (let a of ft(n)) {
		if (Array.isArray(u) && +a >= u.length) return !0;
		u = u && u[a];
	}
	return !1;
};
/** @line 2471 */
(name, shouldSkipSetValueAs, value, ref) => {
	const field = get(_fields, name);
	if (field) {
		if (hasExplicitNullIntermediate(name) || isStaleArrayField(name)) {
			return;
		}
		const wasUnsetInFormValues = isUndefined(get(_formValues, name));
		const defaultValue = get(
			_formValues,
			name,
			isUndefined(value) ? get(_defaultValues, name) : value,
		);
		const isEditedBeforeReady = !!ref && !_formState.isReady && isEdited(ref);
		if (
			isUndefined(defaultValue) ||
			(ref && ref.defaultChecked) ||
			isEditedBeforeReady ||
			shouldSkipSetValueAs
		) {
			const fieldValue = shouldSkipSetValueAs ? defaultValue : getFieldValue(field._f);
			if (!isUndefined(fieldValue) || !isPastArrayEnd(name)) {
				if (_isTracked("dirtyFields") && !deepEqual(get(_formValues, name), fieldValue)) {
					_dirtyFieldsStale = true;
				}
				set(_formValues, name, fieldValue);
				if (isEditedBeforeReady) {
					updateTouchAndDirty(name, fieldValue);
				}
			}
		} else {
			setFieldValue(name, defaultValue);
		}
		if (_state.mount && !_state.action) {
			if (_options.resolver && _isTracked("isValidating", "validatingFields")) {
				Promise.resolve().then(() => _setValid());
			} else {
				_setValid();
			}
			if (wasUnsetInFormValues && _formState.isDirty && _isTracked("isDirty")) {
				const isDirty = _getDirty();
				if (!isDirty) {
					_formState.isDirty = false;
					_subjects.state.next({ ..._formState });
				}
			}
			if (
				_options.shouldUnregister &&
				wasUnsetInFormValues &&
				!isUndefined(get(_formValues, name)) &&
				(isWatched(name, _names) || _hasValuesSubscriber(name))
			) {
				_state.watch = true;
			}
		}
	}
};
/** @line 2471 */
(n, u, a, f) => {
	let c = h(s, n);
	if (c) {
		if (ss(n) || ns(n)) return;
		let _ = O(h(o, n)),
			m = h(o, n, O(a) ? h(i, n) : a),
			p = !!f && !t.isReady && dn(f);
		if (O(m) || (f && f.defaultChecked) || p || u) {
			let g = u ? m : kr(c._f);
			(!O(g) || !is(n)) &&
				(M("dirtyFields") && !ue(h(o, n), g) && (b = !0), H(o, n, g), p && He(n, g));
		} else We(n, m);
		l.mount &&
			!l.action &&
			(r.resolver && M("isValidating", "validatingFields")
				? Promise.resolve().then(() => A())
				: A(),
			_ && t.isDirty && M("isDirty") && (ve() || ((t.isDirty = !1), V.state.next({ ...t }))),
			r.shouldUnregister && _ && !O(h(o, n)) && (Xe(n, d) || G(n)) && (l.watch = !0));
	}
};
/** @line 2471 */
(e, o, f, d) => {
	let c = U(a, e);
	if (c) {
		let a;
		if (
			((e) => {
				let t = ev(e),
					r = l,
					a = s;
				for (let e = 0; e < t.length - 1; e++) {
					let s = t[e];
					if (((r = v(r) ? r : r[s]), (a = v(a) ? a : a[s]), null === r && null !== a)) return !0;
				}
				return !1;
			})(e) ||
			((e) => {
				if (!i.actionArrayLengths.size) return !1;
				let t = ev(e),
					r = l,
					a = "",
					s = -1,
					n = 0;
				for (let e = 0; e < t.length && !v(r); e++) {
					let l = t[e];
					if (((a = a ? `${a}.${l}` : l), Array.isArray(r) && +l >= r.length))
						return -1 !== s && (e !== s || +l < n);
					if (
						(i.actionArrayLengths.has(a) && ((s = e + 1), (n = i.actionArrayLengths.get(a))),
						$((r = r[l])) && -1 !== s && e > s && +t[s] < n)
					)
						return !0;
				}
				return !1;
			})(e)
		)
			return;
		let y = $(U(l, e)),
			p = U(l, e, $(f) ? U(s, e) : f),
			h =
				!!d &&
				!r.isReady &&
				(m(d)
					? d.checked !== d.defaultChecked
					: "select-one" === d.type || ez(d)
						? ((a = [...d.options]),
							d.multiple || !(d.size < 2) || a.some((e) => e.defaultSelected)
								? a.some((e) => e.selected !== e.defaultSelected)
								: d.selectedIndex !==
									a.findIndex((e) => {
										var t;
										return (
											!e.disabled &&
											!(null == (t = e.parentElement) ? void 0 : t.matches("optgroup[disabled]"))
										);
									}))
						: !ec(d) &&
							"range" !== d.type &&
							"color" !== d.type &&
							"defaultValue" in d &&
							d.value !== d.defaultValue);
		if ($(p) || (d && d.defaultChecked) || h || o) {
			let t = o ? p : e2(c._f);
			($(t) &&
				((e) => {
					let t = l;
					for (let r of ev(e)) {
						if (Array.isArray(t) && +r >= t.length) return !0;
						t = t && t[r];
					}
					return !1;
				})(e)) ||
				(j("dirtyFields") && !J(U(l, e), t) && (n = !0), H(l, e, t), h && eb(e, t));
		} else eE(e, p);
		i.mount &&
			!i.action &&
			(t.resolver && j("isValidating", "validatingFields")
				? Promise.resolve().then(() => er())
				: er(),
			y && r.isDirty && j("isDirty") && (eF() || ((r.isDirty = !1), M.state.next({ ...r }))),
			t.shouldUnregister && y && !$(U(l, e)) && (en(e, u) || C(e)) && (i.watch = !0));
	}
};
/** @line 2527 */
(name, fieldValue, isBlurEvent, shouldDirty, shouldRender) => {
	let shouldUpdateField = false;
	let isPreviousDirty = false;
	const output = {
		name,
	};
	if (!_options.disabled || shouldDirty === true) {
		if (!isBlurEvent || shouldDirty) {
			const isCurrentFieldPristine = deepEqual(get(_defaultValues, name), fieldValue);
			if (_isTracked("isDirty")) {
				isPreviousDirty = _formState.isDirty;
				_formState.isDirty = output.isDirty = !isCurrentFieldPristine || _getDirty();
				shouldUpdateField = isPreviousDirty !== output.isDirty;
			}
			isPreviousDirty = !!get(_formState.dirtyFields, name);
			if (isCurrentFieldPristine) {
				unset(_formState.dirtyFields, name);
			} else {
				const defaultFieldValue = get(_defaultValues, name);
				const field = get(_fields, name);
				const dirtyValue =
					(!(field && field._f) || _names.array.has(name)) && isTraversable(defaultFieldValue)
						? getDirtyFields(defaultFieldValue, fieldValue, void 0, field, _names.array)
						: true;
				set(_formState.dirtyFields, name, dirtyValue);
			}
			let didResyncDirtyFields = false;
			if (
				_dirtyFieldsStale ||
				(isCurrentFieldPristine && (_isTracked("isDirty") ? _formState.isDirty : _getDirty()))
			) {
				_dirtyFieldsStale = false;
				const nextDirtyFields = getDirtyFields(
					_defaultValues,
					_formValues,
					void 0,
					_fields,
					_names.array,
				);
				if (!deepEqual(_formState.dirtyFields, nextDirtyFields)) {
					didResyncDirtyFields = true;
					replaceDirtyFieldsInPlace(_formState.dirtyFields, nextDirtyFields);
				}
			}
			output.dirtyFields = _formState.dirtyFields;
			shouldUpdateField =
				shouldUpdateField ||
				(_isTracked("dirtyFields") &&
					(didResyncDirtyFields || isPreviousDirty !== !isCurrentFieldPristine));
		}
		if (isBlurEvent) {
			const isPreviousFieldTouched = has(_formState.touchedFields, name)
				? get(_formState.touchedFields, name)
				: void 0;
			if (!isPreviousFieldTouched) {
				set(_formState.touchedFields, name, isBlurEvent);
				output.touchedFields = _formState.touchedFields;
				shouldUpdateField =
					shouldUpdateField ||
					(_isTracked("touchedFields") && isPreviousFieldTouched !== isBlurEvent);
			}
		}
		shouldUpdateField && shouldRender && _subjects.state.next(output);
	}
	return shouldUpdateField ? output : {};
};
/** @line 2527 */
(n, u, a, f, c) => {
	let _ = !1,
		m = !1,
		p = { name: n };
	if (!r.disabled || f === !0) {
		if (!a || f) {
			let g = ue(h(i, n), u);
			if (
				(M("isDirty") &&
					((m = t.isDirty), (t.isDirty = p.isDirty = !g || ve()), (_ = m !== p.isDirty)),
				(m = !!h(t.dirtyFields, n)),
				g)
			)
				Z(t.dirtyFields, n);
			else {
				let D = h(i, n),
					q = h(s, n),
					L = (!(q && q._f) || d.array.has(n)) && zt(D) ? Ve(D, u, void 0, q, d.array) : !0;
				H(t.dirtyFields, n, L);
			}
			let E = !1;
			if (b || (g && (M("isDirty") ? t.isDirty : ve()))) {
				b = !1;
				let D = Ve(i, o, void 0, s, d.array);
				ue(t.dirtyFields, D) || ((E = !0), bn(t.dirtyFields, D));
			}
			((p.dirtyFields = t.dirtyFields), (_ = _ || (M("dirtyFields") && (E || m !== !g))));
		}
		if (a) {
			let g = Ue(t.touchedFields, n) ? h(t.touchedFields, n) : void 0;
			g ||
				(H(t.touchedFields, n, a),
				(p.touchedFields = t.touchedFields),
				(_ = _ || (M("touchedFields") && g !== a)));
		}
		_ && c && V.state.next(p);
	}
	return _ ? p : {};
};
/** @line 2527 */
(e, i, o, f, d) => {
	let c = !1,
		y = !1,
		m = { name: e };
	if (!t.disabled || !0 === f) {
		if (!o || f) {
			let t = J(U(s, e), i);
			if (
				(j("isDirty") &&
					((y = r.isDirty), (r.isDirty = m.isDirty = !t || eF()), (c = y !== m.isDirty)),
				(y = !!U(r.dirtyFields, e)),
				t)
			)
				eD(r.dirtyFields, e);
			else {
				let t = U(s, e),
					l = U(a, e),
					n = !((!(l && l._f) || u.array.has(e)) && eG(t)) || e0(t, i, void 0, l, u.array);
				H(r.dirtyFields, e, n);
			}
			let o = !1;
			if (n || (t && (j("isDirty") ? r.isDirty : eF()))) {
				n = !1;
				let e = e0(s, l, void 0, a, u.array);
				if (!J(r.dirtyFields, e)) {
					o = !0;
					var p = r.dirtyFields;
					for (let e in p) delete p[e];
					Object.assign(p, e);
				}
			}
			((m.dirtyFields = r.dirtyFields), (c = c || (j("dirtyFields") && (o || !t !== y))));
		}
		if (o) {
			let t = eq(r.touchedFields, e) ? U(r.touchedFields, e) : void 0;
			t ||
				(H(r.touchedFields, e, o),
				(m.touchedFields = r.touchedFields),
				(c = c || (j("touchedFields") && t !== o)));
		}
		c && d && M.state.next(m);
	}
	return c ? m : {};
};
/** @line 2590 */
(name, isValid, error, fieldState) => {
	const previousFieldError = get(_formState.errors, name);
	const shouldUpdateValid =
		_isTracked("isValid") && isBoolean(isValid) && _formState.isValid !== isValid;
	if (_options.delayError && error) {
		delayErrorCallbacks[name] = debounce(name, () => updateErrors(name, error));
		delayErrorCallbacks[name](_options.delayError);
	} else {
		cancelDelayedError(name);
		error ? set(_formState.errors, name, error) : unset(_formState.errors, name);
		_formState.errors = { ..._formState.errors };
	}
	if (
		(error ? !deepEqual(previousFieldError, error, true) : previousFieldError) ||
		!isEmptyObject(fieldState) ||
		shouldUpdateValid
	) {
		const updatedFormState = {
			...fieldState,
			...(shouldUpdateValid && isBoolean(isValid) ? { isValid } : {}),
			errors: _formState.errors,
			name,
		};
		_subjects.state.next(updatedFormState);
	}
};
/** @line 2590 */
(n, u, a, f) => {
	let c = h(t.errors, n),
		_ = M("isValid") && ce(u) && t.isValid !== u;
	if (
		(r.delayError && a
			? ((y[n] = W(n, () => ge(n, a))), y[n](r.delayError))
			: (B(n), a ? H(t.errors, n, a) : Z(t.errors, n), (t.errors = { ...t.errors })),
		(a ? !ue(c, a, !0) : c) || !re(f) || _)
	) {
		let m = { ...f, ...(_ && ce(u) ? { isValid: u } : {}), errors: t.errors, name: n };
		V.state.next(m);
	}
};
/** @line 2620 */
async (name, onlyCheckValid) => {
	_updateIsValidating(name, true);
	return await _options.resolver(
		_formValues,
		_options.context,
		getResolverOptions(
			name || _names.mount,
			_fields,
			_options.criteriaMode,
			_options.shouldUseNativeValidation && !onlyCheckValid,
		),
	);
};
/** @line 2620 */
async (n, u) => (
	X(n, !0),
	await r.resolver(
		o,
		r.context,
		hn(n || d.mount, s, r.criteriaMode, r.shouldUseNativeValidation && !u),
	)
);
/** @line 2624 */
async (names) => {
	const resetCallId = _resetCallId;
	const fieldInvalidationId = _fieldInvalidationId;
	const registeredNames = names ? names.filter((name) => get(_fields, name)) : [];
	const { errors } = await _runSchema(names);
	if (resetCallId !== _resetCallId) {
		return errors;
	}
	_updateIsValidating(_namesNotStale(names || [..._names.mount], fieldInvalidationId));
	if (names) {
		for (const name of names) {
			if (
				(registeredNames.includes(name) && !get(_fields, name)) ||
				_isStale(name, fieldInvalidationId)
			) {
				unset(errors, name);
				continue;
			}
			const error = get(errors, name);
			cancelDelayedErrorTree(name);
			const isFieldArrayRootError =
				_names.array.has(name) &&
				isObject(error) &&
				!Object.keys(error).some((key) => !Number.isNaN(Number(key)));
			const field = get(_fields, name);
			const hasNestedFields = isObject(field) && Object.keys(field).some((key) => key !== "_f");
			isFieldArrayRootError
				? updateFieldArrayRootError(_formState.errors, { [name]: error }, name)
				: (error && (error.type || error.message)) ||
					  Array.isArray(error) ||
					  (isObject(error) && hasNestedFields)
					? set(_formState.errors, name, error)
					: unset(_formState.errors, name);
		}
		_formState.errors = { ..._formState.errors };
	} else {
		Object.keys(delayErrorCallbacks).forEach(cancelDelayedError);
		for (const name of _names.mount) {
			if (_isStale(name, fieldInvalidationId)) {
				const error = get(_formState.errors, name);
				error ? set(errors, name, error) : unset(errors, name);
			}
		}
		_formState.errors = errors;
	}
	return errors;
};
/** @line 2624 */
async (n) => {
	let u = C,
		a = oe,
		f = n ? n.filter((_) => h(s, _)) : [],
		{ errors: c } = await Ie(n);
	if (u !== C) return c;
	if ((X($(n || [...d.mount], a)), n)) {
		for (let _ of n) {
			if ((f.includes(_) && !h(s, _)) || x(_, a)) {
				Z(c, _);
				continue;
			}
			let m = h(c, _);
			R(_);
			let p = d.array.has(_) && z(m) && !Object.keys(m).some((D) => !Number.isNaN(Number(D))),
				g = h(s, _),
				E = z(g) && Object.keys(g).some((D) => D !== "_f");
			p
				? et(t.errors, { [_]: m }, _)
				: (m && (m.type || m.message)) || Array.isArray(m) || (z(m) && E)
					? H(t.errors, _, m)
					: Z(t.errors, _);
		}
		t.errors = { ...t.errors };
	} else {
		Object.keys(y).forEach(B);
		for (let _ of d.mount)
			if (x(_, a)) {
				let m = h(t.errors, _);
				m ? H(c, _, m) : Z(c, _);
			}
		t.errors = c;
	}
	return c;
};
/** @line 2624 */
async (e) => {
	let t = z,
		s = G,
		l = e ? e.filter((e) => U(a, e)) : [],
		{ errors: i } = await eg(e);
	if (t !== z) return i;
	if ((ey(el(e || [...u.mount], s)), e)) {
		for (let t of e) {
			if ((l.includes(t) && !U(a, t)) || es(t, s)) {
				eD(i, t);
				continue;
			}
			let e = U(i, t);
			et(t);
			let n = u.array.has(t) && b(e) && !Object.keys(e).some((e) => !Number.isNaN(Number(e))),
				o = U(a, t),
				f = b(o) && Object.keys(o).some((e) => "_f" !== e);
			n
				? eo(r.errors, { [t]: e }, t)
				: (e && (e.type || e.message)) || Array.isArray(e) || (b(e) && f)
					? H(r.errors, t, e)
					: eD(r.errors, t);
		}
		r.errors = { ...r.errors };
	} else {
		for (let e of (Object.keys(o).forEach(ee), u.mount))
			if (es(e, s)) {
				let t = U(r.errors, e);
				t ? H(i, e, t) : eD(i, e);
			}
		r.errors = i;
	}
	return i;
};
/** @line 2671 */
async ({ name, eventType, onlyCheckValid }) => {
	if (_options.validate) {
		const resetCallId = _resetCallId;
		const validateFormCallId = onlyCheckValid ? _validateFormCallId : ++_validateFormCallId;
		const validateFormValidCallId = onlyCheckValid
			? ++_validateFormValidCallId
			: _validateFormValidCallId;
		const result = await _options.validate({
			formValues: _formValues,
			formState: _formState,
			name,
			eventType,
		});
		if (
			resetCallId !== _resetCallId ||
			(eventType !== EVENTS.SUBMIT && validateFormCallId !== _validateFormCallId) ||
			(onlyCheckValid && validateFormValidCallId !== _validateFormValidCallId)
		) {
			return true;
		}
		if (
			onlyCheckValid &&
			(isObject(result) ? Object.values(result).some(Boolean) : isString(result) || !result)
		) {
			return false;
		}
		if (isObject(result)) {
			let isValid = true;
			clearErrors(FORM_ERROR_TYPE);
			for (const key in result) {
				const error = result[key];
				if (error) {
					isValid = false;
					setError(`${FORM_ERROR_TYPE}.${key}`, {
						message: isString(error.message) ? error.message : "",
						type: error.type || INPUT_VALIDATION_RULES.validate,
					});
				}
			}
			return isValid;
		} else if (isString(result) || !result) {
			clearErrors(FORM_ERROR_TYPE);
			setError(FORM_ERROR_TYPE, {
				message: result || "",
				type: INPUT_VALIDATION_RULES.validate,
			});
			return false;
		} else {
			clearErrors(FORM_ERROR_TYPE);
			return true;
		}
	}
	return true;
};
/** @line 2671 */
async ({ name: n, eventType: u, onlyCheckValid: a }) => {
	if (r.validate) {
		let f = C,
			c = a ? ee : ++ee,
			_ = a ? ++w : w,
			m = await r.validate({ formValues: o, formState: t, name: n, eventType: u });
		if (f !== C || (u !== Ae.SUBMIT && c !== ee) || (a && _ !== w)) return !0;
		if (a && (z(m) ? Object.values(m).some(Boolean) : ie(m) || !m)) return !1;
		if (z(m)) {
			let p = !0;
			qe(Te);
			for (let g in m) {
				let E = m[g];
				E &&
					((p = !1),
					ze(`${Te}.${g}`, {
						message: ie(E.message) ? E.message : "",
						type: E.type || fe.validate,
					}));
			}
			return p;
		} else
			return ie(m) || !m
				? (qe(Te), ze(Te, { message: m || "", type: fe.validate }), !1)
				: (qe(Te), !0);
	}
	return !0;
};
/** @line 2671 */
async ({ name: e, eventType: a, onlyCheckValid: s }) => {
	if (t.validate) {
		let i = z,
			n = s ? W : ++W,
			u = s ? ++q : q,
			o = await t.validate({ formValues: l, formState: r, name: e, eventType: a });
		if (i !== z || (a !== E && n !== W) || (s && u !== q)) return !0;
		if (s && (b(o) ? Object.values(o).some(Boolean) : X(o) || !o)) return !1;
		if (b(o)) {
			let e = !0;
			for (let t in (eU(T), o)) {
				let r = o[t];
				r &&
					((e = !1),
					eI(`${T}.${t}`, { message: X(r.message) ? r.message : "", type: r.type || D.validate }));
			}
			return e;
		}
		if (X(o) || !o) return (eU(T), eI(T, { message: o || "", type: D.validate }), !1);
		eU(T);
	}
	return !0;
};
/** @line 2728 */
async ({
	fields,
	onlyCheckValid,
	name,
	eventType,
	context = {
		valid: true,
		runRootValidation: false,
	},
}) => {
	const resetCallId = _resetCallId;
	if (_options.validate && !context.runRootValidation) {
		context.runRootValidation = true;
		const result = await validateForm({
			name,
			eventType,
			onlyCheckValid,
		});
		if (!result) {
			context.valid = false;
			if (onlyCheckValid) {
				return context.valid;
			}
		}
	}
	for (const name2 in fields) {
		const field = fields[name2];
		if (field) {
			const { _f, ...fieldValue } = field;
			if (_f) {
				const isFieldArrayRoot = _names.array.has(_f.name);
				const isPromiseFunction = hasPromiseValidation(_f);
				const shouldTrackIsValidatingState = _isTracked("isValidating", "validatingFields");
				if (isPromiseFunction && shouldTrackIsValidatingState) {
					_updateIsValidating([_f.name], true);
				}
				const fieldInvalidationId = _fieldInvalidationId;
				const fieldError = await validateField(
					field,
					_names.disabled,
					_formValues,
					shouldDisplayAllAssociatedErrors,
					_options.shouldUseNativeValidation && !onlyCheckValid,
					isFieldArrayRoot,
				);
				if (resetCallId !== _resetCallId) {
					return context.valid;
				}
				if (isPromiseFunction && shouldTrackIsValidatingState) {
					_updateIsValidating(_namesNotStale([_f.name], fieldInvalidationId));
				}
				if (!get(_fields, _f.name) || _isStale(_f.name, fieldInvalidationId)) {
					continue;
				}
				if (fieldError[_f.name]) {
					context.valid = false;
					if (onlyCheckValid) {
						break;
					}
				}
				if (!onlyCheckValid) {
					cancelDelayedError(_f.name);
					get(fieldError, _f.name)
						? isFieldArrayRoot
							? updateFieldArrayRootError(_formState.errors, fieldError, _f.name)
							: set(_formState.errors, _f.name, fieldError[_f.name])
						: unset(_formState.errors, _f.name);
				}
				if (_options.shouldUseNativeValidation && fieldError[_f.name]) {
					context.hasNativeError = true;
					break;
				}
			}
			!isEmptyObject(fieldValue) &&
				(await executeBuiltInValidation({
					context,
					onlyCheckValid,
					fields: fieldValue,
					name: name2,
					eventType,
				}));
			if (context.hasNativeError || (onlyCheckValid && !context.valid)) {
				break;
			}
		}
	}
	return context.valid;
};
/** @line 2728 */
async ({
	fields: n,
	onlyCheckValid: u,
	name: a,
	eventType: f,
	context: c = { valid: !0, runRootValidation: !1 },
}) => {
	let _ = C;
	if (
		r.validate &&
		!c.runRootValidation &&
		((c.runRootValidation = !0),
		!(await ct({ name: a, eventType: f, onlyCheckValid: u })) && ((c.valid = !1), u))
	)
		return c.valid;
	for (let m in n) {
		let p = n[m];
		if (p) {
			let { _f: g, ...E } = p;
			if (g) {
				let D = d.array.has(g.name),
					q = gn(g),
					L = M("isValidating", "validatingFields");
				q && L && X([g.name], !0);
				let te = oe,
					me = await Lt(p, d.disabled, o, Q, r.shouldUseNativeValidation && !u, D);
				if (_ !== C) return c.valid;
				if ((q && L && X($([g.name], te)), !h(s, g.name) || x(g.name, te))) continue;
				if (me[g.name] && ((c.valid = !1), u)) break;
				if (
					(u ||
						(B(g.name),
						h(me, g.name)
							? D
								? et(t.errors, me, g.name)
								: H(t.errors, g.name, me[g.name])
							: Z(t.errors, g.name)),
					r.shouldUseNativeValidation && me[g.name])
				) {
					c.hasNativeError = !0;
					break;
				}
			}
			if (
				(!re(E) && (await Se({ context: c, onlyCheckValid: u, fields: E, name: m, eventType: f })),
				c.hasNativeError || (u && !c.valid))
			)
				break;
		}
	}
	return c.valid;
};
/** @line 2728 */
async ({
	fields: e,
	onlyCheckValid: s,
	name: i,
	eventType: n,
	context: o = { valid: !0, runRootValidation: !1 },
}) => {
	let f = z;
	if (
		t.validate &&
		!o.runRootValidation &&
		((o.runRootValidation = !0), !(await eS({ name: i, eventType: n, onlyCheckValid: s }))) &&
		((o.valid = !1), s)
	)
		return o.valid;
	for (let i in e) {
		let d = e[i];
		if (d) {
			let { _f: e, ...c } = d;
			if (e) {
				let i = u.array.has(e.name),
					n = e4(e),
					c = j("isValidating", "validatingFields");
				n && c && ey([e.name], !0);
				let y = G,
					m = await eV(d, u.disabled, l, K, t.shouldUseNativeValidation && !s, i);
				if (f !== z) return o.valid;
				if ((n && c && ey(el([e.name], y)), !U(a, e.name) || es(e.name, y))) continue;
				if (m[e.name] && ((o.valid = !1), s)) break;
				if (
					(s ||
						(ee(e.name),
						U(m, e.name)
							? i
								? eo(r.errors, m, e.name)
								: H(r.errors, e.name, m[e.name])
							: eD(r.errors, e.name)),
					t.shouldUseNativeValidation && m[e.name])
				) {
					o.hasNativeError = !0;
					break;
				}
			}
			if (
				(ef(c) || (await ex({ context: o, onlyCheckValid: s, fields: c, name: i, eventType: n })),
				o.hasNativeError || (s && !o.valid))
			)
				break;
		}
	}
	return o.valid;
};
/** @line 2804 */
() => {
	const names = [];
	for (const name of _names.unMount) {
		const field = get(_fields, name);
		field &&
			(field._f.refs ? field._f.refs.every((ref) => !live(ref)) : !live(field._f.ref)) &&
			names.push(name);
	}
	names.length && unregister(names);
	_names.unMount = /* @__PURE__ */ new Set();
};
/** @line 2804 */
() => {
	let n = [];
	for (let u of d.unMount) {
		let a = h(s, u);
		a && (a._f.refs ? a._f.refs.every((f) => !kt(f)) : !kt(a._f.ref)) && n.push(u);
	}
	(n.length && _t(n), (d.unMount = new Set()));
};
/** @line 2819 */
(names, defaultValue, isGlobal) => {
	const values = _state.mount
		? _formValues
		: isUndefined(defaultValue) || !isUndefined(names)
			? _defaultValues
			: defaultValue;
	return generateWatchOutput(
		names,
		_names,
		isUndefined(names) ? { ...values } : values,
		isGlobal,
		defaultValue,
	);
};
/** @line 2828 */
(name, value, options = {}, skipClone = false, skipRender = false, skipValueRender = false) => {
	const field = get(_fields, name);
	let fieldValue = value;
	if (field) {
		const fieldReference = field._f;
		if (fieldReference) {
			!fieldReference.disabled && set(_formValues, name, getFieldValueAs(value, fieldReference));
			fieldValue = isHTMLElement(fieldReference.ref) && isNullOrUndefined(value) ? "" : value;
			if (isMultipleSelect(fieldReference.ref)) {
				const selectedValues = isNullOrUndefined(value) ? [] : convertToArrayPayload(value);
				[...fieldReference.ref.options].forEach(
					(optionRef) => (optionRef.selected = selectedValues.includes(optionRef.value)),
				);
			} else if (fieldReference.refs) {
				if (isCheckBoxInput(fieldReference.ref)) {
					fieldReference.refs.forEach((checkboxRef) => {
						if (!checkboxRef.defaultChecked || !checkboxRef.disabled) {
							if (Array.isArray(fieldValue)) {
								checkboxRef.checked =
									!isUndefined(checkboxRef.value) && fieldValue.includes(checkboxRef.value);
							} else {
								checkboxRef.checked = fieldValue === checkboxRef.value || !!fieldValue;
							}
						}
					});
				} else {
					fieldReference.refs.forEach(
						(radioRef) => (radioRef.checked = radioRef.value === fieldValue),
					);
				}
			} else if (isFileInput(fieldReference.ref)) {
				fieldReference.ref.value = "";
			} else {
				fieldReference.ref.value = fieldValue;
				if (!fieldReference.ref.type && !skipRender && !skipValueRender) {
					_subjects.state.next({
						name,
						values: skipClone
							? _formValues
							: _hasValuesSubscriber(name)
								? cloneObject(_formValues)
								: void 0,
					});
				}
			}
		}
	}
	(options.shouldDirty || options.shouldTouch) &&
		updateTouchAndDirty(
			name,
			field &&
				field._f &&
				!field._f.disabled &&
				(field._f.valueAsNumber || field._f.valueAsDate || field._f.setValueAs)
				? getFieldValueAs(value, field._f)
				: fieldValue,
			options.shouldTouch,
			options.shouldDirty,
			!skipRender,
		);
	options.shouldValidate &&
		trigger(name, {
			delayError: options.delayError,
		});
	if (
		options.shouldValidate &&
		field &&
		field._f &&
		field._f.deps &&
		(!Array.isArray(field._f.deps) || field._f.deps.length > 0)
	) {
		trigger(field._f.deps);
	}
};
/** @line 2828 */
(n, u, a = {}, f = !1, c = !1, _ = !1) => {
	let m = h(s, n),
		p = u;
	if (m) {
		let g = m._f;
		if (g)
			if ((!g.disabled && H(o, n, $t(u, g)), (p = tt(g.ref) && se(u) ? "" : u), qt(g.ref))) {
				let E = se(u) ? [] : ye(u);
				[...g.ref.options].forEach((D) => (D.selected = E.includes(D.value)));
			} else
				g.refs
					? De(g.ref)
						? g.refs.forEach((E) => {
								(!E.defaultChecked || !E.disabled) &&
									(Array.isArray(p)
										? (E.checked = !O(E.value) && p.includes(E.value))
										: (E.checked = p === E.value || !!p));
							})
						: g.refs.forEach((E) => (E.checked = E.value === p))
					: st(g.ref)
						? (g.ref.value = "")
						: ((g.ref.value = p),
							!g.ref.type &&
								!c &&
								!_ &&
								V.state.next({ name: n, values: f ? o : G(n) ? N(o) : void 0 }));
	}
	((a.shouldDirty || a.shouldTouch) &&
		He(
			n,
			m && m._f && !m._f.disabled && (m._f.valueAsNumber || m._f.valueAsDate || m._f.setValueAs)
				? $t(u, m._f)
				: p,
			a.shouldTouch,
			a.shouldDirty,
			!c,
		),
		a.shouldValidate && Me(n, { delayError: a.delayError }),
		a.shouldValidate &&
			m &&
			m._f &&
			m._f.deps &&
			(!Array.isArray(m._f.deps) || m._f.deps.length > 0) &&
			Me(m._f.deps));
};
/** @line 2828 */
(e, t, r = {}, s = !1, i = !1, n = !1) => {
	let u = U(a, e),
		o = t;
	if (u) {
		let r = u._f;
		if (r)
			if ((r.disabled || H(l, e, e1(t, r)), (o = ed(r.ref) && v(t) ? "" : t), ez(r.ref))) {
				let e = v(t) ? [] : eA(t);
				[...r.ref.options].forEach((t) => (t.selected = e.includes(t.value)));
			} else
				r.refs
					? m(r.ref)
						? r.refs.forEach((e) => {
								(e.defaultChecked && e.disabled) ||
									(Array.isArray(o)
										? (e.checked = !$(e.value) && o.includes(e.value))
										: (e.checked = o === e.value || !!o));
							})
						: r.refs.forEach((e) => (e.checked = e.value === o))
					: p(r.ref)
						? (r.ref.value = "")
						: ((r.ref.value = o),
							r.ref.type ||
								i ||
								n ||
								M.state.next({ name: e, values: s ? l : C(e) ? k(l) : void 0 }));
	}
	((r.shouldDirty || r.shouldTouch) &&
		eb(
			e,
			u && u._f && !u._f.disabled && (u._f.valueAsNumber || u._f.valueAsDate || u._f.setValueAs)
				? e1(t, u._f)
				: o,
			r.shouldTouch,
			r.shouldDirty,
			!i,
		),
		r.shouldValidate && eM(e, { delayError: r.delayError }),
		r.shouldValidate &&
			u &&
			u._f &&
			u._f.deps &&
			(!Array.isArray(u._f.deps) || u._f.deps.length > 0) &&
			eM(u._f.deps));
};
/** @line 2848 */
(checkboxRef) => {
	if (!checkboxRef.defaultChecked || !checkboxRef.disabled) {
		if (Array.isArray(fieldValue)) {
			checkboxRef.checked =
				!isUndefined(checkboxRef.value) && fieldValue.includes(checkboxRef.value);
		} else {
			checkboxRef.checked = fieldValue === checkboxRef.value || !!fieldValue;
		}
	}
};
/** @line 2848 */
(E) => {
	(!E.defaultChecked || !E.disabled) &&
		(Array.isArray(p)
			? (E.checked = !O(E.value) && p.includes(E.value))
			: (E.checked = p === E.value || !!p));
};
/** @line 2848 */
(e) => {
	(e.defaultChecked && e.disabled) ||
		(Array.isArray(o)
			? (e.checked = !$(e.value) && o.includes(e.value))
			: (e.checked = o === e.value || !!o));
};
/** @line 2905 */
(name, value, options, skipClone = false, skipRender = false, skipValueRender = false) => {
	for (const fieldKey in value) {
		if (!Object.prototype.hasOwnProperty.call(value, fieldKey)) {
			continue;
		}
		const fieldValue = value[fieldKey];
		const fieldName = name + "." + fieldKey;
		const field = get(_fields, fieldName);
		if (_names.array.has(fieldName)) {
			_subjects.array.next({
				name: fieldName,
				values: skipClone ? _formValues : cloneObject(_formValues),
			});
		}
		if (field && field._f && isObject(fieldValue)) {
			setFieldValues(fieldName, fieldValue, {}, skipClone, skipRender, skipValueRender);
			setFieldValue(fieldName, fieldValue, options, skipClone, skipRender, skipValueRender);
			continue;
		}
		(_names.array.has(name) || isObject(fieldValue) || (field && !field._f)) &&
		!isDateObject(fieldValue)
			? setFieldValues(fieldName, fieldValue, options, skipClone, skipRender, skipValueRender)
			: setFieldValue(fieldName, fieldValue, options, skipClone, skipRender, skipValueRender);
	}
};
/** @line 2905 */
(n, u, a, f = !1, c = !1, _ = !1) => {
	for (let m in u) {
		if (!Object.prototype.hasOwnProperty.call(u, m)) continue;
		let p = u[m],
			g = n + "." + m,
			E = h(s, g);
		if ((d.array.has(g) && V.array.next({ name: g, values: f ? o : N(o) }), E && E._f && z(p))) {
			(yt(g, p, {}, f, c, _), We(g, p, a, f, c, _));
			continue;
		}
		(d.array.has(n) || z(p) || (E && !E._f)) && !Fe(p)
			? yt(g, p, a, f, c, _)
			: We(g, p, a, f, c, _);
	}
};
/** @line 2932 */
(name, value, options, skipClone, skipStateEmit = false, previousFormValues) => {
	const field = get(_fields, name);
	const isFieldArray = _names.array.has(name);
	const cloneValue = skipClone ? value : cloneObject(value);
	const previousValue = get(_formValues, name);
	const isValueUnchanged = deepEqual(previousValue, cloneValue);
	if (!isValueUnchanged) {
		_bumpFieldArrayVersion(name);
		set(_formValues, name, cloneValue);
	}
	if (isFieldArray) {
		if (!previousFormValues || !deepEqual(get(previousFormValues, name), cloneValue)) {
			_subjects.array.next({
				name,
				values: skipClone ? _formValues : cloneObject(_formValues),
			});
		}
		if (_isTracked("isDirty", "dirtyFields") && options.shouldDirty) {
			_updateDirtyFields();
			_formState.isDirty = _getDirty(name, cloneValue);
			if (!skipStateEmit) {
				_subjects.state.next({
					name,
					dirtyFields: _formState.dirtyFields,
					isDirty: _formState.isDirty,
				});
			}
		}
		options.shouldValidate &&
			trigger(name, {
				delayError: options.delayError,
			});
	} else {
		const isEmpty = (Array.isArray(cloneValue) && !cloneValue.length) || isEmptyObject(cloneValue);
		const skipValueRender = !isValueUnchanged && !skipStateEmit;
		if (!field || field._f || isNullOrUndefined(cloneValue) || isEmpty) {
			setFieldValue(name, cloneValue, options, skipClone, skipStateEmit, skipValueRender);
		} else {
			setFieldValues(name, cloneValue, options, skipClone, skipStateEmit, skipValueRender);
		}
	}
	if (!isValueUnchanged && !skipStateEmit) {
		const watched = isWatched(name, _names);
		const emittedName = _state.mount || watched ? name : void 0;
		const fieldArrayItemNames = isFieldArray ? [] : getFieldArrayItemNames(_names.array, name);
		const values = skipClone
			? _formValues
			: _hasValuesSubscriber(emittedName) || fieldArrayItemNames.some(_hasValuesSubscriber)
				? cloneObject(_formValues)
				: void 0;
		_subjects.state.next({
			...(watched && _formState),
			name: emittedName,
			values,
		});
		for (const itemName of fieldArrayItemNames) {
			_subjects.state.next({
				name: itemName,
				values: values && cloneObject(_formValues),
			});
		}
	}
};
/** @line 2932 */
(n, u, a, f, c = !1, _) => {
	let m = h(s, n),
		p = d.array.has(n),
		g = f ? u : N(u),
		E = h(o, n),
		D = ue(E, g);
	if ((D || (_e(n), H(o, n, g)), p))
		((!_ || !ue(h(_, n), g)) && V.array.next({ name: n, values: f ? o : N(o) }),
			M("isDirty", "dirtyFields") &&
				a.shouldDirty &&
				(le(),
				(t.isDirty = ve(n, g)),
				c || V.state.next({ name: n, dirtyFields: t.dirtyFields, isDirty: t.isDirty })),
			a.shouldValidate && Me(n, { delayError: a.delayError }));
	else {
		let q = (Array.isArray(g) && !g.length) || re(g),
			L = !D && !c;
		!m || m._f || se(g) || q ? We(n, g, a, f, c, L) : yt(n, g, a, f, c, L);
	}
	if (!D && !c) {
		let q = Xe(n, d),
			L = l.mount || q ? n : void 0,
			te = p ? [] : mn(d.array, n),
			me = f ? o : G(L) || te.some(G) ? N(o) : void 0;
		V.state.next({ ...(q && t), name: L, values: me });
		for (let Le of te) V.state.next({ name: Le, values: me && N(o) });
	}
};
/** @line 2932 */
(e, t, s, n, o = !1, f) => {
	let d = U(a, e),
		c = u.array.has(e),
		y = n ? t : k(t),
		m = J(U(l, e), y);
	if ((m || (ep(e), H(l, e, y)), c))
		((f && J(U(f, e), y)) || M.array.next({ name: e, values: n ? l : k(l) }),
			j("isDirty", "dirtyFields") &&
				s.shouldDirty &&
				(em(),
				(r.isDirty = eF(e, y)),
				o || M.state.next({ name: e, dirtyFields: r.dirtyFields, isDirty: r.isDirty })),
			s.shouldValidate && eM(e, { delayError: s.delayError }));
	else {
		let t = (Array.isArray(y) && !y.length) || ef(y),
			r = !m && !o;
		!d || d._f || v(y) || t ? eE(e, y, s, n, o, r) : ej(e, y, s, n, o, r);
	}
	if (!m && !o) {
		let t = en(e, u),
			a = i.mount || t ? e : void 0,
			s = c
				? []
				: ((e, t) => {
						let r = t.split("."),
							a = [],
							s = r[0];
						for (let t = 1; t < r.length; s += "." + r[t++])
							!isNaN(+r[t]) && e.has(s) && a.push(`${s}.${r[t]}`);
						return a;
					})(u.array, e),
			o = n ? l : C(a) || s.some(C) ? k(l) : void 0;
		for (let e of (M.state.next({ ...(t && r), name: a, values: o }), s))
			M.state.next({ name: e, values: o && k(l) });
	}
};
/** @line 3003 */
(formValues, options = {}) => {
	const nextFormValues = isFunction(formValues) ? formValues(_formValues) : formValues;
	if (
		!deepEqual(_formValues, nextFormValues) ||
		options.shouldValidate ||
		options.shouldDirty ||
		options.shouldTouch
	) {
		const updatedFormValues = cloneObject(nextFormValues);
		const previousFormValues = _formValues;
		_formValues = {
			..._formValues,
			...updatedFormValues,
		};
		for (const fieldName of /* @__PURE__ */ new Set([..._names.mount, ..._names.array])) {
			if (has(updatedFormValues, fieldName)) {
				_setValue(
					fieldName,
					get(updatedFormValues, fieldName),
					options,
					true,
					true,
					previousFormValues,
				);
			}
		}
		if (options.shouldDirty && _isTracked("isDirty", "dirtyFields")) {
			for (const name of Object.keys(updatedFormValues)) {
				updateTouchAndDirty(name, _formValues[name], false, true);
			}
		}
		_subjects.state.next({
			..._formState,
			name: void 0,
			type: void 0,
			...(_valuesSubscribers.size ? { values: _formValues } : {}),
		});
		if (options.shouldValidate) {
			_setValid();
		}
	}
};
/** @line 3003 */
(n, u = {}) => {
	let a = ne(n) ? n(o) : n;
	if (!ue(o, a) || u.shouldValidate || u.shouldDirty || u.shouldTouch) {
		let f = N(a),
			c = o;
		o = { ...o, ...f };
		for (let _ of new Set([...d.mount, ...d.array])) Ue(f, _) && Qt(_, h(f, _), u, !0, !0, c);
		if (u.shouldDirty && M("isDirty", "dirtyFields"))
			for (let _ of Object.keys(f)) He(_, o[_], !1, !0);
		(V.state.next({ ...t, name: void 0, type: void 0, ...(S.size ? { values: o } : {}) }),
			u.shouldValidate && A());
	}
};
/** @line 3003 */
(e, t = {}) => {
	let a = P(e) ? e(l) : e;
	if (!J(l, a) || t.shouldValidate || t.shouldDirty || t.shouldTouch) {
		let e = k(a),
			s = l;
		for (let r of ((l = { ...l, ...e }), new Set([...u.mount, ...u.array])))
			eq(e, r) && eC(r, U(e, r), t, !0, !0, s);
		if (t.shouldDirty && j("isDirty", "dirtyFields"))
			for (let t of Object.keys(e)) eb(t, l[t], !1, !0);
		(M.state.next({ ...r, name: void 0, type: void 0, ...(d.size ? { values: l } : {}) }),
			t.shouldValidate && er());
	}
};
/** @line 3038 */
async (event) => {
	_state.mount = true;
	const target = event.target;
	let name = target.name;
	let isFieldValueUpdated = true;
	const field = get(_fields, name);
	const fieldInvalidationId = _fieldInvalidationId;
	const changeResetCallId = _resetCallId;
	const _updateIsFieldValueUpdated = (fieldValue) => {
		isFieldValueUpdated =
			!!get(_fields, name) &&
			!_isStale(name, fieldInvalidationId) &&
			deepEqual(fieldValue, get(_formValues, name, fieldValue));
	};
	if (field) {
		_state.keepIsValid = false;
		let error;
		let isValid;
		let shouldFlushError = false;
		const fieldValue = target.type ? getFieldValue(field._f) : getEventValue(event);
		const isBlurEvent = event.type === EVENTS.BLUR || event.type === EVENTS.FOCUS_OUT;
		const hasNoValidationEffect =
			!hasValidation(field._f) &&
			!_options.validate &&
			!_options.resolver &&
			!get(_formState.errors, name) &&
			!field._f.deps;
		const shouldSkipValidation =
			hasNoValidationEffect ||
			skipValidation(
				isBlurEvent,
				get(_formState.touchedFields, name),
				_formState.isSubmitted,
				_validationModeAfterSubmit,
				_validationModeBeforeSubmit,
			);
		const watched = isWatched(name, _names, isBlurEvent);
		!isBlurEvent && _bumpFieldArrayVersion(name);
		set(_formValues, name, cloneObject(fieldValue));
		if (isBlurEvent) {
			if (!target || !target.readOnly) {
				field._f.onBlur && field._f.onBlur(event);
				if (Object.prototype.hasOwnProperty.call(delayErrorCallbacks, name)) {
					shouldFlushError = true;
					delayErrorCallbacks[name](0);
				}
			}
		} else if (field._f.onChange) {
			field._f.onChange(event);
		}
		const fieldState = updateTouchAndDirty(name, fieldValue, isBlurEvent);
		const shouldRender = !isEmptyObject(fieldState) || watched;
		!isBlurEvent &&
			_subjects.state.next({
				name,
				type: event.type,
				...(_hasValuesSubscriber(name) ? { values: cloneObject(_formValues) } : {}),
			});
		if (shouldSkipValidation) {
			if ((!hasNoValidationEffect || !_formState.isValid) && _isTracked("isValid")) {
				if (_options.mode === "onBlur") {
					if (isBlurEvent) {
						_setValid();
					}
				} else if (!isBlurEvent) {
					_setValid();
				}
			}
			return shouldRender && _subjects.state.next({ name, ...(watched ? {} : fieldState) });
		}
		if (!_options.resolver && _options.validate) {
			await validateForm({
				name,
				eventType: event.type,
			});
			if (changeResetCallId !== _resetCallId) {
				return;
			}
		}
		!isBlurEvent && watched && _subjects.state.next({ ..._formState });
		if (_options.resolver) {
			const resetCallId = _resetCallId;
			const { errors } = await _runSchema([name]);
			if (resetCallId !== _resetCallId) {
				return;
			}
			_updateIsValidating(_namesNotStale([name], fieldInvalidationId));
			_updateIsFieldValueUpdated(fieldValue);
			if (!isFieldValueUpdated) {
				!isEmptyObject(fieldState) && _subjects.state.next(fieldState);
				return;
			}
			const previousErrorLookupResult = schemaErrorLookup(_formState.errors, _fields, name);
			const errorLookupResult = schemaErrorLookup(
				errors,
				_fields,
				previousErrorLookupResult.name || name,
			);
			error = errorLookupResult.error;
			name = errorLookupResult.name;
			isValid = isEmptyObject(errors);
		} else {
			const resetCallId = _resetCallId;
			const setValidCallId = ++_setValidCallId;
			_updateIsValidating([name], true);
			error = (
				await validateField(
					field,
					_names.disabled,
					_formValues,
					shouldDisplayAllAssociatedErrors,
					_options.shouldUseNativeValidation,
				)
			)[name];
			if (resetCallId !== _resetCallId) {
				return;
			}
			_updateIsValidating(_namesNotStale([name], fieldInvalidationId));
			_updateIsFieldValueUpdated(fieldValue);
			if (isFieldValueUpdated) {
				if (error) {
					isValid = false;
				} else if (_isTracked("isValid")) {
					isValid = await executeBuiltInValidation({
						fields: _fields,
						onlyCheckValid: true,
						name,
						eventType: event.type,
					});
					if (resetCallId !== _resetCallId) {
						return;
					}
					_updateIsFieldValueUpdated(fieldValue);
					if (setValidCallId !== _setValidCallId) {
						isValid = void 0;
					}
				}
			}
		}
		if (isFieldValueUpdated) {
			field._f.deps &&
				(!Array.isArray(field._f.deps) || field._f.deps.length > 0) &&
				trigger(field._f.deps);
			shouldRenderByError(name, isValid, error, fieldState);
			shouldFlushError &&
				Object.prototype.hasOwnProperty.call(delayErrorCallbacks, name) &&
				delayErrorCallbacks[name](0);
		}
	}
};
/** @line 3038 */
async (n) => {
	l.mount = !0;
	let u = n.target,
		a = u.name,
		f = !0,
		c = h(s, a),
		_ = oe,
		m = C,
		p = (g) => {
			f = !!h(s, a) && !x(a, _) && ue(g, h(o, a, g));
		};
	if (c) {
		l.keepIsValid = !1;
		let g,
			E,
			D = !1,
			q = u.type ? kr(c._f) : It(n),
			L = n.type === Ae.BLUR || n.type === Ae.FOCUS_OUT,
			te = !vn(c._f) && !r.validate && !r.resolver && !h(t.errors, a) && !c._f.deps,
			me = te || An(L, h(t.touchedFields, a), t.isSubmitted, K, P),
			Le = Xe(a, d, L);
		(!L && _e(a),
			H(o, a, N(q)),
			L
				? (!u || !u.readOnly) &&
					(c._f.onBlur && c._f.onBlur(n),
					Object.prototype.hasOwnProperty.call(y, a) && ((D = !0), y[a](0)))
				: c._f.onChange && c._f.onChange(n));
		let Pe = He(a, q, L),
			As = !re(Pe) || Le;
		if ((!L && V.state.next({ name: a, type: n.type, ...(G(a) ? { values: N(o) } : {}) }), me))
			return (
				(!te || !t.isValid) && M("isValid") && (r.mode === "onBlur" ? L && A() : L || A()),
				As && V.state.next({ name: a, ...(Le ? {} : Pe) })
			);
		if (!r.resolver && r.validate && (await ct({ name: a, eventType: n.type }), m !== C)) return;
		if ((!L && Le && V.state.next({ ...t }), r.resolver)) {
			let Ge = C,
				{ errors: Ke } = await Ie([a]);
			if (Ge !== C) return;
			if ((X($([a], _)), p(q), !f)) {
				!re(Pe) && V.state.next(Pe);
				return;
			}
			let Vs = Nr(t.errors, s, a),
				ur = Nr(Ke, s, Vs.name || a);
			((g = ur.error), (a = ur.name), (E = re(Ke)));
		} else {
			let Ge = C,
				Ke = ++k;
			if (
				(X([a], !0),
				(g = (await Lt(c, d.disabled, o, Q, r.shouldUseNativeValidation))[a]),
				Ge !== C)
			)
				return;
			if ((X($([a], _)), p(q), f)) {
				if (g) E = !1;
				else if (M("isValid")) {
					if (
						((E = await Se({ fields: s, onlyCheckValid: !0, name: a, eventType: n.type })),
						Ge !== C)
					)
						return;
					(p(q), Ke !== k && (E = void 0));
				}
			}
		}
		f &&
			(c._f.deps && (!Array.isArray(c._f.deps) || c._f.deps.length > 0) && Me(c._f.deps),
			os(a, E, g, Pe),
			D && Object.prototype.hasOwnProperty.call(y, a) && y[a](0));
	}
};
/** @line 3038 */
async (e) => {
	i.mount = !0;
	let s = e.target,
		n = s.name,
		f = !0,
		d = U(a, n),
		m = G,
		p = z,
		h = (e) => {
			f = !!U(a, n) && !es(n, m) && J(e, U(l, n, e));
		};
	if (d) {
		let E, O, D;
		i.keepIsValid = !1;
		let R = !1,
			T = s.type ? e2(d._f) : g(e),
			N = e.type === w || "focusout" === e.type,
			L =
				!(
					(D = d._f).mount &&
					(D.required ||
						(!$(D.required) && !1 !== D.required) ||
						!$(D.min) ||
						!$(D.max) ||
						!$(D.maxLength) ||
						!$(D.minLength) ||
						D.pattern ||
						D.validate)
				) &&
				!t.validate &&
				!t.resolver &&
				!U(r.errors, n) &&
				!d._f.deps,
			P =
				L ||
				((v = N),
				(_ = U(r.touchedFields, n)),
				(b = r.isSubmitted),
				(V = y),
				!(A = c).isOnAll &&
					(!b && A.isOnTouch
						? !(_ || v)
						: (b ? V.isOnBlur : A.isOnBlur)
							? !v
							: (b ? !V.isOnChange : !A.isOnChange) || v)),
			W = en(n, u, N);
		(N || ep(n),
			H(l, n, k(T)),
			N
				? (s && s.readOnly) ||
					(d._f.onBlur && d._f.onBlur(e),
					Object.prototype.hasOwnProperty.call(o, n) && ((R = !0), o[n](0)))
				: d._f.onChange && d._f.onChange(e));
		let q = eb(n, T, N),
			G = !ef(q) || W;
		if ((N || M.state.next({ name: n, type: e.type, ...(C(n) ? { values: k(l) } : {}) }), P))
			return (
				(!L || !r.isValid) && j("isValid") && ("onBlur" === t.mode ? N && er() : N || er()),
				G && M.state.next({ name: n, ...(W ? {} : q) })
			);
		if (!t.resolver && t.validate && (await eS({ name: n, eventType: e.type }), p !== z)) return;
		if ((!N && W && M.state.next({ ...r }), t.resolver)) {
			let e = z,
				{ errors: t } = await eg([n]);
			if (e !== z) return;
			if ((ey(el([n], m)), h(T), !f)) {
				ef(q) || M.state.next(q);
				return;
			}
			let s = e8(r.errors, a, n),
				l = e8(t, a, s.name || n);
			((E = l.error), (n = l.name), (O = ef(t)));
		} else {
			let r = z,
				s = ++B;
			if (
				(ey([n], !0),
				(E = (await eV(d, u.disabled, l, K, t.shouldUseNativeValidation))[n]),
				r !== z)
			)
				return;
			if ((ey(el([n], m)), h(T), f)) {
				if (E) O = !1;
				else if (j("isValid")) {
					if (
						((O = await ex({ fields: a, onlyCheckValid: !0, name: n, eventType: e.type })), r !== z)
					)
						return;
					(h(T), s !== B && (O = void 0));
				}
			}
		}
		if (f) {
			d._f.deps && (!Array.isArray(d._f.deps) || d._f.deps.length > 0) && eM(d._f.deps);
			var v,
				_,
				b,
				V,
				A,
				S = n,
				x = O,
				F = E;
			let e = U(r.errors, S),
				a = j("isValid") && I(x) && r.isValid !== x;
			if (
				(t.delayError && F
					? ((o[S] = Q(S, () => eh(S, F))), o[S](t.delayError))
					: (ee(S), F ? H(r.errors, S, F) : eD(r.errors, S), (r.errors = { ...r.errors })),
				(F ? !J(e, F, !0) : e) || !ef(q) || a)
			) {
				let e = { ...q, ...(a && I(x) ? { isValid: x } : {}), errors: r.errors, name: S };
				M.state.next(e);
			}
			R && Object.prototype.hasOwnProperty.call(o, n) && o[n](0);
		}
	}
};
/** @line 3046 */
(fieldValue) => {
	isFieldValueUpdated =
		!!get(_fields, name) &&
		!_isStale(name, fieldInvalidationId) &&
		deepEqual(fieldValue, get(_formValues, name, fieldValue));
};
/** @line 3185 */
async (name, options = {}) => {
	_state.keepIsValid = false;
	let isValid;
	let validationResult;
	const fieldNames = convertToArrayPayload(name);
	const resetCallId = _resetCallId;
	if (_options.resolver) {
		const errors = await executeSchemaAndUpdateState(isUndefined(name) ? name : fieldNames);
		isValid = isEmptyObject(errors);
		validationResult = name ? !fieldNames.some((name2) => get(errors, name2)) : isValid;
	} else if (name) {
		const fields = fieldNames.map((fieldName) => {
			const field = get(_fields, fieldName);
			return field && field._f ? { [fieldName]: field } : field;
		});
		const formValid =
			!_options.validate ||
			(await validateForm({
				name,
				eventType: EVENTS.TRIGGER,
			}));
		validationResult =
			(
				await Promise.all(
					fields.map((field) =>
						executeBuiltInValidation({
							fields: field,
							context: { valid: true, runRootValidation: true },
							eventType: EVENTS.TRIGGER,
						}),
					),
				)
			).every(Boolean) && formValid;
		!(!validationResult && !_formState.isValid) && _setValid();
	} else {
		validationResult = isValid = await executeBuiltInValidation({
			fields: _fields,
			name,
			eventType: EVENTS.TRIGGER,
		});
	}
	if (resetCallId !== _resetCallId) {
		return validationResult;
	}
	if (options.delayError && _options.delayError && isString(name)) {
		const error = get(_formState.errors, name);
		if (error) {
			unset(_formState.errors, name);
			delayErrorCallbacks[name] = debounce(name, () => updateErrors(name, error));
			delayErrorCallbacks[name](_options.delayError);
		} else {
			cancelDelayedError(name);
		}
	}
	if (options.shouldTouch) {
		const touchField = (fieldName) => {
			!_names.array.has(fieldName) && set(_formState.touchedFields, fieldName, true);
		};
		for (const fieldName of name ? fieldNames : _names.mount) {
			const field = get(_fields, fieldName);
			isObject(field) || Array.isArray(field)
				? iterateFieldsByAction(_fields, (_, key) => touchField(key), [fieldName])
				: touchField(fieldName);
		}
	}
	_formState.errors = { ..._formState.errors };
	_subjects.state.next({
		...(!isString(name) || (_isTracked("isValid") && isValid !== _formState.isValid)
			? {}
			: { name }),
		...(_options.resolver || !name ? { isValid } : {}),
		...(options.shouldTouch && _isTracked("touchedFields")
			? { touchedFields: _formState.touchedFields }
			: {}),
		errors: _formState.errors,
	});
	options.shouldFocus &&
		!validationResult &&
		iterateFieldsByAction(_fields, _focusInput, name ? fieldNames : _names.mount);
	return validationResult;
};
/** @line 3185 */
async (n, u = {}) => {
	l.keepIsValid = !1;
	let a,
		f,
		c = ye(n),
		_ = C;
	if (r.resolver) {
		let m = await us(O(n) ? n : c);
		((a = re(m)), (f = n ? !c.some((p) => h(m, p)) : a));
	} else if (n) {
		let m = c.map((g) => {
				let E = h(s, g);
				return E && E._f ? { [g]: E } : E;
			}),
			p = !r.validate || (await ct({ name: n, eventType: Ae.TRIGGER }));
		((f =
			(
				await Promise.all(
					m.map((g) =>
						Se({ fields: g, context: { valid: !0, runRootValidation: !0 }, eventType: Ae.TRIGGER }),
					),
				)
			).every(Boolean) && p),
			!(!f && !t.isValid) && A());
	} else f = a = await Se({ fields: s, name: n, eventType: Ae.TRIGGER });
	if (_ !== C) return f;
	if (u.delayError && r.delayError && ie(n)) {
		let m = h(t.errors, n);
		m ? (Z(t.errors, n), (y[n] = W(n, () => ge(n, m))), y[n](r.delayError)) : B(n);
	}
	if (u.shouldTouch) {
		let m = (p) => {
			!d.array.has(p) && H(t.touchedFields, p, !0);
		};
		for (let p of n ? c : d.mount) {
			let g = h(s, p);
			z(g) || Array.isArray(g) ? pe(s, (E, D) => m(D), [p]) : m(p);
		}
	}
	return (
		(t.errors = { ...t.errors }),
		V.state.next({
			...(!ie(n) || (M("isValid") && a !== t.isValid) ? {} : { name: n }),
			...(r.resolver || !n ? { isValid: a } : {}),
			...(u.shouldTouch && M("touchedFields") ? { touchedFields: t.touchedFields } : {}),
			errors: t.errors,
		}),
		u.shouldFocus && !f && pe(s, Zt, n ? c : d.mount),
		f
	);
};
/** @line 3185 */
async (e, s = {}) => {
	let l, n;
	i.keepIsValid = !1;
	let f = eA(e),
		d = z;
	if (t.resolver) {
		let t = await (async (e) => {
			let t = z,
				s = G,
				l = e ? e.filter((e) => U(a, e)) : [],
				{ errors: i } = await eg(e);
			if (t !== z) return i;
			if ((ey(el(e || [...u.mount], s)), e)) {
				for (let t of e) {
					if ((l.includes(t) && !U(a, t)) || es(t, s)) {
						eD(i, t);
						continue;
					}
					let e = U(i, t);
					et(t);
					let n = u.array.has(t) && b(e) && !Object.keys(e).some((e) => !Number.isNaN(Number(e))),
						o = U(a, t),
						f = b(o) && Object.keys(o).some((e) => "_f" !== e);
					n
						? eo(r.errors, { [t]: e }, t)
						: (e && (e.type || e.message)) || Array.isArray(e) || (b(e) && f)
							? H(r.errors, t, e)
							: eD(r.errors, t);
				}
				r.errors = { ...r.errors };
			} else {
				for (let e of (Object.keys(o).forEach(ee), u.mount))
					if (es(e, s)) {
						let t = U(r.errors, e);
						t ? H(i, e, t) : eD(i, e);
					}
				r.errors = i;
			}
			return i;
		})($(e) ? e : f);
		((l = ef(t)), (n = e ? !f.some((e) => U(t, e)) : l));
	} else if (e) {
		let s = f.map((e) => {
				let t = U(a, e);
				return t && t._f ? { [e]: t } : t;
			}),
			l = !t.validate || (await eS({ name: e, eventType: O }));
		((n =
			(
				await Promise.all(
					s.map((e) =>
						ex({ fields: e, context: { valid: !0, runRootValidation: !0 }, eventType: O }),
					),
				)
			).every(Boolean) && l) ||
			r.isValid) &&
			er();
	} else n = l = await ex({ fields: a, name: e, eventType: O });
	if (d !== z) return n;
	if (s.delayError && t.delayError && X(e)) {
		let a = U(r.errors, e);
		a ? (eD(r.errors, e), (o[e] = Q(e, () => eh(e, a))), o[e](t.delayError)) : ee(e);
	}
	if (s.shouldTouch) {
		let t = (e) => {
			u.array.has(e) || H(r.touchedFields, e, !0);
		};
		for (let r of e ? f : u.mount) {
			let e = U(a, r);
			b(e) || Array.isArray(e) ? eu(a, (e, r) => t(r), [r]) : t(r);
		}
	}
	return (
		(r.errors = { ...r.errors }),
		M.state.next({
			...(!X(e) || (j("isValid") && l !== r.isValid) ? {} : { name: e }),
			...(t.resolver || !e ? { isValid: l } : {}),
			...(s.shouldTouch && j("touchedFields") ? { touchedFields: r.touchedFields } : {}),
			errors: r.errors,
		}),
		s.shouldFocus && !n && eu(a, eN, e ? f : u.mount),
		n
	);
};
/** @line 3268 */
(fieldNames, config) => {
	const fieldsState = (config === null || config === void 0 ? void 0 : config.dirtyFields)
		? _formState.dirtyFields
		: (config === null || config === void 0 ? void 0 : config.touchedFields)
			? _formState.touchedFields
			: void 0;
	let values =
		isUndefined(fieldNames) && !fieldsState
			? { ...(_state.mount ? _formValues : _defaultValues) }
			: _state.mount
				? _formValues
				: _defaultValues;
	if (fieldsState) {
		values = extractFormValues(fieldsState, values);
	}
	return isUndefined(fieldNames)
		? values
		: isString(fieldNames)
			? get(values, fieldNames)
			: fieldNames.map((name) => get(values, name));
};
/** @line 3268 */
(n, u) => {
	let a = u?.dirtyFields ? t.dirtyFields : u?.touchedFields ? t.touchedFields : void 0,
		f = O(n) && !a ? { ...(l.mount ? o : i) } : l.mount ? o : i;
	return (a && (f = Jr(a, f)), O(n) ? f : ie(n) ? h(f, n) : n.map((c) => h(f, c)));
};
/** @line 3268 */
(e, t) => {
	let a = (null == t ? void 0 : t.dirtyFields)
			? r.dirtyFields
			: (null == t ? void 0 : t.touchedFields)
				? r.touchedFields
				: void 0,
		n = $(e) && !a ? { ...(i.mount ? l : s) } : i.mount ? l : s;
	return (
		a &&
			(n = (function e(t, r) {
				let a = Array.isArray(t) ? [] : {};
				for (let s in t)
					if (Object.prototype.hasOwnProperty.call(t, s)) {
						let l = t[s],
							i = r[s];
						l && (b(l) || Array.isArray(l)) && i ? (a[s] = e(l, i)) : t[s] && (a[s] = i);
					}
				return a;
			})(a, n)),
		$(e) ? n : X(e) ? U(n, e) : e.map((e) => U(n, e))
	);
};
/** @line 3288 */
(fieldNames) =>
	isUndefined(fieldNames)
		? { ..._formState.errors }
		: isString(fieldNames)
			? get(_formState.errors, fieldNames)
			: fieldNames.map((name) => get(_formState.errors, name));
/** @line 3293 */
(name, formState) => {
	const targetFormState = formState || _formState;
	const error = get(targetFormState.errors, name);
	return {
		invalid: !!error,
		isDirty: !!get(targetFormState.dirtyFields, name),
		error,
		isValidating: !!get(targetFormState.validatingFields, name),
		isTouched: !!get(targetFormState.touchedFields, name),
	};
};
/** @line 3293 */
(n, u) => {
	let a = u || t,
		f = h(a.errors, n);
	return {
		invalid: !!f,
		isDirty: !!h(a.dirtyFields, n),
		error: f,
		isValidating: !!h(a.validatingFields, n),
		isTouched: !!h(a.touchedFields, n),
	};
};
/** @line 3304 */
(fields, names) =>
	_options.shouldUseNativeValidation &&
	iterateFieldsByAction(
		fields,
		(ref, _, _f) =>
			(_f.refs || [ref]).forEach(
				(ref2) => isFunction(ref2.setCustomValidity) && ref2.setCustomValidity(""),
			),
		names,
	);
/** @line 3306 */
(name) => {
	const names = name ? convertToArrayPayload(name) : void 0;
	if (names) {
		names.forEach((inputName) => {
			cancelDelayedErrorTree(inputName);
			clearCustomValidity(_fields, [inputName]);
			unset(_formState.errors, inputName);
			_formState.errors = { ..._formState.errors };
			_subjects.state.next({
				name: inputName,
				errors: _formState.errors,
			});
		});
	} else {
		Object.keys(delayErrorCallbacks).forEach(cancelDelayedError);
		clearCustomValidity(_fields);
		_formState.errors = {};
		_subjects.state.next({
			errors: _formState.errors,
		});
	}
};
/** @line 3306 */
(n) => {
	let u = n ? ye(n) : void 0;
	u
		? u.forEach((a) => {
				(R(a),
					Ye(s, [a]),
					Z(t.errors, a),
					(t.errors = { ...t.errors }),
					V.state.next({ name: a, errors: t.errors }));
			})
		: (Object.keys(y).forEach(B), Ye(s), (t.errors = {}), V.state.next({ errors: t.errors }));
};
/** @line 3309 */
(inputName) => {
	cancelDelayedErrorTree(inputName);
	clearCustomValidity(_fields, [inputName]);
	unset(_formState.errors, inputName);
	_formState.errors = { ..._formState.errors };
	_subjects.state.next({
		name: inputName,
		errors: _formState.errors,
	});
};
/** @line 3309 */
(a) => {
	(R(a),
		Ye(s, [a]),
		Z(t.errors, a),
		(t.errors = { ...t.errors }),
		V.state.next({ name: a, errors: t.errors }));
};
/** @line 3329 */
(name, error, options) => {
	var _a;
	cancelDelayedErrorTree(name);
	const field = get(_fields, name, { _f: {} });
	const ref = field._f && field._f.ref;
	const currentError = get(_formState.errors, name) || {};
	const { ref: currentRef, message, type, types, ...restOfErrorTree } = currentError;
	set(_formState.errors, name, {
		...restOfErrorTree,
		...error,
		ref,
	});
	_formState.errors = { ..._formState.errors };
	_subjects.state.next({
		name,
		errors: _formState.errors,
		isValid: false,
	});
	if (options && options.shouldFocus) {
		const fieldRef = ((_a = field._f) === null || _a === void 0 ? void 0 : _a.refs)
			? field._f.refs.find((ref2) => !ref2.disabled) || field._f.refs[0]
			: ref;
		fieldRef && fieldRef.focus && fieldRef.focus();
	}
};
/** @line 3329 */
(n, u, a) => {
	var f;
	R(n);
	let c = h(s, n, { _f: {} }),
		_ = c._f && c._f.ref,
		m = h(t.errors, n) || {},
		{ ref: p, message: g, type: E, types: D, ...q } = m;
	if (
		(H(t.errors, n, { ...q, ...u, ref: _ }),
		(t.errors = { ...t.errors }),
		V.state.next({ name: n, errors: t.errors, isValid: !1 }),
		a && a.shouldFocus)
	) {
		let L =
			!((f = c._f) === null || f === void 0) && f.refs
				? c._f.refs.find((te) => !te.disabled) || c._f.refs[0]
				: _;
		L && L.focus && L.focus();
	}
};
/** @line 3329 */
(e, t, s) => {
	var l;
	et(e);
	let i = U(a, e, { _f: {} }),
		n = i._f && i._f.ref,
		{ ref: u, message: o, type: f, types: d, ...c } = U(r.errors, e) || {};
	if (
		(H(r.errors, e, { ...c, ...t, ref: n }),
		(r.errors = { ...r.errors }),
		M.state.next({ name: e, errors: r.errors, isValid: !1 }),
		s && s.shouldFocus)
	) {
		let e = (null == (l = i._f) ? void 0 : l.refs)
			? i._f.refs.find((e) => !e.disabled) || i._f.refs[0]
			: n;
		e && e.focus && e.focus();
	}
};
/** @line 3354 */
(name, defaultValue) => {
	if (isFunction(name)) {
		const valuesSubscriber = {};
		_valuesSubscribers.add(valuesSubscriber);
		const { unsubscribe } = _subjects.state.subscribe({
			next: (payload) =>
				"values" in payload && name(payload.values || _getWatch(void 0, defaultValue), payload),
		});
		return {
			unsubscribe: () => {
				_valuesSubscribers.delete(valuesSubscriber);
				unsubscribe();
			},
		};
	}
	return _getWatch(name, defaultValue, true);
};
/** @line 3354 */
(n, u) => {
	if (ne(n)) {
		let a = {};
		S.add(a);
		let { unsubscribe: f } = V.state.subscribe({
			next: (c) => "values" in c && n(c.values || dt(void 0, u), c),
		});
		return {
			unsubscribe: () => {
				(S.delete(a), f());
			},
		};
	}
	return dt(n, u, !0);
};
/** @line 3371 */
(props2) => {
	const valuesSubscriber = { name: props2.name, exact: props2.exact };
	props2.formState && props2.formState.values && _valuesSubscribers.add(valuesSubscriber);
	const { unsubscribe } = _subjects.state.subscribe({
		next: (formState) => {
			if (
				shouldSubscribeByName(props2.name, formState.name, props2.exact) &&
				shouldRenderFormState(formState, props2.formState || _proxyFormState)
			) {
				const values = formState.values || { ..._formValues };
				props2.callback({
					..._formState,
					...formState,
					validatingFields: _formState.validatingFields,
					isValidating: _formState.isValidating,
					values,
					defaultValues: _defaultValues,
				});
			}
		},
	});
	return () => {
		_valuesSubscribers.delete(valuesSubscriber);
		unsubscribe();
	};
};
/** @line 3371 */
(n) => {
	let u = { name: n.name, exact: n.exact };
	n.formState && n.formState.values && S.add(u);
	let { unsubscribe: a } = V.state.subscribe({
		next: (f) => {
			if (Lr(n.name, f.name, n.exact) && es(f, n.formState || j)) {
				let c = f.values || { ...o };
				n.callback({
					...t,
					...f,
					validatingFields: t.validatingFields,
					isValidating: t.isValidating,
					values: c,
					defaultValues: i,
				});
			}
		},
	});
	return () => {
		(S.delete(u), a());
	};
};
/** @line 3377 */
(formState) => {
	if (
		shouldSubscribeByName(props2.name, formState.name, props2.exact) &&
		shouldRenderFormState(formState, props2.formState || _proxyFormState)
	) {
		const values = formState.values || { ..._formValues };
		props2.callback({
			..._formState,
			...formState,
			validatingFields: _formState.validatingFields,
			isValidating: _formState.isValidating,
			values,
			defaultValues: _defaultValues,
		});
	}
};
/** @line 3397 */
(props2) => {
	_state.mount = true;
	const trackedKeys = Object.keys(props2.formState || {}).filter(
		(key) => props2.formState && props2.formState[key],
	);
	for (const key of trackedKeys) {
		_proxySubscribeFormState[key] = (_proxySubscribeFormState[key] || 0) + 1;
	}
	const unsubscribe = _subscribe({
		...props2,
		formState: {
			...defaultProxyFormState,
			...props2.formState,
		},
	});
	return () => {
		for (const key of trackedKeys.splice(0)) {
			_proxySubscribeFormState[key]--;
		}
		unsubscribe();
	};
};
/** @line 3397 */
(n) => {
	l.mount = !0;
	let u = Object.keys(n.formState || {}).filter((f) => n.formState && n.formState[f]);
	for (let f of u) U[f] = (U[f] || 0) + 1;
	let a = tr({ ...n, formState: { ...Y, ...n.formState } });
	return () => {
		for (let f of u.splice(0)) U[f]--;
		a();
	};
};
/** @line 3418 */
(name, options = {}) => {
	const requestedNames = name ? convertToArrayPayload(name) : [..._names.mount];
	const fieldNames = new Set(requestedNames);
	if (name) {
		for (const fieldName of _names.mount) {
			if (requestedNames.some((parent) => fieldName.startsWith(`${parent}.`))) {
				fieldNames.add(fieldName);
			}
		}
	}
	if (!options.keepIsValidating) {
		_updateValidatingFields(fieldNames);
	}
	if (fieldNames.size) {
		const callId = ++_fieldInvalidationId;
		for (const fieldName of fieldNames) {
			_fieldInvalidationIds[fieldName] = callId;
		}
	}
	for (const fieldName of fieldNames) {
		_names.mount.delete(fieldName);
		_names.array.delete(fieldName);
		_names.disabled.delete(fieldName);
		unset(_fields, fieldName);
		!options.keepValue && unset(_formValues, fieldName);
		if (!options.keepError) {
			cancelDelayedErrorTree(fieldName);
			unset(_formState.errors, fieldName);
		}
		!options.keepDirty && unset(_formState.dirtyFields, fieldName);
		!options.keepTouched && unset(_formState.touchedFields, fieldName);
		!_options.shouldUnregister && !options.keepDefaultValue && unset(_defaultValues, fieldName);
	}
	if (!options.keepError) {
		_formState.errors = { ..._formState.errors };
	}
	_subjects.state.next({
		..._formState,
		...(options.keepDirty ? {} : { isDirty: _getDirty() }),
		...(options.keepIsValidating
			? {}
			: { isValidating: !isEmptyObject(_formState.validatingFields) }),
		...(_valuesSubscribers.size ? { values: cloneObject(_formValues) } : {}),
	});
	!options.keepIsValid && _setValid();
};
/** @line 3418 */
(n, u = {}) => {
	let a = n ? ye(n) : [...d.mount],
		f = new Set(a);
	if (n) for (let c of d.mount) a.some((_) => c.startsWith(`${_}.`)) && f.add(c);
	if ((u.keepIsValidating || F(f), f.size)) {
		let c = ++oe;
		for (let _ of f) ae[_] = c;
	}
	for (let c of f)
		(d.mount.delete(c),
			d.array.delete(c),
			d.disabled.delete(c),
			Z(s, c),
			!u.keepValue && Z(o, c),
			u.keepError || (R(c), Z(t.errors, c)),
			!u.keepDirty && Z(t.dirtyFields, c),
			!u.keepTouched && Z(t.touchedFields, c),
			!r.shouldUnregister && !u.keepDefaultValue && Z(i, c));
	(u.keepError || (t.errors = { ...t.errors }),
		V.state.next({
			...t,
			...(u.keepDirty ? {} : { isDirty: ve() }),
			...(u.keepIsValidating ? {} : { isValidating: !re(t.validatingFields) }),
			...(S.size ? { values: N(o) } : {}),
		}),
		!u.keepIsValid && A());
};
/** @line 3418 */
(e, i = {}) => {
	let n = e ? eA(e) : [...u.mount],
		o = new Set(n);
	if (e) for (let e of u.mount) n.some((t) => e.startsWith(`${t}.`)) && o.add(e);
	if ((i.keepIsValidating || ea(o), o.size)) {
		let e = ++G;
		for (let t of o) Y[t] = e;
	}
	for (let e of o)
		(u.mount.delete(e),
			u.array.delete(e),
			u.disabled.delete(e),
			eD(a, e),
			i.keepValue || eD(l, e),
			i.keepError || (et(e), eD(r.errors, e)),
			i.keepDirty || eD(r.dirtyFields, e),
			i.keepTouched || eD(r.touchedFields, e),
			t.shouldUnregister || i.keepDefaultValue || eD(s, e));
	(i.keepError || (r.errors = { ...r.errors }),
		M.state.next({
			...r,
			...(i.keepDirty ? {} : { isDirty: eF() }),
			...(i.keepIsValidating ? {} : { isValidating: !ef(r.validatingFields) }),
			...(d.size ? { values: k(l) } : {}),
		}),
		i.keepIsValid || er());
};
/** @line 3468 */
({ disabled, name }) => {
	if ((isBoolean(disabled) && _state.mount) || !!disabled || _names.disabled.has(name)) {
		const wasDisabled = _names.disabled.has(name);
		const isDisabled = !!disabled;
		const disabledStateChanged = wasDisabled !== isDisabled;
		disabled ? _names.disabled.add(name) : _names.disabled.delete(name);
		disabledStateChanged && _state.mount && !_state.action && _setValid();
	}
};
/** @line 3468 */
({ disabled: n, name: u }) => {
	if ((ce(n) && l.mount) || n || d.disabled.has(u)) {
		let c = d.disabled.has(u) !== !!n;
		(n ? d.disabled.add(u) : d.disabled.delete(u), c && l.mount && !l.action && A());
	}
};
/** @line 3468 */
({ disabled: e, name: t }) => {
	if ((I(e) && i.mount) || e || u.disabled.has(t)) {
		let r = u.disabled.has(t),
			a = !!e;
		(e ? u.disabled.add(t) : u.disabled.delete(t), r !== a && i.mount && !i.action && er());
	}
};
/** @line 3479 */
(name, options = {}) => {
	let field = get(_fields, name);
	const disabledIsDefined = isBoolean(options.disabled) || isBoolean(_options.disabled);
	const shouldRevalidateRemount =
		!_names.registerName.has(name) && field && field._f && !field._f.mount;
	set(_fields, name, {
		...(field || {}),
		_f: {
			...(field && field._f ? field._f : { ref: { name } }),
			name,
			mount: true,
			...options,
		},
	});
	_names.mount.add(name);
	if (field && field._f) {
		const nextField = get(_fields, name);
		for (const rule of REGISTER_VALIDATION_RULES) {
			if (!(rule in options)) {
				delete nextField._f[rule];
			}
		}
		if (shouldRevalidateRemount) {
			nextField._f.ref = { name };
			delete nextField._f.refs;
		}
	}
	_setDisabledField({
		disabled: isBoolean(options.disabled) ? options.disabled : _options.disabled,
		name,
	});
	if (!field || shouldRevalidateRemount) {
		updateValidAndValue(name, true, options.value);
	}
	return {
		...(disabledIsDefined ? { disabled: options.disabled || _options.disabled } : {}),
		...(_options.progressive
			? {
					required: !!getRuleValue(options.required),
					min: getRuleValue(options.min),
					max: getRuleValue(options.max),
					minLength: getRuleValue(options.minLength),
					maxLength: getRuleValue(options.maxLength),
					pattern: getRuleValue(options.pattern),
				}
			: {}),
		name,
		onChange,
		onBlur: onChange,
		ref: (ref) => {
			if (ref) {
				_names.registerName.add(name);
				register(name, options);
				_names.registerName.delete(name);
				field = get(_fields, name);
				const fieldRef = isUndefined(ref.value)
					? ref.querySelectorAll
						? ref.querySelectorAll("input,select,textarea")[0] || ref
						: ref
					: ref;
				const radioOrCheckbox = isRadioOrCheckbox(fieldRef);
				const refs = field._f.refs || [];
				if (
					radioOrCheckbox ? refs.find((option) => option === fieldRef) : fieldRef === field._f.ref
				) {
					return;
				}
				const newField = {
					...field._f,
				};
				if (radioOrCheckbox) {
					newField.refs = [
						...refs.filter(live),
						fieldRef,
						...(Array.isArray(get(_defaultValues, name)) ? [{}] : []),
					];
					newField.ref = { type: fieldRef.type, name };
				} else {
					newField.ref = fieldRef;
					delete newField.refs;
				}
				set(_fields, name, {
					_f: newField,
				});
				updateValidAndValue(name, false, void 0, fieldRef);
			} else {
				field = get(_fields, name, {});
				if (field._f) {
					field._f.mount = false;
				}
				(_options.shouldUnregister || options.shouldUnregister) &&
					!(isNameInFieldArray(_names.array, name) && _state.action) &&
					_names.unMount.add(name);
			}
		},
	};
};
/** @line 3479 */
(n, u = {}) => {
	let a = h(s, n),
		f = ce(u.disabled) || ce(r.disabled),
		c = !d.registerName.has(n) && a && a._f && !a._f.mount;
	if (
		(H(s, n, {
			...(a || {}),
			_f: { ...(a && a._f ? a._f : { ref: { name: n } }), name: n, mount: !0, ...u },
		}),
		d.mount.add(n),
		a && a._f)
	) {
		let _ = h(s, n);
		for (let m of Gs) m in u || delete _._f[m];
		c && ((_._f.ref = { name: n }), delete _._f.refs);
	}
	return (
		rr({ disabled: ce(u.disabled) ? u.disabled : r.disabled, name: n }),
		(!a || c) && Jt(n, !0, u.value),
		{
			...(f ? { disabled: u.disabled || r.disabled } : {}),
			...(r.progressive
				? {
						required: !!Re(u.required),
						min: Re(u.min),
						max: Re(u.max),
						minLength: Re(u.minLength),
						maxLength: Re(u.maxLength),
						pattern: Re(u.pattern),
					}
				: {}),
			name: n,
			onChange: Xt,
			onBlur: Xt,
			ref: (_) => {
				if (_) {
					(d.registerName.add(n), mt(n, u), d.registerName.delete(n), (a = h(s, n)));
					let m =
							(O(_.value) &&
								_.querySelectorAll &&
								_.querySelectorAll("input,select,textarea")[0]) ||
							_,
						p = yn(m),
						g = a._f.refs || [];
					if (p ? g.find((D) => D === m) : m === a._f.ref) return;
					let E = { ...a._f };
					(p
						? ((E.refs = [...g.filter(kt), m, ...(Array.isArray(h(i, n)) ? [{}] : [])]),
							(E.ref = { type: m.type, name: n }))
						: ((E.ref = m), delete E.refs),
						H(s, n, { _f: E }),
						Jt(n, !1, void 0, m));
				} else
					((a = h(s, n, {})),
						a._f && (a._f.mount = !1),
						(r.shouldUnregister || u.shouldUnregister) &&
							!(Ur(d.array, n) && l.action) &&
							d.unMount.add(n));
			},
		}
	);
};
/** @line 3479 */
(e, r = {}) => {
	let l = U(a, e),
		n = I(r.disabled) || I(t.disabled),
		o = !u.registerName.has(e) && l && l._f && !l._f.mount;
	if (
		(H(a, e, {
			...(l || {}),
			_f: { ...(l && l._f ? l._f : { ref: { name: e } }), name: e, mount: !0, ...r },
		}),
		u.mount.add(e),
		l && l._f)
	) {
		let t = U(a, e);
		for (let e of R) e in r || delete t._f[e];
		o && ((t._f.ref = { name: e }), delete t._f.refs);
	}
	return (
		eW({ disabled: I(r.disabled) ? r.disabled : t.disabled, name: e }),
		(!l || o) && e_(e, !0, r.value),
		{
			...(n ? { disabled: r.disabled || t.disabled } : {}),
			...(t.progressive
				? {
						required: !!e3(r.required),
						min: e3(r.min),
						max: e3(r.max),
						minLength: e3(r.minLength),
						maxLength: e3(r.maxLength),
						pattern: e3(r.pattern),
					}
				: {}),
			name: e,
			onChange: eT,
			onBlur: eT,
			ref: (n) => {
				if (n) {
					(u.registerName.add(e), eK(e, r), u.registerName.delete(e), (l = U(a, e)));
					let t =
							($(n.value) &&
								n.querySelectorAll &&
								n.querySelectorAll("input,select,textarea")[0]) ||
							n,
						i = ec(t) || m(t),
						o = l._f.refs || [];
					if (i ? o.find((e) => e === t) : t === l._f.ref) return;
					let f = { ...l._f };
					(i
						? ((f.refs = [...o.filter(eJ), t, ...(Array.isArray(U(s, e)) ? [{}] : [])]),
							(f.ref = { type: t.type, name: e }))
						: ((f.ref = t), delete f.refs),
						H(a, e, { _f: f }),
						e_(e, !1, void 0, t));
				} else
					((l = U(a, e, {}))._f && (l._f.mount = !1),
						(t.shouldUnregister || r.shouldUnregister) &&
							!(S(u.array, e) && i.action) &&
							u.unMount.add(e));
			},
		}
	);
};
/** @line 3531 */
(ref) => {
	if (ref) {
		_names.registerName.add(name);
		register(name, options);
		_names.registerName.delete(name);
		field = get(_fields, name);
		const fieldRef = isUndefined(ref.value)
			? ref.querySelectorAll
				? ref.querySelectorAll("input,select,textarea")[0] || ref
				: ref
			: ref;
		const radioOrCheckbox = isRadioOrCheckbox(fieldRef);
		const refs = field._f.refs || [];
		if (radioOrCheckbox ? refs.find((option) => option === fieldRef) : fieldRef === field._f.ref) {
			return;
		}
		const newField = {
			...field._f,
		};
		if (radioOrCheckbox) {
			newField.refs = [
				...refs.filter(live),
				fieldRef,
				...(Array.isArray(get(_defaultValues, name)) ? [{}] : []),
			];
			newField.ref = { type: fieldRef.type, name };
		} else {
			newField.ref = fieldRef;
			delete newField.refs;
		}
		set(_fields, name, {
			_f: newField,
		});
		updateValidAndValue(name, false, void 0, fieldRef);
	} else {
		field = get(_fields, name, {});
		if (field._f) {
			field._f.mount = false;
		}
		(_options.shouldUnregister || options.shouldUnregister) &&
			!(isNameInFieldArray(_names.array, name) && _state.action) &&
			_names.unMount.add(name);
	}
};
/** @line 3531 */
(_) => {
	if (_) {
		(d.registerName.add(n), mt(n, u), d.registerName.delete(n), (a = h(s, n)));
		let m =
				(O(_.value) && _.querySelectorAll && _.querySelectorAll("input,select,textarea")[0]) || _,
			p = yn(m),
			g = a._f.refs || [];
		if (p ? g.find((D) => D === m) : m === a._f.ref) return;
		let E = { ...a._f };
		(p
			? ((E.refs = [...g.filter(kt), m, ...(Array.isArray(h(i, n)) ? [{}] : [])]),
				(E.ref = { type: m.type, name: n }))
			: ((E.ref = m), delete E.refs),
			H(s, n, { _f: E }),
			Jt(n, !1, void 0, m));
	} else
		((a = h(s, n, {})),
			a._f && (a._f.mount = !1),
			(r.shouldUnregister || u.shouldUnregister) &&
				!(Ur(d.array, n) && l.action) &&
				d.unMount.add(n));
};
/** @line 3531 */
(n) => {
	if (n) {
		(u.registerName.add(e), eK(e, r), u.registerName.delete(e), (l = U(a, e)));
		let t =
				($(n.value) && n.querySelectorAll && n.querySelectorAll("input,select,textarea")[0]) || n,
			i = ec(t) || m(t),
			o = l._f.refs || [];
		if (i ? o.find((e) => e === t) : t === l._f.ref) return;
		let f = { ...l._f };
		(i
			? ((f.refs = [...o.filter(eJ), t, ...(Array.isArray(U(s, e)) ? [{}] : [])]),
				(f.ref = { type: t.type, name: e }))
			: ((f.ref = t), delete f.refs),
			H(a, e, { _f: f }),
			e_(e, !1, void 0, t));
	} else
		((l = U(a, e, {}))._f && (l._f.mount = !1),
			(t.shouldUnregister || r.shouldUnregister) &&
				!(S(u.array, e) && i.action) &&
				u.unMount.add(e));
};
/** @line 3586 */
(disabled) => {
	if (isBoolean(disabled)) {
		_subjects.state.next({ disabled });
		iterateFieldsByAction(
			_fields,
			(ref, _, _f) => {
				ref.disabled = _f.disabled || disabled;
				if (Array.isArray(_f.refs)) {
					_f.refs.forEach((inputRef) => {
						inputRef.disabled = _f.disabled || disabled;
					});
				}
			},
			0,
		);
	}
};
/** @line 3586 */
(n) => {
	ce(n) &&
		(V.state.next({ disabled: n }),
		pe(
			s,
			(u, a, f) => {
				((u.disabled = f.disabled || n),
					Array.isArray(f.refs) &&
						f.refs.forEach((c) => {
							c.disabled = f.disabled || n;
						}));
			},
			0,
		));
};
/** @line 3589 */
(ref, _, _f) => {
	ref.disabled = _f.disabled || disabled;
	if (Array.isArray(_f.refs)) {
		_f.refs.forEach((inputRef) => {
			inputRef.disabled = _f.disabled || disabled;
		});
	}
};
/** @line 3589 */
(u, a, f) => {
	((u.disabled = f.disabled || n),
		Array.isArray(f.refs) &&
			f.refs.forEach((c) => {
				c.disabled = f.disabled || n;
			}));
};
/** @line 3599 */
(onValid, onInvalid) => async (e) => {
	let result = void 0;
	let onValidError = void 0;
	let onValidFailed = false;
	if (e) {
		e.preventDefault && e.preventDefault();
		e.persist && e.persist();
	}
	let fieldValues = cloneObject(_formValues);
	_subjects.state.next({
		isSubmitting: true,
	});
	const resetCallId = _resetCallId;
	const onSubmitError = (error) => {
		if (resetCallId === _resetCallId) {
			_subjects.state.next({ isSubmitting: false });
		}
		throw error;
	};
	if (_options.resolver) {
		let validationResult;
		try {
			validationResult = await _runSchema();
		} catch (error) {
			onSubmitError(error);
		}
		const { errors, values } = validationResult;
		if (resetCallId !== _resetCallId) {
			return;
		}
		_updateIsValidating();
		Object.keys(delayErrorCallbacks).forEach(cancelDelayedError);
		_formState.errors = errors;
		fieldValues = cloneObject(values);
	} else {
		try {
			await executeBuiltInValidation({
				fields: _fields,
				eventType: EVENTS.SUBMIT,
			});
		} catch (error) {
			onSubmitError(error);
		}
		if (resetCallId !== _resetCallId) {
			return;
		}
		unset(_formState.errors, ROOT_ERROR_TYPE);
		_formState.errors = { ..._formState.errors };
	}
	if (_names.disabled.size && (isObject(fieldValues) || Array.isArray(fieldValues))) {
		for (const name of _names.disabled) {
			unset(fieldValues, name);
		}
	}
	if (isEmptyObject(_formState.errors)) {
		_subjects.state.next({
			errors: {},
		});
		try {
			result = await onValid(fieldValues, e);
		} catch (error) {
			onValidFailed = true;
			onValidError = error;
		}
	} else {
		if (onInvalid) {
			try {
				await onInvalid({ ..._formState.errors }, e);
			} catch (error) {
				onSubmitError(error);
			}
		}
		if (resetCallId === _resetCallId) {
			_focusError();
			setTimeout(_focusError);
		}
	}
	if (resetCallId === _resetCallId) {
		_subjects.state.next({
			isSubmitted: true,
			isSubmitting: false,
			isSubmitSuccessful: isEmptyObject(_formState.errors) && !onValidFailed,
			submitCount: _formState.submitCount + 1,
			errors: _formState.errors,
		});
	}
	if (onValidFailed) {
		throw onValidError;
	}
	return result;
};
/** @line 3599 */
(n, u) => async (a) => {
	let f,
		c,
		_ = !1;
	a && (a.preventDefault && a.preventDefault(), a.persist && a.persist());
	let m = N(o);
	V.state.next({ isSubmitting: !0 });
	let p = C,
		g = (E) => {
			throw (p === C && V.state.next({ isSubmitting: !1 }), E);
		};
	if (r.resolver) {
		let E;
		try {
			E = await Ie();
		} catch (L) {
			g(L);
		}
		let { errors: D, values: q } = E;
		if (p !== C) return;
		(X(), Object.keys(y).forEach(B), (t.errors = D), (m = N(q)));
	} else {
		try {
			await Se({ fields: s, eventType: Ae.SUBMIT });
		} catch (E) {
			g(E);
		}
		if (p !== C) return;
		(Z(t.errors, $e), (t.errors = { ...t.errors }));
	}
	if (d.disabled.size && (z(m) || Array.isArray(m))) for (let E of d.disabled) Z(m, E);
	if (re(t.errors)) {
		V.state.next({ errors: {} });
		try {
			f = await n(m, a);
		} catch (E) {
			((_ = !0), (c = E));
		}
	} else {
		if (u)
			try {
				await u({ ...t.errors }, a);
			} catch (E) {
				g(E);
			}
		p === C && (ht(), setTimeout(ht));
	}
	if (
		(p === C &&
			V.state.next({
				isSubmitted: !0,
				isSubmitting: !1,
				isSubmitSuccessful: re(t.errors) && !_,
				submitCount: t.submitCount + 1,
				errors: t.errors,
			}),
		_)
	)
		throw c;
	return f;
};
/** @line 3599 */
(e, s) => async (i) => {
	let n,
		f,
		d = !1;
	i && (i.preventDefault && i.preventDefault(), i.persist && i.persist());
	let c = k(l);
	M.state.next({ isSubmitting: !0 });
	let y = z,
		m = (e) => {
			throw (y === z && M.state.next({ isSubmitting: !1 }), e);
		};
	if (t.resolver) {
		let e;
		try {
			e = await eg();
		} catch (e) {
			m(e);
		}
		let { errors: t, values: a } = e;
		if (y !== z) return;
		(ey(), Object.keys(o).forEach(ee), (r.errors = t), (c = k(a)));
	} else {
		try {
			await ex({ fields: a, eventType: E });
		} catch (e) {
			m(e);
		}
		if (y !== z) return;
		(eD(r.errors, N), (r.errors = { ...r.errors }));
	}
	if (u.disabled.size && (b(c) || Array.isArray(c))) for (let e of u.disabled) eD(c, e);
	if (ef(r.errors)) {
		M.state.next({ errors: {} });
		try {
			n = await e(c, i);
		} catch (e) {
			((d = !0), (f = e));
		}
	} else {
		if (s)
			try {
				await s({ ...r.errors }, i);
			} catch (e) {
				m(e);
			}
		y === z && (eQ(), setTimeout(eQ));
	}
	if (
		(y === z &&
			M.state.next({
				isSubmitted: !0,
				isSubmitting: !1,
				isSubmitSuccessful: ef(r.errors) && !d,
				submitCount: r.submitCount + 1,
				errors: r.errors,
			}),
		d)
	)
		throw f;
	return n;
};
/** @line 3599 */
async (e) => {
	let result = void 0;
	let onValidError = void 0;
	let onValidFailed = false;
	if (e) {
		e.preventDefault && e.preventDefault();
		e.persist && e.persist();
	}
	let fieldValues = cloneObject(_formValues);
	_subjects.state.next({
		isSubmitting: true,
	});
	const resetCallId = _resetCallId;
	const onSubmitError = (error) => {
		if (resetCallId === _resetCallId) {
			_subjects.state.next({ isSubmitting: false });
		}
		throw error;
	};
	if (_options.resolver) {
		let validationResult;
		try {
			validationResult = await _runSchema();
		} catch (error) {
			onSubmitError(error);
		}
		const { errors, values } = validationResult;
		if (resetCallId !== _resetCallId) {
			return;
		}
		_updateIsValidating();
		Object.keys(delayErrorCallbacks).forEach(cancelDelayedError);
		_formState.errors = errors;
		fieldValues = cloneObject(values);
	} else {
		try {
			await executeBuiltInValidation({
				fields: _fields,
				eventType: EVENTS.SUBMIT,
			});
		} catch (error) {
			onSubmitError(error);
		}
		if (resetCallId !== _resetCallId) {
			return;
		}
		unset(_formState.errors, ROOT_ERROR_TYPE);
		_formState.errors = { ..._formState.errors };
	}
	if (_names.disabled.size && (isObject(fieldValues) || Array.isArray(fieldValues))) {
		for (const name of _names.disabled) {
			unset(fieldValues, name);
		}
	}
	if (isEmptyObject(_formState.errors)) {
		_subjects.state.next({
			errors: {},
		});
		try {
			result = await onValid(fieldValues, e);
		} catch (error) {
			onValidFailed = true;
			onValidError = error;
		}
	} else {
		if (onInvalid) {
			try {
				await onInvalid({ ..._formState.errors }, e);
			} catch (error) {
				onSubmitError(error);
			}
		}
		if (resetCallId === _resetCallId) {
			_focusError();
			setTimeout(_focusError);
		}
	}
	if (resetCallId === _resetCallId) {
		_subjects.state.next({
			isSubmitted: true,
			isSubmitting: false,
			isSubmitSuccessful: isEmptyObject(_formState.errors) && !onValidFailed,
			submitCount: _formState.submitCount + 1,
			errors: _formState.errors,
		});
	}
	if (onValidFailed) {
		throw onValidError;
	}
	return result;
};
/** @line 3599 */
async (a) => {
	let f,
		c,
		_ = !1;
	a && (a.preventDefault && a.preventDefault(), a.persist && a.persist());
	let m = N(o);
	V.state.next({ isSubmitting: !0 });
	let p = C,
		g = (E) => {
			throw (p === C && V.state.next({ isSubmitting: !1 }), E);
		};
	if (r.resolver) {
		let E;
		try {
			E = await Ie();
		} catch (L) {
			g(L);
		}
		let { errors: D, values: q } = E;
		if (p !== C) return;
		(X(), Object.keys(y).forEach(B), (t.errors = D), (m = N(q)));
	} else {
		try {
			await Se({ fields: s, eventType: Ae.SUBMIT });
		} catch (E) {
			g(E);
		}
		if (p !== C) return;
		(Z(t.errors, $e), (t.errors = { ...t.errors }));
	}
	if (d.disabled.size && (z(m) || Array.isArray(m))) for (let E of d.disabled) Z(m, E);
	if (re(t.errors)) {
		V.state.next({ errors: {} });
		try {
			f = await n(m, a);
		} catch (E) {
			((_ = !0), (c = E));
		}
	} else {
		if (u)
			try {
				await u({ ...t.errors }, a);
			} catch (E) {
				g(E);
			}
		p === C && (ht(), setTimeout(ht));
	}
	if (
		(p === C &&
			V.state.next({
				isSubmitted: !0,
				isSubmitting: !1,
				isSubmitSuccessful: re(t.errors) && !_,
				submitCount: t.submitCount + 1,
				errors: t.errors,
			}),
		_)
	)
		throw c;
	return f;
};
/** @line 3599 */
async (i) => {
	let n,
		f,
		d = !1;
	i && (i.preventDefault && i.preventDefault(), i.persist && i.persist());
	let c = k(l);
	M.state.next({ isSubmitting: !0 });
	let y = z,
		m = (e) => {
			throw (y === z && M.state.next({ isSubmitting: !1 }), e);
		};
	if (t.resolver) {
		let e;
		try {
			e = await eg();
		} catch (e) {
			m(e);
		}
		let { errors: t, values: a } = e;
		if (y !== z) return;
		(ey(), Object.keys(o).forEach(ee), (r.errors = t), (c = k(a)));
	} else {
		try {
			await ex({ fields: a, eventType: E });
		} catch (e) {
			m(e);
		}
		if (y !== z) return;
		(eD(r.errors, N), (r.errors = { ...r.errors }));
	}
	if (u.disabled.size && (b(c) || Array.isArray(c))) for (let e of u.disabled) eD(c, e);
	if (ef(r.errors)) {
		M.state.next({ errors: {} });
		try {
			n = await e(c, i);
		} catch (e) {
			((d = !0), (f = e));
		}
	} else {
		if (s)
			try {
				await s({ ...r.errors }, i);
			} catch (e) {
				m(e);
			}
		y === z && (eQ(), setTimeout(eQ));
	}
	if (
		(y === z &&
			M.state.next({
				isSubmitted: !0,
				isSubmitting: !1,
				isSubmitSuccessful: ef(r.errors) && !d,
				submitCount: r.submitCount + 1,
				errors: r.errors,
			}),
		d)
	)
		throw f;
	return n;
};
/** @line 3697 */
(name, options = {}) => {
	if (get(_fields, name)) {
		const callId = ++_fieldInvalidationId;
		_fieldInvalidationIds[name] = callId;
		for (const fieldName of _names.mount) {
			if (fieldName.startsWith(`${name}.`)) {
				_fieldInvalidationIds[fieldName] = callId;
			}
		}
		_updateValidatingFields([name]);
		if (isUndefined(options.defaultValue)) {
			setValue(name, cloneObject(get(_defaultValues, name)));
		} else {
			setValue(name, options.defaultValue);
			_defaultValues = cloneObject(_defaultValues);
			set(_defaultValues, name, cloneObject(options.defaultValue));
		}
		if (!options.keepTouched) {
			unset(_formState.touchedFields, name);
		}
		if (!options.keepDirty) {
			unset(_formState.dirtyFields, name);
			_formState.isDirty = !isUndefined(options.defaultValue)
				? _getDirty(name, cloneObject(get(_defaultValues, name)))
				: _getDirty();
		}
		if (!options.keepError) {
			cancelDelayedErrorTree(name);
			clearCustomValidity(_fields, [name]);
			unset(_formState.errors, name);
			_formState.errors = { ..._formState.errors };
			_setValid();
		}
		_subjects.state.next({
			..._formState,
			isValidating: !isEmptyObject(_formState.validatingFields),
		});
	}
};
/** @line 3697 */
(n, u = {}) => {
	if (h(s, n)) {
		let a = ++oe;
		ae[n] = a;
		for (let f of d.mount) f.startsWith(`${n}.`) && (ae[f] = a);
		(F([n]),
			O(u.defaultValue)
				? Ne(n, N(h(i, n)))
				: (Ne(n, u.defaultValue), (i = N(i)), H(i, n, N(u.defaultValue))),
			u.keepTouched || Z(t.touchedFields, n),
			u.keepDirty ||
				(Z(t.dirtyFields, n), (t.isDirty = O(u.defaultValue) ? ve() : ve(n, N(h(i, n))))),
			u.keepError || (R(n), Ye(s, [n]), Z(t.errors, n), (t.errors = { ...t.errors }), A()),
			V.state.next({ ...t, isValidating: !re(t.validatingFields) }));
	}
};
/** @line 3697 */
(e, t = {}) => {
	if (U(a, e)) {
		let l = ++G;
		for (let t of ((Y[e] = l), u.mount)) t.startsWith(`${e}.`) && (Y[t] = l);
		(ea([e]),
			$(t.defaultValue)
				? eR(e, k(U(s, e)))
				: (eR(e, t.defaultValue), H((s = k(s)), e, k(t.defaultValue))),
			t.keepTouched || eD(r.touchedFields, e),
			t.keepDirty ||
				(eD(r.dirtyFields, e), (r.isDirty = $(t.defaultValue) ? eF() : eF(e, k(U(s, e))))),
			t.keepError || (et(e), e$(a, [e]), eD(r.errors, e), (r.errors = { ...r.errors }), er()),
			M.state.next({ ...r, isValidating: !ef(r.validatingFields) }));
	}
};
/** @line 3737 */
(formValues, keepStateOptions = {}) => {
	_resetCallId++;
	const updatedValues = formValues ? cloneObject(formValues) : _defaultValues;
	const cloneUpdatedValues = cloneObject(updatedValues);
	const isEmptyResetValues = isEmptyObject(formValues);
	const values = cloneUpdatedValues;
	const fieldRefs = _fields;
	const fieldArrayNames = _names.array;
	Object.keys(delayErrorCallbacks).forEach(cancelDelayedError);
	if (!keepStateOptions.keepDefaultValues) {
		_defaultValues = updatedValues;
	}
	if (!keepStateOptions.keepValues) {
		if (keepStateOptions.keepDirtyValues) {
			const fieldsToCheck = /* @__PURE__ */ new Set([
				..._names.mount,
				...collectDirtyFieldNames(
					getDirtyFields(_defaultValues, _formValues, void 0, fieldRefs, fieldArrayNames),
					_formState.dirtyFields,
				),
			]);
			for (const fieldName of fieldsToCheck) {
				const isDirty = get(_formState.dirtyFields, fieldName);
				const existingValue = get(_formValues, fieldName);
				if (
					fieldArrayNames.has(fieldName) &&
					Array.isArray(existingValue) &&
					existingValue.length
				) {
					continue;
				}
				const newValue = get(values, fieldName);
				if (isDirty && (!isUndefined(existingValue) || has(_formValues, fieldName))) {
					set(values, fieldName, existingValue);
				} else if (!isDirty && (!isUndefined(newValue) || has(values, fieldName))) {
					setValue(fieldName, newValue);
				}
			}
		} else {
			if (isWeb && isUndefined(formValues)) {
				for (const name of _names.mount) {
					const field = get(_fields, name);
					if (field && field._f) {
						const fieldReference = Array.isArray(field._f.refs) ? field._f.refs[0] : field._f.ref;
						if (isHTMLElement(fieldReference)) {
							const form = fieldReference.closest("form");
							if (form) {
								if (isFunction(form.reset)) {
									form.reset();
								} else {
									HTMLFormElement.prototype.reset.call(form);
								}
								break;
							}
						}
					}
				}
			}
			if (keepStateOptions.keepFieldsRef) {
				for (const fieldName of _names.mount) {
					setValue(fieldName, get(values, fieldName));
				}
			} else {
				_fields = {};
			}
		}
		if (_options.shouldUnregister) {
			_formValues = keepStateOptions.keepDefaultValues ? cloneObject(values) : {};
			if (keepStateOptions.keepFieldsRef || keepStateOptions.keepDirtyValues) {
				for (const fieldName of _names.mount) {
					set(_formValues, fieldName, get(values, fieldName));
				}
			}
		} else {
			_formValues = cloneObject(values);
		}
		_subjects.array.next({
			values: { ...values },
		});
		_subjects.state.next({
			name: void 0,
			type: void 0,
			values: { ...values },
		});
	}
	const keepFieldRegistrations =
		keepStateOptions.keepValues ||
		keepStateOptions.keepDirtyValues ||
		keepStateOptions.keepFieldsRef;
	_names = {
		mount: keepFieldRegistrations ? _names.mount : /* @__PURE__ */ new Set(),
		unMount: /* @__PURE__ */ new Set(),
		array: keepFieldRegistrations ? _names.array : /* @__PURE__ */ new Set(),
		registerName: /* @__PURE__ */ new Set(),
		disabled: keepFieldRegistrations
			? new Set([..._names.disabled].filter((name) => get(_fields, name)))
			: /* @__PURE__ */ new Set(),
		watch: /* @__PURE__ */ new Set(),
		watchAll: false,
		focus: "",
	};
	_state.mount =
		!_proxyFormState.isValid ||
		!!keepStateOptions.keepIsValid ||
		!!keepStateOptions.keepValues ||
		!!keepStateOptions.keepDirtyValues ||
		(!_options.shouldUnregister && !isEmptyObject(values));
	_state.watch = !!_options.shouldUnregister;
	_state.keepIsValid = !!keepStateOptions.keepIsValid;
	_state.action = false;
	_state.actionArrayLengths.clear();
	_dirtyFieldsStale = false;
	if (!keepStateOptions.keepErrors) {
		clearCustomValidity(fieldRefs);
		_formState.errors = {};
	}
	_subjects.state.next({
		submitCount: keepStateOptions.keepSubmitCount ? _formState.submitCount : 0,
		isDirty: isEmptyResetValues
			? false
			: keepStateOptions.keepDirty
				? _formState.isDirty
				: keepStateOptions.keepValues
					? _getDirty()
					: !!(
							keepStateOptions.keepDefaultValues &&
							formValues &&
							!deepEqual(formValues, _defaultValues)
						),
		isSubmitted: keepStateOptions.keepIsSubmitted ? _formState.isSubmitted : false,
		dirtyFields: isEmptyResetValues
			? {}
			: keepStateOptions.keepDirtyValues
				? keepStateOptions.keepDefaultValues && _formValues
					? getDirtyFields(_defaultValues, _formValues, void 0, fieldRefs, fieldArrayNames)
					: _formState.dirtyFields
				: keepStateOptions.keepDefaultValues && formValues
					? getDirtyFields(_defaultValues, formValues, void 0, fieldRefs, fieldArrayNames)
					: keepStateOptions.keepDirty
						? _formState.dirtyFields
						: keepStateOptions.keepValues
							? getDirtyFields(_defaultValues, _formValues, void 0, fieldRefs, fieldArrayNames)
							: {},
		touchedFields: keepStateOptions.keepTouched ? _formState.touchedFields : {},
		...(!keepStateOptions.keepIsValidating &&
		(_formState.isValidating || !isEmptyObject(_formState.validatingFields))
			? { validatingFields: {}, isValidating: false }
			: null),
		errors: keepStateOptions.keepErrors ? _formState.errors : {},
		isSubmitSuccessful: keepStateOptions.keepIsSubmitSuccessful
			? _formState.isSubmitSuccessful
			: false,
		isSubmitting: false,
		defaultValues: _defaultValues,
	});
};
/** @line 3737 */
(n, u = {}) => {
	C++;
	let a = n ? N(n) : i,
		f = N(a),
		c = re(n),
		_ = f,
		m = s,
		p = d.array;
	if ((Object.keys(y).forEach(B), u.keepDefaultValues || (i = a), !u.keepValues)) {
		if (u.keepDirtyValues) {
			let E = new Set([...d.mount, ...Qr(Ve(i, o, void 0, m, p), t.dirtyFields)]);
			for (let D of E) {
				let q = h(t.dirtyFields, D),
					L = h(o, D);
				if (p.has(D) && Array.isArray(L) && L.length) continue;
				let te = h(_, D);
				q && (!O(L) || Ue(o, D)) ? H(_, D, L) : !q && (!O(te) || Ue(_, D)) && Ne(D, te);
			}
		} else {
			if (jt && O(n))
				for (let E of d.mount) {
					let D = h(s, E);
					if (D && D._f) {
						let q = Array.isArray(D._f.refs) ? D._f.refs[0] : D._f.ref;
						if (tt(q)) {
							let L = q.closest("form");
							if (L) {
								ne(L.reset) ? L.reset() : HTMLFormElement.prototype.reset.call(L);
								break;
							}
						}
					}
				}
			if (u.keepFieldsRef) for (let E of d.mount) Ne(E, h(_, E));
			else s = {};
		}
		if (r.shouldUnregister) {
			if (((o = u.keepDefaultValues ? N(_) : {}), u.keepFieldsRef || u.keepDirtyValues))
				for (let E of d.mount) H(o, E, h(_, E));
		} else o = N(_);
		(V.array.next({ values: { ..._ } }),
			V.state.next({ name: void 0, type: void 0, values: { ..._ } }));
	}
	let g = u.keepValues || u.keepDirtyValues || u.keepFieldsRef;
	((d = {
		mount: g ? d.mount : new Set(),
		unMount: new Set(),
		array: g ? d.array : new Set(),
		registerName: new Set(),
		disabled: g ? new Set([...d.disabled].filter((E) => h(s, E))) : new Set(),
		watch: new Set(),
		watchAll: !1,
		focus: "",
	}),
		(l.mount =
			!j.isValid ||
			!!u.keepIsValid ||
			!!u.keepValues ||
			!!u.keepDirtyValues ||
			(!r.shouldUnregister && !re(_))),
		(l.watch = !!r.shouldUnregister),
		(l.keepIsValid = !!u.keepIsValid),
		(l.action = !1),
		l.actionArrayLengths.clear(),
		(b = !1),
		u.keepErrors || (Ye(m), (t.errors = {})),
		V.state.next({
			submitCount: u.keepSubmitCount ? t.submitCount : 0,
			isDirty: c
				? !1
				: u.keepDirty
					? t.isDirty
					: u.keepValues
						? ve()
						: !!(u.keepDefaultValues && n && !ue(n, i)),
			isSubmitted: u.keepIsSubmitted ? t.isSubmitted : !1,
			dirtyFields: c
				? {}
				: u.keepDirtyValues
					? u.keepDefaultValues && o
						? Ve(i, o, void 0, m, p)
						: t.dirtyFields
					: u.keepDefaultValues && n
						? Ve(i, n, void 0, m, p)
						: u.keepDirty
							? t.dirtyFields
							: u.keepValues
								? Ve(i, o, void 0, m, p)
								: {},
			touchedFields: u.keepTouched ? t.touchedFields : {},
			...(!u.keepIsValidating && (t.isValidating || !re(t.validatingFields))
				? { validatingFields: {}, isValidating: !1 }
				: null),
			errors: u.keepErrors ? t.errors : {},
			isSubmitSuccessful: u.keepIsSubmitSuccessful ? t.isSubmitSuccessful : !1,
			isSubmitting: !1,
			defaultValues: i,
		}));
};
/** @line 3737 */
(e, f = {}) => {
	z++;
	let d = e ? k(e) : s,
		c = k(d),
		y = ef(e),
		m = a,
		p = u.array;
	if ((Object.keys(o).forEach(ee), f.keepDefaultValues || (s = d), !f.keepValues)) {
		if (f.keepDirtyValues)
			for (let e of new Set([
				...u.mount,
				...(function e(t, r, a = "", s = []) {
					for (let l in t) {
						let i = a ? `${a}.${l}` : l,
							n = t[l];
						eY(n) && eY(U(r, i)) ? e(n, r, i, s) : n && s.push(i);
					}
					return s;
				})(e0(s, l, void 0, m, p), r.dirtyFields),
			])) {
				let t = U(r.dirtyFields, e),
					a = U(l, e);
				if (p.has(e) && Array.isArray(a) && a.length) continue;
				let s = U(c, e);
				t && (!$(a) || eq(l, e)) ? H(c, e, a) : !t && (!$(s) || eq(c, e)) && eR(e, s);
			}
		else {
			if (F && $(e))
				for (let e of u.mount) {
					let t = U(a, e);
					if (t && t._f) {
						let e = Array.isArray(t._f.refs) ? t._f.refs[0] : t._f.ref;
						if (ed(e)) {
							let t = e.closest("form");
							if (t) {
								P(t.reset) ? t.reset() : HTMLFormElement.prototype.reset.call(t);
								break;
							}
						}
					}
				}
			if (f.keepFieldsRef) for (let e of u.mount) eR(e, U(c, e));
			else a = {};
		}
		if (t.shouldUnregister) {
			if (((l = f.keepDefaultValues ? k(c) : {}), f.keepFieldsRef || f.keepDirtyValues))
				for (let e of u.mount) H(l, e, U(c, e));
		} else l = k(c);
		(M.array.next({ values: { ...c } }),
			M.state.next({ name: void 0, type: void 0, values: { ...c } }));
	}
	let h = f.keepValues || f.keepDirtyValues || f.keepFieldsRef;
	((u = {
		mount: h ? u.mount : new Set(),
		unMount: new Set(),
		array: h ? u.array : new Set(),
		registerName: new Set(),
		disabled: h ? new Set([...u.disabled].filter((e) => U(a, e))) : new Set(),
		watch: new Set(),
		watchAll: !1,
		focus: "",
	}),
		(i.mount =
			!V.isValid ||
			!!f.keepIsValid ||
			!!f.keepValues ||
			!!f.keepDirtyValues ||
			(!t.shouldUnregister && !ef(c))),
		(i.watch = !!t.shouldUnregister),
		(i.keepIsValid = !!f.keepIsValid),
		(i.action = !1),
		i.actionArrayLengths.clear(),
		(n = !1),
		f.keepErrors || (e$(m), (r.errors = {})),
		M.state.next({
			submitCount: f.keepSubmitCount ? r.submitCount : 0,
			isDirty:
				!y &&
				(f.keepDirty ? r.isDirty : f.keepValues ? eF() : !!(f.keepDefaultValues && e && !J(e, s))),
			isSubmitted: !!f.keepIsSubmitted && r.isSubmitted,
			dirtyFields: y
				? {}
				: f.keepDirtyValues
					? f.keepDefaultValues && l
						? e0(s, l, void 0, m, p)
						: r.dirtyFields
					: f.keepDefaultValues && e
						? e0(s, e, void 0, m, p)
						: f.keepDirty
							? r.dirtyFields
							: f.keepValues
								? e0(s, l, void 0, m, p)
								: {},
			touchedFields: f.keepTouched ? r.touchedFields : {},
			...(!f.keepIsValidating && (r.isValidating || !ef(r.validatingFields))
				? { validatingFields: {}, isValidating: !1 }
				: null),
			errors: f.keepErrors ? r.errors : {},
			isSubmitSuccessful: !!f.keepIsSubmitSuccessful && r.isSubmitSuccessful,
			isSubmitting: !1,
			defaultValues: s,
		}));
};
/** @line 3907 */
(name, options = {}) => {
	const field = get(_fields, name);
	const fieldReference = field && field._f;
	if (fieldReference) {
		const fieldRef = fieldReference.refs
			? fieldReference.refs.find((ref) => !ref.disabled) || fieldReference.refs[0]
			: fieldReference.ref;
		if (fieldRef.focus) {
			setTimeout(() => {
				fieldRef.focus();
				options.shouldSelect && isFunction(fieldRef.select) && fieldRef.select();
			});
		}
	}
};
/** @line 3907 */
(n, u = {}) => {
	let a = h(s, n),
		f = a && a._f;
	if (f) {
		let c = f.refs ? f.refs.find((_) => !_.disabled) || f.refs[0] : f.ref;
		c.focus &&
			setTimeout(() => {
				(c.focus(), u.shouldSelect && ne(c.select) && c.select());
			});
	}
};
/** @line 3925 */
(updatedFormState) => {
	const { name, type, values, ...formState } = updatedFormState;
	if (Object.keys(formState).length) {
		_formState = {
			..._formState,
			...formState,
		};
	}
};
/** @line 3940 */
() =>
	isFunction(_options.defaultValues) &&
	_options.defaultValues().then((values) => {
		reset(values, _options.resetOptions);
		_subjects.state.next({
			isLoading: false,
		});
	});
/** @line 3940 */
() =>
	ne(r.defaultValues) &&
	r.defaultValues().then((n) => {
		(ir(n, r.resetOptions), V.state.next({ isLoading: !1 }));
	});
/** @line 3947 */
(values, options = {}) => {
	_defaultValues = cloneObject(values);
	if (!options.keepDirty) {
		const newDirtyFields = getDirtyFields(
			_defaultValues,
			_formValues,
			void 0,
			_fields,
			_names.array,
		);
		_formState.dirtyFields = newDirtyFields;
		_formState.isDirty = !isEmptyObject(newDirtyFields);
	}
	if (!options.keepIsValid) {
		_setValid();
	}
	_subjects.state.next({
		..._formState,
		defaultValues: _defaultValues,
	});
};
/** @line 3947 */
(n, u = {}) => {
	if (((i = N(n)), !u.keepDirty)) {
		let a = Ve(i, o, void 0, s, d.array);
		((t.dirtyFields = a), (t.isDirty = !re(a)));
	}
	(u.keepIsValid || A(), V.state.next({ ...t, defaultValues: i }));
};
/** @line 4013 */
({
	method(value) {
		_options = {
			..._options,
			...value,
		};
		_validationModeBeforeSubmit = getValidationModes(_options.mode);
		_validationModeAfterSubmit = getValidationModes(_options.reValidateMode);
		shouldDisplayAllAssociatedErrors = _options.criteriaMode === VALIDATION_MODE.all;
	},
});
/** @line 4013 */
({
	method(n) {
		((r = { ...r, ...n }),
			(P = Oe(r.mode)),
			(K = Oe(r.reValidateMode)),
			(Q = r.criteriaMode === he.all));
	},
});
/** @line 4076 */
(function useForm(props = {}) {
	const _formControl = import_react.default.useRef(void 0);
	const _values = import_react.default.useRef(void 0);
	const _formControlProp = import_react.default.useRef(props.formControl);
	const _previousProps = import_react.default.useRef(props);
	const _hadDisabled = import_react.default.useRef(false);
	const _hadValidate = import_react.default.useRef(!!props.validate);
	const _hadErrors = import_react.default.useRef(!!props.errors);
	const _isMounted = import_react.default.useRef(false);
	if (
		!_formControl.current ||
		(props.formControl && _formControlProp.current !== props.formControl)
	) {
		_formControlProp.current = props.formControl;
		_previousProps.current = props;
		_hadDisabled.current = false;
		if (props.formControl) {
			_formControl.current = {
				...props.formControl,
				formState: {},
			};
			if (props.defaultValues && !isFunction(props.defaultValues)) {
				props.formControl.reset(props.defaultValues, props.resetOptions);
			}
		} else {
			const { formControl, ...rest } = createFormControl(props);
			_formControl.current = {
				...rest,
				formState: {},
			};
		}
	}
	const control = _formControl.current.control;
	const [formState, updateFormState] = import_react.default.useState(() => {
		if (props.formControl) {
			return {
				...control._formState,
				isReady: false,
				errors: props.errors || control._formState.errors,
				disabled: isBoolean(props.disabled) ? props.disabled : control._formState.disabled,
				defaultValues:
					control._formState.isLoading && isEmptyObject(control._defaultValues)
						? void 0
						: control._defaultValues,
			};
		}
		return {
			...cloneObject(DEFAULT_FORM_STATE),
			isLoading: isFunction(props.defaultValues),
			errors: props.errors || {},
			disabled: props.disabled || false,
			defaultValues: isFunction(props.defaultValues) ? void 0 : props.defaultValues,
		};
	});
	const removedOptions = {};
	for (const key in RESET_OPTIONS) {
		if (key in _previousProps.current && !(key in props)) {
			removedOptions[key] = RESET_OPTIONS[key];
		}
	}
	if (_hadDisabled.current && !props.disabled) {
		removedOptions.disabled = false;
	}
	control._options = {
		...removedOptions,
		...props,
	};
	_previousProps.current = props;
	const getCurrentFormState = () => ({
		...control._formState,
		defaultValues: control._defaultValues,
	});
	const { resyncIfNeeded, snapshot } = useResyncOnReconnect(getCurrentFormState, cloneFormState);
	useIsomorphicLayoutEffect(() => {
		resyncIfNeeded(true, getCurrentFormState, updateFormState);
		const { unsubscribe } = control._subjects.state.subscribe({
			next: (formState2) =>
				shouldRenderFormState(formState2, control._proxyFormState, true) &&
				updateFormState({
					...control._formState,
					defaultValues: control._defaultValues,
				}),
		});
		updateFormState((data) => ({
			...data,
			isReady: true,
		}));
		control._formState.isReady = true;
		control._subjects.state.next({ isReady: true });
		return () => {
			unsubscribe();
			snapshot(true, getCurrentFormState);
		};
	}, [control, resyncIfNeeded, snapshot]);
	import_react.default.useEffect(() => {
		control._disableForm(_hadDisabled.current && !props.disabled ? false : props.disabled);
		_hadDisabled.current = !!props.disabled;
	}, [control, props.disabled]);
	import_react.default.useEffect(() => {
		if (props.mode) {
			control._options.mode = props.mode;
		}
		if (props.reValidateMode) {
			control._options.reValidateMode = props.reValidateMode;
		}
	}, [control, props.mode, props.reValidateMode]);
	import_react.default.useEffect(() => {
		if (props.errors) {
			control._setErrors(props.errors);
			control._focusError();
		} else if (_hadErrors.current) {
			control._setErrors({});
		}
		_hadErrors.current = !!props.errors;
	}, [control, props.errors]);
	import_react.default.useEffect(() => {
		if (_hadValidate.current && !props.validate) {
			_formControl.current && _formControl.current.clearErrors(FORM_ERROR_TYPE);
		}
		_hadValidate.current = !!props.validate;
	}, [props.validate]);
	import_react.default.useEffect(() => {
		props.shouldUnregister &&
			control._subjects.state.next({
				values: control._getWatch(),
			});
	}, [control, props.shouldUnregister]);
	import_react.default.useEffect(() => {
		if (control._proxyFormState.isDirty) {
			const isDirty = control._getDirty();
			if (isDirty !== formState.isDirty) {
				control._subjects.state.next({
					isDirty,
				});
			}
		}
	}, [control, formState.isDirty]);
	import_react.default.useEffect(() => {
		if (props.values && !deepEqual(props.values, _values.current)) {
			control._reset(props.values, {
				keepFieldsRef: true,
				...control._options.resetOptions,
			});
			if (!(control._options.resetOptions && control._options.resetOptions.keepIsValid)) {
				control._setValid();
			}
			_values.current = props.values;
			updateFormState((state) => ({ ...state }));
		} else {
			control._resetDefaultValues();
		}
	}, [control, props.values]);
	import_react.default.useEffect(() => {
		if (!control._state.mount || (!_isMounted.current && !props.values)) {
			control._setValid();
			control._state.mount = true;
		}
		_isMounted.current = true;
		if (control._state.watch) {
			control._state.watch = false;
			control._subjects.state.next({
				...control._formState,
				values: { ...control._formValues },
			});
		}
		control._removeUnmounted();
	});
	_formControl.current.formState = import_react.default.useMemo(
		() => getProxyFormState(formState, control),
		[control, formState],
	);
	return _formControl.current;
});
/** @line 4076 */
(function En(e = {}) {
	let r = v.default.useRef(void 0),
		t = v.default.useRef(void 0),
		s = v.default.useRef(e.formControl),
		i = v.default.useRef(e),
		o = v.default.useRef(!1),
		l = v.default.useRef(!!e.validate),
		b = v.default.useRef(!!e.errors),
		d = v.default.useRef(!1);
	if (!r.current || (e.formControl && s.current !== e.formControl))
		if (((s.current = e.formControl), (i.current = e), (o.current = !1), e.formControl))
			((r.current = { ...e.formControl, formState: {} }),
				e.defaultValues &&
					!ne(e.defaultValues) &&
					e.formControl.reset(e.defaultValues, e.resetOptions));
		else {
			let { formControl: U, ...M } = rs(e);
			r.current = { ...M, formState: {} };
		}
	let y = r.current.control,
		[T, S] = v.default.useState(() =>
			e.formControl
				? {
						...y._formState,
						isReady: !1,
						errors: e.errors || y._formState.errors,
						disabled: ce(e.disabled) ? e.disabled : y._formState.disabled,
						defaultValues:
							y._formState.isLoading && re(y._defaultValues) ? void 0 : y._defaultValues,
					}
				: {
						...N(ts),
						isLoading: ne(e.defaultValues),
						errors: e.errors || {},
						disabled: e.disabled || !1,
						defaultValues: ne(e.defaultValues) ? void 0 : e.defaultValues,
					},
		),
		P = {};
	for (let U in Pr) U in i.current && !(U in e) && (P[U] = Pr[U]);
	(o.current && !e.disabled && (P.disabled = !1), (y._options = { ...P, ...e }), (i.current = e));
	let K = () => ({ ...y._formState, defaultValues: y._defaultValues }),
		{ resyncIfNeeded: Y, snapshot: j } = ut(K, jr);
	return (
		ot(() => {
			Y(!0, K, S);
			let { unsubscribe: U } = y._subjects.state.subscribe({
				next: (M) =>
					es(M, y._proxyFormState, !0) && S({ ...y._formState, defaultValues: y._defaultValues }),
			});
			return (
				S((M) => ({ ...M, isReady: !0 })),
				(y._formState.isReady = !0),
				y._subjects.state.next({ isReady: !0 }),
				() => {
					(U(), j(!0, K));
				}
			);
		}, [y, Y, j]),
		v.default.useEffect(() => {
			(y._disableForm(o.current && !e.disabled ? !1 : e.disabled), (o.current = !!e.disabled));
		}, [y, e.disabled]),
		v.default.useEffect(() => {
			(e.mode && (y._options.mode = e.mode),
				e.reValidateMode && (y._options.reValidateMode = e.reValidateMode));
		}, [y, e.mode, e.reValidateMode]),
		v.default.useEffect(() => {
			(e.errors ? (y._setErrors(e.errors), y._focusError()) : b.current && y._setErrors({}),
				(b.current = !!e.errors));
		}, [y, e.errors]),
		v.default.useEffect(() => {
			(l.current && !e.validate && r.current && r.current.clearErrors(Te),
				(l.current = !!e.validate));
		}, [e.validate]),
		v.default.useEffect(() => {
			e.shouldUnregister && y._subjects.state.next({ values: y._getWatch() });
		}, [y, e.shouldUnregister]),
		v.default.useEffect(() => {
			if (y._proxyFormState.isDirty) {
				let U = y._getDirty();
				U !== T.isDirty && y._subjects.state.next({ isDirty: U });
			}
		}, [y, T.isDirty]),
		v.default.useEffect(() => {
			e.values && !ue(e.values, t.current)
				? (y._reset(e.values, { keepFieldsRef: !0, ...y._options.resetOptions }),
					(y._options.resetOptions && y._options.resetOptions.keepIsValid) || y._setValid(),
					(t.current = e.values),
					S((U) => ({ ...U })))
				: y._resetDefaultValues();
		}, [y, e.values]),
		v.default.useEffect(() => {
			((!y._state.mount || (!d.current && !e.values)) && (y._setValid(), (y._state.mount = !0)),
				(d.current = !0),
				y._state.watch &&
					((y._state.watch = !1),
					y._subjects.state.next({ ...y._formState, values: { ...y._formValues } })),
				y._removeUnmounted());
		}),
		(r.current.formState = v.default.useMemo(() => $r(T, y), [y, T])),
		r.current
	);
});
/** @line 4076 */
(function ts(e = {}) {
	let t = y.default.useRef(void 0),
		r = y.default.useRef(void 0),
		a = y.default.useRef(e.formControl),
		s = y.default.useRef(e),
		l = y.default.useRef(!1),
		i = y.default.useRef(!!e.validate),
		n = y.default.useRef(!!e.errors),
		u = y.default.useRef(!1);
	if (!t.current || (e.formControl && a.current !== e.formControl))
		if (((a.current = e.formControl), (s.current = e), (l.current = !1), e.formControl))
			((t.current = { ...e.formControl, formState: {} }),
				e.defaultValues &&
					!P(e.defaultValues) &&
					e.formControl.reset(e.defaultValues, e.resetOptions));
		else {
			let { formControl: r, ...a } = tr(e);
			t.current = { ...a, formState: {} };
		}
	let o = t.current.control,
		[f, d] = y.default.useState(() =>
			e.formControl
				? {
						...o._formState,
						isReady: !1,
						errors: e.errors || o._formState.errors,
						disabled: I(e.disabled) ? e.disabled : o._formState.disabled,
						defaultValues:
							o._formState.isLoading && ef(o._defaultValues) ? void 0 : o._defaultValues,
					}
				: {
						...k(tt),
						isLoading: P(e.defaultValues),
						errors: e.errors || {},
						disabled: e.disabled || !1,
						defaultValues: P(e.defaultValues) ? void 0 : e.defaultValues,
					},
		),
		c = {};
	for (let t in ta) t in s.current && !(t in e) && (c[t] = ta[t]);
	(l.current && !e.disabled && (c.disabled = !1), (o._options = { ...c, ...e }), (s.current = e));
	let m = () => ({ ...o._formState, defaultValues: o._defaultValues }),
		{ resyncIfNeeded: p, snapshot: h } = K(m, Y);
	return (
		q(() => {
			p(!0, m, d);
			let { unsubscribe: e } = o._subjects.state.subscribe({
				next: (e) =>
					e9(e, o._proxyFormState, !0) && d({ ...o._formState, defaultValues: o._defaultValues }),
			});
			return (
				d((e) => ({ ...e, isReady: !0 })),
				(o._formState.isReady = !0),
				o._subjects.state.next({ isReady: !0 }),
				() => {
					(e(), h(!0, m));
				}
			);
		}, [o, p, h]),
		y.default.useEffect(() => {
			(o._disableForm((!l.current || !!e.disabled) && e.disabled), (l.current = !!e.disabled));
		}, [o, e.disabled]),
		y.default.useEffect(() => {
			(e.mode && (o._options.mode = e.mode),
				e.reValidateMode && (o._options.reValidateMode = e.reValidateMode));
		}, [o, e.mode, e.reValidateMode]),
		y.default.useEffect(() => {
			(e.errors ? (o._setErrors(e.errors), o._focusError()) : n.current && o._setErrors({}),
				(n.current = !!e.errors));
		}, [o, e.errors]),
		y.default.useEffect(() => {
			(i.current && !e.validate && t.current && t.current.clearErrors(T),
				(i.current = !!e.validate));
		}, [e.validate]),
		y.default.useEffect(() => {
			e.shouldUnregister && o._subjects.state.next({ values: o._getWatch() });
		}, [o, e.shouldUnregister]),
		y.default.useEffect(() => {
			if (o._proxyFormState.isDirty) {
				let e = o._getDirty();
				e !== f.isDirty && o._subjects.state.next({ isDirty: e });
			}
		}, [o, f.isDirty]),
		y.default.useEffect(() => {
			e.values && !J(e.values, r.current)
				? (o._reset(e.values, { keepFieldsRef: !0, ...o._options.resetOptions }),
					(o._options.resetOptions && o._options.resetOptions.keepIsValid) || o._setValid(),
					(r.current = e.values),
					d((e) => ({ ...e })))
				: o._resetDefaultValues();
		}, [o, e.values]),
		y.default.useEffect(() => {
			((o._state.mount && (u.current || e.values)) || (o._setValid(), (o._state.mount = !0)),
				(u.current = !0),
				o._state.watch &&
					((o._state.watch = !1),
					o._subjects.state.next({ ...o._formState, values: { ...o._formValues } })),
				o._removeUnmounted());
		}),
		(t.current.formState = y.default.useMemo(() => W(f, o), [o, f])),
		t.current
	);
});
/** @line 4108 */
() => {
	if (props.formControl) {
		return {
			...control._formState,
			isReady: false,
			errors: props.errors || control._formState.errors,
			disabled: isBoolean(props.disabled) ? props.disabled : control._formState.disabled,
			defaultValues:
				control._formState.isLoading && isEmptyObject(control._defaultValues)
					? void 0
					: control._defaultValues,
		};
	}
	return {
		...cloneObject(DEFAULT_FORM_STATE),
		isLoading: isFunction(props.defaultValues),
		errors: props.errors || {},
		disabled: props.disabled || false,
		defaultValues: isFunction(props.defaultValues) ? void 0 : props.defaultValues,
	};
};
/** @line 4108 */
() =>
	e.formControl
		? {
				...y._formState,
				isReady: !1,
				errors: e.errors || y._formState.errors,
				disabled: ce(e.disabled) ? e.disabled : y._formState.disabled,
				defaultValues: y._formState.isLoading && re(y._defaultValues) ? void 0 : y._defaultValues,
			}
		: {
				...N(ts),
				isLoading: ne(e.defaultValues),
				errors: e.errors || {},
				disabled: e.disabled || !1,
				defaultValues: ne(e.defaultValues) ? void 0 : e.defaultValues,
			};
/** @line 4152 */
() => {
	resyncIfNeeded(true, getCurrentFormState, updateFormState);
	const { unsubscribe } = control._subjects.state.subscribe({
		next: (formState2) =>
			shouldRenderFormState(formState2, control._proxyFormState, true) &&
			updateFormState({
				...control._formState,
				defaultValues: control._defaultValues,
			}),
	});
	updateFormState((data) => ({
		...data,
		isReady: true,
	}));
	control._formState.isReady = true;
	control._subjects.state.next({ isReady: true });
	return () => {
		unsubscribe();
		snapshot(true, getCurrentFormState);
	};
};
/** @line 4152 */
() => {
	Y(!0, K, S);
	let { unsubscribe: U } = y._subjects.state.subscribe({
		next: (M) =>
			es(M, y._proxyFormState, !0) && S({ ...y._formState, defaultValues: y._defaultValues }),
	});
	return (
		S((M) => ({ ...M, isReady: !0 })),
		(y._formState.isReady = !0),
		y._subjects.state.next({ isReady: !0 }),
		() => {
			(U(), j(!0, K));
		}
	);
};
/** @line 4172 */
() => {
	(y._disableForm(o.current && !e.disabled ? !1 : e.disabled), (o.current = !!e.disabled));
};
/** @line 4172 */
() => {
	(o._disableForm((!l.current || !!e.disabled) && e.disabled), (l.current = !!e.disabled));
};
/** @line 4184 */
() => {
	if (props.errors) {
		control._setErrors(props.errors);
		control._focusError();
	} else if (_hadErrors.current) {
		control._setErrors({});
	}
	_hadErrors.current = !!props.errors;
};
/** @line 4184 */
() => {
	(e.errors ? (y._setErrors(e.errors), y._focusError()) : b.current && y._setErrors({}),
		(b.current = !!e.errors));
};
/** @line 4194 */
() => {
	if (_hadValidate.current && !props.validate) {
		_formControl.current && _formControl.current.clearErrors(FORM_ERROR_TYPE);
	}
	_hadValidate.current = !!props.validate;
};
/** @line 4194 */
() => {
	(l.current && !e.validate && r.current && r.current.clearErrors(Te), (l.current = !!e.validate));
};
/** @line 4206 */
() => {
	if (control._proxyFormState.isDirty) {
		const isDirty = control._getDirty();
		if (isDirty !== formState.isDirty) {
			control._subjects.state.next({
				isDirty,
			});
		}
	}
};
/** @line 4206 */
() => {
	if (y._proxyFormState.isDirty) {
		let U = y._getDirty();
		U !== T.isDirty && y._subjects.state.next({ isDirty: U });
	}
};
/** @line 4216 */
() => {
	if (props.values && !deepEqual(props.values, _values.current)) {
		control._reset(props.values, {
			keepFieldsRef: true,
			...control._options.resetOptions,
		});
		if (!(control._options.resetOptions && control._options.resetOptions.keepIsValid)) {
			control._setValid();
		}
		_values.current = props.values;
		updateFormState((state) => ({ ...state }));
	} else {
		control._resetDefaultValues();
	}
};
/** @line 4216 */
() => {
	e.values && !ue(e.values, t.current)
		? (y._reset(e.values, { keepFieldsRef: !0, ...y._options.resetOptions }),
			(y._options.resetOptions && y._options.resetOptions.keepIsValid) || y._setValid(),
			(t.current = e.values),
			S((U) => ({ ...U })))
		: y._resetDefaultValues();
};
/** @line 4233 */
() => {
	if (!control._state.mount || (!_isMounted.current && !props.values)) {
		control._setValid();
		control._state.mount = true;
	}
	_isMounted.current = true;
	if (control._state.watch) {
		control._state.watch = false;
		control._subjects.state.next({
			...control._formState,
			values: { ...control._formValues },
		});
	}
	control._removeUnmounted();
};
/** @line 4233 */
() => {
	((!y._state.mount || (!d.current && !e.values)) && (y._setValid(), (y._state.mount = !0)),
		(d.current = !0),
		y._state.watch &&
			((y._state.watch = !1),
			y._subjects.state.next({ ...y._formState, values: { ...y._formValues } })),
		y._removeUnmounted());
};
/** @line 4233 */
() => {
	((o._state.mount && (u.current || e.values)) || (o._setValid(), (o._state.mount = !0)),
		(u.current = !0),
		o._state.watch &&
			((o._state.watch = !1),
			o._subjects.state.next({ ...o._formState, values: { ...o._formValues } })),
		o._removeUnmounted());
};
/** @line 4279 */
({
	children,
	watch,
	getValues,
	getErrors,
	getFieldState,
	setError,
	clearErrors,
	setValue,
	setValues,
	trigger,
	formState,
	resetField,
	reset,
	resetDefaultValues,
	handleSubmit,
	unregister,
	control,
	register,
	setFocus,
	subscribe,
}) => {
	const memoizedValue = import_react.default.useMemo(
		() => ({
			watch,
			getValues,
			getErrors,
			getFieldState,
			setError,
			clearErrors,
			setValue,
			setValues,
			trigger,
			formState,
			resetField,
			reset,
			resetDefaultValues,
			handleSubmit,
			unregister,
			control,
			register,
			setFocus,
			subscribe,
		}),
		[
			clearErrors,
			control,
			formState,
			getErrors,
			getFieldState,
			getValues,
			handleSubmit,
			register,
			reset,
			resetDefaultValues,
			resetField,
			setError,
			setFocus,
			setValue,
			setValues,
			subscribe,
			trigger,
			unregister,
			watch,
		],
	);
	return import_react.default.createElement(
		HookFormContext.Provider,
		{ value: memoizedValue },
		import_react.default.createElement(
			HookFormControlContext.Provider,
			{ value: memoizedValue.control },
			children,
		),
	);
};
/** @line 4280 */
() => ({
	watch,
	getValues,
	getErrors,
	getFieldState,
	setError,
	clearErrors,
	setValue,
	setValues,
	trigger,
	formState,
	resetField,
	reset,
	resetDefaultValues,
	handleSubmit,
	unregister,
	control,
	register,
	setFocus,
	subscribe,
});
