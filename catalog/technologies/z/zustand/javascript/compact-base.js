// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package zustand
 * @version 5.1.0
 * @source https://unpkg.com/zustand@5.1.0/esm/vanilla.mjs
 * @license MIT
 */
/** @line 4 */
(l, j) => {
	let E = typeof l == "function" ? l(e) : l;
	if (!Object.is(E, e)) {
		let W = e;
		((e = (j ?? (typeof E != "object" || E === null)) ? E : Object.assign({}, e, E)),
			n.forEach((Q) => Q(e, W)));
	}
};
/** @line 1 */
(t) => {
	let e,
		n = new Set(),
		r = (l, j) => {
			let E = typeof l == "function" ? l(e) : l;
			if (!Object.is(E, e)) {
				let W = e;
				((e = (j ?? (typeof E != "object" || E === null)) ? E : Object.assign({}, e, E)),
					n.forEach((Q) => Q(e, W)));
			}
		},
		u = () => e,
		p = {
			setState: r,
			getState: u,
			getInitialState: () => c,
			subscribe: (l) => (n.add(l), () => n.delete(l)),
		},
		c = (e = t(r, u, p));
	return p;
};
