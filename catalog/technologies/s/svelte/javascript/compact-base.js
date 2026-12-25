// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package svelte
 * @version 5.61.1
 * @source https://unpkg.com/svelte@5.61.1/src/internal/client/dom/blocks/each.js
 * @license MIT
 */
/** @line 907 */
(function Wd(e, t) {
	let r = new Map(),
		n = e.length;
	for (let o = 0; o < n; o++) {
		let i = t(e[o], o);
		if (r.has(i)) {
			let s = String(r.get(i)),
				a = String(o),
				f = String(i);
			(f.startsWith("[object ") && (f = null), Qi(s, a, f));
		}
		r.set(i, o);
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/async.js
 * @license MIT
 */
/** @line 45 */
(d, i) => {
	d.label = sync2[i]
		.toString()
		.replace("() => ", "")
		.replaceAll("$.eager(() => ", "$state.eager(")
		.replace(/\$\.get\((.+?)\)/g, (_, id) => id);
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/custom-element.js
 * @license MIT
 */
/** @line 234 */
(function Oo(e, t, r, n) {
	let o = r[e]?.type;
	if (((t = o === "Boolean" && typeof t != "boolean" ? t != null : t), !n || !r[e])) return t;
	if (n === "toAttribute")
		switch (o) {
			case "Object":
			case "Array":
				return t == null ? null : JSON.stringify(t);
			case "Boolean":
				return t ? "" : null;
			case "Number":
				return t ?? null;
			default:
				return t;
		}
	else
		switch (o) {
			case "Object":
			case "Array":
				return t && JSON.parse(t);
			case "Boolean":
				return t;
			case "Number":
				return t != null ? +t : t;
			default:
				return t;
		}
});
