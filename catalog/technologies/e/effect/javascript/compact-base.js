// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/Hash.js
 * @license MIT
 */
/** @line 332 */
(e) => {
	let t = 5381,
		n = e.length;
	for (; n;) t = (t * 33) ^ e.charCodeAt(--n);
	return wr(t);
};
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/Formatter.js
 * @license MIT
 */
/** @line 86 */
(v, body) => {
	const ctor = v?.constructor;
	return ctor && ctor !== Object.prototype.constructor && ctor.name
		? `${ctor.name}(${body})`
		: body;
};
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/Utils.js
 * @license MIT
 */
/** @line 52 */
({
	method(t) {
		return this.done
			? ((this.value = t), this)
			: ((this.done = !0), { value: this.value, done: !1 });
	},
});
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/internal/core.js
 * @license MIT
 */
/** @line 225 */
(e, t) => {
	let n = e.reasons.slice();
	for (let r of t.reasons)
		El(r) &&
			!n.some((o) => El(o) && o.fiberId === r.fiberId && o.annotations === r.annotations) &&
			n.push(r);
	return n.length === e.reasons.length ? e : new ou(n);
};
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/Chunk.js
 * @license MIT
 */
/** @line 356 */
(e) => {
	switch (e.backing._tag) {
		case "IEmpty":
		case "ISingleton":
			return e;
		case "IArray":
			return to({ _tag: "IArray", array: jA(e.backing.array) });
		case "IConcat":
			return to({ _tag: "IConcat", left: V$(e.backing.right), right: V$(e.backing.left) });
		case "ISlice":
			return rn(jA(Ft(e)));
	}
};
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/Hash.js
 * @license MIT
 */
/** @line 457 */
(e) => {
	let t = 6151;
	for (let n = 0; n < e.length; n++) t = Li(t, de(e[n]));
	return wr(t);
};
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/Array.js
 * @license MIT
 */
/** @line 1927 */
(e, t, n) => {
	let r = Ie(e),
		o = Ie(t);
	if (ht(r) && ht(o)) {
		let s = [n(Ol(r), Ol(o))],
			i = Math.min(r.length, o.length);
		for (let a = 1; a < i; a++) s[a] = n(r[a], o[a]);
		return s;
	}
	return [];
};
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/internal/trie.js
 * @license MIT
 */
/** @line 32 */
(itemSelf, i) => {
	const itemThat = entries10[i];
	return equals(itemSelf[0], itemThat[0]) && equals(itemSelf[1], itemThat[1]);
};
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/internal/equal.js
 * @license MIT
 */
/** @line 6 */
(e) => {
	let t = Object.getOwnPropertyNames(e),
		n = Object.getOwnPropertySymbols(e);
	return n.length > 0 ? [...t, ...n] : t;
};
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/Array.js
 * @license MIT
 */
/** @line 3007 */
(e, t) => {
	if (h8(e)) return [];
	let n = [];
	for (let r = 0; r < e.length; r++) {
		let o = t(e[r], r);
		for (let s = 0; s < o.length; s++) n.push(o[s]);
	}
	return n;
};
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/internal/effect.js
 * @license MIT
 */
/** @line 305 */
(e, t) => {
	let n = e.stack.split(`
`),
		r = `${t}[cause]: ${n[0]}`;
	for (let o = 1, s = n.length; o < s; o++)
		r += `
${t}${n[o]}`;
	return (
		e.cause &&
			(r += ` {
${b9(e.cause, `${t}  `)}
${t}}`),
		r
	);
};
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/Chunk.js
 * @license MIT
 */
/** @line 92 */
({
	method() {
		switch (this.backing._tag) {
			case "IArray":
				return this.backing.array[Symbol.iterator]();
			case "IEmpty":
				return dee[Symbol.iterator]();
			default:
				return Ft(this)[Symbol.iterator]();
		}
	},
});
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/Equal.js
 * @license MIT
 */
/** @line 155 */
(function Rxe(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (!Qm(e[n], t[n])) return !1;
	return !0;
});
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/Pipeable.js
 * @license MIT
 */
/** @line 53 */
(self, args2) => {
	let ret = self;
	for (let i = 0; i < args2.length; i++) ret = args2[i](ret);
	return ret;
};
/**
 * @package effect
 * @version 4.2.1
 * @source https://unpkg.com/effect@4.2.1/dist/Chunk.js
 * @license MIT
 */
/** @line 27 */
(function fee(e, t, n, r, o) {
	for (let s = t; s < Math.min(e.length, t + o); s++) n[r + s - t] = e[s];
	return n;
});
