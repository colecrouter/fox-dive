// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/effects.js
 * @license MIT
 */
/** @line 79 */
(function ia(e, t) {
	var r = t.last;
	r === null ? (t.last = t.first = e) : ((r.next = e), (e.prev = r), (t.last = e));
});
/**
 * @package svelte
 * @version 5.61.1
 * @source https://unpkg.com/svelte@5.61.1/src/internal/client/reactivity/batch.js
 * @license MIT
 */
/** @line 105 */
(function push_teardown_context(values) {
	var context = (teardown_context = {
		reverted_values: new Map(teardown_context?.reverted_values),
		derived_cache: /* @__PURE__ */ new Map(),
		parent: teardown_context,
	});
	for (const [source2, value] of values ?? []) context.reverted_values.set(source2, value);
	return context;
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/custom-element.js
 * @license MIT
 */
/** @line 64 */
({
	method(e, t, r) {
		if (((this.$$l[e] = this.$$l[e] || []), this.$$l[e].push(t), this.$$c)) {
			let n = this.$$c.$on(e, t);
			this.$$l_u.set(t, n);
		}
		super.addEventListener(e, t, r);
	},
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/effects.js
 * @license MIT
 */
/** @line 302 */
(n) => {
	r.outro
		? nr(t, () => {
				(Q(t), n(void 0));
			})
		: (Q(t), n(void 0));
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/deriveds.js
 * @license MIT
 */
/** @line 425 */
(function Ls(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var r = 0; r < t.length; r += 1) Q(t[r]);
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/store/utils.js
 * @license MIT
 */
/** @line 12 */
(function Ki(e, t, r) {
	if (e == null) return (t(void 0), r && r(void 0), qe);
	let n = L(() => e.subscribe(t, r));
	return n.unsubscribe ? () => n.unsubscribe() : n;
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/custom-element.js
 * @license MIT
 */
/** @line 201 */
({
	method() {
		((this.$$cn = !1),
			Promise.resolve().then(() => {
				!this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), (this.$$c = void 0));
			}));
	},
});
/**
 * @package svelte
 * @version 5.61.1
 * @source https://unpkg.com/svelte@5.61.1/src/internal/client/reactivity/batch.js
 * @license MIT
 */
/** @line 2193 */
(function Vn(e) {
	var t = I,
		r = et,
		n = K;
	I = et = K = null;
	try {
		return e();
	} finally {
		((I = t), (et = r), (K = n));
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/equality.js
 * @license MIT
 */
/** @line 13 */
(function Mn(e, t) {
	return e != e
		? t == t
		: e !== t || (e !== null && typeof e == "object") || typeof e == "function";
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/effects.js
 * @license MIT
 */
/** @line 301 */
(r = {}) =>
	new Promise((n) => {
		r.outro
			? nr(t, () => {
					(Q(t), n(void 0));
				})
			: (Q(t), n(void 0));
	});
/** @line 634 */
(function gr(e) {
	var t = e.parent,
		r = e.prev,
		n = e.next;
	(r !== null && (r.next = n),
		n !== null && (n.prev = r),
		t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r)));
});
