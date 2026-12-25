// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package @vue/reactivity
 * @version 3.5.48
 * @source https://unpkg.com/@vue/reactivity@3.5.48/dist/reactivity.esm-bundler.js
 * @license MIT
 */
/** @line 1207 */
({
	method() {
		const { value, done } = innerIterator.next();
		return done
			? { value, done }
			: {
					value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
					done,
				};
	},
});
/**
 * @package @vue/runtime-core
 * @version 3.5.48
 * @source https://unpkg.com/@vue/runtime-core@3.5.48/dist/runtime-core.esm-bundler.js
 * @license MIT
 */
/** @line 7095 */
(p, d) => {
	let v;
	for (; p !== d;) ((v = g(p)), r(p), (p = v));
	r(d);
};
/** @line 1040 */
() => {
	let s = e;
	for (let r = 0; r < n.length && s; r++) s = s[n[r]];
	return s;
};
/**
 * @package @vue/shared
 * @version 3.5.48
 * @source https://unpkg.com/@vue/shared@3.5.48/dist/shared.esm-bundler.js
 * @license MIT
 */
/** @line 276 */
(item) => {
	if (item) {
		const tmp = item.split(propertyDelimiterRE);
		tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
	}
};
/**
 * @package @vue/runtime-core
 * @version 3.5.48
 * @source https://unpkg.com/@vue/runtime-core@3.5.48/dist/runtime-core.esm-bundler.js
 * @license MIT
 */
/** @line 5894 */
({ el: p, anchor: d }, v, x) => {
	let T;
	for (; p && p !== d;) ((T = g(p)), s(p, v, x), (p = T));
	s(d, v, x);
};
/**
 * @package @vue/reactivity
 * @version 3.5.48
 * @source https://unpkg.com/@vue/reactivity@3.5.48/dist/reactivity.esm-bundler.js
 * @license MIT
 */
/** @line 1617 */
(e, t, n, s) => {
	let r = e[t];
	return ue(r) && !ue(n) ? ((r.value = n), !0) : Reflect.set(e, t, n, s);
};
