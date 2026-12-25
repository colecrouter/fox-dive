// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package valibot
 * @version 1.6.0
 * @source https://unpkg.com/valibot@1.6.0/dist/index.mjs
 * @license MIT
 */
/** @line 28 */
(function getGlobalConfig(config$1) {
	if (!config$1 && !store$4) return DEFAULT_CONFIG;
	return {
		lang: config$1?.lang ?? store$4?.lang,
		message: config$1?.message,
		abortEarly: config$1?.abortEarly ?? store$4?.abortEarly,
		abortPipeEarly: config$1?.abortPipeEarly ?? store$4?.abortPipeEarly,
	};
});
/** @line 28 */
(function j(r) {
	return !r && !D
		? $s
		: {
				lang: r?.lang ?? D?.lang,
				message: r?.message,
				abortEarly: r?.abortEarly ?? D?.abortEarly,
				abortPipeEarly: r?.abortPipeEarly ?? D?.abortPipeEarly,
			};
});
/** @line 28 */
(function y(t) {
	return t || e
		? {
				lang: t?.lang ?? e?.lang,
				message: t?.message,
				abortEarly: t?.abortEarly ?? e?.abortEarly,
				abortPipeEarly: t?.abortPipeEarly ?? e?.abortPipeEarly,
			}
		: p;
});
/** @line 120 */
(function setSpecificMessage(reference, message$1, lang) {
	if (!store$1) store$1 = /* @__PURE__ */ new Map();
	if (!store$1.get(reference)) store$1.set(reference, /* @__PURE__ */ new Map());
	store$1.get(reference).set(lang, message$1);
});
/** @line 120 */
(function Bs(r, n, e) {
	(w || (w = new Map()), w.get(r) || w.set(r, new Map()), w.get(r).set(e, n));
});
/** @line 159 */
(function _stringify(input) {
	const type = typeof input;
	if (type === "string") return `"${input}"`;
	if (type === "number" || type === "bigint" || type === "boolean") return `${input}`;
	if (type === "object" || type === "function")
		return (input && Object.getPrototypeOf(input)?.constructor?.name) ?? "null";
	return type;
});
/** @line 159 */
(function k(r) {
	let n = typeof r;
	return n === "string"
		? `"${r}"`
		: n === "number" || n === "bigint" || n === "boolean"
			? `${r}`
			: n === "object" || n === "function"
				? ((r && Object.getPrototypeOf(r)?.constructor?.name) ?? "null")
				: n;
});
/** @line 159 */
(function E(e) {
	let t = typeof e;
	return "string" === t
		? `"${e}"`
		: "number" === t || "bigint" === t || "boolean" === t
			? `${e}`
			: "object" === t || "function" === t
				? ((e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null")
				: t;
});
/** @line 180 */
(function _addIssue(context, label, dataset, config$1, other) {
	const input = other && "input" in other ? other.input : dataset.value;
	const expected = other?.expected ?? context.expects ?? null;
	const received = other?.received ?? /* @__PURE__ */ _stringify(input);
	const issue = {
		kind: context.kind,
		type: context.type,
		input,
		expected,
		received,
		message: `Invalid ${label}: ${expected ? `Expected ${expected} but r` : "R"}eceived ${received}`,
		requirement: context.requirement,
		path: other?.path,
		issues: other?.issues,
		lang: config$1.lang,
		abortEarly: config$1.abortEarly,
		abortPipeEarly: config$1.abortPipeEarly,
	};
	const isSchema = context.kind === "schema";
	const message$1 =
		other?.message ??
		context.message ??
		/* @__PURE__ */ getSpecificMessage(context.reference, issue.lang) ??
		(isSchema ? /* @__PURE__ */ getSchemaMessage(issue.lang) : null) ??
		config$1.message ??
		/* @__PURE__ */ getGlobalMessage(issue.lang);
	if (message$1 !== void 0)
		issue.message = typeof message$1 === "function" ? message$1(issue) : message$1;
	if (isSchema) dataset.typed = false;
	if (dataset.issues) dataset.issues.push(issue);
	else dataset.issues = [issue];
});
/** @line 180 */
(function c(r, n, e, i, s) {
	let t = s && "input" in s ? s.input : e.value,
		u = s?.expected ?? r.expects ?? null,
		o = s?.received ?? k(t),
		l = {
			kind: r.kind,
			type: r.type,
			input: t,
			expected: u,
			received: o,
			message: `Invalid ${n}: ${u ? `Expected ${u} but r` : "R"}eceived ${o}`,
			requirement: r.requirement,
			path: s?.path,
			issues: s?.issues,
			lang: i.lang,
			abortEarly: i.abortEarly,
			abortPipeEarly: i.abortPipeEarly,
		},
		f = r.kind === "schema",
		p =
			s?.message ??
			r.message ??
			oe(r.reference, l.lang) ??
			(f ? le(l.lang) : null) ??
			i.message ??
			ue(l.lang);
	(p !== void 0 && (l.message = typeof p == "function" ? p(l) : p),
		f && (e.typed = !1),
		e.issues ? e.issues.push(l) : (e.issues = [l]));
});
/** @line 180 */
(function w(e, t, n, r, s) {
	let i = s && "input" in s ? s.input : n.value,
		a = s?.expected ?? e.expects ?? null,
		u = s?.received ?? E(i),
		l = {
			kind: e.kind,
			type: e.type,
			input: i,
			expected: a,
			received: u,
			message: `Invalid ${t}: ${a ? `Expected ${a} but r` : "R"}eceived ${u}`,
			requirement: e.requirement,
			path: s?.path,
			issues: s?.issues,
			lang: r.lang,
			abortEarly: r.abortEarly,
			abortPipeEarly: r.abortPipeEarly,
		},
		c = "schema" === e.kind,
		o =
			s?.message ??
			e.message ??
			A(e.reference, l.lang) ??
			(c ? k(l.lang) : null) ??
			r.message ??
			v(l.lang);
	(void 0 !== o && (l.message = "function" == typeof o ? o(l) : o),
		c && (n.typed = !1),
		n.issues ? n.issues.push(l) : (n.issues = [l]));
});
/** @line 221 */
(function _cloneDataset(dataset) {
	return {
		typed: dataset.typed,
		value: dataset.value,
		issues: dataset.issues?.map((issue) => ({
			...issue,
			path: issue.path && [...issue.path],
		})),
	};
});
/** @line 260 */
(function _formatCase(input, separator, capFirst, capRest) {
	let result = "";
	let firstWord = true;
	let start = 0;
	let prev = 0;
	let prevPrev = 0;
	let prevStart = 0;
	const flush = (end) => {
		if (end > start) {
			let word = input.slice(start, end).toLowerCase();
			if (firstWord ? capFirst : capRest) {
				const firstCode = word.charCodeAt(0);
				if (firstCode >= 97 && firstCode <= 122)
					word = String.fromCharCode(firstCode - 32) + word.slice(1);
				else {
					const charLen = firstCode >= 55296 && firstCode <= 56319 ? 2 : 1;
					word = word.slice(0, charLen).toUpperCase() + word.slice(charLen);
				}
			}
			result += firstWord ? word : separator + word;
			firstWord = false;
		}
	};
	for (let index = 0; index < input.length; index++) {
		const code = input.charCodeAt(index);
		let type;
		let charLen = 1;
		if (
			code === 32 ||
			code === 9 ||
			code === 10 ||
			code === 11 ||
			code === 12 ||
			code === 13 ||
			code === 45 ||
			code === 95
		) {
			flush(index);
			start = index + 1;
			type = 0;
		} else if (code < 128) type = code >= 65 && code <= 90 ? 1 : code >= 97 && code <= 122 ? 2 : 3;
		else {
			const char = String.fromCodePoint(input.codePointAt(index));
			charLen = char.length;
			const charLower = char.toLowerCase();
			type = charLower === char.toUpperCase() ? 3 : char === charLower ? 2 : 1;
		}
		if (type === 1 && (prev === 2 || prev === 3) && index > start) {
			flush(index);
			start = index;
		} else if (type === 2 && prev === 1 && prevPrev === 1 && prevStart > start) {
			flush(prevStart);
			start = prevStart;
		}
		prevPrev = prev;
		prev = type;
		prevStart = index;
		index += charLen - 1;
	}
	flush(input.length);
	return result;
});
/** @line 260 */
(function P(r, n, e, i) {
	let s = "",
		t = !0,
		u = 0,
		o = 0,
		l = 0,
		f = 0,
		p = (y) => {
			if (y > u) {
				let h = r.slice(u, y).toLowerCase();
				if (t ? e : i) {
					let v = h.charCodeAt(0);
					if (v >= 97 && v <= 122) h = String.fromCharCode(v - 32) + h.slice(1);
					else {
						let E = v >= 55296 && v <= 56319 ? 2 : 1;
						h = h.slice(0, E).toUpperCase() + h.slice(E);
					}
				}
				((s += t ? h : n + h), (t = !1));
			}
		};
	for (let y = 0; y < r.length; y++) {
		let h = r.charCodeAt(y),
			v,
			E = 1;
		if (h === 32 || h === 9 || h === 10 || h === 11 || h === 12 || h === 13 || h === 45 || h === 95)
			(p(y), (u = y + 1), (v = 0));
		else if (h < 128) v = h >= 65 && h <= 90 ? 1 : h >= 97 && h <= 122 ? 2 : 3;
		else {
			let g = String.fromCodePoint(r.codePointAt(y));
			E = g.length;
			let m = g.toLowerCase();
			v = m === g.toUpperCase() ? 3 : g === m ? 2 : 1;
		}
		(v === 1 && (o === 2 || o === 3) && y > u
			? (p(y), (u = y))
			: v === 2 && o === 1 && l === 1 && f > u && (p(f), (u = f)),
			(l = o),
			(o = v),
			(f = y),
			(y += E - 1));
	}
	return (p(r.length), s);
});
/** @line 260 */
(function q(e, t, n, r) {
	let s = "",
		i = !0,
		a = 0,
		u = 0,
		l = 0,
		c = 0,
		o = (u) => {
			if (u > a) {
				let l = e.slice(a, u).toLowerCase();
				if (i ? n : r) {
					let e = l.charCodeAt(0);
					if (e >= 97 && e <= 122) l = String.fromCharCode(e - 32) + l.slice(1);
					else {
						let t = e >= 55296 && e <= 56319 ? 2 : 1;
						l = l.slice(0, t).toUpperCase() + l.slice(t);
					}
				}
				((s += i ? l : t + l), (i = !1));
			}
		};
	for (let t = 0; t < e.length; t++) {
		let n,
			r = e.charCodeAt(t),
			s = 1;
		if (32 === r || 9 === r || 10 === r || 11 === r || 12 === r || 13 === r || 45 === r || 95 === r)
			(o(t), (a = t + 1), (n = 0));
		else if (r < 128) n = r >= 65 && r <= 90 ? 1 : r >= 97 && r <= 122 ? 2 : 3;
		else {
			let r = String.fromCodePoint(e.codePointAt(t));
			s = r.length;
			let i = r.toLowerCase();
			n = i === r.toUpperCase() ? 3 : r === i ? 2 : 1;
		}
		(1 === n && (2 === u || 3 === u) && t > a
			? (o(t), (a = t))
			: 2 === n && 1 === u && 1 === l && c > a && (o(c), (a = c)),
			(l = u),
			(u = n),
			(c = t),
			(t += s - 1));
	}
	return (o(e.length), s);
});
/** @line 267 */
(end) => {
	if (end > start) {
		let word = input.slice(start, end).toLowerCase();
		if (firstWord ? capFirst : capRest) {
			const firstCode = word.charCodeAt(0);
			if (firstCode >= 97 && firstCode <= 122)
				word = String.fromCharCode(firstCode - 32) + word.slice(1);
			else {
				const charLen = firstCode >= 55296 && firstCode <= 56319 ? 2 : 1;
				word = word.slice(0, charLen).toUpperCase() + word.slice(charLen);
			}
		}
		result += firstWord ? word : separator + word;
		firstWord = false;
	}
};
/** @line 267 */
(y) => {
	if (y > u) {
		let h = r.slice(u, y).toLowerCase();
		if (t ? e : i) {
			let v = h.charCodeAt(0);
			if (v >= 97 && v <= 122) h = String.fromCharCode(v - 32) + h.slice(1);
			else {
				let E = v >= 55296 && v <= 56319 ? 2 : 1;
				h = h.slice(0, E).toUpperCase() + h.slice(E);
			}
		}
		((s += t ? h : n + h), (t = !1));
	}
};
/** @line 343 */
(function _getCodePointCount(input) {
	let count = input.length;
	const lengthMinus1 = input.length - 1;
	for (let i = 0; i < lengthMinus1;)
		if (input.codePointAt(i) <= 65535) i++;
		else {
			i += 2;
			count--;
		}
	return count;
});
/** @line 343 */
(function C(r) {
	let n = r.length,
		e = r.length - 1;
	for (let i = 0; i < e;) r.codePointAt(i) <= 65535 ? i++ : ((i += 2), n--);
	return n;
});
/** @line 343 */
(function O(e) {
	let t = e.length,
		n = e.length - 1;
	for (let r = 0; r < n;) 65535 >= e.codePointAt(r) ? r++ : ((r += 2), t--);
	return t;
});
/** @line 367 */
(function _getGraphemeCount(input) {
	if (!segmenter) segmenter = new Intl.Segmenter();
	const segments = segmenter.segment(input);
	let count = 0;
	for (const _ of segments) count++;
	return count;
});
/** @line 367 */
(function N(r) {
	V || (V = new Intl.Segmenter());
	let n = V.segment(r),
		e = 0;
	for (let i of n) e++;
	return e;
});
/** @line 389 */
(function _getLastMetadata(schema, type) {
	if ("pipe" in schema) {
		const nestedSchemas = [];
		for (let index = schema.pipe.length - 1; index >= 0; index--) {
			const item = schema.pipe[index];
			if (item.kind === "schema" && "pipe" in item) nestedSchemas.push(item);
			else if (item.kind === "metadata" && item.type === type) return item[type];
		}
		for (const nestedSchema of nestedSchemas) {
			const result = /* @__PURE__ */ _getLastMetadata(nestedSchema, type);
			if (result !== void 0) return result;
		}
	}
});
/** @line 389 */
(function S(e, t) {
	if ("pipe" in e) {
		let n = [];
		for (let r = e.pipe.length - 1; r >= 0; r--) {
			let s = e.pipe[r];
			if ("schema" === s.kind && "pipe" in s) n.push(s);
			else if ("metadata" === s.kind && s.type === t) return s[t];
		}
		for (let e of n) {
			let n = S(e, t);
			if (void 0 !== n) return n;
		}
	}
});
/** @line 418 */
(function _getWordCount(locales, input) {
	if (!store) store = /* @__PURE__ */ new Map();
	const key = String(locales);
	let segmenter$1 = store.get(key);
	if (!segmenter$1) {
		segmenter$1 = new Intl.Segmenter(locales, { granularity: "word" });
		store.set(key, segmenter$1);
	}
	const segments = segmenter$1.segment(input);
	let count = 0;
	for (const segment of segments) if (segment.isWordLike) count++;
	return count;
});
/** @line 418 */
(function S(r, n) {
	M || (M = new Map());
	let e = String(r),
		i = M.get(e);
	i || ((i = new Intl.Segmenter(r, { granularity: "word" })), M.set(e, i));
	let s = i.segment(n),
		t = 0;
	for (let u of s) u.isWordLike && t++;
	return t;
});
/** @line 444 */
(function _isLuhnAlgo(input) {
	let index = input.length;
	let bit = 1;
	let sum = 0;
	while (index) {
		const charCode = input.charCodeAt(--index);
		if (charCode >= 48 && charCode <= 57) {
			const value$1 = charCode - 48;
			bit ^= 1;
			sum += bit ? (value$1 > 4 ? value$1 * 2 - 9 : value$1 * 2) : value$1;
		}
	}
	return sum % 10 === 0;
});
/** @line 444 */
(function K(r) {
	let n = r.length,
		e = 1,
		i = 0;
	for (; n;) {
		let s = r.charCodeAt(--n);
		if (s >= 48 && s <= 57) {
			let t = s - 48;
			((e ^= 1), (i += e ? (t > 4 ? t * 2 - 9 : t * 2) : t));
		}
	}
	return i % 10 === 0;
});
/** @line 444 */
(function I(e) {
	let t = e.length,
		n = 1,
		r = 0;
	for (; t;) {
		let s = e.charCodeAt(--t);
		if (s >= 48 && s <= 57) {
			let e = s - 48;
			((n ^= 1), (r += n ? (e > 4 ? 2 * e - 9 : 2 * e) : e));
		}
	}
	return r % 10 == 0;
});
/** @line 525 */
(function _joinExpects(values$1, separator) {
	const list = [...new Set(values$1)];
	if (list.length > 1) return `(${list.join(` ${separator} `)})`;
	return list[0] ?? "never";
});
/** @line 525 */
(function x(r, n) {
	let e = [...new Set(r)];
	return e.length > 1 ? `(${e.join(` ${n} `)})` : (e[0] ?? "never");
});
/** @line 545 */
(function _standardSchema(schema) {
	schema["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (value$1) => schema["~run"]({ value: value$1 }, /* @__PURE__ */ getGlobalConfig()),
	};
	return schema;
});
/** @line 545 */
(function a(r) {
	return (
		(r["~standard"] = {
			version: 1,
			vendor: "valibot",
			validate: (n) => r["~run"]({ value: n }, j()),
		}),
		r
	);
});
/** @line 583 */
(function getDotPath(issue) {
	if (issue.path) {
		let key = "";
		let separator = "";
		for (const item of issue.path)
			if (typeof item.key === "string" || typeof item.key === "number") {
				key += `${separator}${item.key}`;
				separator = ".";
			} else return null;
		return key;
	}
	return null;
});
/** @line 583 */
(function H(r) {
	if (r.path) {
		let n = "",
			e = "";
		for (let i of r.path)
			if (typeof i.key == "string" || typeof i.key == "number") ((n += `${e}${i.key}`), (e = "."));
			else return null;
		return n;
	}
	return null;
});
/** @line 583 */
(function X(e) {
	if (e.path) {
		let t = "",
			n = "";
		for (let r of e.path)
			if ("string" != typeof r.key && "number" != typeof r.key) return null;
			else ((t += `${n}${r.key}`), (n = "."));
		return t;
	}
	return null;
});
/** @line 661 */
(function args(schema) {
	return {
		kind: "transformation",
		type: "args",
		reference: args,
		async: false,
		schema,
		"~run"(dataset, config$1) {
			const func = dataset.value;
			dataset.value = (...args_) => {
				const argsDataset = this.schema["~run"]({ value: args_ }, config$1);
				if (argsDataset.issues) throw new ValiError(argsDataset.issues);
				return func(...argsDataset.value);
			};
			return dataset;
		},
	};
});
/** @line 661 */
(function ce(r) {
	return {
		kind: "transformation",
		type: "args",
		reference: ce,
		async: !1,
		schema: r,
		"~run"(n, e) {
			let i = n.value;
			return (
				(n.value = (...s) => {
					let t = this.schema["~run"]({ value: s }, e);
					if (t.issues) throw new _(t.issues);
					return i(...t.value);
				}),
				n
			);
		},
	};
});
/** @line 668 */
({
	method(dataset, config$1) {
		const func = dataset.value;
		dataset.value = (...args_) => {
			const argsDataset = this.schema["~run"]({ value: args_ }, config$1);
			if (argsDataset.issues) throw new ValiError(argsDataset.issues);
			return func(...argsDataset.value);
		};
		return dataset;
	},
});
/** @line 668 */
({
	method(n, e) {
		let i = n.value;
		return (
			(n.value = (...s) => {
				let t = this.schema["~run"]({ value: s }, e);
				if (t.issues) throw new _(t.issues);
				return i(...t.value);
			}),
			n
		);
	},
});
/** @line 670 */
(...args_) => {
	const argsDataset = this.schema["~run"]({ value: args_ }, config$1);
	if (argsDataset.issues) throw new ValiError(argsDataset.issues);
	return func(...argsDataset.value);
};
/** @line 683 */
(function argsAsync(schema) {
	return {
		kind: "transformation",
		type: "args",
		reference: argsAsync,
		async: false,
		schema,
		"~run"(dataset, config$1) {
			const func = dataset.value;
			dataset.value = async (...args$1) => {
				const argsDataset = await schema["~run"]({ value: args$1 }, config$1);
				if (argsDataset.issues) throw new ValiError(argsDataset.issues);
				return func(...argsDataset.value);
			};
			return dataset;
		},
	};
});
/** @line 683 */
(function fe(r) {
	return {
		kind: "transformation",
		type: "args",
		reference: fe,
		async: !1,
		schema: r,
		"~run"(n, e) {
			let i = n.value;
			return (
				(n.value = async (...s) => {
					let t = await r["~run"]({ value: s }, e);
					if (t.issues) throw new _(t.issues);
					return i(...t.value);
				}),
				n
			);
		},
	};
});
/** @line 690 */
({
	method(dataset, config$1) {
		const func = dataset.value;
		dataset.value = async (...args$1) => {
			const argsDataset = await schema["~run"]({ value: args$1 }, config$1);
			if (argsDataset.issues) throw new ValiError(argsDataset.issues);
			return func(...argsDataset.value);
		};
		return dataset;
	},
});
/** @line 690 */
({
	method(n, e) {
		let i = n.value;
		return (
			(n.value = async (...s) => {
				let t = await r["~run"]({ value: s }, e);
				if (t.issues) throw new _(t.issues);
				return i(...t.value);
			}),
			n
		);
	},
});
/** @line 692 */
async (...args$1) => {
	const argsDataset = await schema["~run"]({ value: args$1 }, config$1);
	if (argsDataset.issues) throw new ValiError(argsDataset.issues);
	return func(...argsDataset.value);
};
/** @line 710 */
(function awaitAsync() {
	return {
		kind: "transformation",
		type: "await",
		reference: awaitAsync,
		async: true,
		async "~run"(dataset) {
			dataset.value = await dataset.value;
			return dataset;
		},
	};
});
/** @line 710 */
(function pe() {
	return {
		kind: "transformation",
		type: "await",
		reference: pe,
		async: !0,
		async "~run"(r) {
			return ((r.value = await r.value), r);
		},
	};
});
/** @line 904 */
(function base64(message$1) {
	return {
		kind: "validation",
		type: "base64",
		reference: base64,
		async: false,
		expects: null,
		requirement: BASE64_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "Base64", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 904 */
(function Ve(r) {
	return {
		kind: "validation",
		type: "base64",
		reference: Ve,
		async: !1,
		expects: null,
		requirement: ye,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "Base64", n, e), n);
		},
	};
});
/** @line 923 */
(function bic(message$1) {
	return {
		kind: "validation",
		type: "bic",
		reference: bic,
		async: false,
		expects: null,
		requirement: BIC_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "BIC", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 923 */
(function Je(r) {
	return {
		kind: "validation",
		type: "bic",
		reference: Je,
		async: !1,
		expects: null,
		requirement: ae,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "BIC", n, e), n);
		},
	};
});
/** @line 965 */
(function bytes(requirement, message$1) {
	return {
		kind: "validation",
		type: "bytes",
		reference: bytes,
		async: false,
		expects: `${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const length$1 = /* @__PURE__ */ _getByteCount(dataset.value);
				if (length$1 !== this.requirement)
					_addIssue(this, "bytes", dataset, config$1, { received: `${length$1}` });
			}
			return dataset;
		},
	};
});
/** @line 965 */
(function Ue(r, n) {
	return {
		kind: "validation",
		type: "bytes",
		reference: Ue,
		async: !1,
		expects: `${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (e.typed) {
				let s = q(e.value);
				s !== this.requirement && c(this, "bytes", e, i, { received: `${s}` });
			}
			return e;
		},
	};
});
/** @line 974 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const length$1 = /* @__PURE__ */ _getByteCount(dataset.value);
			if (length$1 !== this.requirement)
				_addIssue(this, "bytes", dataset, config$1, { received: `${length$1}` });
		}
		return dataset;
	},
});
/** @line 974 */
({
	method(e, i) {
		if (e.typed) {
			let s = q(e.value);
			s !== this.requirement && c(this, "bytes", e, i, { received: `${s}` });
		}
		return e;
	},
});
/** @line 987 */
(function check(requirement, message$1) {
	return {
		kind: "validation",
		type: "check",
		reference: check,
		async: false,
		expects: null,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement(dataset.value))
				_addIssue(this, "input", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 987 */
(function We(r, n) {
	return {
		kind: "validation",
		type: "check",
		reference: We,
		async: !1,
		expects: null,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (e.typed && !this.requirement(e.value) && c(this, "input", e, i), e);
		},
	};
});
/** @line 1006 */
(function checkAsync(requirement, message$1) {
	return {
		kind: "validation",
		type: "check",
		reference: checkAsync,
		async: true,
		expects: null,
		requirement,
		message: message$1,
		async "~run"(dataset, config$1) {
			if (dataset.typed && !(await this.requirement(dataset.value)))
				_addIssue(this, "input", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1006 */
(function Ke(r, n) {
	return {
		kind: "validation",
		type: "check",
		reference: Ke,
		async: !0,
		expects: null,
		requirement: r,
		message: n,
		async "~run"(e, i) {
			return (e.typed && !(await this.requirement(e.value)) && c(this, "input", e, i), e);
		},
	};
});
/** @line 1025 */
(function checkItems(requirement, message$1) {
	return {
		kind: "validation",
		type: "check_items",
		reference: checkItems,
		async: false,
		expects: null,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed)
				for (let index = 0; index < dataset.value.length; index++) {
					const item = dataset.value[index];
					if (!this.requirement(item, index, dataset.value)) {
						_addIssue(this, "item", dataset, config$1, {
							input: item,
							path: [
								{
									type: "array",
									origin: "value",
									input: dataset.value,
									key: index,
									value: item,
								},
							],
						});
						if (config$1.abortEarly) break;
					}
				}
			return dataset;
		},
	};
});
/** @line 1025 */
(function He(r, n) {
	return {
		kind: "validation",
		type: "check_items",
		reference: He,
		async: !1,
		expects: null,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (e.typed)
				for (let s = 0; s < e.value.length; s++) {
					let t = e.value[s];
					if (
						!this.requirement(t, s, e.value) &&
						(c(this, "item", e, i, {
							input: t,
							path: [{ type: "array", origin: "value", input: e.value, key: s, value: t }],
						}),
						i.abortEarly)
					)
						break;
				}
			return e;
		},
	};
});
/** @line 1034 */
({
	method(dataset, config$1) {
		if (dataset.typed)
			for (let index = 0; index < dataset.value.length; index++) {
				const item = dataset.value[index];
				if (!this.requirement(item, index, dataset.value)) {
					_addIssue(this, "item", dataset, config$1, {
						input: item,
						path: [
							{
								type: "array",
								origin: "value",
								input: dataset.value,
								key: index,
								value: item,
							},
						],
					});
					if (config$1.abortEarly) break;
				}
			}
		return dataset;
	},
});
/** @line 1034 */
({
	method(e, i) {
		if (e.typed)
			for (let s = 0; s < e.value.length; s++) {
				let t = e.value[s];
				if (
					!this.requirement(t, s, e.value) &&
					(c(this, "item", e, i, {
						input: t,
						path: [{ type: "array", origin: "value", input: e.value, key: s, value: t }],
					}),
					i.abortEarly)
				)
					break;
			}
		return e;
	},
});
/** @line 1059 */
(function checkItemsAsync(requirement, message$1) {
	return {
		kind: "validation",
		type: "check_items",
		reference: checkItemsAsync,
		async: true,
		expects: null,
		requirement,
		message: message$1,
		async "~run"(dataset, config$1) {
			if (dataset.typed) {
				const requirementResults = await Promise.all(dataset.value.map(this.requirement));
				for (let index = 0; index < dataset.value.length; index++)
					if (!requirementResults[index]) {
						const item = dataset.value[index];
						_addIssue(this, "item", dataset, config$1, {
							input: item,
							path: [
								{
									type: "array",
									origin: "value",
									input: dataset.value,
									key: index,
									value: item,
								},
							],
						});
						if (config$1.abortEarly) break;
					}
			}
			return dataset;
		},
	};
});
/** @line 1059 */
(function Ye(r, n) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Ye,
		async: !0,
		expects: null,
		requirement: r,
		message: n,
		async "~run"(e, i) {
			if (e.typed) {
				let s = await Promise.all(e.value.map(this.requirement));
				for (let t = 0; t < e.value.length; t++)
					if (!s[t]) {
						let u = e.value[t];
						if (
							(c(this, "item", e, i, {
								input: u,
								path: [{ type: "array", origin: "value", input: e.value, key: t, value: u }],
							}),
							i.abortEarly)
						)
							break;
					}
			}
			return e;
		},
	};
});
/** @line 1068 */
({
	async method(dataset, config$1) {
		if (dataset.typed) {
			const requirementResults = await Promise.all(dataset.value.map(this.requirement));
			for (let index = 0; index < dataset.value.length; index++)
				if (!requirementResults[index]) {
					const item = dataset.value[index];
					_addIssue(this, "item", dataset, config$1, {
						input: item,
						path: [
							{
								type: "array",
								origin: "value",
								input: dataset.value,
								key: index,
								value: item,
							},
						],
					});
					if (config$1.abortEarly) break;
				}
		}
		return dataset;
	},
});
/** @line 1068 */
({
	async method(e, i) {
		if (e.typed) {
			let s = await Promise.all(e.value.map(this.requirement));
			for (let t = 0; t < e.value.length; t++)
				if (!s[t]) {
					let u = e.value[t];
					if (
						(c(this, "item", e, i, {
							input: u,
							path: [{ type: "array", origin: "value", input: e.value, key: t, value: u }],
						}),
						i.abortEarly)
					)
						break;
				}
		}
		return e;
	},
});
/** @line 1094 */
(function codePoints(requirement, message$1) {
	return {
		kind: "validation",
		type: "code_points",
		reference: codePoints,
		async: false,
		expects: `${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const count = /* @__PURE__ */ _getCodePointCount(dataset.value);
				if (count !== this.requirement)
					_addIssue(this, "code points", dataset, config$1, { received: `${count}` });
			}
			return dataset;
		},
	};
});
/** @line 1094 */
(function Qe(r, n) {
	return {
		kind: "validation",
		type: "code_points",
		reference: Qe,
		async: !1,
		expects: `${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (e.typed) {
				let s = C(e.value);
				s !== this.requirement && c(this, "code points", e, i, { received: `${s}` });
			}
			return e;
		},
	};
});
/** @line 1103 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const count = /* @__PURE__ */ _getCodePointCount(dataset.value);
			if (count !== this.requirement)
				_addIssue(this, "code points", dataset, config$1, { received: `${count}` });
		}
		return dataset;
	},
});
/** @line 1103 */
({
	method(e, i) {
		if (e.typed) {
			let s = C(e.value);
			s !== this.requirement && c(this, "code points", e, i, { received: `${s}` });
		}
		return e;
	},
});
/** @line 1136 */
(function creditCard(message$1) {
	return {
		kind: "validation",
		type: "credit_card",
		reference: creditCard,
		async: false,
		expects: null,
		requirement(input) {
			let sanitized;
			return (
				CREDIT_CARD_REGEX.test(input) &&
				(sanitized = input.replace(SANITIZE_REGEX, "")) &&
				PROVIDER_REGEX_LIST.some((regex$1) => regex$1.test(sanitized)) &&
				/* @__PURE__ */ _isLuhnAlgo(sanitized)
			);
		},
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement(dataset.value))
				_addIssue(this, "credit card", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1136 */
(function en(r) {
	return {
		kind: "validation",
		type: "credit_card",
		reference: en,
		async: !1,
		expects: null,
		requirement(n) {
			let e;
			return et.test(n) && (e = n.replace(nt, "")) && rt.some((i) => i.test(e)) && K(e);
		},
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement(n.value) && c(this, "credit card", n, e), n);
		},
	};
});
/** @line 1143 */
({
	method(input) {
		let sanitized;
		return (
			CREDIT_CARD_REGEX.test(input) &&
			(sanitized = input.replace(SANITIZE_REGEX, "")) &&
			PROVIDER_REGEX_LIST.some((regex$1) => regex$1.test(sanitized)) &&
			/* @__PURE__ */ _isLuhnAlgo(sanitized)
		);
	},
});
/** @line 1158 */
(function cuid2(message$1) {
	return {
		kind: "validation",
		type: "cuid2",
		reference: cuid2,
		async: false,
		expects: null,
		requirement: CUID2_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "Cuid2", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1158 */
(function nn(r) {
	return {
		kind: "validation",
		type: "cuid2",
		reference: nn,
		async: !1,
		expects: null,
		requirement: he,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "Cuid2", n, e), n);
		},
	};
});
/** @line 1177 */
(function decimal(message$1) {
	return {
		kind: "validation",
		type: "decimal",
		reference: decimal,
		async: false,
		expects: null,
		requirement: DECIMAL_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "decimal", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1177 */
(function rn(r) {
	return {
		kind: "validation",
		type: "decimal",
		reference: rn,
		async: !1,
		expects: null,
		requirement: ve,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "decimal", n, e), n);
		},
	};
});
/** @line 1215 */
(function digits(message$1) {
	return {
		kind: "validation",
		type: "digits",
		reference: digits,
		async: false,
		expects: null,
		requirement: DIGITS_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "digits", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1215 */
(function tn(r) {
	return {
		kind: "validation",
		type: "digits",
		reference: tn,
		async: !1,
		expects: null,
		requirement: me,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "digits", n, e), n);
		},
	};
});
/** @line 1234 */
(function domain(message$1) {
	return {
		kind: "validation",
		type: "domain",
		reference: domain,
		expects: null,
		async: false,
		requirement: DOMAIN_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "domain", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1234 */
(function un(r) {
	return {
		kind: "validation",
		type: "domain",
		reference: un,
		expects: null,
		async: !1,
		requirement: ke,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "domain", n, e), n);
		},
	};
});
/** @line 1253 */
(function email(message$1) {
	return {
		kind: "validation",
		type: "email",
		reference: email,
		expects: null,
		async: false,
		requirement: EMAIL_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "email", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1253 */
(function ln(r) {
	return {
		kind: "validation",
		type: "email",
		reference: ln,
		expects: null,
		async: !1,
		requirement: be,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "email", n, e), n);
		},
	};
});
/** @line 1272 */
(function emoji(message$1) {
	return {
		kind: "validation",
		type: "emoji",
		reference: emoji,
		async: false,
		expects: null,
		requirement: EMOJI_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "emoji", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1272 */
(function on(r) {
	return {
		kind: "validation",
		type: "emoji",
		reference: on,
		async: !1,
		expects: null,
		requirement: ge,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "emoji", n, e), n);
		},
	};
});
/** @line 1291 */
(function empty(message$1) {
	return {
		kind: "validation",
		type: "empty",
		reference: empty,
		async: false,
		expects: "0",
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value.length > 0)
				_addIssue(this, "length", dataset, config$1, { received: `${dataset.value.length}` });
			return dataset;
		},
	};
});
/** @line 1291 */
(function cn(r) {
	return {
		kind: "validation",
		type: "empty",
		reference: cn,
		async: !1,
		expects: "0",
		message: r,
		"~run"(n, e) {
			return (
				n.typed && n.value.length > 0 && c(this, "length", n, e, { received: `${n.value.length}` }),
				n
			);
		},
	};
});
/** @line 1299 */
({
	method(dataset, config$1) {
		if (dataset.typed && dataset.value.length > 0)
			_addIssue(this, "length", dataset, config$1, { received: `${dataset.value.length}` });
		return dataset;
	},
});
/** @line 1299 */
({
	method(n, e) {
		return (
			n.typed && n.value.length > 0 && c(this, "length", n, e, { received: `${n.value.length}` }), n
		);
	},
});
/** @line 1309 */
(function endsWith(requirement, message$1) {
	return {
		kind: "validation",
		type: "ends_with",
		reference: endsWith,
		async: false,
		expects: `"${requirement}"`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !dataset.value.endsWith(this.requirement))
				_addIssue(this, "end", dataset, config$1, {
					received: `"${dataset.value.slice(-this.requirement.length)}"`,
				});
			return dataset;
		},
	};
});
/** @line 1309 */
(function fn(r, n) {
	return {
		kind: "validation",
		type: "ends_with",
		reference: fn,
		async: !1,
		expects: `"${r}"`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					!e.value.endsWith(this.requirement) &&
					c(this, "end", e, i, { received: `"${e.value.slice(-this.requirement.length)}"` }),
				e
			);
		},
	};
});
/** @line 1318 */
({
	method(dataset, config$1) {
		if (dataset.typed && !dataset.value.endsWith(this.requirement))
			_addIssue(this, "end", dataset, config$1, {
				received: `"${dataset.value.slice(-this.requirement.length)}"`,
			});
		return dataset;
	},
});
/** @line 1318 */
({
	method(e, i) {
		return (
			e.typed &&
				!e.value.endsWith(this.requirement) &&
				c(this, "end", e, i, { received: `"${e.value.slice(-this.requirement.length)}"` }),
			e
		);
	},
});
/** @line 1328 */
(function entries(requirement, message$1) {
	return {
		kind: "validation",
		type: "entries",
		reference: entries,
		async: false,
		expects: `${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (!dataset.typed) return dataset;
			const count = Object.keys(dataset.value).length;
			if (dataset.typed && count !== this.requirement)
				_addIssue(this, "entries", dataset, config$1, { received: `${count}` });
			return dataset;
		},
	};
});
/** @line 1328 */
(function pn(r, n) {
	return {
		kind: "validation",
		type: "entries",
		reference: pn,
		async: !1,
		expects: `${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (!e.typed) return e;
			let s = Object.keys(e.value).length;
			return (
				e.typed && s !== this.requirement && c(this, "entries", e, i, { received: `${s}` }), e
			);
		},
	};
});
/** @line 1337 */
({
	method(dataset, config$1) {
		if (!dataset.typed) return dataset;
		const count = Object.keys(dataset.value).length;
		if (dataset.typed && count !== this.requirement)
			_addIssue(this, "entries", dataset, config$1, { received: `${count}` });
		return dataset;
	},
});
/** @line 1337 */
({
	method(e, i) {
		if (!e.typed) return e;
		let s = Object.keys(e.value).length;
		return (e.typed && s !== this.requirement && c(this, "entries", e, i, { received: `${s}` }), e);
	},
});
/** @line 1349 */
(function everyItem(requirement, message$1) {
	return {
		kind: "validation",
		type: "every_item",
		reference: everyItem,
		async: false,
		expects: null,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !dataset.value.every(this.requirement))
				_addIssue(this, "item", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1349 */
(function yn(r, n) {
	return {
		kind: "validation",
		type: "every_item",
		reference: yn,
		async: !1,
		expects: null,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (e.typed && !e.value.every(this.requirement) && c(this, "item", e, i), e);
		},
	};
});
/** @line 1389 */
(function excludes(requirement, message$1) {
	const received = /* @__PURE__ */ _stringify(requirement);
	return {
		kind: "validation",
		type: "excludes",
		reference: excludes,
		async: false,
		expects: `!${received}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value.includes(this.requirement))
				_addIssue(this, "content", dataset, config$1, { received });
			return dataset;
		},
	};
});
/** @line 1389 */
(function hn(r, n) {
	let e = k(r);
	return {
		kind: "validation",
		type: "excludes",
		reference: hn,
		async: !1,
		expects: `!${e}`,
		requirement: r,
		message: n,
		"~run"(i, s) {
			return (
				i.typed && i.value.includes(this.requirement) && c(this, "content", i, s, { received: e }),
				i
			);
		},
	};
});
/** @line 1409 */
(function filterItems(operation) {
	return {
		kind: "transformation",
		type: "filter_items",
		reference: filterItems,
		async: false,
		operation,
		"~run"(dataset) {
			dataset.value = dataset.value.filter(this.operation);
			return dataset;
		},
	};
});
/** @line 1409 */
(function vn(r) {
	return {
		kind: "transformation",
		type: "filter_items",
		reference: vn,
		async: !1,
		operation: r,
		"~run"(n) {
			return ((n.value = n.value.filter(this.operation)), n);
		},
	};
});
/** @line 1426 */
(function findItem(operation) {
	return {
		kind: "transformation",
		type: "find_item",
		reference: findItem,
		async: false,
		operation,
		"~run"(dataset) {
			dataset.value = dataset.value.find(this.operation);
			return dataset;
		},
	};
});
/** @line 1426 */
(function mn(r) {
	return {
		kind: "transformation",
		type: "find_item",
		reference: mn,
		async: !1,
		operation: r,
		"~run"(n) {
			return ((n.value = n.value.find(this.operation)), n);
		},
	};
});
/** @line 1443 */
(function finite(message$1) {
	return {
		kind: "validation",
		type: "finite",
		reference: finite,
		async: false,
		expects: null,
		requirement: Number.isFinite,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement(dataset.value))
				_addIssue(this, "finite", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1443 */
(function kn(r) {
	return {
		kind: "validation",
		type: "finite",
		reference: kn,
		async: !1,
		expects: null,
		requirement: Number.isFinite,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement(n.value) && c(this, "finite", n, e), n);
		},
	};
});
/** @line 1487 */
(function graphemes(requirement, message$1) {
	return {
		kind: "validation",
		type: "graphemes",
		reference: graphemes,
		async: false,
		expects: `${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const count = /* @__PURE__ */ _getGraphemeCount(dataset.value);
				if (count !== this.requirement)
					_addIssue(this, "graphemes", dataset, config$1, { received: `${count}` });
			}
			return dataset;
		},
	};
});
/** @line 1487 */
(function gn(r, n) {
	return {
		kind: "validation",
		type: "graphemes",
		reference: gn,
		async: !1,
		expects: `${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (e.typed) {
				let s = N(e.value);
				s !== this.requirement && c(this, "graphemes", e, i, { received: `${s}` });
			}
			return e;
		},
	};
});
/** @line 1496 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const count = /* @__PURE__ */ _getGraphemeCount(dataset.value);
			if (count !== this.requirement)
				_addIssue(this, "graphemes", dataset, config$1, { received: `${count}` });
		}
		return dataset;
	},
});
/** @line 1496 */
({
	method(e, i) {
		if (e.typed) {
			let s = N(e.value);
			s !== this.requirement && c(this, "graphemes", e, i, { received: `${s}` });
		}
		return e;
	},
});
/** @line 1509 */
(function gtValue(requirement, message$1) {
	return {
		kind: "validation",
		type: "gt_value",
		reference: gtValue,
		async: false,
		expects: `>${requirement instanceof Date ? requirement.toJSON() : /* @__PURE__ */ _stringify(requirement)}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !(dataset.value > this.requirement))
				_addIssue(this, "value", dataset, config$1, {
					received:
						dataset.value instanceof Date
							? dataset.value.toJSON()
							: /* @__PURE__ */ _stringify(dataset.value),
				});
			return dataset;
		},
	};
});
/** @line 1509 */
(function xn(r, n) {
	return {
		kind: "validation",
		type: "gt_value",
		reference: xn,
		async: !1,
		expects: `>${r instanceof Date ? r.toJSON() : k(r)}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					!(e.value > this.requirement) &&
					c(this, "value", e, i, {
						received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
					}),
				e
			);
		},
	};
});
/** @line 1518 */
({
	method(dataset, config$1) {
		if (dataset.typed && !(dataset.value > this.requirement))
			_addIssue(this, "value", dataset, config$1, {
				received:
					dataset.value instanceof Date
						? dataset.value.toJSON()
						: /* @__PURE__ */ _stringify(dataset.value),
			});
		return dataset;
	},
});
/** @line 1518 */
({
	method(e, i) {
		return (
			e.typed &&
				!(e.value > this.requirement) &&
				c(this, "value", e, i, {
					received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
				}),
			e
		);
	},
});
/** @line 1528 */
(function guard(requirement, message$1) {
	return {
		kind: "transformation",
		type: "guard",
		reference: guard,
		async: false,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement(dataset.value)) {
				_addIssue(this, "input", dataset, config$1);
				dataset.typed = false;
			}
			return dataset;
		},
	};
});
/** @line 1528 */
(function dn(r, n) {
	return {
		kind: "transformation",
		type: "guard",
		reference: dn,
		async: !1,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (e.typed && !this.requirement(e.value) && (c(this, "input", e, i), (e.typed = !1)), e);
		},
	};
});
/** @line 1536 */
({
	method(dataset, config$1) {
		if (dataset.typed && !this.requirement(dataset.value)) {
			_addIssue(this, "input", dataset, config$1);
			dataset.typed = false;
		}
		return dataset;
	},
});
/** @line 1536 */
({
	method(e, i) {
		return (e.typed && !this.requirement(e.value) && (c(this, "input", e, i), (e.typed = !1)), e);
	},
});
/** @line 1568 */
(function hash(types, message$1) {
	return {
		kind: "validation",
		type: "hash",
		reference: hash,
		expects: null,
		async: false,
		requirement: RegExp(types.map((type) => `^[a-fA-F0-9]{${HASH_LENGTHS[type]}}$`).join("|"), "u"),
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "hash", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1568 */
(function En(r, n) {
	return {
		kind: "validation",
		type: "hash",
		reference: En,
		expects: null,
		async: !1,
		requirement: RegExp(r.map((e) => `^[a-fA-F0-9]{${it[e]}}$`).join("|"), "u"),
		message: n,
		"~run"(e, i) {
			return (e.typed && !this.requirement.test(e.value) && c(this, "hash", e, i), e);
		},
	};
});
/** @line 1587 */
(function hexadecimal(message$1) {
	return {
		kind: "validation",
		type: "hexadecimal",
		reference: hexadecimal,
		async: false,
		expects: null,
		requirement: HEXADECIMAL_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "hexadecimal", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1587 */
(function An(r) {
	return {
		kind: "validation",
		type: "hexadecimal",
		reference: An,
		async: !1,
		expects: null,
		requirement: xe,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "hexadecimal", n, e), n);
		},
	};
});
/** @line 1606 */
(function hexColor(message$1) {
	return {
		kind: "validation",
		type: "hex_color",
		reference: hexColor,
		async: false,
		expects: null,
		requirement: HEX_COLOR_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "hex color", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1606 */
(function _n(r) {
	return {
		kind: "validation",
		type: "hex_color",
		reference: _n,
		async: !1,
		expects: null,
		requirement: de,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "hex color", n, e), n);
		},
	};
});
/** @line 1625 */
(function imei(message$1) {
	return {
		kind: "validation",
		type: "imei",
		reference: imei,
		async: false,
		expects: null,
		requirement(input) {
			return IMEI_REGEX.test(input) && /* @__PURE__ */ _isLuhnAlgo(input);
		},
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement(dataset.value))
				_addIssue(this, "IMEI", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1625 */
(function wn(r) {
	return {
		kind: "validation",
		type: "imei",
		reference: wn,
		async: !1,
		expects: null,
		requirement(n) {
			return Ee.test(n) && K(n);
		},
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement(n.value) && c(this, "IMEI", n, e), n);
		},
	};
});
/** @line 1625 */
(function tt(e) {
	return {
		kind: "validation",
		type: "imei",
		reference: tt,
		async: !1,
		expects: null,
		requirement: (e) => ei.test(e) && I(e),
		message: e,
		"~run"(e, t) {
			return (e.typed && !this.requirement(e.value) && w(this, "IMEI", e, t), e);
		},
	};
});
/** @line 1646 */
(function includes(requirement, message$1) {
	const expects = /* @__PURE__ */ _stringify(requirement);
	return {
		kind: "validation",
		type: "includes",
		reference: includes,
		async: false,
		expects,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !dataset.value.includes(this.requirement))
				_addIssue(this, "content", dataset, config$1, { received: `!${expects}` });
			return dataset;
		},
	};
});
/** @line 1646 */
(function Dn(r, n) {
	let e = k(r);
	return {
		kind: "validation",
		type: "includes",
		reference: Dn,
		async: !1,
		expects: e,
		requirement: r,
		message: n,
		"~run"(i, s) {
			return (
				i.typed &&
					!i.value.includes(this.requirement) &&
					c(this, "content", i, s, { received: `!${e}` }),
				i
			);
		},
	};
});
/** @line 1656 */
({
	method(dataset, config$1) {
		if (dataset.typed && !dataset.value.includes(this.requirement))
			_addIssue(this, "content", dataset, config$1, { received: `!${expects}` });
		return dataset;
	},
});
/** @line 1656 */
({
	method(i, s) {
		return (
			i.typed &&
				!i.value.includes(this.requirement) &&
				c(this, "content", i, s, { received: `!${e}` }),
			i
		);
	},
});
/** @line 1666 */
(function integer(message$1) {
	return {
		kind: "validation",
		type: "integer",
		reference: integer,
		async: false,
		expects: null,
		requirement: Number.isInteger,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement(dataset.value))
				_addIssue(this, "integer", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1666 */
(function In(r) {
	return {
		kind: "validation",
		type: "integer",
		reference: In,
		async: !1,
		expects: null,
		requirement: Number.isInteger,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement(n.value) && c(this, "integer", n, e), n);
		},
	};
});
/** @line 1685 */
(function ip(message$1) {
	return {
		kind: "validation",
		type: "ip",
		reference: ip,
		async: false,
		expects: null,
		requirement: IP_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "IP", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1685 */
(function jn(r) {
	return {
		kind: "validation",
		type: "ip",
		reference: jn,
		async: !1,
		expects: null,
		requirement: we,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "IP", n, e), n);
		},
	};
});
/** @line 1704 */
(function ipv4(message$1) {
	return {
		kind: "validation",
		type: "ipv4",
		reference: ipv4,
		async: false,
		expects: null,
		requirement: IPV4_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "IPv4", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1704 */
(function On(r) {
	return {
		kind: "validation",
		type: "ipv4",
		reference: On,
		async: !1,
		expects: null,
		requirement: Ae,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "IPv4", n, e), n);
		},
	};
});
/** @line 1723 */
(function ipv6(message$1) {
	return {
		kind: "validation",
		type: "ipv6",
		reference: ipv6,
		async: false,
		expects: null,
		requirement: IPV6_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "IPv6", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1723 */
(function Fn(r) {
	return {
		kind: "validation",
		type: "ipv6",
		reference: Fn,
		async: !1,
		expects: null,
		requirement: _e,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "IPv6", n, e), n);
		},
	};
});
/** @line 1750 */
(function _isIsbn10(input) {
	let sum = 0;
	for (let i = 0; i < 10; i++) {
		const charCode = input.charCodeAt(i);
		if (charCode === 88) sum += 10 * (10 - i);
		else if (charCode >= 48 && charCode <= 57) sum += (charCode - 48) * (10 - i);
		else return false;
	}
	return sum % 11 === 0;
});
/** @line 1750 */
(function st(r) {
	let n = 0;
	for (let e = 0; e < 10; e++) {
		let i = r.charCodeAt(e);
		if (i === 88) n += 10 * (10 - e);
		else if (i >= 48 && i <= 57) n += (i - 48) * (10 - e);
		else return !1;
	}
	return n % 11 === 0;
});
/** @line 1772 */
(function _isIsbn13(input) {
	let sum = 0;
	for (let i = 0; i < 13; i++) {
		const charCode = input.charCodeAt(i);
		if (charCode < 48 || charCode > 57) return false;
		sum += (charCode - 48) * (i % 2 === 0 ? 1 : 3);
	}
	return sum % 10 === 0;
});
/** @line 1772 */
(function tt(r) {
	let n = 0;
	for (let e = 0; e < 13; e++) {
		let i = r.charCodeAt(e);
		if (i < 48 || i > 57) return !1;
		n += (i - 48) * (e % 2 === 0 ? 1 : 3);
	}
	return n % 10 === 0;
});
/** @line 1797 */
(function isbn(message$1) {
	return {
		kind: "validation",
		type: "isbn",
		reference: isbn,
		async: false,
		expects: null,
		requirement(input) {
			const replacedInput = input.replace(ISBN_SEPARATOR_REGEX, "");
			if (ISBN_10_DETECTION_REGEX.test(replacedInput)) return _isIsbn10(replacedInput);
			else if (ISBN_13_DETECTION_REGEX.test(replacedInput)) return _isIsbn13(replacedInput);
			return false;
		},
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement(dataset.value))
				_addIssue(this, "ISBN", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1797 */
(function Pn(r) {
	return {
		kind: "validation",
		type: "isbn",
		reference: Pn,
		async: !1,
		expects: null,
		requirement(n) {
			let e = n.replace(ut, "");
			return lt.test(e) ? st(e) : ot.test(e) ? tt(e) : !1;
		},
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement(n.value) && c(this, "ISBN", n, e), n);
		},
	};
});
/** @line 1797 */
(function to(e) {
	return {
		kind: "validation",
		type: "isbn",
		reference: to,
		async: !1,
		expects: null,
		requirement(e) {
			let t = e.replace(tu, "");
			if (tl.test(t)) {
				let e = 0;
				for (let n = 0; n < 10; n++) {
					let r = t.charCodeAt(n);
					if (88 === r) e += 10 * (10 - n);
					else {
						if (!(r >= 48) || !(r <= 57)) return !1;
						e += (r - 48) * (10 - n);
					}
				}
				return e % 11 == 0;
			}
			if (tc.test(t)) {
				let e = 0;
				for (let n = 0; n < 13; n++) {
					let r = t.charCodeAt(n);
					if (r < 48 || r > 57) return !1;
					e += (r - 48) * (n % 2 == 0 ? 1 : 3);
				}
				return e % 10 == 0;
			}
			return !1;
		},
		message: e,
		"~run"(e, t) {
			return (e.typed && !this.requirement(e.value) && w(this, "ISBN", e, t), e);
		},
	};
});
/** @line 1804 */
({
	method(input) {
		const replacedInput = input.replace(ISBN_SEPARATOR_REGEX, "");
		if (ISBN_10_DETECTION_REGEX.test(replacedInput)) return _isIsbn10(replacedInput);
		else if (ISBN_13_DETECTION_REGEX.test(replacedInput)) return _isIsbn13(replacedInput);
		return false;
	},
});
/** @line 1804 */
({
	method(n) {
		let e = n.replace(ut, "");
		return lt.test(e) ? st(e) : ot.test(e) ? tt(e) : !1;
	},
});
/** @line 1821 */
(function isrc(message$1) {
	return {
		kind: "validation",
		type: "isrc",
		reference: isrc,
		async: false,
		expects: null,
		requirement: ISRC_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "ISRC", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1821 */
(function qn(r) {
	return {
		kind: "validation",
		type: "isrc",
		reference: qn,
		async: !1,
		expects: null,
		requirement: Ne,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "ISRC", n, e), n);
		},
	};
});
/** @line 1840 */
(function isoDate(message$1) {
	return {
		kind: "validation",
		type: "iso_date",
		reference: isoDate,
		async: false,
		expects: null,
		requirement: ISO_DATE_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "date", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1840 */
(function Cn(r) {
	return {
		kind: "validation",
		type: "iso_date",
		reference: Cn,
		async: !1,
		expects: null,
		requirement: De,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "date", n, e), n);
		},
	};
});
/** @line 1859 */
(function isoDateTime(message$1) {
	return {
		kind: "validation",
		type: "iso_date_time",
		reference: isoDateTime,
		async: false,
		expects: null,
		requirement: ISO_DATE_TIME_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "date-time", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1859 */
(function Nn(r) {
	return {
		kind: "validation",
		type: "iso_date_time",
		reference: Nn,
		async: !1,
		expects: null,
		requirement: Ie,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "date-time", n, e), n);
		},
	};
});
/** @line 1878 */
(function isoDateTimeSecond(message$1) {
	return {
		kind: "validation",
		type: "iso_date_time_second",
		reference: isoDateTimeSecond,
		async: false,
		expects: null,
		requirement: ISO_DATE_TIME_SECOND_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "date-time-second", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1878 */
(function Sn(r) {
	return {
		kind: "validation",
		type: "iso_date_time_second",
		reference: Sn,
		async: !1,
		expects: null,
		requirement: je,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "date-time-second", n, e), n);
		},
	};
});
/** @line 1897 */
(function isoTime(message$1) {
	return {
		kind: "validation",
		type: "iso_time",
		reference: isoTime,
		async: false,
		expects: null,
		requirement: ISO_TIME_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "time", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1897 */
(function Rn(r) {
	return {
		kind: "validation",
		type: "iso_time",
		reference: Rn,
		async: !1,
		expects: null,
		requirement: Oe,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "time", n, e), n);
		},
	};
});
/** @line 1916 */
(function isoTimeSecond(message$1) {
	return {
		kind: "validation",
		type: "iso_time_second",
		reference: isoTimeSecond,
		async: false,
		expects: null,
		requirement: ISO_TIME_SECOND_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "time-second", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1916 */
(function Mn(r) {
	return {
		kind: "validation",
		type: "iso_time_second",
		reference: Mn,
		async: !1,
		expects: null,
		requirement: Fe,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "time-second", n, e), n);
		},
	};
});
/** @line 1935 */
(function isoTimestamp(message$1) {
	return {
		kind: "validation",
		type: "iso_timestamp",
		reference: isoTimestamp,
		async: false,
		expects: null,
		requirement: ISO_TIMESTAMP_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "timestamp", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1935 */
(function zn(r) {
	return {
		kind: "validation",
		type: "iso_timestamp",
		reference: zn,
		async: !1,
		expects: null,
		requirement: Pe,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "timestamp", n, e), n);
		},
	};
});
/** @line 1954 */
(function isoWeek(message$1) {
	return {
		kind: "validation",
		type: "iso_week",
		reference: isoWeek,
		async: false,
		expects: null,
		requirement: ISO_WEEK_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "week", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1954 */
(function Gn(r) {
	return {
		kind: "validation",
		type: "iso_week",
		reference: Gn,
		async: !1,
		expects: null,
		requirement: qe,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "week", n, e), n);
		},
	};
});
/** @line 1973 */
(function jwsCompact(message$1) {
	return {
		kind: "validation",
		type: "jws_compact",
		reference: jwsCompact,
		async: false,
		expects: null,
		requirement: JWS_COMPACT_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "JWS compact", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1973 */
(function $n(r) {
	return {
		kind: "validation",
		type: "jws_compact",
		reference: $n,
		async: !1,
		expects: null,
		requirement: Ce,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "JWS compact", n, e), n);
		},
	};
});
/** @line 1992 */
(function ksuid(message$1) {
	return {
		kind: "validation",
		type: "ksuid",
		reference: ksuid,
		async: false,
		expects: null,
		requirement: KSUID_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "KSUID", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 1992 */
(function Tn(r) {
	return {
		kind: "validation",
		type: "ksuid",
		reference: Tn,
		async: !1,
		expects: null,
		requirement: Se,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "KSUID", n, e), n);
		},
	};
});
/** @line 2011 */
(function length(requirement, message$1) {
	return {
		kind: "validation",
		type: "length",
		reference: length,
		async: false,
		expects: `${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value.length !== this.requirement)
				_addIssue(this, "length", dataset, config$1, { received: `${dataset.value.length}` });
			return dataset;
		},
	};
});
/** @line 2011 */
(function Xn(r, n) {
	return {
		kind: "validation",
		type: "length",
		reference: Xn,
		async: !1,
		expects: `${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					e.value.length !== this.requirement &&
					c(this, "length", e, i, { received: `${e.value.length}` }),
				e
			);
		},
	};
});
/** @line 2020 */
({
	method(dataset, config$1) {
		if (dataset.typed && dataset.value.length !== this.requirement)
			_addIssue(this, "length", dataset, config$1, { received: `${dataset.value.length}` });
		return dataset;
	},
});
/** @line 2020 */
({
	method(e, i) {
		return (
			e.typed &&
				e.value.length !== this.requirement &&
				c(this, "length", e, i, { received: `${e.value.length}` }),
			e
		);
	},
});
/** @line 2030 */
(function ltValue(requirement, message$1) {
	return {
		kind: "validation",
		type: "lt_value",
		reference: ltValue,
		async: false,
		expects: `<${requirement instanceof Date ? requirement.toJSON() : /* @__PURE__ */ _stringify(requirement)}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !(dataset.value < this.requirement))
				_addIssue(this, "value", dataset, config$1, {
					received:
						dataset.value instanceof Date
							? dataset.value.toJSON()
							: /* @__PURE__ */ _stringify(dataset.value),
				});
			return dataset;
		},
	};
});
/** @line 2030 */
(function Ln(r, n) {
	return {
		kind: "validation",
		type: "lt_value",
		reference: Ln,
		async: !1,
		expects: `<${r instanceof Date ? r.toJSON() : k(r)}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					!(e.value < this.requirement) &&
					c(this, "value", e, i, {
						received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
					}),
				e
			);
		},
	};
});
/** @line 2039 */
({
	method(dataset, config$1) {
		if (dataset.typed && !(dataset.value < this.requirement))
			_addIssue(this, "value", dataset, config$1, {
				received:
					dataset.value instanceof Date
						? dataset.value.toJSON()
						: /* @__PURE__ */ _stringify(dataset.value),
			});
		return dataset;
	},
});
/** @line 2039 */
({
	method(e, i) {
		return (
			e.typed &&
				!(e.value < this.requirement) &&
				c(this, "value", e, i, {
					received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
				}),
			e
		);
	},
});
/** @line 2049 */
(function mac(message$1) {
	return {
		kind: "validation",
		type: "mac",
		reference: mac,
		async: false,
		expects: null,
		requirement: MAC_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "MAC", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 2049 */
(function Zn(r) {
	return {
		kind: "validation",
		type: "mac",
		reference: Zn,
		async: !1,
		expects: null,
		requirement: ze,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "MAC", n, e), n);
		},
	};
});
/** @line 2068 */
(function mac48(message$1) {
	return {
		kind: "validation",
		type: "mac48",
		reference: mac48,
		async: false,
		expects: null,
		requirement: MAC48_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "48-bit MAC", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 2068 */
(function Vn(r) {
	return {
		kind: "validation",
		type: "mac48",
		reference: Vn,
		async: !1,
		expects: null,
		requirement: Re,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "48-bit MAC", n, e), n);
		},
	};
});
/** @line 2087 */
(function mac64(message$1) {
	return {
		kind: "validation",
		type: "mac64",
		reference: mac64,
		async: false,
		expects: null,
		requirement: MAC64_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "64-bit MAC", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 2087 */
(function Jn(r) {
	return {
		kind: "validation",
		type: "mac64",
		reference: Jn,
		async: !1,
		expects: null,
		requirement: Me,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "64-bit MAC", n, e), n);
		},
	};
});
/** @line 2106 */
(function mapItems(operation) {
	return {
		kind: "transformation",
		type: "map_items",
		reference: mapItems,
		async: false,
		operation,
		"~run"(dataset) {
			dataset.value = dataset.value.map(this.operation);
			return dataset;
		},
	};
});
/** @line 2106 */
(function Bn(r) {
	return {
		kind: "transformation",
		type: "map_items",
		reference: Bn,
		async: !1,
		operation: r,
		"~run"(n) {
			return ((n.value = n.value.map(this.operation)), n);
		},
	};
});
/** @line 2123 */
(function maxBytes(requirement, message$1) {
	return {
		kind: "validation",
		type: "max_bytes",
		reference: maxBytes,
		async: false,
		expects: `<=${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const length$1 = /* @__PURE__ */ _getByteCount(dataset.value);
				if (length$1 > this.requirement)
					_addIssue(this, "bytes", dataset, config$1, { received: `${length$1}` });
			}
			return dataset;
		},
	};
});
/** @line 2123 */
(function Un(r, n) {
	return {
		kind: "validation",
		type: "max_bytes",
		reference: Un,
		async: !1,
		expects: `<=${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (e.typed) {
				let s = q(e.value);
				s > this.requirement && c(this, "bytes", e, i, { received: `${s}` });
			}
			return e;
		},
	};
});
/** @line 2132 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const length$1 = /* @__PURE__ */ _getByteCount(dataset.value);
			if (length$1 > this.requirement)
				_addIssue(this, "bytes", dataset, config$1, { received: `${length$1}` });
		}
		return dataset;
	},
});
/** @line 2132 */
({
	method(e, i) {
		if (e.typed) {
			let s = q(e.value);
			s > this.requirement && c(this, "bytes", e, i, { received: `${s}` });
		}
		return e;
	},
});
/** @line 2145 */
(function maxCodePoints(requirement, message$1) {
	return {
		kind: "validation",
		type: "max_code_points",
		reference: maxCodePoints,
		async: false,
		expects: `<=${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const count = /* @__PURE__ */ _getCodePointCount(dataset.value);
				if (count > this.requirement)
					_addIssue(this, "code points", dataset, config$1, { received: `${count}` });
			}
			return dataset;
		},
	};
});
/** @line 2145 */
(function Wn(r, n) {
	return {
		kind: "validation",
		type: "max_code_points",
		reference: Wn,
		async: !1,
		expects: `<=${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (e.typed) {
				let s = C(e.value);
				s > this.requirement && c(this, "code points", e, i, { received: `${s}` });
			}
			return e;
		},
	};
});
/** @line 2154 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const count = /* @__PURE__ */ _getCodePointCount(dataset.value);
			if (count > this.requirement)
				_addIssue(this, "code points", dataset, config$1, { received: `${count}` });
		}
		return dataset;
	},
});
/** @line 2154 */
({
	method(e, i) {
		if (e.typed) {
			let s = C(e.value);
			s > this.requirement && c(this, "code points", e, i, { received: `${s}` });
		}
		return e;
	},
});
/** @line 2167 */
(function maxEntries(requirement, message$1) {
	return {
		kind: "validation",
		type: "max_entries",
		reference: maxEntries,
		async: false,
		expects: `<=${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (!dataset.typed) return dataset;
			const count = Object.keys(dataset.value).length;
			if (dataset.typed && count > this.requirement)
				_addIssue(this, "entries", dataset, config$1, { received: `${count}` });
			return dataset;
		},
	};
});
/** @line 2167 */
(function Kn(r, n) {
	return {
		kind: "validation",
		type: "max_entries",
		reference: Kn,
		async: !1,
		expects: `<=${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (!e.typed) return e;
			let s = Object.keys(e.value).length;
			return (e.typed && s > this.requirement && c(this, "entries", e, i, { received: `${s}` }), e);
		},
	};
});
/** @line 2176 */
({
	method(dataset, config$1) {
		if (!dataset.typed) return dataset;
		const count = Object.keys(dataset.value).length;
		if (dataset.typed && count > this.requirement)
			_addIssue(this, "entries", dataset, config$1, { received: `${count}` });
		return dataset;
	},
});
/** @line 2176 */
({
	method(e, i) {
		if (!e.typed) return e;
		let s = Object.keys(e.value).length;
		return (e.typed && s > this.requirement && c(this, "entries", e, i, { received: `${s}` }), e);
	},
});
/** @line 2188 */
(function maxGraphemes(requirement, message$1) {
	return {
		kind: "validation",
		type: "max_graphemes",
		reference: maxGraphemes,
		async: false,
		expects: `<=${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const count = /* @__PURE__ */ _getGraphemeCount(dataset.value);
				if (count > this.requirement)
					_addIssue(this, "graphemes", dataset, config$1, { received: `${count}` });
			}
			return dataset;
		},
	};
});
/** @line 2188 */
(function Hn(r, n) {
	return {
		kind: "validation",
		type: "max_graphemes",
		reference: Hn,
		async: !1,
		expects: `<=${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (e.typed) {
				let s = N(e.value);
				s > this.requirement && c(this, "graphemes", e, i, { received: `${s}` });
			}
			return e;
		},
	};
});
/** @line 2197 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const count = /* @__PURE__ */ _getGraphemeCount(dataset.value);
			if (count > this.requirement)
				_addIssue(this, "graphemes", dataset, config$1, { received: `${count}` });
		}
		return dataset;
	},
});
/** @line 2197 */
({
	method(e, i) {
		if (e.typed) {
			let s = N(e.value);
			s > this.requirement && c(this, "graphemes", e, i, { received: `${s}` });
		}
		return e;
	},
});
/** @line 2210 */
(function maxLength(requirement, message$1) {
	return {
		kind: "validation",
		type: "max_length",
		reference: maxLength,
		async: false,
		expects: `<=${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value.length > this.requirement)
				_addIssue(this, "length", dataset, config$1, { received: `${dataset.value.length}` });
			return dataset;
		},
	};
});
/** @line 2210 */
(function Yn(r, n) {
	return {
		kind: "validation",
		type: "max_length",
		reference: Yn,
		async: !1,
		expects: `<=${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					e.value.length > this.requirement &&
					c(this, "length", e, i, { received: `${e.value.length}` }),
				e
			);
		},
	};
});
/** @line 2219 */
({
	method(dataset, config$1) {
		if (dataset.typed && dataset.value.length > this.requirement)
			_addIssue(this, "length", dataset, config$1, { received: `${dataset.value.length}` });
		return dataset;
	},
});
/** @line 2219 */
({
	method(e, i) {
		return (
			e.typed &&
				e.value.length > this.requirement &&
				c(this, "length", e, i, { received: `${e.value.length}` }),
			e
		);
	},
});
/** @line 2229 */
(function maxSize(requirement, message$1) {
	return {
		kind: "validation",
		type: "max_size",
		reference: maxSize,
		async: false,
		expects: `<=${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value.size > this.requirement)
				_addIssue(this, "size", dataset, config$1, { received: `${dataset.value.size}` });
			return dataset;
		},
	};
});
/** @line 2229 */
(function Qn(r, n) {
	return {
		kind: "validation",
		type: "max_size",
		reference: Qn,
		async: !1,
		expects: `<=${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					e.value.size > this.requirement &&
					c(this, "size", e, i, { received: `${e.value.size}` }),
				e
			);
		},
	};
});
/** @line 2238 */
({
	method(dataset, config$1) {
		if (dataset.typed && dataset.value.size > this.requirement)
			_addIssue(this, "size", dataset, config$1, { received: `${dataset.value.size}` });
		return dataset;
	},
});
/** @line 2238 */
({
	method(e, i) {
		return (
			e.typed &&
				e.value.size > this.requirement &&
				c(this, "size", e, i, { received: `${e.value.size}` }),
			e
		);
	},
});
/** @line 2248 */
(function maxValue(requirement, message$1) {
	return {
		kind: "validation",
		type: "max_value",
		reference: maxValue,
		async: false,
		expects: `<=${requirement instanceof Date ? requirement.toJSON() : /* @__PURE__ */ _stringify(requirement)}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !(dataset.value <= this.requirement))
				_addIssue(this, "value", dataset, config$1, {
					received:
						dataset.value instanceof Date
							? dataset.value.toJSON()
							: /* @__PURE__ */ _stringify(dataset.value),
				});
			return dataset;
		},
	};
});
/** @line 2248 */
(function er(r, n) {
	return {
		kind: "validation",
		type: "max_value",
		reference: er,
		async: !1,
		expects: `<=${r instanceof Date ? r.toJSON() : k(r)}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					!(e.value <= this.requirement) &&
					c(this, "value", e, i, {
						received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
					}),
				e
			);
		},
	};
});
/** @line 2257 */
({
	method(dataset, config$1) {
		if (dataset.typed && !(dataset.value <= this.requirement))
			_addIssue(this, "value", dataset, config$1, {
				received:
					dataset.value instanceof Date
						? dataset.value.toJSON()
						: /* @__PURE__ */ _stringify(dataset.value),
			});
		return dataset;
	},
});
/** @line 2257 */
({
	method(e, i) {
		return (
			e.typed &&
				!(e.value <= this.requirement) &&
				c(this, "value", e, i, {
					received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
				}),
			e
		);
	},
});
/** @line 2267 */
(function maxWords(locales, requirement, message$1) {
	return {
		kind: "validation",
		type: "max_words",
		reference: maxWords,
		async: false,
		expects: `<=${requirement}`,
		locales,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const count = /* @__PURE__ */ _getWordCount(this.locales, dataset.value);
				if (count > this.requirement)
					_addIssue(this, "words", dataset, config$1, { received: `${count}` });
			}
			return dataset;
		},
	};
});
/** @line 2267 */
(function nr(r, n, e) {
	return {
		kind: "validation",
		type: "max_words",
		reference: nr,
		async: !1,
		expects: `<=${n}`,
		locales: r,
		requirement: n,
		message: e,
		"~run"(i, s) {
			if (i.typed) {
				let t = S(this.locales, i.value);
				t > this.requirement && c(this, "words", i, s, { received: `${t}` });
			}
			return i;
		},
	};
});
/** @line 2277 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const count = /* @__PURE__ */ _getWordCount(this.locales, dataset.value);
			if (count > this.requirement)
				_addIssue(this, "words", dataset, config$1, { received: `${count}` });
		}
		return dataset;
	},
});
/** @line 2277 */
({
	method(i, s) {
		if (i.typed) {
			let t = S(this.locales, i.value);
			t > this.requirement && c(this, "words", i, s, { received: `${t}` });
		}
		return i;
	},
});
/** @line 2309 */
(function mimeType(requirement, message$1) {
	return {
		kind: "validation",
		type: "mime_type",
		reference: mimeType,
		async: false,
		expects: /* @__PURE__ */ _joinExpects(
			requirement.map((option) => `"${option}"`),
			"|",
		),
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.includes(dataset.value.type))
				_addIssue(this, "MIME type", dataset, config$1, { received: `"${dataset.value.type}"` });
			return dataset;
		},
	};
});
/** @line 2309 */
(function ir(r, n) {
	return {
		kind: "validation",
		type: "mime_type",
		reference: ir,
		async: !1,
		expects: x(
			r.map((e) => `"${e}"`),
			"|",
		),
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					!this.requirement.includes(e.value.type) &&
					c(this, "MIME type", e, i, { received: `"${e.value.type}"` }),
				e
			);
		},
	};
});
/** @line 2318 */
({
	method(dataset, config$1) {
		if (dataset.typed && !this.requirement.includes(dataset.value.type))
			_addIssue(this, "MIME type", dataset, config$1, { received: `"${dataset.value.type}"` });
		return dataset;
	},
});
/** @line 2318 */
({
	method(e, i) {
		return (
			e.typed &&
				!this.requirement.includes(e.value.type) &&
				c(this, "MIME type", e, i, { received: `"${e.value.type}"` }),
			e
		);
	},
});
/** @line 2328 */
(function minBytes(requirement, message$1) {
	return {
		kind: "validation",
		type: "min_bytes",
		reference: minBytes,
		async: false,
		expects: `>=${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const length$1 = /* @__PURE__ */ _getByteCount(dataset.value);
				if (length$1 < this.requirement)
					_addIssue(this, "bytes", dataset, config$1, { received: `${length$1}` });
			}
			return dataset;
		},
	};
});
/** @line 2328 */
(function sr(r, n) {
	return {
		kind: "validation",
		type: "min_bytes",
		reference: sr,
		async: !1,
		expects: `>=${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (e.typed) {
				let s = q(e.value);
				s < this.requirement && c(this, "bytes", e, i, { received: `${s}` });
			}
			return e;
		},
	};
});
/** @line 2337 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const length$1 = /* @__PURE__ */ _getByteCount(dataset.value);
			if (length$1 < this.requirement)
				_addIssue(this, "bytes", dataset, config$1, { received: `${length$1}` });
		}
		return dataset;
	},
});
/** @line 2337 */
({
	method(e, i) {
		if (e.typed) {
			let s = q(e.value);
			s < this.requirement && c(this, "bytes", e, i, { received: `${s}` });
		}
		return e;
	},
});
/** @line 2350 */
(function minCodePoints(requirement, message$1) {
	return {
		kind: "validation",
		type: "min_code_points",
		reference: minCodePoints,
		async: false,
		expects: `>=${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const count = /* @__PURE__ */ _getCodePointCount(dataset.value);
				if (count < this.requirement)
					_addIssue(this, "code points", dataset, config$1, { received: `${count}` });
			}
			return dataset;
		},
	};
});
/** @line 2350 */
(function tr(r, n) {
	return {
		kind: "validation",
		type: "min_code_points",
		reference: tr,
		async: !1,
		expects: `>=${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (e.typed) {
				let s = C(e.value);
				s < this.requirement && c(this, "code points", e, i, { received: `${s}` });
			}
			return e;
		},
	};
});
/** @line 2359 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const count = /* @__PURE__ */ _getCodePointCount(dataset.value);
			if (count < this.requirement)
				_addIssue(this, "code points", dataset, config$1, { received: `${count}` });
		}
		return dataset;
	},
});
/** @line 2359 */
({
	method(e, i) {
		if (e.typed) {
			let s = C(e.value);
			s < this.requirement && c(this, "code points", e, i, { received: `${s}` });
		}
		return e;
	},
});
/** @line 2372 */
(function minEntries(requirement, message$1) {
	return {
		kind: "validation",
		type: "min_entries",
		reference: minEntries,
		async: false,
		expects: `>=${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (!dataset.typed) return dataset;
			const count = Object.keys(dataset.value).length;
			if (dataset.typed && count < this.requirement)
				_addIssue(this, "entries", dataset, config$1, { received: `${count}` });
			return dataset;
		},
	};
});
/** @line 2372 */
(function ur(r, n) {
	return {
		kind: "validation",
		type: "min_entries",
		reference: ur,
		async: !1,
		expects: `>=${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (!e.typed) return e;
			let s = Object.keys(e.value).length;
			return (e.typed && s < this.requirement && c(this, "entries", e, i, { received: `${s}` }), e);
		},
	};
});
/** @line 2381 */
({
	method(dataset, config$1) {
		if (!dataset.typed) return dataset;
		const count = Object.keys(dataset.value).length;
		if (dataset.typed && count < this.requirement)
			_addIssue(this, "entries", dataset, config$1, { received: `${count}` });
		return dataset;
	},
});
/** @line 2381 */
({
	method(e, i) {
		if (!e.typed) return e;
		let s = Object.keys(e.value).length;
		return (e.typed && s < this.requirement && c(this, "entries", e, i, { received: `${s}` }), e);
	},
});
/** @line 2393 */
(function minGraphemes(requirement, message$1) {
	return {
		kind: "validation",
		type: "min_graphemes",
		reference: minGraphemes,
		async: false,
		expects: `>=${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const count = /* @__PURE__ */ _getGraphemeCount(dataset.value);
				if (count < this.requirement)
					_addIssue(this, "graphemes", dataset, config$1, { received: `${count}` });
			}
			return dataset;
		},
	};
});
/** @line 2393 */
(function lr(r, n) {
	return {
		kind: "validation",
		type: "min_graphemes",
		reference: lr,
		async: !1,
		expects: `>=${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (e.typed) {
				let s = N(e.value);
				s < this.requirement && c(this, "graphemes", e, i, { received: `${s}` });
			}
			return e;
		},
	};
});
/** @line 2402 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const count = /* @__PURE__ */ _getGraphemeCount(dataset.value);
			if (count < this.requirement)
				_addIssue(this, "graphemes", dataset, config$1, { received: `${count}` });
		}
		return dataset;
	},
});
/** @line 2402 */
({
	method(e, i) {
		if (e.typed) {
			let s = N(e.value);
			s < this.requirement && c(this, "graphemes", e, i, { received: `${s}` });
		}
		return e;
	},
});
/** @line 2415 */
(function minLength(requirement, message$1) {
	return {
		kind: "validation",
		type: "min_length",
		reference: minLength,
		async: false,
		expects: `>=${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value.length < this.requirement)
				_addIssue(this, "length", dataset, config$1, { received: `${dataset.value.length}` });
			return dataset;
		},
	};
});
/** @line 2415 */
(function or(r, n) {
	return {
		kind: "validation",
		type: "min_length",
		reference: or,
		async: !1,
		expects: `>=${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					e.value.length < this.requirement &&
					c(this, "length", e, i, { received: `${e.value.length}` }),
				e
			);
		},
	};
});
/** @line 2424 */
({
	method(dataset, config$1) {
		if (dataset.typed && dataset.value.length < this.requirement)
			_addIssue(this, "length", dataset, config$1, { received: `${dataset.value.length}` });
		return dataset;
	},
});
/** @line 2424 */
({
	method(e, i) {
		return (
			e.typed &&
				e.value.length < this.requirement &&
				c(this, "length", e, i, { received: `${e.value.length}` }),
			e
		);
	},
});
/** @line 2434 */
(function minSize(requirement, message$1) {
	return {
		kind: "validation",
		type: "min_size",
		reference: minSize,
		async: false,
		expects: `>=${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value.size < this.requirement)
				_addIssue(this, "size", dataset, config$1, { received: `${dataset.value.size}` });
			return dataset;
		},
	};
});
/** @line 2434 */
(function cr(r, n) {
	return {
		kind: "validation",
		type: "min_size",
		reference: cr,
		async: !1,
		expects: `>=${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					e.value.size < this.requirement &&
					c(this, "size", e, i, { received: `${e.value.size}` }),
				e
			);
		},
	};
});
/** @line 2443 */
({
	method(dataset, config$1) {
		if (dataset.typed && dataset.value.size < this.requirement)
			_addIssue(this, "size", dataset, config$1, { received: `${dataset.value.size}` });
		return dataset;
	},
});
/** @line 2443 */
({
	method(e, i) {
		return (
			e.typed &&
				e.value.size < this.requirement &&
				c(this, "size", e, i, { received: `${e.value.size}` }),
			e
		);
	},
});
/** @line 2453 */
(function minValue(requirement, message$1) {
	return {
		kind: "validation",
		type: "min_value",
		reference: minValue,
		async: false,
		expects: `>=${requirement instanceof Date ? requirement.toJSON() : /* @__PURE__ */ _stringify(requirement)}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !(dataset.value >= this.requirement))
				_addIssue(this, "value", dataset, config$1, {
					received:
						dataset.value instanceof Date
							? dataset.value.toJSON()
							: /* @__PURE__ */ _stringify(dataset.value),
				});
			return dataset;
		},
	};
});
/** @line 2453 */
(function fr(r, n) {
	return {
		kind: "validation",
		type: "min_value",
		reference: fr,
		async: !1,
		expects: `>=${r instanceof Date ? r.toJSON() : k(r)}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					!(e.value >= this.requirement) &&
					c(this, "value", e, i, {
						received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
					}),
				e
			);
		},
	};
});
/** @line 2462 */
({
	method(dataset, config$1) {
		if (dataset.typed && !(dataset.value >= this.requirement))
			_addIssue(this, "value", dataset, config$1, {
				received:
					dataset.value instanceof Date
						? dataset.value.toJSON()
						: /* @__PURE__ */ _stringify(dataset.value),
			});
		return dataset;
	},
});
/** @line 2462 */
({
	method(e, i) {
		return (
			e.typed &&
				!(e.value >= this.requirement) &&
				c(this, "value", e, i, {
					received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
				}),
			e
		);
	},
});
/** @line 2472 */
(function minWords(locales, requirement, message$1) {
	return {
		kind: "validation",
		type: "min_words",
		reference: minWords,
		async: false,
		expects: `>=${requirement}`,
		locales,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const count = /* @__PURE__ */ _getWordCount(this.locales, dataset.value);
				if (count < this.requirement)
					_addIssue(this, "words", dataset, config$1, { received: `${count}` });
			}
			return dataset;
		},
	};
});
/** @line 2472 */
(function pr(r, n, e) {
	return {
		kind: "validation",
		type: "min_words",
		reference: pr,
		async: !1,
		expects: `>=${n}`,
		locales: r,
		requirement: n,
		message: e,
		"~run"(i, s) {
			if (i.typed) {
				let t = S(this.locales, i.value);
				t < this.requirement && c(this, "words", i, s, { received: `${t}` });
			}
			return i;
		},
	};
});
/** @line 2482 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const count = /* @__PURE__ */ _getWordCount(this.locales, dataset.value);
			if (count < this.requirement)
				_addIssue(this, "words", dataset, config$1, { received: `${count}` });
		}
		return dataset;
	},
});
/** @line 2482 */
({
	method(i, s) {
		if (i.typed) {
			let t = S(this.locales, i.value);
			t < this.requirement && c(this, "words", i, s, { received: `${t}` });
		}
		return i;
	},
});
/** @line 2495 */
(function multipleOf(requirement, message$1) {
	return {
		kind: "validation",
		type: "multiple_of",
		reference: multipleOf,
		async: false,
		expects: `%${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value % this.requirement != 0)
				_addIssue(this, "multiple", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 2495 */
(function yr(r, n) {
	return {
		kind: "validation",
		type: "multiple_of",
		reference: yr,
		async: !1,
		expects: `%${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (e.typed && e.value % this.requirement != 0 && c(this, "multiple", e, i), e);
		},
	};
});
/** @line 2514 */
(function nanoid(message$1) {
	return {
		kind: "validation",
		type: "nanoid",
		reference: nanoid,
		async: false,
		expects: null,
		requirement: NANO_ID_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "Nano ID", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 2514 */
(function ar(r) {
	return {
		kind: "validation",
		type: "nanoid",
		reference: ar,
		async: !1,
		expects: null,
		requirement: Ge,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "Nano ID", n, e), n);
		},
	};
});
/** @line 2533 */
(function nonEmpty(message$1) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: nonEmpty,
		async: false,
		expects: "!0",
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value.length === 0)
				_addIssue(this, "length", dataset, config$1, { received: "0" });
			return dataset;
		},
	};
});
/** @line 2533 */
(function hr(r) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: hr,
		async: !1,
		expects: "!0",
		message: r,
		"~run"(n, e) {
			return (n.typed && n.value.length === 0 && c(this, "length", n, e, { received: "0" }), n);
		},
	};
});
/** @line 2533 */
(function tV(e) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: tV,
		async: !1,
		expects: "!0",
		message: e,
		"~run"(e, t) {
			return (e.typed && 0 === e.value.length && w(this, "length", e, t, { received: "0" }), e);
		},
	};
});
/** @line 2551 */
(function nonTrimmed(message$1) {
	return {
		kind: "validation",
		type: "non_trimmed",
		reference: nonTrimmed,
		async: false,
		expects: null,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value === dataset.value.trim())
				_addIssue(this, "whitespace", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 2551 */
(function vr(r) {
	return {
		kind: "validation",
		type: "non_trimmed",
		reference: vr,
		async: !1,
		expects: null,
		message: r,
		"~run"(n, e) {
			return (n.typed && n.value === n.value.trim() && c(this, "whitespace", n, e), n);
		},
	};
});
/** @line 2569 */
(function normalize(form) {
	return {
		kind: "transformation",
		type: "normalize",
		reference: normalize,
		async: false,
		form,
		"~run"(dataset) {
			dataset.value = dataset.value.normalize(this.form);
			return dataset;
		},
	};
});
/** @line 2569 */
(function mr(r) {
	return {
		kind: "transformation",
		type: "normalize",
		reference: mr,
		async: !1,
		form: r,
		"~run"(n) {
			return ((n.value = n.value.normalize(this.form)), n);
		},
	};
});
/** @line 2586 */
(function notBytes(requirement, message$1) {
	return {
		kind: "validation",
		type: "not_bytes",
		reference: notBytes,
		async: false,
		expects: `!${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const length$1 = /* @__PURE__ */ _getByteCount(dataset.value);
				if (length$1 === this.requirement)
					_addIssue(this, "bytes", dataset, config$1, { received: `${length$1}` });
			}
			return dataset;
		},
	};
});
/** @line 2586 */
(function kr(r, n) {
	return {
		kind: "validation",
		type: "not_bytes",
		reference: kr,
		async: !1,
		expects: `!${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (e.typed) {
				let s = q(e.value);
				s === this.requirement && c(this, "bytes", e, i, { received: `${s}` });
			}
			return e;
		},
	};
});
/** @line 2595 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const length$1 = /* @__PURE__ */ _getByteCount(dataset.value);
			if (length$1 === this.requirement)
				_addIssue(this, "bytes", dataset, config$1, { received: `${length$1}` });
		}
		return dataset;
	},
});
/** @line 2595 */
({
	method(e, i) {
		if (e.typed) {
			let s = q(e.value);
			s === this.requirement && c(this, "bytes", e, i, { received: `${s}` });
		}
		return e;
	},
});
/** @line 2608 */
(function notCodePoints(requirement, message$1) {
	return {
		kind: "validation",
		type: "not_code_points",
		reference: notCodePoints,
		async: false,
		expects: `!${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const count = /* @__PURE__ */ _getCodePointCount(dataset.value);
				if (count === this.requirement)
					_addIssue(this, "code points", dataset, config$1, { received: `${count}` });
			}
			return dataset;
		},
	};
});
/** @line 2608 */
(function br(r, n) {
	return {
		kind: "validation",
		type: "not_code_points",
		reference: br,
		async: !1,
		expects: `!${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (e.typed) {
				let s = C(e.value);
				s === this.requirement && c(this, "code points", e, i, { received: `${s}` });
			}
			return e;
		},
	};
});
/** @line 2617 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const count = /* @__PURE__ */ _getCodePointCount(dataset.value);
			if (count === this.requirement)
				_addIssue(this, "code points", dataset, config$1, { received: `${count}` });
		}
		return dataset;
	},
});
/** @line 2617 */
({
	method(e, i) {
		if (e.typed) {
			let s = C(e.value);
			s === this.requirement && c(this, "code points", e, i, { received: `${s}` });
		}
		return e;
	},
});
/** @line 2630 */
(function notEntries(requirement, message$1) {
	return {
		kind: "validation",
		type: "not_entries",
		reference: notEntries,
		async: false,
		expects: `!${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (!dataset.typed) return dataset;
			const count = Object.keys(dataset.value).length;
			if (dataset.typed && count === this.requirement)
				_addIssue(this, "entries", dataset, config$1, { received: `${count}` });
			return dataset;
		},
	};
});
/** @line 2630 */
(function gr(r, n) {
	return {
		kind: "validation",
		type: "not_entries",
		reference: gr,
		async: !1,
		expects: `!${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (!e.typed) return e;
			let s = Object.keys(e.value).length;
			return (
				e.typed && s === this.requirement && c(this, "entries", e, i, { received: `${s}` }), e
			);
		},
	};
});
/** @line 2639 */
({
	method(dataset, config$1) {
		if (!dataset.typed) return dataset;
		const count = Object.keys(dataset.value).length;
		if (dataset.typed && count === this.requirement)
			_addIssue(this, "entries", dataset, config$1, { received: `${count}` });
		return dataset;
	},
});
/** @line 2639 */
({
	method(e, i) {
		if (!e.typed) return e;
		let s = Object.keys(e.value).length;
		return (e.typed && s === this.requirement && c(this, "entries", e, i, { received: `${s}` }), e);
	},
});
/** @line 2651 */
(function notGraphemes(requirement, message$1) {
	return {
		kind: "validation",
		type: "not_graphemes",
		reference: notGraphemes,
		async: false,
		expects: `!${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const count = /* @__PURE__ */ _getGraphemeCount(dataset.value);
				if (count === this.requirement)
					_addIssue(this, "graphemes", dataset, config$1, { received: `${count}` });
			}
			return dataset;
		},
	};
});
/** @line 2651 */
(function xr(r, n) {
	return {
		kind: "validation",
		type: "not_graphemes",
		reference: xr,
		async: !1,
		expects: `!${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			if (e.typed) {
				let s = N(e.value);
				s === this.requirement && c(this, "graphemes", e, i, { received: `${s}` });
			}
			return e;
		},
	};
});
/** @line 2660 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const count = /* @__PURE__ */ _getGraphemeCount(dataset.value);
			if (count === this.requirement)
				_addIssue(this, "graphemes", dataset, config$1, { received: `${count}` });
		}
		return dataset;
	},
});
/** @line 2660 */
({
	method(e, i) {
		if (e.typed) {
			let s = N(e.value);
			s === this.requirement && c(this, "graphemes", e, i, { received: `${s}` });
		}
		return e;
	},
});
/** @line 2673 */
(function notLength(requirement, message$1) {
	return {
		kind: "validation",
		type: "not_length",
		reference: notLength,
		async: false,
		expects: `!${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value.length === this.requirement)
				_addIssue(this, "length", dataset, config$1, { received: `${dataset.value.length}` });
			return dataset;
		},
	};
});
/** @line 2673 */
(function dr(r, n) {
	return {
		kind: "validation",
		type: "not_length",
		reference: dr,
		async: !1,
		expects: `!${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					e.value.length === this.requirement &&
					c(this, "length", e, i, { received: `${e.value.length}` }),
				e
			);
		},
	};
});
/** @line 2682 */
({
	method(dataset, config$1) {
		if (dataset.typed && dataset.value.length === this.requirement)
			_addIssue(this, "length", dataset, config$1, { received: `${dataset.value.length}` });
		return dataset;
	},
});
/** @line 2682 */
({
	method(e, i) {
		return (
			e.typed &&
				e.value.length === this.requirement &&
				c(this, "length", e, i, { received: `${e.value.length}` }),
			e
		);
	},
});
/** @line 2692 */
(function notSize(requirement, message$1) {
	return {
		kind: "validation",
		type: "not_size",
		reference: notSize,
		async: false,
		expects: `!${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value.size === this.requirement)
				_addIssue(this, "size", dataset, config$1, { received: `${dataset.value.size}` });
			return dataset;
		},
	};
});
/** @line 2692 */
(function Er(r, n) {
	return {
		kind: "validation",
		type: "not_size",
		reference: Er,
		async: !1,
		expects: `!${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					e.value.size === this.requirement &&
					c(this, "size", e, i, { received: `${e.value.size}` }),
				e
			);
		},
	};
});
/** @line 2701 */
({
	method(dataset, config$1) {
		if (dataset.typed && dataset.value.size === this.requirement)
			_addIssue(this, "size", dataset, config$1, { received: `${dataset.value.size}` });
		return dataset;
	},
});
/** @line 2701 */
({
	method(e, i) {
		return (
			e.typed &&
				e.value.size === this.requirement &&
				c(this, "size", e, i, { received: `${e.value.size}` }),
			e
		);
	},
});
/** @line 2711 */
(function notValue(requirement, message$1) {
	return {
		kind: "validation",
		type: "not_value",
		reference: notValue,
		async: false,
		expects:
			requirement instanceof Date
				? `!${requirement.toJSON()}`
				: `!${/* @__PURE__ */ _stringify(requirement)}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && /* @__PURE__ */ _isValueMatch(this.requirement, dataset.value))
				_addIssue(this, "value", dataset, config$1, {
					received:
						dataset.value instanceof Date
							? dataset.value.toJSON()
							: /* @__PURE__ */ _stringify(dataset.value),
				});
			return dataset;
		},
	};
});
/** @line 2711 */
(function Ar(r, n) {
	return {
		kind: "validation",
		type: "not_value",
		reference: Ar,
		async: !1,
		expects: r instanceof Date ? `!${r.toJSON()}` : `!${k(r)}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					R(this.requirement, e.value) &&
					c(this, "value", e, i, {
						received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
					}),
				e
			);
		},
	};
});
/** @line 2720 */
({
	method(dataset, config$1) {
		if (dataset.typed && /* @__PURE__ */ _isValueMatch(this.requirement, dataset.value))
			_addIssue(this, "value", dataset, config$1, {
				received:
					dataset.value instanceof Date
						? dataset.value.toJSON()
						: /* @__PURE__ */ _stringify(dataset.value),
			});
		return dataset;
	},
});
/** @line 2720 */
({
	method(e, i) {
		return (
			e.typed &&
				R(this.requirement, e.value) &&
				c(this, "value", e, i, {
					received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
				}),
			e
		);
	},
});
/** @line 2730 */
(function notValues(requirement, message$1) {
	return {
		kind: "validation",
		type: "not_values",
		reference: notValues,
		async: false,
		expects: `!${
			/* @__PURE__ */ _joinExpects(
				requirement.map((value$1) =>
					value$1 instanceof Date ? value$1.toJSON() : /* @__PURE__ */ _stringify(value$1),
				),
				"|",
			)
		}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (
				dataset.typed &&
				this.requirement.some((requirement$1) =>
					/* @__PURE__ */ _isValueMatch(requirement$1, dataset.value),
				)
			)
				_addIssue(this, "value", dataset, config$1, {
					received:
						dataset.value instanceof Date
							? dataset.value.toJSON()
							: /* @__PURE__ */ _stringify(dataset.value),
				});
			return dataset;
		},
	};
});
/** @line 2730 */
(function _r(r, n) {
	return {
		kind: "validation",
		type: "not_values",
		reference: _r,
		async: !1,
		expects: `!${x(
			r.map((e) => (e instanceof Date ? e.toJSON() : k(e))),
			"|",
		)}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					this.requirement.some((s) => R(s, e.value)) &&
					c(this, "value", e, i, {
						received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
					}),
				e
			);
		},
	};
});
/** @line 2739 */
({
	method(dataset, config$1) {
		if (
			dataset.typed &&
			this.requirement.some((requirement$1) =>
				/* @__PURE__ */ _isValueMatch(requirement$1, dataset.value),
			)
		)
			_addIssue(this, "value", dataset, config$1, {
				received:
					dataset.value instanceof Date
						? dataset.value.toJSON()
						: /* @__PURE__ */ _stringify(dataset.value),
			});
		return dataset;
	},
});
/** @line 2739 */
({
	method(e, i) {
		return (
			e.typed &&
				this.requirement.some((s) => R(s, e.value)) &&
				c(this, "value", e, i, {
					received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
				}),
			e
		);
	},
});
/** @line 2749 */
(function notWords(locales, requirement, message$1) {
	return {
		kind: "validation",
		type: "not_words",
		reference: notWords,
		async: false,
		expects: `!${requirement}`,
		locales,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const count = /* @__PURE__ */ _getWordCount(this.locales, dataset.value);
				if (count === this.requirement)
					_addIssue(this, "words", dataset, config$1, { received: `${count}` });
			}
			return dataset;
		},
	};
});
/** @line 2749 */
(function wr(r, n, e) {
	return {
		kind: "validation",
		type: "not_words",
		reference: wr,
		async: !1,
		expects: `!${n}`,
		locales: r,
		requirement: n,
		message: e,
		"~run"(i, s) {
			if (i.typed) {
				let t = S(this.locales, i.value);
				t === this.requirement && c(this, "words", i, s, { received: `${t}` });
			}
			return i;
		},
	};
});
/** @line 2759 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const count = /* @__PURE__ */ _getWordCount(this.locales, dataset.value);
			if (count === this.requirement)
				_addIssue(this, "words", dataset, config$1, { received: `${count}` });
		}
		return dataset;
	},
});
/** @line 2759 */
({
	method(i, s) {
		if (i.typed) {
			let t = S(this.locales, i.value);
			t === this.requirement && c(this, "words", i, s, { received: `${t}` });
		}
		return i;
	},
});
/** @line 2772 */
(function octal(message$1) {
	return {
		kind: "validation",
		type: "octal",
		reference: octal,
		async: false,
		expects: null,
		requirement: OCTAL_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "octal", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 2772 */
(function Dr(r) {
	return {
		kind: "validation",
		type: "octal",
		reference: Dr,
		async: !1,
		expects: null,
		requirement: $e,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "octal", n, e), n);
		},
	};
});
/** @line 2811 */
(function parseBoolean(config$1, message$1) {
	const normalize$1 = (v) => (typeof v === "string" ? v.toLowerCase() : v);
	const truthyRaw = config$1?.truthy ?? TRUTHY;
	const falsyRaw = config$1?.falsy ?? FALSY;
	const truthy = config$1?.truthy ? config$1.truthy.map(normalize$1) : TRUTHY;
	const falsy = config$1?.falsy ? config$1.falsy.map(normalize$1) : FALSY;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: parseBoolean,
		expects: /* @__PURE__ */ _joinExpects([...truthyRaw, ...falsyRaw].map(_stringify), "|"),
		config: config$1,
		message: message$1,
		async: false,
		"~run"(dataset, config$2) {
			const input = normalize$1(dataset.value);
			if (truthy.includes(input)) dataset.value = true;
			else if (falsy.includes(input)) dataset.value = false;
			else {
				_addIssue(this, "boolean", dataset, config$2);
				dataset.typed = false;
			}
			return dataset;
		},
	};
});
/** @line 2811 */
(function Ir(r, n) {
	let e = (o) => (typeof o == "string" ? o.toLowerCase() : o),
		i = r?.truthy ?? se,
		s = r?.falsy ?? te,
		t = r?.truthy ? r.truthy.map(e) : se,
		u = r?.falsy ? r.falsy.map(e) : te;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: Ir,
		expects: x([...i, ...s].map(k), "|"),
		config: r,
		message: n,
		async: !1,
		"~run"(o, l) {
			let f = e(o.value);
			return (
				t.includes(f)
					? (o.value = !0)
					: u.includes(f)
						? (o.value = !1)
						: (c(this, "boolean", o, l), (o.typed = !1)),
				o
			);
		},
	};
});
/** @line 2811 */
(function t8(e, t) {
	let n = (e) => ("string" == typeof e ? e.toLowerCase() : e),
		r = e?.truthy ?? t6,
		s = e?.falsy ?? t9,
		i = e?.truthy ? e.truthy.map(n) : t6,
		a = e?.falsy ? e.falsy.map(n) : t9;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: t8,
		expects: z([...r, ...s].map(E), "|"),
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			let r = n(e.value);
			return (
				i.includes(r)
					? (e.value = !0)
					: a.includes(r)
						? (e.value = !1)
						: (w(this, "boolean", e, t), (e.typed = !1)),
				e
			);
		},
	};
});
/** @line 2825 */
({
	method(dataset, config$2) {
		const input = normalize$1(dataset.value);
		if (truthy.includes(input)) dataset.value = true;
		else if (falsy.includes(input)) dataset.value = false;
		else {
			_addIssue(this, "boolean", dataset, config$2);
			dataset.typed = false;
		}
		return dataset;
	},
});
/** @line 2825 */
({
	method(o, l) {
		let f = e(o.value);
		return (
			t.includes(f)
				? (o.value = !0)
				: u.includes(f)
					? (o.value = !1)
					: (c(this, "boolean", o, l), (o.typed = !1)),
			o
		);
	},
});
/** @line 2841 */
(function parseJson(config$1, message$1) {
	return {
		kind: "transformation",
		type: "parse_json",
		reference: parseJson,
		config: config$1,
		message: message$1,
		async: false,
		"~run"(dataset, config$2) {
			try {
				dataset.value = JSON.parse(dataset.value, this.config?.reviver);
			} catch (error) {
				if (error instanceof Error) {
					_addIssue(this, "JSON", dataset, config$2, { received: `"${error.message}"` });
					dataset.typed = false;
				} else throw error;
			}
			return dataset;
		},
	};
});
/** @line 2841 */
(function jr(r, n) {
	return {
		kind: "transformation",
		type: "parse_json",
		reference: jr,
		config: r,
		message: n,
		async: !1,
		"~run"(e, i) {
			try {
				e.value = JSON.parse(e.value, this.config?.reviver);
			} catch (s) {
				if (s instanceof Error)
					(c(this, "JSON", e, i, { received: `"${s.message}"` }), (e.typed = !1));
				else throw s;
			}
			return e;
		},
	};
});
/** @line 2849 */
({
	method(dataset, config$2) {
		try {
			dataset.value = JSON.parse(dataset.value, this.config?.reviver);
		} catch (error) {
			if (error instanceof Error) {
				_addIssue(this, "JSON", dataset, config$2, { received: `"${error.message}"` });
				dataset.typed = false;
			} else throw error;
		}
		return dataset;
	},
});
/** @line 2849 */
({
	method(e, i) {
		try {
			e.value = JSON.parse(e.value, this.config?.reviver);
		} catch (s) {
			if (s instanceof Error)
				(c(this, "JSON", e, i, { received: `"${s.message}"` }), (e.typed = !1));
			else throw s;
		}
		return e;
	},
});
/** @line 2876 */
(function _isPartiallyTyped(dataset, paths) {
	if (dataset.issues)
		for (const path of paths)
			for (const issue of dataset.issues) {
				let typed = false;
				const bound = Math.min(path.length, issue.path?.length ?? 0);
				for (let index = 0; index < bound; index++)
					if (
						path[index] !== issue.path[index].key &&
						(path[index] !== "$" || issue.path[index].type !== "array")
					) {
						typed = true;
						break;
					}
				if (!typed) return false;
			}
	return true;
});
/** @line 2876 */
(function Or(r, n) {
	if (r.issues)
		for (let e of n)
			for (let i of r.issues) {
				let s = !1,
					t = Math.min(e.length, i.path?.length ?? 0);
				for (let u = 0; u < t; u++)
					if (e[u] !== i.path[u].key && (e[u] !== "$" || i.path[u].type !== "array")) {
						s = !0;
						break;
					}
				if (!s) return !1;
			}
	return !0;
});
/** @line 2876 */
(function ne(e, t) {
	if (e.issues)
		for (let n of t)
			for (let t of e.issues) {
				let e = !1,
					r = Math.min(n.length, t.path?.length ?? 0);
				for (let s = 0; s < r; s++)
					if (n[s] !== t.path[s].key && ("$" !== n[s] || "array" !== t.path[s].type)) {
						e = !0;
						break;
					}
				if (!e) return !1;
			}
	return !0;
});
/** @line 2892 */
(function partialCheck(paths, requirement, message$1) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: partialCheck,
		async: false,
		expects: null,
		paths,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (
				(dataset.typed || /* @__PURE__ */ _isPartiallyTyped(dataset, paths)) &&
				!this.requirement(dataset.value)
			)
				_addIssue(this, "input", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 2892 */
(function Fr(r, n, e) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: Fr,
		async: !1,
		expects: null,
		paths: r,
		requirement: n,
		message: e,
		"~run"(i, s) {
			return ((i.typed || Or(i, r)) && !this.requirement(i.value) && c(this, "input", i, s), i);
		},
	};
});
/** @line 2902 */
({
	method(dataset, config$1) {
		if (
			(dataset.typed || /* @__PURE__ */ _isPartiallyTyped(dataset, paths)) &&
			!this.requirement(dataset.value)
		)
			_addIssue(this, "input", dataset, config$1);
		return dataset;
	},
});
/** @line 2902 */
({
	method(i, s) {
		return ((i.typed || Or(i, r)) && !this.requirement(i.value) && c(this, "input", i, s), i);
	},
});
/** @line 2912 */
(function partialCheckAsync(paths, requirement, message$1) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: partialCheckAsync,
		async: true,
		expects: null,
		paths,
		requirement,
		message: message$1,
		async "~run"(dataset, config$1) {
			if (
				(dataset.typed || /* @__PURE__ */ _isPartiallyTyped(dataset, paths)) &&
				!(await this.requirement(dataset.value))
			)
				_addIssue(this, "input", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 2912 */
(function Pr(r, n, e) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: Pr,
		async: !0,
		expects: null,
		paths: r,
		requirement: n,
		message: e,
		async "~run"(i, s) {
			return (
				(i.typed || Or(i, r)) && !(await this.requirement(i.value)) && c(this, "input", i, s), i
			);
		},
	};
});
/** @line 2922 */
({
	async method(dataset, config$1) {
		if (
			(dataset.typed || /* @__PURE__ */ _isPartiallyTyped(dataset, paths)) &&
			!(await this.requirement(dataset.value))
		)
			_addIssue(this, "input", dataset, config$1);
		return dataset;
	},
});
/** @line 2922 */
({
	async method(i, s) {
		return (
			(i.typed || Or(i, r)) && !(await this.requirement(i.value)) && c(this, "input", i, s), i
		);
	},
});
/** @line 2939 */
(function rawCheck(action) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: rawCheck,
		async: false,
		expects: null,
		"~run"(dataset, config$1) {
			action({
				dataset,
				config: config$1,
				addIssue: (info) => _addIssue(this, info?.label ?? "input", dataset, config$1, info),
			});
			return dataset;
		},
	};
});
/** @line 2939 */
(function qr(r) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: qr,
		async: !1,
		expects: null,
		"~run"(n, e) {
			return (
				r({ dataset: n, config: e, addIssue: (i) => c(this, i?.label ?? "input", n, e, i) }), n
			);
		},
	};
});
/** @line 2946 */
({
	method(dataset, config$1) {
		action({
			dataset,
			config: config$1,
			addIssue: (info) => _addIssue(this, info?.label ?? "input", dataset, config$1, info),
		});
		return dataset;
	},
});
/** @line 2946 */
({
	method(n, e) {
		return (
			r({ dataset: n, config: e, addIssue: (i) => c(this, i?.label ?? "input", n, e, i) }), n
		);
	},
});
/** @line 2967 */
(function rawCheckAsync(action) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: rawCheckAsync,
		async: true,
		expects: null,
		async "~run"(dataset, config$1) {
			await action({
				dataset,
				config: config$1,
				addIssue: (info) => _addIssue(this, info?.label ?? "input", dataset, config$1, info),
			});
			return dataset;
		},
	};
});
/** @line 2967 */
(function Cr(r) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: Cr,
		async: !0,
		expects: null,
		async "~run"(n, e) {
			return (
				await r({ dataset: n, config: e, addIssue: (i) => c(this, i?.label ?? "input", n, e, i) }),
				n
			);
		},
	};
});
/** @line 2974 */
({
	async method(dataset, config$1) {
		await action({
			dataset,
			config: config$1,
			addIssue: (info) => _addIssue(this, info?.label ?? "input", dataset, config$1, info),
		});
		return dataset;
	},
});
/** @line 2974 */
({
	async method(n, e) {
		return (
			await r({ dataset: n, config: e, addIssue: (i) => c(this, i?.label ?? "input", n, e, i) }), n
		);
	},
});
/** @line 2995 */
(function rawTransform(action) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: rawTransform,
		async: false,
		"~run"(dataset, config$1) {
			const output = action({
				dataset,
				config: config$1,
				addIssue: (info) => _addIssue(this, info?.label ?? "input", dataset, config$1, info),
				NEVER: null,
			});
			if (dataset.issues) dataset.typed = false;
			else dataset.value = output;
			return dataset;
		},
	};
});
/** @line 2995 */
(function Nr(r) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: Nr,
		async: !1,
		"~run"(n, e) {
			let i = r({
				dataset: n,
				config: e,
				addIssue: (s) => c(this, s?.label ?? "input", n, e, s),
				NEVER: null,
			});
			return (n.issues ? (n.typed = !1) : (n.value = i), n);
		},
	};
});
/** @line 3001 */
({
	method(dataset, config$1) {
		const output = action({
			dataset,
			config: config$1,
			addIssue: (info) => _addIssue(this, info?.label ?? "input", dataset, config$1, info),
			NEVER: null,
		});
		if (dataset.issues) dataset.typed = false;
		else dataset.value = output;
		return dataset;
	},
});
/** @line 3001 */
({
	method(n, e) {
		let i = r({
			dataset: n,
			config: e,
			addIssue: (s) => c(this, s?.label ?? "input", n, e, s),
			NEVER: null,
		});
		return (n.issues ? (n.typed = !1) : (n.value = i), n);
	},
});
/** @line 3025 */
(function rawTransformAsync(action) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: rawTransformAsync,
		async: true,
		async "~run"(dataset, config$1) {
			const output = await action({
				dataset,
				config: config$1,
				addIssue: (info) => _addIssue(this, info?.label ?? "input", dataset, config$1, info),
				NEVER: null,
			});
			if (dataset.issues) dataset.typed = false;
			else dataset.value = output;
			return dataset;
		},
	};
});
/** @line 3025 */
(function Sr(r) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: Sr,
		async: !0,
		async "~run"(n, e) {
			let i = await r({
				dataset: n,
				config: e,
				addIssue: (s) => c(this, s?.label ?? "input", n, e, s),
				NEVER: null,
			});
			return (n.issues ? (n.typed = !1) : (n.value = i), n);
		},
	};
});
/** @line 3031 */
({
	async method(dataset, config$1) {
		const output = await action({
			dataset,
			config: config$1,
			addIssue: (info) => _addIssue(this, info?.label ?? "input", dataset, config$1, info),
			NEVER: null,
		});
		if (dataset.issues) dataset.typed = false;
		else dataset.value = output;
		return dataset;
	},
});
/** @line 3031 */
({
	async method(n, e) {
		let i = await r({
			dataset: n,
			config: e,
			addIssue: (s) => c(this, s?.label ?? "input", n, e, s),
			NEVER: null,
		});
		return (n.issues ? (n.typed = !1) : (n.value = i), n);
	},
});
/** @line 3063 */
(function reduceItems(operation, initial) {
	return {
		kind: "transformation",
		type: "reduce_items",
		reference: reduceItems,
		async: false,
		operation,
		initial,
		"~run"(dataset) {
			dataset.value = dataset.value.reduce(this.operation, this.initial);
			return dataset;
		},
	};
});
/** @line 3063 */
(function Mr(r, n) {
	return {
		kind: "transformation",
		type: "reduce_items",
		reference: Mr,
		async: !1,
		operation: r,
		initial: n,
		"~run"(e) {
			return ((e.value = e.value.reduce(this.operation, this.initial)), e);
		},
	};
});
/** @line 3081 */
(function regex(requirement, message$1) {
	return {
		kind: "validation",
		type: "regex",
		reference: regex,
		async: false,
		expects: `${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "format", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 3081 */
(function zr(r, n) {
	return {
		kind: "validation",
		type: "regex",
		reference: zr,
		async: !1,
		expects: `${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (e.typed && !this.requirement.test(e.value) && c(this, "format", e, i), e);
		},
	};
});
/** @line 3100 */
(function returns(schema) {
	return {
		kind: "transformation",
		type: "returns",
		reference: returns,
		async: false,
		schema,
		"~run"(dataset, config$1) {
			const func = dataset.value;
			dataset.value = (...args_) => {
				const returnsDataset = this.schema["~run"]({ value: func(...args_) }, config$1);
				if (returnsDataset.issues) throw new ValiError(returnsDataset.issues);
				return returnsDataset.value;
			};
			return dataset;
		},
	};
});
/** @line 3100 */
(function Gr(r) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Gr,
		async: !1,
		schema: r,
		"~run"(n, e) {
			let i = n.value;
			return (
				(n.value = (...s) => {
					let t = this.schema["~run"]({ value: i(...s) }, e);
					if (t.issues) throw new _(t.issues);
					return t.value;
				}),
				n
			);
		},
	};
});
/** @line 3107 */
({
	method(dataset, config$1) {
		const func = dataset.value;
		dataset.value = (...args_) => {
			const returnsDataset = this.schema["~run"]({ value: func(...args_) }, config$1);
			if (returnsDataset.issues) throw new ValiError(returnsDataset.issues);
			return returnsDataset.value;
		};
		return dataset;
	},
});
/** @line 3107 */
({
	method(n, e) {
		let i = n.value;
		return (
			(n.value = (...s) => {
				let t = this.schema["~run"]({ value: i(...s) }, e);
				if (t.issues) throw new _(t.issues);
				return t.value;
			}),
			n
		);
	},
});
/** @line 3109 */
(...args_) => {
	const returnsDataset = this.schema["~run"]({ value: func(...args_) }, config$1);
	if (returnsDataset.issues) throw new ValiError(returnsDataset.issues);
	return returnsDataset.value;
};
/** @line 3122 */
(function returnsAsync(schema) {
	return {
		kind: "transformation",
		type: "returns",
		reference: returnsAsync,
		async: false,
		schema,
		"~run"(dataset, config$1) {
			const func = dataset.value;
			dataset.value = async (...args_) => {
				const returnsDataset = await this.schema["~run"]({ value: await func(...args_) }, config$1);
				if (returnsDataset.issues) throw new ValiError(returnsDataset.issues);
				return returnsDataset.value;
			};
			return dataset;
		},
	};
});
/** @line 3122 */
(function $r(r) {
	return {
		kind: "transformation",
		type: "returns",
		reference: $r,
		async: !1,
		schema: r,
		"~run"(n, e) {
			let i = n.value;
			return (
				(n.value = async (...s) => {
					let t = await this.schema["~run"]({ value: await i(...s) }, e);
					if (t.issues) throw new _(t.issues);
					return t.value;
				}),
				n
			);
		},
	};
});
/** @line 3129 */
({
	method(dataset, config$1) {
		const func = dataset.value;
		dataset.value = async (...args_) => {
			const returnsDataset = await this.schema["~run"]({ value: await func(...args_) }, config$1);
			if (returnsDataset.issues) throw new ValiError(returnsDataset.issues);
			return returnsDataset.value;
		};
		return dataset;
	},
});
/** @line 3129 */
({
	method(n, e) {
		let i = n.value;
		return (
			(n.value = async (...s) => {
				let t = await this.schema["~run"]({ value: await i(...s) }, e);
				if (t.issues) throw new _(t.issues);
				return t.value;
			}),
			n
		);
	},
});
/** @line 3131 */
async (...args_) => {
	const returnsDataset = await this.schema["~run"]({ value: await func(...args_) }, config$1);
	if (returnsDataset.issues) throw new ValiError(returnsDataset.issues);
	return returnsDataset.value;
};
/** @line 3144 */
(function rfcEmail(message$1) {
	return {
		kind: "validation",
		type: "rfc_email",
		reference: rfcEmail,
		expects: null,
		async: false,
		requirement: RFC_EMAIL_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "email", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 3144 */
(function Tr(r) {
	return {
		kind: "validation",
		type: "rfc_email",
		reference: Tr,
		expects: null,
		async: !1,
		requirement: Te,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "email", n, e), n);
		},
	};
});
/** @line 3163 */
(function safeInteger(message$1) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: safeInteger,
		async: false,
		expects: null,
		requirement: Number.isSafeInteger,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement(dataset.value))
				_addIssue(this, "safe integer", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 3163 */
(function Xr(r) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: Xr,
		async: !1,
		expects: null,
		requirement: Number.isSafeInteger,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement(n.value) && c(this, "safe integer", n, e), n);
		},
	};
});
/** @line 3182 */
(function size(requirement, message$1) {
	return {
		kind: "validation",
		type: "size",
		reference: size,
		async: false,
		expects: `${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value.size !== this.requirement)
				_addIssue(this, "size", dataset, config$1, { received: `${dataset.value.size}` });
			return dataset;
		},
	};
});
/** @line 3182 */
(function Lr(r, n) {
	return {
		kind: "validation",
		type: "size",
		reference: Lr,
		async: !1,
		expects: `${r}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					e.value.size !== this.requirement &&
					c(this, "size", e, i, { received: `${e.value.size}` }),
				e
			);
		},
	};
});
/** @line 3191 */
({
	method(dataset, config$1) {
		if (dataset.typed && dataset.value.size !== this.requirement)
			_addIssue(this, "size", dataset, config$1, { received: `${dataset.value.size}` });
		return dataset;
	},
});
/** @line 3191 */
({
	method(e, i) {
		return (
			e.typed &&
				e.value.size !== this.requirement &&
				c(this, "size", e, i, { received: `${e.value.size}` }),
			e
		);
	},
});
/** @line 3201 */
(function slug(message$1) {
	return {
		kind: "validation",
		type: "slug",
		reference: slug,
		async: false,
		expects: null,
		requirement: SLUG_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "slug", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 3201 */
(function Zr(r) {
	return {
		kind: "validation",
		type: "slug",
		reference: Zr,
		async: !1,
		expects: null,
		requirement: Xe,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "slug", n, e), n);
		},
	};
});
/** @line 3220 */
(function someItem(requirement, message$1) {
	return {
		kind: "validation",
		type: "some_item",
		reference: someItem,
		async: false,
		expects: null,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !dataset.value.some(this.requirement))
				_addIssue(this, "item", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 3220 */
(function Vr(r, n) {
	return {
		kind: "validation",
		type: "some_item",
		reference: Vr,
		async: !1,
		expects: null,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (e.typed && !e.value.some(this.requirement) && c(this, "item", e, i), e);
		},
	};
});
/** @line 3239 */
(function sortItems(operation) {
	return {
		kind: "transformation",
		type: "sort_items",
		reference: sortItems,
		async: false,
		operation,
		"~run"(dataset) {
			dataset.value = dataset.value.sort(this.operation);
			return dataset;
		},
	};
});
/** @line 3239 */
(function Jr(r) {
	return {
		kind: "transformation",
		type: "sort_items",
		reference: Jr,
		async: !1,
		operation: r,
		"~run"(n) {
			return ((n.value = n.value.sort(this.operation)), n);
		},
	};
});
/** @line 3256 */
(function startsWith(requirement, message$1) {
	return {
		kind: "validation",
		type: "starts_with",
		reference: startsWith,
		async: false,
		expects: `"${requirement}"`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !dataset.value.startsWith(this.requirement))
				_addIssue(this, "start", dataset, config$1, {
					received: `"${dataset.value.slice(0, this.requirement.length)}"`,
				});
			return dataset;
		},
	};
});
/** @line 3256 */
(function Br(r, n) {
	return {
		kind: "validation",
		type: "starts_with",
		reference: Br,
		async: !1,
		expects: `"${r}"`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					!e.value.startsWith(this.requirement) &&
					c(this, "start", e, i, { received: `"${e.value.slice(0, this.requirement.length)}"` }),
				e
			);
		},
	};
});
/** @line 3265 */
({
	method(dataset, config$1) {
		if (dataset.typed && !dataset.value.startsWith(this.requirement))
			_addIssue(this, "start", dataset, config$1, {
				received: `"${dataset.value.slice(0, this.requirement.length)}"`,
			});
		return dataset;
	},
});
/** @line 3265 */
({
	method(e, i) {
		return (
			e.typed &&
				!e.value.startsWith(this.requirement) &&
				c(this, "start", e, i, { received: `"${e.value.slice(0, this.requirement.length)}"` }),
			e
		);
	},
});
/** @line 3275 */
(function stringifyJson(config$1, message$1) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: stringifyJson,
		message: message$1,
		config: config$1,
		async: false,
		"~run"(dataset, config$2) {
			try {
				const output = JSON.stringify(dataset.value, this.config?.replacer, this.config?.space);
				if (output === void 0) {
					_addIssue(this, "JSON", dataset, config$2);
					dataset.typed = false;
				} else dataset.value = output;
			} catch (error) {
				if (error instanceof Error) {
					_addIssue(this, "JSON", dataset, config$2, { received: `"${error.message}"` });
					dataset.typed = false;
				} else throw error;
			}
			return dataset;
		},
	};
});
/** @line 3275 */
(function Ur(r, n) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: Ur,
		message: n,
		config: r,
		async: !1,
		"~run"(e, i) {
			try {
				let s = JSON.stringify(e.value, this.config?.replacer, this.config?.space);
				s === void 0 ? (c(this, "JSON", e, i), (e.typed = !1)) : (e.value = s);
			} catch (s) {
				if (s instanceof Error)
					(c(this, "JSON", e, i, { received: `"${s.message}"` }), (e.typed = !1));
				else throw s;
			}
			return e;
		},
	};
});
/** @line 3275 */
(function nk(e, t) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: nk,
		message: t,
		config: e,
		async: !1,
		"~run"(e, t) {
			try {
				let n = JSON.stringify(e.value, this.config?.replacer, this.config?.space);
				void 0 === n ? (w(this, "JSON", e, t), (e.typed = !1)) : (e.value = n);
			} catch (n) {
				if (n instanceof Error)
					(w(this, "JSON", e, t, { received: `"${n.message}"` }), (e.typed = !1));
				else throw n;
			}
			return e;
		},
	};
});
/** @line 3283 */
({
	method(dataset, config$2) {
		try {
			const output = JSON.stringify(dataset.value, this.config?.replacer, this.config?.space);
			if (output === void 0) {
				_addIssue(this, "JSON", dataset, config$2);
				dataset.typed = false;
			} else dataset.value = output;
		} catch (error) {
			if (error instanceof Error) {
				_addIssue(this, "JSON", dataset, config$2, { received: `"${error.message}"` });
				dataset.typed = false;
			} else throw error;
		}
		return dataset;
	},
});
/** @line 3283 */
({
	method(e, i) {
		try {
			let s = JSON.stringify(e.value, this.config?.replacer, this.config?.space);
			s === void 0 ? (c(this, "JSON", e, i), (e.typed = !1)) : (e.value = s);
		} catch (s) {
			if (s instanceof Error)
				(c(this, "JSON", e, i, { received: `"${s.message}"` }), (e.typed = !1));
			else throw s;
		}
		return e;
	},
});
/** @line 3283 */
({
	method(e, t) {
		try {
			let n = JSON.stringify(e.value, this.config?.replacer, this.config?.space);
			void 0 === n ? (w(this, "JSON", e, t), (e.typed = !1)) : (e.value = n);
		} catch (n) {
			if (n instanceof Error)
				(w(this, "JSON", e, t, { received: `"${n.message}"` }), (e.typed = !1));
			else throw n;
		}
		return e;
	},
});
/** @line 3323 */
(function toBigint(message$1) {
	return {
		kind: "transformation",
		type: "to_bigint",
		reference: toBigint,
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			try {
				dataset.value = BigInt(dataset.value);
			} catch {
				_addIssue(this, "bigint", dataset, config$1);
				dataset.typed = false;
			}
			return dataset;
		},
	};
});
/** @line 3323 */
(function Kr(r) {
	return {
		kind: "transformation",
		type: "to_bigint",
		reference: Kr,
		async: !1,
		message: r,
		"~run"(n, e) {
			try {
				n.value = BigInt(n.value);
			} catch {
				(c(this, "bigint", n, e), (n.typed = !1));
			}
			return n;
		},
	};
});
/** @line 3330 */
({
	method(dataset, config$1) {
		try {
			dataset.value = BigInt(dataset.value);
		} catch {
			_addIssue(this, "bigint", dataset, config$1);
			dataset.typed = false;
		}
		return dataset;
	},
});
/** @line 3330 */
({
	method(n, e) {
		try {
			n.value = BigInt(n.value);
		} catch {
			(c(this, "bigint", n, e), (n.typed = !1));
		}
		return n;
	},
});
/** @line 3352 */
(function toBoolean() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: toBoolean,
		async: false,
		"~run"(dataset) {
			dataset.value = Boolean(dataset.value);
			return dataset;
		},
	};
});
/** @line 3352 */
(function Hr() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: Hr,
		async: !1,
		"~run"(r) {
			return ((r.value = !!r.value), r);
		},
	};
});
/** @line 3352 */
(function nA() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: nA,
		async: !1,
		"~run": (e) => ((e.value = !!e.value), e),
	};
});
/** @line 3382 */
(function toCamelCase() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: toCamelCase,
		async: false,
		"~run"(dataset) {
			dataset.value = /* @__PURE__ */ _formatCase(dataset.value, "", false, true);
			return dataset;
		},
	};
});
/** @line 3382 */
(function Yr() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: Yr,
		async: !1,
		"~run"(r) {
			return ((r.value = P(r.value, "", !1, !0)), r);
		},
	};
});
/** @line 3382 */
(function n_() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: n_,
		async: !1,
		"~run": (e) => ((e.value = q(e.value, "", !1, !0)), e),
	};
});
/** @line 3398 */
(function toDate(message$1) {
	return {
		kind: "transformation",
		type: "to_date",
		reference: toDate,
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			try {
				dataset.value = new Date(dataset.value);
				if (isNaN(dataset.value)) {
					_addIssue(this, "date", dataset, config$1, { received: '"Invalid Date"' });
					dataset.typed = false;
				}
			} catch {
				_addIssue(this, "date", dataset, config$1);
				dataset.typed = false;
			}
			return dataset;
		},
	};
});
/** @line 3398 */
(function Qr(r) {
	return {
		kind: "transformation",
		type: "to_date",
		reference: Qr,
		async: !1,
		message: r,
		"~run"(n, e) {
			try {
				((n.value = new Date(n.value)),
					isNaN(n.value) &&
						(c(this, "date", n, e, { received: '"Invalid Date"' }), (n.typed = !1)));
			} catch {
				(c(this, "date", n, e), (n.typed = !1));
			}
			return n;
		},
	};
});
/** @line 3405 */
({
	method(dataset, config$1) {
		try {
			dataset.value = new Date(dataset.value);
			if (isNaN(dataset.value)) {
				_addIssue(this, "date", dataset, config$1, { received: '"Invalid Date"' });
				dataset.typed = false;
			}
		} catch {
			_addIssue(this, "date", dataset, config$1);
			dataset.typed = false;
		}
		return dataset;
	},
});
/** @line 3405 */
({
	method(n, e) {
		try {
			((n.value = new Date(n.value)),
				isNaN(n.value) && (c(this, "date", n, e, { received: '"Invalid Date"' }), (n.typed = !1)));
		} catch {
			(c(this, "date", n, e), (n.typed = !1));
		}
		return n;
	},
});
/** @line 3438 */
(function toKebabCase() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: toKebabCase,
		async: false,
		"~run"(dataset) {
			dataset.value = /* @__PURE__ */ _formatCase(dataset.value, "-", false, false);
			return dataset;
		},
	};
});
/** @line 3438 */
(function ei() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: ei,
		async: !1,
		"~run"(r) {
			return ((r.value = P(r.value, "-", !1, !1)), r);
		},
	};
});
/** @line 3438 */
(function nw() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: nw,
		async: !1,
		"~run": (e) => ((e.value = q(e.value, "-", !1, !1)), e),
	};
});
/** @line 3459 */
(function toLowerCase() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: toLowerCase,
		async: false,
		"~run"(dataset) {
			dataset.value = dataset.value.toLowerCase();
			return dataset;
		},
	};
});
/** @line 3459 */
(function ni() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: ni,
		async: !1,
		"~run"(r) {
			return ((r.value = r.value.toLowerCase()), r);
		},
	};
});
/** @line 3459 */
(function n$() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: n$,
		async: !1,
		"~run": (e) => ((e.value = e.value.toLowerCase()), e),
	};
});
/** @line 3482 */
(function toMaxValue(requirement) {
	return {
		kind: "transformation",
		type: "to_max_value",
		reference: toMaxValue,
		async: false,
		requirement,
		"~run"(dataset) {
			dataset.value = dataset.value > this.requirement ? this.requirement : dataset.value;
			return dataset;
		},
	};
});
/** @line 3482 */
(function ri(r) {
	return {
		kind: "transformation",
		type: "to_max_value",
		reference: ri,
		async: !1,
		requirement: r,
		"~run"(n) {
			return ((n.value = n.value > this.requirement ? this.requirement : n.value), n);
		},
	};
});
/** @line 3506 */
(function toMinValue(requirement) {
	return {
		kind: "transformation",
		type: "to_min_value",
		reference: toMinValue,
		async: false,
		requirement,
		"~run"(dataset) {
			dataset.value = dataset.value < this.requirement ? this.requirement : dataset.value;
			return dataset;
		},
	};
});
/** @line 3506 */
(function ii(r) {
	return {
		kind: "transformation",
		type: "to_min_value",
		reference: ii,
		async: !1,
		requirement: r,
		"~run"(n) {
			return ((n.value = n.value < this.requirement ? this.requirement : n.value), n);
		},
	};
});
/** @line 3523 */
(function toNumber(message$1) {
	return {
		kind: "transformation",
		type: "to_number",
		reference: toNumber,
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			try {
				dataset.value = Number(dataset.value);
				if (isNaN(dataset.value)) {
					_addIssue(this, "number", dataset, config$1);
					dataset.typed = false;
				}
			} catch {
				_addIssue(this, "number", dataset, config$1);
				dataset.typed = false;
			}
			return dataset;
		},
	};
});
/** @line 3523 */
(function si(r) {
	return {
		kind: "transformation",
		type: "to_number",
		reference: si,
		async: !1,
		message: r,
		"~run"(n, e) {
			try {
				((n.value = Number(n.value)), isNaN(n.value) && (c(this, "number", n, e), (n.typed = !1)));
			} catch {
				(c(this, "number", n, e), (n.typed = !1));
			}
			return n;
		},
	};
});
/** @line 3530 */
({
	method(dataset, config$1) {
		try {
			dataset.value = Number(dataset.value);
			if (isNaN(dataset.value)) {
				_addIssue(this, "number", dataset, config$1);
				dataset.typed = false;
			}
		} catch {
			_addIssue(this, "number", dataset, config$1);
			dataset.typed = false;
		}
		return dataset;
	},
});
/** @line 3530 */
({
	method(n, e) {
		try {
			((n.value = Number(n.value)), isNaN(n.value) && (c(this, "number", n, e), (n.typed = !1)));
		} catch {
			(c(this, "number", n, e), (n.typed = !1));
		}
		return n;
	},
});
/** @line 3563 */
(function toPascalCase() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: toPascalCase,
		async: false,
		"~run"(dataset) {
			dataset.value = /* @__PURE__ */ _formatCase(dataset.value, "", true, true);
			return dataset;
		},
	};
});
/** @line 3563 */
(function ti() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: ti,
		async: !1,
		"~run"(r) {
			return ((r.value = P(r.value, "", !0, !0)), r);
		},
	};
});
/** @line 3563 */
(function nF() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: nF,
		async: !1,
		"~run": (e) => ((e.value = q(e.value, "", !0, !0)), e),
	};
});
/** @line 3593 */
(function toSnakeCase() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: toSnakeCase,
		async: false,
		"~run"(dataset) {
			dataset.value = /* @__PURE__ */ _formatCase(dataset.value, "_", false, false);
			return dataset;
		},
	};
});
/** @line 3593 */
(function ui() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: ui,
		async: !1,
		"~run"(r) {
			return ((r.value = P(r.value, "_", !1, !1)), r);
		},
	};
});
/** @line 3593 */
(function nS() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: nS,
		async: !1,
		"~run": (e) => ((e.value = q(e.value, "_", !1, !1)), e),
	};
});
/** @line 3609 */
(function toString(message$1) {
	return {
		kind: "transformation",
		type: "to_string",
		reference: toString,
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			try {
				dataset.value = String(dataset.value);
			} catch {
				_addIssue(this, "string", dataset, config$1);
				dataset.typed = false;
			}
			return dataset;
		},
	};
});
/** @line 3609 */
(function li(r) {
	return {
		kind: "transformation",
		type: "to_string",
		reference: li,
		async: !1,
		message: r,
		"~run"(n, e) {
			try {
				n.value = String(n.value);
			} catch {
				(c(this, "string", n, e), (n.typed = !1));
			}
			return n;
		},
	};
});
/** @line 3616 */
({
	method(dataset, config$1) {
		try {
			dataset.value = String(dataset.value);
		} catch {
			_addIssue(this, "string", dataset, config$1);
			dataset.typed = false;
		}
		return dataset;
	},
});
/** @line 3616 */
({
	method(n, e) {
		try {
			n.value = String(n.value);
		} catch {
			(c(this, "string", n, e), (n.typed = !1));
		}
		return n;
	},
});
/** @line 3636 */
(function toUpperCase() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: toUpperCase,
		async: false,
		"~run"(dataset) {
			dataset.value = dataset.value.toUpperCase();
			return dataset;
		},
	};
});
/** @line 3636 */
(function oi() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: oi,
		async: !1,
		"~run"(r) {
			return ((r.value = r.value.toUpperCase()), r);
		},
	};
});
/** @line 3636 */
(function nI() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: nI,
		async: !1,
		"~run": (e) => ((e.value = e.value.toUpperCase()), e),
	};
});
/** @line 3659 */
(function transform(operation) {
	return {
		kind: "transformation",
		type: "transform",
		reference: transform,
		async: false,
		operation,
		"~run"(dataset) {
			dataset.value = this.operation(dataset.value);
			return dataset;
		},
	};
});
/** @line 3659 */
(function ci(r) {
	return {
		kind: "transformation",
		type: "transform",
		reference: ci,
		async: !1,
		operation: r,
		"~run"(n) {
			return ((n.value = this.operation(n.value)), n);
		},
	};
});
/** @line 3683 */
(function transformAsync(operation) {
	return {
		kind: "transformation",
		type: "transform",
		reference: transformAsync,
		async: true,
		operation,
		async "~run"(dataset) {
			dataset.value = await this.operation(dataset.value);
			return dataset;
		},
	};
});
/** @line 3683 */
(function fi(r) {
	return {
		kind: "transformation",
		type: "transform",
		reference: fi,
		async: !0,
		operation: r,
		async "~run"(n) {
			return ((n.value = await this.operation(n.value)), n);
		},
	};
});
/** @line 3705 */
(function trim() {
	return {
		kind: "transformation",
		type: "trim",
		reference: trim,
		async: false,
		"~run"(dataset) {
			dataset.value = dataset.value.trim();
			return dataset;
		},
	};
});
/** @line 3705 */
(function pi() {
	return {
		kind: "transformation",
		type: "trim",
		reference: pi,
		async: !1,
		"~run"(r) {
			return ((r.value = r.value.trim()), r);
		},
	};
});
/** @line 3705 */
(function nM() {
	return {
		kind: "transformation",
		type: "trim",
		reference: nM,
		async: !1,
		"~run": (e) => ((e.value = e.value.trim()), e),
	};
});
/** @line 3726 */
(function trimEnd() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: trimEnd,
		async: false,
		"~run"(dataset) {
			dataset.value = dataset.value.trimEnd();
			return dataset;
		},
	};
});
/** @line 3726 */
(function yi() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: yi,
		async: !1,
		"~run"(r) {
			return ((r.value = r.value.trimEnd()), r);
		},
	};
});
/** @line 3726 */
(function nz() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: nz,
		async: !1,
		"~run": (e) => ((e.value = e.value.trimEnd()), e),
	};
});
/** @line 3742 */
(function trimmed(message$1) {
	return {
		kind: "validation",
		type: "trimmed",
		reference: trimmed,
		async: false,
		expects: null,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value !== dataset.value.trim())
				_addIssue(this, "whitespace", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 3742 */
(function ai(r) {
	return {
		kind: "validation",
		type: "trimmed",
		reference: ai,
		async: !1,
		expects: null,
		message: r,
		"~run"(n, e) {
			return (n.typed && n.value !== n.value.trim() && c(this, "whitespace", n, e), n);
		},
	};
});
/** @line 3765 */
(function trimStart() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: trimStart,
		async: false,
		"~run"(dataset) {
			dataset.value = dataset.value.trimStart();
			return dataset;
		},
	};
});
/** @line 3765 */
(function hi() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: hi,
		async: !1,
		"~run"(r) {
			return ((r.value = r.value.trimStart()), r);
		},
	};
});
/** @line 3765 */
(function nR() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: nR,
		async: !1,
		"~run": (e) => ((e.value = e.value.trimStart()), e),
	};
});
/** @line 3781 */
(function ulid(message$1) {
	return {
		kind: "validation",
		type: "ulid",
		reference: ulid,
		async: false,
		expects: null,
		requirement: ULID_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "ULID", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 3781 */
(function vi(r) {
	return {
		kind: "validation",
		type: "ulid",
		reference: vi,
		async: !1,
		expects: null,
		requirement: Le,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "ULID", n, e), n);
		},
	};
});
/** @line 3800 */
(function url(message$1) {
	return {
		kind: "validation",
		type: "url",
		reference: url,
		async: false,
		expects: null,
		requirement(input) {
			try {
				if (URL.canParse) return URL.canParse(input);
				new URL(input);
				return true;
			} catch {
				return false;
			}
		},
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement(dataset.value))
				_addIssue(this, "URL", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 3800 */
(function mi(r) {
	return {
		kind: "validation",
		type: "url",
		reference: mi,
		async: !1,
		expects: null,
		requirement(n) {
			try {
				return URL.canParse ? URL.canParse(n) : (new URL(n), !0);
			} catch {
				return !1;
			}
		},
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement(n.value) && c(this, "URL", n, e), n);
		},
	};
});
/** @line 3800 */
(function nX(e) {
	return {
		kind: "validation",
		type: "url",
		reference: nX,
		async: !1,
		expects: null,
		requirement(e) {
			try {
				if (URL.canParse) return URL.canParse(e);
				return (new URL(e), !0);
			} catch {
				return !1;
			}
		},
		message: e,
		"~run"(e, t) {
			return (e.typed && !this.requirement(e.value) && w(this, "URL", e, t), e);
		},
	};
});
/** @line 3827 */
(function uuid(message$1) {
	return {
		kind: "validation",
		type: "uuid",
		reference: uuid,
		async: false,
		expects: null,
		requirement: UUID_REGEX,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement.test(dataset.value))
				_addIssue(this, "UUID", dataset, config$1);
			return dataset;
		},
	};
});
/** @line 3827 */
(function ki(r) {
	return {
		kind: "validation",
		type: "uuid",
		reference: ki,
		async: !1,
		expects: null,
		requirement: Ze,
		message: r,
		"~run"(n, e) {
			return (n.typed && !this.requirement.test(n.value) && c(this, "UUID", n, e), n);
		},
	};
});
/** @line 3846 */
(function value(requirement, message$1) {
	return {
		kind: "validation",
		type: "value",
		reference: value,
		async: false,
		expects:
			requirement instanceof Date ? requirement.toJSON() : /* @__PURE__ */ _stringify(requirement),
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !(/* @__PURE__ */ _isValueMatch(this.requirement, dataset.value)))
				_addIssue(this, "value", dataset, config$1, {
					received:
						dataset.value instanceof Date
							? dataset.value.toJSON()
							: /* @__PURE__ */ _stringify(dataset.value),
				});
			return dataset;
		},
	};
});
/** @line 3846 */
(function bi(r, n) {
	return {
		kind: "validation",
		type: "value",
		reference: bi,
		async: !1,
		expects: r instanceof Date ? r.toJSON() : k(r),
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					!R(this.requirement, e.value) &&
					c(this, "value", e, i, {
						received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
					}),
				e
			);
		},
	};
});
/** @line 3855 */
({
	method(dataset, config$1) {
		if (dataset.typed && !(/* @__PURE__ */ _isValueMatch(this.requirement, dataset.value)))
			_addIssue(this, "value", dataset, config$1, {
				received:
					dataset.value instanceof Date
						? dataset.value.toJSON()
						: /* @__PURE__ */ _stringify(dataset.value),
			});
		return dataset;
	},
});
/** @line 3855 */
({
	method(e, i) {
		return (
			e.typed &&
				!R(this.requirement, e.value) &&
				c(this, "value", e, i, {
					received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
				}),
			e
		);
	},
});
/** @line 3865 */
(function values(requirement, message$1) {
	return {
		kind: "validation",
		type: "values",
		reference: values,
		async: false,
		expects: `${
			/* @__PURE__ */ _joinExpects(
				requirement.map((value$1) =>
					value$1 instanceof Date ? value$1.toJSON() : /* @__PURE__ */ _stringify(value$1),
				),
				"|",
			)
		}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (
				dataset.typed &&
				!this.requirement.some((requirement$1) =>
					/* @__PURE__ */ _isValueMatch(requirement$1, dataset.value),
				)
			)
				_addIssue(this, "value", dataset, config$1, {
					received:
						dataset.value instanceof Date
							? dataset.value.toJSON()
							: /* @__PURE__ */ _stringify(dataset.value),
				});
			return dataset;
		},
	};
});
/** @line 3865 */
(function gi(r, n) {
	return {
		kind: "validation",
		type: "values",
		reference: gi,
		async: !1,
		expects: `${x(
			r.map((e) => (e instanceof Date ? e.toJSON() : k(e))),
			"|",
		)}`,
		requirement: r,
		message: n,
		"~run"(e, i) {
			return (
				e.typed &&
					!this.requirement.some((s) => R(s, e.value)) &&
					c(this, "value", e, i, {
						received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
					}),
				e
			);
		},
	};
});
/** @line 3874 */
({
	method(dataset, config$1) {
		if (
			dataset.typed &&
			!this.requirement.some((requirement$1) =>
				/* @__PURE__ */ _isValueMatch(requirement$1, dataset.value),
			)
		)
			_addIssue(this, "value", dataset, config$1, {
				received:
					dataset.value instanceof Date
						? dataset.value.toJSON()
						: /* @__PURE__ */ _stringify(dataset.value),
			});
		return dataset;
	},
});
/** @line 3874 */
({
	method(e, i) {
		return (
			e.typed &&
				!this.requirement.some((s) => R(s, e.value)) &&
				c(this, "value", e, i, {
					received: e.value instanceof Date ? e.value.toJSON() : k(e.value),
				}),
			e
		);
	},
});
/** @line 3884 */
(function words(locales, requirement, message$1) {
	return {
		kind: "validation",
		type: "words",
		reference: words,
		async: false,
		expects: `${requirement}`,
		locales,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed) {
				const count = /* @__PURE__ */ _getWordCount(this.locales, dataset.value);
				if (count !== this.requirement)
					_addIssue(this, "words", dataset, config$1, { received: `${count}` });
			}
			return dataset;
		},
	};
});
/** @line 3884 */
(function xi(r, n, e) {
	return {
		kind: "validation",
		type: "words",
		reference: xi,
		async: !1,
		expects: `${n}`,
		locales: r,
		requirement: n,
		message: e,
		"~run"(i, s) {
			if (i.typed) {
				let t = S(this.locales, i.value);
				t !== this.requirement && c(this, "words", i, s, { received: `${t}` });
			}
			return i;
		},
	};
});
/** @line 3894 */
({
	method(dataset, config$1) {
		if (dataset.typed) {
			const count = /* @__PURE__ */ _getWordCount(this.locales, dataset.value);
			if (count !== this.requirement)
				_addIssue(this, "words", dataset, config$1, { received: `${count}` });
		}
		return dataset;
	},
});
/** @line 3894 */
({
	method(i, s) {
		if (i.typed) {
			let t = S(this.locales, i.value);
			t !== this.requirement && c(this, "words", i, s, { received: `${t}` });
		}
		return i;
	},
});
/** @line 3928 */
({
	method(config$1) {
		this.refCount = 0;
		this.maxSize = config$1?.maxSize ?? 1e3;
		this.maxAge = config$1?.maxAge ?? Infinity;
		this.hasMaxAge = isFinite(this.maxAge);
	},
});
/** @line 3928 */
({
	method(r) {
		((this.refCount = 0),
			(this.maxSize = r?.maxSize ?? 1e3),
			(this.maxAge = r?.maxAge ?? 1 / 0),
			(this.hasMaxAge = isFinite(this.maxAge)));
	},
});
/** @line 3941 */
({
	method(input) {
		const type = typeof input;
		if (type === "string") return JSON.stringify(input);
		if (type === "number" || type === "boolean") return `${input}`;
		if (type === "bigint") return `${input}n`;
		if (type === "object" || type === "function") {
			if (input) {
				this.refIds ?? (this.refIds = /* @__PURE__ */ new WeakMap());
				let id = this.refIds.get(input);
				if (!id) {
					id = ++this.refCount;
					this.refIds.set(input, id);
				}
				return `#${id}`;
			}
			return "null";
		}
		return type;
	},
});
/** @line 3941 */
({
	method(r) {
		let n = typeof r;
		if (n === "string") return JSON.stringify(r);
		if (n === "number" || n === "boolean") return `${r}`;
		if (n === "bigint") return `${r}n`;
		if (n === "object" || n === "function") {
			if (r) {
				this.refIds ?? (this.refIds = new WeakMap());
				let e = this.refIds.get(r);
				return (e || ((e = ++this.refCount), this.refIds.set(r, e)), `#${e}`);
			}
			return "null";
		}
		return n;
	},
});
/** @line 3941 */
({
	method(e) {
		let t = typeof e;
		if ("string" === t) return JSON.stringify(e);
		if ("number" === t || "boolean" === t) return `${e}`;
		if ("bigint" === t) return `${e}n`;
		if ("object" === t || "function" === t) {
			if (e) {
				this.refIds ?? (this.refIds = new WeakMap());
				let t = this.refIds.get(e);
				return (t || ((t = ++this.refCount), this.refIds.set(e, t)), `#${t}`);
			}
			return "null";
		}
		return t;
	},
});
/** @line 3968 */
({
	method(input, config$1 = {}) {
		return `${this.stringify(input)}|${this.stringify(config$1.lang)}|${this.stringify(config$1.message)}|${this.stringify(config$1.abortEarly)}|${this.stringify(config$1.abortPipeEarly)}`;
	},
});
/** @line 3978 */
({
	method(key) {
		if (!this.store) return void 0;
		const entry = this.store.get(key);
		if (!entry) return void 0;
		if (this.hasMaxAge && Date.now() - entry[1] > this.maxAge) {
			this.store.delete(key);
			return;
		}
		this.store.delete(key);
		this.store.set(key, entry);
		return entry[0];
	},
});
/** @line 3978 */
({
	method(r) {
		if (!this.store) return;
		let n = this.store.get(r);
		if (n) {
			if (this.hasMaxAge && Date.now() - n[1] > this.maxAge) {
				this.store.delete(r);
				return;
			}
			return (this.store.delete(r), this.store.set(r, n), n[0]);
		}
	},
});
/** @line 3978 */
({
	method(e) {
		if (!this.store) return;
		let t = this.store.get(e);
		if (t)
			return this.hasMaxAge && Date.now() - t[1] > this.maxAge
				? void this.store.delete(e)
				: (this.store.delete(e), this.store.set(e, t), t[0]);
	},
});
/** @line 3996 */
({
	method(key, value$1) {
		this.store ?? (this.store = /* @__PURE__ */ new Map());
		this.store.delete(key);
		const timestamp = this.hasMaxAge ? Date.now() : 0;
		this.store.set(key, [value$1, timestamp]);
		if (this.store.size > this.maxSize) this.store.delete(this.store.keys().next().value);
	},
});
/** @line 3996 */
({
	method(r, n) {
		(this.store ?? (this.store = new Map()), this.store.delete(r));
		let e = this.hasMaxAge ? Date.now() : 0;
		(this.store.set(r, [n, e]),
			this.store.size > this.maxSize && this.store.delete(this.store.keys().next().value));
	},
});
/** @line 4014 */
(function cache(schema, config$1) {
	return _standardSchema({
		...schema,
		cacheConfig: config$1,
		cache: new _LruCache(config$1),
		"~run"(dataset, runConfig) {
			const key = this.cache.key(dataset.value, runConfig);
			let outputDataset = this.cache.get(key);
			if (!outputDataset) this.cache.set(key, (outputDataset = schema["~run"](dataset, runConfig)));
			return /* @__PURE__ */ _cloneDataset(outputDataset);
		},
	});
});
/** @line 4014 */
(function ft(r, n) {
	return a({
		...r,
		cacheConfig: n,
		cache: new di(n),
		"~run"(e, i) {
			let s = this.cache.key(e.value, i),
				t = this.cache.get(s);
			return (t || this.cache.set(s, (t = r["~run"](e, i))), z(t));
		},
	});
});
/** @line 4019 */
({
	method(dataset, runConfig) {
		const key = this.cache.key(dataset.value, runConfig);
		let outputDataset = this.cache.get(key);
		if (!outputDataset) this.cache.set(key, (outputDataset = schema["~run"](dataset, runConfig)));
		return /* @__PURE__ */ _cloneDataset(outputDataset);
	},
});
/** @line 4019 */
({
	method(e, i) {
		let s = this.cache.key(e.value, i),
			t = this.cache.get(s);
		return (t || this.cache.set(s, (t = r["~run"](e, i))), z(t));
	},
});
/** @line 4031 */
(function cacheAsync(schema, config$1) {
	let activeRuns;
	return _standardSchema({
		...schema,
		async: true,
		cacheConfig: config$1,
		cache: new _LruCache(config$1),
		async "~run"(dataset, runConfig) {
			const key = this.cache.key(dataset.value, runConfig);
			const cached = this.cache.get(key);
			if (cached) return /* @__PURE__ */ _cloneDataset(cached);
			let promise$1 = activeRuns?.get(key);
			if (!promise$1) {
				activeRuns ?? (activeRuns = /* @__PURE__ */ new Map());
				promise$1 = Promise.resolve(schema["~run"](dataset, runConfig));
				activeRuns.set(key, promise$1);
			}
			try {
				const outputDataset = await promise$1;
				this.cache.set(key, outputDataset);
				return /* @__PURE__ */ _cloneDataset(outputDataset);
			} finally {
				activeRuns?.delete(key);
			}
		},
	});
});
/** @line 4031 */
(function pt(r, n) {
	let e;
	return a({
		...r,
		async: !0,
		cacheConfig: n,
		cache: new di(n),
		async "~run"(i, s) {
			let t = this.cache.key(i.value, s),
				u = this.cache.get(t);
			if (u) return z(u);
			let o = e?.get(t);
			o || (e ?? (e = new Map()), (o = Promise.resolve(r["~run"](i, s))), e.set(t, o));
			try {
				let l = await o;
				return (this.cache.set(t, l), z(l));
			} finally {
				e?.delete(t);
			}
		},
	});
});
/** @line 4038 */
({
	async method(dataset, runConfig) {
		const key = this.cache.key(dataset.value, runConfig);
		const cached = this.cache.get(key);
		if (cached) return /* @__PURE__ */ _cloneDataset(cached);
		let promise$1 = activeRuns?.get(key);
		if (!promise$1) {
			activeRuns ?? (activeRuns = /* @__PURE__ */ new Map());
			promise$1 = Promise.resolve(schema["~run"](dataset, runConfig));
			activeRuns.set(key, promise$1);
		}
		try {
			const outputDataset = await promise$1;
			this.cache.set(key, outputDataset);
			return /* @__PURE__ */ _cloneDataset(outputDataset);
		} finally {
			activeRuns?.delete(key);
		}
	},
});
/** @line 4038 */
({
	async method(i, s) {
		let t = this.cache.key(i.value, s),
			u = this.cache.get(t);
		if (u) return z(u);
		let o = e?.get(t);
		o || (e ?? (e = new Map()), (o = Promise.resolve(r["~run"](i, s))), e.set(t, o));
		try {
			let l = await o;
			return (this.cache.set(t, l), z(l));
		} finally {
			e?.delete(t);
		}
	},
});
/** @line 4109 */
(function fallback(schema, fallback$1) {
	return _standardSchema({
		...schema,
		fallback: fallback$1,
		"~run"(dataset, config$1) {
			const outputDataset = schema["~run"](dataset, config$1);
			return outputDataset.issues
				? {
						typed: true,
						value: /* @__PURE__ */ getFallback(this, outputDataset, config$1),
					}
				: outputDataset;
		},
	});
});
/** @line 4109 */
(function at(r, n) {
	return a({
		...r,
		fallback: n,
		"~run"(e, i) {
			let s = r["~run"](e, i);
			return s.issues ? { typed: !0, value: d(this, s, i) } : s;
		},
	});
});
/** @line 4113 */
({
	method(dataset, config$1) {
		const outputDataset = schema["~run"](dataset, config$1);
		return outputDataset.issues
			? {
					typed: true,
					value: /* @__PURE__ */ getFallback(this, outputDataset, config$1),
				}
			: outputDataset;
	},
});
/** @line 4113 */
({
	method(e, i) {
		let s = r["~run"](e, i);
		return s.issues ? { typed: !0, value: d(this, s, i) } : s;
	},
});
/** @line 4126 */
(function fallbackAsync(schema, fallback$1) {
	return _standardSchema({
		...schema,
		fallback: fallback$1,
		async: true,
		async "~run"(dataset, config$1) {
			const outputDataset = await schema["~run"](dataset, config$1);
			return outputDataset.issues
				? {
						typed: true,
						value: await /* @__PURE__ */ getFallback(this, outputDataset, config$1),
					}
				: outputDataset;
		},
	});
});
/** @line 4126 */
(function ht(r, n) {
	return a({
		...r,
		fallback: n,
		async: !0,
		async "~run"(e, i) {
			let s = await r["~run"](e, i);
			return s.issues ? { typed: !0, value: await d(this, s, i) } : s;
		},
	});
});
/** @line 4131 */
({
	async method(dataset, config$1) {
		const outputDataset = await schema["~run"](dataset, config$1);
		return outputDataset.issues
			? {
					typed: true,
					value: await /* @__PURE__ */ getFallback(this, outputDataset, config$1),
				}
			: outputDataset;
	},
});
/** @line 4131 */
({
	async method(e, i) {
		let s = await r["~run"](e, i);
		return s.issues ? { typed: !0, value: await d(this, s, i) } : s;
	},
});
/** @line 4144 */
(function flatten(issues) {
	const flatErrors = {};
	for (const issue of issues)
		if (issue.path) {
			const dotPath = /* @__PURE__ */ getDotPath(issue);
			if (dotPath !== null) {
				if (!flatErrors.nested) flatErrors.nested = {};
				if (Object.prototype.hasOwnProperty.call(flatErrors.nested, dotPath))
					flatErrors.nested[dotPath].push(issue.message);
				else flatErrors.nested[dotPath] = [issue.message];
			} else if (flatErrors.other) flatErrors.other.push(issue.message);
			else flatErrors.other = [issue.message];
		} else if (flatErrors.root) flatErrors.root.push(issue.message);
		else flatErrors.root = [issue.message];
	return flatErrors;
});
/** @line 4144 */
(function vt(r) {
	let n = {};
	for (let e of r)
		if (e.path) {
			let i = H(e);
			i !== null
				? (n.nested || (n.nested = {}),
					Object.prototype.hasOwnProperty.call(n.nested, i)
						? n.nested[i].push(e.message)
						: (n.nested[i] = [e.message]))
				: n.other
					? n.other.push(e.message)
					: (n.other = [e.message]);
		} else n.root ? n.root.push(e.message) : (n.root = [e.message]);
	return n;
});
/** @line 4144 */
(function n0(e) {
	let t = {};
	for (let n of e)
		if (n.path) {
			let e = X(n);
			null !== e
				? (t.nested || (t.nested = {}),
					Object.prototype.hasOwnProperty.call(t.nested, e)
						? t.nested[e].push(n.message)
						: (t.nested[e] = [n.message]))
				: t.other
					? t.other.push(n.message)
					: (t.other = [n.message]);
		} else t.root ? t.root.push(n.message) : (t.root = [n.message]);
	return t;
});
/** @line 4170 */
(function forward(action, path) {
	return {
		...action,
		"~run"(dataset, config$1) {
			const prevIssues = dataset.issues && [...dataset.issues];
			dataset = action["~run"](dataset, config$1);
			if (dataset.issues) {
				for (const issue of dataset.issues)
					if (!prevIssues?.includes(issue)) {
						let pathInput = dataset.value;
						for (const key of path) {
							const pathValue = pathInput[key];
							const pathItem = {
								type: "unknown",
								origin: "value",
								input: pathInput,
								key,
								value: pathValue,
							};
							if (issue.path) issue.path.push(pathItem);
							else issue.path = [pathItem];
							if (!pathValue) break;
							pathInput = pathValue;
						}
					}
			}
			return dataset;
		},
	};
});
/** @line 4170 */
(function mt(r, n) {
	return {
		...r,
		"~run"(e, i) {
			let s = e.issues && [...e.issues];
			if (((e = r["~run"](e, i)), e.issues)) {
				for (let t of e.issues)
					if (!s?.includes(t)) {
						let u = e.value;
						for (let o of n) {
							let l = u[o],
								f = { type: "unknown", origin: "value", input: u, key: o, value: l };
							if ((t.path ? t.path.push(f) : (t.path = [f]), !l)) break;
							u = l;
						}
					}
			}
			return e;
		},
	};
});
/** @line 4170 */
(function n2(e, t) {
	return {
		...e,
		"~run"(n, r) {
			let s = n.issues && [...n.issues];
			if ((n = e["~run"](n, r)).issues) {
				for (let e of n.issues)
					if (!s?.includes(e)) {
						let r = n.value;
						for (let n of t) {
							let t = r[n],
								s = { type: "unknown", origin: "value", input: r, key: n, value: t };
							if ((e.path ? e.path.push(s) : (e.path = [s]), !t)) break;
							r = t;
						}
					}
			}
			return n;
		},
	};
});
/** @line 4173 */
({
	method(dataset, config$1) {
		const prevIssues = dataset.issues && [...dataset.issues];
		dataset = action["~run"](dataset, config$1);
		if (dataset.issues) {
			for (const issue of dataset.issues)
				if (!prevIssues?.includes(issue)) {
					let pathInput = dataset.value;
					for (const key of path) {
						const pathValue = pathInput[key];
						const pathItem = {
							type: "unknown",
							origin: "value",
							input: pathInput,
							key,
							value: pathValue,
						};
						if (issue.path) issue.path.push(pathItem);
						else issue.path = [pathItem];
						if (!pathValue) break;
						pathInput = pathValue;
					}
				}
		}
		return dataset;
	},
});
/** @line 4173 */
({
	method(e, i) {
		let s = e.issues && [...e.issues];
		if (((e = r["~run"](e, i)), e.issues)) {
			for (let t of e.issues)
				if (!s?.includes(t)) {
					let u = e.value;
					for (let o of n) {
						let l = u[o],
							f = { type: "unknown", origin: "value", input: u, key: o, value: l };
						if ((t.path ? t.path.push(f) : (t.path = [f]), !l)) break;
						u = l;
					}
				}
		}
		return e;
	},
});
/** @line 4173 */
({
	method(n, r) {
		let s = n.issues && [...n.issues];
		if ((n = e["~run"](n, r)).issues) {
			for (let e of n.issues)
				if (!s?.includes(e)) {
					let r = n.value;
					for (let n of t) {
						let t = r[n],
							s = { type: "unknown", origin: "value", input: r, key: n, value: t };
						if ((e.path ? e.path.push(s) : (e.path = [s]), !t)) break;
						r = t;
					}
				}
		}
		return n;
	},
});
/** @line 4211 */
(function forwardAsync(action, path) {
	return {
		...action,
		async: true,
		async "~run"(dataset, config$1) {
			const prevIssues = dataset.issues && [...dataset.issues];
			dataset = await action["~run"](dataset, config$1);
			if (dataset.issues) {
				for (const issue of dataset.issues)
					if (!prevIssues?.includes(issue)) {
						let pathInput = dataset.value;
						for (const key of path) {
							const pathValue = pathInput[key];
							const pathItem = {
								type: "unknown",
								origin: "value",
								input: pathInput,
								key,
								value: pathValue,
							};
							if (issue.path) issue.path.push(pathItem);
							else issue.path = [pathItem];
							if (!pathValue) break;
							pathInput = pathValue;
						}
					}
			}
			return dataset;
		},
	};
});
/** @line 4211 */
(function kt(r, n) {
	return {
		...r,
		async: !0,
		async "~run"(e, i) {
			let s = e.issues && [...e.issues];
			if (((e = await r["~run"](e, i)), e.issues)) {
				for (let t of e.issues)
					if (!s?.includes(t)) {
						let u = e.value;
						for (let o of n) {
							let l = u[o],
								f = { type: "unknown", origin: "value", input: u, key: o, value: l };
							if ((t.path ? t.path.push(f) : (t.path = [f]), !l)) break;
							u = l;
						}
					}
			}
			return e;
		},
	};
});
/** @line 4211 */
(function n4(e, t) {
	return {
		...e,
		async: !0,
		async "~run"(n, r) {
			let s = n.issues && [...n.issues];
			if ((n = await e["~run"](n, r)).issues) {
				for (let e of n.issues)
					if (!s?.includes(e)) {
						let r = n.value;
						for (let n of t) {
							let t = r[n],
								s = { type: "unknown", origin: "value", input: r, key: n, value: t };
							if ((e.path ? e.path.push(s) : (e.path = [s]), !t)) break;
							r = t;
						}
					}
			}
			return n;
		},
	};
});
/** @line 4215 */
({
	async method(dataset, config$1) {
		const prevIssues = dataset.issues && [...dataset.issues];
		dataset = await action["~run"](dataset, config$1);
		if (dataset.issues) {
			for (const issue of dataset.issues)
				if (!prevIssues?.includes(issue)) {
					let pathInput = dataset.value;
					for (const key of path) {
						const pathValue = pathInput[key];
						const pathItem = {
							type: "unknown",
							origin: "value",
							input: pathInput,
							key,
							value: pathValue,
						};
						if (issue.path) issue.path.push(pathItem);
						else issue.path = [pathItem];
						if (!pathValue) break;
						pathInput = pathValue;
					}
				}
		}
		return dataset;
	},
});
/** @line 4215 */
({
	async method(e, i) {
		let s = e.issues && [...e.issues];
		if (((e = await r["~run"](e, i)), e.issues)) {
			for (let t of e.issues)
				if (!s?.includes(t)) {
					let u = e.value;
					for (let o of n) {
						let l = u[o],
							f = { type: "unknown", origin: "value", input: u, key: o, value: l };
						if ((t.path ? t.path.push(f) : (t.path = [f]), !l)) break;
						u = l;
					}
				}
		}
		return e;
	},
});
/** @line 4215 */
({
	async method(n, r) {
		let s = n.issues && [...n.issues];
		if ((n = await e["~run"](n, r)).issues) {
			for (let e of n.issues)
				if (!s?.includes(e)) {
					let r = n.value;
					for (let n of t) {
						let t = r[n],
							s = { type: "unknown", origin: "value", input: r, key: n, value: t };
						if ((e.path ? e.path.push(s) : (e.path = [s]), !t)) break;
						r = t;
					}
				}
		}
		return n;
	},
});
/** @line 4336 */
(function getExamples(schema) {
	const examples$1 = [];
	function depthFirstCollect(schema$1) {
		if ("pipe" in schema$1) {
			for (const item of schema$1.pipe)
				if (item.kind === "schema" && "pipe" in item) depthFirstCollect(item);
				else if (item.kind === "metadata" && item.type === "examples")
					for (const example of item.examples) examples$1.push(example);
		}
	}
	depthFirstCollect(schema);
	return examples$1;
});
/** @line 4336 */
(function gt(r) {
	let n = [];
	function e(i) {
		if ("pipe" in i) {
			for (let s of i.pipe)
				if (s.kind === "schema" && "pipe" in s) e(s);
				else if (s.kind === "metadata" && s.type === "examples")
					for (let t of s.examples) n.push(t);
		}
	}
	return (e(r), n);
});
/** @line 4336 */
(function n6(e) {
	let t = [];
	return (
		!(function e(n) {
			if ("pipe" in n) {
				for (let r of n.pipe)
					if ("schema" === r.kind && "pipe" in r) e(r);
					else if ("metadata" === r.kind && "examples" === r.type)
						for (let e of r.examples) t.push(e);
			}
		})(e),
		t
	);
});
/** @line 4336 */
(function e(n) {
	if ("pipe" in n) {
		for (let r of n.pipe)
			if ("schema" === r.kind && "pipe" in r) e(r);
			else if ("metadata" === r.kind && "examples" === r.type) for (let e of r.examples) t.push(e);
	}
});
/** @line 4338 */
(function depthFirstCollect(schema$1) {
	if ("pipe" in schema$1) {
		for (const item of schema$1.pipe)
			if (item.kind === "schema" && "pipe" in item) depthFirstCollect(item);
			else if (item.kind === "metadata" && item.type === "examples")
				for (const example of item.examples) examples$1.push(example);
	}
});
/** @line 4407 */
(function getMetadata(schema) {
	const result = {};
	function depthFirstMerge(schema$1) {
		if ("pipe" in schema$1) {
			for (const item of schema$1.pipe)
				if (item.kind === "schema" && "pipe" in item) depthFirstMerge(item);
				else if (item.kind === "metadata" && item.type === "metadata")
					Object.assign(result, item.metadata);
		}
	}
	depthFirstMerge(schema);
	return result;
});
/** @line 4407 */
(function xt(r) {
	let n = {};
	function e(i) {
		if ("pipe" in i)
			for (let s of i.pipe)
				s.kind === "schema" && "pipe" in s
					? e(s)
					: s.kind === "metadata" && s.type === "metadata" && Object.assign(n, s.metadata);
	}
	return (e(r), n);
});
/** @line 4407 */
(function n9(e) {
	let t = {};
	return (
		!(function e(n) {
			if ("pipe" in n)
				for (let r of n.pipe)
					"schema" === r.kind && "pipe" in r
						? e(r)
						: "metadata" === r.kind && "metadata" === r.type && Object.assign(t, r.metadata);
		})(e),
		t
	);
});
/** @line 4407 */
(function e(n) {
	if ("pipe" in n)
		for (let r of n.pipe)
			"schema" === r.kind && "pipe" in r
				? e(r)
				: "metadata" === r.kind && "metadata" === r.type && Object.assign(t, r.metadata);
});
/** @line 4409 */
(function depthFirstMerge(schema$1) {
	if ("pipe" in schema$1) {
		for (const item of schema$1.pipe)
			if (item.kind === "schema" && "pipe" in item) depthFirstMerge(item);
			else if (item.kind === "metadata" && item.type === "metadata")
				Object.assign(result, item.metadata);
	}
});
/** @line 4409 */
(function e(i) {
	if ("pipe" in i)
		for (let s of i.pipe)
			s.kind === "schema" && "pipe" in s
				? e(s)
				: s.kind === "metadata" && s.type === "metadata" && Object.assign(n, s.metadata);
});
/** @line 4466 */
(function any() {
	return _standardSchema({
		kind: "schema",
		type: "any",
		reference: any,
		expects: "any",
		async: false,
		"~run"(dataset) {
			dataset.typed = true;
			return dataset;
		},
	});
});
/** @line 4466 */
(function Ei() {
	return a({
		kind: "schema",
		type: "any",
		reference: Ei,
		expects: "any",
		async: !1,
		"~run"(r) {
			return ((r.typed = !0), r);
		},
	});
});
/** @line 4466 */
(function re() {
	return D({
		kind: "schema",
		type: "any",
		reference: re,
		expects: "any",
		async: !1,
		"~run": (e) => ((e.typed = !0), e),
	});
});
/** @line 4483 */
(function array(item, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "array",
		reference: array,
		expects: "Array",
		async: false,
		item,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				for (let key = 0; key < input.length; key++) {
					const value$1 = input[key];
					const itemDataset = this.item["~run"]({ value: value$1 }, config$1);
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4483 */
(function Ai(r, n) {
	return a({
		kind: "schema",
		type: "array",
		reference: Ai,
		expects: "Array",
		async: !1,
		item: r,
		message: n,
		"~run"(e, i) {
			let s = e.value;
			if (Array.isArray(s)) {
				((e.typed = !0), (e.value = []));
				for (let t = 0; t < s.length; t++) {
					let u = s[t],
						o = this.item["~run"]({ value: u }, i);
					if (o.issues) {
						let l = { type: "array", origin: "value", input: s, key: t, value: u };
						for (let f of o.issues)
							(f.path ? f.path.unshift(l) : (f.path = [l]), e.issues?.push(f));
						if ((e.issues || (e.issues = o.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(o.typed || (e.typed = !1), e.value.push(o.value));
				}
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 4492 */
({
	method(dataset, config$1) {
		const input = dataset.value;
		if (Array.isArray(input)) {
			dataset.typed = true;
			dataset.value = [];
			for (let key = 0; key < input.length; key++) {
				const value$1 = input[key];
				const itemDataset = this.item["~run"]({ value: value$1 }, config$1);
				if (itemDataset.issues) {
					const pathItem = {
						type: "array",
						origin: "value",
						input,
						key,
						value: value$1,
					};
					for (const issue of itemDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = itemDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!itemDataset.typed) dataset.typed = false;
				dataset.value.push(itemDataset.value);
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 4492 */
({
	method(e, i) {
		let s = e.value;
		if (Array.isArray(s)) {
			((e.typed = !0), (e.value = []));
			for (let t = 0; t < s.length; t++) {
				let u = s[t],
					o = this.item["~run"]({ value: u }, i);
				if (o.issues) {
					let l = { type: "array", origin: "value", input: s, key: t, value: u };
					for (let f of o.issues) (f.path ? f.path.unshift(l) : (f.path = [l]), e.issues?.push(f));
					if ((e.issues || (e.issues = o.issues), i.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(o.typed || (e.typed = !1), e.value.push(o.value));
			}
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 4531 */
(function arrayAsync(item, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "array",
		reference: arrayAsync,
		expects: "Array",
		async: true,
		item,
		message: message$1,
		async "~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				const itemDatasets = await Promise.all(
					input.map((value$1) => this.item["~run"]({ value: value$1 }, config$1)),
				);
				for (let key = 0; key < itemDatasets.length; key++) {
					const itemDataset = itemDatasets[key];
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: input[key],
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4531 */
(function _i(r, n) {
	return a({
		kind: "schema",
		type: "array",
		reference: _i,
		expects: "Array",
		async: !0,
		item: r,
		message: n,
		async "~run"(e, i) {
			let s = e.value;
			if (Array.isArray(s)) {
				((e.typed = !0), (e.value = []));
				let t = await Promise.all(s.map((u) => this.item["~run"]({ value: u }, i)));
				for (let u = 0; u < t.length; u++) {
					let o = t[u];
					if (o.issues) {
						let l = { type: "array", origin: "value", input: s, key: u, value: s[u] };
						for (let f of o.issues)
							(f.path ? f.path.unshift(l) : (f.path = [l]), e.issues?.push(f));
						if ((e.issues || (e.issues = o.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(o.typed || (e.typed = !1), e.value.push(o.value));
				}
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 4540 */
({
	async method(dataset, config$1) {
		const input = dataset.value;
		if (Array.isArray(input)) {
			dataset.typed = true;
			dataset.value = [];
			const itemDatasets = await Promise.all(
				input.map((value$1) => this.item["~run"]({ value: value$1 }, config$1)),
			);
			for (let key = 0; key < itemDatasets.length; key++) {
				const itemDataset = itemDatasets[key];
				if (itemDataset.issues) {
					const pathItem = {
						type: "array",
						origin: "value",
						input,
						key,
						value: input[key],
					};
					for (const issue of itemDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = itemDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!itemDataset.typed) dataset.typed = false;
				dataset.value.push(itemDataset.value);
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 4540 */
({
	async method(e, i) {
		let s = e.value;
		if (Array.isArray(s)) {
			((e.typed = !0), (e.value = []));
			let t = await Promise.all(s.map((u) => this.item["~run"]({ value: u }, i)));
			for (let u = 0; u < t.length; u++) {
				let o = t[u];
				if (o.issues) {
					let l = { type: "array", origin: "value", input: s, key: u, value: s[u] };
					for (let f of o.issues) (f.path ? f.path.unshift(l) : (f.path = [l]), e.issues?.push(f));
					if ((e.issues || (e.issues = o.issues), i.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(o.typed || (e.typed = !1), e.value.push(o.value));
			}
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 4579 */
(function bigint(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "bigint",
		reference: bigint,
		expects: "bigint",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (typeof dataset.value === "bigint") dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4579 */
(function wi(r) {
	return a({
		kind: "schema",
		type: "bigint",
		reference: wi,
		expects: "bigint",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (typeof n.value == "bigint" ? (n.typed = !0) : c(this, "type", n, e), n);
		},
	});
});
/** @line 4579 */
(function rr(e) {
	return D({
		kind: "schema",
		type: "bigint",
		reference: rr,
		expects: "bigint",
		async: !1,
		message: e,
		"~run"(e, t) {
			return ("bigint" == typeof e.value ? (e.typed = !0) : w(this, "type", e, t), e);
		},
	});
});
/** @line 4598 */
(function blob(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "blob",
		reference: blob,
		expects: "Blob",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.value instanceof Blob) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4598 */
(function Di(r) {
	return a({
		kind: "schema",
		type: "blob",
		reference: Di,
		expects: "Blob",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (n.value instanceof Blob ? (n.typed = !0) : c(this, "type", n, e), n);
		},
	});
});
/** @line 4617 */
(function boolean(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "boolean",
		reference: boolean,
		expects: "boolean",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (typeof dataset.value === "boolean") dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4617 */
(function Ii(r) {
	return a({
		kind: "schema",
		type: "boolean",
		reference: Ii,
		expects: "boolean",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (typeof n.value == "boolean" ? (n.typed = !0) : c(this, "type", n, e), n);
		},
	});
});
/** @line 4617 */
(function ri(e) {
	return D({
		kind: "schema",
		type: "boolean",
		reference: ri,
		expects: "boolean",
		async: !1,
		message: e,
		"~run"(e, t) {
			return ("boolean" == typeof e.value ? (e.typed = !0) : w(this, "type", e, t), e);
		},
	});
});
/** @line 4636 */
(function custom(check$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "custom",
		reference: custom,
		expects: "unknown",
		async: false,
		check: check$1,
		message: message$1,
		"~run"(dataset, config$1) {
			if (this.check(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4636 */
(function ji(r, n) {
	return a({
		kind: "schema",
		type: "custom",
		reference: ji,
		expects: "unknown",
		async: !1,
		check: r,
		message: n,
		"~run"(e, i) {
			return (this.check(e.value) ? (e.typed = !0) : c(this, "type", e, i), e);
		},
	});
});
/** @line 4656 */
(function customAsync(check$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "custom",
		reference: customAsync,
		expects: "unknown",
		async: true,
		check: check$1,
		message: message$1,
		async "~run"(dataset, config$1) {
			if (await this.check(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4656 */
(function Oi(r, n) {
	return a({
		kind: "schema",
		type: "custom",
		reference: Oi,
		expects: "unknown",
		async: !0,
		check: r,
		message: n,
		async "~run"(e, i) {
			return ((await this.check(e.value)) ? (e.typed = !0) : c(this, "type", e, i), e);
		},
	});
});
/** @line 4676 */
(function date(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "date",
		reference: date,
		expects: "Date",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.value instanceof Date)
				if (!isNaN(dataset.value)) dataset.typed = true;
				else _addIssue(this, "type", dataset, config$1, { received: '"Invalid Date"' });
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4676 */
(function Fi(r) {
	return a({
		kind: "schema",
		type: "date",
		reference: Fi,
		expects: "Date",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (
				n.value instanceof Date
					? isNaN(n.value)
						? c(this, "type", n, e, { received: '"Invalid Date"' })
						: (n.typed = !0)
					: c(this, "type", n, e),
				n
			);
		},
	});
});
/** @line 4684 */
({
	method(dataset, config$1) {
		if (dataset.value instanceof Date)
			if (!isNaN(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1, { received: '"Invalid Date"' });
		else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 4684 */
({
	method(n, e) {
		return (
			n.value instanceof Date
				? isNaN(n.value)
					? c(this, "type", n, e, { received: '"Invalid Date"' })
					: (n.typed = !0)
				: c(this, "type", n, e),
			n
		);
	},
});
/** @line 4696 */
(function enum_(enum__, message$1) {
	const options = [];
	for (const key in enum__)
		if (
			`${+key}` !== key ||
			typeof enum__[key] !== "string" ||
			!Object.is(enum__[enum__[key]], +key)
		)
			options.push(enum__[key]);
	return _standardSchema({
		kind: "schema",
		type: "enum",
		reference: enum_,
		expects: /* @__PURE__ */ _joinExpects(options.map(_stringify), "|"),
		async: false,
		enum: enum__,
		options,
		message: message$1,
		"~run"(dataset, config$1) {
			if (this.options.includes(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4696 */
(function Pi(r, n) {
	let e = [];
	for (let i in r)
		(`${+i}` !== i || typeof r[i] != "string" || !Object.is(r[r[i]], +i)) && e.push(r[i]);
	return a({
		kind: "schema",
		type: "enum",
		reference: Pi,
		expects: x(e.map(k), "|"),
		async: !1,
		enum: r,
		options: e,
		message: n,
		"~run"(i, s) {
			return (this.options.includes(i.value) ? (i.typed = !0) : c(this, "type", i, s), i);
		},
	});
});
/** @line 4696 */
(function rc(e, t) {
	let n = [];
	for (let t in e)
		(`${+t}` === t && "string" == typeof e[t] && Object.is(e[e[t]], +t)) || n.push(e[t]);
	return D({
		kind: "schema",
		type: "enum",
		reference: rc,
		expects: z(n.map(E), "|"),
		async: !1,
		enum: e,
		options: n,
		message: t,
		"~run"(e, t) {
			return (this.options.includes(e.value) ? (e.typed = !0) : w(this, "type", e, t), e);
		},
	});
});
/** @line 4719 */
(function exactOptional(wrapped, default_) {
	return _standardSchema({
		kind: "schema",
		type: "exact_optional",
		reference: exactOptional,
		expects: wrapped.expects,
		async: false,
		wrapped,
		default: default_,
		"~run"(dataset, config$1) {
			return this.wrapped["~run"](dataset, config$1);
		},
	});
});
/** @line 4719 */
(function qi(r, n) {
	return a({
		kind: "schema",
		type: "exact_optional",
		reference: qi,
		expects: r.expects,
		async: !1,
		wrapped: r,
		default: n,
		"~run"(e, i) {
			return this.wrapped["~run"](e, i);
		},
	});
});
/** @line 4737 */
(function exactOptionalAsync(wrapped, default_) {
	return _standardSchema({
		kind: "schema",
		type: "exact_optional",
		reference: exactOptionalAsync,
		expects: wrapped.expects,
		async: true,
		wrapped,
		default: default_,
		async "~run"(dataset, config$1) {
			return this.wrapped["~run"](dataset, config$1);
		},
	});
});
/** @line 4737 */
(function Ci(r, n) {
	return a({
		kind: "schema",
		type: "exact_optional",
		reference: Ci,
		expects: r.expects,
		async: !0,
		wrapped: r,
		default: n,
		async "~run"(e, i) {
			return this.wrapped["~run"](e, i);
		},
	});
});
/** @line 4755 */
(function file(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "file",
		reference: file,
		expects: "File",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.value instanceof File) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4755 */
(function Ni(r) {
	return a({
		kind: "schema",
		type: "file",
		reference: Ni,
		expects: "File",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (n.value instanceof File ? (n.typed = !0) : c(this, "type", n, e), n);
		},
	});
});
/** @line 4774 */
(function function_(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "function",
		reference: function_,
		expects: "Function",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (typeof dataset.value === "function") dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4774 */
(function Si(r) {
	return a({
		kind: "schema",
		type: "function",
		reference: Si,
		expects: "Function",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (typeof n.value == "function" ? (n.typed = !0) : c(this, "type", n, e), n);
		},
	});
});
/** @line 4774 */
(function ry(e) {
	return D({
		kind: "schema",
		type: "function",
		reference: ry,
		expects: "Function",
		async: !1,
		message: e,
		"~run"(e, t) {
			return ("function" == typeof e.value ? (e.typed = !0) : w(this, "type", e, t), e);
		},
	});
});
/** @line 4793 */
(function instance(class_, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "instance",
		reference: instance,
		expects: class_.name,
		async: false,
		class: class_,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.value instanceof this.class) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4793 */
(function Ri(r, n) {
	return a({
		kind: "schema",
		type: "instance",
		reference: Ri,
		expects: r.name,
		async: !1,
		class: r,
		message: n,
		"~run"(e, i) {
			return (e.value instanceof this.class ? (e.typed = !0) : c(this, "type", e, i), e);
		},
	});
});
/** @line 4823 */
(function _merge(value1, value2) {
	if (typeof value1 === typeof value2) {
		if (
			/* @__PURE__ */ _isSameValueZero(value1, value2) ||
			(value1 instanceof Date &&
				value2 instanceof Date &&
				/* @__PURE__ */ _isSameValueZero(+value1, +value2))
		)
			return { value: value1 };
		if (value1 && value2 && value1.constructor === Object && value2.constructor === Object) {
			const nextValue = {
				...value1,
				...value2,
			};
			for (const key in value2)
				if (
					Object.prototype.hasOwnProperty.call(value1, key) &&
					Object.prototype.hasOwnProperty.call(value2, key)
				) {
					const dataset = /* @__PURE__ */ _merge(value1[key], value2[key]);
					if (dataset.issue) return dataset;
					nextValue[key] = dataset.value;
				}
			return { value: nextValue };
		}
		if (Array.isArray(value1) && Array.isArray(value2)) {
			if (value1.length === value2.length) {
				const nextValue = [...value1];
				for (let index = 0; index < value1.length; index++) {
					const dataset = /* @__PURE__ */ _merge(value1[index], value2[index]);
					if (dataset.issue) return dataset;
					nextValue[index] = dataset.value;
				}
				return { value: nextValue };
			}
		}
	}
	return { issue: true };
});
/** @line 4823 */
(function $(r, n) {
	if (typeof r == typeof n) {
		if (G(r, n) || (r instanceof Date && n instanceof Date && G(+r, +n))) return { value: r };
		if (r && n && r.constructor === Object && n.constructor === Object) {
			let e = { ...r, ...n };
			for (let i in n)
				if (
					Object.prototype.hasOwnProperty.call(r, i) &&
					Object.prototype.hasOwnProperty.call(n, i)
				) {
					let s = $(r[i], n[i]);
					if (s.issue) return s;
					e[i] = s.value;
				}
			return { value: e };
		}
		if (Array.isArray(r) && Array.isArray(n) && r.length === n.length) {
			let e = [...r];
			for (let i = 0; i < r.length; i++) {
				let s = $(r[i], n[i]);
				if (s.issue) return s;
				e[i] = s.value;
			}
			return { value: e };
		}
	}
	return { issue: !0 };
});
/** @line 4856 */
(function intersect(options, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "intersect",
		reference: intersect,
		expects: /* @__PURE__ */ _joinExpects(
			options.map((option) => option.expects),
			"&",
		),
		async: false,
		options,
		message: message$1,
		"~run"(dataset, config$1) {
			if (this.options.length) {
				const input = dataset.value;
				let outputs;
				dataset.typed = true;
				for (const schema of this.options) {
					const optionDataset = schema["~run"]({ value: input }, config$1);
					if (optionDataset.issues) {
						if (dataset.issues)
							for (const issue of optionDataset.issues) dataset.issues.push(issue);
						else dataset.issues = optionDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!optionDataset.typed) dataset.typed = false;
					if (dataset.typed)
						if (outputs) outputs.push(optionDataset.value);
						else outputs = [optionDataset.value];
				}
				if (dataset.typed) {
					dataset.value = outputs[0];
					for (let index = 1; index < outputs.length; index++) {
						const mergeDataset = /* @__PURE__ */ _merge(dataset.value, outputs[index]);
						if (mergeDataset.issue) {
							_addIssue(this, "type", dataset, config$1, { received: "unknown" });
							break;
						}
						dataset.value = mergeDataset.value;
					}
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4856 */
(function Mi(r, n) {
	return a({
		kind: "schema",
		type: "intersect",
		reference: Mi,
		expects: x(
			r.map((e) => e.expects),
			"&",
		),
		async: !1,
		options: r,
		message: n,
		"~run"(e, i) {
			if (this.options.length) {
				let s = e.value,
					t;
				e.typed = !0;
				for (let u of this.options) {
					let o = u["~run"]({ value: s }, i);
					if (o.issues) {
						if (e.issues) for (let l of o.issues) e.issues.push(l);
						else e.issues = o.issues;
						if (i.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					(o.typed || (e.typed = !1), e.typed && (t ? t.push(o.value) : (t = [o.value])));
				}
				if (e.typed) {
					e.value = t[0];
					for (let u = 1; u < t.length; u++) {
						let o = $(e.value, t[u]);
						if (o.issue) {
							c(this, "type", e, i, { received: "unknown" });
							break;
						}
						e.value = o.value;
					}
				}
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 4856 */
(function rv(e, t) {
	return D({
		kind: "schema",
		type: "intersect",
		reference: rv,
		expects: z(
			e.map((e) => e.expects),
			"&",
		),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			if (this.options.length) {
				let n,
					r = e.value;
				for (let s of ((e.typed = !0), this.options)) {
					let i = s["~run"]({ value: r }, t);
					if (i.issues) {
						if (e.issues) for (let t of i.issues) e.issues.push(t);
						else e.issues = i.issues;
						if (t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					(i.typed || (e.typed = !1), e.typed && (n ? n.push(i.value) : (n = [i.value])));
				}
				if (e.typed) {
					e.value = n[0];
					for (let r = 1; r < n.length; r++) {
						let s = rh(e.value, n[r]);
						if (s.issue) {
							w(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = s.value;
					}
				}
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 4865 */
({
	method(dataset, config$1) {
		if (this.options.length) {
			const input = dataset.value;
			let outputs;
			dataset.typed = true;
			for (const schema of this.options) {
				const optionDataset = schema["~run"]({ value: input }, config$1);
				if (optionDataset.issues) {
					if (dataset.issues) for (const issue of optionDataset.issues) dataset.issues.push(issue);
					else dataset.issues = optionDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!optionDataset.typed) dataset.typed = false;
				if (dataset.typed)
					if (outputs) outputs.push(optionDataset.value);
					else outputs = [optionDataset.value];
			}
			if (dataset.typed) {
				dataset.value = outputs[0];
				for (let index = 1; index < outputs.length; index++) {
					const mergeDataset = /* @__PURE__ */ _merge(dataset.value, outputs[index]);
					if (mergeDataset.issue) {
						_addIssue(this, "type", dataset, config$1, { received: "unknown" });
						break;
					}
					dataset.value = mergeDataset.value;
				}
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 4865 */
({
	method(e, i) {
		if (this.options.length) {
			let s = e.value,
				t;
			e.typed = !0;
			for (let u of this.options) {
				let o = u["~run"]({ value: s }, i);
				if (o.issues) {
					if (e.issues) for (let l of o.issues) e.issues.push(l);
					else e.issues = o.issues;
					if (i.abortEarly) {
						e.typed = !1;
						break;
					}
				}
				(o.typed || (e.typed = !1), e.typed && (t ? t.push(o.value) : (t = [o.value])));
			}
			if (e.typed) {
				e.value = t[0];
				for (let u = 1; u < t.length; u++) {
					let o = $(e.value, t[u]);
					if (o.issue) {
						c(this, "type", e, i, { received: "unknown" });
						break;
					}
					e.value = o.value;
				}
			}
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 4865 */
({
	method(e, t) {
		if (this.options.length) {
			let n,
				r = e.value;
			for (let s of ((e.typed = !0), this.options)) {
				let i = s["~run"]({ value: r }, t);
				if (i.issues) {
					if (e.issues) for (let t of i.issues) e.issues.push(t);
					else e.issues = i.issues;
					if (t.abortEarly) {
						e.typed = !1;
						break;
					}
				}
				(i.typed || (e.typed = !1), e.typed && (n ? n.push(i.value) : (n = [i.value])));
			}
			if (e.typed) {
				e.value = n[0];
				for (let r = 1; r < n.length; r++) {
					let s = rh(e.value, n[r]);
					if (s.issue) {
						w(this, "type", e, t, { received: "unknown" });
						break;
					}
					e.value = s.value;
				}
			}
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 4904 */
(function intersectAsync(options, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "intersect",
		reference: intersectAsync,
		expects: /* @__PURE__ */ _joinExpects(
			options.map((option) => option.expects),
			"&",
		),
		async: true,
		options,
		message: message$1,
		async "~run"(dataset, config$1) {
			if (this.options.length) {
				const input = dataset.value;
				let outputs;
				dataset.typed = true;
				const optionDatasets = await Promise.all(
					this.options.map((schema) => schema["~run"]({ value: input }, config$1)),
				);
				for (const optionDataset of optionDatasets) {
					if (optionDataset.issues) {
						if (dataset.issues)
							for (const issue of optionDataset.issues) dataset.issues.push(issue);
						else dataset.issues = optionDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!optionDataset.typed) dataset.typed = false;
					if (dataset.typed)
						if (outputs) outputs.push(optionDataset.value);
						else outputs = [optionDataset.value];
				}
				if (dataset.typed) {
					dataset.value = outputs[0];
					for (let index = 1; index < outputs.length; index++) {
						const mergeDataset = /* @__PURE__ */ _merge(dataset.value, outputs[index]);
						if (mergeDataset.issue) {
							_addIssue(this, "type", dataset, config$1, { received: "unknown" });
							break;
						}
						dataset.value = mergeDataset.value;
					}
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 4904 */
(function zi(r, n) {
	return a({
		kind: "schema",
		type: "intersect",
		reference: zi,
		expects: x(
			r.map((e) => e.expects),
			"&",
		),
		async: !0,
		options: r,
		message: n,
		async "~run"(e, i) {
			if (this.options.length) {
				let s = e.value,
					t;
				e.typed = !0;
				let u = await Promise.all(this.options.map((o) => o["~run"]({ value: s }, i)));
				for (let o of u) {
					if (o.issues) {
						if (e.issues) for (let l of o.issues) e.issues.push(l);
						else e.issues = o.issues;
						if (i.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					(o.typed || (e.typed = !1), e.typed && (t ? t.push(o.value) : (t = [o.value])));
				}
				if (e.typed) {
					e.value = t[0];
					for (let o = 1; o < t.length; o++) {
						let l = $(e.value, t[o]);
						if (l.issue) {
							c(this, "type", e, i, { received: "unknown" });
							break;
						}
						e.value = l.value;
					}
				}
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 4904 */
(function rm(e, t) {
	return D({
		kind: "schema",
		type: "intersect",
		reference: rm,
		expects: z(
			e.map((e) => e.expects),
			"&",
		),
		async: !0,
		options: e,
		message: t,
		async "~run"(e, t) {
			if (this.options.length) {
				let n,
					r = e.value;
				for (let s of ((e.typed = !0),
				await Promise.all(this.options.map((e) => e["~run"]({ value: r }, t))))) {
					if (s.issues) {
						if (e.issues) for (let t of s.issues) e.issues.push(t);
						else e.issues = s.issues;
						if (t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					(s.typed || (e.typed = !1), e.typed && (n ? n.push(s.value) : (n = [s.value])));
				}
				if (e.typed) {
					e.value = n[0];
					for (let r = 1; r < n.length; r++) {
						let s = rh(e.value, n[r]);
						if (s.issue) {
							w(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = s.value;
					}
				}
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 4913 */
({
	async method(dataset, config$1) {
		if (this.options.length) {
			const input = dataset.value;
			let outputs;
			dataset.typed = true;
			const optionDatasets = await Promise.all(
				this.options.map((schema) => schema["~run"]({ value: input }, config$1)),
			);
			for (const optionDataset of optionDatasets) {
				if (optionDataset.issues) {
					if (dataset.issues) for (const issue of optionDataset.issues) dataset.issues.push(issue);
					else dataset.issues = optionDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!optionDataset.typed) dataset.typed = false;
				if (dataset.typed)
					if (outputs) outputs.push(optionDataset.value);
					else outputs = [optionDataset.value];
			}
			if (dataset.typed) {
				dataset.value = outputs[0];
				for (let index = 1; index < outputs.length; index++) {
					const mergeDataset = /* @__PURE__ */ _merge(dataset.value, outputs[index]);
					if (mergeDataset.issue) {
						_addIssue(this, "type", dataset, config$1, { received: "unknown" });
						break;
					}
					dataset.value = mergeDataset.value;
				}
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 4913 */
({
	async method(e, i) {
		if (this.options.length) {
			let s = e.value,
				t;
			e.typed = !0;
			let u = await Promise.all(this.options.map((o) => o["~run"]({ value: s }, i)));
			for (let o of u) {
				if (o.issues) {
					if (e.issues) for (let l of o.issues) e.issues.push(l);
					else e.issues = o.issues;
					if (i.abortEarly) {
						e.typed = !1;
						break;
					}
				}
				(o.typed || (e.typed = !1), e.typed && (t ? t.push(o.value) : (t = [o.value])));
			}
			if (e.typed) {
				e.value = t[0];
				for (let o = 1; o < t.length; o++) {
					let l = $(e.value, t[o]);
					if (l.issue) {
						c(this, "type", e, i, { received: "unknown" });
						break;
					}
					e.value = l.value;
				}
			}
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 4913 */
({
	async method(e, t) {
		if (this.options.length) {
			let n,
				r = e.value;
			for (let s of ((e.typed = !0),
			await Promise.all(this.options.map((e) => e["~run"]({ value: r }, t))))) {
				if (s.issues) {
					if (e.issues) for (let t of s.issues) e.issues.push(t);
					else e.issues = s.issues;
					if (t.abortEarly) {
						e.typed = !1;
						break;
					}
				}
				(s.typed || (e.typed = !1), e.typed && (n ? n.push(s.value) : (n = [s.value])));
			}
			if (e.typed) {
				e.value = n[0];
				for (let r = 1; r < n.length; r++) {
					let s = rh(e.value, n[r]);
					if (s.issue) {
						w(this, "type", e, t, { received: "unknown" });
						break;
					}
					e.value = s.value;
				}
			}
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 4959 */
(function lazy(getter) {
	return _standardSchema({
		kind: "schema",
		type: "lazy",
		reference: lazy,
		expects: "unknown",
		async: false,
		getter,
		"~run"(dataset, config$1) {
			return this.getter(dataset.value)["~run"](dataset, config$1);
		},
	});
});
/** @line 4959 */
(function Gi(r) {
	return a({
		kind: "schema",
		type: "lazy",
		reference: Gi,
		expects: "unknown",
		async: !1,
		getter: r,
		"~run"(n, e) {
			return this.getter(n.value)["~run"](n, e);
		},
	});
});
/** @line 4983 */
(function lazyAsync(getter) {
	return _standardSchema({
		kind: "schema",
		type: "lazy",
		reference: lazyAsync,
		expects: "unknown",
		async: true,
		getter,
		async "~run"(dataset, config$1) {
			return (await this.getter(dataset.value))["~run"](dataset, config$1);
		},
	});
});
/** @line 4983 */
(function $i(r) {
	return a({
		kind: "schema",
		type: "lazy",
		reference: $i,
		expects: "unknown",
		async: !0,
		getter: r,
		async "~run"(n, e) {
			return (await this.getter(n.value))["~run"](n, e);
		},
	});
});
/** @line 5000 */
(function literal(literal_, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "literal",
		reference: literal,
		expects: /* @__PURE__ */ _stringify(literal_),
		async: false,
		literal: literal_,
		message: message$1,
		"~run"(dataset, config$1) {
			if (/* @__PURE__ */ _isSameValueZero(dataset.value, this.literal)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5000 */
(function Ti(r, n) {
	return a({
		kind: "schema",
		type: "literal",
		reference: Ti,
		expects: k(r),
		async: !1,
		literal: r,
		message: n,
		"~run"(e, i) {
			return (G(e.value, this.literal) ? (e.typed = !0) : c(this, "type", e, i), e);
		},
	});
});
/** @line 5020 */
(function looseObject(entries$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "loose_object",
		reference: looseObject,
		expects: "Object",
		async: false,
		entries: entries$1,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				for (const key in this.entries) {
					const valueSchema = this.entries[key];
					const isKeyPresent = key in input;
					if (
						isKeyPresent ||
						((valueSchema.type === "exact_optional" ||
							valueSchema.type === "optional" ||
							valueSchema.type === "nullish") &&
							valueSchema.default !== void 0)
					) {
						const value$1 = isKeyPresent ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
						const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: value$1,
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					} else if (valueSchema.fallback !== void 0)
						dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
					else if (
						valueSchema.type !== "exact_optional" &&
						valueSchema.type !== "optional" &&
						valueSchema.type !== "nullish"
					) {
						_addIssue(this, "key", dataset, config$1, {
							input: void 0,
							expected: `"${key}"`,
							path: [
								{
									type: "object",
									origin: "key",
									input,
									key,
									value: input[key],
								},
							],
						});
						if (config$1.abortEarly) break;
					}
				}
				if (!dataset.issues || !config$1.abortEarly) {
					for (const key in input)
						if (
							/* @__PURE__ */ _isValidObjectKey(input, key) &&
							!Object.prototype.hasOwnProperty.call(this.entries, key)
						)
							dataset.value[key] = input[key];
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5020 */
(function Xi(r, n) {
	return a({
		kind: "schema",
		type: "loose_object",
		reference: Xi,
		expects: "Object",
		async: !1,
		entries: r,
		message: n,
		"~run"(e, i) {
			let s = e.value;
			if (s && typeof s == "object") {
				((e.typed = !0), (e.value = {}));
				for (let t in this.entries) {
					let u = this.entries[t],
						o = t in s;
					if (
						o ||
						((u.type === "exact_optional" || u.type === "optional" || u.type === "nullish") &&
							u.default !== void 0)
					) {
						let l = o ? s[t] : b(u),
							f = u["~run"]({ value: l }, i);
						if (f.issues) {
							let p = { type: "object", origin: "value", input: s, key: t, value: l };
							for (let y of f.issues)
								(y.path ? y.path.unshift(p) : (y.path = [p]), e.issues?.push(y));
							if ((e.issues || (e.issues = f.issues), i.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(f.typed || (e.typed = !1), (e.value[t] = f.value));
					} else if (u.fallback !== void 0) e.value[t] = d(u);
					else if (
						u.type !== "exact_optional" &&
						u.type !== "optional" &&
						u.type !== "nullish" &&
						(c(this, "key", e, i, {
							input: void 0,
							expected: `"${t}"`,
							path: [{ type: "object", origin: "key", input: s, key: t, value: s[t] }],
						}),
						i.abortEarly)
					)
						break;
				}
				if (!e.issues || !i.abortEarly)
					for (let t in s)
						I(s, t) &&
							!Object.prototype.hasOwnProperty.call(this.entries, t) &&
							(e.value[t] = s[t]);
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 5020 */
(function rx(e, t) {
	return D({
		kind: "schema",
		type: "loose_object",
		reference: rx,
		expects: "Object",
		async: !1,
		entries: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n && "object" == typeof n) {
				for (let r in ((e.typed = !0), (e.value = {}), this.entries)) {
					let s = this.entries[r],
						i = r in n;
					if (
						i ||
						(("exact_optional" === s.type || "optional" === s.type || "nullish" === s.type) &&
							void 0 !== s.default)
					) {
						let a = i ? n[r] : n3(s),
							u = s["~run"]({ value: a }, t);
						if (u.issues) {
							let s = { type: "object", origin: "value", input: n, key: r, value: a };
							for (let t of u.issues)
								(t.path ? t.path.unshift(s) : (t.path = [s]), e.issues?.push(t));
							if ((e.issues || (e.issues = u.issues), t.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(u.typed || (e.typed = !1), (e.value[r] = u.value));
					} else if (void 0 !== s.fallback) e.value[r] = nQ(s);
					else if (
						"exact_optional" !== s.type &&
						"optional" !== s.type &&
						"nullish" !== s.type &&
						(w(this, "key", e, t, {
							input: void 0,
							expected: `"${r}"`,
							path: [{ type: "object", origin: "key", input: n, key: r, value: n[r] }],
						}),
						t.abortEarly)
					)
						break;
				}
				if (!e.issues || !t.abortEarly)
					for (let t in n)
						C(n, t) &&
							!Object.prototype.hasOwnProperty.call(this.entries, t) &&
							(e.value[t] = n[t]);
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 5029 */
({
	method(dataset, config$1) {
		const input = dataset.value;
		if (input && typeof input === "object") {
			dataset.typed = true;
			dataset.value = {};
			for (const key in this.entries) {
				const valueSchema = this.entries[key];
				const isKeyPresent = key in input;
				if (
					isKeyPresent ||
					((valueSchema.type === "exact_optional" ||
						valueSchema.type === "optional" ||
						valueSchema.type === "nullish") &&
						valueSchema.default !== void 0)
				) {
					const value$1 = isKeyPresent ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
					const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
					if (valueDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!valueDataset.typed) dataset.typed = false;
					dataset.value[key] = valueDataset.value;
				} else if (valueSchema.fallback !== void 0)
					dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
				else if (
					valueSchema.type !== "exact_optional" &&
					valueSchema.type !== "optional" &&
					valueSchema.type !== "nullish"
				) {
					_addIssue(this, "key", dataset, config$1, {
						input: void 0,
						expected: `"${key}"`,
						path: [
							{
								type: "object",
								origin: "key",
								input,
								key,
								value: input[key],
							},
						],
					});
					if (config$1.abortEarly) break;
				}
			}
			if (!dataset.issues || !config$1.abortEarly) {
				for (const key in input)
					if (
						/* @__PURE__ */ _isValidObjectKey(input, key) &&
						!Object.prototype.hasOwnProperty.call(this.entries, key)
					)
						dataset.value[key] = input[key];
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5029 */
({
	method(e, i) {
		let s = e.value;
		if (s && typeof s == "object") {
			((e.typed = !0), (e.value = {}));
			for (let t in this.entries) {
				let u = this.entries[t],
					o = t in s;
				if (
					o ||
					((u.type === "exact_optional" || u.type === "optional" || u.type === "nullish") &&
						u.default !== void 0)
				) {
					let l = o ? s[t] : b(u),
						f = u["~run"]({ value: l }, i);
					if (f.issues) {
						let p = { type: "object", origin: "value", input: s, key: t, value: l };
						for (let y of f.issues)
							(y.path ? y.path.unshift(p) : (y.path = [p]), e.issues?.push(y));
						if ((e.issues || (e.issues = f.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(f.typed || (e.typed = !1), (e.value[t] = f.value));
				} else if (u.fallback !== void 0) e.value[t] = d(u);
				else if (
					u.type !== "exact_optional" &&
					u.type !== "optional" &&
					u.type !== "nullish" &&
					(c(this, "key", e, i, {
						input: void 0,
						expected: `"${t}"`,
						path: [{ type: "object", origin: "key", input: s, key: t, value: s[t] }],
					}),
					i.abortEarly)
				)
					break;
			}
			if (!e.issues || !i.abortEarly)
				for (let t in s)
					I(s, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = s[t]);
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 5029 */
({
	method(e, t) {
		let n = e.value;
		if (n && "object" == typeof n) {
			for (let r in ((e.typed = !0), (e.value = {}), this.entries)) {
				let s = this.entries[r],
					i = r in n;
				if (
					i ||
					(("exact_optional" === s.type || "optional" === s.type || "nullish" === s.type) &&
						void 0 !== s.default)
				) {
					let a = i ? n[r] : n3(s),
						u = s["~run"]({ value: a }, t);
					if (u.issues) {
						let s = { type: "object", origin: "value", input: n, key: r, value: a };
						for (let t of u.issues)
							(t.path ? t.path.unshift(s) : (t.path = [s]), e.issues?.push(t));
						if ((e.issues || (e.issues = u.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(u.typed || (e.typed = !1), (e.value[r] = u.value));
				} else if (void 0 !== s.fallback) e.value[r] = nQ(s);
				else if (
					"exact_optional" !== s.type &&
					"optional" !== s.type &&
					"nullish" !== s.type &&
					(w(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{ type: "object", origin: "key", input: n, key: r, value: n[r] }],
					}),
					t.abortEarly)
				)
					break;
			}
			if (!e.issues || !t.abortEarly)
				for (let t in n)
					C(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 5089 */
(function looseObjectAsync(entries$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "loose_object",
		reference: looseObjectAsync,
		expects: "Object",
		async: true,
		entries: entries$1,
		message: message$1,
		async "~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				const valueDatasets = await Promise.all(
					Object.entries(this.entries).map(async ([key, valueSchema]) => {
						const isKeyPresent = key in input;
						if (
							isKeyPresent ||
							((valueSchema.type === "exact_optional" ||
								valueSchema.type === "optional" ||
								valueSchema.type === "nullish") &&
								valueSchema.default !== void 0)
						) {
							const value$1 = isKeyPresent
								? input[key]
								: await /* @__PURE__ */ getDefault(valueSchema);
							return [
								key,
								value$1,
								valueSchema,
								await valueSchema["~run"]({ value: value$1 }, config$1),
							];
						}
						return [key, input[key], valueSchema, null];
					}),
				);
				for (const [key, value$1, valueSchema, valueDataset] of valueDatasets)
					if (valueDataset) {
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: value$1,
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					} else if (valueSchema.fallback !== void 0)
						dataset.value[key] = await /* @__PURE__ */ getFallback(valueSchema);
					else if (
						valueSchema.type !== "exact_optional" &&
						valueSchema.type !== "optional" &&
						valueSchema.type !== "nullish"
					) {
						_addIssue(this, "key", dataset, config$1, {
							input: void 0,
							expected: `"${key}"`,
							path: [
								{
									type: "object",
									origin: "key",
									input,
									key,
									value: value$1,
								},
							],
						});
						if (config$1.abortEarly) break;
					}
				if (!dataset.issues || !config$1.abortEarly) {
					for (const key in input)
						if (
							/* @__PURE__ */ _isValidObjectKey(input, key) &&
							!Object.prototype.hasOwnProperty.call(this.entries, key)
						)
							dataset.value[key] = input[key];
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5089 */
(function Li(r, n) {
	return a({
		kind: "schema",
		type: "loose_object",
		reference: Li,
		expects: "Object",
		async: !0,
		entries: r,
		message: n,
		async "~run"(e, i) {
			let s = e.value;
			if (s && typeof s == "object") {
				((e.typed = !0), (e.value = {}));
				let t = await Promise.all(
					Object.entries(this.entries).map(async ([u, o]) => {
						let l = u in s;
						if (
							l ||
							((o.type === "exact_optional" || o.type === "optional" || o.type === "nullish") &&
								o.default !== void 0)
						) {
							let f = l ? s[u] : await b(o);
							return [u, f, o, await o["~run"]({ value: f }, i)];
						}
						return [u, s[u], o, null];
					}),
				);
				for (let [u, o, l, f] of t)
					if (f) {
						if (f.issues) {
							let p = { type: "object", origin: "value", input: s, key: u, value: o };
							for (let y of f.issues)
								(y.path ? y.path.unshift(p) : (y.path = [p]), e.issues?.push(y));
							if ((e.issues || (e.issues = f.issues), i.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(f.typed || (e.typed = !1), (e.value[u] = f.value));
					} else if (l.fallback !== void 0) e.value[u] = await d(l);
					else if (
						l.type !== "exact_optional" &&
						l.type !== "optional" &&
						l.type !== "nullish" &&
						(c(this, "key", e, i, {
							input: void 0,
							expected: `"${u}"`,
							path: [{ type: "object", origin: "key", input: s, key: u, value: o }],
						}),
						i.abortEarly)
					)
						break;
				if (!e.issues || !i.abortEarly)
					for (let u in s)
						I(s, u) &&
							!Object.prototype.hasOwnProperty.call(this.entries, u) &&
							(e.value[u] = s[u]);
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 5089 */
(function rA(e, t) {
	return D({
		kind: "schema",
		type: "loose_object",
		reference: rA,
		expects: "Object",
		async: !0,
		entries: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (n && "object" == typeof n) {
				for (let [r, s, i, a] of ((e.typed = !0),
				(e.value = {}),
				await Promise.all(
					Object.entries(this.entries).map(async ([e, r]) => {
						let s = e in n;
						if (
							s ||
							(("exact_optional" === r.type || "optional" === r.type || "nullish" === r.type) &&
								void 0 !== r.default)
						) {
							let i = s ? n[e] : await n3(r);
							return [e, i, r, await r["~run"]({ value: i }, t)];
						}
						return [e, n[e], r, null];
					}),
				)))
					if (a) {
						if (a.issues) {
							let i = { type: "object", origin: "value", input: n, key: r, value: s };
							for (let t of a.issues)
								(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
							if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(a.typed || (e.typed = !1), (e.value[r] = a.value));
					} else if (void 0 !== i.fallback) e.value[r] = await nQ(i);
					else if (
						"exact_optional" !== i.type &&
						"optional" !== i.type &&
						"nullish" !== i.type &&
						(w(this, "key", e, t, {
							input: void 0,
							expected: `"${r}"`,
							path: [{ type: "object", origin: "key", input: n, key: r, value: s }],
						}),
						t.abortEarly)
					)
						break;
				if (!e.issues || !t.abortEarly)
					for (let t in n)
						C(n, t) &&
							!Object.prototype.hasOwnProperty.call(this.entries, t) &&
							(e.value[t] = n[t]);
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 5098 */
({
	async method(dataset, config$1) {
		const input = dataset.value;
		if (input && typeof input === "object") {
			dataset.typed = true;
			dataset.value = {};
			const valueDatasets = await Promise.all(
				Object.entries(this.entries).map(async ([key, valueSchema]) => {
					const isKeyPresent = key in input;
					if (
						isKeyPresent ||
						((valueSchema.type === "exact_optional" ||
							valueSchema.type === "optional" ||
							valueSchema.type === "nullish") &&
							valueSchema.default !== void 0)
					) {
						const value$1 = isKeyPresent
							? input[key]
							: await /* @__PURE__ */ getDefault(valueSchema);
						return [
							key,
							value$1,
							valueSchema,
							await valueSchema["~run"]({ value: value$1 }, config$1),
						];
					}
					return [key, input[key], valueSchema, null];
				}),
			);
			for (const [key, value$1, valueSchema, valueDataset] of valueDatasets)
				if (valueDataset) {
					if (valueDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!valueDataset.typed) dataset.typed = false;
					dataset.value[key] = valueDataset.value;
				} else if (valueSchema.fallback !== void 0)
					dataset.value[key] = await /* @__PURE__ */ getFallback(valueSchema);
				else if (
					valueSchema.type !== "exact_optional" &&
					valueSchema.type !== "optional" &&
					valueSchema.type !== "nullish"
				) {
					_addIssue(this, "key", dataset, config$1, {
						input: void 0,
						expected: `"${key}"`,
						path: [
							{
								type: "object",
								origin: "key",
								input,
								key,
								value: value$1,
							},
						],
					});
					if (config$1.abortEarly) break;
				}
			if (!dataset.issues || !config$1.abortEarly) {
				for (const key in input)
					if (
						/* @__PURE__ */ _isValidObjectKey(input, key) &&
						!Object.prototype.hasOwnProperty.call(this.entries, key)
					)
						dataset.value[key] = input[key];
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5098 */
({
	async method(e, i) {
		let s = e.value;
		if (s && typeof s == "object") {
			((e.typed = !0), (e.value = {}));
			let t = await Promise.all(
				Object.entries(this.entries).map(async ([u, o]) => {
					let l = u in s;
					if (
						l ||
						((o.type === "exact_optional" || o.type === "optional" || o.type === "nullish") &&
							o.default !== void 0)
					) {
						let f = l ? s[u] : await b(o);
						return [u, f, o, await o["~run"]({ value: f }, i)];
					}
					return [u, s[u], o, null];
				}),
			);
			for (let [u, o, l, f] of t)
				if (f) {
					if (f.issues) {
						let p = { type: "object", origin: "value", input: s, key: u, value: o };
						for (let y of f.issues)
							(y.path ? y.path.unshift(p) : (y.path = [p]), e.issues?.push(y));
						if ((e.issues || (e.issues = f.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(f.typed || (e.typed = !1), (e.value[u] = f.value));
				} else if (l.fallback !== void 0) e.value[u] = await d(l);
				else if (
					l.type !== "exact_optional" &&
					l.type !== "optional" &&
					l.type !== "nullish" &&
					(c(this, "key", e, i, {
						input: void 0,
						expected: `"${u}"`,
						path: [{ type: "object", origin: "key", input: s, key: u, value: o }],
					}),
					i.abortEarly)
				)
					break;
			if (!e.issues || !i.abortEarly)
				for (let u in s)
					I(s, u) && !Object.prototype.hasOwnProperty.call(this.entries, u) && (e.value[u] = s[u]);
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 5098 */
({
	async method(e, t) {
		let n = e.value;
		if (n && "object" == typeof n) {
			for (let [r, s, i, a] of ((e.typed = !0),
			(e.value = {}),
			await Promise.all(
				Object.entries(this.entries).map(async ([e, r]) => {
					let s = e in n;
					if (
						s ||
						(("exact_optional" === r.type || "optional" === r.type || "nullish" === r.type) &&
							void 0 !== r.default)
					) {
						let i = s ? n[e] : await n3(r);
						return [e, i, r, await r["~run"]({ value: i }, t)];
					}
					return [e, n[e], r, null];
				}),
			)))
				if (a) {
					if (a.issues) {
						let i = { type: "object", origin: "value", input: n, key: r, value: s };
						for (let t of a.issues)
							(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
						if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(a.typed || (e.typed = !1), (e.value[r] = a.value));
				} else if (void 0 !== i.fallback) e.value[r] = await nQ(i);
				else if (
					"exact_optional" !== i.type &&
					"optional" !== i.type &&
					"nullish" !== i.type &&
					(w(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{ type: "object", origin: "key", input: n, key: r, value: s }],
					}),
					t.abortEarly)
				)
					break;
			if (!e.issues || !t.abortEarly)
				for (let t in n)
					C(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 5170 */
(function looseTuple(items, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "loose_tuple",
		reference: looseTuple,
		expects: "Array",
		async: false,
		items,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				for (let key = 0; key < this.items.length; key++) {
					const value$1 = input[key];
					const itemDataset = this.items[key]["~run"]({ value: value$1 }, config$1);
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
				if (!dataset.issues || !config$1.abortEarly)
					for (let key = this.items.length; key < input.length; key++)
						dataset.value.push(input[key]);
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5170 */
(function Zi(r, n) {
	return a({
		kind: "schema",
		type: "loose_tuple",
		reference: Zi,
		expects: "Array",
		async: !1,
		items: r,
		message: n,
		"~run"(e, i) {
			let s = e.value;
			if (Array.isArray(s)) {
				((e.typed = !0), (e.value = []));
				for (let t = 0; t < this.items.length; t++) {
					let u = s[t],
						o = this.items[t]["~run"]({ value: u }, i);
					if (o.issues) {
						let l = { type: "array", origin: "value", input: s, key: t, value: u };
						for (let f of o.issues)
							(f.path ? f.path.unshift(l) : (f.path = [l]), e.issues?.push(f));
						if ((e.issues || (e.issues = o.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(o.typed || (e.typed = !1), e.value.push(o.value));
				}
				if (!e.issues || !i.abortEarly)
					for (let t = this.items.length; t < s.length; t++) e.value.push(s[t]);
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 5179 */
({
	method(dataset, config$1) {
		const input = dataset.value;
		if (Array.isArray(input)) {
			dataset.typed = true;
			dataset.value = [];
			for (let key = 0; key < this.items.length; key++) {
				const value$1 = input[key];
				const itemDataset = this.items[key]["~run"]({ value: value$1 }, config$1);
				if (itemDataset.issues) {
					const pathItem = {
						type: "array",
						origin: "value",
						input,
						key,
						value: value$1,
					};
					for (const issue of itemDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = itemDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!itemDataset.typed) dataset.typed = false;
				dataset.value.push(itemDataset.value);
			}
			if (!dataset.issues || !config$1.abortEarly)
				for (let key = this.items.length; key < input.length; key++) dataset.value.push(input[key]);
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5179 */
({
	method(e, i) {
		let s = e.value;
		if (Array.isArray(s)) {
			((e.typed = !0), (e.value = []));
			for (let t = 0; t < this.items.length; t++) {
				let u = s[t],
					o = this.items[t]["~run"]({ value: u }, i);
				if (o.issues) {
					let l = { type: "array", origin: "value", input: s, key: t, value: u };
					for (let f of o.issues) (f.path ? f.path.unshift(l) : (f.path = [l]), e.issues?.push(f));
					if ((e.issues || (e.issues = o.issues), i.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(o.typed || (e.typed = !1), e.value.push(o.value));
			}
			if (!e.issues || !i.abortEarly)
				for (let t = this.items.length; t < s.length; t++) e.value.push(s[t]);
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 5219 */
(function looseTupleAsync(items, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "loose_tuple",
		reference: looseTupleAsync,
		expects: "Array",
		async: true,
		items,
		message: message$1,
		async "~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				const itemDatasets = await Promise.all(
					this.items.map(async (item, key) => {
						const value$1 = input[key];
						return [key, value$1, await item["~run"]({ value: value$1 }, config$1)];
					}),
				);
				for (const [key, value$1, itemDataset] of itemDatasets) {
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
				if (!dataset.issues || !config$1.abortEarly)
					for (let key = this.items.length; key < input.length; key++)
						dataset.value.push(input[key]);
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5219 */
(function Vi(r, n) {
	return a({
		kind: "schema",
		type: "loose_tuple",
		reference: Vi,
		expects: "Array",
		async: !0,
		items: r,
		message: n,
		async "~run"(e, i) {
			let s = e.value;
			if (Array.isArray(s)) {
				((e.typed = !0), (e.value = []));
				let t = await Promise.all(
					this.items.map(async (u, o) => {
						let l = s[o];
						return [o, l, await u["~run"]({ value: l }, i)];
					}),
				);
				for (let [u, o, l] of t) {
					if (l.issues) {
						let f = { type: "array", origin: "value", input: s, key: u, value: o };
						for (let p of l.issues)
							(p.path ? p.path.unshift(f) : (p.path = [f]), e.issues?.push(p));
						if ((e.issues || (e.issues = l.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(l.typed || (e.typed = !1), e.value.push(l.value));
				}
				if (!e.issues || !i.abortEarly)
					for (let u = this.items.length; u < s.length; u++) e.value.push(s[u]);
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 5219 */
(function rE(e, t) {
	return D({
		kind: "schema",
		type: "loose_tuple",
		reference: rE,
		expects: "Array",
		async: !0,
		items: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				for (let [r, s, i] of ((e.typed = !0),
				(e.value = []),
				await Promise.all(
					this.items.map(async (e, r) => {
						let s = n[r];
						return [r, s, await e["~run"]({ value: s }, t)];
					}),
				))) {
					if (i.issues) {
						let a = { type: "array", origin: "value", input: n, key: r, value: s };
						for (let t of i.issues)
							(t.path ? t.path.unshift(a) : (t.path = [a]), e.issues?.push(t));
						if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(i.typed || (e.typed = !1), e.value.push(i.value));
				}
				if (!e.issues || !t.abortEarly)
					for (let t = this.items.length; t < n.length; t++) e.value.push(n[t]);
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 5228 */
({
	async method(dataset, config$1) {
		const input = dataset.value;
		if (Array.isArray(input)) {
			dataset.typed = true;
			dataset.value = [];
			const itemDatasets = await Promise.all(
				this.items.map(async (item, key) => {
					const value$1 = input[key];
					return [key, value$1, await item["~run"]({ value: value$1 }, config$1)];
				}),
			);
			for (const [key, value$1, itemDataset] of itemDatasets) {
				if (itemDataset.issues) {
					const pathItem = {
						type: "array",
						origin: "value",
						input,
						key,
						value: value$1,
					};
					for (const issue of itemDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = itemDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!itemDataset.typed) dataset.typed = false;
				dataset.value.push(itemDataset.value);
			}
			if (!dataset.issues || !config$1.abortEarly)
				for (let key = this.items.length; key < input.length; key++) dataset.value.push(input[key]);
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5228 */
({
	async method(e, i) {
		let s = e.value;
		if (Array.isArray(s)) {
			((e.typed = !0), (e.value = []));
			let t = await Promise.all(
				this.items.map(async (u, o) => {
					let l = s[o];
					return [o, l, await u["~run"]({ value: l }, i)];
				}),
			);
			for (let [u, o, l] of t) {
				if (l.issues) {
					let f = { type: "array", origin: "value", input: s, key: u, value: o };
					for (let p of l.issues) (p.path ? p.path.unshift(f) : (p.path = [f]), e.issues?.push(p));
					if ((e.issues || (e.issues = l.issues), i.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(l.typed || (e.typed = !1), e.value.push(l.value));
			}
			if (!e.issues || !i.abortEarly)
				for (let u = this.items.length; u < s.length; u++) e.value.push(s[u]);
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 5228 */
({
	async method(e, t) {
		let n = e.value;
		if (Array.isArray(n)) {
			for (let [r, s, i] of ((e.typed = !0),
			(e.value = []),
			await Promise.all(
				this.items.map(async (e, r) => {
					let s = n[r];
					return [r, s, await e["~run"]({ value: s }, t)];
				}),
			))) {
				if (i.issues) {
					let a = { type: "array", origin: "value", input: n, key: r, value: s };
					for (let t of i.issues) (t.path ? t.path.unshift(a) : (t.path = [a]), e.issues?.push(t));
					if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(i.typed || (e.typed = !1), e.value.push(i.value));
			}
			if (!e.issues || !t.abortEarly)
				for (let t = this.items.length; t < n.length; t++) e.value.push(n[t]);
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 5274 */
(function map(key, value$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "map",
		reference: map,
		expects: "Map",
		async: false,
		key,
		value: value$1,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input instanceof Map) {
				dataset.typed = true;
				dataset.value = /* @__PURE__ */ new Map();
				for (const [inputKey, inputValue] of input) {
					const keyDataset = this.key["~run"]({ value: inputKey }, config$1);
					if (keyDataset.issues) {
						const pathItem = {
							type: "map",
							origin: "key",
							input,
							key: inputKey,
							value: inputValue,
						};
						for (const issue of keyDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = keyDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					const valueDataset = this.value["~run"]({ value: inputValue }, config$1);
					if (valueDataset.issues) {
						const pathItem = {
							type: "map",
							origin: "value",
							input,
							key: inputKey,
							value: inputValue,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!keyDataset.typed || !valueDataset.typed) dataset.typed = false;
					dataset.value.set(keyDataset.value, valueDataset.value);
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5274 */
(function Ji(r, n, e) {
	return a({
		kind: "schema",
		type: "map",
		reference: Ji,
		expects: "Map",
		async: !1,
		key: r,
		value: n,
		message: e,
		"~run"(i, s) {
			let t = i.value;
			if (t instanceof Map) {
				((i.typed = !0), (i.value = new Map()));
				for (let [u, o] of t) {
					let l = this.key["~run"]({ value: u }, s);
					if (l.issues) {
						let p = { type: "map", origin: "key", input: t, key: u, value: o };
						for (let y of l.issues)
							(y.path ? y.path.unshift(p) : (y.path = [p]), i.issues?.push(y));
						if ((i.issues || (i.issues = l.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					let f = this.value["~run"]({ value: o }, s);
					if (f.issues) {
						let p = { type: "map", origin: "value", input: t, key: u, value: o };
						for (let y of f.issues)
							(y.path ? y.path.unshift(p) : (y.path = [p]), i.issues?.push(y));
						if ((i.issues || (i.issues = f.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					((!l.typed || !f.typed) && (i.typed = !1), i.value.set(l.value, f.value));
				}
			} else c(this, "type", i, s);
			return i;
		},
	});
});
/** @line 5274 */
(function rw(e, t, n) {
	return D({
		kind: "schema",
		type: "map",
		reference: rw,
		expects: "Map",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n instanceof Map)
				for (let [r, s] of ((e.typed = !0), (e.value = new Map()), n)) {
					let i = this.key["~run"]({ value: r }, t);
					if (i.issues) {
						let a = { type: "map", origin: "key", input: n, key: r, value: s };
						for (let t of i.issues)
							(t.path ? t.path.unshift(a) : (t.path = [a]), e.issues?.push(t));
						if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					let a = this.value["~run"]({ value: s }, t);
					if (a.issues) {
						let i = { type: "map", origin: "value", input: n, key: r, value: s };
						for (let t of a.issues)
							(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
						if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					((i.typed && a.typed) || (e.typed = !1), e.value.set(i.value, a.value));
				}
			else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 5284 */
({
	method(dataset, config$1) {
		const input = dataset.value;
		if (input instanceof Map) {
			dataset.typed = true;
			dataset.value = /* @__PURE__ */ new Map();
			for (const [inputKey, inputValue] of input) {
				const keyDataset = this.key["~run"]({ value: inputKey }, config$1);
				if (keyDataset.issues) {
					const pathItem = {
						type: "map",
						origin: "key",
						input,
						key: inputKey,
						value: inputValue,
					};
					for (const issue of keyDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = keyDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				const valueDataset = this.value["~run"]({ value: inputValue }, config$1);
				if (valueDataset.issues) {
					const pathItem = {
						type: "map",
						origin: "value",
						input,
						key: inputKey,
						value: inputValue,
					};
					for (const issue of valueDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = valueDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!keyDataset.typed || !valueDataset.typed) dataset.typed = false;
				dataset.value.set(keyDataset.value, valueDataset.value);
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5284 */
({
	method(i, s) {
		let t = i.value;
		if (t instanceof Map) {
			((i.typed = !0), (i.value = new Map()));
			for (let [u, o] of t) {
				let l = this.key["~run"]({ value: u }, s);
				if (l.issues) {
					let p = { type: "map", origin: "key", input: t, key: u, value: o };
					for (let y of l.issues) (y.path ? y.path.unshift(p) : (y.path = [p]), i.issues?.push(y));
					if ((i.issues || (i.issues = l.issues), s.abortEarly)) {
						i.typed = !1;
						break;
					}
				}
				let f = this.value["~run"]({ value: o }, s);
				if (f.issues) {
					let p = { type: "map", origin: "value", input: t, key: u, value: o };
					for (let y of f.issues) (y.path ? y.path.unshift(p) : (y.path = [p]), i.issues?.push(y));
					if ((i.issues || (i.issues = f.issues), s.abortEarly)) {
						i.typed = !1;
						break;
					}
				}
				((!l.typed || !f.typed) && (i.typed = !1), i.value.set(l.value, f.value));
			}
		} else c(this, "type", i, s);
		return i;
	},
});
/** @line 5284 */
({
	method(e, t) {
		let n = e.value;
		if (n instanceof Map)
			for (let [r, s] of ((e.typed = !0), (e.value = new Map()), n)) {
				let i = this.key["~run"]({ value: r }, t);
				if (i.issues) {
					let a = { type: "map", origin: "key", input: n, key: r, value: s };
					for (let t of i.issues) (t.path ? t.path.unshift(a) : (t.path = [a]), e.issues?.push(t));
					if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				let a = this.value["~run"]({ value: s }, t);
				if (a.issues) {
					let i = { type: "map", origin: "value", input: n, key: r, value: s };
					for (let t of a.issues) (t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
					if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				((i.typed && a.typed) || (e.typed = !1), e.value.set(i.value, a.value));
			}
		else w(this, "type", e, t);
		return e;
	},
});
/** @line 5342 */
(function mapAsync(key, value$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "map",
		reference: mapAsync,
		expects: "Map",
		async: true,
		key,
		value: value$1,
		message: message$1,
		async "~run"(dataset, config$1) {
			const input = dataset.value;
			if (input instanceof Map) {
				dataset.typed = true;
				dataset.value = /* @__PURE__ */ new Map();
				const datasets = await Promise.all(
					[...input].map(([inputKey, inputValue]) =>
						Promise.all([
							inputKey,
							inputValue,
							this.key["~run"]({ value: inputKey }, config$1),
							this.value["~run"]({ value: inputValue }, config$1),
						]),
					),
				);
				for (const [inputKey, inputValue, keyDataset, valueDataset] of datasets) {
					if (keyDataset.issues) {
						const pathItem = {
							type: "map",
							origin: "key",
							input,
							key: inputKey,
							value: inputValue,
						};
						for (const issue of keyDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = keyDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (valueDataset.issues) {
						const pathItem = {
							type: "map",
							origin: "value",
							input,
							key: inputKey,
							value: inputValue,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!keyDataset.typed || !valueDataset.typed) dataset.typed = false;
					dataset.value.set(keyDataset.value, valueDataset.value);
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5342 */
(function Bi(r, n, e) {
	return a({
		kind: "schema",
		type: "map",
		reference: Bi,
		expects: "Map",
		async: !0,
		key: r,
		value: n,
		message: e,
		async "~run"(i, s) {
			let t = i.value;
			if (t instanceof Map) {
				((i.typed = !0), (i.value = new Map()));
				let u = await Promise.all(
					[...t].map(([o, l]) =>
						Promise.all([
							o,
							l,
							this.key["~run"]({ value: o }, s),
							this.value["~run"]({ value: l }, s),
						]),
					),
				);
				for (let [o, l, f, p] of u) {
					if (f.issues) {
						let y = { type: "map", origin: "key", input: t, key: o, value: l };
						for (let h of f.issues)
							(h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
						if ((i.issues || (i.issues = f.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					if (p.issues) {
						let y = { type: "map", origin: "value", input: t, key: o, value: l };
						for (let h of p.issues)
							(h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
						if ((i.issues || (i.issues = p.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					((!f.typed || !p.typed) && (i.typed = !1), i.value.set(f.value, p.value));
				}
			} else c(this, "type", i, s);
			return i;
		},
	});
});
/** @line 5342 */
(function r$(e, t, n) {
	return D({
		kind: "schema",
		type: "map",
		reference: r$,
		expects: "Map",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n instanceof Map)
				for (let [r, s, i, a] of ((e.typed = !0),
				(e.value = new Map()),
				await Promise.all(
					[...n].map(([e, n]) =>
						Promise.all([
							e,
							n,
							this.key["~run"]({ value: e }, t),
							this.value["~run"]({ value: n }, t),
						]),
					),
				))) {
					if (i.issues) {
						let a = { type: "map", origin: "key", input: n, key: r, value: s };
						for (let t of i.issues)
							(t.path ? t.path.unshift(a) : (t.path = [a]), e.issues?.push(t));
						if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					if (a.issues) {
						let i = { type: "map", origin: "value", input: n, key: r, value: s };
						for (let t of a.issues)
							(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
						if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					((i.typed && a.typed) || (e.typed = !1), e.value.set(i.value, a.value));
				}
			else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 5352 */
({
	async method(dataset, config$1) {
		const input = dataset.value;
		if (input instanceof Map) {
			dataset.typed = true;
			dataset.value = /* @__PURE__ */ new Map();
			const datasets = await Promise.all(
				[...input].map(([inputKey, inputValue]) =>
					Promise.all([
						inputKey,
						inputValue,
						this.key["~run"]({ value: inputKey }, config$1),
						this.value["~run"]({ value: inputValue }, config$1),
					]),
				),
			);
			for (const [inputKey, inputValue, keyDataset, valueDataset] of datasets) {
				if (keyDataset.issues) {
					const pathItem = {
						type: "map",
						origin: "key",
						input,
						key: inputKey,
						value: inputValue,
					};
					for (const issue of keyDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = keyDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (valueDataset.issues) {
					const pathItem = {
						type: "map",
						origin: "value",
						input,
						key: inputKey,
						value: inputValue,
					};
					for (const issue of valueDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = valueDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!keyDataset.typed || !valueDataset.typed) dataset.typed = false;
				dataset.value.set(keyDataset.value, valueDataset.value);
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5352 */
({
	async method(i, s) {
		let t = i.value;
		if (t instanceof Map) {
			((i.typed = !0), (i.value = new Map()));
			let u = await Promise.all(
				[...t].map(([o, l]) =>
					Promise.all([
						o,
						l,
						this.key["~run"]({ value: o }, s),
						this.value["~run"]({ value: l }, s),
					]),
				),
			);
			for (let [o, l, f, p] of u) {
				if (f.issues) {
					let y = { type: "map", origin: "key", input: t, key: o, value: l };
					for (let h of f.issues) (h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
					if ((i.issues || (i.issues = f.issues), s.abortEarly)) {
						i.typed = !1;
						break;
					}
				}
				if (p.issues) {
					let y = { type: "map", origin: "value", input: t, key: o, value: l };
					for (let h of p.issues) (h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
					if ((i.issues || (i.issues = p.issues), s.abortEarly)) {
						i.typed = !1;
						break;
					}
				}
				((!f.typed || !p.typed) && (i.typed = !1), i.value.set(f.value, p.value));
			}
		} else c(this, "type", i, s);
		return i;
	},
});
/** @line 5352 */
({
	async method(e, t) {
		let n = e.value;
		if (n instanceof Map)
			for (let [r, s, i, a] of ((e.typed = !0),
			(e.value = new Map()),
			await Promise.all(
				[...n].map(([e, n]) =>
					Promise.all([
						e,
						n,
						this.key["~run"]({ value: e }, t),
						this.value["~run"]({ value: n }, t),
					]),
				),
			))) {
				if (i.issues) {
					let a = { type: "map", origin: "key", input: n, key: r, value: s };
					for (let t of i.issues) (t.path ? t.path.unshift(a) : (t.path = [a]), e.issues?.push(t));
					if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				if (a.issues) {
					let i = { type: "map", origin: "value", input: n, key: r, value: s };
					for (let t of a.issues) (t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
					if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				((i.typed && a.typed) || (e.typed = !1), e.value.set(i.value, a.value));
			}
		else w(this, "type", e, t);
		return e;
	},
});
/** @line 5414 */
(function nan(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "nan",
		reference: nan,
		expects: "NaN",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (Number.isNaN(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5414 */
(function Ui(r) {
	return a({
		kind: "schema",
		type: "nan",
		reference: Ui,
		expects: "NaN",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (Number.isNaN(n.value) ? (n.typed = !0) : c(this, "type", n, e), n);
		},
	});
});
/** @line 5433 */
(function never(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "never",
		reference: never,
		expects: "never",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			_addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5433 */
(function Wi(r) {
	return a({
		kind: "schema",
		type: "never",
		reference: Wi,
		expects: "never",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (c(this, "type", n, e), n);
		},
	});
});
/** @line 5451 */
(function nonNullable(wrapped, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "non_nullable",
		reference: nonNullable,
		expects: "!null",
		async: false,
		wrapped,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.value !== null) dataset = this.wrapped["~run"](dataset, config$1);
			if (dataset.value === null) _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5451 */
(function Ki(r, n) {
	return a({
		kind: "schema",
		type: "non_nullable",
		reference: Ki,
		expects: "!null",
		async: !1,
		wrapped: r,
		message: n,
		"~run"(e, i) {
			return (
				e.value !== null && (e = this.wrapped["~run"](e, i)),
				e.value === null && c(this, "type", e, i),
				e
			);
		},
	});
});
/** @line 5451 */
(function rO(e, t) {
	return D({
		kind: "schema",
		type: "non_nullable",
		reference: rO,
		expects: "!null",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return (
				null !== e.value && (e = this.wrapped["~run"](e, t)),
				null === e.value && w(this, "type", e, t),
				e
			);
		},
	});
});
/** @line 5460 */
({
	method(dataset, config$1) {
		if (dataset.value !== null) dataset = this.wrapped["~run"](dataset, config$1);
		if (dataset.value === null) _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5460 */
({
	method(e, i) {
		return (
			e.value !== null && (e = this.wrapped["~run"](e, i)),
			e.value === null && c(this, "type", e, i),
			e
		);
	},
});
/** @line 5460 */
({
	method(e, t) {
		return (
			null !== e.value && (e = this.wrapped["~run"](e, t)),
			null === e.value && w(this, "type", e, t),
			e
		);
	},
});
/** @line 5471 */
(function nonNullableAsync(wrapped, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "non_nullable",
		reference: nonNullableAsync,
		expects: "!null",
		async: true,
		wrapped,
		message: message$1,
		async "~run"(dataset, config$1) {
			if (dataset.value !== null) dataset = await this.wrapped["~run"](dataset, config$1);
			if (dataset.value === null) _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5471 */
(function Hi(r, n) {
	return a({
		kind: "schema",
		type: "non_nullable",
		reference: Hi,
		expects: "!null",
		async: !0,
		wrapped: r,
		message: n,
		async "~run"(e, i) {
			return (
				e.value !== null && (e = await this.wrapped["~run"](e, i)),
				e.value === null && c(this, "type", e, i),
				e
			);
		},
	});
});
/** @line 5471 */
(function rF(e, t) {
	return D({
		kind: "schema",
		type: "non_nullable",
		reference: rF,
		expects: "!null",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return (
				null !== e.value && (e = await this.wrapped["~run"](e, t)),
				null === e.value && w(this, "type", e, t),
				e
			);
		},
	});
});
/** @line 5480 */
({
	async method(dataset, config$1) {
		if (dataset.value !== null) dataset = await this.wrapped["~run"](dataset, config$1);
		if (dataset.value === null) _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5480 */
({
	async method(e, i) {
		return (
			e.value !== null && (e = await this.wrapped["~run"](e, i)),
			e.value === null && c(this, "type", e, i),
			e
		);
	},
});
/** @line 5480 */
({
	async method(e, t) {
		return (
			null !== e.value && (e = await this.wrapped["~run"](e, t)),
			null === e.value && w(this, "type", e, t),
			e
		);
	},
});
/** @line 5491 */
(function nonNullish(wrapped, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "non_nullish",
		reference: nonNullish,
		expects: "(!null & !undefined)",
		async: false,
		wrapped,
		message: message$1,
		"~run"(dataset, config$1) {
			if (!(dataset.value === null || dataset.value === void 0))
				dataset = this.wrapped["~run"](dataset, config$1);
			if (dataset.value === null || dataset.value === void 0)
				_addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5491 */
(function Yi(r, n) {
	return a({
		kind: "schema",
		type: "non_nullish",
		reference: Yi,
		expects: "(!null & !undefined)",
		async: !1,
		wrapped: r,
		message: n,
		"~run"(e, i) {
			return (
				e.value === null || e.value === void 0 || (e = this.wrapped["~run"](e, i)),
				(e.value === null || e.value === void 0) && c(this, "type", e, i),
				e
			);
		},
	});
});
/** @line 5491 */
(function rS(e, t) {
	return D({
		kind: "schema",
		type: "non_nullish",
		reference: rS,
		expects: "(!null & !undefined)",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return (
				null !== e.value && void 0 !== e.value && (e = this.wrapped["~run"](e, t)),
				(null === e.value || void 0 === e.value) && w(this, "type", e, t),
				e
			);
		},
	});
});
/** @line 5500 */
({
	method(dataset, config$1) {
		if (!(dataset.value === null || dataset.value === void 0))
			dataset = this.wrapped["~run"](dataset, config$1);
		if (dataset.value === null || dataset.value === void 0)
			_addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5500 */
({
	method(e, i) {
		return (
			e.value === null || e.value === void 0 || (e = this.wrapped["~run"](e, i)),
			(e.value === null || e.value === void 0) && c(this, "type", e, i),
			e
		);
	},
});
/** @line 5500 */
({
	method(e, t) {
		return (
			null !== e.value && void 0 !== e.value && (e = this.wrapped["~run"](e, t)),
			(null === e.value || void 0 === e.value) && w(this, "type", e, t),
			e
		);
	},
});
/** @line 5511 */
(function nonNullishAsync(wrapped, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "non_nullish",
		reference: nonNullishAsync,
		expects: "(!null & !undefined)",
		async: true,
		wrapped,
		message: message$1,
		async "~run"(dataset, config$1) {
			if (!(dataset.value === null || dataset.value === void 0))
				dataset = await this.wrapped["~run"](dataset, config$1);
			if (dataset.value === null || dataset.value === void 0)
				_addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5511 */
(function Qi(r, n) {
	return a({
		kind: "schema",
		type: "non_nullish",
		reference: Qi,
		expects: "(!null & !undefined)",
		async: !0,
		wrapped: r,
		message: n,
		async "~run"(e, i) {
			return (
				e.value === null || e.value === void 0 || (e = await this.wrapped["~run"](e, i)),
				(e.value === null || e.value === void 0) && c(this, "type", e, i),
				e
			);
		},
	});
});
/** @line 5511 */
(function rP(e, t) {
	return D({
		kind: "schema",
		type: "non_nullish",
		reference: rP,
		expects: "(!null & !undefined)",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return (
				null !== e.value && void 0 !== e.value && (e = await this.wrapped["~run"](e, t)),
				(null === e.value || void 0 === e.value) && w(this, "type", e, t),
				e
			);
		},
	});
});
/** @line 5520 */
({
	async method(dataset, config$1) {
		if (!(dataset.value === null || dataset.value === void 0))
			dataset = await this.wrapped["~run"](dataset, config$1);
		if (dataset.value === null || dataset.value === void 0)
			_addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5520 */
({
	async method(e, i) {
		return (
			e.value === null || e.value === void 0 || (e = await this.wrapped["~run"](e, i)),
			(e.value === null || e.value === void 0) && c(this, "type", e, i),
			e
		);
	},
});
/** @line 5520 */
({
	async method(e, t) {
		return (
			null !== e.value && void 0 !== e.value && (e = await this.wrapped["~run"](e, t)),
			(null === e.value || void 0 === e.value) && w(this, "type", e, t),
			e
		);
	},
});
/** @line 5531 */
(function nonOptional(wrapped, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "non_optional",
		reference: nonOptional,
		expects: "!undefined",
		async: false,
		wrapped,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.value !== void 0) dataset = this.wrapped["~run"](dataset, config$1);
			if (dataset.value === void 0) _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5531 */
(function Y(r, n) {
	return a({
		kind: "schema",
		type: "non_optional",
		reference: Y,
		expects: "!undefined",
		async: !1,
		wrapped: r,
		message: n,
		"~run"(e, i) {
			return (
				e.value !== void 0 && (e = this.wrapped["~run"](e, i)),
				e.value === void 0 && c(this, "type", e, i),
				e
			);
		},
	});
});
/** @line 5531 */
(function rI(e, t) {
	return D({
		kind: "schema",
		type: "non_optional",
		reference: rI,
		expects: "!undefined",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return (
				void 0 !== e.value && (e = this.wrapped["~run"](e, t)),
				void 0 === e.value && w(this, "type", e, t),
				e
			);
		},
	});
});
/** @line 5540 */
({
	method(dataset, config$1) {
		if (dataset.value !== void 0) dataset = this.wrapped["~run"](dataset, config$1);
		if (dataset.value === void 0) _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5540 */
({
	method(e, i) {
		return (
			e.value !== void 0 && (e = this.wrapped["~run"](e, i)),
			e.value === void 0 && c(this, "type", e, i),
			e
		);
	},
});
/** @line 5540 */
({
	method(e, t) {
		return (
			void 0 !== e.value && (e = this.wrapped["~run"](e, t)),
			void 0 === e.value && w(this, "type", e, t),
			e
		);
	},
});
/** @line 5551 */
(function nonOptionalAsync(wrapped, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "non_optional",
		reference: nonOptionalAsync,
		expects: "!undefined",
		async: true,
		wrapped,
		message: message$1,
		async "~run"(dataset, config$1) {
			if (dataset.value !== void 0) dataset = await this.wrapped["~run"](dataset, config$1);
			if (dataset.value === void 0) _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5551 */
(function Q(r, n) {
	return a({
		kind: "schema",
		type: "non_optional",
		reference: Q,
		expects: "!undefined",
		async: !0,
		wrapped: r,
		message: n,
		async "~run"(e, i) {
			return (
				e.value !== void 0 && (e = await this.wrapped["~run"](e, i)),
				e.value === void 0 && c(this, "type", e, i),
				e
			);
		},
	});
});
/** @line 5551 */
(function rN(e, t) {
	return D({
		kind: "schema",
		type: "non_optional",
		reference: rN,
		expects: "!undefined",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return (
				void 0 !== e.value && (e = await this.wrapped["~run"](e, t)),
				void 0 === e.value && w(this, "type", e, t),
				e
			);
		},
	});
});
/** @line 5560 */
({
	async method(dataset, config$1) {
		if (dataset.value !== void 0) dataset = await this.wrapped["~run"](dataset, config$1);
		if (dataset.value === void 0) _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5560 */
({
	async method(e, i) {
		return (
			e.value !== void 0 && (e = await this.wrapped["~run"](e, i)),
			e.value === void 0 && c(this, "type", e, i),
			e
		);
	},
});
/** @line 5560 */
({
	async method(e, t) {
		return (
			void 0 !== e.value && (e = await this.wrapped["~run"](e, t)),
			void 0 === e.value && w(this, "type", e, t),
			e
		);
	},
});
/** @line 5571 */
(function null_(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "null",
		reference: null_,
		expects: "null",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.value === null) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5571 */
(function es(r) {
	return a({
		kind: "schema",
		type: "null",
		reference: es,
		expects: "null",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (n.value === null ? (n.typed = !0) : c(this, "type", n, e), n);
		},
	});
});
/** @line 5571 */
(function rC(e) {
	return D({
		kind: "schema",
		type: "null",
		reference: rC,
		expects: "null",
		async: !1,
		message: e,
		"~run"(e, t) {
			return (null === e.value ? (e.typed = !0) : w(this, "type", e, t), e);
		},
	});
});
/** @line 5590 */
(function nullable(wrapped, default_) {
	return _standardSchema({
		kind: "schema",
		type: "nullable",
		reference: nullable,
		expects: `(${wrapped.expects} | null)`,
		async: false,
		wrapped,
		default: default_,
		"~run"(dataset, config$1) {
			if (dataset.value === null) {
				if (this.default !== void 0)
					dataset.value = /* @__PURE__ */ getDefault(this, dataset, config$1);
				if (dataset.value === null) {
					dataset.typed = true;
					return dataset;
				}
			}
			return this.wrapped["~run"](dataset, config$1);
		},
	});
});
/** @line 5590 */
(function ns(r, n) {
	return a({
		kind: "schema",
		type: "nullable",
		reference: ns,
		expects: `(${r.expects} | null)`,
		async: !1,
		wrapped: r,
		default: n,
		"~run"(e, i) {
			return e.value === null &&
				(this.default !== void 0 && (e.value = b(this, e, i)), e.value === null)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, i);
		},
	});
});
/** @line 5590 */
(function rM(e, t) {
	return D({
		kind: "schema",
		type: "nullable",
		reference: rM,
		expects: `(${e.expects} | null)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return null === e.value &&
				(void 0 !== this.default && (e.value = n3(this, e, t)), null === e.value)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, t);
		},
	});
});
/** @line 5599 */
({
	method(dataset, config$1) {
		if (dataset.value === null) {
			if (this.default !== void 0)
				dataset.value = /* @__PURE__ */ getDefault(this, dataset, config$1);
			if (dataset.value === null) {
				dataset.typed = true;
				return dataset;
			}
		}
		return this.wrapped["~run"](dataset, config$1);
	},
});
/** @line 5599 */
({
	method(e, i) {
		return e.value === null &&
			(this.default !== void 0 && (e.value = b(this, e, i)), e.value === null)
			? ((e.typed = !0), e)
			: this.wrapped["~run"](e, i);
	},
});
/** @line 5599 */
({
	method(e, t) {
		return null === e.value &&
			(void 0 !== this.default && (e.value = n3(this, e, t)), null === e.value)
			? ((e.typed = !0), e)
			: this.wrapped["~run"](e, t);
	},
});
/** @line 5615 */
(function nullableAsync(wrapped, default_) {
	return _standardSchema({
		kind: "schema",
		type: "nullable",
		reference: nullableAsync,
		expects: `(${wrapped.expects} | null)`,
		async: true,
		wrapped,
		default: default_,
		async "~run"(dataset, config$1) {
			if (dataset.value === null) {
				if (this.default !== void 0)
					dataset.value = await /* @__PURE__ */ getDefault(this, dataset, config$1);
				if (dataset.value === null) {
					dataset.typed = true;
					return dataset;
				}
			}
			return this.wrapped["~run"](dataset, config$1);
		},
	});
});
/** @line 5615 */
(function rs(r, n) {
	return a({
		kind: "schema",
		type: "nullable",
		reference: rs,
		expects: `(${r.expects} | null)`,
		async: !0,
		wrapped: r,
		default: n,
		async "~run"(e, i) {
			return e.value === null &&
				(this.default !== void 0 && (e.value = await b(this, e, i)), e.value === null)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, i);
		},
	});
});
/** @line 5615 */
(function rz(e, t) {
	return D({
		kind: "schema",
		type: "nullable",
		reference: rz,
		expects: `(${e.expects} | null)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return null === e.value &&
				(void 0 !== this.default && (e.value = await n3(this, e, t)), null === e.value)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, t);
		},
	});
});
/** @line 5624 */
({
	async method(dataset, config$1) {
		if (dataset.value === null) {
			if (this.default !== void 0)
				dataset.value = await /* @__PURE__ */ getDefault(this, dataset, config$1);
			if (dataset.value === null) {
				dataset.typed = true;
				return dataset;
			}
		}
		return this.wrapped["~run"](dataset, config$1);
	},
});
/** @line 5624 */
({
	async method(e, i) {
		return e.value === null &&
			(this.default !== void 0 && (e.value = await b(this, e, i)), e.value === null)
			? ((e.typed = !0), e)
			: this.wrapped["~run"](e, i);
	},
});
/** @line 5624 */
({
	async method(e, t) {
		return null === e.value &&
			(void 0 !== this.default && (e.value = await n3(this, e, t)), null === e.value)
			? ((e.typed = !0), e)
			: this.wrapped["~run"](e, t);
	},
});
/** @line 5640 */
(function nullish(wrapped, default_) {
	return _standardSchema({
		kind: "schema",
		type: "nullish",
		reference: nullish,
		expects: `(${wrapped.expects} | null | undefined)`,
		async: false,
		wrapped,
		default: default_,
		"~run"(dataset, config$1) {
			if (dataset.value === null || dataset.value === void 0) {
				if (this.default !== void 0)
					dataset.value = /* @__PURE__ */ getDefault(this, dataset, config$1);
				if (dataset.value === null || dataset.value === void 0) {
					dataset.typed = true;
					return dataset;
				}
			}
			return this.wrapped["~run"](dataset, config$1);
		},
	});
});
/** @line 5640 */
(function is(r, n) {
	return a({
		kind: "schema",
		type: "nullish",
		reference: is,
		expects: `(${r.expects} | null | undefined)`,
		async: !1,
		wrapped: r,
		default: n,
		"~run"(e, i) {
			return (e.value === null || e.value === void 0) &&
				(this.default !== void 0 && (e.value = b(this, e, i)),
				e.value === null || e.value === void 0)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, i);
		},
	});
});
/** @line 5640 */
(function rD(e, t) {
	return D({
		kind: "schema",
		type: "nullish",
		reference: rD,
		expects: `(${e.expects} | null | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return (null === e.value || void 0 === e.value) &&
				(void 0 !== this.default && (e.value = n3(this, e, t)),
				null === e.value || void 0 === e.value)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, t);
		},
	});
});
/** @line 5649 */
({
	method(dataset, config$1) {
		if (dataset.value === null || dataset.value === void 0) {
			if (this.default !== void 0)
				dataset.value = /* @__PURE__ */ getDefault(this, dataset, config$1);
			if (dataset.value === null || dataset.value === void 0) {
				dataset.typed = true;
				return dataset;
			}
		}
		return this.wrapped["~run"](dataset, config$1);
	},
});
/** @line 5649 */
({
	method(e, i) {
		return (e.value === null || e.value === void 0) &&
			(this.default !== void 0 && (e.value = b(this, e, i)), e.value === null || e.value === void 0)
			? ((e.typed = !0), e)
			: this.wrapped["~run"](e, i);
	},
});
/** @line 5649 */
({
	method(e, t) {
		return (null === e.value || void 0 === e.value) &&
			(void 0 !== this.default && (e.value = n3(this, e, t)),
			null === e.value || void 0 === e.value)
			? ((e.typed = !0), e)
			: this.wrapped["~run"](e, t);
	},
});
/** @line 5665 */
(function nullishAsync(wrapped, default_) {
	return _standardSchema({
		kind: "schema",
		type: "nullish",
		reference: nullishAsync,
		expects: `(${wrapped.expects} | null | undefined)`,
		async: true,
		wrapped,
		default: default_,
		async "~run"(dataset, config$1) {
			if (dataset.value === null || dataset.value === void 0) {
				if (this.default !== void 0)
					dataset.value = await /* @__PURE__ */ getDefault(this, dataset, config$1);
				if (dataset.value === null || dataset.value === void 0) {
					dataset.typed = true;
					return dataset;
				}
			}
			return this.wrapped["~run"](dataset, config$1);
		},
	});
});
/** @line 5665 */
(function ss(r, n) {
	return a({
		kind: "schema",
		type: "nullish",
		reference: ss,
		expects: `(${r.expects} | null | undefined)`,
		async: !0,
		wrapped: r,
		default: n,
		async "~run"(e, i) {
			return (e.value === null || e.value === void 0) &&
				(this.default !== void 0 && (e.value = await b(this, e, i)),
				e.value === null || e.value === void 0)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, i);
		},
	});
});
/** @line 5665 */
(function rR(e, t) {
	return D({
		kind: "schema",
		type: "nullish",
		reference: rR,
		expects: `(${e.expects} | null | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return (null === e.value || void 0 === e.value) &&
				(void 0 !== this.default && (e.value = await n3(this, e, t)),
				null === e.value || void 0 === e.value)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, t);
		},
	});
});
/** @line 5674 */
({
	async method(dataset, config$1) {
		if (dataset.value === null || dataset.value === void 0) {
			if (this.default !== void 0)
				dataset.value = await /* @__PURE__ */ getDefault(this, dataset, config$1);
			if (dataset.value === null || dataset.value === void 0) {
				dataset.typed = true;
				return dataset;
			}
		}
		return this.wrapped["~run"](dataset, config$1);
	},
});
/** @line 5674 */
({
	async method(e, i) {
		return (e.value === null || e.value === void 0) &&
			(this.default !== void 0 && (e.value = await b(this, e, i)),
			e.value === null || e.value === void 0)
			? ((e.typed = !0), e)
			: this.wrapped["~run"](e, i);
	},
});
/** @line 5674 */
({
	async method(e, t) {
		return (null === e.value || void 0 === e.value) &&
			(void 0 !== this.default && (e.value = await n3(this, e, t)),
			null === e.value || void 0 === e.value)
			? ((e.typed = !0), e)
			: this.wrapped["~run"](e, t);
	},
});
/** @line 5690 */
(function number(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "number",
		reference: number,
		expects: "number",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (typeof dataset.value === "number" && !isNaN(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5690 */
(function ts(r) {
	return a({
		kind: "schema",
		type: "number",
		reference: ts,
		expects: "number",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (
				typeof n.value == "number" && !isNaN(n.value) ? (n.typed = !0) : c(this, "type", n, e), n
			);
		},
	});
});
/** @line 5690 */
(function rG(e) {
	return D({
		kind: "schema",
		type: "number",
		reference: rG,
		expects: "number",
		async: !1,
		message: e,
		"~run"(e, t) {
			return (
				"number" != typeof e.value || isNaN(e.value) ? w(this, "type", e, t) : (e.typed = !0), e
			);
		},
	});
});
/** @line 5698 */
({
	method(dataset, config$1) {
		if (typeof dataset.value === "number" && !isNaN(dataset.value)) dataset.typed = true;
		else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5698 */
({
	method(n, e) {
		return (
			typeof n.value == "number" && !isNaN(n.value) ? (n.typed = !0) : c(this, "type", n, e), n
		);
	},
});
/** @line 5698 */
({
	method(e, t) {
		return (
			"number" != typeof e.value || isNaN(e.value) ? w(this, "type", e, t) : (e.typed = !0), e
		);
	},
});
/** @line 5709 */
(function object(entries$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "object",
		reference: object,
		expects: "Object",
		async: false,
		entries: entries$1,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				for (const key in this.entries) {
					const valueSchema = this.entries[key];
					const isKeyPresent = key in input;
					if (
						isKeyPresent ||
						((valueSchema.type === "exact_optional" ||
							valueSchema.type === "optional" ||
							valueSchema.type === "nullish") &&
							valueSchema.default !== void 0)
					) {
						const value$1 = isKeyPresent ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
						const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: value$1,
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					} else if (valueSchema.fallback !== void 0)
						dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
					else if (
						valueSchema.type !== "exact_optional" &&
						valueSchema.type !== "optional" &&
						valueSchema.type !== "nullish"
					) {
						_addIssue(this, "key", dataset, config$1, {
							input: void 0,
							expected: `"${key}"`,
							path: [
								{
									type: "object",
									origin: "key",
									input,
									key,
									value: input[key],
								},
							],
						});
						if (config$1.abortEarly) break;
					}
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5709 */
(function us(r, n) {
	return a({
		kind: "schema",
		type: "object",
		reference: us,
		expects: "Object",
		async: !1,
		entries: r,
		message: n,
		"~run"(e, i) {
			let s = e.value;
			if (s && typeof s == "object") {
				((e.typed = !0), (e.value = {}));
				for (let t in this.entries) {
					let u = this.entries[t],
						o = t in s;
					if (
						o ||
						((u.type === "exact_optional" || u.type === "optional" || u.type === "nullish") &&
							u.default !== void 0)
					) {
						let l = o ? s[t] : b(u),
							f = u["~run"]({ value: l }, i);
						if (f.issues) {
							let p = { type: "object", origin: "value", input: s, key: t, value: l };
							for (let y of f.issues)
								(y.path ? y.path.unshift(p) : (y.path = [p]), e.issues?.push(y));
							if ((e.issues || (e.issues = f.issues), i.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(f.typed || (e.typed = !1), (e.value[t] = f.value));
					} else if (u.fallback !== void 0) e.value[t] = d(u);
					else if (
						u.type !== "exact_optional" &&
						u.type !== "optional" &&
						u.type !== "nullish" &&
						(c(this, "key", e, i, {
							input: void 0,
							expected: `"${t}"`,
							path: [{ type: "object", origin: "key", input: s, key: t, value: s[t] }],
						}),
						i.abortEarly)
					)
						break;
				}
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 5709 */
(function rX(e, t) {
	return D({
		kind: "schema",
		type: "object",
		reference: rX,
		expects: "Object",
		async: !1,
		entries: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n && "object" == typeof n)
				for (let r in ((e.typed = !0), (e.value = {}), this.entries)) {
					let s = this.entries[r],
						i = r in n;
					if (
						i ||
						(("exact_optional" === s.type || "optional" === s.type || "nullish" === s.type) &&
							void 0 !== s.default)
					) {
						let a = i ? n[r] : n3(s),
							u = s["~run"]({ value: a }, t);
						if (u.issues) {
							let s = { type: "object", origin: "value", input: n, key: r, value: a };
							for (let t of u.issues)
								(t.path ? t.path.unshift(s) : (t.path = [s]), e.issues?.push(t));
							if ((e.issues || (e.issues = u.issues), t.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(u.typed || (e.typed = !1), (e.value[r] = u.value));
					} else if (void 0 !== s.fallback) e.value[r] = nQ(s);
					else if (
						"exact_optional" !== s.type &&
						"optional" !== s.type &&
						"nullish" !== s.type &&
						(w(this, "key", e, t, {
							input: void 0,
							expected: `"${r}"`,
							path: [{ type: "object", origin: "key", input: n, key: r, value: n[r] }],
						}),
						t.abortEarly)
					)
						break;
				}
			else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 5718 */
({
	method(dataset, config$1) {
		const input = dataset.value;
		if (input && typeof input === "object") {
			dataset.typed = true;
			dataset.value = {};
			for (const key in this.entries) {
				const valueSchema = this.entries[key];
				const isKeyPresent = key in input;
				if (
					isKeyPresent ||
					((valueSchema.type === "exact_optional" ||
						valueSchema.type === "optional" ||
						valueSchema.type === "nullish") &&
						valueSchema.default !== void 0)
				) {
					const value$1 = isKeyPresent ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
					const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
					if (valueDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!valueDataset.typed) dataset.typed = false;
					dataset.value[key] = valueDataset.value;
				} else if (valueSchema.fallback !== void 0)
					dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
				else if (
					valueSchema.type !== "exact_optional" &&
					valueSchema.type !== "optional" &&
					valueSchema.type !== "nullish"
				) {
					_addIssue(this, "key", dataset, config$1, {
						input: void 0,
						expected: `"${key}"`,
						path: [
							{
								type: "object",
								origin: "key",
								input,
								key,
								value: input[key],
							},
						],
					});
					if (config$1.abortEarly) break;
				}
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5718 */
({
	method(e, i) {
		let s = e.value;
		if (s && typeof s == "object") {
			((e.typed = !0), (e.value = {}));
			for (let t in this.entries) {
				let u = this.entries[t],
					o = t in s;
				if (
					o ||
					((u.type === "exact_optional" || u.type === "optional" || u.type === "nullish") &&
						u.default !== void 0)
				) {
					let l = o ? s[t] : b(u),
						f = u["~run"]({ value: l }, i);
					if (f.issues) {
						let p = { type: "object", origin: "value", input: s, key: t, value: l };
						for (let y of f.issues)
							(y.path ? y.path.unshift(p) : (y.path = [p]), e.issues?.push(y));
						if ((e.issues || (e.issues = f.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(f.typed || (e.typed = !1), (e.value[t] = f.value));
				} else if (u.fallback !== void 0) e.value[t] = d(u);
				else if (
					u.type !== "exact_optional" &&
					u.type !== "optional" &&
					u.type !== "nullish" &&
					(c(this, "key", e, i, {
						input: void 0,
						expected: `"${t}"`,
						path: [{ type: "object", origin: "key", input: s, key: t, value: s[t] }],
					}),
					i.abortEarly)
				)
					break;
			}
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 5718 */
({
	method(e, t) {
		let n = e.value;
		if (n && "object" == typeof n)
			for (let r in ((e.typed = !0), (e.value = {}), this.entries)) {
				let s = this.entries[r],
					i = r in n;
				if (
					i ||
					(("exact_optional" === s.type || "optional" === s.type || "nullish" === s.type) &&
						void 0 !== s.default)
				) {
					let a = i ? n[r] : n3(s),
						u = s["~run"]({ value: a }, t);
					if (u.issues) {
						let s = { type: "object", origin: "value", input: n, key: r, value: a };
						for (let t of u.issues)
							(t.path ? t.path.unshift(s) : (t.path = [s]), e.issues?.push(t));
						if ((e.issues || (e.issues = u.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(u.typed || (e.typed = !1), (e.value[r] = u.value));
				} else if (void 0 !== s.fallback) e.value[r] = nQ(s);
				else if (
					"exact_optional" !== s.type &&
					"optional" !== s.type &&
					"nullish" !== s.type &&
					(w(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{ type: "object", origin: "key", input: n, key: r, value: n[r] }],
					}),
					t.abortEarly)
				)
					break;
			}
		else w(this, "type", e, t);
		return e;
	},
});
/** @line 5775 */
(function objectAsync(entries$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "object",
		reference: objectAsync,
		expects: "Object",
		async: true,
		entries: entries$1,
		message: message$1,
		async "~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				const valueDatasets = await Promise.all(
					Object.entries(this.entries).map(async ([key, valueSchema]) => {
						const isKeyPresent = key in input;
						if (
							isKeyPresent ||
							((valueSchema.type === "exact_optional" ||
								valueSchema.type === "optional" ||
								valueSchema.type === "nullish") &&
								valueSchema.default !== void 0)
						) {
							const value$1 = isKeyPresent
								? input[key]
								: await /* @__PURE__ */ getDefault(valueSchema);
							return [
								key,
								value$1,
								valueSchema,
								await valueSchema["~run"]({ value: value$1 }, config$1),
							];
						}
						return [key, input[key], valueSchema, null];
					}),
				);
				for (const [key, value$1, valueSchema, valueDataset] of valueDatasets)
					if (valueDataset) {
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: value$1,
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					} else if (valueSchema.fallback !== void 0)
						dataset.value[key] = await /* @__PURE__ */ getFallback(valueSchema);
					else if (
						valueSchema.type !== "exact_optional" &&
						valueSchema.type !== "optional" &&
						valueSchema.type !== "nullish"
					) {
						_addIssue(this, "key", dataset, config$1, {
							input: void 0,
							expected: `"${key}"`,
							path: [
								{
									type: "object",
									origin: "key",
									input,
									key,
									value: value$1,
								},
							],
						});
						if (config$1.abortEarly) break;
					}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5775 */
(function ls(r, n) {
	return a({
		kind: "schema",
		type: "object",
		reference: ls,
		expects: "Object",
		async: !0,
		entries: r,
		message: n,
		async "~run"(e, i) {
			let s = e.value;
			if (s && typeof s == "object") {
				((e.typed = !0), (e.value = {}));
				let t = await Promise.all(
					Object.entries(this.entries).map(async ([u, o]) => {
						let l = u in s;
						if (
							l ||
							((o.type === "exact_optional" || o.type === "optional" || o.type === "nullish") &&
								o.default !== void 0)
						) {
							let f = l ? s[u] : await b(o);
							return [u, f, o, await o["~run"]({ value: f }, i)];
						}
						return [u, s[u], o, null];
					}),
				);
				for (let [u, o, l, f] of t)
					if (f) {
						if (f.issues) {
							let p = { type: "object", origin: "value", input: s, key: u, value: o };
							for (let y of f.issues)
								(y.path ? y.path.unshift(p) : (y.path = [p]), e.issues?.push(y));
							if ((e.issues || (e.issues = f.issues), i.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(f.typed || (e.typed = !1), (e.value[u] = f.value));
					} else if (l.fallback !== void 0) e.value[u] = await d(l);
					else if (
						l.type !== "exact_optional" &&
						l.type !== "optional" &&
						l.type !== "nullish" &&
						(c(this, "key", e, i, {
							input: void 0,
							expected: `"${u}"`,
							path: [{ type: "object", origin: "key", input: s, key: u, value: o }],
						}),
						i.abortEarly)
					)
						break;
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 5775 */
(function rT(e, t) {
	return D({
		kind: "schema",
		type: "object",
		reference: rT,
		expects: "Object",
		async: !0,
		entries: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (n && "object" == typeof n) {
				for (let [r, s, i, a] of ((e.typed = !0),
				(e.value = {}),
				await Promise.all(
					Object.entries(this.entries).map(async ([e, r]) => {
						let s = e in n;
						if (
							s ||
							(("exact_optional" === r.type || "optional" === r.type || "nullish" === r.type) &&
								void 0 !== r.default)
						) {
							let i = s ? n[e] : await n3(r);
							return [e, i, r, await r["~run"]({ value: i }, t)];
						}
						return [e, n[e], r, null];
					}),
				)))
					if (a) {
						if (a.issues) {
							let i = { type: "object", origin: "value", input: n, key: r, value: s };
							for (let t of a.issues)
								(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
							if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(a.typed || (e.typed = !1), (e.value[r] = a.value));
					} else if (void 0 !== i.fallback) e.value[r] = await nQ(i);
					else if (
						"exact_optional" !== i.type &&
						"optional" !== i.type &&
						"nullish" !== i.type &&
						(w(this, "key", e, t, {
							input: void 0,
							expected: `"${r}"`,
							path: [{ type: "object", origin: "key", input: n, key: r, value: s }],
						}),
						t.abortEarly)
					)
						break;
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 5784 */
({
	async method(dataset, config$1) {
		const input = dataset.value;
		if (input && typeof input === "object") {
			dataset.typed = true;
			dataset.value = {};
			const valueDatasets = await Promise.all(
				Object.entries(this.entries).map(async ([key, valueSchema]) => {
					const isKeyPresent = key in input;
					if (
						isKeyPresent ||
						((valueSchema.type === "exact_optional" ||
							valueSchema.type === "optional" ||
							valueSchema.type === "nullish") &&
							valueSchema.default !== void 0)
					) {
						const value$1 = isKeyPresent
							? input[key]
							: await /* @__PURE__ */ getDefault(valueSchema);
						return [
							key,
							value$1,
							valueSchema,
							await valueSchema["~run"]({ value: value$1 }, config$1),
						];
					}
					return [key, input[key], valueSchema, null];
				}),
			);
			for (const [key, value$1, valueSchema, valueDataset] of valueDatasets)
				if (valueDataset) {
					if (valueDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!valueDataset.typed) dataset.typed = false;
					dataset.value[key] = valueDataset.value;
				} else if (valueSchema.fallback !== void 0)
					dataset.value[key] = await /* @__PURE__ */ getFallback(valueSchema);
				else if (
					valueSchema.type !== "exact_optional" &&
					valueSchema.type !== "optional" &&
					valueSchema.type !== "nullish"
				) {
					_addIssue(this, "key", dataset, config$1, {
						input: void 0,
						expected: `"${key}"`,
						path: [
							{
								type: "object",
								origin: "key",
								input,
								key,
								value: value$1,
							},
						],
					});
					if (config$1.abortEarly) break;
				}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5784 */
({
	async method(e, i) {
		let s = e.value;
		if (s && typeof s == "object") {
			((e.typed = !0), (e.value = {}));
			let t = await Promise.all(
				Object.entries(this.entries).map(async ([u, o]) => {
					let l = u in s;
					if (
						l ||
						((o.type === "exact_optional" || o.type === "optional" || o.type === "nullish") &&
							o.default !== void 0)
					) {
						let f = l ? s[u] : await b(o);
						return [u, f, o, await o["~run"]({ value: f }, i)];
					}
					return [u, s[u], o, null];
				}),
			);
			for (let [u, o, l, f] of t)
				if (f) {
					if (f.issues) {
						let p = { type: "object", origin: "value", input: s, key: u, value: o };
						for (let y of f.issues)
							(y.path ? y.path.unshift(p) : (y.path = [p]), e.issues?.push(y));
						if ((e.issues || (e.issues = f.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(f.typed || (e.typed = !1), (e.value[u] = f.value));
				} else if (l.fallback !== void 0) e.value[u] = await d(l);
				else if (
					l.type !== "exact_optional" &&
					l.type !== "optional" &&
					l.type !== "nullish" &&
					(c(this, "key", e, i, {
						input: void 0,
						expected: `"${u}"`,
						path: [{ type: "object", origin: "key", input: s, key: u, value: o }],
					}),
					i.abortEarly)
				)
					break;
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 5784 */
({
	async method(e, t) {
		let n = e.value;
		if (n && "object" == typeof n) {
			for (let [r, s, i, a] of ((e.typed = !0),
			(e.value = {}),
			await Promise.all(
				Object.entries(this.entries).map(async ([e, r]) => {
					let s = e in n;
					if (
						s ||
						(("exact_optional" === r.type || "optional" === r.type || "nullish" === r.type) &&
							void 0 !== r.default)
					) {
						let i = s ? n[e] : await n3(r);
						return [e, i, r, await r["~run"]({ value: i }, t)];
					}
					return [e, n[e], r, null];
				}),
			)))
				if (a) {
					if (a.issues) {
						let i = { type: "object", origin: "value", input: n, key: r, value: s };
						for (let t of a.issues)
							(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
						if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(a.typed || (e.typed = !1), (e.value[r] = a.value));
				} else if (void 0 !== i.fallback) e.value[r] = await nQ(i);
				else if (
					"exact_optional" !== i.type &&
					"optional" !== i.type &&
					"nullish" !== i.type &&
					(w(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{ type: "object", origin: "key", input: n, key: r, value: s }],
					}),
					t.abortEarly)
				)
					break;
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 5853 */
(function objectWithRest(entries$1, rest, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "object_with_rest",
		reference: objectWithRest,
		expects: "Object",
		async: false,
		entries: entries$1,
		rest,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				for (const key in this.entries) {
					const valueSchema = this.entries[key];
					const isKeyPresent = key in input;
					if (
						isKeyPresent ||
						((valueSchema.type === "exact_optional" ||
							valueSchema.type === "optional" ||
							valueSchema.type === "nullish") &&
							valueSchema.default !== void 0)
					) {
						const value$1 = isKeyPresent ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
						const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: value$1,
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					} else if (valueSchema.fallback !== void 0)
						dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
					else if (
						valueSchema.type !== "exact_optional" &&
						valueSchema.type !== "optional" &&
						valueSchema.type !== "nullish"
					) {
						_addIssue(this, "key", dataset, config$1, {
							input: void 0,
							expected: `"${key}"`,
							path: [
								{
									type: "object",
									origin: "key",
									input,
									key,
									value: input[key],
								},
							],
						});
						if (config$1.abortEarly) break;
					}
				}
				if (!dataset.issues || !config$1.abortEarly) {
					for (const key in input)
						if (
							/* @__PURE__ */ _isValidObjectKey(input, key) &&
							!Object.prototype.hasOwnProperty.call(this.entries, key)
						) {
							const valueDataset = this.rest["~run"]({ value: input[key] }, config$1);
							if (valueDataset.issues) {
								const pathItem = {
									type: "object",
									origin: "value",
									input,
									key,
									value: input[key],
								};
								for (const issue of valueDataset.issues) {
									if (issue.path) issue.path.unshift(pathItem);
									else issue.path = [pathItem];
									dataset.issues?.push(issue);
								}
								if (!dataset.issues) dataset.issues = valueDataset.issues;
								if (config$1.abortEarly) {
									dataset.typed = false;
									break;
								}
							}
							if (!valueDataset.typed) dataset.typed = false;
							dataset.value[key] = valueDataset.value;
						}
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5853 */
(function os(r, n, e) {
	return a({
		kind: "schema",
		type: "object_with_rest",
		reference: os,
		expects: "Object",
		async: !1,
		entries: r,
		rest: n,
		message: e,
		"~run"(i, s) {
			let t = i.value;
			if (t && typeof t == "object") {
				((i.typed = !0), (i.value = {}));
				for (let u in this.entries) {
					let o = this.entries[u],
						l = u in t;
					if (
						l ||
						((o.type === "exact_optional" || o.type === "optional" || o.type === "nullish") &&
							o.default !== void 0)
					) {
						let f = l ? t[u] : b(o),
							p = o["~run"]({ value: f }, s);
						if (p.issues) {
							let y = { type: "object", origin: "value", input: t, key: u, value: f };
							for (let h of p.issues)
								(h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
							if ((i.issues || (i.issues = p.issues), s.abortEarly)) {
								i.typed = !1;
								break;
							}
						}
						(p.typed || (i.typed = !1), (i.value[u] = p.value));
					} else if (o.fallback !== void 0) i.value[u] = d(o);
					else if (
						o.type !== "exact_optional" &&
						o.type !== "optional" &&
						o.type !== "nullish" &&
						(c(this, "key", i, s, {
							input: void 0,
							expected: `"${u}"`,
							path: [{ type: "object", origin: "key", input: t, key: u, value: t[u] }],
						}),
						s.abortEarly)
					)
						break;
				}
				if (!i.issues || !s.abortEarly) {
					for (let u in t)
						if (I(t, u) && !Object.prototype.hasOwnProperty.call(this.entries, u)) {
							let o = this.rest["~run"]({ value: t[u] }, s);
							if (o.issues) {
								let l = { type: "object", origin: "value", input: t, key: u, value: t[u] };
								for (let f of o.issues)
									(f.path ? f.path.unshift(l) : (f.path = [l]), i.issues?.push(f));
								if ((i.issues || (i.issues = o.issues), s.abortEarly)) {
									i.typed = !1;
									break;
								}
							}
							(o.typed || (i.typed = !1), (i.value[u] = o.value));
						}
				}
			} else c(this, "type", i, s);
			return i;
		},
	});
});
/** @line 5853 */
(function rZ(e, t, n) {
	return D({
		kind: "schema",
		type: "object_with_rest",
		reference: rZ,
		expects: "Object",
		async: !1,
		entries: e,
		rest: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && "object" == typeof n) {
				for (let r in ((e.typed = !0), (e.value = {}), this.entries)) {
					let s = this.entries[r],
						i = r in n;
					if (
						i ||
						(("exact_optional" === s.type || "optional" === s.type || "nullish" === s.type) &&
							void 0 !== s.default)
					) {
						let a = i ? n[r] : n3(s),
							u = s["~run"]({ value: a }, t);
						if (u.issues) {
							let s = { type: "object", origin: "value", input: n, key: r, value: a };
							for (let t of u.issues)
								(t.path ? t.path.unshift(s) : (t.path = [s]), e.issues?.push(t));
							if ((e.issues || (e.issues = u.issues), t.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(u.typed || (e.typed = !1), (e.value[r] = u.value));
					} else if (void 0 !== s.fallback) e.value[r] = nQ(s);
					else if (
						"exact_optional" !== s.type &&
						"optional" !== s.type &&
						"nullish" !== s.type &&
						(w(this, "key", e, t, {
							input: void 0,
							expected: `"${r}"`,
							path: [{ type: "object", origin: "key", input: n, key: r, value: n[r] }],
						}),
						t.abortEarly)
					)
						break;
				}
				if (!e.issues || !t.abortEarly) {
					for (let r in n)
						if (C(n, r) && !Object.prototype.hasOwnProperty.call(this.entries, r)) {
							let s = this.rest["~run"]({ value: n[r] }, t);
							if (s.issues) {
								let i = { type: "object", origin: "value", input: n, key: r, value: n[r] };
								for (let t of s.issues)
									(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
								if ((e.issues || (e.issues = s.issues), t.abortEarly)) {
									e.typed = !1;
									break;
								}
							}
							(s.typed || (e.typed = !1), (e.value[r] = s.value));
						}
				}
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 5863 */
({
	method(dataset, config$1) {
		const input = dataset.value;
		if (input && typeof input === "object") {
			dataset.typed = true;
			dataset.value = {};
			for (const key in this.entries) {
				const valueSchema = this.entries[key];
				const isKeyPresent = key in input;
				if (
					isKeyPresent ||
					((valueSchema.type === "exact_optional" ||
						valueSchema.type === "optional" ||
						valueSchema.type === "nullish") &&
						valueSchema.default !== void 0)
				) {
					const value$1 = isKeyPresent ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
					const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
					if (valueDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!valueDataset.typed) dataset.typed = false;
					dataset.value[key] = valueDataset.value;
				} else if (valueSchema.fallback !== void 0)
					dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
				else if (
					valueSchema.type !== "exact_optional" &&
					valueSchema.type !== "optional" &&
					valueSchema.type !== "nullish"
				) {
					_addIssue(this, "key", dataset, config$1, {
						input: void 0,
						expected: `"${key}"`,
						path: [
							{
								type: "object",
								origin: "key",
								input,
								key,
								value: input[key],
							},
						],
					});
					if (config$1.abortEarly) break;
				}
			}
			if (!dataset.issues || !config$1.abortEarly) {
				for (const key in input)
					if (
						/* @__PURE__ */ _isValidObjectKey(input, key) &&
						!Object.prototype.hasOwnProperty.call(this.entries, key)
					) {
						const valueDataset = this.rest["~run"]({ value: input[key] }, config$1);
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: input[key],
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					}
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5863 */
({
	method(i, s) {
		let t = i.value;
		if (t && typeof t == "object") {
			((i.typed = !0), (i.value = {}));
			for (let u in this.entries) {
				let o = this.entries[u],
					l = u in t;
				if (
					l ||
					((o.type === "exact_optional" || o.type === "optional" || o.type === "nullish") &&
						o.default !== void 0)
				) {
					let f = l ? t[u] : b(o),
						p = o["~run"]({ value: f }, s);
					if (p.issues) {
						let y = { type: "object", origin: "value", input: t, key: u, value: f };
						for (let h of p.issues)
							(h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
						if ((i.issues || (i.issues = p.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					(p.typed || (i.typed = !1), (i.value[u] = p.value));
				} else if (o.fallback !== void 0) i.value[u] = d(o);
				else if (
					o.type !== "exact_optional" &&
					o.type !== "optional" &&
					o.type !== "nullish" &&
					(c(this, "key", i, s, {
						input: void 0,
						expected: `"${u}"`,
						path: [{ type: "object", origin: "key", input: t, key: u, value: t[u] }],
					}),
					s.abortEarly)
				)
					break;
			}
			if (!i.issues || !s.abortEarly) {
				for (let u in t)
					if (I(t, u) && !Object.prototype.hasOwnProperty.call(this.entries, u)) {
						let o = this.rest["~run"]({ value: t[u] }, s);
						if (o.issues) {
							let l = { type: "object", origin: "value", input: t, key: u, value: t[u] };
							for (let f of o.issues)
								(f.path ? f.path.unshift(l) : (f.path = [l]), i.issues?.push(f));
							if ((i.issues || (i.issues = o.issues), s.abortEarly)) {
								i.typed = !1;
								break;
							}
						}
						(o.typed || (i.typed = !1), (i.value[u] = o.value));
					}
			}
		} else c(this, "type", i, s);
		return i;
	},
});
/** @line 5863 */
({
	method(e, t) {
		let n = e.value;
		if (n && "object" == typeof n) {
			for (let r in ((e.typed = !0), (e.value = {}), this.entries)) {
				let s = this.entries[r],
					i = r in n;
				if (
					i ||
					(("exact_optional" === s.type || "optional" === s.type || "nullish" === s.type) &&
						void 0 !== s.default)
				) {
					let a = i ? n[r] : n3(s),
						u = s["~run"]({ value: a }, t);
					if (u.issues) {
						let s = { type: "object", origin: "value", input: n, key: r, value: a };
						for (let t of u.issues)
							(t.path ? t.path.unshift(s) : (t.path = [s]), e.issues?.push(t));
						if ((e.issues || (e.issues = u.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(u.typed || (e.typed = !1), (e.value[r] = u.value));
				} else if (void 0 !== s.fallback) e.value[r] = nQ(s);
				else if (
					"exact_optional" !== s.type &&
					"optional" !== s.type &&
					"nullish" !== s.type &&
					(w(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{ type: "object", origin: "key", input: n, key: r, value: n[r] }],
					}),
					t.abortEarly)
				)
					break;
			}
			if (!e.issues || !t.abortEarly) {
				for (let r in n)
					if (C(n, r) && !Object.prototype.hasOwnProperty.call(this.entries, r)) {
						let s = this.rest["~run"]({ value: n[r] }, t);
						if (s.issues) {
							let i = { type: "object", origin: "value", input: n, key: r, value: n[r] };
							for (let t of s.issues)
								(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
							if ((e.issues || (e.issues = s.issues), t.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(s.typed || (e.typed = !1), (e.value[r] = s.value));
					}
			}
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 5946 */
(function objectWithRestAsync(entries$1, rest, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "object_with_rest",
		reference: objectWithRestAsync,
		expects: "Object",
		async: true,
		entries: entries$1,
		rest,
		message: message$1,
		async "~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				const [normalDatasets, restDatasets] = await Promise.all([
					Promise.all(
						Object.entries(this.entries).map(async ([key, valueSchema]) => {
							const isKeyPresent = key in input;
							if (
								isKeyPresent ||
								((valueSchema.type === "exact_optional" ||
									valueSchema.type === "optional" ||
									valueSchema.type === "nullish") &&
									valueSchema.default !== void 0)
							) {
								const value$1 = isKeyPresent
									? input[key]
									: await /* @__PURE__ */ getDefault(valueSchema);
								return [
									key,
									value$1,
									valueSchema,
									await valueSchema["~run"]({ value: value$1 }, config$1),
								];
							}
							return [key, input[key], valueSchema, null];
						}),
					),
					Promise.all(
						Object.entries(input)
							.filter(
								([key]) =>
									/* @__PURE__ */ _isValidObjectKey(input, key) &&
									!Object.prototype.hasOwnProperty.call(this.entries, key),
							)
							.map(async ([key, value$1]) => [
								key,
								value$1,
								await this.rest["~run"]({ value: value$1 }, config$1),
							]),
					),
				]);
				for (const [key, value$1, valueSchema, valueDataset] of normalDatasets)
					if (valueDataset) {
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: value$1,
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					} else if (valueSchema.fallback !== void 0)
						dataset.value[key] = await /* @__PURE__ */ getFallback(valueSchema);
					else if (
						valueSchema.type !== "exact_optional" &&
						valueSchema.type !== "optional" &&
						valueSchema.type !== "nullish"
					) {
						_addIssue(this, "key", dataset, config$1, {
							input: void 0,
							expected: `"${key}"`,
							path: [
								{
									type: "object",
									origin: "key",
									input,
									key,
									value: value$1,
								},
							],
						});
						if (config$1.abortEarly) break;
					}
				if (!dataset.issues || !config$1.abortEarly)
					for (const [key, value$1, valueDataset] of restDatasets) {
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: value$1,
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 5946 */
(function cs(r, n, e) {
	return a({
		kind: "schema",
		type: "object_with_rest",
		reference: cs,
		expects: "Object",
		async: !0,
		entries: r,
		rest: n,
		message: e,
		async "~run"(i, s) {
			let t = i.value;
			if (t && typeof t == "object") {
				((i.typed = !0), (i.value = {}));
				let [u, o] = await Promise.all([
					Promise.all(
						Object.entries(this.entries).map(async ([l, f]) => {
							let p = l in t;
							if (
								p ||
								((f.type === "exact_optional" || f.type === "optional" || f.type === "nullish") &&
									f.default !== void 0)
							) {
								let y = p ? t[l] : await b(f);
								return [l, y, f, await f["~run"]({ value: y }, s)];
							}
							return [l, t[l], f, null];
						}),
					),
					Promise.all(
						Object.entries(t)
							.filter(([l]) => I(t, l) && !Object.prototype.hasOwnProperty.call(this.entries, l))
							.map(async ([l, f]) => [l, f, await this.rest["~run"]({ value: f }, s)]),
					),
				]);
				for (let [l, f, p, y] of u)
					if (y) {
						if (y.issues) {
							let h = { type: "object", origin: "value", input: t, key: l, value: f };
							for (let v of y.issues)
								(v.path ? v.path.unshift(h) : (v.path = [h]), i.issues?.push(v));
							if ((i.issues || (i.issues = y.issues), s.abortEarly)) {
								i.typed = !1;
								break;
							}
						}
						(y.typed || (i.typed = !1), (i.value[l] = y.value));
					} else if (p.fallback !== void 0) i.value[l] = await d(p);
					else if (
						p.type !== "exact_optional" &&
						p.type !== "optional" &&
						p.type !== "nullish" &&
						(c(this, "key", i, s, {
							input: void 0,
							expected: `"${l}"`,
							path: [{ type: "object", origin: "key", input: t, key: l, value: f }],
						}),
						s.abortEarly)
					)
						break;
				if (!i.issues || !s.abortEarly)
					for (let [l, f, p] of o) {
						if (p.issues) {
							let y = { type: "object", origin: "value", input: t, key: l, value: f };
							for (let h of p.issues)
								(h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
							if ((i.issues || (i.issues = p.issues), s.abortEarly)) {
								i.typed = !1;
								break;
							}
						}
						(p.typed || (i.typed = !1), (i.value[l] = p.value));
					}
			} else c(this, "type", i, s);
			return i;
		},
	});
});
/** @line 5946 */
(function rJ(e, t, n) {
	return D({
		kind: "schema",
		type: "object_with_rest",
		reference: rJ,
		expects: "Object",
		async: !0,
		entries: e,
		rest: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && "object" == typeof n) {
				((e.typed = !0), (e.value = {}));
				let [r, s] = await Promise.all([
					Promise.all(
						Object.entries(this.entries).map(async ([e, r]) => {
							let s = e in n;
							if (
								s ||
								(("exact_optional" === r.type || "optional" === r.type || "nullish" === r.type) &&
									void 0 !== r.default)
							) {
								let i = s ? n[e] : await n3(r);
								return [e, i, r, await r["~run"]({ value: i }, t)];
							}
							return [e, n[e], r, null];
						}),
					),
					Promise.all(
						Object.entries(n)
							.filter(([e]) => C(n, e) && !Object.prototype.hasOwnProperty.call(this.entries, e))
							.map(async ([e, n]) => [e, n, await this.rest["~run"]({ value: n }, t)]),
					),
				]);
				for (let [s, i, a, u] of r)
					if (u) {
						if (u.issues) {
							let r = { type: "object", origin: "value", input: n, key: s, value: i };
							for (let t of u.issues)
								(t.path ? t.path.unshift(r) : (t.path = [r]), e.issues?.push(t));
							if ((e.issues || (e.issues = u.issues), t.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(u.typed || (e.typed = !1), (e.value[s] = u.value));
					} else if (void 0 !== a.fallback) e.value[s] = await nQ(a);
					else if (
						"exact_optional" !== a.type &&
						"optional" !== a.type &&
						"nullish" !== a.type &&
						(w(this, "key", e, t, {
							input: void 0,
							expected: `"${s}"`,
							path: [{ type: "object", origin: "key", input: n, key: s, value: i }],
						}),
						t.abortEarly)
					)
						break;
				if (!e.issues || !t.abortEarly)
					for (let [r, i, a] of s) {
						if (a.issues) {
							let s = { type: "object", origin: "value", input: n, key: r, value: i };
							for (let t of a.issues)
								(t.path ? t.path.unshift(s) : (t.path = [s]), e.issues?.push(t));
							if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(a.typed || (e.typed = !1), (e.value[r] = a.value));
					}
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 5956 */
({
	async method(dataset, config$1) {
		const input = dataset.value;
		if (input && typeof input === "object") {
			dataset.typed = true;
			dataset.value = {};
			const [normalDatasets, restDatasets] = await Promise.all([
				Promise.all(
					Object.entries(this.entries).map(async ([key, valueSchema]) => {
						const isKeyPresent = key in input;
						if (
							isKeyPresent ||
							((valueSchema.type === "exact_optional" ||
								valueSchema.type === "optional" ||
								valueSchema.type === "nullish") &&
								valueSchema.default !== void 0)
						) {
							const value$1 = isKeyPresent
								? input[key]
								: await /* @__PURE__ */ getDefault(valueSchema);
							return [
								key,
								value$1,
								valueSchema,
								await valueSchema["~run"]({ value: value$1 }, config$1),
							];
						}
						return [key, input[key], valueSchema, null];
					}),
				),
				Promise.all(
					Object.entries(input)
						.filter(
							([key]) =>
								/* @__PURE__ */ _isValidObjectKey(input, key) &&
								!Object.prototype.hasOwnProperty.call(this.entries, key),
						)
						.map(async ([key, value$1]) => [
							key,
							value$1,
							await this.rest["~run"]({ value: value$1 }, config$1),
						]),
				),
			]);
			for (const [key, value$1, valueSchema, valueDataset] of normalDatasets)
				if (valueDataset) {
					if (valueDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!valueDataset.typed) dataset.typed = false;
					dataset.value[key] = valueDataset.value;
				} else if (valueSchema.fallback !== void 0)
					dataset.value[key] = await /* @__PURE__ */ getFallback(valueSchema);
				else if (
					valueSchema.type !== "exact_optional" &&
					valueSchema.type !== "optional" &&
					valueSchema.type !== "nullish"
				) {
					_addIssue(this, "key", dataset, config$1, {
						input: void 0,
						expected: `"${key}"`,
						path: [
							{
								type: "object",
								origin: "key",
								input,
								key,
								value: value$1,
							},
						],
					});
					if (config$1.abortEarly) break;
				}
			if (!dataset.issues || !config$1.abortEarly)
				for (const [key, value$1, valueDataset] of restDatasets) {
					if (valueDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!valueDataset.typed) dataset.typed = false;
					dataset.value[key] = valueDataset.value;
				}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 5956 */
({
	async method(i, s) {
		let t = i.value;
		if (t && typeof t == "object") {
			((i.typed = !0), (i.value = {}));
			let [u, o] = await Promise.all([
				Promise.all(
					Object.entries(this.entries).map(async ([l, f]) => {
						let p = l in t;
						if (
							p ||
							((f.type === "exact_optional" || f.type === "optional" || f.type === "nullish") &&
								f.default !== void 0)
						) {
							let y = p ? t[l] : await b(f);
							return [l, y, f, await f["~run"]({ value: y }, s)];
						}
						return [l, t[l], f, null];
					}),
				),
				Promise.all(
					Object.entries(t)
						.filter(([l]) => I(t, l) && !Object.prototype.hasOwnProperty.call(this.entries, l))
						.map(async ([l, f]) => [l, f, await this.rest["~run"]({ value: f }, s)]),
				),
			]);
			for (let [l, f, p, y] of u)
				if (y) {
					if (y.issues) {
						let h = { type: "object", origin: "value", input: t, key: l, value: f };
						for (let v of y.issues)
							(v.path ? v.path.unshift(h) : (v.path = [h]), i.issues?.push(v));
						if ((i.issues || (i.issues = y.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					(y.typed || (i.typed = !1), (i.value[l] = y.value));
				} else if (p.fallback !== void 0) i.value[l] = await d(p);
				else if (
					p.type !== "exact_optional" &&
					p.type !== "optional" &&
					p.type !== "nullish" &&
					(c(this, "key", i, s, {
						input: void 0,
						expected: `"${l}"`,
						path: [{ type: "object", origin: "key", input: t, key: l, value: f }],
					}),
					s.abortEarly)
				)
					break;
			if (!i.issues || !s.abortEarly)
				for (let [l, f, p] of o) {
					if (p.issues) {
						let y = { type: "object", origin: "value", input: t, key: l, value: f };
						for (let h of p.issues)
							(h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
						if ((i.issues || (i.issues = p.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					(p.typed || (i.typed = !1), (i.value[l] = p.value));
				}
		} else c(this, "type", i, s);
		return i;
	},
});
/** @line 5956 */
({
	async method(e, t) {
		let n = e.value;
		if (n && "object" == typeof n) {
			((e.typed = !0), (e.value = {}));
			let [r, s] = await Promise.all([
				Promise.all(
					Object.entries(this.entries).map(async ([e, r]) => {
						let s = e in n;
						if (
							s ||
							(("exact_optional" === r.type || "optional" === r.type || "nullish" === r.type) &&
								void 0 !== r.default)
						) {
							let i = s ? n[e] : await n3(r);
							return [e, i, r, await r["~run"]({ value: i }, t)];
						}
						return [e, n[e], r, null];
					}),
				),
				Promise.all(
					Object.entries(n)
						.filter(([e]) => C(n, e) && !Object.prototype.hasOwnProperty.call(this.entries, e))
						.map(async ([e, n]) => [e, n, await this.rest["~run"]({ value: n }, t)]),
				),
			]);
			for (let [s, i, a, u] of r)
				if (u) {
					if (u.issues) {
						let r = { type: "object", origin: "value", input: n, key: s, value: i };
						for (let t of u.issues)
							(t.path ? t.path.unshift(r) : (t.path = [r]), e.issues?.push(t));
						if ((e.issues || (e.issues = u.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(u.typed || (e.typed = !1), (e.value[s] = u.value));
				} else if (void 0 !== a.fallback) e.value[s] = await nQ(a);
				else if (
					"exact_optional" !== a.type &&
					"optional" !== a.type &&
					"nullish" !== a.type &&
					(w(this, "key", e, t, {
						input: void 0,
						expected: `"${s}"`,
						path: [{ type: "object", origin: "key", input: n, key: s, value: i }],
					}),
					t.abortEarly)
				)
					break;
			if (!e.issues || !t.abortEarly)
				for (let [r, i, a] of s) {
					if (a.issues) {
						let s = { type: "object", origin: "value", input: n, key: r, value: i };
						for (let t of a.issues)
							(t.path ? t.path.unshift(s) : (t.path = [s]), e.issues?.push(t));
						if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(a.typed || (e.typed = !1), (e.value[r] = a.value));
				}
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 6052 */
(function optional(wrapped, default_) {
	return _standardSchema({
		kind: "schema",
		type: "optional",
		reference: optional,
		expects: `(${wrapped.expects} | undefined)`,
		async: false,
		wrapped,
		default: default_,
		"~run"(dataset, config$1) {
			if (dataset.value === void 0) {
				if (this.default !== void 0)
					dataset.value = /* @__PURE__ */ getDefault(this, dataset, config$1);
				if (dataset.value === void 0) {
					dataset.typed = true;
					return dataset;
				}
			}
			return this.wrapped["~run"](dataset, config$1);
		},
	});
});
/** @line 6052 */
(function ee(r, n) {
	return a({
		kind: "schema",
		type: "optional",
		reference: ee,
		expects: `(${r.expects} | undefined)`,
		async: !1,
		wrapped: r,
		default: n,
		"~run"(e, i) {
			return e.value === void 0 &&
				(this.default !== void 0 && (e.value = b(this, e, i)), e.value === void 0)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, i);
		},
	});
});
/** @line 6052 */
(function rL(e, t) {
	return D({
		kind: "schema",
		type: "optional",
		reference: rL,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return void 0 === e.value &&
				(void 0 !== this.default && (e.value = n3(this, e, t)), void 0 === e.value)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, t);
		},
	});
});
/** @line 6077 */
(function optionalAsync(wrapped, default_) {
	return _standardSchema({
		kind: "schema",
		type: "optional",
		reference: optionalAsync,
		expects: `(${wrapped.expects} | undefined)`,
		async: true,
		wrapped,
		default: default_,
		async "~run"(dataset, config$1) {
			if (dataset.value === void 0) {
				if (this.default !== void 0)
					dataset.value = await /* @__PURE__ */ getDefault(this, dataset, config$1);
				if (dataset.value === void 0) {
					dataset.typed = true;
					return dataset;
				}
			}
			return this.wrapped["~run"](dataset, config$1);
		},
	});
});
/** @line 6077 */
(function ne(r, n) {
	return a({
		kind: "schema",
		type: "optional",
		reference: ne,
		expects: `(${r.expects} | undefined)`,
		async: !0,
		wrapped: r,
		default: n,
		async "~run"(e, i) {
			return e.value === void 0 &&
				(this.default !== void 0 && (e.value = await b(this, e, i)), e.value === void 0)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, i);
		},
	});
});
/** @line 6077 */
(function rB(e, t) {
	return D({
		kind: "schema",
		type: "optional",
		reference: rB,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return void 0 === e.value &&
				(void 0 !== this.default && (e.value = await n3(this, e, t)), void 0 === e.value)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, t);
		},
	});
});
/** @line 6102 */
(function picklist(options, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "picklist",
		reference: picklist,
		expects: /* @__PURE__ */ _joinExpects(options.map(_stringify), "|"),
		async: false,
		options,
		message: message$1,
		"~run"(dataset, config$1) {
			if (this.options.includes(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6102 */
(function re(r, n) {
	return a({
		kind: "schema",
		type: "picklist",
		reference: re,
		expects: x(r.map(k), "|"),
		async: !1,
		options: r,
		message: n,
		"~run"(e, i) {
			return (this.options.includes(e.value) ? (e.typed = !0) : c(this, "type", e, i), e);
		},
	});
});
/** @line 6122 */
(function promise(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "promise",
		reference: promise,
		expects: "Promise",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.value instanceof Promise) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6122 */
(function fs(r) {
	return a({
		kind: "schema",
		type: "promise",
		reference: fs,
		expects: "Promise",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (n.value instanceof Promise ? (n.typed = !0) : c(this, "type", n, e), n);
		},
	});
});
/** @line 6141 */
(function record(key, value$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "record",
		reference: record,
		expects: "Object",
		async: false,
		key,
		value: value$1,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				for (const entryKey in input)
					if (/* @__PURE__ */ _isValidObjectKey(input, entryKey)) {
						const entryValue = input[entryKey];
						const keyDataset = this.key["~run"]({ value: entryKey }, config$1);
						if (keyDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "key",
								input,
								key: entryKey,
								value: entryValue,
							};
							for (const issue of keyDataset.issues) {
								issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = keyDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						const valueDataset = this.value["~run"]({ value: entryValue }, config$1);
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key: entryKey,
								value: entryValue,
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!keyDataset.typed || !valueDataset.typed) dataset.typed = false;
						if (keyDataset.typed) dataset.value[keyDataset.value] = valueDataset.value;
					}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6141 */
(function ps(r, n, e) {
	return a({
		kind: "schema",
		type: "record",
		reference: ps,
		expects: "Object",
		async: !1,
		key: r,
		value: n,
		message: e,
		"~run"(i, s) {
			let t = i.value;
			if (t && typeof t == "object") {
				((i.typed = !0), (i.value = {}));
				for (let u in t)
					if (I(t, u)) {
						let o = t[u],
							l = this.key["~run"]({ value: u }, s);
						if (l.issues) {
							let p = { type: "object", origin: "key", input: t, key: u, value: o };
							for (let y of l.issues) ((y.path = [p]), i.issues?.push(y));
							if ((i.issues || (i.issues = l.issues), s.abortEarly)) {
								i.typed = !1;
								break;
							}
						}
						let f = this.value["~run"]({ value: o }, s);
						if (f.issues) {
							let p = { type: "object", origin: "value", input: t, key: u, value: o };
							for (let y of f.issues)
								(y.path ? y.path.unshift(p) : (y.path = [p]), i.issues?.push(y));
							if ((i.issues || (i.issues = f.issues), s.abortEarly)) {
								i.typed = !1;
								break;
							}
						}
						((!l.typed || !f.typed) && (i.typed = !1), l.typed && (i.value[l.value] = f.value));
					}
			} else c(this, "type", i, s);
			return i;
		},
	});
});
/** @line 6141 */
(function rU(e, t, n) {
	return D({
		kind: "schema",
		type: "record",
		reference: rU,
		expects: "Object",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && "object" == typeof n) {
				for (let r in ((e.typed = !0), (e.value = {}), n))
					if (C(n, r)) {
						let s = n[r],
							i = this.key["~run"]({ value: r }, t);
						if (i.issues) {
							let a = { type: "object", origin: "key", input: n, key: r, value: s };
							for (let t of i.issues) ((t.path = [a]), e.issues?.push(t));
							if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						let a = this.value["~run"]({ value: s }, t);
						if (a.issues) {
							let i = { type: "object", origin: "value", input: n, key: r, value: s };
							for (let t of a.issues)
								(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
							if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						((i.typed && a.typed) || (e.typed = !1), i.typed && (e.value[i.value] = a.value));
					}
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 6151 */
({
	method(dataset, config$1) {
		const input = dataset.value;
		if (input && typeof input === "object") {
			dataset.typed = true;
			dataset.value = {};
			for (const entryKey in input)
				if (/* @__PURE__ */ _isValidObjectKey(input, entryKey)) {
					const entryValue = input[entryKey];
					const keyDataset = this.key["~run"]({ value: entryKey }, config$1);
					if (keyDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "key",
							input,
							key: entryKey,
							value: entryValue,
						};
						for (const issue of keyDataset.issues) {
							issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = keyDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					const valueDataset = this.value["~run"]({ value: entryValue }, config$1);
					if (valueDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "value",
							input,
							key: entryKey,
							value: entryValue,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!keyDataset.typed || !valueDataset.typed) dataset.typed = false;
					if (keyDataset.typed) dataset.value[keyDataset.value] = valueDataset.value;
				}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 6151 */
({
	method(i, s) {
		let t = i.value;
		if (t && typeof t == "object") {
			((i.typed = !0), (i.value = {}));
			for (let u in t)
				if (I(t, u)) {
					let o = t[u],
						l = this.key["~run"]({ value: u }, s);
					if (l.issues) {
						let p = { type: "object", origin: "key", input: t, key: u, value: o };
						for (let y of l.issues) ((y.path = [p]), i.issues?.push(y));
						if ((i.issues || (i.issues = l.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					let f = this.value["~run"]({ value: o }, s);
					if (f.issues) {
						let p = { type: "object", origin: "value", input: t, key: u, value: o };
						for (let y of f.issues)
							(y.path ? y.path.unshift(p) : (y.path = [p]), i.issues?.push(y));
						if ((i.issues || (i.issues = f.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					((!l.typed || !f.typed) && (i.typed = !1), l.typed && (i.value[l.value] = f.value));
				}
		} else c(this, "type", i, s);
		return i;
	},
});
/** @line 6151 */
({
	method(e, t) {
		let n = e.value;
		if (n && "object" == typeof n) {
			for (let r in ((e.typed = !0), (e.value = {}), n))
				if (C(n, r)) {
					let s = n[r],
						i = this.key["~run"]({ value: r }, t);
					if (i.issues) {
						let a = { type: "object", origin: "key", input: n, key: r, value: s };
						for (let t of i.issues) ((t.path = [a]), e.issues?.push(t));
						if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					let a = this.value["~run"]({ value: s }, t);
					if (a.issues) {
						let i = { type: "object", origin: "value", input: n, key: r, value: s };
						for (let t of a.issues)
							(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
						if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					((i.typed && a.typed) || (e.typed = !1), i.typed && (e.value[i.value] = a.value));
				}
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 6209 */
(function recordAsync(key, value$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "record",
		reference: recordAsync,
		expects: "Object",
		async: true,
		key,
		value: value$1,
		message: message$1,
		async "~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				const datasets = await Promise.all(
					Object.entries(input)
						.filter(([key$1]) => /* @__PURE__ */ _isValidObjectKey(input, key$1))
						.map(([entryKey, entryValue]) =>
							Promise.all([
								entryKey,
								entryValue,
								this.key["~run"]({ value: entryKey }, config$1),
								this.value["~run"]({ value: entryValue }, config$1),
							]),
						),
				);
				for (const [entryKey, entryValue, keyDataset, valueDataset] of datasets) {
					if (keyDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "key",
							input,
							key: entryKey,
							value: entryValue,
						};
						for (const issue of keyDataset.issues) {
							issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = keyDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (valueDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "value",
							input,
							key: entryKey,
							value: entryValue,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!keyDataset.typed || !valueDataset.typed) dataset.typed = false;
					if (keyDataset.typed) dataset.value[keyDataset.value] = valueDataset.value;
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6209 */
(function ys(r, n, e) {
	return a({
		kind: "schema",
		type: "record",
		reference: ys,
		expects: "Object",
		async: !0,
		key: r,
		value: n,
		message: e,
		async "~run"(i, s) {
			let t = i.value;
			if (t && typeof t == "object") {
				((i.typed = !0), (i.value = {}));
				let u = await Promise.all(
					Object.entries(t)
						.filter(([o]) => I(t, o))
						.map(([o, l]) =>
							Promise.all([
								o,
								l,
								this.key["~run"]({ value: o }, s),
								this.value["~run"]({ value: l }, s),
							]),
						),
				);
				for (let [o, l, f, p] of u) {
					if (f.issues) {
						let y = { type: "object", origin: "key", input: t, key: o, value: l };
						for (let h of f.issues) ((h.path = [y]), i.issues?.push(h));
						if ((i.issues || (i.issues = f.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					if (p.issues) {
						let y = { type: "object", origin: "value", input: t, key: o, value: l };
						for (let h of p.issues)
							(h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
						if ((i.issues || (i.issues = p.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					((!f.typed || !p.typed) && (i.typed = !1), f.typed && (i.value[f.value] = p.value));
				}
			} else c(this, "type", i, s);
			return i;
		},
	});
});
/** @line 6209 */
(function rK(e, t, n) {
	return D({
		kind: "schema",
		type: "record",
		reference: rK,
		expects: "Object",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && "object" == typeof n)
				for (let [r, s, i, a] of ((e.typed = !0),
				(e.value = {}),
				await Promise.all(
					Object.entries(n)
						.filter(([e]) => C(n, e))
						.map(([e, n]) =>
							Promise.all([
								e,
								n,
								this.key["~run"]({ value: e }, t),
								this.value["~run"]({ value: n }, t),
							]),
						),
				))) {
					if (i.issues) {
						let a = { type: "object", origin: "key", input: n, key: r, value: s };
						for (let t of i.issues) ((t.path = [a]), e.issues?.push(t));
						if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					if (a.issues) {
						let i = { type: "object", origin: "value", input: n, key: r, value: s };
						for (let t of a.issues)
							(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
						if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					((i.typed && a.typed) || (e.typed = !1), i.typed && (e.value[i.value] = a.value));
				}
			else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 6219 */
({
	async method(dataset, config$1) {
		const input = dataset.value;
		if (input && typeof input === "object") {
			dataset.typed = true;
			dataset.value = {};
			const datasets = await Promise.all(
				Object.entries(input)
					.filter(([key$1]) => /* @__PURE__ */ _isValidObjectKey(input, key$1))
					.map(([entryKey, entryValue]) =>
						Promise.all([
							entryKey,
							entryValue,
							this.key["~run"]({ value: entryKey }, config$1),
							this.value["~run"]({ value: entryValue }, config$1),
						]),
					),
			);
			for (const [entryKey, entryValue, keyDataset, valueDataset] of datasets) {
				if (keyDataset.issues) {
					const pathItem = {
						type: "object",
						origin: "key",
						input,
						key: entryKey,
						value: entryValue,
					};
					for (const issue of keyDataset.issues) {
						issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = keyDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (valueDataset.issues) {
					const pathItem = {
						type: "object",
						origin: "value",
						input,
						key: entryKey,
						value: entryValue,
					};
					for (const issue of valueDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = valueDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!keyDataset.typed || !valueDataset.typed) dataset.typed = false;
				if (keyDataset.typed) dataset.value[keyDataset.value] = valueDataset.value;
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 6219 */
({
	async method(i, s) {
		let t = i.value;
		if (t && typeof t == "object") {
			((i.typed = !0), (i.value = {}));
			let u = await Promise.all(
				Object.entries(t)
					.filter(([o]) => I(t, o))
					.map(([o, l]) =>
						Promise.all([
							o,
							l,
							this.key["~run"]({ value: o }, s),
							this.value["~run"]({ value: l }, s),
						]),
					),
			);
			for (let [o, l, f, p] of u) {
				if (f.issues) {
					let y = { type: "object", origin: "key", input: t, key: o, value: l };
					for (let h of f.issues) ((h.path = [y]), i.issues?.push(h));
					if ((i.issues || (i.issues = f.issues), s.abortEarly)) {
						i.typed = !1;
						break;
					}
				}
				if (p.issues) {
					let y = { type: "object", origin: "value", input: t, key: o, value: l };
					for (let h of p.issues) (h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
					if ((i.issues || (i.issues = p.issues), s.abortEarly)) {
						i.typed = !1;
						break;
					}
				}
				((!f.typed || !p.typed) && (i.typed = !1), f.typed && (i.value[f.value] = p.value));
			}
		} else c(this, "type", i, s);
		return i;
	},
});
/** @line 6219 */
({
	async method(e, t) {
		let n = e.value;
		if (n && "object" == typeof n)
			for (let [r, s, i, a] of ((e.typed = !0),
			(e.value = {}),
			await Promise.all(
				Object.entries(n)
					.filter(([e]) => C(n, e))
					.map(([e, n]) =>
						Promise.all([
							e,
							n,
							this.key["~run"]({ value: e }, t),
							this.value["~run"]({ value: n }, t),
						]),
					),
			))) {
				if (i.issues) {
					let a = { type: "object", origin: "key", input: n, key: r, value: s };
					for (let t of i.issues) ((t.path = [a]), e.issues?.push(t));
					if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				if (a.issues) {
					let i = { type: "object", origin: "value", input: n, key: r, value: s };
					for (let t of a.issues) (t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
					if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				((i.typed && a.typed) || (e.typed = !1), i.typed && (e.value[i.value] = a.value));
			}
		else w(this, "type", e, t);
		return e;
	},
});
/** @line 6280 */
(function set(value$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "set",
		reference: set,
		expects: "Set",
		async: false,
		value: value$1,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input instanceof Set) {
				dataset.typed = true;
				dataset.value = /* @__PURE__ */ new Set();
				for (const inputValue of input) {
					const valueDataset = this.value["~run"]({ value: inputValue }, config$1);
					if (valueDataset.issues) {
						const pathItem = {
							type: "set",
							origin: "value",
							input,
							key: null,
							value: inputValue,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!valueDataset.typed) dataset.typed = false;
					dataset.value.add(valueDataset.value);
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6280 */
(function as(r, n) {
	return a({
		kind: "schema",
		type: "set",
		reference: as,
		expects: "Set",
		async: !1,
		value: r,
		message: n,
		"~run"(e, i) {
			let s = e.value;
			if (s instanceof Set) {
				((e.typed = !0), (e.value = new Set()));
				for (let t of s) {
					let u = this.value["~run"]({ value: t }, i);
					if (u.issues) {
						let o = { type: "set", origin: "value", input: s, key: null, value: t };
						for (let l of u.issues)
							(l.path ? l.path.unshift(o) : (l.path = [o]), e.issues?.push(l));
						if ((e.issues || (e.issues = u.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(u.typed || (e.typed = !1), e.value.add(u.value));
				}
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 6280 */
(function rH(e, t) {
	return D({
		kind: "schema",
		type: "set",
		reference: rH,
		expects: "Set",
		async: !1,
		value: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n instanceof Set)
				for (let r of ((e.typed = !0), (e.value = new Set()), n)) {
					let s = this.value["~run"]({ value: r }, t);
					if (s.issues) {
						let i = { type: "set", origin: "value", input: n, key: null, value: r };
						for (let t of s.issues)
							(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
						if ((e.issues || (e.issues = s.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(s.typed || (e.typed = !1), e.value.add(s.value));
				}
			else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 6289 */
({
	method(dataset, config$1) {
		const input = dataset.value;
		if (input instanceof Set) {
			dataset.typed = true;
			dataset.value = /* @__PURE__ */ new Set();
			for (const inputValue of input) {
				const valueDataset = this.value["~run"]({ value: inputValue }, config$1);
				if (valueDataset.issues) {
					const pathItem = {
						type: "set",
						origin: "value",
						input,
						key: null,
						value: inputValue,
					};
					for (const issue of valueDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = valueDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!valueDataset.typed) dataset.typed = false;
				dataset.value.add(valueDataset.value);
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 6289 */
({
	method(e, i) {
		let s = e.value;
		if (s instanceof Set) {
			((e.typed = !0), (e.value = new Set()));
			for (let t of s) {
				let u = this.value["~run"]({ value: t }, i);
				if (u.issues) {
					let o = { type: "set", origin: "value", input: s, key: null, value: t };
					for (let l of u.issues) (l.path ? l.path.unshift(o) : (l.path = [o]), e.issues?.push(l));
					if ((e.issues || (e.issues = u.issues), i.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(u.typed || (e.typed = !1), e.value.add(u.value));
			}
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 6289 */
({
	method(e, t) {
		let n = e.value;
		if (n instanceof Set)
			for (let r of ((e.typed = !0), (e.value = new Set()), n)) {
				let s = this.value["~run"]({ value: r }, t);
				if (s.issues) {
					let i = { type: "set", origin: "value", input: n, key: null, value: r };
					for (let t of s.issues) (t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
					if ((e.issues || (e.issues = s.issues), t.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(s.typed || (e.typed = !1), e.value.add(s.value));
			}
		else w(this, "type", e, t);
		return e;
	},
});
/** @line 6327 */
(function setAsync(value$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "set",
		reference: setAsync,
		expects: "Set",
		async: true,
		value: value$1,
		message: message$1,
		async "~run"(dataset, config$1) {
			const input = dataset.value;
			if (input instanceof Set) {
				dataset.typed = true;
				dataset.value = /* @__PURE__ */ new Set();
				const valueDatasets = await Promise.all(
					[...input].map(async (inputValue) => [
						inputValue,
						await this.value["~run"]({ value: inputValue }, config$1),
					]),
				);
				for (const [inputValue, valueDataset] of valueDatasets) {
					if (valueDataset.issues) {
						const pathItem = {
							type: "set",
							origin: "value",
							input,
							key: null,
							value: inputValue,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!valueDataset.typed) dataset.typed = false;
					dataset.value.add(valueDataset.value);
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6327 */
(function hs(r, n) {
	return a({
		kind: "schema",
		type: "set",
		reference: hs,
		expects: "Set",
		async: !0,
		value: r,
		message: n,
		async "~run"(e, i) {
			let s = e.value;
			if (s instanceof Set) {
				((e.typed = !0), (e.value = new Set()));
				let t = await Promise.all(
					[...s].map(async (u) => [u, await this.value["~run"]({ value: u }, i)]),
				);
				for (let [u, o] of t) {
					if (o.issues) {
						let l = { type: "set", origin: "value", input: s, key: null, value: u };
						for (let f of o.issues)
							(f.path ? f.path.unshift(l) : (f.path = [l]), e.issues?.push(f));
						if ((e.issues || (e.issues = o.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(o.typed || (e.typed = !1), e.value.add(o.value));
				}
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 6327 */
(function rQ(e, t) {
	return D({
		kind: "schema",
		type: "set",
		reference: rQ,
		expects: "Set",
		async: !0,
		value: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (n instanceof Set)
				for (let [r, s] of ((e.typed = !0),
				(e.value = new Set()),
				await Promise.all(
					[...n].map(async (e) => [e, await this.value["~run"]({ value: e }, t)]),
				))) {
					if (s.issues) {
						let i = { type: "set", origin: "value", input: n, key: null, value: r };
						for (let t of s.issues)
							(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
						if ((e.issues || (e.issues = s.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(s.typed || (e.typed = !1), e.value.add(s.value));
				}
			else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 6336 */
({
	async method(dataset, config$1) {
		const input = dataset.value;
		if (input instanceof Set) {
			dataset.typed = true;
			dataset.value = /* @__PURE__ */ new Set();
			const valueDatasets = await Promise.all(
				[...input].map(async (inputValue) => [
					inputValue,
					await this.value["~run"]({ value: inputValue }, config$1),
				]),
			);
			for (const [inputValue, valueDataset] of valueDatasets) {
				if (valueDataset.issues) {
					const pathItem = {
						type: "set",
						origin: "value",
						input,
						key: null,
						value: inputValue,
					};
					for (const issue of valueDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = valueDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!valueDataset.typed) dataset.typed = false;
				dataset.value.add(valueDataset.value);
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 6336 */
({
	async method(e, i) {
		let s = e.value;
		if (s instanceof Set) {
			((e.typed = !0), (e.value = new Set()));
			let t = await Promise.all(
				[...s].map(async (u) => [u, await this.value["~run"]({ value: u }, i)]),
			);
			for (let [u, o] of t) {
				if (o.issues) {
					let l = { type: "set", origin: "value", input: s, key: null, value: u };
					for (let f of o.issues) (f.path ? f.path.unshift(l) : (f.path = [l]), e.issues?.push(f));
					if ((e.issues || (e.issues = o.issues), i.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(o.typed || (e.typed = !1), e.value.add(o.value));
			}
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 6336 */
({
	async method(e, t) {
		let n = e.value;
		if (n instanceof Set)
			for (let [r, s] of ((e.typed = !0),
			(e.value = new Set()),
			await Promise.all([...n].map(async (e) => [e, await this.value["~run"]({ value: e }, t)])))) {
				if (s.issues) {
					let i = { type: "set", origin: "value", input: n, key: null, value: r };
					for (let t of s.issues) (t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
					if ((e.issues || (e.issues = s.issues), t.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(s.typed || (e.typed = !1), e.value.add(s.value));
			}
		else w(this, "type", e, t);
		return e;
	},
});
/** @line 6374 */
(function strictObject(entries$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "strict_object",
		reference: strictObject,
		expects: "Object",
		async: false,
		entries: entries$1,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				for (const key in this.entries) {
					const valueSchema = this.entries[key];
					const isKeyPresent = key in input;
					if (
						isKeyPresent ||
						((valueSchema.type === "exact_optional" ||
							valueSchema.type === "optional" ||
							valueSchema.type === "nullish") &&
							valueSchema.default !== void 0)
					) {
						const value$1 = isKeyPresent ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
						const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: value$1,
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					} else if (valueSchema.fallback !== void 0)
						dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
					else if (
						valueSchema.type !== "exact_optional" &&
						valueSchema.type !== "optional" &&
						valueSchema.type !== "nullish"
					) {
						_addIssue(this, "key", dataset, config$1, {
							input: void 0,
							expected: `"${key}"`,
							path: [
								{
									type: "object",
									origin: "key",
									input,
									key,
									value: input[key],
								},
							],
						});
						if (config$1.abortEarly) break;
					}
				}
				if (!dataset.issues || !config$1.abortEarly) {
					for (const key in input)
						if (!Object.prototype.hasOwnProperty.call(this.entries, key)) {
							_addIssue(this, "key", dataset, config$1, {
								input: key,
								expected: "never",
								path: [
									{
										type: "object",
										origin: "key",
										input,
										key,
										value: input[key],
									},
								],
							});
							break;
						}
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6374 */
(function vs(r, n) {
	return a({
		kind: "schema",
		type: "strict_object",
		reference: vs,
		expects: "Object",
		async: !1,
		entries: r,
		message: n,
		"~run"(e, i) {
			let s = e.value;
			if (s && typeof s == "object") {
				((e.typed = !0), (e.value = {}));
				for (let t in this.entries) {
					let u = this.entries[t],
						o = t in s;
					if (
						o ||
						((u.type === "exact_optional" || u.type === "optional" || u.type === "nullish") &&
							u.default !== void 0)
					) {
						let l = o ? s[t] : b(u),
							f = u["~run"]({ value: l }, i);
						if (f.issues) {
							let p = { type: "object", origin: "value", input: s, key: t, value: l };
							for (let y of f.issues)
								(y.path ? y.path.unshift(p) : (y.path = [p]), e.issues?.push(y));
							if ((e.issues || (e.issues = f.issues), i.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(f.typed || (e.typed = !1), (e.value[t] = f.value));
					} else if (u.fallback !== void 0) e.value[t] = d(u);
					else if (
						u.type !== "exact_optional" &&
						u.type !== "optional" &&
						u.type !== "nullish" &&
						(c(this, "key", e, i, {
							input: void 0,
							expected: `"${t}"`,
							path: [{ type: "object", origin: "key", input: s, key: t, value: s[t] }],
						}),
						i.abortEarly)
					)
						break;
				}
				if (!e.issues || !i.abortEarly) {
					for (let t in s)
						if (!Object.prototype.hasOwnProperty.call(this.entries, t)) {
							c(this, "key", e, i, {
								input: t,
								expected: "never",
								path: [{ type: "object", origin: "key", input: s, key: t, value: s[t] }],
							});
							break;
						}
				}
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 6374 */
(function rY(e, t) {
	return D({
		kind: "schema",
		type: "strict_object",
		reference: rY,
		expects: "Object",
		async: !1,
		entries: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n && "object" == typeof n) {
				for (let r in ((e.typed = !0), (e.value = {}), this.entries)) {
					let s = this.entries[r],
						i = r in n;
					if (
						i ||
						(("exact_optional" === s.type || "optional" === s.type || "nullish" === s.type) &&
							void 0 !== s.default)
					) {
						let a = i ? n[r] : n3(s),
							u = s["~run"]({ value: a }, t);
						if (u.issues) {
							let s = { type: "object", origin: "value", input: n, key: r, value: a };
							for (let t of u.issues)
								(t.path ? t.path.unshift(s) : (t.path = [s]), e.issues?.push(t));
							if ((e.issues || (e.issues = u.issues), t.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(u.typed || (e.typed = !1), (e.value[r] = u.value));
					} else if (void 0 !== s.fallback) e.value[r] = nQ(s);
					else if (
						"exact_optional" !== s.type &&
						"optional" !== s.type &&
						"nullish" !== s.type &&
						(w(this, "key", e, t, {
							input: void 0,
							expected: `"${r}"`,
							path: [{ type: "object", origin: "key", input: n, key: r, value: n[r] }],
						}),
						t.abortEarly)
					)
						break;
				}
				if (!e.issues || !t.abortEarly) {
					for (let r in n)
						if (!Object.prototype.hasOwnProperty.call(this.entries, r)) {
							w(this, "key", e, t, {
								input: r,
								expected: "never",
								path: [{ type: "object", origin: "key", input: n, key: r, value: n[r] }],
							});
							break;
						}
				}
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 6383 */
({
	method(dataset, config$1) {
		const input = dataset.value;
		if (input && typeof input === "object") {
			dataset.typed = true;
			dataset.value = {};
			for (const key in this.entries) {
				const valueSchema = this.entries[key];
				const isKeyPresent = key in input;
				if (
					isKeyPresent ||
					((valueSchema.type === "exact_optional" ||
						valueSchema.type === "optional" ||
						valueSchema.type === "nullish") &&
						valueSchema.default !== void 0)
				) {
					const value$1 = isKeyPresent ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
					const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
					if (valueDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!valueDataset.typed) dataset.typed = false;
					dataset.value[key] = valueDataset.value;
				} else if (valueSchema.fallback !== void 0)
					dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
				else if (
					valueSchema.type !== "exact_optional" &&
					valueSchema.type !== "optional" &&
					valueSchema.type !== "nullish"
				) {
					_addIssue(this, "key", dataset, config$1, {
						input: void 0,
						expected: `"${key}"`,
						path: [
							{
								type: "object",
								origin: "key",
								input,
								key,
								value: input[key],
							},
						],
					});
					if (config$1.abortEarly) break;
				}
			}
			if (!dataset.issues || !config$1.abortEarly) {
				for (const key in input)
					if (!Object.prototype.hasOwnProperty.call(this.entries, key)) {
						_addIssue(this, "key", dataset, config$1, {
							input: key,
							expected: "never",
							path: [
								{
									type: "object",
									origin: "key",
									input,
									key,
									value: input[key],
								},
							],
						});
						break;
					}
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 6383 */
({
	method(e, i) {
		let s = e.value;
		if (s && typeof s == "object") {
			((e.typed = !0), (e.value = {}));
			for (let t in this.entries) {
				let u = this.entries[t],
					o = t in s;
				if (
					o ||
					((u.type === "exact_optional" || u.type === "optional" || u.type === "nullish") &&
						u.default !== void 0)
				) {
					let l = o ? s[t] : b(u),
						f = u["~run"]({ value: l }, i);
					if (f.issues) {
						let p = { type: "object", origin: "value", input: s, key: t, value: l };
						for (let y of f.issues)
							(y.path ? y.path.unshift(p) : (y.path = [p]), e.issues?.push(y));
						if ((e.issues || (e.issues = f.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(f.typed || (e.typed = !1), (e.value[t] = f.value));
				} else if (u.fallback !== void 0) e.value[t] = d(u);
				else if (
					u.type !== "exact_optional" &&
					u.type !== "optional" &&
					u.type !== "nullish" &&
					(c(this, "key", e, i, {
						input: void 0,
						expected: `"${t}"`,
						path: [{ type: "object", origin: "key", input: s, key: t, value: s[t] }],
					}),
					i.abortEarly)
				)
					break;
			}
			if (!e.issues || !i.abortEarly) {
				for (let t in s)
					if (!Object.prototype.hasOwnProperty.call(this.entries, t)) {
						c(this, "key", e, i, {
							input: t,
							expected: "never",
							path: [{ type: "object", origin: "key", input: s, key: t, value: s[t] }],
						});
						break;
					}
			}
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 6383 */
({
	method(e, t) {
		let n = e.value;
		if (n && "object" == typeof n) {
			for (let r in ((e.typed = !0), (e.value = {}), this.entries)) {
				let s = this.entries[r],
					i = r in n;
				if (
					i ||
					(("exact_optional" === s.type || "optional" === s.type || "nullish" === s.type) &&
						void 0 !== s.default)
				) {
					let a = i ? n[r] : n3(s),
						u = s["~run"]({ value: a }, t);
					if (u.issues) {
						let s = { type: "object", origin: "value", input: n, key: r, value: a };
						for (let t of u.issues)
							(t.path ? t.path.unshift(s) : (t.path = [s]), e.issues?.push(t));
						if ((e.issues || (e.issues = u.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(u.typed || (e.typed = !1), (e.value[r] = u.value));
				} else if (void 0 !== s.fallback) e.value[r] = nQ(s);
				else if (
					"exact_optional" !== s.type &&
					"optional" !== s.type &&
					"nullish" !== s.type &&
					(w(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{ type: "object", origin: "key", input: n, key: r, value: n[r] }],
					}),
					t.abortEarly)
				)
					break;
			}
			if (!e.issues || !t.abortEarly) {
				for (let r in n)
					if (!Object.prototype.hasOwnProperty.call(this.entries, r)) {
						w(this, "key", e, t, {
							input: r,
							expected: "never",
							path: [{ type: "object", origin: "key", input: n, key: r, value: n[r] }],
						});
						break;
					}
			}
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 6456 */
(function strictObjectAsync(entries$1, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "strict_object",
		reference: strictObjectAsync,
		expects: "Object",
		async: true,
		entries: entries$1,
		message: message$1,
		async "~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				const valueDatasets = await Promise.all(
					Object.entries(this.entries).map(async ([key, valueSchema]) => {
						const isKeyPresent = key in input;
						if (
							isKeyPresent ||
							((valueSchema.type === "exact_optional" ||
								valueSchema.type === "optional" ||
								valueSchema.type === "nullish") &&
								valueSchema.default !== void 0)
						) {
							const value$1 = isKeyPresent
								? input[key]
								: await /* @__PURE__ */ getDefault(valueSchema);
							return [
								key,
								value$1,
								valueSchema,
								await valueSchema["~run"]({ value: value$1 }, config$1),
							];
						}
						return [key, input[key], valueSchema, null];
					}),
				);
				for (const [key, value$1, valueSchema, valueDataset] of valueDatasets)
					if (valueDataset) {
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: value$1,
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					} else if (valueSchema.fallback !== void 0)
						dataset.value[key] = await /* @__PURE__ */ getFallback(valueSchema);
					else if (
						valueSchema.type !== "exact_optional" &&
						valueSchema.type !== "optional" &&
						valueSchema.type !== "nullish"
					) {
						_addIssue(this, "key", dataset, config$1, {
							input: void 0,
							expected: `"${key}"`,
							path: [
								{
									type: "object",
									origin: "key",
									input,
									key,
									value: value$1,
								},
							],
						});
						if (config$1.abortEarly) break;
					}
				if (!dataset.issues || !config$1.abortEarly) {
					for (const key in input)
						if (!Object.prototype.hasOwnProperty.call(this.entries, key)) {
							_addIssue(this, "key", dataset, config$1, {
								input: key,
								expected: "never",
								path: [
									{
										type: "object",
										origin: "key",
										input,
										key,
										value: input[key],
									},
								],
							});
							break;
						}
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6456 */
(function ms(r, n) {
	return a({
		kind: "schema",
		type: "strict_object",
		reference: ms,
		expects: "Object",
		async: !0,
		entries: r,
		message: n,
		async "~run"(e, i) {
			let s = e.value;
			if (s && typeof s == "object") {
				((e.typed = !0), (e.value = {}));
				let t = await Promise.all(
					Object.entries(this.entries).map(async ([u, o]) => {
						let l = u in s;
						if (
							l ||
							((o.type === "exact_optional" || o.type === "optional" || o.type === "nullish") &&
								o.default !== void 0)
						) {
							let f = l ? s[u] : await b(o);
							return [u, f, o, await o["~run"]({ value: f }, i)];
						}
						return [u, s[u], o, null];
					}),
				);
				for (let [u, o, l, f] of t)
					if (f) {
						if (f.issues) {
							let p = { type: "object", origin: "value", input: s, key: u, value: o };
							for (let y of f.issues)
								(y.path ? y.path.unshift(p) : (y.path = [p]), e.issues?.push(y));
							if ((e.issues || (e.issues = f.issues), i.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(f.typed || (e.typed = !1), (e.value[u] = f.value));
					} else if (l.fallback !== void 0) e.value[u] = await d(l);
					else if (
						l.type !== "exact_optional" &&
						l.type !== "optional" &&
						l.type !== "nullish" &&
						(c(this, "key", e, i, {
							input: void 0,
							expected: `"${u}"`,
							path: [{ type: "object", origin: "key", input: s, key: u, value: o }],
						}),
						i.abortEarly)
					)
						break;
				if (!e.issues || !i.abortEarly) {
					for (let u in s)
						if (!Object.prototype.hasOwnProperty.call(this.entries, u)) {
							c(this, "key", e, i, {
								input: u,
								expected: "never",
								path: [{ type: "object", origin: "key", input: s, key: u, value: s[u] }],
							});
							break;
						}
				}
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 6456 */
(function r1(e, t) {
	return D({
		kind: "schema",
		type: "strict_object",
		reference: r1,
		expects: "Object",
		async: !0,
		entries: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (n && "object" == typeof n) {
				for (let [r, s, i, a] of ((e.typed = !0),
				(e.value = {}),
				await Promise.all(
					Object.entries(this.entries).map(async ([e, r]) => {
						let s = e in n;
						if (
							s ||
							(("exact_optional" === r.type || "optional" === r.type || "nullish" === r.type) &&
								void 0 !== r.default)
						) {
							let i = s ? n[e] : await n3(r);
							return [e, i, r, await r["~run"]({ value: i }, t)];
						}
						return [e, n[e], r, null];
					}),
				)))
					if (a) {
						if (a.issues) {
							let i = { type: "object", origin: "value", input: n, key: r, value: s };
							for (let t of a.issues)
								(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
							if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
								e.typed = !1;
								break;
							}
						}
						(a.typed || (e.typed = !1), (e.value[r] = a.value));
					} else if (void 0 !== i.fallback) e.value[r] = await nQ(i);
					else if (
						"exact_optional" !== i.type &&
						"optional" !== i.type &&
						"nullish" !== i.type &&
						(w(this, "key", e, t, {
							input: void 0,
							expected: `"${r}"`,
							path: [{ type: "object", origin: "key", input: n, key: r, value: s }],
						}),
						t.abortEarly)
					)
						break;
				if (!e.issues || !t.abortEarly) {
					for (let r in n)
						if (!Object.prototype.hasOwnProperty.call(this.entries, r)) {
							w(this, "key", e, t, {
								input: r,
								expected: "never",
								path: [{ type: "object", origin: "key", input: n, key: r, value: n[r] }],
							});
							break;
						}
				}
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 6465 */
({
	async method(dataset, config$1) {
		const input = dataset.value;
		if (input && typeof input === "object") {
			dataset.typed = true;
			dataset.value = {};
			const valueDatasets = await Promise.all(
				Object.entries(this.entries).map(async ([key, valueSchema]) => {
					const isKeyPresent = key in input;
					if (
						isKeyPresent ||
						((valueSchema.type === "exact_optional" ||
							valueSchema.type === "optional" ||
							valueSchema.type === "nullish") &&
							valueSchema.default !== void 0)
					) {
						const value$1 = isKeyPresent
							? input[key]
							: await /* @__PURE__ */ getDefault(valueSchema);
						return [
							key,
							value$1,
							valueSchema,
							await valueSchema["~run"]({ value: value$1 }, config$1),
						];
					}
					return [key, input[key], valueSchema, null];
				}),
			);
			for (const [key, value$1, valueSchema, valueDataset] of valueDatasets)
				if (valueDataset) {
					if (valueDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!valueDataset.typed) dataset.typed = false;
					dataset.value[key] = valueDataset.value;
				} else if (valueSchema.fallback !== void 0)
					dataset.value[key] = await /* @__PURE__ */ getFallback(valueSchema);
				else if (
					valueSchema.type !== "exact_optional" &&
					valueSchema.type !== "optional" &&
					valueSchema.type !== "nullish"
				) {
					_addIssue(this, "key", dataset, config$1, {
						input: void 0,
						expected: `"${key}"`,
						path: [
							{
								type: "object",
								origin: "key",
								input,
								key,
								value: value$1,
							},
						],
					});
					if (config$1.abortEarly) break;
				}
			if (!dataset.issues || !config$1.abortEarly) {
				for (const key in input)
					if (!Object.prototype.hasOwnProperty.call(this.entries, key)) {
						_addIssue(this, "key", dataset, config$1, {
							input: key,
							expected: "never",
							path: [
								{
									type: "object",
									origin: "key",
									input,
									key,
									value: input[key],
								},
							],
						});
						break;
					}
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 6465 */
({
	async method(e, i) {
		let s = e.value;
		if (s && typeof s == "object") {
			((e.typed = !0), (e.value = {}));
			let t = await Promise.all(
				Object.entries(this.entries).map(async ([u, o]) => {
					let l = u in s;
					if (
						l ||
						((o.type === "exact_optional" || o.type === "optional" || o.type === "nullish") &&
							o.default !== void 0)
					) {
						let f = l ? s[u] : await b(o);
						return [u, f, o, await o["~run"]({ value: f }, i)];
					}
					return [u, s[u], o, null];
				}),
			);
			for (let [u, o, l, f] of t)
				if (f) {
					if (f.issues) {
						let p = { type: "object", origin: "value", input: s, key: u, value: o };
						for (let y of f.issues)
							(y.path ? y.path.unshift(p) : (y.path = [p]), e.issues?.push(y));
						if ((e.issues || (e.issues = f.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(f.typed || (e.typed = !1), (e.value[u] = f.value));
				} else if (l.fallback !== void 0) e.value[u] = await d(l);
				else if (
					l.type !== "exact_optional" &&
					l.type !== "optional" &&
					l.type !== "nullish" &&
					(c(this, "key", e, i, {
						input: void 0,
						expected: `"${u}"`,
						path: [{ type: "object", origin: "key", input: s, key: u, value: o }],
					}),
					i.abortEarly)
				)
					break;
			if (!e.issues || !i.abortEarly) {
				for (let u in s)
					if (!Object.prototype.hasOwnProperty.call(this.entries, u)) {
						c(this, "key", e, i, {
							input: u,
							expected: "never",
							path: [{ type: "object", origin: "key", input: s, key: u, value: s[u] }],
						});
						break;
					}
			}
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 6465 */
({
	async method(e, t) {
		let n = e.value;
		if (n && "object" == typeof n) {
			for (let [r, s, i, a] of ((e.typed = !0),
			(e.value = {}),
			await Promise.all(
				Object.entries(this.entries).map(async ([e, r]) => {
					let s = e in n;
					if (
						s ||
						(("exact_optional" === r.type || "optional" === r.type || "nullish" === r.type) &&
							void 0 !== r.default)
					) {
						let i = s ? n[e] : await n3(r);
						return [e, i, r, await r["~run"]({ value: i }, t)];
					}
					return [e, n[e], r, null];
				}),
			)))
				if (a) {
					if (a.issues) {
						let i = { type: "object", origin: "value", input: n, key: r, value: s };
						for (let t of a.issues)
							(t.path ? t.path.unshift(i) : (t.path = [i]), e.issues?.push(t));
						if ((e.issues || (e.issues = a.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(a.typed || (e.typed = !1), (e.value[r] = a.value));
				} else if (void 0 !== i.fallback) e.value[r] = await nQ(i);
				else if (
					"exact_optional" !== i.type &&
					"optional" !== i.type &&
					"nullish" !== i.type &&
					(w(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{ type: "object", origin: "key", input: n, key: r, value: s }],
					}),
					t.abortEarly)
				)
					break;
			if (!e.issues || !t.abortEarly) {
				for (let r in n)
					if (!Object.prototype.hasOwnProperty.call(this.entries, r)) {
						w(this, "key", e, t, {
							input: r,
							expected: "never",
							path: [{ type: "object", origin: "key", input: n, key: r, value: n[r] }],
						});
						break;
					}
			}
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 6550 */
(function strictTuple(items, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "strict_tuple",
		reference: strictTuple,
		expects: "Array",
		async: false,
		items,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				for (let key = 0; key < this.items.length; key++) {
					const value$1 = input[key];
					const itemDataset = this.items[key]["~run"]({ value: value$1 }, config$1);
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
				if (!(dataset.issues && config$1.abortEarly) && this.items.length < input.length)
					_addIssue(this, "type", dataset, config$1, {
						input: input[this.items.length],
						expected: "never",
						path: [
							{
								type: "array",
								origin: "value",
								input,
								key: this.items.length,
								value: input[this.items.length],
							},
						],
					});
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6550 */
(function ks(r, n) {
	return a({
		kind: "schema",
		type: "strict_tuple",
		reference: ks,
		expects: "Array",
		async: !1,
		items: r,
		message: n,
		"~run"(e, i) {
			let s = e.value;
			if (Array.isArray(s)) {
				((e.typed = !0), (e.value = []));
				for (let t = 0; t < this.items.length; t++) {
					let u = s[t],
						o = this.items[t]["~run"]({ value: u }, i);
					if (o.issues) {
						let l = { type: "array", origin: "value", input: s, key: t, value: u };
						for (let f of o.issues)
							(f.path ? f.path.unshift(l) : (f.path = [l]), e.issues?.push(f));
						if ((e.issues || (e.issues = o.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(o.typed || (e.typed = !1), e.value.push(o.value));
				}
				!(e.issues && i.abortEarly) &&
					this.items.length < s.length &&
					c(this, "type", e, i, {
						input: s[this.items.length],
						expected: "never",
						path: [
							{
								type: "array",
								origin: "value",
								input: s,
								key: this.items.length,
								value: s[this.items.length],
							},
						],
					});
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 6559 */
({
	method(dataset, config$1) {
		const input = dataset.value;
		if (Array.isArray(input)) {
			dataset.typed = true;
			dataset.value = [];
			for (let key = 0; key < this.items.length; key++) {
				const value$1 = input[key];
				const itemDataset = this.items[key]["~run"]({ value: value$1 }, config$1);
				if (itemDataset.issues) {
					const pathItem = {
						type: "array",
						origin: "value",
						input,
						key,
						value: value$1,
					};
					for (const issue of itemDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = itemDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!itemDataset.typed) dataset.typed = false;
				dataset.value.push(itemDataset.value);
			}
			if (!(dataset.issues && config$1.abortEarly) && this.items.length < input.length)
				_addIssue(this, "type", dataset, config$1, {
					input: input[this.items.length],
					expected: "never",
					path: [
						{
							type: "array",
							origin: "value",
							input,
							key: this.items.length,
							value: input[this.items.length],
						},
					],
				});
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 6559 */
({
	method(e, i) {
		let s = e.value;
		if (Array.isArray(s)) {
			((e.typed = !0), (e.value = []));
			for (let t = 0; t < this.items.length; t++) {
				let u = s[t],
					o = this.items[t]["~run"]({ value: u }, i);
				if (o.issues) {
					let l = { type: "array", origin: "value", input: s, key: t, value: u };
					for (let f of o.issues) (f.path ? f.path.unshift(l) : (f.path = [l]), e.issues?.push(f));
					if ((e.issues || (e.issues = o.issues), i.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(o.typed || (e.typed = !1), e.value.push(o.value));
			}
			!(e.issues && i.abortEarly) &&
				this.items.length < s.length &&
				c(this, "type", e, i, {
					input: s[this.items.length],
					expected: "never",
					path: [
						{
							type: "array",
							origin: "value",
							input: s,
							key: this.items.length,
							value: s[this.items.length],
						},
					],
				});
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 6609 */
(function strictTupleAsync(items, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "strict_tuple",
		reference: strictTupleAsync,
		expects: "Array",
		async: true,
		items,
		message: message$1,
		async "~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				const itemDatasets = await Promise.all(
					this.items.map(async (item, key) => {
						const value$1 = input[key];
						return [key, value$1, await item["~run"]({ value: value$1 }, config$1)];
					}),
				);
				for (const [key, value$1, itemDataset] of itemDatasets) {
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
				if (!(dataset.issues && config$1.abortEarly) && this.items.length < input.length)
					_addIssue(this, "type", dataset, config$1, {
						input: input[this.items.length],
						expected: "never",
						path: [
							{
								type: "array",
								origin: "value",
								input,
								key: this.items.length,
								value: input[this.items.length],
							},
						],
					});
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6609 */
(function bs(r, n) {
	return a({
		kind: "schema",
		type: "strict_tuple",
		reference: bs,
		expects: "Array",
		async: !0,
		items: r,
		message: n,
		async "~run"(e, i) {
			let s = e.value;
			if (Array.isArray(s)) {
				((e.typed = !0), (e.value = []));
				let t = await Promise.all(
					this.items.map(async (u, o) => {
						let l = s[o];
						return [o, l, await u["~run"]({ value: l }, i)];
					}),
				);
				for (let [u, o, l] of t) {
					if (l.issues) {
						let f = { type: "array", origin: "value", input: s, key: u, value: o };
						for (let p of l.issues)
							(p.path ? p.path.unshift(f) : (p.path = [f]), e.issues?.push(p));
						if ((e.issues || (e.issues = l.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(l.typed || (e.typed = !1), e.value.push(l.value));
				}
				!(e.issues && i.abortEarly) &&
					this.items.length < s.length &&
					c(this, "type", e, i, {
						input: s[this.items.length],
						expected: "never",
						path: [
							{
								type: "array",
								origin: "value",
								input: s,
								key: this.items.length,
								value: s[this.items.length],
							},
						],
					});
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 6609 */
(function r2(e, t) {
	return D({
		kind: "schema",
		type: "strict_tuple",
		reference: r2,
		expects: "Array",
		async: !0,
		items: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				for (let [r, s, i] of ((e.typed = !0),
				(e.value = []),
				await Promise.all(
					this.items.map(async (e, r) => {
						let s = n[r];
						return [r, s, await e["~run"]({ value: s }, t)];
					}),
				))) {
					if (i.issues) {
						let a = { type: "array", origin: "value", input: n, key: r, value: s };
						for (let t of i.issues)
							(t.path ? t.path.unshift(a) : (t.path = [a]), e.issues?.push(t));
						if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(i.typed || (e.typed = !1), e.value.push(i.value));
				}
				!(e.issues && t.abortEarly) &&
					this.items.length < n.length &&
					w(this, "type", e, t, {
						input: n[this.items.length],
						expected: "never",
						path: [
							{
								type: "array",
								origin: "value",
								input: n,
								key: this.items.length,
								value: n[this.items.length],
							},
						],
					});
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 6618 */
({
	async method(dataset, config$1) {
		const input = dataset.value;
		if (Array.isArray(input)) {
			dataset.typed = true;
			dataset.value = [];
			const itemDatasets = await Promise.all(
				this.items.map(async (item, key) => {
					const value$1 = input[key];
					return [key, value$1, await item["~run"]({ value: value$1 }, config$1)];
				}),
			);
			for (const [key, value$1, itemDataset] of itemDatasets) {
				if (itemDataset.issues) {
					const pathItem = {
						type: "array",
						origin: "value",
						input,
						key,
						value: value$1,
					};
					for (const issue of itemDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = itemDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!itemDataset.typed) dataset.typed = false;
				dataset.value.push(itemDataset.value);
			}
			if (!(dataset.issues && config$1.abortEarly) && this.items.length < input.length)
				_addIssue(this, "type", dataset, config$1, {
					input: input[this.items.length],
					expected: "never",
					path: [
						{
							type: "array",
							origin: "value",
							input,
							key: this.items.length,
							value: input[this.items.length],
						},
					],
				});
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 6618 */
({
	async method(e, i) {
		let s = e.value;
		if (Array.isArray(s)) {
			((e.typed = !0), (e.value = []));
			let t = await Promise.all(
				this.items.map(async (u, o) => {
					let l = s[o];
					return [o, l, await u["~run"]({ value: l }, i)];
				}),
			);
			for (let [u, o, l] of t) {
				if (l.issues) {
					let f = { type: "array", origin: "value", input: s, key: u, value: o };
					for (let p of l.issues) (p.path ? p.path.unshift(f) : (p.path = [f]), e.issues?.push(p));
					if ((e.issues || (e.issues = l.issues), i.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(l.typed || (e.typed = !1), e.value.push(l.value));
			}
			!(e.issues && i.abortEarly) &&
				this.items.length < s.length &&
				c(this, "type", e, i, {
					input: s[this.items.length],
					expected: "never",
					path: [
						{
							type: "array",
							origin: "value",
							input: s,
							key: this.items.length,
							value: s[this.items.length],
						},
					],
				});
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 6618 */
({
	async method(e, t) {
		let n = e.value;
		if (Array.isArray(n)) {
			for (let [r, s, i] of ((e.typed = !0),
			(e.value = []),
			await Promise.all(
				this.items.map(async (e, r) => {
					let s = n[r];
					return [r, s, await e["~run"]({ value: s }, t)];
				}),
			))) {
				if (i.issues) {
					let a = { type: "array", origin: "value", input: n, key: r, value: s };
					for (let t of i.issues) (t.path ? t.path.unshift(a) : (t.path = [a]), e.issues?.push(t));
					if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(i.typed || (e.typed = !1), e.value.push(i.value));
			}
			!(e.issues && t.abortEarly) &&
				this.items.length < n.length &&
				w(this, "type", e, t, {
					input: n[this.items.length],
					expected: "never",
					path: [
						{
							type: "array",
							origin: "value",
							input: n,
							key: this.items.length,
							value: n[this.items.length],
						},
					],
				});
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 6674 */
(function string(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "string",
		reference: string,
		expects: "string",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (typeof dataset.value === "string") dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6674 */
(function gs(r) {
	return a({
		kind: "schema",
		type: "string",
		reference: gs,
		expects: "string",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (typeof n.value == "string" ? (n.typed = !0) : c(this, "type", n, e), n);
		},
	});
});
/** @line 6674 */
(function r4(e) {
	return D({
		kind: "schema",
		type: "string",
		reference: r4,
		expects: "string",
		async: !1,
		message: e,
		"~run"(e, t) {
			return ("string" == typeof e.value ? (e.typed = !0) : w(this, "type", e, t), e);
		},
	});
});
/** @line 6693 */
(function symbol(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "symbol",
		reference: symbol,
		expects: "symbol",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (typeof dataset.value === "symbol") dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6693 */
(function xs(r) {
	return a({
		kind: "schema",
		type: "symbol",
		reference: xs,
		expects: "symbol",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (typeof n.value == "symbol" ? (n.typed = !0) : c(this, "type", n, e), n);
		},
	});
});
/** @line 6693 */
(function r3(e) {
	return D({
		kind: "schema",
		type: "symbol",
		reference: r3,
		expects: "symbol",
		async: !1,
		message: e,
		"~run"(e, t) {
			return ("symbol" == typeof e.value ? (e.typed = !0) : w(this, "type", e, t), e);
		},
	});
});
/** @line 6712 */
(function tuple(items, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "tuple",
		reference: tuple,
		expects: "Array",
		async: false,
		items,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				for (let key = 0; key < this.items.length; key++) {
					const value$1 = input[key];
					const itemDataset = this.items[key]["~run"]({ value: value$1 }, config$1);
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6712 */
(function ds(r, n) {
	return a({
		kind: "schema",
		type: "tuple",
		reference: ds,
		expects: "Array",
		async: !1,
		items: r,
		message: n,
		"~run"(e, i) {
			let s = e.value;
			if (Array.isArray(s)) {
				((e.typed = !0), (e.value = []));
				for (let t = 0; t < this.items.length; t++) {
					let u = s[t],
						o = this.items[t]["~run"]({ value: u }, i);
					if (o.issues) {
						let l = { type: "array", origin: "value", input: s, key: t, value: u };
						for (let f of o.issues)
							(f.path ? f.path.unshift(l) : (f.path = [l]), e.issues?.push(f));
						if ((e.issues || (e.issues = o.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(o.typed || (e.typed = !1), e.value.push(o.value));
				}
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 6721 */
({
	method(dataset, config$1) {
		const input = dataset.value;
		if (Array.isArray(input)) {
			dataset.typed = true;
			dataset.value = [];
			for (let key = 0; key < this.items.length; key++) {
				const value$1 = input[key];
				const itemDataset = this.items[key]["~run"]({ value: value$1 }, config$1);
				if (itemDataset.issues) {
					const pathItem = {
						type: "array",
						origin: "value",
						input,
						key,
						value: value$1,
					};
					for (const issue of itemDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = itemDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!itemDataset.typed) dataset.typed = false;
				dataset.value.push(itemDataset.value);
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 6721 */
({
	method(e, i) {
		let s = e.value;
		if (Array.isArray(s)) {
			((e.typed = !0), (e.value = []));
			for (let t = 0; t < this.items.length; t++) {
				let u = s[t],
					o = this.items[t]["~run"]({ value: u }, i);
				if (o.issues) {
					let l = { type: "array", origin: "value", input: s, key: t, value: u };
					for (let f of o.issues) (f.path ? f.path.unshift(l) : (f.path = [l]), e.issues?.push(f));
					if ((e.issues || (e.issues = o.issues), i.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(o.typed || (e.typed = !1), e.value.push(o.value));
			}
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 6760 */
(function tupleAsync(items, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "tuple",
		reference: tupleAsync,
		expects: "Array",
		async: true,
		items,
		message: message$1,
		async "~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				const itemDatasets = await Promise.all(
					this.items.map(async (item, key) => {
						const value$1 = input[key];
						return [key, value$1, await item["~run"]({ value: value$1 }, config$1)];
					}),
				);
				for (const [key, value$1, itemDataset] of itemDatasets) {
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6760 */
(function Es(r, n) {
	return a({
		kind: "schema",
		type: "tuple",
		reference: Es,
		expects: "Array",
		async: !0,
		items: r,
		message: n,
		async "~run"(e, i) {
			let s = e.value;
			if (Array.isArray(s)) {
				((e.typed = !0), (e.value = []));
				let t = await Promise.all(
					this.items.map(async (u, o) => {
						let l = s[o];
						return [o, l, await u["~run"]({ value: l }, i)];
					}),
				);
				for (let [u, o, l] of t) {
					if (l.issues) {
						let f = { type: "array", origin: "value", input: s, key: u, value: o };
						for (let p of l.issues)
							(p.path ? p.path.unshift(f) : (p.path = [f]), e.issues?.push(p));
						if ((e.issues || (e.issues = l.issues), i.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(l.typed || (e.typed = !1), e.value.push(l.value));
				}
			} else c(this, "type", e, i);
			return e;
		},
	});
});
/** @line 6760 */
(function r6(e, t) {
	return D({
		kind: "schema",
		type: "tuple",
		reference: r6,
		expects: "Array",
		async: !0,
		items: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n))
				for (let [r, s, i] of ((e.typed = !0),
				(e.value = []),
				await Promise.all(
					this.items.map(async (e, r) => {
						let s = n[r];
						return [r, s, await e["~run"]({ value: s }, t)];
					}),
				))) {
					if (i.issues) {
						let a = { type: "array", origin: "value", input: n, key: r, value: s };
						for (let t of i.issues)
							(t.path ? t.path.unshift(a) : (t.path = [a]), e.issues?.push(t));
						if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
							e.typed = !1;
							break;
						}
					}
					(i.typed || (e.typed = !1), e.value.push(i.value));
				}
			else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 6769 */
({
	async method(dataset, config$1) {
		const input = dataset.value;
		if (Array.isArray(input)) {
			dataset.typed = true;
			dataset.value = [];
			const itemDatasets = await Promise.all(
				this.items.map(async (item, key) => {
					const value$1 = input[key];
					return [key, value$1, await item["~run"]({ value: value$1 }, config$1)];
				}),
			);
			for (const [key, value$1, itemDataset] of itemDatasets) {
				if (itemDataset.issues) {
					const pathItem = {
						type: "array",
						origin: "value",
						input,
						key,
						value: value$1,
					};
					for (const issue of itemDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = itemDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!itemDataset.typed) dataset.typed = false;
				dataset.value.push(itemDataset.value);
			}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 6769 */
({
	async method(e, i) {
		let s = e.value;
		if (Array.isArray(s)) {
			((e.typed = !0), (e.value = []));
			let t = await Promise.all(
				this.items.map(async (u, o) => {
					let l = s[o];
					return [o, l, await u["~run"]({ value: l }, i)];
				}),
			);
			for (let [u, o, l] of t) {
				if (l.issues) {
					let f = { type: "array", origin: "value", input: s, key: u, value: o };
					for (let p of l.issues) (p.path ? p.path.unshift(f) : (p.path = [f]), e.issues?.push(p));
					if ((e.issues || (e.issues = l.issues), i.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(l.typed || (e.typed = !1), e.value.push(l.value));
			}
		} else c(this, "type", e, i);
		return e;
	},
});
/** @line 6769 */
({
	async method(e, t) {
		let n = e.value;
		if (Array.isArray(n))
			for (let [r, s, i] of ((e.typed = !0),
			(e.value = []),
			await Promise.all(
				this.items.map(async (e, r) => {
					let s = n[r];
					return [r, s, await e["~run"]({ value: s }, t)];
				}),
			))) {
				if (i.issues) {
					let a = { type: "array", origin: "value", input: n, key: r, value: s };
					for (let t of i.issues) (t.path ? t.path.unshift(a) : (t.path = [a]), e.issues?.push(t));
					if ((e.issues || (e.issues = i.issues), t.abortEarly)) {
						e.typed = !1;
						break;
					}
				}
				(i.typed || (e.typed = !1), e.value.push(i.value));
			}
		else w(this, "type", e, t);
		return e;
	},
});
/** @line 6814 */
(function tupleWithRest(items, rest, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "tuple_with_rest",
		reference: tupleWithRest,
		expects: "Array",
		async: false,
		items,
		rest,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				for (let key = 0; key < this.items.length; key++) {
					const value$1 = input[key];
					const itemDataset = this.items[key]["~run"]({ value: value$1 }, config$1);
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
				if (!dataset.issues || !config$1.abortEarly)
					for (let key = this.items.length; key < input.length; key++) {
						const value$1 = input[key];
						const itemDataset = this.rest["~run"]({ value: value$1 }, config$1);
						if (itemDataset.issues) {
							const pathItem = {
								type: "array",
								origin: "value",
								input,
								key,
								value: value$1,
							};
							for (const issue of itemDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = itemDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!itemDataset.typed) dataset.typed = false;
						dataset.value.push(itemDataset.value);
					}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6814 */
(function As(r, n, e) {
	return a({
		kind: "schema",
		type: "tuple_with_rest",
		reference: As,
		expects: "Array",
		async: !1,
		items: r,
		rest: n,
		message: e,
		"~run"(i, s) {
			let t = i.value;
			if (Array.isArray(t)) {
				((i.typed = !0), (i.value = []));
				for (let u = 0; u < this.items.length; u++) {
					let o = t[u],
						l = this.items[u]["~run"]({ value: o }, s);
					if (l.issues) {
						let f = { type: "array", origin: "value", input: t, key: u, value: o };
						for (let p of l.issues)
							(p.path ? p.path.unshift(f) : (p.path = [f]), i.issues?.push(p));
						if ((i.issues || (i.issues = l.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					(l.typed || (i.typed = !1), i.value.push(l.value));
				}
				if (!i.issues || !s.abortEarly)
					for (let u = this.items.length; u < t.length; u++) {
						let o = t[u],
							l = this.rest["~run"]({ value: o }, s);
						if (l.issues) {
							let f = { type: "array", origin: "value", input: t, key: u, value: o };
							for (let p of l.issues)
								(p.path ? p.path.unshift(f) : (p.path = [f]), i.issues?.push(p));
							if ((i.issues || (i.issues = l.issues), s.abortEarly)) {
								i.typed = !1;
								break;
							}
						}
						(l.typed || (i.typed = !1), i.value.push(l.value));
					}
			} else c(this, "type", i, s);
			return i;
		},
	});
});
/** @line 6824 */
({
	method(dataset, config$1) {
		const input = dataset.value;
		if (Array.isArray(input)) {
			dataset.typed = true;
			dataset.value = [];
			for (let key = 0; key < this.items.length; key++) {
				const value$1 = input[key];
				const itemDataset = this.items[key]["~run"]({ value: value$1 }, config$1);
				if (itemDataset.issues) {
					const pathItem = {
						type: "array",
						origin: "value",
						input,
						key,
						value: value$1,
					};
					for (const issue of itemDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = itemDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!itemDataset.typed) dataset.typed = false;
				dataset.value.push(itemDataset.value);
			}
			if (!dataset.issues || !config$1.abortEarly)
				for (let key = this.items.length; key < input.length; key++) {
					const value$1 = input[key];
					const itemDataset = this.rest["~run"]({ value: value$1 }, config$1);
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 6824 */
({
	method(i, s) {
		let t = i.value;
		if (Array.isArray(t)) {
			((i.typed = !0), (i.value = []));
			for (let u = 0; u < this.items.length; u++) {
				let o = t[u],
					l = this.items[u]["~run"]({ value: o }, s);
				if (l.issues) {
					let f = { type: "array", origin: "value", input: t, key: u, value: o };
					for (let p of l.issues) (p.path ? p.path.unshift(f) : (p.path = [f]), i.issues?.push(p));
					if ((i.issues || (i.issues = l.issues), s.abortEarly)) {
						i.typed = !1;
						break;
					}
				}
				(l.typed || (i.typed = !1), i.value.push(l.value));
			}
			if (!i.issues || !s.abortEarly)
				for (let u = this.items.length; u < t.length; u++) {
					let o = t[u],
						l = this.rest["~run"]({ value: o }, s);
					if (l.issues) {
						let f = { type: "array", origin: "value", input: t, key: u, value: o };
						for (let p of l.issues)
							(p.path ? p.path.unshift(f) : (p.path = [f]), i.issues?.push(p));
						if ((i.issues || (i.issues = l.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					(l.typed || (i.typed = !1), i.value.push(l.value));
				}
		} else c(this, "type", i, s);
		return i;
	},
});
/** @line 6888 */
(function tupleWithRestAsync(items, rest, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "tuple_with_rest",
		reference: tupleWithRestAsync,
		expects: "Array",
		async: true,
		items,
		rest,
		message: message$1,
		async "~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				const [normalDatasets, restDatasets] = await Promise.all([
					Promise.all(
						this.items.map(async (item, key) => {
							const value$1 = input[key];
							return [key, value$1, await item["~run"]({ value: value$1 }, config$1)];
						}),
					),
					Promise.all(
						input.slice(this.items.length).map(async (value$1, key) => {
							return [
								key + this.items.length,
								value$1,
								await this.rest["~run"]({ value: value$1 }, config$1),
							];
						}),
					),
				]);
				for (const [key, value$1, itemDataset] of normalDatasets) {
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
				if (!dataset.issues || !config$1.abortEarly)
					for (const [key, value$1, itemDataset] of restDatasets) {
						if (itemDataset.issues) {
							const pathItem = {
								type: "array",
								origin: "value",
								input,
								key,
								value: value$1,
							};
							for (const issue of itemDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = itemDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!itemDataset.typed) dataset.typed = false;
						dataset.value.push(itemDataset.value);
					}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6888 */
(function _s(r, n, e) {
	return a({
		kind: "schema",
		type: "tuple_with_rest",
		reference: _s,
		expects: "Array",
		async: !0,
		items: r,
		rest: n,
		message: e,
		async "~run"(i, s) {
			let t = i.value;
			if (Array.isArray(t)) {
				((i.typed = !0), (i.value = []));
				let [u, o] = await Promise.all([
					Promise.all(
						this.items.map(async (l, f) => {
							let p = t[f];
							return [f, p, await l["~run"]({ value: p }, s)];
						}),
					),
					Promise.all(
						t
							.slice(this.items.length)
							.map(async (l, f) => [
								f + this.items.length,
								l,
								await this.rest["~run"]({ value: l }, s),
							]),
					),
				]);
				for (let [l, f, p] of u) {
					if (p.issues) {
						let y = { type: "array", origin: "value", input: t, key: l, value: f };
						for (let h of p.issues)
							(h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
						if ((i.issues || (i.issues = p.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					(p.typed || (i.typed = !1), i.value.push(p.value));
				}
				if (!i.issues || !s.abortEarly)
					for (let [l, f, p] of o) {
						if (p.issues) {
							let y = { type: "array", origin: "value", input: t, key: l, value: f };
							for (let h of p.issues)
								(h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
							if ((i.issues || (i.issues = p.issues), s.abortEarly)) {
								i.typed = !1;
								break;
							}
						}
						(p.typed || (i.typed = !1), i.value.push(p.value));
					}
			} else c(this, "type", i, s);
			return i;
		},
	});
});
/** @line 6898 */
({
	async method(dataset, config$1) {
		const input = dataset.value;
		if (Array.isArray(input)) {
			dataset.typed = true;
			dataset.value = [];
			const [normalDatasets, restDatasets] = await Promise.all([
				Promise.all(
					this.items.map(async (item, key) => {
						const value$1 = input[key];
						return [key, value$1, await item["~run"]({ value: value$1 }, config$1)];
					}),
				),
				Promise.all(
					input.slice(this.items.length).map(async (value$1, key) => {
						return [
							key + this.items.length,
							value$1,
							await this.rest["~run"]({ value: value$1 }, config$1),
						];
					}),
				),
			]);
			for (const [key, value$1, itemDataset] of normalDatasets) {
				if (itemDataset.issues) {
					const pathItem = {
						type: "array",
						origin: "value",
						input,
						key,
						value: value$1,
					};
					for (const issue of itemDataset.issues) {
						if (issue.path) issue.path.unshift(pathItem);
						else issue.path = [pathItem];
						dataset.issues?.push(issue);
					}
					if (!dataset.issues) dataset.issues = itemDataset.issues;
					if (config$1.abortEarly) {
						dataset.typed = false;
						break;
					}
				}
				if (!itemDataset.typed) dataset.typed = false;
				dataset.value.push(itemDataset.value);
			}
			if (!dataset.issues || !config$1.abortEarly)
				for (const [key, value$1, itemDataset] of restDatasets) {
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1,
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 6898 */
({
	async method(i, s) {
		let t = i.value;
		if (Array.isArray(t)) {
			((i.typed = !0), (i.value = []));
			let [u, o] = await Promise.all([
				Promise.all(
					this.items.map(async (l, f) => {
						let p = t[f];
						return [f, p, await l["~run"]({ value: p }, s)];
					}),
				),
				Promise.all(
					t
						.slice(this.items.length)
						.map(async (l, f) => [
							f + this.items.length,
							l,
							await this.rest["~run"]({ value: l }, s),
						]),
				),
			]);
			for (let [l, f, p] of u) {
				if (p.issues) {
					let y = { type: "array", origin: "value", input: t, key: l, value: f };
					for (let h of p.issues) (h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
					if ((i.issues || (i.issues = p.issues), s.abortEarly)) {
						i.typed = !1;
						break;
					}
				}
				(p.typed || (i.typed = !1), i.value.push(p.value));
			}
			if (!i.issues || !s.abortEarly)
				for (let [l, f, p] of o) {
					if (p.issues) {
						let y = { type: "array", origin: "value", input: t, key: l, value: f };
						for (let h of p.issues)
							(h.path ? h.path.unshift(y) : (h.path = [y]), i.issues?.push(h));
						if ((i.issues || (i.issues = p.issues), s.abortEarly)) {
							i.typed = !1;
							break;
						}
					}
					(p.typed || (i.typed = !1), i.value.push(p.value));
				}
		} else c(this, "type", i, s);
		return i;
	},
});
/** @line 6972 */
(function undefined_(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "undefined",
		reference: undefined_,
		expects: "undefined",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.value === void 0) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 6972 */
(function ws(r) {
	return a({
		kind: "schema",
		type: "undefined",
		reference: ws,
		expects: "undefined",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (n.value === void 0 ? (n.typed = !0) : c(this, "type", n, e), n);
		},
	});
});
/** @line 6972 */
(function r7(e) {
	return D({
		kind: "schema",
		type: "undefined",
		reference: r7,
		expects: "undefined",
		async: !1,
		message: e,
		"~run"(e, t) {
			return (void 0 === e.value ? (e.typed = !0) : w(this, "type", e, t), e);
		},
	});
});
/** @line 6991 */
(function undefinedable(wrapped, default_) {
	return _standardSchema({
		kind: "schema",
		type: "undefinedable",
		reference: undefinedable,
		expects: `(${wrapped.expects} | undefined)`,
		async: false,
		wrapped,
		default: default_,
		"~run"(dataset, config$1) {
			if (dataset.value === void 0) {
				if (this.default !== void 0)
					dataset.value = /* @__PURE__ */ getDefault(this, dataset, config$1);
				if (dataset.value === void 0) {
					dataset.typed = true;
					return dataset;
				}
			}
			return this.wrapped["~run"](dataset, config$1);
		},
	});
});
/** @line 6991 */
(function Ds(r, n) {
	return a({
		kind: "schema",
		type: "undefinedable",
		reference: Ds,
		expects: `(${r.expects} | undefined)`,
		async: !1,
		wrapped: r,
		default: n,
		"~run"(e, i) {
			return e.value === void 0 &&
				(this.default !== void 0 && (e.value = b(this, e, i)), e.value === void 0)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, i);
		},
	});
});
/** @line 6991 */
(function se(e, t) {
	return D({
		kind: "schema",
		type: "undefinedable",
		reference: se,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return void 0 === e.value &&
				(void 0 !== this.default && (e.value = n3(this, e, t)), void 0 === e.value)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, t);
		},
	});
});
/** @line 7016 */
(function undefinedableAsync(wrapped, default_) {
	return _standardSchema({
		kind: "schema",
		type: "undefinedable",
		reference: undefinedableAsync,
		expects: `(${wrapped.expects} | undefined)`,
		async: true,
		wrapped,
		default: default_,
		async "~run"(dataset, config$1) {
			if (dataset.value === void 0) {
				if (this.default !== void 0)
					dataset.value = await /* @__PURE__ */ getDefault(this, dataset, config$1);
				if (dataset.value === void 0) {
					dataset.typed = true;
					return dataset;
				}
			}
			return this.wrapped["~run"](dataset, config$1);
		},
	});
});
/** @line 7016 */
(function Is(r, n) {
	return a({
		kind: "schema",
		type: "undefinedable",
		reference: Is,
		expects: `(${r.expects} | undefined)`,
		async: !0,
		wrapped: r,
		default: n,
		async "~run"(e, i) {
			return e.value === void 0 &&
				(this.default !== void 0 && (e.value = await b(this, e, i)), e.value === void 0)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, i);
		},
	});
});
/** @line 7016 */
(function st(e, t) {
	return D({
		kind: "schema",
		type: "undefinedable",
		reference: st,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return void 0 === e.value &&
				(void 0 !== this.default && (e.value = await n3(this, e, t)), void 0 === e.value)
				? ((e.typed = !0), e)
				: this.wrapped["~run"](e, t);
		},
	});
});
/** @line 7050 */
(function _subIssues(datasets) {
	let issues;
	if (datasets)
		for (const dataset of datasets)
			if (issues) for (const issue of dataset.issues) issues.push(issue);
			else issues = dataset.issues;
	return issues;
});
/** @line 7060 */
(function union(options, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "union",
		reference: union,
		expects: /* @__PURE__ */ _joinExpects(
			options.map((option) => option.expects),
			"|",
		),
		async: false,
		options,
		message: message$1,
		"~run"(dataset, config$1) {
			let validDataset;
			let typedDatasets;
			let untypedDatasets;
			for (const schema of this.options) {
				const optionDataset = schema["~run"]({ value: dataset.value }, config$1);
				if (optionDataset.typed)
					if (optionDataset.issues)
						if (typedDatasets) typedDatasets.push(optionDataset);
						else typedDatasets = [optionDataset];
					else {
						validDataset = optionDataset;
						break;
					}
				else if (untypedDatasets) untypedDatasets.push(optionDataset);
				else untypedDatasets = [optionDataset];
			}
			if (validDataset) return validDataset;
			if (typedDatasets) {
				if (typedDatasets.length === 1) return typedDatasets[0];
				_addIssue(this, "type", dataset, config$1, {
					issues: /* @__PURE__ */ _subIssues(typedDatasets),
				});
				dataset.typed = true;
			} else if (untypedDatasets?.length === 1) return untypedDatasets[0];
			else
				_addIssue(this, "type", dataset, config$1, {
					issues: /* @__PURE__ */ _subIssues(untypedDatasets),
				});
			return dataset;
		},
	});
});
/** @line 7060 */
(function js(r, n) {
	return a({
		kind: "schema",
		type: "union",
		reference: js,
		expects: x(
			r.map((e) => e.expects),
			"|",
		),
		async: !1,
		options: r,
		message: n,
		"~run"(e, i) {
			let s, t, u;
			for (let o of this.options) {
				let l = o["~run"]({ value: e.value }, i);
				if (l.typed)
					if (l.issues) t ? t.push(l) : (t = [l]);
					else {
						s = l;
						break;
					}
				else u ? u.push(l) : (u = [l]);
			}
			if (s) return s;
			if (t) {
				if (t.length === 1) return t[0];
				(c(this, "type", e, i, { issues: T(t) }), (e.typed = !0));
			} else {
				if (u?.length === 1) return u[0];
				c(this, "type", e, i, { issues: T(u) });
			}
			return e;
		},
	});
});
/** @line 7060 */
(function sr(e, t) {
	return D({
		kind: "schema",
		type: "union",
		reference: sr,
		expects: z(
			e.map((e) => e.expects),
			"|",
		),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			let n, r, s;
			for (let i of this.options) {
				let a = i["~run"]({ value: e.value }, t);
				if (a.typed)
					if (a.issues) r ? r.push(a) : (r = [a]);
					else {
						n = a;
						break;
					}
				else s ? s.push(a) : (s = [a]);
			}
			if (n) return n;
			if (r) {
				if (1 === r.length) return r[0];
				(w(this, "type", e, t, { issues: sn(r) }), (e.typed = !0));
			} else {
				if (s?.length === 1) return s[0];
				w(this, "type", e, t, { issues: sn(s) });
			}
			return e;
		},
	});
});
/** @line 7069 */
({
	method(dataset, config$1) {
		let validDataset;
		let typedDatasets;
		let untypedDatasets;
		for (const schema of this.options) {
			const optionDataset = schema["~run"]({ value: dataset.value }, config$1);
			if (optionDataset.typed)
				if (optionDataset.issues)
					if (typedDatasets) typedDatasets.push(optionDataset);
					else typedDatasets = [optionDataset];
				else {
					validDataset = optionDataset;
					break;
				}
			else if (untypedDatasets) untypedDatasets.push(optionDataset);
			else untypedDatasets = [optionDataset];
		}
		if (validDataset) return validDataset;
		if (typedDatasets) {
			if (typedDatasets.length === 1) return typedDatasets[0];
			_addIssue(this, "type", dataset, config$1, {
				issues: /* @__PURE__ */ _subIssues(typedDatasets),
			});
			dataset.typed = true;
		} else if (untypedDatasets?.length === 1) return untypedDatasets[0];
		else
			_addIssue(this, "type", dataset, config$1, {
				issues: /* @__PURE__ */ _subIssues(untypedDatasets),
			});
		return dataset;
	},
});
/** @line 7069 */
({
	method(e, i) {
		let s, t, u;
		for (let o of this.options) {
			let l = o["~run"]({ value: e.value }, i);
			if (l.typed)
				if (l.issues) t ? t.push(l) : (t = [l]);
				else {
					s = l;
					break;
				}
			else u ? u.push(l) : (u = [l]);
		}
		if (s) return s;
		if (t) {
			if (t.length === 1) return t[0];
			(c(this, "type", e, i, { issues: T(t) }), (e.typed = !0));
		} else {
			if (u?.length === 1) return u[0];
			c(this, "type", e, i, { issues: T(u) });
		}
		return e;
	},
});
/** @line 7069 */
({
	method(e, t) {
		let n, r, s;
		for (let i of this.options) {
			let a = i["~run"]({ value: e.value }, t);
			if (a.typed)
				if (a.issues) r ? r.push(a) : (r = [a]);
				else {
					n = a;
					break;
				}
			else s ? s.push(a) : (s = [a]);
		}
		if (n) return n;
		if (r) {
			if (1 === r.length) return r[0];
			(w(this, "type", e, t, { issues: sn(r) }), (e.typed = !0));
		} else {
			if (s?.length === 1) return s[0];
			w(this, "type", e, t, { issues: sn(s) });
		}
		return e;
	},
});
/** @line 7099 */
(function unionAsync(options, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "union",
		reference: unionAsync,
		expects: /* @__PURE__ */ _joinExpects(
			options.map((option) => option.expects),
			"|",
		),
		async: true,
		options,
		message: message$1,
		async "~run"(dataset, config$1) {
			let validDataset;
			let typedDatasets;
			let untypedDatasets;
			for (const schema of this.options) {
				const optionDataset = await schema["~run"]({ value: dataset.value }, config$1);
				if (optionDataset.typed)
					if (optionDataset.issues)
						if (typedDatasets) typedDatasets.push(optionDataset);
						else typedDatasets = [optionDataset];
					else {
						validDataset = optionDataset;
						break;
					}
				else if (untypedDatasets) untypedDatasets.push(optionDataset);
				else untypedDatasets = [optionDataset];
			}
			if (validDataset) return validDataset;
			if (typedDatasets) {
				if (typedDatasets.length === 1) return typedDatasets[0];
				_addIssue(this, "type", dataset, config$1, {
					issues: /* @__PURE__ */ _subIssues(typedDatasets),
				});
				dataset.typed = true;
			} else if (untypedDatasets?.length === 1) return untypedDatasets[0];
			else
				_addIssue(this, "type", dataset, config$1, {
					issues: /* @__PURE__ */ _subIssues(untypedDatasets),
				});
			return dataset;
		},
	});
});
/** @line 7099 */
(function Os(r, n) {
	return a({
		kind: "schema",
		type: "union",
		reference: Os,
		expects: x(
			r.map((e) => e.expects),
			"|",
		),
		async: !0,
		options: r,
		message: n,
		async "~run"(e, i) {
			let s, t, u;
			for (let o of this.options) {
				let l = await o["~run"]({ value: e.value }, i);
				if (l.typed)
					if (l.issues) t ? t.push(l) : (t = [l]);
					else {
						s = l;
						break;
					}
				else u ? u.push(l) : (u = [l]);
			}
			if (s) return s;
			if (t) {
				if (t.length === 1) return t[0];
				(c(this, "type", e, i, { issues: T(t) }), (e.typed = !0));
			} else {
				if (u?.length === 1) return u[0];
				c(this, "type", e, i, { issues: T(u) });
			}
			return e;
		},
	});
});
/** @line 7099 */
(function ss(e, t) {
	return D({
		kind: "schema",
		type: "union",
		reference: ss,
		expects: z(
			e.map((e) => e.expects),
			"|",
		),
		async: !0,
		options: e,
		message: t,
		async "~run"(e, t) {
			let n, r, s;
			for (let i of this.options) {
				let a = await i["~run"]({ value: e.value }, t);
				if (a.typed)
					if (a.issues) r ? r.push(a) : (r = [a]);
					else {
						n = a;
						break;
					}
				else s ? s.push(a) : (s = [a]);
			}
			if (n) return n;
			if (r) {
				if (1 === r.length) return r[0];
				(w(this, "type", e, t, { issues: sn(r) }), (e.typed = !0));
			} else {
				if (s?.length === 1) return s[0];
				w(this, "type", e, t, { issues: sn(s) });
			}
			return e;
		},
	});
});
/** @line 7108 */
({
	async method(dataset, config$1) {
		let validDataset;
		let typedDatasets;
		let untypedDatasets;
		for (const schema of this.options) {
			const optionDataset = await schema["~run"]({ value: dataset.value }, config$1);
			if (optionDataset.typed)
				if (optionDataset.issues)
					if (typedDatasets) typedDatasets.push(optionDataset);
					else typedDatasets = [optionDataset];
				else {
					validDataset = optionDataset;
					break;
				}
			else if (untypedDatasets) untypedDatasets.push(optionDataset);
			else untypedDatasets = [optionDataset];
		}
		if (validDataset) return validDataset;
		if (typedDatasets) {
			if (typedDatasets.length === 1) return typedDatasets[0];
			_addIssue(this, "type", dataset, config$1, {
				issues: /* @__PURE__ */ _subIssues(typedDatasets),
			});
			dataset.typed = true;
		} else if (untypedDatasets?.length === 1) return untypedDatasets[0];
		else
			_addIssue(this, "type", dataset, config$1, {
				issues: /* @__PURE__ */ _subIssues(untypedDatasets),
			});
		return dataset;
	},
});
/** @line 7108 */
({
	async method(e, i) {
		let s, t, u;
		for (let o of this.options) {
			let l = await o["~run"]({ value: e.value }, i);
			if (l.typed)
				if (l.issues) t ? t.push(l) : (t = [l]);
				else {
					s = l;
					break;
				}
			else u ? u.push(l) : (u = [l]);
		}
		if (s) return s;
		if (t) {
			if (t.length === 1) return t[0];
			(c(this, "type", e, i, { issues: T(t) }), (e.typed = !0));
		} else {
			if (u?.length === 1) return u[0];
			c(this, "type", e, i, { issues: T(u) });
		}
		return e;
	},
});
/** @line 7108 */
({
	async method(e, t) {
		let n, r, s;
		for (let i of this.options) {
			let a = await i["~run"]({ value: e.value }, t);
			if (a.typed)
				if (a.issues) r ? r.push(a) : (r = [a]);
				else {
					n = a;
					break;
				}
			else s ? s.push(a) : (s = [a]);
		}
		if (n) return n;
		if (r) {
			if (1 === r.length) return r[0];
			(w(this, "type", e, t, { issues: sn(r) }), (e.typed = !0));
		} else {
			if (s?.length === 1) return s[0];
			w(this, "type", e, t, { issues: sn(s) });
		}
		return e;
	},
});
/** @line 7143 */
(function unknown() {
	return _standardSchema({
		kind: "schema",
		type: "unknown",
		reference: unknown,
		expects: "unknown",
		async: false,
		"~run"(dataset) {
			dataset.typed = true;
			return dataset;
		},
	});
});
/** @line 7143 */
(function Fs() {
	return a({
		kind: "schema",
		type: "unknown",
		reference: Fs,
		expects: "unknown",
		async: !1,
		"~run"(r) {
			return ((r.typed = !0), r);
		},
	});
});
/** @line 7143 */
(function si() {
	return D({
		kind: "schema",
		type: "unknown",
		reference: si,
		expects: "unknown",
		async: !1,
		"~run": (e) => ((e.typed = !0), e),
	});
});
/** @line 7160 */
(function variant(key, options, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "variant",
		reference: variant,
		expects: "Object",
		async: false,
		key,
		options,
		message: message$1,
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				let outputDataset;
				let maxDiscriminatorPriority = 0;
				let invalidDiscriminatorKey = this.key;
				let expectedDiscriminators = [];
				const parseOptions = (variant$1, allKeys) => {
					for (const schema of variant$1.options) {
						if (schema.type === "variant") parseOptions(schema, new Set(allKeys).add(schema.key));
						else {
							let keysAreValid = true;
							let currentPriority = 0;
							for (const currentKey of allKeys) {
								const discriminatorSchema = schema.entries[currentKey];
								if (
									currentKey in input
										? discriminatorSchema["~run"](
												{
													typed: false,
													value: input[currentKey],
												},
												ABORT_EARLY_CONFIG,
											).issues
										: discriminatorSchema.type !== "exact_optional" &&
											discriminatorSchema.type !== "optional" &&
											discriminatorSchema.type !== "nullish"
								) {
									keysAreValid = false;
									if (
										invalidDiscriminatorKey !== currentKey &&
										(maxDiscriminatorPriority < currentPriority ||
											(maxDiscriminatorPriority === currentPriority &&
												currentKey in input &&
												!(invalidDiscriminatorKey in input)))
									) {
										maxDiscriminatorPriority = currentPriority;
										invalidDiscriminatorKey = currentKey;
										expectedDiscriminators = [];
									}
									if (invalidDiscriminatorKey === currentKey)
										expectedDiscriminators.push(schema.entries[currentKey].expects);
									break;
								}
								currentPriority++;
							}
							if (keysAreValid) {
								const optionDataset = schema["~run"]({ value: input }, config$1);
								if (!outputDataset || (!outputDataset.typed && optionDataset.typed))
									outputDataset = optionDataset;
							}
						}
						if (outputDataset && !outputDataset.issues) break;
					}
				};
				parseOptions(this, /* @__PURE__ */ new Set([this.key]));
				if (outputDataset) return outputDataset;
				_addIssue(this, "type", dataset, config$1, {
					input: input[invalidDiscriminatorKey],
					expected: /* @__PURE__ */ _joinExpects(expectedDiscriminators, "|"),
					path: [
						{
							type: "object",
							origin: "value",
							input,
							key: invalidDiscriminatorKey,
							value: input[invalidDiscriminatorKey],
						},
					],
				});
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 7160 */
(function Ps(r, n, e) {
	return a({
		kind: "schema",
		type: "variant",
		reference: Ps,
		expects: "Object",
		async: !1,
		key: r,
		options: n,
		message: e,
		"~run"(i, s) {
			let t = i.value;
			if (t && typeof t == "object") {
				let u,
					o = 0,
					l = this.key,
					f = [],
					p = (y, h) => {
						for (let v of y.options) {
							if (v.type === "variant") p(v, new Set(h).add(v.key));
							else {
								let E = !0,
									g = 0;
								for (let m of h) {
									let A = v.entries[m];
									if (
										m in t
											? A["~run"]({ typed: !1, value: t[m] }, L).issues
											: A.type !== "exact_optional" && A.type !== "optional" && A.type !== "nullish"
									) {
										((E = !1),
											l !== m &&
												(o < g || (o === g && m in t && !(l in t))) &&
												((o = g), (l = m), (f = [])),
											l === m && f.push(v.entries[m].expects));
										break;
									}
									g++;
								}
								if (E) {
									let m = v["~run"]({ value: t }, s);
									(!u || (!u.typed && m.typed)) && (u = m);
								}
							}
							if (u && !u.issues) break;
						}
					};
				if ((p(this, new Set([this.key])), u)) return u;
				c(this, "type", i, s, {
					input: t[l],
					expected: x(f, "|"),
					path: [{ type: "object", origin: "value", input: t, key: l, value: t[l] }],
				});
			} else c(this, "type", i, s);
			return i;
		},
	});
});
/** @line 7160 */
(function sa(e, t, n) {
	return D({
		kind: "schema",
		type: "variant",
		reference: sa,
		expects: "Object",
		async: !1,
		key: e,
		options: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && "object" == typeof n) {
				let r,
					s = 0,
					i = this.key,
					a = [],
					u = (e, l) => {
						for (let c of e.options) {
							if ("variant" === c.type) u(c, new Set(l).add(c.key));
							else {
								let e = !0,
									u = 0;
								for (let t of l) {
									let r = c.entries[t];
									if (
										t in n
											? r["~run"]({ typed: !1, value: n[t] }, nB).issues
											: "exact_optional" !== r.type && "optional" !== r.type && "nullish" !== r.type
									) {
										((e = !1),
											i !== t &&
												(s < u || (s === u && t in n && !(i in n))) &&
												((s = u), (i = t), (a = [])),
											i === t && a.push(c.entries[t].expects));
										break;
									}
									u++;
								}
								if (e) {
									let e = c["~run"]({ value: n }, t);
									(r && (r.typed || !e.typed)) || (r = e);
								}
							}
							if (r && !r.issues) break;
						}
					};
				if ((u(this, new Set([this.key])), r)) return r;
				w(this, "type", e, t, {
					input: n[i],
					expected: z(a, "|"),
					path: [{ type: "object", origin: "value", input: n, key: i, value: n[i] }],
				});
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 7170 */
({
	method(dataset, config$1) {
		const input = dataset.value;
		if (input && typeof input === "object") {
			let outputDataset;
			let maxDiscriminatorPriority = 0;
			let invalidDiscriminatorKey = this.key;
			let expectedDiscriminators = [];
			const parseOptions = (variant$1, allKeys) => {
				for (const schema of variant$1.options) {
					if (schema.type === "variant") parseOptions(schema, new Set(allKeys).add(schema.key));
					else {
						let keysAreValid = true;
						let currentPriority = 0;
						for (const currentKey of allKeys) {
							const discriminatorSchema = schema.entries[currentKey];
							if (
								currentKey in input
									? discriminatorSchema["~run"](
											{
												typed: false,
												value: input[currentKey],
											},
											ABORT_EARLY_CONFIG,
										).issues
									: discriminatorSchema.type !== "exact_optional" &&
										discriminatorSchema.type !== "optional" &&
										discriminatorSchema.type !== "nullish"
							) {
								keysAreValid = false;
								if (
									invalidDiscriminatorKey !== currentKey &&
									(maxDiscriminatorPriority < currentPriority ||
										(maxDiscriminatorPriority === currentPriority &&
											currentKey in input &&
											!(invalidDiscriminatorKey in input)))
								) {
									maxDiscriminatorPriority = currentPriority;
									invalidDiscriminatorKey = currentKey;
									expectedDiscriminators = [];
								}
								if (invalidDiscriminatorKey === currentKey)
									expectedDiscriminators.push(schema.entries[currentKey].expects);
								break;
							}
							currentPriority++;
						}
						if (keysAreValid) {
							const optionDataset = schema["~run"]({ value: input }, config$1);
							if (!outputDataset || (!outputDataset.typed && optionDataset.typed))
								outputDataset = optionDataset;
						}
					}
					if (outputDataset && !outputDataset.issues) break;
				}
			};
			parseOptions(this, /* @__PURE__ */ new Set([this.key]));
			if (outputDataset) return outputDataset;
			_addIssue(this, "type", dataset, config$1, {
				input: input[invalidDiscriminatorKey],
				expected: /* @__PURE__ */ _joinExpects(expectedDiscriminators, "|"),
				path: [
					{
						type: "object",
						origin: "value",
						input,
						key: invalidDiscriminatorKey,
						value: input[invalidDiscriminatorKey],
					},
				],
			});
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 7170 */
({
	method(i, s) {
		let t = i.value;
		if (t && typeof t == "object") {
			let u,
				o = 0,
				l = this.key,
				f = [],
				p = (y, h) => {
					for (let v of y.options) {
						if (v.type === "variant") p(v, new Set(h).add(v.key));
						else {
							let E = !0,
								g = 0;
							for (let m of h) {
								let A = v.entries[m];
								if (
									m in t
										? A["~run"]({ typed: !1, value: t[m] }, L).issues
										: A.type !== "exact_optional" && A.type !== "optional" && A.type !== "nullish"
								) {
									((E = !1),
										l !== m &&
											(o < g || (o === g && m in t && !(l in t))) &&
											((o = g), (l = m), (f = [])),
										l === m && f.push(v.entries[m].expects));
									break;
								}
								g++;
							}
							if (E) {
								let m = v["~run"]({ value: t }, s);
								(!u || (!u.typed && m.typed)) && (u = m);
							}
						}
						if (u && !u.issues) break;
					}
				};
			if ((p(this, new Set([this.key])), u)) return u;
			c(this, "type", i, s, {
				input: t[l],
				expected: x(f, "|"),
				path: [{ type: "object", origin: "value", input: t, key: l, value: t[l] }],
			});
		} else c(this, "type", i, s);
		return i;
	},
});
/** @line 7170 */
({
	method(e, t) {
		let n = e.value;
		if (n && "object" == typeof n) {
			let r,
				s = 0,
				i = this.key,
				a = [],
				u = (e, l) => {
					for (let c of e.options) {
						if ("variant" === c.type) u(c, new Set(l).add(c.key));
						else {
							let e = !0,
								u = 0;
							for (let t of l) {
								let r = c.entries[t];
								if (
									t in n
										? r["~run"]({ typed: !1, value: n[t] }, nB).issues
										: "exact_optional" !== r.type && "optional" !== r.type && "nullish" !== r.type
								) {
									((e = !1),
										i !== t &&
											(s < u || (s === u && t in n && !(i in n))) &&
											((s = u), (i = t), (a = [])),
										i === t && a.push(c.entries[t].expects));
									break;
								}
								u++;
							}
							if (e) {
								let e = c["~run"]({ value: n }, t);
								(r && (r.typed || !e.typed)) || (r = e);
							}
						}
						if (r && !r.issues) break;
					}
				};
			if ((u(this, new Set([this.key])), r)) return r;
			w(this, "type", e, t, {
				input: n[i],
				expected: z(a, "|"),
				path: [{ type: "object", origin: "value", input: n, key: i, value: n[i] }],
			});
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 7177 */
(variant$1, allKeys) => {
	for (const schema of variant$1.options) {
		if (schema.type === "variant") parseOptions(schema, new Set(allKeys).add(schema.key));
		else {
			let keysAreValid = true;
			let currentPriority = 0;
			for (const currentKey of allKeys) {
				const discriminatorSchema = schema.entries[currentKey];
				if (
					currentKey in input
						? discriminatorSchema["~run"](
								{
									typed: false,
									value: input[currentKey],
								},
								ABORT_EARLY_CONFIG,
							).issues
						: discriminatorSchema.type !== "exact_optional" &&
							discriminatorSchema.type !== "optional" &&
							discriminatorSchema.type !== "nullish"
				) {
					keysAreValid = false;
					if (
						invalidDiscriminatorKey !== currentKey &&
						(maxDiscriminatorPriority < currentPriority ||
							(maxDiscriminatorPriority === currentPriority &&
								currentKey in input &&
								!(invalidDiscriminatorKey in input)))
					) {
						maxDiscriminatorPriority = currentPriority;
						invalidDiscriminatorKey = currentKey;
						expectedDiscriminators = [];
					}
					if (invalidDiscriminatorKey === currentKey)
						expectedDiscriminators.push(schema.entries[currentKey].expects);
					break;
				}
				currentPriority++;
			}
			if (keysAreValid) {
				const optionDataset = schema["~run"]({ value: input }, config$1);
				if (!outputDataset || (!outputDataset.typed && optionDataset.typed))
					outputDataset = optionDataset;
			}
		}
		if (outputDataset && !outputDataset.issues) break;
	}
};
/** @line 7177 */
(y, h) => {
	for (let v of y.options) {
		if (v.type === "variant") p(v, new Set(h).add(v.key));
		else {
			let E = !0,
				g = 0;
			for (let m of h) {
				let A = v.entries[m];
				if (
					m in t
						? A["~run"]({ typed: !1, value: t[m] }, L).issues
						: A.type !== "exact_optional" && A.type !== "optional" && A.type !== "nullish"
				) {
					((E = !1),
						l !== m && (o < g || (o === g && m in t && !(l in t))) && ((o = g), (l = m), (f = [])),
						l === m && f.push(v.entries[m].expects));
					break;
				}
				g++;
			}
			if (E) {
				let m = v["~run"]({ value: t }, s);
				(!u || (!u.typed && m.typed)) && (u = m);
			}
		}
		if (u && !u.issues) break;
	}
};
/** @line 7177 */
(e, l) => {
	for (let c of e.options) {
		if ("variant" === c.type) u(c, new Set(l).add(c.key));
		else {
			let e = !0,
				u = 0;
			for (let t of l) {
				let r = c.entries[t];
				if (
					t in n
						? r["~run"]({ typed: !1, value: n[t] }, nB).issues
						: "exact_optional" !== r.type && "optional" !== r.type && "nullish" !== r.type
				) {
					((e = !1),
						i !== t && (s < u || (s === u && t in n && !(i in n))) && ((s = u), (i = t), (a = [])),
						i === t && a.push(c.entries[t].expects));
					break;
				}
				u++;
			}
			if (e) {
				let e = c["~run"]({ value: n }, t);
				(r && (r.typed || !e.typed)) || (r = e);
			}
		}
		if (r && !r.issues) break;
	}
};
/** @line 7230 */
(function variantAsync(key, options, message$1) {
	return _standardSchema({
		kind: "schema",
		type: "variant",
		reference: variantAsync,
		expects: "Object",
		async: true,
		key,
		options,
		message: message$1,
		async "~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				let outputDataset;
				let maxDiscriminatorPriority = 0;
				let invalidDiscriminatorKey = this.key;
				let expectedDiscriminators = [];
				const parseOptions = async (variant$1, allKeys) => {
					for (const schema of variant$1.options) {
						if (schema.type === "variant")
							await parseOptions(schema, new Set(allKeys).add(schema.key));
						else {
							let keysAreValid = true;
							let currentPriority = 0;
							for (const currentKey of allKeys) {
								const discriminatorSchema = schema.entries[currentKey];
								if (
									currentKey in input
										? (
												await discriminatorSchema["~run"](
													{
														typed: false,
														value: input[currentKey],
													},
													ABORT_EARLY_CONFIG,
												)
											).issues
										: discriminatorSchema.type !== "exact_optional" &&
											discriminatorSchema.type !== "optional" &&
											discriminatorSchema.type !== "nullish"
								) {
									keysAreValid = false;
									if (
										invalidDiscriminatorKey !== currentKey &&
										(maxDiscriminatorPriority < currentPriority ||
											(maxDiscriminatorPriority === currentPriority &&
												currentKey in input &&
												!(invalidDiscriminatorKey in input)))
									) {
										maxDiscriminatorPriority = currentPriority;
										invalidDiscriminatorKey = currentKey;
										expectedDiscriminators = [];
									}
									if (invalidDiscriminatorKey === currentKey)
										expectedDiscriminators.push(schema.entries[currentKey].expects);
									break;
								}
								currentPriority++;
							}
							if (keysAreValid) {
								const optionDataset = await schema["~run"]({ value: input }, config$1);
								if (!outputDataset || (!outputDataset.typed && optionDataset.typed))
									outputDataset = optionDataset;
							}
						}
						if (outputDataset && !outputDataset.issues) break;
					}
				};
				await parseOptions(this, /* @__PURE__ */ new Set([this.key]));
				if (outputDataset) return outputDataset;
				_addIssue(this, "type", dataset, config$1, {
					input: input[invalidDiscriminatorKey],
					expected: /* @__PURE__ */ _joinExpects(expectedDiscriminators, "|"),
					path: [
						{
							type: "object",
							origin: "value",
							input,
							key: invalidDiscriminatorKey,
							value: input[invalidDiscriminatorKey],
						},
					],
				});
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 7230 */
(function qs(r, n, e) {
	return a({
		kind: "schema",
		type: "variant",
		reference: qs,
		expects: "Object",
		async: !0,
		key: r,
		options: n,
		message: e,
		async "~run"(i, s) {
			let t = i.value;
			if (t && typeof t == "object") {
				let u,
					o = 0,
					l = this.key,
					f = [],
					p = async (y, h) => {
						for (let v of y.options) {
							if (v.type === "variant") await p(v, new Set(h).add(v.key));
							else {
								let E = !0,
									g = 0;
								for (let m of h) {
									let A = v.entries[m];
									if (
										m in t
											? (await A["~run"]({ typed: !1, value: t[m] }, L)).issues
											: A.type !== "exact_optional" && A.type !== "optional" && A.type !== "nullish"
									) {
										((E = !1),
											l !== m &&
												(o < g || (o === g && m in t && !(l in t))) &&
												((o = g), (l = m), (f = [])),
											l === m && f.push(v.entries[m].expects));
										break;
									}
									g++;
								}
								if (E) {
									let m = await v["~run"]({ value: t }, s);
									(!u || (!u.typed && m.typed)) && (u = m);
								}
							}
							if (u && !u.issues) break;
						}
					};
				if ((await p(this, new Set([this.key])), u)) return u;
				c(this, "type", i, s, {
					input: t[l],
					expected: x(f, "|"),
					path: [{ type: "object", origin: "value", input: t, key: l, value: t[l] }],
				});
			} else c(this, "type", i, s);
			return i;
		},
	});
});
/** @line 7230 */
(function su(e, t, n) {
	return D({
		kind: "schema",
		type: "variant",
		reference: su,
		expects: "Object",
		async: !0,
		key: e,
		options: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && "object" == typeof n) {
				let r,
					s = 0,
					i = this.key,
					a = [],
					u = async (e, l) => {
						for (let c of e.options) {
							if ("variant" === c.type) await u(c, new Set(l).add(c.key));
							else {
								let e = !0,
									u = 0;
								for (let t of l) {
									let r = c.entries[t];
									if (
										t in n
											? (await r["~run"]({ typed: !1, value: n[t] }, nB)).issues
											: "exact_optional" !== r.type && "optional" !== r.type && "nullish" !== r.type
									) {
										((e = !1),
											i !== t &&
												(s < u || (s === u && t in n && !(i in n))) &&
												((s = u), (i = t), (a = [])),
											i === t && a.push(c.entries[t].expects));
										break;
									}
									u++;
								}
								if (e) {
									let e = await c["~run"]({ value: n }, t);
									(r && (r.typed || !e.typed)) || (r = e);
								}
							}
							if (r && !r.issues) break;
						}
					};
				if ((await u(this, new Set([this.key])), r)) return r;
				w(this, "type", e, t, {
					input: n[i],
					expected: z(a, "|"),
					path: [{ type: "object", origin: "value", input: n, key: i, value: n[i] }],
				});
			} else w(this, "type", e, t);
			return e;
		},
	});
});
/** @line 7240 */
({
	async method(dataset, config$1) {
		const input = dataset.value;
		if (input && typeof input === "object") {
			let outputDataset;
			let maxDiscriminatorPriority = 0;
			let invalidDiscriminatorKey = this.key;
			let expectedDiscriminators = [];
			const parseOptions = async (variant$1, allKeys) => {
				for (const schema of variant$1.options) {
					if (schema.type === "variant")
						await parseOptions(schema, new Set(allKeys).add(schema.key));
					else {
						let keysAreValid = true;
						let currentPriority = 0;
						for (const currentKey of allKeys) {
							const discriminatorSchema = schema.entries[currentKey];
							if (
								currentKey in input
									? (
											await discriminatorSchema["~run"](
												{
													typed: false,
													value: input[currentKey],
												},
												ABORT_EARLY_CONFIG,
											)
										).issues
									: discriminatorSchema.type !== "exact_optional" &&
										discriminatorSchema.type !== "optional" &&
										discriminatorSchema.type !== "nullish"
							) {
								keysAreValid = false;
								if (
									invalidDiscriminatorKey !== currentKey &&
									(maxDiscriminatorPriority < currentPriority ||
										(maxDiscriminatorPriority === currentPriority &&
											currentKey in input &&
											!(invalidDiscriminatorKey in input)))
								) {
									maxDiscriminatorPriority = currentPriority;
									invalidDiscriminatorKey = currentKey;
									expectedDiscriminators = [];
								}
								if (invalidDiscriminatorKey === currentKey)
									expectedDiscriminators.push(schema.entries[currentKey].expects);
								break;
							}
							currentPriority++;
						}
						if (keysAreValid) {
							const optionDataset = await schema["~run"]({ value: input }, config$1);
							if (!outputDataset || (!outputDataset.typed && optionDataset.typed))
								outputDataset = optionDataset;
						}
					}
					if (outputDataset && !outputDataset.issues) break;
				}
			};
			await parseOptions(this, /* @__PURE__ */ new Set([this.key]));
			if (outputDataset) return outputDataset;
			_addIssue(this, "type", dataset, config$1, {
				input: input[invalidDiscriminatorKey],
				expected: /* @__PURE__ */ _joinExpects(expectedDiscriminators, "|"),
				path: [
					{
						type: "object",
						origin: "value",
						input,
						key: invalidDiscriminatorKey,
						value: input[invalidDiscriminatorKey],
					},
				],
			});
		} else _addIssue(this, "type", dataset, config$1);
		return dataset;
	},
});
/** @line 7240 */
({
	async method(i, s) {
		let t = i.value;
		if (t && typeof t == "object") {
			let u,
				o = 0,
				l = this.key,
				f = [],
				p = async (y, h) => {
					for (let v of y.options) {
						if (v.type === "variant") await p(v, new Set(h).add(v.key));
						else {
							let E = !0,
								g = 0;
							for (let m of h) {
								let A = v.entries[m];
								if (
									m in t
										? (await A["~run"]({ typed: !1, value: t[m] }, L)).issues
										: A.type !== "exact_optional" && A.type !== "optional" && A.type !== "nullish"
								) {
									((E = !1),
										l !== m &&
											(o < g || (o === g && m in t && !(l in t))) &&
											((o = g), (l = m), (f = [])),
										l === m && f.push(v.entries[m].expects));
									break;
								}
								g++;
							}
							if (E) {
								let m = await v["~run"]({ value: t }, s);
								(!u || (!u.typed && m.typed)) && (u = m);
							}
						}
						if (u && !u.issues) break;
					}
				};
			if ((await p(this, new Set([this.key])), u)) return u;
			c(this, "type", i, s, {
				input: t[l],
				expected: x(f, "|"),
				path: [{ type: "object", origin: "value", input: t, key: l, value: t[l] }],
			});
		} else c(this, "type", i, s);
		return i;
	},
});
/** @line 7240 */
({
	async method(e, t) {
		let n = e.value;
		if (n && "object" == typeof n) {
			let r,
				s = 0,
				i = this.key,
				a = [],
				u = async (e, l) => {
					for (let c of e.options) {
						if ("variant" === c.type) await u(c, new Set(l).add(c.key));
						else {
							let e = !0,
								u = 0;
							for (let t of l) {
								let r = c.entries[t];
								if (
									t in n
										? (await r["~run"]({ typed: !1, value: n[t] }, nB)).issues
										: "exact_optional" !== r.type && "optional" !== r.type && "nullish" !== r.type
								) {
									((e = !1),
										i !== t &&
											(s < u || (s === u && t in n && !(i in n))) &&
											((s = u), (i = t), (a = [])),
										i === t && a.push(c.entries[t].expects));
									break;
								}
								u++;
							}
							if (e) {
								let e = await c["~run"]({ value: n }, t);
								(r && (r.typed || !e.typed)) || (r = e);
							}
						}
						if (r && !r.issues) break;
					}
				};
			if ((await u(this, new Set([this.key])), r)) return r;
			w(this, "type", e, t, {
				input: n[i],
				expected: z(a, "|"),
				path: [{ type: "object", origin: "value", input: n, key: i, value: n[i] }],
			});
		} else w(this, "type", e, t);
		return e;
	},
});
/** @line 7247 */
async (variant$1, allKeys) => {
	for (const schema of variant$1.options) {
		if (schema.type === "variant") await parseOptions(schema, new Set(allKeys).add(schema.key));
		else {
			let keysAreValid = true;
			let currentPriority = 0;
			for (const currentKey of allKeys) {
				const discriminatorSchema = schema.entries[currentKey];
				if (
					currentKey in input
						? (
								await discriminatorSchema["~run"](
									{
										typed: false,
										value: input[currentKey],
									},
									ABORT_EARLY_CONFIG,
								)
							).issues
						: discriminatorSchema.type !== "exact_optional" &&
							discriminatorSchema.type !== "optional" &&
							discriminatorSchema.type !== "nullish"
				) {
					keysAreValid = false;
					if (
						invalidDiscriminatorKey !== currentKey &&
						(maxDiscriminatorPriority < currentPriority ||
							(maxDiscriminatorPriority === currentPriority &&
								currentKey in input &&
								!(invalidDiscriminatorKey in input)))
					) {
						maxDiscriminatorPriority = currentPriority;
						invalidDiscriminatorKey = currentKey;
						expectedDiscriminators = [];
					}
					if (invalidDiscriminatorKey === currentKey)
						expectedDiscriminators.push(schema.entries[currentKey].expects);
					break;
				}
				currentPriority++;
			}
			if (keysAreValid) {
				const optionDataset = await schema["~run"]({ value: input }, config$1);
				if (!outputDataset || (!outputDataset.typed && optionDataset.typed))
					outputDataset = optionDataset;
			}
		}
		if (outputDataset && !outputDataset.issues) break;
	}
};
/** @line 7247 */
async (y, h) => {
	for (let v of y.options) {
		if (v.type === "variant") await p(v, new Set(h).add(v.key));
		else {
			let E = !0,
				g = 0;
			for (let m of h) {
				let A = v.entries[m];
				if (
					m in t
						? (await A["~run"]({ typed: !1, value: t[m] }, L)).issues
						: A.type !== "exact_optional" && A.type !== "optional" && A.type !== "nullish"
				) {
					((E = !1),
						l !== m && (o < g || (o === g && m in t && !(l in t))) && ((o = g), (l = m), (f = [])),
						l === m && f.push(v.entries[m].expects));
					break;
				}
				g++;
			}
			if (E) {
				let m = await v["~run"]({ value: t }, s);
				(!u || (!u.typed && m.typed)) && (u = m);
			}
		}
		if (u && !u.issues) break;
	}
};
/** @line 7247 */
async (e, l) => {
	for (let c of e.options) {
		if ("variant" === c.type) await u(c, new Set(l).add(c.key));
		else {
			let e = !0,
				u = 0;
			for (let t of l) {
				let r = c.entries[t];
				if (
					t in n
						? (await r["~run"]({ typed: !1, value: n[t] }, nB)).issues
						: "exact_optional" !== r.type && "optional" !== r.type && "nullish" !== r.type
				) {
					((e = !1),
						i !== t && (s < u || (s === u && t in n && !(i in n))) && ((s = u), (i = t), (a = [])),
						i === t && a.push(c.entries[t].expects));
					break;
				}
				u++;
			}
			if (e) {
				let e = await c["~run"]({ value: n }, t);
				(r && (r.typed || !e.typed)) || (r = e);
			}
		}
		if (r && !r.issues) break;
	}
};
/** @line 7300 */
(function void_(message$1) {
	return _standardSchema({
		kind: "schema",
		type: "void",
		reference: void_,
		expects: "void",
		async: false,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.value === void 0) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		},
	});
});
/** @line 7300 */
(function Cs(r) {
	return a({
		kind: "schema",
		type: "void",
		reference: Cs,
		expects: "void",
		async: !1,
		message: r,
		"~run"(n, e) {
			return (n.value === void 0 ? (n.typed = !0) : c(this, "type", n, e), n);
		},
	});
});
/** @line 7300 */
(function sl(e) {
	return D({
		kind: "schema",
		type: "void",
		reference: sl,
		expects: "void",
		async: !1,
		message: e,
		"~run"(e, t) {
			return (void 0 === e.value ? (e.typed = !0) : w(this, "type", e, t), e);
		},
	});
});
/** @line 7358 */
(function omit(schema, keys) {
	const entries$1 = { ...schema.entries };
	for (const key of keys) delete entries$1[key];
	return _standardSchema({
		...schema,
		entries: entries$1,
	});
});
/** @line 7378 */
(function parse(schema, input, config$1) {
	const dataset = schema["~run"]({ value: input }, /* @__PURE__ */ getGlobalConfig(config$1));
	if (dataset.issues) throw new ValiError(dataset.issues);
	return dataset.value;
});
/** @line 7395 */
(async function parseAsync(schema, input, config$1) {
	const dataset = await schema["~run"]({ value: input }, /* @__PURE__ */ getGlobalConfig(config$1));
	if (dataset.issues) throw new ValiError(dataset.issues);
	return dataset.value;
});
/** @line 7457 */
(function pick(schema, keys) {
	const entries$1 = {};
	for (const key of keys) entries$1[key] = schema.entries[key];
	return _standardSchema({
		...schema,
		entries: entries$1,
	});
});
/** @line 7469 */
(function pipe(...pipe$1) {
	return _standardSchema({
		...pipe$1[0],
		pipe: pipe$1,
		"~run"(dataset, config$1) {
			for (const item of pipe$1)
				if (item.kind !== "metadata") {
					if (dataset.issues && (item.kind === "schema" || item.kind === "transformation")) {
						dataset.typed = false;
						break;
					}
					if (!dataset.issues || (!config$1.abortEarly && !config$1.abortPipeEarly))
						dataset = item["~run"](dataset, config$1);
				}
			return dataset;
		},
	});
});
/** @line 7469 */
(function Pt(...r) {
	return a({
		...r[0],
		pipe: r,
		"~run"(n, e) {
			for (let i of r)
				if (i.kind !== "metadata") {
					if (n.issues && (i.kind === "schema" || i.kind === "transformation")) {
						n.typed = !1;
						break;
					}
					(!n.issues || (!e.abortEarly && !e.abortPipeEarly)) && (n = i["~run"](n, e));
				}
			return n;
		},
	});
});
/** @line 7469 */
(function sk(...e) {
	return D({
		...e[0],
		pipe: e,
		"~run"(t, n) {
			for (let r of e)
				if ("metadata" !== r.kind) {
					if (t.issues && ("schema" === r.kind || "transformation" === r.kind)) {
						t.typed = !1;
						break;
					}
					(t.issues && (n.abortEarly || n.abortPipeEarly)) || (t = r["~run"](t, n));
				}
			return t;
		},
	});
});
/** @line 7473 */
({
	method(dataset, config$1) {
		for (const item of pipe$1)
			if (item.kind !== "metadata") {
				if (dataset.issues && (item.kind === "schema" || item.kind === "transformation")) {
					dataset.typed = false;
					break;
				}
				if (!dataset.issues || (!config$1.abortEarly && !config$1.abortPipeEarly))
					dataset = item["~run"](dataset, config$1);
			}
		return dataset;
	},
});
/** @line 7473 */
({
	method(n, e) {
		for (let i of r)
			if (i.kind !== "metadata") {
				if (n.issues && (i.kind === "schema" || i.kind === "transformation")) {
					n.typed = !1;
					break;
				}
				(!n.issues || (!e.abortEarly && !e.abortPipeEarly)) && (n = i["~run"](n, e));
			}
		return n;
	},
});
/** @line 7473 */
({
	method(t, n) {
		for (let r of e)
			if ("metadata" !== r.kind) {
				if (t.issues && ("schema" === r.kind || "transformation" === r.kind)) {
					t.typed = !1;
					break;
				}
				(t.issues && (n.abortEarly || n.abortPipeEarly)) || (t = r["~run"](t, n));
			}
		return t;
	},
});
/** @line 7489 */
(function pipeAsync(...pipe$1) {
	return _standardSchema({
		...pipe$1[0],
		pipe: pipe$1,
		async: true,
		async "~run"(dataset, config$1) {
			for (const item of pipe$1)
				if (item.kind !== "metadata") {
					if (dataset.issues && (item.kind === "schema" || item.kind === "transformation")) {
						dataset.typed = false;
						break;
					}
					if (!dataset.issues || (!config$1.abortEarly && !config$1.abortPipeEarly))
						dataset = await item["~run"](dataset, config$1);
				}
			return dataset;
		},
	});
});
/** @line 7489 */
(function qt(...r) {
	return a({
		...r[0],
		pipe: r,
		async: !0,
		async "~run"(n, e) {
			for (let i of r)
				if (i.kind !== "metadata") {
					if (n.issues && (i.kind === "schema" || i.kind === "transformation")) {
						n.typed = !1;
						break;
					}
					(!n.issues || (!e.abortEarly && !e.abortPipeEarly)) && (n = await i["~run"](n, e));
				}
			return n;
		},
	});
});
/** @line 7489 */
(function sb(...e) {
	return D({
		...e[0],
		pipe: e,
		async: !0,
		async "~run"(t, n) {
			for (let r of e)
				if ("metadata" !== r.kind) {
					if (t.issues && ("schema" === r.kind || "transformation" === r.kind)) {
						t.typed = !1;
						break;
					}
					(t.issues && (n.abortEarly || n.abortPipeEarly)) || (t = await r["~run"](t, n));
				}
			return t;
		},
	});
});
/** @line 7494 */
({
	async method(dataset, config$1) {
		for (const item of pipe$1)
			if (item.kind !== "metadata") {
				if (dataset.issues && (item.kind === "schema" || item.kind === "transformation")) {
					dataset.typed = false;
					break;
				}
				if (!dataset.issues || (!config$1.abortEarly && !config$1.abortPipeEarly))
					dataset = await item["~run"](dataset, config$1);
			}
		return dataset;
	},
});
/** @line 7494 */
({
	async method(n, e) {
		for (let i of r)
			if (i.kind !== "metadata") {
				if (n.issues && (i.kind === "schema" || i.kind === "transformation")) {
					n.typed = !1;
					break;
				}
				(!n.issues || (!e.abortEarly && !e.abortPipeEarly)) && (n = await i["~run"](n, e));
			}
		return n;
	},
});
/** @line 7494 */
({
	async method(t, n) {
		for (let r of e)
			if ("metadata" !== r.kind) {
				if (t.issues && ("schema" === r.kind || "transformation" === r.kind)) {
					t.typed = !1;
					break;
				}
				(t.issues && (n.abortEarly || n.abortPipeEarly)) || (t = await r["~run"](t, n));
			}
		return t;
	},
});
/** @line 7547 */
(function safeParse(schema, input, config$1) {
	const dataset = schema["~run"]({ value: input }, /* @__PURE__ */ getGlobalConfig(config$1));
	return {
		typed: dataset.typed,
		success: !dataset.issues,
		output: dataset.value,
		issues: dataset.issues,
	};
});
/** @line 7569 */
(async function safeParseAsync(schema, input, config$1) {
	const dataset = await schema["~run"]({ value: input }, /* @__PURE__ */ getGlobalConfig(config$1));
	return {
		typed: dataset.typed,
		success: !dataset.issues,
		output: dataset.value,
		issues: dataset.issues,
	};
});
/** @line 7611 */
(function summarize(issues) {
	let summary = "";
	for (const issue of issues) {
		if (summary) summary += "\n";
		summary += `\xD7 ${issue.message}`;
		const dotPath = /* @__PURE__ */ getDotPath(issue);
		if (dotPath)
			summary += `
  \u2192 at ${dotPath}`;
	}
	return summary;
});
/** @line 7611 */
(function Mt(r) {
	let n = "";
	for (let e of r) {
		(n &&
			(n += `
`),
			(n += `\xD7 ${e.message}`));
		let i = H(e);
		i &&
			(n += `
  \u2192 at ${i}`);
	}
	return n;
});
/** @line 7611 */
(function sq(e) {
	let t = "";
	for (let n of e) {
		(t && (t += "\n"), (t += `\xd7 ${n.message}`));
		let e = X(n);
		e &&
			(t += `
  → at ${e}`);
	}
	return t;
});
