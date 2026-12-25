// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package jquery
 * @version 4.1.0
 * @source https://unpkg.com/jquery@4.1.0/dist-module/jquery.module.js
 * @license MIT
 */
/** @line 8912 */
(function () {
	var t = i(this),
		n = t.contents();
	n.length ? n.wrapAll(e) : t.append(e);
});
/**
 * @package jquery
 * @version 3.7.1
 * @source https://unpkg.com/jquery@3.7.1/dist/jquery.js
 * @license MIT
 */
/** @line 6212 */
(function (e, t) {
	i.fn[e] = function (n) {
		for (var r, o = [], u = i(n), a = u.length - 1, c = 0; c <= a; c++)
			((r = c === a ? this : this.clone(!0)), i(u[c])[t](r), Ze.apply(o, r.get()));
		return this.pushStack(o);
	};
});
/**
 * @package jquery
 * @version 4.1.0
 * @source https://unpkg.com/jquery@4.1.0/dist-module/jquery.module.js
 * @license MIT
 */
/** @line 7781 */
(function (e, t, n) {
	var r = i.extend(new i.Event(), n, { type: e, isSimulated: !0 });
	i.event.trigger(r, null, t);
});
/** @line 2048 */
(function (t, n, r) {
	for (var o = e.length; o--;) if (!e[o](t, n, r)) return !1;
	return !0;
});
/**
 * @package jquery
 * @version 3.7.1
 * @source https://unpkg.com/jquery@3.7.1/dist/jquery.js
 * @license MIT
 */
/** @line 5880 */
(function (R) {
	var H = e.eq(R);
	(N && (t[0] = x.call(this, R, H.html())), Pe(H, t, n, r));
});
/**
 * @package jquery
 * @version 4.1.0
 * @source https://unpkg.com/jquery@4.1.0/dist-module/jquery.module.js
 * @license MIT
 */
/** @line 3071 */
(function (p, d) {
	for (var l; (l = i.inArray(d, f, l)) > -1;) (f.splice(l, 1), l <= a && a--);
});
