// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package markdown-it
 * @version 15.1.1
 * @source https://unpkg.com/markdown-it@15.1.1/dist/markdown-it.mjs
 * @license MIT
 */
/** @line 9 */
(all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all)
		__defProp2(target, name, {
			get: all[name],
			enumerable: true,
		});
	if (!(flags & 1)) __defProp2(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
/** @line 9 */
(e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var s in e) ut(n, s, { get: e[s], enumerable: !0 });
	return (
		t & 1 || ut(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n)
	);
};
/** @line 9 */
(e, t) => {
	let r = Object.setPrototypeOf({}, null);
	for (var n in e) ed(r, n, { get: e[n], enumerable: !0 });
	return (
		1 & t || ed(r, Symbol.toStringTag, { value: "Module" }), 2 & t ? r : Object.preventExtensions(r)
	);
};
/** @line 42 */
(function callable(cls) {
	const wrapper = function (...args) {
		return Reflect.construct(cls, args, new.target && new.target !== wrapper ? new.target : cls);
	};
	Object.defineProperty(wrapper, "name", { value: cls.name });
	Object.setPrototypeOf(wrapper, cls);
	wrapper.prototype = cls.prototype;
	return wrapper;
});
/** @line 42 */
(function xt(e) {
	let t = function (...n) {
		return Reflect.construct(e, n, new.target && new.target !== t ? new.target : e);
	};
	return (
		Object.defineProperty(t, "name", { value: e.name }),
		Object.setPrototypeOf(t, e),
		(t.prototype = e.prototype),
		t
	);
});
/** @line 60 */
(function isValidEntityCode(c) {
	if (c >= 55296 && c <= 57343) return false;
	if (c >= 64976 && c <= 65007) return false;
	if ((c & 65535) === 65535 || (c & 65535) === 65534) return false;
	if (c >= 0 && c <= 8) return false;
	if (c === 11) return false;
	if (c >= 14 && c <= 31) return false;
	if (c >= 127 && c <= 159) return false;
	if (c > 1114111) return false;
	return true;
});
/** @line 60 */
(function Te(e) {
	return !(
		(e >= 55296 && e <= 57343) ||
		(e >= 64976 && e <= 65007) ||
		(e & 65535) === 65535 ||
		(e & 65535) === 65534 ||
		(e >= 0 && e <= 8) ||
		e === 11 ||
		(e >= 14 && e <= 31) ||
		(e >= 127 && e <= 159) ||
		e > 1114111
	);
});
/** @line 60 */
(function ek(e) {
	return (
		(!(e >= 55296) || !(e <= 57343)) &&
		(!(e >= 64976) || !(e <= 65007)) &&
		(65535 & e) != 65535 &&
		(65535 & e) != 65534 &&
		(!(e >= 0) || !(e <= 8)) &&
		11 !== e &&
		(!(e >= 14) || !(e <= 31)) &&
		(!(e >= 127) || !(e <= 159)) &&
		!(e > 1114111) &&
		!0
	);
});
/** @line 75 */
(function fromCodePoint(c) {
	if (c > 65535) {
		c -= 65536;
		const surrogate1 = 55296 + (c >> 10);
		const surrogate2 = 56320 + (c & 1023);
		return String.fromCharCode(surrogate1, surrogate2);
	}
	return String.fromCharCode(c);
});
/** @line 75 */
(function V(e) {
	if (e > 65535) {
		e -= 65536;
		let t = 55296 + (e >> 10),
			n = 56320 + (e & 1023);
		return String.fromCharCode(t, n);
	}
	return String.fromCharCode(e);
});
/** @line 75 */
(function eb(e) {
	return e > 65535
		? String.fromCharCode(55296 + ((e -= 65536) >> 10), 56320 + (1023 & e))
		: String.fromCharCode(e);
});
/** @line 87 */
(function replaceEntityPattern(match, name) {
	if (name.charCodeAt(0) === 35 && DIGITAL_ENTITY_TEST_RE.test(name)) {
		const code2 =
			name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
		if (isValidEntityCode(code2)) return fromCodePoint(code2);
		return match;
	}
	const decoded = decodeHTMLStrict(match);
	if (decoded !== match) return decoded;
	return match;
});
/** @line 87 */
(function yn(e, t) {
	if (t.charCodeAt(0) === 35 && Fn.test(t)) {
		let s = t[1].toLowerCase() === "x" ? parseInt(t.slice(2), 16) : parseInt(t.slice(1), 10);
		return Te(s) ? V(s) : e;
	}
	let n = ce(e);
	return n !== e ? n : e;
});
/** @line 106 */
(function unescapeAll(str) {
	if (str.indexOf("\\") < 0 && str.indexOf("&") < 0) return str;
	return str.replace(UNESCAPE_ALL_RE, function (match, escaped, entity2) {
		if (escaped) return escaped;
		return replaceEntityPattern(match, entity2);
	});
});
/** @line 106 */
(function q(e) {
	return e.indexOf("\\") < 0 && e.indexOf("&") < 0
		? e
		: e.replace(En, function (t, n, s) {
				return n || yn(t, s);
			});
});
/** @line 106 */
(function eA(e) {
	return 0 > e.indexOf("\\") && 0 > e.indexOf("&")
		? e
		: e.replace(eC, function (e, t, r) {
				if (t) return t;
				if (35 === r.charCodeAt(0) && eD.test(r)) {
					let t = "x" === r[1].toLowerCase() ? parseInt(r.slice(2), 16) : parseInt(r.slice(1), 10);
					return ek(t) ? eb(t) : e;
				}
				let n = K(e);
				return n !== e ? n : e;
			});
});
/** @line 108 */
(function (e, t, r) {
	if (t) return t;
	if (35 === r.charCodeAt(0) && eD.test(r)) {
		let t = "x" === r[1].toLowerCase() ? parseInt(r.slice(2), 16) : parseInt(r.slice(1), 10);
		return ek(t) ? eb(t) : e;
	}
	let n = K(e);
	return n !== e ? n : e;
});
/** @line 147 */
(function isWhiteSpace(code2) {
	if (code2 >= 8192 && code2 <= 8202) return true;
	switch (code2) {
		case 9:
		case 10:
		case 11:
		case 12:
		case 13:
		case 32:
		case 160:
		case 5760:
		case 8239:
		case 8287:
		case 12288:
			return true;
	}
	return false;
});
/** @line 147 */
(function Q(e) {
	if (e >= 8192 && e <= 8202) return !0;
	switch (e) {
		case 9:
		case 10:
		case 11:
		case 12:
		case 13:
		case 32:
		case 160:
		case 5760:
		case 8239:
		case 8287:
		case 12288:
			return !0;
	}
	return !1;
});
/** @line 188 */
(function isMdAsciiPunct(ch) {
	switch (ch) {
		case 33:
		case 34:
		case 35:
		case 36:
		case 37:
		case 38:
		case 39:
		case 40:
		case 41:
		case 42:
		case 43:
		case 44:
		case 45:
		case 46:
		case 47:
		case 58:
		case 59:
		case 60:
		case 61:
		case 62:
		case 63:
		case 64:
		case 91:
		case 92:
		case 93:
		case 94:
		case 95:
		case 96:
		case 123:
		case 124:
		case 125:
		case 126:
			return true;
		default:
			return false;
	}
});
/** @line 188 */
(function vt(e) {
	switch (e) {
		case 33:
		case 34:
		case 35:
		case 36:
		case 37:
		case 38:
		case 39:
		case 40:
		case 41:
		case 42:
		case 43:
		case 44:
		case 45:
		case 46:
		case 47:
		case 58:
		case 59:
		case 60:
		case 61:
		case 62:
		case 63:
		case 64:
		case 91:
		case 92:
		case 93:
		case 94:
		case 95:
		case 96:
		case 123:
		case 124:
		case 125:
		case 126:
			return !0;
		default:
			return !1;
	}
});
/** @line 237 */
(function asciiTrim(str) {
	let start = 0;
	for (; start < str.length; start++) if (!isAsciiTrimmable(str.charCodeAt(start))) break;
	let end = str.length - 1;
	for (; end >= start; end--) if (!isAsciiTrimmable(str.charCodeAt(end))) break;
	return str.slice(start, end + 1);
});
/** @line 237 */
(function re(e) {
	let t = 0;
	for (; t < e.length && ct(e.charCodeAt(t)); t++);
	let n = e.length - 1;
	for (; n >= t && ct(e.charCodeAt(n)); n--);
	return e.slice(t, n + 1);
});
/** @line 254 */
(function parseLinkLabel(state, start, disableNested) {
	let level, found, marker, prevPos;
	const max = state.posMax;
	const oldPos = state.pos;
	state.pos = start + 1;
	level = 1;
	while (state.pos < max) {
		marker = state.src.charCodeAt(state.pos);
		if (marker === 93) {
			level--;
			if (level === 0) {
				found = true;
				break;
			}
		}
		prevPos = state.pos;
		state.md.inline.skipToken(state);
		if (marker === 91) {
			if (prevPos === state.pos - 1) level++;
			else if (disableNested) {
				state.pos = oldPos;
				return -1;
			}
		}
	}
	let labelEnd = -1;
	if (found) labelEnd = state.pos;
	state.pos = oldPos;
	return labelEnd;
});
/** @line 254 */
(function Jn(e, t, n) {
	let s,
		i,
		r,
		u,
		o = e.posMax,
		c = e.pos;
	for (e.pos = t + 1, s = 1; e.pos < o;) {
		if (((r = e.src.charCodeAt(e.pos)), r === 93 && (s--, s === 0))) {
			i = !0;
			break;
		}
		if (((u = e.pos), e.md.inline.skipToken(e), r === 91)) {
			if (u === e.pos - 1) s++;
			else if (n) return ((e.pos = c), -1);
		}
	}
	let a = -1;
	return (i && (a = e.pos), (e.pos = c), a);
});
/** @line 254 */
(function eW(e, t, r) {
	let n,
		s,
		a,
		i,
		u = e.posMax,
		l = e.pos;
	for (e.pos = t + 1, n = 1; e.pos < u;) {
		if (93 === (a = e.src.charCodeAt(e.pos)) && 0 == --n) {
			s = !0;
			break;
		}
		if (((i = e.pos), e.md.inline.skipToken(e), 91 === a)) {
			if (i === e.pos - 1) n++;
			else if (r) return ((e.pos = l), -1);
		}
	}
	let o = -1;
	return (s && (o = e.pos), (e.pos = l), o);
});
/** @line 286 */
(function parseLinkDestination(str, start, max) {
	let code2;
	let pos = start;
	const result = {
		ok: false,
		pos: 0,
		str: "",
	};
	if (str.charCodeAt(pos) === 60) {
		pos++;
		while (pos < max) {
			code2 = str.charCodeAt(pos);
			if (code2 === 10) return result;
			if (code2 === 60) return result;
			if (code2 === 62) {
				result.pos = pos + 1;
				result.str = unescapeAll(str.slice(start + 1, pos));
				result.ok = true;
				return result;
			}
			if (code2 === 92 && pos + 1 < max) {
				pos += 2;
				continue;
			}
			pos++;
		}
		return result;
	}
	let level = 0;
	while (pos < max) {
		code2 = str.charCodeAt(pos);
		if (code2 === 32) break;
		if (code2 < 32 || code2 === 127) break;
		if (code2 === 92 && pos + 1 < max) {
			if (str.charCodeAt(pos + 1) === 32) {
				pos++;
				continue;
			}
			pos += 2;
			continue;
		}
		if (code2 === 40) {
			level++;
			if (level > 32) return result;
		}
		if (code2 === 41) {
			if (level === 0) break;
			level--;
		}
		pos++;
	}
	if (start === pos) return result;
	if (level !== 0) return result;
	result.str = unescapeAll(str.slice(start, pos));
	result.pos = pos;
	result.ok = true;
	return result;
});
/** @line 286 */
(function Nn(e, t, n) {
	let s,
		i = t,
		r = { ok: !1, pos: 0, str: "" };
	if (e.charCodeAt(i) === 60) {
		for (i++; i < n;) {
			if (((s = e.charCodeAt(i)), s === 10 || s === 60)) return r;
			if (s === 62) return ((r.pos = i + 1), (r.str = q(e.slice(t + 1, i))), (r.ok = !0), r);
			if (s === 92 && i + 1 < n) {
				i += 2;
				continue;
			}
			i++;
		}
		return r;
	}
	let u = 0;
	for (; i < n && ((s = e.charCodeAt(i)), !(s === 32 || s < 32 || s === 127));) {
		if (s === 92 && i + 1 < n) {
			if (e.charCodeAt(i + 1) === 32) {
				i++;
				continue;
			}
			i += 2;
			continue;
		}
		if (s === 40 && (u++, u > 32)) return r;
		if (s === 41) {
			if (u === 0) break;
			u--;
		}
		i++;
	}
	return (t === i || u !== 0 || ((r.str = q(e.slice(t, i))), (r.pos = i), (r.ok = !0)), r);
});
/** @line 286 */
(function eU(e, t, r) {
	let n,
		s = t,
		a = { ok: !1, pos: 0, str: "" };
	if (60 === e.charCodeAt(s)) {
		for (s++; s < r && 10 !== (n = e.charCodeAt(s)) && 60 !== n;) {
			if (62 === n) {
				((a.pos = s + 1), (a.str = eA(e.slice(t + 1, s))), (a.ok = !0));
				break;
			}
			if (92 === n && s + 1 < r) {
				s += 2;
				continue;
			}
			s++;
		}
		return a;
	}
	let i = 0;
	for (; s < r && 32 !== (n = e.charCodeAt(s)) && !(n < 32) && 127 !== n;) {
		if (92 === n && s + 1 < r) {
			if (32 === e.charCodeAt(s + 1)) {
				s++;
				continue;
			}
			s += 2;
			continue;
		}
		if (40 === n && ++i > 32) return a;
		if (41 === n) {
			if (0 === i) break;
			i--;
		}
		s++;
	}
	return (t === s || 0 !== i || ((a.str = eA(e.slice(t, s))), (a.pos = s), (a.ok = !0)), a);
});
/** @line 351 */
(function parseLinkTitle(str, start, max, prev_state) {
	let code2;
	let pos = start;
	const state = {
		ok: false,
		can_continue: false,
		pos: 0,
		str: "",
		marker: 0,
	};
	if (prev_state) {
		state.str = prev_state.str;
		state.marker = prev_state.marker;
	} else {
		if (pos >= max) return state;
		let marker = str.charCodeAt(pos);
		if (marker !== 34 && marker !== 39 && marker !== 40) return state;
		start++;
		pos++;
		if (marker === 40) marker = 41;
		state.marker = marker;
	}
	while (pos < max) {
		code2 = str.charCodeAt(pos);
		if (code2 === state.marker) {
			state.pos = pos + 1;
			state.str += unescapeAll(str.slice(start, pos));
			state.ok = true;
			return state;
		} else if (code2 === 40 && state.marker === 41) return state;
		else if (code2 === 92 && pos + 1 < max) pos++;
		pos++;
	}
	state.can_continue = true;
	state.str += unescapeAll(str.slice(start, pos));
	return state;
});
/** @line 351 */
(function Pn(e, t, n, s) {
	let i,
		r = t,
		u = { ok: !1, can_continue: !1, pos: 0, str: "", marker: 0 };
	if (s) ((u.str = s.str), (u.marker = s.marker));
	else {
		if (r >= n) return u;
		let o = e.charCodeAt(r);
		if (o !== 34 && o !== 39 && o !== 40) return u;
		(t++, r++, o === 40 && (o = 41), (u.marker = o));
	}
	for (; r < n;) {
		if (((i = e.charCodeAt(r)), i === u.marker))
			return ((u.pos = r + 1), (u.str += q(e.slice(t, r))), (u.ok = !0), u);
		if (i === 40 && u.marker === 41) return u;
		(i === 92 && r + 1 < n && r++, r++);
	}
	return ((u.can_continue = !0), (u.str += q(e.slice(t, r))), u);
});
/** @line 351 */
(function eN(e, t, r, n) {
	let s,
		a = t,
		i = { ok: !1, can_continue: !1, pos: 0, str: "", marker: 0 };
	if (n) ((i.str = n.str), (i.marker = n.marker));
	else {
		if (a >= r) return i;
		let n = e.charCodeAt(a);
		if (34 !== n && 39 !== n && 40 !== n) return i;
		(t++, a++, 40 === n && (n = 41), (i.marker = n));
	}
	for (; a < r;) {
		if ((s = e.charCodeAt(a)) === i.marker)
			return ((i.pos = a + 1), (i.str += eA(e.slice(t, a))), (i.ok = !0), i);
		if (40 === s && 41 === i.marker) return i;
		(92 === s && a + 1 < r && a++, a++);
	}
	return ((i.can_continue = !0), (i.str += eA(e.slice(t, a))), i);
});
/** @line 406 */
({
	method(type, tag, nesting) {
		this.map = null;
		this.level = 0;
		this.children = null;
		this.content = "";
		this.markup = "";
		this.info = "";
		this.block = false;
		this.hidden = false;
		this.type = type;
		this.tag = tag;
		this.attrs = null;
		this.nesting = nesting;
		this.meta = null;
	},
});
/** @line 406 */
({
	method(e, t, n) {
		((this.map = null),
			(this.level = 0),
			(this.children = null),
			(this.content = ""),
			(this.markup = ""),
			(this.info = ""),
			(this.block = !1),
			(this.hidden = !1),
			(this.type = e),
			(this.tag = t),
			(this.attrs = null),
			(this.nesting = n),
			(this.meta = null));
	},
});
/** @line 424 */
({
	method(name) {
		if (!this.attrs) return -1;
		const attrs = this.attrs;
		for (let i = 0, len = attrs.length; i < len; i++) if (attrs[i][0] === name) return i;
		return -1;
	},
});
/** @line 440 */
({
	method(name, value) {
		const idx = this.attrIndex(name);
		const attrData = [name, value];
		if (idx < 0) this.attrPush(attrData);
		else this.attrs[idx] = attrData;
	},
});
/** @line 440 */
({
	method(e, t) {
		let n = this.attrIndex(e),
			s = [e, t];
		n < 0 ? this.attrPush(s) : (this.attrs[n] = s);
	},
});
/** @line 449 */
({
	method(name) {
		const idx = this.attrIndex(name);
		let value = null;
		if (idx >= 0) value = this.attrs[idx][1];
		return value;
	},
});
/** @line 449 */
({
	method(e) {
		let t = this.attrIndex(e),
			n = null;
		return (t >= 0 && (n = this.attrs[t][1]), n);
	},
});
/** @line 459 */
({
	method(name, value) {
		const idx = this.attrIndex(name);
		if (idx < 0) this.attrPush([name, value]);
		else this.attrs[idx][1] = `${this.attrs[idx][1]} ${value}`;
	},
});
/** @line 459 */
({
	method(e, t) {
		let n = this.attrIndex(e);
		n < 0 ? this.attrPush([e, t]) : (this.attrs[n][1] = `${this.attrs[n][1]} ${t}`);
	},
});
/** @line 475 */
(function toPrimitive(t, e) {
	if ("object" != _typeof(t) || !t) return t;
	var r;
	if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
		var i = r.call(t, e || "default");
		if ("object" != _typeof(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === e ? String : Number)(t);
});
/** @line 475 */
(function $n(e, t) {
	if (te(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var s = n.call(e, t || "default");
		if (te(s) != "object") return s;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
});
/** @line 491 */
(function _defineProperty(e, r, t) {
	return (
		(r = toPropertyKey(r)) in e
			? Object.defineProperty(e, r, {
					value: t,
					enumerable: true,
					configurable: true,
					writable: true,
				})
			: (e[r] = t),
		e
	);
});
/** @line 491 */
(function b(e, t, n) {
	return (
		(t = Un(t)) in e
			? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
			: (e[t] = n),
		e
	);
});
/** @line 491 */
(function eY(e, t, r) {
	var n;
	return (
		((n = (function (e, t) {
			if ("object" != eO(e) || !e) return e;
			if ("u" > typeof Symbol && void 0 !== (r = e[Symbol.toPrimitive])) {
				var r,
					n = r.call(e, t || "default");
				if ("object" != eO(n)) return n;
				throw TypeError("@@toPrimitive must return a primitive value.");
			}
			return ("string" === t ? String : Number)(e);
		})(t, "string")),
		(t = "symbol" == eO(n) ? n : n + "") in e)
			? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 })
			: (e[t] = r),
		e
	);
});
/** @line 531 */
({
	method(name) {
		for (let i = 0; i < this.__rules__.length; i++) if (this.__rules__[i].name === name) return i;
		return -1;
	},
});
/** @line 536 */
({
	method() {
		const chains = /* @__PURE__ */ new Set();
		this.__rules__.forEach((rule) => {
			if (!rule.enabled) return;
			rule.alt.forEach((altName) => {
				if (altName) chains.add(altName);
			});
		});
		this.__cache__ = /* @__PURE__ */ Object.create(null);
		this.__cache__[""] = [];
		this.__rules__.forEach((rule) => {
			if (rule.enabled) this.__cache__[""].push(rule.fn);
		});
		chains.forEach((chain) => {
			this.__cache__[chain] = [];
			this.__rules__.forEach((rule) => {
				if (rule.enabled && rule.alt.indexOf(chain) >= 0) this.__cache__[chain].push(rule.fn);
			});
		});
	},
});
/** @line 536 */
({
	method() {
		let e = new Set();
		(this.__rules__.forEach((t) => {
			t.enabled &&
				t.alt.forEach((n) => {
					n && e.add(n);
				});
		}),
			(this.__cache__ = Object.create(null)),
			(this.__cache__[""] = []),
			this.__rules__.forEach((t) => {
				t.enabled && this.__cache__[""].push(t.fn);
			}),
			e.forEach((t) => {
				((this.__cache__[t] = []),
					this.__rules__.forEach((n) => {
						n.enabled && n.alt.indexOf(t) >= 0 && this.__cache__[t].push(n.fn);
					}));
			}));
	},
});
/** @line 549 */
(chain) => {
	this.__cache__[chain] = [];
	this.__rules__.forEach((rule) => {
		if (rule.enabled && rule.alt.indexOf(chain) >= 0) this.__cache__[chain].push(rule.fn);
	});
};
/** @line 549 */
(t) => {
	((this.__cache__[t] = []),
		this.__rules__.forEach((n) => {
			n.enabled && n.alt.indexOf(t) >= 0 && this.__cache__[t].push(n.fn);
		}));
};
/** @line 570 */
({
	method(name, fn, options = {}) {
		const index = this.__find__(name);
		if (index === -1) throw new Error(`Parser rule not found: ${name}`);
		this.__rules__[index].fn = fn;
		this.__rules__[index].alt = options.alt || [];
		this.__cache__ = null;
	},
});
/** @line 570 */
({
	method(e, t, n = {}) {
		let s = this.__find__(e);
		if (s === -1) throw new Error(`Parser rule not found: ${e}`);
		((this.__rules__[s].fn = t), (this.__rules__[s].alt = n.alt || []), (this.__cache__ = null));
	},
});
/** @line 570 */
({
	method(e, t, r = {}) {
		let n = this.__find__(e);
		if (-1 === n) throw Error(`Parser rule not found: ${e}`);
		((this.__rules__[n].fn = t), (this.__rules__[n].alt = r.alt || []), (this.__cache__ = null));
	},
});
/** @line 591 */
({
	method(beforeName, ruleName, fn, options = {}) {
		const index = this.__find__(beforeName);
		if (index === -1) throw new Error(`Parser rule not found: ${beforeName}`);
		this.__rules__.splice(index, 0, {
			name: ruleName,
			enabled: true,
			fn,
			alt: options.alt || [],
		});
		this.__cache__ = null;
	},
});
/** @line 591 */
({
	method(e, t, n, s = {}) {
		let i = this.__find__(e);
		if (i === -1) throw new Error(`Parser rule not found: ${e}`);
		(this.__rules__.splice(i, 0, { name: t, enabled: !0, fn: n, alt: s.alt || [] }),
			(this.__cache__ = null));
	},
});
/** @line 591 */
({
	method(e, t, r, n = {}) {
		let s = this.__find__(e);
		if (-1 === s) throw Error(`Parser rule not found: ${e}`);
		(this.__rules__.splice(s, 0, { name: t, enabled: !0, fn: r, alt: n.alt || [] }),
			(this.__cache__ = null));
	},
});
/** @line 616 */
({
	method(afterName, ruleName, fn, options = {}) {
		const index = this.__find__(afterName);
		if (index === -1) throw new Error(`Parser rule not found: ${afterName}`);
		this.__rules__.splice(index + 1, 0, {
			name: ruleName,
			enabled: true,
			fn,
			alt: options.alt || [],
		});
		this.__cache__ = null;
	},
});
/** @line 616 */
({
	method(e, t, n, s = {}) {
		let i = this.__find__(e);
		if (i === -1) throw new Error(`Parser rule not found: ${e}`);
		(this.__rules__.splice(i + 1, 0, { name: t, enabled: !0, fn: n, alt: s.alt || [] }),
			(this.__cache__ = null));
	},
});
/** @line 616 */
({
	method(e, t, r, n = {}) {
		let s = this.__find__(e);
		if (-1 === s) throw Error(`Parser rule not found: ${e}`);
		(this.__rules__.splice(s + 1, 0, { name: t, enabled: !0, fn: r, alt: n.alt || [] }),
			(this.__cache__ = null));
	},
});
/** @line 641 */
({
	method(e, t, n = {}) {
		(this.__rules__.push({ name: e, enabled: !0, fn: t, alt: n.alt || [] }),
			(this.__cache__ = null));
	},
});
/** @line 658 */
({
	method(list2, ignoreInvalid = false) {
		if (!Array.isArray(list2)) list2 = [list2];
		const result = [];
		list2.forEach((name) => {
			const idx = this.__find__(name);
			if (idx < 0) {
				if (ignoreInvalid) return;
				throw new Error(`Rules manager: invalid rule name ${name}`);
			}
			this.__rules__[idx].enabled = true;
			result.push(name);
		});
		this.__cache__ = null;
		return result;
	},
});
/** @line 658 */
({
	method(e, t = !1) {
		Array.isArray(e) || (e = [e]);
		let n = [];
		return (
			e.forEach((s) => {
				let i = this.__find__(s);
				if (i < 0) {
					if (t) return;
					throw new Error(`Rules manager: invalid rule name ${s}`);
				}
				((this.__rules__[i].enabled = !0), n.push(s));
			}),
			(this.__cache__ = null),
			n
		);
	},
});
/** @line 658 */
({
	method(e, t = !1) {
		Array.isArray(e) || (e = [e]);
		let r = [];
		return (
			e.forEach((e) => {
				let n = this.__find__(e);
				if (n < 0) {
					if (t) return;
					throw Error(`Rules manager: invalid rule name ${e}`);
				}
				((this.__rules__[n].enabled = !0), r.push(e));
			}),
			(this.__cache__ = null),
			r
		);
	},
});
/** @line 661 */
(name) => {
	const idx = this.__find__(name);
	if (idx < 0) {
		if (ignoreInvalid) return;
		throw new Error(`Rules manager: invalid rule name ${name}`);
	}
	this.__rules__[idx].enabled = true;
	result.push(name);
};
/** @line 661 */
(s) => {
	let i = this.__find__(s);
	if (i < 0) {
		if (t) return;
		throw new Error(`Rules manager: invalid rule name ${s}`);
	}
	((this.__rules__[i].enabled = !0), n.push(s));
};
/** @line 661 */
(e) => {
	let n = this.__find__(e);
	if (n < 0) {
		if (t) return;
		throw Error(`Rules manager: invalid rule name ${e}`);
	}
	((this.__rules__[n].enabled = !0), r.push(e));
};
/** @line 679 */
({
	method(list2, ignoreInvalid = false) {
		if (!Array.isArray(list2)) list2 = [list2];
		this.__rules__.forEach((rule) => {
			rule.enabled = false;
		});
		this.enable(list2, ignoreInvalid);
	},
});
/** @line 679 */
({
	method(e, t = !1) {
		(Array.isArray(e) || (e = [e]),
			this.__rules__.forEach((n) => {
				n.enabled = !1;
			}),
			this.enable(e, t));
	},
});
/** @line 694 */
({
	method(list2, ignoreInvalid = false) {
		if (!Array.isArray(list2)) list2 = [list2];
		const result = [];
		list2.forEach((name) => {
			const idx = this.__find__(name);
			if (idx < 0) {
				if (ignoreInvalid) return;
				throw new Error(`Rules manager: invalid rule name ${name}`);
			}
			this.__rules__[idx].enabled = false;
			result.push(name);
		});
		this.__cache__ = null;
		return result;
	},
});
/** @line 694 */
({
	method(e, t = !1) {
		Array.isArray(e) || (e = [e]);
		let n = [];
		return (
			e.forEach((s) => {
				let i = this.__find__(s);
				if (i < 0) {
					if (t) return;
					throw new Error(`Rules manager: invalid rule name ${s}`);
				}
				((this.__rules__[i].enabled = !1), n.push(s));
			}),
			(this.__cache__ = null),
			n
		);
	},
});
/** @line 694 */
({
	method(e, t = !1) {
		Array.isArray(e) || (e = [e]);
		let r = [];
		return (
			e.forEach((e) => {
				let n = this.__find__(e);
				if (n < 0) {
					if (t) return;
					throw Error(`Rules manager: invalid rule name ${e}`);
				}
				((this.__rules__[n].enabled = !1), r.push(e));
			}),
			(this.__cache__ = null),
			r
		);
	},
});
/** @line 697 */
(name) => {
	const idx = this.__find__(name);
	if (idx < 0) {
		if (ignoreInvalid) return;
		throw new Error(`Rules manager: invalid rule name ${name}`);
	}
	this.__rules__[idx].enabled = false;
	result.push(name);
};
/** @line 697 */
(s) => {
	let i = this.__find__(s);
	if (i < 0) {
		if (t) return;
		throw new Error(`Rules manager: invalid rule name ${s}`);
	}
	((this.__rules__[i].enabled = !1), n.push(s));
};
/** @line 697 */
(e) => {
	let n = this.__find__(e);
	if (n < 0) {
		if (t) return;
		throw Error(`Rules manager: invalid rule name ${e}`);
	}
	((this.__rules__[n].enabled = !1), r.push(e));
};
/** @line 731 */
(function (tokens, idx, options, env, slf) {
	const token = tokens[idx];
	const info = token.info ? unescapeAll(token.info).trim() : "";
	let langName = "";
	let langAttrs = "";
	if (info) {
		const arr = info.split(/(\s+)/g);
		langName = arr[0];
		langAttrs = arr.slice(2).join("");
	}
	let highlighted;
	if (options.highlight)
		highlighted =
			options.highlight(token.content, langName, langAttrs) || escapeHtml(token.content);
	else highlighted = escapeHtml(token.content);
	if (highlighted.indexOf("<pre") === 0) return highlighted + "\n";
	if (info) {
		const i = token.attrIndex("class");
		const tmpAttrs = token.attrs ? token.attrs.slice() : [];
		if (i < 0) tmpAttrs.push(["class", `${options.langPrefix}${langName}`]);
		else {
			tmpAttrs[i] = [tmpAttrs[i][0], tmpAttrs[i][1]];
			tmpAttrs[i][1] += ` ${options.langPrefix}${langName}`;
		}
		const tmpToken = { attrs: tmpAttrs };
		return `<pre><code${slf.renderAttrs(tmpToken)}>${highlighted}</code></pre>
`;
	}
	return `<pre><code${slf.renderAttrs(token)}>${highlighted}</code></pre>
`;
});
/** @line 731 */
(function (e, t, n, s, i) {
	let r = e[t],
		u = r.info ? q(r.info).trim() : "",
		o = "",
		c = "";
	if (u) {
		let f = u.split(/(\s+)/g);
		((o = f[0]), (c = f.slice(2).join("")));
	}
	let a;
	if (
		(n.highlight ? (a = n.highlight(r.content, o, c) || $(r.content)) : (a = $(r.content)),
		a.indexOf("<pre") === 0)
	)
		return (
			a +
			`
`
		);
	if (u) {
		let f = r.attrIndex("class"),
			h = r.attrs ? r.attrs.slice() : [];
		f < 0
			? h.push(["class", `${n.langPrefix}${o}`])
			: ((h[f] = [h[f][0], h[f][1]]), (h[f][1] += ` ${n.langPrefix}${o}`));
		let p = { attrs: h };
		return `<pre><code${i.renderAttrs(p)}>${a}</code></pre>
`;
	}
	return `<pre><code${i.renderAttrs(r)}>${a}</code></pre>
`;
});
/** @line 731 */
(function (e, t, r, n, s) {
	let a,
		i = e[t],
		u = i.info ? eA(i.info).trim() : "",
		l = "",
		o = "";
	if (u) {
		let e = u.split(/(\s+)/g);
		((l = e[0]), (o = e.slice(2).join("")));
	}
	if (0 === (a = (r.highlight && r.highlight(i.content, l, o)) || eB(i.content)).indexOf("<pre"))
		return a + "\n";
	if (u) {
		let e = i.attrIndex("class"),
			t = i.attrs ? i.attrs.slice() : [];
		return (
			e < 0
				? t.push(["class", `${r.langPrefix}${l}`])
				: ((t[e] = [t[e][0], t[e][1]]), (t[e][1] += ` ${r.langPrefix}${l}`)),
			`<pre><code${s.renderAttrs({ attrs: t })}>${a}</code></pre>
`
		);
	}
	return `<pre><code${s.renderAttrs(i)}>${a}</code></pre>
`;
});
/** @line 758 */
(function (tokens, idx, options, env, slf) {
	const token = tokens[idx];
	token.attrs[token.attrIndex("alt")][1] = slf.renderInlineAsText(token.children, options, env);
	return slf.renderToken(tokens, idx, options);
});
/** @line 758 */
(function (e, t, n, s, i) {
	let r = e[t];
	return (
		(r.attrs[r.attrIndex("alt")][1] = i.renderInlineAsText(r.children, n, s)),
		i.renderToken(e, t, n)
	);
});
/** @line 821 */
({
	method(token) {
		let i, l, result;
		if (!token.attrs) return "";
		result = "";
		for (i = 0, l = token.attrs.length; i < l; i++)
			result += ` ${escapeHtml(token.attrs[i][0])}="${escapeHtml(String(token.attrs[i][1]))}"`;
		return result;
	},
});
/** @line 821 */
({
	method(e) {
		let t, n, s;
		if (!e.attrs) return "";
		for (s = "", t = 0, n = e.attrs.length; t < n; t++)
			s += ` ${$(e.attrs[t][0])}="${$(String(e.attrs[t][1]))}"`;
		return s;
	},
});
/** @line 821 */
({
	method(e) {
		let t, r, n;
		if (!e.attrs) return "";
		for (t = 0, n = "", r = e.attrs.length; t < r; t++)
			n += ` ${eB(e.attrs[t][0])}="${eB(String(e.attrs[t][1]))}"`;
		return n;
	},
});
/** @line 832 */
({
	method(tokens, idx, options) {
		const token = tokens[idx];
		let result = "";
		if (token.hidden) return "";
		let prev = idx - 1;
		while (prev >= 0 && tokens[prev].hidden && tokens[prev].nesting === 0) prev--;
		if (
			token.block &&
			token.nesting !== -1 &&
			prev >= 0 &&
			tokens[prev].hidden &&
			tokens[prev].nesting === -1
		)
			result += "\n";
		result += (token.nesting === -1 ? "</" : "<") + token.tag;
		result += this.renderAttrs(token);
		if (token.nesting === 0 && options.xhtmlOut) result += " /";
		let needLf = false;
		if (token.block) {
			needLf = true;
			if (token.nesting === 1) {
				let next = idx + 1;
				while (next < tokens.length && tokens[next].hidden && tokens[next].nesting === 0) next++;
				if (next < tokens.length) {
					const nextToken = tokens[next];
					if (nextToken.type === "inline" || nextToken.hidden) needLf = false;
					else if (nextToken.nesting === -1 && nextToken.tag === token.tag) needLf = false;
				}
			}
		}
		result += needLf ? ">\n" : ">";
		return result;
	},
});
/** @line 832 */
({
	method(e, t, n) {
		let s = e[t],
			i = "";
		if (s.hidden) return "";
		let r = t - 1;
		for (; r >= 0 && e[r].hidden && e[r].nesting === 0;) r--;
		(s.block &&
			s.nesting !== -1 &&
			r >= 0 &&
			e[r].hidden &&
			e[r].nesting === -1 &&
			(i += `
`),
			(i += (s.nesting === -1 ? "</" : "<") + s.tag),
			(i += this.renderAttrs(s)),
			s.nesting === 0 && n.xhtmlOut && (i += " /"));
		let u = !1;
		if (s.block && ((u = !0), s.nesting === 1)) {
			let o = t + 1;
			for (; o < e.length && e[o].hidden && e[o].nesting === 0;) o++;
			if (o < e.length) {
				let c = e[o];
				(c.type === "inline" || c.hidden || (c.nesting === -1 && c.tag === s.tag)) && (u = !1);
			}
		}
		return (
			(i += u
				? `>
`
				: ">"),
			i
		);
	},
});
/** @line 832 */
({
	method(e, t, r) {
		let n = e[t],
			s = "";
		if (n.hidden) return "";
		let a = t - 1;
		for (; a >= 0 && e[a].hidden && 0 === e[a].nesting;) a--;
		(n.block && -1 !== n.nesting && a >= 0 && e[a].hidden && -1 === e[a].nesting && (s += "\n"),
			(s += (-1 === n.nesting ? "</" : "<") + n.tag),
			(s += this.renderAttrs(n)),
			0 === n.nesting && r.xhtmlOut && (s += " /"));
		let i = !1;
		if (n.block && ((i = !0), 1 === n.nesting)) {
			let r = t + 1;
			for (; r < e.length && e[r].hidden && 0 === e[r].nesting;) r++;
			if (r < e.length) {
				let t = e[r];
				"inline" === t.type || t.hidden
					? (i = !1)
					: -1 === t.nesting && t.tag === n.tag && (i = !1);
			}
		}
		return s + (i ? ">\n" : ">");
	},
});
/** @line 861 */
({
	method(tokens, options, env) {
		let result = "";
		const rules = this.rules;
		for (let i = 0, len = tokens.length; i < len; i++) {
			const type = tokens[i].type;
			if (typeof rules[type] !== "undefined") result += rules[type](tokens, i, options, env, this);
			else result += this.renderToken(tokens, i, options);
		}
		return result;
	},
});
/** @line 861 */
({
	method(e, t, n) {
		let s = "",
			i = this.rules;
		for (let r = 0, u = e.length; r < u; r++) {
			let o = e[r].type;
			typeof i[o] < "u" ? (s += i[o](e, r, t, n, this)) : (s += this.renderToken(e, r, t));
		}
		return s;
	},
});
/** @line 861 */
({
	method(e, t, r) {
		let n = "",
			s = this.rules;
		for (let a = 0, i = e.length; a < i; a++) {
			let i = e[a].type;
			void 0 !== s[i] ? (n += s[i](e, a, t, r, this)) : (n += this.renderToken(e, a, t));
		}
		return n;
	},
});
/** @line 876 */
({
	method(tokens, options, env) {
		let result = "";
		for (let i = 0, len = tokens.length; i < len; i++)
			switch (tokens[i].type) {
				case "text":
				case "code_inline":
					result += tokens[i].content;
					break;
				case "image":
					result += this.renderInlineAsText(tokens[i].children, options, env);
					break;
				case "html_inline":
				case "html_block":
					result += tokens[i].content;
					break;
				case "softbreak":
				case "hardbreak":
					result += "\n";
			}
		return result;
	},
});
/** @line 876 */
({
	method(e, t, n) {
		let s = "";
		for (let i = 0, r = e.length; i < r; i++)
			switch (e[i].type) {
				case "text":
				case "code_inline":
					s += e[i].content;
					break;
				case "image":
					s += this.renderInlineAsText(e[i].children, t, n);
					break;
				case "html_inline":
				case "html_block":
					s += e[i].content;
					break;
				case "softbreak":
				case "hardbreak":
					s += `
`;
			}
		return s;
	},
});
/** @line 876 */
({
	method(e, t, r) {
		let n = "";
		for (let s = 0, a = e.length; s < a; s++)
			switch (e[s].type) {
				case "text":
				case "code_inline":
				case "html_inline":
				case "html_block":
					n += e[s].content;
					break;
				case "image":
					n += this.renderInlineAsText(e[s].children, t, r);
					break;
				case "softbreak":
				case "hardbreak":
					n += "\n";
			}
		return n;
	},
});
/** @line 899 */
({
	method(tokens, options, env) {
		let result = "";
		const rules = this.rules;
		for (let i = 0, len = tokens.length; i < len; i++) {
			const type = tokens[i].type;
			if (type === "inline") result += this.renderInline(tokens[i].children, options, env);
			else if (typeof rules[type] !== "undefined")
				result += rules[type](tokens, i, options, env, this);
			else result += this.renderToken(tokens, i, options);
		}
		return result;
	},
});
/** @line 899 */
({
	method(e, t, n) {
		let s = "",
			i = this.rules;
		for (let r = 0, u = e.length; r < u; r++) {
			let o = e[r].type;
			o === "inline"
				? (s += this.renderInline(e[r].children, t, n))
				: typeof i[o] < "u"
					? (s += i[o](e, r, t, n, this))
					: (s += this.renderToken(e, r, t));
		}
		return s;
	},
});
/** @line 899 */
({
	method(e, t, r) {
		let n = "",
			s = this.rules;
		for (let a = 0, i = e.length; a < i; a++) {
			let i = e[a].type;
			"inline" === i
				? (n += this.renderInline(e[a].children, t, r))
				: void 0 !== s[i]
					? (n += s[i](e, a, t, r, this))
					: (n += this.renderToken(e, a, t));
		}
		return n;
	},
});
/** @line 914 */
({
	method(src, md, env) {
		_defineProperty(this, "tokens", []);
		_defineProperty(this, "inlineMode", false);
		_defineProperty(this, "Token", Token);
		this.src = src;
		this.env = env;
		this.md = md;
	},
});
/** @line 914 */
({
	method(e, t, n) {
		(b(this, "tokens", []),
			b(this, "inlineMode", !1),
			b(this, "Token", W),
			(this.src = e),
			(this.env = n),
			(this.md = t));
	},
});
/** @line 926 */
(function normalize(state) {
	let str = state.src;
	if (str.indexOf("\r") >= 0) str = str.replace(UNNORMALIZED_NEWLINE_RE, "\n");
	if (str.indexOf("\0") >= 0) str = str.replace(NULL_RE, "\uFFFD");
	state.src = str;
});
/** @line 926 */
(function qn(e) {
	let t = e.src;
	(t.indexOf("\r") >= 0 &&
		(t = t.replace(
			Wn,
			`
`,
		)),
		t.indexOf("\0") >= 0 && (t = t.replace(Zn, "\uFFFD")),
		(e.src = t));
});
/** @line 926 */
(function (e) {
	let t = e.src;
	(t.indexOf("\r") >= 0 && (t = t.replace(eQ, "\n")),
		t.indexOf("\0") >= 0 && (t = t.replace(e0, "�")),
		(e.src = t));
});
/** @line 933 */
(function block(state) {
	let token;
	if (state.inlineMode) {
		token = new state.Token("inline", "", 0);
		token.content = state.src;
		token.map = [0, 1];
		token.children = [];
		state.tokens.push(token);
	} else state.md.block.parse(state.src, state.md, state.env, state.tokens);
});
/** @line 933 */
(function Xn(e) {
	let t;
	e.inlineMode
		? ((t = new e.Token("inline", "", 0)),
			(t.content = e.src),
			(t.map = [0, 1]),
			(t.children = []),
			e.tokens.push(t))
		: e.md.block.parse(e.src, e.md, e.env, e.tokens);
});
/** @line 933 */
(function (e) {
	let t;
	e.inlineMode
		? (((t = new e.Token("inline", "", 0)).content = e.src),
			(t.map = [0, 1]),
			(t.children = []),
			e.tokens.push(t))
		: e.md.block.parse(e.src, e.md, e.env, e.tokens);
});
/** @line 944 */
(function strip_references(state) {
	const tokens = state.tokens;
	let last = 0;
	for (let curr = 0; curr < tokens.length; curr++) {
		if (tokens[curr].type === "reference_definition") continue;
		if (curr !== last) tokens[last] = tokens[curr];
		last++;
	}
	if (tokens.length !== last) tokens.length = last;
});
/** @line 944 */
(function Hn(e) {
	let t = e.tokens,
		n = 0;
	for (let s = 0; s < t.length; s++)
		t[s].type !== "reference_definition" && (s !== n && (t[n] = t[s]), n++);
	t.length !== n && (t.length = n);
});
/** @line 944 */
(function (e) {
	let t = e.tokens,
		r = 0;
	for (let e = 0; e < t.length; e++)
		"reference_definition" !== t[e].type && (e !== r && (t[r] = t[e]), r++);
	t.length !== r && (t.length = r);
});
/** @line 955 */
(function inline(state) {
	var _state$env;
	const tokens = state.tokens;
	if ((_state$env = state.env) === null || _state$env === void 0 ? void 0 : _state$env.references)
		state.env.referenceBudget = Math.max(1e5, state.src.length);
	for (let i = 0, l = tokens.length; i < l; i++) {
		const tok = tokens[i];
		if (tok.type === "inline")
			state.md.inline.parse(tok.content, state.md, state.env, tok.children);
	}
});
/** @line 955 */
(function Yn(e) {
	var t;
	let n = e.tokens;
	!((t = e.env) === null || t === void 0) &&
		t.references &&
		(e.env.referenceBudget = Math.max(1e5, e.src.length));
	for (let s = 0, i = n.length; s < i; s++) {
		let r = n[s];
		r.type === "inline" && e.md.inline.parse(r.content, e.md, e.env, r.children);
	}
});
/** @line 955 */
(function (e) {
	var t;
	let r = e.tokens;
	(null == (t = e.env) ? void 0 : t.references) &&
		(e.env.referenceBudget = Math.max(1e5, e.src.length));
	for (let t = 0, n = r.length; t < n; t++) {
		let n = r[t];
		"inline" === n.type && e.md.inline.parse(n.content, e.md, e.env, n.children);
	}
});
/** @line 971 */
(function linkify$1(state) {
	const blockTokens = state.tokens;
	if (!state.md.options.linkify) return;
	for (let j = 0, l = blockTokens.length; j < l; j++) {
		if (blockTokens[j].type !== "inline" || !state.md.linkify.test(blockTokens[j].content))
			continue;
		const tokens = blockTokens[j].children;
		const replacements = [];
		let htmlLinkLevel = 0;
		for (let i = tokens.length - 1; i >= 0; i--) {
			const currentToken = tokens[i];
			if (currentToken.type === "link_close") {
				i--;
				while (tokens[i].level !== currentToken.level && tokens[i].type !== "link_open") i--;
				continue;
			}
			if (currentToken.type === "html_inline") {
				if (isLinkOpen$1(currentToken.content) && htmlLinkLevel > 0) htmlLinkLevel--;
				if (isLinkClose$1(currentToken.content)) htmlLinkLevel++;
			}
			if (htmlLinkLevel > 0) continue;
			if (currentToken.type === "text" && state.md.linkify.test(currentToken.content)) {
				const text2 = currentToken.content;
				let links = state.md.linkify.match(text2);
				const nodes = [];
				let level = currentToken.level;
				let lastPos = 0;
				if (
					links.length > 0 &&
					links[0].index === 0 &&
					i > 0 &&
					tokens[i - 1].type === "text_special"
				)
					links = links.slice(1);
				for (let ln = 0; ln < links.length; ln++) {
					const url = links[ln].url;
					const fullUrl = state.md.normalizeLink(url);
					if (!state.md.validateLink(fullUrl)) continue;
					let urlText = links[ln].text;
					if (!links[ln].schema)
						urlText = state.md.normalizeLinkText(`http://${urlText}`).replace(/^http:\/\//, "");
					else if (links[ln].schema === "mailto:" && !/^mailto:/i.test(urlText))
						urlText = state.md.normalizeLinkText(`mailto:${urlText}`).replace(/^mailto:/, "");
					else urlText = state.md.normalizeLinkText(urlText);
					const pos = links[ln].index;
					if (pos > lastPos) {
						const token = new state.Token("text", "", 0);
						token.content = text2.slice(lastPos, pos);
						token.level = level;
						nodes.push(token);
					}
					const token_o = new state.Token("link_open", "a", 1);
					token_o.attrs = [["href", fullUrl]];
					token_o.level = level++;
					token_o.markup = "linkify";
					token_o.info = "auto";
					nodes.push(token_o);
					const token_t = new state.Token("text", "", 0);
					token_t.content = urlText;
					token_t.level = level;
					nodes.push(token_t);
					const token_c = new state.Token("link_close", "a", -1);
					token_c.level = --level;
					token_c.markup = "linkify";
					token_c.info = "auto";
					nodes.push(token_c);
					lastPos = links[ln].lastIndex;
				}
				if (lastPos < text2.length) {
					const token = new state.Token("text", "", 0);
					token.content = text2.slice(lastPos);
					token.level = level;
					nodes.push(token);
				}
				replacements.push({
					index: i,
					nodes,
				});
			}
		}
		if (replacements.length > 0) {
			let newTokensLength = tokens.length;
			for (const replacement of replacements) newTokensLength += replacement.nodes.length - 1;
			const newTokens = new Array(newTokensLength);
			let replacementIndex = 0;
			let newTokenIndex = 0;
			replacements.reverse();
			for (let i = 0; i < tokens.length; i++) {
				const replacement = replacements[replacementIndex];
				if ((replacement === null || replacement === void 0 ? void 0 : replacement.index) === i) {
					for (const node of replacement.nodes) newTokens[newTokenIndex++] = node;
					replacementIndex++;
				} else newTokens[newTokenIndex++] = tokens[i];
			}
			blockTokens[j].children = newTokens;
		}
	}
});
/** @line 971 */
(function Vn(e) {
	let t = e.tokens;
	if (e.md.options.linkify)
		for (let n = 0, s = t.length; n < s; n++) {
			if (t[n].type !== "inline" || !e.md.linkify.test(t[n].content)) continue;
			let i = t[n].children,
				r = [],
				u = 0;
			for (let o = i.length - 1; o >= 0; o--) {
				let c = i[o];
				if (c.type === "link_close") {
					for (o--; i[o].level !== c.level && i[o].type !== "link_open";) o--;
					continue;
				}
				if (
					(c.type === "html_inline" && (Gn(c.content) && u > 0 && u--, Kn(c.content) && u++),
					!(u > 0) && c.type === "text" && e.md.linkify.test(c.content))
				) {
					let a = c.content,
						f = e.md.linkify.match(a),
						h = [],
						p = c.level,
						d = 0;
					f.length > 0 &&
						f[0].index === 0 &&
						o > 0 &&
						i[o - 1].type === "text_special" &&
						(f = f.slice(1));
					for (let l = 0; l < f.length; l++) {
						let R = f[l].url,
							k = e.md.normalizeLink(R);
						if (!e.md.validateLink(k)) continue;
						let x = f[l].text;
						f[l].schema
							? f[l].schema === "mailto:" && !/^mailto:/i.test(x)
								? (x = e.md.normalizeLinkText(`mailto:${x}`).replace(/^mailto:/, ""))
								: (x = e.md.normalizeLinkText(x))
							: (x = e.md.normalizeLinkText(`http://${x}`).replace(/^http:\/\//, ""));
						let A = f[l].index;
						if (A > d) {
							let g = new e.Token("text", "", 0);
							((g.content = a.slice(d, A)), (g.level = p), h.push(g));
						}
						let m = new e.Token("link_open", "a", 1);
						((m.attrs = [["href", k]]),
							(m.level = p++),
							(m.markup = "linkify"),
							(m.info = "auto"),
							h.push(m));
						let C = new e.Token("text", "", 0);
						((C.content = x), (C.level = p), h.push(C));
						let _ = new e.Token("link_close", "a", -1);
						((_.level = --p),
							(_.markup = "linkify"),
							(_.info = "auto"),
							h.push(_),
							(d = f[l].lastIndex));
					}
					if (d < a.length) {
						let l = new e.Token("text", "", 0);
						((l.content = a.slice(d)), (l.level = p), h.push(l));
					}
					r.push({ index: o, nodes: h });
				}
			}
			if (r.length > 0) {
				let o = i.length;
				for (let h of r) o += h.nodes.length - 1;
				let c = new Array(o),
					a = 0,
					f = 0;
				r.reverse();
				for (let h = 0; h < i.length; h++) {
					let p = r[a];
					if (p?.index === h) {
						for (let d of p.nodes) c[f++] = d;
						a++;
					} else c[f++] = i[h];
				}
				t[n].children = c;
			}
		}
});
/** @line 971 */
(function (e) {
	let t = e.tokens;
	if (e.md.options.linkify)
		for (let s = 0, a = t.length; s < a; s++) {
			if ("inline" !== t[s].type || !e.md.linkify.test(t[s].content)) continue;
			let a = t[s].children,
				i = [],
				u = 0;
			for (let t = a.length - 1; t >= 0; t--) {
				let s = a[t];
				if ("link_close" === s.type) {
					for (t--; a[t].level !== s.level && "link_open" !== a[t].type;) t--;
					continue;
				}
				if ("html_inline" === s.type) {
					var r, n;
					((r = s.content),
						/^<a[>\s]/i.test(r) && u > 0 && u--,
						(n = s.content),
						/^<\/a\s*>/i.test(n) && u++);
				}
				if (!(u > 0) && "text" === s.type && e.md.linkify.test(s.content)) {
					let r = s.content,
						n = e.md.linkify.match(r),
						u = [],
						l = s.level,
						o = 0;
					n.length > 0 &&
						0 === n[0].index &&
						t > 0 &&
						"text_special" === a[t - 1].type &&
						(n = n.slice(1));
					for (let t = 0; t < n.length; t++) {
						let s = n[t].url,
							a = e.md.normalizeLink(s);
						if (!e.md.validateLink(a)) continue;
						let i = n[t].text;
						i = n[t].schema
							? "mailto:" !== n[t].schema || /^mailto:/i.test(i)
								? e.md.normalizeLinkText(i)
								: e.md.normalizeLinkText(`mailto:${i}`).replace(/^mailto:/, "")
							: e.md.normalizeLinkText(`http://${i}`).replace(/^http:\/\//, "");
						let h = n[t].index;
						if (h > o) {
							let t = new e.Token("text", "", 0);
							((t.content = r.slice(o, h)), (t.level = l), u.push(t));
						}
						let c = new e.Token("link_open", "a", 1);
						((c.attrs = [["href", a]]),
							(c.level = l++),
							(c.markup = "linkify"),
							(c.info = "auto"),
							u.push(c));
						let f = new e.Token("text", "", 0);
						((f.content = i), (f.level = l), u.push(f));
						let p = new e.Token("link_close", "a", -1);
						((p.level = --l),
							(p.markup = "linkify"),
							(p.info = "auto"),
							u.push(p),
							(o = n[t].lastIndex));
					}
					if (o < r.length) {
						let t = new e.Token("text", "", 0);
						((t.content = r.slice(o)), (t.level = l), u.push(t));
					}
					i.push({ index: t, nodes: u });
				}
			}
			if (i.length > 0) {
				let e = a.length;
				for (let t of i) e += t.nodes.length - 1;
				let r = Array(e),
					n = 0,
					u = 0;
				i.reverse();
				for (let e = 0; e < a.length; e++) {
					let t = i[n];
					if ((null == t ? void 0 : t.index) === e) {
						for (let e of t.nodes) r[u++] = e;
						n++;
					} else r[u++] = a[e];
				}
				t[s].children = r;
			}
		}
});
/** @line 1072 */
(function replace_scoped(inlineTokens) {
	let inside_autolink = 0;
	for (let i = inlineTokens.length - 1; i >= 0; i--) {
		const token = inlineTokens[i];
		if (token.type === "text" && !inside_autolink)
			token.content = token.content.replace(SCOPED_ABBR_RE, replaceFn);
		if (token.type === "link_open" && token.info === "auto") inside_autolink--;
		if (token.type === "link_close" && token.info === "auto") inside_autolink++;
	}
});
/** @line 1072 */
(function rr(e) {
	let t = 0;
	for (let n = e.length - 1; n >= 0; n--) {
		let s = e[n];
		(s.type === "text" && !t && (s.content = s.content.replace(er, nr)),
			s.type === "link_open" && s.info === "auto" && t--,
			s.type === "link_close" && s.info === "auto" && t++);
	}
});
/** @line 1081 */
(function replace_rare(inlineTokens) {
	let inside_autolink = 0;
	for (let i = inlineTokens.length - 1; i >= 0; i--) {
		const token = inlineTokens[i];
		if (token.type === "text" && !inside_autolink) {
			if (RARE_RE.test(token.content))
				token.content = token.content
					.replace(/\+-/g, "\xB1")
					.replace(/\.{2,}/g, "\u2026")
					.replace(/([?!])…/g, "$1..")
					.replace(/([?!]){4,}/g, "$1$1$1")
					.replace(/,{2,}/g, ",")
					.replace(/(^|[^-])---(?=[^-]|$)/gm, "$1\u2014")
					.replace(/(^|\s)--(?=\s|$)/gm, "$1\u2013")
					.replace(/(^|[^-\s])--(?=[^-\s]|$)/gm, "$1\u2013");
		}
		if (token.type === "link_open" && token.info === "auto") inside_autolink--;
		if (token.type === "link_close" && token.info === "auto") inside_autolink++;
	}
});
/** @line 1081 */
(function ir(e) {
	let t = 0;
	for (let n = e.length - 1; n >= 0; n--) {
		let s = e[n];
		(s.type === "text" &&
			!t &&
			wt.test(s.content) &&
			(s.content = s.content
				.replace(/\+-/g, "\xB1")
				.replace(/\.{2,}/g, "\u2026")
				.replace(/([?!])…/g, "$1..")
				.replace(/([?!]){4,}/g, "$1$1$1")
				.replace(/,{2,}/g, ",")
				.replace(/(^|[^-])---(?=[^-]|$)/gm, "$1\u2014")
				.replace(/(^|\s)--(?=\s|$)/gm, "$1\u2013")
				.replace(/(^|[^-\s])--(?=[^-\s]|$)/gm, "$1\u2013")),
			s.type === "link_open" && s.info === "auto" && t--,
			s.type === "link_close" && s.info === "auto" && t++);
	}
});
/** @line 1092 */
(function replace(state) {
	let blkIdx;
	if (!state.md.options.typographer) return;
	for (blkIdx = state.tokens.length - 1; blkIdx >= 0; blkIdx--) {
		if (state.tokens[blkIdx].type !== "inline") continue;
		if (SCOPED_ABBR_TEST_RE.test(state.tokens[blkIdx].content))
			replace_scoped(state.tokens[blkIdx].children);
		if (RARE_RE.test(state.tokens[blkIdx].content)) replace_rare(state.tokens[blkIdx].children);
	}
});
/** @line 1092 */
(function sr(e) {
	let t;
	if (e.md.options.typographer)
		for (t = e.tokens.length - 1; t >= 0; t--)
			e.tokens[t].type === "inline" &&
				(Qn.test(e.tokens[t].content) && rr(e.tokens[t].children),
				wt.test(e.tokens[t].content) && ir(e.tokens[t].children));
});
/** @line 1092 */
(function (e) {
	let t;
	if (e.md.options.typographer)
		for (t = e.tokens.length - 1; t >= 0; t--)
			"inline" === e.tokens[t].type &&
				(e2.test(e.tokens[t].content) &&
					(function (e) {
						let t = 0;
						for (let r = e.length - 1; r >= 0; r--) {
							let n = e[r];
							("text" !== n.type || t || (n.content = n.content.replace(e3, e6)),
								"link_open" === n.type && "auto" === n.info && t--,
								"link_close" === n.type && "auto" === n.info && t++);
						}
					})(e.tokens[t].children),
				e1.test(e.tokens[t].content) &&
					(function (e) {
						let t = 0;
						for (let r = e.length - 1; r >= 0; r--) {
							let n = e[r];
							("text" === n.type &&
								!t &&
								e1.test(n.content) &&
								(n.content = n.content
									.replace(/\+-/g, "±")
									.replace(/\.{2,}/g, "…")
									.replace(/([?!])…/g, "$1..")
									.replace(/([?!]){4,}/g, "$1$1$1")
									.replace(/,{2,}/g, ",")
									.replace(/(^|[^-])---(?=[^-]|$)/gm, "$1—")
									.replace(/(^|\s)--(?=\s|$)/gm, "$1–")
									.replace(/(^|[^-\s])--(?=[^-\s]|$)/gm, "$1–")),
								"link_open" === n.type && "auto" === n.info && t--,
								"link_close" === n.type && "auto" === n.info && t++);
						}
					})(e.tokens[t].children));
});
/** @line 1106 */
(function truncateStack(stack, heads, length) {
	while (stack.length > length) {
		const item = stack.pop();
		if (item.isSingleQuote) heads.single = item.prevSameQuoteIdx;
		else heads.double = item.prevSameQuoteIdx;
	}
});
/** @line 1106 */
(function ht(e, t, n) {
	for (; e.length > n;) {
		let s = e.pop();
		s.isSingleQuote ? (t.single = s.prevSameQuoteIdx) : (t.double = s.prevSameQuoteIdx);
	}
});
/** @line 1120 */
(function applyReplacements(str, replacements) {
	let result = "";
	let lastPos = 0;
	replacements.sort((a, b) => a.pos - b.pos);
	for (let i = 0; i < replacements.length; i++) {
		const replacement = replacements[i];
		result += str.slice(lastPos, replacement.pos) + replacement.ch;
		lastPos = replacement.pos + 1;
	}
	return result + str.slice(lastPos);
});
/** @line 1131 */
(function process_inlines(tokens, state) {
	let j;
	const stack = [];
	const heads = {
		single: -1,
		double: -1,
	};
	const replacements = {};
	for (let i = 0; i < tokens.length; i++) {
		const token = tokens[i];
		const thisLevel = tokens[i].level;
		for (j = stack.length - 1; j >= 0; j--) if (stack[j].level <= thisLevel) break;
		truncateStack(stack, heads, j + 1);
		if (token.type !== "text") continue;
		const text2 = token.content;
		let pos = 0;
		const max = text2.length;
		OUTER: while (pos < max) {
			QUOTE_RE.lastIndex = pos;
			const t = QUOTE_RE.exec(text2);
			if (!t) break;
			let canOpen = true;
			let canClose = true;
			pos = t.index + 1;
			const isSingle = t[0] === "'";
			let lastChar = 32;
			if (t.index - 1 >= 0) lastChar = text2.charCodeAt(t.index - 1);
			else
				for (j = i - 1; j >= 0; j--) {
					if (tokens[j].type === "softbreak" || tokens[j].type === "hardbreak") break;
					if (!tokens[j].content) continue;
					lastChar = tokens[j].content.charCodeAt(tokens[j].content.length - 1);
					break;
				}
			let nextChar = 32;
			if (pos < max) nextChar = text2.charCodeAt(pos);
			else
				for (j = i + 1; j < tokens.length; j++) {
					if (tokens[j].type === "softbreak" || tokens[j].type === "hardbreak") break;
					if (!tokens[j].content) continue;
					nextChar = tokens[j].content.charCodeAt(0);
					break;
				}
			const isLastPunctChar = isPunctCharCode(lastChar);
			const isNextPunctChar = isPunctCharCode(nextChar);
			const isLastWhiteSpace = isWhiteSpace(lastChar);
			const isNextWhiteSpace = isWhiteSpace(nextChar);
			if (isNextWhiteSpace) canOpen = false;
			else if (isNextPunctChar) {
				if (!(isLastWhiteSpace || isLastPunctChar)) canOpen = false;
			}
			if (isLastWhiteSpace) canClose = false;
			else if (isLastPunctChar) {
				if (!(isNextWhiteSpace || isNextPunctChar)) canClose = false;
			}
			if (nextChar === 34 && t[0] === '"') {
				if (lastChar >= 48 && lastChar <= 57) canClose = canOpen = false;
			}
			if (canOpen && canClose) {
				canOpen = isLastPunctChar;
				canClose = isNextPunctChar;
			}
			if (!canOpen && !canClose) {
				if (isSingle) addReplacement(replacements, i, t.index, APOSTROPHE);
				continue;
			}
			if (canClose) {
				j = isSingle ? heads.single : heads.double;
				if (j >= 0 && stack[j].level === thisLevel) {
					const item = stack[j];
					let openQuote;
					let closeQuote;
					if (isSingle) {
						openQuote = state.md.options.quotes[2];
						closeQuote = state.md.options.quotes[3];
					} else {
						openQuote = state.md.options.quotes[0];
						closeQuote = state.md.options.quotes[1];
					}
					addReplacement(replacements, i, t.index, closeQuote);
					addReplacement(replacements, item.tokenIdx, item.contentPos, openQuote);
					truncateStack(stack, heads, j);
					continue OUTER;
				}
			}
			if (canOpen) {
				if (stack.length >= MAX_OPENERS) return;
				stack.push({
					tokenIdx: i,
					contentPos: t.index,
					isSingleQuote: isSingle,
					level: thisLevel,
					prevSameQuoteIdx: isSingle ? heads.single : heads.double,
				});
				if (isSingle) heads.single = stack.length - 1;
				else heads.double = stack.length - 1;
			} else if (canClose && isSingle) addReplacement(replacements, i, t.index, APOSTROPHE);
		}
	}
	Object.keys(replacements).forEach(function (tokenIdx) {
		const idx = Number(tokenIdx);
		tokens[idx].content = applyReplacements(tokens[idx].content, replacements[tokenIdx]);
	});
});
/** @line 1131 */
(function ar(e, t) {
	let n,
		s = [],
		i = { single: -1, double: -1 },
		r = {};
	for (let u = 0; u < e.length; u++) {
		let o = e[u],
			c = e[u].level;
		for (n = s.length - 1; n >= 0 && !(s[n].level <= c); n--);
		if ((ht(s, i, n + 1), o.type !== "text")) continue;
		let a = o.content,
			f = 0,
			h = a.length;
		e: for (; f < h;) {
			at.lastIndex = f;
			let p = at.exec(a);
			if (!p) break;
			let d = !0,
				l = !0;
			f = p.index + 1;
			let R = p[0] === "'",
				k = 32;
			if (p.index - 1 >= 0) k = a.charCodeAt(p.index - 1);
			else
				for (n = u - 1; n >= 0 && !(e[n].type === "softbreak" || e[n].type === "hardbreak"); n--)
					if (e[n].content) {
						k = e[n].content.charCodeAt(e[n].content.length - 1);
						break;
					}
			let x = 32;
			if (f < h) x = a.charCodeAt(f);
			else
				for (
					n = u + 1;
					n < e.length && !(e[n].type === "softbreak" || e[n].type === "hardbreak");
					n++
				)
					if (e[n].content) {
						x = e[n].content.charCodeAt(0);
						break;
					}
			let A = ee(k),
				m = ee(x),
				C = Q(k),
				_ = Q(x);
			if (
				(_ ? (d = !1) : m && (C || A || (d = !1)),
				C ? (l = !1) : A && (_ || m || (l = !1)),
				x === 34 && p[0] === '"' && k >= 48 && k <= 57 && (l = d = !1),
				d && l && ((d = A), (l = m)),
				!d && !l)
			) {
				R && ae(r, u, p.index, lt);
				continue;
			}
			if (l && ((n = R ? i.single : i.double), n >= 0 && s[n].level === c)) {
				let g = s[n],
					v,
					F;
				(R
					? ((v = t.md.options.quotes[2]), (F = t.md.options.quotes[3]))
					: ((v = t.md.options.quotes[0]), (F = t.md.options.quotes[1])),
					ae(r, u, p.index, F),
					ae(r, g.tokenIdx, g.contentPos, v),
					ht(s, i, n));
				continue e;
			}
			if (d) {
				if (s.length >= ur) return;
				(s.push({
					tokenIdx: u,
					contentPos: p.index,
					isSingleQuote: R,
					level: c,
					prevSameQuoteIdx: R ? i.single : i.double,
				}),
					R ? (i.single = s.length - 1) : (i.double = s.length - 1));
			} else l && R && ae(r, u, p.index, lt);
		}
	}
	Object.keys(r).forEach(function (u) {
		let o = Number(u);
		e[o].content = cr(e[o].content, r[u]);
	});
});
/** @line 1228 */
(function (t) {
	let r = Number(t);
	e[r].content = (function (e, t) {
		let r = "",
			n = 0;
		t.sort((e, t) => e.pos - t.pos);
		for (let s = 0; s < t.length; s++) {
			let a = t[s];
			((r += e.slice(n, a.pos) + a.ch), (n = a.pos + 1));
		}
		return r + e.slice(n);
	})(e[r].content, a[t]);
});
/** @line 1233 */
(function smartquotes(state) {
	if (!state.md.options.typographer) return;
	for (let blkIdx = state.tokens.length - 1; blkIdx >= 0; blkIdx--) {
		if (state.tokens[blkIdx].type !== "inline" || !QUOTE_TEST_RE.test(state.tokens[blkIdx].content))
			continue;
		process_inlines(state.tokens[blkIdx].children, state);
	}
});
/** @line 1233 */
(function lr(e) {
	if (e.md.options.typographer)
		for (let t = e.tokens.length - 1; t >= 0; t--)
			e.tokens[t].type !== "inline" || !or.test(e.tokens[t].content) || ar(e.tokens[t].children, e);
});
/** @line 1233 */
(function (e) {
	if (e.md.options.typographer)
		for (let t = e.tokens.length - 1; t >= 0; t--)
			"inline" === e.tokens[t].type &&
				e9.test(e.tokens[t].content) &&
				(function (e, t) {
					let r,
						n = [],
						s = { single: -1, double: -1 },
						a = {};
					for (let i = 0; i < e.length; i++) {
						let u = e[i],
							l = e[i].level;
						for (r = n.length - 1; r >= 0 && !(n[r].level <= l); r--);
						if ((e8(n, s, r + 1), "text" !== u.type)) continue;
						let o = u.content,
							h = 0,
							c = o.length;
						for (; h < c;) {
							e4.lastIndex = h;
							let u = e4.exec(o);
							if (!u) break;
							let f = !0,
								p = !0;
							h = u.index + 1;
							let d = "'" === u[0],
								g = 32;
							if (u.index - 1 >= 0) g = o.charCodeAt(u.index - 1);
							else
								for (
									r = i - 1;
									r >= 0 && "softbreak" !== e[r].type && "hardbreak" !== e[r].type;
									r--
								)
									if (e[r].content) {
										g = e[r].content.charCodeAt(e[r].content.length - 1);
										break;
									}
							let _ = 32;
							if (h < c) _ = o.charCodeAt(h);
							else
								for (
									r = i + 1;
									r < e.length && "softbreak" !== e[r].type && "hardbreak" !== e[r].type;
									r++
								)
									if (e[r].content) {
										_ = e[r].content.charCodeAt(0);
										break;
									}
							let R = eS(g),
								m = eS(_),
								k = eT(g),
								b = eT(_);
							if (
								(b ? (f = !1) : m && !(k || R) && (f = !1),
								k ? (p = !1) : R && !(b || m) && (p = !1),
								34 === _ && '"' === u[0] && g >= 48 && g <= 57 && (p = f = !1),
								f && p && ((f = R), (p = m)),
								!f && !p)
							) {
								d && e7(a, i, u.index, "’");
								continue;
							}
							if (p && (r = d ? s.single : s.double) >= 0 && n[r].level === l) {
								let e,
									l,
									o = n[r];
								(d
									? ((e = t.md.options.quotes[2]), (l = t.md.options.quotes[3]))
									: ((e = t.md.options.quotes[0]), (l = t.md.options.quotes[1])),
									e7(a, i, u.index, l),
									e7(a, o.tokenIdx, o.contentPos, e),
									e8(n, s, r));
								continue;
							}
							if (f) {
								if (n.length >= 1e3) return;
								(n.push({
									tokenIdx: i,
									contentPos: u.index,
									isSingleQuote: d,
									level: l,
									prevSameQuoteIdx: d ? s.single : s.double,
								}),
									d ? (s.single = n.length - 1) : (s.double = n.length - 1));
							} else p && d && e7(a, i, u.index, "’");
						}
					}
					Object.keys(a).forEach(function (t) {
						let r = Number(t);
						e[r].content = (function (e, t) {
							let r = "",
								n = 0;
							t.sort((e, t) => e.pos - t.pos);
							for (let s = 0; s < t.length; s++) {
								let a = t[s];
								((r += e.slice(n, a.pos) + a.ch), (n = a.pos + 1));
							}
							return r + e.slice(n);
						})(e[r].content, a[t]);
					});
				})(e.tokens[t].children, e);
});
/** @line 1241 */
(function join_alt(tokens) {
	let curr, last;
	const max = tokens.length;
	for (curr = 0; curr < max; curr++)
		if (tokens[curr].type === "text_special") tokens[curr].type = "text";
	for (curr = last = 0; curr < max; curr++)
		if (tokens[curr].type === "text" && curr + 1 < max && tokens[curr + 1].type === "text")
			tokens[curr + 1].content = tokens[curr].content + tokens[curr + 1].content;
		else {
			if (curr !== last) tokens[last] = tokens[curr];
			last++;
		}
	if (curr !== last) tokens.length = last;
});
/** @line 1241 */
(function hr(e) {
	let t,
		n,
		s = e.length;
	for (t = 0; t < s; t++) e[t].type === "text_special" && (e[t].type = "text");
	for (t = n = 0; t < s; t++)
		e[t].type === "text" && t + 1 < s && e[t + 1].type === "text"
			? (e[t + 1].content = e[t].content + e[t + 1].content)
			: (t !== n && (e[n] = e[t]), n++);
	t !== n && (e.length = n);
});
/** @line 1252 */
(function text_join(state) {
	let curr, last;
	const blockTokens = state.tokens;
	const l = blockTokens.length;
	for (let j = 0; j < l; j++) {
		if (blockTokens[j].type !== "inline") continue;
		const tokens = blockTokens[j].children;
		const max = tokens.length;
		for (curr = 0; curr < max; curr++) {
			if (tokens[curr].type === "text_special") tokens[curr].type = "text";
			if (tokens[curr].children) join_alt(tokens[curr].children);
		}
		for (curr = last = 0; curr < max; curr++)
			if (tokens[curr].type === "text" && curr + 1 < max && tokens[curr + 1].type === "text")
				tokens[curr + 1].content = tokens[curr].content + tokens[curr + 1].content;
			else {
				if (curr !== last) tokens[last] = tokens[curr];
				last++;
			}
		if (curr !== last) tokens.length = last;
	}
});
/** @line 1252 */
(function fr(e) {
	let t,
		n,
		s = e.tokens,
		i = s.length;
	for (let r = 0; r < i; r++) {
		if (s[r].type !== "inline") continue;
		let u = s[r].children,
			o = u.length;
		for (t = 0; t < o; t++)
			(u[t].type === "text_special" && (u[t].type = "text"), u[t].children && hr(u[t].children));
		for (t = n = 0; t < o; t++)
			u[t].type === "text" && t + 1 < o && u[t + 1].type === "text"
				? (u[t + 1].content = u[t].content + u[t + 1].content)
				: (t !== n && (u[n] = u[t]), n++);
		t !== n && (u.length = n);
	}
});
/** @line 1252 */
(function (e) {
	let t,
		r,
		n = e.tokens,
		s = n.length;
	for (let e = 0; e < s; e++) {
		if ("inline" !== n[e].type) continue;
		let s = n[e].children,
			a = s.length;
		for (t = 0; t < a; t++)
			("text_special" === s[t].type && (s[t].type = "text"),
				s[t].children &&
					(function (e) {
						let t,
							r,
							n = e.length;
						for (t = 0; t < n; t++) "text_special" === e[t].type && (e[t].type = "text");
						for (t = r = 0; t < n; t++)
							"text" === e[t].type && t + 1 < n && "text" === e[t + 1].type
								? (e[t + 1].content = e[t].content + e[t + 1].content)
								: (t !== r && (e[r] = e[t]), r++);
						t !== r && (e.length = r);
					})(s[t].children));
		for (t = r = 0; t < a; t++)
			"text" === s[t].type && t + 1 < a && "text" === s[t + 1].type
				? (s[t + 1].content = s[t].content + s[t + 1].content)
				: (t !== r && (s[r] = s[t]), r++);
		t !== r && (s.length = r);
	}
});
/** @line 1288 */
({
	method() {
		_defineProperty(
			this,
			/**
			 * {@link Ruler} instance. Keep configuration of core rules.
			 */
			"ruler",
			new Ruler(),
		);
		_defineProperty(this, "State", StateCore);
		for (let i = 0; i < _rules$2.length; i++) this.ruler.push(_rules$2[i][0], _rules$2[i][1]);
	},
});
/** @line 1288 */
({
	method() {
		(b(this, "ruler", new ne()), b(this, "State", At));
		for (let e = 0; e < we.length; e++) this.ruler.push(we[e][0], we[e][1]);
	},
});
/** @line 1303 */
({
	method(state) {
		const rules = this.ruler.getRules("");
		for (let i = 0, l = rules.length; i < l; i++) rules[i](state);
	},
});
/** @line 1311 */
({
	method(src, md, env, tokens) {
		_defineProperty(this, "bMarks", []);
		_defineProperty(this, "eMarks", []);
		_defineProperty(this, "tShift", []);
		_defineProperty(this, "sCount", []);
		_defineProperty(this, "bsCount", []);
		_defineProperty(this, "blkIndent", 0);
		_defineProperty(this, "line", 0);
		_defineProperty(this, "lineMax", 0);
		_defineProperty(this, "tight", false);
		_defineProperty(this, "listIndent", -1);
		_defineProperty(this, "parentType", "root");
		_defineProperty(this, "level", 0);
		_defineProperty(this, "Token", Token);
		this.src = src;
		this.md = md;
		this.env = env;
		this.tokens = tokens;
		const s = this.src;
		for (
			let start = 0, pos = 0, indent = 0, offset = 0, len = s.length, indent_found = false;
			pos < len;
			pos++
		) {
			const ch = s.charCodeAt(pos);
			if (!indent_found) {
				if (isSpace(ch)) {
					indent++;
					if (ch === 9) offset += 4 - (offset % 4);
					else offset++;
					continue;
				} else indent_found = true;
			}
			if (ch === 10 || pos === len - 1) {
				if (ch !== 10) pos++;
				this.bMarks.push(start);
				this.eMarks.push(pos);
				this.tShift.push(indent);
				this.sCount.push(offset);
				this.bsCount.push(0);
				indent_found = false;
				indent = 0;
				offset = 0;
				start = pos + 1;
			}
		}
		this.bMarks.push(s.length);
		this.eMarks.push(s.length);
		this.tShift.push(0);
		this.sCount.push(0);
		this.bsCount.push(0);
		this.lineMax = this.bMarks.length - 1;
	},
});
/** @line 1311 */
({
	method(e, t, n, s) {
		(b(this, "bMarks", []),
			b(this, "eMarks", []),
			b(this, "tShift", []),
			b(this, "sCount", []),
			b(this, "bsCount", []),
			b(this, "blkIndent", 0),
			b(this, "line", 0),
			b(this, "lineMax", 0),
			b(this, "tight", !1),
			b(this, "listIndent", -1),
			b(this, "parentType", "root"),
			b(this, "level", 0),
			b(this, "Token", W),
			(this.src = e),
			(this.md = t),
			(this.env = n),
			(this.tokens = s));
		let i = this.src;
		for (let r = 0, u = 0, o = 0, c = 0, a = i.length, f = !1; u < a; u++) {
			let h = i.charCodeAt(u);
			if (!f)
				if (E(h)) {
					(o++, h === 9 ? (c += 4 - (c % 4)) : c++);
					continue;
				} else f = !0;
			(h === 10 || u === a - 1) &&
				(h !== 10 && u++,
				this.bMarks.push(r),
				this.eMarks.push(u),
				this.tShift.push(o),
				this.sCount.push(c),
				this.bsCount.push(0),
				(f = !1),
				(o = 0),
				(c = 0),
				(r = u + 1));
		}
		(this.bMarks.push(i.length),
			this.eMarks.push(i.length),
			this.tShift.push(0),
			this.sCount.push(0),
			this.bsCount.push(0),
			(this.lineMax = this.bMarks.length - 1));
	},
});
/** @line 1311 */
({
	method(e, t, r, n) {
		(eY(this, "bMarks", []),
			eY(this, "eMarks", []),
			eY(this, "tShift", []),
			eY(this, "sCount", []),
			eY(this, "bsCount", []),
			eY(this, "blkIndent", 0),
			eY(this, "line", 0),
			eY(this, "lineMax", 0),
			eY(this, "tight", !1),
			eY(this, "listIndent", -1),
			eY(this, "parentType", "root"),
			eY(this, "level", 0),
			eY(this, "Token", eP),
			(this.src = e),
			(this.md = t),
			(this.env = r),
			(this.tokens = n));
		let s = this.src;
		for (let e = 0, t = 0, r = 0, n = 0, a = s.length, i = !1; t < a; t++) {
			let u = s.charCodeAt(t);
			if (!i)
				if (eJ(u)) {
					(r++, 9 === u ? (n += 4 - (n % 4)) : n++);
					continue;
				} else i = !0;
			(10 === u || t === a - 1) &&
				(10 !== u && t++,
				this.bMarks.push(e),
				this.eMarks.push(t),
				this.tShift.push(r),
				this.sCount.push(n),
				this.bsCount.push(0),
				(i = !1),
				(r = 0),
				(n = 0),
				(e = t + 1));
		}
		(this.bMarks.push(s.length),
			this.eMarks.push(s.length),
			this.tShift.push(0),
			this.sCount.push(0),
			this.bsCount.push(0),
			(this.lineMax = this.bMarks.length - 1));
	},
});
/** @line 1360 */
({
	method(type, tag, nesting) {
		const token = new Token(type, tag, nesting);
		token.block = true;
		if (nesting < 0) this.level--;
		token.level = this.level;
		if (nesting > 0) this.level++;
		this.tokens.push(token);
		return token;
	},
});
/** @line 1360 */
({
	method(e, t, n) {
		let s = new W(e, t, n);
		return (
			(s.block = !0),
			n < 0 && this.level--,
			(s.level = this.level),
			n > 0 && this.level++,
			this.tokens.push(s),
			s
		);
	},
});
/** @line 1372 */
({
	method(from) {
		for (let max = this.lineMax; from < max; from++)
			if (this.bMarks[from] + this.tShift[from] < this.eMarks[from]) break;
		return from;
	},
});
/** @line 1372 */
({
	method(e) {
		for (let t = this.lineMax; e < t && !(this.bMarks[e] + this.tShift[e] < this.eMarks[e]); e++);
		return e;
	},
});
/** @line 1376 */
({
	method(pos) {
		for (let max = this.src.length; pos < max; pos++) if (!isSpace(this.src.charCodeAt(pos))) break;
		return pos;
	},
});
/** @line 1376 */
({
	method(e) {
		for (let t = this.src.length; e < t && E(this.src.charCodeAt(e)); e++);
		return e;
	},
});
/** @line 1380 */
({
	method(pos, min) {
		if (pos <= min) return pos;
		while (pos > min) if (!isSpace(this.src.charCodeAt(--pos))) return pos + 1;
		return pos;
	},
});
/** @line 1380 */
({
	method(e, t) {
		if (e <= t) return e;
		for (; e > t;) if (!E(this.src.charCodeAt(--e))) return e + 1;
		return e;
	},
});
/** @line 1385 */
({
	method(pos, code2) {
		for (let max = this.src.length; pos < max; pos++) if (this.src.charCodeAt(pos) !== code2) break;
		return pos;
	},
});
/** @line 1385 */
({
	method(e, t) {
		for (let n = this.src.length; e < n && this.src.charCodeAt(e) === t; e++);
		return e;
	},
});
/** @line 1389 */
({
	method(pos, code2, min) {
		if (pos <= min) return pos;
		while (pos > min) if (code2 !== this.src.charCodeAt(--pos)) return pos + 1;
		return pos;
	},
});
/** @line 1389 */
({
	method(e, t, n) {
		if (e <= n) return e;
		for (; e > n;) if (t !== this.src.charCodeAt(--e)) return e + 1;
		return e;
	},
});
/** @line 1394 */
({
	method(begin, end, indent, keepLastLF) {
		if (begin >= end) return "";
		const queue = new Array(end - begin);
		for (let i = 0, line = begin; line < end; line++, i++) {
			let lineIndent = 0;
			const lineStart = this.bMarks[line];
			let first = lineStart;
			let last;
			if (line + 1 < end || keepLastLF) last = this.eMarks[line] + 1;
			else last = this.eMarks[line];
			while (first < last && lineIndent < indent) {
				const ch = this.src.charCodeAt(first);
				if (isSpace(ch)) {
					if (ch === 9) lineIndent += 4 - ((lineIndent + this.bsCount[line]) % 4);
					else lineIndent++;
				} else if (first - lineStart < this.tShift[line]) lineIndent++;
				else break;
				first++;
			}
			if (lineIndent > indent)
				queue[i] = new Array(lineIndent - indent + 1).join(" ") + this.src.slice(first, last);
			else queue[i] = this.src.slice(first, last);
		}
		return queue.join("");
	},
});
/** @line 1394 */
({
	method(e, t, n, s) {
		if (e >= t) return "";
		let i = new Array(t - e);
		for (let r = 0, u = e; u < t; u++, r++) {
			let o = 0,
				c = this.bMarks[u],
				a = c,
				f;
			for (u + 1 < t || s ? (f = this.eMarks[u] + 1) : (f = this.eMarks[u]); a < f && o < n;) {
				let h = this.src.charCodeAt(a);
				if (E(h)) h === 9 ? (o += 4 - ((o + this.bsCount[u]) % 4)) : o++;
				else if (a - c < this.tShift[u]) o++;
				else break;
				a++;
			}
			o > n
				? (i[r] = new Array(o - n + 1).join(" ") + this.src.slice(a, f))
				: (i[r] = this.src.slice(a, f));
		}
		return i.join("");
	},
});
/** @line 1394 */
({
	method(e, t, r, n) {
		if (e >= t) return "";
		let s = Array(t - e);
		for (let a = 0, i = e; i < t; i++, a++) {
			let e,
				u = 0,
				l = this.bMarks[i],
				o = l;
			for (e = i + 1 < t || n ? this.eMarks[i] + 1 : this.eMarks[i]; o < e && u < r;) {
				let e = this.src.charCodeAt(o);
				if (eJ(e)) 9 === e ? (u += 4 - ((u + this.bsCount[i]) % 4)) : u++;
				else if (o - l < this.tShift[i]) u++;
				else break;
				o++;
			}
			u > r
				? (s[a] = Array(u - r + 1).join(" ") + this.src.slice(o, e))
				: (s[a] = this.src.slice(o, e));
		}
		return s.join("");
	},
});
/** @line 1420 */
(function getLine(state, line) {
	const pos = state.bMarks[line] + state.tShift[line];
	const max = state.eMarks[line];
	return state.src.slice(pos, max);
});
/** @line 1420 */
(function Ee(e, t) {
	let n = e.bMarks[t] + e.tShift[t],
		s = e.eMarks[t];
	return e.src.slice(n, s);
});
/** @line 1425 */
(function escapedSplit(str) {
	const result = [];
	const max = str.length;
	let pos = 0;
	let ch = str.charCodeAt(pos);
	let isEscaped = false;
	let lastPos = 0;
	let current = "";
	while (pos < max) {
		if (ch === 124) {
			if (!isEscaped) {
				result.push(current + str.substring(lastPos, pos));
				current = "";
				lastPos = pos + 1;
			} else {
				current += str.substring(lastPos, pos - 1);
				lastPos = pos;
			}
		}
		isEscaped = ch === 92;
		pos++;
		ch = str.charCodeAt(pos);
	}
	result.push(current + str.substring(lastPos));
	return result;
});
/** @line 1425 */
(function ft(e) {
	let t = [],
		n = e.length,
		s = 0,
		i = e.charCodeAt(s),
		r = !1,
		u = 0,
		o = "";
	for (; s < n;)
		(i === 124 &&
			(r
				? ((o += e.substring(u, s - 1)), (u = s))
				: (t.push(o + e.substring(u, s)), (o = ""), (u = s + 1))),
			(r = i === 92),
			s++,
			(i = e.charCodeAt(s)));
	return (t.push(o + e.substring(u)), t);
});
/** @line 1425 */
(function ts(e) {
	let t = [],
		r = e.length,
		n = 0,
		s = e.charCodeAt(n),
		a = !1,
		i = 0,
		u = "";
	for (; n < r;)
		(124 === s &&
			(a
				? ((u += e.substring(i, n - 1)), (i = n))
				: (t.push(u + e.substring(i, n)), (u = ""), (i = n + 1))),
			(a = 92 === s),
			n++,
			(s = e.charCodeAt(n)));
	return (t.push(u + e.substring(i)), t);
});
/** @line 1451 */
(function table(state, startLine, endLine, silent) {
	var _state$env, _state$env2, _state$env2$tableCell;
	if (startLine + 2 > endLine) return false;
	let nextLine = startLine + 1;
	if (state.sCount[nextLine] < state.blkIndent) return false;
	if (state.sCount[nextLine] - state.blkIndent >= 4) return false;
	let pos = state.bMarks[nextLine] + state.tShift[nextLine];
	if (pos >= state.eMarks[nextLine]) return false;
	const firstCh = state.src.charCodeAt(pos++);
	if (firstCh !== 124 && firstCh !== 45 && firstCh !== 58) return false;
	if (pos >= state.eMarks[nextLine]) return false;
	const secondCh = state.src.charCodeAt(pos++);
	if (secondCh !== 124 && secondCh !== 45 && secondCh !== 58 && !isSpace(secondCh)) return false;
	if (firstCh === 45 && isSpace(secondCh)) return false;
	while (pos < state.eMarks[nextLine]) {
		const ch = state.src.charCodeAt(pos);
		if (ch !== 124 && ch !== 45 && ch !== 58 && !isSpace(ch)) return false;
		pos++;
	}
	let lineText = getLine(state, startLine + 1);
	let columns = lineText.split("|");
	const aligns = [];
	for (let i = 0; i < columns.length; i++) {
		const t = columns[i].trim();
		if (!t) {
			if (i === 0 || i === columns.length - 1) continue;
			else return false;
		}
		if (!/^:?-+:?$/.test(t)) return false;
		if (t.charCodeAt(t.length - 1) === 58) aligns.push(t.charCodeAt(0) === 58 ? "center" : "right");
		else if (t.charCodeAt(0) === 58) aligns.push("left");
		else aligns.push("");
	}
	lineText = getLine(state, startLine).trim();
	if (lineText.indexOf("|") === -1) return false;
	if (state.sCount[startLine] - state.blkIndent >= 4) return false;
	columns = escapedSplit(lineText);
	if (columns.length && columns[0] === "") columns.shift();
	if (columns.length && columns[columns.length - 1] === "") columns.pop();
	const columnCount = columns.length;
	if (columnCount === 0 || columnCount !== aligns.length) return false;
	if (silent) return true;
	((_state$env = state.env) !== null && _state$env !== void 0) || (state.env = {});
	((_state$env2$tableCell = (_state$env2 = state.env).tableCellBudget) !== null &&
		_state$env2$tableCell !== void 0) ||
		(_state$env2.tableCellBudget = 1e5);
	const oldParentType = state.parentType;
	state.parentType = "table";
	const terminatorRules = state.md.block.ruler.getRules("blockquote");
	const token_to = state.push("table_open", "table", 1);
	const tableLines = [startLine, 0];
	token_to.map = tableLines;
	const token_tho = state.push("thead_open", "thead", 1);
	token_tho.map = [startLine, startLine + 1];
	const token_htro = state.push("tr_open", "tr", 1);
	token_htro.map = [startLine, startLine + 1];
	for (let i = 0; i < columns.length; i++) {
		const token_ho = state.push("th_open", "th", 1);
		if (aligns[i]) token_ho.attrs = [["style", `text-align:${aligns[i]}`]];
		const token_il = state.push("inline", "", 0);
		token_il.content = columns[i].trim();
		token_il.children = [];
		state.push("th_close", "th", -1);
	}
	state.push("tr_close", "tr", -1);
	state.push("thead_close", "thead", -1);
	let tbodyLines;
	for (nextLine = startLine + 2; nextLine < endLine; nextLine++) {
		if (state.sCount[nextLine] < state.blkIndent) break;
		let terminate = false;
		for (let i = 0, l = terminatorRules.length; i < l; i++)
			if (terminatorRules[i](state, nextLine, endLine, true)) {
				terminate = true;
				break;
			}
		if (terminate) break;
		lineText = getLine(state, nextLine).trim();
		if (!lineText) break;
		if (state.sCount[nextLine] - state.blkIndent >= 4) break;
		columns = escapedSplit(lineText);
		if (columns.length && columns[0] === "") columns.shift();
		if (columns.length && columns[columns.length - 1] === "") columns.pop();
		const missingCells = Math.max(0, columnCount - columns.length);
		if (missingCells > state.env.tableCellBudget) break;
		state.env.tableCellBudget -= missingCells;
		if (nextLine === startLine + 2) {
			const token_tbo = state.push("tbody_open", "tbody", 1);
			token_tbo.map = tbodyLines = [startLine + 2, 0];
		}
		const token_tro = state.push("tr_open", "tr", 1);
		token_tro.map = [nextLine, nextLine + 1];
		for (let i = 0; i < columnCount; i++) {
			const token_tdo = state.push("td_open", "td", 1);
			if (aligns[i]) token_tdo.attrs = [["style", `text-align:${aligns[i]}`]];
			const token_il = state.push("inline", "", 0);
			token_il.content = columns[i] ? columns[i].trim() : "";
			token_il.children = [];
			state.push("td_close", "td", -1);
		}
		state.push("tr_close", "tr", -1);
	}
	if (tbodyLines) {
		state.push("tbody_close", "tbody", -1);
		tbodyLines[1] = nextLine;
	}
	state.push("table_close", "table", -1);
	tableLines[1] = nextLine;
	state.parentType = oldParentType;
	state.line = nextLine;
	return true;
});
/** @line 1451 */
(function dr(e, t, n, s) {
	var i, r, u;
	if (t + 2 > n) return !1;
	let o = t + 1;
	if (e.sCount[o] < e.blkIndent || e.sCount[o] - e.blkIndent >= 4) return !1;
	let c = e.bMarks[o] + e.tShift[o];
	if (c >= e.eMarks[o]) return !1;
	let a = e.src.charCodeAt(c++);
	if ((a !== 124 && a !== 45 && a !== 58) || c >= e.eMarks[o]) return !1;
	let f = e.src.charCodeAt(c++);
	if ((f !== 124 && f !== 45 && f !== 58 && !E(f)) || (a === 45 && E(f))) return !1;
	for (; c < e.eMarks[o];) {
		let g = e.src.charCodeAt(c);
		if (g !== 124 && g !== 45 && g !== 58 && !E(g)) return !1;
		c++;
	}
	let h = Ee(e, t + 1),
		p = h.split("|"),
		d = [];
	for (let g = 0; g < p.length; g++) {
		let v = p[g].trim();
		if (!v) {
			if (g === 0 || g === p.length - 1) continue;
			return !1;
		}
		if (!/^:?-+:?$/.test(v)) return !1;
		v.charCodeAt(v.length - 1) === 58
			? d.push(v.charCodeAt(0) === 58 ? "center" : "right")
			: v.charCodeAt(0) === 58
				? d.push("left")
				: d.push("");
	}
	if (((h = Ee(e, t).trim()), h.indexOf("|") === -1 || e.sCount[t] - e.blkIndent >= 4)) return !1;
	((p = ft(h)),
		p.length && p[0] === "" && p.shift(),
		p.length && p[p.length - 1] === "" && p.pop());
	let l = p.length;
	if (l === 0 || l !== d.length) return !1;
	if (s) return !0;
	(((i = e.env) !== null && i !== void 0) || (e.env = {}),
		((u = (r = e.env).tableCellBudget) !== null && u !== void 0) || (r.tableCellBudget = 1e5));
	let R = e.parentType;
	e.parentType = "table";
	let k = e.md.block.ruler.getRules("blockquote"),
		x = e.push("table_open", "table", 1),
		A = [t, 0];
	x.map = A;
	let m = e.push("thead_open", "thead", 1);
	m.map = [t, t + 1];
	let C = e.push("tr_open", "tr", 1);
	C.map = [t, t + 1];
	for (let g = 0; g < p.length; g++) {
		let v = e.push("th_open", "th", 1);
		d[g] && (v.attrs = [["style", `text-align:${d[g]}`]]);
		let F = e.push("inline", "", 0);
		((F.content = p[g].trim()), (F.children = []), e.push("th_close", "th", -1));
	}
	(e.push("tr_close", "tr", -1), e.push("thead_close", "thead", -1));
	let _;
	for (o = t + 2; o < n && !(e.sCount[o] < e.blkIndent); o++) {
		let g = !1;
		for (let D = 0, y = k.length; D < y; D++)
			if (k[D](e, o, n, !0)) {
				g = !0;
				break;
			}
		if (g || ((h = Ee(e, o).trim()), !h) || e.sCount[o] - e.blkIndent >= 4) break;
		((p = ft(h)),
			p.length && p[0] === "" && p.shift(),
			p.length && p[p.length - 1] === "" && p.pop());
		let v = Math.max(0, l - p.length);
		if (v > e.env.tableCellBudget) break;
		if (((e.env.tableCellBudget -= v), o === t + 2)) {
			let D = e.push("tbody_open", "tbody", 1);
			D.map = _ = [t + 2, 0];
		}
		let F = e.push("tr_open", "tr", 1);
		F.map = [o, o + 1];
		for (let D = 0; D < l; D++) {
			let y = e.push("td_open", "td", 1);
			d[D] && (y.attrs = [["style", `text-align:${d[D]}`]]);
			let w = e.push("inline", "", 0);
			((w.content = p[D] ? p[D].trim() : ""), (w.children = []), e.push("td_close", "td", -1));
		}
		e.push("tr_close", "tr", -1);
	}
	return (
		_ && (e.push("tbody_close", "tbody", -1), (_[1] = o)),
		e.push("table_close", "table", -1),
		(A[1] = o),
		(e.parentType = R),
		(e.line = o),
		!0
	);
});
/** @line 1451 */
(function (e, t, r, n) {
	var s;
	let a;
	if (t + 2 > r) return !1;
	let i = t + 1;
	if (e.sCount[i] < e.blkIndent || e.sCount[i] - e.blkIndent >= 4) return !1;
	let u = e.bMarks[i] + e.tShift[i];
	if (u >= e.eMarks[i]) return !1;
	let l = e.src.charCodeAt(u++);
	if ((124 !== l && 45 !== l && 58 !== l) || u >= e.eMarks[i]) return !1;
	let o = e.src.charCodeAt(u++);
	if ((124 !== o && 45 !== o && 58 !== o && !eJ(o)) || (45 === l && eJ(o))) return !1;
	for (; u < e.eMarks[i];) {
		let t = e.src.charCodeAt(u);
		if (124 !== t && 45 !== t && 58 !== t && !eJ(t)) return !1;
		u++;
	}
	let h = tn(e, t + 1),
		c = h.split("|"),
		f = [];
	for (let e = 0; e < c.length; e++) {
		let t = c[e].trim();
		if (!t)
			if (0 === e || e === c.length - 1) continue;
			else return !1;
		if (!/^:?-+:?$/.test(t)) return !1;
		58 === t.charCodeAt(t.length - 1)
			? f.push(58 === t.charCodeAt(0) ? "center" : "right")
			: 58 === t.charCodeAt(0)
				? f.push("left")
				: f.push("");
	}
	if (-1 === (h = tn(e, t).trim()).indexOf("|") || e.sCount[t] - e.blkIndent >= 4) return !1;
	((c = ts(h)).length && "" === c[0] && c.shift(), c.length && "" === c[c.length - 1] && c.pop());
	let p = c.length;
	if (0 === p || p !== f.length) return !1;
	if (n) return !0;
	(null != e.env || (e.env = {}), null != (s = e.env).tableCellBudget || (s.tableCellBudget = 1e5));
	let d = e.parentType;
	e.parentType = "table";
	let g = e.md.block.ruler.getRules("blockquote"),
		_ = e.push("table_open", "table", 1),
		R = [t, 0];
	((_.map = R),
		(e.push("thead_open", "thead", 1).map = [t, t + 1]),
		(e.push("tr_open", "tr", 1).map = [t, t + 1]));
	for (let t = 0; t < c.length; t++) {
		let r = e.push("th_open", "th", 1);
		f[t] && (r.attrs = [["style", `text-align:${f[t]}`]]);
		let n = e.push("inline", "", 0);
		((n.content = c[t].trim()), (n.children = []), e.push("th_close", "th", -1));
	}
	for (
		e.push("tr_close", "tr", -1), e.push("thead_close", "thead", -1), i = t + 2;
		i < r && !(e.sCount[i] < e.blkIndent);
		i++
	) {
		let n = !1;
		for (let t = 0, s = g.length; t < s; t++)
			if (g[t](e, i, r, !0)) {
				n = !0;
				break;
			}
		if (n || !(h = tn(e, i).trim()) || e.sCount[i] - e.blkIndent >= 4) break;
		((c = ts(h)).length && "" === c[0] && c.shift(), c.length && "" === c[c.length - 1] && c.pop());
		let s = Math.max(0, p - c.length);
		if (s > e.env.tableCellBudget) break;
		((e.env.tableCellBudget -= s),
			i === t + 2 && (e.push("tbody_open", "tbody", 1).map = a = [t + 2, 0]),
			(e.push("tr_open", "tr", 1).map = [i, i + 1]));
		for (let t = 0; t < p; t++) {
			let r = e.push("td_open", "td", 1);
			f[t] && (r.attrs = [["style", `text-align:${f[t]}`]]);
			let n = e.push("inline", "", 0);
			((n.content = c[t] ? c[t].trim() : ""), (n.children = []), e.push("td_close", "td", -1));
		}
		e.push("tr_close", "tr", -1);
	}
	return (
		a && (e.push("tbody_close", "tbody", -1), (a[1] = i)),
		e.push("table_close", "table", -1),
		(R[1] = i),
		(e.parentType = d),
		(e.line = i),
		!0
	);
});
/** @line 1560 */
(function code(state, startLine, endLine) {
	if (state.sCount[startLine] - state.blkIndent < 4) return false;
	let nextLine = startLine + 1;
	let last = nextLine;
	while (nextLine < endLine) {
		if (state.isEmpty(nextLine)) {
			nextLine++;
			continue;
		}
		if (state.sCount[nextLine] - state.blkIndent >= 4) {
			nextLine++;
			last = nextLine;
			continue;
		}
		break;
	}
	state.line = last;
	const token = state.push("code_block", "code", 0);
	token.content = state.getLines(startLine, last, 4 + state.blkIndent, false) + "\n";
	token.map = [startLine, state.line];
	return true;
});
/** @line 1560 */
(function pr(e, t, n) {
	if (e.sCount[t] - e.blkIndent < 4) return !1;
	let s = t + 1,
		i = s;
	for (; s < n;) {
		if (e.isEmpty(s)) {
			s++;
			continue;
		}
		if (e.sCount[s] - e.blkIndent >= 4) {
			(s++, (i = s));
			continue;
		}
		break;
	}
	e.line = i;
	let r = e.push("code_block", "code", 0);
	return (
		(r.content =
			e.getLines(t, i, 4 + e.blkIndent, !1) +
			`
`),
		(r.map = [t, e.line]),
		!0
	);
});
/** @line 1560 */
(function (e, t, r) {
	if (e.sCount[t] - e.blkIndent < 4) return !1;
	let n = t + 1,
		s = n;
	for (; n < r;) {
		if (e.isEmpty(n)) {
			n++;
			continue;
		}
		if (e.sCount[n] - e.blkIndent >= 4) {
			s = ++n;
			continue;
		}
		break;
	}
	e.line = s;
	let a = e.push("code_block", "code", 0);
	return ((a.content = e.getLines(t, s, 4 + e.blkIndent, !1) + "\n"), (a.map = [t, e.line]), !0);
});
/** @line 1583 */
(function fence(state, startLine, endLine, silent) {
	let pos = state.bMarks[startLine] + state.tShift[startLine];
	let max = state.eMarks[startLine];
	if (state.sCount[startLine] - state.blkIndent >= 4) return false;
	if (pos + 3 > max) return false;
	const marker = state.src.charCodeAt(pos);
	if (marker !== 126 && marker !== 96) return false;
	let mem = pos;
	pos = state.skipChars(pos, marker);
	let len = pos - mem;
	if (len < 3) return false;
	const markup = state.src.slice(mem, pos);
	const params = state.src.slice(pos, max);
	if (marker === 96) {
		if (params.indexOf(String.fromCharCode(marker)) >= 0) return false;
	}
	if (silent) return true;
	let nextLine = startLine;
	let haveEndMarker = false;
	for (;;) {
		nextLine++;
		if (nextLine >= endLine) break;
		pos = mem = state.bMarks[nextLine] + state.tShift[nextLine];
		max = state.eMarks[nextLine];
		if (pos < max && state.sCount[nextLine] < state.blkIndent) break;
		if (state.src.charCodeAt(pos) !== marker) continue;
		if (state.sCount[nextLine] - state.blkIndent >= 4) continue;
		pos = state.skipChars(pos, marker);
		if (pos - mem < len) continue;
		pos = state.skipSpaces(pos);
		if (pos < max) continue;
		haveEndMarker = true;
		break;
	}
	len = state.sCount[startLine];
	state.line = nextLine + (haveEndMarker ? 1 : 0);
	const token = state.push("fence", "code", 0);
	token.info = params;
	token.content = state.getLines(startLine + 1, nextLine, len, true);
	token.markup = markup;
	token.map = [startLine, state.line];
	return true;
});
/** @line 1583 */
(function mr(e, t, n, s) {
	let i = e.bMarks[t] + e.tShift[t],
		r = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4 || i + 3 > r) return !1;
	let u = e.src.charCodeAt(i);
	if (u !== 126 && u !== 96) return !1;
	let o = i;
	i = e.skipChars(i, u);
	let c = i - o;
	if (c < 3) return !1;
	let a = e.src.slice(o, i),
		f = e.src.slice(i, r);
	if (u === 96 && f.indexOf(String.fromCharCode(u)) >= 0) return !1;
	if (s) return !0;
	let h = t,
		p = !1;
	for (
		;
		h++,
			!(
				h >= n ||
				((i = o = e.bMarks[h] + e.tShift[h]), (r = e.eMarks[h]), i < r && e.sCount[h] < e.blkIndent)
			);
	)
		if (
			e.src.charCodeAt(i) === u &&
			!(e.sCount[h] - e.blkIndent >= 4) &&
			((i = e.skipChars(i, u)), !(i - o < c) && ((i = e.skipSpaces(i)), !(i < r)))
		) {
			p = !0;
			break;
		}
	((c = e.sCount[t]), (e.line = h + (p ? 1 : 0)));
	let d = e.push("fence", "code", 0);
	return (
		(d.info = f),
		(d.content = e.getLines(t + 1, h, c, !0)),
		(d.markup = a),
		(d.map = [t, e.line]),
		!0
	);
});
/** @line 1583 */
(function(e,t,r,n){let s=e.bMarks[t]+e.tShift[t],a=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4||s+3>a)return!1;let i=e.src.charCodeAt(s);if(126!==i&&96!==i)return!1;let u=s,l=(s=e.skipChars(s,i))-u;if(l<3)return!1;let o=e.src.slice(u,s),h=e.src.slice(s,a);if(96===i&&h.indexOf(String.fromCharCode(i))>=0)return!1;if(n)return!0;let c=t,f=!1;for(;!(++c>=r)&&(!((s=u=e.bMarks[c]+e.tShift[c])<(a=e.eMarks[c]))||!(e.sCount[c]<e.blkIndent));){;if(!(e.src.charCodeAt(s)!==i||e.sCount[c]-e.blkIndent>=4||(s=e.skipChars(s,i))-u<l)&&!((s=e.skipSpaces(s))<a)){f=!0;break}}l=e.sCount[t],e.line=c+ +!!f;let p=e.push("fence","code",0);return p.info=h,p.content=e.getLines(t+1,c,l,!0),p.markup=o,p.map=[t,e.line],!0});
/** @line 1627 */
(function blockquote(state, startLine, endLine, silent) {
	let pos = state.bMarks[startLine] + state.tShift[startLine];
	let max = state.eMarks[startLine];
	const oldLineMax = state.lineMax;
	if (state.sCount[startLine] - state.blkIndent >= 4) return false;
	if (state.src.charCodeAt(pos) !== 62) return false;
	if (silent) return true;
	const oldBMarks = [];
	const oldBSCount = [];
	const oldSCount = [];
	const oldTShift = [];
	const terminatorRules = state.md.block.ruler.getRules("blockquote");
	const oldParentType = state.parentType;
	state.parentType = "blockquote";
	let lastLineEmpty = false;
	let nextLine;
	for (nextLine = startLine; nextLine < endLine; nextLine++) {
		const isOutdented = state.sCount[nextLine] < state.blkIndent;
		pos = state.bMarks[nextLine] + state.tShift[nextLine];
		max = state.eMarks[nextLine];
		if (pos >= max) break;
		if (state.src.charCodeAt(pos++) === 62 && !isOutdented) {
			let initial = state.sCount[nextLine] + 1;
			let spaceAfterMarker;
			let adjustTab;
			if (state.src.charCodeAt(pos) === 32) {
				pos++;
				initial++;
				adjustTab = false;
				spaceAfterMarker = true;
			} else if (state.src.charCodeAt(pos) === 9) {
				spaceAfterMarker = true;
				if ((state.bsCount[nextLine] + initial) % 4 === 3) {
					pos++;
					initial++;
					adjustTab = false;
				} else adjustTab = true;
			} else spaceAfterMarker = false;
			let offset = initial;
			oldBMarks.push(state.bMarks[nextLine]);
			state.bMarks[nextLine] = pos;
			while (pos < max) {
				const ch = state.src.charCodeAt(pos);
				if (isSpace(ch)) {
					if (ch === 9)
						offset += 4 - ((offset + state.bsCount[nextLine] + (adjustTab ? 1 : 0)) % 4);
					else offset++;
				} else break;
				pos++;
			}
			lastLineEmpty = pos >= max;
			oldBSCount.push(state.bsCount[nextLine]);
			state.bsCount[nextLine] = state.sCount[nextLine] + 1 + (spaceAfterMarker ? 1 : 0);
			oldSCount.push(state.sCount[nextLine]);
			state.sCount[nextLine] = offset - initial;
			oldTShift.push(state.tShift[nextLine]);
			state.tShift[nextLine] = pos - state.bMarks[nextLine];
			continue;
		}
		if (lastLineEmpty) break;
		let terminate = false;
		for (let i = 0, l = terminatorRules.length; i < l; i++)
			if (terminatorRules[i](state, nextLine, endLine, true)) {
				terminate = true;
				break;
			}
		if (terminate) {
			state.lineMax = nextLine;
			if (state.blkIndent !== 0) {
				oldBMarks.push(state.bMarks[nextLine]);
				oldBSCount.push(state.bsCount[nextLine]);
				oldTShift.push(state.tShift[nextLine]);
				oldSCount.push(state.sCount[nextLine]);
				state.sCount[nextLine] -= state.blkIndent;
			}
			break;
		}
		oldBMarks.push(state.bMarks[nextLine]);
		oldBSCount.push(state.bsCount[nextLine]);
		oldTShift.push(state.tShift[nextLine]);
		oldSCount.push(state.sCount[nextLine]);
		state.sCount[nextLine] = -1;
	}
	const oldIndent = state.blkIndent;
	state.blkIndent = 0;
	const token_o = state.push("blockquote_open", "blockquote", 1);
	token_o.markup = ">";
	const lines = [startLine, 0];
	token_o.map = lines;
	state.md.block.tokenize(state, startLine, nextLine);
	const token_c = state.push("blockquote_close", "blockquote", -1);
	token_c.markup = ">";
	state.lineMax = oldLineMax;
	state.parentType = oldParentType;
	lines[1] = state.line;
	for (let i = 0; i < oldTShift.length; i++) {
		state.bMarks[i + startLine] = oldBMarks[i];
		state.tShift[i + startLine] = oldTShift[i];
		state.sCount[i + startLine] = oldSCount[i];
		state.bsCount[i + startLine] = oldBSCount[i];
	}
	state.blkIndent = oldIndent;
	return true;
});
/** @line 1627 */
(function _r(e, t, n, s) {
	let i = e.bMarks[t] + e.tShift[t],
		r = e.eMarks[t],
		u = e.lineMax;
	if (e.sCount[t] - e.blkIndent >= 4 || e.src.charCodeAt(i) !== 62) return !1;
	if (s) return !0;
	let o = [],
		c = [],
		a = [],
		f = [],
		h = e.md.block.ruler.getRules("blockquote"),
		p = e.parentType;
	e.parentType = "blockquote";
	let d = !1,
		l;
	for (l = t; l < n; l++) {
		let m = e.sCount[l] < e.blkIndent;
		if (((i = e.bMarks[l] + e.tShift[l]), (r = e.eMarks[l]), i >= r)) break;
		if (e.src.charCodeAt(i++) === 62 && !m) {
			let _ = e.sCount[l] + 1,
				g,
				v;
			e.src.charCodeAt(i) === 32
				? (i++, _++, (v = !1), (g = !0))
				: e.src.charCodeAt(i) === 9
					? ((g = !0), (e.bsCount[l] + _) % 4 === 3 ? (i++, _++, (v = !1)) : (v = !0))
					: (g = !1);
			let F = _;
			for (o.push(e.bMarks[l]), e.bMarks[l] = i; i < r;) {
				let D = e.src.charCodeAt(i);
				if (E(D)) D === 9 ? (F += 4 - ((F + e.bsCount[l] + (v ? 1 : 0)) % 4)) : F++;
				else break;
				i++;
			}
			((d = i >= r),
				c.push(e.bsCount[l]),
				(e.bsCount[l] = e.sCount[l] + 1 + (g ? 1 : 0)),
				a.push(e.sCount[l]),
				(e.sCount[l] = F - _),
				f.push(e.tShift[l]),
				(e.tShift[l] = i - e.bMarks[l]));
			continue;
		}
		if (d) break;
		let C = !1;
		for (let _ = 0, g = h.length; _ < g; _++)
			if (h[_](e, l, n, !0)) {
				C = !0;
				break;
			}
		if (C) {
			((e.lineMax = l),
				e.blkIndent !== 0 &&
					(o.push(e.bMarks[l]),
					c.push(e.bsCount[l]),
					f.push(e.tShift[l]),
					a.push(e.sCount[l]),
					(e.sCount[l] -= e.blkIndent)));
			break;
		}
		(o.push(e.bMarks[l]),
			c.push(e.bsCount[l]),
			f.push(e.tShift[l]),
			a.push(e.sCount[l]),
			(e.sCount[l] = -1));
	}
	let R = e.blkIndent;
	e.blkIndent = 0;
	let k = e.push("blockquote_open", "blockquote", 1);
	k.markup = ">";
	let x = [t, 0];
	((k.map = x), e.md.block.tokenize(e, t, l));
	let A = e.push("blockquote_close", "blockquote", -1);
	((A.markup = ">"), (e.lineMax = u), (e.parentType = p), (x[1] = e.line));
	for (let m = 0; m < f.length; m++)
		((e.bMarks[m + t] = o[m]),
			(e.tShift[m + t] = f[m]),
			(e.sCount[m + t] = a[m]),
			(e.bsCount[m + t] = c[m]));
	return ((e.blkIndent = R), !0);
});
/** @line 1627 */
(function (e, t, r, n) {
	let s,
		a = e.bMarks[t] + e.tShift[t],
		i = e.eMarks[t],
		u = e.lineMax;
	if (e.sCount[t] - e.blkIndent >= 4 || 62 !== e.src.charCodeAt(a)) return !1;
	if (n) return !0;
	let l = [],
		o = [],
		h = [],
		c = [],
		f = e.md.block.ruler.getRules("blockquote"),
		p = e.parentType;
	e.parentType = "blockquote";
	let d = !1;
	for (s = t; s < r; s++) {
		let t = e.sCount[s] < e.blkIndent;
		if ((a = e.bMarks[s] + e.tShift[s]) >= (i = e.eMarks[s])) break;
		if (62 === e.src.charCodeAt(a++) && !t) {
			let t,
				r,
				n = e.sCount[s] + 1;
			32 === e.src.charCodeAt(a)
				? (a++, n++, (r = !1), (t = !0))
				: 9 === e.src.charCodeAt(a)
					? ((t = !0), (e.bsCount[s] + n) % 4 == 3 ? (a++, n++, (r = !1)) : (r = !0))
					: (t = !1);
			let u = n;
			for (l.push(e.bMarks[s]), e.bMarks[s] = a; a < i;) {
				let t = e.src.charCodeAt(a);
				if (eJ(t)) 9 === t ? (u += 4 - ((u + e.bsCount[s] + +!!r) % 4)) : u++;
				else break;
				a++;
			}
			((d = a >= i),
				o.push(e.bsCount[s]),
				(e.bsCount[s] = e.sCount[s] + 1 + +!!t),
				h.push(e.sCount[s]),
				(e.sCount[s] = u - n),
				c.push(e.tShift[s]),
				(e.tShift[s] = a - e.bMarks[s]));
			continue;
		}
		if (d) break;
		let n = !1;
		for (let t = 0, a = f.length; t < a; t++)
			if (f[t](e, s, r, !0)) {
				n = !0;
				break;
			}
		if (n) {
			((e.lineMax = s),
				0 !== e.blkIndent &&
					(l.push(e.bMarks[s]),
					o.push(e.bsCount[s]),
					c.push(e.tShift[s]),
					h.push(e.sCount[s]),
					(e.sCount[s] -= e.blkIndent)));
			break;
		}
		(l.push(e.bMarks[s]),
			o.push(e.bsCount[s]),
			c.push(e.tShift[s]),
			h.push(e.sCount[s]),
			(e.sCount[s] = -1));
	}
	let g = e.blkIndent;
	e.blkIndent = 0;
	let _ = e.push("blockquote_open", "blockquote", 1);
	_.markup = ">";
	let R = [t, 0];
	((_.map = R),
		e.md.block.tokenize(e, t, s),
		(e.push("blockquote_close", "blockquote", -1).markup = ">"),
		(e.lineMax = u),
		(e.parentType = p),
		(R[1] = e.line));
	for (let r = 0; r < c.length; r++)
		((e.bMarks[r + t] = l[r]),
			(e.tShift[r + t] = c[r]),
			(e.sCount[r + t] = h[r]),
			(e.bsCount[r + t] = o[r]));
	return ((e.blkIndent = g), !0);
});
/** @line 1730 */
(function hr(state, startLine, endLine, silent) {
	const max = state.eMarks[startLine];
	if (state.sCount[startLine] - state.blkIndent >= 4) return false;
	let pos = state.bMarks[startLine] + state.tShift[startLine];
	const marker = state.src.charCodeAt(pos++);
	if (marker !== 42 && marker !== 45 && marker !== 95) return false;
	let cnt = 1;
	while (pos < max) {
		const ch = state.src.charCodeAt(pos++);
		if (ch !== marker && !isSpace(ch)) return false;
		if (ch === marker) cnt++;
	}
	if (cnt < 3) return false;
	if (silent) return true;
	state.line = startLine + 1;
	const token = state.push("hr", "hr", 0);
	token.map = [startLine, state.line];
	token.markup = Array(cnt + 1).join(String.fromCharCode(marker));
	return true;
});
/** @line 1730 */
(function gr(e, t, n, s) {
	let i = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4) return !1;
	let r = e.bMarks[t] + e.tShift[t],
		u = e.src.charCodeAt(r++);
	if (u !== 42 && u !== 45 && u !== 95) return !1;
	let o = 1;
	for (; r < i;) {
		let a = e.src.charCodeAt(r++);
		if (a !== u && !E(a)) return !1;
		a === u && o++;
	}
	if (o < 3) return !1;
	if (s) return !0;
	e.line = t + 1;
	let c = e.push("hr", "hr", 0);
	return ((c.map = [t, e.line]), (c.markup = Array(o + 1).join(String.fromCharCode(u))), !0);
});
/** @line 1730 */
(function (e, t, r, n) {
	let s = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4) return !1;
	let a = e.bMarks[t] + e.tShift[t],
		i = e.src.charCodeAt(a++);
	if (42 !== i && 45 !== i && 95 !== i) return !1;
	let u = 1;
	for (; a < s;) {
		let t = e.src.charCodeAt(a++);
		if (t !== i && !eJ(t)) return !1;
		t === i && u++;
	}
	if (u < 3) return !1;
	if (n) return !0;
	e.line = t + 1;
	let l = e.push("hr", "hr", 0);
	return ((l.map = [t, e.line]), (l.markup = Array(u + 1).join(String.fromCharCode(i))), !0);
});
/** @line 1751 */
(function skipBulletListMarker(state, startLine) {
	const max = state.eMarks[startLine];
	let pos = state.bMarks[startLine] + state.tShift[startLine];
	const marker = state.src.charCodeAt(pos++);
	if (marker !== 42 && marker !== 45 && marker !== 43) return -1;
	if (pos < max) {
		if (!isSpace(state.src.charCodeAt(pos))) return -1;
	}
	return pos;
});
/** @line 1751 */
(function dt(e, t) {
	let n = e.eMarks[t],
		s = e.bMarks[t] + e.tShift[t],
		i = e.src.charCodeAt(s++);
	return (i !== 42 && i !== 45 && i !== 43) || (s < n && !E(e.src.charCodeAt(s))) ? -1 : s;
});
/** @line 1751 */
(function ta(e, t) {
	let r = e.eMarks[t],
		n = e.bMarks[t] + e.tShift[t],
		s = e.src.charCodeAt(n++);
	return (42 !== s && 45 !== s && 43 !== s) || (n < r && !eJ(e.src.charCodeAt(n))) ? -1 : n;
});
/** @line 1761 */
(function skipOrderedListMarker(state, startLine) {
	const start = state.bMarks[startLine] + state.tShift[startLine];
	const max = state.eMarks[startLine];
	let pos = start;
	if (pos + 1 >= max) return -1;
	let ch = state.src.charCodeAt(pos++);
	if (ch < 48 || ch > 57) return -1;
	for (;;) {
		if (pos >= max) return -1;
		ch = state.src.charCodeAt(pos++);
		if (ch >= 48 && ch <= 57) {
			if (pos - start >= 10) return -1;
			continue;
		}
		if (ch === 41 || ch === 46) break;
		return -1;
	}
	if (pos < max) {
		ch = state.src.charCodeAt(pos);
		if (!isSpace(ch)) return -1;
	}
	return pos;
});
/** @line 1761 */
(function pt(e, t) {
	let n = e.bMarks[t] + e.tShift[t],
		s = e.eMarks[t],
		i = n;
	if (i + 1 >= s) return -1;
	let r = e.src.charCodeAt(i++);
	if (r < 48 || r > 57) return -1;
	for (;;) {
		if (i >= s) return -1;
		if (((r = e.src.charCodeAt(i++)), r >= 48 && r <= 57)) {
			if (i - n >= 10) return -1;
			continue;
		}
		if (r === 41 || r === 46) break;
		return -1;
	}
	return i < s && ((r = e.src.charCodeAt(i)), !E(r)) ? -1 : i;
});
/** @line 1761 */
(function ti(e, t) {
	let r = e.bMarks[t] + e.tShift[t],
		n = e.eMarks[t],
		s = r;
	if (s + 1 >= n) return -1;
	let a = e.src.charCodeAt(s++);
	if (a < 48 || a > 57) return -1;
	for (;;) {
		if (s >= n) return -1;
		if ((a = e.src.charCodeAt(s++)) >= 48 && a <= 57) {
			if (s - r >= 10) return -1;
			continue;
		}
		if (41 === a || 46 === a) break;
		return -1;
	}
	return s < n && !eJ((a = e.src.charCodeAt(s))) ? -1 : s;
});
/** @line 1784 */
(function markTightParagraphs(state, idx) {
	const level = state.level + 2;
	for (let i = idx + 2, l = state.tokens.length - 2; i < l; i++)
		if (state.tokens[i].level === level && state.tokens[i].type === "paragraph_open") {
			state.tokens[i + 2].hidden = true;
			state.tokens[i].hidden = true;
			i += 2;
		}
});
/** @line 1784 */
(function kr(e, t) {
	let n = e.level + 2;
	for (let s = t + 2, i = e.tokens.length - 2; s < i; s++)
		e.tokens[s].level === n &&
			e.tokens[s].type === "paragraph_open" &&
			((e.tokens[s + 2].hidden = !0), (e.tokens[s].hidden = !0), (s += 2));
});
/** @line 1792 */
(function list(state, startLine, endLine, silent) {
	let max, pos, start, token;
	let nextLine = startLine;
	let tight = true;
	if (state.sCount[nextLine] - state.blkIndent >= 4) return false;
	if (
		state.listIndent >= 0 &&
		state.sCount[nextLine] - state.listIndent >= 4 &&
		state.sCount[nextLine] < state.blkIndent
	)
		return false;
	let isTerminatingParagraph = false;
	if (silent && state.parentType === "paragraph") {
		if (state.sCount[nextLine] >= state.blkIndent) isTerminatingParagraph = true;
	}
	let isOrdered;
	let markerValue;
	let posAfterMarker;
	if ((posAfterMarker = skipOrderedListMarker(state, nextLine)) >= 0) {
		isOrdered = true;
		start = state.bMarks[nextLine] + state.tShift[nextLine];
		markerValue = Number(state.src.slice(start, posAfterMarker - 1));
		if (isTerminatingParagraph && markerValue !== 1) return false;
	} else if ((posAfterMarker = skipBulletListMarker(state, nextLine)) >= 0) isOrdered = false;
	else return false;
	if (isTerminatingParagraph) {
		if (state.skipSpaces(posAfterMarker) >= state.eMarks[nextLine]) return false;
	}
	if (silent) return true;
	const markerCharCode = state.src.charCodeAt(posAfterMarker - 1);
	const listTokIdx = state.tokens.length;
	if (isOrdered) {
		token = state.push("ordered_list_open", "ol", 1);
		if (markerValue !== 1) token.attrs = [["start", markerValue]];
	} else token = state.push("bullet_list_open", "ul", 1);
	const listLines = [nextLine, 0];
	token.map = listLines;
	token.markup = String.fromCharCode(markerCharCode);
	let prevEmptyEnd = false;
	const terminatorRules = state.md.block.ruler.getRules("list");
	const oldParentType = state.parentType;
	state.parentType = "list";
	while (nextLine < endLine) {
		pos = posAfterMarker;
		max = state.eMarks[nextLine];
		const initial =
			state.sCount[nextLine] + posAfterMarker - (state.bMarks[nextLine] + state.tShift[nextLine]);
		let offset = initial;
		while (pos < max) {
			const ch = state.src.charCodeAt(pos);
			if (ch === 9) offset += 4 - ((offset + state.bsCount[nextLine]) % 4);
			else if (ch === 32) offset++;
			else break;
			pos++;
		}
		const contentStart = pos;
		let indentAfterMarker;
		if (contentStart >= max) indentAfterMarker = 1;
		else indentAfterMarker = offset - initial;
		if (indentAfterMarker > 4) indentAfterMarker = 1;
		const indent = initial + indentAfterMarker;
		token = state.push("list_item_open", "li", 1);
		token.markup = String.fromCharCode(markerCharCode);
		const itemLines = [nextLine, 0];
		token.map = itemLines;
		if (isOrdered) token.info = state.src.slice(start, posAfterMarker - 1);
		const oldTight = state.tight;
		const oldTShift = state.tShift[nextLine];
		const oldSCount = state.sCount[nextLine];
		const oldListIndent = state.listIndent;
		state.listIndent = state.blkIndent;
		state.blkIndent = indent;
		state.tight = true;
		state.tShift[nextLine] = contentStart - state.bMarks[nextLine];
		state.sCount[nextLine] = offset;
		if (contentStart >= max && state.isEmpty(nextLine + 1))
			state.line = Math.min(state.line + 2, endLine);
		else state.md.block.tokenize(state, nextLine, endLine);
		if (!state.tight || prevEmptyEnd) tight = false;
		prevEmptyEnd = state.line - nextLine > 1 && state.isEmpty(state.line - 1);
		state.blkIndent = state.listIndent;
		state.listIndent = oldListIndent;
		state.tShift[nextLine] = oldTShift;
		state.sCount[nextLine] = oldSCount;
		state.tight = oldTight;
		token = state.push("list_item_close", "li", -1);
		token.markup = String.fromCharCode(markerCharCode);
		nextLine = state.line;
		itemLines[1] = nextLine;
		if (nextLine >= endLine) break;
		if (state.sCount[nextLine] < state.blkIndent) break;
		if (state.sCount[nextLine] - state.blkIndent >= 4) break;
		let terminate = false;
		for (let i = 0, l = terminatorRules.length; i < l; i++)
			if (terminatorRules[i](state, nextLine, endLine, true)) {
				terminate = true;
				break;
			}
		if (terminate) break;
		if (isOrdered) {
			posAfterMarker = skipOrderedListMarker(state, nextLine);
			if (posAfterMarker < 0) break;
			start = state.bMarks[nextLine] + state.tShift[nextLine];
		} else {
			posAfterMarker = skipBulletListMarker(state, nextLine);
			if (posAfterMarker < 0) break;
		}
		if (markerCharCode !== state.src.charCodeAt(posAfterMarker - 1)) break;
	}
	if (isOrdered) token = state.push("ordered_list_close", "ol", -1);
	else token = state.push("bullet_list_close", "ul", -1);
	token.markup = String.fromCharCode(markerCharCode);
	listLines[1] = nextLine;
	state.line = nextLine;
	state.parentType = oldParentType;
	if (tight) markTightParagraphs(state, listTokIdx);
	return true;
});
/** @line 1792 */
(function Rr(e, t, n, s) {
	let i,
		r,
		u,
		o,
		c = t,
		a = !0;
	if (
		e.sCount[c] - e.blkIndent >= 4 ||
		(e.listIndent >= 0 && e.sCount[c] - e.listIndent >= 4 && e.sCount[c] < e.blkIndent)
	)
		return !1;
	let f = !1;
	s && e.parentType === "paragraph" && e.sCount[c] >= e.blkIndent && (f = !0);
	let h, p, d;
	if ((d = pt(e, c)) >= 0) {
		if (
			((h = !0), (u = e.bMarks[c] + e.tShift[c]), (p = Number(e.src.slice(u, d - 1))), f && p !== 1)
		)
			return !1;
	} else if ((d = dt(e, c)) >= 0) h = !1;
	else return !1;
	if (f && e.skipSpaces(d) >= e.eMarks[c]) return !1;
	if (s) return !0;
	let l = e.src.charCodeAt(d - 1),
		R = e.tokens.length;
	h
		? ((o = e.push("ordered_list_open", "ol", 1)), p !== 1 && (o.attrs = [["start", p]]))
		: (o = e.push("bullet_list_open", "ul", 1));
	let k = [c, 0];
	((o.map = k), (o.markup = String.fromCharCode(l)));
	let x = !1,
		A = e.md.block.ruler.getRules("list"),
		m = e.parentType;
	for (e.parentType = "list"; c < n;) {
		((r = d), (i = e.eMarks[c]));
		let C = e.sCount[c] + d - (e.bMarks[c] + e.tShift[c]),
			_ = C;
		for (; r < i;) {
			let I = e.src.charCodeAt(r);
			if (I === 9) _ += 4 - ((_ + e.bsCount[c]) % 4);
			else if (I === 32) _++;
			else break;
			r++;
		}
		let g = r,
			v;
		(g >= i ? (v = 1) : (v = _ - C), v > 4 && (v = 1));
		let F = C + v;
		((o = e.push("list_item_open", "li", 1)), (o.markup = String.fromCharCode(l)));
		let D = [c, 0];
		((o.map = D), h && (o.info = e.src.slice(u, d - 1)));
		let y = e.tight,
			w = e.tShift[c],
			T = e.sCount[c],
			M = e.listIndent;
		if (
			((e.listIndent = e.blkIndent),
			(e.blkIndent = F),
			(e.tight = !0),
			(e.tShift[c] = g - e.bMarks[c]),
			(e.sCount[c] = _),
			g >= i && e.isEmpty(c + 1)
				? (e.line = Math.min(e.line + 2, n))
				: e.md.block.tokenize(e, c, n),
			(!e.tight || x) && (a = !1),
			(x = e.line - c > 1 && e.isEmpty(e.line - 1)),
			(e.blkIndent = e.listIndent),
			(e.listIndent = M),
			(e.tShift[c] = w),
			(e.sCount[c] = T),
			(e.tight = y),
			(o = e.push("list_item_close", "li", -1)),
			(o.markup = String.fromCharCode(l)),
			(c = e.line),
			(D[1] = c),
			c >= n || e.sCount[c] < e.blkIndent || e.sCount[c] - e.blkIndent >= 4)
		)
			break;
		let S = !1;
		for (let I = 0, Jt = A.length; I < Jt; I++)
			if (A[I](e, c, n, !0)) {
				S = !0;
				break;
			}
		if (S) break;
		if (h) {
			if (((d = pt(e, c)), d < 0)) break;
			u = e.bMarks[c] + e.tShift[c];
		} else if (((d = dt(e, c)), d < 0)) break;
		if (l !== e.src.charCodeAt(d - 1)) break;
	}
	return (
		h ? (o = e.push("ordered_list_close", "ol", -1)) : (o = e.push("bullet_list_close", "ul", -1)),
		(o.markup = String.fromCharCode(l)),
		(k[1] = c),
		(e.line = c),
		(e.parentType = m),
		a && kr(e, R),
		!0
	);
});
/** @line 1792 */
(function (e, t, r, n) {
	let s,
		a,
		i,
		u,
		l,
		o,
		h,
		c = t,
		f = !0;
	if (
		e.sCount[c] - e.blkIndent >= 4 ||
		(e.listIndent >= 0 && e.sCount[c] - e.listIndent >= 4 && e.sCount[c] < e.blkIndent)
	)
		return !1;
	let p = !1;
	if (
		(n && "paragraph" === e.parentType && e.sCount[c] >= e.blkIndent && (p = !0),
		(h = ti(e, c)) >= 0)
	) {
		if (
			((l = !0), (i = e.bMarks[c] + e.tShift[c]), (o = Number(e.src.slice(i, h - 1))), p && 1 !== o)
		)
			return !1;
	} else {
		if (!((h = ta(e, c)) >= 0)) return !1;
		l = !1;
	}
	if (p && e.skipSpaces(h) >= e.eMarks[c]) return !1;
	if (n) return !0;
	let d = e.src.charCodeAt(h - 1),
		g = e.tokens.length;
	l
		? ((u = e.push("ordered_list_open", "ol", 1)), 1 !== o && (u.attrs = [["start", o]]))
		: (u = e.push("bullet_list_open", "ul", 1));
	let _ = [c, 0];
	((u.map = _), (u.markup = String.fromCharCode(d)));
	let R = !1,
		m = e.md.block.ruler.getRules("list"),
		k = e.parentType;
	for (e.parentType = "list"; c < r;) {
		let t;
		((a = h), (s = e.eMarks[c]));
		let n = e.sCount[c] + h - (e.bMarks[c] + e.tShift[c]),
			o = n;
		for (; a < s;) {
			let t = e.src.charCodeAt(a);
			if (9 === t) o += 4 - ((o + e.bsCount[c]) % 4);
			else if (32 === t) o++;
			else break;
			a++;
		}
		let p = a;
		(t = p >= s ? 1 : o - n) > 4 && (t = 1);
		let g = n + t;
		(u = e.push("list_item_open", "li", 1)).markup = String.fromCharCode(d);
		let _ = [c, 0];
		((u.map = _), l && (u.info = e.src.slice(i, h - 1)));
		let k = e.tight,
			b = e.tShift[c],
			v = e.sCount[c],
			C = e.listIndent;
		if (
			((e.listIndent = e.blkIndent),
			(e.blkIndent = g),
			(e.tight = !0),
			(e.tShift[c] = p - e.bMarks[c]),
			(e.sCount[c] = o),
			p >= s && e.isEmpty(c + 1)
				? (e.line = Math.min(e.line + 2, r))
				: e.md.block.tokenize(e, c, r),
			(!e.tight || R) && (f = !1),
			(R = e.line - c > 1 && e.isEmpty(e.line - 1)),
			(e.blkIndent = e.listIndent),
			(e.listIndent = C),
			(e.tShift[c] = b),
			(e.sCount[c] = v),
			(e.tight = k),
			((u = e.push("list_item_close", "li", -1)).markup = String.fromCharCode(d)),
			(c = e.line),
			(_[1] = c),
			c >= r || e.sCount[c] < e.blkIndent || e.sCount[c] - e.blkIndent >= 4)
		)
			break;
		let D = !1;
		for (let t = 0, n = m.length; t < n; t++)
			if (m[t](e, c, r, !0)) {
				D = !0;
				break;
			}
		if (D) break;
		if (l) {
			if ((h = ti(e, c)) < 0) break;
			i = e.bMarks[c] + e.tShift[c];
		} else if ((h = ta(e, c)) < 0) break;
		if (d !== e.src.charCodeAt(h - 1)) break;
	}
	return (
		((u = l
			? e.push("ordered_list_close", "ol", -1)
			: e.push("bullet_list_close", "ul", -1)).markup = String.fromCharCode(d)),
		(_[1] = c),
		(e.line = c),
		(e.parentType = k),
		f &&
			(function (e, t) {
				let r = e.level + 2;
				for (let n = t + 2, s = e.tokens.length - 2; n < s; n++)
					e.tokens[n].level === r &&
						"paragraph_open" === e.tokens[n].type &&
						((e.tokens[n + 2].hidden = !0), (e.tokens[n].hidden = !0), (n += 2));
			})(e, g),
		!0
	);
});
/** @line 1904 */
(function countCodePoints(str) {
	let length = str.length;
	for (let i = 0; i < str.length - 1; i++) {
		const high = str.charCodeAt(i);
		if (high < 55296 || high > 56319) continue;
		const low = str.charCodeAt(i + 1);
		if (low >= 56320 && low <= 57343) {
			length--;
			i++;
		}
	}
	return length;
});
/** @line 1920 */
(function getNextLinePos(state, nextLine) {
	const endLine = state.lineMax;
	if (nextLine >= endLine || state.isEmpty(nextLine)) return -1;
	let isContinuation = false;
	if (state.sCount[nextLine] - state.blkIndent > 3) isContinuation = true;
	if (state.sCount[nextLine] < 0) isContinuation = true;
	if (!isContinuation) {
		const terminatorRules = state.md.block.ruler.getRules("reference");
		const oldParentType = state.parentType;
		state.parentType = "reference";
		let terminate = false;
		for (let i = 0, l = terminatorRules.length; i < l; i++)
			if (terminatorRules[i](state, nextLine, endLine, true)) {
				terminate = true;
				break;
			}
		state.parentType = oldParentType;
		if (terminate) return -1;
	}
	return state.bMarks[nextLine] + state.tShift[nextLine];
});
/** @line 1920 */
(function le(e, t) {
	let n = e.lineMax;
	if (t >= n || e.isEmpty(t)) return -1;
	let s = !1;
	if ((e.sCount[t] - e.blkIndent > 3 && (s = !0), e.sCount[t] < 0 && (s = !0), !s)) {
		let i = e.md.block.ruler.getRules("reference"),
			r = e.parentType;
		e.parentType = "reference";
		let u = !1;
		for (let o = 0, c = i.length; o < c; o++)
			if (i[o](e, t, n, !0)) {
				u = !0;
				break;
			}
		if (((e.parentType = r), u)) return -1;
	}
	return e.bMarks[t] + e.tShift[t];
});
/** @line 1940 */
(function reference(state, startLine, _endLine, silent) {
	const src = state.src;
	let pos = state.bMarks[startLine] + state.tShift[startLine];
	let nextLine = startLine + 1;
	if (state.sCount[startLine] - state.blkIndent >= 4) return false;
	if (src.charCodeAt(pos) !== 91) return false;
	let max = lineEnd(state, startLine);
	let rawLabel = "";
	let labelEnd = -1;
	let segmentStart = ++pos;
	while (pos < max) {
		if (rawLabel.length + pos - segmentStart > MAX_LABEL_LENGTH * 2) return false;
		let ch = src.charCodeAt(pos);
		if (ch === 91) return false;
		if (ch === 93) {
			labelEnd = pos;
			break;
		}
		if (ch === 92) ch = src.charCodeAt(++pos);
		if (ch === 10 && pos < max) {
			const nextPos = getNextLinePos(state, nextLine);
			if (nextPos < 0) return false;
			rawLabel += src.slice(segmentStart, max);
			pos = segmentStart = nextPos;
			max = lineEnd(state, nextLine++);
			continue;
		}
		pos++;
	}
	if (labelEnd < 0 || src.charCodeAt(labelEnd + 1) !== 58) return false;
	rawLabel += src.slice(segmentStart, labelEnd);
	if (rawLabel.length > MAX_LABEL_LENGTH && countCodePoints(rawLabel) > MAX_LABEL_LENGTH)
		return false;
	pos = labelEnd + 2;
	while (pos < max) {
		const ch = src.charCodeAt(pos);
		if (ch === 10) {
			const nextPos = getNextLinePos(state, nextLine);
			if (nextPos < 0) break;
			pos = nextPos;
			max = lineEnd(state, nextLine++);
		} else if (isSpace(ch)) pos++;
		else break;
	}
	const destRes = state.md.helpers.parseLinkDestination(src, pos, max);
	if (!destRes.ok) return false;
	const href = state.md.normalizeLink(destRes.str);
	if (!state.md.validateLink(href)) return false;
	pos = destRes.pos;
	const destEndPos = pos;
	const destEndMax = max;
	const destEndLineNo = nextLine;
	while (pos < max) {
		const ch = src.charCodeAt(pos);
		if (ch === 10) {
			const nextPos = getNextLinePos(state, nextLine);
			if (nextPos < 0) break;
			pos = nextPos;
			max = lineEnd(state, nextLine++);
		} else if (isSpace(ch)) pos++;
		else break;
	}
	const titleStart = pos;
	let titleRes = state.md.helpers.parseLinkTitle(src, pos, max);
	while (titleRes.can_continue) {
		const nextPos = getNextLinePos(state, nextLine);
		if (nextPos < 0) break;
		pos = nextPos;
		max = lineEnd(state, nextLine++);
		titleRes = state.md.helpers.parseLinkTitle(src, pos, max, titleRes);
	}
	let title;
	if (titleStart !== destEndPos && titleRes.ok) {
		title = titleRes.str;
		pos = titleRes.pos;
	} else {
		title = "";
		pos = destEndPos;
		max = destEndMax;
		nextLine = destEndLineNo;
	}
	while (pos < max) {
		if (!isSpace(src.charCodeAt(pos))) break;
		pos++;
	}
	if (pos < max && src.charCodeAt(pos) !== 10) {
		if (title) {
			title = "";
			pos = destEndPos;
			max = destEndMax;
			nextLine = destEndLineNo;
			while (pos < max) {
				if (!isSpace(src.charCodeAt(pos))) break;
				pos++;
			}
		}
	}
	if (pos < max && src.charCodeAt(pos) !== 10) return false;
	const label = normalizeReference(rawLabel);
	if (!label) return false;
	if (silent) return true;
	if (typeof state.env.references === "undefined") state.env.references = {};
	if (typeof state.env.references[label] === "undefined")
		state.env.references[label] = {
			title,
			href,
		};
	const token = state.push("reference_definition", "", 0);
	token.map = [startLine, nextLine];
	token.hidden = true;
	const meta = /* @__PURE__ */ Object.create(null);
	meta.label = label;
	token.meta = meta;
	state.line = nextLine;
	return true;
});
/** @line 1940 */
(function br(e, t, n, s) {
	let i = e.src,
		r = e.bMarks[t] + e.tShift[t],
		u = t + 1;
	if (e.sCount[t] - e.blkIndent >= 4 || i.charCodeAt(r) !== 91) return !1;
	let o = G(e, t),
		c = "",
		a = -1,
		f = ++r;
	for (; r < o;) {
		if (c.length + r - f > Fe * 2) return !1;
		let g = i.charCodeAt(r);
		if (g === 91) return !1;
		if (g === 93) {
			a = r;
			break;
		}
		if ((g === 92 && (g = i.charCodeAt(++r)), g === 10 && r < o)) {
			let v = le(e, u);
			if (v < 0) return !1;
			((c += i.slice(f, o)), (r = f = v), (o = G(e, u++)));
			continue;
		}
		r++;
	}
	if (a < 0 || i.charCodeAt(a + 1) !== 58 || ((c += i.slice(f, a)), c.length > Fe && xr(c) > Fe))
		return !1;
	for (r = a + 2; r < o;) {
		let g = i.charCodeAt(r);
		if (g === 10) {
			let v = le(e, u);
			if (v < 0) break;
			((r = v), (o = G(e, u++)));
		} else if (E(g)) r++;
		else break;
	}
	let h = e.md.helpers.parseLinkDestination(i, r, o);
	if (!h.ok) return !1;
	let p = e.md.normalizeLink(h.str);
	if (!e.md.validateLink(p)) return !1;
	r = h.pos;
	let d = r,
		l = o,
		R = u;
	for (; r < o;) {
		let g = i.charCodeAt(r);
		if (g === 10) {
			let v = le(e, u);
			if (v < 0) break;
			((r = v), (o = G(e, u++)));
		} else if (E(g)) r++;
		else break;
	}
	let k = r,
		x = e.md.helpers.parseLinkTitle(i, r, o);
	for (; x.can_continue;) {
		let g = le(e, u);
		if (g < 0) break;
		((r = g), (o = G(e, u++)), (x = e.md.helpers.parseLinkTitle(i, r, o, x)));
	}
	let A;
	for (
		k !== d && x.ok ? ((A = x.str), (r = x.pos)) : ((A = ""), (r = d), (o = l), (u = R));
		r < o && E(i.charCodeAt(r));
	)
		r++;
	if (r < o && i.charCodeAt(r) !== 10 && A)
		for (A = "", r = d, o = l, u = R; r < o && E(i.charCodeAt(r));) r++;
	if (r < o && i.charCodeAt(r) !== 10) return !1;
	let m = fe(c);
	if (!m) return !1;
	if (s) return !0;
	(typeof e.env.references > "u" && (e.env.references = {}),
		typeof e.env.references[m] > "u" && (e.env.references[m] = { title: A, href: p }));
	let C = e.push("reference_definition", "", 0);
	((C.map = [t, u]), (C.hidden = !0));
	let _ = Object.create(null);
	return ((_.label = m), (C.meta = _), (e.line = u), !0);
});
/** @line 1940 */
(function (e, t, r, n) {
	let s,
		a = e.src,
		i = e.bMarks[t] + e.tShift[t],
		u = t + 1;
	if (e.sCount[t] - e.blkIndent >= 4 || 91 !== a.charCodeAt(i)) return !1;
	let l = tu(e, t),
		o = "",
		h = -1,
		c = ++i;
	for (; i < l;) {
		if (o.length + i - c > 1998) return !1;
		let t = a.charCodeAt(i);
		if (91 === t) return !1;
		if (93 === t) {
			h = i;
			break;
		}
		if ((92 === t && (t = a.charCodeAt(++i)), 10 === t && i < l)) {
			let t = tl(e, u);
			if (t < 0) return !1;
			((o += a.slice(c, l)), (i = c = t), (l = tu(e, u++)));
			continue;
		}
		i++;
	}
	if (
		h < 0 ||
		58 !== a.charCodeAt(h + 1) ||
		((o += a.slice(c, h)).length > 999 &&
			(function (e) {
				let t = e.length;
				for (let r = 0; r < e.length - 1; r++) {
					let n = e.charCodeAt(r);
					if (n < 55296 || n > 56319) continue;
					let s = e.charCodeAt(r + 1);
					s >= 56320 && s <= 57343 && (t--, r++);
				}
				return t;
			})(o) > 999)
	)
		return !1;
	for (i = h + 2; i < l;) {
		let t = a.charCodeAt(i);
		if (10 === t) {
			let t = tl(e, u);
			if (t < 0) break;
			((i = t), (l = tu(e, u++)));
		} else if (eJ(t)) i++;
		else break;
	}
	let f = e.md.helpers.parseLinkDestination(a, i, l);
	if (!f.ok) return !1;
	let p = e.md.normalizeLink(f.str);
	if (!e.md.validateLink(p)) return !1;
	let d = (i = f.pos),
		g = l,
		_ = u;
	for (; i < l;) {
		let t = a.charCodeAt(i);
		if (10 === t) {
			let t = tl(e, u);
			if (t < 0) break;
			((i = t), (l = tu(e, u++)));
		} else if (eJ(t)) i++;
		else break;
	}
	let R = i,
		m = e.md.helpers.parseLinkTitle(a, i, l);
	for (; m.can_continue;) {
		let t = tl(e, u);
		if (t < 0) break;
		((i = t), (l = tu(e, u++)), (m = e.md.helpers.parseLinkTitle(a, i, l, m)));
	}
	for (
		R !== d && m.ok ? ((s = m.str), (i = m.pos)) : ((s = ""), (i = d), (l = g), (u = _));
		i < l && eJ(a.charCodeAt(i));
	)
		i++;
	if (i < l && 10 !== a.charCodeAt(i) && s)
		for (s = "", i = d, l = g, u = _; i < l && eJ(a.charCodeAt(i));) i++;
	if (i < l && 10 !== a.charCodeAt(i)) return !1;
	let k = eM(o);
	if (!k) return !1;
	if (n) return !0;
	(void 0 === e.env.references && (e.env.references = {}),
		void 0 === e.env.references[k] && (e.env.references[k] = { title: s, href: p }));
	let b = e.push("reference_definition", "", 0);
	((b.map = [t, u]), (b.hidden = !0));
	let v = Object.create(null);
	return ((v.label = k), (b.meta = v), (e.line = u), !0);
});
/** @line 2166 */
(function html_block(state, startLine, endLine, silent) {
	let pos = state.bMarks[startLine] + state.tShift[startLine];
	let max = state.eMarks[startLine];
	if (state.sCount[startLine] - state.blkIndent >= 4) return false;
	if (!state.md.options.html) return false;
	if (state.src.charCodeAt(pos) !== 60) return false;
	let lineText = state.src.slice(pos, max);
	let i = 0;
	for (; i < HTML_SEQUENCES.length; i++) if (HTML_SEQUENCES[i][0].test(lineText)) break;
	if (i === HTML_SEQUENCES.length) return false;
	if (silent) return HTML_SEQUENCES[i][2];
	let nextLine = startLine + 1;
	const endsOnBlankLine = HTML_SEQUENCES[i][1].test("");
	if (!HTML_SEQUENCES[i][1].test(lineText))
		for (; nextLine < endLine; nextLine++) {
			if (state.sCount[nextLine] < state.blkIndent) {
				if (endsOnBlankLine || !state.isEmpty(nextLine)) break;
			}
			pos = state.bMarks[nextLine] + state.tShift[nextLine];
			max = state.eMarks[nextLine];
			lineText = state.src.slice(pos, max);
			if (HTML_SEQUENCES[i][1].test(lineText)) {
				if (lineText.length !== 0) nextLine++;
				break;
			}
		}
	state.line = nextLine;
	const token = state.push("html_block", "", 0);
	token.map = [startLine, nextLine];
	token.content = state.getLines(startLine, nextLine, state.blkIndent, true);
	return true;
});
/** @line 2166 */
(function Ar(e, t, n, s) {
	let i = e.bMarks[t] + e.tShift[t],
		r = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4 || !e.md.options.html || e.src.charCodeAt(i) !== 60) return !1;
	let u = e.src.slice(i, r),
		o = 0;
	for (; o < U.length && !U[o][0].test(u); o++);
	if (o === U.length) return !1;
	if (s) return U[o][2];
	let c = t + 1,
		a = U[o][1].test("");
	if (!U[o][1].test(u)) {
		for (; c < n && !(e.sCount[c] < e.blkIndent && (a || !e.isEmpty(c))); c++)
			if (
				((i = e.bMarks[c] + e.tShift[c]),
				(r = e.eMarks[c]),
				(u = e.src.slice(i, r)),
				U[o][1].test(u))
			) {
				u.length !== 0 && c++;
				break;
			}
	}
	e.line = c;
	let f = e.push("html_block", "", 0);
	return ((f.map = [t, c]), (f.content = e.getLines(t, c, e.blkIndent, !0)), !0);
});
/** @line 2166 */
(function (e, t, r, n) {
	let s = e.bMarks[t] + e.tShift[t],
		a = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4 || !e.md.options.html || 60 !== e.src.charCodeAt(s)) return !1;
	let i = e.src.slice(s, a),
		u = 0;
	for (; u < tp.length && !tp[u][0].test(i); u++);
	if (u === tp.length) return !1;
	if (n) return tp[u][2];
	let l = t + 1,
		o = tp[u][1].test("");
	if (!tp[u][1].test(i)) {
		for (; l < r && (!(e.sCount[l] < e.blkIndent) || (!o && e.isEmpty(l))); l++)
			if (
				((s = e.bMarks[l] + e.tShift[l]),
				(a = e.eMarks[l]),
				(i = e.src.slice(s, a)),
				tp[u][1].test(i))
			) {
				0 !== i.length && l++;
				break;
			}
	}
	e.line = l;
	let h = e.push("html_block", "", 0);
	return ((h.map = [t, l]), (h.content = e.getLines(t, l, e.blkIndent, !0)), !0);
});
/** @line 2198 */
(function heading(state, startLine, endLine, silent) {
	let pos = state.bMarks[startLine] + state.tShift[startLine];
	let max = state.eMarks[startLine];
	if (state.sCount[startLine] - state.blkIndent >= 4) return false;
	let ch = state.src.charCodeAt(pos);
	if (ch !== 35 || pos >= max) return false;
	let level = 1;
	ch = state.src.charCodeAt(++pos);
	while (ch === 35 && pos < max && level <= 6) {
		level++;
		ch = state.src.charCodeAt(++pos);
	}
	if (level > 6 || (pos < max && !isSpace(ch))) return false;
	if (silent) return true;
	max = state.skipSpacesBack(max, pos);
	const tmp = state.skipCharsBack(max, 35, pos);
	if (tmp > pos && isSpace(state.src.charCodeAt(tmp - 1))) max = tmp;
	state.line = startLine + 1;
	const token_o = state.push("heading_open", `h${level}`, 1);
	token_o.markup = "########".slice(0, level);
	token_o.map = [startLine, state.line];
	const token_i = state.push("inline", "", 0);
	token_i.content = asciiTrim(state.src.slice(pos, max));
	token_i.map = [startLine, state.line];
	token_i.children = [];
	const token_c = state.push("heading_close", `h${level}`, -1);
	token_c.markup = "########".slice(0, level);
	return true;
});
/** @line 2198 */
(function wr(e, t, n, s) {
	let i = e.bMarks[t] + e.tShift[t],
		r = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4) return !1;
	let u = e.src.charCodeAt(i);
	if (u !== 35 || i >= r) return !1;
	let o = 1;
	for (u = e.src.charCodeAt(++i); u === 35 && i < r && o <= 6;) (o++, (u = e.src.charCodeAt(++i)));
	if (o > 6 || (i < r && !E(u))) return !1;
	if (s) return !0;
	r = e.skipSpacesBack(r, i);
	let c = e.skipCharsBack(r, 35, i);
	(c > i && E(e.src.charCodeAt(c - 1)) && (r = c), (e.line = t + 1));
	let a = e.push("heading_open", `h${o}`, 1);
	((a.markup = "########".slice(0, o)), (a.map = [t, e.line]));
	let f = e.push("inline", "", 0);
	((f.content = re(e.src.slice(i, r))), (f.map = [t, e.line]), (f.children = []));
	let h = e.push("heading_close", `h${o}`, -1);
	return ((h.markup = "########".slice(0, o)), !0);
});
/** @line 2198 */
(function (e, t, r, n) {
	let s = e.bMarks[t] + e.tShift[t],
		a = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4) return !1;
	let i = e.src.charCodeAt(s);
	if (35 !== i || s >= a) return !1;
	let u = 1;
	for (i = e.src.charCodeAt(++s); 35 === i && s < a && u <= 6;) (u++, (i = e.src.charCodeAt(++s)));
	if (u > 6 || (s < a && !eJ(i))) return !1;
	if (n) return !0;
	a = e.skipSpacesBack(a, s);
	let l = e.skipCharsBack(a, 35, s);
	(l > s && eJ(e.src.charCodeAt(l - 1)) && (a = l), (e.line = t + 1));
	let o = e.push("heading_open", `h${u}`, 1);
	((o.markup = "########".slice(0, u)), (o.map = [t, e.line]));
	let h = e.push("inline", "", 0);
	return (
		(h.content = eq(e.src.slice(s, a))),
		(h.map = [t, e.line]),
		(h.children = []),
		(e.push("heading_close", `h${u}`, -1).markup = "########".slice(0, u)),
		!0
	);
});
/** @line 2228 */
(function lheading(state, startLine, endLine) {
	const terminatorRules = state.md.block.ruler.getRules("paragraph");
	if (state.sCount[startLine] - state.blkIndent >= 4) return false;
	const oldParentType = state.parentType;
	state.parentType = "paragraph";
	let level = 0;
	let marker;
	let nextLine = startLine + 1;
	for (; nextLine < endLine && !state.isEmpty(nextLine); nextLine++) {
		if (state.sCount[nextLine] - state.blkIndent > 3) continue;
		if (state.sCount[nextLine] >= state.blkIndent) {
			let pos = state.bMarks[nextLine] + state.tShift[nextLine];
			const max = state.eMarks[nextLine];
			if (pos < max) {
				marker = state.src.charCodeAt(pos);
				if (marker === 45 || marker === 61) {
					pos = state.skipChars(pos, marker);
					pos = state.skipSpaces(pos);
					if (pos >= max) {
						level = marker === 61 ? 1 : 2;
						break;
					}
				}
			}
		}
		if (state.sCount[nextLine] < 0) continue;
		let terminate = false;
		for (let i = 0, l = terminatorRules.length; i < l; i++)
			if (terminatorRules[i](state, nextLine, endLine, true)) {
				terminate = true;
				break;
			}
		if (terminate) break;
	}
	if (!level) {
		state.parentType = oldParentType;
		return false;
	}
	const content = asciiTrim(state.getLines(startLine, nextLine, state.blkIndent, false));
	state.line = nextLine + 1;
	const token_o = state.push("heading_open", `h${level}`, 1);
	token_o.markup = String.fromCharCode(marker);
	token_o.map = [startLine, state.line];
	const token_i = state.push("inline", "", 0);
	token_i.content = content;
	token_i.map = [startLine, state.line - 1];
	token_i.children = [];
	const token_c = state.push("heading_close", `h${level}`, -1);
	token_c.markup = String.fromCharCode(marker);
	state.parentType = oldParentType;
	return true;
});
/** @line 2228 */
(function Er(e, t, n) {
	let s = e.md.block.ruler.getRules("paragraph");
	if (e.sCount[t] - e.blkIndent >= 4) return !1;
	let i = e.parentType;
	e.parentType = "paragraph";
	let r = 0,
		u,
		o = t + 1;
	for (; o < n && !e.isEmpty(o); o++) {
		if (e.sCount[o] - e.blkIndent > 3) continue;
		if (e.sCount[o] >= e.blkIndent) {
			let d = e.bMarks[o] + e.tShift[o],
				l = e.eMarks[o];
			if (
				d < l &&
				((u = e.src.charCodeAt(d)),
				(u === 45 || u === 61) && ((d = e.skipChars(d, u)), (d = e.skipSpaces(d)), d >= l))
			) {
				r = u === 61 ? 1 : 2;
				break;
			}
		}
		if (e.sCount[o] < 0) continue;
		let p = !1;
		for (let d = 0, l = s.length; d < l; d++)
			if (s[d](e, o, n, !0)) {
				p = !0;
				break;
			}
		if (p) break;
	}
	if (!r) return ((e.parentType = i), !1);
	let c = re(e.getLines(t, o, e.blkIndent, !1));
	e.line = o + 1;
	let a = e.push("heading_open", `h${r}`, 1);
	((a.markup = String.fromCharCode(u)), (a.map = [t, e.line]));
	let f = e.push("inline", "", 0);
	((f.content = c), (f.map = [t, e.line - 1]), (f.children = []));
	let h = e.push("heading_close", `h${r}`, -1);
	return ((h.markup = String.fromCharCode(u)), (e.parentType = i), !0);
});
/** @line 2228 */
(function (e, t, r) {
	let n,
		s = e.md.block.ruler.getRules("paragraph");
	if (e.sCount[t] - e.blkIndent >= 4) return !1;
	let a = e.parentType;
	e.parentType = "paragraph";
	let i = 0,
		u = t + 1;
	for (; u < r && !e.isEmpty(u); u++) {
		if (e.sCount[u] - e.blkIndent > 3) continue;
		if (e.sCount[u] >= e.blkIndent) {
			let t = e.bMarks[u] + e.tShift[u],
				r = e.eMarks[u];
			if (
				t < r &&
				(45 === (n = e.src.charCodeAt(t)) || 61 === n) &&
				((t = e.skipChars(t, n)), (t = e.skipSpaces(t)) >= r)
			) {
				i = 61 === n ? 1 : 2;
				break;
			}
		}
		if (e.sCount[u] < 0) continue;
		let t = !1;
		for (let n = 0, a = s.length; n < a; n++)
			if (s[n](e, u, r, !0)) {
				t = !0;
				break;
			}
		if (t) break;
	}
	if (!i) return ((e.parentType = a), !1);
	let l = eq(e.getLines(t, u, e.blkIndent, !1));
	e.line = u + 1;
	let o = e.push("heading_open", `h${i}`, 1);
	((o.markup = String.fromCharCode(n)), (o.map = [t, e.line]));
	let h = e.push("inline", "", 0);
	return (
		(h.content = l),
		(h.map = [t, e.line - 1]),
		(h.children = []),
		(e.push("heading_close", `h${i}`, -1).markup = String.fromCharCode(n)),
		(e.parentType = a),
		!0
	);
});
/** @line 2280 */
(function paragraph(state, startLine, endLine) {
	const terminatorRules = state.md.block.ruler.getRules("paragraph");
	const oldParentType = state.parentType;
	let nextLine = startLine + 1;
	state.parentType = "paragraph";
	for (; nextLine < endLine && !state.isEmpty(nextLine); nextLine++) {
		if (state.sCount[nextLine] - state.blkIndent > 3) continue;
		if (state.sCount[nextLine] < 0) continue;
		let terminate = false;
		for (let i = 0, l = terminatorRules.length; i < l; i++)
			if (terminatorRules[i](state, nextLine, endLine, true)) {
				terminate = true;
				break;
			}
		if (terminate) break;
	}
	const content = asciiTrim(state.getLines(startLine, nextLine, state.blkIndent, false));
	state.line = nextLine;
	const token_o = state.push("paragraph_open", "p", 1);
	token_o.map = [startLine, state.line];
	const token_i = state.push("inline", "", 0);
	token_i.content = content;
	token_i.map = [startLine, state.line];
	token_i.children = [];
	state.push("paragraph_close", "p", -1);
	state.parentType = oldParentType;
	return true;
});
/** @line 2280 */
(function Fr(e, t, n) {
	let s = e.md.block.ruler.getRules("paragraph"),
		i = e.parentType,
		r = t + 1;
	for (e.parentType = "paragraph"; r < n && !e.isEmpty(r); r++) {
		if (e.sCount[r] - e.blkIndent > 3 || e.sCount[r] < 0) continue;
		let a = !1;
		for (let f = 0, h = s.length; f < h; f++)
			if (s[f](e, r, n, !0)) {
				a = !0;
				break;
			}
		if (a) break;
	}
	let u = re(e.getLines(t, r, e.blkIndent, !1));
	e.line = r;
	let o = e.push("paragraph_open", "p", 1);
	o.map = [t, e.line];
	let c = e.push("inline", "", 0);
	return (
		(c.content = u),
		(c.map = [t, e.line]),
		(c.children = []),
		e.push("paragraph_close", "p", -1),
		(e.parentType = i),
		!0
	);
});
/** @line 2280 */
(function (e, t, r) {
	let n = e.md.block.ruler.getRules("paragraph"),
		s = e.parentType,
		a = t + 1;
	for (e.parentType = "paragraph"; a < r && !e.isEmpty(a); a++) {
		if (e.sCount[a] - e.blkIndent > 3 || e.sCount[a] < 0) continue;
		let t = !1;
		for (let s = 0, i = n.length; s < i; s++)
			if (n[s](e, a, r, !0)) {
				t = !0;
				break;
			}
		if (t) break;
	}
	let i = eq(e.getLines(t, a, e.blkIndent, !1));
	((e.line = a), (e.push("paragraph_open", "p", 1).map = [t, e.line]));
	let u = e.push("inline", "", 0);
	return (
		(u.content = i),
		(u.map = [t, e.line]),
		(u.children = []),
		e.push("paragraph_close", "p", -1),
		(e.parentType = s),
		!0
	);
});
/** @line 2380 */
({
	method() {
		_defineProperty(
			this,
			/**
			 * {@link Ruler} instance. Keep configuration of block rules.
			 */
			"ruler",
			new Ruler(),
		);
		_defineProperty(this, "State", StateBlock);
		for (let i = 0; i < _rules$1.length; i++)
			this.ruler.push(_rules$1[i][0], _rules$1[i][1], { alt: (_rules$1[i][2] || []).slice() });
	},
});
/** @line 2380 */
({
	method() {
		(b(this, "ruler", new ne()), b(this, "State", Ft));
		for (let e = 0; e < he.length; e++)
			this.ruler.push(he[e][0], he[e][1], { alt: (he[e][2] || []).slice() });
	},
});
/** @line 2392 */
({
	method(state, startLine, endLine) {
		const rules = this.ruler.getRules("");
		const len = rules.length;
		const maxNesting = state.md.options.maxNesting;
		let line = startLine;
		let hasEmptyLines = false;
		while (line < endLine) {
			state.line = line = state.skipEmptyLines(line);
			if (line >= endLine) break;
			if (state.sCount[line] < state.blkIndent) break;
			if (state.level >= maxNesting) {
				state.line = endLine;
				break;
			}
			const prevLine = state.line;
			let ok = false;
			for (let i = 0; i < len; i++) {
				ok = rules[i](state, line, endLine, false);
				if (ok) {
					if (prevLine >= state.line) throw new Error("block rule didn't increment state.line");
					break;
				}
			}
			if (!ok) throw new Error("none of the block rules matched");
			state.tight = !hasEmptyLines;
			if (state.isEmpty(state.line - 1)) hasEmptyLines = true;
			line = state.line;
			if (line < endLine && state.isEmpty(line)) {
				hasEmptyLines = true;
				line++;
				state.line = line;
			}
		}
	},
});
/** @line 2392 */
({
	method(e, t, n) {
		let s = this.ruler.getRules(""),
			i = s.length,
			r = e.md.options.maxNesting,
			u = t,
			o = !1;
		for (; u < n && ((e.line = u = e.skipEmptyLines(u)), !(u >= n || e.sCount[u] < e.blkIndent));) {
			if (e.level >= r) {
				e.line = n;
				break;
			}
			let c = e.line,
				a = !1;
			for (let f = 0; f < i; f++)
				if (((a = s[f](e, u, n, !1)), a)) {
					if (c >= e.line) throw new Error("block rule didn't increment state.line");
					break;
				}
			if (!a) throw new Error("none of the block rules matched");
			((e.tight = !o),
				e.isEmpty(e.line - 1) && (o = !0),
				(u = e.line),
				u < n && e.isEmpty(u) && ((o = !0), u++, (e.line = u)));
		}
	},
});
/** @line 2392 */
({
	method(e, t, r) {
		let n = this.ruler.getRules(""),
			s = n.length,
			a = e.md.options.maxNesting,
			i = t,
			u = !1;
		for (
			;
			i < r && ((e.line = i = e.skipEmptyLines(i)), !(i >= r) && !(e.sCount[i] < e.blkIndent));
		) {
			if (e.level >= a) {
				e.line = r;
				break;
			}
			let t = e.line,
				l = !1;
			for (let a = 0; a < s; a++)
				if ((l = n[a](e, i, r, !1))) {
					if (t >= e.line) throw Error("block rule didn't increment state.line");
					break;
				}
			if (!l) throw Error("none of the block rules matched");
			((e.tight = !u),
				e.isEmpty(e.line - 1) && (u = !0),
				(i = e.line) < r && e.isEmpty(i) && ((u = !0), (e.line = ++i)));
		}
	},
});
/** @line 2429 */
({
	method(src, md, env, outTokens) {
		if (!src) return;
		const state = new this.State(src, md, env, outTokens);
		this.tokenize(state, state.line, state.lineMax);
	},
});
/** @line 2438 */
({
	method(src, md, env, outTokens) {
		_defineProperty(this, "pos", 0);
		_defineProperty(this, "level", 0);
		_defineProperty(this, "pending", "");
		_defineProperty(this, "pendingLevel", 0);
		_defineProperty(this, "cache", {});
		_defineProperty(this, "backticks", {});
		_defineProperty(this, "backticksScanned", false);
		_defineProperty(this, "skipHtmlSpecial", false);
		_defineProperty(this, "linkLevel", 0);
		_defineProperty(this, "delimiters", []);
		_defineProperty(this, "_prev_delimiters", []);
		_defineProperty(this, "Token", Token);
		this.src = src;
		this.env = env;
		this.md = md;
		this.tokens = outTokens;
		this.tokens_meta = Array(outTokens.length);
		this.posMax = this.src.length;
	},
});
/** @line 2438 */
({
	method(e, t, n, s) {
		(b(this, "pos", 0),
			b(this, "level", 0),
			b(this, "pending", ""),
			b(this, "pendingLevel", 0),
			b(this, "cache", {}),
			b(this, "backticks", {}),
			b(this, "backticksScanned", !1),
			b(this, "skipHtmlSpecial", !1),
			b(this, "linkLevel", 0),
			b(this, "delimiters", []),
			b(this, "_prev_delimiters", []),
			b(this, "Token", W),
			(this.src = e),
			(this.env = n),
			(this.md = t),
			(this.tokens = s),
			(this.tokens_meta = Array(s.length)),
			(this.posMax = this.src.length));
	},
});
/** @line 2458 */
({
	method() {
		const token = new Token("text", "", 0);
		token.content = this.pending;
		token.level = this.pendingLevel;
		this.tokens.push(token);
		this.pending = "";
		return token;
	},
});
/** @line 2458 */
({
	method() {
		let e = new W("text", "", 0);
		return (
			(e.content = this.pending),
			(e.level = this.pendingLevel),
			this.tokens.push(e),
			(this.pending = ""),
			e
		);
	},
});
/** @line 2466 */
({
	method(type, tag, nesting) {
		if (this.pending) this.pushPending();
		const token = new Token(type, tag, nesting);
		let token_meta = void 0;
		if (nesting < 0) {
			this.level--;
			this.delimiters = this._prev_delimiters.pop();
		}
		token.level = this.level;
		if (nesting > 0) {
			this.level++;
			this._prev_delimiters.push(this.delimiters);
			this.delimiters = [];
			token_meta = { delimiters: this.delimiters };
		}
		this.pendingLevel = this.level;
		this.tokens.push(token);
		this.tokens_meta.push(token_meta);
		return token;
	},
});
/** @line 2466 */
({
	method(e, t, n) {
		this.pending && this.pushPending();
		let s = new W(e, t, n),
			i;
		return (
			n < 0 && (this.level--, (this.delimiters = this._prev_delimiters.pop())),
			(s.level = this.level),
			n > 0 &&
				(this.level++,
				this._prev_delimiters.push(this.delimiters),
				(this.delimiters = []),
				(i = { delimiters: this.delimiters })),
			(this.pendingLevel = this.level),
			this.tokens.push(s),
			this.tokens_meta.push(i),
			s
		);
	},
});
/** @line 2466 */
({
	method(e, t, r) {
		let n;
		this.pending && this.pushPending();
		let s = new eP(e, t, r);
		return (
			r < 0 && (this.level--, (this.delimiters = this._prev_delimiters.pop())),
			(s.level = this.level),
			r > 0 &&
				(this.level++,
				this._prev_delimiters.push(this.delimiters),
				(this.delimiters = []),
				(n = { delimiters: this.delimiters })),
			(this.pendingLevel = this.level),
			this.tokens.push(s),
			this.tokens_meta.push(n),
			s
		);
	},
});
/** @line 2486 */
({
	method(start, canSplitWord) {
		const max = this.posMax;
		const marker = this.src.charCodeAt(start);
		let lastChar;
		if (start === 0) lastChar = 32;
		else if (start === 1) {
			lastChar = this.src.charCodeAt(0);
			if ((lastChar & 63488) === 55296) lastChar = 65533;
		} else {
			lastChar = this.src.charCodeAt(start - 1);
			if ((lastChar & 64512) === 56320) {
				const highSurr = this.src.charCodeAt(start - 2);
				lastChar =
					(highSurr & 64512) === 55296
						? 65536 + ((highSurr - 55296) << 10) + (lastChar - 56320)
						: 65533;
			} else if ((lastChar & 64512) === 55296) lastChar = 65533;
		}
		let pos = start;
		while (pos < max && this.src.charCodeAt(pos) === marker) pos++;
		const count = pos - start;
		let nextChar = pos < max ? this.src.charCodeAt(pos) : 32;
		if ((nextChar & 64512) === 55296) {
			const lowSurr = this.src.charCodeAt(pos + 1);
			nextChar =
				(lowSurr & 64512) === 56320
					? 65536 + ((nextChar - 55296) << 10) + (lowSurr - 56320)
					: 65533;
		} else if ((nextChar & 64512) === 56320) nextChar = 65533;
		const isLastPunctChar = isPunctCharCode(lastChar);
		const isNextPunctChar = isPunctCharCode(nextChar);
		const isLastWhiteSpace = isWhiteSpace(lastChar);
		const isNextWhiteSpace = isWhiteSpace(nextChar);
		const left_flanking =
			!isNextWhiteSpace && (!isNextPunctChar || isLastWhiteSpace || isLastPunctChar);
		const right_flanking =
			!isLastWhiteSpace && (!isLastPunctChar || isNextWhiteSpace || isNextPunctChar);
		return {
			can_open: left_flanking && (canSplitWord || !right_flanking || isLastPunctChar),
			can_close: right_flanking && (canSplitWord || !left_flanking || isNextPunctChar),
			length: count,
		};
	},
});
/** @line 2486 */
({
	method(e, t) {
		let n = this.posMax,
			s = this.src.charCodeAt(e),
			i;
		if (e === 0) i = 32;
		else if (e === 1) ((i = this.src.charCodeAt(0)), (i & 63488) === 55296 && (i = 65533));
		else if (((i = this.src.charCodeAt(e - 1)), (i & 64512) === 56320)) {
			let l = this.src.charCodeAt(e - 2);
			i = (l & 64512) === 55296 ? 65536 + ((l - 55296) << 10) + (i - 56320) : 65533;
		} else (i & 64512) === 55296 && (i = 65533);
		let r = e;
		for (; r < n && this.src.charCodeAt(r) === s;) r++;
		let u = r - e,
			o = r < n ? this.src.charCodeAt(r) : 32;
		if ((o & 64512) === 55296) {
			let l = this.src.charCodeAt(r + 1);
			o = (l & 64512) === 56320 ? 65536 + ((o - 55296) << 10) + (l - 56320) : 65533;
		} else (o & 64512) === 56320 && (o = 65533);
		let c = ee(i),
			a = ee(o),
			f = Q(i),
			h = Q(o),
			p = !h && (!a || f || c),
			d = !f && (!c || h || a);
		return { can_open: p && (t || !d || c), can_close: d && (t || !p || a), length: u };
	},
});
/** @line 2486 */
({
	method(e, t) {
		let r,
			n = this.posMax,
			s = this.src.charCodeAt(e);
		if (0 === e) r = 32;
		else if (1 === e) (63488 & (r = this.src.charCodeAt(0))) == 55296 && (r = 65533);
		else if ((64512 & (r = this.src.charCodeAt(e - 1))) == 56320) {
			let t = this.src.charCodeAt(e - 2);
			r = (64512 & t) == 55296 ? 65536 + ((t - 55296) << 10) + (r - 56320) : 65533;
		} else (64512 & r) == 55296 && (r = 65533);
		let a = e;
		for (; a < n && this.src.charCodeAt(a) === s;) a++;
		let i = a - e,
			u = a < n ? this.src.charCodeAt(a) : 32;
		if ((64512 & u) == 55296) {
			let e = this.src.charCodeAt(a + 1);
			u = (64512 & e) == 56320 ? 65536 + ((u - 55296) << 10) + (e - 56320) : 65533;
		} else (64512 & u) == 56320 && (u = 65533);
		let l = eS(r),
			o = eS(u),
			h = eT(r),
			c = eT(u),
			f = !c && (!o || h || l),
			p = !h && (!l || c || o);
		return { can_open: f && (t || !p || l), can_close: p && (t || !f || o), length: i };
	},
});
/** @line 2523 */
(function isTerminatorChar(ch) {
	switch (ch) {
		case 10:
		case 33:
		case 35:
		case 36:
		case 37:
		case 38:
		case 42:
		case 43:
		case 45:
		case 58:
		case 60:
		case 61:
		case 62:
		case 64:
		case 91:
		case 92:
		case 93:
		case 94:
		case 95:
		case 96:
		case 123:
		case 125:
		case 126:
			return true;
		default:
			return false;
	}
});
/** @line 2551 */
(function text(state, silent) {
	let pos = state.pos;
	while (pos < state.posMax && !isTerminatorChar(state.src.charCodeAt(pos))) pos++;
	if (pos === state.pos) return false;
	if (!silent) state.pending += state.src.slice(state.pos, pos);
	state.pos = pos;
	return true;
});
/** @line 2551 */
(function Br(e, t) {
	let n = e.pos;
	for (; n < e.posMax && !yr(e.src.charCodeAt(n));) n++;
	return n === e.pos ? !1 : (t || (e.pending += e.src.slice(e.pos, n)), (e.pos = n), !0);
});
/** @line 2551 */
(function (e, t) {
	let r = e.pos;
	for (
		;
		r < e.posMax &&
		!(function (e) {
			switch (e) {
				case 10:
				case 33:
				case 35:
				case 36:
				case 37:
				case 38:
				case 42:
				case 43:
				case 45:
				case 58:
				case 60:
				case 61:
				case 62:
				case 64:
				case 91:
				case 92:
				case 93:
				case 94:
				case 95:
				case 96:
				case 123:
				case 125:
				case 126:
					return !0;
				default:
					return !1;
			}
		})(e.src.charCodeAt(r));
	)
		r++;
	return r !== e.pos && (t || (e.pending += e.src.slice(e.pos, r)), (e.pos = r), !0);
});
/** @line 2563 */
(function isSchemeChar(code2) {
	return (
		(code2 >= 65 && code2 <= 90) ||
		(code2 >= 97 && code2 <= 122) ||
		(code2 >= 48 && code2 <= 57) ||
		code2 === 43 ||
		code2 === 45 ||
		code2 === 46
	);
});
/** @line 2566 */
(function linkify(state, silent) {
	if (!state.md.options.linkify) return false;
	if (state.linkLevel > 0) return false;
	const pos = state.pos;
	const max = state.posMax;
	if (pos + 3 > max) return false;
	if (state.src.charCodeAt(pos) !== 58) return false;
	if (state.src.charCodeAt(pos + 1) !== 47) return false;
	if (state.src.charCodeAt(pos + 2) !== 47) return false;
	const protoMin = pos - Math.min(10, state.pending.length, pos);
	let protoStart = pos;
	while (protoStart > protoMin && isSchemeChar(state.src.charCodeAt(protoStart - 1))) protoStart--;
	if (protoStart === pos || !isAsciiAlpha(state.src.charCodeAt(protoStart))) return false;
	const protoLength = pos - protoStart;
	const link2 = state.md.linkify.matchAtStart(state.src.slice(protoStart));
	if (!link2) return false;
	let url = link2.url;
	if (url.length <= protoLength) return false;
	let urlEnd = url.length;
	while (urlEnd > 0 && url.charCodeAt(urlEnd - 1) === 42) urlEnd--;
	if (urlEnd !== url.length) url = url.slice(0, urlEnd);
	const fullUrl = state.md.normalizeLink(url);
	if (!state.md.validateLink(fullUrl)) return false;
	if (!silent) {
		state.pending = state.pending.slice(0, -protoLength);
		const token_o = state.push("link_open", "a", 1);
		token_o.attrs = [["href", fullUrl]];
		token_o.markup = "linkify";
		token_o.info = "auto";
		const token_t = state.push("text", "", 0);
		token_t.content = state.md.normalizeLinkText(url);
		const token_c = state.push("link_close", "a", -1);
		token_c.markup = "linkify";
		token_c.info = "auto";
	}
	state.pos += url.length - protoLength;
	return true;
});
/** @line 2566 */
(function Ir(e, t) {
	if (!e.md.options.linkify || e.linkLevel > 0) return !1;
	let n = e.pos,
		s = e.posMax;
	if (
		n + 3 > s ||
		e.src.charCodeAt(n) !== 58 ||
		e.src.charCodeAt(n + 1) !== 47 ||
		e.src.charCodeAt(n + 2) !== 47
	)
		return !1;
	let i = n - Math.min(10, e.pending.length, n),
		r = n;
	for (; r > i && zr(e.src.charCodeAt(r - 1));) r--;
	if (r === n || !Tr(e.src.charCodeAt(r))) return !1;
	let u = n - r,
		o = e.md.linkify.matchAtStart(e.src.slice(r));
	if (!o) return !1;
	let c = o.url;
	if (c.length <= u) return !1;
	let a = c.length;
	for (; a > 0 && c.charCodeAt(a - 1) === 42;) a--;
	a !== c.length && (c = c.slice(0, a));
	let f = e.md.normalizeLink(c);
	if (!e.md.validateLink(f)) return !1;
	if (!t) {
		e.pending = e.pending.slice(0, -u);
		let h = e.push("link_open", "a", 1);
		((h.attrs = [["href", f]]), (h.markup = "linkify"), (h.info = "auto"));
		let p = e.push("text", "", 0);
		p.content = e.md.normalizeLinkText(c);
		let d = e.push("link_close", "a", -1);
		((d.markup = "linkify"), (d.info = "auto"));
	}
	return ((e.pos += c.length - u), !0);
});
/** @line 2566 */
(function (e, t) {
	var r, n;
	if (!e.md.options.linkify || e.linkLevel > 0) return !1;
	let s = e.pos;
	if (
		s + 3 > e.posMax ||
		58 !== e.src.charCodeAt(s) ||
		47 !== e.src.charCodeAt(s + 1) ||
		47 !== e.src.charCodeAt(s + 2)
	)
		return !1;
	let a = s - Math.min(10, e.pending.length, s),
		i = s;
	for (
		;
		i > a &&
		(((r = e.src.charCodeAt(i - 1)) >= 65 && r <= 90) ||
			(r >= 97 && r <= 122) ||
			(r >= 48 && r <= 57) ||
			43 === r ||
			45 === r ||
			46 === r);
	)
		i--;
	if (i === s || !(((n = e.src.charCodeAt(i)) >= 65 && n <= 90) || (n >= 97 && n <= 122)))
		return !1;
	let u = s - i,
		l = e.md.linkify.matchAtStart(e.src.slice(i));
	if (!l) return !1;
	let o = l.url;
	if (o.length <= u) return !1;
	let h = o.length;
	for (; h > 0 && 42 === o.charCodeAt(h - 1);) h--;
	h !== o.length && (o = o.slice(0, h));
	let c = e.md.normalizeLink(o);
	if (!e.md.validateLink(c)) return !1;
	if (!t) {
		e.pending = e.pending.slice(0, -u);
		let t = e.push("link_open", "a", 1);
		((t.attrs = [["href", c]]),
			(t.markup = "linkify"),
			(t.info = "auto"),
			(e.push("text", "", 0).content = e.md.normalizeLinkText(o)));
		let r = e.push("link_close", "a", -1);
		((r.markup = "linkify"), (r.info = "auto"));
	}
	return ((e.pos += o.length - u), !0);
});
/** @line 2605 */
(function newline(state, silent) {
	let pos = state.pos;
	if (state.src.charCodeAt(pos) !== 10) return false;
	const pmax = state.pending.length - 1;
	const max = state.posMax;
	if (!silent) {
		if (pmax >= 0 && state.pending.charCodeAt(pmax) === 32) {
			if (pmax >= 1 && state.pending.charCodeAt(pmax - 1) === 32) {
				let ws2 = pmax - 1;
				while (ws2 >= 1 && state.pending.charCodeAt(ws2 - 1) === 32) ws2--;
				state.pending = state.pending.slice(0, ws2);
				state.push("hardbreak", "br", 0);
			} else {
				state.pending = state.pending.slice(0, -1);
				state.push("softbreak", "br", 0);
			}
		} else state.push("softbreak", "br", 0);
	}
	pos++;
	while (pos < max && isSpace(state.src.charCodeAt(pos))) pos++;
	state.pos = pos;
	return true;
});
/** @line 2605 */
(function Sr(e, t) {
	let n = e.pos;
	if (e.src.charCodeAt(n) !== 10) return !1;
	let s = e.pending.length - 1,
		i = e.posMax;
	if (!t)
		if (s >= 0 && e.pending.charCodeAt(s) === 32)
			if (s >= 1 && e.pending.charCodeAt(s - 1) === 32) {
				let r = s - 1;
				for (; r >= 1 && e.pending.charCodeAt(r - 1) === 32;) r--;
				((e.pending = e.pending.slice(0, r)), e.push("hardbreak", "br", 0));
			} else ((e.pending = e.pending.slice(0, -1)), e.push("softbreak", "br", 0));
		else e.push("softbreak", "br", 0);
	for (n++; n < i && E(e.src.charCodeAt(n));) n++;
	return ((e.pos = n), !0);
});
/** @line 2605 */
(function (e, t) {
	let r = e.pos;
	if (10 !== e.src.charCodeAt(r)) return !1;
	let n = e.pending.length - 1,
		s = e.posMax;
	if (!t)
		if (n >= 0 && 32 === e.pending.charCodeAt(n))
			if (n >= 1 && 32 === e.pending.charCodeAt(n - 1)) {
				let t = n - 1;
				for (; t >= 1 && 32 === e.pending.charCodeAt(t - 1);) t--;
				((e.pending = e.pending.slice(0, t)), e.push("hardbreak", "br", 0));
			} else ((e.pending = e.pending.slice(0, -1)), e.push("softbreak", "br", 0));
		else e.push("softbreak", "br", 0);
	for (r++; r < s && eJ(e.src.charCodeAt(r));) r++;
	return ((e.pos = r), !0);
});
/** @line 2634 */
(function escape(state, silent) {
	let pos = state.pos;
	const max = state.posMax;
	if (state.src.charCodeAt(pos) !== 92) return false;
	pos++;
	if (pos >= max) return false;
	let ch1 = state.src.charCodeAt(pos);
	if (ch1 === 10) {
		if (!silent) state.push("hardbreak", "br", 0);
		pos++;
		while (pos < max) {
			ch1 = state.src.charCodeAt(pos);
			if (!isSpace(ch1)) break;
			pos++;
		}
		state.pos = pos;
		return true;
	}
	if (ch1 === 32) {
		if (!silent) {
			const token = state.push("text_special", "", 0);
			token.content = "\\";
			token.markup = "\\";
			token.info = "escape";
		}
		state.pos = pos;
		return true;
	}
	let escapedStr = state.src[pos];
	if (ch1 >= 55296 && ch1 <= 56319 && pos + 1 < max) {
		const ch2 = state.src.charCodeAt(pos + 1);
		if (ch2 >= 56320 && ch2 <= 57343) {
			escapedStr += state.src[pos + 1];
			pos++;
		}
	}
	const origStr = "\\" + escapedStr;
	if (!silent) {
		const token = state.push("text_special", "", 0);
		if (ch1 < 256 && ESCAPED[ch1] !== 0) token.content = escapedStr;
		else token.content = origStr;
		token.markup = origStr;
		token.info = "escape";
	}
	state.pos = pos + 1;
	return true;
});
/** @line 2634 */
(function Mr(e, t) {
	let n = e.pos,
		s = e.posMax;
	if (e.src.charCodeAt(n) !== 92 || (n++, n >= s)) return !1;
	let i = e.src.charCodeAt(n);
	if (i === 10) {
		for (t || e.push("hardbreak", "br", 0), n++; n < s && ((i = e.src.charCodeAt(n)), !!E(i));) n++;
		return ((e.pos = n), !0);
	}
	if (i === 32) {
		if (!t) {
			let o = e.push("text_special", "", 0);
			((o.content = "\\"), (o.markup = "\\"), (o.info = "escape"));
		}
		return ((e.pos = n), !0);
	}
	let r = e.src[n];
	if (i >= 55296 && i <= 56319 && n + 1 < s) {
		let o = e.src.charCodeAt(n + 1);
		o >= 56320 && o <= 57343 && ((r += e.src[n + 1]), n++);
	}
	let u = "\\" + r;
	if (!t) {
		let o = e.push("text_special", "", 0);
		(i < 256 && ze[i] !== 0 ? (o.content = r) : (o.content = u),
			(o.markup = u),
			(o.info = "escape"));
	}
	return ((e.pos = n + 1), !0);
});
/** @line 2634 */
(function (e, t) {
	let r = e.pos,
		n = e.posMax;
	if (92 !== e.src.charCodeAt(r) || ++r >= n) return !1;
	let s = e.src.charCodeAt(r);
	if (10 === s) {
		for (t || e.push("hardbreak", "br", 0), r++; r < n && eJ((s = e.src.charCodeAt(r)));) r++;
		return ((e.pos = r), !0);
	}
	if (32 === s) {
		if (!t) {
			let t = e.push("text_special", "", 0);
			((t.content = "\\"), (t.markup = "\\"), (t.info = "escape"));
		}
		return ((e.pos = r), !0);
	}
	let a = e.src[r];
	if (s >= 55296 && s <= 56319 && r + 1 < n) {
		let t = e.src.charCodeAt(r + 1);
		t >= 56320 && t <= 57343 && ((a += e.src[r + 1]), r++);
	}
	let i = "\\" + a;
	if (!t) {
		let t = e.push("text_special", "", 0);
		(s < 256 && 0 !== tR[s] ? (t.content = a) : (t.content = i),
			(t.markup = i),
			(t.info = "escape"));
	}
	return ((e.pos = r + 1), !0);
});
/** @line 2682 */
(function buildLastRuns(src) {
	const lastRuns = {};
	let pos = 0;
	while ((pos = src.indexOf("`", pos)) !== -1) {
		const start = pos;
		while (src.charCodeAt(++pos) === 96);
		lastRuns[pos - start] = start;
	}
	return lastRuns;
});
/** @line 2682 */
(function jr(e) {
	let t = {},
		n = 0;
	for (; (n = e.indexOf("`", n)) !== -1;) {
		let s = n;
		for (; e.charCodeAt(++n) === 96;);
		t[n - s] = s;
	}
	return t;
});
/** @line 2692 */
(function backtick(state, silent) {
	var _state$backticks$open;
	const start = state.pos;
	if (state.src.charCodeAt(start) !== 96) return false;
	const max = state.posMax;
	let pos = start + 1;
	while (pos < max && state.src.charCodeAt(pos) === 96) pos++;
	const marker = state.src.slice(start, pos);
	const openerLength = marker.length;
	if (!state.backticksScanned) {
		state.backticks = buildLastRuns(state.src);
		state.backticksScanned = true;
	}
	if (
		((_state$backticks$open = state.backticks[openerLength]) !== null &&
		_state$backticks$open !== void 0
			? _state$backticks$open
			: -1) >= pos
	) {
		let matchEnd = pos;
		let matchStart;
		while ((matchStart = state.src.indexOf("`", matchEnd)) !== -1 && matchStart < max) {
			matchEnd = matchStart + 1;
			while (state.src.charCodeAt(matchEnd) === 96) matchEnd++;
			if (matchEnd > max) break;
			if (matchEnd - matchStart === openerLength) {
				if (!silent) {
					const token = state.push("code_inline", "code", 0);
					token.markup = marker;
					let content = state.src.slice(pos, matchStart).replace(/\n/g, " ");
					if (content.startsWith(" ") && content.endsWith(" ") && /[^ ]/.test(content))
						content = content.slice(1, -1);
					token.content = content;
				}
				state.pos = matchEnd;
				return true;
			}
		}
	}
	if (!silent) state.pending += marker;
	state.pos = pos;
	return true;
});
/** @line 2692 */
(function Lr(e, t) {
	var n;
	let s = e.pos;
	if (e.src.charCodeAt(s) !== 96) return !1;
	let i = e.posMax,
		r = s + 1;
	for (; r < i && e.src.charCodeAt(r) === 96;) r++;
	let u = e.src.slice(s, r),
		o = u.length;
	if (
		(e.backticksScanned || ((e.backticks = jr(e.src)), (e.backticksScanned = !0)),
		((n = e.backticks[o]) !== null && n !== void 0 ? n : -1) >= r)
	) {
		let c = r,
			a;
		for (; (a = e.src.indexOf("`", c)) !== -1 && a < i;) {
			for (c = a + 1; e.src.charCodeAt(c) === 96;) c++;
			if (c > i) break;
			if (c - a === o) {
				if (!t) {
					let f = e.push("code_inline", "code", 0);
					f.markup = u;
					let h = e.src.slice(r, a).replace(/\n/g, " ");
					(h.startsWith(" ") && h.endsWith(" ") && /[^ ]/.test(h) && (h = h.slice(1, -1)),
						(f.content = h));
				}
				return ((e.pos = c), !0);
			}
		}
	}
	return (t || (e.pending += u), (e.pos = r), !0);
});
/** @line 2692 */
(function (e, t) {
	var r;
	let n = e.pos;
	if (96 !== e.src.charCodeAt(n)) return !1;
	let s = e.posMax,
		a = n + 1;
	for (; a < s && 96 === e.src.charCodeAt(a);) a++;
	let i = e.src.slice(n, a),
		u = i.length;
	if (
		(e.backticksScanned ||
			((e.backticks = (function (e) {
				let t = {},
					r = 0;
				for (; -1 !== (r = e.indexOf("`", r));) {
					let n = r;
					for (; 96 === e.charCodeAt(++r););
					t[r - n] = n;
				}
				return t;
			})(e.src)),
			(e.backticksScanned = !0)),
		(null != (r = e.backticks[u]) ? r : -1) >= a)
	) {
		let r,
			n = a;
		for (; -1 !== (r = e.src.indexOf("`", n)) && r < s;) {
			for (n = r + 1; 96 === e.src.charCodeAt(n);) n++;
			if (n > s) break;
			if (n - r === u) {
				if (!t) {
					let t = e.push("code_inline", "code", 0);
					t.markup = i;
					let n = e.src.slice(a, r).replace(/\n/g, " ");
					(n.startsWith(" ") && n.endsWith(" ") && /[^ ]/.test(n) && (n = n.slice(1, -1)),
						(t.content = n));
				}
				return ((e.pos = n), !0);
			}
		}
	}
	return (t || (e.pending += i), (e.pos = a), !0);
});
/** @line 2730 */
(function strikethrough_tokenize(state, silent) {
	const start = state.pos;
	const marker = state.src.charCodeAt(start);
	if (silent) return false;
	if (marker !== 126) return false;
	const scanned = state.scanDelims(state.pos, true);
	let len = scanned.length;
	const ch = String.fromCharCode(marker);
	if (len < 2) return false;
	let token;
	if (len % 2) {
		token = state.push("text", "", 0);
		token.content = ch;
		len--;
	}
	for (let i = 0; i < len; i += 2) {
		token = state.push("text", "", 0);
		token.content = ch + ch;
		state.delimiters.push({
			marker,
			length: 0,
			token: state.tokens.length - 1,
			end: -1,
			open: scanned.can_open,
			close: scanned.can_close,
		});
	}
	state.pos += scanned.length;
	return true;
});
/** @line 2730 */
(function Jr(e, t) {
	let n = e.pos,
		s = e.src.charCodeAt(n);
	if (t || s !== 126) return !1;
	let i = e.scanDelims(e.pos, !0),
		r = i.length,
		u = String.fromCharCode(s);
	if (r < 2) return !1;
	let o;
	r % 2 && ((o = e.push("text", "", 0)), (o.content = u), r--);
	for (let c = 0; c < r; c += 2)
		((o = e.push("text", "", 0)),
			(o.content = u + u),
			e.delimiters.push({
				marker: s,
				length: 0,
				token: e.tokens.length - 1,
				end: -1,
				open: i.can_open,
				close: i.can_close,
			}));
	return ((e.pos += i.length), !0);
});
/** @line 2730 */
(function (e, t) {
	let r = e.pos,
		n = e.src.charCodeAt(r);
	if (t || 126 !== n) return !1;
	let s = e.scanDelims(e.pos, !0),
		a = s.length,
		i = String.fromCharCode(n);
	if (a < 2) return !1;
	a % 2 && ((e.push("text", "", 0).content = i), a--);
	for (let t = 0; t < a; t += 2)
		((e.push("text", "", 0).content = i + i),
			e.delimiters.push({
				marker: n,
				length: 0,
				token: e.tokens.length - 1,
				end: -1,
				open: s.can_open,
				close: s.can_close,
			}));
	return ((e.pos += s.length), !0);
});
/** @line 2760 */
(function postProcess$1(state, delimiters) {
	let token;
	const loneMarkers = [];
	const max = delimiters.length;
	for (let i = 0; i < max; i++) {
		const startDelim = delimiters[i];
		if (startDelim.marker !== 126) continue;
		if (startDelim.end === -1) continue;
		const endDelim = delimiters[startDelim.end];
		token = state.tokens[startDelim.token];
		token.type = "s_open";
		token.tag = "s";
		token.nesting = 1;
		token.markup = "~~";
		token.content = "";
		token = state.tokens[endDelim.token];
		token.type = "s_close";
		token.tag = "s";
		token.nesting = -1;
		token.markup = "~~";
		token.content = "";
		if (
			state.tokens[endDelim.token - 1].type === "text" &&
			state.tokens[endDelim.token - 1].content === "~"
		)
			loneMarkers.push(endDelim.token - 1);
	}
	while (loneMarkers.length) {
		const i = loneMarkers.pop();
		let j = i + 1;
		while (j < state.tokens.length && state.tokens[j].type === "s_close") j++;
		j--;
		if (i !== j) {
			token = state.tokens[j];
			state.tokens[j] = state.tokens[i];
			state.tokens[i] = token;
		}
	}
});
/** @line 2760 */
(function mt(e, t) {
	let n,
		s = [],
		i = t.length;
	for (let r = 0; r < i; r++) {
		let u = t[r];
		if (u.marker !== 126 || u.end === -1) continue;
		let o = t[u.end];
		((n = e.tokens[u.token]),
			(n.type = "s_open"),
			(n.tag = "s"),
			(n.nesting = 1),
			(n.markup = "~~"),
			(n.content = ""),
			(n = e.tokens[o.token]),
			(n.type = "s_close"),
			(n.tag = "s"),
			(n.nesting = -1),
			(n.markup = "~~"),
			(n.content = ""),
			e.tokens[o.token - 1].type === "text" &&
				e.tokens[o.token - 1].content === "~" &&
				s.push(o.token - 1));
	}
	for (; s.length;) {
		let r = s.pop(),
			u = r + 1;
		for (; u < e.tokens.length && e.tokens[u].type === "s_close";) u++;
		(u--, r !== u && ((n = e.tokens[u]), (e.tokens[u] = e.tokens[r]), (e.tokens[r] = n)));
	}
});
/** @line 2760 */
(function tm(e, t) {
	let r,
		n = [],
		s = t.length;
	for (let a = 0; a < s; a++) {
		let s = t[a];
		if (126 !== s.marker || -1 === s.end) continue;
		let i = t[s.end];
		(((r = e.tokens[s.token]).type = "s_open"),
			(r.tag = "s"),
			(r.nesting = 1),
			(r.markup = "~~"),
			(r.content = ""),
			((r = e.tokens[i.token]).type = "s_close"),
			(r.tag = "s"),
			(r.nesting = -1),
			(r.markup = "~~"),
			(r.content = ""),
			"text" === e.tokens[i.token - 1].type &&
				"~" === e.tokens[i.token - 1].content &&
				n.push(i.token - 1));
	}
	for (; n.length;) {
		let t = n.pop(),
			s = t + 1;
		for (; s < e.tokens.length && "s_close" === e.tokens[s].type;) s++;
		t !== --s && ((r = e.tokens[s]), (e.tokens[s] = e.tokens[t]), (e.tokens[t] = r));
	}
});
/** @line 2810 */
(function emphasis_tokenize(state, silent) {
	const start = state.pos;
	const marker = state.src.charCodeAt(start);
	if (silent) return false;
	if (marker !== 95 && marker !== 42) return false;
	const scanned = state.scanDelims(state.pos, marker === 42);
	for (let i = 0; i < scanned.length; i++) {
		const token = state.push("text", "", 0);
		token.content = String.fromCharCode(marker);
		state.delimiters.push({
			marker,
			length: scanned.length,
			token: state.tokens.length - 1,
			end: -1,
			open: scanned.can_open,
			close: scanned.can_close,
		});
	}
	state.pos += scanned.length;
	return true;
});
/** @line 2810 */
(function Pr(e, t) {
	let n = e.pos,
		s = e.src.charCodeAt(n);
	if (t || (s !== 95 && s !== 42)) return !1;
	let i = e.scanDelims(e.pos, s === 42);
	for (let r = 0; r < i.length; r++) {
		let u = e.push("text", "", 0);
		((u.content = String.fromCharCode(s)),
			e.delimiters.push({
				marker: s,
				length: i.length,
				token: e.tokens.length - 1,
				end: -1,
				open: i.can_open,
				close: i.can_close,
			}));
	}
	return ((e.pos += i.length), !0);
});
/** @line 2810 */
(function (e, t) {
	let r = e.pos,
		n = e.src.charCodeAt(r);
	if (t || (95 !== n && 42 !== n)) return !1;
	let s = e.scanDelims(e.pos, 42 === n);
	for (let t = 0; t < s.length; t++)
		((e.push("text", "", 0).content = String.fromCharCode(n)),
			e.delimiters.push({
				marker: n,
				length: s.length,
				token: e.tokens.length - 1,
				end: -1,
				open: s.can_open,
				close: s.can_close,
			}));
	return ((e.pos += s.length), !0);
});
/** @line 2831 */
(function postProcess(state, delimiters) {
	const max = delimiters.length;
	for (let i = max - 1; i >= 0; i--) {
		const startDelim = delimiters[i];
		if (startDelim.marker !== 95 && startDelim.marker !== 42) continue;
		if (startDelim.end === -1) continue;
		const endDelim = delimiters[startDelim.end];
		const isStrong =
			i > 0 &&
			delimiters[i - 1].end === startDelim.end + 1 &&
			delimiters[i - 1].marker === startDelim.marker &&
			delimiters[i - 1].token === startDelim.token - 1 &&
			delimiters[startDelim.end + 1].token === endDelim.token + 1;
		const ch = String.fromCharCode(startDelim.marker);
		const token_o = state.tokens[startDelim.token];
		token_o.type = isStrong ? "strong_open" : "em_open";
		token_o.tag = isStrong ? "strong" : "em";
		token_o.nesting = 1;
		token_o.markup = isStrong ? ch + ch : ch;
		token_o.content = "";
		const token_c = state.tokens[endDelim.token];
		token_c.type = isStrong ? "strong_close" : "em_close";
		token_c.tag = isStrong ? "strong" : "em";
		token_c.nesting = -1;
		token_c.markup = isStrong ? ch + ch : ch;
		token_c.content = "";
		if (isStrong) {
			state.tokens[delimiters[i - 1].token].content = "";
			state.tokens[delimiters[startDelim.end + 1].token].content = "";
			i--;
		}
	}
});
/** @line 2831 */
(function _t(e, t) {
	let n = t.length;
	for (let s = n - 1; s >= 0; s--) {
		let i = t[s];
		if ((i.marker !== 95 && i.marker !== 42) || i.end === -1) continue;
		let r = t[i.end],
			u =
				s > 0 &&
				t[s - 1].end === i.end + 1 &&
				t[s - 1].marker === i.marker &&
				t[s - 1].token === i.token - 1 &&
				t[i.end + 1].token === r.token + 1,
			o = String.fromCharCode(i.marker),
			c = e.tokens[i.token];
		((c.type = u ? "strong_open" : "em_open"),
			(c.tag = u ? "strong" : "em"),
			(c.nesting = 1),
			(c.markup = u ? o + o : o),
			(c.content = ""));
		let a = e.tokens[r.token];
		((a.type = u ? "strong_close" : "em_close"),
			(a.tag = u ? "strong" : "em"),
			(a.nesting = -1),
			(a.markup = u ? o + o : o),
			(a.content = ""),
			u &&
				((e.tokens[t[s - 1].token].content = ""),
				(e.tokens[t[i.end + 1].token].content = ""),
				s--));
	}
});
/** @line 2831 */
(function tk(e, t) {
	let r = t.length;
	for (let n = r - 1; n >= 0; n--) {
		let r = t[n];
		if ((95 !== r.marker && 42 !== r.marker) || -1 === r.end) continue;
		let s = t[r.end],
			a =
				n > 0 &&
				t[n - 1].end === r.end + 1 &&
				t[n - 1].marker === r.marker &&
				t[n - 1].token === r.token - 1 &&
				t[r.end + 1].token === s.token + 1,
			i = String.fromCharCode(r.marker),
			u = e.tokens[r.token];
		((u.type = a ? "strong_open" : "em_open"),
			(u.tag = a ? "strong" : "em"),
			(u.nesting = 1),
			(u.markup = a ? i + i : i),
			(u.content = ""));
		let l = e.tokens[s.token];
		((l.type = a ? "strong_close" : "em_close"),
			(l.tag = a ? "strong" : "em"),
			(l.nesting = -1),
			(l.markup = a ? i + i : i),
			(l.content = ""),
			a &&
				((e.tokens[t[n - 1].token].content = ""),
				(e.tokens[t[r.end + 1].token].content = ""),
				n--));
	}
});
/** @line 2874 */
(function link(state, silent) {
	let code2, label, res, ref;
	let href = "";
	let title = "";
	let start = state.pos;
	let parseReference = true;
	if (state.src.charCodeAt(state.pos) !== 91) return false;
	const oldPos = state.pos;
	const max = state.posMax;
	const labelStart = state.pos + 1;
	const labelEnd = state.md.helpers.parseLinkLabel(state, state.pos, true);
	if (labelEnd < 0) return false;
	let pos = labelEnd + 1;
	if (pos < max && state.src.charCodeAt(pos) === 40) {
		parseReference = false;
		pos++;
		for (; pos < max; pos++) {
			code2 = state.src.charCodeAt(pos);
			if (!isSpace(code2) && code2 !== 10) break;
		}
		if (pos >= max) return false;
		start = pos;
		res = state.md.helpers.parseLinkDestination(state.src, pos, state.posMax);
		if (res.ok) {
			href = state.md.normalizeLink(res.str);
			if (state.md.validateLink(href)) pos = res.pos;
			else href = "";
			start = pos;
			for (; pos < max; pos++) {
				code2 = state.src.charCodeAt(pos);
				if (!isSpace(code2) && code2 !== 10) break;
			}
			res = state.md.helpers.parseLinkTitle(state.src, pos, state.posMax);
			if (pos < max && start !== pos && res.ok) {
				title = res.str;
				pos = res.pos;
				for (; pos < max; pos++) {
					code2 = state.src.charCodeAt(pos);
					if (!isSpace(code2) && code2 !== 10) break;
				}
			}
		}
		if (pos >= max || state.src.charCodeAt(pos) !== 41) parseReference = true;
		pos++;
	}
	if (parseReference) {
		if (typeof state.env.references === "undefined") return false;
		if (pos < max && state.src.charCodeAt(pos) === 91) {
			start = pos + 1;
			pos = state.md.helpers.parseLinkLabel(state, pos);
			if (pos >= 0) label = state.src.slice(start, pos++);
			else pos = labelEnd + 1;
		} else pos = labelEnd + 1;
		if (!label) label = state.src.slice(labelStart, labelEnd);
		label = normalizeReference(label);
		ref = state.env.references[label];
		if (!ref) {
			state.pos = oldPos;
			return false;
		}
		href = ref.href;
		title = ref.title;
		if (state.env.referenceBudget !== void 0) {
			var _title$length;
			const cost =
				href.length +
				((_title$length = title === null || title === void 0 ? void 0 : title.length) !== null &&
				_title$length !== void 0
					? _title$length
					: 0);
			if (cost > state.env.referenceBudget) {
				state.pos = oldPos;
				return false;
			}
			if (!silent) state.env.referenceBudget -= cost;
		}
	}
	if (!silent) {
		state.pos = labelStart;
		state.posMax = labelEnd;
		const token_o = state.push("link_open", "a", 1);
		const attrs = [["href", href]];
		token_o.attrs = attrs;
		if (title) attrs.push(["title", title]);
		if (label) {
			const meta = /* @__PURE__ */ Object.create(null);
			meta.label = label;
			token_o.meta = meta;
		}
		state.linkLevel++;
		state.md.inline.tokenize(state);
		state.linkLevel--;
		state.push("link_close", "a", -1);
	}
	state.pos = pos;
	state.posMax = max;
	return true;
});
/** @line 2874 */
(function $r(e, t) {
	let n,
		s,
		i,
		r,
		u = "",
		o = "",
		c = e.pos,
		a = !0;
	if (e.src.charCodeAt(e.pos) !== 91) return !1;
	let f = e.pos,
		h = e.posMax,
		p = e.pos + 1,
		d = e.md.helpers.parseLinkLabel(e, e.pos, !0);
	if (d < 0) return !1;
	let l = d + 1;
	if (l < h && e.src.charCodeAt(l) === 40) {
		for (a = !1, l++; l < h && ((n = e.src.charCodeAt(l)), !(!E(n) && n !== 10)); l++);
		if (l >= h) return !1;
		if (((c = l), (i = e.md.helpers.parseLinkDestination(e.src, l, e.posMax)), i.ok)) {
			for (
				u = e.md.normalizeLink(i.str), e.md.validateLink(u) ? (l = i.pos) : (u = ""), c = l;
				l < h && ((n = e.src.charCodeAt(l)), !(!E(n) && n !== 10));
				l++
			);
			if (((i = e.md.helpers.parseLinkTitle(e.src, l, e.posMax)), l < h && c !== l && i.ok))
				for (o = i.str, l = i.pos; l < h && ((n = e.src.charCodeAt(l)), !(!E(n) && n !== 10)); l++);
		}
		((l >= h || e.src.charCodeAt(l) !== 41) && (a = !0), l++);
	}
	if (a) {
		if (typeof e.env.references > "u") return !1;
		if (
			(l < h && e.src.charCodeAt(l) === 91
				? ((c = l + 1),
					(l = e.md.helpers.parseLinkLabel(e, l)),
					l >= 0 ? (s = e.src.slice(c, l++)) : (l = d + 1))
				: (l = d + 1),
			s || (s = e.src.slice(p, d)),
			(s = fe(s)),
			(r = e.env.references[s]),
			!r)
		)
			return ((e.pos = f), !1);
		if (((u = r.href), (o = r.title), e.env.referenceBudget !== void 0)) {
			var R;
			let k = u.length + ((R = o?.length) !== null && R !== void 0 ? R : 0);
			if (k > e.env.referenceBudget) return ((e.pos = f), !1);
			t || (e.env.referenceBudget -= k);
		}
	}
	if (!t) {
		((e.pos = p), (e.posMax = d));
		let k = e.push("link_open", "a", 1),
			x = [["href", u]];
		if (((k.attrs = x), o && x.push(["title", o]), s)) {
			let A = Object.create(null);
			((A.label = s), (k.meta = A));
		}
		(e.linkLevel++, e.md.inline.tokenize(e), e.linkLevel--, e.push("link_close", "a", -1));
	}
	return ((e.pos = l), (e.posMax = h), !0);
});
/** @line 2874 */
(function (e, t) {
	let r,
		n,
		s,
		a,
		i = "",
		u = "",
		l = e.pos,
		o = !0;
	if (91 !== e.src.charCodeAt(e.pos)) return !1;
	let h = e.pos,
		c = e.posMax,
		f = e.pos + 1,
		p = e.md.helpers.parseLinkLabel(e, e.pos, !0);
	if (p < 0) return !1;
	let d = p + 1;
	if (d < c && 40 === e.src.charCodeAt(d)) {
		for (o = !1, d++; d < c && (eJ((r = e.src.charCodeAt(d))) || 10 === r); d++);
		if (d >= c) return !1;
		if (((l = d), (s = e.md.helpers.parseLinkDestination(e.src, d, e.posMax)).ok)) {
			for (
				i = e.md.normalizeLink(s.str), e.md.validateLink(i) ? (d = s.pos) : (i = ""), l = d;
				d < c && (eJ((r = e.src.charCodeAt(d))) || 10 === r);
				d++
			);
			if (((s = e.md.helpers.parseLinkTitle(e.src, d, e.posMax)), d < c && l !== d && s.ok))
				for (u = s.str, d = s.pos; d < c && (eJ((r = e.src.charCodeAt(d))) || 10 === r); d++);
		}
		((d >= c || 41 !== e.src.charCodeAt(d)) && (o = !0), d++);
	}
	if (o) {
		if (void 0 === e.env.references) return !1;
		if (
			(d < c && 91 === e.src.charCodeAt(d)
				? ((l = d + 1),
					(d = e.md.helpers.parseLinkLabel(e, d)) >= 0 ? (n = e.src.slice(l, d++)) : (d = p + 1))
				: (d = p + 1),
			n || (n = e.src.slice(f, p)),
			(n = eM(n)),
			!(a = e.env.references[n]))
		)
			return ((e.pos = h), !1);
		if (((i = a.href), (u = a.title), void 0 !== e.env.referenceBudget)) {
			var g;
			let r = i.length + (null != (g = null == u ? void 0 : u.length) ? g : 0);
			if (r > e.env.referenceBudget) return ((e.pos = h), !1);
			t || (e.env.referenceBudget -= r);
		}
	}
	if (!t) {
		((e.pos = f), (e.posMax = p));
		let t = e.push("link_open", "a", 1),
			r = [["href", i]];
		if (((t.attrs = r), u && r.push(["title", u]), n)) {
			let e = Object.create(null);
			((e.label = n), (t.meta = e));
		}
		(e.linkLevel++, e.md.inline.tokenize(e), e.linkLevel--, e.push("link_close", "a", -1));
	}
	return ((e.pos = d), (e.posMax = c), !0);
});
/** @line 2968 */
(function image(state, silent) {
	let code2, content, label, pos, ref, res, title, start;
	let href = "";
	const oldPos = state.pos;
	const max = state.posMax;
	if (state.src.charCodeAt(state.pos) !== 33) return false;
	if (state.src.charCodeAt(state.pos + 1) !== 91) return false;
	const labelStart = state.pos + 2;
	const labelEnd = state.md.helpers.parseLinkLabel(state, state.pos + 1, false);
	if (labelEnd < 0) return false;
	pos = labelEnd + 1;
	if (pos < max && state.src.charCodeAt(pos) === 40) {
		pos++;
		for (; pos < max; pos++) {
			code2 = state.src.charCodeAt(pos);
			if (!isSpace(code2) && code2 !== 10) break;
		}
		if (pos >= max) return false;
		start = pos;
		res = state.md.helpers.parseLinkDestination(state.src, pos, state.posMax);
		if (res.ok) {
			href = state.md.normalizeLink(res.str);
			if (state.md.validateLink(href)) pos = res.pos;
			else href = "";
		}
		start = pos;
		for (; pos < max; pos++) {
			code2 = state.src.charCodeAt(pos);
			if (!isSpace(code2) && code2 !== 10) break;
		}
		res = state.md.helpers.parseLinkTitle(state.src, pos, state.posMax);
		if (pos < max && start !== pos && res.ok) {
			title = res.str;
			pos = res.pos;
			for (; pos < max; pos++) {
				code2 = state.src.charCodeAt(pos);
				if (!isSpace(code2) && code2 !== 10) break;
			}
		} else title = "";
		if (pos >= max || state.src.charCodeAt(pos) !== 41) {
			state.pos = oldPos;
			return false;
		}
		pos++;
	} else {
		if (typeof state.env.references === "undefined") return false;
		if (pos < max && state.src.charCodeAt(pos) === 91) {
			start = pos + 1;
			pos = state.md.helpers.parseLinkLabel(state, pos);
			if (pos >= 0) label = state.src.slice(start, pos++);
			else pos = labelEnd + 1;
		} else pos = labelEnd + 1;
		if (!label) label = state.src.slice(labelStart, labelEnd);
		label = normalizeReference(label);
		ref = state.env.references[label];
		if (!ref) {
			state.pos = oldPos;
			return false;
		}
		href = ref.href;
		title = ref.title;
		if (state.env.referenceBudget !== void 0) {
			var _title$length;
			const cost =
				href.length +
				((_title$length = title === null || title === void 0 ? void 0 : title.length) !== null &&
				_title$length !== void 0
					? _title$length
					: 0);
			if (cost > state.env.referenceBudget) {
				state.pos = oldPos;
				return false;
			}
			if (!silent) state.env.referenceBudget -= cost;
		}
	}
	if (!silent) {
		content = state.src.slice(labelStart, labelEnd);
		const tokens = [];
		state.md.inline.parse(content, state.md, state.env, tokens);
		const token = state.push("image", "img", 0);
		const attrs = [
			["src", href],
			["alt", ""],
		];
		token.attrs = attrs;
		token.children = tokens;
		token.content = content;
		if (title) attrs.push(["title", title]);
		if (label) {
			const meta = /* @__PURE__ */ Object.create(null);
			meta.label = label;
			token.meta = meta;
		}
	}
	state.pos = pos;
	state.posMax = max;
	return true;
});
/** @line 2968 */
(function Ur(e, t) {
	let n,
		s,
		i,
		r,
		u,
		o,
		c,
		a,
		f = "",
		h = e.pos,
		p = e.posMax;
	if (e.src.charCodeAt(e.pos) !== 33 || e.src.charCodeAt(e.pos + 1) !== 91) return !1;
	let d = e.pos + 2,
		l = e.md.helpers.parseLinkLabel(e, e.pos + 1, !1);
	if (l < 0) return !1;
	if (((r = l + 1), r < p && e.src.charCodeAt(r) === 40)) {
		for (r++; r < p && ((n = e.src.charCodeAt(r)), !(!E(n) && n !== 10)); r++);
		if (r >= p) return !1;
		for (
			a = r,
				o = e.md.helpers.parseLinkDestination(e.src, r, e.posMax),
				o.ok && ((f = e.md.normalizeLink(o.str)), e.md.validateLink(f) ? (r = o.pos) : (f = "")),
				a = r;
			r < p && ((n = e.src.charCodeAt(r)), !(!E(n) && n !== 10));
			r++
		);
		if (((o = e.md.helpers.parseLinkTitle(e.src, r, e.posMax)), r < p && a !== r && o.ok))
			for (c = o.str, r = o.pos; r < p && ((n = e.src.charCodeAt(r)), !(!E(n) && n !== 10)); r++);
		else c = "";
		if (r >= p || e.src.charCodeAt(r) !== 41) return ((e.pos = h), !1);
		r++;
	} else {
		if (typeof e.env.references > "u") return !1;
		if (
			(r < p && e.src.charCodeAt(r) === 91
				? ((a = r + 1),
					(r = e.md.helpers.parseLinkLabel(e, r)),
					r >= 0 ? (i = e.src.slice(a, r++)) : (r = l + 1))
				: (r = l + 1),
			i || (i = e.src.slice(d, l)),
			(i = fe(i)),
			(u = e.env.references[i]),
			!u)
		)
			return ((e.pos = h), !1);
		if (((f = u.href), (c = u.title), e.env.referenceBudget !== void 0)) {
			var R;
			let k = f.length + ((R = c?.length) !== null && R !== void 0 ? R : 0);
			if (k > e.env.referenceBudget) return ((e.pos = h), !1);
			t || (e.env.referenceBudget -= k);
		}
	}
	if (!t) {
		s = e.src.slice(d, l);
		let k = [];
		e.md.inline.parse(s, e.md, e.env, k);
		let x = e.push("image", "img", 0),
			A = [
				["src", f],
				["alt", ""],
			];
		if (((x.attrs = A), (x.children = k), (x.content = s), c && A.push(["title", c]), i)) {
			let m = Object.create(null);
			((m.label = i), (x.meta = m));
		}
	}
	return ((e.pos = r), (e.posMax = p), !0);
});
/** @line 2968 */
(function (e, t) {
	let r,
		n,
		s,
		a,
		i,
		u,
		l,
		o,
		h = "",
		c = e.pos,
		f = e.posMax;
	if (33 !== e.src.charCodeAt(e.pos) || 91 !== e.src.charCodeAt(e.pos + 1)) return !1;
	let p = e.pos + 2,
		d = e.md.helpers.parseLinkLabel(e, e.pos + 1, !1);
	if (d < 0) return !1;
	if ((a = d + 1) < f && 40 === e.src.charCodeAt(a)) {
		for (a++; a < f && (eJ((r = e.src.charCodeAt(a))) || 10 === r); a++);
		if (a >= f) return !1;
		for (
			o = a,
				(u = e.md.helpers.parseLinkDestination(e.src, a, e.posMax)).ok &&
					((h = e.md.normalizeLink(u.str)), e.md.validateLink(h) ? (a = u.pos) : (h = "")),
				o = a;
			a < f && (eJ((r = e.src.charCodeAt(a))) || 10 === r);
			a++
		);
		if (((u = e.md.helpers.parseLinkTitle(e.src, a, e.posMax)), a < f && o !== a && u.ok))
			for (l = u.str, a = u.pos; a < f && (eJ((r = e.src.charCodeAt(a))) || 10 === r); a++);
		else l = "";
		if (a >= f || 41 !== e.src.charCodeAt(a)) return ((e.pos = c), !1);
		a++;
	} else {
		if (void 0 === e.env.references) return !1;
		if (
			(a < f && 91 === e.src.charCodeAt(a)
				? ((o = a + 1),
					(a = e.md.helpers.parseLinkLabel(e, a)) >= 0 ? (s = e.src.slice(o, a++)) : (a = d + 1))
				: (a = d + 1),
			s || (s = e.src.slice(p, d)),
			(s = eM(s)),
			!(i = e.env.references[s]))
		)
			return ((e.pos = c), !1);
		if (((h = i.href), (l = i.title), void 0 !== e.env.referenceBudget)) {
			var g;
			let r = h.length + (null != (g = null == l ? void 0 : l.length) ? g : 0);
			if (r > e.env.referenceBudget) return ((e.pos = c), !1);
			t || (e.env.referenceBudget -= r);
		}
	}
	if (!t) {
		n = e.src.slice(p, d);
		let t = [];
		e.md.inline.parse(n, e.md, e.env, t);
		let r = e.push("image", "img", 0),
			a = [
				["src", h],
				["alt", ""],
			];
		if (((r.attrs = a), (r.children = t), (r.content = n), l && a.push(["title", l]), s)) {
			let e = Object.create(null);
			((e.label = s), (r.meta = e));
		}
	}
	return ((e.pos = a), (e.posMax = f), !0);
});
/** @line 3062 */
(function autolink(state, silent) {
	let pos = state.pos;
	if (state.src.charCodeAt(pos) !== 60) return false;
	const start = state.pos;
	const max = state.posMax;
	for (;;) {
		if (++pos >= max) return false;
		const ch = state.src.charCodeAt(pos);
		if (ch === 60) return false;
		if (ch === 62) break;
	}
	const url = state.src.slice(start + 1, pos);
	if (AUTOLINK_RE.test(url)) {
		const fullUrl = state.md.normalizeLink(url);
		if (!state.md.validateLink(fullUrl)) return false;
		if (!silent) {
			const token_o = state.push("link_open", "a", 1);
			token_o.attrs = [["href", fullUrl]];
			token_o.markup = "autolink";
			token_o.info = "auto";
			const token_t = state.push("text", "", 0);
			token_t.content = state.md.normalizeLinkText(url);
			const token_c = state.push("link_close", "a", -1);
			token_c.markup = "autolink";
			token_c.info = "auto";
		}
		state.pos += url.length + 2;
		return true;
	}
	if (EMAIL_RE.test(url)) {
		const fullUrl = state.md.normalizeLink(`mailto:${url}`);
		if (!state.md.validateLink(fullUrl)) return false;
		if (!silent) {
			const token_o = state.push("link_open", "a", 1);
			token_o.attrs = [["href", fullUrl]];
			token_o.markup = "autolink";
			token_o.info = "auto";
			const token_t = state.push("text", "", 0);
			token_t.content = state.md.normalizeLinkText(url);
			const token_c = state.push("link_close", "a", -1);
			token_c.markup = "autolink";
			token_c.info = "auto";
		}
		state.pos += url.length + 2;
		return true;
	}
	return false;
});
/** @line 3062 */
(function qr(e, t) {
	let n = e.pos;
	if (e.src.charCodeAt(n) !== 60) return !1;
	let s = e.pos,
		i = e.posMax;
	for (;;) {
		if (++n >= i) return !1;
		let u = e.src.charCodeAt(n);
		if (u === 60) return !1;
		if (u === 62) break;
	}
	let r = e.src.slice(s + 1, n);
	if (Zr.test(r)) {
		let u = e.md.normalizeLink(r);
		if (!e.md.validateLink(u)) return !1;
		if (!t) {
			let o = e.push("link_open", "a", 1);
			((o.attrs = [["href", u]]), (o.markup = "autolink"), (o.info = "auto"));
			let c = e.push("text", "", 0);
			c.content = e.md.normalizeLinkText(r);
			let a = e.push("link_close", "a", -1);
			((a.markup = "autolink"), (a.info = "auto"));
		}
		return ((e.pos += r.length + 2), !0);
	}
	if (Wr.test(r)) {
		let u = e.md.normalizeLink(`mailto:${r}`);
		if (!e.md.validateLink(u)) return !1;
		if (!t) {
			let o = e.push("link_open", "a", 1);
			((o.attrs = [["href", u]]), (o.markup = "autolink"), (o.info = "auto"));
			let c = e.push("text", "", 0);
			c.content = e.md.normalizeLinkText(r);
			let a = e.push("link_close", "a", -1);
			((a.markup = "autolink"), (a.info = "auto"));
		}
		return ((e.pos += r.length + 2), !0);
	}
	return !1;
});
/** @line 3062 */
(function (e, t) {
	let r = e.pos;
	if (60 !== e.src.charCodeAt(r)) return !1;
	let n = e.pos,
		s = e.posMax;
	for (;;) {
		if (++r >= s) return !1;
		let t = e.src.charCodeAt(r);
		if (60 === t) return !1;
		if (62 === t) break;
	}
	let a = e.src.slice(n + 1, r);
	if (tv.test(a)) {
		let r = e.md.normalizeLink(a);
		if (!e.md.validateLink(r)) return !1;
		if (!t) {
			let t = e.push("link_open", "a", 1);
			((t.attrs = [["href", r]]),
				(t.markup = "autolink"),
				(t.info = "auto"),
				(e.push("text", "", 0).content = e.md.normalizeLinkText(a)));
			let n = e.push("link_close", "a", -1);
			((n.markup = "autolink"), (n.info = "auto"));
		}
		return ((e.pos += a.length + 2), !0);
	}
	if (tb.test(a)) {
		let r = e.md.normalizeLink(`mailto:${a}`);
		if (!e.md.validateLink(r)) return !1;
		if (!t) {
			let t = e.push("link_open", "a", 1);
			((t.attrs = [["href", r]]),
				(t.markup = "autolink"),
				(t.info = "auto"),
				(e.push("text", "", 0).content = e.md.normalizeLinkText(a)));
			let n = e.push("link_close", "a", -1);
			((n.markup = "autolink"), (n.info = "auto"));
		}
		return ((e.pos += a.length + 2), !0);
	}
	return !1;
});
/** @line 3121 */
(function scanSpecial(state, pos) {
	const src = state.src;
	let start;
	let terminator;
	if (src.startsWith("<!--", pos)) {
		if (src.startsWith(">", pos + 4)) return pos + 5;
		if (src.startsWith("->", pos + 4)) return pos + 6;
		start = pos + 4;
		terminator = "-->";
	} else if (src.startsWith("<![CDATA[", pos)) {
		start = pos + 9;
		terminator = "]]>";
	} else if (src.charCodeAt(pos + 1) === 63) {
		start = pos + 2;
		terminator = "?>";
	} else if (isLetter(src.charCodeAt(pos + 2))) {
		start = pos + 3;
		terminator = ">";
	} else return -1;
	if (state.skipHtmlSpecial) return -1;
	const end = src.indexOf(terminator, start);
	if (end < 0) {
		state.skipHtmlSpecial = true;
		return -1;
	}
	return end + terminator.length;
});
/** @line 3121 */
(function Yr(e, t) {
	let n = e.src,
		s,
		i;
	if (n.startsWith("<!--", t)) {
		if (n.startsWith(">", t + 4)) return t + 5;
		if (n.startsWith("->", t + 4)) return t + 6;
		((s = t + 4), (i = "-->"));
	} else if (n.startsWith("<![CDATA[", t)) ((s = t + 9), (i = "]]>"));
	else if (n.charCodeAt(t + 1) === 63) ((s = t + 2), (i = "?>"));
	else if (jt(n.charCodeAt(t + 2))) ((s = t + 3), (i = ">"));
	else return -1;
	if (e.skipHtmlSpecial) return -1;
	let r = n.indexOf(i, s);
	return r < 0 ? ((e.skipHtmlSpecial = !0), -1) : r + i.length;
});
/** @line 3148 */
(function html_inline(state, silent) {
	if (!state.md.options.html) return false;
	const max = state.posMax;
	const pos = state.pos;
	if (state.src.charCodeAt(pos) !== 60 || pos + 2 >= max) return false;
	let end;
	const ch = state.src.charCodeAt(pos + 1);
	if (ch === 33 || ch === 63) end = scanSpecial(state, pos);
	else if (ch === 47 || isLetter(ch)) {
		const match = state.src.slice(pos).match(HTML_OPEN_CLOSE_TAG_RE);
		end = match ? pos + match[0].length : -1;
	} else return false;
	if (end < 0) return false;
	if (!silent) {
		const token = state.push("html_inline", "", 0);
		token.content = state.src.slice(pos, end);
		if (isLinkOpen(token.content)) state.linkLevel++;
		if (isLinkClose(token.content)) state.linkLevel--;
	}
	state.pos = end;
	return true;
});
/** @line 3148 */
(function Gr(e, t) {
	if (!e.md.options.html) return !1;
	let n = e.posMax,
		s = e.pos;
	if (e.src.charCodeAt(s) !== 60 || s + 2 >= n) return !1;
	let i,
		r = e.src.charCodeAt(s + 1);
	if (r === 33 || r === 63) i = Yr(e, s);
	else if (r === 47 || jt(r)) {
		let u = e.src.slice(s).match(Tt);
		i = u ? s + u[0].length : -1;
	} else return !1;
	if (i < 0) return !1;
	if (!t) {
		let u = e.push("html_inline", "", 0);
		((u.content = e.src.slice(s, i)),
			Xr(u.content) && e.linkLevel++,
			Hr(u.content) && e.linkLevel--);
	}
	return ((e.pos = i), !0);
});
/** @line 3148 */
(function (e, t) {
	let r;
	if (!e.md.options.html) return !1;
	let n = e.posMax,
		s = e.pos;
	if (60 !== e.src.charCodeAt(s) || s + 2 >= n) return !1;
	let a = e.src.charCodeAt(s + 1);
	if (33 === a || 63 === a)
		r = (function (e, t) {
			let r,
				n,
				s = e.src;
			if (s.startsWith("\x3c!--", t)) {
				if (s.startsWith(">", t + 4)) return t + 5;
				if (s.startsWith("->", t + 4)) return t + 6;
				((r = t + 4), (n = "--\x3e"));
			} else if (s.startsWith("<![CDATA[", t)) ((r = t + 9), (n = "]]>"));
			else if (63 === s.charCodeAt(t + 1)) ((r = t + 2), (n = "?>"));
			else {
				if (!tC(s.charCodeAt(t + 2))) return -1;
				((r = t + 3), (n = ">"));
			}
			if (e.skipHtmlSpecial) return -1;
			let a = s.indexOf(n, r);
			return a < 0 ? ((e.skipHtmlSpecial = !0), -1) : a + n.length;
		})(e, s);
	else {
		if (!(47 === a || tC(a))) return !1;
		let t = e.src.slice(s).match(tf);
		r = t ? s + t[0].length : -1;
	}
	if (r < 0) return !1;
	if (!t) {
		var i, u;
		let t = e.push("html_inline", "", 0);
		((t.content = e.src.slice(s, r)),
			(i = t.content),
			/^<a[>\s]/i.test(i) && e.linkLevel++,
			(u = t.content),
			/^<\/a\s*>/i.test(u) && e.linkLevel--);
	}
	return ((e.pos = r), !0);
});
/** @line 3173 */
(function entity(state, silent) {
	const pos = state.pos;
	const max = state.posMax;
	if (state.src.charCodeAt(pos) !== 38) return false;
	if (pos + 1 >= max) return false;
	if (state.src.charCodeAt(pos + 1) === 35) {
		const match = state.src.slice(pos).match(DIGITAL_RE);
		if (match) {
			if (!silent) {
				const code2 =
					match[1][0].toLowerCase() === "x"
						? parseInt(match[1].slice(1), 16)
						: parseInt(match[1], 10);
				const token = state.push("text_special", "", 0);
				token.content = isValidEntityCode(code2) ? fromCodePoint(code2) : fromCodePoint(65533);
				token.markup = match[0];
				token.info = "entity";
			}
			state.pos += match[0].length;
			return true;
		}
	} else {
		const match = state.src.slice(pos).match(NAMED_RE);
		if (match) {
			const decoded = decodeHTMLStrict(match[0]);
			if (decoded !== match[0]) {
				if (!silent) {
					const token = state.push("text_special", "", 0);
					token.content = decoded;
					token.markup = match[0];
					token.info = "entity";
				}
				state.pos += match[0].length;
				return true;
			}
		}
	}
	return false;
});
/** @line 3173 */
(function Qr(e, t) {
	let n = e.pos,
		s = e.posMax;
	if (e.src.charCodeAt(n) !== 38 || n + 1 >= s) return !1;
	if (e.src.charCodeAt(n + 1) === 35) {
		let i = e.src.slice(n).match(Kr);
		if (i) {
			if (!t) {
				let r = i[1][0].toLowerCase() === "x" ? parseInt(i[1].slice(1), 16) : parseInt(i[1], 10),
					u = e.push("text_special", "", 0);
				((u.content = Te(r) ? V(r) : V(65533)), (u.markup = i[0]), (u.info = "entity"));
			}
			return ((e.pos += i[0].length), !0);
		}
	} else {
		let i = e.src.slice(n).match(Vr);
		if (i) {
			let r = ce(i[0]);
			if (r !== i[0]) {
				if (!t) {
					let u = e.push("text_special", "", 0);
					((u.content = r), (u.markup = i[0]), (u.info = "entity"));
				}
				return ((e.pos += i[0].length), !0);
			}
		}
	}
	return !1;
});
/** @line 3173 */
(function (e, t) {
	let r = e.pos,
		n = e.posMax;
	if (38 !== e.src.charCodeAt(r) || r + 1 >= n) return !1;
	if (35 === e.src.charCodeAt(r + 1)) {
		let n = e.src.slice(r).match(tD);
		if (n) {
			if (!t) {
				let t = "x" === n[1][0].toLowerCase() ? parseInt(n[1].slice(1), 16) : parseInt(n[1], 10),
					r = e.push("text_special", "", 0);
				((r.content = ek(t) ? eb(t) : eb(65533)), (r.markup = n[0]), (r.info = "entity"));
			}
			return ((e.pos += n[0].length), !0);
		}
	} else {
		let n = e.src.slice(r).match(tx);
		if (n) {
			let r = K(n[0]);
			if (r !== n[0]) {
				if (!t) {
					let t = e.push("text_special", "", 0);
					((t.content = r), (t.markup = n[0]), (t.info = "entity"));
				}
				return ((e.pos += n[0].length), !0);
			}
		}
	}
	return !1;
});
/** @line 3210 */
(function processDelimiters(delimiters) {
	const openersBottom = {};
	const max = delimiters.length;
	if (!max) return;
	let headerIdx = 0;
	let lastTokenIdx = -2;
	const jumps = [];
	for (let closerIdx = 0; closerIdx < max; closerIdx++) {
		const closer = delimiters[closerIdx];
		jumps.push(0);
		if (delimiters[headerIdx].marker !== closer.marker || lastTokenIdx !== closer.token - 1)
			headerIdx = closerIdx;
		lastTokenIdx = closer.token;
		closer.length = closer.length || 0;
		if (!closer.close) continue;
		if (!openersBottom.hasOwnProperty(closer.marker))
			openersBottom[closer.marker] = [-1, -1, -1, -1, -1, -1];
		const minOpenerIdx = openersBottom[closer.marker][(closer.open ? 3 : 0) + (closer.length % 3)];
		let openerIdx = headerIdx - jumps[headerIdx] - 1;
		let newMinOpenerIdx = openerIdx;
		for (; openerIdx > minOpenerIdx; openerIdx -= jumps[openerIdx] + 1) {
			const opener = delimiters[openerIdx];
			if (opener.marker !== closer.marker) continue;
			if (opener.open && opener.end < 0) {
				let isOddMatch = false;
				if (opener.close || closer.open) {
					if ((opener.length + closer.length) % 3 === 0) {
						if (opener.length % 3 !== 0 || closer.length % 3 !== 0) isOddMatch = true;
					}
				}
				if (!isOddMatch) {
					const lastJump =
						openerIdx > 0 && !delimiters[openerIdx - 1].open ? jumps[openerIdx - 1] + 1 : 0;
					jumps[closerIdx] = closerIdx - openerIdx + lastJump;
					jumps[openerIdx] = lastJump;
					closer.open = false;
					opener.end = closerIdx;
					opener.close = false;
					newMinOpenerIdx = -1;
					lastTokenIdx = -2;
					break;
				}
			}
		}
		if (newMinOpenerIdx !== -1)
			openersBottom[closer.marker][(closer.open ? 3 : 0) + ((closer.length || 0) % 3)] =
				newMinOpenerIdx;
	}
});
/** @line 3210 */
(function gt(e) {
	let t = {},
		n = e.length;
	if (!n) return;
	let s = 0,
		i = -2,
		r = [];
	for (let u = 0; u < n; u++) {
		let o = e[u];
		if (
			(r.push(0),
			(e[s].marker !== o.marker || i !== o.token - 1) && (s = u),
			(i = o.token),
			(o.length = o.length || 0),
			!o.close)
		)
			continue;
		t.hasOwnProperty(o.marker) || (t[o.marker] = [-1, -1, -1, -1, -1, -1]);
		let c = t[o.marker][(o.open ? 3 : 0) + (o.length % 3)],
			a = s - r[s] - 1,
			f = a;
		for (; a > c; a -= r[a] + 1) {
			let h = e[a];
			if (h.marker === o.marker && h.open && h.end < 0) {
				let p = !1;
				if (
					((h.close || o.open) &&
						(h.length + o.length) % 3 === 0 &&
						(h.length % 3 !== 0 || o.length % 3 !== 0) &&
						(p = !0),
					!p)
				) {
					let d = a > 0 && !e[a - 1].open ? r[a - 1] + 1 : 0;
					((r[u] = u - a + d),
						(r[a] = d),
						(o.open = !1),
						(h.end = u),
						(h.close = !1),
						(f = -1),
						(i = -2));
					break;
				}
			}
		}
		f !== -1 && (t[o.marker][(o.open ? 3 : 0) + ((o.length || 0) % 3)] = f);
	}
});
/** @line 3210 */
(function tA(e) {
	let t = {},
		r = e.length;
	if (!r) return;
	let n = 0,
		s = -2,
		a = [];
	for (let i = 0; i < r; i++) {
		let r = e[i];
		if (
			(a.push(0),
			(e[n].marker !== r.marker || s !== r.token - 1) && (n = i),
			(s = r.token),
			(r.length = r.length || 0),
			!r.close)
		)
			continue;
		t.hasOwnProperty(r.marker) || (t[r.marker] = [-1, -1, -1, -1, -1, -1]);
		let u = t[r.marker][3 * !!r.open + (r.length % 3)],
			l = n - a[n] - 1,
			o = l;
		for (; l > u; l -= a[l] + 1) {
			let t = e[l];
			if (t.marker === r.marker && t.open && t.end < 0) {
				let n = !1;
				if (
					((t.close || r.open) &&
						(t.length + r.length) % 3 == 0 &&
						(t.length % 3 != 0 || r.length % 3 != 0) &&
						(n = !0),
					!n)
				) {
					let n = l > 0 && !e[l - 1].open ? a[l - 1] + 1 : 0;
					((a[i] = i - l + n),
						(a[l] = n),
						(r.open = !1),
						(t.end = i),
						(t.close = !1),
						(o = -1),
						(s = -2));
					break;
				}
			}
		}
		-1 !== o && (t[r.marker][3 * !!r.open + ((r.length || 0) % 3)] = o);
	}
});
/** @line 3261 */
(function link_pairs(state) {
	const tokens_meta = state.tokens_meta;
	const max = state.tokens_meta.length;
	processDelimiters(state.delimiters);
	for (let curr = 0; curr < max; curr++) {
		var _tokens_meta$curr;
		const delimiters =
			(_tokens_meta$curr = tokens_meta[curr]) === null || _tokens_meta$curr === void 0
				? void 0
				: _tokens_meta$curr.delimiters;
		if (delimiters) processDelimiters(delimiters);
	}
});
/** @line 3261 */
(function ei(e) {
	let t = e.tokens_meta,
		n = e.tokens_meta.length;
	gt(e.delimiters);
	for (let i = 0; i < n; i++) {
		var s;
		let r = (s = t[i]) === null || s === void 0 ? void 0 : s.delimiters;
		r && gt(r);
	}
});
/** @line 3261 */
(function (e) {
	let t = e.tokens_meta,
		r = e.tokens_meta.length;
	tA(e.delimiters);
	for (let e = 0; e < r; e++) {
		var n;
		let r = null == (n = t[e]) ? void 0 : n.delimiters;
		r && tA(r);
	}
});
/** @line 3272 */
(function fragments_join(state) {
	let curr, last;
	let level = 0;
	const tokens = state.tokens;
	const max = state.tokens.length;
	for (curr = last = 0; curr < max; curr++) {
		if (tokens[curr].nesting < 0) level--;
		tokens[curr].level = level;
		if (tokens[curr].nesting > 0) level++;
		if (tokens[curr].type === "text" && curr + 1 < max && tokens[curr + 1].type === "text")
			tokens[curr + 1].content = tokens[curr].content + tokens[curr + 1].content;
		else {
			if (curr !== last) tokens[last] = tokens[curr];
			last++;
		}
	}
	if (curr !== last) tokens.length = last;
});
/** @line 3272 */
(function ti(e) {
	let t,
		n,
		s = 0,
		i = e.tokens,
		r = e.tokens.length;
	for (t = n = 0; t < r; t++)
		(i[t].nesting < 0 && s--,
			(i[t].level = s),
			i[t].nesting > 0 && s++,
			i[t].type === "text" && t + 1 < r && i[t + 1].type === "text"
				? (i[t + 1].content = i[t].content + i[t + 1].content)
				: (t !== n && (i[n] = i[t]), n++));
	t !== n && (i.length = n);
});
/** @line 3272 */
(function (e) {
	let t,
		r,
		n = 0,
		s = e.tokens,
		a = e.tokens.length;
	for (t = r = 0; t < a; t++)
		(s[t].nesting < 0 && n--,
			(s[t].level = n),
			s[t].nesting > 0 && n++,
			"text" === s[t].type && t + 1 < a && "text" === s[t + 1].type
				? (s[t + 1].content = s[t].content + s[t + 1].content)
				: (t !== r && (s[r] = s[t]), r++));
	t !== r && (s.length = r);
});
/** @line 3314 */
({
	method() {
		_defineProperty(
			this,
			/**
			 * {@link Ruler} instance. Keep configuration of inline rules.
			 */
			"ruler",
			new Ruler(),
		);
		_defineProperty(
			this,
			/**
			 * {@link Ruler} instance. Second ruler used for post-processing
			 * (e.g. in emphasis-like rules).
			 */
			"ruler2",
			new Ruler(),
		);
		_defineProperty(this, "State", StateInline);
		for (let i = 0; i < _rules.length; i++) this.ruler.push(_rules[i][0], _rules[i][1]);
		for (let i = 0; i < _rules2.length; i++) this.ruler2.push(_rules2[i][0], _rules2[i][1]);
	},
});
/** @line 3314 */
({
	method() {
		(b(this, "ruler", new ne()), b(this, "ruler2", new ne()), b(this, "State", It));
		for (let e = 0; e < ye.length; e++) this.ruler.push(ye[e][0], ye[e][1]);
		for (let e = 0; e < Be.length; e++) this.ruler2.push(Be[e][0], Be[e][1]);
	},
});
/** @line 3336 */
({
	method(state) {
		const pos = state.pos;
		const rules = this.ruler.getRules("");
		const len = rules.length;
		const maxNesting = state.md.options.maxNesting;
		const cache = state.cache;
		if (typeof cache[pos] !== "undefined") {
			state.pos = cache[pos];
			return;
		}
		let ok = false;
		if (state.level < maxNesting)
			for (let i = 0; i < len; i++) {
				state.level++;
				ok = rules[i](state, true);
				state.level--;
				if (ok) {
					if (pos >= state.pos) throw new Error("inline rule didn't increment state.pos");
					break;
				}
			}
		else state.pos = state.posMax;
		if (!ok) state.pos++;
		cache[pos] = state.pos;
	},
});
/** @line 3336 */
({
	method(e) {
		let t = e.pos,
			n = this.ruler.getRules(""),
			s = n.length,
			i = e.md.options.maxNesting,
			r = e.cache;
		if (typeof r[t] < "u") {
			e.pos = r[t];
			return;
		}
		let u = !1;
		if (e.level < i) {
			for (let o = 0; o < s; o++)
				if ((e.level++, (u = n[o](e, !0)), e.level--, u)) {
					if (t >= e.pos) throw new Error("inline rule didn't increment state.pos");
					break;
				}
		} else e.pos = e.posMax;
		(u || e.pos++, (r[t] = e.pos));
	},
});
/** @line 3336 */
({
	method(e) {
		let t = e.pos,
			r = this.ruler.getRules(""),
			n = r.length,
			s = e.md.options.maxNesting,
			a = e.cache;
		if (void 0 !== a[t]) {
			e.pos = a[t];
			return;
		}
		let i = !1;
		if (e.level < s) {
			for (let s = 0; s < n; s++)
				if ((e.level++, (i = r[s](e, !0)), e.level--, i)) {
					if (t >= e.pos) throw Error("inline rule didn't increment state.pos");
					break;
				}
		} else e.pos = e.posMax;
		(!i && e.pos++, (a[t] = e.pos));
	},
});
/** @line 3360 */
({
	method(state) {
		const rules = this.ruler.getRules("");
		const len = rules.length;
		const end = state.posMax;
		const maxNesting = state.md.options.maxNesting;
		while (state.pos < end) {
			const prevPos = state.pos;
			let ok = false;
			if (state.level < maxNesting)
				for (let i = 0; i < len; i++) {
					ok = rules[i](state, false);
					if (ok) {
						if (prevPos >= state.pos) throw new Error("inline rule didn't increment state.pos");
						break;
					}
				}
			if (ok) {
				if (state.pos >= end) break;
				continue;
			}
			state.pending += state.src[state.pos++];
		}
		if (state.pending) state.pushPending();
	},
});
/** @line 3360 */
({
	method(e) {
		let t = this.ruler.getRules(""),
			n = t.length,
			s = e.posMax,
			i = e.md.options.maxNesting;
		for (; e.pos < s;) {
			let r = e.pos,
				u = !1;
			if (e.level < i) {
				for (let o = 0; o < n; o++)
					if (((u = t[o](e, !1)), u)) {
						if (r >= e.pos) throw new Error("inline rule didn't increment state.pos");
						break;
					}
			}
			if (u) {
				if (e.pos >= s) break;
				continue;
			}
			e.pending += e.src[e.pos++];
		}
		e.pending && e.pushPending();
	},
});
/** @line 3360 */
({
	method(e) {
		let t = this.ruler.getRules(""),
			r = t.length,
			n = e.posMax,
			s = e.md.options.maxNesting;
		for (; e.pos < n;) {
			let a = e.pos,
				i = !1;
			if (e.level < s) {
				for (let n = 0; n < r; n++)
					if ((i = t[n](e, !1))) {
						if (a >= e.pos) throw Error("inline rule didn't increment state.pos");
						break;
					}
			}
			if (i) {
				if (e.pos >= n) break;
				continue;
			}
			e.pending += e.src[e.pos++];
		}
		e.pending && e.pushPending();
	},
});
/** @line 3386 */
({
	method(str, md, env, outTokens) {
		if (!str) return;
		const state = new this.State(str, md, env, outTokens);
		this.tokenize(state);
		const rules = this.ruler2.getRules("");
		const len = rules.length;
		for (let i = 0; i < len; i++) rules[i](state);
	},
});
/** @line 3386 */
({
	method(e, t, n, s) {
		if (!e) return;
		let i = new this.State(e, t, n, s);
		this.tokenize(i);
		let r = this.ruler2.getRules(""),
			u = r.length;
		for (let o = 0; o < u; o++) r[o](i);
	},
});
/** @line 3533 */
({
	method(url) {
		const parsed = parse_default(url, true);
		if (parsed.hostname) {
			if (!parsed.protocol || RECODE_HOSTNAME_FOR.indexOf(parsed.protocol) >= 0)
				try {
					parsed.hostname = punycode_es6_default.toASCII(parsed.hostname);
				} catch (er) {}
		}
		if (parsed.auth) parsed.auth = encode_default(parsed.auth);
		if (parsed.hostname) parsed.hostname = encode_default(parsed.hostname);
		if (parsed.pathname) parsed.pathname = encode_default(parsed.pathname);
		if (parsed.search) parsed.search = encode_default(parsed.search);
		if (parsed.hash) parsed.hash = encode_default(parsed.hash);
		return format(parsed);
	},
});
/** @line 3533 */
({
	method(e) {
		let t = H(e, !0);
		if (t.hostname && (!t.protocol || kt.indexOf(t.protocol) >= 0))
			try {
				t.hostname = Ae.toASCII(t.hostname);
			} catch {}
		return (
			t.auth && (t.auth = P(t.auth)),
			t.hostname && (t.hostname = P(t.hostname)),
			t.pathname && (t.pathname = P(t.pathname)),
			t.search && (t.search = P(t.search)),
			t.hash && (t.hash = P(t.hash)),
			Z(t)
		);
	},
});
/** @line 3550 */
({
	method(url) {
		const parsed = parse_default(url, true);
		if (parsed.hostname) {
			if (!parsed.protocol || RECODE_HOSTNAME_FOR.indexOf(parsed.protocol) >= 0)
				try {
					parsed.hostname = punycode_es6_default.toUnicode(parsed.hostname);
				} catch (er) {}
		}
		return decode_default(format(parsed), decode_default.defaultChars + "%");
	},
});
/** @line 3550 */
({
	method(e) {
		let t = H(e, !0);
		if (t.hostname && (!t.protocol || kt.indexOf(t.protocol) >= 0))
			try {
				t.hostname = Ae.toUnicode(t.hostname);
			} catch {}
		return X(Z(t), X.defaultChars + "%");
	},
});
/** @line 3559 */
({
	method(...args) {
		_defineProperty(
			this,
			/**
			 * Instance of {@link ParserInline}. You may need it to add new rules when
			 * writing plugins. For simple rules control use {@link MarkdownIt.disable}
			 * and {@link MarkdownIt.enable}.
			 */
			"inline",
			new ParserInline(),
		);
		_defineProperty(
			this,
			/**
			 * Instance of {@link ParserBlock}. You may need it to add new rules when
			 * writing plugins. For simple rules control use {@link MarkdownIt.disable}
			 * and {@link MarkdownIt.enable}.
			 */
			"block",
			new ParserBlock(),
		);
		_defineProperty(
			this,
			/**
			 * Instance of {@link ParserCore} chain executor. You may need it to add new
			 * rules when writing plugins. For simple rules control use
			 * {@link MarkdownIt.disable} and {@link MarkdownIt.enable}.
			 */
			"core",
			new ParserCore(),
		);
		_defineProperty(
			this,
			/**
			 * Instance of {@link Renderer}. Use it to modify output look. Or to add rendering
			 * rules for new token types, generated by plugins.
			 *
			 * See {@link Renderer} docs and
			 * [source code](https://github.com/markdown-it/markdown-it/blob/master/src/renderer.ts).
			 *
			 * @example
			 * ```javascript
			 * import MarkdownIt from 'markdown-it'
			 * const md = new MarkdownIt()
			 *
			 * function myToken(tokens, idx, options, env, self) {
			 *   //...
			 *   return result;
			 * };
			 *
			 * md.renderer.rules['my_token'] = myToken
			 * ```
			 */
			"renderer",
			new Renderer(),
		);
		_defineProperty(
			this,
			/**
			 * [linkify-it](https://github.com/markdown-it/linkify-it) instance.
			 * Used by [linkify](https://github.com/markdown-it/markdown-it/blob/master/src/rules_core/linkify.ts)
			 * rule.
			 */
			"linkify",
			new LinkifyIt(),
		);
		_defineProperty(
			this,
			/**
			 * Assorted utility functions, useful to write plugins. See details
			 * [here](https://github.com/markdown-it/markdown-it/blob/master/src/common/utils.ts).
			 */
			"utils",
			utils_exports,
		);
		_defineProperty(
			this,
			/**
			 * Link components parser functions, useful to write plugins. See details
			 * [here](https://github.com/markdown-it/markdown-it/blob/master/src/helpers).
			 */
			"helpers",
			Object.assign({}, helpers_exports),
		);
		const [presetNameOrOptions, options] = args;
		if (typeof presetNameOrOptions === "string") {
			this.configure(presetNameOrOptions);
			if (options) this.set(options);
		} else {
			this.configure("default");
			this.set(presetNameOrOptions || {});
		}
	},
});
/** @line 3559 */
({
	method(...e) {
		(b(this, "inline", new Lt()),
			b(this, "block", new zt()),
			b(this, "core", new Et()),
			b(this, "renderer", new Dt()),
			b(this, "linkify", new et()),
			b(this, "utils", An),
			b(this, "helpers", Object.assign({}, On)));
		let [t, n] = e;
		typeof t == "string"
			? (this.configure(t), n && this.set(n))
			: (this.configure("default"), this.set(t || {}));
	},
});
/** @line 3682 */
({
	method(presets) {
		let p;
		if (typeof presets === "string") {
			const presetName = presets;
			p = config[presetName];
			if (!p) throw new Error(`Wrong 'markdown-it' preset "${presetName}", check name`);
		} else p = presets;
		if (!p) throw new Error("Wrong `markdown-it` preset, can't be empty");
		if (p.options) this.options = { ...p.options };
		const components = p.components;
		if (components) {
			var _components$inline;
			["core", "block", "inline"].forEach((name) => {
				var _components$name;
				const rules =
					(_components$name = components[name]) === null || _components$name === void 0
						? void 0
						: _components$name.rules;
				if (rules) this[name].ruler.enableOnly(rules);
			});
			const rules2 =
				(_components$inline = components.inline) === null || _components$inline === void 0
					? void 0
					: _components$inline.rules2;
			if (rules2) this.inline.ruler2.enableOnly(rules2);
		}
		return this;
	},
});
/** @line 3682 */
({
	method(e) {
		let t;
		if (typeof e == "string") {
			let i = e;
			if (((t = ni[i]), !t)) throw new Error(`Wrong 'markdown-it' preset "${i}", check name`);
		} else t = e;
		if (!t) throw new Error("Wrong `markdown-it` preset, can't be empty");
		t.options && (this.options = { ...t.options });
		let n = t.components;
		if (n) {
			var s;
			["core", "block", "inline"].forEach((r) => {
				var u;
				let o = (u = n[r]) === null || u === void 0 ? void 0 : u.rules;
				o && this[r].ruler.enableOnly(o);
			});
			let i = (s = n.inline) === null || s === void 0 ? void 0 : s.rules2;
			i && this.inline.ruler2.enableOnly(i);
		}
		return this;
	},
});
/** @line 3682 */
({
	method(e) {
		let t;
		if ("string" == typeof e) {
			if (!(t = ty[e])) throw Error(`Wrong 'markdown-it' preset "${e}", check name`);
		} else t = e;
		if (!t) throw Error("Wrong `markdown-it` preset, can't be empty");
		t.options && (this.options = { ...t.options });
		let r = t.components;
		if (r) {
			var n;
			["core", "block", "inline"].forEach((e) => {
				var t;
				let n = null == (t = r[e]) ? void 0 : t.rules;
				n && this[e].ruler.enableOnly(n);
			});
			let e = null == (n = r.inline) ? void 0 : n.rules2;
			e && this.inline.ruler2.enableOnly(e);
		}
		return this;
	},
});
/** @line 3698 */
(name) => {
	var _components$name;
	const rules =
		(_components$name = components[name]) === null || _components$name === void 0
			? void 0
			: _components$name.rules;
	if (rules) this[name].ruler.enableOnly(rules);
};
/** @line 3698 */
(r) => {
	var u;
	let o = (u = n[r]) === null || u === void 0 ? void 0 : u.rules;
	o && this[r].ruler.enableOnly(o);
};
/** @line 3698 */
(e) => {
	var t;
	let n = null == (t = r[e]) ? void 0 : t.rules;
	n && this[e].ruler.enableOnly(n);
};
/** @line 3722 */
({
	method(list2, ignoreInvalid = false) {
		let result = [];
		if (!Array.isArray(list2)) list2 = [list2];
		["core", "block", "inline"].forEach((chain) => {
			result = result.concat(this[chain].ruler.enable(list2, true));
		});
		result = result.concat(this.inline.ruler2.enable(list2, true));
		const missed = list2.filter((name) => result.indexOf(name) < 0);
		if (missed.length && !ignoreInvalid)
			throw new Error(`MarkdownIt. Failed to enable unknown rule(s): ${missed}`);
		return this;
	},
});
/** @line 3722 */
({
	method(e, t = !1) {
		let n = [];
		(Array.isArray(e) || (e = [e]),
			["core", "block", "inline"].forEach((i) => {
				n = n.concat(this[i].ruler.enable(e, !0));
			}),
			(n = n.concat(this.inline.ruler2.enable(e, !0))));
		let s = e.filter((i) => n.indexOf(i) < 0);
		if (s.length && !t) throw new Error(`MarkdownIt. Failed to enable unknown rule(s): ${s}`);
		return this;
	},
});
/** @line 3722 */
({
	method(e, t = !1) {
		let r = [];
		(Array.isArray(e) || (e = [e]),
			["core", "block", "inline"].forEach((t) => {
				r = r.concat(this[t].ruler.enable(e, !0));
			}),
			(r = r.concat(this.inline.ruler2.enable(e, !0))));
		let n = e.filter((e) => 0 > r.indexOf(e));
		if (n.length && !t) throw Error(`MarkdownIt. Failed to enable unknown rule(s): ${n}`);
		return this;
	},
});
/** @line 3740 */
({
	method(list2, ignoreInvalid = false) {
		let result = [];
		if (!Array.isArray(list2)) list2 = [list2];
		["core", "block", "inline"].forEach((chain) => {
			result = result.concat(this[chain].ruler.disable(list2, true));
		});
		result = result.concat(this.inline.ruler2.disable(list2, true));
		const missed = list2.filter((name) => result.indexOf(name) < 0);
		if (missed.length && !ignoreInvalid)
			throw new Error(`MarkdownIt. Failed to disable unknown rule(s): ${missed}`);
		return this;
	},
});
/** @line 3740 */
({
	method(e, t = !1) {
		let n = [];
		(Array.isArray(e) || (e = [e]),
			["core", "block", "inline"].forEach((i) => {
				n = n.concat(this[i].ruler.disable(e, !0));
			}),
			(n = n.concat(this.inline.ruler2.disable(e, !0))));
		let s = e.filter((i) => n.indexOf(i) < 0);
		if (s.length && !t) throw new Error(`MarkdownIt. Failed to disable unknown rule(s): ${s}`);
		return this;
	},
});
/** @line 3740 */
({
	method(e, t = !1) {
		let r = [];
		(Array.isArray(e) || (e = [e]),
			["core", "block", "inline"].forEach((t) => {
				r = r.concat(this[t].ruler.disable(e, !0));
			}),
			(r = r.concat(this.inline.ruler2.disable(e, !0))));
		let n = e.filter((e) => 0 > r.indexOf(e));
		if (n.length && !t) throw Error(`MarkdownIt. Failed to disable unknown rule(s): ${n}`);
		return this;
	},
});
/** @line 3785 */
({
	method(src, env) {
		if (typeof src !== "string") throw new Error("Input data should be a String");
		const state = new this.core.State(src, this, env);
		this.core.process(state);
		return state.tokens;
	},
});
/** @line 3785 */
({
	method(e, t) {
		if (typeof e != "string") throw new Error("Input data should be a String");
		let n = new this.core.State(e, this, t);
		return (this.core.process(n), n.tokens);
	},
});
/** @line 3785 */
({
	method(e, t) {
		if ("string" != typeof e) throw Error("Input data should be a String");
		let r = new this.core.State(e, this, t);
		return (this.core.process(r), r.tokens);
	},
});
/** @line 3806 */
({
	method(src, env) {
		const state = new this.core.State(src, this, env);
		state.inlineMode = true;
		this.core.process(state);
		return state.tokens;
	},
});
/** @line 3806 */
({
	method(e, t) {
		let n = new this.core.State(e, this, t);
		return ((n.inlineMode = !0), this.core.process(n), n.tokens);
	},
});
