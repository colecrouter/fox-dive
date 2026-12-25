// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package yup
 * @version 1.7.1
 * @source https://unpkg.com/yup@1.7.1/index.esm.js
 * @license MIT
 */
/** @line 10 */
(function printNumber(val) {
	if (val != +val) return "NaN";
	const isNegativeZero = val === 0 && 1 / val < 0;
	return isNegativeZero ? "-0" : "" + val;
});
/** @line 15 */
(function printSimpleValue(val, quoteStrings = false) {
	if (val == null || val === true || val === false) return "" + val;
	const typeOf = typeof val;
	if (typeOf === "number") return printNumber(val);
	if (typeOf === "string") return quoteStrings ? `"${val}"` : val;
	if (typeOf === "function") return "[Function " + (val.name || "anonymous") + "]";
	if (typeOf === "symbol") return symbolToString.call(val).replace(SYMBOL_REGEXP, "Symbol($1)");
	const tag = toString.call(val).slice(8, -1);
	if (tag === "Date") return isNaN(val.getTime()) ? "" + val : val.toISOString(val);
	if (tag === "Error" || val instanceof Error) return "[" + errorToString.call(val) + "]";
	if (tag === "RegExp") return regExpToString.call(val);
	return null;
});
/** @line 15 */
(function ze(n, e = !1) {
	if (n == null || n === !0 || n === !1) return "" + n;
	let t = typeof n;
	if (t === "number") return Nt(n);
	if (t === "string") return e ? `"${n}"` : n;
	if (t === "function") return "[Function " + (n.name || "anonymous") + "]";
	if (t === "symbol") return jt.call(n).replace(Ct, "Symbol($1)");
	let r = St.call(n).slice(8, -1);
	return r === "Date"
		? isNaN(n.getTime())
			? "" + n
			: n.toISOString(n)
		: r === "Error" || n instanceof Error
			? "[" + At.call(n) + "]"
			: r === "RegExp"
				? Dt.call(n)
				: null;
});
/** @line 15 */
(function O(e, t = !1) {
	if (null == e || !0 === e || !1 === e) return "" + e;
	let r = typeof e;
	if ("number" === r) return e != +e ? "NaN" : 0 === e && 1 / e < 0 ? "-0" : "" + e;
	if ("string" === r) return t ? `"${e}"` : e;
	if ("function" === r) return "[Function " + (e.name || "anonymous") + "]";
	if ("symbol" === r) return F.call(e).replace(T, "Symbol($1)");
	let s = x.call(e).slice(8, -1);
	return "Date" === s
		? isNaN(e.getTime())
			? "" + e
			: e.toISOString(e)
		: "Error" === s || e instanceof Error
			? "[" + _.call(e) + "]"
			: "RegExp" === s
				? w.call(e)
				: null;
});
/** @line 28 */
(function printValue(value, quoteStrings) {
	let result = printSimpleValue(value, quoteStrings);
	if (result !== null) return result;
	return JSON.stringify(
		value,
		function (key, value2) {
			let result2 = printSimpleValue(this[key], quoteStrings);
			if (result2 !== null) return result2;
			return value2;
		},
		2,
	);
});
/** @line 28 */
(function $(n, e) {
	let t = ze(n, e);
	return t !== null
		? t
		: JSON.stringify(
				n,
				function (r, s) {
					let i = ze(this[r], e);
					return i !== null ? i : s;
				},
				2,
			);
});
/** @line 28 */
(function $(e, t) {
	let r = O(e, t);
	return null !== r
		? r
		: JSON.stringify(
				e,
				function (e, r) {
					let s = O(this[e], t);
					return null !== s ? s : r;
				},
				2,
			);
});
/** @line 46 */
({
	method(errorOrErrors, value, field, type) {
		this.name = void 0;
		this.message = void 0;
		this.value = void 0;
		this.path = void 0;
		this.type = void 0;
		this.params = void 0;
		this.errors = void 0;
		this.inner = void 0;
		this[_Symbol$toStringTag] = "Error";
		this.name = "ValidationError";
		this.value = value;
		this.path = field;
		this.type = type;
		this.errors = [];
		this.inner = [];
		toArray(errorOrErrors).forEach((err) => {
			if (ValidationError.isError(err)) {
				this.errors.push(...err.errors);
				const innerErrors = err.inner.length ? err.inner : [err];
				this.inner.push(...innerErrors);
			} else {
				this.errors.push(err);
			}
		});
		this.message =
			this.errors.length > 1 ? `${this.errors.length} errors occurred` : this.errors[0];
	},
});
/** @line 46 */
({
	method(e, t, r, s) {
		((this.name = void 0),
			(this.message = void 0),
			(this.value = void 0),
			(this.path = void 0),
			(this.type = void 0),
			(this.params = void 0),
			(this.errors = void 0),
			(this.inner = void 0),
			(this[Le] = "Error"),
			(this.name = "ValidationError"),
			(this.value = t),
			(this.path = r),
			(this.type = s),
			(this.errors = []),
			(this.inner = []),
			Ue(e).forEach((i) => {
				if (p.isError(i)) {
					this.errors.push(...i.errors);
					let u = i.inner.length ? i.inner : [i];
					this.inner.push(...u);
				} else this.errors.push(i);
			}),
			(this.message =
				this.errors.length > 1 ? `${this.errors.length} errors occurred` : this.errors[0]));
	},
});
/** @line 62 */
(err) => {
	if (ValidationError.isError(err)) {
		this.errors.push(...err.errors);
		const innerErrors = err.inner.length ? err.inner : [err];
		this.inner.push(...innerErrors);
	} else {
		this.errors.push(err);
	}
};
/** @line 62 */
(i) => {
	if (p.isError(i)) {
		this.errors.push(...i.errors);
		let u = i.inner.length ? i.inner : [i];
		this.inner.push(...u);
	} else this.errors.push(i);
};
/** @line 77 */
({
	method(message, params) {
		const path = params.label || params.path || "this";
		params = Object.assign({}, params, {
			path,
			originalPath: params.path,
		});
		if (typeof message === "string")
			return message.replace(strReg, (_, key) => printValue(params[key]));
		if (typeof message === "function") return message(params);
		return message;
	},
});
/** @line 77 */
({
	method(e, t) {
		let r = t.label || t.path || "this";
		return (
			(t = Object.assign({}, t, { path: r, originalPath: t.path })),
			typeof e == "string" ? e.replace(zt, (s, i) => $(t[i])) : typeof e == "function" ? e(t) : e
		);
	},
});
/** @line 77 */
({
	method(e, t) {
		let r = t.label || t.path || "this";
		return ((t = Object.assign({}, t, { path: r, originalPath: t.path })), "string" == typeof e)
			? e.replace(k, (e, r) => $(t[r]))
			: "function" == typeof e
				? e(t)
				: e;
	},
});
/** @line 93 */
(class extends Object {
	constructor(errorOrErrors, value, field, type, disableStack) {
		const errorNoStack = new ValidationErrorNoStack(errorOrErrors, value, field, type);
		if (disableStack) {
			return errorNoStack;
		}
		super();
		this.value = void 0;
		this.path = void 0;
		this.type = void 0;
		this.params = void 0;
		this.errors = [];
		this.inner = [];
		this[_Symbol$toStringTag2] = "Error";
		this.name = errorNoStack.name;
		this.message = errorNoStack.message;
		this.type = errorNoStack.type;
		this.value = errorNoStack.value;
		this.path = errorNoStack.path;
		this.errors = errorNoStack.errors;
		this.inner = errorNoStack.inner;
		if (Error.captureStackTrace) {
			Error.captureStackTrace(this, _ValidationError);
		}
	}
});
/** @line 93 */
(class extends Object {
	constructor(e, t, r, s, i) {
		let u = new J(e, t, r, s);
		if (i) return u;
		(super(),
			(this.value = void 0),
			(this.path = void 0),
			(this.type = void 0),
			(this.params = void 0),
			(this.errors = []),
			(this.inner = []),
			(this[qe] = "Error"),
			(this.name = u.name),
			(this.message = u.message),
			(this.type = u.type),
			(this.value = u.value),
			(this.path = u.path),
			(this.errors = u.errors),
			(this.inner = u.inner),
			Error.captureStackTrace && Error.captureStackTrace(this, n));
	}
});
/** @line 129 */
({ path, type, value, originalValue }) => {
	const castMsg =
		originalValue != null && originalValue !== value
			? ` (cast from the value \`${printValue(originalValue, true)}\`).`
			: ".";
	return type !== "mixed"
		? `${path} must be a \`${type}\` type, but the final value was: \`${printValue(value, true)}\`` +
				castMsg
		: `${path} must match the configured type. The validated value was: \`${printValue(value, true)}\`` +
				castMsg;
};
/** @line 129 */
({ path: n, type: e, value: t, originalValue: r }) => {
	let s = r != null && r !== t ? ` (cast from the value \`${$(r, !0)}\`).` : ".";
	return e !== "mixed"
		? `${n} must be a \`${e}\` type, but the final value was: \`${$(t, !0)}\`` + s
		: `${n} must match the configured type. The validated value was: \`${$(t, !0)}\`` + s;
};
/** @line 129 */
({ path: e, type: t, value: r, originalValue: s }) => {
	let n = null != s && s !== r ? ` (cast from the value \`${$(s, !0)}\`).` : ".";
	return "mixed" !== t
		? `${e} must be a \`${t}\` type, but the final value was: \`${$(r, !0)}\`` + n
		: `${e} must match the configured type. The validated value was: \`${$(r, !0)}\`` + n;
};
/** @line 180 */
(params) => {
	const { path, value, spec } = params;
	const typeLen = spec.types.length;
	if (Array.isArray(value)) {
		if (value.length < typeLen)
			return `${path} tuple value has too few items, expected a length of ${typeLen} but got ${value.length} for value: \`${printValue(value, true)}\``;
		if (value.length > typeLen)
			return `${path} tuple value has too many items, expected a length of ${typeLen} but got ${value.length} for value: \`${printValue(value, true)}\``;
	}
	return ValidationError.formatError(mixed.notType, params);
};
/** @line 180 */
(n) => {
	let { path: e, value: t, spec: r } = n,
		s = r.types.length;
	if (Array.isArray(t)) {
		if (t.length < s)
			return `${e} tuple value has too few items, expected a length of ${s} but got ${t.length} for value: \`${$(t, !0)}\``;
		if (t.length > s)
			return `${e} tuple value has too many items, expected a length of ${s} but got ${t.length} for value: \`${$(t, !0)}\``;
	}
	return p.formatError(_.notType, n);
};
/** @line 208 */
({
	method(refs, config) {
		if (!config.then && !config.otherwise)
			throw new TypeError("either `then:` or `otherwise:` is required for `when()` conditions");
		let { is, then, otherwise } = config;
		let check =
			typeof is === "function" ? is : (...values) => values.every((value) => value === is);
		return new _Condition(refs, (values, schema) => {
			var _branch;
			let branch = check(...values) ? then : otherwise;
			return (_branch = branch == null ? void 0 : branch(schema)) != null ? _branch : schema;
		});
	},
});
/** @line 208 */
({
	method(e, t) {
		if (!t.then && !t.otherwise)
			throw new TypeError("either `then:` or `otherwise:` is required for `when()` conditions");
		let { is: r, then: s, otherwise: i } = t,
			u = typeof r == "function" ? r : (...a) => a.every((l) => l === r);
		return new n(e, (a, l) => {
			var o;
			let c = u(...a) ? s : i;
			return (o = c?.(l)) != null ? o : l;
		});
	},
});
/** @line 208 */
({
	method(t, r) {
		if (!r.then && !r.otherwise)
			throw TypeError("either `then:` or `otherwise:` is required for `when()` conditions");
		let { is: s, then: n, otherwise: i } = r,
			a = "function" == typeof s ? s : (...e) => e.every((e) => e === s);
		return new e(t, (e, t) => {
			var r;
			let s = a(...e) ? n : i;
			return null != (r = null == s ? void 0 : s(t)) ? r : t;
		});
	},
});
/** @line 216 */
(values, schema) => {
	var _branch;
	let branch = check(...values) ? then : otherwise;
	return (_branch = branch == null ? void 0 : branch(schema)) != null ? _branch : schema;
};
/** @line 216 */
(a, l) => {
	var o;
	let c = u(...a) ? s : i;
	return (o = c?.(l)) != null ? o : l;
};
/** @line 216 */
(e, t) => {
	var r;
	let s = a(...e) ? n : i;
	return null != (r = null == s ? void 0 : s(t)) ? r : t;
};
/** @line 228 */
({
	method(base, options) {
		let values = this.refs.map((ref) =>
			// TODO: ? operator here?
			ref.getValue(
				options == null ? void 0 : options.value,
				options == null ? void 0 : options.parent,
				options == null ? void 0 : options.context,
			),
		);
		let schema = this.fn(values, base, options);
		if (
			schema === void 0 || // @ts-ignore this can be base
			schema === base
		) {
			return base;
		}
		if (!isSchema(schema)) throw new TypeError("conditions must return a schema object");
		return schema.resolve(options);
	},
});
/** @line 228 */
({
	method(e, t) {
		let r = this.refs.map((i) => i.getValue(t?.value, t?.parent, t?.context)),
			s = this.fn(r, e, t);
		if (s === void 0 || s === e) return e;
		if (!A(s)) throw new TypeError("conditions must return a schema object");
		return s.resolve(t);
	},
});
/** @line 228 */
({
	method(e, t) {
		let r = this.refs.map((e) =>
				e.getValue(
					null == t ? void 0 : t.value,
					null == t ? void 0 : t.parent,
					null == t ? void 0 : t.context,
				),
			),
			s = this.fn(r, e, t);
		if (void 0 === s || s === e) return e;
		if (!U(s)) throw TypeError("conditions must return a schema object");
		return s.resolve(t);
	},
});
/** @line 229 */
(ref) =>
	// TODO: ? operator here?
	ref.getValue(
		options == null ? void 0 : options.value,
		options == null ? void 0 : options.parent,
		options == null ? void 0 : options.context,
	);
/** @line 229 */
(e) =>
	e.getValue(
		null == t ? void 0 : t.value,
		null == t ? void 0 : t.parent,
		null == t ? void 0 : t.context,
	);
/** @line 251 */
({
	method(key, options = {}) {
		this.key = void 0;
		this.isContext = void 0;
		this.isValue = void 0;
		this.isSibling = void 0;
		this.path = void 0;
		this.getter = void 0;
		this.map = void 0;
		if (typeof key !== "string") throw new TypeError("ref must be a string, got: " + key);
		this.key = key.trim();
		if (key === "") throw new TypeError("ref must be a non-empty string");
		this.isContext = this.key[0] === prefixes.context;
		this.isValue = this.key[0] === prefixes.value;
		this.isSibling = !this.isContext && !this.isValue;
		let prefix = this.isContext ? prefixes.context : this.isValue ? prefixes.value : "";
		this.path = this.key.slice(prefix.length);
		this.getter = this.path && (0, import_property_expr.getter)(this.path, true);
		this.map = options.map;
	},
});
/** @line 251 */
({
	method(e, t = {}) {
		if (
			((this.key = void 0),
			(this.isContext = void 0),
			(this.isValue = void 0),
			(this.isSibling = void 0),
			(this.path = void 0),
			(this.getter = void 0),
			(this.map = void 0),
			typeof e != "string")
		)
			throw new TypeError("ref must be a string, got: " + e);
		if (((this.key = e.trim()), e === "")) throw new TypeError("ref must be a non-empty string");
		((this.isContext = this.key[0] === K.context),
			(this.isValue = this.key[0] === K.value),
			(this.isSibling = !this.isContext && !this.isValue));
		let r = this.isContext ? K.context : this.isValue ? K.value : "";
		((this.path = this.key.slice(r.length)),
			(this.getter = this.path && (0, v.getter)(this.path, !0)),
			(this.map = t.map));
	},
});
/** @line 270 */
({
	method(value, parent, context) {
		let result = this.isContext ? context : this.isValue ? value : parent;
		if (this.getter) result = this.getter(result || {});
		if (this.map) result = this.map(result);
		return result;
	},
});
/** @line 270 */
({
	method(e, t, r) {
		let s = this.isContext ? r : this.isValue ? e : t;
		return (this.getter && (s = this.getter(s || {})), this.map && (s = this.map(s)), s);
	},
});
/** @line 309 */
(function createValidation(config) {
	function validate({ value, path = "", options, originalValue, schema }, panic, next) {
		const { name, test, params, message, skipAbsent } = config;
		let {
			parent,
			context,
			abortEarly = schema.spec.abortEarly,
			disableStackTrace = schema.spec.disableStackTrace,
		} = options;
		const resolveOptions = {
			value,
			parent,
			context,
		};
		function createError(overrides = {}) {
			const nextParams = resolveParams(
				Object.assign(
					{
						value,
						originalValue,
						label: schema.spec.label,
						path: overrides.path || path,
						spec: schema.spec,
						disableStackTrace: overrides.disableStackTrace || disableStackTrace,
					},
					params,
					overrides.params,
				),
				resolveOptions,
			);
			const error = new ValidationError(
				ValidationError.formatError(overrides.message || message, nextParams),
				value,
				nextParams.path,
				overrides.type || name,
				nextParams.disableStackTrace,
			);
			error.params = nextParams;
			return error;
		}
		const invalid = abortEarly ? panic : next;
		let ctx = {
			path,
			parent,
			type: name,
			from: options.from,
			createError,
			resolve(item) {
				return resolveMaybeRef(item, resolveOptions);
			},
			options,
			originalValue,
			schema,
		};
		const handleResult = (validOrError) => {
			if (ValidationError.isError(validOrError)) invalid(validOrError);
			else if (!validOrError) invalid(createError());
			else next(null);
		};
		const handleError = (err) => {
			if (ValidationError.isError(err)) invalid(err);
			else panic(err);
		};
		const shouldSkip = skipAbsent && isAbsent(value);
		if (shouldSkip) {
			return handleResult(true);
		}
		let result;
		try {
			var _result;
			result = test.call(ctx, value, ctx);
			if (typeof ((_result = result) == null ? void 0 : _result.then) === "function") {
				if (options.sync) {
					throw new Error(
						`Validation test of type: "${ctx.type}" returned a Promise during a synchronous validate. This test will finish after the validate call has returned`,
					);
				}
				return Promise.resolve(result).then(handleResult, handleError);
			}
		} catch (err) {
			handleError(err);
			return;
		}
		handleResult(result);
	}
	validate.OPTIONS = config;
	return validate;
});
/** @line 309 */
(function D(n) {
	function e({ value: t, path: r = "", options: s, originalValue: i, schema: u }, a, l) {
		let { name: o, test: c, params: f, message: h, skipAbsent: d } = n,
			{
				parent: g,
				context: b,
				abortEarly: F = u.spec.abortEarly,
				disableStackTrace: L = u.spec.disableStackTrace,
			} = s,
			k = { value: t, parent: g, context: b };
		function ve(y = {}) {
			let q = Ke(
					Object.assign(
						{
							value: t,
							originalValue: i,
							label: u.spec.label,
							path: y.path || r,
							spec: u.spec,
							disableStackTrace: y.disableStackTrace || L,
						},
						f,
						y.params,
					),
					k,
				),
				$e = new p(p.formatError(y.message || h, q), t, q.path, y.type || o, q.disableStackTrace);
			return (($e.params = q), $e);
		}
		let te = F ? a : l,
			re = {
				path: r,
				parent: g,
				type: o,
				from: s.from,
				createError: ve,
				resolve(y) {
					return Xe(y, k);
				},
				options: s,
				originalValue: i,
				schema: u,
			},
			ne = (y) => {
				p.isError(y) ? te(y) : y ? l(null) : te(ve());
			},
			we = (y) => {
				p.isError(y) ? te(y) : a(y);
			};
		if (d && w(t)) return ne(!0);
		let Z;
		try {
			var _e;
			if (((Z = c.call(re, t, re)), typeof ((_e = Z) == null ? void 0 : _e.then) == "function")) {
				if (s.sync)
					throw new Error(
						`Validation test of type: "${re.type}" returned a Promise during a synchronous validate. This test will finish after the validate call has returned`,
					);
				return Promise.resolve(Z).then(ne, we);
			}
		} catch (y) {
			we(y);
			return;
		}
		ne(Z);
	}
	return ((e.OPTIONS = n), e);
});
/** @line 309 */
(function L(e) {
	function t({ value: r, path: s = "", options: n, originalValue: i, schema: a }, u, l) {
		let o,
			{ name: c, test: h, params: p, message: f, skipAbsent: d } = e,
			{
				parent: m,
				context: v,
				abortEarly: y = a.spec.abortEarly,
				disableStackTrace: b = a.spec.disableStackTrace,
			} = n,
			g = { value: r, parent: m, context: v };
		function x(e = {}) {
			let t = Y(
					Object.assign(
						{
							value: r,
							originalValue: i,
							label: a.spec.label,
							path: e.path || s,
							spec: a.spec,
							disableStackTrace: e.disableStackTrace || b,
						},
						p,
						e.params,
					),
					g,
				),
				n = new j(j.formatError(e.message || f, t), r, t.path, e.type || c, t.disableStackTrace);
			return ((n.params = t), n);
		}
		let _ = y ? u : l,
			w = {
				path: s,
				parent: m,
				type: c,
				from: n.from,
				createError: x,
				resolve: (e) => B(e, g),
				options: n,
				originalValue: i,
				schema: a,
			},
			F = (e) => {
				j.isError(e) ? _(e) : e ? l(null) : _(x());
			},
			T = (e) => {
				j.isError(e) ? _(e) : u(e);
			};
		if (d && null == r) return F(!0);
		try {
			var O;
			if (((o = h.call(w, r, w)), "function" == typeof (null == (O = o) ? void 0 : O.then))) {
				if (n.sync)
					throw Error(
						`Validation test of type: "${w.type}" returned a Promise during a synchronous validate. This test will finish after the validate call has returned`,
					);
				return Promise.resolve(o).then(F, T);
			}
		} catch (e) {
			T(e);
			return;
		}
		F(o);
	}
	return ((t.OPTIONS = e), t);
});
/** @line 310 */
(function validate({ value, path = "", options, originalValue, schema }, panic, next) {
	const { name, test, params, message, skipAbsent } = config;
	let {
		parent,
		context,
		abortEarly = schema.spec.abortEarly,
		disableStackTrace = schema.spec.disableStackTrace,
	} = options;
	const resolveOptions = {
		value,
		parent,
		context,
	};
	function createError(overrides = {}) {
		const nextParams = resolveParams(
			Object.assign(
				{
					value,
					originalValue,
					label: schema.spec.label,
					path: overrides.path || path,
					spec: schema.spec,
					disableStackTrace: overrides.disableStackTrace || disableStackTrace,
				},
				params,
				overrides.params,
			),
			resolveOptions,
		);
		const error = new ValidationError(
			ValidationError.formatError(overrides.message || message, nextParams),
			value,
			nextParams.path,
			overrides.type || name,
			nextParams.disableStackTrace,
		);
		error.params = nextParams;
		return error;
	}
	const invalid = abortEarly ? panic : next;
	let ctx = {
		path,
		parent,
		type: name,
		from: options.from,
		createError,
		resolve(item) {
			return resolveMaybeRef(item, resolveOptions);
		},
		options,
		originalValue,
		schema,
	};
	const handleResult = (validOrError) => {
		if (ValidationError.isError(validOrError)) invalid(validOrError);
		else if (!validOrError) invalid(createError());
		else next(null);
	};
	const handleError = (err) => {
		if (ValidationError.isError(err)) invalid(err);
		else panic(err);
	};
	const shouldSkip = skipAbsent && isAbsent(value);
	if (shouldSkip) {
		return handleResult(true);
	}
	let result;
	try {
		var _result;
		result = test.call(ctx, value, ctx);
		if (typeof ((_result = result) == null ? void 0 : _result.then) === "function") {
			if (options.sync) {
				throw new Error(
					`Validation test of type: "${ctx.type}" returned a Promise during a synchronous validate. This test will finish after the validate call has returned`,
				);
			}
			return Promise.resolve(result).then(handleResult, handleError);
		}
	} catch (err) {
		handleError(err);
		return;
	}
	handleResult(result);
});
/** @line 310 */
(function e({ value: t, path: r = "", options: s, originalValue: i, schema: u }, a, l) {
	let { name: o, test: c, params: f, message: h, skipAbsent: d } = n,
		{
			parent: g,
			context: b,
			abortEarly: F = u.spec.abortEarly,
			disableStackTrace: L = u.spec.disableStackTrace,
		} = s,
		k = { value: t, parent: g, context: b };
	function ve(y = {}) {
		let q = Ke(
				Object.assign(
					{
						value: t,
						originalValue: i,
						label: u.spec.label,
						path: y.path || r,
						spec: u.spec,
						disableStackTrace: y.disableStackTrace || L,
					},
					f,
					y.params,
				),
				k,
			),
			$e = new p(p.formatError(y.message || h, q), t, q.path, y.type || o, q.disableStackTrace);
		return (($e.params = q), $e);
	}
	let te = F ? a : l,
		re = {
			path: r,
			parent: g,
			type: o,
			from: s.from,
			createError: ve,
			resolve(y) {
				return Xe(y, k);
			},
			options: s,
			originalValue: i,
			schema: u,
		},
		ne = (y) => {
			p.isError(y) ? te(y) : y ? l(null) : te(ve());
		},
		we = (y) => {
			p.isError(y) ? te(y) : a(y);
		};
	if (d && w(t)) return ne(!0);
	let Z;
	try {
		var _e;
		if (((Z = c.call(re, t, re)), typeof ((_e = Z) == null ? void 0 : _e.then) == "function")) {
			if (s.sync)
				throw new Error(
					`Validation test of type: "${re.type}" returned a Promise during a synchronous validate. This test will finish after the validate call has returned`,
				);
			return Promise.resolve(Z).then(ne, we);
		}
	} catch (y) {
		we(y);
		return;
	}
	ne(Z);
});
/** @line 310 */
(function t({ value: r, path: s = "", options: n, originalValue: i, schema: a }, u, l) {
	let o,
		{ name: c, test: h, params: p, message: f, skipAbsent: d } = e,
		{
			parent: m,
			context: v,
			abortEarly: y = a.spec.abortEarly,
			disableStackTrace: b = a.spec.disableStackTrace,
		} = n,
		g = { value: r, parent: m, context: v };
	function x(e = {}) {
		let t = Y(
				Object.assign(
					{
						value: r,
						originalValue: i,
						label: a.spec.label,
						path: e.path || s,
						spec: a.spec,
						disableStackTrace: e.disableStackTrace || b,
					},
					p,
					e.params,
				),
				g,
			),
			n = new j(j.formatError(e.message || f, t), r, t.path, e.type || c, t.disableStackTrace);
		return ((n.params = t), n);
	}
	let _ = y ? u : l,
		w = {
			path: s,
			parent: m,
			type: c,
			from: n.from,
			createError: x,
			resolve: (e) => B(e, g),
			options: n,
			originalValue: i,
			schema: a,
		},
		F = (e) => {
			j.isError(e) ? _(e) : e ? l(null) : _(x());
		},
		T = (e) => {
			j.isError(e) ? _(e) : u(e);
		};
	if (d && null == r) return F(!0);
	try {
		var O;
		if (((o = h.call(w, r, w)), "function" == typeof (null == (O = o) ? void 0 : O.then))) {
			if (n.sync)
				throw Error(
					`Validation test of type: "${w.type}" returned a Promise during a synchronous validate. This test will finish after the validate call has returned`,
				);
			return Promise.resolve(o).then(F, T);
		}
	} catch (e) {
		T(e);
		return;
	}
	F(o);
});
/** @line 335 */
(function createError(overrides = {}) {
	const nextParams = resolveParams(
		Object.assign(
			{
				value,
				originalValue,
				label: schema.spec.label,
				path: overrides.path || path,
				spec: schema.spec,
				disableStackTrace: overrides.disableStackTrace || disableStackTrace,
			},
			params,
			overrides.params,
		),
		resolveOptions,
	);
	const error = new ValidationError(
		ValidationError.formatError(overrides.message || message, nextParams),
		value,
		nextParams.path,
		overrides.type || name,
		nextParams.disableStackTrace,
	);
	error.params = nextParams;
	return error;
});
/** @line 335 */
(function ve(y = {}) {
	let q = Ke(
			Object.assign(
				{
					value: t,
					originalValue: i,
					label: u.spec.label,
					path: y.path || r,
					spec: u.spec,
					disableStackTrace: y.disableStackTrace || L,
				},
				f,
				y.params,
			),
			k,
		),
		$e = new p(p.formatError(y.message || h, q), t, q.path, y.type || o, q.disableStackTrace);
	return (($e.params = q), $e);
});
/** @line 393 */
(function resolveParams(params, options) {
	if (!params) return params;
	for (const key of Object.keys(params)) {
		params[key] = resolveMaybeRef(params[key], options);
	}
	return params;
});
/** @line 393 */
(function Ke(n, e) {
	if (!n) return n;
	for (let t of Object.keys(n)) n[t] = Xe(n[t], e);
	return n;
});
/** @line 404 */
(function getIn(schema, path, value, context = value) {
	let parent, lastPart, lastPartDebug;
	if (!path)
		return {
			parent,
			parentPath: path,
			schema,
		};
	(0, import_property_expr.forEach)(path, (_part, isBracket, isArray) => {
		let part = isBracket ? _part.slice(1, _part.length - 1) : _part;
		schema = schema.resolve({
			context,
			parent,
			value,
		});
		let isTuple = schema.type === "tuple";
		let idx = isArray ? parseInt(part, 10) : 0;
		if (schema.innerType || isTuple) {
			if (isTuple && !isArray)
				throw new Error(
					`Yup.reach cannot implicitly index into a tuple type. the path part "${lastPartDebug}" must contain an index to the tuple element, e.g. "${lastPartDebug}[0]"`,
				);
			if (value && idx >= value.length) {
				throw new Error(
					`Yup.reach cannot resolve an array item at index: ${_part}, in the path: ${path}. because there is no value at that index. `,
				);
			}
			parent = value;
			value = value && value[idx];
			schema = isTuple ? schema.spec.types[idx] : schema.innerType;
		}
		if (!isArray) {
			if (!schema.fields || !schema.fields[part])
				throw new Error(
					`The schema does not contain the path: ${path}. (failed at: ${lastPartDebug} which is a type: "${schema.type}")`,
				);
			parent = value;
			value = value && value[part];
			schema = schema.fields[part];
		}
		lastPart = part;
		lastPartDebug = isBracket ? "[" + _part + "]" : "." + _part;
	});
	return {
		schema,
		parent,
		parentPath: lastPart,
	};
});
/** @line 404 */
(function ye(n, e, t, r = t) {
	let s, i, u;
	return e
		? ((0, v.forEach)(e, (a, l, o) => {
				let c = l ? a.slice(1, a.length - 1) : a;
				n = n.resolve({ context: r, parent: s, value: t });
				let f = n.type === "tuple",
					h = o ? parseInt(c, 10) : 0;
				if (n.innerType || f) {
					if (f && !o)
						throw new Error(
							`Yup.reach cannot implicitly index into a tuple type. the path part "${u}" must contain an index to the tuple element, e.g. "${u}[0]"`,
						);
					if (t && h >= t.length)
						throw new Error(
							`Yup.reach cannot resolve an array item at index: ${a}, in the path: ${e}. because there is no value at that index. `,
						);
					((s = t), (t = t && t[h]), (n = f ? n.spec.types[h] : n.innerType));
				}
				if (!o) {
					if (!n.fields || !n.fields[c])
						throw new Error(
							`The schema does not contain the path: ${e}. (failed at: ${u} which is a type: "${n.type}")`,
						);
					((s = t), (t = t && t[c]), (n = n.fields[c]));
				}
				((i = c), (u = l ? "[" + a + "]" : "." + a));
			}),
			{ schema: n, parent: s, parentPath: i })
		: { parent: s, parentPath: e, schema: n };
});
/** @line 404 */
(function J(e, t, r, s = r) {
	let n, i, a;
	return t
		? ((0, y.forEach)(t, (u, l, o) => {
				let c = l ? u.slice(1, u.length - 1) : u,
					h = "tuple" === (e = e.resolve({ context: s, parent: n, value: r })).type,
					p = o ? parseInt(c, 10) : 0;
				if (e.innerType || h) {
					if (h && !o)
						throw Error(
							`Yup.reach cannot implicitly index into a tuple type. the path part "${a}" must contain an index to the tuple element, e.g. "${a}[0]"`,
						);
					if (r && p >= r.length)
						throw Error(
							`Yup.reach cannot resolve an array item at index: ${u}, in the path: ${t}. because there is no value at that index. `,
						);
					((n = r), (r = r && r[p]), (e = h ? e.spec.types[p] : e.innerType));
				}
				if (!o) {
					if (!e.fields || !e.fields[c])
						throw Error(
							`The schema does not contain the path: ${t}. (failed at: ${a} which is a type: "${e.type}")`,
						);
					((n = r), (r = r && r[c]), (e = e.fields[c]));
				}
				((i = c), (a = l ? "[" + u + "]" : "." + u));
			}),
			{ schema: e, parent: n, parentPath: i })
		: { parent: n, parentPath: t, schema: e };
});
/** @line 413 */
(_part, isBracket, isArray) => {
	let part = isBracket ? _part.slice(1, _part.length - 1) : _part;
	schema = schema.resolve({
		context,
		parent,
		value,
	});
	let isTuple = schema.type === "tuple";
	let idx = isArray ? parseInt(part, 10) : 0;
	if (schema.innerType || isTuple) {
		if (isTuple && !isArray)
			throw new Error(
				`Yup.reach cannot implicitly index into a tuple type. the path part "${lastPartDebug}" must contain an index to the tuple element, e.g. "${lastPartDebug}[0]"`,
			);
		if (value && idx >= value.length) {
			throw new Error(
				`Yup.reach cannot resolve an array item at index: ${_part}, in the path: ${path}. because there is no value at that index. `,
			);
		}
		parent = value;
		value = value && value[idx];
		schema = isTuple ? schema.spec.types[idx] : schema.innerType;
	}
	if (!isArray) {
		if (!schema.fields || !schema.fields[part])
			throw new Error(
				`The schema does not contain the path: ${path}. (failed at: ${lastPartDebug} which is a type: "${schema.type}")`,
			);
		parent = value;
		value = value && value[part];
		schema = schema.fields[part];
	}
	lastPart = part;
	lastPartDebug = isBracket ? "[" + _part + "]" : "." + _part;
};
/** @line 413 */
(a, l, o) => {
	let c = l ? a.slice(1, a.length - 1) : a;
	n = n.resolve({ context: r, parent: s, value: t });
	let f = n.type === "tuple",
		h = o ? parseInt(c, 10) : 0;
	if (n.innerType || f) {
		if (f && !o)
			throw new Error(
				`Yup.reach cannot implicitly index into a tuple type. the path part "${u}" must contain an index to the tuple element, e.g. "${u}[0]"`,
			);
		if (t && h >= t.length)
			throw new Error(
				`Yup.reach cannot resolve an array item at index: ${a}, in the path: ${e}. because there is no value at that index. `,
			);
		((s = t), (t = t && t[h]), (n = f ? n.spec.types[h] : n.innerType));
	}
	if (!o) {
		if (!n.fields || !n.fields[c])
			throw new Error(
				`The schema does not contain the path: ${e}. (failed at: ${u} which is a type: "${n.type}")`,
			);
		((s = t), (t = t && t[c]), (n = n.fields[c]));
	}
	((i = c), (u = l ? "[" + a + "]" : "." + a));
};
/** @line 413 */
(u, l, o) => {
	let c = l ? u.slice(1, u.length - 1) : u,
		h = "tuple" === (e = e.resolve({ context: s, parent: n, value: r })).type,
		p = o ? parseInt(c, 10) : 0;
	if (e.innerType || h) {
		if (h && !o)
			throw Error(
				`Yup.reach cannot implicitly index into a tuple type. the path part "${a}" must contain an index to the tuple element, e.g. "${a}[0]"`,
			);
		if (r && p >= r.length)
			throw Error(
				`Yup.reach cannot resolve an array item at index: ${u}, in the path: ${t}. because there is no value at that index. `,
			);
		((n = r), (r = r && r[p]), (e = h ? e.spec.types[p] : e.innerType));
	}
	if (!o) {
		if (!e.fields || !e.fields[c])
			throw Error(
				`The schema does not contain the path: ${t}. (failed at: ${a} which is a type: "${e.type}")`,
			);
		((n = r), (r = r && r[c]), (e = e.fields[c]));
	}
	((i = c), (a = l ? "[" + u + "]" : "." + u));
};
/** @line 456 */
({
	method() {
		const description = [];
		for (const item of this.values()) {
			description.push(Reference.isRef(item) ? item.describe() : item);
		}
		return description;
	},
});
/** @line 456 */
({
	method() {
		let e = [];
		for (let t of this.values()) e.push(T.isRef(t) ? t.describe() : t);
		return e;
	},
});
/** @line 473 */
({
	method(newItems, removeItems) {
		const next = this.clone();
		newItems.forEach((value) => next.add(value));
		removeItems.forEach((value) => next.delete(value));
		return next;
	},
});
/** @line 473 */
({
	method(e, t) {
		let r = this.clone();
		return (e.forEach((s) => r.add(s)), t.forEach((s) => r.delete(s)), r);
	},
});
/** @line 482 */
(function clone(src, seen = /* @__PURE__ */ new Map()) {
	if (isSchema(src) || !src || typeof src !== "object") return src;
	if (seen.has(src)) return seen.get(src);
	let copy;
	if (src instanceof Date) {
		copy = new Date(src.getTime());
		seen.set(src, copy);
	} else if (src instanceof RegExp) {
		copy = new RegExp(src);
		seen.set(src, copy);
	} else if (Array.isArray(src)) {
		copy = new Array(src.length);
		seen.set(src, copy);
		for (let i = 0; i < src.length; i++) copy[i] = clone(src[i], seen);
	} else if (src instanceof Map) {
		copy = /* @__PURE__ */ new Map();
		seen.set(src, copy);
		for (const [k, v] of src.entries()) copy.set(k, clone(v, seen));
	} else if (src instanceof Set) {
		copy = /* @__PURE__ */ new Set();
		seen.set(src, copy);
		for (const v of src) copy.add(clone(v, seen));
	} else if (src instanceof Object) {
		copy = {};
		seen.set(src, copy);
		for (const [k, v] of Object.entries(src)) copy[k] = clone(v, seen);
	} else {
		throw Error(`Unable to clone ${src}`);
	}
	return copy;
});
/** @line 482 */
(function j(n, e = new Map()) {
	if (A(n) || !n || typeof n != "object") return n;
	if (e.has(n)) return e.get(n);
	let t;
	if (n instanceof Date) ((t = new Date(n.getTime())), e.set(n, t));
	else if (n instanceof RegExp) ((t = new RegExp(n)), e.set(n, t));
	else if (Array.isArray(n)) {
		((t = new Array(n.length)), e.set(n, t));
		for (let r = 0; r < n.length; r++) t[r] = j(n[r], e);
	} else if (n instanceof Map) {
		((t = new Map()), e.set(n, t));
		for (let [r, s] of n.entries()) t.set(r, j(s, e));
	} else if (n instanceof Set) {
		((t = new Set()), e.set(n, t));
		for (let r of n) t.add(j(r, e));
	} else if (n instanceof Object) {
		((t = {}), e.set(n, t));
		for (let [r, s] of Object.entries(n)) t[r] = j(s, e);
	} else throw Error(`Unable to clone ${n}`);
	return t;
});
/** @line 482 */
(function G(e, t = new Map()) {
	let r;
	if (U(e) || !e || "object" != typeof e) return e;
	if (t.has(e)) return t.get(e);
	if (e instanceof Date) ((r = new Date(e.getTime())), t.set(e, r));
	else if (e instanceof RegExp) ((r = new RegExp(e)), t.set(e, r));
	else if (Array.isArray(e)) {
		((r = Array(e.length)), t.set(e, r));
		for (let s = 0; s < e.length; s++) r[s] = G(e[s], t);
	} else if (e instanceof Map)
		for (let [s, n] of ((r = new Map()), t.set(e, r), e.entries())) r.set(s, G(n, t));
	else if (e instanceof Set) for (let s of ((r = new Set()), t.set(e, r), e)) r.add(G(s, t));
	else if (e instanceof Object)
		for (let [s, n] of ((r = {}), t.set(e, r), Object.entries(e))) r[s] = G(n, t);
	else throw Error(`Unable to clone ${e}`);
	return r;
});
/** @line 525 */
(function createStandardPath(path) {
	if (!(path != null && path.length)) {
		return void 0;
	}
	const segments = [];
	let currentSegment = "";
	let inBrackets = false;
	let inQuotes = false;
	for (let i = 0; i < path.length; i++) {
		const char = path[i];
		if (char === "[" && !inQuotes) {
			if (currentSegment) {
				segments.push(...currentSegment.split(".").filter(Boolean));
				currentSegment = "";
			}
			inBrackets = true;
			continue;
		}
		if (char === "]" && !inQuotes) {
			if (currentSegment) {
				if (/^\d+$/.test(currentSegment)) {
					segments.push(currentSegment);
				} else {
					segments.push(currentSegment.replace(/^"|"$/g, ""));
				}
				currentSegment = "";
			}
			inBrackets = false;
			continue;
		}
		if (char === '"') {
			inQuotes = !inQuotes;
			continue;
		}
		if (char === "." && !inBrackets && !inQuotes) {
			if (currentSegment) {
				segments.push(currentSegment);
				currentSegment = "";
			}
			continue;
		}
		currentSegment += char;
	}
	if (currentSegment) {
		segments.push(...currentSegment.split(".").filter(Boolean));
	}
	return segments;
});
/** @line 525 */
(function Mt(n) {
	if (!(n != null && n.length)) return;
	let e = [],
		t = "",
		r = !1,
		s = !1;
	for (let i = 0; i < n.length; i++) {
		let u = n[i];
		if (u === "[" && !s) {
			(t && (e.push(...t.split(".").filter(Boolean)), (t = "")), (r = !0));
			continue;
		}
		if (u === "]" && !s) {
			(t && (/^\d+$/.test(t) ? e.push(t) : e.push(t.replace(/^"|"$/g, "")), (t = "")), (r = !1));
			continue;
		}
		if (u === '"') {
			s = !s;
			continue;
		}
		if (u === "." && !r && !s) {
			t && (e.push(t), (t = ""));
			continue;
		}
		t += u;
	}
	return (t && e.push(...t.split(".").filter(Boolean)), e);
});
/** @line 585 */
(function createStandardIssues(error, parentPath) {
	const path = parentPath ? `${parentPath}.${error.path}` : error.path;
	return error.errors.map((err) => ({
		message: err,
		path: createStandardPath(path),
	}));
});
/** @line 592 */
(function issuesFromValidationError(error, parentPath) {
	var _error$inner;
	if (!((_error$inner = error.inner) != null && _error$inner.length) && error.errors.length) {
		return createStandardIssues(error, parentPath);
	}
	const path = parentPath ? `${parentPath}.${error.path}` : error.path;
	return error.inner.flatMap((err) => issuesFromValidationError(err, path));
});
/** @line 592 */
(function be(n, e) {
	var t;
	if (!((t = n.inner) != null && t.length) && n.errors.length) return Pt(n, e);
	let r = e ? `${e}.${n.path}` : n.path;
	return n.inner.flatMap((s) => be(s, r));
});
/** @line 592 */
(function Q(e, t) {
	var r;
	if (!(null != (r = e.inner) && r.length) && e.errors.length) {
		let r;
		return (
			(r = t ? `${t}.${e.path}` : e.path),
			e.errors.map((e) => ({
				message: e,
				path: (function (e) {
					if (!(null != e && e.length)) return;
					let t = [],
						r = "",
						s = !1,
						n = !1;
					for (let i = 0; i < e.length; i++) {
						let a = e[i];
						if ("[" === a && !n) {
							(r && (t.push(...r.split(".").filter(Boolean)), (r = "")), (s = !0));
							continue;
						}
						if ("]" === a && !n) {
							(r && (/^\d+$/.test(r) ? t.push(r) : t.push(r.replace(/^"|"$/g, "")), (r = "")),
								(s = !1));
							continue;
						}
						if ('"' === a) {
							n = !n;
							continue;
						}
						if ("." === a && !s && !n) {
							r && (t.push(r), (r = ""));
							continue;
						}
						r += a;
					}
					return (r && t.push(...r.split(".").filter(Boolean)), t);
				})(r),
			}))
		);
	}
	let s = t ? `${t}.${e.path}` : e.path;
	return e.inner.flatMap((e) => Q(e, s));
});
/** @line 604 */
({
	method(options) {
		this.type = void 0;
		this.deps = [];
		this.tests = void 0;
		this.transforms = void 0;
		this.conditions = [];
		this._mutate = void 0;
		this.internalTests = {};
		this._whitelist = new ReferenceSet();
		this._blacklist = new ReferenceSet();
		this.exclusiveTests = /* @__PURE__ */ Object.create(null);
		this._typeCheck = void 0;
		this.spec = void 0;
		this.tests = [];
		this.transforms = [];
		this.withMutation(() => {
			this.typeError(mixed.notType);
		});
		this.type = options.type;
		this._typeCheck = options.check;
		this.spec = Object.assign(
			{
				strip: false,
				strict: false,
				abortEarly: true,
				recursive: true,
				disableStackTrace: false,
				nullable: false,
				optional: true,
				coerce: true,
			},
			options == null ? void 0 : options.spec,
		);
		this.withMutation((s) => {
			s.nonNullable();
		});
	},
});
/** @line 604 */
({
	method(e) {
		((this.type = void 0),
			(this.deps = []),
			(this.tests = void 0),
			(this.transforms = void 0),
			(this.conditions = []),
			(this._mutate = void 0),
			(this.internalTests = {}),
			(this._whitelist = new W()),
			(this._blacklist = new W()),
			(this.exclusiveTests = Object.create(null)),
			(this._typeCheck = void 0),
			(this.spec = void 0),
			(this.tests = []),
			(this.transforms = []),
			this.withMutation(() => {
				this.typeError(_.notType);
			}),
			(this.type = e.type),
			(this._typeCheck = e.check),
			(this.spec = Object.assign(
				{
					strip: !1,
					strict: !1,
					abortEarly: !0,
					recursive: !0,
					disableStackTrace: !1,
					nullable: !1,
					optional: !0,
					coerce: !0,
				},
				e?.spec,
			)),
			this.withMutation((t) => {
				t.nonNullable();
			}));
	},
});
/** @line 604 */
({
	method(e) {
		((this.type = void 0),
			(this.deps = []),
			(this.tests = void 0),
			(this.transforms = void 0),
			(this.conditions = []),
			(this._mutate = void 0),
			(this.internalTests = {}),
			(this._whitelist = new H()),
			(this._blacklist = new H()),
			(this.exclusiveTests = Object.create(null)),
			(this._typeCheck = void 0),
			(this.spec = void 0),
			(this.tests = []),
			(this.transforms = []),
			this.withMutation(() => {
				this.typeError(A.notType);
			}),
			(this.type = e.type),
			(this._typeCheck = e.check),
			(this.spec = Object.assign(
				{
					strip: !1,
					strict: !1,
					abortEarly: !0,
					recursive: !0,
					disableStackTrace: !1,
					nullable: !1,
					optional: !0,
					coerce: !0,
				},
				null == e ? void 0 : e.spec,
			)),
			this.withMutation((e) => {
				e.nonNullable();
			}));
	},
});
/** @line 643 */
({
	method(spec) {
		if (this._mutate) {
			if (spec) Object.assign(this.spec, spec);
			return this;
		}
		const next = Object.create(Object.getPrototypeOf(this));
		next.type = this.type;
		next._typeCheck = this._typeCheck;
		next._whitelist = this._whitelist.clone();
		next._blacklist = this._blacklist.clone();
		next.internalTests = Object.assign({}, this.internalTests);
		next.exclusiveTests = Object.assign({}, this.exclusiveTests);
		next.deps = [...this.deps];
		next.conditions = [...this.conditions];
		next.tests = [...this.tests];
		next.transforms = [...this.transforms];
		next.spec = clone(Object.assign({}, this.spec, spec));
		return next;
	},
});
/** @line 643 */
({
	method(e) {
		if (this._mutate) return (e && Object.assign(this.spec, e), this);
		let t = Object.create(Object.getPrototypeOf(this));
		return (
			(t.type = this.type),
			(t._typeCheck = this._typeCheck),
			(t._whitelist = this._whitelist.clone()),
			(t._blacklist = this._blacklist.clone()),
			(t.internalTests = Object.assign({}, this.internalTests)),
			(t.exclusiveTests = Object.assign({}, this.exclusiveTests)),
			(t.deps = [...this.deps]),
			(t.conditions = [...this.conditions]),
			(t.tests = [...this.tests]),
			(t.transforms = [...this.transforms]),
			(t.spec = j(Object.assign({}, this.spec, e))),
			t
		);
	},
});
/** @line 674 */
({
	method(...args) {
		if (args.length === 0) return this.spec.meta;
		let next = this.clone();
		next.spec.meta = Object.assign(next.spec.meta || {}, args[0]);
		return next;
	},
});
/** @line 674 */
({
	method(...e) {
		if (e.length === 0) return this.spec.meta;
		let t = this.clone();
		return ((t.spec.meta = Object.assign(t.spec.meta || {}, e[0])), t);
	},
});
/** @line 680 */
({
	method(fn) {
		let before = this._mutate;
		this._mutate = true;
		let result = fn(this);
		this._mutate = before;
		return result;
	},
});
/** @line 680 */
({
	method(e) {
		let t = this._mutate;
		this._mutate = !0;
		let r = e(this);
		return ((this._mutate = t), r);
	},
});
/** @line 687 */
({
	method(schema) {
		if (!schema || schema === this) return this;
		if (schema.type !== this.type && this.type !== "mixed")
			throw new TypeError(
				`You cannot \`concat()\` schema's of different types: ${this.type} and ${schema.type}`,
			);
		let base = this;
		let combined = schema.clone();
		const mergedSpec = Object.assign({}, base.spec, combined.spec);
		combined.spec = mergedSpec;
		combined.internalTests = Object.assign({}, base.internalTests, combined.internalTests);
		combined._whitelist = base._whitelist.merge(schema._whitelist, schema._blacklist);
		combined._blacklist = base._blacklist.merge(schema._blacklist, schema._whitelist);
		combined.tests = base.tests;
		combined.exclusiveTests = base.exclusiveTests;
		combined.withMutation((next) => {
			schema.tests.forEach((fn) => {
				next.test(fn.OPTIONS);
			});
		});
		combined.transforms = [...base.transforms, ...combined.transforms];
		return combined;
	},
});
/** @line 687 */
({
	method(e) {
		if (!e || e === this) return this;
		if (e.type !== this.type && this.type !== "mixed")
			throw new TypeError(
				`You cannot \`concat()\` schema's of different types: ${this.type} and ${e.type}`,
			);
		let t = this,
			r = e.clone(),
			s = Object.assign({}, t.spec, r.spec);
		return (
			(r.spec = s),
			(r.internalTests = Object.assign({}, t.internalTests, r.internalTests)),
			(r._whitelist = t._whitelist.merge(e._whitelist, e._blacklist)),
			(r._blacklist = t._blacklist.merge(e._blacklist, e._whitelist)),
			(r.tests = t.tests),
			(r.exclusiveTests = t.exclusiveTests),
			r.withMutation((i) => {
				e.tests.forEach((u) => {
					i.test(u.OPTIONS);
				});
			}),
			(r.transforms = [...t.transforms, ...r.transforms]),
			r
		);
	},
});
/** @line 687 */
({
	method(e) {
		if (!e || e === this) return this;
		if (e.type !== this.type && "mixed" !== this.type)
			throw TypeError(
				`You cannot \`concat()\` schema's of different types: ${this.type} and ${e.type}`,
			);
		let t = e.clone(),
			r = Object.assign({}, this.spec, t.spec);
		return (
			(t.spec = r),
			(t.internalTests = Object.assign({}, this.internalTests, t.internalTests)),
			(t._whitelist = this._whitelist.merge(e._whitelist, e._blacklist)),
			(t._blacklist = this._blacklist.merge(e._blacklist, e._whitelist)),
			(t.tests = this.tests),
			(t.exclusiveTests = this.exclusiveTests),
			t.withMutation((t) => {
				e.tests.forEach((e) => {
					t.test(e.OPTIONS);
				});
			}),
			(t.transforms = [...this.transforms, ...t.transforms]),
			t
		);
	},
});
/** @line 715 */
({
	method(v) {
		if (v == null) {
			if (this.spec.nullable && v === null) return true;
			if (this.spec.optional && v === void 0) return true;
			return false;
		}
		return this._typeCheck(v);
	},
});
/** @line 715 */
({
	method(e) {
		return e == null
			? !!((this.spec.nullable && e === null) || (this.spec.optional && e === void 0))
			: this._typeCheck(e);
	},
});
/** @line 715 */
({
	method(e) {
		return null == e
			? (!!this.spec.nullable && null === e) || (!!this.spec.optional && void 0 === e)
			: this._typeCheck(e);
	},
});
/** @line 723 */
({
	method(options) {
		let schema = this;
		if (schema.conditions.length) {
			let conditions = schema.conditions;
			schema = schema.clone();
			schema.conditions = [];
			schema = conditions.reduce(
				(prevSchema, condition) => condition.resolve(prevSchema, options),
				schema,
			);
			schema = schema.resolve(options);
		}
		return schema;
	},
});
/** @line 723 */
({
	method(e) {
		let t = this;
		if (t.conditions.length) {
			let r = t.conditions;
			((t = t.clone()),
				(t.conditions = []),
				(t = r.reduce((s, i) => i.resolve(s, e), t)),
				(t = t.resolve(e)));
		}
		return t;
	},
});
/** @line 723 */
({
	method(e) {
		let t = this;
		if (t.conditions.length) {
			let r = t.conditions;
			(((t = t.clone()).conditions = []),
				(t = (t = r.reduce((t, r) => r.resolve(t, e), t)).resolve(e)));
		}
		return t;
	},
});
/** @line 734 */
({
	method(options) {
		var _options$strict, _options$abortEarly, _options$recursive, _options$disableStack;
		return Object.assign({}, options, {
			from: options.from || [],
			strict: (_options$strict = options.strict) != null ? _options$strict : this.spec.strict,
			abortEarly:
				(_options$abortEarly = options.abortEarly) != null
					? _options$abortEarly
					: this.spec.abortEarly,
			recursive:
				(_options$recursive = options.recursive) != null ? _options$recursive : this.spec.recursive,
			disableStackTrace:
				(_options$disableStack = options.disableStackTrace) != null
					? _options$disableStack
					: this.spec.disableStackTrace,
		});
	},
});
/** @line 734 */
({
	method(e) {
		var t, r, s, n;
		return Object.assign({}, e, {
			from: e.from || [],
			strict: null != (t = e.strict) ? t : this.spec.strict,
			abortEarly: null != (r = e.abortEarly) ? r : this.spec.abortEarly,
			recursive: null != (s = e.recursive) ? s : this.spec.recursive,
			disableStackTrace: null != (n = e.disableStackTrace) ? n : this.spec.disableStackTrace,
		});
	},
});
/** @line 749 */
({
	method(value, options = {}) {
		let resolvedSchema = this.resolve(
			Object.assign({}, options, {
				value,
				// parent: options.parent,
				// context: options.context,
			}),
		);
		let allowOptionality = options.assert === "ignore-optionality";
		let result = resolvedSchema._cast(value, options);
		if (options.assert !== false && !resolvedSchema.isType(result)) {
			if (allowOptionality && isAbsent(result)) {
				return result;
			}
			let formattedValue = printValue(value);
			let formattedResult = printValue(result);
			throw new TypeError(
				`The value of ${options.path || "field"} could not be cast to a value that satisfies the schema type: "${resolvedSchema.type}".\x20

attempted value: ${formattedValue}\x20
` + (formattedResult !== formattedValue ? `result of cast: ${formattedResult}` : ""),
			);
		}
		return result;
	},
});
/** @line 749 */
({
	method(e, t = {}) {
		let r = this.resolve(Object.assign({}, t, { value: e })),
			s = t.assert === "ignore-optionality",
			i = r._cast(e, t);
		if (t.assert !== !1 && !r.isType(i)) {
			if (s && w(i)) return i;
			let u = $(e),
				a = $(i);
			throw new TypeError(
				`The value of ${t.path || "field"} could not be cast to a value that satisfies the schema type: "${r.type}".\x20

attempted value: ${u}\x20
` + (a !== u ? `result of cast: ${a}` : ""),
			);
		}
		return i;
	},
});
/** @line 768 */
({
	method(rawValue, options) {
		let value =
			rawValue === void 0
				? rawValue
				: this.transforms.reduce(
						(prevValue, fn) => fn.call(this, prevValue, rawValue, this, options),
						rawValue,
					);
		if (value === void 0) {
			value = this.getDefault(options);
		}
		return value;
	},
});
/** @line 768 */
({
	method(e, t) {
		let r = e === void 0 ? e : this.transforms.reduce((s, i) => i.call(this, s, e, this, t), e);
		return (r === void 0 && (r = this.getDefault(t)), r);
	},
});
/** @line 768 */
({
	method(e, t) {
		let r = void 0 === e ? e : this.transforms.reduce((r, s) => s.call(this, r, e, this, t), e);
		return (void 0 === r && (r = this.getDefault(t)), r);
	},
});
/** @line 775 */
({
	method(_value, options = {}, panic, next) {
		let { path, originalValue = _value, strict = this.spec.strict } = options;
		let value = _value;
		if (!strict) {
			value = this._cast(
				value,
				Object.assign(
					{
						assert: false,
					},
					options,
				),
			);
		}
		let initialTests = [];
		for (let test of Object.values(this.internalTests)) {
			if (test) initialTests.push(test);
		}
		this.runTests(
			{
				path,
				value,
				originalValue,
				options,
				tests: initialTests,
			},
			panic,
			(initialErrors) => {
				if (initialErrors.length) {
					return next(initialErrors, value);
				}
				this.runTests(
					{
						path,
						value,
						originalValue,
						options,
						tests: this.tests,
					},
					panic,
					next,
				);
			},
		);
	},
});
/** @line 775 */
({
	method(e, t = {}, r, s) {
		let { path: i, originalValue: u = e, strict: a = this.spec.strict } = t,
			l = e;
		a || (l = this._cast(l, Object.assign({ assert: !1 }, t)));
		let o = [];
		for (let c of Object.values(this.internalTests)) c && o.push(c);
		this.runTests({ path: i, value: l, originalValue: u, options: t, tests: o }, r, (c) => {
			if (c.length) return s(c, l);
			this.runTests({ path: i, value: l, originalValue: u, options: t, tests: this.tests }, r, s);
		});
	},
});
/** @line 797 */
(initialErrors) => {
	if (initialErrors.length) {
		return next(initialErrors, value);
	}
	this.runTests(
		{
			path,
			value,
			originalValue,
			options,
			tests: this.tests,
		},
		panic,
		next,
	);
};
/** @line 797 */
(c) => {
	if (c.length) return s(c, l);
	this.runTests({ path: i, value: l, originalValue: u, options: t, tests: this.tests }, r, s);
};
/** @line 816 */
({
	method(runOptions, panic, next) {
		let fired = false;
		let { tests, value, originalValue, path, options } = runOptions;
		let panicOnce = (arg) => {
			if (fired) return;
			fired = true;
			panic(arg, value);
		};
		let nextOnce = (arg) => {
			if (fired) return;
			fired = true;
			next(arg, value);
		};
		let count = tests.length;
		let nestedErrors = [];
		if (!count) return nextOnce([]);
		let args = {
			value,
			originalValue,
			path,
			options,
			schema: this,
		};
		for (let i = 0; i < tests.length; i++) {
			const test = tests[i];
			test(args, panicOnce, function finishTestRun(err) {
				if (err) {
					Array.isArray(err) ? nestedErrors.push(...err) : nestedErrors.push(err);
				}
				if (--count <= 0) {
					nextOnce(nestedErrors);
				}
			});
		}
	},
});
/** @line 816 */
({
	method(e, t, r) {
		let s = !1,
			{ tests: i, value: u, originalValue: a, path: l, options: o } = e,
			c = (b) => {
				s || ((s = !0), t(b, u));
			},
			f = (b) => {
				s || ((s = !0), r(b, u));
			},
			h = i.length,
			d = [];
		if (!h) return f([]);
		let g = { value: u, originalValue: a, path: l, options: o, schema: this };
		for (let b = 0; b < i.length; b++) {
			let F = i[b];
			F(g, c, function (k) {
				(k && (Array.isArray(k) ? d.push(...k) : d.push(k)), --h <= 0 && f(d));
			});
		}
	},
});
/** @line 816 */
({
	method(e, t, r) {
		let s = !1,
			{ tests: n, value: i, originalValue: a, path: u, options: l } = e,
			o = (e) => {
				s || ((s = !0), t(e, i));
			},
			c = (e) => {
				s || ((s = !0), r(e, i));
			},
			h = n.length,
			p = [];
		if (!h) return c([]);
		let f = { value: i, originalValue: a, path: u, options: l, schema: this };
		for (let e = 0; e < n.length; e++)
			(0, n[e])(f, o, function (e) {
				(e && (Array.isArray(e) ? p.push(...e) : p.push(e)), --h <= 0 && c(p));
			});
	},
});
/** @line 847 */
(function finishTestRun(err) {
	if (err) {
		Array.isArray(err) ? nestedErrors.push(...err) : nestedErrors.push(err);
	}
	if (--count <= 0) {
		nextOnce(nestedErrors);
	}
});
/** @line 847 */
(function (k) {
	(k && (Array.isArray(k) ? d.push(...k) : d.push(k)), --h <= 0 && f(d));
});
/** @line 857 */
({
	method({ key, index, parent, parentPath, originalParent, options }) {
		const k = key != null ? key : index;
		if (k == null) {
			throw TypeError("Must include `key` or `index` for nested validations");
		}
		const isIndex = typeof k === "number";
		let value = parent[k];
		const testOptions = Object.assign({}, options, {
			// Nested validations fields are always strict:
			//    1. parent isn't strict so the casting will also have cast inner values
			//    2. parent is strict in which case the nested values weren't cast either
			strict: true,
			parent,
			value,
			originalValue: originalParent[k],
			// FIXME: tests depend on `index` being passed around deeply,
			//   we should not let the options.key/index bleed through
			key: void 0,
			// index: undefined,
			[isIndex ? "index" : "key"]: k,
			path:
				isIndex || k.includes(".")
					? `${parentPath || ""}[${isIndex ? k : `"${k}"`}]`
					: (parentPath ? `${parentPath}.` : "") + key,
		});
		return (_, panic, next) => this.resolve(testOptions)._validate(value, testOptions, panic, next);
	},
});
/** @line 857 */
({
	method({ key: e, index: t, parent: r, parentPath: s, originalParent: i, options: u }) {
		let a = e ?? t;
		if (a == null) throw TypeError("Must include `key` or `index` for nested validations");
		let l = typeof a == "number",
			o = r[a],
			c = Object.assign({}, u, {
				strict: !0,
				parent: r,
				value: o,
				originalValue: i[a],
				key: void 0,
				[l ? "index" : "key"]: a,
				path: l || a.includes(".") ? `${s || ""}[${l ? a : `"${a}"`}]` : (s ? `${s}.` : "") + e,
			});
		return (f, h, d) => this.resolve(c)._validate(o, c, h, d);
	},
});
/** @line 857 */
({
	method({ key: e, index: t, parent: r, parentPath: s, originalParent: n, options: i }) {
		let a = null != e ? e : t;
		if (null == a) throw TypeError("Must include `key` or `index` for nested validations");
		let u = "number" == typeof a,
			l = r[a],
			o = Object.assign({}, i, {
				strict: !0,
				parent: r,
				value: l,
				originalValue: n[a],
				key: void 0,
				[u ? "index" : "key"]: a,
				path: u || a.includes(".") ? `${s || ""}[${u ? a : `"${a}"`}]` : (s ? `${s}.` : "") + e,
			});
		return (e, t, r) => this.resolve(o)._validate(l, o, t, r);
	},
});
/** @line 888 */
({
	method(value, options) {
		var _options$disableStack2;
		let schema = this.resolve(
			Object.assign({}, options, {
				value,
			}),
		);
		let disableStackTrace =
			(_options$disableStack2 = options == null ? void 0 : options.disableStackTrace) != null
				? _options$disableStack2
				: schema.spec.disableStackTrace;
		return new Promise((resolve, reject) =>
			schema._validate(
				value,
				options,
				(error, parsed) => {
					if (ValidationError.isError(error)) error.value = parsed;
					reject(error);
				},
				(errors, validated) => {
					if (errors.length)
						reject(new ValidationError(errors, validated, void 0, void 0, disableStackTrace));
					else resolve(validated);
				},
			),
		);
	},
});
/** @line 888 */
({
	method(e, t) {
		var r;
		let s = this.resolve(Object.assign({}, t, { value: e })),
			i = (r = t?.disableStackTrace) != null ? r : s.spec.disableStackTrace;
		return new Promise((u, a) =>
			s._validate(
				e,
				t,
				(l, o) => {
					(p.isError(l) && (l.value = o), a(l));
				},
				(l, o) => {
					l.length ? a(new p(l, o, void 0, void 0, i)) : u(o);
				},
			),
		);
	},
});
/** @line 888 */
({
	method(e, t) {
		var r;
		let s = this.resolve(Object.assign({}, t, { value: e })),
			n = null != (r = null == t ? void 0 : t.disableStackTrace) ? r : s.spec.disableStackTrace;
		return new Promise((r, i) =>
			s._validate(
				e,
				t,
				(e, t) => {
					(j.isError(e) && (e.value = t), i(e));
				},
				(e, t) => {
					e.length ? i(new j(e, t, void 0, void 0, n)) : r(t);
				},
			),
		);
	},
});
/** @line 894 */
(resolve, reject) =>
	schema._validate(
		value,
		options,
		(error, parsed) => {
			if (ValidationError.isError(error)) error.value = parsed;
			reject(error);
		},
		(errors, validated) => {
			if (errors.length)
				reject(new ValidationError(errors, validated, void 0, void 0, disableStackTrace));
			else resolve(validated);
		},
	);
/** @line 894 */
(u, a) =>
	s._validate(
		e,
		t,
		(l, o) => {
			(p.isError(l) && (l.value = o), a(l));
		},
		(l, o) => {
			l.length ? a(new p(l, o, void 0, void 0, i)) : u(o);
		},
	);
/** @line 901 */
({
	method(value, options) {
		var _options$disableStack3;
		let schema = this.resolve(
			Object.assign({}, options, {
				value,
			}),
		);
		let result;
		let disableStackTrace =
			(_options$disableStack3 = options == null ? void 0 : options.disableStackTrace) != null
				? _options$disableStack3
				: schema.spec.disableStackTrace;
		schema._validate(
			value,
			Object.assign({}, options, {
				sync: true,
			}),
			(error, parsed) => {
				if (ValidationError.isError(error)) error.value = parsed;
				throw error;
			},
			(errors, validated) => {
				if (errors.length)
					throw new ValidationError(errors, value, void 0, void 0, disableStackTrace);
				result = validated;
			},
		);
		return result;
	},
});
/** @line 901 */
({
	method(e, t) {
		var r;
		let s = this.resolve(Object.assign({}, t, { value: e })),
			i,
			u = (r = t?.disableStackTrace) != null ? r : s.spec.disableStackTrace;
		return (
			s._validate(
				e,
				Object.assign({}, t, { sync: !0 }),
				(a, l) => {
					throw (p.isError(a) && (a.value = l), a);
				},
				(a, l) => {
					if (a.length) throw new p(a, e, void 0, void 0, u);
					i = l;
				},
			),
			i
		);
	},
});
/** @line 901 */
({
	method(e, t) {
		var r;
		let s,
			n = this.resolve(Object.assign({}, t, { value: e })),
			i = null != (r = null == t ? void 0 : t.disableStackTrace) ? r : n.spec.disableStackTrace;
		return (
			n._validate(
				e,
				Object.assign({}, t, { sync: !0 }),
				(e, t) => {
					throw (j.isError(e) && (e.value = t), e);
				},
				(t, r) => {
					if (t.length) throw new j(t, e, void 0, void 0, i);
					s = r;
				},
			),
			s
		);
	},
});
/** @line 919 */
({
	method(e, t) {
		return this.validate(e, t).then(
			() => !0,
			(r) => {
				if (p.isError(r)) return !1;
				throw r;
			},
		);
	},
});
/** @line 925 */
({
	method(e, t) {
		try {
			return (this.validateSync(e, t), !0);
		} catch (r) {
			if (p.isError(r)) return !1;
			throw r;
		}
	},
});
/** @line 934 */
({
	method(options) {
		let defaultValue = this.spec.default;
		if (defaultValue == null) {
			return defaultValue;
		}
		return typeof defaultValue === "function"
			? defaultValue.call(this, options)
			: clone(defaultValue);
	},
});
/** @line 934 */
({
	method(e) {
		let t = this.spec.default;
		return t == null ? t : typeof t == "function" ? t.call(this, e) : j(t);
	},
});
/** @line 934 */
({
	method(e) {
		let t = this.spec.default;
		return null == t ? t : "function" == typeof t ? t.call(this, e) : G(t);
	},
});
/** @line 961 */
({
	method(nullable, message) {
		const next = this.clone({
			nullable,
		});
		next.internalTests.nullable = createValidation({
			message,
			name: "nullable",
			test(value) {
				return value === null ? this.schema.spec.nullable : true;
			},
		});
		return next;
	},
});
/** @line 961 */
({
	method(e, t) {
		let r = this.clone({ nullable: e });
		return (
			(r.internalTests.nullable = D({
				message: t,
				name: "nullable",
				test(s) {
					return s === null ? this.schema.spec.nullable : !0;
				},
			})),
			r
		);
	},
});
/** @line 961 */
({
	method(e, t) {
		let r = this.clone({ nullable: e });
		return (
			(r.internalTests.nullable = L({
				message: t,
				name: "nullable",
				test(e) {
					return null !== e || this.schema.spec.nullable;
				},
			})),
			r
		);
	},
});
/** @line 974 */
({
	method(optional, message) {
		const next = this.clone({
			optional,
		});
		next.internalTests.optionality = createValidation({
			message,
			name: "optionality",
			test(value) {
				return value === void 0 ? this.schema.spec.optional : true;
			},
		});
		return next;
	},
});
/** @line 974 */
({
	method(e, t) {
		let r = this.clone({ optional: e });
		return (
			(r.internalTests.optionality = D({
				message: t,
				name: "optionality",
				test(s) {
					return s === void 0 ? this.schema.spec.optional : !0;
				},
			})),
			r
		);
	},
});
/** @line 974 */
({
	method(e, t) {
		let r = this.clone({ optional: e });
		return (
			(r.internalTests.optionality = L({
				message: t,
				name: "optionality",
				test(e) {
					return void 0 !== e || this.schema.spec.optional;
				},
			})),
			r
		);
	},
});
/** @line 1025 */
({
	method(...args) {
		let opts;
		if (args.length === 1) {
			if (typeof args[0] === "function") {
				opts = {
					test: args[0],
				};
			} else {
				opts = args[0];
			}
		} else if (args.length === 2) {
			opts = {
				name: args[0],
				test: args[1],
			};
		} else {
			opts = {
				name: args[0],
				message: args[1],
				test: args[2],
			};
		}
		if (opts.message === void 0) opts.message = mixed.default;
		if (typeof opts.test !== "function") throw new TypeError("`test` is a required parameters");
		let next = this.clone();
		let validate = createValidation(opts);
		let isExclusive = opts.exclusive || (opts.name && next.exclusiveTests[opts.name] === true);
		if (opts.exclusive) {
			if (!opts.name)
				throw new TypeError("Exclusive tests must provide a unique `name` identifying the test");
		}
		if (opts.name) next.exclusiveTests[opts.name] = !!opts.exclusive;
		next.tests = next.tests.filter((fn) => {
			if (fn.OPTIONS.name === opts.name) {
				if (isExclusive) return false;
				if (fn.OPTIONS.test === validate.OPTIONS.test) return false;
			}
			return true;
		});
		next.tests.push(validate);
		return next;
	},
});
/** @line 1025 */
({
	method(...e) {
		let t;
		if (
			(e.length === 1
				? typeof e[0] == "function"
					? (t = { test: e[0] })
					: (t = e[0])
				: e.length === 2
					? (t = { name: e[0], test: e[1] })
					: (t = { name: e[0], message: e[1], test: e[2] }),
			t.message === void 0 && (t.message = _.default),
			typeof t.test != "function")
		)
			throw new TypeError("`test` is a required parameters");
		let r = this.clone(),
			s = D(t),
			i = t.exclusive || (t.name && r.exclusiveTests[t.name] === !0);
		if (t.exclusive && !t.name)
			throw new TypeError("Exclusive tests must provide a unique `name` identifying the test");
		return (
			t.name && (r.exclusiveTests[t.name] = !!t.exclusive),
			(r.tests = r.tests.filter(
				(u) => !(u.OPTIONS.name === t.name && (i || u.OPTIONS.test === s.OPTIONS.test)),
			)),
			r.tests.push(s),
			r
		);
	},
});
/** @line 1056 */
(fn) => {
	if (fn.OPTIONS.name === opts.name) {
		if (isExclusive) return false;
		if (fn.OPTIONS.test === validate.OPTIONS.test) return false;
	}
	return true;
};
/** @line 1066 */
({
	method(keys, options) {
		if (!Array.isArray(keys) && typeof keys !== "string") {
			options = keys;
			keys = ".";
		}
		let next = this.clone();
		let deps = toArray(keys).map((key) => new Reference(key));
		deps.forEach((dep) => {
			if (dep.isSibling) next.deps.push(dep.key);
		});
		next.conditions.push(
			typeof options === "function"
				? new Condition(deps, options)
				: Condition.fromOptions(deps, options),
		);
		return next;
	},
});
/** @line 1066 */
({
	method(e, t) {
		!Array.isArray(e) && typeof e != "string" && ((t = e), (e = "."));
		let r = this.clone(),
			s = Ue(e).map((i) => new T(i));
		return (
			s.forEach((i) => {
				i.isSibling && r.deps.push(i.key);
			}),
			r.conditions.push(typeof t == "function" ? new Q(s, t) : Q.fromOptions(s, t)),
			r
		);
	},
});
/** @line 1066 */
({
	method(e, t) {
		Array.isArray(e) || "string" == typeof e || ((t = e), (e = "."));
		let r = this.clone(),
			s = E(e).map((e) => new Z(e));
		return (
			s.forEach((e) => {
				e.isSibling && r.deps.push(e.key);
			}),
			r.conditions.push("function" == typeof t ? new q(s, t) : q.fromOptions(s, t)),
			r
		);
	},
});
/** @line 1080 */
({
	method(message) {
		let next = this.clone();
		next.internalTests.typeError = createValidation({
			message,
			name: "typeError",
			skipAbsent: true,
			test(value) {
				if (!this.schema._typeCheck(value))
					return this.createError({
						params: {
							type: this.schema.type,
						},
					});
				return true;
			},
		});
		return next;
	},
});
/** @line 1080 */
({
	method(e) {
		let t = this.clone();
		return (
			(t.internalTests.typeError = D({
				message: e,
				name: "typeError",
				skipAbsent: !0,
				test(r) {
					return this.schema._typeCheck(r)
						? !0
						: this.createError({ params: { type: this.schema.type } });
				},
			})),
			t
		);
	},
});
/** @line 1080 */
({
	method(e) {
		let t = this.clone();
		return (
			(t.internalTests.typeError = L({
				message: e,
				name: "typeError",
				skipAbsent: !0,
				test(e) {
					return (
						!!this.schema._typeCheck(e) || this.createError({ params: { type: this.schema.type } })
					);
				},
			})),
			t
		);
	},
});
/** @line 1097 */
({
	method(enums, message = mixed.oneOf) {
		let next = this.clone();
		enums.forEach((val) => {
			next._whitelist.add(val);
			next._blacklist.delete(val);
		});
		next.internalTests.whiteList = createValidation({
			message,
			name: "oneOf",
			skipAbsent: true,
			test(value) {
				let valids = this.schema._whitelist;
				let resolved = valids.resolveAll(this.resolve);
				return resolved.includes(value)
					? true
					: this.createError({
							params: {
								values: Array.from(valids).join(", "),
								resolved,
							},
						});
			},
		});
		return next;
	},
});
/** @line 1097 */
({
	method(e, t = _.oneOf) {
		let r = this.clone();
		return (
			e.forEach((s) => {
				(r._whitelist.add(s), r._blacklist.delete(s));
			}),
			(r.internalTests.whiteList = D({
				message: t,
				name: "oneOf",
				skipAbsent: !0,
				test(s) {
					let i = this.schema._whitelist,
						u = i.resolveAll(this.resolve);
					return u.includes(s)
						? !0
						: this.createError({ params: { values: Array.from(i).join(", "), resolved: u } });
				},
			})),
			r
		);
	},
});
/** @line 1097 */
({
	method(e, t = A.oneOf) {
		let r = this.clone();
		return (
			e.forEach((e) => {
				(r._whitelist.add(e), r._blacklist.delete(e));
			}),
			(r.internalTests.whiteList = L({
				message: t,
				name: "oneOf",
				skipAbsent: !0,
				test(e) {
					let t = this.schema._whitelist,
						r = t.resolveAll(this.resolve);
					return (
						!!r.includes(e) ||
						this.createError({ params: { values: Array.from(t).join(", "), resolved: r } })
					);
				},
			})),
			r
		);
	},
});
/** @line 1107 */
({
	method(value) {
		let valids = this.schema._whitelist;
		let resolved = valids.resolveAll(this.resolve);
		return resolved.includes(value)
			? true
			: this.createError({
					params: {
						values: Array.from(valids).join(", "),
						resolved,
					},
				});
	},
});
/** @line 1107 */
({
	method(s) {
		let i = this.schema._whitelist,
			u = i.resolveAll(this.resolve);
		return u.includes(s)
			? !0
			: this.createError({ params: { values: Array.from(i).join(", "), resolved: u } });
	},
});
/** @line 1107 */
({
	method(e) {
		let t = this.schema._whitelist,
			r = t.resolveAll(this.resolve);
		return (
			!!r.includes(e) ||
			this.createError({ params: { values: Array.from(t).join(", "), resolved: r } })
		);
	},
});
/** @line 1120 */
({
	method(enums, message = mixed.notOneOf) {
		let next = this.clone();
		enums.forEach((val) => {
			next._blacklist.add(val);
			next._whitelist.delete(val);
		});
		next.internalTests.blacklist = createValidation({
			message,
			name: "notOneOf",
			test(value) {
				let invalids = this.schema._blacklist;
				let resolved = invalids.resolveAll(this.resolve);
				if (resolved.includes(value))
					return this.createError({
						params: {
							values: Array.from(invalids).join(", "),
							resolved,
						},
					});
				return true;
			},
		});
		return next;
	},
});
/** @line 1120 */
({
	method(e, t = _.notOneOf) {
		let r = this.clone();
		return (
			e.forEach((s) => {
				(r._blacklist.add(s), r._whitelist.delete(s));
			}),
			(r.internalTests.blacklist = D({
				message: t,
				name: "notOneOf",
				test(s) {
					let i = this.schema._blacklist,
						u = i.resolveAll(this.resolve);
					return u.includes(s)
						? this.createError({ params: { values: Array.from(i).join(", "), resolved: u } })
						: !0;
				},
			})),
			r
		);
	},
});
/** @line 1120 */
({
	method(e, t = A.notOneOf) {
		let r = this.clone();
		return (
			e.forEach((e) => {
				(r._blacklist.add(e), r._whitelist.delete(e));
			}),
			(r.internalTests.blacklist = L({
				message: t,
				name: "notOneOf",
				test(e) {
					let t = this.schema._blacklist,
						r = t.resolveAll(this.resolve);
					return (
						!r.includes(e) ||
						this.createError({ params: { values: Array.from(t).join(", "), resolved: r } })
					);
				},
			})),
			r
		);
	},
});
/** @line 1129 */
({
	method(value) {
		let invalids = this.schema._blacklist;
		let resolved = invalids.resolveAll(this.resolve);
		if (resolved.includes(value))
			return this.createError({
				params: {
					values: Array.from(invalids).join(", "),
					resolved,
				},
			});
		return true;
	},
});
/** @line 1129 */
({
	method(s) {
		let i = this.schema._blacklist,
			u = i.resolveAll(this.resolve);
		return u.includes(s)
			? this.createError({ params: { values: Array.from(i).join(", "), resolved: u } })
			: !0;
	},
});
/** @line 1129 */
({
	method(e) {
		let t = this.schema._blacklist,
			r = t.resolveAll(this.resolve);
		return (
			!r.includes(e) ||
			this.createError({ params: { values: Array.from(t).join(", "), resolved: r } })
		);
	},
});
/** @line 1154 */
({
	method(options) {
		const next = (options ? this.resolve(options) : this).clone();
		const { label, meta, optional, nullable } = next.spec;
		const description = {
			meta,
			label,
			optional,
			nullable,
			default: next.getDefault(options),
			type: next.type,
			oneOf: next._whitelist.describe(),
			notOneOf: next._blacklist.describe(),
			tests: next.tests
				.filter((n, idx, list) => list.findIndex((c) => c.OPTIONS.name === n.OPTIONS.name) === idx)
				.map((fn) => {
					const params =
						fn.OPTIONS.params && options
							? resolveParams(Object.assign({}, fn.OPTIONS.params), options)
							: fn.OPTIONS.params;
					return {
						name: fn.OPTIONS.name,
						params,
					};
				}),
		};
		return description;
	},
});
/** @line 1154 */
({
	method(e) {
		let t = (e ? this.resolve(e) : this).clone(),
			{ label: r, meta: s, optional: i, nullable: u } = t.spec;
		return {
			meta: s,
			label: r,
			optional: i,
			nullable: u,
			default: t.getDefault(e),
			type: t.type,
			oneOf: t._whitelist.describe(),
			notOneOf: t._blacklist.describe(),
			tests: t.tests
				.filter((l, o, c) => c.findIndex((f) => f.OPTIONS.name === l.OPTIONS.name) === o)
				.map((l) => {
					let o =
						l.OPTIONS.params && e ? Ke(Object.assign({}, l.OPTIONS.params), e) : l.OPTIONS.params;
					return { name: l.OPTIONS.name, params: o };
				}),
		};
	},
});
/** @line 1171 */
(fn) => {
	const params =
		fn.OPTIONS.params && options
			? resolveParams(Object.assign({}, fn.OPTIONS.params), options)
			: fn.OPTIONS.params;
	return {
		name: fn.OPTIONS.name,
		params,
	};
};
/** @line 1181 */
({
	method() {
		const schema = this;
		const standard = {
			version: 1,
			vendor: "yup",
			async validate(value) {
				try {
					const result = await schema.validate(value, {
						abortEarly: false,
					});
					return {
						value: result,
					};
				} catch (err) {
					if (err instanceof ValidationError) {
						return {
							issues: issuesFromValidationError(err),
						};
					}
					throw err;
				}
			},
		};
		return standard;
	},
});
/** @line 1181 */
({
	method() {
		let e = this;
		return {
			version: 1,
			vendor: "yup",
			async validate(r) {
				try {
					return { value: await e.validate(r, { abortEarly: !1 }) };
				} catch (s) {
					if (s instanceof p) return { issues: be(s) };
					throw s;
				}
			},
		};
	},
});
/** @line 1186 */
({
	async method(value) {
		try {
			const result = await schema.validate(value, {
				abortEarly: false,
			});
			return {
				value: result,
			};
		} catch (err) {
			if (err instanceof ValidationError) {
				return {
					issues: issuesFromValidationError(err),
				};
			}
			throw err;
		}
	},
});
/** @line 1186 */
({
	async method(r) {
		try {
			return { value: await e.validate(r, { abortEarly: !1 }) };
		} catch (s) {
			if (s instanceof p) return { issues: be(s) };
			throw s;
		}
	},
});
/** @line 1209 */
(function (path, value, options = {}) {
	const { parent, parentPath, schema } = getIn(this, path, value, options.context);
	return schema[method](
		parent && parent[parentPath],
		Object.assign({}, options, {
			parent,
			path,
		}),
	);
});
/** @line 1244 */
(class extends Object {
	constructor() {
		super({
			type: "boolean",
			check(v) {
				if (v instanceof Boolean) v = v.valueOf();
				return typeof v === "boolean";
			},
		});
		this.withMutation(() => {
			this.transform((value, _raw) => {
				if (this.spec.coerce && !this.isType(value)) {
					if (/^(true|1)$/i.test(String(value))) return true;
					if (/^(false|0)$/i.test(String(value))) return false;
				}
				return value;
			});
		});
	}
});
/** @line 1244 */
(class extends Object {
	constructor() {
		(super({
			type: "boolean",
			check(e) {
				return (e instanceof Boolean && (e = e.valueOf()), typeof e == "boolean");
			},
		}),
			this.withMutation(() => {
				this.transform((e, t) => {
					if (this.spec.coerce && !this.isType(e)) {
						if (/^(true|1)$/i.test(String(e))) return !0;
						if (/^(false|0)$/i.test(String(e))) return !1;
					}
					return e;
				});
			}));
	}
});
/** @line 1244 */
(class extends Object {
	constructor() {
		(super({
			type: "boolean",
			check: (e) => (e instanceof Boolean && (e = e.valueOf()), "boolean" == typeof e),
		}),
			this.withMutation(() => {
				this.transform((e, t) => {
					if (this.spec.coerce && !this.isType(e)) {
						if (/^(true|1)$/i.test(String(e))) return !0;
						if (/^(false|0)$/i.test(String(e))) return !1;
					}
					return e;
				});
			}));
	}
});
/** @line 1252 */
() => {
	this.transform((value, _raw) => {
		if (this.spec.coerce && !this.isType(value)) {
			if (/^(true|1)$/i.test(String(value))) return true;
			if (/^(false|0)$/i.test(String(value))) return false;
		}
		return value;
	});
};
/** @line 1252 */
() => {
	this.transform((e, t) => {
		if (this.spec.coerce && !this.isType(e)) {
			if (/^(true|1)$/i.test(String(e))) return !0;
			if (/^(false|0)$/i.test(String(e))) return !1;
		}
		return e;
	});
};
/** @line 1253 */
(value, _raw) => {
	if (this.spec.coerce && !this.isType(value)) {
		if (/^(true|1)$/i.test(String(value))) return true;
		if (/^(false|0)$/i.test(String(value))) return false;
	}
	return value;
};
/** @line 1253 */
(e, t) => {
	if (this.spec.coerce && !this.isType(e)) {
		if (/^(true|1)$/i.test(String(e))) return !0;
		if (/^(false|0)$/i.test(String(e))) return !1;
	}
	return e;
};
/** @line 1262 */
({
	method(message = boolean.isValue) {
		return this.test({
			message,
			name: "is-value",
			exclusive: true,
			params: {
				value: "true",
			},
			test(value) {
				return isAbsent(value) || value === true;
			},
		});
	},
});
/** @line 1262 */
({
	method(e = pe.isValue) {
		return this.test({
			message: e,
			name: "is-value",
			exclusive: !0,
			params: { value: "true" },
			test(t) {
				return w(t) || t === !0;
			},
		});
	},
});
/** @line 1275 */
({
	method(message = boolean.isValue) {
		return this.test({
			message,
			name: "is-value",
			exclusive: true,
			params: {
				value: "false",
			},
			test(value) {
				return isAbsent(value) || value === false;
			},
		});
	},
});
/** @line 1275 */
({
	method(e = pe.isValue) {
		return this.test({
			message: e,
			name: "is-value",
			exclusive: !0,
			params: { value: "false" },
			test(t) {
				return w(t) || t === !1;
			},
		});
	},
});
/** @line 1326 */
(function parseIsoDate(date2) {
	const struct = parseDateStruct(date2);
	if (!struct) return Date.parse ? Date.parse(date2) : Number.NaN;
	if (struct.z === void 0 && struct.plusMinus === void 0) {
		return new Date(
			struct.year,
			struct.month,
			struct.day,
			struct.hour,
			struct.minute,
			struct.second,
			struct.millisecond,
		).valueOf();
	}
	let totalMinutesOffset = 0;
	if (struct.z !== "Z" && struct.plusMinus !== void 0) {
		totalMinutesOffset = struct.hourOffset * 60 + struct.minuteOffset;
		if (struct.plusMinus === "+") totalMinutesOffset = 0 - totalMinutesOffset;
	}
	return Date.UTC(
		struct.year,
		struct.month,
		struct.day,
		struct.hour,
		struct.minute + totalMinutesOffset,
		struct.second,
		struct.millisecond,
	);
});
/** @line 1326 */
(function Lt(n) {
	let e = me(n);
	if (!e) return Date.parse ? Date.parse(n) : Number.NaN;
	if (e.z === void 0 && e.plusMinus === void 0)
		return new Date(e.year, e.month, e.day, e.hour, e.minute, e.second, e.millisecond).valueOf();
	let t = 0;
	return (
		e.z !== "Z" &&
			e.plusMinus !== void 0 &&
			((t = e.hourOffset * 60 + e.minuteOffset), e.plusMinus === "+" && (t = 0 - t)),
		Date.UTC(e.year, e.month, e.day, e.hour, e.minute + t, e.second, e.millisecond)
	);
});
/** @line 1341 */
(function parseDateStruct(date2) {
	var _regexResult$7$length, _regexResult$;
	const regexResult = isoReg.exec(date2);
	if (!regexResult) return null;
	return {
		year: toNumber(regexResult[1]),
		month: toNumber(regexResult[2], 1) - 1,
		day: toNumber(regexResult[3], 1),
		hour: toNumber(regexResult[4]),
		minute: toNumber(regexResult[5]),
		second: toNumber(regexResult[6]),
		millisecond: regexResult[7]
			? // allow arbitrary sub-second precision beyond milliseconds
				toNumber(regexResult[7].substring(0, 3))
			: 0,
		precision:
			(_regexResult$7$length =
				(_regexResult$ = regexResult[7]) == null ? void 0 : _regexResult$.length) != null
				? _regexResult$7$length
				: void 0,
		z: regexResult[8] || void 0,
		plusMinus: regexResult[9] || void 0,
		hourOffset: toNumber(regexResult[10]),
		minuteOffset: toNumber(regexResult[11]),
	};
});
/** @line 1341 */
(function me(n) {
	var e, t;
	let r = Ut.exec(n);
	return r
		? {
				year: E(r[1]),
				month: E(r[2], 1) - 1,
				day: E(r[3], 1),
				hour: E(r[4]),
				minute: E(r[5]),
				second: E(r[6]),
				millisecond: r[7] ? E(r[7].substring(0, 3)) : 0,
				precision: (e = (t = r[7]) == null ? void 0 : t.length) != null ? e : void 0,
				z: r[8] || void 0,
				plusMinus: r[9] || void 0,
				hourOffset: E(r[10]),
				minuteOffset: E(r[11]),
			}
		: null;
});
/** @line 1341 */
(function ei(e) {
	var t, r;
	let s = en.exec(e);
	return s
		? {
				year: ea(s[1]),
				month: ea(s[2], 1) - 1,
				day: ea(s[3], 1),
				hour: ea(s[4]),
				minute: ea(s[5]),
				second: ea(s[6]),
				millisecond: s[7] ? ea(s[7].substring(0, 3)) : 0,
				precision: null != (t = null == (r = s[7]) ? void 0 : r.length) ? t : void 0,
				z: s[8] || void 0,
				plusMinus: s[9] || void 0,
				hourOffset: ea(s[10]),
				minuteOffset: ea(s[11]),
			}
		: null;
});
/** @line 1389 */
(class extends Object {
	constructor() {
		super({
			type: "string",
			check(value) {
				if (value instanceof String) value = value.valueOf();
				return typeof value === "string";
			},
		});
		this.withMutation(() => {
			this.transform((value, _raw) => {
				if (!this.spec.coerce || this.isType(value)) return value;
				if (Array.isArray(value)) return value;
				const strValue = value != null && value.toString ? value.toString() : value;
				if (strValue === objStringTag) return value;
				return strValue;
			});
		});
	}
});
/** @line 1389 */
(class extends Object {
	constructor() {
		(super({
			type: "string",
			check(e) {
				return (e instanceof String && (e = e.valueOf()), typeof e == "string");
			},
		}),
			this.withMutation(() => {
				this.transform((e, t) => {
					if (!this.spec.coerce || this.isType(e) || Array.isArray(e)) return e;
					let r = e != null && e.toString ? e.toString() : e;
					return r === Jt ? e : r;
				});
			}));
	}
});
/** @line 1389 */
(class extends Object {
	constructor() {
		(super({
			type: "string",
			check: (e) => (e instanceof String && (e = e.valueOf()), "string" == typeof e),
		}),
			this.withMutation(() => {
				this.transform((e, t) => {
					if (!this.spec.coerce || this.isType(e) || Array.isArray(e)) return e;
					let r = null != e && e.toString ? e.toString() : e;
					return r === ep ? e : r;
				});
			}));
	}
});
/** @line 1397 */
() => {
	this.transform((value, _raw) => {
		if (!this.spec.coerce || this.isType(value)) return value;
		if (Array.isArray(value)) return value;
		const strValue = value != null && value.toString ? value.toString() : value;
		if (strValue === objStringTag) return value;
		return strValue;
	});
};
/** @line 1397 */
() => {
	this.transform((e, t) => {
		if (!this.spec.coerce || this.isType(e) || Array.isArray(e)) return e;
		let r = e != null && e.toString ? e.toString() : e;
		return r === Jt ? e : r;
	});
};
/** @line 1397 */
() => {
	this.transform((e, t) => {
		if (!this.spec.coerce || this.isType(e) || Array.isArray(e)) return e;
		let r = null != e && e.toString ? e.toString() : e;
		return r === ep ? e : r;
	});
};
/** @line 1398 */
(value, _raw) => {
	if (!this.spec.coerce || this.isType(value)) return value;
	if (Array.isArray(value)) return value;
	const strValue = value != null && value.toString ? value.toString() : value;
	if (strValue === objStringTag) return value;
	return strValue;
};
/** @line 1398 */
(e, t) => {
	if (!this.spec.coerce || this.isType(e) || Array.isArray(e)) return e;
	let r = e != null && e.toString ? e.toString() : e;
	return r === Jt ? e : r;
};
/** @line 1398 */
(e, t) => {
	if (!this.spec.coerce || this.isType(e) || Array.isArray(e)) return e;
	let r = null != e && e.toString ? e.toString() : e;
	return r === ep ? e : r;
};
/** @line 1411 */
({
	method(message) {
		return super.required(message).withMutation((schema) =>
			schema.test({
				message: message || mixed.required,
				name: "required",
				skipAbsent: true,
				test: (value) => !!value.length,
			}),
		);
	},
});
/** @line 1411 */
({
	method(e) {
		return super
			.required(e)
			.withMutation((t) =>
				t.test({
					message: e || _.required,
					name: "required",
					skipAbsent: !0,
					test: (r) => !!r.length,
				}),
			);
	},
});
/** @line 1419 */
({
	method() {
		return super.notRequired().withMutation((schema) => {
			schema.tests = schema.tests.filter((t) => t.OPTIONS.name !== "required");
			return schema;
		});
	},
});
/** @line 1419 */
({
	method() {
		return super
			.notRequired()
			.withMutation((e) => ((e.tests = e.tests.filter((t) => t.OPTIONS.name !== "required")), e));
	},
});
/** @line 1419 */
({
	method() {
		return super
			.notRequired()
			.withMutation((e) => ((e.tests = e.tests.filter((e) => "required" !== e.OPTIONS.name)), e));
	},
});
/** @line 1425 */
({
	method(length, message = string.length) {
		return this.test({
			message,
			name: "length",
			exclusive: true,
			params: {
				length,
			},
			skipAbsent: true,
			test(value) {
				return value.length === this.resolve(length);
			},
		});
	},
});
/** @line 1425 */
({
	method(e, t = x.length) {
		return this.test({
			message: t,
			name: "length",
			exclusive: !0,
			params: { length: e },
			skipAbsent: !0,
			test(r) {
				return r.length === this.resolve(e);
			},
		});
	},
});
/** @line 1439 */
({
	method(min, message = string.min) {
		return this.test({
			message,
			name: "min",
			exclusive: true,
			params: {
				min,
			},
			skipAbsent: true,
			test(value) {
				return value.length >= this.resolve(min);
			},
		});
	},
});
/** @line 1439 */
({
	method(e, t = x.min) {
		return this.test({
			message: t,
			name: "min",
			exclusive: !0,
			params: { min: e },
			skipAbsent: !0,
			test(r) {
				return r.length >= this.resolve(e);
			},
		});
	},
});
/** @line 1453 */
({
	method(max, message = string.max) {
		return this.test({
			name: "max",
			exclusive: true,
			message,
			params: {
				max,
			},
			skipAbsent: true,
			test(value) {
				return value.length <= this.resolve(max);
			},
		});
	},
});
/** @line 1453 */
({
	method(e, t = x.max) {
		return this.test({
			name: "max",
			exclusive: !0,
			message: t,
			params: { max: e },
			skipAbsent: !0,
			test(r) {
				return r.length <= this.resolve(e);
			},
		});
	},
});
/** @line 1467 */
({
	method(e, t) {
		let r = !1,
			s,
			i;
		return (
			t &&
				(typeof t == "object"
					? ({ excludeEmptyString: r = !1, message: s, name: i } = t)
					: (s = t)),
			this.test({
				name: i || "matches",
				message: s || x.matches,
				params: { regex: e },
				skipAbsent: !0,
				test: (u) => (u === "" && r) || u.search(e) !== -1,
			})
		);
	},
});
/** @line 1467 */
({
	method(e, t) {
		let r,
			s,
			n = !1;
		return (
			t &&
				("object" == typeof t
					? ({ excludeEmptyString: n = !1, message: r, name: s } = t)
					: (r = t)),
			this.test({
				name: s || "matches",
				message: r || D.matches,
				params: { regex: e },
				skipAbsent: !0,
				test: (t) => ("" === t && n) || -1 !== t.search(e),
			})
		);
	},
});
/** @line 1513 */
({
	method(e) {
		let t = "",
			r,
			s;
		return (
			e &&
				(typeof e == "object"
					? ({ message: t = "", allowOffset: r = !1, precision: s = void 0 } = e)
					: (t = e)),
			this.matches(Bt, { name: "datetime", message: t || x.datetime, excludeEmptyString: !0 })
				.test({
					name: "datetime_offset",
					message: t || x.datetime_offset,
					params: { allowOffset: r },
					skipAbsent: !0,
					test: (i) => {
						if (!i || r) return !0;
						let u = me(i);
						return u ? !!u.z : !1;
					},
				})
				.test({
					name: "datetime_precision",
					message: t || x.datetime_precision,
					params: { precision: s },
					skipAbsent: !0,
					test: (i) => {
						if (!i || s == null) return !0;
						let u = me(i);
						return u ? u.precision === s : !1;
					},
				})
		);
	},
});
/** @line 1513 */
({
	method(e) {
		let t,
			r,
			s = "";
		return (
			e &&
				("object" == typeof e
					? ({ message: s = "", allowOffset: t = !1, precision: r } = e)
					: (s = e)),
			this.matches(ec, { name: "datetime", message: s || D.datetime, excludeEmptyString: !0 })
				.test({
					name: "datetime_offset",
					message: s || D.datetime_offset,
					params: { allowOffset: t },
					skipAbsent: !0,
					test: (e) => {
						if (!e || t) return !0;
						let r = ei(e);
						return !!r && !!r.z;
					},
				})
				.test({
					name: "datetime_precision",
					message: s || D.datetime_precision,
					params: { precision: r },
					skipAbsent: !0,
					test: (e) => {
						if (!e || void 0 == r) return !0;
						let t = ei(e);
						return !!t && t.precision === r;
					},
				})
		);
	},
});
/** @line 1539 */
(value) => {
	if (!value || allowOffset) return true;
	const struct = parseDateStruct(value);
	if (!struct) return false;
	return !!struct.z;
};
/** @line 1539 */
(i) => {
	if (!i || r) return !0;
	let u = me(i);
	return u ? !!u.z : !1;
};
/** @line 1539 */
(e) => {
	if (!e || t) return !0;
	let r = ei(e);
	return !!r && !!r.z;
};
/** @line 1552 */
(value) => {
	if (!value || precision == void 0) return true;
	const struct = parseDateStruct(value);
	if (!struct) return false;
	return struct.precision === precision;
};
/** @line 1552 */
(i) => {
	if (!i || s == null) return !0;
	let u = me(i);
	return u ? u.precision === s : !1;
};
/** @line 1552 */
(e) => {
	if (!e || void 0 == r) return !0;
	let t = ei(e);
	return !!t && t.precision === r;
};
/** @line 1565 */
({
	method(message = string.trim) {
		return this.transform((val) => (val != null ? val.trim() : val)).test({
			message,
			name: "trim",
			test: isTrimmed,
		});
	},
});
/** @line 1565 */
({
	method(e = D.trim) {
		return this.transform((e) => (null != e ? e.trim() : e)).test({
			message: e,
			name: "trim",
			test: eh,
		});
	},
});
/** @line 1572 */
({
	method(message = string.lowercase) {
		return this.transform((value) => (!isAbsent(value) ? value.toLowerCase() : value)).test({
			message,
			name: "string_case",
			exclusive: true,
			skipAbsent: true,
			test: (value) => isAbsent(value) || value === value.toLowerCase(),
		});
	},
});
/** @line 1572 */
({
	method(e = x.lowercase) {
		return this.transform((t) => (w(t) ? t : t.toLowerCase())).test({
			message: e,
			name: "string_case",
			exclusive: !0,
			skipAbsent: !0,
			test: (t) => w(t) || t === t.toLowerCase(),
		});
	},
});
/** @line 1581 */
({
	method(message = string.uppercase) {
		return this.transform((value) => (!isAbsent(value) ? value.toUpperCase() : value)).test({
			message,
			name: "string_case",
			exclusive: true,
			skipAbsent: true,
			test: (value) => isAbsent(value) || value === value.toUpperCase(),
		});
	},
});
/** @line 1581 */
({
	method(e = x.uppercase) {
		return this.transform((t) => (w(t) ? t : t.toUpperCase())).test({
			message: e,
			name: "string_case",
			exclusive: !0,
			skipAbsent: !0,
			test: (t) => w(t) || t === t.toUpperCase(),
		});
	},
});
/** @line 1602 */
(class extends Object {
	constructor() {
		super({
			type: "number",
			check(value) {
				if (value instanceof Number) value = value.valueOf();
				return typeof value === "number" && !isNaN$1(value);
			},
		});
		this.withMutation(() => {
			this.transform((value, _raw) => {
				if (!this.spec.coerce) return value;
				let parsed = value;
				if (typeof parsed === "string") {
					parsed = parsed.replace(/\s/g, "");
					if (parsed === "") return NaN;
					parsed = +parsed;
				}
				if (this.isType(parsed) || parsed === null) return parsed;
				return parseFloat(parsed);
			});
		});
	}
});
/** @line 1602 */
(class extends Object {
	constructor() {
		(super({
			type: "number",
			check(e) {
				return (e instanceof Number && (e = e.valueOf()), typeof e == "number" && !Qt(e));
			},
		}),
			this.withMutation(() => {
				this.transform((e, t) => {
					if (!this.spec.coerce) return e;
					let r = e;
					if (typeof r == "string") {
						if (((r = r.replace(/\s/g, "")), r === "")) return NaN;
						r = +r;
					}
					return this.isType(r) || r === null ? r : parseFloat(r);
				});
			}));
	}
});
/** @line 1610 */
() => {
	this.transform((value, _raw) => {
		if (!this.spec.coerce) return value;
		let parsed = value;
		if (typeof parsed === "string") {
			parsed = parsed.replace(/\s/g, "");
			if (parsed === "") return NaN;
			parsed = +parsed;
		}
		if (this.isType(parsed) || parsed === null) return parsed;
		return parseFloat(parsed);
	});
};
/** @line 1610 */
() => {
	this.transform((e, t) => {
		if (!this.spec.coerce) return e;
		let r = e;
		if (typeof r == "string") {
			if (((r = r.replace(/\s/g, "")), r === "")) return NaN;
			r = +r;
		}
		return this.isType(r) || r === null ? r : parseFloat(r);
	});
};
/** @line 1610 */
() => {
	this.transform((e, t) => {
		if (!this.spec.coerce) return e;
		let r = e;
		if ("string" == typeof r) {
			if ("" === (r = r.replace(/\s/g, ""))) return 0 / 0;
			r *= 1;
		}
		return this.isType(r) || null === r ? r : parseFloat(r);
	});
};
/** @line 1611 */
(value, _raw) => {
	if (!this.spec.coerce) return value;
	let parsed = value;
	if (typeof parsed === "string") {
		parsed = parsed.replace(/\s/g, "");
		if (parsed === "") return NaN;
		parsed = +parsed;
	}
	if (this.isType(parsed) || parsed === null) return parsed;
	return parseFloat(parsed);
};
/** @line 1611 */
(e, t) => {
	if (!this.spec.coerce) return e;
	let r = e;
	if (typeof r == "string") {
		if (((r = r.replace(/\s/g, "")), r === "")) return NaN;
		r = +r;
	}
	return this.isType(r) || r === null ? r : parseFloat(r);
};
/** @line 1611 */
(e, t) => {
	if (!this.spec.coerce) return e;
	let r = e;
	if ("string" == typeof r) {
		if ("" === (r = r.replace(/\s/g, ""))) return 0 / 0;
		r *= 1;
	}
	return this.isType(r) || null === r ? r : parseFloat(r);
};
/** @line 1628 */
({
	method(min, message = number.min) {
		return this.test({
			message,
			name: "min",
			exclusive: true,
			params: {
				min,
			},
			skipAbsent: true,
			test(value) {
				return value >= this.resolve(min);
			},
		});
	},
});
/** @line 1628 */
({
	method(e, t = O.min) {
		return this.test({
			message: t,
			name: "min",
			exclusive: !0,
			params: { min: e },
			skipAbsent: !0,
			test(r) {
				return r >= this.resolve(e);
			},
		});
	},
});
/** @line 1642 */
({
	method(max, message = number.max) {
		return this.test({
			message,
			name: "max",
			exclusive: true,
			params: {
				max,
			},
			skipAbsent: true,
			test(value) {
				return value <= this.resolve(max);
			},
		});
	},
});
/** @line 1642 */
({
	method(e, t = O.max) {
		return this.test({
			message: t,
			name: "max",
			exclusive: !0,
			params: { max: e },
			skipAbsent: !0,
			test(r) {
				return r <= this.resolve(e);
			},
		});
	},
});
/** @line 1656 */
({
	method(less, message = number.lessThan) {
		return this.test({
			message,
			name: "max",
			exclusive: true,
			params: {
				less,
			},
			skipAbsent: true,
			test(value) {
				return value < this.resolve(less);
			},
		});
	},
});
/** @line 1656 */
({
	method(e, t = O.lessThan) {
		return this.test({
			message: t,
			name: "max",
			exclusive: !0,
			params: { less: e },
			skipAbsent: !0,
			test(r) {
				return r < this.resolve(e);
			},
		});
	},
});
/** @line 1670 */
({
	method(more, message = number.moreThan) {
		return this.test({
			message,
			name: "min",
			exclusive: true,
			params: {
				more,
			},
			skipAbsent: true,
			test(value) {
				return value > this.resolve(more);
			},
		});
	},
});
/** @line 1670 */
({
	method(e, t = O.moreThan) {
		return this.test({
			message: t,
			name: "min",
			exclusive: !0,
			params: { more: e },
			skipAbsent: !0,
			test(r) {
				return r > this.resolve(e);
			},
		});
	},
});
/** @line 1701 */
({
	method(method) {
		var _method;
		let avail = ["ceil", "floor", "round", "trunc"];
		method = ((_method = method) == null ? void 0 : _method.toLowerCase()) || "round";
		if (method === "trunc") return this.truncate();
		if (avail.indexOf(method.toLowerCase()) === -1)
			throw new TypeError("Only valid options for round() are: " + avail.join(", "));
		return this.transform((value) => (!isAbsent(value) ? Math[method](value) : value));
	},
});
/** @line 1701 */
({
	method(e) {
		var t;
		let r = ["ceil", "floor", "round", "trunc"];
		if (((e = ((t = e) == null ? void 0 : t.toLowerCase()) || "round"), e === "trunc"))
			return this.truncate();
		if (r.indexOf(e.toLowerCase()) === -1)
			throw new TypeError("Only valid options for round() are: " + r.join(", "));
		return this.transform((s) => (w(s) ? s : Math[e](s)));
	},
});
/** @line 1724 */
(class extends Object {
	constructor() {
		super({
			type: "date",
			check(v) {
				return isDate(v) && !isNaN(v.getTime());
			},
		});
		this.withMutation(() => {
			this.transform((value, _raw) => {
				if (!this.spec.coerce || this.isType(value) || value === null) return value;
				value = parseIsoDate(value);
				return !isNaN(value) ? new Date(value) : _DateSchema.INVALID_DATE;
			});
		});
	}
});
/** @line 1724 */
(class extends Object {
	constructor() {
		(super({
			type: "date",
			check(e) {
				return Wt(e) && !isNaN(e.getTime());
			},
		}),
			this.withMutation(() => {
				this.transform((e, t) =>
					!this.spec.coerce || this.isType(e) || e === null
						? e
						: ((e = Lt(e)), isNaN(e) ? n.INVALID_DATE : new Date(e)),
				);
			}));
	}
});
/** @line 1731 */
() => {
	this.transform((value, _raw) => {
		if (!this.spec.coerce || this.isType(value) || value === null) return value;
		value = parseIsoDate(value);
		return !isNaN(value) ? new Date(value) : _DateSchema.INVALID_DATE;
	});
};
/** @line 1731 */
() => {
	this.transform((e, t) =>
		!this.spec.coerce || this.isType(e) || e === null
			? e
			: ((e = Lt(e)), isNaN(e) ? n.INVALID_DATE : new Date(e)),
	);
};
/** @line 1731 */
() => {
	this.transform((t, r) =>
		!this.spec.coerce || this.isType(t) || null === t
			? t
			: isNaN(
						(t = (function (e) {
							let t = ei(e);
							if (!t) return Date.parse ? Date.parse(e) : 0 / 0;
							if (void 0 === t.z && void 0 === t.plusMinus)
								return new Date(
									t.year,
									t.month,
									t.day,
									t.hour,
									t.minute,
									t.second,
									t.millisecond,
								).valueOf();
							let r = 0;
							return (
								"Z" !== t.z &&
									void 0 !== t.plusMinus &&
									((r = 60 * t.hourOffset + t.minuteOffset), "+" === t.plusMinus && (r = 0 - r)),
								Date.UTC(t.year, t.month, t.day, t.hour, t.minute + r, t.second, t.millisecond)
							);
						})(t)),
				  )
				? e.INVALID_DATE
				: new Date(t),
	);
};
/** @line 1732 */
(value, _raw) => {
	if (!this.spec.coerce || this.isType(value) || value === null) return value;
	value = parseIsoDate(value);
	return !isNaN(value) ? new Date(value) : _DateSchema.INVALID_DATE;
};
/** @line 1732 */
(e, t) =>
	!this.spec.coerce || this.isType(e) || e === null
		? e
		: ((e = Lt(e)), isNaN(e) ? n.INVALID_DATE : new Date(e));
/** @line 1743 */
({
	method(ref, name) {
		let param;
		if (!Reference.isRef(ref)) {
			let cast = this.cast(ref);
			if (!this._typeCheck(cast))
				throw new TypeError(
					`\`${name}\` must be a Date or a value that can be \`cast()\` to a Date`,
				);
			param = cast;
		} else {
			param = ref;
		}
		return param;
	},
});
/** @line 1743 */
({
	method(e, t) {
		let r;
		if (T.isRef(e)) r = e;
		else {
			let s = this.cast(e);
			if (!this._typeCheck(s))
				throw new TypeError(`\`${t}\` must be a Date or a value that can be \`cast()\` to a Date`);
			r = s;
		}
		return r;
	},
});
/** @line 1743 */
({
	method(e, t) {
		let r;
		if (Z.isRef(e)) r = e;
		else {
			let s = this.cast(e);
			if (!this._typeCheck(s))
				throw TypeError(`\`${t}\` must be a Date or a value that can be \`cast()\` to a Date`);
			r = s;
		}
		return r;
	},
});
/** @line 1754 */
({
	method(min, message = date.min) {
		let limit = this.prepareParam(min, "min");
		return this.test({
			message,
			name: "min",
			exclusive: true,
			params: {
				min,
			},
			skipAbsent: true,
			test(value) {
				return value >= this.resolve(limit);
			},
		});
	},
});
/** @line 1754 */
({
	method(e, t = de.min) {
		let r = this.prepareParam(e, "min");
		return this.test({
			message: t,
			name: "min",
			exclusive: !0,
			params: { min: e },
			skipAbsent: !0,
			test(s) {
				return s >= this.resolve(r);
			},
		});
	},
});
/** @line 1769 */
({
	method(max, message = date.max) {
		let limit = this.prepareParam(max, "max");
		return this.test({
			message,
			name: "max",
			exclusive: true,
			params: {
				max,
			},
			skipAbsent: true,
			test(value) {
				return value <= this.resolve(limit);
			},
		});
	},
});
/** @line 1769 */
({
	method(e, t = de.max) {
		let r = this.prepareParam(e, "max");
		return this.test({
			message: t,
			name: "max",
			exclusive: !0,
			params: { max: e },
			skipAbsent: !0,
			test(s) {
				return s <= this.resolve(r);
			},
		});
	},
});
/** @line 1790 */
(function sortFields(fields, excludedEdges = []) {
	let edges = [];
	let nodes = /* @__PURE__ */ new Set();
	let excludes = new Set(excludedEdges.map(([a, b]) => `${a}-${b}`));
	function addNode(depPath, key) {
		let node = (0, import_property_expr.split)(depPath)[0];
		nodes.add(node);
		if (!excludes.has(`${key}-${node}`)) edges.push([key, node]);
	}
	for (const key of Object.keys(fields)) {
		let value = fields[key];
		nodes.add(key);
		if (Reference.isRef(value) && value.isSibling) addNode(value.path, key);
		else if (isSchema(value) && "deps" in value) value.deps.forEach((path) => addNode(path, key));
	}
	return import_toposort.default.array(Array.from(nodes), edges).reverse();
});
/** @line 1794 */
(function addNode(depPath, key) {
	let node = (0, import_property_expr.split)(depPath)[0];
	nodes.add(node);
	if (!excludes.has(`${key}-${node}`)) edges.push([key, node]);
});
/** @line 1794 */
(function i(u, a) {
	let l = (0, v.split)(u)[0];
	(r.add(l), s.has(`${a}-${l}`) || t.push([a, l]));
});
/** @line 1807 */
(function findIndex(arr, err) {
	let idx = Infinity;
	arr.some((key, ii) => {
		var _err$path;
		if ((_err$path = err.path) != null && _err$path.includes(key)) {
			idx = ii;
			return true;
		}
	});
	return idx;
});
/** @line 1807 */
(function Ie(n, e) {
	let t = 1 / 0;
	return (
		n.some((r, s) => {
			var i;
			if ((i = e.path) != null && i.includes(r)) return ((t = s), !0);
		}),
		t
	);
});
/** @line 1807 */
(function ex(e, t) {
	let r = 1 / 0;
	return (
		e.some((e, s) => {
			var n;
			if (null != (n = t.path) && n.includes(e)) return ((r = s), !0);
		}),
		r
	);
});
/** @line 1824 */
(value, _, schema) => {
	if (typeof value !== "string") {
		return value;
	}
	let parsed = value;
	try {
		parsed = JSON.parse(value);
	} catch (err) {}
	return schema.isType(parsed) ? parsed : value;
};
/** @line 1824 */
(n, e, t) => {
	if (typeof n != "string") return n;
	let r = n;
	try {
		r = JSON.parse(n);
	} catch {}
	return t.isType(r) ? r : n;
};
/** @line 1824 */
(e, t, r) => {
	if ("string" != typeof e) return e;
	let s = e;
	try {
		s = JSON.parse(e);
	} catch (e) {}
	return r.isType(s) ? s : e;
};
/** @line 1838 */
(function deepPartial(schema) {
	if ("fields" in schema) {
		const partial = {};
		for (const [key, fieldSchema] of Object.entries(schema.fields)) {
			partial[key] = deepPartial(fieldSchema);
		}
		return schema.setFields(partial);
	}
	if (schema.type === "array") {
		const nextArray = schema.optional();
		if (nextArray.innerType) nextArray.innerType = deepPartial(nextArray.innerType);
		return nextArray;
	}
	if (schema.type === "tuple") {
		return schema.optional().clone({
			types: schema.spec.types.map(deepPartial),
		});
	}
	if ("optional" in schema) {
		return schema.optional();
	}
	return schema;
});
/** @line 1838 */
(function H(n) {
	if ("fields" in n) {
		let e = {};
		for (let [t, r] of Object.entries(n.fields)) e[t] = H(r);
		return n.setFields(e);
	}
	if (n.type === "array") {
		let e = n.optional();
		return (e.innerType && (e.innerType = H(e.innerType)), e);
	}
	return n.type === "tuple"
		? n.optional().clone({ types: n.spec.types.map(H) })
		: "optional" in n
			? n.optional()
			: n;
});
/** @line 1861 */
(obj, p) => {
	const path = [...(0, import_property_expr.normalizePath)(p)];
	if (path.length === 1) return path[0] in obj;
	let last = path.pop();
	let parent = (0, import_property_expr.getter)((0, import_property_expr.join)(path), true)(obj);
	return !!(parent && last in parent);
};
/** @line 1861 */
(n, e) => {
	let t = [...(0, v.normalizePath)(e)];
	if (t.length === 1) return t[0] in n;
	let r = t.pop(),
		s = (0, v.getter)((0, v.join)(t), !0)(n);
	return !!(s && r in s);
};
/** @line 1861 */
(e, t) => {
	let r = [...(0, y.normalizePath)(t)];
	if (1 === r.length) return r[0] in e;
	let s = r.pop(),
		n = (0, y.getter)((0, y.join)(r), !0)(e);
	return !!(n && s in n);
};
/** @line 1869 */
(function unknown(ctx, value) {
	let known = Object.keys(ctx.fields);
	return Object.keys(value).filter((key) => known.indexOf(key) === -1);
});
/** @line 1869 */
(function eT(e, t) {
	let r = Object.keys(e.fields);
	return Object.keys(t).filter((e) => -1 === r.indexOf(e));
});
/** @line 1878 */
(class extends Object {
	constructor(spec) {
		super({
			type: "object",
			check(value) {
				return isObject(value) || typeof value === "function";
			},
		});
		this.fields = /* @__PURE__ */ Object.create(null);
		this._sortErrors = defaultSort;
		this._nodes = [];
		this._excludedEdges = [];
		this.withMutation(() => {
			if (spec) {
				this.shape(spec);
			}
		});
	}
});
/** @line 1878 */
(class extends Object {
	constructor(e) {
		(super({
			type: "object",
			check(t) {
				return Ve(t) || typeof t == "function";
			},
		}),
			(this.fields = Object.create(null)),
			(this._sortErrors = rr),
			(this._nodes = []),
			(this._excludedEdges = []),
			this.withMutation(() => {
				e && this.shape(e);
			}));
	}
});
/** @line 1878 */
(class extends Object {
	constructor(e) {
		(super({ type: "object", check: (e) => eF(e) || "function" == typeof e }),
			(this.fields = Object.create(null)),
			(this._sortErrors = eO),
			(this._nodes = []),
			(this._excludedEdges = []),
			this.withMutation(() => {
				e && this.shape(e);
			}));
	}
});
/** @line 1895 */
({
	method(_value, options = {}) {
		var _options$stripUnknown;
		let value = super._cast(_value, options);
		if (value === void 0) return this.getDefault(options);
		if (!this._typeCheck(value)) return value;
		let fields = this.fields;
		let strip =
			(_options$stripUnknown = options.stripUnknown) != null
				? _options$stripUnknown
				: this.spec.noUnknown;
		let props = [].concat(
			this._nodes,
			Object.keys(value).filter((v) => !this._nodes.includes(v)),
		);
		let intermediateValue = {};
		let innerOptions = Object.assign({}, options, {
			parent: intermediateValue,
			__validating: options.__validating || false,
		});
		let isChanged = false;
		for (const prop of props) {
			let field = fields[prop];
			let exists = prop in value;
			let inputValue = value[prop];
			if (field) {
				let fieldValue;
				innerOptions.path = (options.path ? `${options.path}.` : "") + prop;
				field = field.resolve({
					value: inputValue,
					context: options.context,
					parent: intermediateValue,
				});
				let fieldSpec = field instanceof Schema ? field.spec : void 0;
				let strict = fieldSpec == null ? void 0 : fieldSpec.strict;
				if (fieldSpec != null && fieldSpec.strip) {
					isChanged = isChanged || prop in value;
					continue;
				}
				fieldValue =
					!options.__validating || !strict ? field.cast(inputValue, innerOptions) : inputValue;
				if (fieldValue !== void 0) {
					intermediateValue[prop] = fieldValue;
				}
			} else if (exists && !strip) {
				intermediateValue[prop] = inputValue;
			}
			if (exists !== prop in intermediateValue || intermediateValue[prop] !== inputValue) {
				isChanged = true;
			}
		}
		return isChanged ? intermediateValue : value;
	},
});
/** @line 1895 */
({
	method(e, t = {}) {
		var r;
		let s = super._cast(e, t);
		if (s === void 0) return this.getDefault(t);
		if (!this._typeCheck(s)) return s;
		let i = this.fields,
			u = (r = t.stripUnknown) != null ? r : this.spec.noUnknown,
			a = [].concat(
				this._nodes,
				Object.keys(s).filter((f) => !this._nodes.includes(f)),
			),
			l = {},
			o = Object.assign({}, t, { parent: l, __validating: t.__validating || !1 }),
			c = !1;
		for (let f of a) {
			let h = i[f],
				d = f in s,
				g = s[f];
			if (h) {
				let b;
				((o.path = (t.path ? `${t.path}.` : "") + f),
					(h = h.resolve({ value: g, context: t.context, parent: l })));
				let F = h instanceof m ? h.spec : void 0,
					L = F?.strict;
				if (F != null && F.strip) {
					c = c || f in s;
					continue;
				}
				((b = !t.__validating || !L ? h.cast(g, o) : g), b !== void 0 && (l[f] = b));
			} else d && !u && (l[f] = g);
			(d !== f in l || l[f] !== g) && (c = !0);
		}
		return c ? l : s;
	},
});
/** @line 1895 */
({
	method(e, t = {}) {
		var r;
		let s = super._cast(e, t);
		if (void 0 === s) return this.getDefault(t);
		if (!this._typeCheck(s)) return s;
		let n = this.fields,
			i = null != (r = t.stripUnknown) ? r : this.spec.noUnknown,
			a = [].concat(
				this._nodes,
				Object.keys(s).filter((e) => !this._nodes.includes(e)),
			),
			u = {},
			l = Object.assign({}, t, { parent: u, __validating: t.__validating || !1 }),
			o = !1;
		for (let e of a) {
			let r = n[e],
				a = e in s,
				c = s[e];
			if (r) {
				let n;
				l.path = (t.path ? `${t.path}.` : "") + e;
				let i =
						(r = r.resolve({ value: c, context: t.context, parent: u })) instanceof W
							? r.spec
							: void 0,
					a = null == i ? void 0 : i.strict;
				if (null != i && i.strip) {
					o = o || e in s;
					continue;
				}
				void 0 !== (n = t.__validating && a ? c : r.cast(c, l)) && (u[e] = n);
			} else a && !i && (u[e] = c);
			(a !== e in u || u[e] !== c) && (o = !0);
		}
		return o ? u : s;
	},
});
/** @line 1944 */
({
	method(_value, options = {}, panic, next) {
		let { from = [], originalValue = _value, recursive = this.spec.recursive } = options;
		options.from = [
			{
				schema: this,
				value: originalValue,
			},
			...from,
		];
		options.__validating = true;
		options.originalValue = originalValue;
		super._validate(_value, options, panic, (objectErrors, value) => {
			if (!recursive || !isObject(value)) {
				next(objectErrors, value);
				return;
			}
			originalValue = originalValue || value;
			let tests = [];
			for (let key of this._nodes) {
				let field = this.fields[key];
				if (!field || Reference.isRef(field)) {
					continue;
				}
				tests.push(
					field.asNestedTest({
						options,
						key,
						parent: value,
						parentPath: options.path,
						originalParent: originalValue,
					}),
				);
			}
			this.runTests(
				{
					tests,
					value,
					originalValue,
					options,
				},
				panic,
				(fieldErrors) => {
					next(fieldErrors.sort(this._sortErrors).concat(objectErrors), value);
				},
			);
		});
	},
});
/** @line 1944 */
({
	method(e, t = {}, r, s) {
		let { from: i = [], originalValue: u = e, recursive: a = this.spec.recursive } = t;
		((t.from = [{ schema: this, value: u }, ...i]),
			(t.__validating = !0),
			(t.originalValue = u),
			super._validate(e, t, r, (l, o) => {
				if (!a || !Ve(o)) {
					s(l, o);
					return;
				}
				u = u || o;
				let c = [];
				for (let f of this._nodes) {
					let h = this.fields[f];
					!h ||
						T.isRef(h) ||
						c.push(
							h.asNestedTest({
								options: t,
								key: f,
								parent: o,
								parentPath: t.path,
								originalParent: u,
							}),
						);
				}
				this.runTests({ tests: c, value: o, originalValue: u, options: t }, r, (f) => {
					s(f.sort(this._sortErrors).concat(l), o);
				});
			}));
	},
});
/** @line 1944 */
({
	method(e, t = {}, r, s) {
		let { from: n = [], originalValue: i = e, recursive: a = this.spec.recursive } = t;
		((t.from = [{ schema: this, value: i }, ...n]),
			(t.__validating = !0),
			(t.originalValue = i),
			super._validate(e, t, r, (e, n) => {
				if (!a || !eF(n)) return void s(e, n);
				i = i || n;
				let u = [];
				for (let e of this._nodes) {
					let r = this.fields[e];
					!r ||
						Z.isRef(r) ||
						u.push(
							r.asNestedTest({
								options: t,
								key: e,
								parent: n,
								parentPath: t.path,
								originalParent: i,
							}),
						);
				}
				this.runTests({ tests: u, value: n, originalValue: i, options: t }, r, (t) => {
					s(t.sort(this._sortErrors).concat(e), n);
				});
			}));
	},
});
/** @line 1958 */
(objectErrors, value) => {
	if (!recursive || !isObject(value)) {
		next(objectErrors, value);
		return;
	}
	originalValue = originalValue || value;
	let tests = [];
	for (let key of this._nodes) {
		let field = this.fields[key];
		if (!field || Reference.isRef(field)) {
			continue;
		}
		tests.push(
			field.asNestedTest({
				options,
				key,
				parent: value,
				parentPath: options.path,
				originalParent: originalValue,
			}),
		);
	}
	this.runTests(
		{
			tests,
			value,
			originalValue,
			options,
		},
		panic,
		(fieldErrors) => {
			next(fieldErrors.sort(this._sortErrors).concat(objectErrors), value);
		},
	);
};
/** @line 1958 */
(l, o) => {
	if (!a || !Ve(o)) {
		s(l, o);
		return;
	}
	u = u || o;
	let c = [];
	for (let f of this._nodes) {
		let h = this.fields[f];
		!h ||
			T.isRef(h) ||
			c.push(
				h.asNestedTest({ options: t, key: f, parent: o, parentPath: t.path, originalParent: u }),
			);
	}
	this.runTests({ tests: c, value: o, originalValue: u, options: t }, r, (f) => {
		s(f.sort(this._sortErrors).concat(l), o);
	});
};
/** @line 1958 */
(e, n) => {
	if (!a || !eF(n)) return void s(e, n);
	i = i || n;
	let u = [];
	for (let e of this._nodes) {
		let r = this.fields[e];
		!r ||
			Z.isRef(r) ||
			u.push(
				r.asNestedTest({ options: t, key: e, parent: n, parentPath: t.path, originalParent: i }),
			);
	}
	this.runTests({ tests: u, value: n, originalValue: i, options: t }, r, (t) => {
		s(t.sort(this._sortErrors).concat(e), n);
	});
};
/** @line 1988 */
({
	method(spec) {
		const next = super.clone(spec);
		next.fields = Object.assign({}, this.fields);
		next._nodes = this._nodes;
		next._excludedEdges = this._excludedEdges;
		next._sortErrors = this._sortErrors;
		return next;
	},
});
/** @line 1988 */
({
	method(e) {
		let t = super.clone(e);
		return (
			(t.fields = Object.assign({}, this.fields)),
			(t._nodes = this._nodes),
			(t._excludedEdges = this._excludedEdges),
			(t._sortErrors = this._sortErrors),
			t
		);
	},
});
/** @line 1996 */
({
	method(schema) {
		let next = super.concat(schema);
		let nextFields = next.fields;
		for (let [field, schemaOrRef] of Object.entries(this.fields)) {
			const target = nextFields[field];
			nextFields[field] = target === void 0 ? schemaOrRef : target;
		}
		return next.withMutation((s) =>
			// XXX: excludes here is wrong
			s.setFields(nextFields, [...this._excludedEdges, ...schema._excludedEdges]),
		);
	},
});
/** @line 1996 */
({
	method(e) {
		let t = super.concat(e),
			r = t.fields;
		for (let [s, i] of Object.entries(this.fields)) {
			let u = r[s];
			r[s] = u === void 0 ? i : u;
		}
		return t.withMutation((s) => s.setFields(r, [...this._excludedEdges, ...e._excludedEdges]));
	},
});
/** @line 1996 */
({
	method(e) {
		let t = super.concat(e),
			r = t.fields;
		for (let [e, t] of Object.entries(this.fields)) {
			let s = r[e];
			r[e] = void 0 === s ? t : s;
		}
		return t.withMutation((t) => t.setFields(r, [...this._excludedEdges, ...e._excludedEdges]));
	},
});
/** @line 2007 */
({
	method(options) {
		if ("default" in this.spec) {
			return super._getDefault(options);
		}
		if (!this._nodes.length) {
			return void 0;
		}
		let dft = {};
		this._nodes.forEach((key) => {
			var _innerOptions;
			const field = this.fields[key];
			let innerOptions = options;
			if ((_innerOptions = innerOptions) != null && _innerOptions.value) {
				innerOptions = Object.assign({}, innerOptions, {
					parent: innerOptions.value,
					value: innerOptions.value[key],
				});
			}
			dft[key] = field && "getDefault" in field ? field.getDefault(innerOptions) : void 0;
		});
		return dft;
	},
});
/** @line 2007 */
({
	method(e) {
		if ("default" in this.spec) return super._getDefault(e);
		if (!this._nodes.length) return;
		let t = {};
		return (
			this._nodes.forEach((r) => {
				var s;
				let i = this.fields[r],
					u = e;
				((s = u) != null &&
					s.value &&
					(u = Object.assign({}, u, { parent: u.value, value: u.value[r] })),
					(t[r] = i && "getDefault" in i ? i.getDefault(u) : void 0));
			}),
			t
		);
	},
});
/** @line 2007 */
({
	method(e) {
		if ("default" in this.spec) return super._getDefault(e);
		if (!this._nodes.length) return;
		let t = {};
		return (
			this._nodes.forEach((r) => {
				var s;
				let n = this.fields[r],
					i = e;
				(null != (s = i) &&
					s.value &&
					(i = Object.assign({}, i, { parent: i.value, value: i.value[r] })),
					(t[r] = n && "getDefault" in n ? n.getDefault(i) : void 0));
			}),
			t
		);
	},
});
/** @line 2017 */
(key) => {
	var _innerOptions;
	const field = this.fields[key];
	let innerOptions = options;
	if ((_innerOptions = innerOptions) != null && _innerOptions.value) {
		innerOptions = Object.assign({}, innerOptions, {
			parent: innerOptions.value,
			value: innerOptions.value[key],
		});
	}
	dft[key] = field && "getDefault" in field ? field.getDefault(innerOptions) : void 0;
};
/** @line 2017 */
(r) => {
	var s;
	let i = this.fields[r],
		u = e;
	((s = u) != null && s.value && (u = Object.assign({}, u, { parent: u.value, value: u.value[r] })),
		(t[r] = i && "getDefault" in i ? i.getDefault(u) : void 0));
};
/** @line 2017 */
(r) => {
	var s;
	let n = this.fields[r],
		i = e;
	(null != (s = i) && s.value && (i = Object.assign({}, i, { parent: i.value, value: i.value[r] })),
		(t[r] = n && "getDefault" in n ? n.getDefault(i) : void 0));
};
/** @line 2031 */
({
	method(shape, excludedEdges) {
		let next = this.clone();
		next.fields = shape;
		next._nodes = sortFields(shape, excludedEdges);
		next._sortErrors = sortByKeyOrder(Object.keys(shape));
		if (excludedEdges) next._excludedEdges = excludedEdges;
		return next;
	},
});
/** @line 2031 */
({
	method(e, t) {
		let r = this.clone();
		return (
			(r.fields = e),
			(r._nodes = er(e, t)),
			(r._sortErrors = et(Object.keys(e))),
			t && (r._excludedEdges = t),
			r
		);
	},
});
/** @line 2040 */
({
	method(additions, excludes = []) {
		return this.clone().withMutation((next) => {
			let edges = next._excludedEdges;
			if (excludes.length) {
				if (!Array.isArray(excludes[0])) excludes = [excludes];
				edges = [...next._excludedEdges, ...excludes];
			}
			return next.setFields(Object.assign(next.fields, additions), edges);
		});
	},
});
/** @line 2040 */
({
	method(e, t = []) {
		return this.clone().withMutation((r) => {
			let s = r._excludedEdges;
			return (
				t.length && (Array.isArray(t[0]) || (t = [t]), (s = [...r._excludedEdges, ...t])),
				r.setFields(Object.assign(r.fields, e), s)
			);
		});
	},
});
/** @line 2041 */
(next) => {
	let edges = next._excludedEdges;
	if (excludes.length) {
		if (!Array.isArray(excludes[0])) excludes = [excludes];
		edges = [...next._excludedEdges, ...excludes];
	}
	return next.setFields(Object.assign(next.fields, additions), edges);
};
/** @line 2041 */
(r) => {
	let s = r._excludedEdges;
	return (
		t.length && (Array.isArray(t[0]) || (t = [t]), (s = [...r._excludedEdges, ...t])),
		r.setFields(Object.assign(r.fields, e), s)
	);
};
/** @line 2052 */
({
	method() {
		const partial = {};
		for (const [key, schema] of Object.entries(this.fields)) {
			partial[key] =
				"optional" in schema && schema.optional instanceof Function ? schema.optional() : schema;
		}
		return this.setFields(partial);
	},
});
/** @line 2052 */
({
	method() {
		let e = {};
		for (let [t, r] of Object.entries(this.fields))
			e[t] = "optional" in r && r.optional instanceof Function ? r.optional() : r;
		return this.setFields(e);
	},
});
/** @line 2063 */
({
	method(keys) {
		const picked = {};
		for (const key of keys) {
			if (this.fields[key]) picked[key] = this.fields[key];
		}
		return this.setFields(
			picked,
			this._excludedEdges.filter(([a, b]) => keys.includes(a) && keys.includes(b)),
		);
	},
});
/** @line 2063 */
({
	method(e) {
		let t = {};
		for (let r of e) this.fields[r] && (t[r] = this.fields[r]);
		return this.setFields(
			t,
			this._excludedEdges.filter(([r, s]) => e.includes(r) && e.includes(s)),
		);
	},
});
/** @line 2070 */
({
	method(keys) {
		const remaining = [];
		for (const key of Object.keys(this.fields)) {
			if (keys.includes(key)) continue;
			remaining.push(key);
		}
		return this.pick(remaining);
	},
});
/** @line 2070 */
({
	method(e) {
		let t = [];
		for (let r of Object.keys(this.fields)) e.includes(r) || t.push(r);
		return this.pick(t);
	},
});
/** @line 2078 */
({
	method(from, to, alias) {
		let fromGetter = (0, import_property_expr.getter)(from, true);
		return this.transform((obj) => {
			if (!obj) return obj;
			let newObj = obj;
			if (deepHas(obj, from)) {
				newObj = Object.assign({}, obj);
				if (!alias) delete newObj[from];
				newObj[to] = fromGetter(obj);
			}
			return newObj;
		});
	},
});
/** @line 2078 */
({
	method(e, t, r) {
		let s = (0, v.getter)(e, !0);
		return this.transform((i) => {
			if (!i) return i;
			let u = i;
			return (tr(i, e) && ((u = Object.assign({}, i)), r || delete u[e], (u[t] = s(i))), u);
		});
	},
});
/** @line 2080 */
(obj) => {
	if (!obj) return obj;
	let newObj = obj;
	if (deepHas(obj, from)) {
		newObj = Object.assign({}, obj);
		if (!alias) delete newObj[from];
		newObj[to] = fromGetter(obj);
	}
	return newObj;
};
/** @line 2080 */
(i) => {
	if (!i) return i;
	let u = i;
	return (tr(i, e) && ((u = Object.assign({}, i)), r || delete u[e], (u[t] = s(i))), u);
};
/** @line 2080 */
(n) => {
	if (!n) return n;
	let i = n;
	return (
		((e, t) => {
			let r = [...(0, y.normalizePath)(t)];
			if (1 === r.length) return r[0] in e;
			let s = r.pop(),
				n = (0, y.getter)((0, y.join)(r), !0)(e);
			return !!(n && s in n);
		})(n, e) && ((i = Object.assign({}, n)), r || delete i[e], (i[t] = s(n))),
		i
	);
};
/** @line 2100 */
({
	method(message) {
		return this.test({
			name: "exact",
			exclusive: true,
			message: message || object.exact,
			test(value) {
				if (value == null) return true;
				const unknownKeys = unknown(this.schema, value);
				return (
					unknownKeys.length === 0 ||
					this.createError({
						params: {
							properties: unknownKeys.join(", "),
						},
					})
				);
			},
		});
	},
});
/** @line 2100 */
({
	method(e) {
		return this.test({
			name: "exact",
			exclusive: !0,
			message: e || X.exact,
			test(t) {
				if (t == null) return !0;
				let r = Me(this.schema, t);
				return r.length === 0 || this.createError({ params: { properties: r.join(", ") } });
			},
		});
	},
});
/** @line 2100 */
({
	method(e) {
		return this.test({
			name: "exact",
			exclusive: !0,
			message: e || V.exact,
			test(e) {
				if (null == e) return !0;
				let t = eT(this.schema, e);
				return 0 === t.length || this.createError({ params: { properties: t.join(", ") } });
			},
		});
	},
});
/** @line 2105 */
({
	method(value) {
		if (value == null) return true;
		const unknownKeys = unknown(this.schema, value);
		return (
			unknownKeys.length === 0 ||
			this.createError({
				params: {
					properties: unknownKeys.join(", "),
				},
			})
		);
	},
});
/** @line 2105 */
({
	method(t) {
		if (t == null) return !0;
		let r = Me(this.schema, t);
		return r.length === 0 || this.createError({ params: { properties: r.join(", ") } });
	},
});
/** @line 2105 */
({
	method(e) {
		if (null == e) return !0;
		let t = eT(this.schema, e);
		return 0 === t.length || this.createError({ params: { properties: t.join(", ") } });
	},
});
/** @line 2121 */
({
	method(noAllow = true, message = object.noUnknown) {
		if (typeof noAllow !== "boolean") {
			message = noAllow;
			noAllow = true;
		}
		let next = this.test({
			name: "noUnknown",
			exclusive: true,
			message,
			test(value) {
				if (value == null) return true;
				const unknownKeys = unknown(this.schema, value);
				return (
					!noAllow ||
					unknownKeys.length === 0 ||
					this.createError({
						params: {
							unknown: unknownKeys.join(", "),
						},
					})
				);
			},
		});
		next.spec.noUnknown = noAllow;
		return next;
	},
});
/** @line 2121 */
({
	method(e = !0, t = X.noUnknown) {
		typeof e != "boolean" && ((t = e), (e = !0));
		let r = this.test({
			name: "noUnknown",
			exclusive: !0,
			message: t,
			test(s) {
				if (s == null) return !0;
				let i = Me(this.schema, s);
				return !e || i.length === 0 || this.createError({ params: { unknown: i.join(", ") } });
			},
		});
		return ((r.spec.noUnknown = e), r);
	},
});
/** @line 2121 */
({
	method(e = !0, t = V.noUnknown) {
		"boolean" != typeof e && ((t = e), (e = !0));
		let r = this.test({
			name: "noUnknown",
			exclusive: !0,
			message: t,
			test(t) {
				if (null == t) return !0;
				let r = eT(this.schema, t);
				return !e || 0 === r.length || this.createError({ params: { unknown: r.join(", ") } });
			},
		});
		return ((r.spec.noUnknown = e), r);
	},
});
/** @line 2130 */
({
	method(value) {
		if (value == null) return true;
		const unknownKeys = unknown(this.schema, value);
		return (
			!noAllow ||
			unknownKeys.length === 0 ||
			this.createError({
				params: {
					unknown: unknownKeys.join(", "),
				},
			})
		);
	},
});
/** @line 2130 */
({
	method(s) {
		if (s == null) return !0;
		let i = Me(this.schema, s);
		return !e || i.length === 0 || this.createError({ params: { unknown: i.join(", ") } });
	},
});
/** @line 2130 */
({
	method(t) {
		if (null == t) return !0;
		let r = eT(this.schema, t);
		return !e || 0 === r.length || this.createError({ params: { unknown: r.join(", ") } });
	},
});
/** @line 2146 */
({
	method(fn) {
		return this.transform((obj) => {
			if (!obj) return obj;
			const result = {};
			for (const key of Object.keys(obj)) result[fn(key)] = obj[key];
			return result;
		});
	},
});
/** @line 2147 */
(obj) => {
	if (!obj) return obj;
	const result = {};
	for (const key of Object.keys(obj)) result[fn(key)] = obj[key];
	return result;
};
/** @line 2163 */
({
	method(options) {
		const next = (options ? this.resolve(options) : this).clone();
		const base = super.describe(options);
		base.fields = {};
		for (const [key, value] of Object.entries(next.fields)) {
			var _innerOptions2;
			let innerOptions = options;
			if ((_innerOptions2 = innerOptions) != null && _innerOptions2.value) {
				innerOptions = Object.assign({}, innerOptions, {
					parent: innerOptions.value,
					value: innerOptions.value[key],
				});
			}
			base.fields[key] = value.describe(innerOptions);
		}
		return base;
	},
});
/** @line 2163 */
({
	method(e) {
		let t = (e ? this.resolve(e) : this).clone(),
			r = super.describe(e);
		r.fields = {};
		for (let [i, u] of Object.entries(t.fields)) {
			var s;
			let a = e;
			((s = a) != null &&
				s.value &&
				(a = Object.assign({}, a, { parent: a.value, value: a.value[i] })),
				(r.fields[i] = u.describe(a)));
		}
		return r;
	},
});
/** @line 2163 */
({
	method(e) {
		let t = (e ? this.resolve(e) : this).clone(),
			r = super.describe(e);
		for (let [n, i] of ((r.fields = {}), Object.entries(t.fields))) {
			var s;
			let t = e;
			(null != (s = t) &&
				s.value &&
				(t = Object.assign({}, t, { parent: t.value, value: t.value[n] })),
				(r.fields[n] = i.describe(t)));
		}
		return r;
	},
});
/** @line 2187 */
(class extends Object {
	constructor(type) {
		super({
			type: "array",
			spec: {
				types: type,
			},
			check(v) {
				return Array.isArray(v);
			},
		});
		this.innerType = void 0;
		this.innerType = type;
	}
});
/** @line 2187 */
(class extends Object {
	constructor(e) {
		(super({
			type: "array",
			spec: { types: e },
			check(t) {
				return Array.isArray(t);
			},
		}),
			(this.innerType = void 0),
			(this.innerType = e));
	}
});
/** @line 2187 */
(class extends Object {
	constructor(e) {
		(super({ type: "array", spec: { types: e }, check: (e) => Array.isArray(e) }),
			(this.innerType = void 0),
			(this.innerType = e));
	}
});
/** @line 2202 */
({
	method(_value, _opts) {
		const value = super._cast(_value, _opts);
		if (!this._typeCheck(value) || !this.innerType) {
			return value;
		}
		let isChanged = false;
		const castArray = value.map((v, idx) => {
			const castElement = this.innerType.cast(
				v,
				Object.assign({}, _opts, {
					path: `${_opts.path || ""}[${idx}]`,
					parent: value,
					originalValue: v,
					value: v,
					index: idx,
				}),
			);
			if (castElement !== v) {
				isChanged = true;
			}
			return castElement;
		});
		return isChanged ? castArray : value;
	},
});
/** @line 2202 */
({
	method(e, t) {
		let r = super._cast(e, t);
		if (!this._typeCheck(r) || !this.innerType) return r;
		let s = !1,
			i = r.map((u, a) => {
				let l = this.innerType.cast(
					u,
					Object.assign({}, t, {
						path: `${t.path || ""}[${a}]`,
						parent: r,
						originalValue: u,
						value: u,
						index: a,
					}),
				);
				return (l !== u && (s = !0), l);
			});
		return s ? i : r;
	},
});
/** @line 2210 */
(v, idx) => {
	const castElement = this.innerType.cast(
		v,
		Object.assign({}, _opts, {
			path: `${_opts.path || ""}[${idx}]`,
			parent: value,
			originalValue: v,
			value: v,
			index: idx,
		}),
	);
	if (castElement !== v) {
		isChanged = true;
	}
	return castElement;
};
/** @line 2210 */
(u, a) => {
	let l = this.innerType.cast(
		u,
		Object.assign({}, t, {
			path: `${t.path || ""}[${a}]`,
			parent: r,
			originalValue: u,
			value: u,
			index: a,
		}),
	);
	return (l !== u && (s = !0), l);
};
/** @line 2225 */
({
	method(_value, options = {}, panic, next) {
		var _options$recursive;
		let innerType = this.innerType;
		let recursive =
			(_options$recursive = options.recursive) != null ? _options$recursive : this.spec.recursive;
		options.originalValue != null ? options.originalValue : _value;
		super._validate(_value, options, panic, (arrayErrors, value) => {
			var _options$originalValu2;
			if (!recursive || !innerType || !this._typeCheck(value)) {
				next(arrayErrors, value);
				return;
			}
			let tests = new Array(value.length);
			for (let index = 0; index < value.length; index++) {
				var _options$originalValu;
				tests[index] = innerType.asNestedTest({
					options,
					index,
					parent: value,
					parentPath: options.path,
					originalParent:
						(_options$originalValu = options.originalValue) != null
							? _options$originalValu
							: _value,
				});
			}
			this.runTests(
				{
					value,
					tests,
					originalValue:
						(_options$originalValu2 = options.originalValue) != null
							? _options$originalValu2
							: _value,
					options,
				},
				panic,
				(innerTypeErrors) => next(innerTypeErrors.concat(arrayErrors), value),
			);
		});
	},
});
/** @line 2225 */
({
	method(e, t = {}, r, s) {
		var i;
		let u = this.innerType,
			a = (i = t.recursive) != null ? i : this.spec.recursive;
		(t.originalValue != null && t.originalValue,
			super._validate(e, t, r, (l, o) => {
				var c;
				if (!a || !u || !this._typeCheck(o)) {
					s(l, o);
					return;
				}
				let f = new Array(o.length);
				for (let d = 0; d < o.length; d++) {
					var h;
					f[d] = u.asNestedTest({
						options: t,
						index: d,
						parent: o,
						parentPath: t.path,
						originalParent: (h = t.originalValue) != null ? h : e,
					});
				}
				this.runTests(
					{ value: o, tests: f, originalValue: (c = t.originalValue) != null ? c : e, options: t },
					r,
					(d) => s(d.concat(l), o),
				);
			}));
	},
});
/** @line 2225 */
({
	method(e, t = {}, r, s) {
		var n;
		let i = this.innerType,
			a = null != (n = t.recursive) ? n : this.spec.recursive;
		(null != t.originalValue && t.originalValue,
			super._validate(e, t, r, (n, u) => {
				var l, o;
				if (!a || !i || !this._typeCheck(u)) return void s(n, u);
				let c = Array(u.length);
				for (let r = 0; r < u.length; r++)
					c[r] = i.asNestedTest({
						options: t,
						index: r,
						parent: u,
						parentPath: t.path,
						originalParent: null != (o = t.originalValue) ? o : e,
					});
				this.runTests(
					{ value: u, tests: c, originalValue: null != (l = t.originalValue) ? l : e, options: t },
					r,
					(e) => s(e.concat(n), u),
				);
			}));
	},
});
/** @line 2233 */
(arrayErrors, value) => {
	var _options$originalValu2;
	if (!recursive || !innerType || !this._typeCheck(value)) {
		next(arrayErrors, value);
		return;
	}
	let tests = new Array(value.length);
	for (let index = 0; index < value.length; index++) {
		var _options$originalValu;
		tests[index] = innerType.asNestedTest({
			options,
			index,
			parent: value,
			parentPath: options.path,
			originalParent:
				(_options$originalValu = options.originalValue) != null ? _options$originalValu : _value,
		});
	}
	this.runTests(
		{
			value,
			tests,
			originalValue:
				(_options$originalValu2 = options.originalValue) != null ? _options$originalValu2 : _value,
			options,
		},
		panic,
		(innerTypeErrors) => next(innerTypeErrors.concat(arrayErrors), value),
	);
};
/** @line 2233 */
(n, u) => {
	var l, o;
	if (!a || !i || !this._typeCheck(u)) return void s(n, u);
	let c = Array(u.length);
	for (let r = 0; r < u.length; r++)
		c[r] = i.asNestedTest({
			options: t,
			index: r,
			parent: u,
			parentPath: t.path,
			originalParent: null != (o = t.originalValue) ? o : e,
		});
	this.runTests(
		{ value: u, tests: c, originalValue: null != (l = t.originalValue) ? l : e, options: t },
		r,
		(e) => s(e.concat(n), u),
	);
};
/** @line 2271 */
({
	method(schema) {
		let next = super.concat(schema);
		next.innerType = this.innerType;
		if (schema.innerType)
			next.innerType = next.innerType
				? // @ts-expect-error Lazy doesn't have concat and will break
					next.innerType.concat(schema.innerType)
				: schema.innerType;
		return next;
	},
});
/** @line 2271 */
({
	method(e) {
		let t = super.concat(e);
		return (
			(t.innerType = this.innerType),
			e.innerType && (t.innerType = t.innerType ? t.innerType.concat(e.innerType) : e.innerType),
			t
		);
	},
});
/** @line 2283 */
({
	method(schema) {
		let next = this.clone();
		if (!isSchema(schema))
			throw new TypeError(
				"`array.of()` sub-schema must be a valid yup schema not: " + printValue(schema),
			);
		next.innerType = schema;
		next.spec = Object.assign({}, next.spec, {
			types: schema,
		});
		return next;
	},
});
/** @line 2283 */
({
	method(e) {
		let t = this.clone();
		if (!A(e))
			throw new TypeError("`array.of()` sub-schema must be a valid yup schema not: " + $(e));
		return ((t.innerType = e), (t.spec = Object.assign({}, t.spec, { types: e })), t);
	},
});
/** @line 2283 */
({
	method(e) {
		let t = this.clone();
		if (!U(e)) throw TypeError("`array.of()` sub-schema must be a valid yup schema not: " + $(e));
		return ((t.innerType = e), (t.spec = Object.assign({}, t.spec, { types: e })), t);
	},
});
/** @line 2309 */
({
	method(min, message) {
		message = message || array.min;
		return this.test({
			message,
			name: "min",
			exclusive: true,
			params: {
				min,
			},
			skipAbsent: true,
			// FIXME(ts): Array<typeof T>
			test(value) {
				return value.length >= this.resolve(min);
			},
		});
	},
});
/** @line 2309 */
({
	method(e, t) {
		return (
			(t = t || B.min),
			this.test({
				message: t,
				name: "min",
				exclusive: !0,
				params: { min: e },
				skipAbsent: !0,
				test(r) {
					return r.length >= this.resolve(e);
				},
			})
		);
	},
});
/** @line 2325 */
({
	method(max, message) {
		message = message || array.max;
		return this.test({
			message,
			name: "max",
			exclusive: true,
			params: {
				max,
			},
			skipAbsent: true,
			test(value) {
				return value.length <= this.resolve(max);
			},
		});
	},
});
/** @line 2325 */
({
	method(e, t) {
		return (
			(t = t || B.max),
			this.test({
				message: t,
				name: "max",
				exclusive: !0,
				params: { max: e },
				skipAbsent: !0,
				test(r) {
					return r.length <= this.resolve(e);
				},
			})
		);
	},
});
/** @line 2340 */
({
	method() {
		return this.default(() => []).transform((val, original) => {
			if (this._typeCheck(val)) return val;
			return original == null ? [] : [].concat(original);
		});
	},
});
/** @line 2340 */
({
	method() {
		return this.default(() => []).transform((e, t) =>
			this._typeCheck(e) ? e : t == null ? [] : [].concat(t),
		);
	},
});
/** @line 2340 */
({
	method() {
		return this.default(() => []).transform((e, t) =>
			this._typeCheck(e) ? e : null == t ? [] : [].concat(t),
		);
	},
});
/** @line 2347 */
({
	method(rejector) {
		let reject = !rejector ? (v) => !!v : (v, i, a) => !rejector(v, i, a);
		return this.transform((values) => (values != null ? values.filter(reject) : values));
	},
});
/** @line 2347 */
({
	method(e) {
		let t = e ? (r, s, i) => !e(r, s, i) : (r) => !!r;
		return this.transform((r) => (r != null ? r.filter(t) : r));
	},
});
/** @line 2347 */
({
	method(e) {
		let t = e ? (t, r, s) => !e(t, r, s) : (e) => !!e;
		return this.transform((e) => (null != e ? e.filter(t) : e));
	},
});
/** @line 2351 */
({
	method(options) {
		const next = (options ? this.resolve(options) : this).clone();
		const base = super.describe(options);
		if (next.innerType) {
			var _innerOptions;
			let innerOptions = options;
			if ((_innerOptions = innerOptions) != null && _innerOptions.value) {
				innerOptions = Object.assign({}, innerOptions, {
					parent: innerOptions.value,
					value: innerOptions.value[0],
				});
			}
			base.innerType = next.innerType.describe(innerOptions);
		}
		return base;
	},
});
/** @line 2351 */
({
	method(e) {
		let t = (e ? this.resolve(e) : this).clone(),
			r = super.describe(e);
		if (t.innerType) {
			var s;
			let i = e;
			((s = i) != null &&
				s.value &&
				(i = Object.assign({}, i, { parent: i.value, value: i.value[0] })),
				(r.innerType = t.innerType.describe(i)));
		}
		return r;
	},
});
/** @line 2351 */
({
	method(e) {
		let t = (e ? this.resolve(e) : this).clone(),
			r = super.describe(e);
		if (t.innerType) {
			var s;
			let n = e;
			(null != (s = n) &&
				s.value &&
				(n = Object.assign({}, n, { parent: n.value, value: n.value[0] })),
				(r.innerType = t.innerType.describe(n)));
		}
		return r;
	},
});
/** @line 2375 */
(class extends Object {
	constructor(schemas) {
		super({
			type: "tuple",
			spec: {
				types: schemas,
			},
			check(v) {
				const types = this.spec.types;
				return Array.isArray(v) && v.length === types.length;
			},
		});
		this.withMutation(() => {
			this.typeError(tuple.notType);
		});
	}
});
/** @line 2375 */
(class extends Object {
	constructor(e) {
		(super({
			type: "tuple",
			spec: { types: e },
			check(t) {
				let r = this.spec.types;
				return Array.isArray(t) && t.length === r.length;
			},
		}),
			this.withMutation(() => {
				this.typeError(Ye.notType);
			}));
	}
});
/** @line 2390 */
({
	method(inputValue, options) {
		const { types } = this.spec;
		const value = super._cast(inputValue, options);
		if (!this._typeCheck(value)) {
			return value;
		}
		let isChanged = false;
		const castArray = types.map((type, idx) => {
			const castElement = type.cast(
				value[idx],
				Object.assign({}, options, {
					path: `${options.path || ""}[${idx}]`,
					parent: value,
					originalValue: value[idx],
					value: value[idx],
					index: idx,
				}),
			);
			if (castElement !== value[idx]) isChanged = true;
			return castElement;
		});
		return isChanged ? castArray : value;
	},
});
/** @line 2390 */
({
	method(e, t) {
		let { types: r } = this.spec,
			s = super._cast(e, t);
		if (!this._typeCheck(s)) return s;
		let i = !1,
			u = r.map((a, l) => {
				let o = a.cast(
					s[l],
					Object.assign({}, t, {
						path: `${t.path || ""}[${l}]`,
						parent: s,
						originalValue: s[l],
						value: s[l],
						index: l,
					}),
				);
				return (o !== s[l] && (i = !0), o);
			});
		return i ? u : s;
	},
});
/** @line 2399 */
(type, idx) => {
	const castElement = type.cast(
		value[idx],
		Object.assign({}, options, {
			path: `${options.path || ""}[${idx}]`,
			parent: value,
			originalValue: value[idx],
			value: value[idx],
			index: idx,
		}),
	);
	if (castElement !== value[idx]) isChanged = true;
	return castElement;
};
/** @line 2399 */
(a, l) => {
	let o = a.cast(
		s[l],
		Object.assign({}, t, {
			path: `${t.path || ""}[${l}]`,
			parent: s,
			originalValue: s[l],
			value: s[l],
			index: l,
		}),
	);
	return (o !== s[l] && (i = !0), o);
};
/** @line 2412 */
({
	method(_value, options = {}, panic, next) {
		let itemTypes = this.spec.types;
		super._validate(_value, options, panic, (tupleErrors, value) => {
			var _options$originalValu2;
			if (!this._typeCheck(value)) {
				next(tupleErrors, value);
				return;
			}
			let tests = [];
			for (let [index, itemSchema] of itemTypes.entries()) {
				var _options$originalValu;
				tests[index] = itemSchema.asNestedTest({
					options,
					index,
					parent: value,
					parentPath: options.path,
					originalParent:
						(_options$originalValu = options.originalValue) != null
							? _options$originalValu
							: _value,
				});
			}
			this.runTests(
				{
					value,
					tests,
					originalValue:
						(_options$originalValu2 = options.originalValue) != null
							? _options$originalValu2
							: _value,
					options,
				},
				panic,
				(innerTypeErrors) => next(innerTypeErrors.concat(tupleErrors), value),
			);
		});
	},
});
/** @line 2412 */
({
	method(e, t = {}, r, s) {
		let n = this.spec.types;
		super._validate(e, t, r, (i, a) => {
			var u, l;
			if (!this._typeCheck(a)) return void s(i, a);
			let o = [];
			for (let [r, s] of n.entries())
				o[r] = s.asNestedTest({
					options: t,
					index: r,
					parent: a,
					parentPath: t.path,
					originalParent: null != (l = t.originalValue) ? l : e,
				});
			this.runTests(
				{ value: a, tests: o, originalValue: null != (u = t.originalValue) ? u : e, options: t },
				r,
				(e) => s(e.concat(i), a),
			);
		});
	},
});
/** @line 2414 */
(tupleErrors, value) => {
	var _options$originalValu2;
	if (!this._typeCheck(value)) {
		next(tupleErrors, value);
		return;
	}
	let tests = [];
	for (let [index, itemSchema] of itemTypes.entries()) {
		var _options$originalValu;
		tests[index] = itemSchema.asNestedTest({
			options,
			index,
			parent: value,
			parentPath: options.path,
			originalParent:
				(_options$originalValu = options.originalValue) != null ? _options$originalValu : _value,
		});
	}
	this.runTests(
		{
			value,
			tests,
			originalValue:
				(_options$originalValu2 = options.originalValue) != null ? _options$originalValu2 : _value,
			options,
		},
		panic,
		(innerTypeErrors) => next(innerTypeErrors.concat(tupleErrors), value),
	);
};
/** @line 2414 */
(i, a) => {
	var u, l;
	if (!this._typeCheck(a)) return void s(i, a);
	let o = [];
	for (let [r, s] of n.entries())
		o[r] = s.asNestedTest({
			options: t,
			index: r,
			parent: a,
			parentPath: t.path,
			originalParent: null != (l = t.originalValue) ? l : e,
		});
	this.runTests(
		{ value: a, tests: o, originalValue: null != (u = t.originalValue) ? u : e, options: t },
		r,
		(e) => s(e.concat(i), a),
	);
};
/** @line 2440 */
({
	method(options) {
		const next = (options ? this.resolve(options) : this).clone();
		const base = super.describe(options);
		base.innerType = next.spec.types.map((schema, index) => {
			var _innerOptions;
			let innerOptions = options;
			if ((_innerOptions = innerOptions) != null && _innerOptions.value) {
				innerOptions = Object.assign({}, innerOptions, {
					parent: innerOptions.value,
					value: innerOptions.value[index],
				});
			}
			return schema.describe(innerOptions);
		});
		return base;
	},
});
/** @line 2440 */
({
	method(e) {
		let t = (e ? this.resolve(e) : this).clone(),
			r = super.describe(e);
		return (
			(r.innerType = t.spec.types.map((s, i) => {
				var u;
				let a = e;
				return (
					(u = a) != null &&
						u.value &&
						(a = Object.assign({}, a, { parent: a.value, value: a.value[i] })),
					s.describe(a)
				);
			})),
			r
		);
	},
});
/** @line 2440 */
({
	method(e) {
		let t = (e ? this.resolve(e) : this).clone(),
			r = super.describe(e);
		return (
			(r.innerType = t.spec.types.map((t, r) => {
				var s;
				let n = e;
				return (
					null != (s = n) &&
						s.value &&
						(n = Object.assign({}, n, { parent: n.value, value: n.value[r] })),
					t.describe(n)
				);
			})),
			r
		);
	},
});
/** @line 2443 */
(schema, index) => {
	var _innerOptions;
	let innerOptions = options;
	if ((_innerOptions = innerOptions) != null && _innerOptions.value) {
		innerOptions = Object.assign({}, innerOptions, {
			parent: innerOptions.value,
			value: innerOptions.value[index],
		});
	}
	return schema.describe(innerOptions);
};
/** @line 2443 */
(s, i) => {
	var u;
	let a = e;
	return (
		(u = a) != null &&
			u.value &&
			(a = Object.assign({}, a, { parent: a.value, value: a.value[i] })),
		s.describe(a)
	);
};
/** @line 2443 */
(t, r) => {
	var s;
	let n = e;
	return (
		null != (s = n) &&
			s.value &&
			(n = Object.assign({}, n, { parent: n.value, value: n.value[r] })),
		t.describe(n)
	);
};
/** @line 2471 */
({
	method(builder) {
		this.type = "lazy";
		this.__isYupSchema__ = true;
		this.spec = void 0;
		this._resolve = (value, options = {}) => {
			let schema = this.builder(value, options);
			if (!isSchema(schema)) throw new TypeError("lazy() functions must return a valid schema");
			if (this.spec.optional) schema = schema.optional();
			return schema.resolve(options);
		};
		this.builder = builder;
		this.spec = {
			meta: void 0,
			optional: false,
		};
	},
});
/** @line 2471 */
({
	method(e) {
		((this.type = "lazy"),
			(this.__isYupSchema__ = !0),
			(this.spec = void 0),
			(this._resolve = (t, r = {}) => {
				let s = this.builder(t, r);
				if (!A(s)) throw new TypeError("lazy() functions must return a valid schema");
				return (this.spec.optional && (s = s.optional()), s.resolve(r));
			}),
			(this.builder = e),
			(this.spec = { meta: void 0, optional: !1 }));
	},
});
/** @line 2471 */
({
	method(e) {
		((this.type = "lazy"),
			(this.__isYupSchema__ = !0),
			(this.spec = void 0),
			(this._resolve = (e, t = {}) => {
				let r = this.builder(e, t);
				if (!U(r)) throw TypeError("lazy() functions must return a valid schema");
				return (this.spec.optional && (r = r.optional()), r.resolve(t));
			}),
			(this.builder = e),
			(this.spec = { meta: void 0, optional: !1 }));
	},
});
/** @line 2475 */
(value, options = {}) => {
	let schema = this.builder(value, options);
	if (!isSchema(schema)) throw new TypeError("lazy() functions must return a valid schema");
	if (this.spec.optional) schema = schema.optional();
	return schema.resolve(options);
};
/** @line 2475 */
(t, r = {}) => {
	let s = this.builder(t, r);
	if (!A(s)) throw new TypeError("lazy() functions must return a valid schema");
	return (this.spec.optional && (s = s.optional()), s.resolve(r));
};
/** @line 2475 */
(e, t = {}) => {
	let r = this.builder(e, t);
	if (!U(r)) throw TypeError("lazy() functions must return a valid schema");
	return (this.spec.optional && (r = r.optional()), r.resolve(t));
};
/** @line 2507 */
({
	method(config) {
		let { key, index, parent, options } = config;
		let value = parent[index != null ? index : key];
		return this._resolve(
			value,
			Object.assign({}, options, {
				value,
				parent,
			}),
		).asNestedTest(config);
	},
});
/** @line 2507 */
({
	method(e) {
		let { key: t, index: r, parent: s, options: i } = e,
			u = s[r ?? t];
		return this._resolve(u, Object.assign({}, i, { value: u, parent: s })).asNestedTest(e);
	},
});
/** @line 2507 */
({
	method(e) {
		let { key: t, index: r, parent: s, options: n } = e,
			i = s[null != r ? r : t];
		return this._resolve(i, Object.assign({}, n, { value: i, parent: s })).asNestedTest(e);
	},
});
/** @line 2532 */
({
	method(value, options) {
		try {
			return this._resolve(value, options).isValid(value, options);
		} catch (err) {
			if (ValidationError.isError(err)) {
				return Promise.resolve(false);
			}
			throw err;
		}
	},
});
/** @line 2532 */
({
	method(e, t) {
		try {
			return this._resolve(e, t).isValid(e, t);
		} catch (r) {
			if (p.isError(r)) return Promise.resolve(!1);
			throw r;
		}
	},
});
/** @line 2558 */
({
	method() {
		const schema = this;
		const standard = {
			version: 1,
			vendor: "yup",
			async validate(value) {
				try {
					const result = await schema.validate(value, {
						abortEarly: false,
					});
					return {
						value: result,
					};
				} catch (err) {
					if (ValidationError.isError(err)) {
						return {
							issues: issuesFromValidationError(err),
						};
					}
					throw err;
				}
			},
		};
		return standard;
	},
});
/** @line 2558 */
({
	method() {
		let e = this;
		return {
			version: 1,
			vendor: "yup",
			async validate(r) {
				try {
					return { value: await e.validate(r, { abortEarly: !1 }) };
				} catch (s) {
					if (p.isError(s)) return { issues: be(s) };
					throw s;
				}
			},
		};
	},
});
/** @line 2563 */
({
	async method(value) {
		try {
			const result = await schema.validate(value, {
				abortEarly: false,
			});
			return {
				value: result,
			};
		} catch (err) {
			if (ValidationError.isError(err)) {
				return {
					issues: issuesFromValidationError(err),
				};
			}
			throw err;
		}
	},
});
/** @line 2563 */
({
	async method(r) {
		try {
			return { value: await e.validate(r, { abortEarly: !1 }) };
		} catch (s) {
			if (p.isError(s)) return { issues: be(s) };
			throw s;
		}
	},
});
/** @line 2585 */
(function setLocale(custom) {
	Object.keys(custom).forEach((type) => {
		Object.keys(custom[type]).forEach((method) => {
			locale[type][method] = custom[type][method];
		});
	});
});
/** @line 2586 */
(type) => {
	Object.keys(custom[type]).forEach((method) => {
		locale[type][method] = custom[type][method];
	});
};
/** @line 2595 */
(function addMethod(schemaType, name, fn) {
	if (!schemaType || !isSchema(schemaType.prototype))
		throw new TypeError("You must provide a yup schema constructor function");
	if (typeof name !== "string") throw new TypeError("A Method name must be provided");
	if (typeof fn !== "function") throw new TypeError("Method function must be provided");
	schemaType.prototype[name] = fn;
});
/** @line 2595 */
(function ir(n, e, t) {
	if (!n || !A(n.prototype))
		throw new TypeError("You must provide a yup schema constructor function");
	if (typeof e != "string") throw new TypeError("A Method name must be provided");
	if (typeof t != "function") throw new TypeError("Method function must be provided");
	n.prototype[e] = t;
});
/** @line 2595 */
(function eV(e, t, r) {
	if (!e || !U(e.prototype)) throw TypeError("You must provide a yup schema constructor function");
	if ("string" != typeof t) throw TypeError("A Method name must be provided");
	if ("function" != typeof r) throw TypeError("Method function must be provided");
	e.prototype[t] = r;
});
