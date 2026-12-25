// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package superjson
 * @version 2.2.7
 * @source https://unpkg.com/superjson@2.2.7/dist/accessDeep.js
 * @license MIT
 */
/** @line 13 */
(function validatePath(path) {
	let suspicious = false;
	for (let i = 0; i < path.length; i++) {
		const key = path[i];
		if (key === "__proto__" || key === "prototype" || key === "constructor") {
			suspicious = true;
			break;
		}
	}
	if (!suspicious) {
		return;
	}
	if (includes(path, "__proto__")) {
		throw new Error("__proto__ is not allowed as a property");
	}
	if (includes(path, "prototype")) {
		throw new Error("prototype is not allowed as a property");
	}
	if (includes(path, "constructor")) {
		throw new Error("constructor is not allowed as a property");
	}
});
/** @line 13 */
(function J(e) {
	let t = !1;
	for (let r = 0; r < e.length; r++) {
		let n = e[r];
		if (n === "__proto__" || n === "prototype" || n === "constructor") {
			t = !0;
			break;
		}
	}
	if (t) {
		if (L(e, "__proto__")) throw new Error("__proto__ is not allowed as a property");
		if (L(e, "prototype")) throw new Error("prototype is not allowed as a property");
		if (L(e, "constructor")) throw new Error("constructor is not allowed as a property");
	}
});
/** @line 13 */
(function Q(e) {
	let t = !1;
	for (let r = 0; r < e.length; r++) {
		let n = e[r];
		if ("__proto__" === n || "prototype" === n || "constructor" === n) {
			t = !0;
			break;
		}
	}
	if (t) {
		if (H(e, "__proto__")) throw Error("__proto__ is not allowed as a property");
		if (H(e, "prototype")) throw Error("prototype is not allowed as a property");
		if (H(e, "constructor")) throw Error("constructor is not allowed as a property");
	}
});
/** @line 35 */
(object, path) => {
	validatePath(path);
	for (let i = 0; i < path.length; i++) {
		const key = path[i];
		if (isSet(object)) {
			object = getNthKey(object, +key);
		} else if (isMap(object)) {
			const row = +key;
			const type = +path[++i] === 0 ? "key" : "value";
			const keyOfRow = getNthKey(object, row);
			switch (type) {
				case "key":
					object = keyOfRow;
					break;
				case "value":
					object = object.get(keyOfRow);
					break;
			}
		} else {
			object = object[key];
		}
	}
	return object;
};
/** @line 62 */
(parent, path) => {
	let i = 0;
	for (; i < path.length - 1; i++) {
		const key = path[i];
		if (isArray(parent)) {
			const index = +key;
			parent = parent[index];
		} else if (isPlainObject(parent)) {
			parent = parent[key];
		} else if (isSet(parent)) {
			const row = +key;
			parent = getNthKey(parent, row);
		} else if (isMap(parent)) {
			const isEnd = i === path.length - 2;
			if (isEnd) {
				break;
			}
			const row = +key;
			const type = +path[++i] === 0 ? "key" : "value";
			const keyOfRow = getNthKey(parent, row);
			switch (type) {
				case "key":
					parent = keyOfRow;
					break;
				case "value":
					parent = parent.get(keyOfRow);
					break;
			}
		}
	}
	return [parent, i];
};
/** @line 62 */
(e, t) => {
	let r = 0;
	for (; r < t.length - 1; r++) {
		let n = t[r];
		if (y(e)) {
			let i = +n;
			e = e[i];
		} else if (b(e)) e = e[n];
		else if (w(e)) {
			let i = +n;
			e = I(e, i);
		} else if (h(e)) {
			if (r === t.length - 2) break;
			let s = +n,
				o = +t[++r] == 0 ? "key" : "value",
				c = I(e, s);
			switch (o) {
				case "key":
					e = c;
					break;
				case "value":
					e = e.get(c);
					break;
			}
		}
	}
	return [e, r];
};
/** @line 62 */
(e, t) => {
	let r = 0;
	for (; r < t.length - 1; r++) {
		let n = t[r];
		if (f(e)) e = e[+n];
		else if (l(e)) e = e[n];
		else if (p(e)) e = G(e, +n);
		else if (c(e)) {
			if (r === t.length - 2) break;
			let s = +n,
				i = 0 == +t[++r] ? "key" : "value",
				o = G(e, s);
			switch (i) {
				case "key":
					e = o;
					break;
				case "value":
					e = e.get(o);
			}
		}
	}
	return [e, r];
};
/** @line 102 */
(object, path, mapper) => {
	validatePath(path);
	if (path.length === 0) {
		return mapper(object);
	}
	const [parent] = walk(object, path);
	const lastKey = path[path.length - 1];
	if (isArray(parent)) {
		parent[+lastKey] = mapper(parent[+lastKey]);
	} else if (isPlainObject(parent)) {
		parent[lastKey] = mapper(parent[lastKey]);
	}
	if (isSet(parent)) {
		const index = +lastKey;
		const oldValue = getNthKey(parent, index);
		const newValue = mapper(oldValue);
		if (oldValue !== newValue) {
			const values = [...parent];
			values[index] = newValue;
			parent.clear();
			values.forEach((value) => parent.add(value));
		}
	}
	if (isMap(parent)) {
		const row = +path[path.length - 2];
		const keyToRow = getNthKey(parent, row);
		const type = +lastKey === 0 ? "key" : "value";
		switch (type) {
			case "key": {
				const newKey = mapper(keyToRow);
				if (newKey !== keyToRow) {
					const entries = [...parent];
					parent.clear();
					entries.forEach(([k, v]) => parent.set(k === keyToRow ? newKey : k, v));
				}
				break;
			}
			case "value": {
				parent.set(keyToRow, mapper(parent.get(keyToRow)));
				break;
			}
		}
	}
	return object;
};
/** @line 102 */
(e, t, r) => {
	if ((J(t), t.length === 0)) return r(e);
	let [n] = Ee(e, t),
		i = t[t.length - 1];
	if ((y(n) ? (n[+i] = r(n[+i])) : b(n) && (n[i] = r(n[i])), w(n))) {
		let s = +i,
			o = I(n, s),
			c = r(o);
		if (o !== c) {
			let f = [...n];
			((f[s] = c), n.clear(), f.forEach((l) => n.add(l)));
		}
	}
	if (h(n)) {
		let s = +t[t.length - 2],
			o = I(n, s);
		switch (+i == 0 ? "key" : "value") {
			case "key": {
				let f = r(o);
				if (f !== o) {
					let l = [...n];
					(n.clear(), l.forEach(([u, d]) => n.set(u === o ? f : u, d)));
				}
				break;
			}
			case "value": {
				n.set(o, r(n.get(o)));
				break;
			}
		}
	}
	return e;
};
/** @line 102 */
(e, t, r) => {
	if ((Q(t), 0 === t.length)) return r(e);
	let [n] = W(e, t),
		s = t[t.length - 1];
	if ((f(n) ? (n[+s] = r(n[+s])) : l(n) && (n[s] = r(n[s])), p(n))) {
		let e = +s,
			t = G(n, e),
			i = r(t);
		if (t !== i) {
			let t = [...n];
			((t[e] = i), n.clear(), t.forEach((e) => n.add(e)));
		}
	}
	if (c(n)) {
		let e = G(n, +t[t.length - 2]);
		switch (0 == +s ? "key" : "value") {
			case "key": {
				let t = r(e);
				if (t !== e) {
					let r = [...n];
					(n.clear(), r.forEach(([r, s]) => n.set(r === e ? t : r, s)));
				}
				break;
			}
			case "value":
				n.set(e, r(n.get(e)));
		}
	}
	return e;
};
/**
 * @package superjson
 * @version 2.2.7
 * @source https://unpkg.com/superjson@2.2.7/dist/class-registry.js
 * @license MIT
 */
/** @line 7 */
({
	method(value, options) {
		if (typeof options === "object") {
			if (options.allowProps) {
				this.classToAllowedProps.set(value, options.allowProps);
			}
			super.register(value, options.identifier);
		} else {
			super.register(value, options);
		}
	},
});
/**
 * @package superjson
 * @version 2.2.7
 * @source https://unpkg.com/superjson@2.2.7/dist/custom-transformer-registry.js
 * @license MIT
 */
/** @line 13 */
({
	method(v) {
		const transformers = this.ordered;
		for (let i = 0; i < transformers.length; i++) {
			if (transformers[i].isApplicable(v)) {
				return transformers[i];
			}
		}
		return void 0;
	},
});
/** @line 13 */
({
	method(t) {
		let r = this.ordered;
		for (let n = 0; n < r.length; n++) if (r[n].isApplicable(t)) return r[n];
	},
});
/**
 * @package superjson
 * @version 2.2.7
 * @source https://unpkg.com/superjson@2.2.7/dist/date.js
 * @license MIT
 */
/** @line 4 */
(function toISOString(date) {
	const year = date.getUTCFullYear();
	if (year < 1e3 || year > 9999) {
		return date.toISOString();
	}
	return (
		year +
		"-" +
		pad2(date.getUTCMonth() + 1) +
		"-" +
		pad2(date.getUTCDate()) +
		"T" +
		pad2(date.getUTCHours()) +
		":" +
		pad2(date.getUTCMinutes()) +
		":" +
		pad2(date.getUTCSeconds()) +
		"." +
		pad3(date.getUTCMilliseconds()) +
		"Z"
	);
});
/** @line 4 */
(function pe(e) {
	let t = e.getUTCFullYear();
	return t < 1e3 || t > 9999
		? e.toISOString()
		: t +
				"-" +
				T(e.getUTCMonth() + 1) +
				"-" +
				T(e.getUTCDate()) +
				"T" +
				T(e.getUTCHours()) +
				":" +
				T(e.getUTCMinutes()) +
				":" +
				T(e.getUTCSeconds()) +
				"." +
				De(e.getUTCMilliseconds()) +
				"Z";
});
/** @line 4 */
(function (e) {
	let t,
		r = e.getUTCFullYear();
	return r < 1e3 || r > 9999
		? e.toISOString()
		: r +
				"-" +
				w(e.getUTCMonth() + 1) +
				"-" +
				w(e.getUTCDate()) +
				"T" +
				w(e.getUTCHours()) +
				":" +
				w(e.getUTCMinutes()) +
				":" +
				w(e.getUTCSeconds()) +
				"." +
				((t = e.getUTCMilliseconds()) < 10 ? "00" + t : t < 100 ? "0" + t : "" + t) +
				"Z";
});
/** @line 24 */
(s, from, count) => {
	let n = 0;
	for (let i = from; i < from + count; i++) {
		const d = s.charCodeAt(i) - 48;
		if (d < 0 || d > 9) {
			return -1;
		}
		n = n * 10 + d;
	}
	return n;
};
/** @line 24 */
(e, t, r) => {
	let n = 0;
	for (let i = t; i < t + r; i++) {
		let s = e.charCodeAt(i) - 48;
		if (s < 0 || s > 9) return -1;
		n = n * 10 + s;
	}
	return n;
};
/** @line 24 */
(e, t, r) => {
	let n = 0;
	for (let s = t; s < t + r; s++) {
		let t = e.charCodeAt(s) - 48;
		if (t < 0 || t > 9) return -1;
		n = 10 * n + t;
	}
	return n;
};
/** @line 37 */
(function parseISOString(value) {
	if (
		typeof value === "string" &&
		value.length === 24 &&
		value.charCodeAt(4) === 45 &&
		value.charCodeAt(7) === 45 &&
		value.charCodeAt(10) === 84 &&
		value.charCodeAt(13) === 58 &&
		value.charCodeAt(16) === 58 &&
		value.charCodeAt(19) === 46 &&
		value.charCodeAt(23) === 90
	) {
		const year = digits(value, 0, 4);
		const month = digits(value, 5, 2);
		const day = digits(value, 8, 2);
		const hours = digits(value, 11, 2);
		const minutes = digits(value, 14, 2);
		const seconds = digits(value, 17, 2);
		const ms = digits(value, 20, 3);
		if (
			year >= 1e3 &&
			month >= 1 &&
			month <= 12 &&
			day >= 1 &&
			hours >= 0 &&
			hours <= 23 &&
			minutes >= 0 &&
			minutes <= 59 &&
			seconds >= 0 &&
			seconds <= 59 &&
			ms >= 0
		) {
			const date = new Date(Date.UTC(year, month - 1, day, hours, minutes, seconds, ms));
			if (date.getUTCDate() === day) {
				return date;
			}
		}
	}
	return new Date(value);
});
/** @line 37 */
(function de(e) {
	if (
		typeof e == "string" &&
		e.length === 24 &&
		e.charCodeAt(4) === 45 &&
		e.charCodeAt(7) === 45 &&
		e.charCodeAt(10) === 84 &&
		e.charCodeAt(13) === 58 &&
		e.charCodeAt(16) === 58 &&
		e.charCodeAt(19) === 46 &&
		e.charCodeAt(23) === 90
	) {
		let t = R(e, 0, 4),
			r = R(e, 5, 2),
			n = R(e, 8, 2),
			i = R(e, 11, 2),
			s = R(e, 14, 2),
			o = R(e, 17, 2),
			c = R(e, 20, 3);
		if (
			t >= 1e3 &&
			r >= 1 &&
			r <= 12 &&
			n >= 1 &&
			i >= 0 &&
			i <= 23 &&
			s >= 0 &&
			s <= 59 &&
			o >= 0 &&
			o <= 59 &&
			c >= 0
		) {
			let f = new Date(Date.UTC(t, r - 1, n, i, s, o, c));
			if (f.getUTCDate() === n) return f;
		}
	}
	return new Date(e);
});
/** @line 37 */
(function (e) {
	if (
		"string" == typeof e &&
		24 === e.length &&
		45 === e.charCodeAt(4) &&
		45 === e.charCodeAt(7) &&
		84 === e.charCodeAt(10) &&
		58 === e.charCodeAt(13) &&
		58 === e.charCodeAt(16) &&
		46 === e.charCodeAt(19) &&
		90 === e.charCodeAt(23)
	) {
		let t = v(e, 0, 4),
			r = v(e, 5, 2),
			n = v(e, 8, 2),
			s = v(e, 11, 2),
			i = v(e, 14, 2),
			o = v(e, 17, 2),
			a = v(e, 20, 3);
		if (
			t >= 1e3 &&
			r >= 1 &&
			r <= 12 &&
			n >= 1 &&
			s >= 0 &&
			s <= 23 &&
			i >= 0 &&
			i <= 59 &&
			o >= 0 &&
			o <= 59 &&
			a >= 0
		) {
			let e = new Date(Date.UTC(t, r - 1, n, s, i, o, a));
			if (e.getUTCDate() === n) return e;
		}
	}
	return new Date(e);
});
/**
 * @package superjson
 * @version 2.2.7
 * @source https://unpkg.com/superjson@2.2.7/dist/index.js
 * @license MIT
 */
/** @line 17 */
({
	method(object) {
		const output = walkRoot(object, this, this.dedupe);
		const res = {
			json: output.transformedValue,
		};
		if (output.annotations) {
			res.meta = {
				...res.meta,
				values: output.annotations,
			};
		}
		const equalityAnnotations = generateReferentialEqualityAnnotations(
			output.identities,
			this.dedupe,
		);
		if (equalityAnnotations) {
			res.meta = {
				...res.meta,
				referentialEqualities: equalityAnnotations,
			};
		}
		if (res.meta) res.meta.v = 1;
		return res;
	},
});
/** @line 17 */
({
	method(t) {
		let r = Ve(t, this, this.dedupe),
			n = { json: r.transformedValue };
		r.annotations && (n.meta = { ...n.meta, values: r.annotations });
		let i = Ce(r.identities, this.dedupe);
		return (i && (n.meta = { ...n.meta, referentialEqualities: i }), n.meta && (n.meta.v = 1), n);
	},
});
/** @line 39 */
({
	method(payload, options) {
		const { json, meta } = payload;
		let result = options?.inPlace ? json : copy(json);
		if (meta?.values) {
			result = applyValueAnnotations(result, meta.values, meta.v ?? 0, this);
		}
		if (meta?.referentialEqualities) {
			result = applyReferentialEqualityAnnotations(result, meta.referentialEqualities, meta.v ?? 0);
		}
		return result;
	},
});
/** @line 39 */
({
	method(t, r) {
		let { json: n, meta: i } = t,
			s = r?.inPlace ? n : E(n);
		return (
			i?.values && (s = Se(s, i.values, i.v ?? 0, this)),
			i?.referentialEqualities && (s = Pe(s, i.referentialEqualities, i.v ?? 0)),
			s
		);
	},
});
/**
 * @package superjson
 * @version 2.2.7
 * @source https://unpkg.com/superjson@2.2.7/dist/is.js
 * @license MIT
 */
/** @line 3 */
(payload) => {
	if (typeof payload !== "object" || payload === null) return false;
	if (payload === Object.prototype) return false;
	const prototype = Object.getPrototypeOf(payload);
	return prototype === null || prototype === Object.prototype;
};
/** @line 3 */
(e) => {
	if (typeof e != "object" || e === null || e === Object.prototype) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
};
/** @line 3 */
(e) => {
	if ("object" != typeof e || null === e || e === Object.prototype) return !1;
	let t = Object.getPrototypeOf(e);
	return null === t || t === Object.prototype;
};
/** @line 27 */
(payload) => {
	switch (typeof payload) {
		case "boolean":
		case "string":
		case "undefined":
		case "symbol":
			return true;
		case "number":
			return !isNaN(payload);
		case "object":
			return payload === null || hasSymbolTag(payload);
		case "function":
			return hasSymbolTag(payload);
		default:
			return false;
	}
};
/** @line 27 */
(e) => {
	switch (typeof e) {
		case "boolean":
		case "string":
		case "undefined":
		case "symbol":
			return !0;
		case "number":
			return !isNaN(e);
		case "object":
			return e === null || F(e);
		case "function":
			return F(e);
		default:
			return !1;
	}
};
/** @line 27 */
(e) => {
	switch (typeof e) {
		case "boolean":
		case "string":
		case "undefined":
		case "symbol":
			return !0;
		case "number":
			return !isNaN(e);
		case "object":
			return null === e || y(e);
		case "function":
			return y(e);
		default:
			return !1;
	}
};
/**
 * @package superjson
 * @version 2.2.7
 * @source https://unpkg.com/superjson@2.2.7/dist/pathstringifier.js
 * @license MIT
 */
/** @line 1 */
(key) =>
	key.indexOf("\\") === -1 && key.indexOf(".") === -1
		? key
		: key.replace(/\\/g, "\\\\").replace(/\./g, "\\.");
/** @line 1 */
(e) =>
	-1 === e.indexOf("\\") && -1 === e.indexOf(".")
		? e
		: e.replace(/\\/g, "\\\\").replace(/\./g, "\\.");
/** @line 9 */
(string) => {
	const result = [];
	let start = 0;
	for (;;) {
		const dot = string.indexOf(".", start);
		if (dot === -1) {
			result.push(start === 0 ? string : string.slice(start));
			return result;
		}
		result.push(string.slice(start, dot));
		start = dot + 1;
	}
};
/** @line 9 */
(e) => {
	let t = [],
		r = 0;
	for (;;) {
		let n = e.indexOf(".", r);
		if (n === -1) return (t.push(r === 0 ? e : e.slice(r)), t);
		(t.push(e.slice(r, n)), (r = n + 1));
	}
};
/** @line 22 */
(string, legacyPaths) => {
	if (typeof string === "string" && string.indexOf("\\") === -1) {
		return splitOnDots(string);
	}
	const result = [];
	let segment = "";
	for (let i = 0; i < string.length; i++) {
		let char = string.charAt(i);
		if (!legacyPaths && char === "\\") {
			const escaped = string.charAt(i + 1);
			if (escaped === "\\") {
				segment += "\\";
				i++;
				continue;
			} else if (escaped !== ".") {
				throw Error("invalid path");
			}
		}
		const isEscapedDot = char === "\\" && string.charAt(i + 1) === ".";
		if (isEscapedDot) {
			segment += ".";
			i++;
			continue;
		}
		const isEndOfSegment = char === ".";
		if (isEndOfSegment) {
			result.push(segment);
			segment = "";
			continue;
		}
		segment += char;
	}
	const lastSegment = segment;
	result.push(lastSegment);
	return result;
};
/** @line 22 */
(e, t) => {
	if (typeof e == "string" && e.indexOf("\\") === -1) return Be(e);
	let r = [],
		n = "";
	for (let s = 0; s < e.length; s++) {
		let o = e.charAt(s);
		if (!t && o === "\\") {
			let l = e.charAt(s + 1);
			if (l === "\\") {
				((n += "\\"), s++);
				continue;
			} else if (l !== ".") throw Error("invalid path");
		}
		if (o === "\\" && e.charAt(s + 1) === ".") {
			((n += "."), s++);
			continue;
		}
		if (o === ".") {
			(r.push(n), (n = ""));
			continue;
		}
		n += o;
	}
	let i = n;
	return (r.push(i), r);
};
/** @line 22 */
(e, t) => {
	if ("string" == typeof e && -1 === e.indexOf("\\")) {
		let t = [],
			r = 0;
		for (;;) {
			let n = e.indexOf(".", r);
			if (-1 === n) return (t.push(0 === r ? e : e.slice(r)), t);
			(t.push(e.slice(r, n)), (r = n + 1));
		}
		return;
	}
	let r = [],
		n = "";
	for (let s = 0; s < e.length; s++) {
		let i = e.charAt(s);
		if (!t && "\\" === i) {
			let t = e.charAt(s + 1);
			if ("\\" === t) {
				((n += "\\"), s++);
				continue;
			}
			if ("." !== t) throw Error("invalid path");
		}
		if ("\\" === i && "." === e.charAt(s + 1)) {
			((n += "."), s++);
			continue;
		}
		if ("." === i) {
			(r.push(n), (n = ""));
			continue;
		}
		n += i;
	}
	let s = n;
	return (r.push(s), r);
};
/**
 * @package superjson
 * @version 2.2.7
 * @source https://unpkg.com/superjson@2.2.7/dist/plainer.js
 * @license MIT
 */
/** @line 8 */
(function applyValueAnnotations(plain, annotations, version, superJson) {
	const legacyPaths = enableLegacyPaths(version);
	const apply = (node, path, tree, error) => {
		if (!tree) {
			return node;
		}
		const children = isArray(tree) ? tree[1] : tree;
		if (children) {
			let parent;
			let rest = [];
			if (!error) {
				try {
					[parent, rest] = walkDeep(node, path);
				} catch (e) {
					error = e;
				}
			}
			for (const key of Object.keys(children)) {
				apply(parent, [...rest, ...parsePath(key, legacyPaths)], children[key], error);
			}
		}
		if (!isArray(tree)) {
			return node;
		}
		if (error) {
			throw error;
		}
		return setDeep(node, path, (v) => untransformValue(v, tree[0], superJson));
	};
	return apply(plain, [], annotations);
});
/** @line 8 */
(function Se(e, t, r, n) {
	let i = Te(r),
		s = (o, c, f, l) => {
			if (!f) return o;
			let u = y(f) ? f[1] : f;
			if (u) {
				let d,
					C = [];
				if (!l)
					try {
						[d, C] = Ie(o, c);
					} catch (m) {
						l = m;
					}
				for (let m of Object.keys(u)) s(d, [...C, ...O(m, i)], u[m], l);
			}
			if (!y(f)) return o;
			if (l) throw l;
			return j(o, c, (d) => be(d, f[0], n));
		};
	return s(e, [], t);
});
/** @line 10 */
(node, path, tree, error) => {
	if (!tree) {
		return node;
	}
	const children = isArray(tree) ? tree[1] : tree;
	if (children) {
		let parent;
		let rest = [];
		if (!error) {
			try {
				[parent, rest] = walkDeep(node, path);
			} catch (e) {
				error = e;
			}
		}
		for (const key of Object.keys(children)) {
			apply(parent, [...rest, ...parsePath(key, legacyPaths)], children[key], error);
		}
	}
	if (!isArray(tree)) {
		return node;
	}
	if (error) {
		throw error;
	}
	return setDeep(node, path, (v) => untransformValue(v, tree[0], superJson));
};
/** @line 10 */
(o, c, f, l) => {
	if (!f) return o;
	let u = y(f) ? f[1] : f;
	if (u) {
		let d,
			C = [];
		if (!l)
			try {
				[d, C] = Ie(o, c);
			} catch (m) {
				l = m;
			}
		for (let m of Object.keys(u)) s(d, [...C, ...O(m, i)], u[m], l);
	}
	if (!y(f)) return o;
	if (l) throw l;
	return j(o, c, (d) => be(d, f[0], n));
};
/** @line 41 */
(function applyReferentialEqualityAnnotations(plain, annotations, version) {
	const legacyPaths = enableLegacyPaths(version);
	function apply(identicalPaths, path) {
		const object = getDeep(plain, parsePath(path, legacyPaths));
		identicalPaths
			.map((path2) => parsePath(path2, legacyPaths))
			.forEach((identicalObjectPath) => {
				plain = setDeep(plain, identicalObjectPath, () => object);
			});
	}
	if (isArray(annotations)) {
		const [root, other] = annotations;
		root.forEach((identicalPath) => {
			plain = setDeep(plain, parsePath(identicalPath, legacyPaths), () => plain);
		});
		if (other) {
			forEach(other, apply);
		}
	} else {
		forEach(annotations, apply);
	}
	return plain;
});
/** @line 41 */
(function Pe(e, t, r) {
	let n = Te(r);
	function i(s, o) {
		let c = Ae(e, O(o, n));
		s.map((f) => O(f, n)).forEach((f) => {
			e = j(e, f, () => c);
		});
	}
	if (y(t)) {
		let [s, o] = t;
		(s.forEach((c) => {
			e = j(e, O(c, n), () => e);
		}),
			o && v(o, i));
	} else v(t, i);
	return e;
});
/** @line 43 */
(function apply(identicalPaths, path) {
	const object = getDeep(plain, parsePath(path, legacyPaths));
	identicalPaths
		.map((path2) => parsePath(path2, legacyPaths))
		.forEach((identicalObjectPath) => {
			plain = setDeep(plain, identicalObjectPath, () => object);
		});
});
/** @line 65 */
(object, superJson) =>
	isPlainObject(object) ||
	isArray(object) ||
	isMap(object) ||
	isSet(object) ||
	isError(object) ||
	isInstanceOfRegisteredClass(object, superJson);
/** @line 71 */
(function generateReferentialEqualityAnnotations(identitites, dedupe) {
	const result = {};
	let rootEqualityPaths = void 0;
	identitites.forEach((paths) => {
		if (paths.length <= 1) {
			return;
		}
		if (!dedupe) {
			paths = paths.map((path) => path.map(String)).sort((a, b) => a.length - b.length);
		}
		const [representativePath, ...identicalPaths] = paths;
		if (representativePath.length === 0) {
			rootEqualityPaths = identicalPaths.map(stringifyPath);
		} else {
			result[stringifyPath(representativePath)] = identicalPaths.map(stringifyPath);
		}
	});
	if (rootEqualityPaths) {
		if (isEmptyObject(result)) {
			return [rootEqualityPaths];
		} else {
			return [rootEqualityPaths, result];
		}
	} else {
		return isEmptyObject(result) ? void 0 : result;
	}
});
/** @line 74 */
(paths) => {
	if (paths.length <= 1) {
		return;
	}
	if (!dedupe) {
		paths = paths.map((path) => path.map(String)).sort((a, b) => a.length - b.length);
	}
	const [representativePath, ...identicalPaths] = paths;
	if (representativePath.length === 0) {
		rootEqualityPaths = identicalPaths.map(stringifyPath);
	} else {
		result[stringifyPath(representativePath)] = identicalPaths.map(stringifyPath);
	}
};
/** @line 115 */
(class extends Object {
	constructor() {
		super(...arguments);
		this.more = void 0;
		this.done = false;
		this.value = void 0;
		this.annotations = void 0;
	}
});
/** @line 115 */
(class extends Object {
	constructor() {
		(super(...arguments),
			(this.more = void 0),
			(this.done = !1),
			(this.value = void 0),
			(this.annotations = void 0));
	}
});
/** @line 123 */
(node) => {
	const path = [];
	for (; node; node = node.parent) {
		if (node.key !== null) {
			path.push(node.key);
		}
	}
	return path.reverse();
};
/** @line 123 */
(e) => {
	let t = [];
	for (; e; e = e.parent) e.key !== null && t.push(e.key);
	return t.reverse();
};
/** @line 123 */
(e) => {
	let t = [];
	for (; e; e = e.parent) null !== e.key && t.push(e.key);
	return t.reverse();
};
/** @line 132 */
(seen) => {
	const paths = [toPath(seen)];
	seen.more?.forEach((node) => paths.push(toPath(node)));
	return paths;
};
/** @line 132 */
(e) => {
	let t = [ke(e)];
	return (e.more?.forEach((r) => t.push(ke(r))), t);
};
/** @line 149 */
(key) => {
	const length = key.length;
	if (length === 0 || length > 10) {
		return false;
	}
	for (let i = 0; i < length; i++) {
		const code = key.charCodeAt(i);
		if (code < 48 || code > 57) {
			return false;
		}
	}
	if (key.charCodeAt(0) === 48) {
		return length === 1;
	}
	return length < 10 || +key < 4294967295;
};
/** @line 149 */
(e) => {
	let t = e.length;
	if (t === 0 || t > 10) return !1;
	for (let r = 0; r < t; r++) {
		let n = e.charCodeAt(r);
		if (n < 48 || n > 57) return !1;
	}
	return e.charCodeAt(0) === 48 ? t === 1 : t < 10 || +e < 4294967295;
};
/** @line 149 */
(e) => {
	let t = e.length;
	if (0 === t || t > 10) return !1;
	for (let r = 0; r < t; r++) {
		let t = e.charCodeAt(r);
		if (t < 48 || t > 57) return !1;
	}
	return 48 === e.charCodeAt(0) ? 1 === t : t < 10 || 0xffffffff > +e;
};
/** @line 165 */
(function materialize(pending, prefix, out) {
	const { indices, rest } = pending;
	for (let i = 0; i < indices.length; i += 2) {
		out[prefix + indices[i]] = indices[i + 1];
	}
	for (let i = 0; i < rest.length; i += 2) {
		const value = rest[i + 1];
		if (value instanceof PendingAnnotations) {
			materialize(value, prefix + rest[i], out);
		} else {
			out[prefix + rest[i]] = value;
		}
	}
	return out;
});
/** @line 165 */
(function re(e, t, r) {
	let { indices: n, rest: i } = e;
	for (let s = 0; s < n.length; s += 2) r[t + n[s]] = n[s + 1];
	for (let s = 0; s < i.length; s += 2) {
		let o = i[s + 1];
		o instanceof x ? re(o, t + i[s], r) : (r[t + i[s]] = o);
	}
	return r;
});
/** @line 187 */
(function walk2(object, ctx, parent, key) {
	const primitive = isPrimitive(object);
	let seen;
	if (!primitive) {
		seen = ctx.seen.get(object);
		if (seen) {
			(seen.more ?? (seen.more = [])).push(new PathNode(parent, key));
			if (seen.done) {
				if (ctx.dedupe) {
					ctx.annotations = void 0;
					return null;
				}
				ctx.annotations = seen.annotations;
				return seen.value;
			}
			ctx.annotations = void 0;
			return isDeep(object, ctx.superJson) ? null : leaf(object, ctx, seen);
		}
		seen = new Seen(parent, key);
		ctx.seen.set(object, seen);
		parent = seen;
	}
	const plainContainer = !primitive && isPlainContainer(object);
	if (!plainContainer && !isDeep(object, ctx.superJson)) {
		return leaf(object, ctx, seen);
	}
	if (primitive && key !== null) {
		parent = new PathNode(parent, key);
	}
	const transformationResult = plainContainer
		? transformRegisteredValue(object, ctx.superJson)
		: transformValue(object, ctx.superJson);
	const transformed = transformationResult?.value ?? object;
	const transformedValue = isArray(transformed) ? [] : {};
	let inner;
	const keys = Object.keys(transformed);
	for (let i = 0; i < keys.length; i++) {
		const index = keys[i];
		if (index === "__proto__" || index === "constructor" || index === "prototype") {
			throw new Error(
				`Detected property ${index}. This is a prototype pollution risk, please remove it from your object.`,
			);
		}
		transformedValue[index] = walk2(transformed[index], ctx, parent, index);
		const childAnnotations = ctx.annotations;
		if (childAnnotations !== void 0) {
			inner ?? (inner = new PendingAnnotations());
			const escaped = escapeKey(index);
			if (childAnnotations instanceof PendingAnnotations) {
				inner.rest.push(escaped + ".", childAnnotations);
			} else if (isArrayIndex(escaped)) {
				inner.indices.push(escaped, childAnnotations);
			} else {
				inner.rest.push(escaped, childAnnotations);
			}
		}
	}
	const annotations = inner
		? transformationResult
			? [transformationResult.type, materialize(inner, "", {})]
			: inner
		: transformationResult
			? [transformationResult.type]
			: void 0;
	return finish(ctx, seen, transformedValue, annotations);
});
/** @line 187 */
(function Ne(e, t, r, n) {
	let i = ce(e),
		s;
	if (!i) {
		if (((s = t.seen.get(e)), s))
			return (
				(s.more ?? (s.more = [])).push(new P(r, n)),
				s.done
					? t.dedupe
						? ((t.annotations = void 0), null)
						: ((t.annotations = s.annotations), s.value)
					: ((t.annotations = void 0), xe(e, t.superJson) ? null : Oe(e, t, s))
			);
		((s = new ee(r, n)), t.seen.set(e, s), (r = s));
	}
	let o = !i && Xe(e);
	if (!o && !xe(e, t.superJson)) return Oe(e, t, s);
	i && n !== null && (r = new P(r, n));
	let c = o ? W(e, t.superJson) : X(e, t.superJson),
		f = c?.value ?? e,
		l = y(f) ? [] : {},
		u,
		d = Object.keys(f);
	for (let m = 0; m < d.length; m++) {
		let g = d[m];
		if (g === "__proto__" || g === "constructor" || g === "prototype")
			throw new Error(
				`Detected property ${g}. This is a prototype pollution risk, please remove it from your object.`,
			);
		l[g] = Ne(f[g], t, r, g);
		let k = t.annotations;
		if (k !== void 0) {
			u ?? (u = new x());
			let N = H(g);
			k instanceof x ? u.rest.push(N + ".", k) : Qe(N) ? u.indices.push(N, k) : u.rest.push(N, k);
		}
	}
	let C = u ? (c ? [c.type, re(u, "", {})] : u) : c ? [c.type] : void 0;
	return te(t, s, l, C);
});
/** @line 257 */
(function leaf(object, ctx, seen) {
	const transformed = transformValue(object, ctx.superJson);
	return transformed
		? finish(ctx, seen, transformed.value, [transformed.type])
		: finish(ctx, seen, object, void 0);
});
/** @line 263 */
(function finish(ctx, seen, value, annotations) {
	if (seen) {
		seen.done = true;
		seen.value = value;
		seen.annotations = annotations;
	}
	ctx.annotations = annotations;
	return value;
});
/** @line 263 */
(function te(e, t, r, n) {
	return (t && ((t.done = !0), (t.value = r), (t.annotations = n)), (e.annotations = n), r);
});
/** @line 272 */
(function walkRoot(object, superJson, dedupe) {
	const ctx = {
		superJson,
		dedupe,
		seen: /* @__PURE__ */ new Map(),
		annotations: void 0,
	};
	const transformedValue = walk2(object, ctx, null, null);
	const identities = /* @__PURE__ */ new Map();
	ctx.seen.forEach((seen, value) => {
		if (seen.more) {
			identities.set(value, pathsOf(seen));
		}
	});
	return {
		transformedValue,
		annotations: toRecord(ctx.annotations),
		identities,
	};
});
/** @line 272 */
(function Ve(e, t, r) {
	let n = { superJson: t, dedupe: r, seen: new Map(), annotations: void 0 },
		i = Ne(e, n, null, null),
		s = new Map();
	return (
		n.seen.forEach((o, c) => {
			o.more && s.set(c, Ge(o));
		}),
		{ transformedValue: i, annotations: We(n.annotations), identities: s }
	);
});
/** @line 281 */
(e, t) => {
	let r;
	e.more && i.set(t, ((r = [en(e)]), e.more?.forEach((e) => r.push(en(e))), r));
};
/**
 * @package superjson
 * @version 2.2.7
 * @source https://unpkg.com/superjson@2.2.7/dist/registry.js
 * @license MIT
 */
/** @line 7 */
({
	method(value, identifier) {
		if (this.kv.getByValue(value)) {
			return;
		}
		if (!identifier) {
			identifier = this.generateIdentifier(value);
		}
		this.kv.set(identifier, value);
	},
});
/**
 * @package superjson
 * @version 2.2.7
 * @source https://unpkg.com/superjson@2.2.7/dist/transformer.js
 * @license MIT
 */
/** @line 21 */
(v, superJson) => {
	const baseError = {
		name: v.name,
		message: v.message,
	};
	if ("cause" in v) {
		baseError.cause = v.cause;
	}
	superJson.allowedErrorProps.forEach((prop) => {
		baseError[prop] = v[prop];
	});
	return baseError;
};
/** @line 21 */
(e, t) => {
	let r = { name: e.name, message: e.message };
	return (
		"cause" in e && (r.cause = e.cause),
		t.allowedErrorProps.forEach((n) => {
			r[n] = e[n];
		}),
		r
	);
};
/** @line 33 */
(v, superJson) => {
	const e = "cause" in v ? new Error(v.message, { cause: v.cause }) : new Error(v.message);
	e.name = v.name;
	e.stack = v.stack;
	superJson.allowedErrorProps.forEach((prop) => {
		e[prop] = v[prop];
	});
	return e;
};
/** @line 33 */
(e, t) => {
	let r = "cause" in e ? new Error(e.message, { cause: e.cause }) : new Error(e.message);
	return (
		(r.name = e.name),
		(r.stack = e.stack),
		t.allowedErrorProps.forEach((n) => {
			r[n] = e[n];
		}),
		r
	);
};
/** @line 33 */
(e, t) => {
	let r = "cause" in e ? Error(e.message, { cause: e.cause }) : Error(e.message);
	return (
		(r.name = e.name),
		(r.stack = e.stack),
		t.allowedErrorProps.forEach((t) => {
			r[t] = e[t];
		}),
		r
	);
};
/** @line 78 */
(s, superJson) => {
	if (superJson.symbolRegistry.size > 0 && isSymbol(s)) {
		const isRegistered = !!superJson.symbolRegistry.getIdentifier(s);
		return isRegistered;
	}
	return false;
};
/** @line 117 */
(v) =>
	[...v].map((n) => {
		if (typeof n === "bigint") {
			return n.toString();
		}
		if (typeof n === "number") {
			if (Number.isNaN(n)) return "NaN";
			if (n === Infinity) return "Infinity";
			if (n === -Infinity) return "-Infinity";
			if (n === 0 && 1 / n === -Infinity) return "-0";
		}
		return n;
	});
/** @line 117 */
(e) =>
	[...e].map((t) => {
		if (typeof t == "bigint") return t.toString();
		if (typeof t == "number") {
			if (Number.isNaN(t)) return "NaN";
			if (t === 1 / 0) return "Infinity";
			if (t === -1 / 0) return "-Infinity";
			if (t === 0 && 1 / t === -1 / 0) return "-0";
		}
		return t;
	});
/** @line 117 */
(e) =>
	[...e].map((e) => {
		if ("bigint" == typeof e) return e.toString();
		if ("number" == typeof e) {
			if (Number.isNaN(e)) return "NaN";
			if (1 / 0 === e) return "Infinity";
			if (-1 / 0 === e) return "-Infinity";
			if (0 === e && 1 / e == -1 / 0) return "-0";
		}
		return e;
	});
/** @line 117 */
(n) => {
	if (typeof n === "bigint") {
		return n.toString();
	}
	if (typeof n === "number") {
		if (Number.isNaN(n)) return "NaN";
		if (n === Infinity) return "Infinity";
		if (n === -Infinity) return "-Infinity";
		if (n === 0 && 1 / n === -Infinity) return "-0";
	}
	return n;
};
/** @line 117 */
(t) => {
	if (typeof t == "bigint") return t.toString();
	if (typeof t == "number") {
		if (Number.isNaN(t)) return "NaN";
		if (t === 1 / 0) return "Infinity";
		if (t === -1 / 0) return "-Infinity";
		if (t === 0 && 1 / t === -1 / 0) return "-0";
	}
	return t;
};
/** @line 117 */
(e) => {
	if ("bigint" == typeof e) return e.toString();
	if ("number" == typeof e) {
		if (Number.isNaN(e)) return "NaN";
		if (1 / 0 === e) return "Infinity";
		if (-1 / 0 === e) return "-Infinity";
		if (0 === e && 1 / e == -1 / 0) return "-0";
	}
	return e;
};
/** @line 137 */
(v, a) => {
	const bigIntCtor = bigIntConstructorToName[a[1]];
	if (bigIntCtor) {
		const values2 = v.map((n) => BigInt(n));
		return new bigIntCtor(values2);
	}
	const ctor = constructorToName[a[1]];
	if (!ctor) {
		throw new Error("Trying to deserialize unknown typed array");
	}
	const values = v.map((n) => {
		if (n === "NaN") return NaN;
		if (n === "Infinity") return Infinity;
		if (n === "-Infinity") return -Infinity;
		if (n === "-0") return -0;
		return n;
	});
	return new ctor(values);
};
/** @line 137 */
(e, t) => {
	let r = G[t[1]];
	if (r) {
		let s = e.map((o) => BigInt(o));
		return new r(s);
	}
	let n = _e[t[1]];
	if (!n) throw new Error("Trying to deserialize unknown typed array");
	let i = e.map((s) =>
		s === "NaN" ? NaN : s === "Infinity" ? 1 / 0 : s === "-Infinity" ? -1 / 0 : s === "-0" ? -0 : s,
	);
	return new n(i);
};
/** @line 137 */
(e, t) => {
	let r = O[t[1]];
	if (r) return new r(e.map((e) => BigInt(e)));
	let n = T[t[1]];
	if (!n) throw Error("Trying to deserialize unknown typed array");
	return new n(
		e.map((e) =>
			"NaN" === e
				? 0 / 0
				: "Infinity" === e
					? 1 / 0
					: "-Infinity" === e
						? -1 / 0
						: "-0" === e
							? -0
							: e,
		),
	);
};
/** @line 148 */
(n) => {
	if (n === "NaN") return NaN;
	if (n === "Infinity") return Infinity;
	if (n === "-Infinity") return -Infinity;
	if (n === "-0") return -0;
	return n;
};
/** @line 148 */
(s) =>
	s === "NaN" ? NaN : s === "Infinity" ? 1 / 0 : s === "-Infinity" ? -1 / 0 : s === "-0" ? -0 : s;
/** @line 148 */
(e) =>
	"NaN" === e ? 0 / 0 : "Infinity" === e ? 1 / 0 : "-Infinity" === e ? -1 / 0 : "-0" === e ? -0 : e;
/** @line 161 */
(function isInstanceOfRegisteredClass(potentialClass, superJson) {
	if (superJson.classRegistry.size > 0 && potentialClass?.constructor) {
		const isRegistered = !!superJson.classRegistry.getIdentifier(potentialClass.constructor);
		return isRegistered;
	}
	return false;
});
/** @line 171 */
(clazz, superJson) => {
	const allowedProps = superJson.classRegistry.getAllowedProps(clazz.constructor);
	if (!allowedProps) {
		return { ...clazz };
	}
	const result = {};
	allowedProps.forEach((prop) => {
		result[prop] = clazz[prop];
	});
	return result;
};
/** @line 181 */
(v, a, superJson) => {
	const clazz = superJson.classRegistry.getValue(a[1]);
	if (!clazz) {
		throw new Error(
			`Trying to deserialize unknown class '${a[1]}' - check https://github.com/blitz-js/superjson/issues/116#issuecomment-773996564`,
		);
	}
	return Object.assign(Object.create(clazz.prototype), v);
};
/** @line 196 */
(v, a, superJson) => {
	const transformer = superJson.customTransformerRegistry.findByName(a[1]);
	if (!transformer) {
		throw new Error("Trying to deserialize unknown custom value");
	}
	return transformer.deserialize(v);
};
/** @line 212 */
(value, superJson) => {
	if (classRule.isApplicable(value, superJson)) {
		return {
			value: classRule.transform(value, superJson),
			type: classRule.annotation(value, superJson),
		};
	}
	if (symbolRule.isApplicable(value, superJson)) {
		return {
			value: symbolRule.transform(value, superJson),
			type: symbolRule.annotation(value, superJson),
		};
	}
	if (superJson.customTransformerRegistry.size > 0) {
		const transformer = superJson.customTransformerRegistry.findApplicable(value);
		if (transformer) {
			return {
				value: transformer.serialize(value),
				type: ["custom", transformer.name],
			};
		}
	}
	return void 0;
};
/** @line 212 */
(e, t) => {
	if (K.isApplicable(e, t)) return { value: K.transform(e, t), type: K.annotation(e, t) };
	if (_.isApplicable(e, t)) return { value: _.transform(e, t), type: _.annotation(e, t) };
	if (t.customTransformerRegistry.size > 0) {
		let r = t.customTransformerRegistry.findApplicable(e);
		if (r) return { value: r.serialize(e), type: ["custom", r.name] };
	}
};
/** @line 236 */
(value, superJson) => {
	const registered = transformRegisteredValue(value, superJson);
	if (registered) {
		return registered;
	}
	switch (typeof value) {
		case "undefined":
			return applySimple(undefinedRule, value, superJson);
		case "bigint":
			return applySimple(bigintRule, value, superJson);
		case "number":
			if (nonFiniteRule.isApplicable(value, superJson)) {
				return applySimple(nonFiniteRule, value, superJson);
			}
			if (negativeZeroRule.isApplicable(value, superJson)) {
				return applySimple(negativeZeroRule, value, superJson);
			}
			return void 0;
		case "object":
		case "function": {
			if (value === null) {
				return void 0;
			}
			if (typedArrayRule.isApplicable(value, superJson)) {
				return {
					value: typedArrayRule.transform(value, superJson),
					type: typedArrayRule.annotation(value, superJson),
				};
			}
			for (let i = 0; i < objectRules.length; i++) {
				if (objectRules[i].isApplicable(value, superJson)) {
					return applySimple(objectRules[i], value, superJson);
				}
			}
			return void 0;
		}
		default:
			return void 0;
	}
};
/** @line 236 */
(e, t) => {
	let r = W(e, t);
	if (r) return r;
	switch (typeof e) {
		case "undefined":
			return S(Ke, e, t);
		case "bigint":
			return S(qe, e, t);
		case "number":
			return me.isApplicable(e, t) ? S(me, e, t) : ge.isApplicable(e, t) ? S(ge, e, t) : void 0;
		case "object":
		case "function": {
			if (e === null) return;
			if (M.isApplicable(e, t)) return { value: M.transform(e, t), type: M.annotation(e, t) };
			for (let n = 0; n < Y.length; n++) if (Y[n].isApplicable(e, t)) return S(Y[n], e, t);
			return;
		}
		default:
			return;
	}
};
/** @line 236 */
(e, t) => {
	let r = L(e, t);
	if (r) return r;
	switch (typeof e) {
		case "undefined":
			return K(S, e, t);
		case "bigint":
			return K(P, e, t);
		case "number":
			if (V.isApplicable(e, t)) return K(V, e, t);
			if (M.isApplicable(e, t)) return K(M, e, t);
			return;
		case "object":
		case "function":
			if (null === e) return;
			if (j.isApplicable(e, t)) return { value: j.transform(e, t), type: j.annotation(e, t) };
			for (let r = 0; r < J.length; r++) if (J[r].isApplicable(e, t)) return K(J[r], e, t);
			return;
		default:
			return;
	}
};
/** @line 280 */
(json, type, superJson) => {
	if (isArray(type)) {
		switch (type[0]) {
			case "symbol":
				return symbolRule.untransform(json, type, superJson);
			case "class":
				return classRule.untransform(json, type, superJson);
			case "custom":
				return customRule.untransform(json, type, superJson);
			case "typed-array":
				return typedArrayRule.untransform(json, type, superJson);
			default:
				throw new Error("Unknown transformation: " + type);
		}
	} else {
		const transformation = simpleRulesByAnnotation[type];
		if (!transformation) {
			throw new Error("Unknown transformation: " + type);
		}
		return transformation.untransform(json, superJson);
	}
};
/**
 * @package superjson
 * @version 2.2.7
 * @source https://unpkg.com/superjson@2.2.7/dist/util.js
 * @license MIT
 */
/** @line 2 */
(function forEach(record, run) {
	const keys = Object.keys(record);
	for (let i = 0; i < keys.length; i++) {
		run(record[keys[i]], keys[i]);
	}
});
/** @line 2 */
(function v(e, t) {
	let r = Object.keys(e);
	for (let n = 0; n < r.length; n++) t(e[r[n]], r[n]);
});
/** @line 16 */
(function copy(target) {
	if (typeof target !== "object" || target === null) {
		return target;
	}
	if (Symbol.toStringTag in target) {
		const type = getType(target);
		if (type === "Array") {
			return target.map(copy);
		}
		return type === "Object" ? copyObject(target) : target;
	}
	if (isArray(target)) {
		return target.map(copy);
	}
	return copyObject(target);
});
/** @line 16 */
(function E(e) {
	if (typeof e != "object" || e === null) return e;
	if (Symbol.toStringTag in e) {
		let t = Ye(e);
		return t === "Array" ? e.map(E) : t === "Object" ? Re(e) : e;
	}
	return y(e) ? e.map(E) : Re(e);
});
/** @line 16 */
(function Y(e) {
	if ("object" != typeof e || null === e) return e;
	if (Symbol.toStringTag in e) {
		let t = Object.prototype.toString.call(e).slice(8, -1);
		return "Array" === t ? e.map(Y) : "Object" === t ? Z(e) : e;
	}
	return f(e) ? e.map(Y) : Z(e);
});
/** @line 32 */
(function copyObject(target) {
	const prototype = Object.getPrototypeOf(target);
	if (prototype !== Object.prototype || prototype.constructor !== Object) {
		return target;
	}
	const result = {};
	const keys = Object.keys(target);
	for (let i = 0; i < keys.length; i++) {
		const key = keys[i];
		if (key !== "__proto__") {
			result[key] = copy(target[key]);
		}
	}
	const symbols = Object.getOwnPropertySymbols(target);
	for (let i = 0; i < symbols.length; i++) {
		if (Object.prototype.propertyIsEnumerable.call(target, symbols[i])) {
			result[symbols[i]] = copy(target[symbols[i]]);
		}
	}
	return result;
});
/** @line 32 */
(function Re(e) {
	let t = Object.getPrototypeOf(e);
	if (t !== Object.prototype || t.constructor !== Object) return e;
	let r = {},
		n = Object.keys(e);
	for (let s = 0; s < n.length; s++) {
		let o = n[s];
		o !== "__proto__" && (r[o] = E(e[o]));
	}
	let i = Object.getOwnPropertySymbols(e);
	for (let s = 0; s < i.length; s++)
		Object.prototype.propertyIsEnumerable.call(e, i[s]) && (r[i[s]] = E(e[i[s]]));
	return r;
});
/** @line 32 */
(function Z(e) {
	let t = Object.getPrototypeOf(e);
	if (t !== Object.prototype || t.constructor !== Object) return e;
	let r = {},
		n = Object.keys(e);
	for (let t = 0; t < n.length; t++) {
		let s = n[t];
		"__proto__" !== s && (r[s] = Y(e[s]));
	}
	let s = Object.getOwnPropertySymbols(e);
	for (let t = 0; t < s.length; t++)
		Object.prototype.propertyIsEnumerable.call(e, s[t]) && (r[s[t]] = Y(e[s[t]]));
	return r;
});
