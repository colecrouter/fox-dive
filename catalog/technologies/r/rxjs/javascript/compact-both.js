// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/observable/innerFrom.js
 * @license Apache-2.0
 */
/** @line 56 */
(function Qn(r) {
	return new w(function (t) {
		r.then(
			function (e) {
				t.closed || (t.next(e), t.complete());
			},
			function (e) {
				return t.error(e);
			},
		).then(null, Kr);
	});
});
/** @line 48 */
(function Kn(r) {
	return new w(function (t) {
		for (var e = 0; e < r.length && !t.closed; e++) t.next(r[e]);
		t.complete();
	});
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/operators/scanInternals.js
 * @license Apache-2.0
 */
/** @line 2 */
(function wt(r, t, e, o, n) {
	return function (i, u) {
		var f = e,
			a = t,
			c = 0;
		i.subscribe(
			p(
				u,
				function (l) {
					var s = c++;
					((a = f ? r(a, l, s) : ((f = !0), l)), o && u.next(a));
				},
				n &&
					function () {
						(f && u.next(a), u.complete());
					},
			),
		);
	};
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/scheduled/scheduleArray.js
 * @license Apache-2.0
 */
/** @line 5 */
(function () {
	o === r.length ? e.complete() : (e.next(r[o++]), e.closed || this.schedule());
});
/** @line 3 */
(function (e) {
	var o = 0;
	return t.schedule(function () {
		o === r.length ? e.complete() : (e.next(r[o++]), e.closed || this.schedule());
	});
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/scheduled/scheduleAsyncIterable.js
 * @license Apache-2.0
 */
/** @line 8 */
(function () {
	var o = r[Symbol.asyncIterator]();
	R(
		e,
		t,
		function () {
			o.next().then(function (n) {
				n.done ? e.complete() : e.next(n.value);
			});
		},
		0,
		!0,
	);
});
/** @line 7 */
(function (e) {
	R(e, t, function () {
		var o = r[Symbol.asyncIterator]();
		R(
			e,
			t,
			function () {
				o.next().then(function (n) {
					n.done ? e.complete() : e.next(n.value);
				});
			},
			0,
			!0,
		);
	});
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/observable/innerFrom.js
 * @license Apache-2.0
 */
/** @line 49 */
(function (t) {
	for (var e = 0; e < r.length && !t.closed; e++) t.next(r[e]);
	t.complete();
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/operators/scanInternals.js
 * @license Apache-2.0
 */
/** @line 7 */
(function (l) {
	var s = c++;
	((a = f ? r(a, l, s) : ((f = !0), l)), o && u.next(a));
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/observable/innerFrom.js
 * @license Apache-2.0
 */
/** @line 57 */
(function (t) {
	r.then(
		function (e) {
			t.closed || (t.next(e), t.complete());
		},
		function (e) {
			return t.error(e);
		},
	).then(null, Kr);
});
