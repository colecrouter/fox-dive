// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/ajv.js
 * @license MIT
 */
/** @line 11 */
({
	method() {
		super._addVocabularies();
		draft7_1.default.forEach((v) => this.addVocabulary(v));
		if (this.opts.discriminator) this.addKeyword(discriminator_1.default);
	},
});
/** @line 11 */
({
	method() {
		(super._addVocabularies(),
			Lf.default.forEach((e) => this.addVocabulary(e)),
			this.opts.discriminator && this.addKeyword(Gf.default));
	},
});
/** @line 17 */
({
	method() {
		super._addDefaultMetaSchema();
		if (!this.opts.meta) return;
		const metaSchema = this.opts.$data
			? this.$dataMetaSchema(draft7MetaSchema, META_SUPPORT_DATA)
			: draft7MetaSchema;
		this.addMetaSchema(metaSchema, META_SCHEMA_ID, false);
		this.refs["http://json-schema.org/schema"] = META_SCHEMA_ID;
	},
});
/** @line 17 */
({
	method() {
		if ((super._addDefaultMetaSchema(), !this.opts.meta)) return;
		let e = this.opts.$data ? this.$dataMetaSchema(Gi, Jf) : Gi;
		(this.addMetaSchema(e, ir, !1), (this.refs["http://json-schema.org/schema"] = ir));
	},
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/codegen/code.js
 * @license MIT
 */
/** @line 35 */
({
	method() {
		if (this._items.length > 1) return false;
		const item = this._items[0];
		return item === "" || item === '""';
	},
});
/** @line 35 */
({
	method() {
		if (this._items.length > 1) return !1;
		let e = this._items[0];
		return e === "" || e === '""';
	},
});
/** @line 35 */
({
	method() {
		if (this._items.length > 1) return !1;
		let e = this._items[0];
		return "" === e || '""' === e;
	},
});
/** @line 41 */
({
	method() {
		var _a;
		return (_a = this._str) !== null && _a !== void 0
			? _a
			: (this._str = this._items.reduce((s, c) => `${s}${c}`, ""));
	},
});
/** @line 41 */
({
	method() {
		var e;
		return null != (e = this._str) ? e : (this._str = this._items.reduce((e, t) => `${e}${t}`, ""));
	},
});
/** @line 45 */
({
	method() {
		var _a;
		return (_a = this._names) !== null && _a !== void 0
			? _a
			: (this._names = this._items.reduce((names, c) => {
					if (c instanceof Name) names[c.str] = (names[c.str] || 0) + 1;
					return names;
				}, {}));
	},
});
/** @line 45 */
({
	method() {
		var e;
		return (e = this._names) !== null && e !== void 0
			? e
			: (this._names = this._items.reduce(
					(r, s) => (s instanceof we && (r[s.str] = (r[s.str] || 0) + 1), r),
					{},
				));
	},
});
/** @line 45 */
({
	method() {
		var e;
		return null != (e = this._names)
			? e
			: (this._names = this._items.reduce(
					(e, t) => (t instanceof r && (e[t.str] = (e[t.str] || 0) + 1), e),
					{},
				));
	},
});
/** @line 56 */
(function _(strs, ...args) {
	const code = [strs[0]];
	let i = 0;
	while (i < args.length) {
		addCodeArg(code, args[i]);
		code.push(strs[++i]);
	}
	return new _Code(code);
});
/** @line 56 */
(function sn(t, ...e) {
	let r = [t[0]],
		s = 0;
	for (; s < e.length;) (dr(r, e[s]), r.push(t[++s]));
	return new Z(r);
});
/** @line 67 */
(function str(strs, ...args) {
	const expr = [safeStringify(strs[0])];
	let i = 0;
	while (i < args.length) {
		expr.push(plus);
		addCodeArg(expr, args[i]);
		expr.push(plus, safeStringify(strs[++i]));
	}
	optimize(expr);
	return new _Code(expr);
});
/** @line 67 */
(function nn(t, ...e) {
	let r = [Qe(t[0])],
		s = 0;
	for (; s < e.length;) (r.push(lr), dr(r, e[s]), r.push(lr, Qe(t[++s])));
	return (ra(r), new Z(r));
});
/** @line 67 */
(function i(e, ...t) {
	let a = [l(e[0])],
		d = 0;
	for (; d < t.length;) (a.push(o), n(a, t[d]), a.push(o, l(e[++d])));
	return (
		(function (e) {
			let t = 1;
			for (; t < e.length - 1;) {
				if (e[t] === o) {
					var s, a;
					let o =
						((s = e[t - 1]),
						'""' === (a = e[t + 1])
							? s
							: '""' === s
								? a
								: "string" == typeof s
									? a instanceof r || '"' !== s[s.length - 1]
										? void 0
										: "string" != typeof a
											? `${s.slice(0, -1)}${a}"`
											: '"' === a[0]
												? s.slice(0, -1) + a.slice(1)
												: void 0
									: "string" != typeof a || '"' !== a[0] || s instanceof r
										? void 0
										: `"${s}${a.slice(1)}`);
					if (void 0 !== o) {
						e.splice(t - 1, 3, o);
						continue;
					}
					e[t++] = "+";
				}
				t++;
			}
		})(a),
		new s(a)
	);
});
/** @line 79 */
(function addCodeArg(code, arg) {
	if (arg instanceof _Code) code.push(...arg._items);
	else if (arg instanceof Name) code.push(arg);
	else code.push(interpolate(arg));
});
/** @line 79 */
(function dr(t, e) {
	e instanceof Z ? t.push(...e._items) : e instanceof we ? t.push(e) : t.push(oa(e));
});
/** @line 79 */
(function n(e, t) {
	var a;
	t instanceof s
		? e.push(...t._items)
		: t instanceof r
			? e.push(t)
			: e.push(
					"number" == typeof (a = t) || "boolean" == typeof a || null === a
						? a
						: l(Array.isArray(a) ? a.join(",") : a),
				);
});
/** @line 88 */
(function optimize(expr) {
	let i = 1;
	while (i < expr.length - 1) {
		if (expr[i] === plus) {
			const res = mergeExprItems(expr[i - 1], expr[i + 1]);
			if (res !== void 0) {
				expr.splice(i - 1, 3, res);
				continue;
			}
			expr[i++] = "+";
		}
		i++;
	}
});
/** @line 88 */
(function ra(t) {
	let e = 1;
	for (; e < t.length - 1;) {
		if (t[e] === lr) {
			let r = sa(t[e - 1], t[e + 1]);
			if (r !== void 0) {
				t.splice(e - 1, 3, r);
				continue;
			}
			t[e++] = "+";
		}
		e++;
	}
});
/** @line 102 */
(function mergeExprItems(a, b) {
	if (b === '""') return a;
	if (a === '""') return b;
	if (typeof a == "string") {
		if (b instanceof Name || a[a.length - 1] !== '"') return;
		if (typeof b != "string") return `${a.slice(0, -1)}${b}"`;
		if (b[0] === '"') return a.slice(0, -1) + b.slice(1);
		return;
	}
	if (typeof b == "string" && b[0] === '"' && !(a instanceof Name)) return `"${a}${b.slice(1)}`;
	return;
});
/** @line 102 */
(function sa(t, e) {
	if (e === '""') return t;
	if (t === '""') return e;
	if (typeof t == "string")
		return e instanceof we || t[t.length - 1] !== '"'
			? void 0
			: typeof e != "string"
				? `${t.slice(0, -1)}${e}"`
				: e[0] === '"'
					? t.slice(0, -1) + e.slice(1)
					: void 0;
	if (typeof e == "string" && e[0] === '"' && !(t instanceof we)) return `"${t}${e.slice(1)}`;
});
/** @line 125 */
(function interpolate(x2) {
	return typeof x2 == "number" || typeof x2 == "boolean" || x2 === null
		? x2
		: safeStringify(Array.isArray(x2) ? x2.join(",") : x2);
});
/** @line 140 */
(function getProperty(key) {
	return typeof key == "string" && exports.IDENTIFIER.test(key)
		? new _Code(`.${key}`)
		: _`[${key}]`;
});
/** @line 140 */
(function (t) {
	return "string" == typeof t && e.IDENTIFIER.test(t) ? new s(`.${t}`) : a`[${t}]`;
});
/** @line 145 */
(function getEsmExportName(key) {
	if (typeof key == "string" && exports.IDENTIFIER.test(key)) {
		return new _Code(`${key}`);
	}
	throw new Error(`CodeGen: invalid export name: ${key}, use explicit $id name mapping`);
});
/** @line 145 */
(function ca(t) {
	if (typeof t == "string" && R.IDENTIFIER.test(t)) return new Z(`${t}`);
	throw new Error(`CodeGen: invalid export name: ${t}, use explicit $id name mapping`);
});
/** @line 145 */
(function (t) {
	if ("string" == typeof t && e.IDENTIFIER.test(t)) return new s(`${t}`);
	throw Error(`CodeGen: invalid export name: ${t}, use explicit $id name mapping`);
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/codegen/index.js
 * @license MIT
 */
/** @line 47 */
({
	method({ es5, _n }) {
		const varKind = es5 ? scope_1.varKinds.var : this.varKind;
		const rhs = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
		return `${varKind} ${this.name}${rhs};` + _n;
	},
});
/** @line 47 */
({
	method({ es5: e, _n: r }) {
		let s = e ? te.varKinds.var : this.varKind,
			n = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
		return `${s} ${this.name}${n};` + r;
	},
});
/** @line 47 */
({
	method({ es5: e, _n: t }) {
		let s = e ? r.varKinds.var : this.varKind,
			a = void 0 === this.rhs ? "" : ` = ${this.rhs}`;
		return `${s} ${this.name}${a};` + t;
	},
});
/** @line 52 */
({
	method(names, constants) {
		if (!names[this.name.str]) return;
		if (this.rhs) this.rhs = optimizeExpr(this.rhs, names, constants);
		return this;
	},
});
/** @line 73 */
({
	method(names, constants) {
		if (this.lhs instanceof code_1.Name && !names[this.lhs.str] && !this.sideEffects) return;
		this.rhs = optimizeExpr(this.rhs, names, constants);
		return this;
	},
});
/** @line 73 */
({
	method(e, r) {
		if (!(this.lhs instanceof k.Name && !e[this.lhs.str] && !this.sideEffects))
			return ((this.rhs = Ce(this.rhs, e, r)), this);
	},
});
/** @line 73 */
({
	method(e, r) {
		if (!(this.lhs instanceof t.Name) || e[this.lhs.str] || this.sideEffects)
			return ((this.rhs = R(this.rhs, e, r)), this);
	},
});
/** @line 153 */
({
	method() {
		const { nodes } = this;
		let i = nodes.length;
		while (i--) {
			const n = nodes[i].optimizeNodes();
			if (Array.isArray(n)) nodes.splice(i, 1, ...n);
			else if (n) nodes[i] = n;
			else nodes.splice(i, 1);
		}
		return nodes.length > 0 ? this : void 0;
	},
});
/** @line 153 */
({
	method() {
		let { nodes: e } = this,
			r = e.length;
		for (; r--;) {
			let s = e[r].optimizeNodes();
			Array.isArray(s) ? e.splice(r, 1, ...s) : s ? (e[r] = s) : e.splice(r, 1);
		}
		return e.length > 0 ? this : void 0;
	},
});
/** @line 167 */
({
	method(names, constants) {
		const { nodes } = this;
		let i = nodes.length;
		while (i--) {
			const n = nodes[i];
			if (n.optimizeNames(names, constants)) continue;
			subtractNames(names, n.names);
			nodes.splice(i, 1);
		}
		return nodes.length > 0 ? this : void 0;
	},
});
/** @line 167 */
({
	method(e, r) {
		let { nodes: s } = this,
			n = s.length;
		for (; n--;) {
			let o = s[n];
			o.optimizeNames(e, r) || (da(e, o.names), s.splice(n, 1));
		}
		return s.length > 0 ? this : void 0;
	},
});
/** @line 199 */
({
	method(opts) {
		let code = `if(${this.condition})` + super.render(opts);
		if (this.else) code += "else " + this.else.render(opts);
		return code;
	},
});
/** @line 199 */
({
	method(e) {
		let r = `if(${this.condition})` + super.render(e);
		return (this.else && (r += "else " + this.else.render(e)), r);
	},
});
/** @line 205 */
({
	method() {
		super.optimizeNodes();
		const cond = this.condition;
		if (cond === true) return this.nodes;
		let e = this.else;
		if (e) {
			const ns = e.optimizeNodes();
			e = this.else = Array.isArray(ns) ? new Else(ns) : ns;
		}
		if (e) {
			if (cond === false) return e instanceof _If ? e : e.nodes;
			if (this.nodes.length) return this;
			return new _If(not(cond), e instanceof _If ? [e] : e.nodes);
		}
		if (cond === false || !this.nodes.length) return void 0;
		return this;
	},
});
/** @line 205 */
({
	method() {
		super.optimizeNodes();
		let e = this.condition;
		if (e === !0) return this.nodes;
		let r = this.else;
		if (r) {
			let s = r.optimizeNodes();
			r = this.else = Array.isArray(s) ? new Te(s) : s;
		}
		if (r)
			return e === !1
				? r instanceof t
					? r
					: r.nodes
				: this.nodes.length
					? this
					: new t(on(e), r instanceof t ? [r] : r.nodes);
		if (!(e === !1 || !this.nodes.length)) return this;
	},
});
/** @line 205 */
({
	method() {
		super.optimizeNodes();
		let t = this.condition;
		if (!0 === t) return this.nodes;
		let r = this.else;
		if (r) {
			let e = r.optimizeNodes();
			r = this.else = Array.isArray(e) ? new g(e) : e;
		}
		return r
			? !1 === t
				? r instanceof e
					? r
					: r.nodes
				: this.nodes.length
					? this
					: new e(T(t), r instanceof e ? [r] : r.nodes)
			: !1 !== t && this.nodes.length
				? this
				: void 0;
	},
});
/** @line 226 */
({
	method(names, constants) {
		var _a;
		this.else =
			(_a = this.else) === null || _a === void 0 ? void 0 : _a.optimizeNames(names, constants);
		if (!(super.optimizeNames(names, constants) || this.else)) return;
		this.condition = optimizeExpr(this.condition, names, constants);
		return this;
	},
});
/** @line 226 */
({
	method(e, r) {
		var s;
		if (
			((this.else = (s = this.else) === null || s === void 0 ? void 0 : s.optimizeNames(e, r)),
			!!(super.optimizeNames(e, r) || this.else))
		)
			return ((this.condition = Ce(this.condition, e, r)), this);
	},
});
/** @line 226 */
({
	method(e, t) {
		var r;
		if (
			((this.else = null == (r = this.else) ? void 0 : r.optimizeNames(e, t)),
			super.optimizeNames(e, t) || this.else)
		)
			return ((this.condition = R(this.condition, e, t)), this);
	},
});
/** @line 234 */
({
	method() {
		const names = super.names;
		addExprNames(names, this.condition);
		if (this.else) addNames(names, this.else.names);
		return names;
	},
});
/** @line 265 */
(class extends Object {
	constructor(varKind, name, from, to) {
		super();
		this.varKind = varKind;
		this.name = name;
		this.from = from;
		this.to = to;
	}
});
/** @line 272 */
({
	method(opts) {
		const varKind = opts.es5 ? scope_1.varKinds.var : this.varKind;
		const { name, from, to } = this;
		return `for(${varKind} ${name}=${from}; ${name}<${to}; ${name}++)` + super.render(opts);
	},
});
/** @line 272 */
({
	method(e) {
		let r = e.es5 ? te.varKinds.var : this.varKind,
			{ name: s, from: n, to: o } = this;
		return `for(${r} ${s}=${n}; ${s}<${o}; ${s}++)` + super.render(e);
	},
});
/** @line 283 */
(class extends Object {
	constructor(loop, varKind, name, iterable) {
		super();
		this.loop = loop;
		this.varKind = varKind;
		this.name = name;
		this.iterable = iterable;
	}
});
/** @line 310 */
({
	method(opts) {
		const _async = this.async ? "async " : "";
		return `${_async}function ${this.name}(${this.args})` + super.render(opts);
	},
});
/** @line 323 */
({
	method(opts) {
		let code = "try" + super.render(opts);
		if (this.catch) code += this.catch.render(opts);
		if (this.finally) code += this.finally.render(opts);
		return code;
	},
});
/** @line 323 */
({
	method(e) {
		let r = "try" + super.render(e);
		return (
			this.catch && (r += this.catch.render(e)), this.finally && (r += this.finally.render(e)), r
		);
	},
});
/** @line 331 */
({
	method() {
		var _a, _b;
		super.optimizeNodes();
		(_a = this.catch) === null || _a === void 0 ? void 0 : _a.optimizeNodes();
		(_b = this.finally) === null || _b === void 0 ? void 0 : _b.optimizeNodes();
		return this;
	},
});
/** @line 331 */
({
	method() {
		var e, r;
		return (
			super.optimizeNodes(),
			(e = this.catch) === null || e === void 0 || e.optimizeNodes(),
			(r = this.finally) === null || r === void 0 || r.optimizeNodes(),
			this
		);
	},
});
/** @line 331 */
({
	method() {
		var e, t;
		return (
			super.optimizeNodes(),
			null == (e = this.catch) || e.optimizeNodes(),
			null == (t = this.finally) || t.optimizeNodes(),
			this
		);
	},
});
/** @line 338 */
({
	method(names, constants) {
		var _a, _b;
		super.optimizeNames(names, constants);
		(_a = this.catch) === null || _a === void 0 ? void 0 : _a.optimizeNames(names, constants);
		(_b = this.finally) === null || _b === void 0 ? void 0 : _b.optimizeNames(names, constants);
		return this;
	},
});
/** @line 338 */
({
	method(e, r) {
		var s, n;
		return (
			super.optimizeNames(e, r),
			(s = this.catch) === null || s === void 0 || s.optimizeNames(e, r),
			(n = this.finally) === null || n === void 0 || n.optimizeNames(e, r),
			this
		);
	},
});
/** @line 338 */
({
	method(e, t) {
		var r, s;
		return (
			super.optimizeNames(e, t),
			null == (r = this.catch) || r.optimizeNames(e, t),
			null == (s = this.finally) || s.optimizeNames(e, t),
			this
		);
	},
});
/** @line 345 */
({
	method() {
		const names = super.names;
		if (this.catch) addNames(names, this.catch.names);
		if (this.finally) addNames(names, this.finally.names);
		return names;
	},
});
/** @line 345 */
({
	method() {
		let e = super.names;
		return (this.catch && Se(e, this.catch.names), this.finally && Se(e, this.finally.names), e);
	},
});
/** @line 371 */
({
	method(extScope, opts = {}) {
		this._values = {};
		this._blockStarts = [];
		this._constants = {};
		this.opts = { ...opts, _n: opts.lines ? "\n" : "" };
		this._extScope = extScope;
		this._scope = new scope_1.Scope({ parent: extScope });
		this._nodes = [new Root()];
	},
});
/** @line 371 */
({
	method(e, r = {}) {
		((this._values = {}),
			(this._blockStarts = []),
			(this._constants = {}),
			(this.opts = {
				...r,
				_n: r.lines
					? `
`
					: "",
			}),
			(this._extScope = e),
			(this._scope = new te.Scope({ parent: e })),
			(this._nodes = [new wr()]));
	},
});
/** @line 371 */
({
	method(e, t = {}) {
		((this._values = {}),
			(this._blockStarts = []),
			(this._constants = {}),
			(this.opts = { ...t, _n: t.lines ? "\n" : "" }),
			(this._extScope = e),
			(this._scope = new r.Scope({ parent: e })),
			(this._nodes = [new v()]));
	},
});
/** @line 392 */
({
	method(prefixOrName, value) {
		const name = this._extScope.value(prefixOrName, value);
		const vs = this._values[name.prefix] || (this._values[name.prefix] = /* @__PURE__ */ new Set());
		vs.add(name);
		return name;
	},
});
/** @line 392 */
({
	method(e, r) {
		let s = this._extScope.value(e, r);
		return ((this._values[s.prefix] || (this._values[s.prefix] = new Set())).add(s), s);
	},
});
/** @line 409 */
({
	method(varKind, nameOrPrefix, rhs, constant) {
		const name = this._scope.toName(nameOrPrefix);
		if (rhs !== void 0 && constant) this._constants[name.str] = rhs;
		this._leafNode(new Def(varKind, name, rhs));
		return name;
	},
});
/** @line 409 */
({
	method(e, r, s, n) {
		let o = this._scope.toName(r);
		return (s !== void 0 && n && (this._constants[o.str] = s), this._leafNode(new pr(e, o, s)), o);
	},
});
/** @line 409 */
({
	method(e, t, r, s) {
		let a = this._scope.toName(t);
		return (void 0 !== r && s && (this._constants[a.str] = r), this._leafNode(new i(e, a, r)), a);
	},
});
/** @line 445 */
({
	method(...keyValues) {
		const code = ["{"];
		for (const [key, value] of keyValues) {
			if (code.length > 1) code.push(",");
			code.push(key);
			if (key !== value || this.opts.es5) {
				code.push(":");
				(0, code_1.addCodeArg)(code, value);
			}
		}
		code.push("}");
		return new code_1._Code(code);
	},
});
/** @line 460 */
({
	method(condition, thenBody, elseBody) {
		this._blockNode(new If(condition));
		if (thenBody && elseBody) {
			this.code(thenBody).else().code(elseBody).endIf();
		} else if (thenBody) {
			this.code(thenBody).endIf();
		} else if (elseBody) {
			throw new Error('CodeGen: "else" body without "then" body');
		}
		return this;
	},
});
/** @line 460 */
({
	method(e, r, s) {
		if ((this._blockNode(new be(e)), r && s)) this.code(r).else().code(s).endIf();
		else if (r) this.code(r).endIf();
		else if (s) throw new Error('CodeGen: "else" body without "then" body');
		return this;
	},
});
/** @line 460 */
({
	method(e, t, r) {
		if ((this._blockNode(new $(e)), t && r)) this.code(t).else().code(r).endIf();
		else if (t) this.code(t).endIf();
		else if (r) throw Error('CodeGen: "else" body without "then" body');
		return this;
	},
});
/** @line 501 */
({
	method(nameOrPrefix, iterable, forBody, varKind = scope_1.varKinds.const) {
		const name = this._scope.toName(nameOrPrefix);
		if (this.opts.es5) {
			const arr = iterable instanceof code_1.Name ? iterable : this.var("_arr", iterable);
			return this.forRange("_i", 0, (0, code_1._)`${arr}.length`, (i) => {
				this.var(name, (0, code_1._)`${arr}[${i}]`);
				forBody(name);
			});
		}
		return this._for(new ForIter("of", varKind, name, iterable), () => forBody(name));
	},
});
/** @line 501 */
({
	method(e, r, s, n = te.varKinds.const) {
		let o = this._scope.toName(e);
		if (this.opts.es5) {
			let i = r instanceof k.Name ? r : this.var("_arr", r);
			return this.forRange("_i", 0, (0, k._)`${i}.length`, (a) => {
				(this.var(o, (0, k._)`${i}[${a}]`), s(o));
			});
		}
		return this._for(new kt("of", n, o, r), () => s(o));
	},
});
/** @line 514 */
({
	method(
		nameOrPrefix,
		obj,
		forBody,
		varKind = this.opts.es5 ? scope_1.varKinds.var : scope_1.varKinds.const,
	) {
		if (this.opts.ownProperties) {
			return this.forOf(nameOrPrefix, (0, code_1._)`Object.keys(${obj})`, forBody);
		}
		const name = this._scope.toName(nameOrPrefix);
		return this._for(new ForIter("in", varKind, name, obj), () => forBody(name));
	},
});
/** @line 514 */
({
	method(e, r, s, n = this.opts.es5 ? te.varKinds.var : te.varKinds.const) {
		if (this.opts.ownProperties) return this.forOf(e, (0, k._)`Object.keys(${r})`, s);
		let o = this._scope.toName(e);
		return this._for(new kt("in", n, o, r), () => s(o));
	},
});
/** @line 534 */
({
	method(value) {
		const node = new Return();
		this._blockNode(node);
		this.code(value);
		if (node.nodes.length !== 1) throw new Error('CodeGen: "return" should have one node');
		return this._endBlockNode(Return);
	},
});
/** @line 534 */
({
	method(e) {
		let r = new et();
		if ((this._blockNode(r), this.code(e), r.nodes.length !== 1))
			throw new Error('CodeGen: "return" should have one node');
		return this._endBlockNode(et);
	},
});
/** @line 534 */
({
	method(e) {
		let t = new E();
		if ((this._blockNode(t), this.code(e), 1 !== t.nodes.length))
			throw Error('CodeGen: "return" should have one node');
		return this._endBlockNode(E);
	},
});
/** @line 543 */
({
	method(tryBody, catchCode, finallyCode) {
		if (!catchCode && !finallyCode) throw new Error('CodeGen: "try" without "catch" and "finally"');
		const node = new Try();
		this._blockNode(node);
		this.code(tryBody);
		if (catchCode) {
			const error = this.name("e");
			this._currNode = node.catch = new Catch(error);
			catchCode(error);
		}
		if (finallyCode) {
			this._currNode = node.finally = new Finally();
			this.code(finallyCode);
		}
		return this._endBlockNode(Catch, Finally);
	},
});
/** @line 543 */
({
	method(e, r, s) {
		if (!r && !s) throw new Error('CodeGen: "try" without "catch" and "finally"');
		let n = new Sr();
		if ((this._blockNode(n), this.code(e), r)) {
			let o = this.name("e");
			((this._currNode = n.catch = new tt(o)), r(o));
		}
		return (
			s && ((this._currNode = n.finally = new rt()), this.code(s)), this._endBlockNode(tt, rt)
		);
	},
});
/** @line 543 */
({
	method(e, t, r) {
		if (!t && !r) throw Error('CodeGen: "try" without "catch" and "finally"');
		let s = new S();
		if ((this._blockNode(s), this.code(e), t)) {
			let e = this.name("e");
			((this._currNode = s.catch = new k(e)), t(e));
		}
		return (r && ((this._currNode = s.finally = new N()), this.code(r)), this._endBlockNode(k, N));
	},
});
/** @line 572 */
({
	method(nodeCount) {
		const len = this._blockStarts.pop();
		if (len === void 0) throw new Error("CodeGen: not in self-balancing block");
		const toClose = this._nodes.length - len;
		if (toClose < 0 || (nodeCount !== void 0 && toClose !== nodeCount)) {
			throw new Error(`CodeGen: wrong number of nodes: ${toClose} vs ${nodeCount} expected`);
		}
		this._nodes.length = len;
		return this;
	},
});
/** @line 572 */
({
	method(e) {
		let r = this._blockStarts.pop();
		if (r === void 0) throw new Error("CodeGen: not in self-balancing block");
		let s = this._nodes.length - r;
		if (s < 0 || (e !== void 0 && s !== e))
			throw new Error(`CodeGen: wrong number of nodes: ${s} vs ${e} expected`);
		return ((this._nodes.length = r), this);
	},
});
/** @line 572 */
({
	method(e) {
		let t = this._blockStarts.pop();
		if (void 0 === t) throw Error("CodeGen: not in self-balancing block");
		let r = this._nodes.length - t;
		if (r < 0 || (void 0 !== e && r !== e))
			throw Error(`CodeGen: wrong number of nodes: ${r} vs ${e} expected`);
		return ((this._nodes.length = t), this);
	},
});
/** @line 608 */
({
	method(N1, N2) {
		const n = this._currNode;
		if (n instanceof N1 || (N2 && n instanceof N2)) {
			this._nodes.pop();
			return this;
		}
		throw new Error(`CodeGen: not in block "${N2 ? `${N1.kind}/${N2.kind}` : N1.kind}"`);
	},
});
/** @line 608 */
({
	method(e, r) {
		let s = this._currNode;
		if (s instanceof e || (r && s instanceof r)) return (this._nodes.pop(), this);
		throw new Error(`CodeGen: not in block "${r ? `${e.kind}/${r.kind}` : e.kind}"`);
	},
});
/** @line 608 */
({
	method(e, t) {
		let r = this._currNode;
		if (r instanceof e || (t && r instanceof t)) return (this._nodes.pop(), this);
		throw Error(`CodeGen: not in block "${t ? `${e.kind}/${t.kind}` : e.kind}"`);
	},
});
/** @line 616 */
({
	method(node) {
		const n = this._currNode;
		if (!(n instanceof If)) {
			throw new Error('CodeGen: "else" without "if"');
		}
		this._currNode = n.else = node;
		return this;
	},
});
/** @line 616 */
({
	method(e) {
		let r = this._currNode;
		if (!(r instanceof be)) throw new Error('CodeGen: "else" without "if"');
		return ((this._currNode = r.else = e), this);
	},
});
/** @line 616 */
({
	method(e) {
		let t = this._currNode;
		if (!(t instanceof $)) throw Error('CodeGen: "else" without "if"');
		return ((this._currNode = t.else = e), this);
	},
});
/** @line 637 */
(function addNames(names, from) {
	for (const n in from) names[n] = (names[n] || 0) + (from[n] || 0);
	return names;
});
/** @line 645 */
(function optimizeExpr(expr, names, constants) {
	if (expr instanceof code_1.Name) return replaceName(expr);
	if (!canOptimize(expr)) return expr;
	return new code_1._Code(
		expr._items.reduce((items, c) => {
			if (c instanceof code_1.Name) c = replaceName(c);
			if (c instanceof code_1._Code) items.push(...c._items);
			else items.push(c);
			return items;
		}, []),
	);
	function replaceName(n) {
		const c = constants[n.str];
		if (c === void 0 || names[n.str] !== 1) return n;
		delete names[n.str];
		return c;
	}
	function canOptimize(e) {
		return (
			e instanceof code_1._Code &&
			e._items.some(
				(c) => c instanceof code_1.Name && names[c.str] === 1 && constants[c.str] !== void 0,
			)
		);
	}
});
/** @line 645 */
(function Ce(t, e, r) {
	if (t instanceof k.Name) return s(t);
	if (!n(t)) return t;
	return new k._Code(
		t._items.reduce(
			(o, i) => (
				i instanceof k.Name && (i = s(i)),
				i instanceof k._Code ? o.push(...i._items) : o.push(i),
				o
			),
			[],
		),
	);
	function s(o) {
		let i = r[o.str];
		return i === void 0 || e[o.str] !== 1 ? o : (delete e[o.str], i);
	}
	function n(o) {
		return (
			o instanceof k._Code &&
			o._items.some((i) => i instanceof k.Name && e[i.str] === 1 && r[i.str] !== void 0)
		);
	}
});
/** @line 645 */
(function R(e, r, s) {
	var a;
	if (e instanceof t.Name) return o(e);
	if (!(
		(a = e) instanceof t._Code &&
		a._items.some((e) => e instanceof t.Name && 1 === r[e.str] && void 0 !== s[e.str])
	))
		return e;
	return new t._Code(
		e._items.reduce(
			(e, r) => (
				r instanceof t.Name && (r = o(r)),
				r instanceof t._Code ? e.push(...r._items) : e.push(r),
				e
			),
			[],
		),
	);
	function o(e) {
		let t = s[e.str];
		return void 0 === t || 1 !== r[e.str] ? e : (delete r[e.str], t);
	}
});
/** @line 650 */
(items, c) => {
	if (c instanceof code_1.Name) c = replaceName(c);
	if (c instanceof code_1._Code) items.push(...c._items);
	else items.push(c);
	return items;
};
/** @line 650 */
(o, i) => (
	i instanceof k.Name && (i = s(i)),
	i instanceof k._Code ? o.push(...i._items) : o.push(i),
	o
);
/** @line 659 */
(function replaceName(n) {
	const c = constants[n.str];
	if (c === void 0 || names[n.str] !== 1) return n;
	delete names[n.str];
	return c;
});
/** @line 659 */
(function s(o) {
	let i = r[o.str];
	return i === void 0 || e[o.str] !== 1 ? o : (delete e[o.str], i);
});
/** @line 659 */
(function o(e) {
	let t = s[e.str];
	return void 0 === t || 1 !== r[e.str] ? e : (delete r[e.str], t);
});
/** @line 666 */
(function canOptimize(e) {
	return (
		e instanceof code_1._Code &&
		e._items.some(
			(c) => c instanceof code_1.Name && names[c.str] === 1 && constants[c.str] !== void 0,
		)
	);
});
/** @line 675 */
(function not(x2) {
	return typeof x2 == "boolean" || typeof x2 == "number" || x2 === null
		? !x2
		: (0, code_1._)`!${par(x2)}`;
});
/** @line 675 */
(function T(e) {
	return "boolean" == typeof e || "number" == typeof e || null === e ? !e : (0, t._)`!${D(e)}`;
});
/** @line 691 */
(function mappend(op) {
	return (x2, y) =>
		x2 === code_1.nil ? y : y === code_1.nil ? x2 : (0, code_1._)`${par(x2)} ${op} ${par(y)}`;
});
/** @line 692 */
(x2, y) =>
	x2 === code_1.nil ? y : y === code_1.nil ? x2 : (0, code_1._)`${par(x2)} ${op} ${par(y)}`;
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/codegen/scope.js
 * @license MIT
 */
/** @line 37 */
({
	method(prefix) {
		var _a, _b;
		if (
			((_b = (_a = this._parent) === null || _a === void 0 ? void 0 : _a._prefixes) === null ||
			_b === void 0
				? void 0
				: _b.has(prefix)) ||
			(this._prefixes && !this._prefixes.has(prefix))
		) {
			throw new Error(`CodeGen: prefix "${prefix}" is not allowed in this scope`);
		}
		return (this._names[prefix] = { prefix, index: 0 });
	},
});
/** @line 37 */
({
	method(e) {
		var r, s;
		if (
			(!(
				(s = (r = this._parent) === null || r === void 0 ? void 0 : r._prefixes) === null ||
				s === void 0
			) &&
				s.has(e)) ||
			(this._prefixes && !this._prefixes.has(e))
		)
			throw new Error(`CodeGen: prefix "${e}" is not allowed in this scope`);
		return (this._names[e] = { prefix: e, index: 0 });
	},
});
/** @line 37 */
({
	method(e) {
		var t, r;
		if (
			(null == (r = null == (t = this._parent) ? void 0 : t._prefixes) ? void 0 : r.has(e)) ||
			(this._prefixes && !this._prefixes.has(e))
		)
			throw Error(`CodeGen: prefix "${e}" is not allowed in this scope`);
		return (this._names[e] = { prefix: e, index: 0 });
	},
});
/** @line 51 */
({
	method(value, { property, itemIndex }) {
		this.value = value;
		this.scopePath = (0, code_1._)`.${new code_1.Name(property)}[${itemIndex}]`;
	},
});
/** @line 51 */
({
	method(e, { property: r, itemIndex: s }) {
		((this.value = e), (this.scopePath = (0, G._)`.${new G.Name(r)}[${s}]`));
	},
});
/** @line 59 */
(class extends Object {
	constructor(opts) {
		super(opts);
		this._values = {};
		this._scope = opts.scope;
		this.opts = { ...opts, _n: opts.lines ? line : code_1.nil };
	}
});
/** @line 59 */
(class extends Object {
	constructor(e) {
		(super(e),
			(this._values = {}),
			(this._scope = e.scope),
			(this.opts = { ...e, _n: e.lines ? la : G.nil }));
	}
});
/** @line 71 */
({
	method(nameOrPrefix, value) {
		var _a;
		if (value.ref === void 0) throw new Error("CodeGen: ref must be passed in value");
		const name = this.toName(nameOrPrefix);
		const { prefix } = name;
		const valueKey = (_a = value.key) !== null && _a !== void 0 ? _a : value.ref;
		let vs = this._values[prefix];
		if (vs) {
			const _name = vs.get(valueKey);
			if (_name) return _name;
		} else {
			vs = this._values[prefix] = /* @__PURE__ */ new Map();
		}
		vs.set(valueKey, name);
		const s = this._scope[prefix] || (this._scope[prefix] = []);
		const itemIndex = s.length;
		s[itemIndex] = value.ref;
		name.setValue(value, { property: prefix, itemIndex });
		return name;
	},
});
/** @line 71 */
({
	method(e, r) {
		var s;
		if (r.ref === void 0) throw new Error("CodeGen: ref must be passed in value");
		let n = this.toName(e),
			{ prefix: o } = n,
			i = (s = r.key) !== null && s !== void 0 ? s : r.ref,
			a = this._values[o];
		if (a) {
			let u = a.get(i);
			if (u) return u;
		} else a = this._values[o] = new Map();
		a.set(i, n);
		let c = this._scope[o] || (this._scope[o] = []),
			l = c.length;
		return ((c[l] = r.ref), n.setValue(r, { property: o, itemIndex: l }), n);
	},
});
/** @line 71 */
({
	method(e, t) {
		var r;
		if (void 0 === t.ref) throw Error("CodeGen: ref must be passed in value");
		let s = this.toName(e),
			{ prefix: a } = s,
			o = null != (r = t.key) ? r : t.ref,
			i = this._values[a];
		if (i) {
			let e = i.get(o);
			if (e) return e;
		} else i = this._values[a] = new Map();
		i.set(o, s);
		let n = this._scope[a] || (this._scope[a] = []),
			l = n.length;
		return ((n[l] = t.ref), s.setValue(t, { property: a, itemIndex: l }), s);
	},
});
/** @line 100 */
({
	method(scopeName, values = this._values) {
		return this._reduceValues(values, (name) => {
			if (name.scopePath === void 0) throw new Error(`CodeGen: name "${name}" has no value`);
			return (0, code_1._)`${scopeName}${name.scopePath}`;
		});
	},
});
/** @line 100 */
({
	method(e, t = this._values) {
		return this._reduceValues(t, (t) => {
			if (void 0 === t.scopePath) throw Error(`CodeGen: name "${t}" has no value`);
			return (0, s._)`${e}${t.scopePath}`;
		});
	},
});
/** @line 101 */
(name) => {
	if (name.scopePath === void 0) throw new Error(`CodeGen: name "${name}" has no value`);
	return (0, code_1._)`${scopeName}${name.scopePath}`;
};
/** @line 101 */
(t) => {
	if (void 0 === t.scopePath) throw Error(`CodeGen: name "${t}" has no value`);
	return (0, s._)`${e}${t.scopePath}`;
};
/** @line 107 */
({
	method(values = this._values, usedValues, getCode) {
		return this._reduceValues(
			values,
			(name) => {
				if (name.value === void 0) throw new Error(`CodeGen: name "${name}" has no value`);
				return name.value.code;
			},
			usedValues,
			getCode,
		);
	},
});
/** @line 107 */
({
	method(e = this._values, t, r) {
		return this._reduceValues(
			e,
			(e) => {
				if (void 0 === e.value) throw Error(`CodeGen: name "${e}" has no value`);
				return e.value.code;
			},
			t,
			r,
		);
	},
});
/** @line 114 */
({
	method(values, valueCode, usedValues = {}, getCode) {
		let code = code_1.nil;
		for (const prefix in values) {
			const vs = values[prefix];
			if (!vs) continue;
			const nameSet = (usedValues[prefix] = usedValues[prefix] || /* @__PURE__ */ new Map());
			vs.forEach((name) => {
				if (nameSet.has(name)) return;
				nameSet.set(name, UsedValueState.Started);
				let c = valueCode(name);
				if (c) {
					const def = this.opts.es5 ? exports.varKinds.var : exports.varKinds.const;
					code = (0, code_1._)`${code}${def} ${name} = ${c};${this.opts._n}`;
				} else if ((c = getCode === null || getCode === void 0 ? void 0 : getCode(name))) {
					code = (0, code_1._)`${code}${c}${this.opts._n}`;
				} else {
					throw new ValueError(name);
				}
				nameSet.set(name, UsedValueState.Completed);
			});
		}
		return code;
	},
});
/** @line 114 */
({
	method(e, r, s = {}, n) {
		let o = G.nil;
		for (let i in e) {
			let a = e[i];
			if (!a) continue;
			let c = (s[i] = s[i] || new Map());
			a.forEach((l) => {
				if (c.has(l)) return;
				c.set(l, St.Started);
				let u = r(l);
				if (u) {
					let d = this.opts.es5 ? J.varKinds.var : J.varKinds.const;
					o = (0, G._)`${o}${d} ${l} = ${u};${this.opts._n}`;
				} else if ((u = n?.(l))) o = (0, G._)`${o}${u}${this.opts._n}`;
				else throw new fr(l);
				c.set(l, St.Completed);
			});
		}
		return o;
	},
});
/** @line 114 */
({
	method(t, o, i = {}, n) {
		let l = s.nil;
		for (let d in t) {
			let u = t[d];
			if (!u) continue;
			let c = (i[d] = i[d] || new Map());
			u.forEach((t) => {
				if (c.has(t)) return;
				c.set(t, r.Started);
				let i = o(t);
				if (i) {
					let r = this.opts.es5 ? e.varKinds.var : e.varKinds.const;
					l = (0, s._)`${l}${r} ${t} = ${i};${this.opts._n}`;
				} else if ((i = null == n ? void 0 : n(t))) l = (0, s._)`${l}${i}${this.opts._n}`;
				else throw new a(t);
				c.set(t, r.Completed);
			});
		}
		return l;
	},
});
/** @line 121 */
(name) => {
	if (nameSet.has(name)) return;
	nameSet.set(name, UsedValueState.Started);
	let c = valueCode(name);
	if (c) {
		const def = this.opts.es5 ? exports.varKinds.var : exports.varKinds.const;
		code = (0, code_1._)`${code}${def} ${name} = ${c};${this.opts._n}`;
	} else if ((c = getCode === null || getCode === void 0 ? void 0 : getCode(name))) {
		code = (0, code_1._)`${code}${c}${this.opts._n}`;
	} else {
		throw new ValueError(name);
	}
	nameSet.set(name, UsedValueState.Completed);
};
/** @line 121 */
(l) => {
	if (c.has(l)) return;
	c.set(l, St.Started);
	let u = r(l);
	if (u) {
		let d = this.opts.es5 ? J.varKinds.var : J.varKinds.const;
		o = (0, G._)`${o}${d} ${l} = ${u};${this.opts._n}`;
	} else if ((u = n?.(l))) o = (0, G._)`${o}${u}${this.opts._n}`;
	else throw new fr(l);
	c.set(l, St.Completed);
};
/** @line 121 */
(t) => {
	if (c.has(t)) return;
	c.set(t, r.Started);
	let i = o(t);
	if (i) {
		let r = this.opts.es5 ? e.varKinds.var : e.varKinds.const;
		l = (0, s._)`${l}${r} ${t} = ${i};${this.opts._n}`;
	} else if ((i = null == n ? void 0 : n(t))) l = (0, s._)`${l}${i}${this.opts._n}`;
	else throw new a(t);
	c.set(t, r.Completed);
};
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/errors.js
 * @license MIT
 */
/** @line 15 */
(function reportError(cxt, error = exports.keywordError, errorPaths, overrideAllErrors) {
	const { it } = cxt;
	const { gen, compositeRule, allErrors } = it;
	const errObj = errorObjectCode(cxt, error, errorPaths);
	if (
		overrideAllErrors !== null && overrideAllErrors !== void 0
			? overrideAllErrors
			: compositeRule || allErrors
	) {
		addError(gen, errObj);
	} else {
		returnErrors(it, (0, codegen_1._)`[${errObj}]`);
	}
});
/** @line 15 */
(function Oa(t, e = z.keywordError, r, s) {
	let { it: n } = t,
		{ gen: o, compositeRule: i, allErrors: a } = n,
		c = gn(t, e, r);
	(s ?? (i || a)) ? pn(o, c) : yn(n, (0, I._)`[${c}]`);
});
/** @line 15 */
(function (r, s = e.keywordError, i, l) {
	let { it: d } = r,
		{ gen: u, compositeRule: c, allErrors: f } = d,
		h = n(r, s, i);
	(null != l ? l : c || f) ? a(u, h) : o(d, (0, t._)`[${h}]`);
});
/** @line 27 */
(function reportExtraError(cxt, error = exports.keywordError, errorPaths) {
	const { it } = cxt;
	const { gen, compositeRule, allErrors } = it;
	const errObj = errorObjectCode(cxt, error, errorPaths);
	addError(gen, errObj);
	if (!(compositeRule || allErrors)) {
		returnErrors(it, names_1.default.vErrors);
	}
});
/** @line 27 */
(function ka(t, e = z.keywordError, r) {
	let { it: s } = t,
		{ gen: n, compositeRule: o, allErrors: i } = s,
		a = gn(t, e, r);
	(pn(n, a), o || i || yn(s, H.default.vErrors));
});
/** @line 27 */
(function (t, r = e.keywordError, i) {
	let { it: l } = t,
		{ gen: d, compositeRule: u, allErrors: c } = l;
	(a(d, n(t, r, i)), u || c || o(l, s.default.vErrors));
});
/** @line 37 */
(function resetErrorsCount(gen, errsCount) {
	gen.assign(names_1.default.errors, errsCount);
	gen.if((0, codegen_1._)`${names_1.default.vErrors} !== null`, () =>
		gen.if(
			errsCount,
			() => gen.assign((0, codegen_1._)`${names_1.default.vErrors}.length`, errsCount),
			() => gen.assign(names_1.default.vErrors, null),
		),
	);
});
/** @line 37 */
(function qa(t, e) {
	(t.assign(H.default.errors, e),
		t.if((0, I._)`${H.default.vErrors} !== null`, () =>
			t.if(
				e,
				() => t.assign((0, I._)`${H.default.vErrors}.length`, e),
				() => t.assign(H.default.vErrors, null),
			),
		));
});
/** @line 39 */
() =>
	gen.if(
		errsCount,
		() => gen.assign((0, codegen_1._)`${names_1.default.vErrors}.length`, errsCount),
		() => gen.assign(names_1.default.vErrors, null),
	);
/** @line 42 */
(function extendErrors({ gen, keyword, schemaValue, data, errsCount, it }) {
	if (errsCount === void 0) throw new Error("ajv implementation error");
	const err = gen.name("err");
	gen.forRange("i", errsCount, names_1.default.errors, (i) => {
		gen.const(err, (0, codegen_1._)`${names_1.default.vErrors}[${i}]`);
		gen.if((0, codegen_1._)`${err}.instancePath === undefined`, () =>
			gen.assign(
				(0, codegen_1._)`${err}.instancePath`,
				(0, codegen_1.strConcat)(names_1.default.instancePath, it.errorPath),
			),
		);
		gen.assign(
			(0, codegen_1._)`${err}.schemaPath`,
			(0, codegen_1.str)`${it.errSchemaPath}/${keyword}`,
		);
		if (it.opts.verbose) {
			gen.assign((0, codegen_1._)`${err}.schema`, schemaValue);
			gen.assign((0, codegen_1._)`${err}.data`, data);
		}
	});
});
/** @line 42 */
(function Ia({ gen: t, keyword: e, schemaValue: r, data: s, errsCount: n, it: o }) {
	if (n === void 0) throw new Error("ajv implementation error");
	let i = t.name("err");
	t.forRange("i", n, H.default.errors, (a) => {
		(t.const(i, (0, I._)`${H.default.vErrors}[${a}]`),
			t.if((0, I._)`${i}.instancePath === undefined`, () =>
				t.assign(
					(0, I._)`${i}.instancePath`,
					(0, I.strConcat)(H.default.instancePath, o.errorPath),
				),
			),
			t.assign((0, I._)`${i}.schemaPath`, (0, I.str)`${o.errSchemaPath}/${e}`),
			o.opts.verbose && (t.assign((0, I._)`${i}.schema`, r), t.assign((0, I._)`${i}.data`, s)));
	});
});
/** @line 42 */
(function ({ gen: e, keyword: r, schemaValue: a, data: o, errsCount: i, it: n }) {
	if (void 0 === i) throw Error("ajv implementation error");
	let l = e.name("err");
	e.forRange("i", i, s.default.errors, (i) => {
		(e.const(l, (0, t._)`${s.default.vErrors}[${i}]`),
			e.if((0, t._)`${l}.instancePath === undefined`, () =>
				e.assign(
					(0, t._)`${l}.instancePath`,
					(0, t.strConcat)(s.default.instancePath, n.errorPath),
				),
			),
			e.assign((0, t._)`${l}.schemaPath`, (0, t.str)`${n.errSchemaPath}/${r}`),
			n.opts.verbose && (e.assign((0, t._)`${l}.schema`, a), e.assign((0, t._)`${l}.data`, o)));
	});
});
/** @line 47 */
(i) => {
	gen.const(err, (0, codegen_1._)`${names_1.default.vErrors}[${i}]`);
	gen.if((0, codegen_1._)`${err}.instancePath === undefined`, () =>
		gen.assign(
			(0, codegen_1._)`${err}.instancePath`,
			(0, codegen_1.strConcat)(names_1.default.instancePath, it.errorPath),
		),
	);
	gen.assign(
		(0, codegen_1._)`${err}.schemaPath`,
		(0, codegen_1.str)`${it.errSchemaPath}/${keyword}`,
	);
	if (it.opts.verbose) {
		gen.assign((0, codegen_1._)`${err}.schema`, schemaValue);
		gen.assign((0, codegen_1._)`${err}.data`, data);
	}
};
/** @line 47 */
(a) => {
	(t.const(i, (0, I._)`${H.default.vErrors}[${a}]`),
		t.if((0, I._)`${i}.instancePath === undefined`, () =>
			t.assign((0, I._)`${i}.instancePath`, (0, I.strConcat)(H.default.instancePath, o.errorPath)),
		),
		t.assign((0, I._)`${i}.schemaPath`, (0, I.str)`${o.errSchemaPath}/${e}`),
		o.opts.verbose && (t.assign((0, I._)`${i}.schema`, r), t.assign((0, I._)`${i}.data`, s)));
};
/** @line 58 */
(function addError(gen, errObj) {
	const err = gen.const("err", errObj);
	gen.if(
		(0, codegen_1._)`${names_1.default.vErrors} === null`,
		() => gen.assign(names_1.default.vErrors, (0, codegen_1._)`[${err}]`),
		(0, codegen_1._)`${names_1.default.vErrors}.push(${err})`,
	);
	gen.code((0, codegen_1._)`${names_1.default.errors}++`);
});
/** @line 58 */
(function pn(t, e) {
	let r = t.const("err", e);
	(t.if(
		(0, I._)`${H.default.vErrors} === null`,
		() => t.assign(H.default.vErrors, (0, I._)`[${r}]`),
		(0, I._)`${H.default.vErrors}.push(${r})`,
	),
		t.code((0, I._)`${H.default.errors}++`));
});
/** @line 63 */
(function returnErrors(it, errs) {
	const { gen, validateName, schemaEnv } = it;
	if (schemaEnv.$async) {
		gen.throw((0, codegen_1._)`new ${it.ValidationError}(${errs})`);
	} else {
		gen.assign((0, codegen_1._)`${validateName}.errors`, errs);
		gen.return(false);
	}
});
/** @line 63 */
(function yn(t, e) {
	let { gen: r, validateName: s, schemaEnv: n } = t;
	n.$async
		? r.throw((0, I._)`new ${t.ValidationError}(${e})`)
		: (r.assign((0, I._)`${s}.errors`, e), r.return(!1));
});
/** @line 82 */
(function errorObjectCode(cxt, error, errorPaths) {
	const { createErrors } = cxt.it;
	if (createErrors === false) return (0, codegen_1._)`{}`;
	return errorObject(cxt, error, errorPaths);
});
/** @line 82 */
(function gn(t, e, r) {
	let { createErrors: s } = t.it;
	return s === !1 ? (0, I._)`{}` : Ra(t, e, r);
});
/** @line 82 */
(function n(e, a, o) {
	let { createErrors: n } = e.it;
	return !1 === n
		? (0, t._)`{}`
		: (function (e, a, o = {}) {
				let { gen: n, it: l } = e,
					d = [
						(function ({ errorPath: e }, { instancePath: a }) {
							let o = a ? (0, t.str)`${e}${(0, r.getErrorPath)(a, r.Type.Str)}` : e;
							return [s.default.instancePath, (0, t.strConcat)(s.default.instancePath, o)];
						})(l, o),
						(function (
							{ keyword: e, it: { errSchemaPath: s } },
							{ schemaPath: a, parentSchema: o },
						) {
							let n = o ? s : (0, t.str)`${s}/${e}`;
							return (
								a && (n = (0, t.str)`${n}${(0, r.getErrorPath)(a, r.Type.Str)}`), [i.schemaPath, n]
							);
						})(e, o),
					];
				return (
					(function (e, { params: r, message: a }, o) {
						let { keyword: n, data: l, schemaValue: d, it: u } = e,
							{ opts: c, propertyName: f, topSchemaRef: h, schemaPath: p } = u;
						(o.push([i.keyword, n], [i.params, "function" == typeof r ? r(e) : r || (0, t._)`{}`]),
							c.messages && o.push([i.message, "function" == typeof a ? a(e) : a]),
							c.verbose &&
								o.push([i.schema, d], [i.parentSchema, (0, t._)`${h}${p}`], [s.default.data, l]),
							f && o.push([i.propertyName, f]));
					})(e, a, d),
					n.object(...d)
				);
			})(e, a, o);
});
/** @line 88 */
(function errorObject(cxt, error, errorPaths = {}) {
	const { gen, it } = cxt;
	const keyValues = [errorInstancePath(it, errorPaths), errorSchemaPath(cxt, errorPaths)];
	extraErrorProps(cxt, error, keyValues);
	return gen.object(...keyValues);
});
/** @line 88 */
(function Ra(t, e, r = {}) {
	let { gen: s, it: n } = t,
		o = [ja(n, r), Ta(t, r)];
	return (Ca(t, e, o), s.object(...o));
});
/** @line 103 */
(function errorSchemaPath({ keyword, it: { errSchemaPath } }, { schemaPath, parentSchema }) {
	let schPath = parentSchema ? errSchemaPath : (0, codegen_1.str)`${errSchemaPath}/${keyword}`;
	if (schemaPath) {
		schPath = (0,
		codegen_1.str)`${schPath}${(0, util_1.getErrorPath)(schemaPath, util_1.Type.Str)}`;
	}
	return [E.schemaPath, schPath];
});
/** @line 110 */
(function extraErrorProps(cxt, { params, message }, keyValues) {
	const { keyword, data, schemaValue, it } = cxt;
	const { opts, propertyName, topSchemaRef, schemaPath } = it;
	keyValues.push(
		[E.keyword, keyword],
		[E.params, typeof params == "function" ? params(cxt) : params || (0, codegen_1._)`{}`],
	);
	if (opts.messages) {
		keyValues.push([E.message, typeof message == "function" ? message(cxt) : message]);
	}
	if (opts.verbose) {
		keyValues.push(
			[E.schema, schemaValue],
			[E.parentSchema, (0, codegen_1._)`${topSchemaRef}${schemaPath}`],
			[names_1.default.data, data],
		);
	}
	if (propertyName) keyValues.push([E.propertyName, propertyName]);
});
/** @line 110 */
(function Ca(t, { params: e, message: r }, s) {
	let { keyword: n, data: o, schemaValue: i, it: a } = t,
		{ opts: c, propertyName: l, topSchemaRef: u, schemaPath: d } = a;
	(s.push([Pe.keyword, n], [Pe.params, typeof e == "function" ? e(t) : e || (0, I._)`{}`]),
		c.messages && s.push([Pe.message, typeof r == "function" ? r(t) : r]),
		c.verbose && s.push([Pe.schema, i], [Pe.parentSchema, (0, I._)`${u}${d}`], [H.default.data, o]),
		l && s.push([Pe.propertyName, l]));
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/index.js
 * @license MIT
 */
/** @line 11 */
({
	method(env) {
		var _a;
		this.refs = {};
		this.dynamicAnchors = {};
		let schema;
		if (typeof env.schema == "object") schema = env.schema;
		this.schema = env.schema;
		this.schemaId = env.schemaId;
		this.root = env.root || this;
		this.baseId =
			(_a = env.baseId) !== null && _a !== void 0
				? _a
				: (0, resolve_1.normalizeId)(
						schema === null || schema === void 0 ? void 0 : schema[env.schemaId || "$id"],
					);
		this.schemaPath = env.schemaPath;
		this.localRefs = env.localRefs;
		this.meta = env.meta;
		this.$async = schema === null || schema === void 0 ? void 0 : schema.$async;
		this.refs = {};
	},
});
/** @line 11 */
({
	method(e) {
		var r;
		((this.refs = {}), (this.dynamicAnchors = {}));
		let s;
		(typeof e.schema == "object" && (s = e.schema),
			(this.schema = e.schema),
			(this.schemaId = e.schemaId),
			(this.root = e.root || this),
			(this.baseId =
				(r = e.baseId) !== null && r !== void 0
					? r
					: (0, se.normalizeId)(s?.[e.schemaId || "$id"])),
			(this.schemaPath = e.schemaPath),
			(this.localRefs = e.localRefs),
			(this.meta = e.meta),
			(this.$async = s?.$async),
			(this.refs = {}));
	},
});
/** @line 11 */
({
	method(e) {
		var t;
		let r;
		((this.refs = {}),
			(this.dynamicAnchors = {}),
			"object" == typeof e.schema && (r = e.schema),
			(this.schema = e.schema),
			(this.schemaId = e.schemaId),
			(this.root = e.root || this),
			(this.baseId =
				null != (t = e.baseId)
					? t
					: (0, a.normalizeId)(null == r ? void 0 : r[e.schemaId || "$id"])),
			(this.schemaPath = e.schemaPath),
			(this.localRefs = e.localRefs),
			(this.meta = e.meta),
			(this.$async = null == r ? void 0 : r.$async),
			(this.refs = {}));
	},
});
/** @line 33 */
(function compileSchema(sch) {
	const _sch = getCompilingSchema.call(this, sch);
	if (_sch) return _sch;
	const rootId = (0, resolve_1.getFullPath)(this.opts.uriResolver, sch.root.baseId);
	const { es5, lines } = this.opts.code;
	const { ownProperties } = this.opts;
	const gen = new codegen_1.CodeGen(this.scope, { es5, lines, ownProperties });
	let _ValidationError;
	if (sch.$async) {
		_ValidationError = gen.scopeValue("Error", {
			ref: validation_error_1.default,
			code: (0, codegen_1._)`require("ajv/dist/runtime/validation_error").default`,
		});
	}
	const validateName = gen.scopeName("validate");
	sch.validateName = validateName;
	const schemaCxt = {
		gen,
		allErrors: this.opts.allErrors,
		data: names_1.default.data,
		parentData: names_1.default.parentData,
		parentDataProperty: names_1.default.parentDataProperty,
		dataNames: [names_1.default.data],
		dataPathArr: [codegen_1.nil],
		// TODO can its length be used as dataLevel if nil is removed?
		dataLevel: 0,
		dataTypes: [],
		definedProperties: /* @__PURE__ */ new Set(),
		topSchemaRef: gen.scopeValue(
			"schema",
			this.opts.code.source === true
				? { ref: sch.schema, code: (0, codegen_1.stringify)(sch.schema) }
				: { ref: sch.schema },
		),
		validateName,
		ValidationError: _ValidationError,
		schema: sch.schema,
		schemaEnv: sch,
		rootId,
		baseId: sch.baseId || rootId,
		schemaPath: codegen_1.nil,
		errSchemaPath: sch.schemaPath || (this.opts.jtd ? "" : "#"),
		errorPath: (0, codegen_1._)`""`,
		opts: this.opts,
		self: this,
	};
	let sourceCode;
	try {
		this._compilations.add(sch);
		(0, validate_1.validateFunctionCode)(schemaCxt);
		gen.optimize(this.opts.code.optimize);
		const validateCode = gen.toString();
		sourceCode = `${gen.scopeRefs(names_1.default.scope)}return ${validateCode}`;
		if (this.opts.code.process) sourceCode = this.opts.code.process(sourceCode, sch);
		const makeValidate = new Function(
			`${names_1.default.self}`,
			`${names_1.default.scope}`,
			sourceCode,
		);
		const validate = makeValidate(this, this.scope.get());
		this.scope.value(validateName, { ref: validate });
		validate.errors = null;
		validate.schema = sch.schema;
		validate.schemaEnv = sch;
		if (sch.$async) validate.$async = true;
		if (this.opts.code.source === true) {
			validate.source = { validateName, validateCode, scopeValues: gen._values };
		}
		if (this.opts.unevaluated) {
			const { props, items } = schemaCxt;
			validate.evaluated = {
				props: props instanceof codegen_1.Name ? void 0 : props,
				items: items instanceof codegen_1.Name ? void 0 : items,
				dynamicProps: props instanceof codegen_1.Name,
				dynamicItems: items instanceof codegen_1.Name,
			};
			if (validate.source) validate.source.evaluated = (0, codegen_1.stringify)(validate.evaluated);
		}
		sch.validate = validate;
		return sch;
	} catch (e) {
		delete sch.validate;
		delete sch.validateName;
		if (sourceCode) this.logger.error("Error compiling schema, function code:", sourceCode);
		throw e;
	} finally {
		this._compilations.delete(sch);
	}
});
/** @line 33 */
(function Qr(t) {
	let e = to.call(this, t);
	if (e) return e;
	let r = (0, se.getFullPath)(this.opts.uriResolver, t.root.baseId),
		{ es5: s, lines: n } = this.opts.code,
		{ ownProperties: o } = this.opts,
		i = new re.CodeGen(this.scope, { es5: s, lines: n, ownProperties: o }),
		a;
	t.$async &&
		(a = i.scopeValue("Error", {
			ref: iu.default,
			code: (0, re._)`require("ajv/dist/runtime/validation_error").default`,
		}));
	let c = i.scopeName("validate");
	t.validateName = c;
	let l = {
			gen: i,
			allErrors: this.opts.allErrors,
			data: Oe.default.data,
			parentData: Oe.default.parentData,
			parentDataProperty: Oe.default.parentDataProperty,
			dataNames: [Oe.default.data],
			dataPathArr: [re.nil],
			dataLevel: 0,
			dataTypes: [],
			definedProperties: new Set(),
			topSchemaRef: i.scopeValue(
				"schema",
				this.opts.code.source === !0
					? { ref: t.schema, code: (0, re.stringify)(t.schema) }
					: { ref: t.schema },
			),
			validateName: c,
			ValidationError: a,
			schema: t.schema,
			schemaEnv: t,
			rootId: r,
			baseId: t.baseId || r,
			schemaPath: re.nil,
			errSchemaPath: t.schemaPath || (this.opts.jtd ? "" : "#"),
			errorPath: (0, re._)`""`,
			opts: this.opts,
			self: this,
		},
		u;
	try {
		(this._compilations.add(t),
			(0, au.validateFunctionCode)(l),
			i.optimize(this.opts.code.optimize));
		let d = i.toString();
		((u = `${i.scopeRefs(Oe.default.scope)}return ${d}`),
			this.opts.code.process && (u = this.opts.code.process(u, t)));
		let p = new Function(`${Oe.default.self}`, `${Oe.default.scope}`, u)(this, this.scope.get());
		if (
			(this.scope.value(c, { ref: p }),
			(p.errors = null),
			(p.schema = t.schema),
			(p.schemaEnv = t),
			t.$async && (p.$async = !0),
			this.opts.code.source === !0 &&
				(p.source = { validateName: c, validateCode: d, scopeValues: i._values }),
			this.opts.unevaluated)
		) {
			let { props: h, items: f } = l;
			((p.evaluated = {
				props: h instanceof re.Name ? void 0 : h,
				items: f instanceof re.Name ? void 0 : f,
				dynamicProps: h instanceof re.Name,
				dynamicItems: f instanceof re.Name,
			}),
				p.source && (p.source.evaluated = (0, re.stringify)(p.evaluated)));
		}
		return ((t.validate = p), t);
	} catch (d) {
		throw (
			delete t.validate,
			delete t.validateName,
			u && this.logger.error("Error compiling schema, function code:", u),
			d
		);
	} finally {
		this._compilations.delete(t);
	}
});
/** @line 33 */
(function l(e) {
	let o,
		n,
		l = u.call(this, e);
	if (l) return l;
	let d = (0, a.getFullPath)(this.opts.uriResolver, e.root.baseId),
		{ es5: c, lines: f } = this.opts.code,
		{ ownProperties: h } = this.opts,
		p = new t.CodeGen(this.scope, { es5: c, lines: f, ownProperties: h });
	e.$async &&
		(o = p.scopeValue("Error", {
			ref: r.default,
			code: (0, t._)`require("ajv/dist/runtime/validation_error").default`,
		}));
	let m = p.scopeName("validate");
	e.validateName = m;
	let y = {
		gen: p,
		allErrors: this.opts.allErrors,
		data: s.default.data,
		parentData: s.default.parentData,
		parentDataProperty: s.default.parentDataProperty,
		dataNames: [s.default.data],
		dataPathArr: [t.nil],
		dataLevel: 0,
		dataTypes: [],
		definedProperties: new Set(),
		topSchemaRef: p.scopeValue(
			"schema",
			!0 === this.opts.code.source
				? { ref: e.schema, code: (0, t.stringify)(e.schema) }
				: { ref: e.schema },
		),
		validateName: m,
		ValidationError: o,
		schema: e.schema,
		schemaEnv: e,
		rootId: d,
		baseId: e.baseId || d,
		schemaPath: t.nil,
		errSchemaPath: e.schemaPath || (this.opts.jtd ? "" : "#"),
		errorPath: (0, t._)`""`,
		opts: this.opts,
		self: this,
	};
	try {
		(this._compilations.add(e),
			(0, i.validateFunctionCode)(y),
			p.optimize(this.opts.code.optimize));
		let r = p.toString();
		((n = `${p.scopeRefs(s.default.scope)}return ${r}`),
			this.opts.code.process && (n = this.opts.code.process(n, e)));
		let a = Function(`${s.default.self}`, `${s.default.scope}`, n)(this, this.scope.get());
		if (
			(this.scope.value(m, { ref: a }),
			(a.errors = null),
			(a.schema = e.schema),
			(a.schemaEnv = e),
			e.$async && (a.$async = !0),
			!0 === this.opts.code.source &&
				(a.source = { validateName: m, validateCode: r, scopeValues: p._values }),
			this.opts.unevaluated)
		) {
			let { props: e, items: r } = y;
			((a.evaluated = {
				props: e instanceof t.Name ? void 0 : e,
				items: r instanceof t.Name ? void 0 : r,
				dynamicProps: e instanceof t.Name,
				dynamicItems: r instanceof t.Name,
			}),
				a.source && (a.source.evaluated = (0, t.stringify)(a.evaluated)));
		}
		return ((e.validate = a), e);
	} catch (t) {
		throw (
			delete e.validate,
			delete e.validateName,
			n && this.logger.error("Error compiling schema, function code:", n),
			t
		);
	} finally {
		this._compilations.delete(e);
	}
});
/** @line 127 */
(function resolveRef(root, baseId, ref) {
	var _a;
	ref = (0, resolve_1.resolveUrl)(this.opts.uriResolver, baseId, ref);
	const schOrFunc = root.refs[ref];
	if (schOrFunc) return schOrFunc;
	let _sch = resolve.call(this, root, ref);
	if (_sch === void 0) {
		const schema = (_a = root.localRefs) === null || _a === void 0 ? void 0 : _a[ref];
		const { schemaId } = this.opts;
		if (schema) _sch = new SchemaEnv({ schema, schemaId, root, baseId });
	}
	if (_sch === void 0) return;
	return (root.refs[ref] = inlineOrCompile.call(this, _sch));
});
/** @line 127 */
(function cu(t, e, r) {
	var s;
	r = (0, se.resolveUrl)(this.opts.uriResolver, e, r);
	let n = t.refs[r];
	if (n) return n;
	let o = du.call(this, t, r);
	if (o === void 0) {
		let i = (s = t.localRefs) === null || s === void 0 ? void 0 : s[r],
			{ schemaId: a } = this.opts;
		i && (o = new Ve({ schema: i, schemaId: a, root: t, baseId: e }));
	}
	if (o !== void 0) return (t.refs[r] = uu.call(this, o));
});
/** @line 127 */
(function (e, t, r) {
	var s;
	r = (0, a.resolveUrl)(this.opts.uriResolver, t, r);
	let o = e.refs[r];
	if (o) return o;
	let i = p.call(this, e, r);
	if (void 0 === i) {
		let a = null == (s = e.localRefs) ? void 0 : s[r],
			{ schemaId: o } = this.opts;
		a && (i = new n({ schema: a, schemaId: o, root: e, baseId: t }));
	}
	if (void 0 !== i) return (e.refs[r] = d.call(this, i));
});
/** @line 145 */
(function inlineOrCompile(sch) {
	if ((0, resolve_1.inlineRef)(sch.schema, this.opts.inlineRefs)) return sch.schema;
	return sch.validate ? sch : compileSchema.call(this, sch);
});
/** @line 145 */
(function uu(t) {
	return (0, se.inlineRef)(t.schema, this.opts.inlineRefs)
		? t.schema
		: t.validate
			? t
			: Qr.call(this, t);
});
/** @line 151 */
(function u(e) {
	for (let s of this._compilations) {
		var t, r;
		if (((t = s), (r = e), t.schema === r.schema && t.root === r.root && t.baseId === r.baseId))
			return s;
	}
});
/** @line 163 */
(function resolve(root, ref) {
	let sch;
	while (typeof (sch = this.refs[ref]) == "string") ref = sch;
	return sch || this.schemas[ref] || resolveSchema.call(this, root, ref);
});
/** @line 163 */
(function du(t, e) {
	let r;
	for (; typeof (r = this.refs[e]) == "string";) e = r;
	return r || this.schemas[e] || Mt.call(this, t, e);
});
/** @line 163 */
(function p(e, t) {
	let r;
	for (; "string" == typeof (r = this.refs[t]);) t = r;
	return r || this.schemas[t] || m.call(this, e, t);
});
/** @line 172 */
(function resolveSchema(root, ref) {
	const p = this.opts.uriResolver.parse(ref);
	const refPath = (0, resolve_1._getFullPath)(this.opts.uriResolver, p);
	let baseId = (0, resolve_1.getFullPath)(this.opts.uriResolver, root.baseId, void 0);
	if (Object.keys(root.schema).length > 0 && refPath === baseId) {
		return getJsonPointer.call(this, p, root);
	}
	const id = (0, resolve_1.normalizeId)(refPath);
	const schOrRef = this.refs[id] || this.schemas[id];
	if (typeof schOrRef == "string") {
		const sch = resolveSchema.call(this, root, schOrRef);
		if (typeof (sch === null || sch === void 0 ? void 0 : sch.schema) !== "object") return;
		return getJsonPointer.call(this, p, sch);
	}
	if (typeof (schOrRef === null || schOrRef === void 0 ? void 0 : schOrRef.schema) !== "object")
		return;
	if (!schOrRef.validate) compileSchema.call(this, schOrRef);
	if (id === (0, resolve_1.normalizeId)(ref)) {
		const { schema } = schOrRef;
		const { schemaId } = this.opts;
		const schId = schema[schemaId];
		if (schId) baseId = (0, resolve_1.resolveUrl)(this.opts.uriResolver, baseId, schId);
		return new SchemaEnv({ schema, schemaId, root, baseId });
	}
	return getJsonPointer.call(this, p, schOrRef);
});
/** @line 172 */
(function Mt(t, e) {
	let r = this.opts.uriResolver.parse(e),
		s = (0, se._getFullPath)(this.opts.uriResolver, r),
		n = (0, se.getFullPath)(this.opts.uriResolver, t.baseId, void 0);
	if (Object.keys(t.schema).length > 0 && s === n) return Wr.call(this, r, t);
	let o = (0, se.normalizeId)(s),
		i = this.refs[o] || this.schemas[o];
	if (typeof i == "string") {
		let a = Mt.call(this, t, i);
		return typeof a?.schema != "object" ? void 0 : Wr.call(this, r, a);
	}
	if (typeof i?.schema == "object") {
		if ((i.validate || Qr.call(this, i), o === (0, se.normalizeId)(e))) {
			let { schema: a } = i,
				{ schemaId: c } = this.opts,
				l = a[c];
			return (
				l && (n = (0, se.resolveUrl)(this.opts.uriResolver, n, l)),
				new Ve({ schema: a, schemaId: c, root: t, baseId: n })
			);
		}
		return Wr.call(this, r, i);
	}
});
/** @line 172 */
(function m(e, t) {
	let r = this.opts.uriResolver.parse(t),
		s = (0, a._getFullPath)(this.opts.uriResolver, r),
		o = (0, a.getFullPath)(this.opts.uriResolver, e.baseId, void 0);
	if (Object.keys(e.schema).length > 0 && s === o) return v.call(this, r, e);
	let i = (0, a.normalizeId)(s),
		d = this.refs[i] || this.schemas[i];
	if ("string" == typeof d) {
		let t = m.call(this, e, d);
		if ("object" != typeof (null == t ? void 0 : t.schema)) return;
		return v.call(this, r, t);
	}
	if ("object" == typeof (null == d ? void 0 : d.schema)) {
		if ((d.validate || l.call(this, d), i === (0, a.normalizeId)(t))) {
			let { schema: t } = d,
				{ schemaId: r } = this.opts,
				s = t[r];
			return (
				s && (o = (0, a.resolveUrl)(this.opts.uriResolver, o, s)),
				new n({ schema: t, schemaId: r, root: e, baseId: o })
			);
		}
		return v.call(this, r, d);
	}
});
/** @line 212 */
(function getJsonPointer(parsedRef, { baseId, schema, root }) {
	var _a;
	if (((_a = parsedRef.fragment) === null || _a === void 0 ? void 0 : _a[0]) !== "/") return;
	for (const part of parsedRef.fragment.slice(1).split("/")) {
		if (typeof schema === "boolean") return;
		const partSchema = schema[(0, util_1.unescapeFragment)(part)];
		if (partSchema === void 0) return;
		schema = partSchema;
		const schId = typeof schema === "object" && schema[this.opts.schemaId];
		if (!PREVENT_SCOPE_CHANGE.has(part) && schId) {
			baseId = (0, resolve_1.resolveUrl)(this.opts.uriResolver, baseId, schId);
		}
	}
	let env;
	if (
		typeof schema != "boolean" &&
		schema.$ref &&
		!(0, util_1.schemaHasRulesButRef)(schema, this.RULES)
	) {
		const $ref = (0, resolve_1.resolveUrl)(this.opts.uriResolver, baseId, schema.$ref);
		env = resolveSchema.call(this, root, $ref);
	}
	const { schemaId } = this.opts;
	env = env || new SchemaEnv({ schema, schemaId, root, baseId });
	if (env.schema !== env.root.schema) return env;
	return void 0;
});
/** @line 212 */
(function Wr(t, { baseId: e, schema: r, root: s }) {
	var n;
	if (((n = t.fragment) === null || n === void 0 ? void 0 : n[0]) !== "/") return;
	for (let a of t.fragment.slice(1).split("/")) {
		if (typeof r == "boolean") return;
		let c = r[(0, eo.unescapeFragment)(a)];
		if (c === void 0) return;
		r = c;
		let l = typeof r == "object" && r[this.opts.schemaId];
		!fu.has(a) && l && (e = (0, se.resolveUrl)(this.opts.uriResolver, e, l));
	}
	let o;
	if (typeof r != "boolean" && r.$ref && !(0, eo.schemaHasRulesButRef)(r, this.RULES)) {
		let a = (0, se.resolveUrl)(this.opts.uriResolver, e, r.$ref);
		o = Mt.call(this, s, a);
	}
	let { schemaId: i } = this.opts;
	if (
		((o = o || new Ve({ schema: r, schemaId: i, root: s, baseId: e })), o.schema !== o.root.schema)
	)
		return o;
});
/** @line 212 */
(function v(e, { baseId: t, schema: r, root: s }) {
	var i;
	let l;
	if ((null == (i = e.fragment) ? void 0 : i[0]) !== "/") return;
	for (let s of e.fragment.slice(1).split("/")) {
		if ("boolean" == typeof r) return;
		let e = r[(0, o.unescapeFragment)(s)];
		if (void 0 === e) return;
		let i = "object" == typeof (r = e) && r[this.opts.schemaId];
		!y.has(s) && i && (t = (0, a.resolveUrl)(this.opts.uriResolver, t, i));
	}
	if ("boolean" != typeof r && r.$ref && !(0, o.schemaHasRulesButRef)(r, this.RULES)) {
		let e = (0, a.resolveUrl)(this.opts.uriResolver, t, r.$ref);
		l = m.call(this, s, e);
	}
	let { schemaId: d } = this.opts;
	if ((l = l || new n({ schema: r, schemaId: d, root: s, baseId: t })).schema !== l.root.schema)
		return l;
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/ref_error.js
 * @license MIT
 */
/** @line 5 */
(class extends Object {
	constructor(resolver, baseId, ref, msg) {
		super(msg || `can't resolve reference ${ref} from id ${baseId}`);
		this.missingRef = (0, resolve_1.resolveUrl)(resolver, baseId, ref);
		this.missingSchema = (0, resolve_1.normalizeId)(
			(0, resolve_1.getFullPath)(resolver, this.missingRef),
		);
	}
});
/** @line 5 */
(class extends Object {
	constructor(e, r, s, n) {
		(super(n || `can't resolve reference ${s} from id ${r}`),
			(this.missingRef = (0, Gr.resolveUrl)(e, r, s)),
			(this.missingSchema = (0, Gr.normalizeId)((0, Gr.getFullPath)(e, this.missingRef))));
	}
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/resolve.js
 * @license MIT
 */
/** @line 26 */
(function inlineRef(schema, limit = true) {
	if (typeof schema == "boolean") return true;
	if (limit === true) return !hasRef(schema);
	if (!limit) return false;
	return countKeys(schema) <= limit;
});
/** @line 26 */
(function Rc(t, e = !0) {
	return typeof t == "boolean" ? !0 : e === !0 ? !Vr(t) : e ? Mn(t) <= e : !1;
});
/** @line 26 */
(function (e, r = !0) {
	return (
		"boolean" == typeof e ||
		(!0 === r
			? !(function e(t) {
					for (let r in t) {
						if (o.has(r)) return !0;
						let s = t[r];
						if ((Array.isArray(s) && s.some(e)) || ("object" == typeof s && e(s))) return !0;
					}
					return !1;
				})(e)
			: !!r &&
				(function e(r) {
					let s = 0;
					for (let o in r)
						if (
							"$ref" === o ||
							(s++,
							!a.has(o) &&
								("object" == typeof r[o] && (0, t.eachItem)(r[o], (t) => (s += e(t))), 1 / 0 === s))
						)
							return 1 / 0;
					return s;
				})(e) <= r)
	);
});
/** @line 43 */
(function hasRef(schema) {
	for (const key in schema) {
		if (REF_KEYWORDS.has(key)) return true;
		const sch = schema[key];
		if (Array.isArray(sch) && sch.some(hasRef)) return true;
		if (typeof sch == "object" && hasRef(sch)) return true;
	}
	return false;
});
/** @line 43 */
(function Vr(t) {
	for (let e in t) {
		if (jc.has(e)) return !0;
		let r = t[e];
		if ((Array.isArray(r) && r.some(Vr)) || (typeof r == "object" && Vr(r))) return !0;
	}
	return !1;
});
/** @line 55 */
(function countKeys(schema) {
	let count = 0;
	for (const key in schema) {
		if (key === "$ref") return Infinity;
		count++;
		if (SIMPLE_INLINED.has(key)) continue;
		if (typeof schema[key] == "object") {
			(0, util_1.eachItem)(schema[key], (sch) => (count += countKeys(sch)));
		}
		if (count === Infinity) return Infinity;
	}
	return count;
});
/** @line 55 */
(function Mn(t) {
	let e = 0;
	for (let r in t) {
		if (r === "$ref") return 1 / 0;
		if (
			(e++,
			!Ic.has(r) &&
				(typeof t[r] == "object" && (0, Oc.eachItem)(t[r], (s) => (e += Mn(s))), e === 1 / 0))
		)
			return 1 / 0;
	}
	return e;
});
/** @line 71 */
(function xn(t, e = "", r) {
	r !== !1 && (e = Fe(e));
	let s = t.parse(e);
	return Fn(t, s);
});
/** @line 71 */
(function i(e, t = "", r) {
	!1 !== r && (t = d(t));
	let s = e.parse(t);
	return n(e, s);
});
/** @line 94 */
(function getSchemaRefs(schema, baseId) {
	if (typeof schema == "boolean") return {};
	const { schemaId, uriResolver } = this.opts;
	const schId = normalizeId(schema[schemaId] || baseId);
	const baseIds = { "": schId };
	const pathPrefix = getFullPath(uriResolver, schId, false);
	const localRefs = {};
	const schemaRefs = /* @__PURE__ */ new Set();
	traverse(schema, { allKeys: true }, (sch, jsonPtr, _, parentJsonPtr) => {
		if (parentJsonPtr === void 0) return;
		const fullPath = pathPrefix + jsonPtr;
		let innerBaseId = baseIds[parentJsonPtr];
		if (typeof sch[schemaId] == "string") innerBaseId = addRef.call(this, sch[schemaId]);
		addAnchor.call(this, sch.$anchor);
		addAnchor.call(this, sch.$dynamicAnchor);
		baseIds[jsonPtr] = innerBaseId;
		function addRef(ref) {
			const _resolve = this.opts.uriResolver.resolve;
			ref = normalizeId(innerBaseId ? _resolve(innerBaseId, ref) : ref);
			if (schemaRefs.has(ref)) throw ambiguos(ref);
			schemaRefs.add(ref);
			let schOrRef = this.refs[ref];
			if (typeof schOrRef == "string") schOrRef = this.refs[schOrRef];
			if (typeof schOrRef == "object") {
				checkAmbiguosRef(sch, schOrRef.schema, ref);
			} else if (ref !== normalizeId(fullPath)) {
				if (ref[0] === "#") {
					checkAmbiguosRef(sch, localRefs[ref], ref);
					localRefs[ref] = sch;
				} else {
					this.refs[ref] = fullPath;
				}
			}
			return ref;
		}
		function addAnchor(anchor) {
			if (typeof anchor == "string") {
				if (!ANCHOR.test(anchor)) throw new Error(`invalid anchor "${anchor}"`);
				addRef.call(this, `#${anchor}`);
			}
		}
	});
	return localRefs;
	function checkAmbiguosRef(sch1, sch2, ref) {
		if (sch2 !== void 0 && !equal(sch1, sch2)) throw ambiguos(ref);
	}
	function ambiguos(ref) {
		return new Error(`reference "${ref}" resolves to more than one schema`);
	}
});
/** @line 94 */
(function Dc(t, e) {
	if (typeof t == "boolean") return {};
	let { schemaId: r, uriResolver: s } = this.opts,
		n = Fe(t[r] || e),
		o = { "": n },
		i = xn(s, n, !1),
		a = {},
		c = new Set();
	return (
		qc(t, { allKeys: !0 }, (d, y, p, h) => {
			if (h === void 0) return;
			let f = i + y,
				m = o[h];
			(typeof d[r] == "string" && (m = g.call(this, d[r])),
				b.call(this, d.$anchor),
				b.call(this, d.$dynamicAnchor),
				(o[y] = m));
			function g(w) {
				let j = this.opts.uriResolver.resolve;
				if (((w = Fe(m ? j(m, w) : w)), c.has(w))) throw u(w);
				c.add(w);
				let E = this.refs[w];
				return (
					typeof E == "string" && (E = this.refs[E]),
					typeof E == "object"
						? l(d, E.schema, w)
						: w !== Fe(f) && (w[0] === "#" ? (l(d, a[w], w), (a[w] = d)) : (this.refs[w] = f)),
					w
				);
			}
			function b(w) {
				if (typeof w == "string") {
					if (!Ac.test(w)) throw new Error(`invalid anchor "${w}"`);
					g.call(this, `#${w}`);
				}
			}
		}),
		a
	);
	function l(d, y, p) {
		if (y !== void 0 && !kc(d, y)) throw u(p);
	}
	function u(d) {
		return new Error(`reference "${d}" resolves to more than one schema`);
	}
});
/** @line 94 */
(function (e, t) {
	if ("boolean" == typeof e) return {};
	let { schemaId: a, uriResolver: o } = this.opts,
		n = d(e[a] || t),
		l = { "": n },
		c = i(o, n, !1),
		f = {},
		h = new Set();
	return (
		s(e, { allKeys: !0 }, (e, t, r, s) => {
			if (void 0 === s) return;
			let o = c + t,
				i = l[s];
			function n(t) {
				let r = this.opts.uriResolver.resolve;
				if (((t = d(i ? r(i, t) : t)), h.has(t))) throw m(t);
				h.add(t);
				let s = this.refs[t];
				return (
					"string" == typeof s && (s = this.refs[s]),
					"object" == typeof s
						? p(e, s.schema, t)
						: t !== d(o) && ("#" === t[0] ? (p(e, f[t], t), (f[t] = e)) : (this.refs[t] = o)),
					t
				);
			}
			function y(e) {
				if ("string" == typeof e) {
					if (!u.test(e)) throw Error(`invalid anchor "${e}"`);
					n.call(this, `#${e}`);
				}
			}
			("string" == typeof e[a] && (i = n.call(this, e[a])),
				y.call(this, e.$anchor),
				y.call(this, e.$dynamicAnchor),
				(l[t] = i));
		}),
		f
	);
	function p(e, t, s) {
		if (void 0 !== t && !r(e, t)) throw m(s);
	}
	function m(e) {
		return Error(`reference "${e}" resolves to more than one schema`);
	}
});
/** @line 103 */
(sch, jsonPtr, _, parentJsonPtr) => {
	if (parentJsonPtr === void 0) return;
	const fullPath = pathPrefix + jsonPtr;
	let innerBaseId = baseIds[parentJsonPtr];
	if (typeof sch[schemaId] == "string") innerBaseId = addRef.call(this, sch[schemaId]);
	addAnchor.call(this, sch.$anchor);
	addAnchor.call(this, sch.$dynamicAnchor);
	baseIds[jsonPtr] = innerBaseId;
	function addRef(ref) {
		const _resolve = this.opts.uriResolver.resolve;
		ref = normalizeId(innerBaseId ? _resolve(innerBaseId, ref) : ref);
		if (schemaRefs.has(ref)) throw ambiguos(ref);
		schemaRefs.add(ref);
		let schOrRef = this.refs[ref];
		if (typeof schOrRef == "string") schOrRef = this.refs[schOrRef];
		if (typeof schOrRef == "object") {
			checkAmbiguosRef(sch, schOrRef.schema, ref);
		} else if (ref !== normalizeId(fullPath)) {
			if (ref[0] === "#") {
				checkAmbiguosRef(sch, localRefs[ref], ref);
				localRefs[ref] = sch;
			} else {
				this.refs[ref] = fullPath;
			}
		}
		return ref;
	}
	function addAnchor(anchor) {
		if (typeof anchor == "string") {
			if (!ANCHOR.test(anchor)) throw new Error(`invalid anchor "${anchor}"`);
			addRef.call(this, `#${anchor}`);
		}
	}
};
/** @line 103 */
(d, y, p, h) => {
	if (h === void 0) return;
	let f = i + y,
		m = o[h];
	(typeof d[r] == "string" && (m = g.call(this, d[r])),
		b.call(this, d.$anchor),
		b.call(this, d.$dynamicAnchor),
		(o[y] = m));
	function g(w) {
		let j = this.opts.uriResolver.resolve;
		if (((w = Fe(m ? j(m, w) : w)), c.has(w))) throw u(w);
		c.add(w);
		let E = this.refs[w];
		return (
			typeof E == "string" && (E = this.refs[E]),
			typeof E == "object"
				? l(d, E.schema, w)
				: w !== Fe(f) && (w[0] === "#" ? (l(d, a[w], w), (a[w] = d)) : (this.refs[w] = f)),
			w
		);
	}
	function b(w) {
		if (typeof w == "string") {
			if (!Ac.test(w)) throw new Error(`invalid anchor "${w}"`);
			g.call(this, `#${w}`);
		}
	}
};
/** @line 103 */
(e, t, r, s) => {
	if (void 0 === s) return;
	let o = c + t,
		i = l[s];
	function n(t) {
		let r = this.opts.uriResolver.resolve;
		if (((t = d(i ? r(i, t) : t)), h.has(t))) throw m(t);
		h.add(t);
		let s = this.refs[t];
		return (
			"string" == typeof s && (s = this.refs[s]),
			"object" == typeof s
				? p(e, s.schema, t)
				: t !== d(o) && ("#" === t[0] ? (p(e, f[t], t), (f[t] = e)) : (this.refs[t] = o)),
			t
		);
	}
	function y(e) {
		if ("string" == typeof e) {
			if (!u.test(e)) throw Error(`invalid anchor "${e}"`);
			n.call(this, `#${e}`);
		}
	}
	("string" == typeof e[a] && (i = n.call(this, e[a])),
		y.call(this, e.$anchor),
		y.call(this, e.$dynamicAnchor),
		(l[t] = i));
};
/** @line 113 */
(function addRef(ref) {
	const _resolve = this.opts.uriResolver.resolve;
	ref = normalizeId(innerBaseId ? _resolve(innerBaseId, ref) : ref);
	if (schemaRefs.has(ref)) throw ambiguos(ref);
	schemaRefs.add(ref);
	let schOrRef = this.refs[ref];
	if (typeof schOrRef == "string") schOrRef = this.refs[schOrRef];
	if (typeof schOrRef == "object") {
		checkAmbiguosRef(sch, schOrRef.schema, ref);
	} else if (ref !== normalizeId(fullPath)) {
		if (ref[0] === "#") {
			checkAmbiguosRef(sch, localRefs[ref], ref);
			localRefs[ref] = sch;
		} else {
			this.refs[ref] = fullPath;
		}
	}
	return ref;
});
/** @line 113 */
(function g(w) {
	let j = this.opts.uriResolver.resolve;
	if (((w = Fe(m ? j(m, w) : w)), c.has(w))) throw u(w);
	c.add(w);
	let E = this.refs[w];
	return (
		typeof E == "string" && (E = this.refs[E]),
		typeof E == "object"
			? l(d, E.schema, w)
			: w !== Fe(f) && (w[0] === "#" ? (l(d, a[w], w), (a[w] = d)) : (this.refs[w] = f)),
		w
	);
});
/** @line 113 */
(function n(t) {
	let r = this.opts.uriResolver.resolve;
	if (((t = d(i ? r(i, t) : t)), h.has(t))) throw m(t);
	h.add(t);
	let s = this.refs[t];
	return (
		"string" == typeof s && (s = this.refs[s]),
		"object" == typeof s
			? p(e, s.schema, t)
			: t !== d(o) && ("#" === t[0] ? (p(e, f[t], t), (f[t] = e)) : (this.refs[t] = o)),
		t
	);
});
/** @line 137 */
(function addAnchor(anchor) {
	if (typeof anchor == "string") {
		if (!ANCHOR.test(anchor)) throw new Error(`invalid anchor "${anchor}"`);
		addRef.call(this, `#${anchor}`);
	}
});
/** @line 137 */
(function y(e) {
	if ("string" == typeof e) {
		if (!u.test(e)) throw Error(`invalid anchor "${e}"`);
		n.call(this, `#${e}`);
	}
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/rules.js
 * @license MIT
 */
/** @line 10 */
(function getRules() {
	const groups = {
		number: { type: "number", rules: [] },
		string: { type: "string", rules: [] },
		array: { type: "array", rules: [] },
		object: { type: "object", rules: [] },
	};
	return {
		types: { ...groups, integer: true, boolean: true, null: true },
		rules: [{ rules: [] }, groups.number, groups.string, groups.array, groups.object],
		post: { rules: [] },
		all: {},
		keywords: {},
	};
});
/** @line 10 */
(function Ha() {
	let t = {
		number: { type: "number", rules: [] },
		string: { type: "string", rules: [] },
		array: { type: "array", rules: [] },
		object: { type: "object", rules: [] },
	};
	return {
		types: { ...t, integer: !0, boolean: !0, null: !0 },
		rules: [{ rules: [] }, t.number, t.string, t.array, t.object],
		post: { rules: [] },
		all: {},
		keywords: {},
	};
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/util.js
 * @license MIT
 */
/** @line 14 */
(function alwaysValidSchema(it, schema) {
	if (typeof schema == "boolean") return schema;
	if (Object.keys(schema).length === 0) return true;
	checkUnknownRules(it, schema);
	return !schemaHasRules(schema, it.self.RULES.all);
});
/** @line 14 */
(function _a(t, e) {
	return typeof e == "boolean"
		? e
		: Object.keys(e).length === 0
			? !0
			: (ln(t, e), !dn(e, t.self.RULES.all));
});
/** @line 14 */
(function (e, t) {
	return "boolean" == typeof t
		? t
		: 0 === Object.keys(t).length || (o(e, t), !i(t, e.self.RULES.all));
});
/** @line 23 */
(function checkUnknownRules(it, schema = it.schema) {
	const { opts, self } = it;
	if (!opts.strictSchema) return;
	if (typeof schema === "boolean") return;
	const rules = self.RULES.keywords;
	for (const key in schema) {
		if (!rules[key]) checkStrictMode(it, `unknown keyword: "${key}"`);
	}
});
/** @line 23 */
(function ln(t, e = t.schema) {
	let { opts: r, self: s } = t;
	if (!r.strictSchema || typeof e == "boolean") return;
	let n = s.RULES.keywords;
	for (let o in e) n[o] || mn(t, `unknown keyword: "${o}"`);
});
/** @line 23 */
(function o(e, t = e.schema) {
	let { opts: r, self: s } = e;
	if (!r.strictSchema || "boolean" == typeof t) return;
	let a = s.RULES.keywords;
	for (let r in t) a[r] || m(e, `unknown keyword: "${r}"`);
});
/** @line 36 */
(function dn(t, e) {
	if (typeof t == "boolean") return !t;
	for (let r in t) if (e[r]) return !0;
	return !1;
});
/** @line 36 */
(function i(e, t) {
	if ("boolean" == typeof e) return !e;
	for (let r in e) if (t[r]) return !0;
	return !1;
});
/** @line 45 */
(function schemaHasRulesButRef(schema, RULES) {
	if (typeof schema == "boolean") return !schema;
	for (const key in schema) if (key !== "$ref" && RULES.all[key]) return true;
	return false;
});
/** @line 45 */
(function $a(t, e) {
	if (typeof t == "boolean") return !t;
	for (let r in t) if (r !== "$ref" && e.all[r]) return !0;
	return !1;
});
/** @line 45 */
(function (e, t) {
	if ("boolean" == typeof e) return !e;
	for (let r in e) if ("$ref" !== r && t.all[r]) return !0;
	return !1;
});
/** @line 54 */
(function schemaRefOrVal({ topSchemaRef, schemaPath }, schema, keyword, $data) {
	if (!$data) {
		if (typeof schema == "number" || typeof schema == "boolean") return schema;
		if (typeof schema == "string") return (0, codegen_1._)`${schema}`;
	}
	return (0, codegen_1._)`${topSchemaRef}${schemaPath}${(0, codegen_1.getProperty)(keyword)}`;
});
/** @line 54 */
(function ({ topSchemaRef: e, schemaPath: t }, r, a, o) {
	if (!o) {
		if ("number" == typeof r || "boolean" == typeof r) return r;
		if ("string" == typeof r) return (0, s._)`${r}`;
	}
	return (0, s._)`${e}${t}${(0, s.getProperty)(a)}`;
});
/** @line 92 */
(function makeMergeEvaluated({ mergeNames, mergeToName, mergeValues, resultToName }) {
	return (gen, from, to, toName) => {
		const res =
			to === void 0
				? from
				: to instanceof codegen_1.Name
					? (from instanceof codegen_1.Name
							? mergeNames(gen, from, to)
							: mergeToName(gen, from, to),
						to)
					: from instanceof codegen_1.Name
						? (mergeToName(gen, to, from), from)
						: mergeValues(from, to);
		return toName === codegen_1.Name && !(res instanceof codegen_1.Name)
			? resultToName(gen, res)
			: res;
	};
});
/** @line 92 */
(function u({ mergeNames: e, mergeToName: t, mergeValues: r, resultToName: a }) {
	return (o, i, n, l) => {
		let d =
			void 0 === n
				? i
				: n instanceof s.Name
					? (i instanceof s.Name ? e(o, i, n) : t(o, i, n), n)
					: i instanceof s.Name
						? (t(o, n, i), i)
						: r(i, n);
		return l !== s.Name || d instanceof s.Name ? d : a(o, d);
	};
});
/** @line 93 */
(gen, from, to, toName) => {
	const res =
		to === void 0
			? from
			: to instanceof codegen_1.Name
				? (from instanceof codegen_1.Name ? mergeNames(gen, from, to) : mergeToName(gen, from, to),
					to)
				: from instanceof codegen_1.Name
					? (mergeToName(gen, to, from), from)
					: mergeValues(from, to);
	return toName === codegen_1.Name && !(res instanceof codegen_1.Name)
		? resultToName(gen, res)
		: res;
};
/** @line 93 */
(o, i, n, l) => {
	let d =
		void 0 === n
			? i
			: n instanceof s.Name
				? (i instanceof s.Name ? e(o, i, n) : t(o, i, n), n)
				: i instanceof s.Name
					? (t(o, n, i), i)
					: r(i, n);
	return l !== s.Name || d instanceof s.Name ? d : a(o, d);
};
/** @line 106 */
(gen, from, to) =>
	gen.if((0, codegen_1._)`${to} !== true && ${from} !== undefined`, () => {
		gen.if(
			(0, codegen_1._)`${from} === true`,
			() => gen.assign(to, true),
			() =>
				gen
					.assign(to, (0, codegen_1._)`${to} || {}`)
					.code((0, codegen_1._)`Object.assign(${to}, ${from})`),
		);
	});
/** @line 106 */
(t, e, r) =>
	t.if((0, C._)`${r} !== true && ${e} !== undefined`, () => {
		t.if(
			(0, C._)`${e} === true`,
			() => t.assign(r, !0),
			() => t.assign(r, (0, C._)`${r} || {}`).code((0, C._)`Object.assign(${r}, ${e})`),
		);
	});
/** @line 106 */
() => {
	gen.if(
		(0, codegen_1._)`${from} === true`,
		() => gen.assign(to, true),
		() =>
			gen
				.assign(to, (0, codegen_1._)`${to} || {}`)
				.code((0, codegen_1._)`Object.assign(${to}, ${from})`),
	);
};
/** @line 106 */
() => {
	t.if(
		(0, C._)`${e} === true`,
		() => t.assign(r, !0),
		() => t.assign(r, (0, C._)`${r} || {}`).code((0, C._)`Object.assign(${r}, ${e})`),
	);
};
/** @line 107 */
() =>
	gen
		.assign(to, (0, codegen_1._)`${to} || {}`)
		.code((0, codegen_1._)`Object.assign(${to}, ${from})`);
/** @line 109 */
(gen, from, to) =>
	gen.if((0, codegen_1._)`${to} !== true`, () => {
		if (from === true) {
			gen.assign(to, true);
		} else {
			gen.assign(to, (0, codegen_1._)`${to} || {}`);
			setEvaluated(gen, to, from);
		}
	});
/** @line 109 */
(t, e, r) =>
	t.if((0, C._)`${r} !== true`, () => {
		e === !0 ? t.assign(r, !0) : (t.assign(r, (0, C._)`${r} || {}`), qr(t, r, e));
	});
/** @line 109 */
(e, t, r) =>
	e.if((0, s._)`${r} !== true`, () => {
		!0 === t ? e.assign(r, !0) : (e.assign(r, (0, s._)`${r} || {}`), h(e, r, t));
	});
/** @line 109 */
() => {
	if (from === true) {
		gen.assign(to, true);
	} else {
		gen.assign(to, (0, codegen_1._)`${to} || {}`);
		setEvaluated(gen, to, from);
	}
};
/** @line 109 */
() => {
	e === !0 ? t.assign(r, !0) : (t.assign(r, (0, C._)`${r} || {}`), qr(t, r, e));
};
/** @line 109 */
() => {
	!0 === t ? e.assign(r, !0) : (e.assign(r, (0, s._)`${r} || {}`), h(e, r, t));
};
/** @line 122 */
(gen, from, to) =>
	gen.if((0, codegen_1._)`${to} !== true && ${from} !== undefined`, () =>
		gen.assign(to, (0, codegen_1._)`${from} === true ? true : ${to} > ${from} ? ${to} : ${from}`),
	);
/** @line 123 */
(gen, from, to) =>
	gen.if((0, codegen_1._)`${to} !== true`, () =>
		gen.assign(to, from === true ? true : (0, codegen_1._)`${to} > ${from} ? ${to} : ${from}`),
	);
/** @line 123 */
(t, e, r) =>
	t.if((0, C._)`${r} !== true`, () =>
		t.assign(r, e === !0 ? !0 : (0, C._)`${r} > ${e} ? ${r} : ${e}`),
	);
/** @line 123 */
(e, t, r) =>
	e.if((0, s._)`${r} !== true`, () => e.assign(r, !0 === t || (0, s._)`${r} > ${t} ? ${r} : ${t}`));
/** @line 123 */
() => gen.assign(to, from === true ? true : (0, codegen_1._)`${to} > ${from} ? ${to} : ${from}`);
/** @line 123 */
() => t.assign(r, e === !0 ? !0 : (0, C._)`${r} > ${e} ? ${r} : ${e}`);
/** @line 123 */
() => e.assign(r, !0 === t || (0, s._)`${r} > ${t} ? ${r} : ${t}`);
/** @line 128 */
(function evaluatedPropsToName(gen, ps) {
	if (ps === true) return gen.var("props", true);
	const props = gen.var("props", (0, codegen_1._)`{}`);
	if (ps !== void 0) setEvaluated(gen, props, ps);
	return props;
});
/** @line 128 */
(function hn(t, e) {
	if (e === !0) return t.var("props", !0);
	let r = t.var("props", (0, C._)`{}`);
	return (e !== void 0 && qr(t, r, e), r);
});
/** @line 128 */
(function f(e, t) {
	if (!0 === t) return e.var("props", !0);
	let r = e.var("props", (0, s._)`{}`);
	return (void 0 !== t && h(e, r, t), r);
});
/** @line 137 */
(function setEvaluated(gen, props, ps) {
	Object.keys(ps).forEach((p) =>
		gen.assign((0, codegen_1._)`${props}${(0, codegen_1.getProperty)(p)}`, true),
	);
});
/** @line 137 */
(function qr(t, e, r) {
	Object.keys(r).forEach((s) => t.assign((0, C._)`${e}${(0, C.getProperty)(s)}`, !0));
});
/** @line 142 */
(function useFunc(gen, f) {
	return gen.scopeValue("func", {
		ref: f,
		code: snippets[f.code] || (snippets[f.code] = new code_1._Code(f.code)),
	});
});
/** @line 154 */
(function getErrorPath(dataProp, dataPropType, jsPropertySyntax) {
	if (dataProp instanceof codegen_1.Name) {
		const isNumber = dataPropType === Type.Num;
		return jsPropertySyntax
			? isNumber
				? (0, codegen_1._)`"[" + ${dataProp} + "]"`
				: (0, codegen_1._)`"['" + ${dataProp} + "']"`
			: isNumber
				? (0, codegen_1._)`"/" + ${dataProp}`
				: (0, codegen_1._)`"/" + ${dataProp}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
	}
	return jsPropertySyntax
		? (0, codegen_1.getProperty)(dataProp).toString()
		: "/" + escapeJsonPointer(dataProp);
});
/** @line 169 */
(function checkStrictMode(it, msg, mode = it.opts.strictSchema) {
	if (!mode) return;
	msg = `strict mode: ${msg}`;
	if (mode === true) throw new Error(msg);
	it.self.logger.warn(msg);
});
/** @line 169 */
(function mn(t, e, r = t.opts.strictSchema) {
	if (r) {
		if (((e = `strict mode: ${e}`), r === !0)) throw new Error(e);
		t.self.logger.warn(e);
	}
});
/** @line 169 */
(function m(e, t, r = e.opts.strictSchema) {
	if (r) {
		if (((t = `strict mode: ${t}`), !0 === r)) throw Error(t);
		e.self.logger.warn(t);
	}
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/validate/applicability.js
 * @license MIT
 */
/** @line 13 */
(function shouldUseRule(schema, rule) {
	var _a;
	return (
		schema[rule.keyword] !== void 0 ||
		((_a = rule.definition.implements) === null || _a === void 0
			? void 0
			: _a.some((kwd) => schema[kwd] !== void 0))
	);
});
/** @line 13 */
(function r(e, t) {
	var r;
	return (
		void 0 !== e[t.keyword] ||
		(null == (r = t.definition.implements) ? void 0 : r.some((t) => void 0 !== e[t]))
	);
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/validate/boolSchema.js
 * @license MIT
 */
/** @line 10 */
(function topBoolOrEmptySchema(it) {
	const { gen, schema, validateName } = it;
	if (schema === false) {
		falseSchemaError(it, false);
	} else if (typeof schema == "object" && schema.$async === true) {
		gen.return(names_1.default.data);
	} else {
		gen.assign((0, codegen_1._)`${validateName}.errors`, null);
		gen.return(true);
	}
});
/** @line 10 */
(function Fa(t) {
	let { gen: e, schema: r, validateName: s } = t;
	r === !1
		? _n(t, !1)
		: typeof r == "object" && r.$async === !0
			? e.return(Ma.default.data)
			: (e.assign((0, Da._)`${s}.errors`, null), e.return(!0));
});
/** @line 10 */
(function (e) {
	let { gen: t, schema: a, validateName: i } = e;
	!1 === a
		? o(e, !1)
		: "object" == typeof a && !0 === a.$async
			? t.return(s.default.data)
			: (t.assign((0, r._)`${i}.errors`, null), t.return(!0));
});
/** @line 24 */
(function boolOrEmptySchema(it, valid) {
	const { gen, schema } = it;
	if (schema === false) {
		gen.var(valid, false);
		falseSchemaError(it);
	} else {
		gen.var(valid, true);
	}
});
/** @line 24 */
(function Va(t, e) {
	let { gen: r, schema: s } = t;
	s === !1 ? (r.var(e, !1), _n(t)) : r.var(e, !0);
});
/** @line 24 */
(function (e, t) {
	let { gen: r, schema: s } = e;
	!1 === s ? (r.var(t, !1), o(e)) : r.var(t, !0);
});
/** @line 35 */
(function falseSchemaError(it, overrideAllErrors) {
	const { gen, data } = it;
	const cxt = {
		gen,
		keyword: "false schema",
		data,
		schema: false,
		schemaCode: false,
		schemaValue: false,
		params: {},
		it,
	};
	(0, errors_1.reportError)(cxt, boolError, void 0, overrideAllErrors);
});
/** @line 35 */
(function _n(t, e) {
	let { gen: r, data: s } = t,
		n = {
			gen: r,
			keyword: "false schema",
			data: s,
			schema: !1,
			schemaCode: !1,
			schemaValue: !1,
			params: {},
			it: t,
		};
	(0, Aa.reportError)(n, xa, void 0, e);
});
/** @line 35 */
(function o(e, r) {
	let { gen: s, data: o } = e;
	(0, t.reportError)(
		{
			gen: s,
			keyword: "false schema",
			data: o,
			schema: !1,
			schemaCode: !1,
			schemaValue: !1,
			params: {},
			it: e,
		},
		a,
		void 0,
		r,
	);
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/validate/dataType.js
 * @license MIT
 */
/** @line 14 */
(function getSchemaTypes(schema) {
	const types = getJSONTypes(schema.type);
	const hasNull = types.includes("null");
	if (hasNull) {
		if (schema.nullable === false) throw new Error("type: null contradicts nullable: false");
	} else {
		if (!types.length && schema.nullable !== void 0) {
			throw new Error('"nullable" cannot be used without "type"');
		}
		if (schema.nullable === true) types.push("null");
	}
	return types;
});
/** @line 14 */
(function Wa(t) {
	let e = En(t.type);
	if (e.includes("null")) {
		if (t.nullable === !1) throw new Error("type: null contradicts nullable: false");
	} else {
		if (!e.length && t.nullable !== void 0)
			throw new Error('"nullable" cannot be used without "type"');
		t.nullable === !0 && e.push("null");
	}
	return e;
});
/** @line 14 */
(function (e) {
	let t = l(e.type);
	if (t.includes("null")) {
		if (!1 === e.nullable) throw Error("type: null contradicts nullable: false");
	} else {
		if (!t.length && void 0 !== e.nullable) throw Error('"nullable" cannot be used without "type"');
		!0 === e.nullable && t.push("null");
	}
	return t;
});
/** @line 32 */
(function getJSONTypes(ts) {
	const types = Array.isArray(ts) ? ts : ts ? [ts] : [];
	if (types.every(rules_1.isJSONType)) return types;
	throw new Error("type must be JSONType or JSONType[]: " + types.join(","));
});
/** @line 32 */
(function l(e) {
	let t = Array.isArray(e) ? e : e ? [e] : [];
	if (t.every(s.isJSONType)) return t;
	throw Error("type must be JSONType or JSONType[]: " + t.join(","));
});
/** @line 39 */
(function coerceAndCheckDataType(it, types) {
	const { gen, data, opts } = it;
	const coerceTo = coerceToTypes(types, opts.coerceTypes);
	const checkTypes =
		types.length > 0 &&
		!(
			coerceTo.length === 0 &&
			types.length === 1 &&
			(0, applicability_1.schemaHasRulesForType)(it, types[0])
		);
	if (checkTypes) {
		const wrongType = checkDataTypes(types, data, opts.strictNumbers, DataType.Wrong);
		gen.if(wrongType, () => {
			if (coerceTo.length) coerceData(it, types, coerceTo);
			else reportTypeError(it);
		});
	}
	return checkTypes;
});
/** @line 39 */
(function Qa(t, e) {
	let { gen: r, data: s, opts: n } = t,
		o = Za(e, n.coerceTypes),
		i =
			e.length > 0 && !(o.length === 0 && e.length === 1 && (0, Ja.schemaHasRulesForType)(t, e[0]));
	if (i) {
		let a = Cr(e, s, n.strictNumbers, Me.Wrong);
		r.if(a, () => {
			o.length ? Xa(t, e, o) : Ar(t);
		});
	}
	return i;
});
/** @line 39 */
(function (e, t) {
	var s, o;
	let { gen: n, data: l, opts: u } = e,
		c =
			((s = t),
			(o = u.coerceTypes) ? s.filter((e) => d.has(e) || ("array" === o && "array" === e)) : []),
		f =
			t.length > 0 && !(0 === c.length && 1 === t.length && (0, a.schemaHasRulesForType)(e, t[0]));
	if (f) {
		let s = h(t, l, u.strictNumbers, r.Wrong);
		n.if(s, () => {
			c.length
				? (function (e, t, r) {
						let { gen: s, data: a, opts: o } = e,
							n = s.let("dataType", (0, i._)`typeof ${a}`),
							l = s.let("coerced", (0, i._)`undefined`);
						for (let e of ("array" === o.coerceTypes &&
							s.if((0, i._)`${n} == 'object' && Array.isArray(${a}) && ${a}.length == 1`, () =>
								s
									.assign(a, (0, i._)`${a}[0]`)
									.assign(n, (0, i._)`typeof ${a}`)
									.if(h(t, a, o.strictNumbers), () => s.assign(l, a)),
							),
						s.if((0, i._)`${l} !== undefined`),
						r))
							(d.has(e) || ("array" === e && "array" === o.coerceTypes)) &&
								(function (e) {
									switch (e) {
										case "string":
											s.elseIf((0, i._)`${n} == "number" || ${n} == "boolean"`)
												.assign(l, (0, i._)`"" + ${a}`)
												.elseIf((0, i._)`${a} === null`)
												.assign(l, (0, i._)`""`);
											return;
										case "number":
											s.elseIf((0, i._)`${n} == "boolean" || ${a} === null
              || (${n} == "string" && ${a} && ${a} == +${a})`).assign(l, (0, i._)`+${a}`);
											return;
										case "integer":
											s.elseIf((0, i._)`${n} === "boolean" || ${a} === null
              || (${n} === "string" && ${a} && ${a} == +${a} && !(${a} % 1))`).assign(
												l,
												(0, i._)`+${a}`,
											);
											return;
										case "boolean":
											s.elseIf((0, i._)`${a} === "false" || ${a} === 0 || ${a} === null`)
												.assign(l, !1)
												.elseIf((0, i._)`${a} === "true" || ${a} === 1`)
												.assign(l, !0);
											return;
										case "null":
											(s.elseIf((0, i._)`${a} === "" || ${a} === 0 || ${a} === false`),
												s.assign(l, null));
											return;
										case "array":
											s.elseIf((0, i._)`${n} === "string" || ${n} === "number"
              || ${n} === "boolean" || ${a} === null`).assign(l, (0, i._)`[${a}]`);
									}
								})(e);
						(s.else(),
							g(e),
							s.endIf(),
							s.if((0, i._)`${l} !== undefined`, () => {
								(s.assign(a, l),
									(function ({ gen: e, parentData: t, parentDataProperty: r }, s) {
										e.if((0, i._)`${t} !== undefined`, () => e.assign((0, i._)`${t}[${r}]`, s));
									})(e, l));
							}));
					})(e, t, c)
				: g(e);
		});
	}
	return f;
});
/** @line 46 */
() => {
	c.length
		? (function (e, t, r) {
				let { gen: s, data: a, opts: o } = e,
					n = s.let("dataType", (0, i._)`typeof ${a}`),
					l = s.let("coerced", (0, i._)`undefined`);
				for (let e of ("array" === o.coerceTypes &&
					s.if((0, i._)`${n} == 'object' && Array.isArray(${a}) && ${a}.length == 1`, () =>
						s
							.assign(a, (0, i._)`${a}[0]`)
							.assign(n, (0, i._)`typeof ${a}`)
							.if(h(t, a, o.strictNumbers), () => s.assign(l, a)),
					),
				s.if((0, i._)`${l} !== undefined`),
				r))
					(d.has(e) || ("array" === e && "array" === o.coerceTypes)) &&
						(function (e) {
							switch (e) {
								case "string":
									s.elseIf((0, i._)`${n} == "number" || ${n} == "boolean"`)
										.assign(l, (0, i._)`"" + ${a}`)
										.elseIf((0, i._)`${a} === null`)
										.assign(l, (0, i._)`""`);
									return;
								case "number":
									s.elseIf((0, i._)`${n} == "boolean" || ${a} === null
              || (${n} == "string" && ${a} && ${a} == +${a})`).assign(l, (0, i._)`+${a}`);
									return;
								case "integer":
									s.elseIf((0, i._)`${n} === "boolean" || ${a} === null
              || (${n} === "string" && ${a} && ${a} == +${a} && !(${a} % 1))`).assign(
										l,
										(0, i._)`+${a}`,
									);
									return;
								case "boolean":
									s.elseIf((0, i._)`${a} === "false" || ${a} === 0 || ${a} === null`)
										.assign(l, !1)
										.elseIf((0, i._)`${a} === "true" || ${a} === 1`)
										.assign(l, !0);
									return;
								case "null":
									(s.elseIf((0, i._)`${a} === "" || ${a} === 0 || ${a} === false`),
										s.assign(l, null));
									return;
								case "array":
									s.elseIf((0, i._)`${n} === "string" || ${n} === "number"
              || ${n} === "boolean" || ${a} === null`).assign(l, (0, i._)`[${a}]`);
							}
						})(e);
				(s.else(),
					g(e),
					s.endIf(),
					s.if((0, i._)`${l} !== undefined`, () => {
						(s.assign(a, l),
							(function ({ gen: e, parentData: t, parentDataProperty: r }, s) {
								e.if((0, i._)`${t} !== undefined`, () => e.assign((0, i._)`${t}[${r}]`, s));
							})(e, l));
					}));
			})(e, t, c)
		: g(e);
};
/** @line 62 */
(function coerceData(it, types, coerceTo) {
	const { gen, data, opts } = it;
	const dataType = gen.let("dataType", (0, codegen_1._)`typeof ${data}`);
	const coerced = gen.let("coerced", (0, codegen_1._)`undefined`);
	if (opts.coerceTypes === "array") {
		gen.if(
			(0, codegen_1._)`${dataType} == 'object' && Array.isArray(${data}) && ${data}.length == 1`,
			() =>
				gen
					.assign(data, (0, codegen_1._)`${data}[0]`)
					.assign(dataType, (0, codegen_1._)`typeof ${data}`)
					.if(checkDataTypes(types, data, opts.strictNumbers), () => gen.assign(coerced, data)),
		);
	}
	gen.if((0, codegen_1._)`${coerced} !== undefined`);
	for (const t of coerceTo) {
		if (COERCIBLE.has(t) || (t === "array" && opts.coerceTypes === "array")) {
			coerceSpecificType(t);
		}
	}
	gen.else();
	reportTypeError(it);
	gen.endIf();
	gen.if((0, codegen_1._)`${coerced} !== undefined`, () => {
		gen.assign(data, coerced);
		assignParentData(it, coerced);
	});
	function coerceSpecificType(t) {
		switch (t) {
			case "string":
				gen
					.elseIf((0, codegen_1._)`${dataType} == "number" || ${dataType} == "boolean"`)
					.assign(coerced, (0, codegen_1._)`"" + ${data}`)
					.elseIf((0, codegen_1._)`${data} === null`)
					.assign(coerced, (0, codegen_1._)`""`);
				return;
			case "number":
				gen
					.elseIf((0, codegen_1._)`${dataType} == "boolean" || ${data} === null
              || (${dataType} == "string" && ${data} && ${data} == +${data})`)
					.assign(coerced, (0, codegen_1._)`+${data}`);
				return;
			case "integer":
				gen
					.elseIf((0, codegen_1._)`${dataType} === "boolean" || ${data} === null
              || (${dataType} === "string" && ${data} && ${data} == +${data} && !(${data} % 1))`)
					.assign(coerced, (0, codegen_1._)`+${data}`);
				return;
			case "boolean":
				gen
					.elseIf((0, codegen_1._)`${data} === "false" || ${data} === 0 || ${data} === null`)
					.assign(coerced, false)
					.elseIf((0, codegen_1._)`${data} === "true" || ${data} === 1`)
					.assign(coerced, true);
				return;
			case "null":
				gen.elseIf((0, codegen_1._)`${data} === "" || ${data} === 0 || ${data} === false`);
				gen.assign(coerced, null);
				return;
			case "array":
				gen
					.elseIf((0, codegen_1._)`${dataType} === "string" || ${dataType} === "number"
              || ${dataType} === "boolean" || ${data} === null`)
					.assign(coerced, (0, codegen_1._)`[${data}]`);
		}
	}
});
/** @line 62 */
(function Xa(t, e, r) {
	let { gen: s, data: n, opts: o } = t,
		i = s.let("dataType", (0, S._)`typeof ${n}`),
		a = s.let("coerced", (0, S._)`undefined`);
	(o.coerceTypes === "array" &&
		s.if((0, S._)`${i} == 'object' && Array.isArray(${n}) && ${n}.length == 1`, () =>
			s
				.assign(n, (0, S._)`${n}[0]`)
				.assign(i, (0, S._)`typeof ${n}`)
				.if(Cr(e, n, o.strictNumbers), () => s.assign(a, n)),
		),
		s.if((0, S._)`${a} !== undefined`));
	for (let l of r) (Sn.has(l) || (l === "array" && o.coerceTypes === "array")) && c(l);
	(s.else(),
		Ar(t),
		s.endIf(),
		s.if((0, S._)`${a} !== undefined`, () => {
			(s.assign(n, a), Ya(t, a));
		}));
	function c(l) {
		switch (l) {
			case "string":
				s.elseIf((0, S._)`${i} == "number" || ${i} == "boolean"`)
					.assign(a, (0, S._)`"" + ${n}`)
					.elseIf((0, S._)`${n} === null`)
					.assign(a, (0, S._)`""`);
				return;
			case "number":
				s.elseIf((0, S._)`${i} == "boolean" || ${n} === null
              || (${i} == "string" && ${n} && ${n} == +${n})`).assign(a, (0, S._)`+${n}`);
				return;
			case "integer":
				s.elseIf((0, S._)`${i} === "boolean" || ${n} === null
              || (${i} === "string" && ${n} && ${n} == +${n} && !(${n} % 1))`).assign(
					a,
					(0, S._)`+${n}`,
				);
				return;
			case "boolean":
				s.elseIf((0, S._)`${n} === "false" || ${n} === 0 || ${n} === null`)
					.assign(a, !1)
					.elseIf((0, S._)`${n} === "true" || ${n} === 1`)
					.assign(a, !0);
				return;
			case "null":
				(s.elseIf((0, S._)`${n} === "" || ${n} === 0 || ${n} === false`), s.assign(a, null));
				return;
			case "array":
				s.elseIf((0, S._)`${i} === "string" || ${i} === "number"
              || ${i} === "boolean" || ${n} === null`).assign(a, (0, S._)`[${n}]`);
		}
	}
});
/** @line 67 */
() =>
	gen
		.assign(data, (0, codegen_1._)`${data}[0]`)
		.assign(dataType, (0, codegen_1._)`typeof ${data}`)
		.if(checkDataTypes(types, data, opts.strictNumbers), () => gen.assign(coerced, data));
/** @line 81 */
() => {
	(s.assign(a, l),
		(function ({ gen: e, parentData: t, parentDataProperty: r }, s) {
			e.if((0, i._)`${t} !== undefined`, () => e.assign((0, i._)`${t}[${r}]`, s));
		})(e, l));
};
/** @line 85 */
(function coerceSpecificType(t) {
	switch (t) {
		case "string":
			gen
				.elseIf((0, codegen_1._)`${dataType} == "number" || ${dataType} == "boolean"`)
				.assign(coerced, (0, codegen_1._)`"" + ${data}`)
				.elseIf((0, codegen_1._)`${data} === null`)
				.assign(coerced, (0, codegen_1._)`""`);
			return;
		case "number":
			gen
				.elseIf((0, codegen_1._)`${dataType} == "boolean" || ${data} === null
              || (${dataType} == "string" && ${data} && ${data} == +${data})`)
				.assign(coerced, (0, codegen_1._)`+${data}`);
			return;
		case "integer":
			gen
				.elseIf((0, codegen_1._)`${dataType} === "boolean" || ${data} === null
              || (${dataType} === "string" && ${data} && ${data} == +${data} && !(${data} % 1))`)
				.assign(coerced, (0, codegen_1._)`+${data}`);
			return;
		case "boolean":
			gen
				.elseIf((0, codegen_1._)`${data} === "false" || ${data} === 0 || ${data} === null`)
				.assign(coerced, false)
				.elseIf((0, codegen_1._)`${data} === "true" || ${data} === 1`)
				.assign(coerced, true);
			return;
		case "null":
			gen.elseIf((0, codegen_1._)`${data} === "" || ${data} === 0 || ${data} === false`);
			gen.assign(coerced, null);
			return;
		case "array":
			gen
				.elseIf((0, codegen_1._)`${dataType} === "string" || ${dataType} === "number"
              || ${dataType} === "boolean" || ${data} === null`)
				.assign(coerced, (0, codegen_1._)`[${data}]`);
	}
});
/** @line 129 */
(function checkDataType(dataType, data, strictNums, correct = DataType.Correct) {
	const EQ = correct === DataType.Correct ? codegen_1.operators.EQ : codegen_1.operators.NEQ;
	let cond;
	switch (dataType) {
		case "null":
			return (0, codegen_1._)`${data} ${EQ} null`;
		case "array":
			cond = (0, codegen_1._)`Array.isArray(${data})`;
			break;
		case "object":
			cond = (0, codegen_1._)`${data} && typeof ${data} == "object" && !Array.isArray(${data})`;
			break;
		case "integer":
			cond = numCond((0, codegen_1._)`!(${data} % 1) && !isNaN(${data})`);
			break;
		case "number":
			cond = numCond();
			break;
		default:
			return (0, codegen_1._)`typeof ${data} ${EQ} ${dataType}`;
	}
	return correct === DataType.Correct ? cond : (0, codegen_1.not)(cond);
	function numCond(_cond = codegen_1.nil) {
		return (0, codegen_1.and)(
			(0, codegen_1._)`typeof ${data} == "number"`,
			_cond,
			strictNums ? (0, codegen_1._)`isFinite(${data})` : codegen_1.nil,
		);
	}
});
/** @line 129 */
(function Tr(t, e, r, s = Me.Correct) {
	let n = s === Me.Correct ? S.operators.EQ : S.operators.NEQ,
		o;
	switch (t) {
		case "null":
			return (0, S._)`${e} ${n} null`;
		case "array":
			o = (0, S._)`Array.isArray(${e})`;
			break;
		case "object":
			o = (0, S._)`${e} && typeof ${e} == "object" && !Array.isArray(${e})`;
			break;
		case "integer":
			o = i((0, S._)`!(${e} % 1) && !isNaN(${e})`);
			break;
		case "number":
			o = i();
			break;
		default:
			return (0, S._)`typeof ${e} ${n} ${t}`;
	}
	return s === Me.Correct ? o : (0, S.not)(o);
	function i(a = S.nil) {
		return (0, S.and)((0, S._)`typeof ${e} == "number"`, a, r ? (0, S._)`isFinite(${e})` : S.nil);
	}
});
/** @line 129 */
(function u(e, t, s, a = r.Correct) {
	let o,
		n = a === r.Correct ? i.operators.EQ : i.operators.NEQ;
	switch (e) {
		case "null":
			return (0, i._)`${t} ${n} null`;
		case "array":
			o = (0, i._)`Array.isArray(${t})`;
			break;
		case "object":
			o = (0, i._)`${t} && typeof ${t} == "object" && !Array.isArray(${t})`;
			break;
		case "integer":
			o = l((0, i._)`!(${t} % 1) && !isNaN(${t})`);
			break;
		case "number":
			o = l();
			break;
		default:
			return (0, i._)`typeof ${t} ${n} ${e}`;
	}
	return a === r.Correct ? o : (0, i.not)(o);
	function l(e = i.nil) {
		return (0, i.and)((0, i._)`typeof ${t} == "number"`, e, s ? (0, i._)`isFinite(${t})` : i.nil);
	}
});
/** @line 151 */
(function numCond(_cond = codegen_1.nil) {
	return (0, codegen_1.and)(
		(0, codegen_1._)`typeof ${data} == "number"`,
		_cond,
		strictNums ? (0, codegen_1._)`isFinite(${data})` : codegen_1.nil,
	);
});
/** @line 156 */
(function checkDataTypes(dataTypes, data, strictNums, correct) {
	if (dataTypes.length === 1) {
		return checkDataType(dataTypes[0], data, strictNums, correct);
	}
	let cond;
	const types = (0, util_1.toHash)(dataTypes);
	if (types.array && types.object) {
		const notObj = (0, codegen_1._)`typeof ${data} != "object"`;
		cond = types.null ? notObj : (0, codegen_1._)`!${data} || ${notObj}`;
		delete types.null;
		delete types.array;
		delete types.object;
	} else {
		cond = codegen_1.nil;
	}
	if (types.number) delete types.integer;
	for (const t in types)
		cond = (0, codegen_1.and)(cond, checkDataType(t, data, strictNums, correct));
	return cond;
});
/** @line 156 */
(function Cr(t, e, r, s) {
	if (t.length === 1) return Tr(t[0], e, r, s);
	let n,
		o = (0, bn.toHash)(t);
	if (o.array && o.object) {
		let i = (0, S._)`typeof ${e} != "object"`;
		((n = o.null ? i : (0, S._)`!${e} || ${i}`), delete o.null, delete o.array, delete o.object);
	} else n = S.nil;
	o.number && delete o.integer;
	for (let i in o) n = (0, S.and)(n, Tr(i, e, r, s));
	return n;
});
/** @line 156 */
(function h(e, t, r, s) {
	let a;
	if (1 === e.length) return u(e[0], t, r, s);
	let o = (0, n.toHash)(e);
	if (o.array && o.object) {
		let e = (0, i._)`typeof ${t} != "object"`;
		((a = o.null ? e : (0, i._)`!${t} || ${e}`), delete o.null, delete o.array, delete o.object);
	} else a = i.nil;
	for (let e in (o.number && delete o.integer, o)) a = (0, i.and)(a, u(e, t, r, s));
	return a;
});
/** @line 183 */
(function g(e) {
	let t = (function (e) {
		let { gen: t, data: r, schema: s } = e,
			a = (0, n.schemaRefOrVal)(e, s, "type");
		return {
			gen: t,
			keyword: "type",
			data: r,
			schema: s.type,
			schemaCode: a,
			schemaValue: a,
			parentSchema: s,
			params: {},
			it: e,
		};
	})(e);
	(0, o.reportError)(t, m);
});
/** @line 188 */
(function getTypeErrorContext(it) {
	const { gen, data, schema } = it;
	const schemaCode = (0, util_1.schemaRefOrVal)(it, schema, "type");
	return {
		gen,
		keyword: "type",
		data,
		schema: schema.type,
		schemaCode,
		schemaValue: schemaCode,
		parentSchema: schema,
		params: {},
		it,
	};
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/validate/defaults.js
 * @license MIT
 */
/** @line 6 */
(function assignDefaults(it, ty) {
	const { properties, items } = it.schema;
	if (ty === "object" && properties) {
		for (const key in properties) {
			assignDefault(it, key, properties[key].default);
		}
	} else if (ty === "array" && Array.isArray(items)) {
		items.forEach((sch, i) => assignDefault(it, i, sch.default));
	}
});
/** @line 6 */
(function sc(t, e) {
	let { properties: r, items: s } = t.schema;
	if (e === "object" && r) for (let n in r) Pn(t, n, r[n].default);
	else e === "array" && Array.isArray(s) && s.forEach((n, o) => Pn(t, o, n.default));
});
/** @line 6 */
(function (e, t) {
	let { properties: r, items: a } = e.schema;
	if ("object" === t && r) for (let t in r) s(e, t, r[t].default);
	else "array" === t && Array.isArray(a) && a.forEach((t, r) => s(e, r, t.default));
});
/** @line 18 */
(function assignDefault(it, prop, defaultValue) {
	const { gen, compositeRule, data, opts } = it;
	if (defaultValue === void 0) return;
	const childData = (0, codegen_1._)`${data}${(0, codegen_1.getProperty)(prop)}`;
	if (compositeRule) {
		(0, util_1.checkStrictMode)(it, `default is ignored for: ${childData}`);
		return;
	}
	let condition = (0, codegen_1._)`${childData} === undefined`;
	if (opts.useDefaults === "empty") {
		condition = (0, codegen_1._)`${condition} || ${childData} === null || ${childData} === ""`;
	}
	gen.if(condition, (0, codegen_1._)`${childData} = ${(0, codegen_1.stringify)(defaultValue)}`);
});
/** @line 18 */
(function Pn(t, e, r) {
	let { gen: s, compositeRule: n, data: o, opts: i } = t;
	if (r === void 0) return;
	let a = (0, xe._)`${o}${(0, xe.getProperty)(e)}`;
	if (n) {
		(0, rc.checkStrictMode)(t, `default is ignored for: ${a}`);
		return;
	}
	let c = (0, xe._)`${a} === undefined`;
	(i.useDefaults === "empty" && (c = (0, xe._)`${c} || ${a} === null || ${a} === ""`),
		s.if(c, (0, xe._)`${a} = ${(0, xe.stringify)(r)}`));
});
/** @line 18 */
(function s(e, s, a) {
	let { gen: o, compositeRule: i, data: n, opts: l } = e;
	if (void 0 === a) return;
	let d = (0, t._)`${n}${(0, t.getProperty)(s)}`;
	if (i) return void (0, r.checkStrictMode)(e, `default is ignored for: ${d}`);
	let u = (0, t._)`${d} === undefined`;
	("empty" === l.useDefaults && (u = (0, t._)`${u} || ${d} === null || ${d} === ""`),
		o.if(u, (0, t._)`${d} = ${(0, t.stringify)(a)}`));
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/validate/index.js
 * @license MIT
 */
/** @line 17 */
(function validateFunctionCode(it) {
	if (isSchemaObj(it)) {
		checkKeywords(it);
		if (schemaCxtHasRules(it)) {
			topSchemaObjCode(it);
			return;
		}
	}
	validateFunction(it, () => (0, boolSchema_1.topBoolOrEmptySchema)(it));
});
/** @line 17 */
(function Fc(t) {
	if (Jn(t) && (Bn(t), Gn(t))) {
		Uc(t);
		return;
	}
	Ln(t, () => (0, Hn.topBoolOrEmptySchema)(t));
});
/** @line 17 */
(function (e) {
	k(e) && (N(e), S(e))
		? (function (e) {
				let { schema: t, opts: r, gen: s } = e;
				j(e, () => {
					(r.$comment && t.$comment && x(e),
						(function (e) {
							let { schema: t, opts: r } = e;
							void 0 !== t.default &&
								r.useDefaults &&
								r.strictSchema &&
								(0, y.checkStrictMode)(e, "default is ignored in the schema root");
						})(e),
						s.let(d.default.vErrors, null),
						s.let(d.default.errors, 0),
						r.unevaluated &&
							(function (e) {
								let { gen: t, validateName: r } = e;
								((e.evaluated = t.const("evaluated", (0, l._)`${r}.evaluated`)),
									t.if((0, l._)`${e.evaluated}.dynamicProps`, () =>
										t.assign((0, l._)`${e.evaluated}.props`, (0, l._)`undefined`),
									),
									t.if((0, l._)`${e.evaluated}.dynamicItems`, () =>
										t.assign((0, l._)`${e.evaluated}.items`, (0, l._)`undefined`),
									));
							})(e),
						O(e),
						(function (e) {
							let { gen: t, schemaEnv: r, validateName: s, ValidationError: a, opts: o } = e;
							r.$async
								? t.if(
										(0, l._)`${d.default.errors} === 0`,
										() => t.return(d.default.data),
										() => t.throw((0, l._)`new ${a}(${d.default.vErrors})`),
									)
								: (t.assign((0, l._)`${s}.errors`, d.default.vErrors),
									o.unevaluated &&
										(function ({ gen: e, evaluated: t, props: r, items: s }) {
											(r instanceof l.Name && e.assign((0, l._)`${t}.props`, r),
												s instanceof l.Name && e.assign((0, l._)`${t}.items`, s));
										})(e),
									t.return((0, l._)`${d.default.errors} === 0`));
						})(e));
				});
			})(e)
		: j(e, () => (0, t.topBoolOrEmptySchema)(e));
});
/** @line 28 */
(function validateFunction({ gen, validateName, schema, schemaEnv, opts }, body) {
	if (opts.code.es5) {
		gen.func(
			validateName,
			(0, codegen_1._)`${names_1.default.data}, ${names_1.default.valCxt}`,
			schemaEnv.$async,
			() => {
				gen.code((0, codegen_1._)`"use strict"; ${funcSourceUrl(schema, opts)}`);
				destructureValCxtES5(gen, opts);
				gen.code(body);
			},
		);
	} else {
		gen.func(
			validateName,
			(0, codegen_1._)`${names_1.default.data}, ${destructureValCxt(opts)}`,
			schemaEnv.$async,
			() => gen.code(funcSourceUrl(schema, opts)).code(body),
		);
	}
});
/** @line 28 */
(function Ln({ gen: t, validateName: e, schema: r, schemaEnv: s, opts: n }, o) {
	n.code.es5
		? t.func(e, (0, $._)`${v.default.data}, ${v.default.valCxt}`, s.$async, () => {
				(t.code((0, $._)`"use strict"; ${zn(r, n)}`), zc(t, n), t.code(o));
			})
		: t.func(e, (0, $._)`${v.default.data}, ${Vc(n)}`, s.$async, () => t.code(zn(r, n)).code(o));
});
/** @line 28 */
(function j({ gen: e, validateName: t, schema: r, schemaEnv: s, opts: a }, o) {
	var i;
	a.code.es5
		? e.func(t, (0, l._)`${d.default.data}, ${d.default.valCxt}`, s.$async, () => {
				(e.code((0, l._)`"use strict"; ${P(r, a)}`),
					e.if(
						d.default.valCxt,
						() => {
							(e.var(
								d.default.instancePath,
								(0, l._)`${d.default.valCxt}.${d.default.instancePath}`,
							),
								e.var(d.default.parentData, (0, l._)`${d.default.valCxt}.${d.default.parentData}`),
								e.var(
									d.default.parentDataProperty,
									(0, l._)`${d.default.valCxt}.${d.default.parentDataProperty}`,
								),
								e.var(d.default.rootData, (0, l._)`${d.default.valCxt}.${d.default.rootData}`),
								a.dynamicRef &&
									e.var(
										d.default.dynamicAnchors,
										(0, l._)`${d.default.valCxt}.${d.default.dynamicAnchors}`,
									));
						},
						() => {
							(e.var(d.default.instancePath, (0, l._)`""`),
								e.var(d.default.parentData, (0, l._)`undefined`),
								e.var(d.default.parentDataProperty, (0, l._)`undefined`),
								e.var(d.default.rootData, d.default.data),
								a.dynamicRef && e.var(d.default.dynamicAnchors, (0, l._)`{}`));
						},
					),
					e.code(o));
			})
		: e.func(
				t,
				(0,
				l._)`${d.default.data}, ${((i = a), (0, l._)`{${d.default.instancePath}="", ${d.default.parentData}, ${d.default.parentDataProperty}, ${d.default.rootData}=${d.default.data}${i.dynamicRef ? (0, l._)`, ${d.default.dynamicAnchors}={}` : l.nil}}={}`)}`,
				s.$async,
				() => e.code(P(r, a)).code(o),
			);
});
/** @line 30 */
() => {
	gen.code((0, codegen_1._)`"use strict"; ${funcSourceUrl(schema, opts)}`);
	destructureValCxtES5(gen, opts);
	gen.code(body);
};
/** @line 30 */
() => {
	(t.code((0, $._)`"use strict"; ${zn(r, n)}`), zc(t, n), t.code(o));
};
/** @line 30 */
() => {
	(e.code((0, l._)`"use strict"; ${P(r, a)}`),
		e.if(
			d.default.valCxt,
			() => {
				(e.var(d.default.instancePath, (0, l._)`${d.default.valCxt}.${d.default.instancePath}`),
					e.var(d.default.parentData, (0, l._)`${d.default.valCxt}.${d.default.parentData}`),
					e.var(
						d.default.parentDataProperty,
						(0, l._)`${d.default.valCxt}.${d.default.parentDataProperty}`,
					),
					e.var(d.default.rootData, (0, l._)`${d.default.valCxt}.${d.default.rootData}`),
					a.dynamicRef &&
						e.var(
							d.default.dynamicAnchors,
							(0, l._)`${d.default.valCxt}.${d.default.dynamicAnchors}`,
						));
			},
			() => {
				(e.var(d.default.instancePath, (0, l._)`""`),
					e.var(d.default.parentData, (0, l._)`undefined`),
					e.var(d.default.parentDataProperty, (0, l._)`undefined`),
					e.var(d.default.rootData, d.default.data),
					a.dynamicRef && e.var(d.default.dynamicAnchors, (0, l._)`{}`));
			},
		),
		e.code(o));
};
/** @line 40 */
(function destructureValCxt(opts) {
	return (0,
	codegen_1._)`{${names_1.default.instancePath}="", ${names_1.default.parentData}, ${names_1.default.parentDataProperty}, ${names_1.default.rootData}=${names_1.default.data}${opts.dynamicRef ? (0, codegen_1._)`, ${names_1.default.dynamicAnchors}={}` : codegen_1.nil}}={}`;
});
/** @line 43 */
(function destructureValCxtES5(gen, opts) {
	gen.if(
		names_1.default.valCxt,
		() => {
			gen.var(
				names_1.default.instancePath,
				(0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.instancePath}`,
			);
			gen.var(
				names_1.default.parentData,
				(0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.parentData}`,
			);
			gen.var(
				names_1.default.parentDataProperty,
				(0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.parentDataProperty}`,
			);
			gen.var(
				names_1.default.rootData,
				(0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.rootData}`,
			);
			if (opts.dynamicRef)
				gen.var(
					names_1.default.dynamicAnchors,
					(0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.dynamicAnchors}`,
				);
		},
		() => {
			gen.var(names_1.default.instancePath, (0, codegen_1._)`""`);
			gen.var(names_1.default.parentData, (0, codegen_1._)`undefined`);
			gen.var(names_1.default.parentDataProperty, (0, codegen_1._)`undefined`);
			gen.var(names_1.default.rootData, names_1.default.data);
			if (opts.dynamicRef) gen.var(names_1.default.dynamicAnchors, (0, codegen_1._)`{}`);
		},
	);
});
/** @line 43 */
(function zc(t, e) {
	t.if(
		v.default.valCxt,
		() => {
			(t.var(v.default.instancePath, (0, $._)`${v.default.valCxt}.${v.default.instancePath}`),
				t.var(v.default.parentData, (0, $._)`${v.default.valCxt}.${v.default.parentData}`),
				t.var(
					v.default.parentDataProperty,
					(0, $._)`${v.default.valCxt}.${v.default.parentDataProperty}`,
				),
				t.var(v.default.rootData, (0, $._)`${v.default.valCxt}.${v.default.rootData}`),
				e.dynamicRef &&
					t.var(
						v.default.dynamicAnchors,
						(0, $._)`${v.default.valCxt}.${v.default.dynamicAnchors}`,
					));
		},
		() => {
			(t.var(v.default.instancePath, (0, $._)`""`),
				t.var(v.default.parentData, (0, $._)`undefined`),
				t.var(v.default.parentDataProperty, (0, $._)`undefined`),
				t.var(v.default.rootData, v.default.data),
				e.dynamicRef && t.var(v.default.dynamicAnchors, (0, $._)`{}`));
		},
	);
});
/** @line 44 */
() => {
	gen.var(
		names_1.default.instancePath,
		(0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.instancePath}`,
	);
	gen.var(
		names_1.default.parentData,
		(0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.parentData}`,
	);
	gen.var(
		names_1.default.parentDataProperty,
		(0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.parentDataProperty}`,
	);
	gen.var(
		names_1.default.rootData,
		(0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.rootData}`,
	);
	if (opts.dynamicRef)
		gen.var(
			names_1.default.dynamicAnchors,
			(0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.dynamicAnchors}`,
		);
};
/** @line 44 */
() => {
	(t.var(v.default.instancePath, (0, $._)`${v.default.valCxt}.${v.default.instancePath}`),
		t.var(v.default.parentData, (0, $._)`${v.default.valCxt}.${v.default.parentData}`),
		t.var(
			v.default.parentDataProperty,
			(0, $._)`${v.default.valCxt}.${v.default.parentDataProperty}`,
		),
		t.var(v.default.rootData, (0, $._)`${v.default.valCxt}.${v.default.rootData}`),
		e.dynamicRef &&
			t.var(v.default.dynamicAnchors, (0, $._)`${v.default.valCxt}.${v.default.dynamicAnchors}`));
};
/** @line 51 */
() => {
	gen.var(names_1.default.instancePath, (0, codegen_1._)`""`);
	gen.var(names_1.default.parentData, (0, codegen_1._)`undefined`);
	gen.var(names_1.default.parentDataProperty, (0, codegen_1._)`undefined`);
	gen.var(names_1.default.rootData, names_1.default.data);
	if (opts.dynamicRef) gen.var(names_1.default.dynamicAnchors, (0, codegen_1._)`{}`);
};
/** @line 51 */
() => {
	(t.var(v.default.instancePath, (0, $._)`""`),
		t.var(v.default.parentData, (0, $._)`undefined`),
		t.var(v.default.parentDataProperty, (0, $._)`undefined`),
		t.var(v.default.rootData, v.default.data),
		e.dynamicRef && t.var(v.default.dynamicAnchors, (0, $._)`{}`));
};
/** @line 60 */
(function topSchemaObjCode(it) {
	const { schema, opts, gen } = it;
	validateFunction(it, () => {
		if (opts.$comment && schema.$comment) commentKeyword(it);
		checkNoDefault(it);
		gen.let(names_1.default.vErrors, null);
		gen.let(names_1.default.errors, 0);
		if (opts.unevaluated) resetEvaluated(it);
		typeAndKeywords(it);
		returnResults(it);
	});
	return;
});
/** @line 60 */
(function Uc(t) {
	let { schema: e, opts: r, gen: s } = t;
	Ln(t, () => {
		(r.$comment && e.$comment && Qn(t),
			Jc(t),
			s.let(v.default.vErrors, null),
			s.let(v.default.errors, 0),
			r.unevaluated && Kc(t),
			Wn(t),
			Qc(t));
	});
});
/** @line 62 */
() => {
	if (opts.$comment && schema.$comment) commentKeyword(it);
	checkNoDefault(it);
	gen.let(names_1.default.vErrors, null);
	gen.let(names_1.default.errors, 0);
	if (opts.unevaluated) resetEvaluated(it);
	typeAndKeywords(it);
	returnResults(it);
};
/** @line 62 */
() => {
	(r.$comment && e.$comment && Qn(t),
		Jc(t),
		s.let(v.default.vErrors, null),
		s.let(v.default.errors, 0),
		r.unevaluated && Kc(t),
		Wn(t),
		Qc(t));
};
/** @line 62 */
() => {
	(r.$comment && t.$comment && x(e),
		(function (e) {
			let { schema: t, opts: r } = e;
			void 0 !== t.default &&
				r.useDefaults &&
				r.strictSchema &&
				(0, y.checkStrictMode)(e, "default is ignored in the schema root");
		})(e),
		s.let(d.default.vErrors, null),
		s.let(d.default.errors, 0),
		r.unevaluated &&
			(function (e) {
				let { gen: t, validateName: r } = e;
				((e.evaluated = t.const("evaluated", (0, l._)`${r}.evaluated`)),
					t.if((0, l._)`${e.evaluated}.dynamicProps`, () =>
						t.assign((0, l._)`${e.evaluated}.props`, (0, l._)`undefined`),
					),
					t.if((0, l._)`${e.evaluated}.dynamicItems`, () =>
						t.assign((0, l._)`${e.evaluated}.items`, (0, l._)`undefined`),
					));
			})(e),
		O(e),
		(function (e) {
			let { gen: t, schemaEnv: r, validateName: s, ValidationError: a, opts: o } = e;
			r.$async
				? t.if(
						(0, l._)`${d.default.errors} === 0`,
						() => t.return(d.default.data),
						() => t.throw((0, l._)`new ${a}(${d.default.vErrors})`),
					)
				: (t.assign((0, l._)`${s}.errors`, d.default.vErrors),
					o.unevaluated &&
						(function ({ gen: e, evaluated: t, props: r, items: s }) {
							(r instanceof l.Name && e.assign((0, l._)`${t}.props`, r),
								s instanceof l.Name && e.assign((0, l._)`${t}.items`, s));
						})(e),
					t.return((0, l._)`${d.default.errors} === 0`));
		})(e));
};
/** @line 75 */
(function resetEvaluated(it) {
	const { gen, validateName } = it;
	it.evaluated = gen.const("evaluated", (0, codegen_1._)`${validateName}.evaluated`);
	gen.if((0, codegen_1._)`${it.evaluated}.dynamicProps`, () =>
		gen.assign((0, codegen_1._)`${it.evaluated}.props`, (0, codegen_1._)`undefined`),
	);
	gen.if((0, codegen_1._)`${it.evaluated}.dynamicItems`, () =>
		gen.assign((0, codegen_1._)`${it.evaluated}.items`, (0, codegen_1._)`undefined`),
	);
});
/** @line 82 */
(function funcSourceUrl(schema, opts) {
	const schId = typeof schema == "object" && schema[opts.schemaId];
	return schId && (opts.code.source || opts.code.process)
		? (0, codegen_1._)`/*# sourceURL=${schId} */`
		: codegen_1.nil;
});
/** @line 82 */
(function P(e, t) {
	let r = "object" == typeof e && e[t.schemaId];
	return r && (t.code.source || t.code.process) ? (0, l._)`/*# sourceURL=${r} */` : l.nil;
});
/** @line 87 */
(function subschemaCode(it, valid) {
	if (isSchemaObj(it)) {
		checkKeywords(it);
		if (schemaCxtHasRules(it)) {
			subSchemaObjCode(it, valid);
			return;
		}
	}
	(0, boolSchema_1.boolOrEmptySchema)(it, valid);
});
/** @line 87 */
(function Hc(t, e) {
	if (Jn(t) && (Bn(t), Gn(t))) {
		Lc(t, e);
		return;
	}
	(0, Hn.boolOrEmptySchema)(t, e);
});
/** @line 97 */
(function schemaCxtHasRules({ schema, self }) {
	if (typeof schema == "boolean") return !schema;
	for (const key in schema) if (self.RULES.all[key]) return true;
	return false;
});
/** @line 97 */
(function Gn({ schema: t, self: e }) {
	if (typeof t == "boolean") return !t;
	for (let r in t) if (e.RULES.all[r]) return !0;
	return !1;
});
/** @line 97 */
(function S({ schema: e, self: t }) {
	if ("boolean" == typeof e) return !e;
	for (let r in e) if (t.RULES.all[r]) return !0;
	return !1;
});
/** @line 108 */
(function subSchemaObjCode(it, valid) {
	const { schema, gen, opts } = it;
	if (opts.$comment && schema.$comment) commentKeyword(it);
	updateContext(it);
	checkAsyncSchema(it);
	const errsCount = gen.const("_errs", names_1.default.errors);
	typeAndKeywords(it, errsCount);
	gen.var(valid, (0, codegen_1._)`${errsCount} === ${names_1.default.errors}`);
});
/** @line 108 */
(function Lc(t, e) {
	let { schema: r, gen: s, opts: n } = t;
	(n.$comment && r.$comment && Qn(t), Bc(t), Wc(t));
	let o = s.const("_errs", v.default.errors);
	(Wn(t, o), s.var(e, (0, $._)`${o} === ${v.default.errors}`));
});
/** @line 119 */
(function N(e) {
	((0, y.checkUnknownRules)(e),
		(function (e) {
			let { schema: t, errSchemaPath: r, opts: s, self: a } = e;
			t.$ref &&
				s.ignoreKeywordsWithRef &&
				(0, y.schemaHasRulesButRef)(t, a.RULES) &&
				a.logger.warn(`$ref: keywords ignored in schema at path "${r}"`);
		})(e));
});
/** @line 123 */
(function typeAndKeywords(it, errsCount) {
	if (it.opts.jtd) return schemaKeywords(it, [], false, errsCount);
	const types = (0, dataType_1.getSchemaTypes)(it.schema);
	const checkedTypes = (0, dataType_1.coerceAndCheckDataType)(it, types);
	schemaKeywords(it, types, !checkedTypes, errsCount);
});
/** @line 123 */
(function Wn(t, e) {
	if (t.opts.jtd) return Un(t, [], !1, e);
	let r = (0, Vn.getSchemaTypes)(t.schema),
		s = (0, Vn.coerceAndCheckDataType)(t, r);
	Un(t, r, !s, e);
});
/** @line 130 */
(function checkRefsAndKeywords(it) {
	const { schema, errSchemaPath, opts, self } = it;
	if (
		schema.$ref &&
		opts.ignoreKeywordsWithRef &&
		(0, util_1.schemaHasRulesButRef)(schema, self.RULES)
	) {
		self.logger.warn(`$ref: keywords ignored in schema at path "${errSchemaPath}"`);
	}
});
/** @line 136 */
(function checkNoDefault(it) {
	const { schema, opts } = it;
	if (schema.default !== void 0 && opts.useDefaults && opts.strictSchema) {
		(0, util_1.checkStrictMode)(it, "default is ignored in the schema root");
	}
});
/** @line 136 */
(function Jc(t) {
	let { schema: e, opts: r } = t;
	e.default !== void 0 &&
		r.useDefaults &&
		r.strictSchema &&
		(0, he.checkStrictMode)(t, "default is ignored in the schema root");
});
/** @line 142 */
(function updateContext(it) {
	const schId = it.schema[it.opts.schemaId];
	if (schId) it.baseId = (0, resolve_1.resolveUrl)(it.opts.uriResolver, it.baseId, schId);
});
/** @line 142 */
(function Bc(t) {
	let e = t.schema[t.opts.schemaId];
	e && (t.baseId = (0, xc.resolveUrl)(t.opts.uriResolver, t.baseId, e));
});
/** @line 151 */
(function commentKeyword({ gen, schemaEnv, schema, errSchemaPath, opts }) {
	const msg = schema.$comment;
	if (opts.$comment === true) {
		gen.code((0, codegen_1._)`${names_1.default.self}.logger.log(${msg})`);
	} else if (typeof opts.$comment == "function") {
		const schemaPath = (0, codegen_1.str)`${errSchemaPath}/$comment`;
		const rootName = gen.scopeValue("root", { ref: schemaEnv.root });
		gen.code(
			(0,
			codegen_1._)`${names_1.default.self}.opts.$comment(${msg}, ${schemaPath}, ${rootName}.schema)`,
		);
	}
});
/** @line 151 */
(function Qn({ gen: t, schemaEnv: e, schema: r, errSchemaPath: s, opts: n }) {
	let o = r.$comment;
	if (n.$comment === !0) t.code((0, $._)`${v.default.self}.logger.log(${o})`);
	else if (typeof n.$comment == "function") {
		let i = (0, $.str)`${s}/$comment`,
			a = t.scopeValue("root", { ref: e.root });
		t.code((0, $._)`${v.default.self}.opts.$comment(${o}, ${i}, ${a}.schema)`);
	}
});
/** @line 151 */
(function x({ gen: e, schemaEnv: t, schema: r, errSchemaPath: s, opts: a }) {
	let o = r.$comment;
	if (!0 === a.$comment) e.code((0, l._)`${d.default.self}.logger.log(${o})`);
	else if ("function" == typeof a.$comment) {
		let r = (0, l.str)`${s}/$comment`,
			a = e.scopeValue("root", { ref: t.root });
		e.code((0, l._)`${d.default.self}.opts.$comment(${o}, ${r}, ${a}.schema)`);
	}
});
/** @line 162 */
(function returnResults(it) {
	const { gen, schemaEnv, validateName, ValidationError, opts } = it;
	if (schemaEnv.$async) {
		gen.if(
			(0, codegen_1._)`${names_1.default.errors} === 0`,
			() => gen.return(names_1.default.data),
			() => gen.throw((0, codegen_1._)`new ${ValidationError}(${names_1.default.vErrors})`),
		);
	} else {
		gen.assign((0, codegen_1._)`${validateName}.errors`, names_1.default.vErrors);
		if (opts.unevaluated) assignEvaluated(it);
		gen.return((0, codegen_1._)`${names_1.default.errors} === 0`);
	}
});
/** @line 162 */
(function Qc(t) {
	let { gen: e, schemaEnv: r, validateName: s, ValidationError: n, opts: o } = t;
	r.$async
		? e.if(
				(0, $._)`${v.default.errors} === 0`,
				() => e.return(v.default.data),
				() => e.throw((0, $._)`new ${n}(${v.default.vErrors})`),
			)
		: (e.assign((0, $._)`${s}.errors`, v.default.vErrors),
			o.unevaluated && Zc(t),
			e.return((0, $._)`${v.default.errors} === 0`));
});
/** @line 175 */
(function assignEvaluated({ gen, evaluated, props, items }) {
	if (props instanceof codegen_1.Name) gen.assign((0, codegen_1._)`${evaluated}.props`, props);
	if (items instanceof codegen_1.Name) gen.assign((0, codegen_1._)`${evaluated}.items`, items);
});
/** @line 181 */
(function schemaKeywords(it, types, typeErrors, errsCount) {
	const { gen, schema, data, allErrors, opts, self } = it;
	const { RULES } = self;
	if (
		schema.$ref &&
		(opts.ignoreKeywordsWithRef || !(0, util_1.schemaHasRulesButRef)(schema, RULES))
	) {
		gen.block(() => keywordCode(it, "$ref", RULES.all.$ref.definition));
		return;
	}
	if (!opts.jtd) checkStrictTypes(it, types);
	gen.block(() => {
		for (const group of RULES.rules) groupKeywords(group);
		groupKeywords(RULES.post);
	});
	function groupKeywords(group) {
		if (!(0, applicability_1.shouldUseGroup)(schema, group)) return;
		if (group.type) {
			gen.if((0, dataType_2.checkDataType)(group.type, data, opts.strictNumbers));
			iterateKeywords(it, group);
			if (types.length === 1 && types[0] === group.type && typeErrors) {
				gen.else();
				(0, dataType_2.reportTypeError)(it);
			}
			gen.endIf();
		} else {
			iterateKeywords(it, group);
		}
		if (!allErrors) gen.if((0, codegen_1._)`${names_1.default.errors} === ${errsCount || 0}`);
	}
});
/** @line 181 */
(function Un(t, e, r, s) {
	let { gen: n, schema: o, data: i, allErrors: a, opts: c, self: l } = t,
		{ RULES: u } = l;
	if (o.$ref && (c.ignoreKeywordsWithRef || !(0, he.schemaHasRulesButRef)(o, u))) {
		n.block(() => Xn(t, "$ref", u.all.$ref.definition));
		return;
	}
	(c.jtd || Xc(t, e),
		n.block(() => {
			for (let y of u.rules) d(y);
			d(u.post);
		}));
	function d(y) {
		(0, Ur.shouldUseGroup)(o, y) &&
			(y.type
				? (n.if((0, Ct.checkDataType)(y.type, i, c.strictNumbers)),
					Kn(t, y),
					e.length === 1 && e[0] === y.type && r && (n.else(), (0, Ct.reportTypeError)(t)),
					n.endIf())
				: Kn(t, y),
			a || n.if((0, $._)`${v.default.errors} === ${s || 0}`));
	}
});
/** @line 181 */
(function I(e, t, r, o) {
	let { gen: i, schema: n, data: u, allErrors: c, opts: f, self: h } = e,
		{ RULES: p } = h;
	if (n.$ref && (f.ignoreKeywordsWithRef || !(0, y.schemaHasRulesButRef)(n, p)))
		return void i.block(() => M(e, "$ref", p.all.$ref.definition));
	function m(h) {
		(0, s.shouldUseGroup)(n, h) &&
			(h.type
				? (i.if((0, a.checkDataType)(h.type, u, f.strictNumbers)),
					R(e, h),
					1 === t.length && t[0] === h.type && r && (i.else(), (0, a.reportTypeError)(e)),
					i.endIf())
				: R(e, h),
			c || i.if((0, l._)`${d.default.errors} === ${o || 0}`));
	}
	(f.jtd ||
		(function (e, t) {
			var r;
			!e.schemaEnv.meta &&
				e.opts.strictTypes &&
				((function (e, t) {
					if (t.length) {
						if (!e.dataTypes.length) {
							e.dataTypes = t;
							return;
						}
						(t.forEach((t) => {
							T(e.dataTypes, t) ||
								C(e, `type "${t}" not allowed by context "${e.dataTypes.join(",")}"`);
						}),
							(function (e, t) {
								let r = [];
								for (let s of e.dataTypes)
									T(t, s)
										? r.push(s)
										: t.includes("integer") && "number" === s && r.push("integer");
								e.dataTypes = r;
							})(e, t));
					}
				})(e, t),
				e.opts.allowUnionTypes ||
					((r = t).length > 1 &&
						!(2 === r.length && r.includes("null")) &&
						C(e, "use allowUnionTypes to allow union type keyword")),
				(function (e, t) {
					let r = e.self.RULES.all;
					for (let a in r) {
						let o = r[a];
						if ("object" == typeof o && (0, s.shouldUseRule)(e.schema, o)) {
							let { type: r } = o.definition;
							r.length &&
								!r.some((e) => {
									var r, s;
									return (
										(r = t), (s = e), r.includes(s) || ("number" === s && r.includes("integer"))
									);
								}) &&
								C(e, `missing type "${r.join(",")}" for keyword "${a}"`);
						}
					}
				})(e, e.dataTypes));
		})(e, t),
		i.block(() => {
			for (let e of p.rules) m(e);
			m(p.post);
		}));
});
/** @line 195 */
(function groupKeywords(group) {
	if (!(0, applicability_1.shouldUseGroup)(schema, group)) return;
	if (group.type) {
		gen.if((0, dataType_2.checkDataType)(group.type, data, opts.strictNumbers));
		iterateKeywords(it, group);
		if (types.length === 1 && types[0] === group.type && typeErrors) {
			gen.else();
			(0, dataType_2.reportTypeError)(it);
		}
		gen.endIf();
	} else {
		iterateKeywords(it, group);
	}
	if (!allErrors) gen.if((0, codegen_1._)`${names_1.default.errors} === ${errsCount || 0}`);
});
/** @line 195 */
(function d(y) {
	(0, Ur.shouldUseGroup)(o, y) &&
		(y.type
			? (n.if((0, Ct.checkDataType)(y.type, i, c.strictNumbers)),
				Kn(t, y),
				e.length === 1 && e[0] === y.type && r && (n.else(), (0, Ct.reportTypeError)(t)),
				n.endIf())
			: Kn(t, y),
		a || n.if((0, $._)`${v.default.errors} === ${s || 0}`));
});
/** @line 195 */
(function m(h) {
	(0, s.shouldUseGroup)(n, h) &&
		(h.type
			? (i.if((0, a.checkDataType)(h.type, u, f.strictNumbers)),
				R(e, h),
				1 === t.length && t[0] === h.type && r && (i.else(), (0, a.reportTypeError)(e)),
				i.endIf())
			: R(e, h),
		c || i.if((0, l._)`${d.default.errors} === ${o || 0}`));
});
/** @line 215 */
(function iterateKeywords(it, group) {
	const {
		gen,
		schema,
		opts: { useDefaults },
	} = it;
	if (useDefaults) (0, defaults_1.assignDefaults)(it, group.type);
	gen.block(() => {
		for (const rule of group.rules) {
			if ((0, applicability_1.shouldUseRule)(schema, rule)) {
				keywordCode(it, rule.keyword, rule.definition, group.type);
			}
		}
	});
});
/** @line 215 */
(function Kn(t, e) {
	let {
		gen: r,
		schema: s,
		opts: { useDefaults: n },
	} = t;
	(n && (0, Mc.assignDefaults)(t, e.type),
		r.block(() => {
			for (let o of e.rules) (0, Ur.shouldUseRule)(s, o) && Xn(t, o.keyword, o.definition, e.type);
		}));
});
/** @line 219 */
() => {
	for (const rule of group.rules) {
		if ((0, applicability_1.shouldUseRule)(schema, rule)) {
			keywordCode(it, rule.keyword, rule.definition, group.type);
		}
	}
};
/** @line 219 */
() => {
	for (let o of e.rules) (0, Ur.shouldUseRule)(s, o) && Xn(t, o.keyword, o.definition, e.type);
};
/** @line 227 */
(function checkStrictTypes(it, types) {
	if (it.schemaEnv.meta || !it.opts.strictTypes) return;
	checkContextTypes(it, types);
	if (!it.opts.allowUnionTypes) checkMultipleTypes(it, types);
	checkKeywordTypes(it, it.dataTypes);
});
/** @line 227 */
(function Xc(t, e) {
	t.schemaEnv.meta ||
		!t.opts.strictTypes ||
		(Yc(t, e), t.opts.allowUnionTypes || eu(t, e), tu(t, t.dataTypes));
});
/** @line 235 */
(function checkContextTypes(it, types) {
	if (!types.length) return;
	if (!it.dataTypes.length) {
		it.dataTypes = types;
		return;
	}
	types.forEach((t) => {
		if (!includesType(it.dataTypes, t)) {
			strictTypesError(it, `type "${t}" not allowed by context "${it.dataTypes.join(",")}"`);
		}
	});
	narrowSchemaTypes(it, types);
});
/** @line 235 */
(function Yc(t, e) {
	if (e.length) {
		if (!t.dataTypes.length) {
			t.dataTypes = e;
			return;
		}
		(e.forEach((r) => {
			Zn(t.dataTypes, r) || Kr(t, `type "${r}" not allowed by context "${t.dataTypes.join(",")}"`);
		}),
			su(t, e));
	}
});
/** @line 254 */
(function checkKeywordTypes(it, ts) {
	const rules = it.self.RULES.all;
	for (const keyword in rules) {
		const rule = rules[keyword];
		if (typeof rule == "object" && (0, applicability_1.shouldUseRule)(it.schema, rule)) {
			const { type } = rule.definition;
			if (type.length && !type.some((t) => hasApplicableType(ts, t))) {
				strictTypesError(it, `missing type "${type.join(",")}" for keyword "${keyword}"`);
			}
		}
	}
});
/** @line 254 */
(function tu(t, e) {
	let r = t.self.RULES.all;
	for (let s in r) {
		let n = r[s];
		if (typeof n == "object" && (0, Ur.shouldUseRule)(t.schema, n)) {
			let { type: o } = n.definition;
			o.length &&
				!o.some((i) => ru(e, i)) &&
				Kr(t, `missing type "${o.join(",")}" for keyword "${s}"`);
		}
	}
});
/** @line 272 */
(function narrowSchemaTypes(it, withTypes) {
	const ts = [];
	for (const t of it.dataTypes) {
		if (includesType(withTypes, t)) ts.push(t);
		else if (withTypes.includes("integer") && t === "number") ts.push("integer");
	}
	it.dataTypes = ts;
});
/** @line 272 */
(function su(t, e) {
	let r = [];
	for (let s of t.dataTypes)
		Zn(e, s) ? r.push(s) : e.includes("integer") && s === "number" && r.push("integer");
	t.dataTypes = r;
});
/** @line 282 */
(function strictTypesError(it, msg) {
	const schemaPath = it.schemaEnv.baseId + it.errSchemaPath;
	msg += ` at "${schemaPath}" (strictTypes)`;
	(0, util_1.checkStrictMode)(it, msg, it.opts.strictTypes);
});
/** @line 282 */
(function Kr(t, e) {
	let r = t.schemaEnv.baseId + t.errSchemaPath;
	((e += ` at "${r}" (strictTypes)`), (0, he.checkStrictMode)(t, e, t.opts.strictTypes));
});
/** @line 288 */
({
	method(it, def, keyword) {
		(0, keyword_1.validateKeywordUsage)(it, def, keyword);
		this.gen = it.gen;
		this.allErrors = it.allErrors;
		this.keyword = keyword;
		this.data = it.data;
		this.schema = it.schema[keyword];
		this.$data = def.$data && it.opts.$data && this.schema && this.schema.$data;
		this.schemaValue = (0, util_1.schemaRefOrVal)(it, this.schema, keyword, this.$data);
		this.schemaType = def.schemaType;
		this.parentSchema = it.schema;
		this.params = {};
		this.it = it;
		this.def = def;
		if (this.$data) {
			this.schemaCode = it.gen.const("vSchema", getData(this.$data, it));
		} else {
			this.schemaCode = this.schemaValue;
			if (!(0, keyword_1.validSchemaType)(this.schema, def.schemaType, def.allowUndefined)) {
				throw new Error(`${keyword} value must be ${JSON.stringify(def.schemaType)}`);
			}
		}
		if ("code" in def ? def.trackErrors : def.errors !== false) {
			this.errsCount = it.gen.const("_errs", names_1.default.errors);
		}
	},
});
/** @line 288 */
({
	method(e, r, s) {
		if (
			((0, at.validateKeywordUsage)(e, r, s),
			(this.gen = e.gen),
			(this.allErrors = e.allErrors),
			(this.keyword = s),
			(this.data = e.data),
			(this.schema = e.schema[s]),
			(this.$data = r.$data && e.opts.$data && this.schema && this.schema.$data),
			(this.schemaValue = (0, he.schemaRefOrVal)(e, this.schema, s, this.$data)),
			(this.schemaType = r.schemaType),
			(this.parentSchema = e.schema),
			(this.params = {}),
			(this.it = e),
			(this.def = r),
			this.$data)
		)
			this.schemaCode = e.gen.const("vSchema", Yn(this.$data, e));
		else if (
			((this.schemaCode = this.schemaValue),
			!(0, at.validSchemaType)(this.schema, r.schemaType, r.allowUndefined))
		)
			throw new Error(`${s} value must be ${JSON.stringify(r.schemaType)}`);
		("code" in r ? r.trackErrors : r.errors !== !1) &&
			(this.errsCount = e.gen.const("_errs", v.default.errors));
	},
});
/** @line 288 */
({
	method(e, t, r) {
		if (
			((0, i.validateKeywordUsage)(e, t, r),
			(this.gen = e.gen),
			(this.allErrors = e.allErrors),
			(this.keyword = r),
			(this.data = e.data),
			(this.schema = e.schema[r]),
			(this.$data = t.$data && e.opts.$data && this.schema && this.schema.$data),
			(this.schemaValue = (0, y.schemaRefOrVal)(e, this.schema, r, this.$data)),
			(this.schemaType = t.schemaType),
			(this.parentSchema = e.schema),
			(this.params = {}),
			(this.it = e),
			(this.def = t),
			this.$data)
		)
			this.schemaCode = e.gen.const("vSchema", z(this.$data, e));
		else if (
			((this.schemaCode = this.schemaValue),
			!(0, i.validSchemaType)(this.schema, t.schemaType, t.allowUndefined))
		)
			throw Error(`${r} value must be ${JSON.stringify(t.schemaType)}`);
		("code" in t ? t.trackErrors : !1 !== t.errors) &&
			(this.errsCount = e.gen.const("_errs", d.default.errors));
	},
});
/** @line 318 */
({
	method(condition, successAction, failAction) {
		this.gen.if(condition);
		if (failAction) failAction();
		else this.error();
		if (successAction) {
			this.gen.else();
			successAction();
			if (this.allErrors) this.gen.endIf();
		} else {
			if (this.allErrors) this.gen.endIf();
			else this.gen.else();
		}
	},
});
/** @line 318 */
({
	method(e, r, s) {
		(this.gen.if(e),
			s ? s() : this.error(),
			r
				? (this.gen.else(), r(), this.allErrors && this.gen.endIf())
				: this.allErrors
					? this.gen.endIf()
					: this.gen.else());
	},
});
/** @line 340 */
({
	method(condition) {
		if (condition === void 0) {
			this.error();
			if (!this.allErrors) this.gen.if(false);
			return;
		}
		this.gen.if(condition);
		this.error();
		if (this.allErrors) this.gen.endIf();
		else this.gen.else();
	},
});
/** @line 340 */
({
	method(e) {
		if (e === void 0) {
			(this.error(), this.allErrors || this.gen.if(!1));
			return;
		}
		(this.gen.if(e), this.error(), this.allErrors ? this.gen.endIf() : this.gen.else());
	},
});
/** @line 340 */
({
	method(e) {
		if (void 0 === e) {
			(this.error(), this.allErrors || this.gen.if(!1));
			return;
		}
		(this.gen.if(e), this.error(), this.allErrors ? this.gen.endIf() : this.gen.else());
	},
});
/** @line 354 */
({
	method(condition) {
		if (!this.$data) return this.fail(condition);
		const { schemaCode } = this;
		this.fail(
			(0,
			codegen_1._)`${schemaCode} !== undefined && (${(0, codegen_1.or)(this.invalid$data(), condition)})`,
		);
	},
});
/** @line 360 */
({
	method(append, errorParams, errorPaths) {
		if (errorParams) {
			this.setParams(errorParams);
			this._error(append, errorPaths);
			this.setParams({});
			return;
		}
		this._error(append, errorPaths);
	},
});
/** @line 360 */
({
	method(e, r, s) {
		if (r) {
			(this.setParams(r), this._error(e, s), this.setParams({}));
			return;
		}
		this._error(e, s);
	},
});
/** @line 397 */
({
	method(valid = codegen_1.nil, $dataValid = codegen_1.nil) {
		if (!this.$data) return;
		const { gen, schemaCode, schemaType, def } = this;
		gen.if((0, codegen_1.or)((0, codegen_1._)`${schemaCode} === undefined`, $dataValid));
		if (valid !== codegen_1.nil) gen.assign(valid, true);
		if (schemaType.length || def.validateSchema) {
			gen.elseIf(this.invalid$data());
			this.$dataError();
			if (valid !== codegen_1.nil) gen.assign(valid, false);
		}
		gen.else();
	},
});
/** @line 397 */
({
	method(e = $.nil, r = $.nil) {
		if (!this.$data) return;
		let { gen: s, schemaCode: n, schemaType: o, def: i } = this;
		(s.if((0, $.or)((0, $._)`${n} === undefined`, r)),
			e !== $.nil && s.assign(e, !0),
			(o.length || i.validateSchema) &&
				(s.elseIf(this.invalid$data()), this.$dataError(), e !== $.nil && s.assign(e, !1)),
			s.else());
	},
});
/** @line 412 */
({
	method() {
		const { gen, schemaCode, schemaType, def, it } = this;
		return (0, codegen_1.or)(wrong$DataType(), invalid$DataSchema());
		function wrong$DataType() {
			if (schemaType.length) {
				if (!(schemaCode instanceof codegen_1.Name)) throw new Error("ajv implementation error");
				const st = Array.isArray(schemaType) ? schemaType : [schemaType];
				return (0,
				codegen_1._)`${(0, dataType_2.checkDataTypes)(st, schemaCode, it.opts.strictNumbers, dataType_2.DataType.Wrong)}`;
			}
			return codegen_1.nil;
		}
		function invalid$DataSchema() {
			if (def.validateSchema) {
				const validateSchemaRef = gen.scopeValue("validate$data", { ref: def.validateSchema });
				return (0, codegen_1._)`!${validateSchemaRef}(${schemaCode})`;
			}
			return codegen_1.nil;
		}
	},
});
/** @line 412 */
({
	method() {
		let { gen: e, schemaCode: t, schemaType: r, def: s, it: o } = this;
		return (0, l.or)(
			(function () {
				if (r.length) {
					if (!(t instanceof l.Name)) throw Error("ajv implementation error");
					let e = Array.isArray(r) ? r : [r];
					return (0, l._)`${(0, a.checkDataTypes)(e, t, o.opts.strictNumbers, a.DataType.Wrong)}`;
				}
				return l.nil;
			})(),
			(function () {
				if (s.validateSchema) {
					let r = e.scopeValue("validate$data", { ref: s.validateSchema });
					return (0, l._)`!${r}(${t})`;
				}
				return l.nil;
			})(),
		);
	},
});
/** @line 412 */
(function () {
	if (r.length) {
		if (!(t instanceof l.Name)) throw Error("ajv implementation error");
		let e = Array.isArray(r) ? r : [r];
		return (0, l._)`${(0, a.checkDataTypes)(e, t, o.opts.strictNumbers, a.DataType.Wrong)}`;
	}
	return l.nil;
});
/** @line 415 */
(function wrong$DataType() {
	if (schemaType.length) {
		if (!(schemaCode instanceof codegen_1.Name)) throw new Error("ajv implementation error");
		const st = Array.isArray(schemaType) ? schemaType : [schemaType];
		return (0,
		codegen_1._)`${(0, dataType_2.checkDataTypes)(st, schemaCode, it.opts.strictNumbers, dataType_2.DataType.Wrong)}`;
	}
	return codegen_1.nil;
});
/** @line 433 */
({
	method(appl, valid) {
		const subschema = (0, subschema_1.getSubschema)(this.it, appl);
		(0, subschema_1.extendSubschemaData)(subschema, this.it, appl);
		(0, subschema_1.extendSubschemaMode)(subschema, appl);
		const nextContext = { ...this.it, ...subschema, items: void 0, props: void 0 };
		subschemaCode(nextContext, valid);
		return nextContext;
	},
});
/** @line 433 */
({
	method(e, r) {
		let s = (0, zr.getSubschema)(this.it, e);
		((0, zr.extendSubschemaData)(s, this.it, e), (0, zr.extendSubschemaMode)(s, e));
		let n = { ...this.it, ...s, items: void 0, props: void 0 };
		return (Hc(n, r), n);
	},
});
/** @line 441 */
({
	method(schemaCxt, toName) {
		const { it, gen } = this;
		if (!it.opts.unevaluated) return;
		if (it.props !== true && schemaCxt.props !== void 0) {
			it.props = util_1.mergeEvaluated.props(gen, schemaCxt.props, it.props, toName);
		}
		if (it.items !== true && schemaCxt.items !== void 0) {
			it.items = util_1.mergeEvaluated.items(gen, schemaCxt.items, it.items, toName);
		}
	},
});
/** @line 441 */
({
	method(e, r) {
		let { it: s, gen: n } = this;
		s.opts.unevaluated &&
			(s.props !== !0 &&
				e.props !== void 0 &&
				(s.props = he.mergeEvaluated.props(n, e.props, s.props, r)),
			s.items !== !0 &&
				e.items !== void 0 &&
				(s.items = he.mergeEvaluated.items(n, e.items, s.items, r)));
	},
});
/** @line 441 */
({
	method(e, t) {
		let { it: r, gen: s } = this;
		r.opts.unevaluated &&
			(!0 !== r.props &&
				void 0 !== e.props &&
				(r.props = y.mergeEvaluated.props(s, e.props, r.props, t)),
			!0 !== r.items &&
				void 0 !== e.items &&
				(r.items = y.mergeEvaluated.items(s, e.items, r.items, t)));
	},
});
/** @line 452 */
({
	method(schemaCxt, valid) {
		const { it, gen } = this;
		if (it.opts.unevaluated && (it.props !== true || it.items !== true)) {
			gen.if(valid, () => this.mergeEvaluated(schemaCxt, codegen_1.Name));
			return true;
		}
	},
});
/** @line 452 */
({
	method(e, r) {
		let { it: s, gen: n } = this;
		if (s.opts.unevaluated && (s.props !== !0 || s.items !== !0))
			return (n.if(r, () => this.mergeEvaluated(e, $.Name)), !0);
	},
});
/** @line 452 */
({
	method(e, t) {
		let { it: r, gen: s } = this;
		if (r.opts.unevaluated && (!0 !== r.props || !0 !== r.items))
			return (s.if(t, () => this.mergeEvaluated(e, l.Name)), !0);
	},
});
/** @line 461 */
(function keywordCode(it, keyword, def, ruleType) {
	const cxt = new KeywordCxt(it, def, keyword);
	if ("code" in def) {
		def.code(cxt, ruleType);
	} else if (cxt.$data && def.validate) {
		(0, keyword_1.funcKeywordCode)(cxt, def);
	} else if ("macro" in def) {
		(0, keyword_1.macroKeywordCode)(cxt, def);
	} else if (def.compile || def.validate) {
		(0, keyword_1.funcKeywordCode)(cxt, def);
	}
});
/** @line 461 */
(function Xn(t, e, r, s) {
	let n = new At(t, r, e);
	"code" in r
		? r.code(n, s)
		: n.$data && r.validate
			? (0, at.funcKeywordCode)(n, r)
			: "macro" in r
				? (0, at.macroKeywordCode)(n, r)
				: (r.compile || r.validate) && (0, at.funcKeywordCode)(n, r);
});
/** @line 478 */
(function getData($data, { dataLevel, dataNames, dataPathArr }) {
	let jsonPointer;
	let data;
	if ($data === "") return names_1.default.rootData;
	if ($data[0] === "/") {
		if (!JSON_POINTER.test($data)) throw new Error(`Invalid JSON-pointer: ${$data}`);
		jsonPointer = $data;
		data = names_1.default.rootData;
	} else {
		const matches = RELATIVE_JSON_POINTER.exec($data);
		if (!matches) throw new Error(`Invalid JSON-pointer: ${$data}`);
		const up = +matches[1];
		jsonPointer = matches[2];
		if (jsonPointer === "#") {
			if (up >= dataLevel) throw new Error(errorMsg("property/index", up));
			return dataPathArr[dataLevel - up];
		}
		if (up > dataLevel) throw new Error(errorMsg("data", up));
		data = dataNames[dataLevel - up];
		if (!jsonPointer) return data;
	}
	let expr = data;
	const segments = jsonPointer.split("/");
	for (const segment of segments) {
		if (segment) {
			data = (0,
			codegen_1._)`${data}${(0, codegen_1.getProperty)((0, util_1.unescapeJsonPointer)(segment))}`;
			expr = (0, codegen_1._)`${expr} && ${data}`;
		}
	}
	return expr;
	function errorMsg(pointerType, up) {
		return `Cannot access ${pointerType} ${up} levels up, current level is ${dataLevel}`;
	}
});
/** @line 478 */
(function Yn(t, { dataLevel: e, dataNames: r, dataPathArr: s }) {
	let n, o;
	if (t === "") return v.default.rootData;
	if (t[0] === "/") {
		if (!nu.test(t)) throw new Error(`Invalid JSON-pointer: ${t}`);
		((n = t), (o = v.default.rootData));
	} else {
		let l = ou.exec(t);
		if (!l) throw new Error(`Invalid JSON-pointer: ${t}`);
		let u = +l[1];
		if (((n = l[2]), n === "#")) {
			if (u >= e) throw new Error(c("property/index", u));
			return s[e - u];
		}
		if (u > e) throw new Error(c("data", u));
		if (((o = r[e - u]), !n)) return o;
	}
	let i = o,
		a = n.split("/");
	for (let l of a)
		l &&
			((o = (0, $._)`${o}${(0, $.getProperty)((0, he.unescapeJsonPointer)(l))}`),
			(i = (0, $._)`${i} && ${o}`));
	return i;
	function c(l, u) {
		return `Cannot access ${l} ${u} levels up, current level is ${e}`;
	}
});
/** @line 478 */
(function z(e, { dataLevel: t, dataNames: r, dataPathArr: s }) {
	let a, o;
	if ("" === e) return d.default.rootData;
	if ("/" === e[0]) {
		if (!D.test(e)) throw Error(`Invalid JSON-pointer: ${e}`);
		((a = e), (o = d.default.rootData));
	} else {
		let i = V.exec(e);
		if (!i) throw Error(`Invalid JSON-pointer: ${e}`);
		let l = +i[1];
		if ("#" === (a = i[2])) {
			if (l >= t) throw Error(n("property/index", l));
			return s[t - l];
		}
		if (l > t) throw Error(n("data", l));
		if (((o = r[t - l]), !a)) return o;
	}
	let i = o;
	for (let e of a.split("/"))
		e &&
			((o = (0, l._)`${o}${(0, l.getProperty)((0, y.unescapeJsonPointer)(e))}`),
			(i = (0, l._)`${i} && ${o}`));
	return i;
	function n(e, r) {
		return `Cannot access ${e} ${r} levels up, current level is ${t}`;
	}
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/validate/keyword.js
 * @license MIT
 */
/** @line 8 */
(function macroKeywordCode(cxt, def) {
	const { gen, keyword, schema, parentSchema, it } = cxt;
	const macroSchema = def.macro.call(it.self, schema, parentSchema, it);
	const schemaRef = useKeyword(gen, keyword, macroSchema);
	if (it.opts.validateSchema !== false) it.self.validateSchema(macroSchema, true);
	const valid = gen.name("valid");
	cxt.subschema(
		{
			schema: macroSchema,
			schemaPath: codegen_1.nil,
			errSchemaPath: `${it.errSchemaPath}/${keyword}`,
			topSchemaRef: schemaRef,
			compositeRule: true,
		},
		valid,
	);
	cxt.pass(valid, () => cxt.error(true));
});
/** @line 8 */
(function gc(t, e) {
	let { gen: r, keyword: s, schema: n, parentSchema: o, it: i } = t,
		a = e.macro.call(i.self, n, o, i),
		c = In(r, s, a);
	i.opts.validateSchema !== !1 && i.self.validateSchema(a, !0);
	let l = r.name("valid");
	(t.subschema(
		{
			schema: a,
			schemaPath: L.nil,
			errSchemaPath: `${i.errSchemaPath}/${s}`,
			topSchemaRef: c,
			compositeRule: !0,
		},
		l,
	),
		t.pass(l, () => t.error(!0)));
});
/** @line 8 */
(function (e, r) {
	let { gen: s, keyword: a, schema: o, parentSchema: n, it: l } = e,
		d = r.macro.call(l.self, o, n, l),
		u = i(s, a, d);
	!1 !== l.opts.validateSchema && l.self.validateSchema(d, !0);
	let c = s.name("valid");
	(e.subschema(
		{
			schema: d,
			schemaPath: t.nil,
			errSchemaPath: `${l.errSchemaPath}/${a}`,
			topSchemaRef: u,
			compositeRule: !0,
		},
		c,
	),
		e.pass(c, () => e.error(!0)));
});
/** @line 25 */
(function funcKeywordCode(cxt, def) {
	var _a;
	const { gen, keyword, schema, parentSchema, $data, it } = cxt;
	checkAsyncKeyword(it, def);
	const validate =
		!$data && def.compile ? def.compile.call(it.self, schema, parentSchema, it) : def.validate;
	const validateRef = useKeyword(gen, keyword, validate);
	const valid = gen.let("valid");
	cxt.block$data(valid, validateKeyword);
	cxt.ok((_a = def.valid) !== null && _a !== void 0 ? _a : valid);
	function validateKeyword() {
		if (def.errors === false) {
			assignValid();
			if (def.modifying) modifyData(cxt);
			reportErrs(() => cxt.error());
		} else {
			const ruleErrs = def.async ? validateAsync() : validateSync();
			if (def.modifying) modifyData(cxt);
			reportErrs(() => addErrs(cxt, ruleErrs));
		}
	}
	function validateAsync() {
		const ruleErrs = gen.let("ruleErrs", null);
		gen.try(
			() => assignValid((0, codegen_1._)`await `),
			(e) =>
				gen.assign(valid, false).if(
					(0, codegen_1._)`${e} instanceof ${it.ValidationError}`,
					() => gen.assign(ruleErrs, (0, codegen_1._)`${e}.errors`),
					() => gen.throw(e),
				),
		);
		return ruleErrs;
	}
	function validateSync() {
		const validateErrs = (0, codegen_1._)`${validateRef}.errors`;
		gen.assign(validateErrs, null);
		assignValid(codegen_1.nil);
		return validateErrs;
	}
	function assignValid(_await = def.async ? (0, codegen_1._)`await ` : codegen_1.nil) {
		const passCxt = it.opts.passContext ? names_1.default.this : names_1.default.self;
		const passSchema = !(("compile" in def && !$data) || def.schema === false);
		gen.assign(
			valid,
			(0,
			codegen_1._)`${_await}${(0, code_1.callValidateCode)(cxt, validateRef, passCxt, passSchema)}`,
			def.modifying,
		);
	}
	function reportErrs(errors) {
		var _a2;
		gen.if((0, codegen_1.not)((_a2 = def.valid) !== null && _a2 !== void 0 ? _a2 : valid), errors);
	}
});
/** @line 25 */
(function _c(t, e) {
	var r;
	let { gen: s, keyword: n, schema: o, parentSchema: i, $data: a, it: c } = t;
	vc(c, e);
	let l = !a && e.compile ? e.compile.call(c.self, o, i, c) : e.validate,
		u = In(s, n, l),
		d = s.let("valid");
	(t.block$data(d, y), t.ok((r = e.valid) !== null && r !== void 0 ? r : d));
	function y() {
		if (e.errors === !1) (f(), e.modifying && qn(t), m(() => t.error()));
		else {
			let g = e.async ? p() : h();
			(e.modifying && qn(t), m(() => $c(t, g)));
		}
	}
	function p() {
		let g = s.let("ruleErrs", null);
		return (
			s.try(
				() => f((0, L._)`await `),
				(b) =>
					s.assign(d, !1).if(
						(0, L._)`${b} instanceof ${c.ValidationError}`,
						() => s.assign(g, (0, L._)`${b}.errors`),
						() => s.throw(b),
					),
			),
			g
		);
	}
	function h() {
		let g = (0, L._)`${u}.errors`;
		return (s.assign(g, null), f(L.nil), g);
	}
	function f(g = e.async ? (0, L._)`await ` : L.nil) {
		let b = c.opts.passContext ? Ne.default.this : Ne.default.self,
			w = !(("compile" in e && !a) || e.schema === !1);
		s.assign(d, (0, L._)`${g}${(0, pc.callValidateCode)(t, u, b, w)}`, e.modifying);
	}
	function m(g) {
		var b;
		s.if((0, L.not)((b = e.valid) !== null && b !== void 0 ? b : d), g);
	}
});
/** @line 25 */
(function (e, n) {
	var l;
	let { gen: d, keyword: u, schema: c, parentSchema: f, $data: h, it: p } = e;
	!(function ({ schemaEnv: e }, t) {
		if (t.async && !e.$async) throw Error("async keyword in sync schema");
	})(p, n);
	let m = i(d, u, !h && n.compile ? n.compile.call(p.self, c, f, p) : n.validate),
		y = d.let("valid");
	function v(a = n.async ? (0, t._)`await ` : t.nil) {
		let o = p.opts.passContext ? r.default.this : r.default.self,
			i = !(("compile" in n && !h) || !1 === n.schema);
		d.assign(y, (0, t._)`${a}${(0, s.callValidateCode)(e, m, o, i)}`, n.modifying);
	}
	function g(e) {
		var r;
		d.if((0, t.not)(null != (r = n.valid) ? r : y), e);
	}
	(e.block$data(y, function () {
		if (!1 === n.errors) (v(), n.modifying && o(e), g(() => e.error()));
		else {
			let s,
				i,
				l = n.async
					? ((s = d.let("ruleErrs", null)),
						d.try(
							() => v((0, t._)`await `),
							(e) =>
								d.assign(y, !1).if(
									(0, t._)`${e} instanceof ${p.ValidationError}`,
									() => d.assign(s, (0, t._)`${e}.errors`),
									() => d.throw(e),
								),
						),
						s)
					: ((i = (0, t._)`${m}.errors`), d.assign(i, null), v(t.nil), i);
			(n.modifying && o(e),
				g(() =>
					(function (e, s) {
						let { gen: o } = e;
						o.if(
							(0, t._)`Array.isArray(${s})`,
							() => {
								(o
									.assign(
										r.default.vErrors,
										(0,
										t._)`${r.default.vErrors} === null ? ${s} : ${r.default.vErrors}.concat(${s})`,
									)
									.assign(r.default.errors, (0, t._)`${r.default.vErrors}.length`),
									(0, a.extendErrors)(e));
							},
							() => e.error(),
						);
					})(e, l),
				));
		}
	}),
		e.ok(null != (l = n.valid) ? l : y));
});
/** @line 34 */
(function validateKeyword() {
	if (def.errors === false) {
		assignValid();
		if (def.modifying) modifyData(cxt);
		reportErrs(() => cxt.error());
	} else {
		const ruleErrs = def.async ? validateAsync() : validateSync();
		if (def.modifying) modifyData(cxt);
		reportErrs(() => addErrs(cxt, ruleErrs));
	}
});
/** @line 34 */
(function y() {
	if (e.errors === !1) (f(), e.modifying && qn(t), m(() => t.error()));
	else {
		let g = e.async ? p() : h();
		(e.modifying && qn(t), m(() => $c(t, g)));
	}
});
/** @line 34 */
(function () {
	if (!1 === n.errors) (v(), n.modifying && o(e), g(() => e.error()));
	else {
		let s,
			i,
			l = n.async
				? ((s = d.let("ruleErrs", null)),
					d.try(
						() => v((0, t._)`await `),
						(e) =>
							d.assign(y, !1).if(
								(0, t._)`${e} instanceof ${p.ValidationError}`,
								() => d.assign(s, (0, t._)`${e}.errors`),
								() => d.throw(e),
							),
					),
					s)
				: ((i = (0, t._)`${m}.errors`), d.assign(i, null), v(t.nil), i);
		(n.modifying && o(e),
			g(() =>
				(function (e, s) {
					let { gen: o } = e;
					o.if(
						(0, t._)`Array.isArray(${s})`,
						() => {
							(o
								.assign(
									r.default.vErrors,
									(0,
									t._)`${r.default.vErrors} === null ? ${s} : ${r.default.vErrors}.concat(${s})`,
								)
								.assign(r.default.errors, (0, t._)`${r.default.vErrors}.length`),
								(0, a.extendErrors)(e));
						},
						() => e.error(),
					);
				})(e, l),
			));
	}
});
/** @line 48 */
(function validateAsync() {
	const ruleErrs = gen.let("ruleErrs", null);
	gen.try(
		() => assignValid((0, codegen_1._)`await `),
		(e) =>
			gen.assign(valid, false).if(
				(0, codegen_1._)`${e} instanceof ${it.ValidationError}`,
				() => gen.assign(ruleErrs, (0, codegen_1._)`${e}.errors`),
				() => gen.throw(e),
			),
	);
	return ruleErrs;
});
/** @line 48 */
(function p() {
	let g = s.let("ruleErrs", null);
	return (
		s.try(
			() => f((0, L._)`await `),
			(b) =>
				s.assign(d, !1).if(
					(0, L._)`${b} instanceof ${c.ValidationError}`,
					() => s.assign(g, (0, L._)`${b}.errors`),
					() => s.throw(b),
				),
		),
		g
	);
});
/** @line 50 */
(e) =>
	gen.assign(valid, false).if(
		(0, codegen_1._)`${e} instanceof ${it.ValidationError}`,
		() => gen.assign(ruleErrs, (0, codegen_1._)`${e}.errors`),
		() => gen.throw(e),
	);
/** @line 50 */
(b) =>
	s.assign(d, !1).if(
		(0, L._)`${b} instanceof ${c.ValidationError}`,
		() => s.assign(g, (0, L._)`${b}.errors`),
		() => s.throw(b),
	);
/** @line 53 */
(function validateSync() {
	const validateErrs = (0, codegen_1._)`${validateRef}.errors`;
	gen.assign(validateErrs, null);
	assignValid(codegen_1.nil);
	return validateErrs;
});
/** @line 53 */
(function h() {
	let g = (0, L._)`${u}.errors`;
	return (s.assign(g, null), f(L.nil), g);
});
/** @line 59 */
(function assignValid(_await = def.async ? (0, codegen_1._)`await ` : codegen_1.nil) {
	const passCxt = it.opts.passContext ? names_1.default.this : names_1.default.self;
	const passSchema = !(("compile" in def && !$data) || def.schema === false);
	gen.assign(
		valid,
		(0,
		codegen_1._)`${_await}${(0, code_1.callValidateCode)(cxt, validateRef, passCxt, passSchema)}`,
		def.modifying,
	);
});
/** @line 59 */
(function f(g = e.async ? (0, L._)`await ` : L.nil) {
	let b = c.opts.passContext ? Ne.default.this : Ne.default.self,
		w = !(("compile" in e && !a) || e.schema === !1);
	s.assign(d, (0, L._)`${g}${(0, pc.callValidateCode)(t, u, b, w)}`, e.modifying);
});
/** @line 59 */
(function v(a = n.async ? (0, t._)`await ` : t.nil) {
	let o = p.opts.passContext ? r.default.this : r.default.self,
		i = !(("compile" in n && !h) || !1 === n.schema);
	d.assign(y, (0, t._)`${a}${(0, s.callValidateCode)(e, m, o, i)}`, n.modifying);
});
/** @line 64 */
(function reportErrs(errors) {
	var _a2;
	gen.if((0, codegen_1.not)((_a2 = def.valid) !== null && _a2 !== void 0 ? _a2 : valid), errors);
});
/** @line 70 */
(function modifyData(cxt) {
	const { gen, data, it } = cxt;
	gen.if(it.parentData, () =>
		gen.assign(data, (0, codegen_1._)`${it.parentData}[${it.parentDataProperty}]`),
	);
});
/** @line 74 */
(function addErrs(cxt, errs) {
	const { gen } = cxt;
	gen.if(
		(0, codegen_1._)`Array.isArray(${errs})`,
		() => {
			gen
				.assign(
					names_1.default.vErrors,
					(0,
					codegen_1._)`${names_1.default.vErrors} === null ? ${errs} : ${names_1.default.vErrors}.concat(${errs})`,
				)
				.assign(names_1.default.errors, (0, codegen_1._)`${names_1.default.vErrors}.length`);
			(0, errors_1.extendErrors)(cxt);
		},
		() => cxt.error(),
	);
});
/** @line 74 */
(function $c(t, e) {
	let { gen: r } = t;
	r.if(
		(0, L._)`Array.isArray(${e})`,
		() => {
			(r
				.assign(
					Ne.default.vErrors,
					(0, L._)`${Ne.default.vErrors} === null ? ${e} : ${Ne.default.vErrors}.concat(${e})`,
				)
				.assign(Ne.default.errors, (0, L._)`${Ne.default.vErrors}.length`),
				(0, yc.extendErrors)(t));
		},
		() => t.error(),
	);
});
/** @line 76 */
() => {
	gen
		.assign(
			names_1.default.vErrors,
			(0,
			codegen_1._)`${names_1.default.vErrors} === null ? ${errs} : ${names_1.default.vErrors}.concat(${errs})`,
		)
		.assign(names_1.default.errors, (0, codegen_1._)`${names_1.default.vErrors}.length`);
	(0, errors_1.extendErrors)(cxt);
};
/** @line 76 */
() => {
	(r
		.assign(
			Ne.default.vErrors,
			(0, L._)`${Ne.default.vErrors} === null ? ${e} : ${Ne.default.vErrors}.concat(${e})`,
		)
		.assign(Ne.default.errors, (0, L._)`${Ne.default.vErrors}.length`),
		(0, yc.extendErrors)(t));
};
/** @line 87 */
(function useKeyword(gen, keyword, result) {
	if (result === void 0) throw new Error(`keyword "${keyword}" failed to compile`);
	return gen.scopeValue(
		"keyword",
		typeof result == "function"
			? { ref: result }
			: { ref: result, code: (0, codegen_1.stringify)(result) },
	);
});
/** @line 87 */
(function i(e, r, s) {
	if (void 0 === s) throw Error(`keyword "${r}" failed to compile`);
	return e.scopeValue(
		"keyword",
		"function" == typeof s ? { ref: s } : { ref: s, code: (0, t.stringify)(s) },
	);
});
/** @line 92 */
(function validSchemaType(schema, schemaType, allowUndefined = false) {
	return (
		!schemaType.length ||
		schemaType.some((st) =>
			st === "array"
				? Array.isArray(schema)
				: st === "object"
					? schema && typeof schema == "object" && !Array.isArray(schema)
					: typeof schema == st || (allowUndefined && typeof schema == "undefined"),
		)
	);
});
/** @line 92 */
(function wc(t, e, r = !1) {
	return (
		!e.length ||
		e.some((s) =>
			s === "array"
				? Array.isArray(t)
				: s === "object"
					? t && typeof t == "object" && !Array.isArray(t)
					: typeof t == s || (r && typeof t > "u"),
		)
	);
});
/** @line 92 */
(function (e, t, r = !1) {
	return (
		!t.length ||
		t.some((t) =>
			"array" === t
				? Array.isArray(e)
				: "object" === t
					? e && "object" == typeof e && !Array.isArray(e)
					: typeof e == t || (r && void 0 === e),
		)
	);
});
/** @line 95 */
(st) =>
	st === "array"
		? Array.isArray(schema)
		: st === "object"
			? schema && typeof schema == "object" && !Array.isArray(schema)
			: typeof schema == st || (allowUndefined && typeof schema == "undefined");
/** @line 95 */
(s) =>
	s === "array"
		? Array.isArray(t)
		: s === "object"
			? t && typeof t == "object" && !Array.isArray(t)
			: typeof t == s || (r && typeof t > "u");
/** @line 95 */
(t) =>
	"array" === t
		? Array.isArray(e)
		: "object" === t
			? e && "object" == typeof e && !Array.isArray(e)
			: typeof e == t || (r && void 0 === e);
/** @line 102 */
(function validateKeywordUsage({ schema, opts, self, errSchemaPath }, def, keyword) {
	if (Array.isArray(def.keyword) ? !def.keyword.includes(keyword) : def.keyword !== keyword) {
		throw new Error("ajv implementation error");
	}
	const deps = def.dependencies;
	if (
		deps === null || deps === void 0
			? void 0
			: deps.some((kwd) => !Object.prototype.hasOwnProperty.call(schema, kwd))
	) {
		throw new Error(`parent schema must have dependencies of ${keyword}: ${deps.join(",")}`);
	}
	if (def.validateSchema) {
		const valid = def.validateSchema(schema[keyword]);
		if (!valid) {
			const msg =
				`keyword "${keyword}" value is invalid at path "${errSchemaPath}": ` +
				self.errorsText(def.validateSchema.errors);
			if (opts.validateSchema === "log") self.logger.error(msg);
			else throw new Error(msg);
		}
	}
});
/** @line 102 */
(function bc({ schema: t, opts: e, self: r, errSchemaPath: s }, n, o) {
	if (Array.isArray(n.keyword) ? !n.keyword.includes(o) : n.keyword !== o)
		throw new Error("ajv implementation error");
	let i = n.dependencies;
	if (i?.some((a) => !Object.prototype.hasOwnProperty.call(t, a)))
		throw new Error(`parent schema must have dependencies of ${o}: ${i.join(",")}`);
	if (n.validateSchema && !n.validateSchema(t[o])) {
		let c =
			`keyword "${o}" value is invalid at path "${s}": ` + r.errorsText(n.validateSchema.errors);
		if (e.validateSchema === "log") r.logger.error(c);
		else throw new Error(c);
	}
});
/** @line 102 */
(function ({ schema: e, opts: t, self: r, errSchemaPath: s }, a, o) {
	if (Array.isArray(a.keyword) ? !a.keyword.includes(o) : a.keyword !== o)
		throw Error("ajv implementation error");
	let i = a.dependencies;
	if (null == i ? void 0 : i.some((t) => !Object.prototype.hasOwnProperty.call(e, t)))
		throw Error(`parent schema must have dependencies of ${o}: ${i.join(",")}`);
	if (a.validateSchema && !a.validateSchema(e[o])) {
		let e =
			`keyword "${o}" value is invalid at path "${s}": ` + r.errorsText(a.validateSchema.errors);
		if ("log" === t.validateSchema) r.logger.error(e);
		else throw Error(e);
	}
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/compile/validate/subschema.js
 * @license MIT
 */
/** @line 6 */
(function getSubschema(
	it,
	{ keyword, schemaProp, schema, schemaPath, errSchemaPath, topSchemaRef },
) {
	if (keyword !== void 0 && schema !== void 0) {
		throw new Error('both "keyword" and "schema" passed, only one allowed');
	}
	if (keyword !== void 0) {
		const sch = it.schema[keyword];
		return schemaProp === void 0
			? {
					schema: sch,
					schemaPath: (0, codegen_1._)`${it.schemaPath}${(0, codegen_1.getProperty)(keyword)}`,
					errSchemaPath: `${it.errSchemaPath}/${keyword}`,
				}
			: {
					schema: sch[schemaProp],
					schemaPath: (0,
					codegen_1._)`${it.schemaPath}${(0, codegen_1.getProperty)(keyword)}${(0, codegen_1.getProperty)(schemaProp)}`,
					errSchemaPath: `${it.errSchemaPath}/${keyword}/${(0, util_1.escapeFragment)(schemaProp)}`,
				};
	}
	if (schema !== void 0) {
		if (schemaPath === void 0 || errSchemaPath === void 0 || topSchemaRef === void 0) {
			throw new Error(
				'"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"',
			);
		}
		return {
			schema,
			schemaPath,
			topSchemaRef,
			errSchemaPath,
		};
	}
	throw new Error('either "keyword" or "schema" must be passed');
});
/** @line 6 */
(function Ec(
	t,
	{ keyword: e, schemaProp: r, schema: s, schemaPath: n, errSchemaPath: o, topSchemaRef: i },
) {
	if (e !== void 0 && s !== void 0)
		throw new Error('both "keyword" and "schema" passed, only one allowed');
	if (e !== void 0) {
		let a = t.schema[e];
		return r === void 0
			? {
					schema: a,
					schemaPath: (0, ae._)`${t.schemaPath}${(0, ae.getProperty)(e)}`,
					errSchemaPath: `${t.errSchemaPath}/${e}`,
				}
			: {
					schema: a[r],
					schemaPath: (0, ae._)`${t.schemaPath}${(0, ae.getProperty)(e)}${(0, ae.getProperty)(r)}`,
					errSchemaPath: `${t.errSchemaPath}/${e}/${(0, jn.escapeFragment)(r)}`,
				};
	}
	if (s !== void 0) {
		if (n === void 0 || o === void 0 || i === void 0)
			throw new Error(
				'"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"',
			);
		return { schema: s, schemaPath: n, topSchemaRef: i, errSchemaPath: o };
	}
	throw new Error('either "keyword" or "schema" must be passed');
});
/** @line 6 */
(function (
	e,
	{ keyword: s, schemaProp: a, schema: o, schemaPath: i, errSchemaPath: n, topSchemaRef: l },
) {
	if (void 0 !== s && void 0 !== o)
		throw Error('both "keyword" and "schema" passed, only one allowed');
	if (void 0 !== s) {
		let o = e.schema[s];
		return void 0 === a
			? {
					schema: o,
					schemaPath: (0, t._)`${e.schemaPath}${(0, t.getProperty)(s)}`,
					errSchemaPath: `${e.errSchemaPath}/${s}`,
				}
			: {
					schema: o[a],
					schemaPath: (0, t._)`${e.schemaPath}${(0, t.getProperty)(s)}${(0, t.getProperty)(a)}`,
					errSchemaPath: `${e.errSchemaPath}/${s}/${(0, r.escapeFragment)(a)}`,
				};
	}
	if (void 0 !== o) {
		if (void 0 === i || void 0 === n || void 0 === l)
			throw Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
		return { schema: o, schemaPath: i, topSchemaRef: l, errSchemaPath: n };
	}
	throw Error('either "keyword" or "schema" must be passed');
});
/** @line 38 */
(function extendSubschemaData(
	subschema,
	it,
	{ dataProp, dataPropType: dpType, data, dataTypes, propertyName },
) {
	if (data !== void 0 && dataProp !== void 0) {
		throw new Error('both "data" and "dataProp" passed, only one allowed');
	}
	const { gen } = it;
	if (dataProp !== void 0) {
		const { errorPath, dataPathArr, opts } = it;
		const nextData = gen.let(
			"data",
			(0, codegen_1._)`${it.data}${(0, codegen_1.getProperty)(dataProp)}`,
			true,
		);
		dataContextProps(nextData);
		subschema.errorPath = (0,
		codegen_1.str)`${errorPath}${(0, util_1.getErrorPath)(dataProp, dpType, opts.jsPropertySyntax)}`;
		subschema.parentDataProperty = (0, codegen_1._)`${dataProp}`;
		subschema.dataPathArr = [...dataPathArr, subschema.parentDataProperty];
	}
	if (data !== void 0) {
		const nextData = data instanceof codegen_1.Name ? data : gen.let("data", data, true);
		dataContextProps(nextData);
		if (propertyName !== void 0) subschema.propertyName = propertyName;
	}
	if (dataTypes) subschema.dataTypes = dataTypes;
	function dataContextProps(_nextData) {
		subschema.data = _nextData;
		subschema.dataLevel = it.dataLevel + 1;
		subschema.dataTypes = [];
		it.definedProperties = /* @__PURE__ */ new Set();
		subschema.parentData = it.data;
		subschema.dataNames = [...it.dataNames, _nextData];
	}
});
/** @line 38 */
(function Sc(t, e, { dataProp: r, dataPropType: s, data: n, dataTypes: o, propertyName: i }) {
	if (n !== void 0 && r !== void 0)
		throw new Error('both "data" and "dataProp" passed, only one allowed');
	let { gen: a } = e;
	if (r !== void 0) {
		let { errorPath: l, dataPathArr: u, opts: d } = e,
			y = a.let("data", (0, ae._)`${e.data}${(0, ae.getProperty)(r)}`, !0);
		(c(y),
			(t.errorPath = (0, ae.str)`${l}${(0, jn.getErrorPath)(r, s, d.jsPropertySyntax)}`),
			(t.parentDataProperty = (0, ae._)`${r}`),
			(t.dataPathArr = [...u, t.parentDataProperty]));
	}
	if (n !== void 0) {
		let l = n instanceof ae.Name ? n : a.let("data", n, !0);
		(c(l), i !== void 0 && (t.propertyName = i));
	}
	o && (t.dataTypes = o);
	function c(l) {
		((t.data = l),
			(t.dataLevel = e.dataLevel + 1),
			(t.dataTypes = []),
			(e.definedProperties = new Set()),
			(t.parentData = e.data),
			(t.dataNames = [...e.dataNames, l]));
	}
});
/** @line 38 */
(function (e, s, { dataProp: a, dataPropType: o, data: i, dataTypes: n, propertyName: l }) {
	if (void 0 !== i && void 0 !== a)
		throw Error('both "data" and "dataProp" passed, only one allowed');
	let { gen: d } = s;
	if (void 0 !== a) {
		let { errorPath: i, dataPathArr: n, opts: l } = s;
		(u(d.let("data", (0, t._)`${s.data}${(0, t.getProperty)(a)}`, !0)),
			(e.errorPath = (0, t.str)`${i}${(0, r.getErrorPath)(a, o, l.jsPropertySyntax)}`),
			(e.parentDataProperty = (0, t._)`${a}`),
			(e.dataPathArr = [...n, e.parentDataProperty]));
	}
	function u(t) {
		((e.data = t),
			(e.dataLevel = s.dataLevel + 1),
			(e.dataTypes = []),
			(s.definedProperties = new Set()),
			(e.parentData = s.data),
			(e.dataNames = [...s.dataNames, t]));
	}
	(void 0 !== i &&
		(u(i instanceof t.Name ? i : d.let("data", i, !0)), void 0 !== l && (e.propertyName = l)),
		n && (e.dataTypes = n));
});
/** @line 60 */
(function dataContextProps(_nextData) {
	subschema.data = _nextData;
	subschema.dataLevel = it.dataLevel + 1;
	subschema.dataTypes = [];
	it.definedProperties = /* @__PURE__ */ new Set();
	subschema.parentData = it.data;
	subschema.dataNames = [...it.dataNames, _nextData];
});
/** @line 60 */
(function c(l) {
	((t.data = l),
		(t.dataLevel = e.dataLevel + 1),
		(t.dataTypes = []),
		(e.definedProperties = new Set()),
		(t.parentData = e.data),
		(t.dataNames = [...e.dataNames, l]));
});
/** @line 70 */
(function extendSubschemaMode(
	subschema,
	{ jtdDiscriminator, jtdMetadata, compositeRule, createErrors, allErrors },
) {
	if (compositeRule !== void 0) subschema.compositeRule = compositeRule;
	if (createErrors !== void 0) subschema.createErrors = createErrors;
	if (allErrors !== void 0) subschema.allErrors = allErrors;
	subschema.jtdDiscriminator = jtdDiscriminator;
	subschema.jtdMetadata = jtdMetadata;
});
/** @line 70 */
(function Pc(
	t,
	{ jtdDiscriminator: e, jtdMetadata: r, compositeRule: s, createErrors: n, allErrors: o },
) {
	(s !== void 0 && (t.compositeRule = s),
		n !== void 0 && (t.createErrors = n),
		o !== void 0 && (t.allErrors = o),
		(t.jtdDiscriminator = e),
		(t.jtdMetadata = r));
});
/** @line 70 */
(function (
	e,
	{ jtdDiscriminator: t, jtdMetadata: r, compositeRule: s, createErrors: a, allErrors: o },
) {
	(void 0 !== s && (e.compositeRule = s),
		void 0 !== a && (e.createErrors = a),
		void 0 !== o && (e.allErrors = o),
		(e.jtdDiscriminator = t),
		(e.jtdMetadata = r));
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/core.js
 * @license MIT
 */
/** @line 65 */
(function requiredOptions(o) {
	var _a,
		_b,
		_c,
		_d,
		_e,
		_f,
		_g,
		_h,
		_j,
		_k,
		_l,
		_m,
		_o,
		_p,
		_q,
		_r,
		_s,
		_t,
		_u,
		_v,
		_w,
		_x,
		_y,
		_z,
		_0;
	const s = o.strict;
	const _optz = (_a = o.code) === null || _a === void 0 ? void 0 : _a.optimize;
	const optimize = _optz === true || _optz === void 0 ? 1 : _optz || 0;
	const regExp =
		(_c = (_b = o.code) === null || _b === void 0 ? void 0 : _b.regExp) !== null && _c !== void 0
			? _c
			: defaultRegExp;
	const uriResolver = (_d = o.uriResolver) !== null && _d !== void 0 ? _d : uri_1.default;
	return {
		strictSchema:
			(_f = (_e = o.strictSchema) !== null && _e !== void 0 ? _e : s) !== null && _f !== void 0
				? _f
				: true,
		strictNumbers:
			(_h = (_g = o.strictNumbers) !== null && _g !== void 0 ? _g : s) !== null && _h !== void 0
				? _h
				: true,
		strictTypes:
			(_k = (_j = o.strictTypes) !== null && _j !== void 0 ? _j : s) !== null && _k !== void 0
				? _k
				: "log",
		strictTuples:
			(_m = (_l = o.strictTuples) !== null && _l !== void 0 ? _l : s) !== null && _m !== void 0
				? _m
				: "log",
		strictRequired:
			(_p = (_o = o.strictRequired) !== null && _o !== void 0 ? _o : s) !== null && _p !== void 0
				? _p
				: false,
		code: o.code ? { ...o.code, optimize, regExp } : { optimize, regExp },
		loopRequired: (_q = o.loopRequired) !== null && _q !== void 0 ? _q : MAX_EXPRESSION,
		loopEnum: (_r = o.loopEnum) !== null && _r !== void 0 ? _r : MAX_EXPRESSION,
		meta: (_s = o.meta) !== null && _s !== void 0 ? _s : true,
		messages: (_t = o.messages) !== null && _t !== void 0 ? _t : true,
		inlineRefs: (_u = o.inlineRefs) !== null && _u !== void 0 ? _u : true,
		schemaId: (_v = o.schemaId) !== null && _v !== void 0 ? _v : "$id",
		addUsedSchema: (_w = o.addUsedSchema) !== null && _w !== void 0 ? _w : true,
		validateSchema: (_x = o.validateSchema) !== null && _x !== void 0 ? _x : true,
		validateFormats: (_y = o.validateFormats) !== null && _y !== void 0 ? _y : true,
		unicodeRegExp: (_z = o.unicodeRegExp) !== null && _z !== void 0 ? _z : true,
		int32range: (_0 = o.int32range) !== null && _0 !== void 0 ? _0 : true,
		uriResolver,
	};
});
/** @line 65 */
(function bl(t) {
	var e, r, s, n, o, i, a, c, l, u, d, y, p, h, f, m, g, b, w, j, E, oe, ue, ar, cr;
	let Be = t.strict,
		ur = (e = t.code) === null || e === void 0 ? void 0 : e.optimize,
		en = ur === !0 || ur === void 0 ? 1 : ur || 0,
		tn =
			(s = (r = t.code) === null || r === void 0 ? void 0 : r.regExp) !== null && s !== void 0
				? s
				: Fo,
		Bi = (n = t.uriResolver) !== null && n !== void 0 ? n : gl.default;
	return {
		strictSchema:
			(i = (o = t.strictSchema) !== null && o !== void 0 ? o : Be) !== null && i !== void 0
				? i
				: !0,
		strictNumbers:
			(c = (a = t.strictNumbers) !== null && a !== void 0 ? a : Be) !== null && c !== void 0
				? c
				: !0,
		strictTypes:
			(u = (l = t.strictTypes) !== null && l !== void 0 ? l : Be) !== null && u !== void 0
				? u
				: "log",
		strictTuples:
			(y = (d = t.strictTuples) !== null && d !== void 0 ? d : Be) !== null && y !== void 0
				? y
				: "log",
		strictRequired:
			(h = (p = t.strictRequired) !== null && p !== void 0 ? p : Be) !== null && h !== void 0
				? h
				: !1,
		code: t.code ? { ...t.code, optimize: en, regExp: tn } : { optimize: en, regExp: tn },
		loopRequired: (f = t.loopRequired) !== null && f !== void 0 ? f : Ao,
		loopEnum: (m = t.loopEnum) !== null && m !== void 0 ? m : Ao,
		meta: (g = t.meta) !== null && g !== void 0 ? g : !0,
		messages: (b = t.messages) !== null && b !== void 0 ? b : !0,
		inlineRefs: (w = t.inlineRefs) !== null && w !== void 0 ? w : !0,
		schemaId: (j = t.schemaId) !== null && j !== void 0 ? j : "$id",
		addUsedSchema: (E = t.addUsedSchema) !== null && E !== void 0 ? E : !0,
		validateSchema: (oe = t.validateSchema) !== null && oe !== void 0 ? oe : !0,
		validateFormats: (ue = t.validateFormats) !== null && ue !== void 0 ? ue : !0,
		unicodeRegExp: (ar = t.unicodeRegExp) !== null && ar !== void 0 ? ar : !0,
		int32range: (cr = t.int32range) !== null && cr !== void 0 ? cr : !0,
		uriResolver: Bi,
	};
});
/** @line 94 */
({
	method(opts = {}) {
		this.schemas = {};
		this.refs = {};
		this.formats = /* @__PURE__ */ Object.create(null);
		this._compilations = /* @__PURE__ */ new Set();
		this._loading = {};
		this._cache = /* @__PURE__ */ new Map();
		opts = this.opts = { ...opts, ...requiredOptions(opts) };
		const { es5, lines } = this.opts.code;
		this.scope = new codegen_2.ValueScope({ scope: {}, prefixes: EXT_SCOPE_NAMES, es5, lines });
		this.logger = getLogger(opts.logger);
		const formatOpt = opts.validateFormats;
		opts.validateFormats = false;
		this.RULES = (0, rules_1.getRules)();
		checkOptions.call(this, removedOptions, opts, "NOT SUPPORTED");
		checkOptions.call(this, deprecatedOptions, opts, "DEPRECATED", "warn");
		this._metaOpts = getMetaSchemaOptions.call(this);
		if (opts.formats) addInitialFormats.call(this);
		this._addVocabularies();
		this._addDefaultMetaSchema();
		if (opts.keywords) addInitialKeywords.call(this, opts.keywords);
		if (typeof opts.meta == "object") this.addMetaSchema(opts.meta);
		addInitialSchemas.call(this);
		opts.validateFormats = formatOpt;
	},
});
/** @line 94 */
({
	method(e = {}) {
		((this.schemas = {}),
			(this.refs = {}),
			(this.formats = Object.create(null)),
			(this._compilations = new Set()),
			(this._loading = {}),
			(this._cache = new Map()),
			(e = this.opts = { ...e, ...bl(e) }));
		let { es5: r, lines: s } = this.opts.code;
		((this.scope = new yl.ValueScope({ scope: {}, prefixes: $l, es5: r, lines: s })),
			(this.logger = kl(e.logger)));
		let n = e.validateFormats;
		((e.validateFormats = !1),
			(this.RULES = (0, pl.getRules)()),
			Do.call(this, vl, e, "NOT SUPPORTED"),
			Do.call(this, wl, e, "DEPRECATED", "warn"),
			(this._metaOpts = Nl.call(this)),
			e.formats && Sl.call(this),
			this._addVocabularies(),
			this._addDefaultMetaSchema(),
			e.keywords && Pl.call(this, e.keywords),
			typeof e.meta == "object" && this.addMetaSchema(e.meta),
			El.call(this),
			(e.validateFormats = n));
	},
});
/** @line 125 */
({
	method() {
		const { $data, meta, schemaId } = this.opts;
		let _dataRefSchema = $dataRefSchema;
		if (schemaId === "id") {
			_dataRefSchema = { ...$dataRefSchema };
			_dataRefSchema.id = _dataRefSchema.$id;
			delete _dataRefSchema.$id;
		}
		if (meta && $data) this.addMetaSchema(_dataRefSchema, _dataRefSchema[schemaId], false);
	},
});
/** @line 125 */
({
	method() {
		let { $data: e, meta: r, schemaId: s } = this.opts,
			n = Co;
		(s === "id" && ((n = { ...Co }), (n.id = n.$id), delete n.$id),
			r && e && this.addMetaSchema(n, n[s], !1));
	},
});
/** @line 125 */
({
	method() {
		let { $data: e, meta: t, schemaId: r } = this.opts,
			s = h;
		("id" === r && (((s = { ...h }).id = s.$id), delete s.$id),
			t && e && this.addMetaSchema(s, s[r], !1));
	},
});
/** @line 136 */
({
	method() {
		const { meta, schemaId } = this.opts;
		return (this.opts.defaultMeta = typeof meta == "object" ? meta[schemaId] || meta : void 0);
	},
});
/** @line 136 */
({
	method() {
		let { meta: e, schemaId: t } = this.opts;
		return (this.opts.defaultMeta = "object" == typeof e ? e[t] || e : void 0);
	},
});
/** @line 140 */
({
	method(schemaKeyRef, data) {
		let v;
		if (typeof schemaKeyRef == "string") {
			v = this.getSchema(schemaKeyRef);
			if (!v) throw new Error(`no schema with key or ref "${schemaKeyRef}"`);
		} else {
			v = this.compile(schemaKeyRef);
		}
		const valid = v(data);
		if (!("$async" in v)) this.errors = v.errors;
		return valid;
	},
});
/** @line 140 */
({
	method(e, r) {
		let s;
		if (typeof e == "string") {
			if (((s = this.getSchema(e)), !s)) throw new Error(`no schema with key or ref "${e}"`);
		} else s = this.compile(e);
		let n = s(r);
		return ("$async" in s || (this.errors = s.errors), n);
	},
});
/** @line 140 */
({
	method(e, t) {
		let r;
		if ("string" == typeof e) {
			if (!(r = this.getSchema(e))) throw Error(`no schema with key or ref "${e}"`);
		} else r = this.compile(e);
		let s = r(t);
		return ("$async" in r || (this.errors = r.errors), s);
	},
});
/** @line 162 */
({
	method(schema, meta) {
		if (typeof this.opts.loadSchema != "function") {
			throw new Error("options.loadSchema should be a function");
		}
		const { loadSchema } = this.opts;
		return runCompileAsync.call(this, schema, meta);
		async function runCompileAsync(_schema, _meta) {
			await loadMetaSchema.call(this, _schema.$schema);
			const sch = this._addSchema(_schema, _meta);
			return sch.validate || _compileAsync.call(this, sch);
		}
		async function loadMetaSchema($ref) {
			if ($ref && !this.getSchema($ref)) {
				await runCompileAsync.call(this, { $ref }, true);
			}
		}
		async function _compileAsync(sch) {
			try {
				return this._compileSchemaEnv(sch);
			} catch (e) {
				if (!(e instanceof ref_error_1.default)) throw e;
				checkLoaded.call(this, e);
				await loadMissingSchema.call(this, e.missingSchema);
				return _compileAsync.call(this, sch);
			}
		}
		function checkLoaded({ missingSchema: ref, missingRef }) {
			if (this.refs[ref]) {
				throw new Error(`AnySchema ${ref} is loaded but ${missingRef} cannot be resolved`);
			}
		}
		async function loadMissingSchema(ref) {
			const _schema = await _loadSchema.call(this, ref);
			if (!this.refs[ref]) await loadMetaSchema.call(this, _schema.$schema);
			if (!this.refs[ref]) this.addSchema(_schema, ref, meta);
		}
		async function _loadSchema(ref) {
			const p = this._loading[ref];
			if (p) return p;
			try {
				return await (this._loading[ref] = loadSchema(ref));
			} finally {
				delete this._loading[ref];
			}
		}
	},
});
/** @line 162 */
({
	method(e, r) {
		if (typeof this.opts.loadSchema != "function")
			throw new Error("options.loadSchema should be a function");
		let { loadSchema: s } = this.opts;
		return n.call(this, e, r);
		async function n(u, d) {
			await o.call(this, u.$schema);
			let y = this._addSchema(u, d);
			return y.validate || i.call(this, y);
		}
		async function o(u) {
			u && !this.getSchema(u) && (await n.call(this, { $ref: u }, !0));
		}
		async function i(u) {
			try {
				return this._compileSchemaEnv(u);
			} catch (d) {
				if (!(d instanceof xo.default)) throw d;
				return (a.call(this, d), await c.call(this, d.missingSchema), i.call(this, u));
			}
		}
		function a({ missingSchema: u, missingRef: d }) {
			if (this.refs[u]) throw new Error(`AnySchema ${u} is loaded but ${d} cannot be resolved`);
		}
		async function c(u) {
			let d = await l.call(this, u);
			(this.refs[u] || (await o.call(this, d.$schema)), this.refs[u] || this.addSchema(d, u, r));
		}
		async function l(u) {
			let d = this._loading[u];
			if (d) return d;
			try {
				return await (this._loading[u] = s(u));
			} finally {
				delete this._loading[u];
			}
		}
	},
});
/** @line 162 */
({
	method(e, t) {
		if ("function" != typeof this.opts.loadSchema)
			throw Error("options.loadSchema should be a function");
		let { loadSchema: r } = this.opts;
		return s.call(this, e, t);
		async function s(e, t) {
			await o.call(this, e.$schema);
			let r = this._addSchema(e, t);
			return r.validate || i.call(this, r);
		}
		async function o(e) {
			e && !this.getSchema(e) && (await s.call(this, { $ref: e }, !0));
		}
		async function i(e) {
			try {
				return this._compileSchemaEnv(e);
			} catch (t) {
				if (!(t instanceof a.default)) throw t;
				return (n.call(this, t), await l.call(this, t.missingSchema), i.call(this, e));
			}
		}
		function n({ missingSchema: e, missingRef: t }) {
			if (this.refs[e]) throw Error(`AnySchema ${e} is loaded but ${t} cannot be resolved`);
		}
		async function l(e) {
			let r = await d.call(this, e);
			(this.refs[e] || (await o.call(this, r.$schema)), this.refs[e] || this.addSchema(r, e, t));
		}
		async function d(e) {
			let t = this._loading[e];
			if (t) return t;
			try {
				return await (this._loading[e] = r(e));
			} finally {
				delete this._loading[e];
			}
		}
	},
});
/** @line 168 */
(async function runCompileAsync(_schema, _meta) {
	await loadMetaSchema.call(this, _schema.$schema);
	const sch = this._addSchema(_schema, _meta);
	return sch.validate || _compileAsync.call(this, sch);
});
/** @line 178 */
(async function _compileAsync(sch) {
	try {
		return this._compileSchemaEnv(sch);
	} catch (e) {
		if (!(e instanceof ref_error_1.default)) throw e;
		checkLoaded.call(this, e);
		await loadMissingSchema.call(this, e.missingSchema);
		return _compileAsync.call(this, sch);
	}
});
/** @line 178 */
(async function i(u) {
	try {
		return this._compileSchemaEnv(u);
	} catch (d) {
		if (!(d instanceof xo.default)) throw d;
		return (a.call(this, d), await c.call(this, d.missingSchema), i.call(this, u));
	}
});
/** @line 195 */
(async function loadMissingSchema(ref) {
	const _schema = await _loadSchema.call(this, ref);
	if (!this.refs[ref]) await loadMetaSchema.call(this, _schema.$schema);
	if (!this.refs[ref]) this.addSchema(_schema, ref, meta);
});
/** @line 195 */
(async function c(u) {
	let d = await l.call(this, u);
	(this.refs[u] || (await o.call(this, d.$schema)), this.refs[u] || this.addSchema(d, u, r));
});
/** @line 202 */
(async function _loadSchema(ref) {
	const p = this._loading[ref];
	if (p) return p;
	try {
		return await (this._loading[ref] = loadSchema(ref));
	} finally {
		delete this._loading[ref];
	}
});
/** @line 215 */
({
	method(schema, key, _meta, _validateSchema = this.opts.validateSchema) {
		if (Array.isArray(schema)) {
			for (const sch of schema) this.addSchema(sch, void 0, _meta, _validateSchema);
			return this;
		}
		let id;
		if (typeof schema === "object") {
			const { schemaId } = this.opts;
			id = schema[schemaId];
			if (id !== void 0 && typeof id != "string") {
				throw new Error(`schema ${schemaId} must be string`);
			}
		}
		key = (0, resolve_1.normalizeId)(key || id);
		this._checkUnique(key);
		this.schemas[key] = this._addSchema(schema, _meta, key, _validateSchema, true);
		return this;
	},
});
/** @line 215 */
({
	method(e, r, s, n = this.opts.validateSchema) {
		if (Array.isArray(e)) {
			for (let i of e) this.addSchema(i, void 0, s, n);
			return this;
		}
		let o;
		if (typeof e == "object") {
			let { schemaId: i } = this.opts;
			if (((o = e[i]), o !== void 0 && typeof o != "string"))
				throw new Error(`schema ${i} must be string`);
		}
		return (
			(r = (0, ht.normalizeId)(r || o)),
			this._checkUnique(r),
			(this.schemas[r] = this._addSchema(e, s, r, n, !0)),
			this
		);
	},
});
/** @line 215 */
({
	method(e, t, r, s = this.opts.validateSchema) {
		let a;
		if (Array.isArray(e)) {
			for (let t of e) this.addSchema(t, void 0, r, s);
			return this;
		}
		if ("object" == typeof e) {
			let { schemaId: t } = this.opts;
			if (void 0 !== (a = e[t]) && "string" != typeof a) throw Error(`schema ${t} must be string`);
		}
		return (
			(t = (0, l.normalizeId)(t || a)),
			this._checkUnique(t),
			(this.schemas[t] = this._addSchema(e, r, t, s, !0)),
			this
		);
	},
});
/** @line 247 */
({
	method(schema, throwOrLogError) {
		if (typeof schema == "boolean") return true;
		let $schema;
		$schema = schema.$schema;
		if ($schema !== void 0 && typeof $schema != "string") {
			throw new Error("$schema must be a string");
		}
		$schema = $schema || this.opts.defaultMeta || this.defaultMeta();
		if (!$schema) {
			this.logger.warn("meta-schema not available");
			this.errors = null;
			return true;
		}
		const valid = this.validate($schema, schema);
		if (!valid && throwOrLogError) {
			const message = "schema is invalid: " + this.errorsText();
			if (this.opts.validateSchema === "log") this.logger.error(message);
			else throw new Error(message);
		}
		return valid;
	},
});
/** @line 247 */
({
	method(e, r) {
		if (typeof e == "boolean") return !0;
		let s;
		if (((s = e.$schema), s !== void 0 && typeof s != "string"))
			throw new Error("$schema must be a string");
		if (((s = s || this.opts.defaultMeta || this.defaultMeta()), !s))
			return (this.logger.warn("meta-schema not available"), (this.errors = null), !0);
		let n = this.validate(s, e);
		if (!n && r) {
			let o = "schema is invalid: " + this.errorsText();
			if (this.opts.validateSchema === "log") this.logger.error(o);
			else throw new Error(o);
		}
		return n;
	},
});
/** @line 247 */
({
	method(e, t) {
		let r;
		if ("boolean" == typeof e) return !0;
		if (void 0 !== (r = e.$schema) && "string" != typeof r) throw Error("$schema must be a string");
		if (!(r = r || this.opts.defaultMeta || this.defaultMeta()))
			return (this.logger.warn("meta-schema not available"), (this.errors = null), !0);
		let s = this.validate(r, e);
		if (!s && t) {
			let e = "schema is invalid: " + this.errorsText();
			if ("log" === this.opts.validateSchema) this.logger.error(e);
			else throw Error(e);
		}
		return s;
	},
});
/** @line 273 */
({
	method(keyRef) {
		let sch;
		while (typeof (sch = getSchEnv.call(this, keyRef)) == "string") keyRef = sch;
		if (sch === void 0) {
			const { schemaId } = this.opts;
			const root = new compile_1.SchemaEnv({ schema: {}, schemaId });
			sch = compile_1.resolveSchema.call(this, root, keyRef);
			if (!sch) return;
			this.refs[keyRef] = sch;
		}
		return sch.validate || this._compileSchemaEnv(sch);
	},
});
/** @line 273 */
({
	method(e) {
		let r;
		for (; typeof (r = Mo.call(this, e)) == "string";) e = r;
		if (r === void 0) {
			let { schemaId: s } = this.opts,
				n = new ft.SchemaEnv({ schema: {}, schemaId: s });
			if (((r = ft.resolveSchema.call(this, n, e)), !r)) return;
			this.refs[e] = r;
		}
		return r.validate || this._compileSchemaEnv(r);
	},
});
/** @line 273 */
({
	method(e) {
		let t;
		for (; "string" == typeof (t = P.call(this, e));) e = t;
		if (void 0 === t) {
			let { schemaId: r } = this.opts,
				s = new i.SchemaEnv({ schema: {}, schemaId: r });
			if (!(t = i.resolveSchema.call(this, s, e))) return;
			this.refs[e] = t;
		}
		return t.validate || this._compileSchemaEnv(t);
	},
});
/** @line 291 */
({
	method(schemaKeyRef) {
		if (schemaKeyRef instanceof RegExp) {
			this._removeAllSchemas(this.schemas, schemaKeyRef);
			this._removeAllSchemas(this.refs, schemaKeyRef);
			return this;
		}
		switch (typeof schemaKeyRef) {
			case "undefined":
				this._removeAllSchemas(this.schemas);
				this._removeAllSchemas(this.refs);
				this._cache.clear();
				return this;
			case "string": {
				const sch = getSchEnv.call(this, schemaKeyRef);
				if (typeof sch == "object") this._cache.delete(sch.schema);
				delete this.schemas[schemaKeyRef];
				delete this.refs[schemaKeyRef];
				return this;
			}
			case "object": {
				const cacheKey = schemaKeyRef;
				this._cache.delete(cacheKey);
				let id = schemaKeyRef[this.opts.schemaId];
				if (id) {
					id = (0, resolve_1.normalizeId)(id);
					delete this.schemas[id];
					delete this.refs[id];
				}
				return this;
			}
			default:
				throw new Error("ajv.removeSchema: invalid parameter");
		}
	},
});
/** @line 291 */
({
	method(e) {
		if (e instanceof RegExp)
			return (this._removeAllSchemas(this.schemas, e), this._removeAllSchemas(this.refs, e), this);
		switch (typeof e) {
			case "undefined":
				return (
					this._removeAllSchemas(this.schemas),
					this._removeAllSchemas(this.refs),
					this._cache.clear(),
					this
				);
			case "string": {
				let r = Mo.call(this, e);
				return (
					typeof r == "object" && this._cache.delete(r.schema),
					delete this.schemas[e],
					delete this.refs[e],
					this
				);
			}
			case "object": {
				let r = e;
				this._cache.delete(r);
				let s = e[this.opts.schemaId];
				return (
					s && ((s = (0, ht.normalizeId)(s)), delete this.schemas[s], delete this.refs[s]), this
				);
			}
			default:
				throw new Error("ajv.removeSchema: invalid parameter");
		}
	},
});
/** @line 291 */
({
	method(e) {
		if (e instanceof RegExp)
			return (this._removeAllSchemas(this.schemas, e), this._removeAllSchemas(this.refs, e), this);
		switch (typeof e) {
			case "undefined":
				return (
					this._removeAllSchemas(this.schemas),
					this._removeAllSchemas(this.refs),
					this._cache.clear(),
					this
				);
			case "string": {
				let t = P.call(this, e);
				return (
					"object" == typeof t && this._cache.delete(t.schema),
					delete this.schemas[e],
					delete this.refs[e],
					this
				);
			}
			case "object": {
				this._cache.delete(e);
				let t = e[this.opts.schemaId];
				return (
					t && ((t = (0, l.normalizeId)(t)), delete this.schemas[t], delete this.refs[t]), this
				);
			}
			default:
				throw Error("ajv.removeSchema: invalid parameter");
		}
	},
});
/** @line 332 */
({
	method(kwdOrDef, def) {
		let keyword;
		if (typeof kwdOrDef == "string") {
			keyword = kwdOrDef;
			if (typeof def == "object") {
				this.logger.warn("these parameters are deprecated, see docs for addKeyword");
				def.keyword = keyword;
			}
		} else if (typeof kwdOrDef == "object" && def === void 0) {
			def = kwdOrDef;
			keyword = def.keyword;
			if (Array.isArray(keyword) && !keyword.length) {
				throw new Error("addKeywords: keyword must be string or non-empty array");
			}
		} else {
			throw new Error("invalid addKeywords parameters");
		}
		checkKeyword.call(this, keyword, def);
		if (!def) {
			(0, util_1.eachItem)(keyword, (kwd) => addRule.call(this, kwd));
			return this;
		}
		keywordMetaschema.call(this, def);
		const definition = {
			...def,
			type: (0, dataType_1.getJSONTypes)(def.type),
			schemaType: (0, dataType_1.getJSONTypes)(def.schemaType),
		};
		(0, util_1.eachItem)(
			keyword,
			definition.type.length === 0
				? (k) => addRule.call(this, k, definition)
				: (k) => definition.type.forEach((t) => addRule.call(this, k, definition, t)),
		);
		return this;
	},
});
/** @line 332 */
({
	method(e, r) {
		let s;
		if (typeof e == "string")
			((s = e),
				typeof r == "object" &&
					(this.logger.warn("these parameters are deprecated, see docs for addKeyword"),
					(r.keyword = s)));
		else if (typeof e == "object" && r === void 0) {
			if (((r = e), (s = r.keyword), Array.isArray(s) && !s.length))
				throw new Error("addKeywords: keyword must be string or non-empty array");
		} else throw new Error("invalid addKeywords parameters");
		if ((Il.call(this, s, r), !r)) return ((0, ls.eachItem)(s, (o) => us.call(this, o)), this);
		jl.call(this, r);
		let n = {
			...r,
			type: (0, Gt.getJSONTypes)(r.type),
			schemaType: (0, Gt.getJSONTypes)(r.schemaType),
		};
		return (
			(0, ls.eachItem)(
				s,
				n.type.length === 0
					? (o) => us.call(this, o, n)
					: (o) => n.type.forEach((i) => us.call(this, o, n, i)),
			),
			this
		);
	},
});
/** @line 332 */
({
	method(e, t) {
		let r;
		if ("string" == typeof e)
			((r = e),
				"object" == typeof t &&
					(this.logger.warn("these parameters are deprecated, see docs for addKeyword"),
					(t.keyword = r)));
		else if ("object" == typeof e && void 0 === t) {
			if (Array.isArray((r = (t = e).keyword)) && !r.length)
				throw Error("addKeywords: keyword must be string or non-empty array");
		} else throw Error("invalid addKeywords parameters");
		if ((V.call(this, r, t), !t)) return ((0, u.eachItem)(r, (e) => z.call(this, e)), this);
		q.call(this, t);
		let s = {
			...t,
			type: (0, d.getJSONTypes)(t.type),
			schemaType: (0, d.getJSONTypes)(t.schemaType),
		};
		return (
			(0, u.eachItem)(
				r,
				0 === s.type.length
					? (e) => z.call(this, e, s)
					: (e) => s.type.forEach((t) => z.call(this, e, s, t)),
			),
			this
		);
	},
});
/** @line 373 */
({
	method(keyword) {
		const { RULES } = this;
		delete RULES.keywords[keyword];
		delete RULES.all[keyword];
		for (const group of RULES.rules) {
			const i = group.rules.findIndex((rule) => rule.keyword === keyword);
			if (i >= 0) group.rules.splice(i, 1);
		}
		return this;
	},
});
/** @line 373 */
({
	method(e) {
		let { RULES: r } = this;
		(delete r.keywords[e], delete r.all[e]);
		for (let s of r.rules) {
			let n = s.rules.findIndex((o) => o.keyword === e);
			n >= 0 && s.rules.splice(n, 1);
		}
		return this;
	},
});
/** @line 373 */
({
	method(e) {
		let { RULES: t } = this;
		for (let r of (delete t.keywords[e], delete t.all[e], t.rules)) {
			let t = r.rules.findIndex((t) => t.keyword === e);
			t >= 0 && r.rules.splice(t, 1);
		}
		return this;
	},
});
/** @line 392 */
({
	method(errors = this.errors, { separator = ", ", dataVar = "data" } = {}) {
		if (!errors || errors.length === 0) return "No errors";
		return errors
			.map((e) => `${dataVar}${e.instancePath} ${e.message}`)
			.reduce((text, msg) => text + separator + msg);
	},
});
/** @line 392 */
({
	method(e = this.errors, { separator: r = ", ", dataVar: s = "data" } = {}) {
		return !e || e.length === 0
			? "No errors"
			: e.map((n) => `${s}${n.instancePath} ${n.message}`).reduce((n, o) => n + r + o);
	},
});
/** @line 392 */
({
	method(e = this.errors, { separator: t = ", ", dataVar: r = "data" } = {}) {
		return e && 0 !== e.length
			? e.map((e) => `${r}${e.instancePath} ${e.message}`).reduce((e, r) => e + t + r)
			: "No errors";
	},
});
/** @line 401 */
({
	method(metaSchema, keywordsJsonPointers) {
		const rules = this.RULES.all;
		metaSchema = JSON.parse(JSON.stringify(metaSchema));
		for (const jsonPointer of keywordsJsonPointers) {
			const segments = jsonPointer.split("/").slice(1);
			let keywords = metaSchema;
			for (const seg of segments) keywords = keywords[seg];
			for (const key in rules) {
				const rule = rules[key];
				if (typeof rule != "object") continue;
				const { $data } = rule.definition;
				const schema = keywords[key];
				if ($data && schema) keywords[key] = schemaOrData(schema);
			}
		}
		return metaSchema;
	},
});
/** @line 401 */
({
	method(e, r) {
		let s = this.RULES.all;
		e = JSON.parse(JSON.stringify(e));
		for (let n of r) {
			let o = n.split("/").slice(1),
				i = e;
			for (let a of o) i = i[a];
			for (let a in s) {
				let c = s[a];
				if (typeof c != "object") continue;
				let { $data: l } = c.definition,
					u = i[a];
				l && u && (i[a] = Vo(u));
			}
		}
		return e;
	},
});
/** @line 401 */
({
	method(e, t) {
		let r = this.RULES.all;
		for (let s of ((e = JSON.parse(JSON.stringify(e))), t)) {
			let t = s.split("/").slice(1),
				a = e;
			for (let e of t) a = a[e];
			for (let e in r) {
				let t = r[e];
				if ("object" != typeof t) continue;
				let { $data: s } = t.definition,
					o = a[e];
				s && o && (a[e] = F(o));
			}
		}
		return e;
	},
});
/** @line 421 */
({
	method(schemas, regex) {
		for (const keyRef in schemas) {
			const sch = schemas[keyRef];
			if (!regex || regex.test(keyRef)) {
				if (typeof sch == "string") {
					delete schemas[keyRef];
				} else if (sch && !sch.meta) {
					this._cache.delete(sch.schema);
					delete schemas[keyRef];
				}
			}
		}
	},
});
/** @line 421 */
({
	method(e, r) {
		for (let s in e) {
			let n = e[s];
			(!r || r.test(s)) &&
				(typeof n == "string"
					? delete e[s]
					: n && !n.meta && (this._cache.delete(n.schema), delete e[s]));
		}
	},
});
/** @line 421 */
({
	method(e, t) {
		for (let r in e) {
			let s = e[r];
			(!t || t.test(r)) &&
				("string" == typeof s
					? delete e[r]
					: s && !s.meta && (this._cache.delete(s.schema), delete e[r]));
		}
	},
});
/** @line 435 */
({
	method(
		schema,
		meta,
		baseId,
		validateSchema = this.opts.validateSchema,
		addSchema = this.opts.addUsedSchema,
	) {
		let id;
		const { schemaId } = this.opts;
		if (typeof schema == "object") {
			id = schema[schemaId];
		} else {
			if (this.opts.jtd) throw new Error("schema must be object");
			else if (typeof schema != "boolean") throw new Error("schema must be object or boolean");
		}
		let sch = this._cache.get(schema);
		if (sch !== void 0) return sch;
		baseId = (0, resolve_1.normalizeId)(id || baseId);
		const localRefs = resolve_1.getSchemaRefs.call(this, schema, baseId);
		sch = new compile_1.SchemaEnv({ schema, schemaId, meta, baseId, localRefs });
		this._cache.set(sch.schema, sch);
		if (addSchema && !baseId.startsWith("#")) {
			if (baseId) this._checkUnique(baseId);
			this.refs[baseId] = sch;
		}
		if (validateSchema) this.validateSchema(schema, true);
		return sch;
	},
});
/** @line 435 */
({
	method(e, r, s, n = this.opts.validateSchema, o = this.opts.addUsedSchema) {
		let i,
			{ schemaId: a } = this.opts;
		if (typeof e == "object") i = e[a];
		else {
			if (this.opts.jtd) throw new Error("schema must be object");
			if (typeof e != "boolean") throw new Error("schema must be object or boolean");
		}
		let c = this._cache.get(e);
		if (c !== void 0) return c;
		s = (0, ht.normalizeId)(i || s);
		let l = ht.getSchemaRefs.call(this, e, s);
		return (
			(c = new ft.SchemaEnv({ schema: e, schemaId: a, meta: r, baseId: s, localRefs: l })),
			this._cache.set(c.schema, c),
			o && !s.startsWith("#") && (s && this._checkUnique(s), (this.refs[s] = c)),
			n && this.validateSchema(e, !0),
			c
		);
	},
});
/** @line 435 */
({
	method(e, t, r, s = this.opts.validateSchema, a = this.opts.addUsedSchema) {
		let o,
			{ schemaId: n } = this.opts;
		if ("object" == typeof e) o = e[n];
		else if (this.opts.jtd) throw Error("schema must be object");
		else if ("boolean" != typeof e) throw Error("schema must be object or boolean");
		let d = this._cache.get(e);
		if (void 0 !== d) return d;
		r = (0, l.normalizeId)(o || r);
		let u = l.getSchemaRefs.call(this, e, r);
		return (
			(d = new i.SchemaEnv({ schema: e, schemaId: n, meta: t, baseId: r, localRefs: u })),
			this._cache.set(d.schema, d),
			a && !r.startsWith("#") && (r && this._checkUnique(r), (this.refs[r] = d)),
			s && this.validateSchema(e, !0),
			d
		);
	},
});
/** @line 469 */
({
	method(sch) {
		if (sch.meta) this._compileMetaSchema(sch);
		else compile_1.compileSchema.call(this, sch);
		if (!sch.validate) throw new Error("ajv implementation error");
		return sch.validate;
	},
});
/** @line 469 */
({
	method(e) {
		if ((e.meta ? this._compileMetaSchema(e) : ft.compileSchema.call(this, e), !e.validate))
			throw new Error("ajv implementation error");
		return e.validate;
	},
});
/** @line 469 */
({
	method(e) {
		if ((e.meta ? this._compileMetaSchema(e) : i.compileSchema.call(this, e), !e.validate))
			throw Error("ajv implementation error");
		return e.validate;
	},
});
/** @line 479 */
({
	method(sch) {
		const currentOpts = this.opts;
		this.opts = this._metaOpts;
		try {
			compile_1.compileSchema.call(this, sch);
		} finally {
			this.opts = currentOpts;
		}
	},
});
/** @line 493 */
(function checkOptions(checkOpts, options, msg, log = "error") {
	for (const key in checkOpts) {
		const opt = key;
		if (opt in options) this.logger[log](`${msg}: option ${key}. ${checkOpts[opt]}`);
	}
});
/** @line 493 */
(function Do(t, e, r, s = "error") {
	for (let n in t) {
		let o = n;
		o in e && this.logger[s](`${r}: option ${n}. ${t[o]}`);
	}
});
/** @line 493 */
(function j(e, t, r, s = "error") {
	for (let a in e) a in t && this.logger[s](`${r}: option ${a}. ${e[a]}`);
});
/** @line 504 */
(function addInitialSchemas() {
	const optsSchemas = this.opts.schemas;
	if (!optsSchemas) return;
	if (Array.isArray(optsSchemas)) this.addSchema(optsSchemas);
	else for (const key in optsSchemas) this.addSchema(optsSchemas[key], key);
});
/** @line 504 */
(function El() {
	let t = this.opts.schemas;
	if (t)
		if (Array.isArray(t)) this.addSchema(t);
		else for (let e in t) this.addSchema(t[e], e);
});
/** @line 514 */
(function addInitialFormats() {
	for (const name in this.opts.formats) {
		const format = this.opts.formats[name];
		if (format) this.addFormat(name, format);
	}
});
/** @line 514 */
(function Sl() {
	for (let t in this.opts.formats) {
		let e = this.opts.formats[t];
		e && this.addFormat(t, e);
	}
});
/** @line 521 */
(function addInitialKeywords(defs) {
	if (Array.isArray(defs)) {
		this.addVocabulary(defs);
		return;
	}
	this.logger.warn("keywords option as map is deprecated, pass array");
	for (const keyword in defs) {
		const def = defs[keyword];
		if (!def.keyword) def.keyword = keyword;
		this.addKeyword(def);
	}
});
/** @line 521 */
(function Pl(t) {
	if (Array.isArray(t)) {
		this.addVocabulary(t);
		return;
	}
	this.logger.warn("keywords option as map is deprecated, pass array");
	for (let e in t) {
		let r = t[e];
		(r.keyword || (r.keyword = e), this.addKeyword(r));
	}
});
/** @line 521 */
(function T(e) {
	if (Array.isArray(e)) return void this.addVocabulary(e);
	for (let t in (this.logger.warn("keywords option as map is deprecated, pass array"), e)) {
		let r = e[t];
		(r.keyword || (r.keyword = t), this.addKeyword(r));
	}
});
/** @line 541 */
(function getLogger(logger) {
	if (logger === false) return noLogs;
	if (logger === void 0) return console;
	if (logger.log && logger.warn && logger.error) return logger;
	throw new Error("logger must implement log, warn and error methods");
});
/** @line 541 */
(function kl(t) {
	if (t === !1) return Ol;
	if (t === void 0) return console;
	if (t.log && t.warn && t.error) return t;
	throw new Error("logger must implement log, warn and error methods");
});
/** @line 551 */
(function checkKeyword(keyword, def) {
	const { RULES } = this;
	(0, util_1.eachItem)(keyword, (kwd) => {
		if (RULES.keywords[kwd]) throw new Error(`Keyword ${kwd} is already defined`);
		if (!KEYWORD_NAME.test(kwd)) throw new Error(`Keyword ${kwd} has invalid name`);
	});
	if (!def) return;
	if (def.$data && !("code" in def || "validate" in def)) {
		throw new Error('$data keyword must have "code" or "validate" function');
	}
});
/** @line 551 */
(function Il(t, e) {
	let { RULES: r } = this;
	if (
		((0, ls.eachItem)(t, (s) => {
			if (r.keywords[s]) throw new Error(`Keyword ${s} is already defined`);
			if (!ql.test(s)) throw new Error(`Keyword ${s} has invalid name`);
		}),
		!!e && e.$data && !("code" in e || "validate" in e))
	)
		throw new Error('$data keyword must have "code" or "validate" function');
});
/** @line 551 */
(function V(e, t) {
	let { RULES: r } = this;
	if (
		((0, u.eachItem)(e, (e) => {
			if (r.keywords[e]) throw Error(`Keyword ${e} is already defined`);
			if (!D.test(e)) throw Error(`Keyword ${e} has invalid name`);
		}),
		t && t.$data && !("code" in t || "validate" in t))
	)
		throw Error('$data keyword must have "code" or "validate" function');
});
/** @line 553 */
(kwd) => {
	if (RULES.keywords[kwd]) throw new Error(`Keyword ${kwd} is already defined`);
	if (!KEYWORD_NAME.test(kwd)) throw new Error(`Keyword ${kwd} has invalid name`);
};
/** @line 553 */
(e) => {
	if (r.keywords[e]) throw Error(`Keyword ${e} is already defined`);
	if (!D.test(e)) throw Error(`Keyword ${e} has invalid name`);
};
/** @line 565 */
(function addRule(keyword, definition, dataType) {
	var _a;
	const post = definition === null || definition === void 0 ? void 0 : definition.post;
	if (dataType && post) throw new Error('keyword with "post" flag cannot have "type"');
	const { RULES } = this;
	let ruleGroup = post ? RULES.post : RULES.rules.find(({ type: t }) => t === dataType);
	if (!ruleGroup) {
		ruleGroup = { type: dataType, rules: [] };
		RULES.rules.push(ruleGroup);
	}
	RULES.keywords[keyword] = true;
	if (!definition) return;
	const rule = {
		keyword,
		definition: {
			...definition,
			type: (0, dataType_1.getJSONTypes)(definition.type),
			schemaType: (0, dataType_1.getJSONTypes)(definition.schemaType),
		},
	};
	if (definition.before) addBeforeRule.call(this, ruleGroup, rule, definition.before);
	else ruleGroup.rules.push(rule);
	RULES.all[keyword] = rule;
	(_a = definition.implements) === null || _a === void 0
		? void 0
		: _a.forEach((kwd) => this.addKeyword(kwd));
});
/** @line 565 */
(function us(t, e, r) {
	var s;
	let n = e?.post;
	if (r && n) throw new Error('keyword with "post" flag cannot have "type"');
	let { RULES: o } = this,
		i = n ? o.post : o.rules.find(({ type: c }) => c === r);
	if ((i || ((i = { type: r, rules: [] }), o.rules.push(i)), (o.keywords[t] = !0), !e)) return;
	let a = {
		keyword: t,
		definition: {
			...e,
			type: (0, Gt.getJSONTypes)(e.type),
			schemaType: (0, Gt.getJSONTypes)(e.schemaType),
		},
	};
	(e.before ? Rl.call(this, i, a, e.before) : i.rules.push(a),
		(o.all[t] = a),
		(s = e.implements) === null || s === void 0 || s.forEach((c) => this.addKeyword(c)));
});
/** @line 565 */
(function z(e, t, r) {
	var s;
	let a = null == t ? void 0 : t.post;
	if (r && a) throw Error('keyword with "post" flag cannot have "type"');
	let { RULES: o } = this,
		i = a ? o.post : o.rules.find(({ type: e }) => e === r);
	if ((i || ((i = { type: r, rules: [] }), o.rules.push(i)), (o.keywords[e] = !0), !t)) return;
	let n = {
		keyword: e,
		definition: {
			...t,
			type: (0, d.getJSONTypes)(t.type),
			schemaType: (0, d.getJSONTypes)(t.schemaType),
		},
	};
	(t.before ? U.call(this, i, n, t.before) : i.rules.push(n),
		(o.all[e] = n),
		null == (s = t.implements) || s.forEach((e) => this.addKeyword(e)));
});
/** @line 594 */
(function addBeforeRule(ruleGroup, rule, before) {
	const i = ruleGroup.rules.findIndex((_rule) => _rule.keyword === before);
	if (i >= 0) {
		ruleGroup.rules.splice(i, 0, rule);
	} else {
		ruleGroup.rules.push(rule);
		this.logger.warn(`rule ${before} is not defined`);
	}
});
/** @line 594 */
(function Rl(t, e, r) {
	let s = t.rules.findIndex((n) => n.keyword === r);
	s >= 0
		? t.rules.splice(s, 0, e)
		: (t.rules.push(e), this.logger.warn(`rule ${r} is not defined`));
});
/** @line 604 */
(function keywordMetaschema(def) {
	let { metaSchema } = def;
	if (metaSchema === void 0) return;
	if (def.$data && this.opts.$data) metaSchema = schemaOrData(metaSchema);
	def.validateSchema = this.compile(metaSchema, true);
});
/** @line 604 */
(function jl(t) {
	let { metaSchema: e } = t;
	e !== void 0 &&
		(t.$data && this.opts.$data && (e = Vo(e)), (t.validateSchema = this.compile(e, !0)));
});
/** @line 604 */
(function q(e) {
	let { metaSchema: t } = e;
	void 0 !== t &&
		(e.$data && this.opts.$data && (t = F(t)), (e.validateSchema = this.compile(t, !0)));
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/runtime/ucs2length.js
 * @license MIT
 */
/** @line 5 */
(function ucs2length(str) {
	const len = str.length;
	let length = 0;
	let pos = 0;
	let value;
	while (pos < len) {
		length++;
		value = str.charCodeAt(pos++);
		if (value >= 55296 && value <= 56319 && pos < len) {
			value = str.charCodeAt(pos);
			if ((value & 64512) === 56320) pos++;
		}
	}
	return length;
});
/** @line 5 */
(function Qo(t) {
	let e = t.length,
		r = 0,
		s = 0,
		n;
	for (; s < e;)
		(r++,
			(n = t.charCodeAt(s++)),
			n >= 55296 && n <= 56319 && s < e && ((n = t.charCodeAt(s)), (n & 64512) === 56320 && s++));
	return r;
});
/** @line 5 */
(function t(e) {
	let t,
		r = e.length,
		s = 0,
		a = 0;
	for (; a < r;)
		(s++,
			(t = e.charCodeAt(a++)) >= 55296 &&
				t <= 56319 &&
				a < r &&
				(64512 & (t = e.charCodeAt(a))) == 56320 &&
				a++);
	return s;
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/additionalItems.js
 * @license MIT
 */
/** @line 16 */
({
	method(cxt) {
		const { parentSchema, it } = cxt;
		const { items } = parentSchema;
		if (!Array.isArray(items)) {
			(0, util_1.checkStrictMode)(
				it,
				'"additionalItems" is ignored when "items" is not an array of schemas',
			);
			return;
		}
		validateAdditionalItems(cxt, items);
	},
});
/** @line 16 */
({
	method(t) {
		let { parentSchema: e, it: r } = t,
			{ items: s } = e;
		if (!Array.isArray(s)) {
			(0, ks.checkStrictMode)(
				r,
				'"additionalItems" is ignored when "items" is not an array of schemas',
			);
			return;
		}
		ci(t, s);
	},
});
/** @line 16 */
({
	method(e) {
		let { parentSchema: t, it: a } = e,
			{ items: o } = t;
		Array.isArray(o)
			? s(e, o)
			: (0, r.checkStrictMode)(
					a,
					'"additionalItems" is ignored when "items" is not an array of schemas',
				);
	},
});
/** @line 26 */
(function validateAdditionalItems(cxt, items) {
	const { gen, schema, data, keyword, it } = cxt;
	it.items = true;
	const len = gen.const("len", (0, codegen_1._)`${data}.length`);
	if (schema === false) {
		cxt.setParams({ len: items.length });
		cxt.pass((0, codegen_1._)`${len} <= ${items.length}`);
	} else if (typeof schema == "object" && !(0, util_1.alwaysValidSchema)(it, schema)) {
		const valid = gen.var("valid", (0, codegen_1._)`${len} <= ${items.length}`);
		gen.if((0, codegen_1.not)(valid), () => validateItems(valid));
		cxt.ok(valid);
	}
	function validateItems(valid) {
		gen.forRange("i", items.length, len, (i) => {
			cxt.subschema({ keyword, dataProp: i, dataPropType: util_1.Type.Num }, valid);
			if (!it.allErrors) gen.if((0, codegen_1.not)(valid), () => gen.break());
		});
	}
});
/** @line 26 */
(function ci(t, e) {
	let { gen: r, schema: s, data: n, keyword: o, it: i } = t;
	i.items = !0;
	let a = r.const("len", (0, je._)`${n}.length`);
	if (s === !1) (t.setParams({ len: e.length }), t.pass((0, je._)`${a} <= ${e.length}`));
	else if (typeof s == "object" && !(0, ks.alwaysValidSchema)(i, s)) {
		let l = r.var("valid", (0, je._)`${a} <= ${e.length}`);
		(r.if((0, je.not)(l), () => c(l)), t.ok(l));
	}
	function c(l) {
		r.forRange("i", e.length, a, (u) => {
			(t.subschema({ keyword: o, dataProp: u, dataPropType: ks.Type.Num }, l),
				i.allErrors || r.if((0, je.not)(l), () => r.break()));
		});
	}
});
/** @line 26 */
(function s(e, s) {
	let { gen: a, schema: o, data: i, keyword: n, it: l } = e;
	l.items = !0;
	let d = a.const("len", (0, t._)`${i}.length`);
	if (!1 === o) (e.setParams({ len: s.length }), e.pass((0, t._)`${d} <= ${s.length}`));
	else if ("object" == typeof o && !(0, r.alwaysValidSchema)(l, o)) {
		let o = a.var("valid", (0, t._)`${d} <= ${s.length}`);
		(a.if((0, t.not)(o), () => {
			var i;
			((i = o),
				void a.forRange("i", s.length, d, (s) => {
					(e.subschema({ keyword: n, dataProp: s, dataPropType: r.Type.Num }, i),
						l.allErrors || a.if((0, t.not)(i), () => a.break()));
				}));
		}),
			e.ok(o));
	}
});
/** @line 26 */
() => {
	var i;
	((i = o),
		void a.forRange("i", s.length, d, (s) => {
			(e.subschema({ keyword: n, dataProp: s, dataPropType: r.Type.Num }, i),
				l.allErrors || a.if((0, t.not)(i), () => a.break()));
		}));
};
/** @line 39 */
(function validateItems(valid) {
	gen.forRange("i", items.length, len, (i) => {
		cxt.subschema({ keyword, dataProp: i, dataPropType: util_1.Type.Num }, valid);
		if (!it.allErrors) gen.if((0, codegen_1.not)(valid), () => gen.break());
	});
});
/** @line 39 */
(function c(l) {
	r.forRange("i", e.length, a, (u) => {
		(t.subschema({ keyword: o, dataProp: u, dataPropType: ks.Type.Num }, l),
			i.allErrors || r.if((0, je.not)(l), () => r.break()));
	});
});
/** @line 40 */
(i) => {
	cxt.subschema({ keyword, dataProp: i, dataPropType: util_1.Type.Num }, valid);
	if (!it.allErrors) gen.if((0, codegen_1.not)(valid), () => gen.break());
};
/** @line 40 */
(u) => {
	(t.subschema({ keyword: o, dataProp: u, dataPropType: ks.Type.Num }, l),
		i.allErrors || r.if((0, je.not)(l), () => r.break()));
};
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/additionalProperties.js
 * @license MIT
 */
/** @line 18 */
({
	method(cxt) {
		const { gen, schema, parentSchema, data, errsCount, it } = cxt;
		if (!errsCount) throw new Error("ajv implementation error");
		const { allErrors, opts } = it;
		it.props = true;
		if (opts.removeAdditional !== "all" && (0, util_1.alwaysValidSchema)(it, schema)) return;
		const props = (0, code_1.allSchemaProperties)(parentSchema.properties);
		const patProps = (0, code_1.allSchemaProperties)(parentSchema.patternProperties);
		checkAdditionalProperties();
		cxt.ok((0, codegen_1._)`${errsCount} === ${names_1.default.errors}`);
		function checkAdditionalProperties() {
			gen.forIn("key", data, (key) => {
				if (!props.length && !patProps.length) additionalPropertyCode(key);
				else gen.if(isAdditional(key), () => additionalPropertyCode(key));
			});
		}
		function isAdditional(key) {
			let definedProp;
			if (props.length > 8) {
				const propsSchema = (0, util_1.schemaRefOrVal)(it, parentSchema.properties, "properties");
				definedProp = (0, code_1.isOwnProperty)(gen, propsSchema, key);
			} else if (props.length) {
				definedProp = (0, codegen_1.or)(...props.map((p) => (0, codegen_1._)`${key} === ${p}`));
			} else {
				definedProp = codegen_1.nil;
			}
			if (patProps.length) {
				definedProp = (0, codegen_1.or)(
					definedProp,
					...patProps.map((p) => (0, codegen_1._)`${(0, code_1.usePattern)(cxt, p)}.test(${key})`),
				);
			}
			return (0, codegen_1.not)(definedProp);
		}
		function deleteAdditional(key) {
			gen.code((0, codegen_1._)`delete ${data}[${key}]`);
		}
		function additionalPropertyCode(key) {
			if (opts.removeAdditional === "all" || (opts.removeAdditional && schema === false)) {
				deleteAdditional(key);
				return;
			}
			if (schema === false) {
				cxt.setParams({ additionalProperty: key });
				cxt.error();
				if (!allErrors) gen.break();
				return;
			}
			if (typeof schema == "object" && !(0, util_1.alwaysValidSchema)(it, schema)) {
				const valid = gen.name("valid");
				if (opts.removeAdditional === "failing") {
					applyAdditionalSchema(key, valid, false);
					gen.if((0, codegen_1.not)(valid), () => {
						cxt.reset();
						deleteAdditional(key);
					});
				} else {
					applyAdditionalSchema(key, valid);
					if (!allErrors) gen.if((0, codegen_1.not)(valid), () => gen.break());
				}
			}
		}
		function applyAdditionalSchema(key, valid, errors) {
			const subschema = {
				keyword: "additionalProperties",
				dataProp: key,
				dataPropType: util_1.Type.Str,
			};
			if (errors === false) {
				Object.assign(subschema, {
					compositeRule: true,
					createErrors: false,
					allErrors: false,
				});
			}
			cxt.subschema(subschema, valid);
		}
	},
});
/** @line 18 */
({
	method(t) {
		let { gen: e, schema: r, parentSchema: s, data: n, errsCount: o, it: i } = t;
		if (!o) throw new Error("ajv implementation error");
		let { allErrors: a, opts: c } = i;
		if (((i.props = !0), c.removeAdditional !== "all" && (0, tr.alwaysValidSchema)(i, r))) return;
		let l = (0, er.allSchemaProperties)(s.properties),
			u = (0, er.allSchemaProperties)(s.patternProperties);
		(d(), t.ok((0, ne._)`${o} === ${Jd.default.errors}`));
		function d() {
			e.forIn("key", n, (m) => {
				!l.length && !u.length ? h(m) : e.if(y(m), () => h(m));
			});
		}
		function y(m) {
			let g;
			if (l.length > 8) {
				let b = (0, tr.schemaRefOrVal)(i, s.properties, "properties");
				g = (0, er.isOwnProperty)(e, b, m);
			} else l.length ? (g = (0, ne.or)(...l.map((b) => (0, ne._)`${m} === ${b}`))) : (g = ne.nil);
			return (
				u.length &&
					(g = (0, ne.or)(g, ...u.map((b) => (0, ne._)`${(0, er.usePattern)(t, b)}.test(${m})`))),
				(0, ne.not)(g)
			);
		}
		function p(m) {
			e.code((0, ne._)`delete ${n}[${m}]`);
		}
		function h(m) {
			if (c.removeAdditional === "all" || (c.removeAdditional && r === !1)) {
				p(m);
				return;
			}
			if (r === !1) {
				(t.setParams({ additionalProperty: m }), t.error(), a || e.break());
				return;
			}
			if (typeof r == "object" && !(0, tr.alwaysValidSchema)(i, r)) {
				let g = e.name("valid");
				c.removeAdditional === "failing"
					? (f(m, g, !1),
						e.if((0, ne.not)(g), () => {
							(t.reset(), p(m));
						}))
					: (f(m, g), a || e.if((0, ne.not)(g), () => e.break()));
			}
		}
		function f(m, g, b) {
			let w = { keyword: "additionalProperties", dataProp: m, dataPropType: tr.Type.Str };
			(b === !1 && Object.assign(w, { compositeRule: !0, createErrors: !1, allErrors: !1 }),
				t.subschema(w, g));
		}
	},
});
/** @line 18 */
({
	method(e) {
		let { gen: o, schema: i, parentSchema: n, data: l, errsCount: d, it: u } = e;
		if (!d) throw Error("ajv implementation error");
		let { allErrors: c, opts: f } = u;
		if (((u.props = !0), "all" !== f.removeAdditional && (0, a.alwaysValidSchema)(u, i))) return;
		let h = (0, t.allSchemaProperties)(n.properties),
			p = (0, t.allSchemaProperties)(n.patternProperties);
		function m(e) {
			o.code((0, r._)`delete ${l}[${e}]`);
		}
		function y(t) {
			if ("all" === f.removeAdditional || (f.removeAdditional && !1 === i)) return void m(t);
			if (!1 === i) {
				(e.setParams({ additionalProperty: t }), e.error(), c || o.break());
				return;
			}
			if ("object" == typeof i && !(0, a.alwaysValidSchema)(u, i)) {
				let s = o.name("valid");
				"failing" === f.removeAdditional
					? (v(t, s, !1),
						o.if((0, r.not)(s), () => {
							(e.reset(), m(t));
						}))
					: (v(t, s), c || o.if((0, r.not)(s), () => o.break()));
			}
		}
		function v(t, r, s) {
			let o = { keyword: "additionalProperties", dataProp: t, dataPropType: a.Type.Str };
			(!1 === s && Object.assign(o, { compositeRule: !0, createErrors: !1, allErrors: !1 }),
				e.subschema(o, r));
		}
		(o.forIn("key", l, (s) => {
			h.length || p.length
				? o.if(
						(function (s) {
							let i;
							if (h.length > 8) {
								let e = (0, a.schemaRefOrVal)(u, n.properties, "properties");
								i = (0, t.isOwnProperty)(o, e, s);
							} else i = h.length ? (0, r.or)(...h.map((e) => (0, r._)`${s} === ${e}`)) : r.nil;
							return (
								p.length &&
									(i = (0, r.or)(
										i,
										...p.map((a) => (0, r._)`${(0, t.usePattern)(e, a)}.test(${s})`),
									)),
								(0, r.not)(i)
							);
						})(s),
						() => y(s),
					)
				: y(s);
		}),
			e.ok((0, r._)`${d} === ${s.default.errors}`));
	},
});
/** @line 18 */
(function (s) {
	let i;
	if (h.length > 8) {
		let e = (0, a.schemaRefOrVal)(u, n.properties, "properties");
		i = (0, t.isOwnProperty)(o, e, s);
	} else i = h.length ? (0, r.or)(...h.map((e) => (0, r._)`${s} === ${e}`)) : r.nil;
	return (
		p.length &&
			(i = (0, r.or)(i, ...p.map((a) => (0, r._)`${(0, t.usePattern)(e, a)}.test(${s})`))),
		(0, r.not)(i)
	);
});
/** @line 31 */
(function checkAdditionalProperties() {
	gen.forIn("key", data, (key) => {
		if (!props.length && !patProps.length) additionalPropertyCode(key);
		else gen.if(isAdditional(key), () => additionalPropertyCode(key));
	});
});
/** @line 31 */
(function d() {
	e.forIn("key", n, (m) => {
		!l.length && !u.length ? h(m) : e.if(y(m), () => h(m));
	});
});
/** @line 32 */
(key) => {
	if (!props.length && !patProps.length) additionalPropertyCode(key);
	else gen.if(isAdditional(key), () => additionalPropertyCode(key));
};
/** @line 32 */
(s) => {
	h.length || p.length
		? o.if(
				(function (s) {
					let i;
					if (h.length > 8) {
						let e = (0, a.schemaRefOrVal)(u, n.properties, "properties");
						i = (0, t.isOwnProperty)(o, e, s);
					} else i = h.length ? (0, r.or)(...h.map((e) => (0, r._)`${s} === ${e}`)) : r.nil;
					return (
						p.length &&
							(i = (0, r.or)(i, ...p.map((a) => (0, r._)`${(0, t.usePattern)(e, a)}.test(${s})`))),
						(0, r.not)(i)
					);
				})(s),
				() => y(s),
			)
		: y(s);
};
/** @line 39 */
(function isAdditional(key) {
	let definedProp;
	if (props.length > 8) {
		const propsSchema = (0, util_1.schemaRefOrVal)(it, parentSchema.properties, "properties");
		definedProp = (0, code_1.isOwnProperty)(gen, propsSchema, key);
	} else if (props.length) {
		definedProp = (0, codegen_1.or)(...props.map((p) => (0, codegen_1._)`${key} === ${p}`));
	} else {
		definedProp = codegen_1.nil;
	}
	if (patProps.length) {
		definedProp = (0, codegen_1.or)(
			definedProp,
			...patProps.map((p) => (0, codegen_1._)`${(0, code_1.usePattern)(cxt, p)}.test(${key})`),
		);
	}
	return (0, codegen_1.not)(definedProp);
});
/** @line 39 */
(function y(m) {
	let g;
	if (l.length > 8) {
		let b = (0, tr.schemaRefOrVal)(i, s.properties, "properties");
		g = (0, er.isOwnProperty)(e, b, m);
	} else l.length ? (g = (0, ne.or)(...l.map((b) => (0, ne._)`${m} === ${b}`))) : (g = ne.nil);
	return (
		u.length &&
			(g = (0, ne.or)(g, ...u.map((b) => (0, ne._)`${(0, er.usePattern)(t, b)}.test(${m})`))),
		(0, ne.not)(g)
	);
});
/** @line 60 */
(function additionalPropertyCode(key) {
	if (opts.removeAdditional === "all" || (opts.removeAdditional && schema === false)) {
		deleteAdditional(key);
		return;
	}
	if (schema === false) {
		cxt.setParams({ additionalProperty: key });
		cxt.error();
		if (!allErrors) gen.break();
		return;
	}
	if (typeof schema == "object" && !(0, util_1.alwaysValidSchema)(it, schema)) {
		const valid = gen.name("valid");
		if (opts.removeAdditional === "failing") {
			applyAdditionalSchema(key, valid, false);
			gen.if((0, codegen_1.not)(valid), () => {
				cxt.reset();
				deleteAdditional(key);
			});
		} else {
			applyAdditionalSchema(key, valid);
			if (!allErrors) gen.if((0, codegen_1.not)(valid), () => gen.break());
		}
	}
});
/** @line 60 */
(function h(m) {
	if (c.removeAdditional === "all" || (c.removeAdditional && r === !1)) {
		p(m);
		return;
	}
	if (r === !1) {
		(t.setParams({ additionalProperty: m }), t.error(), a || e.break());
		return;
	}
	if (typeof r == "object" && !(0, tr.alwaysValidSchema)(i, r)) {
		let g = e.name("valid");
		c.removeAdditional === "failing"
			? (f(m, g, !1),
				e.if((0, ne.not)(g), () => {
					(t.reset(), p(m));
				}))
			: (f(m, g), a || e.if((0, ne.not)(g), () => e.break()));
	}
});
/** @line 60 */
(function y(t) {
	if ("all" === f.removeAdditional || (f.removeAdditional && !1 === i)) return void m(t);
	if (!1 === i) {
		(e.setParams({ additionalProperty: t }), e.error(), c || o.break());
		return;
	}
	if ("object" == typeof i && !(0, a.alwaysValidSchema)(u, i)) {
		let s = o.name("valid");
		"failing" === f.removeAdditional
			? (v(t, s, !1),
				o.if((0, r.not)(s), () => {
					(e.reset(), m(t));
				}))
			: (v(t, s), c || o.if((0, r.not)(s), () => o.break()));
	}
});
/** @line 88 */
(function applyAdditionalSchema(key, valid, errors) {
	const subschema = {
		keyword: "additionalProperties",
		dataProp: key,
		dataPropType: util_1.Type.Str,
	};
	if (errors === false) {
		Object.assign(subschema, {
			compositeRule: true,
			createErrors: false,
			allErrors: false,
		});
	}
	cxt.subschema(subschema, valid);
});
/** @line 88 */
(function f(m, g, b) {
	let w = { keyword: "additionalProperties", dataProp: m, dataPropType: tr.Type.Str };
	(b === !1 && Object.assign(w, { compositeRule: !0, createErrors: !1, allErrors: !1 }),
		t.subschema(w, g));
});
/** @line 88 */
(function v(t, r, s) {
	let o = { keyword: "additionalProperties", dataProp: t, dataPropType: a.Type.Str };
	(!1 === s && Object.assign(o, { compositeRule: !0, createErrors: !1, allErrors: !1 }),
		e.subschema(o, r));
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/allOf.js
 * @license MIT
 */
/** @line 7 */
({
	method(cxt) {
		const { gen, schema, it } = cxt;
		if (!Array.isArray(schema)) throw new Error("ajv implementation error");
		const valid = gen.name("valid");
		schema.forEach((sch, i) => {
			if ((0, util_1.alwaysValidSchema)(it, sch)) return;
			const schCxt = cxt.subschema({ keyword: "allOf", schemaProp: i }, valid);
			cxt.ok(valid);
			cxt.mergeEvaluated(schCxt);
		});
	},
});
/** @line 7 */
({
	method(t) {
		let { gen: e, schema: r, it: s } = t;
		if (!Array.isArray(r)) throw new Error("ajv implementation error");
		let n = e.name("valid");
		r.forEach((o, i) => {
			if ((0, af.alwaysValidSchema)(s, o)) return;
			let a = t.subschema({ keyword: "allOf", schemaProp: i }, n);
			(t.ok(n), t.mergeEvaluated(a));
		});
	},
});
/** @line 7 */
({
	method(e) {
		let { gen: r, schema: s, it: a } = e;
		if (!Array.isArray(s)) throw Error("ajv implementation error");
		let o = r.name("valid");
		s.forEach((r, s) => {
			if ((0, t.alwaysValidSchema)(a, r)) return;
			let i = e.subschema({ keyword: "allOf", schemaProp: s }, o);
			(e.ok(o), e.mergeEvaluated(i));
		});
	},
});
/** @line 13 */
(sch, i) => {
	if ((0, util_1.alwaysValidSchema)(it, sch)) return;
	const schCxt = cxt.subschema({ keyword: "allOf", schemaProp: i }, valid);
	cxt.ok(valid);
	cxt.mergeEvaluated(schCxt);
};
/** @line 13 */
(o, i) => {
	if ((0, af.alwaysValidSchema)(s, o)) return;
	let a = t.subschema({ keyword: "allOf", schemaProp: i }, n);
	(t.ok(n), t.mergeEvaluated(a));
};
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/contains.js
 * @license MIT
 */
/** @line 6 */
({ params: { min, max } }) =>
	max === void 0
		? (0, codegen_1.str)`must contain at least ${min} valid item(s)`
		: (0, codegen_1.str)`must contain at least ${min} and no more than ${max} valid item(s)`;
/** @line 6 */
({ params: { min: e, max: r } }) =>
	void 0 === r
		? (0, t.str)`must contain at least ${e} valid item(s)`
		: (0, t.str)`must contain at least ${e} and no more than ${r} valid item(s)`;
/** @line 9 */
({ params: { min, max } }) =>
	max === void 0
		? (0, codegen_1._)`{minContains: ${min}}`
		: (0, codegen_1._)`{minContains: ${min}, maxContains: ${max}}`;
/** @line 9 */
({ params: { min: e, max: r } }) =>
	void 0 === r ? (0, t._)`{minContains: ${e}}` : (0, t._)`{minContains: ${e}, maxContains: ${r}}`;
/** @line 18 */
({
	method(cxt) {
		const { gen, schema, parentSchema, data, it } = cxt;
		let min;
		let max;
		const { minContains, maxContains } = parentSchema;
		if (it.opts.next) {
			min = minContains === void 0 ? 1 : minContains;
			max = maxContains;
		} else {
			min = 1;
		}
		const len = gen.const("len", (0, codegen_1._)`${data}.length`);
		cxt.setParams({ min, max });
		if (max === void 0 && min === 0) {
			(0, util_1.checkStrictMode)(
				it,
				`"minContains" == 0 without "maxContains": "contains" keyword ignored`,
			);
			return;
		}
		if (max !== void 0 && min > max) {
			(0, util_1.checkStrictMode)(it, `"minContains" > "maxContains" is always invalid`);
			cxt.fail();
			return;
		}
		if ((0, util_1.alwaysValidSchema)(it, schema)) {
			let cond = (0, codegen_1._)`${len} >= ${min}`;
			if (max !== void 0) cond = (0, codegen_1._)`${cond} && ${len} <= ${max}`;
			cxt.pass(cond);
			return;
		}
		it.items = true;
		const valid = gen.name("valid");
		if (max === void 0 && min === 1) {
			validateItems(valid, () => gen.if(valid, () => gen.break()));
		} else if (min === 0) {
			gen.let(valid, true);
			if (max !== void 0) gen.if((0, codegen_1._)`${data}.length > 0`, validateItemsWithCount);
		} else {
			gen.let(valid, false);
			validateItemsWithCount();
		}
		cxt.result(valid, () => cxt.reset());
		function validateItemsWithCount() {
			const schValid = gen.name("_valid");
			const count = gen.let("count", 0);
			validateItems(schValid, () => gen.if(schValid, () => checkLimits(count)));
		}
		function validateItems(_valid, block) {
			gen.forRange("i", 0, len, (i) => {
				cxt.subschema(
					{
						keyword: "contains",
						dataProp: i,
						dataPropType: util_1.Type.Num,
						compositeRule: true,
					},
					_valid,
				);
				block();
			});
		}
		function checkLimits(count) {
			gen.code((0, codegen_1._)`${count}++`);
			if (max === void 0) {
				gen.if((0, codegen_1._)`${count} >= ${min}`, () => gen.assign(valid, true).break());
			} else {
				gen.if((0, codegen_1._)`${count} > ${max}`, () => gen.assign(valid, false).break());
				if (min === 1) gen.assign(valid, true);
				else gen.if((0, codegen_1._)`${count} >= ${min}`, () => gen.assign(valid, true));
			}
		}
	},
});
/** @line 18 */
({
	method(t) {
		let { gen: e, schema: r, parentSchema: s, data: n, it: o } = t,
			i,
			a,
			{ minContains: c, maxContains: l } = s;
		o.opts.next ? ((i = c === void 0 ? 1 : c), (a = l)) : (i = 1);
		let u = e.const("len", (0, ee._)`${n}.length`);
		if ((t.setParams({ min: i, max: a }), a === void 0 && i === 0)) {
			(0, Yt.checkStrictMode)(
				o,
				'"minContains" == 0 without "maxContains": "contains" keyword ignored',
			);
			return;
		}
		if (a !== void 0 && i > a) {
			((0, Yt.checkStrictMode)(o, '"minContains" > "maxContains" is always invalid'), t.fail());
			return;
		}
		if ((0, Yt.alwaysValidSchema)(o, r)) {
			let f = (0, ee._)`${u} >= ${i}`;
			(a !== void 0 && (f = (0, ee._)`${f} && ${u} <= ${a}`), t.pass(f));
			return;
		}
		o.items = !0;
		let d = e.name("valid");
		(a === void 0 && i === 1
			? p(d, () => e.if(d, () => e.break()))
			: i === 0
				? (e.let(d, !0), a !== void 0 && e.if((0, ee._)`${n}.length > 0`, y))
				: (e.let(d, !1), y()),
			t.result(d, () => t.reset()));
		function y() {
			let f = e.name("_valid"),
				m = e.let("count", 0);
			p(f, () => e.if(f, () => h(m)));
		}
		function p(f, m) {
			e.forRange("i", 0, u, (g) => {
				(t.subschema(
					{ keyword: "contains", dataProp: g, dataPropType: Yt.Type.Num, compositeRule: !0 },
					f,
				),
					m());
			});
		}
		function h(f) {
			(e.code((0, ee._)`${f}++`),
				a === void 0
					? e.if((0, ee._)`${f} >= ${i}`, () => e.assign(d, !0).break())
					: (e.if((0, ee._)`${f} > ${a}`, () => e.assign(d, !1).break()),
						i === 1 ? e.assign(d, !0) : e.if((0, ee._)`${f} >= ${i}`, () => e.assign(d, !0))));
		}
	},
});
/** @line 18 */
({
	method(e) {
		let s,
			a,
			{ gen: o, schema: i, parentSchema: n, data: l, it: d } = e,
			{ minContains: u, maxContains: c } = n;
		d.opts.next ? ((s = void 0 === u ? 1 : u), (a = c)) : (s = 1);
		let f = o.const("len", (0, t._)`${l}.length`);
		if ((e.setParams({ min: s, max: a }), void 0 === a && 0 === s))
			return void (0, r.checkStrictMode)(
				d,
				'"minContains" == 0 without "maxContains": "contains" keyword ignored',
			);
		if (void 0 !== a && s > a) {
			((0, r.checkStrictMode)(d, '"minContains" > "maxContains" is always invalid'), e.fail());
			return;
		}
		if ((0, r.alwaysValidSchema)(d, i)) {
			let r = (0, t._)`${f} >= ${s}`;
			(void 0 !== a && (r = (0, t._)`${r} && ${f} <= ${a}`), e.pass(r));
			return;
		}
		d.items = !0;
		let h = o.name("valid");
		function p() {
			let e = o.name("_valid"),
				r = o.let("count", 0);
			m(e, () =>
				o.if(e, () => {
					var e;
					((e = r),
						void (
							o.code((0, t._)`${e}++`),
							void 0 === a
								? o.if((0, t._)`${e} >= ${s}`, () => o.assign(h, !0).break())
								: (o.if((0, t._)`${e} > ${a}`, () => o.assign(h, !1).break()),
									1 === s ? o.assign(h, !0) : o.if((0, t._)`${e} >= ${s}`, () => o.assign(h, !0)))
						));
				}),
			);
		}
		function m(t, s) {
			o.forRange("i", 0, f, (a) => {
				(e.subschema(
					{ keyword: "contains", dataProp: a, dataPropType: r.Type.Num, compositeRule: !0 },
					t,
				),
					s());
			});
		}
		(void 0 === a && 1 === s
			? m(h, () => o.if(h, () => o.break()))
			: 0 === s
				? (o.let(h, !0), void 0 !== a && o.if((0, t._)`${l}.length > 0`, p))
				: (o.let(h, !1), p()),
			e.result(h, () => e.reset()));
	},
});
/** @line 18 */
() =>
	o.if(e, () => {
		var e;
		((e = r),
			void (
				o.code((0, t._)`${e}++`),
				void 0 === a
					? o.if((0, t._)`${e} >= ${s}`, () => o.assign(h, !0).break())
					: (o.if((0, t._)`${e} > ${a}`, () => o.assign(h, !1).break()),
						1 === s ? o.assign(h, !0) : o.if((0, t._)`${e} >= ${s}`, () => o.assign(h, !0)))
			));
	});
/** @line 18 */
() => {
	var e;
	((e = r),
		void (
			o.code((0, t._)`${e}++`),
			void 0 === a
				? o.if((0, t._)`${e} >= ${s}`, () => o.assign(h, !0).break())
				: (o.if((0, t._)`${e} > ${a}`, () => o.assign(h, !1).break()),
					1 === s ? o.assign(h, !0) : o.if((0, t._)`${e} >= ${s}`, () => o.assign(h, !0)))
		));
};
/** @line 63 */
(function validateItemsWithCount() {
	const schValid = gen.name("_valid");
	const count = gen.let("count", 0);
	validateItems(schValid, () => gen.if(schValid, () => checkLimits(count)));
});
/** @line 63 */
(function y() {
	let f = e.name("_valid"),
		m = e.let("count", 0);
	p(f, () => e.if(f, () => h(m)));
});
/** @line 63 */
(function p() {
	let e = o.name("_valid"),
		r = o.let("count", 0);
	m(e, () =>
		o.if(e, () => {
			var e;
			((e = r),
				void (
					o.code((0, t._)`${e}++`),
					void 0 === a
						? o.if((0, t._)`${e} >= ${s}`, () => o.assign(h, !0).break())
						: (o.if((0, t._)`${e} > ${a}`, () => o.assign(h, !1).break()),
							1 === s ? o.assign(h, !0) : o.if((0, t._)`${e} >= ${s}`, () => o.assign(h, !0)))
				));
		}),
	);
});
/** @line 68 */
(function validateItems(_valid, block) {
	gen.forRange("i", 0, len, (i) => {
		cxt.subschema(
			{
				keyword: "contains",
				dataProp: i,
				dataPropType: util_1.Type.Num,
				compositeRule: true,
			},
			_valid,
		);
		block();
	});
});
/** @line 68 */
(function p(f, m) {
	e.forRange("i", 0, u, (g) => {
		(t.subschema(
			{ keyword: "contains", dataProp: g, dataPropType: Yt.Type.Num, compositeRule: !0 },
			f,
		),
			m());
	});
});
/** @line 79 */
(function checkLimits(count) {
	gen.code((0, codegen_1._)`${count}++`);
	if (max === void 0) {
		gen.if((0, codegen_1._)`${count} >= ${min}`, () => gen.assign(valid, true).break());
	} else {
		gen.if((0, codegen_1._)`${count} > ${max}`, () => gen.assign(valid, false).break());
		if (min === 1) gen.assign(valid, true);
		else gen.if((0, codegen_1._)`${count} >= ${min}`, () => gen.assign(valid, true));
	}
});
/** @line 79 */
(function h(f) {
	(e.code((0, ee._)`${f}++`),
		a === void 0
			? e.if((0, ee._)`${f} >= ${i}`, () => e.assign(d, !0).break())
			: (e.if((0, ee._)`${f} > ${a}`, () => e.assign(d, !1).break()),
				i === 1 ? e.assign(d, !0) : e.if((0, ee._)`${f} >= ${i}`, () => e.assign(d, !0))));
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/dependencies.js
 * @license MIT
 */
/** @line 8 */
({ params: { property, depsCount, deps } }) => {
	const property_ies = depsCount === 1 ? "property" : "properties";
	return (0, codegen_1.str)`must have ${property_ies} ${deps} when property ${property} is present`;
};
/** @line 28 */
(function splitDependencies({ schema }) {
	const propertyDeps = {};
	const schemaDeps = {};
	for (const key in schema) {
		if (key === "__proto__") continue;
		const deps = Array.isArray(schema[key]) ? propertyDeps : schemaDeps;
		deps[key] = schema[key];
	}
	return [propertyDeps, schemaDeps];
});
/** @line 28 */
(function Kd({ schema: t }) {
	let e = {},
		r = {};
	for (let s in t) {
		if (s === "__proto__") continue;
		let n = Array.isArray(t[s]) ? e : r;
		n[s] = t[s];
	}
	return [e, r];
});
/** @line 39 */
(function validatePropertyDeps(cxt, propertyDeps = cxt.schema) {
	const { gen, data, it } = cxt;
	if (Object.keys(propertyDeps).length === 0) return;
	const missing = gen.let("missing");
	for (const prop in propertyDeps) {
		const deps = propertyDeps[prop];
		if (deps.length === 0) continue;
		const hasProperty = (0, code_1.propertyInData)(gen, data, prop, it.opts.ownProperties);
		cxt.setParams({
			property: prop,
			depsCount: deps.length,
			deps: deps.join(", "),
		});
		if (it.allErrors) {
			gen.if(hasProperty, () => {
				for (const depProp of deps) {
					(0, code_1.checkReportMissingProp)(cxt, depProp);
				}
			});
		} else {
			gen.if(
				(0, codegen_1._)`${hasProperty} && (${(0, code_1.checkMissingProp)(cxt, deps, missing)})`,
			);
			(0, code_1.reportMissingProp)(cxt, missing);
			gen.else();
		}
	}
});
/** @line 39 */
(function pi(t, e = t.schema) {
	let { gen: r, data: s, it: n } = t;
	if (Object.keys(e).length === 0) return;
	let o = r.let("missing");
	for (let i in e) {
		let a = e[i];
		if (a.length === 0) continue;
		let c = (0, Et.propertyInData)(r, s, i, n.opts.ownProperties);
		(t.setParams({ property: i, depsCount: a.length, deps: a.join(", ") }),
			n.allErrors
				? r.if(c, () => {
						for (let l of a) (0, Et.checkReportMissingProp)(t, l);
					})
				: (r.if((0, Cs._)`${c} && (${(0, Et.checkMissingProp)(t, a, o)})`),
					(0, Et.reportMissingProp)(t, o),
					r.else()));
	}
});
/** @line 39 */
(function o(e, r = e.schema) {
	let { gen: a, data: i, it: n } = e;
	if (0 === Object.keys(r).length) return;
	let l = a.let("missing");
	for (let o in r) {
		let d = r[o];
		if (0 === d.length) continue;
		let u = (0, s.propertyInData)(a, i, o, n.opts.ownProperties);
		(e.setParams({ property: o, depsCount: d.length, deps: d.join(", ") }),
			n.allErrors
				? a.if(u, () => {
						for (let t of d) (0, s.checkReportMissingProp)(e, t);
					})
				: (a.if((0, t._)`${u} && (${(0, s.checkMissingProp)(e, d, l)})`),
					(0, s.reportMissingProp)(e, l),
					a.else()));
	}
});
/** @line 69 */
(function validateSchemaDeps(cxt, schemaDeps = cxt.schema) {
	const { gen, data, keyword, it } = cxt;
	const valid = gen.name("valid");
	for (const prop in schemaDeps) {
		if ((0, util_1.alwaysValidSchema)(it, schemaDeps[prop])) continue;
		gen.if(
			(0, code_1.propertyInData)(gen, data, prop, it.opts.ownProperties),
			() => {
				const schCxt = cxt.subschema({ keyword, schemaProp: prop }, valid);
				cxt.mergeValidEvaluated(schCxt, valid);
			},
			() => gen.var(valid, true),
			// TODO var
		);
		cxt.ok(valid);
	}
});
/** @line 69 */
(function yi(t, e = t.schema) {
	let { gen: r, data: s, keyword: n, it: o } = t,
		i = r.name("valid");
	for (let a in e)
		(0, zd.alwaysValidSchema)(o, e[a]) ||
			(r.if(
				(0, Et.propertyInData)(r, s, a, o.opts.ownProperties),
				() => {
					let c = t.subschema({ keyword: n, schemaProp: a }, i);
					t.mergeValidEvaluated(c, i);
				},
				() => r.var(i, !0),
			),
			t.ok(i));
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/if.js
 * @license MIT
 */
/** @line 14 */
({
	method(cxt) {
		const { gen, parentSchema, it } = cxt;
		if (parentSchema.then === void 0 && parentSchema.else === void 0) {
			(0, util_1.checkStrictMode)(it, '"if" without "then" and "else" is ignored');
		}
		const hasThen = hasSchema(it, "then");
		const hasElse = hasSchema(it, "else");
		if (!hasThen && !hasElse) return;
		const valid = gen.let("valid", true);
		const schValid = gen.name("_valid");
		validateIf();
		cxt.reset();
		if (hasThen && hasElse) {
			const ifClause = gen.let("ifClause");
			cxt.setParams({ ifClause });
			gen.if(schValid, validateClause("then", ifClause), validateClause("else", ifClause));
		} else if (hasThen) {
			gen.if(schValid, validateClause("then"));
		} else {
			gen.if((0, codegen_1.not)(schValid), validateClause("else"));
		}
		cxt.pass(valid, () => cxt.error(true));
		function validateIf() {
			const schCxt = cxt.subschema(
				{
					keyword: "if",
					compositeRule: true,
					createErrors: false,
					allErrors: false,
				},
				schValid,
			);
			cxt.mergeEvaluated(schCxt);
		}
		function validateClause(keyword, ifClause) {
			return () => {
				const schCxt = cxt.subschema({ keyword }, schValid);
				gen.assign(valid, schValid);
				cxt.mergeValidEvaluated(schCxt, valid);
				if (ifClause) gen.assign(ifClause, (0, codegen_1._)`${keyword}`);
				else cxt.setParams({ ifClause: keyword });
			};
		}
	},
});
/** @line 14 */
({
	method(t) {
		let { gen: e, parentSchema: r, it: s } = t;
		r.then === void 0 &&
			r.else === void 0 &&
			(0, ji.checkStrictMode)(s, '"if" without "then" and "else" is ignored');
		let n = Ri(s, "then"),
			o = Ri(s, "else");
		if (!n && !o) return;
		let i = e.let("valid", !0),
			a = e.name("_valid");
		if ((c(), t.reset(), n && o)) {
			let u = e.let("ifClause");
			(t.setParams({ ifClause: u }), e.if(a, l("then", u), l("else", u)));
		} else n ? e.if(a, l("then")) : e.if((0, nr.not)(a), l("else"));
		t.pass(i, () => t.error(!0));
		function c() {
			let u = t.subschema({ keyword: "if", compositeRule: !0, createErrors: !1, allErrors: !1 }, a);
			t.mergeEvaluated(u);
		}
		function l(u, d) {
			return () => {
				let y = t.subschema({ keyword: u }, a);
				(e.assign(i, a),
					t.mergeValidEvaluated(y, i),
					d ? e.assign(d, (0, nr._)`${u}`) : t.setParams({ ifClause: u }));
			};
		}
	},
});
/** @line 14 */
({
	method(e) {
		let a,
			{ gen: o, parentSchema: i, it: n } = e;
		void 0 === i.then &&
			void 0 === i.else &&
			(0, r.checkStrictMode)(n, '"if" without "then" and "else" is ignored');
		let l = s(n, "then"),
			d = s(n, "else");
		if (!l && !d) return;
		let u = o.let("valid", !0),
			c = o.name("_valid");
		if (
			((a = e.subschema({ keyword: "if", compositeRule: !0, createErrors: !1, allErrors: !1 }, c)),
			e.mergeEvaluated(a),
			e.reset(),
			l && d)
		) {
			let t = o.let("ifClause");
			(e.setParams({ ifClause: t }), o.if(c, f("then", t), f("else", t)));
		} else l ? o.if(c, f("then")) : o.if((0, t.not)(c), f("else"));
		function f(r, s) {
			return () => {
				let a = e.subschema({ keyword: r }, c);
				(o.assign(u, c),
					e.mergeValidEvaluated(a, u),
					s ? o.assign(s, (0, t._)`${r}`) : e.setParams({ ifClause: r }));
			};
		}
		e.pass(u, () => e.error(!0));
	},
});
/** @line 39 */
(function c() {
	let u = t.subschema({ keyword: "if", compositeRule: !0, createErrors: !1, allErrors: !1 }, a);
	t.mergeEvaluated(u);
});
/** @line 48 */
(function validateClause(keyword, ifClause) {
	return () => {
		const schCxt = cxt.subschema({ keyword }, schValid);
		gen.assign(valid, schValid);
		cxt.mergeValidEvaluated(schCxt, valid);
		if (ifClause) gen.assign(ifClause, (0, codegen_1._)`${keyword}`);
		else cxt.setParams({ ifClause: keyword });
	};
});
/** @line 48 */
(function l(u, d) {
	return () => {
		let y = t.subschema({ keyword: u }, a);
		(e.assign(i, a),
			t.mergeValidEvaluated(y, i),
			d ? e.assign(d, (0, nr._)`${u}`) : t.setParams({ ifClause: u }));
	};
});
/** @line 49 */
() => {
	const schCxt = cxt.subschema({ keyword }, schValid);
	gen.assign(valid, schValid);
	cxt.mergeValidEvaluated(schCxt, valid);
	if (ifClause) gen.assign(ifClause, (0, codegen_1._)`${keyword}`);
	else cxt.setParams({ ifClause: keyword });
};
/** @line 49 */
() => {
	let y = t.subschema({ keyword: u }, a);
	(e.assign(i, a),
		t.mergeValidEvaluated(y, i),
		d ? e.assign(d, (0, nr._)`${u}`) : t.setParams({ ifClause: u }));
};
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/index.js
 * @license MIT
 */
/** @line 19 */
(function getApplicator(draft2020 = false) {
	const applicator = [
		// any
		not_1.default,
		anyOf_1.default,
		oneOf_1.default,
		allOf_1.default,
		if_1.default,
		thenElse_1.default,
		// object
		propertyNames_1.default,
		additionalProperties_1.default,
		dependencies_1.default,
		properties_1.default,
		patternProperties_1.default,
	];
	if (draft2020) applicator.push(prefixItems_1.default, items2020_1.default);
	else applicator.push(additionalItems_1.default, items_1.default);
	applicator.push(contains_1.default);
	return applicator;
});
/** @line 19 */
(function qf(t = !1) {
	let e = [
		Ef.default,
		Sf.default,
		Pf.default,
		Nf.default,
		Of.default,
		kf.default,
		$f.default,
		vf.default,
		_f.default,
		wf.default,
		bf.default,
	];
	return (
		t ? e.push(mf.default, yf.default) : e.push(hf.default, pf.default), e.push(gf.default), e
	);
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/items.js
 * @license MIT
 */
/** @line 12 */
({
	method(cxt) {
		const { schema, it } = cxt;
		if (Array.isArray(schema)) return validateTuple(cxt, "additionalItems", schema);
		it.items = true;
		if ((0, util_1.alwaysValidSchema)(it, schema)) return;
		cxt.ok((0, code_1.validateArray)(cxt));
	},
});
/** @line 12 */
({
	method(t) {
		let { schema: e, it: r } = t;
		if (Array.isArray(e)) return li(t, "additionalItems", e);
		((r.items = !0), !(0, Xt.alwaysValidSchema)(r, e) && t.ok((0, Id.validateArray)(t)));
	},
});
/** @line 12 */
({
	method(e) {
		let { schema: t, it: o } = e;
		if (Array.isArray(t)) return a(e, "additionalItems", t);
		((o.items = !0), (0, r.alwaysValidSchema)(o, t) || e.ok((0, s.validateArray)(e)));
	},
});
/** @line 22 */
(function validateTuple(cxt, extraItems, schArr = cxt.schema) {
	const { gen, parentSchema, data, keyword, it } = cxt;
	checkStrictTuple(parentSchema);
	if (it.opts.unevaluated && schArr.length && it.items !== true) {
		it.items = util_1.mergeEvaluated.items(gen, schArr.length, it.items);
	}
	const valid = gen.name("valid");
	const len = gen.const("len", (0, codegen_1._)`${data}.length`);
	schArr.forEach((sch, i) => {
		if ((0, util_1.alwaysValidSchema)(it, sch)) return;
		gen.if((0, codegen_1._)`${len} > ${i}`, () =>
			cxt.subschema(
				{
					keyword,
					schemaProp: i,
					dataProp: i,
				},
				valid,
			),
		);
		cxt.ok(valid);
	});
	function checkStrictTuple(sch) {
		const { opts, errSchemaPath } = it;
		const l = schArr.length;
		const fullTuple = l === sch.minItems && (l === sch.maxItems || sch[extraItems] === false);
		if (opts.strictTuples && !fullTuple) {
			const msg = `"${keyword}" is ${l}-tuple, but minItems or maxItems/${extraItems} are not specified or different at path "${errSchemaPath}"`;
			(0, util_1.checkStrictMode)(it, msg, opts.strictTuples);
		}
	}
});
/** @line 22 */
(function li(t, e, r = t.schema) {
	let { gen: s, parentSchema: n, data: o, keyword: i, it: a } = t;
	(u(n),
		a.opts.unevaluated &&
			r.length &&
			a.items !== !0 &&
			(a.items = Xt.mergeEvaluated.items(s, r.length, a.items)));
	let c = s.name("valid"),
		l = s.const("len", (0, ui._)`${o}.length`);
	r.forEach((d, y) => {
		(0, Xt.alwaysValidSchema)(a, d) ||
			(s.if((0, ui._)`${l} > ${y}`, () =>
				t.subschema({ keyword: i, schemaProp: y, dataProp: y }, c),
			),
			t.ok(c));
	});
	function u(d) {
		let { opts: y, errSchemaPath: p } = a,
			h = r.length,
			f = h === d.minItems && (h === d.maxItems || d[e] === !1);
		if (y.strictTuples && !f) {
			let m = `"${i}" is ${h}-tuple, but minItems or maxItems/${e} are not specified or different at path "${p}"`;
			(0, Xt.checkStrictMode)(a, m, y.strictTuples);
		}
	}
});
/** @line 22 */
(function a(e, s, o = e.schema) {
	let { gen: i, parentSchema: n, data: l, keyword: d, it: u } = e;
	((function (e) {
		let { opts: t, errSchemaPath: a } = u,
			i = o.length,
			n = i === e.minItems && (i === e.maxItems || !1 === e[s]);
		if (t.strictTuples && !n) {
			let e = `"${d}" is ${i}-tuple, but minItems or maxItems/${s} are not specified or different at path "${a}"`;
			(0, r.checkStrictMode)(u, e, t.strictTuples);
		}
	})(n),
		u.opts.unevaluated &&
			o.length &&
			!0 !== u.items &&
			(u.items = r.mergeEvaluated.items(i, o.length, u.items)));
	let c = i.name("valid"),
		f = i.const("len", (0, t._)`${l}.length`);
	o.forEach((s, a) => {
		(0, r.alwaysValidSchema)(u, s) ||
			(i.if((0, t._)`${f} > ${a}`, () =>
				e.subschema({ keyword: d, schemaProp: a, dataProp: a }, c),
			),
			e.ok(c));
	});
});
/** @line 30 */
(sch, i) => {
	if ((0, util_1.alwaysValidSchema)(it, sch)) return;
	gen.if((0, codegen_1._)`${len} > ${i}`, () =>
		cxt.subschema(
			{
				keyword,
				schemaProp: i,
				dataProp: i,
			},
			valid,
		),
	);
	cxt.ok(valid);
};
/** @line 30 */
(d, y) => {
	(0, Xt.alwaysValidSchema)(a, d) ||
		(s.if((0, ui._)`${l} > ${y}`, () => t.subschema({ keyword: i, schemaProp: y, dataProp: y }, c)),
		t.ok(c));
};
/** @line 40 */
(function checkStrictTuple(sch) {
	const { opts, errSchemaPath } = it;
	const l = schArr.length;
	const fullTuple = l === sch.minItems && (l === sch.maxItems || sch[extraItems] === false);
	if (opts.strictTuples && !fullTuple) {
		const msg = `"${keyword}" is ${l}-tuple, but minItems or maxItems/${extraItems} are not specified or different at path "${errSchemaPath}"`;
		(0, util_1.checkStrictMode)(it, msg, opts.strictTuples);
	}
});
/** @line 40 */
(function u(d) {
	let { opts: y, errSchemaPath: p } = a,
		h = r.length,
		f = h === d.minItems && (h === d.maxItems || d[e] === !1);
	if (y.strictTuples && !f) {
		let m = `"${i}" is ${h}-tuple, but minItems or maxItems/${e} are not specified or different at path "${p}"`;
		(0, Xt.checkStrictMode)(a, m, y.strictTuples);
	}
});
/** @line 40 */
(function (e) {
	let { opts: t, errSchemaPath: a } = u,
		i = o.length,
		n = i === e.minItems && (i === e.maxItems || !1 === e[s]);
	if (t.strictTuples && !n) {
		let e = `"${d}" is ${i}-tuple, but minItems or maxItems/${s} are not specified or different at path "${a}"`;
		(0, r.checkStrictMode)(u, e, t.strictTuples);
	}
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/items2020.js
 * @license MIT
 */
/** @line 17 */
({
	method(cxt) {
		const { schema, parentSchema, it } = cxt;
		const { prefixItems } = parentSchema;
		it.items = true;
		if ((0, util_1.alwaysValidSchema)(it, schema)) return;
		if (prefixItems) (0, additionalItems_1.validateAdditionalItems)(cxt, prefixItems);
		else cxt.ok((0, code_1.validateArray)(cxt));
	},
});
/** @line 17 */
({
	method(t) {
		let { schema: e, parentSchema: r, it: s } = t,
			{ prefixItems: n } = r;
		((s.items = !0),
			!(0, Cd.alwaysValidSchema)(s, e) &&
				(n ? (0, Dd.validateAdditionalItems)(t, n) : t.ok((0, Ad.validateArray)(t))));
	},
});
/** @line 17 */
({
	method(e) {
		let { schema: t, parentSchema: o, it: i } = e,
			{ prefixItems: n } = o;
		((i.items = !0),
			(0, r.alwaysValidSchema)(i, t) ||
				(n ? (0, a.validateAdditionalItems)(e, n) : e.ok((0, s.validateArray)(e))));
	},
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/not.js
 * @license MIT
 */
/** @line 8 */
({
	method(cxt) {
		const { gen, schema, it } = cxt;
		if ((0, util_1.alwaysValidSchema)(it, schema)) {
			cxt.fail();
			return;
		}
		const valid = gen.name("valid");
		cxt.subschema(
			{
				keyword: "not",
				compositeRule: true,
				createErrors: false,
				allErrors: false,
			},
			valid,
		);
		cxt.failResult(
			valid,
			() => cxt.reset(),
			() => cxt.error(),
		);
	},
});
/** @line 8 */
({
	method(t) {
		let { gen: e, schema: r, it: s } = t;
		if ((0, Yd.alwaysValidSchema)(s, r)) {
			t.fail();
			return;
		}
		let n = e.name("valid");
		(t.subschema({ keyword: "not", compositeRule: !0, createErrors: !1, allErrors: !1 }, n),
			t.failResult(
				n,
				() => t.reset(),
				() => t.error(),
			));
	},
});
/** @line 8 */
({
	method(e) {
		let { gen: r, schema: s, it: a } = e;
		if ((0, t.alwaysValidSchema)(a, s)) return void e.fail();
		let o = r.name("valid");
		(e.subschema({ keyword: "not", compositeRule: !0, createErrors: !1, allErrors: !1 }, o),
			e.failResult(
				o,
				() => e.reset(),
				() => e.error(),
			));
	},
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/oneOf.js
 * @license MIT
 */
/** @line 14 */
({
	method(cxt) {
		const { gen, schema, parentSchema, it } = cxt;
		if (!Array.isArray(schema)) throw new Error("ajv implementation error");
		if (it.opts.discriminator && parentSchema.discriminator) return;
		const schArr = schema;
		const valid = gen.let("valid", false);
		const passing = gen.let("passing", null);
		const schValid = gen.name("_valid");
		cxt.setParams({ passing });
		gen.block(validateOneOf);
		cxt.result(
			valid,
			() => cxt.reset(),
			() => cxt.error(true),
		);
		function validateOneOf() {
			schArr.forEach((sch, i) => {
				let schCxt;
				if ((0, util_1.alwaysValidSchema)(it, sch)) {
					gen.var(schValid, true);
				} else {
					schCxt = cxt.subschema(
						{
							keyword: "oneOf",
							schemaProp: i,
							compositeRule: true,
						},
						schValid,
					);
				}
				if (i > 0) {
					gen
						.if((0, codegen_1._)`${schValid} && ${valid}`)
						.assign(valid, false)
						.assign(passing, (0, codegen_1._)`[${passing}, ${i}]`)
						.else();
				}
				gen.if(schValid, () => {
					gen.assign(valid, true);
					gen.assign(passing, i);
					if (schCxt) cxt.mergeEvaluated(schCxt, codegen_1.Name);
				});
			});
		}
	},
});
/** @line 14 */
({
	method(t) {
		let { gen: e, schema: r, parentSchema: s, it: n } = t;
		if (!Array.isArray(r)) throw new Error("ajv implementation error");
		if (n.opts.discriminator && s.discriminator) return;
		let o = r,
			i = e.let("valid", !1),
			a = e.let("passing", null),
			c = e.name("_valid");
		(t.setParams({ passing: a }),
			e.block(l),
			t.result(
				i,
				() => t.reset(),
				() => t.error(!0),
			));
		function l() {
			o.forEach((u, d) => {
				let y;
				((0, sf.alwaysValidSchema)(n, u)
					? e.var(c, !0)
					: (y = t.subschema({ keyword: "oneOf", schemaProp: d, compositeRule: !0 }, c)),
					d > 0 &&
						e
							.if((0, sr._)`${c} && ${i}`)
							.assign(i, !1)
							.assign(a, (0, sr._)`[${a}, ${d}]`)
							.else(),
					e.if(c, () => {
						(e.assign(i, !0), e.assign(a, d), y && t.mergeEvaluated(y, sr.Name));
					}));
			});
		}
	},
});
/** @line 14 */
({
	method(e) {
		let { gen: s, schema: a, parentSchema: o, it: i } = e;
		if (!Array.isArray(a)) throw Error("ajv implementation error");
		if (i.opts.discriminator && o.discriminator) return;
		let n = s.let("valid", !1),
			l = s.let("passing", null),
			d = s.name("_valid");
		(e.setParams({ passing: l }),
			s.block(function () {
				a.forEach((a, o) => {
					let u;
					((0, r.alwaysValidSchema)(i, a)
						? s.var(d, !0)
						: (u = e.subschema({ keyword: "oneOf", schemaProp: o, compositeRule: !0 }, d)),
						o > 0 &&
							s
								.if((0, t._)`${d} && ${n}`)
								.assign(n, !1)
								.assign(l, (0, t._)`[${l}, ${o}]`)
								.else(),
						s.if(d, () => {
							(s.assign(n, !0), s.assign(l, o), u && e.mergeEvaluated(u, t.Name));
						}));
				});
			}),
			e.result(
				n,
				() => e.reset(),
				() => e.error(!0),
			));
	},
});
/** @line 29 */
(function validateOneOf() {
	schArr.forEach((sch, i) => {
		let schCxt;
		if ((0, util_1.alwaysValidSchema)(it, sch)) {
			gen.var(schValid, true);
		} else {
			schCxt = cxt.subschema(
				{
					keyword: "oneOf",
					schemaProp: i,
					compositeRule: true,
				},
				schValid,
			);
		}
		if (i > 0) {
			gen
				.if((0, codegen_1._)`${schValid} && ${valid}`)
				.assign(valid, false)
				.assign(passing, (0, codegen_1._)`[${passing}, ${i}]`)
				.else();
		}
		gen.if(schValid, () => {
			gen.assign(valid, true);
			gen.assign(passing, i);
			if (schCxt) cxt.mergeEvaluated(schCxt, codegen_1.Name);
		});
	});
});
/** @line 29 */
(function l() {
	o.forEach((u, d) => {
		let y;
		((0, sf.alwaysValidSchema)(n, u)
			? e.var(c, !0)
			: (y = t.subschema({ keyword: "oneOf", schemaProp: d, compositeRule: !0 }, c)),
			d > 0 &&
				e
					.if((0, sr._)`${c} && ${i}`)
					.assign(i, !1)
					.assign(a, (0, sr._)`[${a}, ${d}]`)
					.else(),
			e.if(c, () => {
				(e.assign(i, !0), e.assign(a, d), y && t.mergeEvaluated(y, sr.Name));
			}));
	});
});
/** @line 30 */
(sch, i) => {
	let schCxt;
	if ((0, util_1.alwaysValidSchema)(it, sch)) {
		gen.var(schValid, true);
	} else {
		schCxt = cxt.subschema(
			{
				keyword: "oneOf",
				schemaProp: i,
				compositeRule: true,
			},
			schValid,
		);
	}
	if (i > 0) {
		gen
			.if((0, codegen_1._)`${schValid} && ${valid}`)
			.assign(valid, false)
			.assign(passing, (0, codegen_1._)`[${passing}, ${i}]`)
			.else();
	}
	gen.if(schValid, () => {
		gen.assign(valid, true);
		gen.assign(passing, i);
		if (schCxt) cxt.mergeEvaluated(schCxt, codegen_1.Name);
	});
};
/** @line 30 */
(u, d) => {
	let y;
	((0, sf.alwaysValidSchema)(n, u)
		? e.var(c, !0)
		: (y = t.subschema({ keyword: "oneOf", schemaProp: d, compositeRule: !0 }, c)),
		d > 0 &&
			e
				.if((0, sr._)`${c} && ${i}`)
				.assign(i, !1)
				.assign(a, (0, sr._)`[${a}, ${d}]`)
				.else(),
		e.if(c, () => {
			(e.assign(i, !0), e.assign(a, d), y && t.mergeEvaluated(y, sr.Name));
		}));
};
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/patternProperties.js
 * @license MIT
 */
/** @line 11 */
({
	method(cxt) {
		const { gen, schema, data, parentSchema, it } = cxt;
		const { opts } = it;
		const patterns = (0, code_1.allSchemaProperties)(schema);
		const alwaysValidPatterns = patterns.filter((p) =>
			(0, util_1.alwaysValidSchema)(it, schema[p]),
		);
		if (
			patterns.length === 0 ||
			(alwaysValidPatterns.length === patterns.length &&
				(!it.opts.unevaluated || it.props === true))
		) {
			return;
		}
		const checkProperties =
			opts.strictSchema && !opts.allowMatchingProperties && parentSchema.properties;
		const valid = gen.name("valid");
		if (it.props !== true && !(it.props instanceof codegen_1.Name)) {
			it.props = (0, util_2.evaluatedPropsToName)(gen, it.props);
		}
		const { props } = it;
		validatePatternProperties();
		function validatePatternProperties() {
			for (const pat of patterns) {
				if (checkProperties) checkMatchingProperties(pat);
				if (it.allErrors) {
					validateProperties(pat);
				} else {
					gen.var(valid, true);
					validateProperties(pat);
					gen.if(valid);
				}
			}
		}
		function checkMatchingProperties(pat) {
			for (const prop in checkProperties) {
				if (new RegExp(pat).test(prop)) {
					(0, util_1.checkStrictMode)(
						it,
						`property ${prop} matches pattern ${pat} (use allowMatchingProperties)`,
					);
				}
			}
		}
		function validateProperties(pat) {
			gen.forIn("key", data, (key) => {
				gen.if((0, codegen_1._)`${(0, code_1.usePattern)(cxt, pat)}.test(${key})`, () => {
					const alwaysValid = alwaysValidPatterns.includes(pat);
					if (!alwaysValid) {
						cxt.subschema(
							{
								keyword: "patternProperties",
								schemaProp: pat,
								dataProp: key,
								dataPropType: util_2.Type.Str,
							},
							valid,
						);
					}
					if (it.opts.unevaluated && props !== true) {
						gen.assign((0, codegen_1._)`${props}[${key}]`, true);
					} else if (!alwaysValid && !it.allErrors) {
						gen.if((0, codegen_1.not)(valid), () => gen.break());
					}
				});
			});
		}
	},
});
/** @line 11 */
({
	method(t) {
		let { gen: e, schema: r, data: s, parentSchema: n, it: o } = t,
			{ opts: i } = o,
			a = (0, Ei.allSchemaProperties)(r),
			c = a.filter((f) => (0, Si.alwaysValidSchema)(o, r[f]));
		if (a.length === 0 || (c.length === a.length && (!o.opts.unevaluated || o.props === !0)))
			return;
		let l = i.strictSchema && !i.allowMatchingProperties && n.properties,
			u = e.name("valid");
		o.props !== !0 &&
			!(o.props instanceof rr.Name) &&
			(o.props = (0, Pi.evaluatedPropsToName)(e, o.props));
		let { props: d } = o;
		y();
		function y() {
			for (let f of a) (l && p(f), o.allErrors ? h(f) : (e.var(u, !0), h(f), e.if(u)));
		}
		function p(f) {
			for (let m in l)
				new RegExp(f).test(m) &&
					(0, Si.checkStrictMode)(
						o,
						`property ${m} matches pattern ${f} (use allowMatchingProperties)`,
					);
		}
		function h(f) {
			e.forIn("key", s, (m) => {
				e.if((0, rr._)`${(0, Ei.usePattern)(t, f)}.test(${m})`, () => {
					let g = c.includes(f);
					(g ||
						t.subschema(
							{
								keyword: "patternProperties",
								schemaProp: f,
								dataProp: m,
								dataPropType: Pi.Type.Str,
							},
							u,
						),
						o.opts.unevaluated && d !== !0
							? e.assign((0, rr._)`${d}[${m}]`, !0)
							: !g && !o.allErrors && e.if((0, rr.not)(u), () => e.break()));
				});
			});
		}
	},
});
/** @line 11 */
({
	method(e) {
		let { gen: o, schema: i, data: n, parentSchema: l, it: d } = e,
			{ opts: u } = d,
			c = (0, t.allSchemaProperties)(i),
			f = c.filter((e) => (0, s.alwaysValidSchema)(d, i[e]));
		if (0 === c.length || (f.length === c.length && (!d.opts.unevaluated || !0 === d.props)))
			return;
		let h = u.strictSchema && !u.allowMatchingProperties && l.properties,
			p = o.name("valid");
		!0 === d.props ||
			d.props instanceof r.Name ||
			(d.props = (0, a.evaluatedPropsToName)(o, d.props));
		let { props: m } = d;
		for (let e of c)
			(h &&
				(function (e) {
					for (let t in h)
						new RegExp(e).test(t) &&
							(0, s.checkStrictMode)(
								d,
								`property ${t} matches pattern ${e} (use allowMatchingProperties)`,
							);
				})(e),
				d.allErrors ? y(e) : (o.var(p, !0), y(e), o.if(p)));
		function y(s) {
			o.forIn("key", n, (i) => {
				o.if((0, r._)`${(0, t.usePattern)(e, s)}.test(${i})`, () => {
					let t = f.includes(s);
					(t ||
						e.subschema(
							{
								keyword: "patternProperties",
								schemaProp: s,
								dataProp: i,
								dataPropType: a.Type.Str,
							},
							p,
						),
						d.opts.unevaluated && !0 !== m
							? o.assign((0, r._)`${m}[${i}]`, !0)
							: t || d.allErrors || o.if((0, r.not)(p), () => o.break()));
				});
			});
		}
	},
});
/** @line 28 */
(function validatePatternProperties() {
	for (const pat of patterns) {
		if (checkProperties) checkMatchingProperties(pat);
		if (it.allErrors) {
			validateProperties(pat);
		} else {
			gen.var(valid, true);
			validateProperties(pat);
			gen.if(valid);
		}
	}
});
/** @line 28 */
(function y() {
	for (let f of a) (l && p(f), o.allErrors ? h(f) : (e.var(u, !0), h(f), e.if(u)));
});
/** @line 42 */
(function checkMatchingProperties(pat) {
	for (const prop in checkProperties) {
		if (new RegExp(pat).test(prop)) {
			(0, util_1.checkStrictMode)(
				it,
				`property ${prop} matches pattern ${pat} (use allowMatchingProperties)`,
			);
		}
	}
});
/** @line 49 */
(function validateProperties(pat) {
	gen.forIn("key", data, (key) => {
		gen.if((0, codegen_1._)`${(0, code_1.usePattern)(cxt, pat)}.test(${key})`, () => {
			const alwaysValid = alwaysValidPatterns.includes(pat);
			if (!alwaysValid) {
				cxt.subschema(
					{
						keyword: "patternProperties",
						schemaProp: pat,
						dataProp: key,
						dataPropType: util_2.Type.Str,
					},
					valid,
				);
			}
			if (it.opts.unevaluated && props !== true) {
				gen.assign((0, codegen_1._)`${props}[${key}]`, true);
			} else if (!alwaysValid && !it.allErrors) {
				gen.if((0, codegen_1.not)(valid), () => gen.break());
			}
		});
	});
});
/** @line 49 */
(function h(f) {
	e.forIn("key", s, (m) => {
		e.if((0, rr._)`${(0, Ei.usePattern)(t, f)}.test(${m})`, () => {
			let g = c.includes(f);
			(g ||
				t.subschema(
					{ keyword: "patternProperties", schemaProp: f, dataProp: m, dataPropType: Pi.Type.Str },
					u,
				),
				o.opts.unevaluated && d !== !0
					? e.assign((0, rr._)`${d}[${m}]`, !0)
					: !g && !o.allErrors && e.if((0, rr.not)(u), () => e.break()));
		});
	});
});
/** @line 49 */
(function y(s) {
	o.forIn("key", n, (i) => {
		o.if((0, r._)`${(0, t.usePattern)(e, s)}.test(${i})`, () => {
			let t = f.includes(s);
			(t ||
				e.subschema(
					{ keyword: "patternProperties", schemaProp: s, dataProp: i, dataPropType: a.Type.Str },
					p,
				),
				d.opts.unevaluated && !0 !== m
					? o.assign((0, r._)`${m}[${i}]`, !0)
					: t || d.allErrors || o.if((0, r.not)(p), () => o.break()));
		});
	});
});
/** @line 50 */
(key) => {
	gen.if((0, codegen_1._)`${(0, code_1.usePattern)(cxt, pat)}.test(${key})`, () => {
		const alwaysValid = alwaysValidPatterns.includes(pat);
		if (!alwaysValid) {
			cxt.subschema(
				{
					keyword: "patternProperties",
					schemaProp: pat,
					dataProp: key,
					dataPropType: util_2.Type.Str,
				},
				valid,
			);
		}
		if (it.opts.unevaluated && props !== true) {
			gen.assign((0, codegen_1._)`${props}[${key}]`, true);
		} else if (!alwaysValid && !it.allErrors) {
			gen.if((0, codegen_1.not)(valid), () => gen.break());
		}
	});
};
/** @line 50 */
(m) => {
	e.if((0, rr._)`${(0, Ei.usePattern)(t, f)}.test(${m})`, () => {
		let g = c.includes(f);
		(g ||
			t.subschema(
				{ keyword: "patternProperties", schemaProp: f, dataProp: m, dataPropType: Pi.Type.Str },
				u,
			),
			o.opts.unevaluated && d !== !0
				? e.assign((0, rr._)`${d}[${m}]`, !0)
				: !g && !o.allErrors && e.if((0, rr.not)(u), () => e.break()));
	});
};
/** @line 50 */
(i) => {
	o.if((0, r._)`${(0, t.usePattern)(e, s)}.test(${i})`, () => {
		let t = f.includes(s);
		(t ||
			e.subschema(
				{ keyword: "patternProperties", schemaProp: s, dataProp: i, dataPropType: a.Type.Str },
				p,
			),
			d.opts.unevaluated && !0 !== m
				? o.assign((0, r._)`${m}[${i}]`, !0)
				: t || d.allErrors || o.if((0, r.not)(p), () => o.break()));
	});
};
/** @line 51 */
() => {
	const alwaysValid = alwaysValidPatterns.includes(pat);
	if (!alwaysValid) {
		cxt.subschema(
			{
				keyword: "patternProperties",
				schemaProp: pat,
				dataProp: key,
				dataPropType: util_2.Type.Str,
			},
			valid,
		);
	}
	if (it.opts.unevaluated && props !== true) {
		gen.assign((0, codegen_1._)`${props}[${key}]`, true);
	} else if (!alwaysValid && !it.allErrors) {
		gen.if((0, codegen_1.not)(valid), () => gen.break());
	}
};
/** @line 51 */
() => {
	let g = c.includes(f);
	(g ||
		t.subschema(
			{ keyword: "patternProperties", schemaProp: f, dataProp: m, dataPropType: Pi.Type.Str },
			u,
		),
		o.opts.unevaluated && d !== !0
			? e.assign((0, rr._)`${d}[${m}]`, !0)
			: !g && !o.allErrors && e.if((0, rr.not)(u), () => e.break()));
};
/** @line 51 */
() => {
	let t = f.includes(s);
	(t ||
		e.subschema(
			{ keyword: "patternProperties", schemaProp: s, dataProp: i, dataPropType: a.Type.Str },
			p,
		),
		d.opts.unevaluated && !0 !== m
			? o.assign((0, r._)`${m}[${i}]`, !0)
			: t || d.allErrors || o.if((0, r.not)(p), () => o.break()));
};
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/properties.js
 * @license MIT
 */
/** @line 11 */
({
	method(cxt) {
		const { gen, schema, parentSchema, data, it } = cxt;
		if (it.opts.removeAdditional === "all" && parentSchema.additionalProperties === void 0) {
			additionalProperties_1.default.code(
				new validate_1.KeywordCxt(it, additionalProperties_1.default, "additionalProperties"),
			);
		}
		const allProps = (0, code_1.allSchemaProperties)(schema);
		for (const prop of allProps) {
			it.definedProperties.add(prop);
		}
		if (it.opts.unevaluated && allProps.length && it.props !== true) {
			it.props = util_1.mergeEvaluated.props(gen, (0, util_1.toHash)(allProps), it.props);
		}
		const properties = allProps.filter((p) => !(0, util_1.alwaysValidSchema)(it, schema[p]));
		if (properties.length === 0) return;
		const valid = gen.name("valid");
		for (const prop of properties) {
			if (hasDefault(prop)) {
				applyPropertySchema(prop);
			} else {
				gen.if((0, code_1.propertyInData)(gen, data, prop, it.opts.ownProperties));
				applyPropertySchema(prop);
				if (!it.allErrors) gen.else().var(valid, true);
				gen.endIf();
			}
			cxt.it.definedProperties.add(prop);
			cxt.ok(valid);
		}
		function hasDefault(prop) {
			return it.opts.useDefaults && !it.compositeRule && schema[prop].default !== void 0;
		}
		function applyPropertySchema(prop) {
			cxt.subschema(
				{
					keyword: "properties",
					schemaProp: prop,
					dataProp: prop,
				},
				valid,
			);
		}
	},
});
/** @line 11 */
({
	method(t) {
		let { gen: e, schema: r, parentSchema: s, data: n, it: o } = t;
		o.opts.removeAdditional === "all" &&
			s.additionalProperties === void 0 &&
			wi.default.code(new Qd.KeywordCxt(o, wi.default, "additionalProperties"));
		let i = (0, vi.allSchemaProperties)(r);
		for (let d of i) o.definedProperties.add(d);
		o.opts.unevaluated &&
			i.length &&
			o.props !== !0 &&
			(o.props = xs.mergeEvaluated.props(e, (0, xs.toHash)(i), o.props));
		let a = i.filter((d) => !(0, xs.alwaysValidSchema)(o, r[d]));
		if (a.length === 0) return;
		let c = e.name("valid");
		for (let d of a)
			(l(d)
				? u(d)
				: (e.if((0, vi.propertyInData)(e, n, d, o.opts.ownProperties)),
					u(d),
					o.allErrors || e.else().var(c, !0),
					e.endIf()),
				t.it.definedProperties.add(d),
				t.ok(c));
		function l(d) {
			return o.opts.useDefaults && !o.compositeRule && r[d].default !== void 0;
		}
		function u(d) {
			t.subschema({ keyword: "properties", schemaProp: d, dataProp: d }, c);
		}
	},
});
/** @line 11 */
({
	method(e) {
		let { gen: o, schema: i, parentSchema: n, data: l, it: d } = e;
		"all" === d.opts.removeAdditional &&
			void 0 === n.additionalProperties &&
			a.default.code(new t.KeywordCxt(d, a.default, "additionalProperties"));
		let u = (0, r.allSchemaProperties)(i);
		for (let e of u) d.definedProperties.add(e);
		d.opts.unevaluated &&
			u.length &&
			!0 !== d.props &&
			(d.props = s.mergeEvaluated.props(o, (0, s.toHash)(u), d.props));
		let c = u.filter((e) => !(0, s.alwaysValidSchema)(d, i[e]));
		if (0 === c.length) return;
		let f = o.name("valid");
		for (let t of c) {
			var h;
			(((h = t), d.opts.useDefaults && !d.compositeRule && void 0 !== i[h].default)
				? p(t)
				: (o.if((0, r.propertyInData)(o, l, t, d.opts.ownProperties)),
					p(t),
					d.allErrors || o.else().var(f, !0),
					o.endIf()),
				e.it.definedProperties.add(t),
				e.ok(f));
		}
		function p(t) {
			e.subschema({ keyword: "properties", schemaProp: t, dataProp: t }, f);
		}
	},
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/applicator/propertyNames.js
 * @license MIT
 */
/** @line 14 */
({
	method(cxt) {
		const { gen, schema, data, it } = cxt;
		if ((0, util_1.alwaysValidSchema)(it, schema)) return;
		const valid = gen.name("valid");
		gen.forIn("key", data, (key) => {
			cxt.setParams({ propertyName: key });
			cxt.subschema(
				{
					keyword: "propertyNames",
					data: key,
					dataTypes: ["string"],
					propertyName: key,
					compositeRule: true,
				},
				valid,
			);
			gen.if((0, codegen_1.not)(valid), () => {
				cxt.error(true);
				if (!it.allErrors) gen.break();
			});
		});
		cxt.ok(valid);
	},
});
/** @line 14 */
({
	method(t) {
		let { gen: e, schema: r, data: s, it: n } = t;
		if ((0, Hd.alwaysValidSchema)(n, r)) return;
		let o = e.name("valid");
		(e.forIn("key", s, (i) => {
			(t.setParams({ propertyName: i }),
				t.subschema(
					{
						keyword: "propertyNames",
						data: i,
						dataTypes: ["string"],
						propertyName: i,
						compositeRule: !0,
					},
					o,
				),
				e.if((0, _i.not)(o), () => {
					(t.error(!0), n.allErrors || e.break());
				}));
		}),
			t.ok(o));
	},
});
/** @line 19 */
(key) => {
	cxt.setParams({ propertyName: key });
	cxt.subschema(
		{
			keyword: "propertyNames",
			data: key,
			dataTypes: ["string"],
			propertyName: key,
			compositeRule: true,
		},
		valid,
	);
	gen.if((0, codegen_1.not)(valid), () => {
		cxt.error(true);
		if (!it.allErrors) gen.break();
	});
};
/** @line 19 */
(i) => {
	(t.setParams({ propertyName: i }),
		t.subschema(
			{
				keyword: "propertyNames",
				data: i,
				dataTypes: ["string"],
				propertyName: i,
				compositeRule: !0,
			},
			o,
		),
		e.if((0, _i.not)(o), () => {
			(t.error(!0), n.allErrors || e.break());
		}));
};
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/code.js
 * @license MIT
 */
/** @line 8 */
(function checkReportMissingProp(cxt, prop) {
	const { gen, data, it } = cxt;
	gen.if(noPropertyInData(gen, data, prop, it.opts.ownProperties), () => {
		cxt.setParams({ missingProperty: (0, codegen_1._)`${prop}` }, true);
		cxt.error();
	});
});
/** @line 8 */
(function oc(t, e) {
	let { gen: r, data: s, it: n } = t;
	r.if(xr(r, s, e, n.opts.ownProperties), () => {
		(t.setParams({ missingProperty: (0, A._)`${e}` }, !0), t.error());
	});
});
/** @line 16 */
(function checkMissingProp({ gen, data, it: { opts } }, properties, missing) {
	return (0, codegen_1.or)(
		...properties.map((prop) =>
			(0, codegen_1.and)(
				noPropertyInData(gen, data, prop, opts.ownProperties),
				(0, codegen_1._)`${missing} = ${prop}`,
			),
		),
	);
});
/** @line 37 */
(function propertyInData(gen, data, property, ownProperties) {
	const cond = (0, codegen_1._)`${data}${(0, codegen_1.getProperty)(property)} !== undefined`;
	return ownProperties ? (0, codegen_1._)`${cond} && ${isOwnProperty(gen, data, property)}` : cond;
});
/** @line 42 */
(function noPropertyInData(gen, data, property, ownProperties) {
	const cond = (0, codegen_1._)`${data}${(0, codegen_1.getProperty)(property)} === undefined`;
	return ownProperties
		? (0, codegen_1.or)(cond, (0, codegen_1.not)(isOwnProperty(gen, data, property)))
		: cond;
});
/** @line 55 */
(function callValidateCode(
	{ schemaCode, data, it: { gen, topSchemaRef, schemaPath, errorPath }, it },
	func,
	context,
	passSchema,
) {
	const dataAndSchema = passSchema
		? (0, codegen_1._)`${schemaCode}, ${data}, ${topSchemaRef}${schemaPath}`
		: data;
	const valCxt = [
		[
			names_1.default.instancePath,
			(0, codegen_1.strConcat)(names_1.default.instancePath, errorPath),
		],
		[names_1.default.parentData, it.parentData],
		[names_1.default.parentDataProperty, it.parentDataProperty],
		[names_1.default.rootData, names_1.default.rootData],
	];
	if (it.opts.dynamicRef)
		valCxt.push([names_1.default.dynamicAnchors, names_1.default.dynamicAnchors]);
	const args = (0, codegen_1._)`${dataAndSchema}, ${gen.object(...valCxt)}`;
	return context !== codegen_1.nil
		? (0, codegen_1._)`${func}.call(${context}, ${args})`
		: (0, codegen_1._)`${func}(${args})`;
});
/** @line 55 */
(function lc(
	{ schemaCode: t, data: e, it: { gen: r, topSchemaRef: s, schemaPath: n, errorPath: o }, it: i },
	a,
	c,
	l,
) {
	let u = l ? (0, A._)`${t}, ${e}, ${s}${n}` : e,
		d = [
			[ye.default.instancePath, (0, A.strConcat)(ye.default.instancePath, o)],
			[ye.default.parentData, i.parentData],
			[ye.default.parentDataProperty, i.parentDataProperty],
			[ye.default.rootData, ye.default.rootData],
		];
	i.opts.dynamicRef && d.push([ye.default.dynamicAnchors, ye.default.dynamicAnchors]);
	let y = (0, A._)`${u}, ${r.object(...d)}`;
	return c !== A.nil ? (0, A._)`${a}.call(${c}, ${y})` : (0, A._)`${a}(${y})`;
});
/** @line 70 */
(function usePattern({ gen, it: { opts } }, pattern) {
	const u = opts.unicodeRegExp ? "u" : "";
	const { regExp } = opts.code;
	const rx = regExp(pattern, u);
	return gen.scopeValue("pattern", {
		key: rx.toString(),
		ref: rx,
		code: (0,
		codegen_1._)`${regExp.code === "new RegExp" ? newRegExp : (0, util_2.useFunc)(gen, regExp)}(${pattern}, ${u})`,
	});
});
/** @line 70 */
(function fc({ gen: t, it: { opts: e } }, r) {
	let s = e.unicodeRegExp ? "u" : "",
		{ regExp: n } = e.code,
		o = n(r, s);
	return t.scopeValue("pattern", {
		key: o.toString(),
		ref: o,
		code: (0, A._)`${n.code === "new RegExp" ? dc : (0, nc.useFunc)(t, n)}(${r}, ${s})`,
	});
});
/** @line 70 */
(function ({ gen: e, it: { opts: r } }, s) {
	let o = r.unicodeRegExp ? "u" : "",
		{ regExp: i } = r.code,
		n = i(s, o);
	return e.scopeValue("pattern", {
		key: n.toString(),
		ref: n,
		code: (0, t._)`${"new RegExp" === i.code ? d : (0, a.useFunc)(e, i)}(${s}, ${o})`,
	});
});
/** @line 81 */
(function validateArray(cxt) {
	const { gen, data, keyword, it } = cxt;
	const valid = gen.name("valid");
	if (it.allErrors) {
		const validArr = gen.let("valid", true);
		validateItems(() => gen.assign(validArr, false));
		return validArr;
	}
	gen.var(valid, true);
	validateItems(() => gen.break());
	return valid;
	function validateItems(notValid) {
		const len = gen.const("len", (0, codegen_1._)`${data}.length`);
		gen.forRange("i", 0, len, (i) => {
			cxt.subschema(
				{
					keyword,
					dataProp: i,
					dataPropType: util_1.Type.Num,
				},
				valid,
			);
			gen.if((0, codegen_1.not)(valid), notValid);
		});
	}
});
/** @line 81 */
(function hc(t) {
	let { gen: e, data: r, keyword: s, it: n } = t,
		o = e.name("valid");
	if (n.allErrors) {
		let a = e.let("valid", !0);
		return (i(() => e.assign(a, !1)), a);
	}
	return (e.var(o, !0), i(() => e.break()), o);
	function i(a) {
		let c = e.const("len", (0, A._)`${r}.length`);
		e.forRange("i", 0, c, (l) => {
			(t.subschema({ keyword: s, dataProp: l, dataPropType: Dr.Type.Num }, o),
				e.if((0, A.not)(o), a));
		});
	}
});
/** @line 92 */
(function validateItems(notValid) {
	const len = gen.const("len", (0, codegen_1._)`${data}.length`);
	gen.forRange("i", 0, len, (i) => {
		cxt.subschema(
			{
				keyword,
				dataProp: i,
				dataPropType: util_1.Type.Num,
			},
			valid,
		);
		gen.if((0, codegen_1.not)(valid), notValid);
	});
});
/** @line 92 */
(function i(a) {
	let c = e.const("len", (0, A._)`${r}.length`);
	e.forRange("i", 0, c, (l) => {
		(t.subschema({ keyword: s, dataProp: l, dataPropType: Dr.Type.Num }, o),
			e.if((0, A.not)(o), a));
	});
});
/** @line 94 */
(i) => {
	cxt.subschema(
		{
			keyword,
			dataProp: i,
			dataPropType: util_1.Type.Num,
		},
		valid,
	);
	gen.if((0, codegen_1.not)(valid), notValid);
};
/** @line 94 */
(l) => {
	(t.subschema({ keyword: s, dataProp: l, dataPropType: Dr.Type.Num }, o), e.if((0, A.not)(o), a));
};
/** @line 105 */
(function validateUnion(cxt) {
	const { gen, schema, keyword, it } = cxt;
	if (!Array.isArray(schema)) throw new Error("ajv implementation error");
	const alwaysValid = schema.some((sch) => (0, util_1.alwaysValidSchema)(it, sch));
	if (alwaysValid && !it.opts.unevaluated) return;
	const valid = gen.let("valid", false);
	const schValid = gen.name("_valid");
	gen.block(() =>
		schema.forEach((_sch, i) => {
			const schCxt = cxt.subschema(
				{
					keyword,
					schemaProp: i,
					compositeRule: true,
				},
				schValid,
			);
			gen.assign(valid, (0, codegen_1._)`${valid} || ${schValid}`);
			const merged = cxt.mergeValidEvaluated(schCxt, schValid);
			if (!merged) gen.if((0, codegen_1.not)(valid));
		}),
	);
	cxt.result(
		valid,
		() => cxt.reset(),
		() => cxt.error(true),
	);
});
/** @line 105 */
(function mc(t) {
	let { gen: e, schema: r, keyword: s, it: n } = t;
	if (!Array.isArray(r)) throw new Error("ajv implementation error");
	if (r.some((c) => (0, Dr.alwaysValidSchema)(n, c)) && !n.opts.unevaluated) return;
	let i = e.let("valid", !1),
		a = e.name("_valid");
	(e.block(() =>
		r.forEach((c, l) => {
			let u = t.subschema({ keyword: s, schemaProp: l, compositeRule: !0 }, a);
			(e.assign(i, (0, A._)`${i} || ${a}`), t.mergeValidEvaluated(u, a) || e.if((0, A.not)(i)));
		}),
	),
		t.result(
			i,
			() => t.reset(),
			() => t.error(!0),
		));
});
/** @line 105 */
(function (e) {
	let { gen: s, schema: a, keyword: o, it: i } = e;
	if (!Array.isArray(a)) throw Error("ajv implementation error");
	if (a.some((e) => (0, r.alwaysValidSchema)(i, e)) && !i.opts.unevaluated) return;
	let n = s.let("valid", !1),
		l = s.name("_valid");
	(s.block(() =>
		a.forEach((r, a) => {
			let i = e.subschema({ keyword: o, schemaProp: a, compositeRule: !0 }, l);
			(s.assign(n, (0, t._)`${n} || ${l}`), e.mergeValidEvaluated(i, l) || s.if((0, t.not)(n)));
		}),
	),
		e.result(
			n,
			() => e.reset(),
			() => e.error(!0),
		));
});
/** @line 115 */
() =>
	schema.forEach((_sch, i) => {
		const schCxt = cxt.subschema(
			{
				keyword,
				schemaProp: i,
				compositeRule: true,
			},
			schValid,
		);
		gen.assign(valid, (0, codegen_1._)`${valid} || ${schValid}`);
		const merged = cxt.mergeValidEvaluated(schCxt, schValid);
		if (!merged) gen.if((0, codegen_1.not)(valid));
	});
/** @line 115 */
() =>
	r.forEach((c, l) => {
		let u = t.subschema({ keyword: s, schemaProp: l, compositeRule: !0 }, a);
		(e.assign(i, (0, A._)`${i} || ${a}`), t.mergeValidEvaluated(u, a) || e.if((0, A.not)(i)));
	});
/** @line 115 */
(_sch, i) => {
	const schCxt = cxt.subschema(
		{
			keyword,
			schemaProp: i,
			compositeRule: true,
		},
		schValid,
	);
	gen.assign(valid, (0, codegen_1._)`${valid} || ${schValid}`);
	const merged = cxt.mergeValidEvaluated(schCxt, schValid);
	if (!merged) gen.if((0, codegen_1.not)(valid));
};
/** @line 115 */
(c, l) => {
	let u = t.subschema({ keyword: s, schemaProp: l, compositeRule: !0 }, a);
	(e.assign(i, (0, A._)`${i} || ${a}`), t.mergeValidEvaluated(u, a) || e.if((0, A.not)(i)));
};
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/core/ref.js
 * @license MIT
 */
/** @line 13 */
({
	method(cxt) {
		const { gen, schema: $ref, it } = cxt;
		const { baseId, schemaEnv: env, validateName, opts, self } = it;
		const { root } = env;
		if (($ref === "#" || $ref === "#/") && baseId === root.baseId) return callRootRef();
		const schOrEnv = compile_1.resolveRef.call(self, root, baseId, $ref);
		if (schOrEnv === void 0) throw new ref_error_1.default(it.opts.uriResolver, baseId, $ref);
		if (schOrEnv instanceof compile_1.SchemaEnv) return callValidate(schOrEnv);
		return inlineRefSchema(schOrEnv);
		function callRootRef() {
			if (env === root) return callRef(cxt, validateName, env, env.$async);
			const rootName = gen.scopeValue("root", { ref: root });
			return callRef(cxt, (0, codegen_1._)`${rootName}.validate`, root, root.$async);
		}
		function callValidate(sch) {
			const v = getValidate(cxt, sch);
			callRef(cxt, v, sch, sch.$async);
		}
		function inlineRefSchema(sch) {
			const schName = gen.scopeValue(
				"schema",
				opts.code.source === true
					? { ref: sch, code: (0, codegen_1.stringify)(sch) }
					: { ref: sch },
			);
			const valid = gen.name("valid");
			const schCxt = cxt.subschema(
				{
					schema: sch,
					dataTypes: [],
					schemaPath: codegen_1.nil,
					topSchemaRef: schName,
					errSchemaPath: $ref,
				},
				valid,
			);
			cxt.mergeEvaluated(schCxt);
			cxt.ok(valid);
		}
	},
});
/** @line 13 */
({
	method(t) {
		let { gen: e, schema: r, it: s } = t,
			{ baseId: n, schemaEnv: o, validateName: i, opts: a, self: c } = s,
			{ root: l } = o;
		if ((r === "#" || r === "#/") && n === l.baseId) return d();
		let u = Ho.resolveRef.call(c, l, n, r);
		if (u === void 0) throw new Al.default(s.opts.uriResolver, n, r);
		if (u instanceof Ho.SchemaEnv) return y(u);
		return p(u);
		function d() {
			if (o === l) return Bt(t, i, o, o.$async);
			let h = e.scopeValue("root", { ref: l });
			return Bt(t, (0, Q._)`${h}.validate`, l, l.$async);
		}
		function y(h) {
			let f = Lo(t, h);
			Bt(t, f, h, h.$async);
		}
		function p(h) {
			let f = e.scopeValue(
					"schema",
					a.code.source === !0 ? { ref: h, code: (0, Q.stringify)(h) } : { ref: h },
				),
				m = e.name("valid"),
				g = t.subschema(
					{ schema: h, dataTypes: [], schemaPath: Q.nil, topSchemaRef: f, errSchemaPath: r },
					m,
				);
			(t.mergeEvaluated(g), t.ok(m));
		}
	},
});
/** @line 13 */
({
	method(e) {
		var r, a;
		let i,
			d,
			u,
			c,
			{ gen: f, schema: h, it: p } = e,
			{ baseId: m, schemaEnv: y, validateName: v, opts: g, self: $ } = p,
			{ root: _ } = y;
		if (("#" === h || "#/" === h) && m === _.baseId) {
			if (y === _) return l(e, v, y, y.$async);
			let t = f.scopeValue("root", { ref: _ });
			return l(e, (0, s._)`${t}.validate`, _, _.$async);
		}
		let b = o.resolveRef.call($, _, m, h);
		if (void 0 === b) throw new t.default(p.opts.uriResolver, m, h);
		b instanceof o.SchemaEnv
			? ((i = n(e, (r = b))), void l(e, i, r, r.$async))
			: ((a = b),
				(d = f.scopeValue(
					"schema",
					!0 === g.code.source ? { ref: a, code: (0, s.stringify)(a) } : { ref: a },
				)),
				(u = f.name("valid")),
				(c = e.subschema(
					{ schema: a, dataTypes: [], schemaPath: s.nil, topSchemaRef: d, errSchemaPath: h },
					u,
				)),
				void (e.mergeEvaluated(c), e.ok(u)));
	},
});
/** @line 25 */
(function callRootRef() {
	if (env === root) return callRef(cxt, validateName, env, env.$async);
	const rootName = gen.scopeValue("root", { ref: root });
	return callRef(cxt, (0, codegen_1._)`${rootName}.validate`, root, root.$async);
});
/** @line 35 */
(function inlineRefSchema(sch) {
	const schName = gen.scopeValue(
		"schema",
		opts.code.source === true ? { ref: sch, code: (0, codegen_1.stringify)(sch) } : { ref: sch },
	);
	const valid = gen.name("valid");
	const schCxt = cxt.subschema(
		{
			schema: sch,
			dataTypes: [],
			schemaPath: codegen_1.nil,
			topSchemaRef: schName,
			errSchemaPath: $ref,
		},
		valid,
	);
	cxt.mergeEvaluated(schCxt);
	cxt.ok(valid);
});
/** @line 35 */
(function p(h) {
	let f = e.scopeValue(
			"schema",
			a.code.source === !0 ? { ref: h, code: (0, Q.stringify)(h) } : { ref: h },
		),
		m = e.name("valid"),
		g = t.subschema(
			{ schema: h, dataTypes: [], schemaPath: Q.nil, topSchemaRef: f, errSchemaPath: r },
			m,
		);
	(t.mergeEvaluated(g), t.ok(m));
});
/** @line 50 */
(function getValidate(cxt, sch) {
	const { gen } = cxt;
	return sch.validate
		? gen.scopeValue("validate", { ref: sch.validate })
		: (0, codegen_1._)`${gen.scopeValue("wrapper", { ref: sch })}.validate`;
});
/** @line 57 */
(function callRef(cxt, v, sch, $async) {
	const { gen, it } = cxt;
	const { allErrors, schemaEnv: env, opts } = it;
	const passCxt = opts.passContext ? names_1.default.this : codegen_1.nil;
	if ($async) callAsyncRef();
	else callSyncRef();
	function callAsyncRef() {
		if (!env.$async) throw new Error("async schema referenced by sync schema");
		const valid = gen.let("valid");
		gen.try(
			() => {
				gen.code((0, codegen_1._)`await ${(0, code_1.callValidateCode)(cxt, v, passCxt)}`);
				addEvaluatedFrom(v);
				if (!allErrors) gen.assign(valid, true);
			},
			(e) => {
				gen.if((0, codegen_1._)`!(${e} instanceof ${it.ValidationError})`, () => gen.throw(e));
				addErrorsFrom(e);
				if (!allErrors) gen.assign(valid, false);
			},
		);
		cxt.ok(valid);
	}
	function callSyncRef() {
		cxt.result(
			(0, code_1.callValidateCode)(cxt, v, passCxt),
			() => addEvaluatedFrom(v),
			() => addErrorsFrom(v),
		);
	}
	function addErrorsFrom(source) {
		const errs = (0, codegen_1._)`${source}.errors`;
		gen.assign(
			names_1.default.vErrors,
			(0,
			codegen_1._)`${names_1.default.vErrors} === null ? ${errs} : ${names_1.default.vErrors}.concat(${errs})`,
		);
		gen.assign(names_1.default.errors, (0, codegen_1._)`${names_1.default.vErrors}.length`);
	}
	function addEvaluatedFrom(source) {
		var _a;
		if (!it.opts.unevaluated) return;
		const schEvaluated =
			(_a = sch === null || sch === void 0 ? void 0 : sch.validate) === null || _a === void 0
				? void 0
				: _a.evaluated;
		if (it.props !== true) {
			if (schEvaluated && !schEvaluated.dynamicProps) {
				if (schEvaluated.props !== void 0) {
					it.props = util_1.mergeEvaluated.props(gen, schEvaluated.props, it.props);
				}
			} else {
				const props = gen.var("props", (0, codegen_1._)`${source}.evaluated.props`);
				it.props = util_1.mergeEvaluated.props(gen, props, it.props, codegen_1.Name);
			}
		}
		if (it.items !== true) {
			if (schEvaluated && !schEvaluated.dynamicItems) {
				if (schEvaluated.items !== void 0) {
					it.items = util_1.mergeEvaluated.items(gen, schEvaluated.items, it.items);
				}
			} else {
				const items = gen.var("items", (0, codegen_1._)`${source}.evaluated.items`);
				it.items = util_1.mergeEvaluated.items(gen, items, it.items, codegen_1.Name);
			}
		}
	}
});
/** @line 57 */
(function Bt(t, e, r, s) {
	let { gen: n, it: o } = t,
		{ allErrors: i, schemaEnv: a, opts: c } = o,
		l = c.passContext ? Ue.default.this : Q.nil;
	s ? u() : d();
	function u() {
		if (!a.$async) throw new Error("async schema referenced by sync schema");
		let h = n.let("valid");
		(n.try(
			() => {
				(n.code((0, Q._)`await ${(0, Ko.callValidateCode)(t, e, l)}`), p(e), i || n.assign(h, !0));
			},
			(f) => {
				(n.if((0, Q._)`!(${f} instanceof ${o.ValidationError})`, () => n.throw(f)),
					y(f),
					i || n.assign(h, !1));
			},
		),
			t.ok(h));
	}
	function d() {
		t.result(
			(0, Ko.callValidateCode)(t, e, l),
			() => p(e),
			() => y(e),
		);
	}
	function y(h) {
		let f = (0, Q._)`${h}.errors`;
		(n.assign(
			Ue.default.vErrors,
			(0, Q._)`${Ue.default.vErrors} === null ? ${f} : ${Ue.default.vErrors}.concat(${f})`,
		),
			n.assign(Ue.default.errors, (0, Q._)`${Ue.default.vErrors}.length`));
	}
	function p(h) {
		var f;
		if (!o.opts.unevaluated) return;
		let m = (f = r?.validate) === null || f === void 0 ? void 0 : f.evaluated;
		if (o.props !== !0)
			if (m && !m.dynamicProps)
				m.props !== void 0 && (o.props = Jt.mergeEvaluated.props(n, m.props, o.props));
			else {
				let g = n.var("props", (0, Q._)`${h}.evaluated.props`);
				o.props = Jt.mergeEvaluated.props(n, g, o.props, Q.Name);
			}
		if (o.items !== !0)
			if (m && !m.dynamicItems)
				m.items !== void 0 && (o.items = Jt.mergeEvaluated.items(n, m.items, o.items));
			else {
				let g = n.var("items", (0, Q._)`${h}.evaluated.items`);
				o.items = Jt.mergeEvaluated.items(n, g, o.items, Q.Name);
			}
	}
});
/** @line 57 */
(function l(e, t, o, n) {
	let { gen: l, it: d } = e,
		{ allErrors: u, schemaEnv: c, opts: f } = d,
		h = f.passContext ? a.default.this : s.nil;
	function p(e) {
		let t = (0, s._)`${e}.errors`;
		(l.assign(
			a.default.vErrors,
			(0, s._)`${a.default.vErrors} === null ? ${t} : ${a.default.vErrors}.concat(${t})`,
		),
			l.assign(a.default.errors, (0, s._)`${a.default.vErrors}.length`));
	}
	function m(e) {
		var t;
		if (!d.opts.unevaluated) return;
		let r = null == (t = null == o ? void 0 : o.validate) ? void 0 : t.evaluated;
		if (!0 !== d.props)
			if (r && !r.dynamicProps)
				void 0 !== r.props && (d.props = i.mergeEvaluated.props(l, r.props, d.props));
			else {
				let t = l.var("props", (0, s._)`${e}.evaluated.props`);
				d.props = i.mergeEvaluated.props(l, t, d.props, s.Name);
			}
		if (!0 !== d.items)
			if (r && !r.dynamicItems)
				void 0 !== r.items && (d.items = i.mergeEvaluated.items(l, r.items, d.items));
			else {
				let t = l.var("items", (0, s._)`${e}.evaluated.items`);
				d.items = i.mergeEvaluated.items(l, t, d.items, s.Name);
			}
	}
	n
		? (function () {
				if (!c.$async) throw Error("async schema referenced by sync schema");
				let a = l.let("valid");
				(l.try(
					() => {
						(l.code((0, s._)`await ${(0, r.callValidateCode)(e, t, h)}`),
							m(t),
							u || l.assign(a, !0));
					},
					(e) => {
						(l.if((0, s._)`!(${e} instanceof ${d.ValidationError})`, () => l.throw(e)),
							p(e),
							u || l.assign(a, !1));
					},
				),
					e.ok(a));
			})()
		: e.result(
				(0, r.callValidateCode)(e, t, h),
				() => m(t),
				() => p(t),
			);
});
/** @line 57 */
(function () {
	if (!c.$async) throw Error("async schema referenced by sync schema");
	let a = l.let("valid");
	(l.try(
		() => {
			(l.code((0, s._)`await ${(0, r.callValidateCode)(e, t, h)}`), m(t), u || l.assign(a, !0));
		},
		(e) => {
			(l.if((0, s._)`!(${e} instanceof ${d.ValidationError})`, () => l.throw(e)),
				p(e),
				u || l.assign(a, !1));
		},
	),
		e.ok(a));
});
/** @line 65 */
(function callAsyncRef() {
	if (!env.$async) throw new Error("async schema referenced by sync schema");
	const valid = gen.let("valid");
	gen.try(
		() => {
			gen.code((0, codegen_1._)`await ${(0, code_1.callValidateCode)(cxt, v, passCxt)}`);
			addEvaluatedFrom(v);
			if (!allErrors) gen.assign(valid, true);
		},
		(e) => {
			gen.if((0, codegen_1._)`!(${e} instanceof ${it.ValidationError})`, () => gen.throw(e));
			addErrorsFrom(e);
			if (!allErrors) gen.assign(valid, false);
		},
	);
	cxt.ok(valid);
});
/** @line 65 */
(function u() {
	if (!a.$async) throw new Error("async schema referenced by sync schema");
	let h = n.let("valid");
	(n.try(
		() => {
			(n.code((0, Q._)`await ${(0, Ko.callValidateCode)(t, e, l)}`), p(e), i || n.assign(h, !0));
		},
		(f) => {
			(n.if((0, Q._)`!(${f} instanceof ${o.ValidationError})`, () => n.throw(f)),
				y(f),
				i || n.assign(h, !1));
		},
	),
		t.ok(h));
});
/** @line 69 */
() => {
	gen.code((0, codegen_1._)`await ${(0, code_1.callValidateCode)(cxt, v, passCxt)}`);
	addEvaluatedFrom(v);
	if (!allErrors) gen.assign(valid, true);
};
/** @line 69 */
() => {
	(n.code((0, Q._)`await ${(0, Ko.callValidateCode)(t, e, l)}`), p(e), i || n.assign(h, !0));
};
/** @line 74 */
(e) => {
	gen.if((0, codegen_1._)`!(${e} instanceof ${it.ValidationError})`, () => gen.throw(e));
	addErrorsFrom(e);
	if (!allErrors) gen.assign(valid, false);
};
/** @line 74 */
(f) => {
	(n.if((0, Q._)`!(${f} instanceof ${o.ValidationError})`, () => n.throw(f)),
		y(f),
		i || n.assign(h, !1));
};
/** @line 85 */
(function addErrorsFrom(source) {
	const errs = (0, codegen_1._)`${source}.errors`;
	gen.assign(
		names_1.default.vErrors,
		(0,
		codegen_1._)`${names_1.default.vErrors} === null ? ${errs} : ${names_1.default.vErrors}.concat(${errs})`,
	);
	gen.assign(names_1.default.errors, (0, codegen_1._)`${names_1.default.vErrors}.length`);
});
/** @line 85 */
(function y(h) {
	let f = (0, Q._)`${h}.errors`;
	(n.assign(
		Ue.default.vErrors,
		(0, Q._)`${Ue.default.vErrors} === null ? ${f} : ${Ue.default.vErrors}.concat(${f})`,
	),
		n.assign(Ue.default.errors, (0, Q._)`${Ue.default.vErrors}.length`));
});
/** @line 90 */
(function addEvaluatedFrom(source) {
	var _a;
	if (!it.opts.unevaluated) return;
	const schEvaluated =
		(_a = sch === null || sch === void 0 ? void 0 : sch.validate) === null || _a === void 0
			? void 0
			: _a.evaluated;
	if (it.props !== true) {
		if (schEvaluated && !schEvaluated.dynamicProps) {
			if (schEvaluated.props !== void 0) {
				it.props = util_1.mergeEvaluated.props(gen, schEvaluated.props, it.props);
			}
		} else {
			const props = gen.var("props", (0, codegen_1._)`${source}.evaluated.props`);
			it.props = util_1.mergeEvaluated.props(gen, props, it.props, codegen_1.Name);
		}
	}
	if (it.items !== true) {
		if (schEvaluated && !schEvaluated.dynamicItems) {
			if (schEvaluated.items !== void 0) {
				it.items = util_1.mergeEvaluated.items(gen, schEvaluated.items, it.items);
			}
		} else {
			const items = gen.var("items", (0, codegen_1._)`${source}.evaluated.items`);
			it.items = util_1.mergeEvaluated.items(gen, items, it.items, codegen_1.Name);
		}
	}
});
/** @line 90 */
(function p(h) {
	var f;
	if (!o.opts.unevaluated) return;
	let m = (f = r?.validate) === null || f === void 0 ? void 0 : f.evaluated;
	if (o.props !== !0)
		if (m && !m.dynamicProps)
			m.props !== void 0 && (o.props = Jt.mergeEvaluated.props(n, m.props, o.props));
		else {
			let g = n.var("props", (0, Q._)`${h}.evaluated.props`);
			o.props = Jt.mergeEvaluated.props(n, g, o.props, Q.Name);
		}
	if (o.items !== !0)
		if (m && !m.dynamicItems)
			m.items !== void 0 && (o.items = Jt.mergeEvaluated.items(n, m.items, o.items));
		else {
			let g = n.var("items", (0, Q._)`${h}.evaluated.items`);
			o.items = Jt.mergeEvaluated.items(n, g, o.items, Q.Name);
		}
});
/** @line 90 */
(function m(e) {
	var t;
	if (!d.opts.unevaluated) return;
	let r = null == (t = null == o ? void 0 : o.validate) ? void 0 : t.evaluated;
	if (!0 !== d.props)
		if (r && !r.dynamicProps)
			void 0 !== r.props && (d.props = i.mergeEvaluated.props(l, r.props, d.props));
		else {
			let t = l.var("props", (0, s._)`${e}.evaluated.props`);
			d.props = i.mergeEvaluated.props(l, t, d.props, s.Name);
		}
	if (!0 !== d.items)
		if (r && !r.dynamicItems)
			void 0 !== r.items && (d.items = i.mergeEvaluated.items(l, r.items, d.items));
		else {
			let t = l.var("items", (0, s._)`${e}.evaluated.items`);
			d.items = i.mergeEvaluated.items(l, t, d.items, s.Name);
		}
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/discriminator/index.js
 * @license MIT
 */
/** @line 19 */
({
	method(cxt) {
		const { gen, data, schema, parentSchema, it } = cxt;
		const { oneOf } = parentSchema;
		if (!it.opts.discriminator) {
			throw new Error("discriminator: requires discriminator option");
		}
		const tagName = schema.propertyName;
		if (typeof tagName != "string") throw new Error("discriminator: requires propertyName");
		if (schema.mapping) throw new Error("discriminator: mapping is not supported");
		if (!oneOf) throw new Error("discriminator: requires oneOf keyword");
		const valid = gen.let("valid", false);
		const tag = gen.const("tag", (0, codegen_1._)`${data}${(0, codegen_1.getProperty)(tagName)}`);
		gen.if(
			(0, codegen_1._)`typeof ${tag} == "string"`,
			() => validateMapping(),
			() => cxt.error(false, { discrError: types_1.DiscrError.Tag, tag, tagName }),
		);
		cxt.ok(valid);
		function validateMapping() {
			const mapping = getMapping();
			gen.if(false);
			for (const tagValue in mapping) {
				gen.elseIf((0, codegen_1._)`${tag} === ${tagValue}`);
				gen.assign(valid, applyTagSchema(mapping[tagValue]));
			}
			gen.else();
			cxt.error(false, { discrError: types_1.DiscrError.Mapping, tag, tagName });
			gen.endIf();
		}
		function applyTagSchema(schemaProp) {
			const _valid = gen.name("valid");
			const schCxt = cxt.subschema({ keyword: "oneOf", schemaProp }, _valid);
			cxt.mergeEvaluated(schCxt, codegen_1.Name);
			return _valid;
		}
		function getMapping() {
			var _a;
			const oneOfMapping = {};
			const topRequired = hasRequired(parentSchema);
			let tagRequired = true;
			for (let i = 0; i < oneOf.length; i++) {
				let sch = oneOf[i];
				if (
					(sch === null || sch === void 0 ? void 0 : sch.$ref) &&
					!(0, util_1.schemaHasRulesButRef)(sch, it.self.RULES)
				) {
					const ref = sch.$ref;
					sch = compile_1.resolveRef.call(it.self, it.schemaEnv.root, it.baseId, ref);
					if (sch instanceof compile_1.SchemaEnv) sch = sch.schema;
					if (sch === void 0) throw new ref_error_1.default(it.opts.uriResolver, it.baseId, ref);
				}
				const propSch =
					(_a = sch === null || sch === void 0 ? void 0 : sch.properties) === null || _a === void 0
						? void 0
						: _a[tagName];
				if (typeof propSch != "object") {
					throw new Error(
						`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${tagName}"`,
					);
				}
				tagRequired = tagRequired && (topRequired || hasRequired(sch));
				addMappings(propSch, i);
			}
			if (!tagRequired) throw new Error(`discriminator: "${tagName}" must be required`);
			return oneOfMapping;
			function hasRequired({ required }) {
				return Array.isArray(required) && required.includes(tagName);
			}
			function addMappings(sch, i) {
				if (sch.const) {
					addMapping(sch.const, i);
				} else if (sch.enum) {
					for (const tagValue of sch.enum) {
						addMapping(tagValue, i);
					}
				} else {
					throw new Error(`discriminator: "properties/${tagName}" must have "const" or "enum"`);
				}
			}
			function addMapping(tagValue, i) {
				if (typeof tagValue != "string" || tagValue in oneOfMapping) {
					throw new Error(`discriminator: "${tagName}" values must be unique strings`);
				}
				oneOfMapping[tagValue] = i;
			}
		}
	},
});
/** @line 19 */
({
	method(t) {
		let { gen: e, data: r, schema: s, parentSchema: n, it: o } = t,
			{ oneOf: i } = n;
		if (!o.opts.discriminator) throw new Error("discriminator: requires discriminator option");
		let a = s.propertyName;
		if (typeof a != "string") throw new Error("discriminator: requires propertyName");
		if (s.mapping) throw new Error("discriminator: mapping is not supported");
		if (!i) throw new Error("discriminator: requires oneOf keyword");
		let c = e.let("valid", !1),
			l = e.const("tag", (0, Le._)`${r}${(0, Le.getProperty)(a)}`);
		(e.if(
			(0, Le._)`typeof ${l} == "string"`,
			() => u(),
			() => t.error(!1, { discrError: Zs.DiscrError.Tag, tag: l, tagName: a }),
		),
			t.ok(c));
		function u() {
			let p = y();
			e.if(!1);
			for (let h in p) (e.elseIf((0, Le._)`${l} === ${h}`), e.assign(c, d(p[h])));
			(e.else(), t.error(!1, { discrError: Zs.DiscrError.Mapping, tag: l, tagName: a }), e.endIf());
		}
		function d(p) {
			let h = e.name("valid"),
				f = t.subschema({ keyword: "oneOf", schemaProp: p }, h);
			return (t.mergeEvaluated(f, Le.Name), h);
		}
		function y() {
			var p;
			let h = {},
				f = g(n),
				m = !0;
			for (let j = 0; j < i.length; j++) {
				let E = i[j];
				if (E?.$ref && !(0, Vf.schemaHasRulesButRef)(E, o.self.RULES)) {
					let ue = E.$ref;
					if (
						((E = Ki.resolveRef.call(o.self, o.schemaEnv.root, o.baseId, ue)),
						E instanceof Ki.SchemaEnv && (E = E.schema),
						E === void 0)
					)
						throw new Ff.default(o.opts.uriResolver, o.baseId, ue);
				}
				let oe = (p = E?.properties) === null || p === void 0 ? void 0 : p[a];
				if (typeof oe != "object")
					throw new Error(
						`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${a}"`,
					);
				((m = m && (f || g(E))), b(oe, j));
			}
			if (!m) throw new Error(`discriminator: "${a}" must be required`);
			return h;
			function g({ required: j }) {
				return Array.isArray(j) && j.includes(a);
			}
			function b(j, E) {
				if (j.const) w(j.const, E);
				else if (j.enum) for (let oe of j.enum) w(oe, E);
				else throw new Error(`discriminator: "properties/${a}" must have "const" or "enum"`);
			}
			function w(j, E) {
				if (typeof j != "string" || j in h)
					throw new Error(`discriminator: "${a}" values must be unique strings`);
				h[j] = E;
			}
		}
	},
});
/** @line 19 */
({
	method(e) {
		let { gen: i, data: n, schema: l, parentSchema: d, it: u } = e,
			{ oneOf: c } = d;
		if (!u.opts.discriminator) throw Error("discriminator: requires discriminator option");
		let f = l.propertyName;
		if ("string" != typeof f) throw Error("discriminator: requires propertyName");
		if (l.mapping) throw Error("discriminator: mapping is not supported");
		if (!c) throw Error("discriminator: requires oneOf keyword");
		let h = i.let("valid", !1),
			p = i.const("tag", (0, t._)`${n}${(0, t.getProperty)(f)}`);
		(i.if(
			(0, t._)`typeof ${p} == "string"`,
			() =>
				(function () {
					let n = (function () {
						var e;
						let t = {},
							r = n(d),
							i = !0;
						for (let t = 0; t < c.length; t++) {
							let d = c[t];
							if ((null == d ? void 0 : d.$ref) && !(0, o.schemaHasRulesButRef)(d, u.self.RULES)) {
								let e = d.$ref;
								if (
									((d = s.resolveRef.call(u.self, u.schemaEnv.root, u.baseId, e)) instanceof
										s.SchemaEnv && (d = d.schema),
									void 0 === d)
								)
									throw new a.default(u.opts.uriResolver, u.baseId, e);
							}
							let h = null == (e = null == d ? void 0 : d.properties) ? void 0 : e[f];
							if ("object" != typeof h)
								throw Error(
									`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${f}"`,
								);
							((i = i && (r || n(d))),
								(function (e, t) {
									if (e.const) l(e.const, t);
									else if (e.enum) for (let r of e.enum) l(r, t);
									else throw Error(`discriminator: "properties/${f}" must have "const" or "enum"`);
								})(h, t));
						}
						if (!i) throw Error(`discriminator: "${f}" must be required`);
						return t;
						function n({ required: e }) {
							return Array.isArray(e) && e.includes(f);
						}
						function l(e, r) {
							if ("string" != typeof e || e in t)
								throw Error(`discriminator: "${f}" values must be unique strings`);
							t[e] = r;
						}
					})();
					for (let r in (i.if(!1), n))
						(i.elseIf((0, t._)`${p} === ${r}`),
							i.assign(
								h,
								(function (r) {
									let s = i.name("valid"),
										a = e.subschema({ keyword: "oneOf", schemaProp: r }, s);
									return (e.mergeEvaluated(a, t.Name), s);
								})(n[r]),
							));
					(i.else(),
						e.error(!1, { discrError: r.DiscrError.Mapping, tag: p, tagName: f }),
						i.endIf());
				})(),
			() => e.error(!1, { discrError: r.DiscrError.Tag, tag: p, tagName: f }),
		),
			e.ok(h));
	},
});
/** @line 19 */
() =>
	(function () {
		let n = (function () {
			var e;
			let t = {},
				r = n(d),
				i = !0;
			for (let t = 0; t < c.length; t++) {
				let d = c[t];
				if ((null == d ? void 0 : d.$ref) && !(0, o.schemaHasRulesButRef)(d, u.self.RULES)) {
					let e = d.$ref;
					if (
						((d = s.resolveRef.call(u.self, u.schemaEnv.root, u.baseId, e)) instanceof
							s.SchemaEnv && (d = d.schema),
						void 0 === d)
					)
						throw new a.default(u.opts.uriResolver, u.baseId, e);
				}
				let h = null == (e = null == d ? void 0 : d.properties) ? void 0 : e[f];
				if ("object" != typeof h)
					throw Error(
						`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${f}"`,
					);
				((i = i && (r || n(d))),
					(function (e, t) {
						if (e.const) l(e.const, t);
						else if (e.enum) for (let r of e.enum) l(r, t);
						else throw Error(`discriminator: "properties/${f}" must have "const" or "enum"`);
					})(h, t));
			}
			if (!i) throw Error(`discriminator: "${f}" must be required`);
			return t;
			function n({ required: e }) {
				return Array.isArray(e) && e.includes(f);
			}
			function l(e, r) {
				if ("string" != typeof e || e in t)
					throw Error(`discriminator: "${f}" values must be unique strings`);
				t[e] = r;
			}
		})();
		for (let r in (i.if(!1), n))
			(i.elseIf((0, t._)`${p} === ${r}`),
				i.assign(
					h,
					(function (r) {
						let s = i.name("valid"),
							a = e.subschema({ keyword: "oneOf", schemaProp: r }, s);
						return (e.mergeEvaluated(a, t.Name), s);
					})(n[r]),
				));
		(i.else(), e.error(!1, { discrError: r.DiscrError.Mapping, tag: p, tagName: f }), i.endIf());
	})();
/** @line 19 */
(function () {
	var e;
	let t = {},
		r = n(d),
		i = !0;
	for (let t = 0; t < c.length; t++) {
		let d = c[t];
		if ((null == d ? void 0 : d.$ref) && !(0, o.schemaHasRulesButRef)(d, u.self.RULES)) {
			let e = d.$ref;
			if (
				((d = s.resolveRef.call(u.self, u.schemaEnv.root, u.baseId, e)) instanceof s.SchemaEnv &&
					(d = d.schema),
				void 0 === d)
			)
				throw new a.default(u.opts.uriResolver, u.baseId, e);
		}
		let h = null == (e = null == d ? void 0 : d.properties) ? void 0 : e[f];
		if ("object" != typeof h)
			throw Error(
				`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${f}"`,
			);
		((i = i && (r || n(d))),
			(function (e, t) {
				if (e.const) l(e.const, t);
				else if (e.enum) for (let r of e.enum) l(r, t);
				else throw Error(`discriminator: "properties/${f}" must have "const" or "enum"`);
			})(h, t));
	}
	if (!i) throw Error(`discriminator: "${f}" must be required`);
	return t;
	function n({ required: e }) {
		return Array.isArray(e) && e.includes(f);
	}
	function l(e, r) {
		if ("string" != typeof e || e in t)
			throw Error(`discriminator: "${f}" values must be unique strings`);
		t[e] = r;
	}
});
/** @line 36 */
(function validateMapping() {
	const mapping = getMapping();
	gen.if(false);
	for (const tagValue in mapping) {
		gen.elseIf((0, codegen_1._)`${tag} === ${tagValue}`);
		gen.assign(valid, applyTagSchema(mapping[tagValue]));
	}
	gen.else();
	cxt.error(false, { discrError: types_1.DiscrError.Mapping, tag, tagName });
	gen.endIf();
});
/** @line 36 */
(function u() {
	let p = y();
	e.if(!1);
	for (let h in p) (e.elseIf((0, Le._)`${l} === ${h}`), e.assign(c, d(p[h])));
	(e.else(), t.error(!1, { discrError: Zs.DiscrError.Mapping, tag: l, tagName: a }), e.endIf());
});
/** @line 36 */
(function () {
	let n = (function () {
		var e;
		let t = {},
			r = n(d),
			i = !0;
		for (let t = 0; t < c.length; t++) {
			let d = c[t];
			if ((null == d ? void 0 : d.$ref) && !(0, o.schemaHasRulesButRef)(d, u.self.RULES)) {
				let e = d.$ref;
				if (
					((d = s.resolveRef.call(u.self, u.schemaEnv.root, u.baseId, e)) instanceof s.SchemaEnv &&
						(d = d.schema),
					void 0 === d)
				)
					throw new a.default(u.opts.uriResolver, u.baseId, e);
			}
			let h = null == (e = null == d ? void 0 : d.properties) ? void 0 : e[f];
			if ("object" != typeof h)
				throw Error(
					`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${f}"`,
				);
			((i = i && (r || n(d))),
				(function (e, t) {
					if (e.const) l(e.const, t);
					else if (e.enum) for (let r of e.enum) l(r, t);
					else throw Error(`discriminator: "properties/${f}" must have "const" or "enum"`);
				})(h, t));
		}
		if (!i) throw Error(`discriminator: "${f}" must be required`);
		return t;
		function n({ required: e }) {
			return Array.isArray(e) && e.includes(f);
		}
		function l(e, r) {
			if ("string" != typeof e || e in t)
				throw Error(`discriminator: "${f}" values must be unique strings`);
			t[e] = r;
		}
	})();
	for (let r in (i.if(!1), n))
		(i.elseIf((0, t._)`${p} === ${r}`),
			i.assign(
				h,
				(function (r) {
					let s = i.name("valid"),
						a = e.subschema({ keyword: "oneOf", schemaProp: r }, s);
					return (e.mergeEvaluated(a, t.Name), s);
				})(n[r]),
			));
	(i.else(), e.error(!1, { discrError: r.DiscrError.Mapping, tag: p, tagName: f }), i.endIf());
});
/** @line 47 */
(function applyTagSchema(schemaProp) {
	const _valid = gen.name("valid");
	const schCxt = cxt.subschema({ keyword: "oneOf", schemaProp }, _valid);
	cxt.mergeEvaluated(schCxt, codegen_1.Name);
	return _valid;
});
/** @line 53 */
(function getMapping() {
	var _a;
	const oneOfMapping = {};
	const topRequired = hasRequired(parentSchema);
	let tagRequired = true;
	for (let i = 0; i < oneOf.length; i++) {
		let sch = oneOf[i];
		if (
			(sch === null || sch === void 0 ? void 0 : sch.$ref) &&
			!(0, util_1.schemaHasRulesButRef)(sch, it.self.RULES)
		) {
			const ref = sch.$ref;
			sch = compile_1.resolveRef.call(it.self, it.schemaEnv.root, it.baseId, ref);
			if (sch instanceof compile_1.SchemaEnv) sch = sch.schema;
			if (sch === void 0) throw new ref_error_1.default(it.opts.uriResolver, it.baseId, ref);
		}
		const propSch =
			(_a = sch === null || sch === void 0 ? void 0 : sch.properties) === null || _a === void 0
				? void 0
				: _a[tagName];
		if (typeof propSch != "object") {
			throw new Error(
				`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${tagName}"`,
			);
		}
		tagRequired = tagRequired && (topRequired || hasRequired(sch));
		addMappings(propSch, i);
	}
	if (!tagRequired) throw new Error(`discriminator: "${tagName}" must be required`);
	return oneOfMapping;
	function hasRequired({ required }) {
		return Array.isArray(required) && required.includes(tagName);
	}
	function addMappings(sch, i) {
		if (sch.const) {
			addMapping(sch.const, i);
		} else if (sch.enum) {
			for (const tagValue of sch.enum) {
				addMapping(tagValue, i);
			}
		} else {
			throw new Error(`discriminator: "properties/${tagName}" must have "const" or "enum"`);
		}
	}
	function addMapping(tagValue, i) {
		if (typeof tagValue != "string" || tagValue in oneOfMapping) {
			throw new Error(`discriminator: "${tagName}" values must be unique strings`);
		}
		oneOfMapping[tagValue] = i;
	}
});
/** @line 53 */
(function y() {
	var p;
	let h = {},
		f = g(n),
		m = !0;
	for (let j = 0; j < i.length; j++) {
		let E = i[j];
		if (E?.$ref && !(0, Vf.schemaHasRulesButRef)(E, o.self.RULES)) {
			let ue = E.$ref;
			if (
				((E = Ki.resolveRef.call(o.self, o.schemaEnv.root, o.baseId, ue)),
				E instanceof Ki.SchemaEnv && (E = E.schema),
				E === void 0)
			)
				throw new Ff.default(o.opts.uriResolver, o.baseId, ue);
		}
		let oe = (p = E?.properties) === null || p === void 0 ? void 0 : p[a];
		if (typeof oe != "object")
			throw new Error(
				`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${a}"`,
			);
		((m = m && (f || g(E))), b(oe, j));
	}
	if (!m) throw new Error(`discriminator: "${a}" must be required`);
	return h;
	function g({ required: j }) {
		return Array.isArray(j) && j.includes(a);
	}
	function b(j, E) {
		if (j.const) w(j.const, E);
		else if (j.enum) for (let oe of j.enum) w(oe, E);
		else throw new Error(`discriminator: "properties/${a}" must have "const" or "enum"`);
	}
	function w(j, E) {
		if (typeof j != "string" || j in h)
			throw new Error(`discriminator: "${a}" values must be unique strings`);
		h[j] = E;
	}
});
/** @line 53 */
(function (e, t) {
	if (e.const) l(e.const, t);
	else if (e.enum) for (let r of e.enum) l(r, t);
	else throw Error(`discriminator: "properties/${f}" must have "const" or "enum"`);
});
/** @line 81 */
(function addMappings(sch, i) {
	if (sch.const) {
		addMapping(sch.const, i);
	} else if (sch.enum) {
		for (const tagValue of sch.enum) {
			addMapping(tagValue, i);
		}
	} else {
		throw new Error(`discriminator: "properties/${tagName}" must have "const" or "enum"`);
	}
});
/** @line 81 */
(function b(j, E) {
	if (j.const) w(j.const, E);
	else if (j.enum) for (let oe of j.enum) w(oe, E);
	else throw new Error(`discriminator: "properties/${a}" must have "const" or "enum"`);
});
/** @line 94 */
(function addMapping(tagValue, i) {
	if (typeof tagValue != "string" || tagValue in oneOfMapping) {
		throw new Error(`discriminator: "${tagName}" values must be unique strings`);
	}
	oneOfMapping[tagValue] = i;
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/format/format.js
 * @license MIT
 */
/** @line 14 */
({
	method(cxt, ruleType) {
		const { gen, data, $data, schema, schemaCode, it } = cxt;
		const { opts, errSchemaPath, schemaEnv, self } = it;
		if (!opts.validateFormats) return;
		if ($data) validate$DataFormat();
		else validateFormat();
		function validate$DataFormat() {
			const fmts = gen.scopeValue("formats", {
				ref: self.formats,
				code: opts.code.formats,
			});
			const fDef = gen.const("fDef", (0, codegen_1._)`${fmts}[${schemaCode}]`);
			const fType = gen.let("fType");
			const format = gen.let("format");
			gen.if(
				(0, codegen_1._)`typeof ${fDef} == "object" && !(${fDef} instanceof RegExp)`,
				() =>
					gen
						.assign(fType, (0, codegen_1._)`${fDef}.type || "string"`)
						.assign(format, (0, codegen_1._)`${fDef}.validate`),
				() => gen.assign(fType, (0, codegen_1._)`"string"`).assign(format, fDef),
			);
			cxt.fail$data((0, codegen_1.or)(unknownFmt(), invalidFmt()));
			function unknownFmt() {
				if (opts.strictSchema === false) return codegen_1.nil;
				return (0, codegen_1._)`${schemaCode} && !${format}`;
			}
			function invalidFmt() {
				const callFormat = schemaEnv.$async
					? (0, codegen_1._)`(${fDef}.async ? await ${format}(${data}) : ${format}(${data}))`
					: (0, codegen_1._)`${format}(${data})`;
				const validData = (0,
				codegen_1._)`(typeof ${format} == "function" ? ${callFormat} : ${format}.test(${data}))`;
				return (0,
				codegen_1._)`${format} && ${format} !== true && ${fType} === ${ruleType} && !${validData}`;
			}
		}
		function validateFormat() {
			const formatDef = self.formats[schema];
			if (!formatDef) {
				unknownFormat();
				return;
			}
			if (formatDef === true) return;
			const [fmtType, format, fmtRef] = getFormat(formatDef);
			if (fmtType === ruleType) cxt.pass(validCondition());
			function unknownFormat() {
				if (opts.strictSchema === false) {
					self.logger.warn(unknownMsg());
					return;
				}
				throw new Error(unknownMsg());
				function unknownMsg() {
					return `unknown format "${schema}" ignored in schema at path "${errSchemaPath}"`;
				}
			}
			function getFormat(fmtDef) {
				const code =
					fmtDef instanceof RegExp
						? (0, codegen_1.regexpCode)(fmtDef)
						: opts.code.formats
							? (0, codegen_1._)`${opts.code.formats}${(0, codegen_1.getProperty)(schema)}`
							: void 0;
				const fmt = gen.scopeValue("formats", { key: schema, ref: fmtDef, code });
				if (typeof fmtDef == "object" && !(fmtDef instanceof RegExp)) {
					return [fmtDef.type || "string", fmtDef.validate, (0, codegen_1._)`${fmt}.validate`];
				}
				return ["string", fmtDef, fmt];
			}
			function validCondition() {
				if (typeof formatDef == "object" && !(formatDef instanceof RegExp) && formatDef.async) {
					if (!schemaEnv.$async) throw new Error("async format in sync schema");
					return (0, codegen_1._)`await ${fmtRef}(${data})`;
				}
				return typeof format == "function"
					? (0, codegen_1._)`${fmtRef}(${data})`
					: (0, codegen_1._)`${fmtRef}.test(${data})`;
			}
		}
	},
});
/** @line 14 */
({
	method(t, e) {
		let { gen: r, data: s, $data: n, schema: o, schemaCode: i, it: a } = t,
			{ opts: c, errSchemaPath: l, schemaEnv: u, self: d } = a;
		if (!c.validateFormats) return;
		n ? y() : p();
		function y() {
			let h = r.scopeValue("formats", { ref: d.formats, code: c.code.formats }),
				f = r.const("fDef", (0, M._)`${h}[${i}]`),
				m = r.let("fType"),
				g = r.let("format");
			(r.if(
				(0, M._)`typeof ${f} == "object" && !(${f} instanceof RegExp)`,
				() => r.assign(m, (0, M._)`${f}.type || "string"`).assign(g, (0, M._)`${f}.validate`),
				() => r.assign(m, (0, M._)`"string"`).assign(g, f),
			),
				t.fail$data((0, M.or)(b(), w())));
			function b() {
				return c.strictSchema === !1 ? M.nil : (0, M._)`${i} && !${g}`;
			}
			function w() {
				let j = u.$async
						? (0, M._)`(${f}.async ? await ${g}(${s}) : ${g}(${s}))`
						: (0, M._)`${g}(${s})`,
					E = (0, M._)`(typeof ${g} == "function" ? ${j} : ${g}.test(${s}))`;
				return (0, M._)`${g} && ${g} !== true && ${m} === ${e} && !${E}`;
			}
		}
		function p() {
			let h = d.formats[o];
			if (!h) {
				b();
				return;
			}
			if (h === !0) return;
			let [f, m, g] = w(h);
			f === e && t.pass(j());
			function b() {
				if (c.strictSchema === !1) {
					d.logger.warn(E());
					return;
				}
				throw new Error(E());
				function E() {
					return `unknown format "${o}" ignored in schema at path "${l}"`;
				}
			}
			function w(E) {
				let oe =
						E instanceof RegExp
							? (0, M.regexpCode)(E)
							: c.code.formats
								? (0, M._)`${c.code.formats}${(0, M.getProperty)(o)}`
								: void 0,
					ue = r.scopeValue("formats", { key: o, ref: E, code: oe });
				return typeof E == "object" && !(E instanceof RegExp)
					? [E.type || "string", E.validate, (0, M._)`${ue}.validate`]
					: ["string", E, ue];
			}
			function j() {
				if (typeof h == "object" && !(h instanceof RegExp) && h.async) {
					if (!u.$async) throw new Error("async format in sync schema");
					return (0, M._)`await ${g}(${s})`;
				}
				return typeof m == "function" ? (0, M._)`${g}(${s})` : (0, M._)`${g}.test(${s})`;
			}
		}
	},
});
/** @line 14 */
({
	method(e, r) {
		let s,
			a,
			o,
			i,
			n,
			l,
			{ gen: d, data: u, $data: c, schema: f, schemaCode: h, it: p } = e,
			{ opts: m, errSchemaPath: y, schemaEnv: v, self: g } = p;
		m.validateFormats &&
			(c
				? ((s = d.scopeValue("formats", { ref: g.formats, code: m.code.formats })),
					(a = d.const("fDef", (0, t._)`${s}[${h}]`)),
					(o = d.let("fType")),
					(i = d.let("format")),
					d.if(
						(0, t._)`typeof ${a} == "object" && !(${a} instanceof RegExp)`,
						() => d.assign(o, (0, t._)`${a}.type || "string"`).assign(i, (0, t._)`${a}.validate`),
						() => d.assign(o, (0, t._)`"string"`).assign(i, a),
					),
					e.fail$data(
						(0, t.or)(
							!1 === m.strictSchema ? t.nil : (0, t._)`${h} && !${i}`,
							((n = v.$async
								? (0, t._)`(${a}.async ? await ${i}(${u}) : ${i}(${u}))`
								: (0, t._)`${i}(${u})`),
							(l = (0, t._)`(typeof ${i} == "function" ? ${n} : ${i}.test(${u}))`),
							(0, t._)`${i} && ${i} !== true && ${o} === ${r} && !${l}`),
						),
					))
				: (function () {
						var s;
						let a,
							o,
							i = g.formats[f];
						if (!i) {
							if (!1 === m.strictSchema) return g.logger.warn(n());
							throw Error(n());
							function n() {
								return `unknown format "${f}" ignored in schema at path "${y}"`;
							}
						}
						if (!0 === i) return;
						let [l, c, h] =
							((a =
								(s = i) instanceof RegExp
									? (0, t.regexpCode)(s)
									: m.code.formats
										? (0, t._)`${m.code.formats}${(0, t.getProperty)(f)}`
										: void 0),
							(o = d.scopeValue("formats", { key: f, ref: s, code: a })),
							"object" != typeof s || s instanceof RegExp
								? ["string", s, o]
								: [s.type || "string", s.validate, (0, t._)`${o}.validate`]);
						l === r &&
							e.pass(
								(function () {
									if ("object" == typeof i && !(i instanceof RegExp) && i.async) {
										if (!v.$async) throw Error("async format in sync schema");
										return (0, t._)`await ${h}(${u})`;
									}
									return "function" == typeof c ? (0, t._)`${h}(${u})` : (0, t._)`${h}.test(${u})`;
								})(),
							);
					})());
	},
});
/** @line 14 */
(function () {
	var s;
	let a,
		o,
		i = g.formats[f];
	if (!i) {
		if (!1 === m.strictSchema) return g.logger.warn(n());
		throw Error(n());
		function n() {
			return `unknown format "${f}" ignored in schema at path "${y}"`;
		}
	}
	if (!0 === i) return;
	let [l, c, h] =
		((a =
			(s = i) instanceof RegExp
				? (0, t.regexpCode)(s)
				: m.code.formats
					? (0, t._)`${m.code.formats}${(0, t.getProperty)(f)}`
					: void 0),
		(o = d.scopeValue("formats", { key: f, ref: s, code: a })),
		"object" != typeof s || s instanceof RegExp
			? ["string", s, o]
			: [s.type || "string", s.validate, (0, t._)`${o}.validate`]);
	l === r &&
		e.pass(
			(function () {
				if ("object" == typeof i && !(i instanceof RegExp) && i.async) {
					if (!v.$async) throw Error("async format in sync schema");
					return (0, t._)`await ${h}(${u})`;
				}
				return "function" == typeof c ? (0, t._)`${h}(${u})` : (0, t._)`${h}.test(${u})`;
			})(),
		);
});
/** @line 23 */
(function validate$DataFormat() {
	const fmts = gen.scopeValue("formats", {
		ref: self.formats,
		code: opts.code.formats,
	});
	const fDef = gen.const("fDef", (0, codegen_1._)`${fmts}[${schemaCode}]`);
	const fType = gen.let("fType");
	const format = gen.let("format");
	gen.if(
		(0, codegen_1._)`typeof ${fDef} == "object" && !(${fDef} instanceof RegExp)`,
		() =>
			gen
				.assign(fType, (0, codegen_1._)`${fDef}.type || "string"`)
				.assign(format, (0, codegen_1._)`${fDef}.validate`),
		() => gen.assign(fType, (0, codegen_1._)`"string"`).assign(format, fDef),
	);
	cxt.fail$data((0, codegen_1.or)(unknownFmt(), invalidFmt()));
	function unknownFmt() {
		if (opts.strictSchema === false) return codegen_1.nil;
		return (0, codegen_1._)`${schemaCode} && !${format}`;
	}
	function invalidFmt() {
		const callFormat = schemaEnv.$async
			? (0, codegen_1._)`(${fDef}.async ? await ${format}(${data}) : ${format}(${data}))`
			: (0, codegen_1._)`${format}(${data})`;
		const validData = (0,
		codegen_1._)`(typeof ${format} == "function" ? ${callFormat} : ${format}.test(${data}))`;
		return (0,
		codegen_1._)`${format} && ${format} !== true && ${fType} === ${ruleType} && !${validData}`;
	}
});
/** @line 23 */
(function y() {
	let h = r.scopeValue("formats", { ref: d.formats, code: c.code.formats }),
		f = r.const("fDef", (0, M._)`${h}[${i}]`),
		m = r.let("fType"),
		g = r.let("format");
	(r.if(
		(0, M._)`typeof ${f} == "object" && !(${f} instanceof RegExp)`,
		() => r.assign(m, (0, M._)`${f}.type || "string"`).assign(g, (0, M._)`${f}.validate`),
		() => r.assign(m, (0, M._)`"string"`).assign(g, f),
	),
		t.fail$data((0, M.or)(b(), w())));
	function b() {
		return c.strictSchema === !1 ? M.nil : (0, M._)`${i} && !${g}`;
	}
	function w() {
		let j = u.$async
				? (0, M._)`(${f}.async ? await ${g}(${s}) : ${g}(${s}))`
				: (0, M._)`${g}(${s})`,
			E = (0, M._)`(typeof ${g} == "function" ? ${j} : ${g}.test(${s}))`;
		return (0, M._)`${g} && ${g} !== true && ${m} === ${e} && !${E}`;
	}
});
/** @line 32 */
() =>
	gen
		.assign(fType, (0, codegen_1._)`${fDef}.type || "string"`)
		.assign(format, (0, codegen_1._)`${fDef}.validate`);
/** @line 39 */
(function invalidFmt() {
	const callFormat = schemaEnv.$async
		? (0, codegen_1._)`(${fDef}.async ? await ${format}(${data}) : ${format}(${data}))`
		: (0, codegen_1._)`${format}(${data})`;
	const validData = (0,
	codegen_1._)`(typeof ${format} == "function" ? ${callFormat} : ${format}.test(${data}))`;
	return (0,
	codegen_1._)`${format} && ${format} !== true && ${fType} === ${ruleType} && !${validData}`;
});
/** @line 39 */
(function w() {
	let j = u.$async ? (0, M._)`(${f}.async ? await ${g}(${s}) : ${g}(${s}))` : (0, M._)`${g}(${s})`,
		E = (0, M._)`(typeof ${g} == "function" ? ${j} : ${g}.test(${s}))`;
	return (0, M._)`${g} && ${g} !== true && ${m} === ${e} && !${E}`;
});
/** @line 47 */
(function validateFormat() {
	const formatDef = self.formats[schema];
	if (!formatDef) {
		unknownFormat();
		return;
	}
	if (formatDef === true) return;
	const [fmtType, format, fmtRef] = getFormat(formatDef);
	if (fmtType === ruleType) cxt.pass(validCondition());
	function unknownFormat() {
		if (opts.strictSchema === false) {
			self.logger.warn(unknownMsg());
			return;
		}
		throw new Error(unknownMsg());
		function unknownMsg() {
			return `unknown format "${schema}" ignored in schema at path "${errSchemaPath}"`;
		}
	}
	function getFormat(fmtDef) {
		const code =
			fmtDef instanceof RegExp
				? (0, codegen_1.regexpCode)(fmtDef)
				: opts.code.formats
					? (0, codegen_1._)`${opts.code.formats}${(0, codegen_1.getProperty)(schema)}`
					: void 0;
		const fmt = gen.scopeValue("formats", { key: schema, ref: fmtDef, code });
		if (typeof fmtDef == "object" && !(fmtDef instanceof RegExp)) {
			return [fmtDef.type || "string", fmtDef.validate, (0, codegen_1._)`${fmt}.validate`];
		}
		return ["string", fmtDef, fmt];
	}
	function validCondition() {
		if (typeof formatDef == "object" && !(formatDef instanceof RegExp) && formatDef.async) {
			if (!schemaEnv.$async) throw new Error("async format in sync schema");
			return (0, codegen_1._)`await ${fmtRef}(${data})`;
		}
		return typeof format == "function"
			? (0, codegen_1._)`${fmtRef}(${data})`
			: (0, codegen_1._)`${fmtRef}.test(${data})`;
	}
});
/** @line 47 */
(function p() {
	let h = d.formats[o];
	if (!h) {
		b();
		return;
	}
	if (h === !0) return;
	let [f, m, g] = w(h);
	f === e && t.pass(j());
	function b() {
		if (c.strictSchema === !1) {
			d.logger.warn(E());
			return;
		}
		throw new Error(E());
		function E() {
			return `unknown format "${o}" ignored in schema at path "${l}"`;
		}
	}
	function w(E) {
		let oe =
				E instanceof RegExp
					? (0, M.regexpCode)(E)
					: c.code.formats
						? (0, M._)`${c.code.formats}${(0, M.getProperty)(o)}`
						: void 0,
			ue = r.scopeValue("formats", { key: o, ref: E, code: oe });
		return typeof E == "object" && !(E instanceof RegExp)
			? [E.type || "string", E.validate, (0, M._)`${ue}.validate`]
			: ["string", E, ue];
	}
	function j() {
		if (typeof h == "object" && !(h instanceof RegExp) && h.async) {
			if (!u.$async) throw new Error("async format in sync schema");
			return (0, M._)`await ${g}(${s})`;
		}
		return typeof m == "function" ? (0, M._)`${g}(${s})` : (0, M._)`${g}.test(${s})`;
	}
});
/** @line 47 */
(function () {
	if ("object" == typeof i && !(i instanceof RegExp) && i.async) {
		if (!v.$async) throw Error("async format in sync schema");
		return (0, t._)`await ${h}(${u})`;
	}
	return "function" == typeof c ? (0, t._)`${h}(${u})` : (0, t._)`${h}.test(${u})`;
});
/** @line 58 */
(function unknownFormat() {
	if (opts.strictSchema === false) {
		self.logger.warn(unknownMsg());
		return;
	}
	throw new Error(unknownMsg());
	function unknownMsg() {
		return `unknown format "${schema}" ignored in schema at path "${errSchemaPath}"`;
	}
});
/** @line 58 */
(function b() {
	if (c.strictSchema === !1) {
		d.logger.warn(E());
		return;
	}
	throw new Error(E());
	function E() {
		return `unknown format "${o}" ignored in schema at path "${l}"`;
	}
});
/** @line 68 */
(function getFormat(fmtDef) {
	const code =
		fmtDef instanceof RegExp
			? (0, codegen_1.regexpCode)(fmtDef)
			: opts.code.formats
				? (0, codegen_1._)`${opts.code.formats}${(0, codegen_1.getProperty)(schema)}`
				: void 0;
	const fmt = gen.scopeValue("formats", { key: schema, ref: fmtDef, code });
	if (typeof fmtDef == "object" && !(fmtDef instanceof RegExp)) {
		return [fmtDef.type || "string", fmtDef.validate, (0, codegen_1._)`${fmt}.validate`];
	}
	return ["string", fmtDef, fmt];
});
/** @line 68 */
(function w(E) {
	let oe =
			E instanceof RegExp
				? (0, M.regexpCode)(E)
				: c.code.formats
					? (0, M._)`${c.code.formats}${(0, M.getProperty)(o)}`
					: void 0,
		ue = r.scopeValue("formats", { key: o, ref: E, code: oe });
	return typeof E == "object" && !(E instanceof RegExp)
		? [E.type || "string", E.validate, (0, M._)`${ue}.validate`]
		: ["string", E, ue];
});
/** @line 80 */
(function validCondition() {
	if (typeof formatDef == "object" && !(formatDef instanceof RegExp) && formatDef.async) {
		if (!schemaEnv.$async) throw new Error("async format in sync schema");
		return (0, codegen_1._)`await ${fmtRef}(${data})`;
	}
	return typeof format == "function"
		? (0, codegen_1._)`${fmtRef}(${data})`
		: (0, codegen_1._)`${fmtRef}.test(${data})`;
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/validation/const.js
 * @license MIT
 */
/** @line 14 */
({
	method(cxt) {
		const { gen, data, $data, schemaCode, schema } = cxt;
		if ($data || (schema && typeof schema == "object")) {
			cxt.fail$data(
				(0, codegen_1._)`!${(0, util_1.useFunc)(gen, equal_1.default)}(${data}, ${schemaCode})`,
			);
		} else {
			cxt.fail((0, codegen_1._)`${schema} !== ${data}`);
		}
	},
});
/** @line 14 */
({
	method(t) {
		let { gen: e, data: r, $data: s, schemaCode: n, schema: o } = t;
		s || (o && typeof o == "object")
			? t.fail$data((0, Ss._)`!${(0, ud.useFunc)(e, ld.default)}(${r}, ${n})`)
			: t.fail((0, Ss._)`${o} !== ${r}`);
	},
});
/** @line 14 */
({
	method(e) {
		let { gen: a, data: o, $data: i, schemaCode: n, schema: l } = e;
		i || (l && "object" == typeof l)
			? e.fail$data((0, t._)`!${(0, r.useFunc)(a, s.default)}(${o}, ${n})`)
			: e.fail((0, t._)`${l} !== ${o}`);
	},
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/validation/enum.js
 * @license MIT
 */
/** @line 15 */
({
	method(cxt) {
		const { gen, data, $data, schema, schemaCode, it } = cxt;
		if (!$data && schema.length === 0) throw new Error("enum must have non-empty array");
		const useLoop = schema.length >= it.opts.loopEnum;
		let eql;
		const getEql = () =>
			eql !== null && eql !== void 0 ? eql : (eql = (0, util_1.useFunc)(gen, equal_1.default));
		let valid;
		if (useLoop || $data) {
			valid = gen.let("valid");
			cxt.block$data(valid, loopEnum);
		} else {
			if (!Array.isArray(schema)) throw new Error("ajv implementation error");
			const vSchema = gen.const("vSchema", schemaCode);
			valid = (0, codegen_1.or)(...schema.map((_x, i) => equalCode(vSchema, i)));
		}
		cxt.pass(valid);
		function loopEnum() {
			gen.assign(valid, false);
			gen.forOf("v", schemaCode, (v) =>
				gen.if((0, codegen_1._)`${getEql()}(${data}, ${v})`, () => gen.assign(valid, true).break()),
			);
		}
		function equalCode(vSchema, i) {
			const sch = schema[i];
			return typeof sch === "object" && sch !== null
				? (0, codegen_1._)`${getEql()}(${data}, ${vSchema}[${i}])`
				: (0, codegen_1._)`${data} === ${sch}`;
		}
	},
});
/** @line 15 */
({
	method(t) {
		let { gen: e, data: r, $data: s, schema: n, schemaCode: o, it: i } = t;
		if (!s && n.length === 0) throw new Error("enum must have non-empty array");
		let a = n.length >= i.opts.loopEnum,
			c,
			l = () => c ?? (c = (0, hd.useFunc)(e, md.default)),
			u;
		if (a || s) ((u = e.let("valid")), t.block$data(u, d));
		else {
			if (!Array.isArray(n)) throw new Error("ajv implementation error");
			let p = e.const("vSchema", o);
			u = (0, vt.or)(...n.map((h, f) => y(p, f)));
		}
		t.pass(u);
		function d() {
			(e.assign(u, !1),
				e.forOf("v", o, (p) => e.if((0, vt._)`${l()}(${r}, ${p})`, () => e.assign(u, !0).break())));
		}
		function y(p, h) {
			let f = n[h];
			return typeof f == "object" && f !== null
				? (0, vt._)`${l()}(${r}, ${p}[${h}])`
				: (0, vt._)`${r} === ${f}`;
		}
	},
});
/** @line 15 */
({
	method(e) {
		let a,
			o,
			{ gen: i, data: n, $data: l, schema: d, schemaCode: u, it: c } = e;
		if (!l && 0 === d.length) throw Error("enum must have non-empty array");
		let f = d.length >= c.opts.loopEnum,
			h = () => (null != a ? a : (a = (0, r.useFunc)(i, s.default)));
		if (f || l)
			((o = i.let("valid")),
				e.block$data(o, function () {
					(i.assign(o, !1),
						i.forOf("v", u, (e) =>
							i.if((0, t._)`${h()}(${n}, ${e})`, () => i.assign(o, !0).break()),
						));
				}));
		else {
			if (!Array.isArray(d)) throw Error("ajv implementation error");
			let e = i.const("vSchema", u);
			o = (0, t.or)(
				...d.map((r, s) => {
					var a, o;
					let i;
					return (
						(a = e),
						"object" == typeof (i = d[(o = s)]) && null !== i
							? (0, t._)`${h()}(${n}, ${a}[${o}])`
							: (0, t._)`${n} === ${i}`
					);
				}),
			);
		}
		e.pass(o);
	},
});
/** @line 15 */
(r, s) => {
	var a, o;
	let i;
	return (
		(a = e),
		"object" == typeof (i = d[(o = s)]) && null !== i
			? (0, t._)`${h()}(${n}, ${a}[${o}])`
			: (0, t._)`${n} === ${i}`
	);
};
/** @line 35 */
(function loopEnum() {
	gen.assign(valid, false);
	gen.forOf("v", schemaCode, (v) =>
		gen.if((0, codegen_1._)`${getEql()}(${data}, ${v})`, () => gen.assign(valid, true).break()),
	);
});
/** @line 35 */
(function d() {
	(e.assign(u, !1),
		e.forOf("v", o, (p) => e.if((0, vt._)`${l()}(${r}, ${p})`, () => e.assign(u, !0).break())));
});
/** @line 37 */
(v) => gen.if((0, codegen_1._)`${getEql()}(${data}, ${v})`, () => gen.assign(valid, true).break());
/** @line 37 */
(p) => e.if((0, vt._)`${l()}(${r}, ${p})`, () => e.assign(u, !0).break());
/** @line 39 */
(function equalCode(vSchema, i) {
	const sch = schema[i];
	return typeof sch === "object" && sch !== null
		? (0, codegen_1._)`${getEql()}(${data}, ${vSchema}[${i}])`
		: (0, codegen_1._)`${data} === ${sch}`;
});
/** @line 39 */
(function y(p, h) {
	let f = n[h];
	return typeof f == "object" && f !== null
		? (0, vt._)`${l()}(${r}, ${p}[${h}])`
		: (0, vt._)`${r} === ${f}`;
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/validation/limitItems.js
 * @license MIT
 */
/** @line 17 */
({
	method(cxt) {
		const { keyword, data, schemaCode } = cxt;
		const op = keyword === "maxItems" ? codegen_1.operators.GT : codegen_1.operators.LT;
		cxt.fail$data((0, codegen_1._)`${data}.length ${op} ${schemaCode}`);
	},
});
/** @line 17 */
({
	method(t) {
		let { keyword: e, data: r, schemaCode: s } = t,
			n = e === "maxItems" ? $t.operators.GT : $t.operators.LT;
		t.fail$data((0, $t._)`${r}.length ${n} ${s}`);
	},
});
/** @line 17 */
({
	method(e) {
		let { keyword: r, data: s, schemaCode: a } = e,
			o = "maxItems" === r ? t.operators.GT : t.operators.LT;
		e.fail$data((0, t._)`${s}.length ${o} ${a}`);
	},
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/validation/limitLength.js
 * @license MIT
 */
/** @line 19 */
({
	method(cxt) {
		const { keyword, data, schemaCode, it } = cxt;
		const op = keyword === "maxLength" ? codegen_1.operators.GT : codegen_1.operators.LT;
		const len =
			it.opts.unicode === false
				? (0, codegen_1._)`${data}.length`
				: (0, codegen_1._)`${(0, util_1.useFunc)(cxt.gen, ucs2length_1.default)}(${data})`;
		cxt.fail$data((0, codegen_1._)`${len} ${op} ${schemaCode}`);
	},
});
/** @line 19 */
({
	method(t) {
		let { keyword: e, data: r, schemaCode: s, it: n } = t,
			o = e === "maxLength" ? Re.operators.GT : Re.operators.LT,
			i =
				n.opts.unicode === !1
					? (0, Re._)`${r}.length`
					: (0, Re._)`${(0, Hl.useFunc)(t.gen, Ll.default)}(${r})`;
		t.fail$data((0, Re._)`${i} ${o} ${s}`);
	},
});
/** @line 19 */
({
	method(e) {
		let { keyword: a, data: o, schemaCode: i, it: n } = e,
			l = "maxLength" === a ? t.operators.GT : t.operators.LT,
			d =
				!1 === n.opts.unicode
					? (0, t._)`${o}.length`
					: (0, t._)`${(0, r.useFunc)(e.gen, s.default)}(${o})`;
		e.fail$data((0, t._)`${d} ${l} ${i}`);
	},
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/validation/limitNumber.js
 * @license MIT
 */
/** @line 21 */
({
	method(cxt) {
		const { keyword, data, schemaCode } = cxt;
		cxt.fail$data((0, codegen_1._)`${data} ${KWDs[keyword].fail} ${schemaCode} || isNaN(${data})`);
	},
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/validation/limitProperties.js
 * @license MIT
 */
/** @line 17 */
({
	method(cxt) {
		const { keyword, data, schemaCode } = cxt;
		const op = keyword === "maxProperties" ? codegen_1.operators.GT : codegen_1.operators.LT;
		cxt.fail$data((0, codegen_1._)`Object.keys(${data}).length ${op} ${schemaCode}`);
	},
});
/** @line 17 */
({
	method(t) {
		let { keyword: e, data: r, schemaCode: s } = t,
			n = e === "maxProperties" ? yt.operators.GT : yt.operators.LT;
		t.fail$data((0, yt._)`Object.keys(${r}).length ${n} ${s}`);
	},
});
/** @line 17 */
({
	method(e) {
		let { keyword: r, data: s, schemaCode: a } = e,
			o = "maxProperties" === r ? t.operators.GT : t.operators.LT;
		e.fail$data((0, t._)`Object.keys(${s}).length ${o} ${a}`);
	},
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/validation/multipleOf.js
 * @license MIT
 */
/** @line 14 */
({
	method(cxt) {
		const { gen, data, schemaCode, it } = cxt;
		const prec = it.opts.multipleOfPrecision;
		const res = gen.let("res");
		const invalid = prec
			? (0, codegen_1._)`Math.abs(Math.round(${res}) - ${res}) > 1e-${prec}`
			: (0, codegen_1._)`${res} !== parseInt(${res})`;
		cxt.fail$data(
			(0, codegen_1._)`(${schemaCode} === 0 || (${res} = ${data}/${schemaCode}, ${invalid}))`,
		);
	},
});
/** @line 14 */
({
	method(t) {
		let { gen: e, data: r, schemaCode: s, it: n } = t,
			o = n.opts.multipleOfPrecision,
			i = e.let("res"),
			a = o
				? (0, pt._)`Math.abs(Math.round(${i}) - ${i}) > 1e-${o}`
				: (0, pt._)`${i} !== parseInt(${i})`;
		t.fail$data((0, pt._)`(${s} === 0 || (${i} = ${r}/${s}, ${a}))`);
	},
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/validation/pattern.js
 * @license MIT
 */
/** @line 16 */
({
	method(cxt) {
		const { gen, data, $data, schema, schemaCode, it } = cxt;
		const u = it.opts.unicodeRegExp ? "u" : "";
		if ($data) {
			const { regExp } = it.opts.code;
			const regExpCode =
				regExp.code === "new RegExp"
					? (0, codegen_1._)`new RegExp`
					: (0, util_1.useFunc)(gen, regExp);
			const valid = gen.let("valid");
			gen.try(
				() => gen.assign(valid, (0, codegen_1._)`${regExpCode}(${schemaCode}, ${u}).test(${data})`),
				() => gen.assign(valid, false),
			);
			cxt.fail$data((0, codegen_1._)`!${valid}`);
		} else {
			const regExp = (0, code_1.usePattern)(cxt, schema);
			cxt.fail$data((0, codegen_1._)`!${regExp}.test(${data})`);
		}
	},
});
/** @line 16 */
({
	method(t) {
		let { gen: e, data: r, $data: s, schema: n, schemaCode: o, it: i } = t,
			a = i.opts.unicodeRegExp ? "u" : "";
		if (s) {
			let { regExp: c } = i.opts.code,
				l = c.code === "new RegExp" ? (0, Ke._)`new RegExp` : (0, Wl.useFunc)(e, c),
				u = e.let("valid");
			(e.try(
				() => e.assign(u, (0, Ke._)`${l}(${o}, ${a}).test(${r})`),
				() => e.assign(u, !1),
			),
				t.fail$data((0, Ke._)`!${u}`));
		} else {
			let c = (0, Bl.usePattern)(t, n);
			t.fail$data((0, Ke._)`!${c}.test(${r})`);
		}
	},
});
/** @line 16 */
({
	method(e) {
		let { gen: a, data: o, $data: i, schema: n, schemaCode: l, it: d } = e,
			u = d.opts.unicodeRegExp ? "u" : "";
		if (i) {
			let { regExp: t } = d.opts.code,
				i = "new RegExp" === t.code ? (0, s._)`new RegExp` : (0, r.useFunc)(a, t),
				n = a.let("valid");
			(a.try(
				() => a.assign(n, (0, s._)`${i}(${l}, ${u}).test(${o})`),
				() => a.assign(n, !1),
			),
				e.fail$data((0, s._)`!${n}`));
		} else {
			let r = (0, t.usePattern)(e, n);
			e.fail$data((0, s._)`!${r}.test(${o})`);
		}
	},
});
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/validation/required.js
 * @license MIT
 */
/** @line 16 */
({
	method(cxt) {
		const { gen, schema, schemaCode, data, $data, it } = cxt;
		const { opts } = it;
		if (!$data && schema.length === 0) return;
		const useLoop = schema.length >= opts.loopRequired;
		if (it.allErrors) allErrorsMode();
		else exitOnErrorMode();
		if (opts.strictRequired) {
			const props = cxt.parentSchema.properties;
			const { definedProperties } = cxt.it;
			for (const requiredKey of schema) {
				if (
					(props === null || props === void 0 ? void 0 : props[requiredKey]) === void 0 &&
					!definedProperties.has(requiredKey)
				) {
					const schemaPath = it.schemaEnv.baseId + it.errSchemaPath;
					const msg = `required property "${requiredKey}" is not defined at "${schemaPath}" (strictRequired)`;
					(0, util_1.checkStrictMode)(it, msg, it.opts.strictRequired);
				}
			}
		}
		function allErrorsMode() {
			if (useLoop || $data) {
				cxt.block$data(codegen_1.nil, loopAllRequired);
			} else {
				for (const prop of schema) {
					(0, code_1.checkReportMissingProp)(cxt, prop);
				}
			}
		}
		function exitOnErrorMode() {
			const missing = gen.let("missing");
			if (useLoop || $data) {
				const valid = gen.let("valid", true);
				cxt.block$data(valid, () => loopUntilMissing(missing, valid));
				cxt.ok(valid);
			} else {
				gen.if((0, code_1.checkMissingProp)(cxt, schema, missing));
				(0, code_1.reportMissingProp)(cxt, missing);
				gen.else();
			}
		}
		function loopAllRequired() {
			gen.forOf("prop", schemaCode, (prop) => {
				cxt.setParams({ missingProperty: prop });
				gen.if((0, code_1.noPropertyInData)(gen, data, prop, opts.ownProperties), () =>
					cxt.error(),
				);
			});
		}
		function loopUntilMissing(missing, valid) {
			cxt.setParams({ missingProperty: missing });
			gen.forOf(
				missing,
				schemaCode,
				() => {
					gen.assign(valid, (0, code_1.propertyInData)(gen, data, missing, opts.ownProperties));
					gen.if((0, codegen_1.not)(valid), () => {
						cxt.error();
						gen.break();
					});
				},
				codegen_1.nil,
			);
		}
	},
});
/** @line 16 */
({
	method(t) {
		let { gen: e, schema: r, schemaCode: s, data: n, $data: o, it: i } = t,
			{ opts: a } = i;
		if (!o && r.length === 0) return;
		let c = r.length >= a.loopRequired;
		if ((i.allErrors ? l() : u(), a.strictRequired)) {
			let p = t.parentSchema.properties,
				{ definedProperties: h } = t.it;
			for (let f of r)
				if (p?.[f] === void 0 && !h.has(f)) {
					let m = i.schemaEnv.baseId + i.errSchemaPath,
						g = `required property "${f}" is not defined at "${m}" (strictRequired)`;
					(0, ed.checkStrictMode)(i, g, i.opts.strictRequired);
				}
		}
		function l() {
			if (c || o) t.block$data(_t.nil, d);
			else for (let p of r) (0, gt.checkReportMissingProp)(t, p);
		}
		function u() {
			let p = e.let("missing");
			if (c || o) {
				let h = e.let("valid", !0);
				(t.block$data(h, () => y(p, h)), t.ok(h));
			} else (e.if((0, gt.checkMissingProp)(t, r, p)), (0, gt.reportMissingProp)(t, p), e.else());
		}
		function d() {
			e.forOf("prop", s, (p) => {
				(t.setParams({ missingProperty: p }),
					e.if((0, gt.noPropertyInData)(e, n, p, a.ownProperties), () => t.error()));
			});
		}
		function y(p, h) {
			(t.setParams({ missingProperty: p }),
				e.forOf(
					p,
					s,
					() => {
						(e.assign(h, (0, gt.propertyInData)(e, n, p, a.ownProperties)),
							e.if((0, _t.not)(h), () => {
								(t.error(), e.break());
							}));
					},
					_t.nil,
				));
		}
	},
});
/** @line 16 */
({
	method(e) {
		let { gen: a, schema: o, schemaCode: i, data: n, $data: l, it: d } = e,
			{ opts: u } = d;
		if (!l && 0 === o.length) return;
		let c = o.length >= u.loopRequired;
		if (
			(d.allErrors
				? (function () {
						if (c || l) e.block$data(r.nil, f);
						else for (let r of o) (0, t.checkReportMissingProp)(e, r);
					})()
				: (function () {
						let s = a.let("missing");
						if (c || l) {
							let o = a.let("valid", !0);
							(e.block$data(o, () => {
								var l, d;
								((l = s),
									(d = o),
									void (
										e.setParams({ missingProperty: l }),
										a.forOf(
											l,
											i,
											() => {
												(a.assign(d, (0, t.propertyInData)(a, n, l, u.ownProperties)),
													a.if((0, r.not)(d), () => {
														(e.error(), a.break());
													}));
											},
											r.nil,
										)
									));
							}),
								e.ok(o));
						} else
							(a.if((0, t.checkMissingProp)(e, o, s)), (0, t.reportMissingProp)(e, s), a.else());
					})(),
			u.strictRequired)
		) {
			let t = e.parentSchema.properties,
				{ definedProperties: r } = e.it;
			for (let e of o)
				if ((null == t ? void 0 : t[e]) === void 0 && !r.has(e)) {
					let t = d.schemaEnv.baseId + d.errSchemaPath,
						r = `required property "${e}" is not defined at "${t}" (strictRequired)`;
					(0, s.checkStrictMode)(d, r, d.opts.strictRequired);
				}
		}
		function f() {
			a.forOf("prop", i, (r) => {
				(e.setParams({ missingProperty: r }),
					a.if((0, t.noPropertyInData)(a, n, r, u.ownProperties), () => e.error()));
			});
		}
	},
});
/** @line 16 */
(function () {
	let s = a.let("missing");
	if (c || l) {
		let o = a.let("valid", !0);
		(e.block$data(o, () => {
			var l, d;
			((l = s),
				(d = o),
				void (
					e.setParams({ missingProperty: l }),
					a.forOf(
						l,
						i,
						() => {
							(a.assign(d, (0, t.propertyInData)(a, n, l, u.ownProperties)),
								a.if((0, r.not)(d), () => {
									(e.error(), a.break());
								}));
						},
						r.nil,
					)
				));
		}),
			e.ok(o));
	} else (a.if((0, t.checkMissingProp)(e, o, s)), (0, t.reportMissingProp)(e, s), a.else());
});
/** @line 16 */
() => {
	var l, d;
	((l = s),
		(d = o),
		void (
			e.setParams({ missingProperty: l }),
			a.forOf(
				l,
				i,
				() => {
					(a.assign(d, (0, t.propertyInData)(a, n, l, u.ownProperties)),
						a.if((0, r.not)(d), () => {
							(e.error(), a.break());
						}));
				},
				r.nil,
			)
		));
};
/** @line 37 */
(function allErrorsMode() {
	if (useLoop || $data) {
		cxt.block$data(codegen_1.nil, loopAllRequired);
	} else {
		for (const prop of schema) {
			(0, code_1.checkReportMissingProp)(cxt, prop);
		}
	}
});
/** @line 47 */
(function exitOnErrorMode() {
	const missing = gen.let("missing");
	if (useLoop || $data) {
		const valid = gen.let("valid", true);
		cxt.block$data(valid, () => loopUntilMissing(missing, valid));
		cxt.ok(valid);
	} else {
		gen.if((0, code_1.checkMissingProp)(cxt, schema, missing));
		(0, code_1.reportMissingProp)(cxt, missing);
		gen.else();
	}
});
/** @line 47 */
(function u() {
	let p = e.let("missing");
	if (c || o) {
		let h = e.let("valid", !0);
		(t.block$data(h, () => y(p, h)), t.ok(h));
	} else (e.if((0, gt.checkMissingProp)(t, r, p)), (0, gt.reportMissingProp)(t, p), e.else());
});
/** @line 60 */
(function loopAllRequired() {
	gen.forOf("prop", schemaCode, (prop) => {
		cxt.setParams({ missingProperty: prop });
		gen.if((0, code_1.noPropertyInData)(gen, data, prop, opts.ownProperties), () => cxt.error());
	});
});
/** @line 60 */
(function d() {
	e.forOf("prop", s, (p) => {
		(t.setParams({ missingProperty: p }),
			e.if((0, gt.noPropertyInData)(e, n, p, a.ownProperties), () => t.error()));
	});
});
/** @line 61 */
(prop) => {
	cxt.setParams({ missingProperty: prop });
	gen.if((0, code_1.noPropertyInData)(gen, data, prop, opts.ownProperties), () => cxt.error());
};
/** @line 61 */
(p) => {
	(t.setParams({ missingProperty: p }),
		e.if((0, gt.noPropertyInData)(e, n, p, a.ownProperties), () => t.error()));
};
/** @line 66 */
(function loopUntilMissing(missing, valid) {
	cxt.setParams({ missingProperty: missing });
	gen.forOf(
		missing,
		schemaCode,
		() => {
			gen.assign(valid, (0, code_1.propertyInData)(gen, data, missing, opts.ownProperties));
			gen.if((0, codegen_1.not)(valid), () => {
				cxt.error();
				gen.break();
			});
		},
		codegen_1.nil,
	);
});
/** @line 66 */
(function y(p, h) {
	(t.setParams({ missingProperty: p }),
		e.forOf(
			p,
			s,
			() => {
				(e.assign(h, (0, gt.propertyInData)(e, n, p, a.ownProperties)),
					e.if((0, _t.not)(h), () => {
						(t.error(), e.break());
					}));
			},
			_t.nil,
		));
});
/** @line 68 */
() => {
	gen.assign(valid, (0, code_1.propertyInData)(gen, data, missing, opts.ownProperties));
	gen.if((0, codegen_1.not)(valid), () => {
		cxt.error();
		gen.break();
	});
};
/** @line 68 */
() => {
	(e.assign(h, (0, gt.propertyInData)(e, n, p, a.ownProperties)),
		e.if((0, _t.not)(h), () => {
			(t.error(), e.break());
		}));
};
/**
 * @package ajv
 * @version 8.20.0
 * @source https://unpkg.com/ajv@8.20.0/dist/vocabularies/validation/uniqueItems.js
 * @license MIT
 */
/** @line 17 */
({
	method(cxt) {
		const { gen, data, $data, schema, parentSchema, schemaCode, it } = cxt;
		if (!$data && !schema) return;
		const valid = gen.let("valid");
		const itemTypes = parentSchema.items ? (0, dataType_1.getSchemaTypes)(parentSchema.items) : [];
		cxt.block$data(valid, validateUniqueItems, (0, codegen_1._)`${schemaCode} === false`);
		cxt.ok(valid);
		function validateUniqueItems() {
			const i = gen.let("i", (0, codegen_1._)`${data}.length`);
			const j = gen.let("j");
			cxt.setParams({ i, j });
			gen.assign(valid, true);
			gen.if((0, codegen_1._)`${i} > 1`, () => (canOptimize() ? loopN : loopN2)(i, j));
		}
		function canOptimize() {
			return itemTypes.length > 0 && !itemTypes.some((t) => t === "object" || t === "array");
		}
		function loopN(i, j) {
			const item = gen.name("item");
			const wrongType = (0, dataType_1.checkDataTypes)(
				itemTypes,
				item,
				it.opts.strictNumbers,
				dataType_1.DataType.Wrong,
			);
			const indices = gen.const("indices", (0, codegen_1._)`{}`);
			gen.for((0, codegen_1._)`;${i}--;`, () => {
				gen.let(item, (0, codegen_1._)`${data}[${i}]`);
				gen.if(wrongType, (0, codegen_1._)`continue`);
				if (itemTypes.length > 1)
					gen.if((0, codegen_1._)`typeof ${item} == "string"`, (0, codegen_1._)`${item} += "_"`);
				gen
					.if((0, codegen_1._)`typeof ${indices}[${item}] == "number"`, () => {
						gen.assign(j, (0, codegen_1._)`${indices}[${item}]`);
						cxt.error();
						gen.assign(valid, false).break();
					})
					.code((0, codegen_1._)`${indices}[${item}] = ${i}`);
			});
		}
		function loopN2(i, j) {
			const eql = (0, util_1.useFunc)(gen, equal_1.default);
			const outer = gen.name("outer");
			gen.label(outer).for((0, codegen_1._)`;${i}--;`, () =>
				gen.for((0, codegen_1._)`${j} = ${i}; ${j}--;`, () =>
					gen.if((0, codegen_1._)`${eql}(${data}[${i}], ${data}[${j}])`, () => {
						cxt.error();
						gen.assign(valid, false).break(outer);
					}),
				),
			);
		}
	},
});
/** @line 17 */
({
	method(t) {
		let { gen: e, data: r, $data: s, schema: n, parentSchema: o, schemaCode: i, it: a } = t;
		if (!s && !n) return;
		let c = e.let("valid"),
			l = o.items ? (0, bs.getSchemaTypes)(o.items) : [];
		(t.block$data(c, u, (0, F._)`${i} === false`), t.ok(c));
		function u() {
			let h = e.let("i", (0, F._)`${r}.length`),
				f = e.let("j");
			(t.setParams({ i: h, j: f }),
				e.assign(c, !0),
				e.if((0, F._)`${h} > 1`, () => (d() ? y : p)(h, f)));
		}
		function d() {
			return l.length > 0 && !l.some((h) => h === "object" || h === "array");
		}
		function y(h, f) {
			let m = e.name("item"),
				g = (0, bs.checkDataTypes)(l, m, a.opts.strictNumbers, bs.DataType.Wrong),
				b = e.const("indices", (0, F._)`{}`);
			e.for((0, F._)`;${h}--;`, () => {
				(e.let(m, (0, F._)`${r}[${h}]`),
					e.if(g, (0, F._)`continue`),
					l.length > 1 && e.if((0, F._)`typeof ${m} == "string"`, (0, F._)`${m} += "_"`),
					e
						.if((0, F._)`typeof ${b}[${m}] == "number"`, () => {
							(e.assign(f, (0, F._)`${b}[${m}]`), t.error(), e.assign(c, !1).break());
						})
						.code((0, F._)`${b}[${m}] = ${h}`));
			});
		}
		function p(h, f) {
			let m = (0, od.useFunc)(e, id.default),
				g = e.name("outer");
			e.label(g).for((0, F._)`;${h}--;`, () =>
				e.for((0, F._)`${f} = ${h}; ${f}--;`, () =>
					e.if((0, F._)`${m}(${r}[${h}], ${r}[${f}])`, () => {
						(t.error(), e.assign(c, !1).break(g));
					}),
				),
			);
		}
	},
});
/** @line 17 */
({
	method(e) {
		let { gen: o, data: i, $data: n, schema: l, parentSchema: d, schemaCode: u, it: c } = e;
		if (!n && !l) return;
		let f = o.let("valid"),
			h = d.items ? (0, t.getSchemaTypes)(d.items) : [];
		(e.block$data(
			f,
			function () {
				let n = o.let("i", (0, r._)`${i}.length`),
					l = o.let("j");
				(e.setParams({ i: n, j: l }),
					o.assign(f, !0),
					o.if((0, r._)`${n} > 1`, () =>
						(h.length > 0 && !h.some((e) => "object" === e || "array" === e)
							? function (s, a) {
									let n = o.name("item"),
										l = (0, t.checkDataTypes)(h, n, c.opts.strictNumbers, t.DataType.Wrong),
										d = o.const("indices", (0, r._)`{}`);
									o.for((0, r._)`;${s}--;`, () => {
										(o.let(n, (0, r._)`${i}[${s}]`),
											o.if(l, (0, r._)`continue`),
											h.length > 1 &&
												o.if((0, r._)`typeof ${n} == "string"`, (0, r._)`${n} += "_"`),
											o
												.if((0, r._)`typeof ${d}[${n}] == "number"`, () => {
													(o.assign(a, (0, r._)`${d}[${n}]`), e.error(), o.assign(f, !1).break());
												})
												.code((0, r._)`${d}[${n}] = ${s}`));
									});
								}
							: function (t, n) {
									let l = (0, s.useFunc)(o, a.default),
										d = o.name("outer");
									o.label(d).for((0, r._)`;${t}--;`, () =>
										o.for((0, r._)`${n} = ${t}; ${n}--;`, () =>
											o.if((0, r._)`${l}(${i}[${t}], ${i}[${n}])`, () => {
												(e.error(), o.assign(f, !1).break(d));
											}),
										),
									);
								})(n, l),
					));
			},
			(0, r._)`${u} === false`,
		),
			e.ok(f));
	},
});
/** @line 17 */
() =>
	(h.length > 0 && !h.some((e) => "object" === e || "array" === e)
		? function (s, a) {
				let n = o.name("item"),
					l = (0, t.checkDataTypes)(h, n, c.opts.strictNumbers, t.DataType.Wrong),
					d = o.const("indices", (0, r._)`{}`);
				o.for((0, r._)`;${s}--;`, () => {
					(o.let(n, (0, r._)`${i}[${s}]`),
						o.if(l, (0, r._)`continue`),
						h.length > 1 && o.if((0, r._)`typeof ${n} == "string"`, (0, r._)`${n} += "_"`),
						o
							.if((0, r._)`typeof ${d}[${n}] == "number"`, () => {
								(o.assign(a, (0, r._)`${d}[${n}]`), e.error(), o.assign(f, !1).break());
							})
							.code((0, r._)`${d}[${n}] = ${s}`));
				});
			}
		: function (t, n) {
				let l = (0, s.useFunc)(o, a.default),
					d = o.name("outer");
				o.label(d).for((0, r._)`;${t}--;`, () =>
					o.for((0, r._)`${n} = ${t}; ${n}--;`, () =>
						o.if((0, r._)`${l}(${i}[${t}], ${i}[${n}])`, () => {
							(e.error(), o.assign(f, !1).break(d));
						}),
					),
				);
			})(n, l);
/** @line 25 */
(function validateUniqueItems() {
	const i = gen.let("i", (0, codegen_1._)`${data}.length`);
	const j = gen.let("j");
	cxt.setParams({ i, j });
	gen.assign(valid, true);
	gen.if((0, codegen_1._)`${i} > 1`, () => (canOptimize() ? loopN : loopN2)(i, j));
});
/** @line 25 */
(function u() {
	let h = e.let("i", (0, F._)`${r}.length`),
		f = e.let("j");
	(t.setParams({ i: h, j: f }),
		e.assign(c, !0),
		e.if((0, F._)`${h} > 1`, () => (d() ? y : p)(h, f)));
});
/** @line 25 */
(function () {
	let n = o.let("i", (0, r._)`${i}.length`),
		l = o.let("j");
	(e.setParams({ i: n, j: l }),
		o.assign(f, !0),
		o.if((0, r._)`${n} > 1`, () =>
			(h.length > 0 && !h.some((e) => "object" === e || "array" === e)
				? function (s, a) {
						let n = o.name("item"),
							l = (0, t.checkDataTypes)(h, n, c.opts.strictNumbers, t.DataType.Wrong),
							d = o.const("indices", (0, r._)`{}`);
						o.for((0, r._)`;${s}--;`, () => {
							(o.let(n, (0, r._)`${i}[${s}]`),
								o.if(l, (0, r._)`continue`),
								h.length > 1 && o.if((0, r._)`typeof ${n} == "string"`, (0, r._)`${n} += "_"`),
								o
									.if((0, r._)`typeof ${d}[${n}] == "number"`, () => {
										(o.assign(a, (0, r._)`${d}[${n}]`), e.error(), o.assign(f, !1).break());
									})
									.code((0, r._)`${d}[${n}] = ${s}`));
						});
					}
				: function (t, n) {
						let l = (0, s.useFunc)(o, a.default),
							d = o.name("outer");
						o.label(d).for((0, r._)`;${t}--;`, () =>
							o.for((0, r._)`${n} = ${t}; ${n}--;`, () =>
								o.if((0, r._)`${l}(${i}[${t}], ${i}[${n}])`, () => {
									(e.error(), o.assign(f, !1).break(d));
								}),
							),
						);
					})(n, l),
		));
});
/** @line 35 */
(function loopN(i, j) {
	const item = gen.name("item");
	const wrongType = (0, dataType_1.checkDataTypes)(
		itemTypes,
		item,
		it.opts.strictNumbers,
		dataType_1.DataType.Wrong,
	);
	const indices = gen.const("indices", (0, codegen_1._)`{}`);
	gen.for((0, codegen_1._)`;${i}--;`, () => {
		gen.let(item, (0, codegen_1._)`${data}[${i}]`);
		gen.if(wrongType, (0, codegen_1._)`continue`);
		if (itemTypes.length > 1)
			gen.if((0, codegen_1._)`typeof ${item} == "string"`, (0, codegen_1._)`${item} += "_"`);
		gen
			.if((0, codegen_1._)`typeof ${indices}[${item}] == "number"`, () => {
				gen.assign(j, (0, codegen_1._)`${indices}[${item}]`);
				cxt.error();
				gen.assign(valid, false).break();
			})
			.code((0, codegen_1._)`${indices}[${item}] = ${i}`);
	});
});
/** @line 35 */
(function y(h, f) {
	let m = e.name("item"),
		g = (0, bs.checkDataTypes)(l, m, a.opts.strictNumbers, bs.DataType.Wrong),
		b = e.const("indices", (0, F._)`{}`);
	e.for((0, F._)`;${h}--;`, () => {
		(e.let(m, (0, F._)`${r}[${h}]`),
			e.if(g, (0, F._)`continue`),
			l.length > 1 && e.if((0, F._)`typeof ${m} == "string"`, (0, F._)`${m} += "_"`),
			e
				.if((0, F._)`typeof ${b}[${m}] == "number"`, () => {
					(e.assign(f, (0, F._)`${b}[${m}]`), t.error(), e.assign(c, !1).break());
				})
				.code((0, F._)`${b}[${m}] = ${h}`));
	});
});
/** @line 39 */
() => {
	gen.let(item, (0, codegen_1._)`${data}[${i}]`);
	gen.if(wrongType, (0, codegen_1._)`continue`);
	if (itemTypes.length > 1)
		gen.if((0, codegen_1._)`typeof ${item} == "string"`, (0, codegen_1._)`${item} += "_"`);
	gen
		.if((0, codegen_1._)`typeof ${indices}[${item}] == "number"`, () => {
			gen.assign(j, (0, codegen_1._)`${indices}[${item}]`);
			cxt.error();
			gen.assign(valid, false).break();
		})
		.code((0, codegen_1._)`${indices}[${item}] = ${i}`);
};
/** @line 39 */
() => {
	(e.let(m, (0, F._)`${r}[${h}]`),
		e.if(g, (0, F._)`continue`),
		l.length > 1 && e.if((0, F._)`typeof ${m} == "string"`, (0, F._)`${m} += "_"`),
		e
			.if((0, F._)`typeof ${b}[${m}] == "number"`, () => {
				(e.assign(f, (0, F._)`${b}[${m}]`), t.error(), e.assign(c, !1).break());
			})
			.code((0, F._)`${b}[${m}] = ${h}`));
};
/** @line 45 */
() => {
	gen.assign(j, (0, codegen_1._)`${indices}[${item}]`);
	cxt.error();
	gen.assign(valid, false).break();
};
/** @line 45 */
() => {
	(e.assign(f, (0, F._)`${b}[${m}]`), t.error(), e.assign(c, !1).break());
};
/** @line 53 */
(function loopN2(i, j) {
	const eql = (0, util_1.useFunc)(gen, equal_1.default);
	const outer = gen.name("outer");
	gen.label(outer).for((0, codegen_1._)`;${i}--;`, () =>
		gen.for((0, codegen_1._)`${j} = ${i}; ${j}--;`, () =>
			gen.if((0, codegen_1._)`${eql}(${data}[${i}], ${data}[${j}])`, () => {
				cxt.error();
				gen.assign(valid, false).break(outer);
			}),
		),
	);
});
/** @line 53 */
(function p(h, f) {
	let m = (0, od.useFunc)(e, id.default),
		g = e.name("outer");
	e.label(g).for((0, F._)`;${h}--;`, () =>
		e.for((0, F._)`${f} = ${h}; ${f}--;`, () =>
			e.if((0, F._)`${m}(${r}[${h}], ${r}[${f}])`, () => {
				(t.error(), e.assign(c, !1).break(g));
			}),
		),
	);
});
/** @line 56 */
() =>
	gen.for((0, codegen_1._)`${j} = ${i}; ${j}--;`, () =>
		gen.if((0, codegen_1._)`${eql}(${data}[${i}], ${data}[${j}])`, () => {
			cxt.error();
			gen.assign(valid, false).break(outer);
		}),
	);
/** @line 56 */
() =>
	e.for((0, F._)`${f} = ${h}; ${f}--;`, () =>
		e.if((0, F._)`${m}(${r}[${h}], ${r}[${f}])`, () => {
			(t.error(), e.assign(c, !1).break(g));
		}),
	);
/** @line 56 */
() =>
	gen.if((0, codegen_1._)`${eql}(${data}[${i}], ${data}[${j}])`, () => {
		cxt.error();
		gen.assign(valid, false).break(outer);
	});
/** @line 56 */
() =>
	e.if((0, F._)`${m}(${r}[${h}], ${r}[${f}])`, () => {
		(t.error(), e.assign(c, !1).break(g));
	});
