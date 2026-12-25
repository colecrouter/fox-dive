// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package solid-js
 * @version 1.9.9
 * @source https://unpkg.com/solid-js@1.9.9/dist/solid.js
 * @license MIT
 */
/** @line 857 */
(function jt(e) {
	for (let t = 0; t < e.length; t++) {
		let r = e[t],
			n = o.queue;
		n.has(r) ||
			(n.add(r),
			Y(() => {
				(n.delete(r),
					M(() => {
						((o.running = !0), te(r));
					}, !1),
					o && (o.running = !1));
			}));
	}
});
/** @line 673 */
(function H(e) {
	if (!e.fn) return;
	z(e);
	let t = fe;
	(Ue(e, o && o.running && o.sources.has(e) ? e.tValue : e.value, t),
		o &&
			!o.running &&
			o.sources.has(e) &&
			queueMicrotask(() => {
				M(() => {
					(o && (o.running = !0), (p = d = e), Ue(e, e.tValue, t), (p = d = null));
				}, !1);
			}));
});
/** @line 969 */
(function runErrors(err, fns, owner) {
	try {
		for (const f of fns) f(err);
	} catch (e) {
		handleError(e, (owner && owner.owner) || null);
	}
});
/** @line 679 */
() => {
	M(() => {
		(o && (o.running = !0), (p = d = e), Ue(e, e.tValue, t), (p = d = null));
	}, !1);
};
/** @line 793 */
(function M(e, t) {
	if (v) return e();
	let r = !1;
	(t || (v = []), P ? (r = !0) : (P = []), fe++);
	try {
		let n = e();
		return (Vt(r), n);
	} catch (n) {
		(r || (P = null), (v = null), ne(n));
	}
});
/** @line 827 */
() => {
	for (let i of s) z(i);
	for (let i of n) {
		if (((i.value = i.tValue), i.owned))
			for (let u = 0, l = i.owned.length; u < l; u++) z(i.owned[u]);
		(i.tOwned && (i.owned = i.tOwned), delete i.tValue, delete i.tOwned, (i.tState = 0));
	}
	qe(!1);
};
/** @line 680 */
() => {
	(o && (o.running = !0), (p = d = e), Ue(e, e.tValue, t), (p = d = null));
};
/** @line 954 */
(function et(e, t) {
	if ((t || ((e.tState = 0), o.disposed.add(e)), e.owned))
		for (let r = 0; r < e.owned.length; r++) et(e.owned[r]);
});
