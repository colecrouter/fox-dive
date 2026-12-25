// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package formik
 * @version 2.4.9
 * @source https://unpkg.com/formik@2.4.9/dist/formik.esm.js
 * @license Apache-2.0
 */
/** @line 11 */
(function _extends() {
	_extends =
		Object.assign ||
		function (target) {
			for (var i = 1; i < arguments.length; i++) {
				var source = arguments[i];
				for (var key in source) {
					if (Object.prototype.hasOwnProperty.call(source, key)) {
						target[key] = source[key];
					}
				}
			}
			return target;
		};
	return _extends.apply(this, arguments);
});
/** @line 11 */
(function T() {
	return (
		(T =
			Object.assign ||
			function (e) {
				for (var r = 1; r < arguments.length; r++) {
					var t = arguments[r];
					for (var o in t) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
				}
				return e;
			}),
		T.apply(this, arguments)
	);
});
/** @line 11 */
(function rr() {
	return (rr =
		Object.assign ||
		function (e) {
			for (var t = 1; t < arguments.length; t++) {
				var r = arguments[t];
				for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
			}
			return e;
		}).apply(this, arguments);
});
/** @line 35 */
(function _objectWithoutPropertiesLoose(source, excluded) {
	if (source == null) return {};
	var target = {};
	var sourceKeys = Object.keys(source);
	var key, i;
	for (i = 0; i < sourceKeys.length; i++) {
		key = sourceKeys[i];
		if (excluded.indexOf(key) >= 0) continue;
		target[key] = source[key];
	}
	return target;
});
/** @line 35 */
(function $(e, r) {
	if (e == null) return {};
	var t = {},
		o = Object.keys(e),
		n,
		i;
	for (i = 0; i < o.length; i++) ((n = o[i]), !(r.indexOf(n) >= 0) && (t[n] = e[n]));
	return t;
});
/** @line 35 */
(function ro(e, t) {
	if (null == e) return {};
	var r,
		n,
		o = {},
		i = Object.keys(e);
	for (n = 0; n < i.length; n++) ((r = i[n]), t.indexOf(r) >= 0 || (o[r] = e[r]));
	return o;
});
/** @line 62 */
(function useFormikContext() {
	var formik = (0, import_react.useContext)(FormikContext);
	!!!formik
		? false
			? tiny_warning_esm_default(
					false,
					"Formik context is undefined, please verify you are calling useFormikContext() as child of a <Formik> component.",
				)
			: tiny_warning_esm_default(false)
		: void 0;
	return formik;
});
/** @line 126 */
(function getActiveElement(doc) {
	doc = doc || (typeof document !== "undefined" ? document : void 0);
	if (typeof doc === "undefined") {
		return null;
	}
	try {
		return doc.activeElement || doc.body;
	} catch (e) {
		return doc.body;
	}
});
/** @line 143 */
(function getIn(obj, key, def, p) {
	if (p === void 0) {
		p = 0;
	}
	var path = toPath_default(key);
	while (obj && p < path.length) {
		obj = obj[path[p++]];
	}
	if (p !== path.length && !obj) {
		return def;
	}
	return obj === void 0 ? def : obj;
});
/** @line 143 */
(function b(e, r, t, o) {
	o === void 0 && (o = 0);
	for (var n = tt(r); e && o < n.length;) e = e[n[o++]];
	return (o !== n.length && !e) || e === void 0 ? t : e;
});
/** @line 143 */
(function rg(e, t, r, n) {
	void 0 === n && (n = 0);
	for (var o = re(t); e && n < o.length;) e = e[o[n++]];
	return n === o.length || e ? (void 0 === e ? r : e) : r;
});
/** @line 186 */
(function setIn(obj, path, value) {
	var res = clone_default(obj);
	var resVal = res;
	var i = 0;
	var pathArray = toPath_default(path);
	for (; i < pathArray.length - 1; i++) {
		var currentPath = pathArray[i];
		var currentObj = getIn(obj, pathArray.slice(0, i + 1));
		if (currentObj && (isObject2(currentObj) || Array.isArray(currentObj))) {
			resVal = resVal[currentPath] = clone_default(currentObj);
		} else {
			var nextPath = pathArray[i + 1];
			resVal = resVal[currentPath] = isInteger(nextPath) && Number(nextPath) >= 0 ? [] : {};
		}
	}
	if ((i === 0 ? obj : resVal)[pathArray[i]] === value) {
		return obj;
	}
	if (value === void 0) {
		delete resVal[pathArray[i]];
	} else {
		resVal[pathArray[i]] = value;
	}
	if (i === 0 && value === void 0) {
		delete res[pathArray[i]];
	}
	return res;
});
/** @line 186 */
(function K(e, r, t) {
	for (var o = et(e), n = o, i = 0, a = tt(r); i < a.length - 1; i++) {
		var s = a[i],
			f = b(e, a.slice(0, i + 1));
		if (f && (te(f) || Array.isArray(f))) n = n[s] = et(f);
		else {
			var d = a[i + 1];
			n = n[s] = qo(d) && Number(d) >= 0 ? [] : {};
		}
	}
	return (i === 0 ? e : n)[a[i]] === t
		? e
		: (t === void 0 ? delete n[a[i]] : (n[a[i]] = t), i === 0 && t === void 0 && delete o[a[i]], o);
});
/** @line 186 */
(function rS(e, t, r) {
	for (var n = tZ(e), o = n, i = 0, a = re(t); i < a.length - 1; i++) {
		var u = a[i],
			c = rg(e, a.slice(0, i + 1));
		if (c && (rp(c) || Array.isArray(c))) o = o[u] = tZ(c);
		else {
			var s = a[i + 1];
			o = o[u] = rd(s) && Number(s) >= 0 ? [] : {};
		}
	}
	return (0 === i ? e : o)[a[i]] === r
		? e
		: (void 0 === r ? delete o[a[i]] : (o[a[i]] = r), 0 === i && void 0 === r && delete n[a[i]], n);
});
/** @line 232 */
(function setNestedObjectValues(object, value, visited, response) {
	if (visited === void 0) {
		visited = /* @__PURE__ */ new WeakMap();
	}
	if (response === void 0) {
		response = {};
	}
	for (var _i = 0, _Object$keys = Object.keys(object); _i < _Object$keys.length; _i++) {
		var k = _Object$keys[_i];
		var val = object[k];
		if (isObject2(val)) {
			if (!visited.get(val)) {
				visited.set(val, true);
				response[k] = Array.isArray(val) ? [] : {};
				setNestedObjectValues(val, value, visited, response[k]);
			}
		} else {
			response[k] = value;
		}
	}
	return response;
});
/** @line 232 */
(function ct(e, r, t, o) {
	(t === void 0 && (t = new WeakMap()), o === void 0 && (o = {}));
	for (var n = 0, i = Object.keys(e); n < i.length; n++) {
		var a = i[n],
			s = e[a];
		te(s)
			? t.get(s) || (t.set(s, !0), (o[a] = Array.isArray(s) ? [] : {}), ct(s, r, t, o[a]))
			: (o[a] = r);
	}
	return o;
});
/** @line 232 */
(function rj(e, t, r, n) {
	(void 0 === r && (r = new WeakMap()), void 0 === n && (n = {}));
	for (var o = 0, i = Object.keys(e); o < i.length; o++) {
		var a = i[o],
			u = e[a];
		rp(u)
			? r.get(u) || (r.set(u, !0), (n[a] = Array.isArray(u) ? [] : {}), rj(u, t, r, n[a]))
			: (n[a] = t);
	}
	return n;
});
/** @line 262 */
(function formikReducer(state, msg) {
	switch (msg.type) {
		case "SET_VALUES":
			return _extends({}, state, {
				values: msg.payload,
			});
		case "SET_TOUCHED":
			return _extends({}, state, {
				touched: msg.payload,
			});
		case "SET_ERRORS":
			if ((0, import_react_fast_compare.default)(state.errors, msg.payload)) {
				return state;
			}
			return _extends({}, state, {
				errors: msg.payload,
			});
		case "SET_STATUS":
			return _extends({}, state, {
				status: msg.payload,
			});
		case "SET_ISSUBMITTING":
			return _extends({}, state, {
				isSubmitting: msg.payload,
			});
		case "SET_ISVALIDATING":
			return _extends({}, state, {
				isValidating: msg.payload,
			});
		case "SET_FIELD_VALUE":
			return _extends({}, state, {
				values: setIn(state.values, msg.payload.field, msg.payload.value),
			});
		case "SET_FIELD_TOUCHED":
			return _extends({}, state, {
				touched: setIn(state.touched, msg.payload.field, msg.payload.value),
			});
		case "SET_FIELD_ERROR":
			return _extends({}, state, {
				errors: setIn(state.errors, msg.payload.field, msg.payload.value),
			});
		case "RESET_FORM":
			return _extends({}, state, msg.payload);
		case "SET_FORMIK_STATE":
			return msg.payload(state);
		case "SUBMIT_ATTEMPT":
			return _extends({}, state, {
				touched: setNestedObjectValues(state.values, true),
				isSubmitting: true,
				submitCount: state.submitCount + 1,
			});
		case "SUBMIT_FAILURE":
			return _extends({}, state, {
				isSubmitting: false,
			});
		case "SUBMIT_SUCCESS":
			return _extends({}, state, {
				isSubmitting: false,
			});
		default:
			return state;
	}
});
/** @line 262 */
(function il(e, r) {
	switch (r.type) {
		case "SET_VALUES":
			return T({}, e, { values: r.payload });
		case "SET_TOUCHED":
			return T({}, e, { touched: r.payload });
		case "SET_ERRORS":
			return (0, re.default)(e.errors, r.payload) ? e : T({}, e, { errors: r.payload });
		case "SET_STATUS":
			return T({}, e, { status: r.payload });
		case "SET_ISSUBMITTING":
			return T({}, e, { isSubmitting: r.payload });
		case "SET_ISVALIDATING":
			return T({}, e, { isValidating: r.payload });
		case "SET_FIELD_VALUE":
			return T({}, e, { values: K(e.values, r.payload.field, r.payload.value) });
		case "SET_FIELD_TOUCHED":
			return T({}, e, { touched: K(e.touched, r.payload.field, r.payload.value) });
		case "SET_FIELD_ERROR":
			return T({}, e, { errors: K(e.errors, r.payload.field, r.payload.value) });
		case "RESET_FORM":
			return T({}, e, r.payload);
		case "SET_FORMIK_STATE":
			return r.payload(e);
		case "SUBMIT_ATTEMPT":
			return T({}, e, {
				touched: ct(e.values, !0),
				isSubmitting: !0,
				submitCount: e.submitCount + 1,
			});
		case "SUBMIT_FAILURE":
			return T({}, e, { isSubmitting: !1 });
		case "SUBMIT_SUCCESS":
			return T({}, e, { isSubmitting: !1 });
		default:
			return e;
	}
});
/** @line 344 */
(function useFormik(_ref) {
	var _ref$validateOnChange = _ref.validateOnChange,
		validateOnChange = _ref$validateOnChange === void 0 ? true : _ref$validateOnChange,
		_ref$validateOnBlur = _ref.validateOnBlur,
		validateOnBlur = _ref$validateOnBlur === void 0 ? true : _ref$validateOnBlur,
		_ref$validateOnMount = _ref.validateOnMount,
		validateOnMount = _ref$validateOnMount === void 0 ? false : _ref$validateOnMount,
		isInitialValid = _ref.isInitialValid,
		_ref$enableReinitiali = _ref.enableReinitialize,
		enableReinitialize = _ref$enableReinitiali === void 0 ? false : _ref$enableReinitiali,
		onSubmit = _ref.onSubmit,
		rest = _objectWithoutPropertiesLoose(_ref, [
			"validateOnChange",
			"validateOnBlur",
			"validateOnMount",
			"isInitialValid",
			"enableReinitialize",
			"onSubmit",
		]);
	var props = _extends(
		{
			validateOnChange,
			validateOnBlur,
			validateOnMount,
			onSubmit,
		},
		rest,
	);
	var initialValues = (0, import_react.useRef)(props.initialValues);
	var initialErrors = (0, import_react.useRef)(props.initialErrors || emptyErrors);
	var initialTouched = (0, import_react.useRef)(props.initialTouched || emptyTouched);
	var initialStatus = (0, import_react.useRef)(props.initialStatus);
	var isMounted = (0, import_react.useRef)(false);
	var fieldRegistry = (0, import_react.useRef)({});
	if (false) {
		(0, import_react.useEffect)(function () {
			!(typeof isInitialValid === "undefined")
				? false
					? tiny_warning_esm_default(
							false,
							"isInitialValid has been deprecated and will be removed in future versions of Formik. Please use initialErrors or validateOnMount instead.",
						)
					: tiny_warning_esm_default(false)
				: void 0;
		}, []);
	}
	(0, import_react.useEffect)(function () {
		isMounted.current = true;
		return function () {
			isMounted.current = false;
		};
	}, []);
	var _React$useState = (0, import_react.useState)(0),
		setIteration = _React$useState[1];
	var stateRef = (0, import_react.useRef)({
		values: cloneDeep_default(props.initialValues),
		errors: cloneDeep_default(props.initialErrors) || emptyErrors,
		touched: cloneDeep_default(props.initialTouched) || emptyTouched,
		status: cloneDeep_default(props.initialStatus),
		isSubmitting: false,
		isValidating: false,
		submitCount: 0,
	});
	var state = stateRef.current;
	var dispatch = (0, import_react.useCallback)(function (action) {
		var prev = stateRef.current;
		stateRef.current = formikReducer(prev, action);
		if (prev !== stateRef.current)
			setIteration(function (x) {
				return x + 1;
			});
	}, []);
	var runValidateHandler = (0, import_react.useCallback)(
		function (values, field) {
			return new Promise(function (resolve, reject) {
				var maybePromisedErrors = props.validate(values, field);
				if (maybePromisedErrors == null) {
					resolve(emptyErrors);
				} else if (isPromise(maybePromisedErrors)) {
					maybePromisedErrors.then(
						function (errors) {
							resolve(errors || emptyErrors);
						},
						function (actualException) {
							if (false) {
								console.warn(
									"Warning: An unhandled error was caught during validation in <Formik validate />",
									actualException,
								);
							}
							reject(actualException);
						},
					);
				} else {
					resolve(maybePromisedErrors);
				}
			});
		},
		[props.validate],
	);
	var runValidationSchema = (0, import_react.useCallback)(
		function (values, field) {
			var validationSchema = props.validationSchema;
			var schema = isFunction2(validationSchema) ? validationSchema(field) : validationSchema;
			var promise =
				field && schema.validateAt
					? schema.validateAt(field, values)
					: validateYupSchema(values, schema);
			return new Promise(function (resolve, reject) {
				promise.then(
					function () {
						resolve(emptyErrors);
					},
					function (err) {
						if (err.name === "ValidationError") {
							resolve(yupToFormErrors(err));
						} else {
							if (false) {
								console.warn(
									"Warning: An unhandled error was caught during validation in <Formik validationSchema />",
									err,
								);
							}
							reject(err);
						}
					},
				);
			});
		},
		[props.validationSchema],
	);
	var runSingleFieldLevelValidation = (0, import_react.useCallback)(function (field, value) {
		return new Promise(function (resolve) {
			return resolve(fieldRegistry.current[field].validate(value));
		});
	}, []);
	var runFieldLevelValidations = (0, import_react.useCallback)(
		function (values) {
			var fieldKeysWithValidation = Object.keys(fieldRegistry.current).filter(function (f) {
				return isFunction2(fieldRegistry.current[f].validate);
			});
			var fieldValidations =
				fieldKeysWithValidation.length > 0
					? fieldKeysWithValidation.map(function (f) {
							return runSingleFieldLevelValidation(f, getIn(values, f));
						})
					: [Promise.resolve("DO_NOT_DELETE_YOU_WILL_BE_FIRED")];
			return Promise.all(fieldValidations).then(function (fieldErrorsList) {
				return fieldErrorsList.reduce(function (prev, curr, index) {
					if (curr === "DO_NOT_DELETE_YOU_WILL_BE_FIRED") {
						return prev;
					}
					if (curr) {
						prev = setIn(prev, fieldKeysWithValidation[index], curr);
					}
					return prev;
				}, {});
			});
		},
		[runSingleFieldLevelValidation],
	);
	var runAllValidations = (0, import_react.useCallback)(
		function (values) {
			return Promise.all([
				runFieldLevelValidations(values),
				props.validationSchema ? runValidationSchema(values) : {},
				props.validate ? runValidateHandler(values) : {},
			]).then(function (_ref2) {
				var fieldErrors = _ref2[0],
					schemaErrors = _ref2[1],
					validateErrors = _ref2[2];
				var combinedErrors = es_default.all([fieldErrors, schemaErrors, validateErrors], {
					arrayMerge,
				});
				return combinedErrors;
			});
		},
		[
			props.validate,
			props.validationSchema,
			runFieldLevelValidations,
			runValidateHandler,
			runValidationSchema,
		],
	);
	var validateFormWithHighPriority = useEventCallback(function (values) {
		if (values === void 0) {
			values = state.values;
		}
		dispatch({
			type: "SET_ISVALIDATING",
			payload: true,
		});
		return runAllValidations(values).then(function (combinedErrors) {
			if (!!isMounted.current) {
				dispatch({
					type: "SET_ISVALIDATING",
					payload: false,
				});
				dispatch({
					type: "SET_ERRORS",
					payload: combinedErrors,
				});
			}
			return combinedErrors;
		});
	});
	(0, import_react.useEffect)(
		function () {
			if (
				validateOnMount &&
				isMounted.current === true &&
				(0, import_react_fast_compare.default)(initialValues.current, props.initialValues)
			) {
				validateFormWithHighPriority(initialValues.current);
			}
		},
		[validateOnMount, validateFormWithHighPriority],
	);
	var resetForm = (0, import_react.useCallback)(
		function (nextState) {
			var values = nextState && nextState.values ? nextState.values : initialValues.current;
			var errors =
				nextState && nextState.errors
					? nextState.errors
					: initialErrors.current
						? initialErrors.current
						: props.initialErrors || {};
			var touched =
				nextState && nextState.touched
					? nextState.touched
					: initialTouched.current
						? initialTouched.current
						: props.initialTouched || {};
			var status =
				nextState && nextState.status
					? nextState.status
					: initialStatus.current
						? initialStatus.current
						: props.initialStatus;
			initialValues.current = values;
			initialErrors.current = errors;
			initialTouched.current = touched;
			initialStatus.current = status;
			var dispatchFn = function dispatchFn2() {
				dispatch({
					type: "RESET_FORM",
					payload: {
						isSubmitting: !!nextState && !!nextState.isSubmitting,
						errors,
						touched,
						status,
						values,
						isValidating: !!nextState && !!nextState.isValidating,
						submitCount:
							!!nextState && !!nextState.submitCount && typeof nextState.submitCount === "number"
								? nextState.submitCount
								: 0,
					},
				});
			};
			if (props.onReset) {
				var maybePromisedOnReset = props.onReset(state.values, imperativeMethods);
				if (isPromise(maybePromisedOnReset)) {
					maybePromisedOnReset.then(dispatchFn);
				} else {
					dispatchFn();
				}
			} else {
				dispatchFn();
			}
		},
		[props.initialErrors, props.initialStatus, props.initialTouched, props.onReset],
	);
	(0, import_react.useEffect)(
		function () {
			if (
				isMounted.current === true &&
				!(0, import_react_fast_compare.default)(initialValues.current, props.initialValues)
			) {
				if (enableReinitialize) {
					initialValues.current = props.initialValues;
					resetForm();
					if (validateOnMount) {
						validateFormWithHighPriority(initialValues.current);
					}
				}
			}
		},
		[
			enableReinitialize,
			props.initialValues,
			resetForm,
			validateOnMount,
			validateFormWithHighPriority,
		],
	);
	(0, import_react.useEffect)(
		function () {
			if (
				enableReinitialize &&
				isMounted.current === true &&
				!(0, import_react_fast_compare.default)(initialErrors.current, props.initialErrors)
			) {
				initialErrors.current = props.initialErrors || emptyErrors;
				dispatch({
					type: "SET_ERRORS",
					payload: props.initialErrors || emptyErrors,
				});
			}
		},
		[enableReinitialize, props.initialErrors],
	);
	(0, import_react.useEffect)(
		function () {
			if (
				enableReinitialize &&
				isMounted.current === true &&
				!(0, import_react_fast_compare.default)(initialTouched.current, props.initialTouched)
			) {
				initialTouched.current = props.initialTouched || emptyTouched;
				dispatch({
					type: "SET_TOUCHED",
					payload: props.initialTouched || emptyTouched,
				});
			}
		},
		[enableReinitialize, props.initialTouched],
	);
	(0, import_react.useEffect)(
		function () {
			if (
				enableReinitialize &&
				isMounted.current === true &&
				!(0, import_react_fast_compare.default)(initialStatus.current, props.initialStatus)
			) {
				initialStatus.current = props.initialStatus;
				dispatch({
					type: "SET_STATUS",
					payload: props.initialStatus,
				});
			}
		},
		[enableReinitialize, props.initialStatus, props.initialTouched],
	);
	var validateField = useEventCallback(function (name) {
		if (fieldRegistry.current[name] && isFunction2(fieldRegistry.current[name].validate)) {
			var value = getIn(state.values, name);
			var maybePromise = fieldRegistry.current[name].validate(value);
			if (isPromise(maybePromise)) {
				dispatch({
					type: "SET_ISVALIDATING",
					payload: true,
				});
				return maybePromise
					.then(function (x) {
						return x;
					})
					.then(function (error) {
						dispatch({
							type: "SET_FIELD_ERROR",
							payload: {
								field: name,
								value: error,
							},
						});
						dispatch({
							type: "SET_ISVALIDATING",
							payload: false,
						});
					});
			} else {
				dispatch({
					type: "SET_FIELD_ERROR",
					payload: {
						field: name,
						value: maybePromise,
					},
				});
				return Promise.resolve(maybePromise);
			}
		} else if (props.validationSchema) {
			dispatch({
				type: "SET_ISVALIDATING",
				payload: true,
			});
			return runValidationSchema(state.values, name)
				.then(function (x) {
					return x;
				})
				.then(function (error) {
					dispatch({
						type: "SET_FIELD_ERROR",
						payload: {
							field: name,
							value: getIn(error, name),
						},
					});
					dispatch({
						type: "SET_ISVALIDATING",
						payload: false,
					});
				});
		}
		return Promise.resolve();
	});
	var registerField = (0, import_react.useCallback)(function (name, _ref3) {
		var validate = _ref3.validate;
		fieldRegistry.current[name] = {
			validate,
		};
	}, []);
	var unregisterField = (0, import_react.useCallback)(function (name) {
		delete fieldRegistry.current[name];
	}, []);
	var setTouched = useEventCallback(function (touched, shouldValidate) {
		dispatch({
			type: "SET_TOUCHED",
			payload: touched,
		});
		var willValidate = shouldValidate === void 0 ? validateOnBlur : shouldValidate;
		return willValidate ? validateFormWithHighPriority(state.values) : Promise.resolve();
	});
	var setErrors = (0, import_react.useCallback)(function (errors) {
		dispatch({
			type: "SET_ERRORS",
			payload: errors,
		});
	}, []);
	var setValues = useEventCallback(function (values, shouldValidate) {
		var resolvedValues = isFunction2(values) ? values(state.values) : values;
		dispatch({
			type: "SET_VALUES",
			payload: resolvedValues,
		});
		var willValidate = shouldValidate === void 0 ? validateOnChange : shouldValidate;
		return willValidate ? validateFormWithHighPriority(resolvedValues) : Promise.resolve();
	});
	var setFieldError = (0, import_react.useCallback)(function (field, value) {
		dispatch({
			type: "SET_FIELD_ERROR",
			payload: {
				field,
				value,
			},
		});
	}, []);
	var setFieldValue = useEventCallback(function (field, value, shouldValidate) {
		var resolvedValue = isFunction2(value) ? value(getIn(state.values, field)) : value;
		dispatch({
			type: "SET_FIELD_VALUE",
			payload: {
				field,
				value: resolvedValue,
			},
		});
		var willValidate = shouldValidate === void 0 ? validateOnChange : shouldValidate;
		return willValidate
			? validateFormWithHighPriority(setIn(state.values, field, resolvedValue))
			: Promise.resolve();
	});
	var executeChange = (0, import_react.useCallback)(
		function (eventOrTextValue, maybePath) {
			var field = maybePath;
			var val = eventOrTextValue;
			var parsed;
			if (!isString(eventOrTextValue)) {
				if (eventOrTextValue.persist) {
					eventOrTextValue.persist();
				}
				var target = eventOrTextValue.target
					? eventOrTextValue.target
					: eventOrTextValue.currentTarget;
				var type = target.type,
					name = target.name,
					id = target.id,
					value = target.value,
					checked = target.checked,
					outerHTML = target.outerHTML,
					options = target.options,
					multiple = target.multiple;
				field = maybePath ? maybePath : name ? name : id;
				if (!field && false) {
					warnAboutMissingIdentifier({
						htmlContent: outerHTML,
						documentationAnchorLink: "handlechange-e-reactchangeeventany--void",
						handlerName: "handleChange",
					});
				}
				val = /number|range/.test(type)
					? ((parsed = parseFloat(value)), isNaN(parsed) ? "" : parsed)
					: /checkbox/.test(type)
						? getValueForCheckbox(getIn(state.values, field), checked, value)
						: options && multiple
							? getSelectedValues(options)
							: value;
			}
			if (field) {
				setFieldValue(field, val);
			}
		},
		[setFieldValue, state.values],
	);
	var handleChange = useEventCallback(function (eventOrPath) {
		if (isString(eventOrPath)) {
			return function (event) {
				return executeChange(event, eventOrPath);
			};
		} else {
			executeChange(eventOrPath);
		}
	});
	var setFieldTouched = useEventCallback(function (field, touched, shouldValidate) {
		if (touched === void 0) {
			touched = true;
		}
		dispatch({
			type: "SET_FIELD_TOUCHED",
			payload: {
				field,
				value: touched,
			},
		});
		var willValidate = shouldValidate === void 0 ? validateOnBlur : shouldValidate;
		return willValidate ? validateFormWithHighPriority(state.values) : Promise.resolve();
	});
	var executeBlur = (0, import_react.useCallback)(
		function (e, path) {
			if (e.persist) {
				e.persist();
			}
			var _e$target = e.target,
				name = _e$target.name,
				id = _e$target.id,
				outerHTML = _e$target.outerHTML;
			var field = path ? path : name ? name : id;
			if (!field && false) {
				warnAboutMissingIdentifier({
					htmlContent: outerHTML,
					documentationAnchorLink: "handleblur-e-any--void",
					handlerName: "handleBlur",
				});
			}
			setFieldTouched(field, true);
		},
		[setFieldTouched],
	);
	var handleBlur = useEventCallback(function (eventOrString) {
		if (isString(eventOrString)) {
			return function (event) {
				return executeBlur(event, eventOrString);
			};
		} else {
			executeBlur(eventOrString);
		}
	});
	var setFormikState = (0, import_react.useCallback)(function (stateOrCb) {
		if (isFunction2(stateOrCb)) {
			dispatch({
				type: "SET_FORMIK_STATE",
				payload: stateOrCb,
			});
		} else {
			dispatch({
				type: "SET_FORMIK_STATE",
				payload: function payload() {
					return stateOrCb;
				},
			});
		}
	}, []);
	var setStatus = (0, import_react.useCallback)(function (status) {
		dispatch({
			type: "SET_STATUS",
			payload: status,
		});
	}, []);
	var setSubmitting = (0, import_react.useCallback)(function (isSubmitting) {
		dispatch({
			type: "SET_ISSUBMITTING",
			payload: isSubmitting,
		});
	}, []);
	var submitForm = useEventCallback(function () {
		dispatch({
			type: "SUBMIT_ATTEMPT",
		});
		return validateFormWithHighPriority().then(function (combinedErrors) {
			var isInstanceOfError = combinedErrors instanceof Error;
			var isActuallyValid = !isInstanceOfError && Object.keys(combinedErrors).length === 0;
			if (isActuallyValid) {
				var promiseOrUndefined;
				try {
					promiseOrUndefined = executeSubmit();
					if (promiseOrUndefined === void 0) {
						return;
					}
				} catch (error) {
					throw error;
				}
				return Promise.resolve(promiseOrUndefined)
					.then(function (result) {
						if (!!isMounted.current) {
							dispatch({
								type: "SUBMIT_SUCCESS",
							});
						}
						return result;
					})
					["catch"](function (_errors) {
						if (!!isMounted.current) {
							dispatch({
								type: "SUBMIT_FAILURE",
							});
							throw _errors;
						}
					});
			} else if (!!isMounted.current) {
				dispatch({
					type: "SUBMIT_FAILURE",
				});
				if (isInstanceOfError) {
					throw combinedErrors;
				}
			}
			return;
		});
	});
	var handleSubmit = useEventCallback(function (e) {
		if (e && e.preventDefault && isFunction2(e.preventDefault)) {
			e.preventDefault();
		}
		if (e && e.stopPropagation && isFunction2(e.stopPropagation)) {
			e.stopPropagation();
		}
		if (false) {
			var activeElement = getActiveElement();
			if (activeElement !== null && activeElement instanceof HTMLButtonElement) {
				!(activeElement.attributes && activeElement.attributes.getNamedItem("type"))
					? false
						? tiny_warning_esm_default(
								false,
								'You submitted a Formik form using a button with an unspecified `type` attribute.  Most browsers default button elements to `type="submit"`. If this is not a submit button, please add `type="button"`.',
							)
						: tiny_warning_esm_default(false)
					: void 0;
			}
		}
		submitForm()["catch"](function (reason) {
			console.warn("Warning: An unhandled error was caught from submitForm()", reason);
		});
	});
	var imperativeMethods = {
		resetForm,
		validateForm: validateFormWithHighPriority,
		validateField,
		setErrors,
		setFieldError,
		setFieldTouched,
		setFieldValue,
		setStatus,
		setSubmitting,
		setTouched,
		setValues,
		setFormikState,
		submitForm,
	};
	var executeSubmit = useEventCallback(function () {
		return onSubmit(state.values, imperativeMethods);
	});
	var handleReset = useEventCallback(function (e) {
		if (e && e.preventDefault && isFunction2(e.preventDefault)) {
			e.preventDefault();
		}
		if (e && e.stopPropagation && isFunction2(e.stopPropagation)) {
			e.stopPropagation();
		}
		resetForm();
	});
	var getFieldMeta = (0, import_react.useCallback)(
		function (name) {
			return {
				value: getIn(state.values, name),
				error: getIn(state.errors, name),
				touched: !!getIn(state.touched, name),
				initialValue: getIn(initialValues.current, name),
				initialTouched: !!getIn(initialTouched.current, name),
				initialError: getIn(initialErrors.current, name),
			};
		},
		[state.errors, state.touched, state.values],
	);
	var getFieldHelpers = (0, import_react.useCallback)(
		function (name) {
			return {
				setValue: function setValue(value, shouldValidate) {
					return setFieldValue(name, value, shouldValidate);
				},
				setTouched: function setTouched2(value, shouldValidate) {
					return setFieldTouched(name, value, shouldValidate);
				},
				setError: function setError(value) {
					return setFieldError(name, value);
				},
			};
		},
		[setFieldValue, setFieldTouched, setFieldError],
	);
	var getFieldProps = (0, import_react.useCallback)(
		function (nameOrOptions) {
			var isAnObject = isObject2(nameOrOptions);
			var name = isAnObject ? nameOrOptions.name : nameOrOptions;
			var valueState = getIn(state.values, name);
			var field = {
				name,
				value: valueState,
				onChange: handleChange,
				onBlur: handleBlur,
			};
			if (isAnObject) {
				var type = nameOrOptions.type,
					valueProp = nameOrOptions.value,
					is = nameOrOptions.as,
					multiple = nameOrOptions.multiple;
				if (type === "checkbox") {
					if (valueProp === void 0) {
						field.checked = !!valueState;
					} else {
						field.checked = !!(Array.isArray(valueState) && ~valueState.indexOf(valueProp));
						field.value = valueProp;
					}
				} else if (type === "radio") {
					field.checked = valueState === valueProp;
					field.value = valueProp;
				} else if (is === "select" && multiple) {
					field.value = field.value || [];
					field.multiple = true;
				}
			}
			return field;
		},
		[handleBlur, handleChange, state.values],
	);
	var dirty = (0, import_react.useMemo)(
		function () {
			return !(0, import_react_fast_compare.default)(initialValues.current, state.values);
		},
		[initialValues.current, state.values],
	);
	var isValid = (0, import_react.useMemo)(
		function () {
			return typeof isInitialValid !== "undefined"
				? dirty
					? state.errors && Object.keys(state.errors).length === 0
					: isInitialValid !== false && isFunction2(isInitialValid)
						? isInitialValid(props)
						: isInitialValid
				: state.errors && Object.keys(state.errors).length === 0;
		},
		[isInitialValid, dirty, state.errors, props],
	);
	var ctx = _extends({}, state, {
		initialValues: initialValues.current,
		initialErrors: initialErrors.current,
		initialTouched: initialTouched.current,
		initialStatus: initialStatus.current,
		handleBlur,
		handleChange,
		handleReset,
		handleSubmit,
		resetForm,
		setErrors,
		setFormikState,
		setFieldTouched,
		setFieldValue,
		setFieldError,
		setStatus,
		setSubmitting,
		setTouched,
		setValues,
		submitForm,
		validateForm: validateFormWithHighPriority,
		validateField,
		isValid,
		dirty,
		unregisterField,
		registerField,
		getFieldProps,
		getFieldMeta,
		getFieldHelpers,
		validateOnBlur,
		validateOnChange,
		validateOnMount,
	});
	return ctx;
});
/** @line 344 */
(function Xo(e) {
	var r = e.validateOnChange,
		t = r === void 0 ? !0 : r,
		o = e.validateOnBlur,
		n = o === void 0 ? !0 : o,
		i = e.validateOnMount,
		a = i === void 0 ? !1 : i,
		s = e.isInitialValid,
		f = e.enableReinitialize,
		d = f === void 0 ? !1 : f,
		E = e.onSubmit,
		h = $(e, [
			"validateOnChange",
			"validateOnBlur",
			"validateOnMount",
			"isInitialValid",
			"enableReinitialize",
			"onSubmit",
		]),
		l = T({ validateOnChange: t, validateOnBlur: n, validateOnMount: a, onSubmit: E }, h),
		_ = (0, c.useRef)(l.initialValues),
		R = (0, c.useRef)(l.initialErrors || fe),
		x = (0, c.useRef)(l.initialTouched || _r),
		I = (0, c.useRef)(l.initialStatus),
		N = (0, c.useRef)(!1),
		V = (0, c.useRef)({});
	(0, c.useEffect)(function () {
		return (
			(N.current = !0),
			function () {
				N.current = !1;
			}
		);
	}, []);
	var Ie = (0, c.useState)(0),
		Ce = Ie[1],
		Ve = (0, c.useRef)({
			values: Oe(l.initialValues),
			errors: Oe(l.initialErrors) || fe,
			touched: Oe(l.initialTouched) || _r,
			status: Oe(l.initialStatus),
			isSubmitting: !1,
			isValidating: !1,
			submitCount: 0,
		}),
		F = Ve.current,
		O = (0, c.useCallback)(function (u) {
			var p = Ve.current;
			((Ve.current = il(p, u)),
				p !== Ve.current &&
					Ce(function (m) {
						return m + 1;
					}));
		}, []),
		pt = (0, c.useCallback)(
			function (u, p) {
				return new Promise(function (m, v) {
					var g = l.validate(u, p);
					g == null
						? m(fe)
						: Ar(g)
							? g.then(
									function (S) {
										m(S || fe);
									},
									function (S) {
										v(S);
									},
								)
							: m(g);
				});
			},
			[l.validate],
		),
		Cr = (0, c.useCallback)(
			function (u, p) {
				var m = l.validationSchema,
					v = P(m) ? m(p) : m,
					g = p && v.validateAt ? v.validateAt(p, u) : Qo(u, v);
				return new Promise(function (S, D) {
					g.then(
						function () {
							S(fe);
						},
						function (X) {
							X.name === "ValidationError" ? S(Jo(X)) : D(X);
						},
					);
				});
			},
			[l.validationSchema],
		),
		dt = (0, c.useCallback)(function (u, p) {
			return new Promise(function (m) {
				return m(V.current[u].validate(p));
			});
		}, []),
		mt = (0, c.useCallback)(
			function (u) {
				var p = Object.keys(V.current).filter(function (v) {
						return P(V.current[v].validate);
					}),
					m =
						p.length > 0
							? p.map(function (v) {
									return dt(v, b(u, v));
								})
							: [Promise.resolve("DO_NOT_DELETE_YOU_WILL_BE_FIRED")];
				return Promise.all(m).then(function (v) {
					return v.reduce(function (g, S, D) {
						return (S === "DO_NOT_DELETE_YOU_WILL_BE_FIRED" || (S && (g = K(g, p[D], S))), g);
					}, {});
				});
			},
			[dt],
		),
		ii = (0, c.useCallback)(
			function (u) {
				return Promise.all([mt(u), l.validationSchema ? Cr(u) : {}, l.validate ? pt(u) : {}]).then(
					function (p) {
						var m = p[0],
							v = p[1],
							g = p[2],
							S = $e.all([m, v, g], { arrayMerge: al });
						return S;
					},
				);
			},
			[l.validate, l.validationSchema, mt, pt, Cr],
		),
		z = Y(function (u) {
			return (
				u === void 0 && (u = F.values),
				O({ type: "SET_ISVALIDATING", payload: !0 }),
				ii(u).then(function (p) {
					return (
						N.current &&
							(O({ type: "SET_ISVALIDATING", payload: !1 }), O({ type: "SET_ERRORS", payload: p })),
						p
					);
				})
			);
		});
	(0, c.useEffect)(
		function () {
			a && N.current === !0 && (0, re.default)(_.current, l.initialValues) && z(_.current);
		},
		[a, z],
	);
	var Ne = (0, c.useCallback)(
		function (u) {
			var p = u && u.values ? u.values : _.current,
				m = u && u.errors ? u.errors : R.current ? R.current : l.initialErrors || {},
				v = u && u.touched ? u.touched : x.current ? x.current : l.initialTouched || {},
				g = u && u.status ? u.status : I.current ? I.current : l.initialStatus;
			((_.current = p), (R.current = m), (x.current = v), (I.current = g));
			var S = function () {
				O({
					type: "RESET_FORM",
					payload: {
						isSubmitting: !!u && !!u.isSubmitting,
						errors: m,
						touched: v,
						status: g,
						values: p,
						isValidating: !!u && !!u.isValidating,
						submitCount: u && u.submitCount && typeof u.submitCount == "number" ? u.submitCount : 0,
					},
				});
			};
			if (l.onReset) {
				var D = l.onReset(F.values, At);
				Ar(D) ? D.then(S) : S();
			} else S();
		},
		[l.initialErrors, l.initialStatus, l.initialTouched, l.onReset],
	);
	((0, c.useEffect)(
		function () {
			N.current === !0 &&
				!(0, re.default)(_.current, l.initialValues) &&
				d &&
				((_.current = l.initialValues), Ne(), a && z(_.current));
		},
		[d, l.initialValues, Ne, a, z],
	),
		(0, c.useEffect)(
			function () {
				d &&
					N.current === !0 &&
					!(0, re.default)(R.current, l.initialErrors) &&
					((R.current = l.initialErrors || fe),
					O({ type: "SET_ERRORS", payload: l.initialErrors || fe }));
			},
			[d, l.initialErrors],
		),
		(0, c.useEffect)(
			function () {
				d &&
					N.current === !0 &&
					!(0, re.default)(x.current, l.initialTouched) &&
					((x.current = l.initialTouched || _r),
					O({ type: "SET_TOUCHED", payload: l.initialTouched || _r }));
			},
			[d, l.initialTouched],
		),
		(0, c.useEffect)(
			function () {
				d &&
					N.current === !0 &&
					!(0, re.default)(I.current, l.initialStatus) &&
					((I.current = l.initialStatus), O({ type: "SET_STATUS", payload: l.initialStatus }));
			},
			[d, l.initialStatus, l.initialTouched],
		));
	var vt = Y(function (u) {
			if (V.current[u] && P(V.current[u].validate)) {
				var p = b(F.values, u),
					m = V.current[u].validate(p);
				return Ar(m)
					? (O({ type: "SET_ISVALIDATING", payload: !0 }),
						m
							.then(function (v) {
								return v;
							})
							.then(function (v) {
								(O({ type: "SET_FIELD_ERROR", payload: { field: u, value: v } }),
									O({ type: "SET_ISVALIDATING", payload: !1 }));
							}))
					: (O({ type: "SET_FIELD_ERROR", payload: { field: u, value: m } }), Promise.resolve(m));
			} else if (l.validationSchema)
				return (
					O({ type: "SET_ISVALIDATING", payload: !0 }),
					Cr(F.values, u)
						.then(function (v) {
							return v;
						})
						.then(function (v) {
							(O({ type: "SET_FIELD_ERROR", payload: { field: u, value: b(v, u) } }),
								O({ type: "SET_ISVALIDATING", payload: !1 }));
						})
				);
			return Promise.resolve();
		}),
		ai = (0, c.useCallback)(function (u, p) {
			var m = p.validate;
			V.current[u] = { validate: m };
		}, []),
		ui = (0, c.useCallback)(function (u) {
			delete V.current[u];
		}, []),
		ht = Y(function (u, p) {
			O({ type: "SET_TOUCHED", payload: u });
			var m = p === void 0 ? n : p;
			return m ? z(F.values) : Promise.resolve();
		}),
		yt = (0, c.useCallback)(function (u) {
			O({ type: "SET_ERRORS", payload: u });
		}, []),
		gt = Y(function (u, p) {
			var m = P(u) ? u(F.values) : u;
			O({ type: "SET_VALUES", payload: m });
			var v = p === void 0 ? t : p;
			return v ? z(m) : Promise.resolve();
		}),
		Ue = (0, c.useCallback)(function (u, p) {
			O({ type: "SET_FIELD_ERROR", payload: { field: u, value: p } });
		}, []),
		le = Y(function (u, p, m) {
			var v = P(p) ? p(b(F.values, u)) : p;
			O({ type: "SET_FIELD_VALUE", payload: { field: u, value: v } });
			var g = m === void 0 ? t : m;
			return g ? z(K(F.values, u, v)) : Promise.resolve();
		}),
		bt = (0, c.useCallback)(
			function (u, p) {
				var m = p,
					v = u,
					g;
				if (!Sr(u)) {
					u.persist && u.persist();
					var S = u.target ? u.target : u.currentTarget,
						D = S.type,
						X = S.name,
						Dr = S.id,
						Lr = S.value,
						hi = S.checked,
						gl = S.outerHTML,
						Ft = S.options,
						yi = S.multiple;
					((m = p || X || Dr),
						(v = /number|range/.test(D)
							? ((g = parseFloat(Lr)), isNaN(g) ? "" : g)
							: /checkbox/.test(D)
								? sl(b(F.values, m), hi, Lr)
								: Ft && yi
									? ul(Ft)
									: Lr));
				}
				m && le(m, v);
			},
			[le, F.values],
		),
		Nr = Y(function (u) {
			if (Sr(u))
				return function (p) {
					return bt(p, u);
				};
			bt(u);
		}),
		pe = Y(function (u, p, m) {
			(p === void 0 && (p = !0), O({ type: "SET_FIELD_TOUCHED", payload: { field: u, value: p } }));
			var v = m === void 0 ? n : m;
			return v ? z(F.values) : Promise.resolve();
		}),
		Et = (0, c.useCallback)(
			function (u, p) {
				u.persist && u.persist();
				var m = u.target,
					v = m.name,
					g = m.id,
					S = m.outerHTML,
					D = p || v || g;
				pe(D, !0);
			},
			[pe],
		),
		Pr = Y(function (u) {
			if (Sr(u))
				return function (p) {
					return Et(p, u);
				};
			Et(u);
		}),
		Tt = (0, c.useCallback)(function (u) {
			P(u)
				? O({ type: "SET_FORMIK_STATE", payload: u })
				: O({
						type: "SET_FORMIK_STATE",
						payload: function () {
							return u;
						},
					});
		}, []),
		_t = (0, c.useCallback)(function (u) {
			O({ type: "SET_STATUS", payload: u });
		}, []),
		St = (0, c.useCallback)(function (u) {
			O({ type: "SET_ISSUBMITTING", payload: u });
		}, []),
		Rr = Y(function () {
			return (
				O({ type: "SUBMIT_ATTEMPT" }),
				z().then(function (u) {
					var p = u instanceof Error,
						m = !p && Object.keys(u).length === 0;
					if (m) {
						var v;
						try {
							if (((v = fi()), v === void 0)) return;
						} catch (g) {
							throw g;
						}
						return Promise.resolve(v)
							.then(function (g) {
								return (N.current && O({ type: "SUBMIT_SUCCESS" }), g);
							})
							.catch(function (g) {
								if (N.current) throw (O({ type: "SUBMIT_FAILURE" }), g);
							});
					} else if (N.current && (O({ type: "SUBMIT_FAILURE" }), p)) throw u;
				})
			);
		}),
		si = Y(function (u) {
			if (
				(u && u.preventDefault && P(u.preventDefault) && u.preventDefault(),
				u && u.stopPropagation && P(u.stopPropagation) && u.stopPropagation(),
				0)
			)
				var p;
			Rr().catch(function (m) {
				console.warn("Warning: An unhandled error was caught from submitForm()", m);
			});
		}),
		At = {
			resetForm: Ne,
			validateForm: z,
			validateField: vt,
			setErrors: yt,
			setFieldError: Ue,
			setFieldTouched: pe,
			setFieldValue: le,
			setStatus: _t,
			setSubmitting: St,
			setTouched: ht,
			setValues: gt,
			setFormikState: Tt,
			submitForm: Rr,
		},
		fi = Y(function () {
			return E(F.values, At);
		}),
		ci = Y(function (u) {
			(u && u.preventDefault && P(u.preventDefault) && u.preventDefault(),
				u && u.stopPropagation && P(u.stopPropagation) && u.stopPropagation(),
				Ne());
		}),
		li = (0, c.useCallback)(
			function (u) {
				return {
					value: b(F.values, u),
					error: b(F.errors, u),
					touched: !!b(F.touched, u),
					initialValue: b(_.current, u),
					initialTouched: !!b(x.current, u),
					initialError: b(R.current, u),
				};
			},
			[F.errors, F.touched, F.values],
		),
		pi = (0, c.useCallback)(
			function (u) {
				return {
					setValue: function (m, v) {
						return le(u, m, v);
					},
					setTouched: function (m, v) {
						return pe(u, m, v);
					},
					setError: function (m) {
						return Ue(u, m);
					},
				};
			},
			[le, pe, Ue],
		),
		di = (0, c.useCallback)(
			function (u) {
				var p = te(u),
					m = p ? u.name : u,
					v = b(F.values, m),
					g = { name: m, value: v, onChange: Nr, onBlur: Pr };
				if (p) {
					var S = u.type,
						D = u.value,
						X = u.as,
						Dr = u.multiple;
					S === "checkbox"
						? D === void 0
							? (g.checked = !!v)
							: ((g.checked = !!(Array.isArray(v) && ~v.indexOf(D))), (g.value = D))
						: S === "radio"
							? ((g.checked = v === D), (g.value = D))
							: X === "select" && Dr && ((g.value = g.value || []), (g.multiple = !0));
				}
				return g;
			},
			[Pr, Nr, F.values],
		),
		Mr = (0, c.useMemo)(
			function () {
				return !(0, re.default)(_.current, F.values);
			},
			[_.current, F.values],
		),
		mi = (0, c.useMemo)(
			function () {
				return typeof s < "u"
					? Mr
						? F.errors && Object.keys(F.errors).length === 0
						: s !== !1 && P(s)
							? s(l)
							: s
					: F.errors && Object.keys(F.errors).length === 0;
			},
			[s, Mr, F.errors, l],
		),
		vi = T({}, F, {
			initialValues: _.current,
			initialErrors: R.current,
			initialTouched: x.current,
			initialStatus: I.current,
			handleBlur: Pr,
			handleChange: Nr,
			handleReset: ci,
			handleSubmit: si,
			resetForm: Ne,
			setErrors: yt,
			setFormikState: Tt,
			setFieldTouched: pe,
			setFieldValue: le,
			setFieldError: Ue,
			setStatus: _t,
			setSubmitting: St,
			setTouched: ht,
			setValues: gt,
			submitForm: Rr,
			validateForm: z,
			validateField: vt,
			isValid: mi,
			dirty: Mr,
			unregisterField: ui,
			registerField: ai,
			getFieldProps: di,
			getFieldMeta: li,
			getFieldHelpers: pi,
			validateOnBlur: n,
			validateOnChange: t,
			validateOnMount: a,
		});
	return vi;
});
/** @line 344 */
(function rT(e) {
	var t = e.validateOnChange,
		r = void 0 === t || t,
		n = e.validateOnBlur,
		o = void 0 === n || n,
		i = e.validateOnMount,
		a = void 0 !== i && i,
		u = e.isInitialValid,
		c = e.enableReinitialize,
		s = void 0 !== c && c,
		l = e.onSubmit,
		f = ro(e, [
			"validateOnChange",
			"validateOnBlur",
			"validateOnMount",
			"isInitialValid",
			"enableReinitialize",
			"onSubmit",
		]),
		p = rr({ validateOnChange: r, validateOnBlur: o, validateOnMount: a, onSubmit: l }, f),
		d = (0, tJ.useRef)(p.initialValues),
		y = (0, tJ.useRef)(p.initialErrors || rE),
		h = (0, tJ.useRef)(p.initialTouched || rO),
		v = (0, tJ.useRef)(p.initialStatus),
		m = (0, tJ.useRef)(!1),
		b = (0, tJ.useRef)({});
	(0, tJ.useEffect)(function () {
		return (
			(m.current = !0),
			function () {
				m.current = !1;
			}
		);
	}, []);
	var _ = (0, tJ.useState)(0)[1],
		g = (0, tJ.useRef)({
			values: tK(p.initialValues),
			errors: tK(p.initialErrors) || rE,
			touched: tK(p.initialTouched) || rO,
			status: tK(p.initialStatus),
			isSubmitting: !1,
			isValidating: !1,
			submitCount: 0,
		}),
		S = g.current,
		j = (0, tJ.useCallback)(function (e) {
			var t = g.current;
			((g.current = (function (e, t) {
				switch (t.type) {
					case "SET_VALUES":
						return rr({}, e, { values: t.payload });
					case "SET_TOUCHED":
						return rr({}, e, { touched: t.payload });
					case "SET_ERRORS":
						if ((0, tQ.default)(e.errors, t.payload)) return e;
						return rr({}, e, { errors: t.payload });
					case "SET_STATUS":
						return rr({}, e, { status: t.payload });
					case "SET_ISSUBMITTING":
						return rr({}, e, { isSubmitting: t.payload });
					case "SET_ISVALIDATING":
						return rr({}, e, { isValidating: t.payload });
					case "SET_FIELD_VALUE":
						return rr({}, e, { values: rS(e.values, t.payload.field, t.payload.value) });
					case "SET_FIELD_TOUCHED":
						return rr({}, e, { touched: rS(e.touched, t.payload.field, t.payload.value) });
					case "SET_FIELD_ERROR":
						return rr({}, e, { errors: rS(e.errors, t.payload.field, t.payload.value) });
					case "RESET_FORM":
						return rr({}, e, t.payload);
					case "SET_FORMIK_STATE":
						return t.payload(e);
					case "SUBMIT_ATTEMPT":
						return rr({}, e, {
							touched: rj(e.values, !0),
							isSubmitting: !0,
							submitCount: e.submitCount + 1,
						});
					case "SUBMIT_FAILURE":
					case "SUBMIT_SUCCESS":
						return rr({}, e, { isSubmitting: !1 });
					default:
						return e;
				}
			})(t, e)),
				t !== g.current &&
					_(function (e) {
						return e + 1;
					}));
		}, []),
		E = (0, tJ.useCallback)(
			function (e, t) {
				return new Promise(function (r, n) {
					var o = p.validate(e, t);
					null == o
						? r(rE)
						: rm(o)
							? o.then(
									function (e) {
										r(e || rE);
									},
									function (e) {
										n(e);
									},
								)
							: r(o);
				});
			},
			[p.validate],
		),
		O = (0, tJ.useCallback)(
			function (e, t) {
				var r = p.validationSchema,
					n = rf(r) ? r(t) : r,
					o = t && n.validateAt ? n.validateAt(t, e) : rk(e, n);
				return new Promise(function (e, t) {
					o.then(
						function () {
							e(rE);
						},
						function (r) {
							"ValidationError" === r.name ? e(rw(r)) : t(r);
						},
					);
				});
			},
			[p.validationSchema],
		),
		A = (0, tJ.useCallback)(function (e, t) {
			return new Promise(function (r) {
				return r(b.current[e].validate(t));
			});
		}, []),
		w = (0, tJ.useCallback)(
			function (e) {
				var t = Object.keys(b.current).filter(function (e) {
					return rf(b.current[e].validate);
				});
				return Promise.all(
					t.length > 0
						? t.map(function (t) {
								return A(t, rg(e, t));
							})
						: [Promise.resolve("DO_NOT_DELETE_YOU_WILL_BE_FIRED")],
				).then(function (e) {
					return e.reduce(function (e, r, n) {
						return ("DO_NOT_DELETE_YOU_WILL_BE_FIRED" === r || (r && (e = rS(e, t[n], r))), e);
					}, {});
				});
			},
			[A],
		),
		k = (0, tJ.useCallback)(
			function (e) {
				return Promise.all([w(e), p.validationSchema ? O(e) : {}, p.validate ? E(e) : {}]).then(
					function (e) {
						var t = e[0],
							r = e[1],
							n = e[2];
						return T.all([t, r, n], { arrayMerge: rC });
					},
				);
			},
			[p.validate, p.validationSchema, w, E, O],
		),
		R = rP(function (e) {
			return (
				void 0 === e && (e = S.values),
				j({ type: "SET_ISVALIDATING", payload: !0 }),
				k(e).then(function (e) {
					return (
						m.current &&
							(j({ type: "SET_ISVALIDATING", payload: !1 }), j({ type: "SET_ERRORS", payload: e })),
						e
					);
				})
			);
		});
	(0, tJ.useEffect)(
		function () {
			a && !0 === m.current && (0, tQ.default)(d.current, p.initialValues) && R(d.current);
		},
		[a, R],
	);
	var C = (0, tJ.useCallback)(
		function (e) {
			var t = e && e.values ? e.values : d.current,
				r = e && e.errors ? e.errors : y.current ? y.current : p.initialErrors || {},
				n = e && e.touched ? e.touched : h.current ? h.current : p.initialTouched || {},
				o = e && e.status ? e.status : v.current ? v.current : p.initialStatus;
			((d.current = t), (y.current = r), (h.current = n), (v.current = o));
			var i = function () {
				j({
					type: "RESET_FORM",
					payload: {
						isSubmitting: !!e && !!e.isSubmitting,
						errors: r,
						touched: n,
						status: o,
						values: t,
						isValidating: !!e && !!e.isValidating,
						submitCount: e && e.submitCount && "number" == typeof e.submitCount ? e.submitCount : 0,
					},
				});
			};
			if (p.onReset) {
				var a = p.onReset(S.values, K);
				rm(a) ? a.then(i) : i();
			} else i();
		},
		[p.initialErrors, p.initialStatus, p.initialTouched, p.onReset],
	);
	((0, tJ.useEffect)(
		function () {
			!0 === m.current &&
				!(0, tQ.default)(d.current, p.initialValues) &&
				s &&
				((d.current = p.initialValues), C(), a && R(d.current));
		},
		[s, p.initialValues, C, a, R],
	),
		(0, tJ.useEffect)(
			function () {
				s &&
					!0 === m.current &&
					!(0, tQ.default)(y.current, p.initialErrors) &&
					((y.current = p.initialErrors || rE),
					j({ type: "SET_ERRORS", payload: p.initialErrors || rE }));
			},
			[s, p.initialErrors],
		),
		(0, tJ.useEffect)(
			function () {
				s &&
					!0 === m.current &&
					!(0, tQ.default)(h.current, p.initialTouched) &&
					((h.current = p.initialTouched || rO),
					j({ type: "SET_TOUCHED", payload: p.initialTouched || rO }));
			},
			[s, p.initialTouched],
		),
		(0, tJ.useEffect)(
			function () {
				s &&
					!0 === m.current &&
					!(0, tQ.default)(v.current, p.initialStatus) &&
					((v.current = p.initialStatus), j({ type: "SET_STATUS", payload: p.initialStatus }));
			},
			[s, p.initialStatus, p.initialTouched],
		));
	var F = rP(function (e) {
			if (b.current[e] && rf(b.current[e].validate)) {
				var t = rg(S.values, e),
					r = b.current[e].validate(t);
				return rm(r)
					? (j({ type: "SET_ISVALIDATING", payload: !0 }),
						r
							.then(function (e) {
								return e;
							})
							.then(function (t) {
								(j({ type: "SET_FIELD_ERROR", payload: { field: e, value: t } }),
									j({ type: "SET_ISVALIDATING", payload: !1 }));
							}))
					: (j({ type: "SET_FIELD_ERROR", payload: { field: e, value: r } }), Promise.resolve(r));
			}
			return p.validationSchema
				? (j({ type: "SET_ISVALIDATING", payload: !0 }),
					O(S.values, e)
						.then(function (e) {
							return e;
						})
						.then(function (t) {
							(j({ type: "SET_FIELD_ERROR", payload: { field: e, value: rg(t, e) } }),
								j({ type: "SET_ISVALIDATING", payload: !1 }));
						}))
				: Promise.resolve();
		}),
		P = (0, tJ.useCallback)(function (e, t) {
			var r = t.validate;
			b.current[e] = { validate: r };
		}, []),
		I = (0, tJ.useCallback)(function (e) {
			delete b.current[e];
		}, []),
		x = rP(function (e, t) {
			return (
				j({ type: "SET_TOUCHED", payload: e }),
				(void 0 === t ? o : t) ? R(S.values) : Promise.resolve()
			);
		}),
		M = (0, tJ.useCallback)(function (e) {
			j({ type: "SET_ERRORS", payload: e });
		}, []),
		$ = rP(function (e, t) {
			var n = rf(e) ? e(S.values) : e;
			return (
				j({ type: "SET_VALUES", payload: n }), (void 0 === t ? r : t) ? R(n) : Promise.resolve()
			);
		}),
		U = (0, tJ.useCallback)(function (e, t) {
			j({ type: "SET_FIELD_ERROR", payload: { field: e, value: t } });
		}, []),
		D = rP(function (e, t, n) {
			var o = rf(t) ? t(rg(S.values, e)) : t;
			return (
				j({ type: "SET_FIELD_VALUE", payload: { field: e, value: o } }),
				(void 0 === n ? r : n) ? R(rS(S.values, e, o)) : Promise.resolve()
			);
		}),
		V = (0, tJ.useCallback)(
			function (e, t) {
				var r,
					n = t,
					o = e;
				if (!ry(e)) {
					e.persist && e.persist();
					var i = e.target ? e.target : e.currentTarget,
						a = i.type,
						u = i.name,
						c = i.id,
						s = i.value,
						l = i.checked,
						f = (i.outerHTML, i.options),
						p = i.multiple;
					((n = t || u || c),
						(o = /number|range/.test(a)
							? isNaN((r = parseFloat(s)))
								? ""
								: r
							: /checkbox/.test(a)
								? (function (e, t, r) {
										if ("boolean" == typeof e) return !!t;
										var n = [],
											o = !1,
											i = -1;
										if (Array.isArray(e)) ((n = e), (o = (i = e.indexOf(r)) >= 0));
										else if (!r || "true" == r || "false" == r) return !!t;
										return t && r && !o
											? n.concat(r)
											: o
												? n.slice(0, i).concat(n.slice(i + 1))
												: n;
									})(rg(S.values, n), l, s)
								: f && p
									? Array.from(f)
											.filter(function (e) {
												return e.selected;
											})
											.map(function (e) {
												return e.value;
											})
									: s));
				}
				n && D(n, o);
			},
			[D, S.values],
		),
		N = rP(function (e) {
			if (ry(e))
				return function (t) {
					return V(t, e);
				};
			V(e);
		}),
		L = rP(function (e, t, r) {
			return (
				void 0 === t && (t = !0),
				j({ type: "SET_FIELD_TOUCHED", payload: { field: e, value: t } }),
				(void 0 === r ? o : r) ? R(S.values) : Promise.resolve()
			);
		}),
		H = (0, tJ.useCallback)(
			function (e, t) {
				e.persist && e.persist();
				var r = e.target,
					n = r.name,
					o = r.id,
					i = (r.outerHTML, t || n || o);
				L(i, !0);
			},
			[L],
		),
		z = rP(function (e) {
			if (ry(e))
				return function (t) {
					return H(t, e);
				};
			H(e);
		}),
		B = (0, tJ.useCallback)(function (e) {
			rf(e)
				? j({ type: "SET_FORMIK_STATE", payload: e })
				: j({
						type: "SET_FORMIK_STATE",
						payload: function () {
							return e;
						},
					});
		}, []),
		W = (0, tJ.useCallback)(function (e) {
			j({ type: "SET_STATUS", payload: e });
		}, []),
		G = (0, tJ.useCallback)(function (e) {
			j({ type: "SET_ISSUBMITTING", payload: e });
		}, []),
		q = rP(function () {
			return (
				j({ type: "SUBMIT_ATTEMPT" }),
				R().then(function (e) {
					var t,
						r = e instanceof Error;
					if (!r && 0 === Object.keys(e).length) {
						try {
							if (((t = J()), void 0 === t)) return;
						} catch (e) {
							throw e;
						}
						return Promise.resolve(t)
							.then(function (e) {
								return (m.current && j({ type: "SUBMIT_SUCCESS" }), e);
							})
							.catch(function (e) {
								if (m.current) throw (j({ type: "SUBMIT_FAILURE" }), e);
							});
					}
					if (m.current && (j({ type: "SUBMIT_FAILURE" }), r)) throw e;
				})
			);
		}),
		Y = rP(function (e) {
			(e && e.preventDefault && rf(e.preventDefault) && e.preventDefault(),
				e && e.stopPropagation && rf(e.stopPropagation) && e.stopPropagation(),
				q().catch(function (e) {
					console.warn("Warning: An unhandled error was caught from submitForm()", e);
				}));
		}),
		K = {
			resetForm: C,
			validateForm: R,
			validateField: F,
			setErrors: M,
			setFieldError: U,
			setFieldTouched: L,
			setFieldValue: D,
			setStatus: W,
			setSubmitting: G,
			setTouched: x,
			setValues: $,
			setFormikState: B,
			submitForm: q,
		},
		J = rP(function () {
			return l(S.values, K);
		}),
		Q = rP(function (e) {
			(e && e.preventDefault && rf(e.preventDefault) && e.preventDefault(),
				e && e.stopPropagation && rf(e.stopPropagation) && e.stopPropagation(),
				C());
		}),
		X = (0, tJ.useCallback)(
			function (e) {
				return {
					value: rg(S.values, e),
					error: rg(S.errors, e),
					touched: !!rg(S.touched, e),
					initialValue: rg(d.current, e),
					initialTouched: !!rg(h.current, e),
					initialError: rg(y.current, e),
				};
			},
			[S.errors, S.touched, S.values],
		),
		Z = (0, tJ.useCallback)(
			function (e) {
				return {
					setValue: function (t, r) {
						return D(e, t, r);
					},
					setTouched: function (t, r) {
						return L(e, t, r);
					},
					setError: function (t) {
						return U(e, t);
					},
				};
			},
			[D, L, U],
		),
		ee = (0, tJ.useCallback)(
			function (e) {
				var t = rp(e),
					r = t ? e.name : e,
					n = rg(S.values, r),
					o = { name: r, value: n, onChange: N, onBlur: z };
				if (t) {
					var i = e.type,
						a = e.value,
						u = e.as,
						c = e.multiple;
					"checkbox" === i
						? void 0 === a
							? (o.checked = !!n)
							: ((o.checked = !!(Array.isArray(n) && ~n.indexOf(a))), (o.value = a))
						: "radio" === i
							? ((o.checked = n === a), (o.value = a))
							: "select" === u && c && ((o.value = o.value || []), (o.multiple = !0));
				}
				return o;
			},
			[z, N, S.values],
		),
		et = (0, tJ.useMemo)(
			function () {
				return !(0, tQ.default)(d.current, S.values);
			},
			[d.current, S.values],
		),
		er = (0, tJ.useMemo)(
			function () {
				return void 0 !== u
					? et
						? S.errors && 0 === Object.keys(S.errors).length
						: !1 !== u && rf(u)
							? u(p)
							: u
					: S.errors && 0 === Object.keys(S.errors).length;
			},
			[u, et, S.errors, p],
		);
	return rr({}, S, {
		initialValues: d.current,
		initialErrors: y.current,
		initialTouched: h.current,
		initialStatus: v.current,
		handleBlur: z,
		handleChange: N,
		handleReset: Q,
		handleSubmit: Y,
		resetForm: C,
		setErrors: M,
		setFormikState: B,
		setFieldTouched: L,
		setFieldValue: D,
		setFieldError: U,
		setStatus: W,
		setSubmitting: G,
		setTouched: x,
		setValues: $,
		submitForm: q,
		validateForm: R,
		validateField: F,
		isValid: er,
		dirty: et,
		unregisterField: I,
		registerField: P,
		getFieldProps: ee,
		getFieldMeta: X,
		getFieldHelpers: Z,
		validateOnBlur: o,
		validateOnChange: r,
		validateOnMount: a,
	});
});
/** @line 398 */
(function (action) {
	var prev = stateRef.current;
	stateRef.current = formikReducer(prev, action);
	if (prev !== stateRef.current)
		setIteration(function (x) {
			return x + 1;
		});
});
/** @line 398 */
(function (u) {
	var p = Ve.current;
	((Ve.current = il(p, u)),
		p !== Ve.current &&
			Ce(function (m) {
				return m + 1;
			}));
});
/** @line 398 */
(function (e) {
	var t = g.current;
	((g.current = (function (e, t) {
		switch (t.type) {
			case "SET_VALUES":
				return rr({}, e, { values: t.payload });
			case "SET_TOUCHED":
				return rr({}, e, { touched: t.payload });
			case "SET_ERRORS":
				if ((0, tQ.default)(e.errors, t.payload)) return e;
				return rr({}, e, { errors: t.payload });
			case "SET_STATUS":
				return rr({}, e, { status: t.payload });
			case "SET_ISSUBMITTING":
				return rr({}, e, { isSubmitting: t.payload });
			case "SET_ISVALIDATING":
				return rr({}, e, { isValidating: t.payload });
			case "SET_FIELD_VALUE":
				return rr({}, e, { values: rS(e.values, t.payload.field, t.payload.value) });
			case "SET_FIELD_TOUCHED":
				return rr({}, e, { touched: rS(e.touched, t.payload.field, t.payload.value) });
			case "SET_FIELD_ERROR":
				return rr({}, e, { errors: rS(e.errors, t.payload.field, t.payload.value) });
			case "RESET_FORM":
				return rr({}, e, t.payload);
			case "SET_FORMIK_STATE":
				return t.payload(e);
			case "SUBMIT_ATTEMPT":
				return rr({}, e, {
					touched: rj(e.values, !0),
					isSubmitting: !0,
					submitCount: e.submitCount + 1,
				});
			case "SUBMIT_FAILURE":
			case "SUBMIT_SUCCESS":
				return rr({}, e, { isSubmitting: !1 });
			default:
				return e;
		}
	})(t, e)),
		t !== g.current &&
			_(function (e) {
				return e + 1;
			}));
});
/** @line 406 */
(function (values, field) {
	return new Promise(function (resolve, reject) {
		var maybePromisedErrors = props.validate(values, field);
		if (maybePromisedErrors == null) {
			resolve(emptyErrors);
		} else if (isPromise(maybePromisedErrors)) {
			maybePromisedErrors.then(
				function (errors) {
					resolve(errors || emptyErrors);
				},
				function (actualException) {
					if (false) {
						console.warn(
							"Warning: An unhandled error was caught during validation in <Formik validate />",
							actualException,
						);
					}
					reject(actualException);
				},
			);
		} else {
			resolve(maybePromisedErrors);
		}
	});
});
/** @line 406 */
(function (u, p) {
	return new Promise(function (m, v) {
		var g = l.validate(u, p);
		g == null
			? m(fe)
			: Ar(g)
				? g.then(
						function (S) {
							m(S || fe);
						},
						function (S) {
							v(S);
						},
					)
				: m(g);
	});
});
/** @line 406 */
(function (e, t) {
	return new Promise(function (r, n) {
		var o = p.validate(e, t);
		null == o
			? r(rE)
			: rm(o)
				? o.then(
						function (e) {
							r(e || rE);
						},
						function (e) {
							n(e);
						},
					)
				: r(o);
	});
});
/** @line 407 */
(function (resolve, reject) {
	var maybePromisedErrors = props.validate(values, field);
	if (maybePromisedErrors == null) {
		resolve(emptyErrors);
	} else if (isPromise(maybePromisedErrors)) {
		maybePromisedErrors.then(
			function (errors) {
				resolve(errors || emptyErrors);
			},
			function (actualException) {
				if (false) {
					console.warn(
						"Warning: An unhandled error was caught during validation in <Formik validate />",
						actualException,
					);
				}
				reject(actualException);
			},
		);
	} else {
		resolve(maybePromisedErrors);
	}
});
/** @line 407 */
(function (m, v) {
	var g = l.validate(u, p);
	g == null
		? m(fe)
		: Ar(g)
			? g.then(
					function (S) {
						m(S || fe);
					},
					function (S) {
						v(S);
					},
				)
			: m(g);
});
/** @line 407 */
(function (r, n) {
	var o = p.validate(e, t);
	null == o
		? r(rE)
		: rm(o)
			? o.then(
					function (e) {
						r(e || rE);
					},
					function (e) {
						n(e);
					},
				)
			: r(o);
});
/** @line 432 */
(function (values, field) {
	var validationSchema = props.validationSchema;
	var schema = isFunction2(validationSchema) ? validationSchema(field) : validationSchema;
	var promise =
		field && schema.validateAt
			? schema.validateAt(field, values)
			: validateYupSchema(values, schema);
	return new Promise(function (resolve, reject) {
		promise.then(
			function () {
				resolve(emptyErrors);
			},
			function (err) {
				if (err.name === "ValidationError") {
					resolve(yupToFormErrors(err));
				} else {
					if (false) {
						console.warn(
							"Warning: An unhandled error was caught during validation in <Formik validationSchema />",
							err,
						);
					}
					reject(err);
				}
			},
		);
	});
});
/** @line 432 */
(function (u, p) {
	var m = l.validationSchema,
		v = P(m) ? m(p) : m,
		g = p && v.validateAt ? v.validateAt(p, u) : Qo(u, v);
	return new Promise(function (S, D) {
		g.then(
			function () {
				S(fe);
			},
			function (X) {
				X.name === "ValidationError" ? S(Jo(X)) : D(X);
			},
		);
	});
});
/** @line 432 */
(function (e, t) {
	var r = p.validationSchema,
		n = rf(r) ? r(t) : r,
		o = t && n.validateAt ? n.validateAt(t, e) : rk(e, n);
	return new Promise(function (e, t) {
		o.then(
			function () {
				e(rE);
			},
			function (r) {
				"ValidationError" === r.name ? e(rw(r)) : t(r);
			},
		);
	});
});
/** @line 436 */
(function (resolve, reject) {
	promise.then(
		function () {
			resolve(emptyErrors);
		},
		function (err) {
			if (err.name === "ValidationError") {
				resolve(yupToFormErrors(err));
			} else {
				if (false) {
					console.warn(
						"Warning: An unhandled error was caught during validation in <Formik validationSchema />",
						err,
					);
				}
				reject(err);
			}
		},
	);
});
/** @line 436 */
(function (S, D) {
	g.then(
		function () {
			S(fe);
		},
		function (X) {
			X.name === "ValidationError" ? S(Jo(X)) : D(X);
		},
	);
});
/** @line 436 */
(function (e, t) {
	o.then(
		function () {
			e(rE);
		},
		function (r) {
			"ValidationError" === r.name ? e(rw(r)) : t(r);
		},
	);
});
/** @line 439 */
(function (err) {
	if (err.name === "ValidationError") {
		resolve(yupToFormErrors(err));
	} else {
		if (false) {
			console.warn(
				"Warning: An unhandled error was caught during validation in <Formik validationSchema />",
				err,
			);
		}
		reject(err);
	}
});
/** @line 462 */
(function (values) {
	var fieldKeysWithValidation = Object.keys(fieldRegistry.current).filter(function (f) {
		return isFunction2(fieldRegistry.current[f].validate);
	});
	var fieldValidations =
		fieldKeysWithValidation.length > 0
			? fieldKeysWithValidation.map(function (f) {
					return runSingleFieldLevelValidation(f, getIn(values, f));
				})
			: [Promise.resolve("DO_NOT_DELETE_YOU_WILL_BE_FIRED")];
	return Promise.all(fieldValidations).then(function (fieldErrorsList) {
		return fieldErrorsList.reduce(function (prev, curr, index) {
			if (curr === "DO_NOT_DELETE_YOU_WILL_BE_FIRED") {
				return prev;
			}
			if (curr) {
				prev = setIn(prev, fieldKeysWithValidation[index], curr);
			}
			return prev;
		}, {});
	});
});
/** @line 462 */
(function (u) {
	var p = Object.keys(V.current).filter(function (v) {
			return P(V.current[v].validate);
		}),
		m =
			p.length > 0
				? p.map(function (v) {
						return dt(v, b(u, v));
					})
				: [Promise.resolve("DO_NOT_DELETE_YOU_WILL_BE_FIRED")];
	return Promise.all(m).then(function (v) {
		return v.reduce(function (g, S, D) {
			return (S === "DO_NOT_DELETE_YOU_WILL_BE_FIRED" || (S && (g = K(g, p[D], S))), g);
		}, {});
	});
});
/** @line 462 */
(function (e) {
	var t = Object.keys(b.current).filter(function (e) {
		return rf(b.current[e].validate);
	});
	return Promise.all(
		t.length > 0
			? t.map(function (t) {
					return A(t, rg(e, t));
				})
			: [Promise.resolve("DO_NOT_DELETE_YOU_WILL_BE_FIRED")],
	).then(function (e) {
		return e.reduce(function (e, r, n) {
			return ("DO_NOT_DELETE_YOU_WILL_BE_FIRED" === r || (r && (e = rS(e, t[n], r))), e);
		}, {});
	});
});
/** @line 471 */
(function (fieldErrorsList) {
	return fieldErrorsList.reduce(function (prev, curr, index) {
		if (curr === "DO_NOT_DELETE_YOU_WILL_BE_FIRED") {
			return prev;
		}
		if (curr) {
			prev = setIn(prev, fieldKeysWithValidation[index], curr);
		}
		return prev;
	}, {});
});
/** @line 471 */
(function (v) {
	return v.reduce(function (g, S, D) {
		return (S === "DO_NOT_DELETE_YOU_WILL_BE_FIRED" || (S && (g = K(g, p[D], S))), g);
	}, {});
});
/** @line 471 */
(function (e) {
	return e.reduce(function (e, r, n) {
		return ("DO_NOT_DELETE_YOU_WILL_BE_FIRED" === r || (r && (e = rS(e, t[n], r))), e);
	}, {});
});
/** @line 486 */
(function (values) {
	return Promise.all([
		runFieldLevelValidations(values),
		props.validationSchema ? runValidationSchema(values) : {},
		props.validate ? runValidateHandler(values) : {},
	]).then(function (_ref2) {
		var fieldErrors = _ref2[0],
			schemaErrors = _ref2[1],
			validateErrors = _ref2[2];
		var combinedErrors = es_default.all([fieldErrors, schemaErrors, validateErrors], {
			arrayMerge,
		});
		return combinedErrors;
	});
});
/** @line 486 */
(function (u) {
	return Promise.all([mt(u), l.validationSchema ? Cr(u) : {}, l.validate ? pt(u) : {}]).then(
		function (p) {
			var m = p[0],
				v = p[1],
				g = p[2],
				S = $e.all([m, v, g], { arrayMerge: al });
			return S;
		},
	);
});
/** @line 486 */
(function (e) {
	return Promise.all([w(e), p.validationSchema ? O(e) : {}, p.validate ? E(e) : {}]).then(
		function (e) {
			var t = e[0],
				r = e[1],
				n = e[2];
			return T.all([t, r, n], { arrayMerge: rC });
		},
	);
});
/** @line 487 */
(function (_ref2) {
	var fieldErrors = _ref2[0],
		schemaErrors = _ref2[1],
		validateErrors = _ref2[2];
	var combinedErrors = es_default.all([fieldErrors, schemaErrors, validateErrors], {
		arrayMerge,
	});
	return combinedErrors;
});
/** @line 487 */
(function (p) {
	var m = p[0],
		v = p[1],
		g = p[2],
		S = $e.all([m, v, g], { arrayMerge: al });
	return S;
});
/** @line 487 */
(function (e) {
	var t = e[0],
		r = e[1],
		n = e[2];
	return T.all([t, r, n], { arrayMerge: rC });
});
/** @line 498 */
(function (values) {
	if (values === void 0) {
		values = state.values;
	}
	dispatch({
		type: "SET_ISVALIDATING",
		payload: true,
	});
	return runAllValidations(values).then(function (combinedErrors) {
		if (!!isMounted.current) {
			dispatch({
				type: "SET_ISVALIDATING",
				payload: false,
			});
			dispatch({
				type: "SET_ERRORS",
				payload: combinedErrors,
			});
		}
		return combinedErrors;
	});
});
/** @line 498 */
(function (u) {
	return (
		u === void 0 && (u = F.values),
		O({ type: "SET_ISVALIDATING", payload: !0 }),
		ii(u).then(function (p) {
			return (
				N.current &&
					(O({ type: "SET_ISVALIDATING", payload: !1 }), O({ type: "SET_ERRORS", payload: p })),
				p
			);
		})
	);
});
/** @line 498 */
(function (e) {
	return (
		void 0 === e && (e = S.values),
		j({ type: "SET_ISVALIDATING", payload: !0 }),
		k(e).then(function (e) {
			return (
				m.current &&
					(j({ type: "SET_ISVALIDATING", payload: !1 }), j({ type: "SET_ERRORS", payload: e })),
				e
			);
		})
	);
});
/** @line 507 */
(function (combinedErrors) {
	if (!!isMounted.current) {
		dispatch({
			type: "SET_ISVALIDATING",
			payload: false,
		});
		dispatch({
			type: "SET_ERRORS",
			payload: combinedErrors,
		});
	}
	return combinedErrors;
});
/** @line 522 */
(function () {
	if (
		validateOnMount &&
		isMounted.current === true &&
		(0, import_react_fast_compare.default)(initialValues.current, props.initialValues)
	) {
		validateFormWithHighPriority(initialValues.current);
	}
});
/** @line 522 */
(function () {
	a && N.current === !0 && (0, re.default)(_.current, l.initialValues) && z(_.current);
});
/** @line 522 */
(function () {
	a && !0 === m.current && (0, tQ.default)(d.current, p.initialValues) && R(d.current);
});
/** @line 527 */
(function (nextState) {
	var values = nextState && nextState.values ? nextState.values : initialValues.current;
	var errors =
		nextState && nextState.errors
			? nextState.errors
			: initialErrors.current
				? initialErrors.current
				: props.initialErrors || {};
	var touched =
		nextState && nextState.touched
			? nextState.touched
			: initialTouched.current
				? initialTouched.current
				: props.initialTouched || {};
	var status =
		nextState && nextState.status
			? nextState.status
			: initialStatus.current
				? initialStatus.current
				: props.initialStatus;
	initialValues.current = values;
	initialErrors.current = errors;
	initialTouched.current = touched;
	initialStatus.current = status;
	var dispatchFn = function dispatchFn2() {
		dispatch({
			type: "RESET_FORM",
			payload: {
				isSubmitting: !!nextState && !!nextState.isSubmitting,
				errors,
				touched,
				status,
				values,
				isValidating: !!nextState && !!nextState.isValidating,
				submitCount:
					!!nextState && !!nextState.submitCount && typeof nextState.submitCount === "number"
						? nextState.submitCount
						: 0,
			},
		});
	};
	if (props.onReset) {
		var maybePromisedOnReset = props.onReset(state.values, imperativeMethods);
		if (isPromise(maybePromisedOnReset)) {
			maybePromisedOnReset.then(dispatchFn);
		} else {
			dispatchFn();
		}
	} else {
		dispatchFn();
	}
});
/** @line 527 */
(function (u) {
	var p = u && u.values ? u.values : _.current,
		m = u && u.errors ? u.errors : R.current ? R.current : l.initialErrors || {},
		v = u && u.touched ? u.touched : x.current ? x.current : l.initialTouched || {},
		g = u && u.status ? u.status : I.current ? I.current : l.initialStatus;
	((_.current = p), (R.current = m), (x.current = v), (I.current = g));
	var S = function () {
		O({
			type: "RESET_FORM",
			payload: {
				isSubmitting: !!u && !!u.isSubmitting,
				errors: m,
				touched: v,
				status: g,
				values: p,
				isValidating: !!u && !!u.isValidating,
				submitCount: u && u.submitCount && typeof u.submitCount == "number" ? u.submitCount : 0,
			},
		});
	};
	if (l.onReset) {
		var D = l.onReset(F.values, At);
		Ar(D) ? D.then(S) : S();
	} else S();
});
/** @line 527 */
(function (e) {
	var t = e && e.values ? e.values : d.current,
		r = e && e.errors ? e.errors : y.current ? y.current : p.initialErrors || {},
		n = e && e.touched ? e.touched : h.current ? h.current : p.initialTouched || {},
		o = e && e.status ? e.status : v.current ? v.current : p.initialStatus;
	((d.current = t), (y.current = r), (h.current = n), (v.current = o));
	var i = function () {
		j({
			type: "RESET_FORM",
			payload: {
				isSubmitting: !!e && !!e.isSubmitting,
				errors: r,
				touched: n,
				status: o,
				values: t,
				isValidating: !!e && !!e.isValidating,
				submitCount: e && e.submitCount && "number" == typeof e.submitCount ? e.submitCount : 0,
			},
		});
	};
	if (p.onReset) {
		var a = p.onReset(S.values, K);
		rm(a) ? a.then(i) : i();
	} else i();
});
/** @line 537 */
(function dispatchFn2() {
	dispatch({
		type: "RESET_FORM",
		payload: {
			isSubmitting: !!nextState && !!nextState.isSubmitting,
			errors,
			touched,
			status,
			values,
			isValidating: !!nextState && !!nextState.isValidating,
			submitCount:
				!!nextState && !!nextState.submitCount && typeof nextState.submitCount === "number"
					? nextState.submitCount
					: 0,
		},
	});
});
/** @line 537 */
(function () {
	O({
		type: "RESET_FORM",
		payload: {
			isSubmitting: !!u && !!u.isSubmitting,
			errors: m,
			touched: v,
			status: g,
			values: p,
			isValidating: !!u && !!u.isValidating,
			submitCount: u && u.submitCount && typeof u.submitCount == "number" ? u.submitCount : 0,
		},
	});
});
/** @line 537 */
(function () {
	j({
		type: "RESET_FORM",
		payload: {
			isSubmitting: !!e && !!e.isSubmitting,
			errors: r,
			touched: n,
			status: o,
			values: t,
			isValidating: !!e && !!e.isValidating,
			submitCount: e && e.submitCount && "number" == typeof e.submitCount ? e.submitCount : 0,
		},
	});
});
/** @line 564 */
(function () {
	if (
		isMounted.current === true &&
		!(0, import_react_fast_compare.default)(initialValues.current, props.initialValues)
	) {
		if (enableReinitialize) {
			initialValues.current = props.initialValues;
			resetForm();
			if (validateOnMount) {
				validateFormWithHighPriority(initialValues.current);
			}
		}
	}
});
/** @line 564 */
(function () {
	N.current === !0 &&
		!(0, re.default)(_.current, l.initialValues) &&
		d &&
		((_.current = l.initialValues), Ne(), a && z(_.current));
});
/** @line 564 */
(function () {
	!0 === m.current &&
		!(0, tQ.default)(d.current, p.initialValues) &&
		s &&
		((d.current = p.initialValues), C(), a && R(d.current));
});
/** @line 576 */
(function () {
	if (
		enableReinitialize &&
		isMounted.current === true &&
		!(0, import_react_fast_compare.default)(initialErrors.current, props.initialErrors)
	) {
		initialErrors.current = props.initialErrors || emptyErrors;
		dispatch({
			type: "SET_ERRORS",
			payload: props.initialErrors || emptyErrors,
		});
	}
});
/** @line 576 */
(function () {
	d &&
		N.current === !0 &&
		!(0, re.default)(R.current, l.initialErrors) &&
		((R.current = l.initialErrors || fe),
		O({ type: "SET_ERRORS", payload: l.initialErrors || fe }));
});
/** @line 576 */
(function () {
	s &&
		!0 === m.current &&
		!(0, tQ.default)(y.current, p.initialErrors) &&
		((y.current = p.initialErrors || rE),
		j({ type: "SET_ERRORS", payload: p.initialErrors || rE }));
});
/** @line 585 */
(function () {
	if (
		enableReinitialize &&
		isMounted.current === true &&
		!(0, import_react_fast_compare.default)(initialTouched.current, props.initialTouched)
	) {
		initialTouched.current = props.initialTouched || emptyTouched;
		dispatch({
			type: "SET_TOUCHED",
			payload: props.initialTouched || emptyTouched,
		});
	}
});
/** @line 585 */
(function () {
	d &&
		N.current === !0 &&
		!(0, re.default)(x.current, l.initialTouched) &&
		((x.current = l.initialTouched || _r),
		O({ type: "SET_TOUCHED", payload: l.initialTouched || _r }));
});
/** @line 585 */
(function () {
	s &&
		!0 === m.current &&
		!(0, tQ.default)(h.current, p.initialTouched) &&
		((h.current = p.initialTouched || rO),
		j({ type: "SET_TOUCHED", payload: p.initialTouched || rO }));
});
/** @line 594 */
(function () {
	if (
		enableReinitialize &&
		isMounted.current === true &&
		!(0, import_react_fast_compare.default)(initialStatus.current, props.initialStatus)
	) {
		initialStatus.current = props.initialStatus;
		dispatch({
			type: "SET_STATUS",
			payload: props.initialStatus,
		});
	}
});
/** @line 594 */
(function () {
	d &&
		N.current === !0 &&
		!(0, re.default)(I.current, l.initialStatus) &&
		((I.current = l.initialStatus), O({ type: "SET_STATUS", payload: l.initialStatus }));
});
/** @line 594 */
(function () {
	s &&
		!0 === m.current &&
		!(0, tQ.default)(v.current, p.initialStatus) &&
		((v.current = p.initialStatus), j({ type: "SET_STATUS", payload: p.initialStatus }));
});
/** @line 603 */
(function (name) {
	if (fieldRegistry.current[name] && isFunction2(fieldRegistry.current[name].validate)) {
		var value = getIn(state.values, name);
		var maybePromise = fieldRegistry.current[name].validate(value);
		if (isPromise(maybePromise)) {
			dispatch({
				type: "SET_ISVALIDATING",
				payload: true,
			});
			return maybePromise
				.then(function (x) {
					return x;
				})
				.then(function (error) {
					dispatch({
						type: "SET_FIELD_ERROR",
						payload: {
							field: name,
							value: error,
						},
					});
					dispatch({
						type: "SET_ISVALIDATING",
						payload: false,
					});
				});
		} else {
			dispatch({
				type: "SET_FIELD_ERROR",
				payload: {
					field: name,
					value: maybePromise,
				},
			});
			return Promise.resolve(maybePromise);
		}
	} else if (props.validationSchema) {
		dispatch({
			type: "SET_ISVALIDATING",
			payload: true,
		});
		return runValidationSchema(state.values, name)
			.then(function (x) {
				return x;
			})
			.then(function (error) {
				dispatch({
					type: "SET_FIELD_ERROR",
					payload: {
						field: name,
						value: getIn(error, name),
					},
				});
				dispatch({
					type: "SET_ISVALIDATING",
					payload: false,
				});
			});
	}
	return Promise.resolve();
});
/** @line 603 */
(function (u) {
	if (V.current[u] && P(V.current[u].validate)) {
		var p = b(F.values, u),
			m = V.current[u].validate(p);
		return Ar(m)
			? (O({ type: "SET_ISVALIDATING", payload: !0 }),
				m
					.then(function (v) {
						return v;
					})
					.then(function (v) {
						(O({ type: "SET_FIELD_ERROR", payload: { field: u, value: v } }),
							O({ type: "SET_ISVALIDATING", payload: !1 }));
					}))
			: (O({ type: "SET_FIELD_ERROR", payload: { field: u, value: m } }), Promise.resolve(m));
	} else if (l.validationSchema)
		return (
			O({ type: "SET_ISVALIDATING", payload: !0 }),
			Cr(F.values, u)
				.then(function (v) {
					return v;
				})
				.then(function (v) {
					(O({ type: "SET_FIELD_ERROR", payload: { field: u, value: b(v, u) } }),
						O({ type: "SET_ISVALIDATING", payload: !1 }));
				})
		);
	return Promise.resolve();
});
/** @line 603 */
(function (e) {
	if (b.current[e] && rf(b.current[e].validate)) {
		var t = rg(S.values, e),
			r = b.current[e].validate(t);
		return rm(r)
			? (j({ type: "SET_ISVALIDATING", payload: !0 }),
				r
					.then(function (e) {
						return e;
					})
					.then(function (t) {
						(j({ type: "SET_FIELD_ERROR", payload: { field: e, value: t } }),
							j({ type: "SET_ISVALIDATING", payload: !1 }));
					}))
			: (j({ type: "SET_FIELD_ERROR", payload: { field: e, value: r } }), Promise.resolve(r));
	}
	return p.validationSchema
		? (j({ type: "SET_ISVALIDATING", payload: !0 }),
			O(S.values, e)
				.then(function (e) {
					return e;
				})
				.then(function (t) {
					(j({ type: "SET_FIELD_ERROR", payload: { field: e, value: rg(t, e) } }),
						j({ type: "SET_ISVALIDATING", payload: !1 }));
				}))
		: Promise.resolve();
});
/** @line 649 */
(function (error) {
	dispatch({
		type: "SET_FIELD_ERROR",
		payload: {
			field: name,
			value: getIn(error, name),
		},
	});
	dispatch({
		type: "SET_ISVALIDATING",
		payload: false,
	});
});
/** @line 649 */
(function (v) {
	(O({ type: "SET_FIELD_ERROR", payload: { field: u, value: b(v, u) } }),
		O({ type: "SET_ISVALIDATING", payload: !1 }));
});
/** @line 675 */
(function (touched, shouldValidate) {
	dispatch({
		type: "SET_TOUCHED",
		payload: touched,
	});
	var willValidate = shouldValidate === void 0 ? validateOnBlur : shouldValidate;
	return willValidate ? validateFormWithHighPriority(state.values) : Promise.resolve();
});
/** @line 675 */
(function (e, t) {
	return (
		j({ type: "SET_TOUCHED", payload: e }), (void 0 === t ? o : t) ? R(S.values) : Promise.resolve()
	);
});
/** @line 689 */
(function (values, shouldValidate) {
	var resolvedValues = isFunction2(values) ? values(state.values) : values;
	dispatch({
		type: "SET_VALUES",
		payload: resolvedValues,
	});
	var willValidate = shouldValidate === void 0 ? validateOnChange : shouldValidate;
	return willValidate ? validateFormWithHighPriority(resolvedValues) : Promise.resolve();
});
/** @line 689 */
(function (e, t) {
	var n = rf(e) ? e(S.values) : e;
	return (j({ type: "SET_VALUES", payload: n }), (void 0 === t ? r : t) ? R(n) : Promise.resolve());
});
/** @line 707 */
(function (field, value, shouldValidate) {
	var resolvedValue = isFunction2(value) ? value(getIn(state.values, field)) : value;
	dispatch({
		type: "SET_FIELD_VALUE",
		payload: {
			field,
			value: resolvedValue,
		},
	});
	var willValidate = shouldValidate === void 0 ? validateOnChange : shouldValidate;
	return willValidate
		? validateFormWithHighPriority(setIn(state.values, field, resolvedValue))
		: Promise.resolve();
});
/** @line 707 */
(function (e, t, n) {
	var o = rf(t) ? t(rg(S.values, e)) : t;
	return (
		j({ type: "SET_FIELD_VALUE", payload: { field: e, value: o } }),
		(void 0 === n ? r : n) ? R(rS(S.values, e, o)) : Promise.resolve()
	);
});
/** @line 719 */
(function (eventOrTextValue, maybePath) {
	var field = maybePath;
	var val = eventOrTextValue;
	var parsed;
	if (!isString(eventOrTextValue)) {
		if (eventOrTextValue.persist) {
			eventOrTextValue.persist();
		}
		var target = eventOrTextValue.target ? eventOrTextValue.target : eventOrTextValue.currentTarget;
		var type = target.type,
			name = target.name,
			id = target.id,
			value = target.value,
			checked = target.checked,
			outerHTML = target.outerHTML,
			options = target.options,
			multiple = target.multiple;
		field = maybePath ? maybePath : name ? name : id;
		if (!field && false) {
			warnAboutMissingIdentifier({
				htmlContent: outerHTML,
				documentationAnchorLink: "handlechange-e-reactchangeeventany--void",
				handlerName: "handleChange",
			});
		}
		val = /number|range/.test(type)
			? ((parsed = parseFloat(value)), isNaN(parsed) ? "" : parsed)
			: /checkbox/.test(type)
				? getValueForCheckbox(getIn(state.values, field), checked, value)
				: options && multiple
					? getSelectedValues(options)
					: value;
	}
	if (field) {
		setFieldValue(field, val);
	}
});
/** @line 719 */
(function (u, p) {
	var m = p,
		v = u,
		g;
	if (!Sr(u)) {
		u.persist && u.persist();
		var S = u.target ? u.target : u.currentTarget,
			D = S.type,
			X = S.name,
			Dr = S.id,
			Lr = S.value,
			hi = S.checked,
			gl = S.outerHTML,
			Ft = S.options,
			yi = S.multiple;
		((m = p || X || Dr),
			(v = /number|range/.test(D)
				? ((g = parseFloat(Lr)), isNaN(g) ? "" : g)
				: /checkbox/.test(D)
					? sl(b(F.values, m), hi, Lr)
					: Ft && yi
						? ul(Ft)
						: Lr));
	}
	m && le(m, v);
});
/** @line 719 */
(function (e, t) {
	var r,
		n = t,
		o = e;
	if (!ry(e)) {
		e.persist && e.persist();
		var i = e.target ? e.target : e.currentTarget,
			a = i.type,
			u = i.name,
			c = i.id,
			s = i.value,
			l = i.checked,
			f = (i.outerHTML, i.options),
			p = i.multiple;
		((n = t || u || c),
			(o = /number|range/.test(a)
				? isNaN((r = parseFloat(s)))
					? ""
					: r
				: /checkbox/.test(a)
					? (function (e, t, r) {
							if ("boolean" == typeof e) return !!t;
							var n = [],
								o = !1,
								i = -1;
							if (Array.isArray(e)) ((n = e), (o = (i = e.indexOf(r)) >= 0));
							else if (!r || "true" == r || "false" == r) return !!t;
							return t && r && !o ? n.concat(r) : o ? n.slice(0, i).concat(n.slice(i + 1)) : n;
						})(rg(S.values, n), l, s)
					: f && p
						? Array.from(f)
								.filter(function (e) {
									return e.selected;
								})
								.map(function (e) {
									return e.value;
								})
						: s));
	}
	n && D(n, o);
});
/** @line 773 */
(function (field, touched, shouldValidate) {
	if (touched === void 0) {
		touched = true;
	}
	dispatch({
		type: "SET_FIELD_TOUCHED",
		payload: {
			field,
			value: touched,
		},
	});
	var willValidate = shouldValidate === void 0 ? validateOnBlur : shouldValidate;
	return willValidate ? validateFormWithHighPriority(state.values) : Promise.resolve();
});
/** @line 773 */
(function (u, p, m) {
	(p === void 0 && (p = !0), O({ type: "SET_FIELD_TOUCHED", payload: { field: u, value: p } }));
	var v = m === void 0 ? n : m;
	return v ? z(F.values) : Promise.resolve();
});
/** @line 773 */
(function (e, t, r) {
	return (
		void 0 === t && (t = !0),
		j({ type: "SET_FIELD_TOUCHED", payload: { field: e, value: t } }),
		(void 0 === r ? o : r) ? R(S.values) : Promise.resolve()
	);
});
/** @line 788 */
(function (e, path) {
	if (e.persist) {
		e.persist();
	}
	var _e$target = e.target,
		name = _e$target.name,
		id = _e$target.id,
		outerHTML = _e$target.outerHTML;
	var field = path ? path : name ? name : id;
	if (!field && false) {
		warnAboutMissingIdentifier({
			htmlContent: outerHTML,
			documentationAnchorLink: "handleblur-e-any--void",
			handlerName: "handleBlur",
		});
	}
	setFieldTouched(field, true);
});
/** @line 788 */
(function (u, p) {
	u.persist && u.persist();
	var m = u.target,
		v = m.name,
		g = m.id,
		S = m.outerHTML,
		D = p || v || g;
	pe(D, !0);
});
/** @line 788 */
(function (e, t) {
	e.persist && e.persist();
	var r = e.target,
		n = r.name,
		o = r.id,
		i = (r.outerHTML, t || n || o);
	L(i, !0);
});
/** @line 818 */
(function (stateOrCb) {
	if (isFunction2(stateOrCb)) {
		dispatch({
			type: "SET_FORMIK_STATE",
			payload: stateOrCb,
		});
	} else {
		dispatch({
			type: "SET_FORMIK_STATE",
			payload: function payload() {
				return stateOrCb;
			},
		});
	}
});
/** @line 845 */
(function () {
	dispatch({
		type: "SUBMIT_ATTEMPT",
	});
	return validateFormWithHighPriority().then(function (combinedErrors) {
		var isInstanceOfError = combinedErrors instanceof Error;
		var isActuallyValid = !isInstanceOfError && Object.keys(combinedErrors).length === 0;
		if (isActuallyValid) {
			var promiseOrUndefined;
			try {
				promiseOrUndefined = executeSubmit();
				if (promiseOrUndefined === void 0) {
					return;
				}
			} catch (error) {
				throw error;
			}
			return Promise.resolve(promiseOrUndefined)
				.then(function (result) {
					if (!!isMounted.current) {
						dispatch({
							type: "SUBMIT_SUCCESS",
						});
					}
					return result;
				})
				["catch"](function (_errors) {
					if (!!isMounted.current) {
						dispatch({
							type: "SUBMIT_FAILURE",
						});
						throw _errors;
					}
				});
		} else if (!!isMounted.current) {
			dispatch({
				type: "SUBMIT_FAILURE",
			});
			if (isInstanceOfError) {
				throw combinedErrors;
			}
		}
		return;
	});
});
/** @line 845 */
(function () {
	return (
		O({ type: "SUBMIT_ATTEMPT" }),
		z().then(function (u) {
			var p = u instanceof Error,
				m = !p && Object.keys(u).length === 0;
			if (m) {
				var v;
				try {
					if (((v = fi()), v === void 0)) return;
				} catch (g) {
					throw g;
				}
				return Promise.resolve(v)
					.then(function (g) {
						return (N.current && O({ type: "SUBMIT_SUCCESS" }), g);
					})
					.catch(function (g) {
						if (N.current) throw (O({ type: "SUBMIT_FAILURE" }), g);
					});
			} else if (N.current && (O({ type: "SUBMIT_FAILURE" }), p)) throw u;
		})
	);
});
/** @line 845 */
(function () {
	return (
		j({ type: "SUBMIT_ATTEMPT" }),
		R().then(function (e) {
			var t,
				r = e instanceof Error;
			if (!r && 0 === Object.keys(e).length) {
				try {
					if (((t = J()), void 0 === t)) return;
				} catch (e) {
					throw e;
				}
				return Promise.resolve(t)
					.then(function (e) {
						return (m.current && j({ type: "SUBMIT_SUCCESS" }), e);
					})
					.catch(function (e) {
						if (m.current) throw (j({ type: "SUBMIT_FAILURE" }), e);
					});
			}
			if (m.current && (j({ type: "SUBMIT_FAILURE" }), r)) throw e;
		})
	);
});
/** @line 849 */
(function (combinedErrors) {
	var isInstanceOfError = combinedErrors instanceof Error;
	var isActuallyValid = !isInstanceOfError && Object.keys(combinedErrors).length === 0;
	if (isActuallyValid) {
		var promiseOrUndefined;
		try {
			promiseOrUndefined = executeSubmit();
			if (promiseOrUndefined === void 0) {
				return;
			}
		} catch (error) {
			throw error;
		}
		return Promise.resolve(promiseOrUndefined)
			.then(function (result) {
				if (!!isMounted.current) {
					dispatch({
						type: "SUBMIT_SUCCESS",
					});
				}
				return result;
			})
			["catch"](function (_errors) {
				if (!!isMounted.current) {
					dispatch({
						type: "SUBMIT_FAILURE",
					});
					throw _errors;
				}
			});
	} else if (!!isMounted.current) {
		dispatch({
			type: "SUBMIT_FAILURE",
		});
		if (isInstanceOfError) {
			throw combinedErrors;
		}
	}
	return;
});
/** @line 849 */
(function (u) {
	var p = u instanceof Error,
		m = !p && Object.keys(u).length === 0;
	if (m) {
		var v;
		try {
			if (((v = fi()), v === void 0)) return;
		} catch (g) {
			throw g;
		}
		return Promise.resolve(v)
			.then(function (g) {
				return (N.current && O({ type: "SUBMIT_SUCCESS" }), g);
			})
			.catch(function (g) {
				if (N.current) throw (O({ type: "SUBMIT_FAILURE" }), g);
			});
	} else if (N.current && (O({ type: "SUBMIT_FAILURE" }), p)) throw u;
});
/** @line 849 */
(function (e) {
	var t,
		r = e instanceof Error;
	if (!r && 0 === Object.keys(e).length) {
		try {
			if (((t = J()), void 0 === t)) return;
		} catch (e) {
			throw e;
		}
		return Promise.resolve(t)
			.then(function (e) {
				return (m.current && j({ type: "SUBMIT_SUCCESS" }), e);
			})
			.catch(function (e) {
				if (m.current) throw (j({ type: "SUBMIT_FAILURE" }), e);
			});
	}
	if (m.current && (j({ type: "SUBMIT_FAILURE" }), r)) throw e;
});
/** @line 915 */
(function (e) {
	if (e && e.preventDefault && isFunction2(e.preventDefault)) {
		e.preventDefault();
	}
	if (e && e.stopPropagation && isFunction2(e.stopPropagation)) {
		e.stopPropagation();
	}
	if (false) {
		var activeElement = getActiveElement();
		if (activeElement !== null && activeElement instanceof HTMLButtonElement) {
			!(activeElement.attributes && activeElement.attributes.getNamedItem("type"))
				? false
					? tiny_warning_esm_default(
							false,
							'You submitted a Formik form using a button with an unspecified `type` attribute.  Most browsers default button elements to `type="submit"`. If this is not a submit button, please add `type="button"`.',
						)
					: tiny_warning_esm_default(false)
				: void 0;
		}
	}
	submitForm()["catch"](function (reason) {
		console.warn("Warning: An unhandled error was caught from submitForm()", reason);
	});
});
/** @line 915 */
(function (u) {
	if (
		(u && u.preventDefault && P(u.preventDefault) && u.preventDefault(),
		u && u.stopPropagation && P(u.stopPropagation) && u.stopPropagation(),
		0)
	)
		var p;
	Rr().catch(function (m) {
		console.warn("Warning: An unhandled error was caught from submitForm()", m);
	});
});
/** @line 915 */
(function (e) {
	(e && e.preventDefault && rf(e.preventDefault) && e.preventDefault(),
		e && e.stopPropagation && rf(e.stopPropagation) && e.stopPropagation(),
		q().catch(function (e) {
			console.warn("Warning: An unhandled error was caught from submitForm()", e);
		}));
});
/** @line 959 */
(function (e) {
	if (e && e.preventDefault && isFunction2(e.preventDefault)) {
		e.preventDefault();
	}
	if (e && e.stopPropagation && isFunction2(e.stopPropagation)) {
		e.stopPropagation();
	}
	resetForm();
});
/** @line 959 */
(function (u) {
	(u && u.preventDefault && P(u.preventDefault) && u.preventDefault(),
		u && u.stopPropagation && P(u.stopPropagation) && u.stopPropagation(),
		Ne());
});
/** @line 970 */
(function (name) {
	return {
		value: getIn(state.values, name),
		error: getIn(state.errors, name),
		touched: !!getIn(state.touched, name),
		initialValue: getIn(initialValues.current, name),
		initialTouched: !!getIn(initialTouched.current, name),
		initialError: getIn(initialErrors.current, name),
	};
});
/** @line 980 */
(function (name) {
	return {
		setValue: function setValue(value, shouldValidate) {
			return setFieldValue(name, value, shouldValidate);
		},
		setTouched: function setTouched2(value, shouldValidate) {
			return setFieldTouched(name, value, shouldValidate);
		},
		setError: function setError(value) {
			return setFieldError(name, value);
		},
	};
});
/** @line 980 */
(function (u) {
	return {
		setValue: function (m, v) {
			return le(u, m, v);
		},
		setTouched: function (m, v) {
			return pe(u, m, v);
		},
		setError: function (m) {
			return Ue(u, m);
		},
	};
});
/** @line 993 */
(function (nameOrOptions) {
	var isAnObject = isObject2(nameOrOptions);
	var name = isAnObject ? nameOrOptions.name : nameOrOptions;
	var valueState = getIn(state.values, name);
	var field = {
		name,
		value: valueState,
		onChange: handleChange,
		onBlur: handleBlur,
	};
	if (isAnObject) {
		var type = nameOrOptions.type,
			valueProp = nameOrOptions.value,
			is = nameOrOptions.as,
			multiple = nameOrOptions.multiple;
		if (type === "checkbox") {
			if (valueProp === void 0) {
				field.checked = !!valueState;
			} else {
				field.checked = !!(Array.isArray(valueState) && ~valueState.indexOf(valueProp));
				field.value = valueProp;
			}
		} else if (type === "radio") {
			field.checked = valueState === valueProp;
			field.value = valueProp;
		} else if (is === "select" && multiple) {
			field.value = field.value || [];
			field.multiple = true;
		}
	}
	return field;
});
/** @line 993 */
(function (u) {
	var p = te(u),
		m = p ? u.name : u,
		v = b(F.values, m),
		g = { name: m, value: v, onChange: Nr, onBlur: Pr };
	if (p) {
		var S = u.type,
			D = u.value,
			X = u.as,
			Dr = u.multiple;
		S === "checkbox"
			? D === void 0
				? (g.checked = !!v)
				: ((g.checked = !!(Array.isArray(v) && ~v.indexOf(D))), (g.value = D))
			: S === "radio"
				? ((g.checked = v === D), (g.value = D))
				: X === "select" && Dr && ((g.value = g.value || []), (g.multiple = !0));
	}
	return g;
});
/** @line 993 */
(function (e) {
	var t = rp(e),
		r = t ? e.name : e,
		n = rg(S.values, r),
		o = { name: r, value: n, onChange: N, onBlur: z };
	if (t) {
		var i = e.type,
			a = e.value,
			u = e.as,
			c = e.multiple;
		"checkbox" === i
			? void 0 === a
				? (o.checked = !!n)
				: ((o.checked = !!(Array.isArray(n) && ~n.indexOf(a))), (o.value = a))
			: "radio" === i
				? ((o.checked = n === a), (o.value = a))
				: "select" === u && c && ((o.value = o.value || []), (o.multiple = !0));
	}
	return o;
});
/** @line 1031 */
(function () {
	return typeof isInitialValid !== "undefined"
		? dirty
			? state.errors && Object.keys(state.errors).length === 0
			: isInitialValid !== false && isFunction2(isInitialValid)
				? isInitialValid(props)
				: isInitialValid
		: state.errors && Object.keys(state.errors).length === 0;
});
/** @line 1031 */
(function () {
	return typeof s < "u"
		? Mr
			? F.errors && Object.keys(F.errors).length === 0
			: s !== !1 && P(s)
				? s(l)
				: s
		: F.errors && Object.keys(F.errors).length === 0;
});
/** @line 1031 */
(function () {
	return void 0 !== u
		? et
			? S.errors && 0 === Object.keys(S.errors).length
			: !1 !== u && rf(u)
				? u(p)
				: u
		: S.errors && 0 === Object.keys(S.errors).length;
});
/** @line 1071 */
(function Formik(props) {
	var formikbag = useFormik(props);
	var component = props.component,
		children = props.children,
		render = props.render,
		innerRef = props.innerRef;
	(0, import_react.useImperativeHandle)(innerRef, function () {
		return formikbag;
	});
	if (false) {
		(0, import_react.useEffect)(function () {
			!!props.render
				? false
					? tiny_warning_esm_default(
							false,
							"<Formik render> has been deprecated and will be removed in future versions of Formik. Please use a child callback function instead. To get rid of this warning, replace <Formik render={(props) => ...} /> with <Formik>{(props) => ...}</Formik>",
						)
					: tiny_warning_esm_default(false)
				: void 0;
		}, []);
	}
	return (0, import_react.createElement)(
		FormikProvider,
		{
			value: formikbag,
		},
		component
			? (0, import_react.createElement)(component, formikbag)
			: render
				? render(formikbag)
				: children
					? isFunction2(children)
						? children(formikbag)
						: !isEmptyChildren(children)
							? import_react.Children.only(children)
							: null
					: null,
	);
});
/** @line 1071 */
(function Zo(e) {
	var r = Xo(e),
		t = e.component,
		o = e.children,
		n = e.render,
		i = e.innerRef;
	return (
		(0, c.useImperativeHandle)(i, function () {
			return r;
		}),
		(0, c.createElement)(
			Ko,
			{ value: r },
			t
				? (0, c.createElement)(t, r)
				: n
					? n(r)
					: o
						? P(o)
							? o(r)
							: wr(o)
								? null
								: c.Children.only(o)
						: null,
		)
	);
});
/** @line 1106 */
(function yupToFormErrors(yupError) {
	var errors = {};
	if (yupError.inner) {
		if (yupError.inner.length === 0) {
			return setIn(errors, yupError.path, yupError.message);
		}
		for (
			var _iterator = yupError.inner,
				_isArray = Array.isArray(_iterator),
				_i = 0,
				_iterator = _isArray ? _iterator : _iterator[Symbol.iterator]();
			;
		) {
			var _ref5;
			if (_isArray) {
				if (_i >= _iterator.length) break;
				_ref5 = _iterator[_i++];
			} else {
				_i = _iterator.next();
				if (_i.done) break;
				_ref5 = _i.value;
			}
			var err = _ref5;
			if (!getIn(errors, err.path)) {
				errors = setIn(errors, err.path, err.message);
			}
		}
	}
	return errors;
});
/** @line 1106 */
(function Jo(e) {
	var r = {};
	if (e.inner) {
		if (e.inner.length === 0) return K(r, e.path, e.message);
		for (var n = e.inner, t = Array.isArray(n), o = 0, n = t ? n : n[Symbol.iterator](); ;) {
			var i;
			if (t) {
				if (o >= n.length) break;
				i = n[o++];
			} else {
				if (((o = n.next()), o.done)) break;
				i = o.value;
			}
			var a = i;
			b(r, a.path) || (r = K(r, a.path, a.message));
		}
	}
	return r;
});
/** @line 1106 */
(function rw(e) {
	var t = {};
	if (e.inner) {
		if (0 === e.inner.length) return rS(t, e.path, e.message);
		for (var r = e.inner, n = Array.isArray(r), o = 0, r = n ? r : r[Symbol.iterator](); ;) {
			if (n) {
				if (o >= r.length) break;
				i = r[o++];
			} else {
				if ((o = r.next()).done) break;
				i = o.value;
			}
			var i,
				a = i;
			rg(t, a.path) || (t = rS(t, a.path, a.message));
		}
	}
	return t;
});
/** @line 1140 */
(function validateYupSchema(values, schema, sync, context) {
	if (sync === void 0) {
		sync = false;
	}
	var normalizedValues = prepareDataForValidation(values);
	return schema[sync ? "validateSync" : "validate"](normalizedValues, {
		abortEarly: false,
		context: context || normalizedValues,
	});
});
/** @line 1140 */
(function Qo(e, r, t, o) {
	t === void 0 && (t = !1);
	var n = Or(e);
	return r[t ? "validateSync" : "validate"](n, { abortEarly: !1, context: o || n });
});
/** @line 1140 */
(function rk(e, t, r, n) {
	void 0 === r && (r = !1);
	var o = rR(e);
	return t[r ? "validateSync" : "validate"](o, { abortEarly: !1, context: n || o });
});
/** @line 1155 */
(function prepareDataForValidation(values) {
	var data = Array.isArray(values) ? [] : {};
	for (var k in values) {
		if (Object.prototype.hasOwnProperty.call(values, k)) {
			var key = String(k);
			if (Array.isArray(values[key]) === true) {
				data[key] = values[key].map(function (value) {
					if (Array.isArray(value) === true || isPlainObject_default(value)) {
						return prepareDataForValidation(value);
					} else {
						return value !== "" ? value : void 0;
					}
				});
			} else if (isPlainObject_default(values[key])) {
				data[key] = prepareDataForValidation(values[key]);
			} else {
				data[key] = values[key] !== "" ? values[key] : void 0;
			}
		}
	}
	return data;
});
/** @line 1155 */
(function Or(e) {
	var r = Array.isArray(e) ? [] : {};
	for (var t in e)
		if (Object.prototype.hasOwnProperty.call(e, t)) {
			var o = String(t);
			Array.isArray(e[o]) === !0
				? (r[o] = e[o].map(function (n) {
						return Array.isArray(n) === !0 || kr(n) ? Or(n) : n !== "" ? n : void 0;
					}))
				: kr(e[o])
					? (r[o] = Or(e[o]))
					: (r[o] = e[o] !== "" ? e[o] : void 0);
		}
	return r;
});
/** @line 1155 */
(function rR(e) {
	var t = Array.isArray(e) ? [] : {};
	for (var r in e)
		if (Object.prototype.hasOwnProperty.call(e, r)) {
			var n = String(r);
			!0 === Array.isArray(e[n])
				? (t[n] = e[n].map(function (e) {
						return !0 === Array.isArray(e) || W(e) ? rR(e) : "" !== e ? e : void 0;
					}))
				: W(e[n])
					? (t[n] = rR(e[n]))
					: (t[n] = "" !== e[n] ? e[n] : void 0);
		}
	return t;
});
/** @line 1163 */
(function (value) {
	if (Array.isArray(value) === true || isPlainObject_default(value)) {
		return prepareDataForValidation(value);
	} else {
		return value !== "" ? value : void 0;
	}
});
/** @line 1163 */
(function (n) {
	return Array.isArray(n) === !0 || kr(n) ? Or(n) : n !== "" ? n : void 0;
});
/** @line 1163 */
(function (e) {
	return !0 === Array.isArray(e) || W(e) ? rR(e) : "" !== e ? e : void 0;
});
/** @line 1185 */
(function arrayMerge(target, source, options) {
	var destination = target.slice();
	source.forEach(function merge(e, i) {
		if (typeof destination[i] === "undefined") {
			var cloneRequested = options.clone !== false;
			var shouldClone = cloneRequested && options.isMergeableObject(e);
			destination[i] = shouldClone ? es_default(Array.isArray(e) ? [] : {}, e, options) : e;
		} else if (options.isMergeableObject(e)) {
			destination[i] = es_default(target[i], e, options);
		} else if (target.indexOf(e) === -1) {
			destination.push(e);
		}
	});
	return destination;
});
/** @line 1185 */
(function al(e, r, t) {
	var o = e.slice();
	return (
		r.forEach(function (i, a) {
			if (typeof o[a] > "u") {
				var s = t.clone !== !1,
					f = s && t.isMergeableObject(i);
				o[a] = f ? $e(Array.isArray(i) ? [] : {}, i, t) : i;
			} else t.isMergeableObject(i) ? (o[a] = $e(e[a], i, t)) : e.indexOf(i) === -1 && o.push(i);
		}),
		o
	);
});
/** @line 1185 */
(function rC(e, t, r) {
	var n = e.slice();
	return (
		t.forEach(function (t, o) {
			if (void 0 === n[o]) {
				var i = !1 !== r.clone && r.isMergeableObject(t);
				n[o] = i ? T(Array.isArray(t) ? [] : {}, t, r) : t;
			} else r.isMergeableObject(t) ? (n[o] = T(e[o], t, r)) : -1 === e.indexOf(t) && n.push(t);
		}),
		n
	);
});
/** @line 1187 */
(function merge(e, i) {
	if (typeof destination[i] === "undefined") {
		var cloneRequested = options.clone !== false;
		var shouldClone = cloneRequested && options.isMergeableObject(e);
		destination[i] = shouldClone ? es_default(Array.isArray(e) ? [] : {}, e, options) : e;
	} else if (options.isMergeableObject(e)) {
		destination[i] = es_default(target[i], e, options);
	} else if (target.indexOf(e) === -1) {
		destination.push(e);
	}
});
/** @line 1187 */
(function (i, a) {
	if (typeof o[a] > "u") {
		var s = t.clone !== !1,
			f = s && t.isMergeableObject(i);
		o[a] = f ? $e(Array.isArray(i) ? [] : {}, i, t) : i;
	} else t.isMergeableObject(i) ? (o[a] = $e(e[a], i, t)) : e.indexOf(i) === -1 && o.push(i);
});
/** @line 1187 */
(function (t, o) {
	if (void 0 === n[o]) {
		var i = !1 !== r.clone && r.isMergeableObject(t);
		n[o] = i ? T(Array.isArray(t) ? [] : {}, t, r) : t;
	} else r.isMergeableObject(t) ? (n[o] = T(e[o], t, r)) : -1 === e.indexOf(t) && n.push(t);
});
/** @line 1213 */
(function getValueForCheckbox(currentValue, checked, valueProp) {
	if (typeof currentValue === "boolean") {
		return Boolean(checked);
	}
	var currentArrayOfValues = [];
	var isValueInArray = false;
	var index = -1;
	if (!Array.isArray(currentValue)) {
		if (!valueProp || valueProp == "true" || valueProp == "false") {
			return Boolean(checked);
		}
	} else {
		currentArrayOfValues = currentValue;
		index = currentValue.indexOf(valueProp);
		isValueInArray = index >= 0;
	}
	if (checked && valueProp && !isValueInArray) {
		return currentArrayOfValues.concat(valueProp);
	}
	if (!isValueInArray) {
		return currentArrayOfValues;
	}
	return currentArrayOfValues.slice(0, index).concat(currentArrayOfValues.slice(index + 1));
});
/** @line 1213 */
(function sl(e, r, t) {
	if (typeof e == "boolean") return !!r;
	var o = [],
		n = !1,
		i = -1;
	if (Array.isArray(e)) ((o = e), (i = e.indexOf(t)), (n = i >= 0));
	else if (!t || t == "true" || t == "false") return !!r;
	return r && t && !n ? o.concat(t) : n ? o.slice(0, i).concat(o.slice(i + 1)) : o;
});
/** @line 1256 */
(function useEventCallback(fn) {
	var ref = (0, import_react.useRef)(fn);
	useIsomorphicLayoutEffect(function () {
		ref.current = fn;
	});
	return (0, import_react.useCallback)(function () {
		for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
			args[_key] = arguments[_key];
		}
		return ref.current.apply(void 0, args);
	}, []);
});
/** @line 1256 */
(function Y(e) {
	var r = (0, c.useRef)(e);
	return (
		fl(function () {
			r.current = e;
		}),
		(0, c.useCallback)(function () {
			for (var t = arguments.length, o = new Array(t), n = 0; n < t; n++) o[n] = arguments[n];
			return r.current.apply(void 0, o);
		}, [])
	);
});
/** @line 1256 */
(function rP(e) {
	var t = (0, tJ.useRef)(e);
	return (
		rF(function () {
			t.current = e;
		}),
		(0, tJ.useCallback)(function () {
			for (var e = arguments.length, r = Array(e), n = 0; n < e; n++) r[n] = arguments[n];
			return t.current.apply(void 0, r);
		}, [])
	);
});
/** @line 1262 */
(function () {
	for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
		args[_key] = arguments[_key];
	}
	return ref.current.apply(void 0, args);
});
/** @line 1262 */
(function () {
	for (var t = arguments.length, o = new Array(t), n = 0; n < t; n++) o[n] = arguments[n];
	return r.current.apply(void 0, o);
});
/** @line 1262 */
(function () {
	for (var e = arguments.length, r = Array(e), n = 0; n < e; n++) r[n] = arguments[n];
	return t.current.apply(void 0, r);
});
/** @line 1271 */
(function useField(propsOrFieldName) {
	var formik = useFormikContext();
	var getFieldProps = formik.getFieldProps,
		getFieldMeta = formik.getFieldMeta,
		getFieldHelpers = formik.getFieldHelpers,
		registerField = formik.registerField,
		unregisterField = formik.unregisterField;
	var isAnObject = isObject2(propsOrFieldName);
	var props = isAnObject
		? propsOrFieldName
		: {
				name: propsOrFieldName,
			};
	var fieldName = props.name,
		validateFn = props.validate;
	(0, import_react.useEffect)(
		function () {
			if (fieldName) {
				registerField(fieldName, {
					validate: validateFn,
				});
			}
			return function () {
				if (fieldName) {
					unregisterField(fieldName);
				}
			};
		},
		[registerField, unregisterField, fieldName, validateFn],
	);
	if (false) {
		!formik
			? false
				? tiny_warning_esm_default(
						false,
						"useField() / <Field /> must be used underneath a <Formik> component or withFormik() higher order component",
					)
				: tiny_warning_esm_default(false)
			: void 0;
	}
	!fieldName
		? false
			? tiny_warning_esm_default(
					false,
					"Invalid field name. Either pass `useField` a string or an object containing a `name` key.",
				)
			: tiny_warning_esm_default(false)
		: void 0;
	var fieldHelpers = (0, import_react.useMemo)(
		function () {
			return getFieldHelpers(fieldName);
		},
		[getFieldHelpers, fieldName],
	);
	return [getFieldProps(props), getFieldMeta(fieldName), fieldHelpers];
});
/** @line 1271 */
(function cl(e) {
	var r = jr(),
		t = r.getFieldProps,
		o = r.getFieldMeta,
		n = r.getFieldHelpers,
		i = r.registerField,
		a = r.unregisterField,
		s = te(e),
		f = s ? e : { name: e },
		d = f.name,
		E = f.validate;
	((0, c.useEffect)(
		function () {
			return (
				d && i(d, { validate: E }),
				function () {
					d && a(d);
				}
			);
		},
		[i, a, d, E],
	),
		d || ee(!1));
	var h = (0, c.useMemo)(
		function () {
			return n(d);
		},
		[n, d],
	);
	return [t(f), o(d), h];
});
/** @line 1271 */
(function rI(e) {
	var t = rs(),
		r = t.getFieldProps,
		n = t.getFieldMeta,
		o = t.getFieldHelpers,
		i = t.registerField,
		a = t.unregisterField,
		u = rp(e) ? e : { name: e },
		c = u.name,
		s = u.validate;
	((0, tJ.useEffect)(
		function () {
			return (
				c && i(c, { validate: s }),
				function () {
					c && a(c);
				}
			);
		},
		[i, a, c, s],
	),
		c || tX(!1));
	var l = (0, tJ.useMemo)(
		function () {
			return o(c);
		},
		[o, c],
	);
	return [r(u), n(c), l];
});
/** @line 1309 */
(function Field(_ref) {
	var validate = _ref.validate,
		name = _ref.name,
		render = _ref.render,
		children = _ref.children,
		is = _ref.as,
		component = _ref.component,
		className = _ref.className,
		props = _objectWithoutPropertiesLoose(_ref, [
			"validate",
			"name",
			"render",
			"children",
			"as",
			"component",
			"className",
		]);
	var _useFormikContext = useFormikContext(),
		formik = _objectWithoutPropertiesLoose(_useFormikContext, ["validate", "validationSchema"]);
	if (false) {
		(0, import_react.useEffect)(function () {
			!!render
				? false
					? tiny_warning_esm_default(
							false,
							'<Field render> has been deprecated and will be removed in future versions of Formik. Please use a child callback function instead. To get rid of this warning, replace <Field name="' +
								name +
								'" render={({field, form}) => ...} /> with <Field name="' +
								name +
								'">{({field, form, meta}) => ...}</Field>',
						)
					: tiny_warning_esm_default(false)
				: void 0;
			!!(is && children && isFunction2(children))
				? false
					? tiny_warning_esm_default(
							false,
							"You should not use <Field as> and <Field children> as a function in the same <Field> component; <Field as> will be ignored.",
						)
					: tiny_warning_esm_default(false)
				: void 0;
			!!(component && children && isFunction2(children))
				? false
					? tiny_warning_esm_default(
							false,
							"You should not use <Field component> and <Field children> as a function in the same <Field> component; <Field component> will be ignored.",
						)
					: tiny_warning_esm_default(false)
				: void 0;
			!!(render && children && !isEmptyChildren(children))
				? false
					? tiny_warning_esm_default(
							false,
							"You should not use <Field render> and <Field children> in the same <Field> component; <Field children> will be ignored",
						)
					: tiny_warning_esm_default(false)
				: void 0;
		}, []);
	}
	var registerField = formik.registerField,
		unregisterField = formik.unregisterField;
	(0, import_react.useEffect)(
		function () {
			registerField(name, {
				validate,
			});
			return function () {
				unregisterField(name);
			};
		},
		[registerField, unregisterField, name, validate],
	);
	var field = formik.getFieldProps(
		_extends(
			{
				name,
			},
			props,
		),
	);
	var meta = formik.getFieldMeta(name);
	var legacyBag = {
		field,
		form: formik,
	};
	if (render) {
		return render(
			_extends({}, legacyBag, {
				meta,
			}),
		);
	}
	if (isFunction2(children)) {
		return children(
			_extends({}, legacyBag, {
				meta,
			}),
		);
	}
	if (component) {
		if (typeof component === "string") {
			var innerRef = props.innerRef,
				rest = _objectWithoutPropertiesLoose(props, ["innerRef"]);
			return (0, import_react.createElement)(
				component,
				_extends(
					{
						ref: innerRef,
					},
					field,
					rest,
					{
						className,
					},
				),
				children,
			);
		}
		return (0, import_react.createElement)(
			component,
			_extends(
				{
					field,
					form: formik,
				},
				props,
				{
					className,
				},
			),
			children,
		);
	}
	var asElement = is || "input";
	if (typeof asElement === "string") {
		var _innerRef = props.innerRef,
			_rest = _objectWithoutPropertiesLoose(props, ["innerRef"]);
		return (0, import_react.createElement)(
			asElement,
			_extends(
				{
					ref: _innerRef,
				},
				field,
				_rest,
				{
					className,
				},
			),
			children,
		);
	}
	return (0, import_react.createElement)(
		asElement,
		_extends({}, field, props, {
			className,
		}),
		children,
	);
});
/** @line 1309 */
(function ll(e) {
	var r = e.validate,
		t = e.name,
		o = e.render,
		n = e.children,
		i = e.as,
		a = e.component,
		s = e.className,
		f = $(e, ["validate", "name", "render", "children", "as", "component", "className"]),
		d = jr(),
		E = $(d, ["validate", "validationSchema"]),
		h = E.registerField,
		l = E.unregisterField;
	(0, c.useEffect)(
		function () {
			return (
				h(t, { validate: r }),
				function () {
					l(t);
				}
			);
		},
		[h, l, t, r],
	);
	var _ = E.getFieldProps(T({ name: t }, f)),
		R = E.getFieldMeta(t),
		x = { field: _, form: E };
	if (o) return o(T({}, x, { meta: R }));
	if (P(n)) return n(T({}, x, { meta: R }));
	if (a) {
		if (typeof a == "string") {
			var I = f.innerRef,
				N = $(f, ["innerRef"]);
			return (0, c.createElement)(a, T({ ref: I }, _, N, { className: s }), n);
		}
		return (0, c.createElement)(a, T({ field: _, form: E }, f, { className: s }), n);
	}
	var V = i || "input";
	if (typeof V == "string") {
		var Ie = f.innerRef,
			Ce = $(f, ["innerRef"]);
		return (0, c.createElement)(V, T({ ref: Ie }, _, Ce, { className: s }), n);
	}
	return (0, c.createElement)(V, T({}, _, f, { className: s }), n);
});
/** @line 1309 */
(function rx(e) {
	var t = e.validate,
		r = e.name,
		n = e.render,
		o = e.children,
		i = e.as,
		a = e.component,
		u = e.className,
		c = ro(e, ["validate", "name", "render", "children", "as", "component", "className"]),
		s = ro(rs(), ["validate", "validationSchema"]),
		l = s.registerField,
		f = s.unregisterField;
	(0, tJ.useEffect)(
		function () {
			return (
				l(r, { validate: t }),
				function () {
					f(r);
				}
			);
		},
		[l, f, r, t],
	);
	var p = s.getFieldProps(rr({ name: r }, c)),
		d = s.getFieldMeta(r),
		y = { field: p, form: s };
	if (n) return n(rr({}, y, { meta: d }));
	if (rf(o)) return o(rr({}, y, { meta: d }));
	if (a) {
		if ("string" == typeof a) {
			var h = c.innerRef,
				v = ro(c, ["innerRef"]);
			return (0, tJ.createElement)(a, rr({ ref: h }, p, v, { className: u }), o);
		}
		return (0, tJ.createElement)(a, rr({ field: p, form: s }, c, { className: u }), o);
	}
	var m = i || "input";
	if ("string" == typeof m) {
		var b = c.innerRef,
			_ = ro(c, ["innerRef"]);
		return (0, tJ.createElement)(m, rr({ ref: b }, p, _, { className: u }), o);
	}
	return (0, tJ.createElement)(m, rr({}, p, c, { className: u }), o);
});
/** @line 1324 */
(function () {
	!!render
		? false
			? tiny_warning_esm_default(
					false,
					'<Field render> has been deprecated and will be removed in future versions of Formik. Please use a child callback function instead. To get rid of this warning, replace <Field name="' +
						name +
						'" render={({field, form}) => ...} /> with <Field name="' +
						name +
						'">{({field, form, meta}) => ...}</Field>',
				)
			: tiny_warning_esm_default(false)
		: void 0;
	!!(is && children && isFunction2(children))
		? false
			? tiny_warning_esm_default(
					false,
					"You should not use <Field as> and <Field children> as a function in the same <Field> component; <Field as> will be ignored.",
				)
			: tiny_warning_esm_default(false)
		: void 0;
	!!(component && children && isFunction2(children))
		? false
			? tiny_warning_esm_default(
					false,
					"You should not use <Field component> and <Field children> as a function in the same <Field> component; <Field component> will be ignored.",
				)
			: tiny_warning_esm_default(false)
		: void 0;
	!!(render && children && !isEmptyChildren(children))
		? false
			? tiny_warning_esm_default(
					false,
					"You should not use <Field render> and <Field children> in the same <Field> component; <Field children> will be ignored",
				)
			: tiny_warning_esm_default(false)
		: void 0;
});
/** @line 1405 */
(function (props, ref) {
	var action = props.action,
		rest = _objectWithoutPropertiesLoose(props, ["action"]);
	var _action = action != null ? action : "#";
	var _useFormikContext = useFormikContext(),
		handleReset = _useFormikContext.handleReset,
		handleSubmit = _useFormikContext.handleSubmit;
	return (0, import_react.createElement)(
		"form",
		_extends(
			{
				onSubmit: handleSubmit,
				ref,
				onReset: handleReset,
				action: _action,
			},
			rest,
		),
	);
});
/** @line 1405 */
(function (e, r) {
	var t = e.action,
		o = $(e, ["action"]),
		n = t ?? "#",
		i = jr(),
		a = i.handleReset,
		s = i.handleSubmit;
	return (0, c.createElement)("form", T({ onSubmit: s, ref: r, onReset: a, action: n }, o));
});
/** @line 1405 */
(function (e, t) {
	var r = e.action,
		n = ro(e, ["action"]),
		o = rs(),
		i = o.handleReset,
		a = o.handleSubmit;
	return (0, tJ.createElement)(
		"form",
		rr({ onSubmit: a, ref: t, onReset: i, action: null != r ? r : "#" }, n),
	);
});
/** @line 1430 */
(function withFormik(_ref) {
	var _ref$mapPropsToValues = _ref.mapPropsToValues,
		mapPropsToValues =
			_ref$mapPropsToValues === void 0
				? function (vanillaProps) {
						var val = {};
						for (var k in vanillaProps) {
							if (vanillaProps.hasOwnProperty(k) && typeof vanillaProps[k] !== "function") {
								val[k] = vanillaProps[k];
							}
						}
						return val;
					}
				: _ref$mapPropsToValues,
		config = _objectWithoutPropertiesLoose(_ref, ["mapPropsToValues"]);
	return function createFormik(Component$1) {
		var componentDisplayName =
			Component$1.displayName ||
			Component$1.name ||
			(Component$1.constructor && Component$1.constructor.name) ||
			"Component";
		var C = /* @__PURE__ */ (function (_React$Component) {
			_inheritsLoose(C2, _React$Component);
			function C2() {
				var _this;
				for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
					args[_key] = arguments[_key];
				}
				_this = _React$Component.call.apply(_React$Component, [this].concat(args)) || this;
				_this.validate = function (values) {
					return config.validate(values, _this.props);
				};
				_this.validationSchema = function () {
					return isFunction2(config.validationSchema)
						? config.validationSchema(_this.props)
						: config.validationSchema;
				};
				_this.handleSubmit = function (values, actions) {
					return config.handleSubmit(
						values,
						_extends({}, actions, {
							props: _this.props,
						}),
					);
				};
				_this.renderFormComponent = function (formikProps) {
					return (0, import_react.createElement)(
						Component$1,
						_extends({}, _this.props, formikProps),
					);
				};
				return _this;
			}
			var _proto = C2.prototype;
			_proto.render = function render() {
				var _this$props = this.props,
					props = _objectWithoutPropertiesLoose(_this$props, ["children"]);
				return (0, import_react.createElement)(
					Formik,
					_extends({}, props, config, {
						validate: config.validate && this.validate,
						validationSchema: config.validationSchema && this.validationSchema,
						initialValues: mapPropsToValues(this.props),
						initialStatus: config.mapPropsToStatus && config.mapPropsToStatus(this.props),
						initialErrors: config.mapPropsToErrors && config.mapPropsToErrors(this.props),
						initialTouched: config.mapPropsToTouched && config.mapPropsToTouched(this.props),
						onSubmit: this.handleSubmit,
						children: this.renderFormComponent,
					}),
				);
			};
			return C2;
		})(import_react.Component);
		C.displayName = "WithFormik(" + componentDisplayName + ")";
		return (0, import_hoist_non_react_statics.default)(
			C,
			Component$1,
			// cast type to ComponentClass (even if SFC)
		);
	};
});
/** @line 1430 */
(function pl(e) {
	var r = e.mapPropsToValues,
		t =
			r === void 0
				? function (n) {
						var i = {};
						for (var a in n) n.hasOwnProperty(a) && typeof n[a] != "function" && (i[a] = n[a]);
						return i;
					}
				: r,
		o = $(e, ["mapPropsToValues"]);
	return function (i) {
		var a = i.displayName || i.name || (i.constructor && i.constructor.name) || "Component",
			s = (function (f) {
				xr(d, f);
				function d() {
					for (var h, l = arguments.length, _ = new Array(l), R = 0; R < l; R++)
						_[R] = arguments[R];
					return (
						(h = f.call.apply(f, [this].concat(_)) || this),
						(h.validate = function (x) {
							return o.validate(x, h.props);
						}),
						(h.validationSchema = function () {
							return P(o.validationSchema) ? o.validationSchema(h.props) : o.validationSchema;
						}),
						(h.handleSubmit = function (x, I) {
							return o.handleSubmit(x, T({}, I, { props: h.props }));
						}),
						(h.renderFormComponent = function (x) {
							return (0, c.createElement)(i, T({}, h.props, x));
						}),
						h
					);
				}
				var E = d.prototype;
				return (
					(E.render = function () {
						var l = this.props,
							_ = $(l, ["children"]);
						return (0, c.createElement)(
							Zo,
							T({}, _, o, {
								validate: o.validate && this.validate,
								validationSchema: o.validationSchema && this.validationSchema,
								initialValues: t(this.props),
								initialStatus: o.mapPropsToStatus && o.mapPropsToStatus(this.props),
								initialErrors: o.mapPropsToErrors && o.mapPropsToErrors(this.props),
								initialTouched: o.mapPropsToTouched && o.mapPropsToTouched(this.props),
								onSubmit: this.handleSubmit,
								children: this.renderFormComponent,
							}),
						);
					}),
					d
				);
			})(c.Component);
		return ((s.displayName = "WithFormik(" + a + ")"), (0, ft.default)(s, i));
	};
});
/** @line 1430 */
(function r$(e) {
	var t = e.mapPropsToValues,
		r =
			void 0 === t
				? function (e) {
						var t = {};
						for (var r in e) e.hasOwnProperty(r) && "function" != typeof e[r] && (t[r] = e[r]);
						return t;
					}
				: t,
		n = ro(e, ["mapPropsToValues"]);
	return function (e) {
		var t = e.displayName || e.name || (e.constructor && e.constructor.name) || "Component",
			o = (function (t) {
				function o() {
					for (var r, o = arguments.length, i = Array(o), a = 0; a < o; a++) i[a] = arguments[a];
					return (
						((r = t.call.apply(t, [this].concat(i)) || this).validate = function (e) {
							return n.validate(e, r.props);
						}),
						(r.validationSchema = function () {
							return rf(n.validationSchema) ? n.validationSchema(r.props) : n.validationSchema;
						}),
						(r.handleSubmit = function (e, t) {
							return n.handleSubmit(e, rr({}, t, { props: r.props }));
						}),
						(r.renderFormComponent = function (t) {
							return (0, tJ.createElement)(e, rr({}, r.props, t));
						}),
						r
					);
				}
				return (
					rn(o, t),
					(o.prototype.render = function () {
						var e = ro(this.props, ["children"]);
						return (0, tJ.createElement)(
							rA,
							rr({}, e, n, {
								validate: n.validate && this.validate,
								validationSchema: n.validationSchema && this.validationSchema,
								initialValues: r(this.props),
								initialStatus: n.mapPropsToStatus && n.mapPropsToStatus(this.props),
								initialErrors: n.mapPropsToErrors && n.mapPropsToErrors(this.props),
								initialTouched: n.mapPropsToTouched && n.mapPropsToTouched(this.props),
								onSubmit: this.handleSubmit,
								children: this.renderFormComponent,
							}),
						);
					}),
					o
				);
			})(tJ.Component);
		return ((o.displayName = "WithFormik(" + t + ")"), (0, rt.default)(o, e));
	};
});
/** @line 1432 */
(function (vanillaProps) {
	var val = {};
	for (var k in vanillaProps) {
		if (vanillaProps.hasOwnProperty(k) && typeof vanillaProps[k] !== "function") {
			val[k] = vanillaProps[k];
		}
	}
	return val;
});
/** @line 1432 */
(function (n) {
	var i = {};
	for (var a in n) n.hasOwnProperty(a) && typeof n[a] != "function" && (i[a] = n[a]);
	return i;
});
/** @line 1432 */
(function (e) {
	var t = {};
	for (var r in e) e.hasOwnProperty(r) && "function" != typeof e[r] && (t[r] = e[r]);
	return t;
});
/** @line 1446 */
(function createFormik(Component$1) {
	var componentDisplayName =
		Component$1.displayName ||
		Component$1.name ||
		(Component$1.constructor && Component$1.constructor.name) ||
		"Component";
	var C = /* @__PURE__ */ (function (_React$Component) {
		_inheritsLoose(C2, _React$Component);
		function C2() {
			var _this;
			for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
				args[_key] = arguments[_key];
			}
			_this = _React$Component.call.apply(_React$Component, [this].concat(args)) || this;
			_this.validate = function (values) {
				return config.validate(values, _this.props);
			};
			_this.validationSchema = function () {
				return isFunction2(config.validationSchema)
					? config.validationSchema(_this.props)
					: config.validationSchema;
			};
			_this.handleSubmit = function (values, actions) {
				return config.handleSubmit(
					values,
					_extends({}, actions, {
						props: _this.props,
					}),
				);
			};
			_this.renderFormComponent = function (formikProps) {
				return (0, import_react.createElement)(Component$1, _extends({}, _this.props, formikProps));
			};
			return _this;
		}
		var _proto = C2.prototype;
		_proto.render = function render() {
			var _this$props = this.props,
				props = _objectWithoutPropertiesLoose(_this$props, ["children"]);
			return (0, import_react.createElement)(
				Formik,
				_extends({}, props, config, {
					validate: config.validate && this.validate,
					validationSchema: config.validationSchema && this.validationSchema,
					initialValues: mapPropsToValues(this.props),
					initialStatus: config.mapPropsToStatus && config.mapPropsToStatus(this.props),
					initialErrors: config.mapPropsToErrors && config.mapPropsToErrors(this.props),
					initialTouched: config.mapPropsToTouched && config.mapPropsToTouched(this.props),
					onSubmit: this.handleSubmit,
					children: this.renderFormComponent,
				}),
			);
		};
		return C2;
	})(import_react.Component);
	C.displayName = "WithFormik(" + componentDisplayName + ")";
	return (0, import_hoist_non_react_statics.default)(
		C,
		Component$1,
		// cast type to ComponentClass (even if SFC)
	);
});
/** @line 1446 */
(function (i) {
	var a = i.displayName || i.name || (i.constructor && i.constructor.name) || "Component",
		s = (function (f) {
			xr(d, f);
			function d() {
				for (var h, l = arguments.length, _ = new Array(l), R = 0; R < l; R++) _[R] = arguments[R];
				return (
					(h = f.call.apply(f, [this].concat(_)) || this),
					(h.validate = function (x) {
						return o.validate(x, h.props);
					}),
					(h.validationSchema = function () {
						return P(o.validationSchema) ? o.validationSchema(h.props) : o.validationSchema;
					}),
					(h.handleSubmit = function (x, I) {
						return o.handleSubmit(x, T({}, I, { props: h.props }));
					}),
					(h.renderFormComponent = function (x) {
						return (0, c.createElement)(i, T({}, h.props, x));
					}),
					h
				);
			}
			var E = d.prototype;
			return (
				(E.render = function () {
					var l = this.props,
						_ = $(l, ["children"]);
					return (0, c.createElement)(
						Zo,
						T({}, _, o, {
							validate: o.validate && this.validate,
							validationSchema: o.validationSchema && this.validationSchema,
							initialValues: t(this.props),
							initialStatus: o.mapPropsToStatus && o.mapPropsToStatus(this.props),
							initialErrors: o.mapPropsToErrors && o.mapPropsToErrors(this.props),
							initialTouched: o.mapPropsToTouched && o.mapPropsToTouched(this.props),
							onSubmit: this.handleSubmit,
							children: this.renderFormComponent,
						}),
					);
				}),
				d
			);
		})(c.Component);
	return ((s.displayName = "WithFormik(" + a + ")"), (0, ft.default)(s, i));
});
/** @line 1446 */
(function (e) {
	var t = e.displayName || e.name || (e.constructor && e.constructor.name) || "Component",
		o = (function (t) {
			function o() {
				for (var r, o = arguments.length, i = Array(o), a = 0; a < o; a++) i[a] = arguments[a];
				return (
					((r = t.call.apply(t, [this].concat(i)) || this).validate = function (e) {
						return n.validate(e, r.props);
					}),
					(r.validationSchema = function () {
						return rf(n.validationSchema) ? n.validationSchema(r.props) : n.validationSchema;
					}),
					(r.handleSubmit = function (e, t) {
						return n.handleSubmit(e, rr({}, t, { props: r.props }));
					}),
					(r.renderFormComponent = function (t) {
						return (0, tJ.createElement)(e, rr({}, r.props, t));
					}),
					r
				);
			}
			return (
				rn(o, t),
				(o.prototype.render = function () {
					var e = ro(this.props, ["children"]);
					return (0, tJ.createElement)(
						rA,
						rr({}, e, n, {
							validate: n.validate && this.validate,
							validationSchema: n.validationSchema && this.validationSchema,
							initialValues: r(this.props),
							initialStatus: n.mapPropsToStatus && n.mapPropsToStatus(this.props),
							initialErrors: n.mapPropsToErrors && n.mapPropsToErrors(this.props),
							initialTouched: n.mapPropsToTouched && n.mapPropsToTouched(this.props),
							onSubmit: this.handleSubmit,
							children: this.renderFormComponent,
						}),
					);
				}),
				o
			);
		})(tJ.Component);
	return ((o.displayName = "WithFormik(" + t + ")"), (0, rt.default)(o, e));
});
/** @line 1453 */
(function (_React$Component) {
	_inheritsLoose(C2, _React$Component);
	function C2() {
		var _this;
		for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
			args[_key] = arguments[_key];
		}
		_this = _React$Component.call.apply(_React$Component, [this].concat(args)) || this;
		_this.validate = function (values) {
			return config.validate(values, _this.props);
		};
		_this.validationSchema = function () {
			return isFunction2(config.validationSchema)
				? config.validationSchema(_this.props)
				: config.validationSchema;
		};
		_this.handleSubmit = function (values, actions) {
			return config.handleSubmit(
				values,
				_extends({}, actions, {
					props: _this.props,
				}),
			);
		};
		_this.renderFormComponent = function (formikProps) {
			return (0, import_react.createElement)(Component$1, _extends({}, _this.props, formikProps));
		};
		return _this;
	}
	var _proto = C2.prototype;
	_proto.render = function render() {
		var _this$props = this.props,
			props = _objectWithoutPropertiesLoose(_this$props, ["children"]);
		return (0, import_react.createElement)(
			Formik,
			_extends({}, props, config, {
				validate: config.validate && this.validate,
				validationSchema: config.validationSchema && this.validationSchema,
				initialValues: mapPropsToValues(this.props),
				initialStatus: config.mapPropsToStatus && config.mapPropsToStatus(this.props),
				initialErrors: config.mapPropsToErrors && config.mapPropsToErrors(this.props),
				initialTouched: config.mapPropsToTouched && config.mapPropsToTouched(this.props),
				onSubmit: this.handleSubmit,
				children: this.renderFormComponent,
			}),
		);
	};
	return C2;
});
/** @line 1453 */
(function (f) {
	xr(d, f);
	function d() {
		for (var h, l = arguments.length, _ = new Array(l), R = 0; R < l; R++) _[R] = arguments[R];
		return (
			(h = f.call.apply(f, [this].concat(_)) || this),
			(h.validate = function (x) {
				return o.validate(x, h.props);
			}),
			(h.validationSchema = function () {
				return P(o.validationSchema) ? o.validationSchema(h.props) : o.validationSchema;
			}),
			(h.handleSubmit = function (x, I) {
				return o.handleSubmit(x, T({}, I, { props: h.props }));
			}),
			(h.renderFormComponent = function (x) {
				return (0, c.createElement)(i, T({}, h.props, x));
			}),
			h
		);
	}
	var E = d.prototype;
	return (
		(E.render = function () {
			var l = this.props,
				_ = $(l, ["children"]);
			return (0, c.createElement)(
				Zo,
				T({}, _, o, {
					validate: o.validate && this.validate,
					validationSchema: o.validationSchema && this.validationSchema,
					initialValues: t(this.props),
					initialStatus: o.mapPropsToStatus && o.mapPropsToStatus(this.props),
					initialErrors: o.mapPropsToErrors && o.mapPropsToErrors(this.props),
					initialTouched: o.mapPropsToTouched && o.mapPropsToTouched(this.props),
					onSubmit: this.handleSubmit,
					children: this.renderFormComponent,
				}),
			);
		}),
		d
	);
});
/** @line 1453 */
(function (t) {
	function o() {
		for (var r, o = arguments.length, i = Array(o), a = 0; a < o; a++) i[a] = arguments[a];
		return (
			((r = t.call.apply(t, [this].concat(i)) || this).validate = function (e) {
				return n.validate(e, r.props);
			}),
			(r.validationSchema = function () {
				return rf(n.validationSchema) ? n.validationSchema(r.props) : n.validationSchema;
			}),
			(r.handleSubmit = function (e, t) {
				return n.handleSubmit(e, rr({}, t, { props: r.props }));
			}),
			(r.renderFormComponent = function (t) {
				return (0, tJ.createElement)(e, rr({}, r.props, t));
			}),
			r
		);
	}
	return (
		rn(o, t),
		(o.prototype.render = function () {
			var e = ro(this.props, ["children"]);
			return (0, tJ.createElement)(
				rA,
				rr({}, e, n, {
					validate: n.validate && this.validate,
					validationSchema: n.validationSchema && this.validationSchema,
					initialValues: r(this.props),
					initialStatus: n.mapPropsToStatus && n.mapPropsToStatus(this.props),
					initialErrors: n.mapPropsToErrors && n.mapPropsToErrors(this.props),
					initialTouched: n.mapPropsToTouched && n.mapPropsToTouched(this.props),
					onSubmit: this.handleSubmit,
					children: this.renderFormComponent,
				}),
			);
		}),
		o
	);
});
/** @line 1456 */
(function C2() {
	var _this;
	for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
		args[_key] = arguments[_key];
	}
	_this = _React$Component.call.apply(_React$Component, [this].concat(args)) || this;
	_this.validate = function (values) {
		return config.validate(values, _this.props);
	};
	_this.validationSchema = function () {
		return isFunction2(config.validationSchema)
			? config.validationSchema(_this.props)
			: config.validationSchema;
	};
	_this.handleSubmit = function (values, actions) {
		return config.handleSubmit(
			values,
			_extends({}, actions, {
				props: _this.props,
			}),
		);
	};
	_this.renderFormComponent = function (formikProps) {
		return (0, import_react.createElement)(Component$1, _extends({}, _this.props, formikProps));
	};
	return _this;
});
/** @line 1456 */
(function d() {
	for (var h, l = arguments.length, _ = new Array(l), R = 0; R < l; R++) _[R] = arguments[R];
	return (
		(h = f.call.apply(f, [this].concat(_)) || this),
		(h.validate = function (x) {
			return o.validate(x, h.props);
		}),
		(h.validationSchema = function () {
			return P(o.validationSchema) ? o.validationSchema(h.props) : o.validationSchema;
		}),
		(h.handleSubmit = function (x, I) {
			return o.handleSubmit(x, T({}, I, { props: h.props }));
		}),
		(h.renderFormComponent = function (x) {
			return (0, c.createElement)(i, T({}, h.props, x));
		}),
		h
	);
});
/** @line 1456 */
(function o() {
	for (var r, o = arguments.length, i = Array(o), a = 0; a < o; a++) i[a] = arguments[a];
	return (
		((r = t.call.apply(t, [this].concat(i)) || this).validate = function (e) {
			return n.validate(e, r.props);
		}),
		(r.validationSchema = function () {
			return rf(n.validationSchema) ? n.validationSchema(r.props) : n.validationSchema;
		}),
		(r.handleSubmit = function (e, t) {
			return n.handleSubmit(e, rr({}, t, { props: r.props }));
		}),
		(r.renderFormComponent = function (t) {
			return (0, tJ.createElement)(e, rr({}, r.props, t));
		}),
		r
	);
});
/** @line 1488 */
(function render() {
	var _this$props = this.props,
		props = _objectWithoutPropertiesLoose(_this$props, ["children"]);
	return (0, import_react.createElement)(
		Formik,
		_extends({}, props, config, {
			validate: config.validate && this.validate,
			validationSchema: config.validationSchema && this.validationSchema,
			initialValues: mapPropsToValues(this.props),
			initialStatus: config.mapPropsToStatus && config.mapPropsToStatus(this.props),
			initialErrors: config.mapPropsToErrors && config.mapPropsToErrors(this.props),
			initialTouched: config.mapPropsToTouched && config.mapPropsToTouched(this.props),
			onSubmit: this.handleSubmit,
			children: this.renderFormComponent,
		}),
	);
});
/** @line 1488 */
(function () {
	var e = ro(this.props, ["children"]);
	return (0, tJ.createElement)(
		rA,
		rr({}, e, n, {
			validate: n.validate && this.validate,
			validationSchema: n.validationSchema && this.validationSchema,
			initialValues: r(this.props),
			initialStatus: n.mapPropsToStatus && n.mapPropsToStatus(this.props),
			initialErrors: n.mapPropsToErrors && n.mapPropsToErrors(this.props),
			initialTouched: n.mapPropsToTouched && n.mapPropsToTouched(this.props),
			onSubmit: this.handleSubmit,
			children: this.renderFormComponent,
		}),
	);
});
/** @line 1518 */
(function connect(Comp) {
	var C = function C2(props) {
		return (0, import_react.createElement)(FormikConsumer, null, function (formik) {
			!!!formik
				? false
					? tiny_warning_esm_default(
							false,
							"Formik context is undefined, please verify you are rendering <Form>, <Field>, <FastField>, <FieldArray>, or your custom context-using component as a child of a <Formik> component. Component name: " +
								Comp.name,
						)
					: tiny_warning_esm_default(false)
				: void 0;
			return (0, import_react.createElement)(
				Comp,
				_extends({}, props, {
					formik,
				}),
			);
		});
	};
	var componentDisplayName =
		Comp.displayName || Comp.name || (Comp.constructor && Comp.constructor.name) || "Component";
	C.WrappedComponent = Comp;
	C.displayName = "FormikConnect(" + componentDisplayName + ")";
	return (0, import_hoist_non_react_statics.default)(
		C,
		Comp,
		// cast type to ComponentClass (even if SFC)
	);
});
/** @line 1518 */
(function Ir(e) {
	var r = function (n) {
			return (0, c.createElement)(Wo, null, function (i) {
				return (i || ee(!1), (0, c.createElement)(e, T({}, n, { formik: i })));
			});
		},
		t = e.displayName || e.name || (e.constructor && e.constructor.name) || "Component";
	return (
		(r.WrappedComponent = e), (r.displayName = "FormikConnect(" + t + ")"), (0, ft.default)(r, e)
	);
});
/** @line 1519 */
(function C2(props) {
	return (0, import_react.createElement)(FormikConsumer, null, function (formik) {
		!!!formik
			? false
				? tiny_warning_esm_default(
						false,
						"Formik context is undefined, please verify you are rendering <Form>, <Field>, <FastField>, <FieldArray>, or your custom context-using component as a child of a <Formik> component. Component name: " +
							Comp.name,
					)
				: tiny_warning_esm_default(false)
			: void 0;
		return (0, import_react.createElement)(
			Comp,
			_extends({}, props, {
				formik,
			}),
		);
	});
});
/** @line 1519 */
(function (n) {
	return (0, c.createElement)(Wo, null, function (i) {
		return (i || ee(!1), (0, c.createElement)(e, T({}, n, { formik: i })));
	});
});
/** @line 1520 */
(function (formik) {
	!!!formik
		? false
			? tiny_warning_esm_default(
					false,
					"Formik context is undefined, please verify you are rendering <Form>, <Field>, <FastField>, <FieldArray>, or your custom context-using component as a child of a <Formik> component. Component name: " +
						Comp.name,
				)
			: tiny_warning_esm_default(false)
		: void 0;
	return (0, import_react.createElement)(
		Comp,
		_extends({}, props, {
			formik,
		}),
	);
});
/** @line 1541 */
(function move2(array, from, to) {
	var copy = copyArrayLike(array);
	var value = copy[from];
	copy.splice(from, 1);
	copy.splice(to, 0, value);
	return copy;
});
/** @line 1541 */
(function (r, t, o) {
	var n = ce(r),
		i = n[t];
	return (n.splice(t, 1), n.splice(o, 0, i), n);
});
/** @line 1548 */
(function swap2(arrayLike, indexA, indexB) {
	var copy = copyArrayLike(arrayLike);
	var a = copy[indexA];
	copy[indexA] = copy[indexB];
	copy[indexB] = a;
	return copy;
});
/** @line 1548 */
(function (r, t, o) {
	var n = ce(r),
		i = n[t];
	return ((n[t] = n[o]), (n[o] = i), n);
});
/** @line 1566 */
(function copyArrayLike2(arrayLike) {
	if (!arrayLike) {
		return [];
	} else if (Array.isArray(arrayLike)) {
		return [].concat(arrayLike);
	} else {
		var maxIndex = Object.keys(arrayLike)
			.map(function (key) {
				return parseInt(key);
			})
			.reduce(function (max, el) {
				return el > max ? el : max;
			}, 0);
		return Array.from(
			_extends({}, arrayLike, {
				length: maxIndex + 1,
			}),
		);
	}
});
/** @line 1566 */
(function (r) {
	if (r) {
		if (Array.isArray(r)) return [].concat(r);
		var t = Object.keys(r)
			.map(function (o) {
				return parseInt(o);
			})
			.reduce(function (o, n) {
				return n > o ? n : o;
			}, 0);
		return Array.from(T({}, r, { length: t + 1 }));
	} else return [];
});
/** @line 1566 */
(function (e) {
	if (!e) return [];
	if (Array.isArray(e)) return [].concat(e);
	var t = Object.keys(e)
		.map(function (e) {
			return parseInt(e);
		})
		.reduce(function (e, t) {
			return t > e ? t : e;
		}, 0);
	return Array.from(rr({}, e, { length: t + 1 }));
});
/** @line 1583 */
(function createAlterationHandler2(alteration, defaultFunction) {
	var fn = typeof alteration === "function" ? alteration : defaultFunction;
	return function (data) {
		if (Array.isArray(data) || isObject2(data)) {
			var clone2 = copyArrayLike(data);
			return fn(clone2);
		}
		return data;
	};
});
/** @line 1583 */
(function (r, t) {
	var o = typeof r == "function" ? r : t;
	return function (n) {
		if (Array.isArray(n) || te(n)) {
			var i = ce(n);
			return o(i);
		}
		return n;
	};
});
/** @line 1583 */
(function (e, t) {
	var r = "function" == typeof e ? e : t;
	return function (e) {
		return Array.isArray(e) || rp(e) ? r(rH(e)) : e;
	};
});
/** @line 1597 */
(function (_React$Component) {
	_inheritsLoose(FieldArrayInner2, _React$Component);
	function FieldArrayInner2(props) {
		var _this;
		_this = _React$Component.call(this, props) || this;
		_this.updateArrayField = function (fn, alterTouched, alterErrors) {
			var _this$props = _this.props,
				name = _this$props.name,
				setFormikState = _this$props.formik.setFormikState;
			setFormikState(function (prevState) {
				var updateErrors = createAlterationHandler(alterErrors, fn);
				var updateTouched = createAlterationHandler(alterTouched, fn);
				var values = setIn(prevState.values, name, fn(getIn(prevState.values, name)));
				var fieldError = alterErrors ? updateErrors(getIn(prevState.errors, name)) : void 0;
				var fieldTouched = alterTouched ? updateTouched(getIn(prevState.touched, name)) : void 0;
				if (isEmptyArray(fieldError)) {
					fieldError = void 0;
				}
				if (isEmptyArray(fieldTouched)) {
					fieldTouched = void 0;
				}
				return _extends({}, prevState, {
					values,
					errors: alterErrors ? setIn(prevState.errors, name, fieldError) : prevState.errors,
					touched: alterTouched ? setIn(prevState.touched, name, fieldTouched) : prevState.touched,
				});
			});
		};
		_this.push = function (value) {
			return _this.updateArrayField(
				function (arrayLike) {
					return [].concat(copyArrayLike(arrayLike), [cloneDeep_default(value)]);
				},
				false,
				false,
			);
		};
		_this.handlePush = function (value) {
			return function () {
				return _this.push(value);
			};
		};
		_this.swap = function (indexA, indexB) {
			return _this.updateArrayField(
				function (array) {
					return swap(array, indexA, indexB);
				},
				true,
				true,
			);
		};
		_this.handleSwap = function (indexA, indexB) {
			return function () {
				return _this.swap(indexA, indexB);
			};
		};
		_this.move = function (from, to) {
			return _this.updateArrayField(
				function (array) {
					return move(array, from, to);
				},
				true,
				true,
			);
		};
		_this.handleMove = function (from, to) {
			return function () {
				return _this.move(from, to);
			};
		};
		_this.insert = function (index, value) {
			return _this.updateArrayField(
				function (array) {
					return insert(array, index, value);
				},
				function (array) {
					return insert(array, index, null);
				},
				function (array) {
					return insert(array, index, null);
				},
			);
		};
		_this.handleInsert = function (index, value) {
			return function () {
				return _this.insert(index, value);
			};
		};
		_this.replace = function (index, value) {
			return _this.updateArrayField(
				function (array) {
					return replace(array, index, value);
				},
				false,
				false,
			);
		};
		_this.handleReplace = function (index, value) {
			return function () {
				return _this.replace(index, value);
			};
		};
		_this.unshift = function (value) {
			var length = -1;
			_this.updateArrayField(
				function (array) {
					var arr = array ? [value].concat(array) : [value];
					length = arr.length;
					return arr;
				},
				function (array) {
					return array ? [null].concat(array) : [null];
				},
				function (array) {
					return array ? [null].concat(array) : [null];
				},
			);
			return length;
		};
		_this.handleUnshift = function (value) {
			return function () {
				return _this.unshift(value);
			};
		};
		_this.handleRemove = function (index) {
			return function () {
				return _this.remove(index);
			};
		};
		_this.handlePop = function () {
			return function () {
				return _this.pop();
			};
		};
		_this.remove = _this.remove.bind(_assertThisInitialized(_this));
		_this.pop = _this.pop.bind(_assertThisInitialized(_this));
		return _this;
	}
	var _proto = FieldArrayInner2.prototype;
	_proto.componentDidUpdate = function componentDidUpdate(prevProps) {
		if (
			this.props.validateOnChange &&
			this.props.formik.validateOnChange &&
			!(0, import_react_fast_compare.default)(
				getIn(prevProps.formik.values, prevProps.name),
				getIn(this.props.formik.values, this.props.name),
			)
		) {
			this.props.formik.validateForm(this.props.formik.values);
		}
	};
	_proto.remove = function remove(index) {
		var result;
		this.updateArrayField(
			// so this gets call 3 times
			function (array) {
				var copy = array ? copyArrayLike(array) : [];
				if (!result) {
					result = copy[index];
				}
				if (isFunction2(copy.splice)) {
					copy.splice(index, 1);
				}
				return isFunction2(copy.every)
					? copy.every(function (v) {
							return v === void 0;
						})
						? []
						: copy
					: copy;
			},
			true,
			true,
		);
		return result;
	};
	_proto.pop = function pop() {
		var result;
		this.updateArrayField(
			// so this gets call 3 times
			function (array) {
				var tmp = array.slice();
				if (!result) {
					result = tmp && tmp.pop && tmp.pop();
				}
				return tmp;
			},
			true,
			true,
		);
		return result;
	};
	_proto.render = function render() {
		var arrayHelpers = {
			push: this.push,
			pop: this.pop,
			swap: this.swap,
			move: this.move,
			insert: this.insert,
			replace: this.replace,
			unshift: this.unshift,
			remove: this.remove,
			handlePush: this.handlePush,
			handlePop: this.handlePop,
			handleSwap: this.handleSwap,
			handleMove: this.handleMove,
			handleInsert: this.handleInsert,
			handleReplace: this.handleReplace,
			handleUnshift: this.handleUnshift,
			handleRemove: this.handleRemove,
		};
		var _this$props2 = this.props,
			component = _this$props2.component,
			render2 = _this$props2.render,
			children = _this$props2.children,
			name = _this$props2.name,
			_this$props2$formik = _this$props2.formik,
			restOfFormik = _objectWithoutPropertiesLoose(_this$props2$formik, [
				"validate",
				"validationSchema",
			]);
		var props = _extends({}, arrayHelpers, {
			form: restOfFormik,
			name,
		});
		return component
			? (0, import_react.createElement)(component, props)
			: render2
				? render2(props)
				: children
					? typeof children === "function"
						? children(props)
						: !isEmptyChildren(children)
							? import_react.Children.only(children)
							: null
					: null;
	};
	return FieldArrayInner2;
});
/** @line 1597 */
(function (e) {
	xr(r, e);
	function r(o) {
		var n;
		return (
			(n = e.call(this, o) || this),
			(n.updateArrayField = function (i, a, s) {
				var f = n.props,
					d = f.name,
					E = f.formik.setFormikState;
				E(function (h) {
					var l = zo(s, i),
						_ = zo(a, i),
						R = K(h.values, d, i(b(h.values, d))),
						x = s ? l(b(h.errors, d)) : void 0,
						I = a ? _(b(h.touched, d)) : void 0;
					return (
						st(x) && (x = void 0),
						st(I) && (I = void 0),
						T({}, h, {
							values: R,
							errors: s ? K(h.errors, d, x) : h.errors,
							touched: a ? K(h.touched, d, I) : h.touched,
						})
					);
				});
			}),
			(n.push = function (i) {
				return n.updateArrayField(
					function (a) {
						return [].concat(ce(a), [Oe(i)]);
					},
					!1,
					!1,
				);
			}),
			(n.handlePush = function (i) {
				return function () {
					return n.push(i);
				};
			}),
			(n.swap = function (i, a) {
				return n.updateArrayField(
					function (s) {
						return ti(s, i, a);
					},
					!0,
					!0,
				);
			}),
			(n.handleSwap = function (i, a) {
				return function () {
					return n.swap(i, a);
				};
			}),
			(n.move = function (i, a) {
				return n.updateArrayField(
					function (s) {
						return ri(s, i, a);
					},
					!0,
					!0,
				);
			}),
			(n.handleMove = function (i, a) {
				return function () {
					return n.move(i, a);
				};
			}),
			(n.insert = function (i, a) {
				return n.updateArrayField(
					function (s) {
						return Fr(s, i, a);
					},
					function (s) {
						return Fr(s, i, null);
					},
					function (s) {
						return Fr(s, i, null);
					},
				);
			}),
			(n.handleInsert = function (i, a) {
				return function () {
					return n.insert(i, a);
				};
			}),
			(n.replace = function (i, a) {
				return n.updateArrayField(
					function (s) {
						return ni(s, i, a);
					},
					!1,
					!1,
				);
			}),
			(n.handleReplace = function (i, a) {
				return function () {
					return n.replace(i, a);
				};
			}),
			(n.unshift = function (i) {
				var a = -1;
				return (
					n.updateArrayField(
						function (s) {
							var f = s ? [i].concat(s) : [i];
							return ((a = f.length), f);
						},
						function (s) {
							return s ? [null].concat(s) : [null];
						},
						function (s) {
							return s ? [null].concat(s) : [null];
						},
					),
					a
				);
			}),
			(n.handleUnshift = function (i) {
				return function () {
					return n.unshift(i);
				};
			}),
			(n.handleRemove = function (i) {
				return function () {
					return n.remove(i);
				};
			}),
			(n.handlePop = function () {
				return function () {
					return n.pop();
				};
			}),
			(n.remove = n.remove.bind(Yo(n))),
			(n.pop = n.pop.bind(Yo(n))),
			n
		);
	}
	var t = r.prototype;
	return (
		(t.componentDidUpdate = function (n) {
			this.props.validateOnChange &&
				this.props.formik.validateOnChange &&
				!(0, re.default)(
					b(n.formik.values, n.name),
					b(this.props.formik.values, this.props.name),
				) &&
				this.props.formik.validateForm(this.props.formik.values);
		}),
		(t.remove = function (n) {
			var i;
			return (
				this.updateArrayField(
					function (a) {
						var s = a ? ce(a) : [];
						return (
							i || (i = s[n]),
							P(s.splice) && s.splice(n, 1),
							P(s.every) &&
							s.every(function (f) {
								return f === void 0;
							})
								? []
								: s
						);
					},
					!0,
					!0,
				),
				i
			);
		}),
		(t.pop = function () {
			var n;
			return (
				this.updateArrayField(
					function (i) {
						var a = i.slice();
						return (n || (n = a && a.pop && a.pop()), a);
					},
					!0,
					!0,
				),
				n
			);
		}),
		(t.render = function () {
			var n = {
					push: this.push,
					pop: this.pop,
					swap: this.swap,
					move: this.move,
					insert: this.insert,
					replace: this.replace,
					unshift: this.unshift,
					remove: this.remove,
					handlePush: this.handlePush,
					handlePop: this.handlePop,
					handleSwap: this.handleSwap,
					handleMove: this.handleMove,
					handleInsert: this.handleInsert,
					handleReplace: this.handleReplace,
					handleUnshift: this.handleUnshift,
					handleRemove: this.handleRemove,
				},
				i = this.props,
				a = i.component,
				s = i.render,
				f = i.children,
				d = i.name,
				E = i.formik,
				h = $(E, ["validate", "validationSchema"]),
				l = T({}, n, { form: h, name: d });
			return a
				? (0, c.createElement)(a, l)
				: s
					? s(l)
					: f
						? typeof f == "function"
							? f(l)
							: wr(f)
								? null
								: c.Children.only(f)
						: null;
		}),
		r
	);
});
/** @line 1597 */
(function (e) {
	function t(t) {
		var r;
		return (
			((r = e.call(this, t) || this).updateArrayField = function (e, t, n) {
				var o = r.props,
					i = o.name;
				(0, o.formik.setFormikState)(function (r) {
					var o = rz(n, e),
						a = rz(t, e),
						u = rS(r.values, i, e(rg(r.values, i))),
						c = n ? o(rg(r.errors, i)) : void 0,
						s = t ? a(rg(r.touched, i)) : void 0;
					return (
						rl(c) && (c = void 0),
						rl(s) && (s = void 0),
						rr({}, r, {
							values: u,
							errors: n ? rS(r.errors, i, c) : r.errors,
							touched: t ? rS(r.touched, i, s) : r.touched,
						})
					);
				});
			}),
			(r.push = function (e) {
				return r.updateArrayField(
					function (t) {
						return [].concat(rH(t), [tK(e)]);
					},
					!1,
					!1,
				);
			}),
			(r.handlePush = function (e) {
				return function () {
					return r.push(e);
				};
			}),
			(r.swap = function (e, t) {
				return r.updateArrayField(
					function (r) {
						return rV(r, e, t);
					},
					!0,
					!0,
				);
			}),
			(r.handleSwap = function (e, t) {
				return function () {
					return r.swap(e, t);
				};
			}),
			(r.move = function (e, t) {
				return r.updateArrayField(
					function (r) {
						return rD(r, e, t);
					},
					!0,
					!0,
				);
			}),
			(r.handleMove = function (e, t) {
				return function () {
					return r.move(e, t);
				};
			}),
			(r.insert = function (e, t) {
				return r.updateArrayField(
					function (r) {
						return rN(r, e, t);
					},
					function (t) {
						return rN(t, e, null);
					},
					function (t) {
						return rN(t, e, null);
					},
				);
			}),
			(r.handleInsert = function (e, t) {
				return function () {
					return r.insert(e, t);
				};
			}),
			(r.replace = function (e, t) {
				return r.updateArrayField(
					function (r) {
						return rL(r, e, t);
					},
					!1,
					!1,
				);
			}),
			(r.handleReplace = function (e, t) {
				return function () {
					return r.replace(e, t);
				};
			}),
			(r.unshift = function (e) {
				var t = -1;
				return (
					r.updateArrayField(
						function (r) {
							var n = r ? [e].concat(r) : [e];
							return ((t = n.length), n);
						},
						function (e) {
							return e ? [null].concat(e) : [null];
						},
						function (e) {
							return e ? [null].concat(e) : [null];
						},
					),
					t
				);
			}),
			(r.handleUnshift = function (e) {
				return function () {
					return r.unshift(e);
				};
			}),
			(r.handleRemove = function (e) {
				return function () {
					return r.remove(e);
				};
			}),
			(r.handlePop = function () {
				return function () {
					return r.pop();
				};
			}),
			(r.remove = r.remove.bind(ri(r))),
			(r.pop = r.pop.bind(ri(r))),
			r
		);
	}
	rn(t, e);
	var r = t.prototype;
	return (
		(r.componentDidUpdate = function (e) {
			this.props.validateOnChange &&
				this.props.formik.validateOnChange &&
				!(0, tQ.default)(
					rg(e.formik.values, e.name),
					rg(this.props.formik.values, this.props.name),
				) &&
				this.props.formik.validateForm(this.props.formik.values);
		}),
		(r.remove = function (e) {
			var t;
			return (
				this.updateArrayField(
					function (r) {
						var n = r ? rH(r) : [];
						return (
							t || (t = n[e]),
							rf(n.splice) && n.splice(e, 1),
							rf(n.every) &&
							n.every(function (e) {
								return void 0 === e;
							})
								? []
								: n
						);
					},
					!0,
					!0,
				),
				t
			);
		}),
		(r.pop = function () {
			var e;
			return (
				this.updateArrayField(
					function (t) {
						var r = t.slice();
						return (e || (e = r && r.pop && r.pop()), r);
					},
					!0,
					!0,
				),
				e
			);
		}),
		(r.render = function () {
			var e = {
					push: this.push,
					pop: this.pop,
					swap: this.swap,
					move: this.move,
					insert: this.insert,
					replace: this.replace,
					unshift: this.unshift,
					remove: this.remove,
					handlePush: this.handlePush,
					handlePop: this.handlePop,
					handleSwap: this.handleSwap,
					handleMove: this.handleMove,
					handleInsert: this.handleInsert,
					handleReplace: this.handleReplace,
					handleUnshift: this.handleUnshift,
					handleRemove: this.handleRemove,
				},
				t = this.props,
				r = t.component,
				n = t.render,
				o = t.children,
				i = t.name,
				a = ro(t.formik, ["validate", "validationSchema"]),
				u = rr({}, e, { form: a, name: i });
			return r
				? (0, tJ.createElement)(r, u)
				: n
					? n(u)
					: o
						? "function" == typeof o
							? o(u)
							: rv(o)
								? null
								: tJ.Children.only(o)
						: null;
		}),
		t
	);
});
/** @line 1600 */
(function FieldArrayInner2(props) {
	var _this;
	_this = _React$Component.call(this, props) || this;
	_this.updateArrayField = function (fn, alterTouched, alterErrors) {
		var _this$props = _this.props,
			name = _this$props.name,
			setFormikState = _this$props.formik.setFormikState;
		setFormikState(function (prevState) {
			var updateErrors = createAlterationHandler(alterErrors, fn);
			var updateTouched = createAlterationHandler(alterTouched, fn);
			var values = setIn(prevState.values, name, fn(getIn(prevState.values, name)));
			var fieldError = alterErrors ? updateErrors(getIn(prevState.errors, name)) : void 0;
			var fieldTouched = alterTouched ? updateTouched(getIn(prevState.touched, name)) : void 0;
			if (isEmptyArray(fieldError)) {
				fieldError = void 0;
			}
			if (isEmptyArray(fieldTouched)) {
				fieldTouched = void 0;
			}
			return _extends({}, prevState, {
				values,
				errors: alterErrors ? setIn(prevState.errors, name, fieldError) : prevState.errors,
				touched: alterTouched ? setIn(prevState.touched, name, fieldTouched) : prevState.touched,
			});
		});
	};
	_this.push = function (value) {
		return _this.updateArrayField(
			function (arrayLike) {
				return [].concat(copyArrayLike(arrayLike), [cloneDeep_default(value)]);
			},
			false,
			false,
		);
	};
	_this.handlePush = function (value) {
		return function () {
			return _this.push(value);
		};
	};
	_this.swap = function (indexA, indexB) {
		return _this.updateArrayField(
			function (array) {
				return swap(array, indexA, indexB);
			},
			true,
			true,
		);
	};
	_this.handleSwap = function (indexA, indexB) {
		return function () {
			return _this.swap(indexA, indexB);
		};
	};
	_this.move = function (from, to) {
		return _this.updateArrayField(
			function (array) {
				return move(array, from, to);
			},
			true,
			true,
		);
	};
	_this.handleMove = function (from, to) {
		return function () {
			return _this.move(from, to);
		};
	};
	_this.insert = function (index, value) {
		return _this.updateArrayField(
			function (array) {
				return insert(array, index, value);
			},
			function (array) {
				return insert(array, index, null);
			},
			function (array) {
				return insert(array, index, null);
			},
		);
	};
	_this.handleInsert = function (index, value) {
		return function () {
			return _this.insert(index, value);
		};
	};
	_this.replace = function (index, value) {
		return _this.updateArrayField(
			function (array) {
				return replace(array, index, value);
			},
			false,
			false,
		);
	};
	_this.handleReplace = function (index, value) {
		return function () {
			return _this.replace(index, value);
		};
	};
	_this.unshift = function (value) {
		var length = -1;
		_this.updateArrayField(
			function (array) {
				var arr = array ? [value].concat(array) : [value];
				length = arr.length;
				return arr;
			},
			function (array) {
				return array ? [null].concat(array) : [null];
			},
			function (array) {
				return array ? [null].concat(array) : [null];
			},
		);
		return length;
	};
	_this.handleUnshift = function (value) {
		return function () {
			return _this.unshift(value);
		};
	};
	_this.handleRemove = function (index) {
		return function () {
			return _this.remove(index);
		};
	};
	_this.handlePop = function () {
		return function () {
			return _this.pop();
		};
	};
	_this.remove = _this.remove.bind(_assertThisInitialized(_this));
	_this.pop = _this.pop.bind(_assertThisInitialized(_this));
	return _this;
});
/** @line 1600 */
(function r(o) {
	var n;
	return (
		(n = e.call(this, o) || this),
		(n.updateArrayField = function (i, a, s) {
			var f = n.props,
				d = f.name,
				E = f.formik.setFormikState;
			E(function (h) {
				var l = zo(s, i),
					_ = zo(a, i),
					R = K(h.values, d, i(b(h.values, d))),
					x = s ? l(b(h.errors, d)) : void 0,
					I = a ? _(b(h.touched, d)) : void 0;
				return (
					st(x) && (x = void 0),
					st(I) && (I = void 0),
					T({}, h, {
						values: R,
						errors: s ? K(h.errors, d, x) : h.errors,
						touched: a ? K(h.touched, d, I) : h.touched,
					})
				);
			});
		}),
		(n.push = function (i) {
			return n.updateArrayField(
				function (a) {
					return [].concat(ce(a), [Oe(i)]);
				},
				!1,
				!1,
			);
		}),
		(n.handlePush = function (i) {
			return function () {
				return n.push(i);
			};
		}),
		(n.swap = function (i, a) {
			return n.updateArrayField(
				function (s) {
					return ti(s, i, a);
				},
				!0,
				!0,
			);
		}),
		(n.handleSwap = function (i, a) {
			return function () {
				return n.swap(i, a);
			};
		}),
		(n.move = function (i, a) {
			return n.updateArrayField(
				function (s) {
					return ri(s, i, a);
				},
				!0,
				!0,
			);
		}),
		(n.handleMove = function (i, a) {
			return function () {
				return n.move(i, a);
			};
		}),
		(n.insert = function (i, a) {
			return n.updateArrayField(
				function (s) {
					return Fr(s, i, a);
				},
				function (s) {
					return Fr(s, i, null);
				},
				function (s) {
					return Fr(s, i, null);
				},
			);
		}),
		(n.handleInsert = function (i, a) {
			return function () {
				return n.insert(i, a);
			};
		}),
		(n.replace = function (i, a) {
			return n.updateArrayField(
				function (s) {
					return ni(s, i, a);
				},
				!1,
				!1,
			);
		}),
		(n.handleReplace = function (i, a) {
			return function () {
				return n.replace(i, a);
			};
		}),
		(n.unshift = function (i) {
			var a = -1;
			return (
				n.updateArrayField(
					function (s) {
						var f = s ? [i].concat(s) : [i];
						return ((a = f.length), f);
					},
					function (s) {
						return s ? [null].concat(s) : [null];
					},
					function (s) {
						return s ? [null].concat(s) : [null];
					},
				),
				a
			);
		}),
		(n.handleUnshift = function (i) {
			return function () {
				return n.unshift(i);
			};
		}),
		(n.handleRemove = function (i) {
			return function () {
				return n.remove(i);
			};
		}),
		(n.handlePop = function () {
			return function () {
				return n.pop();
			};
		}),
		(n.remove = n.remove.bind(Yo(n))),
		(n.pop = n.pop.bind(Yo(n))),
		n
	);
});
/** @line 1600 */
(function t(t) {
	var r;
	return (
		((r = e.call(this, t) || this).updateArrayField = function (e, t, n) {
			var o = r.props,
				i = o.name;
			(0, o.formik.setFormikState)(function (r) {
				var o = rz(n, e),
					a = rz(t, e),
					u = rS(r.values, i, e(rg(r.values, i))),
					c = n ? o(rg(r.errors, i)) : void 0,
					s = t ? a(rg(r.touched, i)) : void 0;
				return (
					rl(c) && (c = void 0),
					rl(s) && (s = void 0),
					rr({}, r, {
						values: u,
						errors: n ? rS(r.errors, i, c) : r.errors,
						touched: t ? rS(r.touched, i, s) : r.touched,
					})
				);
			});
		}),
		(r.push = function (e) {
			return r.updateArrayField(
				function (t) {
					return [].concat(rH(t), [tK(e)]);
				},
				!1,
				!1,
			);
		}),
		(r.handlePush = function (e) {
			return function () {
				return r.push(e);
			};
		}),
		(r.swap = function (e, t) {
			return r.updateArrayField(
				function (r) {
					return rV(r, e, t);
				},
				!0,
				!0,
			);
		}),
		(r.handleSwap = function (e, t) {
			return function () {
				return r.swap(e, t);
			};
		}),
		(r.move = function (e, t) {
			return r.updateArrayField(
				function (r) {
					return rD(r, e, t);
				},
				!0,
				!0,
			);
		}),
		(r.handleMove = function (e, t) {
			return function () {
				return r.move(e, t);
			};
		}),
		(r.insert = function (e, t) {
			return r.updateArrayField(
				function (r) {
					return rN(r, e, t);
				},
				function (t) {
					return rN(t, e, null);
				},
				function (t) {
					return rN(t, e, null);
				},
			);
		}),
		(r.handleInsert = function (e, t) {
			return function () {
				return r.insert(e, t);
			};
		}),
		(r.replace = function (e, t) {
			return r.updateArrayField(
				function (r) {
					return rL(r, e, t);
				},
				!1,
				!1,
			);
		}),
		(r.handleReplace = function (e, t) {
			return function () {
				return r.replace(e, t);
			};
		}),
		(r.unshift = function (e) {
			var t = -1;
			return (
				r.updateArrayField(
					function (r) {
						var n = r ? [e].concat(r) : [e];
						return ((t = n.length), n);
					},
					function (e) {
						return e ? [null].concat(e) : [null];
					},
					function (e) {
						return e ? [null].concat(e) : [null];
					},
				),
				t
			);
		}),
		(r.handleUnshift = function (e) {
			return function () {
				return r.unshift(e);
			};
		}),
		(r.handleRemove = function (e) {
			return function () {
				return r.remove(e);
			};
		}),
		(r.handlePop = function () {
			return function () {
				return r.pop();
			};
		}),
		(r.remove = r.remove.bind(ri(r))),
		(r.pop = r.pop.bind(ri(r))),
		r
	);
});
/** @line 1606 */
(function (fn, alterTouched, alterErrors) {
	var _this$props = _this.props,
		name = _this$props.name,
		setFormikState = _this$props.formik.setFormikState;
	setFormikState(function (prevState) {
		var updateErrors = createAlterationHandler(alterErrors, fn);
		var updateTouched = createAlterationHandler(alterTouched, fn);
		var values = setIn(prevState.values, name, fn(getIn(prevState.values, name)));
		var fieldError = alterErrors ? updateErrors(getIn(prevState.errors, name)) : void 0;
		var fieldTouched = alterTouched ? updateTouched(getIn(prevState.touched, name)) : void 0;
		if (isEmptyArray(fieldError)) {
			fieldError = void 0;
		}
		if (isEmptyArray(fieldTouched)) {
			fieldTouched = void 0;
		}
		return _extends({}, prevState, {
			values,
			errors: alterErrors ? setIn(prevState.errors, name, fieldError) : prevState.errors,
			touched: alterTouched ? setIn(prevState.touched, name, fieldTouched) : prevState.touched,
		});
	});
});
/** @line 1606 */
(function (i, a, s) {
	var f = n.props,
		d = f.name,
		E = f.formik.setFormikState;
	E(function (h) {
		var l = zo(s, i),
			_ = zo(a, i),
			R = K(h.values, d, i(b(h.values, d))),
			x = s ? l(b(h.errors, d)) : void 0,
			I = a ? _(b(h.touched, d)) : void 0;
		return (
			st(x) && (x = void 0),
			st(I) && (I = void 0),
			T({}, h, {
				values: R,
				errors: s ? K(h.errors, d, x) : h.errors,
				touched: a ? K(h.touched, d, I) : h.touched,
			})
		);
	});
});
/** @line 1606 */
(function (e, t, n) {
	var o = r.props,
		i = o.name;
	(0, o.formik.setFormikState)(function (r) {
		var o = rz(n, e),
			a = rz(t, e),
			u = rS(r.values, i, e(rg(r.values, i))),
			c = n ? o(rg(r.errors, i)) : void 0,
			s = t ? a(rg(r.touched, i)) : void 0;
		return (
			rl(c) && (c = void 0),
			rl(s) && (s = void 0),
			rr({}, r, {
				values: u,
				errors: n ? rS(r.errors, i, c) : r.errors,
				touched: t ? rS(r.touched, i, s) : r.touched,
			})
		);
	});
});
/** @line 1610 */
(function (prevState) {
	var updateErrors = createAlterationHandler(alterErrors, fn);
	var updateTouched = createAlterationHandler(alterTouched, fn);
	var values = setIn(prevState.values, name, fn(getIn(prevState.values, name)));
	var fieldError = alterErrors ? updateErrors(getIn(prevState.errors, name)) : void 0;
	var fieldTouched = alterTouched ? updateTouched(getIn(prevState.touched, name)) : void 0;
	if (isEmptyArray(fieldError)) {
		fieldError = void 0;
	}
	if (isEmptyArray(fieldTouched)) {
		fieldTouched = void 0;
	}
	return _extends({}, prevState, {
		values,
		errors: alterErrors ? setIn(prevState.errors, name, fieldError) : prevState.errors,
		touched: alterTouched ? setIn(prevState.touched, name, fieldTouched) : prevState.touched,
	});
});
/** @line 1610 */
(function (h) {
	var l = zo(s, i),
		_ = zo(a, i),
		R = K(h.values, d, i(b(h.values, d))),
		x = s ? l(b(h.errors, d)) : void 0,
		I = a ? _(b(h.touched, d)) : void 0;
	return (
		st(x) && (x = void 0),
		st(I) && (I = void 0),
		T({}, h, {
			values: R,
			errors: s ? K(h.errors, d, x) : h.errors,
			touched: a ? K(h.touched, d, I) : h.touched,
		})
	);
});
/** @line 1671 */
(function (index, value) {
	return _this.updateArrayField(
		function (array) {
			return insert(array, index, value);
		},
		function (array) {
			return insert(array, index, null);
		},
		function (array) {
			return insert(array, index, null);
		},
	);
});
/** @line 1699 */
(function (value) {
	var length = -1;
	_this.updateArrayField(
		function (array) {
			var arr = array ? [value].concat(array) : [value];
			length = arr.length;
			return arr;
		},
		function (array) {
			return array ? [null].concat(array) : [null];
		},
		function (array) {
			return array ? [null].concat(array) : [null];
		},
	);
	return length;
});
/** @line 1699 */
(function (i) {
	var a = -1;
	return (
		n.updateArrayField(
			function (s) {
				var f = s ? [i].concat(s) : [i];
				return ((a = f.length), f);
			},
			function (s) {
				return s ? [null].concat(s) : [null];
			},
			function (s) {
				return s ? [null].concat(s) : [null];
			},
		),
		a
	);
});
/** @line 1740 */
(function componentDidUpdate(prevProps) {
	if (
		this.props.validateOnChange &&
		this.props.formik.validateOnChange &&
		!(0, import_react_fast_compare.default)(
			getIn(prevProps.formik.values, prevProps.name),
			getIn(this.props.formik.values, this.props.name),
		)
	) {
		this.props.formik.validateForm(this.props.formik.values);
	}
});
/** @line 1740 */
(function (n) {
	this.props.validateOnChange &&
		this.props.formik.validateOnChange &&
		!(0, re.default)(b(n.formik.values, n.name), b(this.props.formik.values, this.props.name)) &&
		this.props.formik.validateForm(this.props.formik.values);
});
/** @line 1746 */
(function remove(index) {
	var result;
	this.updateArrayField(
		// so this gets call 3 times
		function (array) {
			var copy = array ? copyArrayLike(array) : [];
			if (!result) {
				result = copy[index];
			}
			if (isFunction2(copy.splice)) {
				copy.splice(index, 1);
			}
			return isFunction2(copy.every)
				? copy.every(function (v) {
						return v === void 0;
					})
					? []
					: copy
				: copy;
		},
		true,
		true,
	);
	return result;
});
/** @line 1746 */
(function (n) {
	var i;
	return (
		this.updateArrayField(
			function (a) {
				var s = a ? ce(a) : [];
				return (
					i || (i = s[n]),
					P(s.splice) && s.splice(n, 1),
					P(s.every) &&
					s.every(function (f) {
						return f === void 0;
					})
						? []
						: s
				);
			},
			!0,
			!0,
		),
		i
	);
});
/** @line 1746 */
(function (e) {
	var t;
	return (
		this.updateArrayField(
			function (r) {
				var n = r ? rH(r) : [];
				return (
					t || (t = n[e]),
					rf(n.splice) && n.splice(e, 1),
					rf(n.every) &&
					n.every(function (e) {
						return void 0 === e;
					})
						? []
						: n
				);
			},
			!0,
			!0,
		),
		t
	);
});
/** @line 1750 */
(function (array) {
	var copy = array ? copyArrayLike(array) : [];
	if (!result) {
		result = copy[index];
	}
	if (isFunction2(copy.splice)) {
		copy.splice(index, 1);
	}
	return isFunction2(copy.every)
		? copy.every(function (v) {
				return v === void 0;
			})
			? []
			: copy
		: copy;
});
/** @line 1750 */
(function (a) {
	var s = a ? ce(a) : [];
	return (
		i || (i = s[n]),
		P(s.splice) && s.splice(n, 1),
		P(s.every) &&
		s.every(function (f) {
			return f === void 0;
		})
			? []
			: s
	);
});
/** @line 1750 */
(function (r) {
	var n = r ? rH(r) : [];
	return (
		t || (t = n[e]),
		rf(n.splice) && n.splice(e, 1),
		rf(n.every) &&
		n.every(function (e) {
			return void 0 === e;
		})
			? []
			: n
	);
});
/** @line 1769 */
(function pop() {
	var result;
	this.updateArrayField(
		// so this gets call 3 times
		function (array) {
			var tmp = array.slice();
			if (!result) {
				result = tmp && tmp.pop && tmp.pop();
			}
			return tmp;
		},
		true,
		true,
	);
	return result;
});
/** @line 1769 */
(function () {
	var n;
	return (
		this.updateArrayField(
			function (i) {
				var a = i.slice();
				return (n || (n = a && a.pop && a.pop()), a);
			},
			!0,
			!0,
		),
		n
	);
});
/** @line 1773 */
(function (array) {
	var tmp = array.slice();
	if (!result) {
		result = tmp && tmp.pop && tmp.pop();
	}
	return tmp;
});
/** @line 1785 */
(function render() {
	var arrayHelpers = {
		push: this.push,
		pop: this.pop,
		swap: this.swap,
		move: this.move,
		insert: this.insert,
		replace: this.replace,
		unshift: this.unshift,
		remove: this.remove,
		handlePush: this.handlePush,
		handlePop: this.handlePop,
		handleSwap: this.handleSwap,
		handleMove: this.handleMove,
		handleInsert: this.handleInsert,
		handleReplace: this.handleReplace,
		handleUnshift: this.handleUnshift,
		handleRemove: this.handleRemove,
	};
	var _this$props2 = this.props,
		component = _this$props2.component,
		render2 = _this$props2.render,
		children = _this$props2.children,
		name = _this$props2.name,
		_this$props2$formik = _this$props2.formik,
		restOfFormik = _objectWithoutPropertiesLoose(_this$props2$formik, [
			"validate",
			"validationSchema",
		]);
	var props = _extends({}, arrayHelpers, {
		form: restOfFormik,
		name,
	});
	return component
		? (0, import_react.createElement)(component, props)
		: render2
			? render2(props)
			: children
				? typeof children === "function"
					? children(props)
					: !isEmptyChildren(children)
						? import_react.Children.only(children)
						: null
				: null;
});
/** @line 1785 */
(function () {
	var n = {
			push: this.push,
			pop: this.pop,
			swap: this.swap,
			move: this.move,
			insert: this.insert,
			replace: this.replace,
			unshift: this.unshift,
			remove: this.remove,
			handlePush: this.handlePush,
			handlePop: this.handlePop,
			handleSwap: this.handleSwap,
			handleMove: this.handleMove,
			handleInsert: this.handleInsert,
			handleReplace: this.handleReplace,
			handleUnshift: this.handleUnshift,
			handleRemove: this.handleRemove,
		},
		i = this.props,
		a = i.component,
		s = i.render,
		f = i.children,
		d = i.name,
		E = i.formik,
		h = $(E, ["validate", "validationSchema"]),
		l = T({}, n, { form: h, name: d });
	return a
		? (0, c.createElement)(a, l)
		: s
			? s(l)
			: f
				? typeof f == "function"
					? f(l)
					: wr(f)
						? null
						: c.Children.only(f)
				: null;
});
/** @line 1785 */
(function () {
	var e = {
			push: this.push,
			pop: this.pop,
			swap: this.swap,
			move: this.move,
			insert: this.insert,
			replace: this.replace,
			unshift: this.unshift,
			remove: this.remove,
			handlePush: this.handlePush,
			handlePop: this.handlePop,
			handleSwap: this.handleSwap,
			handleMove: this.handleMove,
			handleInsert: this.handleInsert,
			handleReplace: this.handleReplace,
			handleUnshift: this.handleUnshift,
			handleRemove: this.handleRemove,
		},
		t = this.props,
		r = t.component,
		n = t.render,
		o = t.children,
		i = t.name,
		a = ro(t.formik, ["validate", "validationSchema"]),
		u = rr({}, e, { form: a, name: i });
	return r
		? (0, tJ.createElement)(r, u)
		: n
			? n(u)
			: o
				? "function" == typeof o
					? o(u)
					: rv(o)
						? null
						: tJ.Children.only(o)
				: null;
});
/** @line 1830 */
(function (_React$Component) {
	_inheritsLoose(ErrorMessageImpl2, _React$Component);
	function ErrorMessageImpl2() {
		return _React$Component.apply(this, arguments) || this;
	}
	var _proto = ErrorMessageImpl2.prototype;
	_proto.shouldComponentUpdate = function shouldComponentUpdate(props) {
		if (
			getIn(this.props.formik.errors, this.props.name) !==
				getIn(props.formik.errors, this.props.name) ||
			getIn(this.props.formik.touched, this.props.name) !==
				getIn(props.formik.touched, this.props.name) ||
			Object.keys(this.props).length !== Object.keys(props).length
		) {
			return true;
		} else {
			return false;
		}
	};
	_proto.render = function render() {
		var _this$props = this.props,
			component = _this$props.component,
			formik = _this$props.formik,
			render2 = _this$props.render,
			children = _this$props.children,
			name = _this$props.name,
			rest = _objectWithoutPropertiesLoose(_this$props, [
				"component",
				"formik",
				"render",
				"children",
				"name",
			]);
		var touch = getIn(formik.touched, name);
		var error = getIn(formik.errors, name);
		return !!touch && !!error
			? render2
				? isFunction2(render2)
					? render2(error)
					: null
				: children
					? isFunction2(children)
						? children(error)
						: null
					: component
						? (0, import_react.createElement)(component, rest, error)
						: error
			: null;
	};
	return ErrorMessageImpl2;
});
/** @line 1830 */
(function (e) {
	xr(r, e);
	function r() {
		return e.apply(this, arguments) || this;
	}
	var t = r.prototype;
	return (
		(t.shouldComponentUpdate = function (n) {
			return (
				b(this.props.formik.errors, this.props.name) !== b(n.formik.errors, this.props.name) ||
				b(this.props.formik.touched, this.props.name) !== b(n.formik.touched, this.props.name) ||
				Object.keys(this.props).length !== Object.keys(n).length
			);
		}),
		(t.render = function () {
			var n = this.props,
				i = n.component,
				a = n.formik,
				s = n.render,
				f = n.children,
				d = n.name,
				E = $(n, ["component", "formik", "render", "children", "name"]),
				h = b(a.touched, d),
				l = b(a.errors, d);
			return h && l
				? s
					? P(s)
						? s(l)
						: null
					: f
						? P(f)
							? f(l)
							: null
						: i
							? (0, c.createElement)(i, E, l)
							: l
				: null;
		}),
		r
	);
});
/** @line 1830 */
(function (e) {
	function t() {
		return e.apply(this, arguments) || this;
	}
	rn(t, e);
	var r = t.prototype;
	return (
		(r.shouldComponentUpdate = function (e) {
			return (
				rg(this.props.formik.errors, this.props.name) !== rg(e.formik.errors, this.props.name) ||
				rg(this.props.formik.touched, this.props.name) !== rg(e.formik.touched, this.props.name) ||
				Object.keys(this.props).length !== Object.keys(e).length
			);
		}),
		(r.render = function () {
			var e = this.props,
				t = e.component,
				r = e.formik,
				n = e.render,
				o = e.children,
				i = e.name,
				a = ro(e, ["component", "formik", "render", "children", "name"]),
				u = rg(r.touched, i),
				c = rg(r.errors, i);
			return u && c
				? n
					? rf(n)
						? n(c)
						: null
					: o
						? rf(o)
							? o(c)
							: null
						: t
							? (0, tJ.createElement)(t, a, c)
							: c
				: null;
		}),
		t
	);
});
/** @line 1839 */
(function shouldComponentUpdate(props) {
	if (
		getIn(this.props.formik.errors, this.props.name) !==
			getIn(props.formik.errors, this.props.name) ||
		getIn(this.props.formik.touched, this.props.name) !==
			getIn(props.formik.touched, this.props.name) ||
		Object.keys(this.props).length !== Object.keys(props).length
	) {
		return true;
	} else {
		return false;
	}
});
/** @line 1839 */
(function (n) {
	return (
		b(this.props.formik.errors, this.props.name) !== b(n.formik.errors, this.props.name) ||
		b(this.props.formik.touched, this.props.name) !== b(n.formik.touched, this.props.name) ||
		Object.keys(this.props).length !== Object.keys(n).length
	);
});
/** @line 1847 */
(function render() {
	var _this$props = this.props,
		component = _this$props.component,
		formik = _this$props.formik,
		render2 = _this$props.render,
		children = _this$props.children,
		name = _this$props.name,
		rest = _objectWithoutPropertiesLoose(_this$props, [
			"component",
			"formik",
			"render",
			"children",
			"name",
		]);
	var touch = getIn(formik.touched, name);
	var error = getIn(formik.errors, name);
	return !!touch && !!error
		? render2
			? isFunction2(render2)
				? render2(error)
				: null
			: children
				? isFunction2(children)
					? children(error)
					: null
				: component
					? (0, import_react.createElement)(component, rest, error)
					: error
		: null;
});
/** @line 1847 */
(function () {
	var n = this.props,
		i = n.component,
		a = n.formik,
		s = n.render,
		f = n.children,
		d = n.name,
		E = $(n, ["component", "formik", "render", "children", "name"]),
		h = b(a.touched, d),
		l = b(a.errors, d);
	return h && l
		? s
			? P(s)
				? s(l)
				: null
			: f
				? P(f)
					? f(l)
					: null
				: i
					? (0, c.createElement)(i, E, l)
					: l
		: null;
});
/** @line 1871 */
(function (_React$Component) {
	_inheritsLoose(FastFieldInner2, _React$Component);
	function FastFieldInner2(props) {
		var _this;
		_this = _React$Component.call(this, props) || this;
		var render = props.render,
			children = props.children,
			component = props.component,
			is = props.as,
			name = props.name;
		!!render
			? false
				? tiny_warning_esm_default(
						false,
						"<FastField render> has been deprecated. Please use a child callback function instead: <FastField name={" +
							name +
							"}>{props => ...}</FastField> instead.",
					)
				: tiny_warning_esm_default(false)
			: void 0;
		!!(component && render)
			? false
				? tiny_warning_esm_default(
						false,
						"You should not use <FastField component> and <FastField render> in the same <FastField> component; <FastField component> will be ignored",
					)
				: tiny_warning_esm_default(false)
			: void 0;
		!!(is && children && isFunction2(children))
			? false
				? tiny_warning_esm_default(
						false,
						"You should not use <FastField as> and <FastField children> as a function in the same <FastField> component; <FastField as> will be ignored.",
					)
				: tiny_warning_esm_default(false)
			: void 0;
		!!(component && children && isFunction2(children))
			? false
				? tiny_warning_esm_default(
						false,
						"You should not use <FastField component> and <FastField children> as a function in the same <FastField> component; <FastField component> will be ignored.",
					)
				: tiny_warning_esm_default(false)
			: void 0;
		!!(render && children && !isEmptyChildren(children))
			? false
				? tiny_warning_esm_default(
						false,
						"You should not use <FastField render> and <FastField children> in the same <FastField> component; <FastField children> will be ignored",
					)
				: tiny_warning_esm_default(false)
			: void 0;
		return _this;
	}
	var _proto = FastFieldInner2.prototype;
	_proto.shouldComponentUpdate = function shouldComponentUpdate(props) {
		if (this.props.shouldUpdate) {
			return this.props.shouldUpdate(props, this.props);
		} else if (
			props.name !== this.props.name ||
			getIn(props.formik.values, this.props.name) !==
				getIn(this.props.formik.values, this.props.name) ||
			getIn(props.formik.errors, this.props.name) !==
				getIn(this.props.formik.errors, this.props.name) ||
			getIn(props.formik.touched, this.props.name) !==
				getIn(this.props.formik.touched, this.props.name) ||
			Object.keys(this.props).length !== Object.keys(props).length ||
			props.formik.isSubmitting !== this.props.formik.isSubmitting
		) {
			return true;
		} else {
			return false;
		}
	};
	_proto.componentDidMount = function componentDidMount() {
		this.props.formik.registerField(this.props.name, {
			validate: this.props.validate,
		});
	};
	_proto.componentDidUpdate = function componentDidUpdate(prevProps) {
		if (this.props.name !== prevProps.name) {
			this.props.formik.unregisterField(prevProps.name);
			this.props.formik.registerField(this.props.name, {
				validate: this.props.validate,
			});
		}
		if (this.props.validate !== prevProps.validate) {
			this.props.formik.registerField(this.props.name, {
				validate: this.props.validate,
			});
		}
	};
	_proto.componentWillUnmount = function componentWillUnmount() {
		this.props.formik.unregisterField(this.props.name);
	};
	_proto.render = function render() {
		var _this$props = this.props,
			name = _this$props.name,
			render2 = _this$props.render,
			is = _this$props.as,
			children = _this$props.children,
			component = _this$props.component,
			formik = _this$props.formik,
			props = _objectWithoutPropertiesLoose(_this$props, [
				"validate",
				"name",
				"render",
				"as",
				"children",
				"component",
				"shouldUpdate",
				"formik",
			]);
		var restOfFormik = _objectWithoutPropertiesLoose(formik, ["validate", "validationSchema"]);
		var field = formik.getFieldProps(
			_extends(
				{
					name,
				},
				props,
			),
		);
		var meta = {
			value: getIn(formik.values, name),
			error: getIn(formik.errors, name),
			touched: !!getIn(formik.touched, name),
			initialValue: getIn(formik.initialValues, name),
			initialTouched: !!getIn(formik.initialTouched, name),
			initialError: getIn(formik.initialErrors, name),
		};
		var bag = {
			field,
			meta,
			form: restOfFormik,
		};
		if (render2) {
			return render2(bag);
		}
		if (isFunction2(children)) {
			return children(bag);
		}
		if (component) {
			if (typeof component === "string") {
				var innerRef = props.innerRef,
					rest = _objectWithoutPropertiesLoose(props, ["innerRef"]);
				return (0, import_react.createElement)(
					component,
					_extends(
						{
							ref: innerRef,
						},
						field,
						rest,
					),
					children,
				);
			}
			return (0, import_react.createElement)(
				component,
				_extends(
					{
						field,
						form: formik,
					},
					props,
				),
				children,
			);
		}
		var asElement = is || "input";
		if (typeof asElement === "string") {
			var _innerRef = props.innerRef,
				_rest = _objectWithoutPropertiesLoose(props, ["innerRef"]);
			return (0, import_react.createElement)(
				asElement,
				_extends(
					{
						ref: _innerRef,
					},
					field,
					_rest,
				),
				children,
			);
		}
		return (0, import_react.createElement)(asElement, _extends({}, field, props), children);
	};
	return FastFieldInner2;
});
/** @line 1871 */
(function (e) {
	xr(r, e);
	function r(o) {
		var n;
		n = e.call(this, o) || this;
		var i = o.render,
			a = o.children,
			s = o.component,
			f = o.as,
			d = o.name;
		return (
			i && ee(!1),
			s && i && ee(!1),
			f && a && P(a) && ee(!1),
			s && a && P(a) && ee(!1),
			i && a && !wr(a) && ee(!1),
			n
		);
	}
	var t = r.prototype;
	return (
		(t.shouldComponentUpdate = function (n) {
			return this.props.shouldUpdate
				? this.props.shouldUpdate(n, this.props)
				: n.name !== this.props.name ||
						b(n.formik.values, this.props.name) !== b(this.props.formik.values, this.props.name) ||
						b(n.formik.errors, this.props.name) !== b(this.props.formik.errors, this.props.name) ||
						b(n.formik.touched, this.props.name) !==
							b(this.props.formik.touched, this.props.name) ||
						Object.keys(this.props).length !== Object.keys(n).length ||
						n.formik.isSubmitting !== this.props.formik.isSubmitting;
		}),
		(t.componentDidMount = function () {
			this.props.formik.registerField(this.props.name, { validate: this.props.validate });
		}),
		(t.componentDidUpdate = function (n) {
			(this.props.name !== n.name &&
				(this.props.formik.unregisterField(n.name),
				this.props.formik.registerField(this.props.name, { validate: this.props.validate })),
				this.props.validate !== n.validate &&
					this.props.formik.registerField(this.props.name, { validate: this.props.validate }));
		}),
		(t.componentWillUnmount = function () {
			this.props.formik.unregisterField(this.props.name);
		}),
		(t.render = function () {
			var n = this.props,
				i = n.name,
				a = n.render,
				s = n.as,
				f = n.children,
				d = n.component,
				E = n.formik,
				h = $(n, [
					"validate",
					"name",
					"render",
					"as",
					"children",
					"component",
					"shouldUpdate",
					"formik",
				]),
				l = $(E, ["validate", "validationSchema"]),
				_ = E.getFieldProps(T({ name: i }, h)),
				R = {
					value: b(E.values, i),
					error: b(E.errors, i),
					touched: !!b(E.touched, i),
					initialValue: b(E.initialValues, i),
					initialTouched: !!b(E.initialTouched, i),
					initialError: b(E.initialErrors, i),
				},
				x = { field: _, meta: R, form: l };
			if (a) return a(x);
			if (P(f)) return f(x);
			if (d) {
				if (typeof d == "string") {
					var I = h.innerRef,
						N = $(h, ["innerRef"]);
					return (0, c.createElement)(d, T({ ref: I }, _, N), f);
				}
				return (0, c.createElement)(d, T({ field: _, form: E }, h), f);
			}
			var V = s || "input";
			if (typeof V == "string") {
				var Ie = h.innerRef,
					Ce = $(h, ["innerRef"]);
				return (0, c.createElement)(V, T({ ref: Ie }, _, Ce), f);
			}
			return (0, c.createElement)(V, T({}, _, h), f);
		}),
		r
	);
});
/** @line 1871 */
(function (e) {
	function t(t) {
		var r = e.call(this, t) || this,
			n = t.render,
			o = t.children,
			i = t.component,
			a = t.as;
		return (
			t.name,
			n && tX(!1),
			i && n && tX(!1),
			a && o && rf(o) && tX(!1),
			i && o && rf(o) && tX(!1),
			n && o && !rv(o) && tX(!1),
			r
		);
	}
	rn(t, e);
	var r = t.prototype;
	return (
		(r.shouldComponentUpdate = function (e) {
			return this.props.shouldUpdate
				? this.props.shouldUpdate(e, this.props)
				: e.name !== this.props.name ||
						rg(e.formik.values, this.props.name) !==
							rg(this.props.formik.values, this.props.name) ||
						rg(e.formik.errors, this.props.name) !==
							rg(this.props.formik.errors, this.props.name) ||
						rg(e.formik.touched, this.props.name) !==
							rg(this.props.formik.touched, this.props.name) ||
						Object.keys(this.props).length !== Object.keys(e).length ||
						e.formik.isSubmitting !== this.props.formik.isSubmitting;
		}),
		(r.componentDidMount = function () {
			this.props.formik.registerField(this.props.name, { validate: this.props.validate });
		}),
		(r.componentDidUpdate = function (e) {
			(this.props.name !== e.name &&
				(this.props.formik.unregisterField(e.name),
				this.props.formik.registerField(this.props.name, { validate: this.props.validate })),
				this.props.validate !== e.validate &&
					this.props.formik.registerField(this.props.name, { validate: this.props.validate }));
		}),
		(r.componentWillUnmount = function () {
			this.props.formik.unregisterField(this.props.name);
		}),
		(r.render = function () {
			var e = this.props,
				t = e.name,
				r = e.render,
				n = e.as,
				o = e.children,
				i = e.component,
				a = e.formik,
				u = ro(e, [
					"validate",
					"name",
					"render",
					"as",
					"children",
					"component",
					"shouldUpdate",
					"formik",
				]),
				c = ro(a, ["validate", "validationSchema"]),
				s = a.getFieldProps(rr({ name: t }, u)),
				l = {
					field: s,
					meta: {
						value: rg(a.values, t),
						error: rg(a.errors, t),
						touched: !!rg(a.touched, t),
						initialValue: rg(a.initialValues, t),
						initialTouched: !!rg(a.initialTouched, t),
						initialError: rg(a.initialErrors, t),
					},
					form: c,
				};
			if (r) return r(l);
			if (rf(o)) return o(l);
			if (i) {
				if ("string" == typeof i) {
					var f = u.innerRef,
						p = ro(u, ["innerRef"]);
					return (0, tJ.createElement)(i, rr({ ref: f }, s, p), o);
				}
				return (0, tJ.createElement)(i, rr({ field: s, form: a }, u), o);
			}
			var d = n || "input";
			if ("string" == typeof d) {
				var y = u.innerRef,
					h = ro(u, ["innerRef"]);
				return (0, tJ.createElement)(d, rr({ ref: y }, s, h), o);
			}
			return (0, tJ.createElement)(d, rr({}, s, u), o);
		}),
		t
	);
});
/** @line 1874 */
(function FastFieldInner2(props) {
	var _this;
	_this = _React$Component.call(this, props) || this;
	var render = props.render,
		children = props.children,
		component = props.component,
		is = props.as,
		name = props.name;
	!!render
		? false
			? tiny_warning_esm_default(
					false,
					"<FastField render> has been deprecated. Please use a child callback function instead: <FastField name={" +
						name +
						"}>{props => ...}</FastField> instead.",
				)
			: tiny_warning_esm_default(false)
		: void 0;
	!!(component && render)
		? false
			? tiny_warning_esm_default(
					false,
					"You should not use <FastField component> and <FastField render> in the same <FastField> component; <FastField component> will be ignored",
				)
			: tiny_warning_esm_default(false)
		: void 0;
	!!(is && children && isFunction2(children))
		? false
			? tiny_warning_esm_default(
					false,
					"You should not use <FastField as> and <FastField children> as a function in the same <FastField> component; <FastField as> will be ignored.",
				)
			: tiny_warning_esm_default(false)
		: void 0;
	!!(component && children && isFunction2(children))
		? false
			? tiny_warning_esm_default(
					false,
					"You should not use <FastField component> and <FastField children> as a function in the same <FastField> component; <FastField component> will be ignored.",
				)
			: tiny_warning_esm_default(false)
		: void 0;
	!!(render && children && !isEmptyChildren(children))
		? false
			? tiny_warning_esm_default(
					false,
					"You should not use <FastField render> and <FastField children> in the same <FastField> component; <FastField children> will be ignored",
				)
			: tiny_warning_esm_default(false)
		: void 0;
	return _this;
});
/** @line 1874 */
(function r(o) {
	var n;
	n = e.call(this, o) || this;
	var i = o.render,
		a = o.children,
		s = o.component,
		f = o.as,
		d = o.name;
	return (
		i && ee(!1),
		s && i && ee(!1),
		f && a && P(a) && ee(!1),
		s && a && P(a) && ee(!1),
		i && a && !wr(a) && ee(!1),
		n
	);
});
/** @line 1874 */
(function t(t) {
	var r = e.call(this, t) || this,
		n = t.render,
		o = t.children,
		i = t.component,
		a = t.as;
	return (
		t.name,
		n && tX(!1),
		i && n && tX(!1),
		a && o && rf(o) && tX(!1),
		i && o && rf(o) && tX(!1),
		n && o && !rv(o) && tX(!1),
		r
	);
});
/** @line 1893 */
(function shouldComponentUpdate(props) {
	if (this.props.shouldUpdate) {
		return this.props.shouldUpdate(props, this.props);
	} else if (
		props.name !== this.props.name ||
		getIn(props.formik.values, this.props.name) !==
			getIn(this.props.formik.values, this.props.name) ||
		getIn(props.formik.errors, this.props.name) !==
			getIn(this.props.formik.errors, this.props.name) ||
		getIn(props.formik.touched, this.props.name) !==
			getIn(this.props.formik.touched, this.props.name) ||
		Object.keys(this.props).length !== Object.keys(props).length ||
		props.formik.isSubmitting !== this.props.formik.isSubmitting
	) {
		return true;
	} else {
		return false;
	}
});
/** @line 1893 */
(function (n) {
	return this.props.shouldUpdate
		? this.props.shouldUpdate(n, this.props)
		: n.name !== this.props.name ||
				b(n.formik.values, this.props.name) !== b(this.props.formik.values, this.props.name) ||
				b(n.formik.errors, this.props.name) !== b(this.props.formik.errors, this.props.name) ||
				b(n.formik.touched, this.props.name) !== b(this.props.formik.touched, this.props.name) ||
				Object.keys(this.props).length !== Object.keys(n).length ||
				n.formik.isSubmitting !== this.props.formik.isSubmitting;
});
/** @line 1911 */
(function componentDidUpdate(prevProps) {
	if (this.props.name !== prevProps.name) {
		this.props.formik.unregisterField(prevProps.name);
		this.props.formik.registerField(this.props.name, {
			validate: this.props.validate,
		});
	}
	if (this.props.validate !== prevProps.validate) {
		this.props.formik.registerField(this.props.name, {
			validate: this.props.validate,
		});
	}
});
/** @line 1911 */
(function (n) {
	(this.props.name !== n.name &&
		(this.props.formik.unregisterField(n.name),
		this.props.formik.registerField(this.props.name, { validate: this.props.validate })),
		this.props.validate !== n.validate &&
			this.props.formik.registerField(this.props.name, { validate: this.props.validate }));
});
/** @line 1930 */
(function render() {
	var _this$props = this.props,
		name = _this$props.name,
		render2 = _this$props.render,
		is = _this$props.as,
		children = _this$props.children,
		component = _this$props.component,
		formik = _this$props.formik,
		props = _objectWithoutPropertiesLoose(_this$props, [
			"validate",
			"name",
			"render",
			"as",
			"children",
			"component",
			"shouldUpdate",
			"formik",
		]);
	var restOfFormik = _objectWithoutPropertiesLoose(formik, ["validate", "validationSchema"]);
	var field = formik.getFieldProps(
		_extends(
			{
				name,
			},
			props,
		),
	);
	var meta = {
		value: getIn(formik.values, name),
		error: getIn(formik.errors, name),
		touched: !!getIn(formik.touched, name),
		initialValue: getIn(formik.initialValues, name),
		initialTouched: !!getIn(formik.initialTouched, name),
		initialError: getIn(formik.initialErrors, name),
	};
	var bag = {
		field,
		meta,
		form: restOfFormik,
	};
	if (render2) {
		return render2(bag);
	}
	if (isFunction2(children)) {
		return children(bag);
	}
	if (component) {
		if (typeof component === "string") {
			var innerRef = props.innerRef,
				rest = _objectWithoutPropertiesLoose(props, ["innerRef"]);
			return (0, import_react.createElement)(
				component,
				_extends(
					{
						ref: innerRef,
					},
					field,
					rest,
				),
				children,
			);
		}
		return (0, import_react.createElement)(
			component,
			_extends(
				{
					field,
					form: formik,
				},
				props,
			),
			children,
		);
	}
	var asElement = is || "input";
	if (typeof asElement === "string") {
		var _innerRef = props.innerRef,
			_rest = _objectWithoutPropertiesLoose(props, ["innerRef"]);
		return (0, import_react.createElement)(
			asElement,
			_extends(
				{
					ref: _innerRef,
				},
				field,
				_rest,
			),
			children,
		);
	}
	return (0, import_react.createElement)(asElement, _extends({}, field, props), children);
});
/** @line 1930 */
(function () {
	var n = this.props,
		i = n.name,
		a = n.render,
		s = n.as,
		f = n.children,
		d = n.component,
		E = n.formik,
		h = $(n, [
			"validate",
			"name",
			"render",
			"as",
			"children",
			"component",
			"shouldUpdate",
			"formik",
		]),
		l = $(E, ["validate", "validationSchema"]),
		_ = E.getFieldProps(T({ name: i }, h)),
		R = {
			value: b(E.values, i),
			error: b(E.errors, i),
			touched: !!b(E.touched, i),
			initialValue: b(E.initialValues, i),
			initialTouched: !!b(E.initialTouched, i),
			initialError: b(E.initialErrors, i),
		},
		x = { field: _, meta: R, form: l };
	if (a) return a(x);
	if (P(f)) return f(x);
	if (d) {
		if (typeof d == "string") {
			var I = h.innerRef,
				N = $(h, ["innerRef"]);
			return (0, c.createElement)(d, T({ ref: I }, _, N), f);
		}
		return (0, c.createElement)(d, T({ field: _, form: E }, h), f);
	}
	var V = s || "input";
	if (typeof V == "string") {
		var Ie = h.innerRef,
			Ce = $(h, ["innerRef"]);
		return (0, c.createElement)(V, T({ ref: Ie }, _, Ce), f);
	}
	return (0, c.createElement)(V, T({}, _, h), f);
});
/** @line 1930 */
(function () {
	var e = this.props,
		t = e.name,
		r = e.render,
		n = e.as,
		o = e.children,
		i = e.component,
		a = e.formik,
		u = ro(e, [
			"validate",
			"name",
			"render",
			"as",
			"children",
			"component",
			"shouldUpdate",
			"formik",
		]),
		c = ro(a, ["validate", "validationSchema"]),
		s = a.getFieldProps(rr({ name: t }, u)),
		l = {
			field: s,
			meta: {
				value: rg(a.values, t),
				error: rg(a.errors, t),
				touched: !!rg(a.touched, t),
				initialValue: rg(a.initialValues, t),
				initialTouched: !!rg(a.initialTouched, t),
				initialError: rg(a.initialErrors, t),
			},
			form: c,
		};
	if (r) return r(l);
	if (rf(o)) return o(l);
	if (i) {
		if ("string" == typeof i) {
			var f = u.innerRef,
				p = ro(u, ["innerRef"]);
			return (0, tJ.createElement)(i, rr({ ref: f }, s, p), o);
		}
		return (0, tJ.createElement)(i, rr({ field: s, form: a }, u), o);
	}
	var d = n || "input";
	if ("string" == typeof d) {
		var y = u.innerRef,
			h = ro(u, ["innerRef"]);
		return (0, tJ.createElement)(d, rr({ ref: y }, s, h), o);
	}
	return (0, tJ.createElement)(d, rr({}, s, u), o);
});
