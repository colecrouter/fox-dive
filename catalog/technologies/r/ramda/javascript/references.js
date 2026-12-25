// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/addIndex.js
 * @license MIT
 */
/** @line 29 */
(function addIndex2(fn) {
	return curryN_default(fn.length, function () {
		var idx = 0;
		var origFn = arguments[0];
		var list = arguments[arguments.length - 1];
		var args = Array.prototype.slice.call(arguments, 0);
		args[0] = function () {
			var result = origFn.apply(this, _concat(arguments, [idx, list]));
			idx += 1;
			return result;
		};
		return fn.apply(this, args);
	});
});
/** @line 29 */
(function (r) {
	return d(r.length, function () {
		var t = 0,
			o = arguments[0],
			n = arguments[arguments.length - 1],
			a = Array.prototype.slice.call(arguments, 0);
		return (
			(a[0] = function () {
				var i = o.apply(this, _(arguments, [t, n]));
				return ((t += 1), i);
			}),
			r.apply(this, a)
		);
	});
});
/** @line 30 */
(function () {
	var idx = 0;
	var origFn = arguments[0];
	var list = arguments[arguments.length - 1];
	var args = Array.prototype.slice.call(arguments, 0);
	args[0] = function () {
		var result = origFn.apply(this, _concat(arguments, [idx, list]));
		idx += 1;
		return result;
	};
	return fn.apply(this, args);
});
/** @line 30 */
(function () {
	var t = 0,
		o = arguments[0],
		n = arguments[arguments.length - 1],
		a = Array.prototype.slice.call(arguments, 0);
	return (
		(a[0] = function () {
			var i = o.apply(this, _(arguments, [t, n]));
			return ((t += 1), i);
		}),
		r.apply(this, a)
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/addIndexRight.js
 * @license MIT
 */
/** @line 27 */
(function addIndex3(fn) {
	return curryN_default(fn.length, function () {
		var origFn = arguments[0];
		var list = arguments[arguments.length - 1];
		var idx = list.length - 1;
		var args = Array.prototype.slice.call(arguments, 0);
		args[0] = function () {
			var result = origFn.apply(this, _concat(arguments, [idx, list]));
			idx -= 1;
			return result;
		};
		return fn.apply(this, args);
	});
});
/** @line 27 */
(function (r) {
	return d(r.length, function () {
		var t = arguments[0],
			o = arguments[arguments.length - 1],
			n = o.length - 1,
			a = Array.prototype.slice.call(arguments, 0);
		return (
			(a[0] = function () {
				var i = t.apply(this, _(arguments, [n, o]));
				return ((n -= 1), i);
			}),
			r.apply(this, a)
		);
	});
});
/** @line 28 */
(function () {
	var origFn = arguments[0];
	var list = arguments[arguments.length - 1];
	var idx = list.length - 1;
	var args = Array.prototype.slice.call(arguments, 0);
	args[0] = function () {
		var result = origFn.apply(this, _concat(arguments, [idx, list]));
		idx -= 1;
		return result;
	};
	return fn.apply(this, args);
});
/** @line 28 */
(function () {
	var t = arguments[0],
		o = arguments[arguments.length - 1],
		n = o.length - 1,
		a = Array.prototype.slice.call(arguments, 0);
	return (
		(a[0] = function () {
			var i = t.apply(this, _(arguments, [n, o]));
			return ((n -= 1), i);
		}),
		r.apply(this, a)
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/adjust.js
 * @license MIT
 */
/** @line 35 */
(function adjust2(idx, fn, list) {
	var len = list.length;
	if (idx >= len || idx < -len) {
		return list;
	}
	var _idx = (len + idx) % len;
	var _list = _concat(list);
	_list[_idx] = fn(list[_idx]);
	return _list;
});
/** @line 35 */
(function (r, t, o) {
	var n = o.length;
	if (r >= n || r < -n) return o;
	var a = (n + r) % n,
		i = _(o);
	return ((i[a] = t(o[a])), i);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/all.js
 * @license MIT
 */
/** @line 29 */
(function all2(fn, list) {
	var idx = 0;
	while (idx < list.length) {
		if (!fn(list[idx])) {
			return false;
		}
		idx += 1;
	}
	return true;
});
/** @line 29 */
(function (r, t) {
	for (var o = 0; o < t.length;) {
		if (!r(t[o])) return !1;
		o += 1;
	}
	return !0;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/allPass.js
 * @license MIT
 */
/** @line 32 */
(function allPass2(preds) {
	return curryN_default(
		reduce_default(max_default, 0, pluck_default("length", preds)),
		function () {
			var idx = 0;
			var len = preds.length;
			while (idx < len) {
				if (!preds[idx].apply(this, arguments)) {
					return false;
				}
				idx += 1;
			}
			return true;
		},
	);
});
/** @line 32 */
(function (r) {
	return d(N(P, 0, K("length", r)), function () {
		for (var t = 0, o = r.length; t < o;) {
			if (!r[t].apply(this, arguments)) return !1;
			t += 1;
		}
		return !0;
	});
});
/** @line 33 */
(function () {
	var idx = 0;
	var len = preds.length;
	while (idx < len) {
		if (!preds[idx].apply(this, arguments)) {
			return false;
		}
		idx += 1;
	}
	return true;
});
/** @line 33 */
(function () {
	for (var t = 0, o = r.length; t < o;) {
		if (!r[t].apply(this, arguments)) return !1;
		t += 1;
	}
	return !0;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/any.js
 * @license MIT
 */
/** @line 30 */
(function any2(fn, list) {
	var idx = 0;
	while (idx < list.length) {
		if (fn(list[idx])) {
			return true;
		}
		idx += 1;
	}
	return false;
});
/** @line 30 */
(function (r, t) {
	for (var o = 0; o < t.length;) {
		if (r(t[o])) return !0;
		o += 1;
	}
	return !1;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/anyPass.js
 * @license MIT
 */
/** @line 33 */
(function anyPass2(preds) {
	return curryN_default(
		reduce_default(max_default, 0, pluck_default("length", preds)),
		function () {
			var idx = 0;
			var len = preds.length;
			while (idx < len) {
				if (preds[idx].apply(this, arguments)) {
					return true;
				}
				idx += 1;
			}
			return false;
		},
	);
});
/** @line 33 */
(function (r) {
	return d(N(P, 0, K("length", r)), function () {
		for (var t = 0, o = r.length; t < o;) {
			if (r[t].apply(this, arguments)) return !0;
			t += 1;
		}
		return !1;
	});
});
/** @line 34 */
(function () {
	var idx = 0;
	var len = preds.length;
	while (idx < len) {
		if (preds[idx].apply(this, arguments)) {
			return true;
		}
		idx += 1;
	}
	return false;
});
/** @line 34 */
(function () {
	for (var t = 0, o = r.length; t < o;) {
		if (r[t].apply(this, arguments)) return !0;
		t += 1;
	}
	return !1;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/ap.js
 * @license MIT
 */
/** @line 32 */
(function ap2(applyF, applyX) {
	return typeof applyX["fantasy-land/ap"] === "function"
		? applyX["fantasy-land/ap"](applyF)
		: typeof applyF.ap === "function"
			? applyF.ap(applyX)
			: typeof applyF === "function"
				? function (x) {
						return applyF(x)(applyX(x));
					}
				: reduce_default2(
						function (acc, f) {
							return _concat(acc, map_default(f, applyX));
						},
						[],
						applyF,
					);
});
/** @line 32 */
(function (r, t) {
	return typeof t["fantasy-land/ap"] == "function"
		? t["fantasy-land/ap"](r)
		: typeof r.ap == "function"
			? r.ap(t)
			: typeof r == "function"
				? function (o) {
						return r(o)(t(o));
					}
				: V(
						function (o, n) {
							return _(o, O(n, t));
						},
						[],
						r,
					);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/applySpec.js
 * @license MIT
 */
/** @line 13 */
(function mapValues(fn, obj) {
	return isArray_default(obj)
		? obj.map(fn)
		: keys_default(obj).reduce(function (acc, key) {
				acc[key] = fn(obj[key]);
				return acc;
			}, {});
});
/** @line 13 */
(function He(e, r) {
	return y(r)
		? r.map(e)
		: w(r).reduce(function (t, o) {
				return ((t[o] = e(r[o])), t);
			}, {});
});
/** @line 45 */
(function applySpec2(spec) {
	spec = mapValues(function (v) {
		return typeof v == "function" ? v : applySpec2(v);
	}, spec);
	return curryN_default(
		reduce_default(max_default, 0, pluck_default("length", values_default(spec))),
		function () {
			var args = arguments;
			return mapValues(function (f) {
				return apply_default(f, args);
			}, spec);
		},
	);
});
/** @line 45 */
(function e(r) {
	return (
		(r = He(function (t) {
			return typeof t == "function" ? t : e(t);
		}, r)),
		d(N(P, 0, K("length", ut(r))), function () {
			var t = arguments;
			return He(function (o) {
				return at(o, t);
			}, r);
		})
	);
});
/** @line 45 */
(function t(n) {
	return y(
		tx(
			tr,
			0,
			ts(
				"length",
				tq(
					(n = tU(function (n) {
						return "function" == typeof n ? n : t(n);
					}, n)),
				),
			),
		),
		function () {
			var t = arguments;
			return tU(function (n) {
				return tF(n, t);
			}, n);
		},
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/assocPath.js
 * @license MIT
 */
/** @line 33 */
(function assocPath2(path2, val, obj) {
	if (path2.length === 0) {
		return val;
	}
	var idx = path2[0];
	if (path2.length > 1) {
		var nextObj = prop_default(idx, obj);
		if (isNil_default(nextObj) || typeof nextObj !== "object") {
			nextObj = isInteger_default(path2[1]) ? [] : {};
		}
		val = assocPath2(Array.prototype.slice.call(path2, 1), val, nextObj);
	}
	return _assoc(idx, val, obj);
});
/** @line 33 */
(function e(r, t, o) {
	if (r.length === 0) return t;
	var n = r[0];
	if (r.length > 1) {
		var a = et(n, o);
		((C(a) || typeof a != "object") && (a = I(r[1]) ? [] : {}),
			(t = e(Array.prototype.slice.call(r, 1), t, a)));
	}
	return hr(n, t, o);
});
/** @line 33 */
(function t(n, r, e) {
	if (0 === n.length) return r;
	var u = n[0];
	if (n.length > 1) {
		var i = ta(u, e);
		((tD(i) || "object" != typeof i) && (i = to(n[1]) ? [] : {}),
			(r = t(Array.prototype.slice.call(n, 1), r, i)));
	}
	return tR(u, r, e);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/both.js
 * @license MIT
 */
/** @line 37 */
(function both2(f, g) {
	return _isFunction(f)
		? function _both() {
				return f.apply(this, arguments) && g.apply(this, arguments);
			}
		: lift_default(and_default)(f, g);
});
/** @line 37 */
(function (r, t) {
	return X(r)
		? function () {
				return r.apply(this, arguments) && t.apply(this, arguments);
			}
		: or(nt)(r, t);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/collectBy.js
 * @license MIT
 */
/** @line 35 */
(function collectBy2(fn, list) {
	var group = reduce_default2(
		function (o3, x) {
			var tag2 = fn(x);
			if (o3[tag2] === void 0) {
				o3[tag2] = [];
			}
			o3[tag2].push(x);
			return o3;
		},
		{},
		list,
	);
	var newList = [];
	for (var tag in group) {
		newList.push(group[tag]);
	}
	return newList;
});
/** @line 35 */
(function (r, t) {
	var o = V(
			function (i, m) {
				var c = r(m);
				return (i[c] === void 0 && (i[c] = []), i[c].push(m), i);
			},
			{},
			t,
		),
		n = [];
	for (var a in o) n.push(o[a]);
	return n;
});
/** @line 36 */
(function (o3, x) {
	var tag2 = fn(x);
	if (o3[tag2] === void 0) {
		o3[tag2] = [];
	}
	o3[tag2].push(x);
	return o3;
});
/** @line 36 */
(function (i, m) {
	var c = r(m);
	return (i[c] === void 0 && (i[c] = []), i[c].push(m), i);
});
/** @line 36 */
(function (n, r) {
	var e = t(r);
	return (void 0 === n[e] && (n[e] = []), n[e].push(r), n);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/concat.js
 * @license MIT
 */
/** @line 35 */
(function concat2(a, b) {
	if (isArray_default(a)) {
		if (isArray_default(b)) {
			return a.concat(b);
		}
		throw new TypeError(toString_default(b) + " is not an array");
	}
	if (_isString(a)) {
		if (_isString(b)) {
			return a + b;
		}
		throw new TypeError(toString_default(b) + " is not a string");
	}
	if (a != null && _isFunction(a["fantasy-land/concat"])) {
		return a["fantasy-land/concat"](b);
	}
	if (a != null && _isFunction(a.concat)) {
		return a.concat(b);
	}
	throw new TypeError(
		toString_default(a) + ' does not have a method named "concat" or "fantasy-land/concat"',
	);
});
/** @line 35 */
(function (r, t) {
	if (y(r)) {
		if (y(t)) return r.concat(t);
		throw new TypeError(B(t) + " is not an array");
	}
	if (T(r)) {
		if (T(t)) return r + t;
		throw new TypeError(B(t) + " is not a string");
	}
	if (r != null && X(r["fantasy-land/concat"])) return r["fantasy-land/concat"](t);
	if (r != null && X(r.concat)) return r.concat(t);
	throw new TypeError(B(r) + ' does not have a method named "concat" or "fantasy-land/concat"');
});
/** @line 35 */
(function (t, n) {
	if (b(t)) {
		if (b(n)) return t.concat(n);
		throw TypeError(tn(n) + " is not an array");
	}
	if (tl(t)) {
		if (tl(n)) return t + n;
		throw TypeError(tn(n) + " is not a string");
	}
	if (null != t && tG(t["fantasy-land/concat"])) return t["fantasy-land/concat"](n);
	if (null != t && tG(t.concat)) return t.concat(n);
	throw TypeError(tn(t) + ' does not have a method named "concat" or "fantasy-land/concat"');
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/cond.js
 * @license MIT
 */
/** @line 38 */
(function cond2(pairs) {
	var arity = reduce_default(
		max_default,
		0,
		map_default(function (pair3) {
			return pair3[0].length;
		}, pairs),
	);
	return _arity(arity, function () {
		var idx = 0;
		while (idx < pairs.length) {
			if (pairs[idx][0].apply(this, arguments)) {
				return pairs[idx][1].apply(this, arguments);
			}
			idx += 1;
		}
	});
});
/** @line 38 */
(function (r) {
	var t = N(
		P,
		0,
		O(function (o) {
			return o[0].length;
		}, r),
	);
	return W(t, function () {
		for (var o = 0; o < r.length;) {
			if (r[o][0].apply(this, arguments)) return r[o][1].apply(this, arguments);
			o += 1;
		}
	});
});
/** @line 38 */
(function (t) {
	return p(
		tx(
			tr,
			0,
			ti(function (t) {
				return t[0].length;
			}, t),
		),
		function () {
			for (var n = 0; n < t.length;) {
				if (t[n][0].apply(this, arguments)) return t[n][1].apply(this, arguments);
				n += 1;
			}
		},
	);
});
/** @line 42 */
(function () {
	var idx = 0;
	while (idx < pairs.length) {
		if (pairs[idx][0].apply(this, arguments)) {
			return pairs[idx][1].apply(this, arguments);
		}
		idx += 1;
	}
});
/** @line 42 */
(function () {
	for (var o = 0; o < r.length;) {
		if (r[o][0].apply(this, arguments)) return r[o][1].apply(this, arguments);
		o += 1;
	}
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/constructN.js
 * @license MIT
 */
/** @line 40 */
(function constructN2(n, Fn) {
	if (n > 10) {
		throw new Error("Constructor with greater than ten arguments");
	}
	if (n === 0) {
		return function () {
			return new Fn();
		};
	}
	return curry_default(
		nAry_default(n, function ($0, $1, $2, $3, $4, $5, $6, $7, $8, $9) {
			switch (n) {
				case 1:
					return new Fn($0);
				case 2:
					return new Fn($0, $1);
				case 3:
					return new Fn($0, $1, $2);
				case 4:
					return new Fn($0, $1, $2, $3);
				case 5:
					return new Fn($0, $1, $2, $3, $4);
				case 6:
					return new Fn($0, $1, $2, $3, $4, $5);
				case 7:
					return new Fn($0, $1, $2, $3, $4, $5, $6);
				case 8:
					return new Fn($0, $1, $2, $3, $4, $5, $6, $7);
				case 9:
					return new Fn($0, $1, $2, $3, $4, $5, $6, $7, $8);
				case 10:
					return new Fn($0, $1, $2, $3, $4, $5, $6, $7, $8, $9);
			}
		}),
	);
});
/** @line 40 */
(function (r, t) {
	if (r > 10) throw new Error("Constructor with greater than ten arguments");
	return r === 0
		? function () {
				return new t();
			}
		: J(
				er(r, function (o, n, a, i, m, c, x, D, mr, Yt) {
					switch (r) {
						case 1:
							return new t(o);
						case 2:
							return new t(o, n);
						case 3:
							return new t(o, n, a);
						case 4:
							return new t(o, n, a, i);
						case 5:
							return new t(o, n, a, i, m);
						case 6:
							return new t(o, n, a, i, m, c);
						case 7:
							return new t(o, n, a, i, m, c, x);
						case 8:
							return new t(o, n, a, i, m, c, x, D);
						case 9:
							return new t(o, n, a, i, m, c, x, D, mr);
						case 10:
							return new t(o, n, a, i, m, c, x, D, mr, Yt);
					}
				}),
			);
});
/** @line 40 */
(function (t, n) {
	if (t > 10) throw Error("Constructor with greater than ten arguments");
	return 0 === t
		? function () {
				return new n();
			}
		: tT(
				tV(t, function (r, e, u, i, o, c, a, f, s, l) {
					switch (t) {
						case 1:
							return new n(r);
						case 2:
							return new n(r, e);
						case 3:
							return new n(r, e, u);
						case 4:
							return new n(r, e, u, i);
						case 5:
							return new n(r, e, u, i, o);
						case 6:
							return new n(r, e, u, i, o, c);
						case 7:
							return new n(r, e, u, i, o, c, a);
						case 8:
							return new n(r, e, u, i, o, c, a, f);
						case 9:
							return new n(r, e, u, i, o, c, a, f, s);
						case 10:
							return new n(r, e, u, i, o, c, a, f, s, l);
					}
				}),
			);
});
/** @line 49 */
(function ($0, $1, $2, $3, $4, $5, $6, $7, $8, $9) {
	switch (n) {
		case 1:
			return new Fn($0);
		case 2:
			return new Fn($0, $1);
		case 3:
			return new Fn($0, $1, $2);
		case 4:
			return new Fn($0, $1, $2, $3);
		case 5:
			return new Fn($0, $1, $2, $3, $4);
		case 6:
			return new Fn($0, $1, $2, $3, $4, $5);
		case 7:
			return new Fn($0, $1, $2, $3, $4, $5, $6);
		case 8:
			return new Fn($0, $1, $2, $3, $4, $5, $6, $7);
		case 9:
			return new Fn($0, $1, $2, $3, $4, $5, $6, $7, $8);
		case 10:
			return new Fn($0, $1, $2, $3, $4, $5, $6, $7, $8, $9);
	}
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/converge.js
 * @license MIT
 */
/** @line 36 */
(function converge2(after, fns) {
	return curryN_default(reduce_default(max_default, 0, pluck_default("length", fns)), function () {
		var args = arguments;
		var context = this;
		return after.apply(
			context,
			_map(function (fn) {
				return fn.apply(context, args);
			}, fns),
		);
	});
});
/** @line 36 */
(function (r, t) {
	return d(N(P, 0, K("length", t)), function () {
		var o = arguments,
			n = this;
		return r.apply(
			n,
			b(function (a) {
				return a.apply(n, o);
			}, t),
		);
	});
});
/** @line 37 */
(function () {
	var args = arguments;
	var context = this;
	return after.apply(
		context,
		_map(function (fn) {
			return fn.apply(context, args);
		}, fns),
	);
});
/** @line 37 */
(function () {
	var o = arguments,
		n = this;
	return r.apply(
		n,
		b(function (a) {
			return a.apply(n, o);
		}, t),
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/descend.js
 * @license MIT
 */
/** @line 28 */
(function descend2(fn, a, b) {
	var aa = fn(a);
	var bb = fn(b);
	return aa > bb ? -1 : aa < bb ? 1 : 0;
});
/** @line 28 */
(function (r, t, o) {
	var n = r(t),
		a = r(o);
	return n > a ? -1 : n < a ? 1 : 0;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/difference.js
 * @license MIT
 */
/** @line 24 */
(function difference2(first, second) {
	var out = [];
	var idx = 0;
	var firstLen = first.length;
	var secondLen = second.length;
	var toFilterOut = new Set_default();
	for (var i = 0; i < secondLen; i += 1) {
		toFilterOut.add(second[i]);
	}
	while (idx < firstLen) {
		if (toFilterOut.add(first[idx])) {
			out[out.length] = first[idx];
		}
		idx += 1;
	}
	return out;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/differenceWith.js
 * @license MIT
 */
/** @line 29 */
(function differenceWith2(pred, first, second) {
	var out = [];
	var idx = 0;
	var firstLen = first.length;
	while (idx < firstLen) {
		if (!_includesWith(pred, first[idx], second) && !_includesWith(pred, first[idx], out)) {
			out.push(first[idx]);
		}
		idx += 1;
	}
	return out;
});
/** @line 29 */
(function (r, t, o) {
	for (var n = [], a = 0, i = t.length; a < i;)
		(!E(r, t[a], o) && !E(r, t[a], n) && n.push(t[a]), (a += 1));
	return n;
});
/** @line 29 */
(function (t, n, r) {
	for (var e = [], u = 0, i = n.length; u < i;)
		(_(t, n[u], r) || _(t, n[u], e) || e.push(n[u]), (u += 1));
	return e;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/dissocPath.js
 * @license MIT
 */
/** @line 17 */
(function _shallowCloneObject(prop2, obj) {
	if (isInteger_default(prop2) && isArray_default(obj)) {
		return [].concat(obj);
	}
	var result = {};
	for (var p in obj) {
		result[p] = obj[p];
	}
	return result;
});
/** @line 17 */
(function yf(e, r) {
	if (I(e) && y(r)) return [].concat(r);
	var t = {};
	for (var o in r) t[o] = r[o];
	return t;
});
/** @line 47 */
(function dissocPath2(path2, obj) {
	if (obj == null) {
		return obj;
	}
	switch (path2.length) {
		case 0:
			return obj;
		case 1:
			return _dissoc(path2[0], obj);
		default:
			var head2 = path2[0];
			var tail2 = Array.prototype.slice.call(path2, 1);
			if (obj[head2] == null) {
				return _shallowCloneObject(head2, obj);
			} else {
				return assoc_default(head2, dissocPath2(tail2, obj[head2]), obj);
			}
	}
});
/** @line 47 */
(function e(r, t) {
	if (t == null) return t;
	switch (r.length) {
		case 0:
			return t;
		case 1:
			return me(r[0], t);
		default:
			var o = r[0],
				n = Array.prototype.slice.call(r, 1);
			return t[o] == null ? yf(o, t) : wr(o, e(n, t[o]), t);
	}
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/dropRepeatsWith.js
 * @license MIT
 */
/** @line 27 */
(function dropRepeatsWith2(pred, list) {
	var result = [];
	var idx = 1;
	var len = list.length;
	if (len !== 0) {
		result[0] = list[0];
		while (idx < len) {
			if (!pred(last_default(result), list[idx])) {
				result[result.length] = list[idx];
			}
			idx += 1;
		}
	}
	return result;
});
/** @line 27 */
(function (r, t) {
	var o = [],
		n = 1,
		a = t.length;
	if (a !== 0) for (o[0] = t[0]; n < a;) (r(gt(o), t[n]) || (o[o.length] = t[n]), (n += 1));
	return o;
});
/** @line 27 */
(function (t, n) {
	var r = [],
		e = 1,
		u = n.length;
	if (0 !== u) for (r[0] = n[0]; e < u;) (t(n$(r), n[e]) || (r[r.length] = n[e]), (e += 1));
	return r;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/dropWhile.js
 * @license MIT
 */
/** @line 34 */
(function dropWhile2(pred, xs) {
	var idx = 0;
	var len = xs.length;
	while (idx < len && pred(xs[idx])) {
		idx += 1;
	}
	return slice_default(idx, Infinity, xs);
});
/** @line 34 */
(function (r, t) {
	for (var o = 0, n = t.length; o < n && r(t[o]);) o += 1;
	return A(o, 1 / 0, t);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/either.js
 * @license MIT
 */
/** @line 36 */
(function either2(f, g) {
	return _isFunction(f)
		? function _either() {
				return f.apply(this, arguments) || g.apply(this, arguments);
			}
		: lift_default(or_default)(f, g);
});
/** @line 36 */
(function (r, t) {
	return X(r)
		? function () {
				return r.apply(this, arguments) || t.apply(this, arguments);
			}
		: or(wt)(r, t);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/empty.js
 * @license MIT
 */
/** @line 34 */
(function empty2(x) {
	return x != null && typeof x["fantasy-land/empty"] === "function"
		? x["fantasy-land/empty"]()
		: x != null &&
			  x.constructor != null &&
			  typeof x.constructor["fantasy-land/empty"] === "function"
			? x.constructor["fantasy-land/empty"]()
			: x != null && typeof x.empty === "function"
				? x.empty()
				: x != null && x.constructor != null && typeof x.constructor.empty === "function"
					? x.constructor.empty()
					: x == Set || x instanceof Set
						? /* @__PURE__ */ new Set()
						: x == Map || x instanceof Map
							? /* @__PURE__ */ new Map()
							: isArray_default(x)
								? []
								: _isString(x)
									? ""
									: _isObject(x)
										? {}
										: isArguments_default(x)
											? /* @__PURE__ */ (function () {
													return arguments;
												})()
											: _isTypedArray(x)
												? x.constructor.from("")
												: void 0;
});
/** @line 34 */
(function (r) {
	return r != null && typeof r["fantasy-land/empty"] == "function"
		? r["fantasy-land/empty"]()
		: r != null && r.constructor != null && typeof r.constructor["fantasy-land/empty"] == "function"
			? r.constructor["fantasy-land/empty"]()
			: r != null && typeof r.empty == "function"
				? r.empty()
				: r != null && r.constructor != null && typeof r.constructor.empty == "function"
					? r.constructor.empty()
					: r == Set || r instanceof Set
						? new Set()
						: r == Map || r instanceof Map
							? new Map()
							: y(r)
								? []
								: T(r)
									? ""
									: L(r)
										? {}
										: rt(r)
											? (function () {
													return arguments;
												})()
											: ve(r)
												? r.constructor.from("")
												: void 0;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/evolve.js
 * @license MIT
 */
/** @line 32 */
(function evolve2(transformations, object) {
	if (!_isObject(object) && !isArray_default(object)) {
		return object;
	}
	var result = object instanceof Array ? [] : {};
	var transformation, key, type3;
	for (key in object) {
		transformation = transformations[key];
		type3 = typeof transformation;
		result[key] =
			type3 === "function"
				? transformation(object[key])
				: transformation && type3 === "object"
					? evolve2(transformation, object[key])
					: object[key];
	}
	return result;
});
/** @line 32 */
(function e(r, t) {
	if (!L(t) && !y(t)) return t;
	var o = t instanceof Array ? [] : {},
		n,
		a,
		i;
	for (a in t)
		((n = r[a]),
			(i = typeof n),
			(o[a] = i === "function" ? n(t[a]) : n && i === "object" ? e(n, t[a]) : t[a]));
	return o;
});
/** @line 32 */
(function t(n, r) {
	if (!X(r) && !b(r)) return r;
	var e,
		u,
		i,
		o = r instanceof Array ? [] : {};
	for (u in r)
		((i = typeof (e = n[u])),
			(o[u] = "function" === i ? e(r[u]) : e && "object" === i ? t(e, r[u]) : r[u]));
	return o;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/filter.js
 * @license MIT
 */
/** @line 39 */
(function (pred, filterable) {
	return _isObject(filterable)
		? _arrayReduce(
				function (acc, key) {
					if (pred(filterable[key])) {
						acc[key] = filterable[key];
					}
					return acc;
				},
				{},
				keys_default(filterable),
			)
		: _isMap(filterable)
			? _filterMap(pred, filterable)
			: // else
				_filter(pred, filterable);
});
/** @line 39 */
(function (e, r) {
	return L(r)
		? F(
				function (t, o) {
					return (e(r[o]) && (t[o] = r[o]), t);
				},
				{},
				w(r),
			)
		: re(r)
			? $t(e, r)
			: dr(e, r);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/find.js
 * @license MIT
 */
/** @line 29 */
(function find2(fn, list) {
	var idx = 0;
	var len = list.length;
	while (idx < len) {
		if (fn(list[idx])) {
			return list[idx];
		}
		idx += 1;
	}
});
/** @line 29 */
(function (r, t) {
	for (var o = 0, n = t.length; o < n;) {
		if (r(t[o])) return t[o];
		o += 1;
	}
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/findIndex.js
 * @license MIT
 */
/** @line 27 */
(function findIndex2(fn, list) {
	var idx = 0;
	var len = list.length;
	while (idx < len) {
		if (fn(list[idx])) {
			return idx;
		}
		idx += 1;
	}
	return -1;
});
/** @line 27 */
(function (r, t) {
	for (var o = 0, n = t.length; o < n;) {
		if (r(t[o])) return o;
		o += 1;
	}
	return -1;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/findLast.js
 * @license MIT
 */
/** @line 27 */
(function findLast2(fn, list) {
	var idx = list.length - 1;
	while (idx >= 0) {
		if (fn(list[idx])) {
			return list[idx];
		}
		idx -= 1;
	}
});
/** @line 27 */
(function (r, t) {
	for (var o = t.length - 1; o >= 0;) {
		if (r(t[o])) return t[o];
		o -= 1;
	}
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/findLastIndex.js
 * @license MIT
 */
/** @line 27 */
(function findLastIndex2(fn, list) {
	var idx = list.length - 1;
	while (idx >= 0) {
		if (fn(list[idx])) {
			return idx;
		}
		idx -= 1;
	}
	return -1;
});
/** @line 27 */
(function (r, t) {
	for (var o = t.length - 1; o >= 0;) {
		if (r(t[o])) return o;
		o -= 1;
	}
	return -1;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/flip.js
 * @license MIT
 */
/** @line 24 */
(function flip2(fn) {
	return curryN_default(fn.length, function (a, b) {
		var args = Array.prototype.slice.call(arguments, 0);
		args[0] = b;
		args[1] = a;
		return fn.apply(this, args);
	});
});
/** @line 24 */
(function (r) {
	return d(r.length, function (t, o) {
		var n = Array.prototype.slice.call(arguments, 0);
		return ((n[0] = o), (n[1] = t), r.apply(this, n));
	});
});
/** @line 25 */
(function (a, b) {
	var args = Array.prototype.slice.call(arguments, 0);
	args[0] = b;
	args[1] = a;
	return fn.apply(this, args);
});
/** @line 25 */
(function (t, o) {
	var n = Array.prototype.slice.call(arguments, 0);
	return ((n[0] = o), (n[1] = t), r.apply(this, n));
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/forEach.js
 * @license MIT
 */
/** @line 38 */
(function forEach2(fn, list) {
	var len = list.length;
	var idx = 0;
	while (idx < len) {
		fn(list[idx]);
		idx += 1;
	}
	return list;
});
/** @line 38 */
(function (r, t) {
	for (var o = t.length, n = 0; n < o;) (r(t[n]), (n += 1));
	return t;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/forEachObjIndexed.js
 * @license MIT
 */
/** @line 26 */
(function forEachObjIndexed2(fn, obj) {
	var keyList = keys_default(obj);
	var idx = 0;
	while (idx < keyList.length) {
		var key = keyList[idx];
		fn(obj[key], key, obj);
		idx += 1;
	}
	return obj;
});
/** @line 26 */
(function (r, t) {
	for (var o = w(t), n = 0; n < o.length;) {
		var a = o[n];
		(r(t[a], a, t), (n += 1));
	}
	return t;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/groupWith.js
 * @license MIT
 */
/** @line 34 */
(function (fn, list) {
	var res = [];
	var idx = 0;
	var len = list.length;
	while (idx < len) {
		var nextidx = idx + 1;
		while (nextidx < len && fn(list[nextidx - 1], list[nextidx])) {
			nextidx += 1;
		}
		res.push(list.slice(idx, nextidx));
		idx = nextidx;
	}
	return res;
});
/** @line 34 */
(function (e, r) {
	for (var t = [], o = 0, n = r.length; o < n;) {
		for (var a = o + 1; a < n && e(r[a - 1], r[a]);) a += 1;
		(t.push(r.slice(o, a)), (o = a));
	}
	return t;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/hasPath.js
 * @license MIT
 */
/** @line 26 */
(function hasPath2(_path2, obj) {
	if (_path2.length === 0 || isNil_default(obj)) {
		return false;
	}
	var val = obj;
	var idx = 0;
	while (idx < _path2.length) {
		if (!isNil_default(val) && _has(_path2[idx], val)) {
			val = val[_path2[idx]];
			idx += 1;
		} else {
			return false;
		}
	}
	return true;
});
/** @line 26 */
(function (r, t) {
	if (r.length === 0 || C(t)) return !1;
	for (var o = t, n = 0; n < r.length;)
		if (!C(o) && h(r[n], o)) ((o = o[r[n]]), (n += 1));
		else return !1;
	return !0;
});
/** @line 26 */
(function (t, n) {
	if (0 === t.length || tD(n)) return !1;
	for (var r = n, e = 0; e < t.length;)
		if (!(!tD(r) && I(t[e], r))) return !1;
		else ((r = r[t[e]]), (e += 1));
	return !0;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/identical.js
 * @license MIT
 */
/** @line 30 */
(function (a, b) {
	switch (arguments.length) {
		case 0:
			return identical;
		case 1:
			return /* @__PURE__ */ (function () {
				return function unaryIdentical(_b) {
					switch (arguments.length) {
						case 0:
							return unaryIdentical;
						default:
							return objectIs_default(a, _b);
					}
				};
			})();
		default:
			return objectIs_default(a, b);
	}
});
/** @line 30 */
(function (e, r) {
	switch (arguments.length) {
		case 0:
			return Ko;
		case 1:
			return (function () {
				return function t(o) {
					return arguments.length === 0 ? t : sr(e, o);
				};
			})();
		default:
			return sr(e, r);
	}
});
/** @line 30 */
(function (t, n) {
	switch (arguments.length) {
		case 0:
			return rb;
		case 1:
			return function n(r) {
				return 0 == arguments.length ? n : k(t, r);
			};
		default:
			return k(t, n);
	}
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/ifElse.js
 * @license MIT
 */
/** @line 31 */
(function ifElse2(condition, onTrue, onFalse) {
	return curryN_default(
		Math.max(condition.length, onTrue.length, onFalse.length),
		function _ifElse() {
			return condition.apply(this, arguments)
				? onTrue.apply(this, arguments)
				: onFalse.apply(this, arguments);
		},
	);
});
/** @line 31 */
(function (r, t, o) {
	return d(Math.max(r.length, t.length, o.length), function () {
		return r.apply(this, arguments) ? t.apply(this, arguments) : o.apply(this, arguments);
	});
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/insert.js
 * @license MIT
 */
/** @line 22 */
(function insert2(idx, elt, list) {
	idx = idx < list.length && idx >= 0 ? idx : list.length;
	var result = Array.prototype.slice.call(list, 0);
	result.splice(idx, 0, elt);
	return result;
});
/** @line 22 */
(function (r, t, o) {
	r = r < o.length && r >= 0 ? r : o.length;
	var n = Array.prototype.slice.call(o, 0);
	return (n.splice(r, 0, t), n);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/insertAll.js
 * @license MIT
 */
/** @line 21 */
(function insertAll2(idx, elts, list) {
	idx = idx < list.length && idx >= 0 ? idx : list.length;
	return [].concat(
		Array.prototype.slice.call(list, 0, idx),
		elts,
		Array.prototype.slice.call(list, idx),
	);
});
/** @line 21 */
(function (r, t, o) {
	return (
		(r = r < o.length && r >= 0 ? r : o.length),
		[].concat(Array.prototype.slice.call(o, 0, r), t, Array.prototype.slice.call(o, r))
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_Set.js
 * @license MIT
 */
/** @line 2 */
(function () {
	function _Set2() {
		this._nativeSet = typeof Set === "function" ? /* @__PURE__ */ new Set() : null;
		this._items = {};
	}
	_Set2.prototype.add = function (item) {
		return !hasOrAdd(item, true, this);
	};
	_Set2.prototype.has = function (item) {
		return hasOrAdd(item, false, this);
	};
	return _Set2;
});
/** @line 2 */
(function () {
	function e() {
		((this._nativeSet = typeof Set == "function" ? new Set() : null), (this._items = {}));
	}
	return (
		(e.prototype.add = function (r) {
			return !vo(r, !0, this);
		}),
		(e.prototype.has = function (r) {
			return vo(r, !1, this);
		}),
		e
	);
});
/** @line 2 */
(function () {
	function t() {
		((this._nativeSet = "function" == typeof Set ? new Set() : null), (this._items = {}));
	}
	return (
		(t.prototype.add = function (t) {
			return !nN(t, !0, this);
		}),
		(t.prototype.has = function (t) {
			return nN(t, !1, this);
		}),
		t
	);
});
/** @line 36 */
(function hasOrAdd(item, shouldAdd, set3) {
	var type3 = typeof item;
	var prevSize, newSize;
	switch (type3) {
		case "string":
		case "number":
			if (item === 0 && 1 / item === -Infinity) {
				if (set3._items["-0"]) {
					return true;
				} else {
					if (shouldAdd) {
						set3._items["-0"] = true;
					}
					return false;
				}
			}
			if (set3._nativeSet !== null) {
				if (shouldAdd) {
					prevSize = set3._nativeSet.size;
					set3._nativeSet.add(item);
					newSize = set3._nativeSet.size;
					return newSize === prevSize;
				} else {
					return set3._nativeSet.has(item);
				}
			} else {
				if (!(type3 in set3._items)) {
					if (shouldAdd) {
						set3._items[type3] = {};
						set3._items[type3][item] = true;
					}
					return false;
				} else if (item in set3._items[type3]) {
					return true;
				} else {
					if (shouldAdd) {
						set3._items[type3][item] = true;
					}
					return false;
				}
			}
		case "boolean":
			if (type3 in set3._items) {
				var bIdx = item ? 1 : 0;
				if (set3._items[type3][bIdx]) {
					return true;
				} else {
					if (shouldAdd) {
						set3._items[type3][bIdx] = true;
					}
					return false;
				}
			} else {
				if (shouldAdd) {
					set3._items[type3] = item ? [false, true] : [true, false];
				}
				return false;
			}
		case "function":
			if (set3._nativeSet !== null) {
				if (shouldAdd) {
					prevSize = set3._nativeSet.size;
					set3._nativeSet.add(item);
					newSize = set3._nativeSet.size;
					return newSize === prevSize;
				} else {
					return set3._nativeSet.has(item);
				}
			} else {
				if (!(type3 in set3._items)) {
					if (shouldAdd) {
						set3._items[type3] = [item];
					}
					return false;
				}
				if (!_includes(item, set3._items[type3])) {
					if (shouldAdd) {
						set3._items[type3].push(item);
					}
					return false;
				}
				return true;
			}
		case "undefined":
			if (set3._items[type3]) {
				return true;
			} else {
				if (shouldAdd) {
					set3._items[type3] = true;
				}
				return false;
			}
		case "object":
			if (item === null) {
				if (!set3._items["null"]) {
					if (shouldAdd) {
						set3._items["null"] = true;
					}
					return false;
				}
				return true;
			}
		/* falls through */
		default:
			type3 = Object.prototype.toString.call(item);
			if (!(type3 in set3._items)) {
				if (shouldAdd) {
					set3._items[type3] = [item];
				}
				return false;
			}
			if (!_includes(item, set3._items[type3])) {
				if (shouldAdd) {
					set3._items[type3].push(item);
				}
				return false;
			}
			return true;
	}
});
/** @line 36 */
(function vo(e, r, t) {
	var o = typeof e,
		n,
		a;
	switch (o) {
		case "string":
		case "number":
			return e === 0 && 1 / e === -1 / 0
				? t._items["-0"]
					? !0
					: (r && (t._items["-0"] = !0), !1)
				: t._nativeSet !== null
					? r
						? ((n = t._nativeSet.size), t._nativeSet.add(e), (a = t._nativeSet.size), a === n)
						: t._nativeSet.has(e)
					: o in t._items
						? e in t._items[o]
							? !0
							: (r && (t._items[o][e] = !0), !1)
						: (r && ((t._items[o] = {}), (t._items[o][e] = !0)), !1);
		case "boolean":
			if (o in t._items) {
				var i = e ? 1 : 0;
				return t._items[o][i] ? !0 : (r && (t._items[o][i] = !0), !1);
			} else return (r && (t._items[o] = e ? [!1, !0] : [!0, !1]), !1);
		case "function":
			return t._nativeSet !== null
				? r
					? ((n = t._nativeSet.size), t._nativeSet.add(e), (a = t._nativeSet.size), a === n)
					: t._nativeSet.has(e)
				: o in t._items
					? $(e, t._items[o])
						? !0
						: (r && t._items[o].push(e), !1)
					: (r && (t._items[o] = [e]), !1);
		case "undefined":
			return t._items[o] ? !0 : (r && (t._items[o] = !0), !1);
		case "object":
			if (e === null) return t._items.null ? !0 : (r && (t._items.null = !0), !1);
		default:
			return (
				(o = Object.prototype.toString.call(e)),
				o in t._items
					? $(e, t._items[o])
						? !0
						: (r && t._items[o].push(e), !1)
					: (r && (t._items[o] = [e]), !1)
			);
	}
});
/** @line 36 */
(function nN(t, n, r) {
	var e,
		u = typeof t;
	switch (u) {
		case "string":
		case "number":
			if (0 === t && 1 / t == -1 / 0)
				if (r._items["-0"]) return !0;
				else return (n && (r._items["-0"] = !0), !1);
			if (null !== r._nativeSet)
				if (n) return ((e = r._nativeSet.size), r._nativeSet.add(t), r._nativeSet.size === e);
				else return r._nativeSet.has(t);
			if (!(u in r._items)) return (n && ((r._items[u] = {}), (r._items[u][t] = !0)), !1);
			if (t in r._items[u]) return !0;
			return (n && (r._items[u][t] = !0), !1);
		case "boolean":
			if (!(u in r._items)) return (n && (r._items[u] = t ? [!1, !0] : [!0, !1]), !1);
			var i = +!!t;
			if (r._items[u][i]) return !0;
			return (n && (r._items[u][i] = !0), !1);
		case "function":
			if (null !== r._nativeSet)
				if (n) return ((e = r._nativeSet.size), r._nativeSet.add(t), r._nativeSet.size === e);
				else return r._nativeSet.has(t);
			if (!(u in r._items)) return (n && (r._items[u] = [t]), !1);
			if (!z(t, r._items[u])) return (n && r._items[u].push(t), !1);
			return !0;
		case "undefined":
			if (r._items[u]) return !0;
			return (n && (r._items[u] = !0), !1);
		case "object":
			if (null === t) {
				if (!r._items.null) return (n && (r._items.null = !0), !1);
				return !0;
			}
		default:
			if (!((u = Object.prototype.toString.call(t)) in r._items))
				return (n && (r._items[u] = [t]), !1);
			if (!z(t, r._items[u])) return (n && r._items[u].push(t), !1);
			return !0;
	}
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_aperture.js
 * @license MIT
 */
/** @line 1 */
(function oe(e, r) {
	for (var t = 0, o = r.length - (e - 1), n = new Array(o >= 0 ? o : 0); t < o;)
		((n[t] = Array.prototype.slice.call(r, t, t + e)), (t += 1));
	return n;
});
/** @line 1 */
(function (t, n) {
	for (var r = 0, e = n.length - (t - 1), u = Array(e >= 0 ? e : 0); r < e;)
		((u[r] = Array.prototype.slice.call(n, r, r + t)), (r += 1));
	return u;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_arity.js
 * @license MIT
 */
/** @line 1 */
(function p(t, n) {
	switch (t) {
		case 0:
			return function () {
				return n.apply(this, arguments);
			};
		case 1:
			return function (t) {
				return n.apply(this, arguments);
			};
		case 2:
			return function (t, r) {
				return n.apply(this, arguments);
			};
		case 3:
			return function (t, r, e) {
				return n.apply(this, arguments);
			};
		case 4:
			return function (t, r, e, u) {
				return n.apply(this, arguments);
			};
		case 5:
			return function (t, r, e, u, i) {
				return n.apply(this, arguments);
			};
		case 6:
			return function (t, r, e, u, i, o) {
				return n.apply(this, arguments);
			};
		case 7:
			return function (t, r, e, u, i, o, c) {
				return n.apply(this, arguments);
			};
		case 8:
			return function (t, r, e, u, i, o, c, a) {
				return n.apply(this, arguments);
			};
		case 9:
			return function (t, r, e, u, i, o, c, a, f) {
				return n.apply(this, arguments);
			};
		case 10:
			return function (t, r, e, u, i, o, c, a, f, s) {
				return n.apply(this, arguments);
			};
		default:
			throw Error("First argument to _arity must be a non-negative integer no greater than ten");
	}
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_arrayReduce.js
 * @license MIT
 */
/** @line 1 */
(function F(e, r, t) {
	for (var o = 0, n = t.length; o < n;) ((r = e(r, t[o])), (o += 1));
	return r;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_assertPromise.js
 * @license MIT
 */
/** @line 3 */
(function Jr(e, r) {
	if (r == null || !X(r.then))
		throw new TypeError("`" + e + "` expected a Promise, received " + vr(r, []));
});
/** @line 3 */
(function eT(t, n) {
	if (null == n || !tG(n.then))
		throw TypeError("`" + t + "` expected a Promise, received " + tt(n, []));
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_assoc.js
 * @license MIT
 */
/** @line 16 */
(function hr(e, r, t) {
	if (I(e) && y(t)) {
		var o = e < 0 ? t.length + e : e,
			n = [].concat(t);
		return ((n[o] = r), n);
	}
	var a = {};
	for (var i in t) a[i] = t[i];
	return ((a[e] = r), a);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_chain.js
 * @license MIT
 */
/** @line 5 */
(function chain(fn, monad) {
	if (typeof monad === "function") {
		return function (x) {
			return fn(monad(x))(x);
		};
	}
	return _makeFlat(false)(map_default(fn, monad));
});
/** @line 5 */
(function (r, t) {
	return typeof t == "function"
		? function (o) {
				return r(t(o))(o);
			}
		: Xr(!1)(O(r, t));
});
/** @line 5 */
(function (t, n) {
	return "function" == typeof n
		? function (r) {
				return t(n(r))(r);
			}
		: tY(!1)(ti(t, n));
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_checkForMethod.js
 * @license MIT
 */
/** @line 13 */
(function U(e, r) {
	return function () {
		var t = arguments.length;
		if (t === 0) return r();
		var o = arguments[t - 1];
		return y(o) || typeof o[e] != "function"
			? r.apply(this, arguments)
			: o[e].apply(o, Array.prototype.slice.call(arguments, 0, t - 1));
	};
});
/** @line 13 */
(function ni(t, n) {
	return function () {
		var r = arguments.length;
		if (0 === r) return n();
		var e = arguments[r - 1];
		return b(e) || "function" != typeof e[t]
			? n.apply(this, arguments)
			: e[t].apply(e, Array.prototype.slice.call(arguments, 0, r - 1));
	};
});
/** @line 14 */
(function () {
	var length3 = arguments.length;
	if (length3 === 0) {
		return fn();
	}
	var obj = arguments[length3 - 1];
	return isArray_default(obj) || typeof obj[methodname] !== "function"
		? fn.apply(this, arguments)
		: obj[methodname].apply(obj, Array.prototype.slice.call(arguments, 0, length3 - 1));
});
/** @line 14 */
(function () {
	var t = arguments.length;
	if (t === 0) return r();
	var o = arguments[t - 1];
	return y(o) || typeof o[e] != "function"
		? r.apply(this, arguments)
		: o[e].apply(o, Array.prototype.slice.call(arguments, 0, t - 1));
});
/** @line 14 */
(function () {
	var r = arguments.length;
	if (0 === r) return n();
	var e = arguments[r - 1];
	return b(e) || "function" != typeof e[t]
		? n.apply(this, arguments)
		: e[t].apply(e, Array.prototype.slice.call(arguments, 0, r - 1));
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_clone.js
 * @license MIT
 */
/** @line 12 */
(function nr(e, r, t) {
	if ((t || (t = new Mi()), Xi(e))) return e;
	var o = function (a) {
		var i = t.get(e);
		if (i) return i;
		t.set(e, a);
		for (var m in e)
			Object.prototype.hasOwnProperty.call(e, m) && (a[m] = r ? nr(e[m], !0, t) : e[m]);
		return a;
	};
	switch (lr(e)) {
		case "Object":
			return o(Object.create(Object.getPrototypeOf(e)));
		case "Array":
			return o(Array(e.length));
		case "Date":
			return new Date(e.valueOf());
		case "RegExp":
			return Mr(e);
		case "Int8Array":
		case "Uint8Array":
		case "Uint8ClampedArray":
		case "Int16Array":
		case "Uint16Array":
		case "Int32Array":
		case "Uint32Array":
		case "Float32Array":
		case "Float64Array":
		case "BigInt64Array":
		case "BigUint64Array":
			return e.slice();
		default:
			return e;
	}
});
/** @line 12 */
(function t5(t, n, r) {
	if ((r || (r = new t9()), (u = typeof (e = t)), null == e || ("object" != u && "function" != u)))
		return t;
	var e,
		u,
		i = function (e) {
			var u = r.get(t);
			if (u) return u;
			for (var i in (r.set(t, e), t))
				Object.prototype.hasOwnProperty.call(t, i) && (e[i] = n ? t5(t[i], !0, r) : t[i]);
			return e;
		};
	switch (B(t)) {
		case "Object":
			return i(Object.create(Object.getPrototypeOf(t)));
		case "Array":
			return i(Array(t.length));
		case "Date":
			return new Date(t.valueOf());
		case "RegExp":
			return t4(t);
		case "Int8Array":
		case "Uint8Array":
		case "Uint8ClampedArray":
		case "Int16Array":
		case "Uint16Array":
		case "Int32Array":
		case "Uint32Array":
		case "Float32Array":
		case "Float64Array":
		case "BigInt64Array":
		case "BigUint64Array":
			return t.slice();
		default:
			return t;
	}
});
/** @line 19 */
(function copy2(copiedValue) {
	var cachedCopy = map3.get(value);
	if (cachedCopy) {
		return cachedCopy;
	}
	map3.set(value, copiedValue);
	for (var key in value) {
		if (Object.prototype.hasOwnProperty.call(value, key)) {
			copiedValue[key] = deep ? _clone(value[key], true, map3) : value[key];
		}
	}
	return copiedValue;
});
/** @line 19 */
(function (a) {
	var i = t.get(e);
	if (i) return i;
	t.set(e, a);
	for (var m in e)
		Object.prototype.hasOwnProperty.call(e, m) && (a[m] = r ? nr(e[m], !0, t) : e[m]);
	return a;
});
/** @line 19 */
(function (e) {
	var u = r.get(t);
	if (u) return u;
	for (var i in (r.set(t, e), t))
		Object.prototype.hasOwnProperty.call(t, i) && (e[i] = n ? t5(t[i], !0, r) : t[i]);
	return e;
});
/** @line 62 */
(function () {
	function _ObjectMap2() {
		this.map = {};
		this.length = 0;
	}
	_ObjectMap2.prototype.set = function (key, value) {
		var hashedKey = this.hash(key);
		var bucket = this.map[hashedKey];
		if (!bucket) {
			this.map[hashedKey] = bucket = [];
		}
		bucket.push([key, value]);
		this.length += 1;
	};
	_ObjectMap2.prototype.hash = function (key) {
		var hashedKey = [];
		for (var value in key) {
			hashedKey.push(Object.prototype.toString.call(key[value]));
		}
		return hashedKey.join();
	};
	_ObjectMap2.prototype.get = function (key) {
		if (this.length <= 180) {
			for (var p in this.map) {
				var bucket = this.map[p];
				for (var i = 0; i < bucket.length; i += 1) {
					var element = bucket[i];
					if (element[0] === key) {
						return element[1];
					}
				}
			}
			return;
		}
		var hashedKey = this.hash(key);
		var bucket = this.map[hashedKey];
		if (!bucket) {
			return;
		}
		for (var i = 0; i < bucket.length; i += 1) {
			var element = bucket[i];
			if (element[0] === key) {
				return element[1];
			}
		}
	};
	return _ObjectMap2;
});
/** @line 62 */
(function () {
	function e() {
		((this.map = {}), (this.length = 0));
	}
	return (
		(e.prototype.set = function (r, t) {
			var o = this.hash(r),
				n = this.map[o];
			(n || (this.map[o] = n = []), n.push([r, t]), (this.length += 1));
		}),
		(e.prototype.hash = function (r) {
			var t = [];
			for (var o in r) t.push(Object.prototype.toString.call(r[o]));
			return t.join();
		}),
		(e.prototype.get = function (r) {
			if (this.length <= 180) {
				for (var t in this.map)
					for (var i = this.map[t], o = 0; o < i.length; o += 1) {
						var n = i[o];
						if (n[0] === r) return n[1];
					}
				return;
			}
			var a = this.hash(r),
				i = this.map[a];
			if (i)
				for (var o = 0; o < i.length; o += 1) {
					var n = i[o];
					if (n[0] === r) return n[1];
				}
		}),
		e
	);
});
/** @line 67 */
(function (key, value) {
	var hashedKey = this.hash(key);
	var bucket = this.map[hashedKey];
	if (!bucket) {
		this.map[hashedKey] = bucket = [];
	}
	bucket.push([key, value]);
	this.length += 1;
});
/** @line 67 */
(function (r, t) {
	var o = this.hash(r),
		n = this.map[o];
	(n || (this.map[o] = n = []), n.push([r, t]), (this.length += 1));
});
/** @line 76 */
(function (key) {
	var hashedKey = [];
	for (var value in key) {
		hashedKey.push(Object.prototype.toString.call(key[value]));
	}
	return hashedKey.join();
});
/** @line 76 */
(function (r) {
	var t = [];
	for (var o in r) t.push(Object.prototype.toString.call(r[o]));
	return t.join();
});
/** @line 83 */
(function (key) {
	if (this.length <= 180) {
		for (var p in this.map) {
			var bucket = this.map[p];
			for (var i = 0; i < bucket.length; i += 1) {
				var element = bucket[i];
				if (element[0] === key) {
					return element[1];
				}
			}
		}
		return;
	}
	var hashedKey = this.hash(key);
	var bucket = this.map[hashedKey];
	if (!bucket) {
		return;
	}
	for (var i = 0; i < bucket.length; i += 1) {
		var element = bucket[i];
		if (element[0] === key) {
			return element[1];
		}
	}
});
/** @line 83 */
(function (r) {
	if (this.length <= 180) {
		for (var t in this.map)
			for (var i = this.map[t], o = 0; o < i.length; o += 1) {
				var n = i[o];
				if (n[0] === r) return n[1];
			}
		return;
	}
	var a = this.hash(r),
		i = this.map[a];
	if (i)
		for (var o = 0; o < i.length; o += 1) {
			var n = i[o];
			if (n[0] === r) return n[1];
		}
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_concat.js
 * @license MIT
 */
/** @line 12 */
(function _(e, r) {
	((e = e || []), (r = r || []));
	var t,
		o = e.length,
		n = r.length,
		a = [];
	for (t = 0; t < o;) ((a[a.length] = e[t]), (t += 1));
	for (t = 0; t < n;) ((a[a.length] = r[t]), (t += 1));
	return a;
});
/** @line 12 */
(function l(t, n) {
	n = n || [];
	var r,
		e = (t = t || []).length,
		u = n.length,
		i = [];
	for (r = 0; r < e;) ((i[i.length] = t[r]), (r += 1));
	for (r = 0; r < u;) ((i[i.length] = n[r]), (r += 1));
	return i;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_createPartialApplicator.js
 * @license MIT
 */
/** @line 4 */
(function (fn, args) {
	return _arity(Math.max(0, fn.length - args.length), function () {
		return fn.apply(this, concat3(args, arguments));
	});
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_createReduce.js
 * @license MIT
 */
/** @line 3 */
(function Lr(e, r, t) {
	return function (n, a, i) {
		if (Y(i)) return e(n, a, i);
		if (i == null) return a;
		if (typeof i["fantasy-land/reduce"] == "function") return r(n, a, i, "fantasy-land/reduce");
		if (i[Ue] != null) return t(n, a, i[Ue]());
		if (typeof i.next == "function") return t(n, a, i);
		if (typeof i.reduce == "function") return r(n, a, i, "reduce");
		throw new TypeError("reduce: list must be array or iterable");
	};
});
/** @line 4 */
(function _reduce2(xf, acc, list) {
	if (isArrayLike_default(list)) {
		return arrayReduce(xf, acc, list);
	}
	if (list == null) {
		return acc;
	}
	if (typeof list["fantasy-land/reduce"] === "function") {
		return methodReduce(xf, acc, list, "fantasy-land/reduce");
	}
	if (list[symIterator] != null) {
		return iterableReduce(xf, acc, list[symIterator]());
	}
	if (typeof list.next === "function") {
		return iterableReduce(xf, acc, list);
	}
	if (typeof list.reduce === "function") {
		return methodReduce(xf, acc, list, "reduce");
	}
	throw new TypeError("reduce: list must be array or iterable");
});
/** @line 4 */
(function (n, a, i) {
	if (Y(i)) return e(n, a, i);
	if (i == null) return a;
	if (typeof i["fantasy-land/reduce"] == "function") return r(n, a, i, "fantasy-land/reduce");
	if (i[Ue] != null) return t(n, a, i[Ue]());
	if (typeof i.next == "function") return t(n, a, i);
	if (typeof i.reduce == "function") return r(n, a, i, "reduce");
	throw new TypeError("reduce: list must be array or iterable");
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_curry2.js
 * @license MIT
 */
/** @line 13 */
(function f2(a, b) {
	switch (arguments.length) {
		case 0:
			return f2;
		case 1:
			return _isPlaceholder(a)
				? f2
				: _curry1(function (_b) {
						return fn(a, _b);
					});
		default:
			return _isPlaceholder(a) && _isPlaceholder(b)
				? f2
				: _isPlaceholder(a)
					? _curry1(function (_a) {
							return fn(_a, b);
						})
					: _isPlaceholder(b)
						? _curry1(function (_b) {
								return fn(a, _b);
							})
						: fn(a, b);
	}
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_curry3.js
 * @license MIT
 */
/** @line 14 */
(function f3(a, b, c) {
	switch (arguments.length) {
		case 0:
			return f3;
		case 1:
			return _isPlaceholder(a)
				? f3
				: _curry2(function (_b, _c) {
						return fn(a, _b, _c);
					});
		case 2:
			return _isPlaceholder(a) && _isPlaceholder(b)
				? f3
				: _isPlaceholder(a)
					? _curry2(function (_a, _c) {
							return fn(_a, b, _c);
						})
					: _isPlaceholder(b)
						? _curry2(function (_b, _c) {
								return fn(a, _b, _c);
							})
						: _curry1(function (_c) {
								return fn(a, b, _c);
							});
		default:
			return _isPlaceholder(a) && _isPlaceholder(b) && _isPlaceholder(c)
				? f3
				: _isPlaceholder(a) && _isPlaceholder(b)
					? _curry2(function (_a, _b) {
							return fn(_a, _b, c);
						})
					: _isPlaceholder(a) && _isPlaceholder(c)
						? _curry2(function (_a, _c) {
								return fn(_a, b, _c);
							})
						: _isPlaceholder(b) && _isPlaceholder(c)
							? _curry2(function (_b, _c) {
									return fn(a, _b, _c);
								})
							: _isPlaceholder(a)
								? _curry1(function (_a) {
										return fn(_a, b, c);
									})
								: _isPlaceholder(b)
									? _curry1(function (_b) {
											return fn(a, _b, c);
										})
									: _isPlaceholder(c)
										? _curry1(function (_c) {
												return fn(a, b, _c);
											})
										: fn(a, b, c);
	}
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_curryN.js
 * @license MIT
 */
/** @line 14 */
(function j(e, r, t) {
	return function () {
		for (var o = [], n = 0, a = e, i = 0, m = !1; i < r.length || n < arguments.length;) {
			var c;
			(i < r.length && (!v(r[i]) || n >= arguments.length)
				? (c = r[i])
				: ((c = arguments[n]), (n += 1)),
				(o[i] = c),
				v(c) ? (m = !0) : (a -= 1),
				(i += 1));
		}
		return !m && a <= 0 ? t.apply(this, o) : W(Math.max(0, a), j(e, o, t));
	};
});
/** @line 14 */
(function h(t, n, r) {
	return function () {
		for (var e, u = [], i = 0, o = t, a = 0, f = !1; a < n.length || i < arguments.length;)
			(a < n.length && (!c(n[a]) || i >= arguments.length)
				? (e = n[a])
				: ((e = arguments[i]), (i += 1)),
				(u[a] = e),
				c(e) ? (f = !0) : (o -= 1),
				(a += 1));
		return !f && o <= 0 ? r.apply(this, u) : p(Math.max(0, o), h(t, u, r));
	};
});
/** @line 15 */
(function () {
	var combined = [];
	var argsIdx = 0;
	var left = length3;
	var combinedIdx = 0;
	var hasPlaceholder = false;
	while (combinedIdx < received.length || argsIdx < arguments.length) {
		var result;
		if (
			combinedIdx < received.length &&
			(!_isPlaceholder(received[combinedIdx]) || argsIdx >= arguments.length)
		) {
			result = received[combinedIdx];
		} else {
			result = arguments[argsIdx];
			argsIdx += 1;
		}
		combined[combinedIdx] = result;
		if (!_isPlaceholder(result)) {
			left -= 1;
		} else {
			hasPlaceholder = true;
		}
		combinedIdx += 1;
	}
	return !hasPlaceholder && left <= 0
		? fn.apply(this, combined)
		: _arity(Math.max(0, left), _curryN(length3, combined, fn));
});
/** @line 15 */
(function () {
	for (var o = [], n = 0, a = e, i = 0, m = !1; i < r.length || n < arguments.length;) {
		var c;
		(i < r.length && (!v(r[i]) || n >= arguments.length)
			? (c = r[i])
			: ((c = arguments[n]), (n += 1)),
			(o[i] = c),
			v(c) ? (m = !0) : (a -= 1),
			(i += 1));
	}
	return !m && a <= 0 ? t.apply(this, o) : W(Math.max(0, a), j(e, o, t));
});
/** @line 15 */
(function () {
	for (var e, u = [], i = 0, o = t, a = 0, f = !1; a < n.length || i < arguments.length;)
		(a < n.length && (!c(n[a]) || i >= arguments.length)
			? (e = n[a])
			: ((e = arguments[i]), (i += 1)),
			(u[a] = e),
			c(e) ? (f = !0) : (o -= 1),
			(a += 1));
	return !f && o <= 0 ? r.apply(this, u) : p(Math.max(0, o), h(t, u, r));
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_dispatchable.js
 * @license MIT
 */
/** @line 19 */
(function l(e, r, t) {
	return function () {
		if (arguments.length === 0) return t();
		var o = arguments[arguments.length - 1];
		if (!y(o)) {
			for (var n = 0; n < e.length;) {
				if (typeof o[e[n]] == "function")
					return o[e[n]].apply(o, Array.prototype.slice.call(arguments, 0, -1));
				n += 1;
			}
			if (cr(o)) {
				var a = r.apply(null, Array.prototype.slice.call(arguments, 0, -1));
				return a(o);
			}
		}
		return t.apply(this, arguments);
	};
});
/** @line 19 */
(function w(t, n, r) {
	return function () {
		if (0 == arguments.length) return r();
		var e = arguments[arguments.length - 1];
		if (!b(e)) {
			for (var u = 0; u < t.length;) {
				if ("function" == typeof e[t[u]])
					return e[t[u]].apply(e, Array.prototype.slice.call(arguments, 0, -1));
				u += 1;
			}
			if (x(e)) {
				var i = n.apply(null, Array.prototype.slice.call(arguments, 0, -1));
				return i(e);
			}
		}
		return r.apply(this, arguments);
	};
});
/** @line 20 */
(function () {
	if (arguments.length === 0) {
		return fn();
	}
	var obj = arguments[arguments.length - 1];
	if (!isArray_default(obj)) {
		var idx = 0;
		while (idx < methodNames.length) {
			if (typeof obj[methodNames[idx]] === "function") {
				return obj[methodNames[idx]].apply(obj, Array.prototype.slice.call(arguments, 0, -1));
			}
			idx += 1;
		}
		if (_isTransformer(obj)) {
			var transducer = transducerCreator.apply(null, Array.prototype.slice.call(arguments, 0, -1));
			return transducer(obj);
		}
	}
	return fn.apply(this, arguments);
});
/** @line 20 */
(function () {
	if (arguments.length === 0) return t();
	var o = arguments[arguments.length - 1];
	if (!y(o)) {
		for (var n = 0; n < e.length;) {
			if (typeof o[e[n]] == "function")
				return o[e[n]].apply(o, Array.prototype.slice.call(arguments, 0, -1));
			n += 1;
		}
		if (cr(o)) {
			var a = r.apply(null, Array.prototype.slice.call(arguments, 0, -1));
			return a(o);
		}
	}
	return t.apply(this, arguments);
});
/** @line 20 */
(function () {
	if (0 == arguments.length) return r();
	var e = arguments[arguments.length - 1];
	if (!b(e)) {
		for (var u = 0; u < t.length;) {
			if ("function" == typeof e[t[u]])
				return e[t[u]].apply(e, Array.prototype.slice.call(arguments, 0, -1));
			u += 1;
		}
		if (x(e)) {
			var i = n.apply(null, Array.prototype.slice.call(arguments, 0, -1));
			return i(e);
		}
	}
	return r.apply(this, arguments);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_dissoc.js
 * @license MIT
 */
/** @line 13 */
(function me(e, r) {
	if (r == null) return r;
	if (I(e) && y(r)) return xt(e, 1, r);
	var t = {};
	for (var o in r) t[o] = r[o];
	return (delete t[e], t);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_dropLastWhile.js
 * @license MIT
 */
/** @line 2 */
(function he(e, r) {
	for (var t = r.length - 1; t >= 0 && e(r[t]);) t -= 1;
	return A(0, t + 1, r);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_equals.js
 * @license MIT
 */
/** @line 20 */
(function _uniqContentEquals(aIterator, bIterator, stackA, stackB) {
	var a = _arrayFromIterator(aIterator);
	var b = _arrayFromIterator(bIterator);
	function eq(_a, _b) {
		return _equals(_a, _b, stackA.slice(), stackB.slice());
	}
	return !_includesWith(
		function (b2, aItem) {
			return !_includesWith(eq, aItem, b2);
		},
		b,
		a,
	);
});
/** @line 20 */
(function Fe(e, r, t, o) {
	var n = $r(e),
		a = $r(r);
	function i(m, c) {
		return Pr(m, c, t.slice(), o.slice());
	}
	return !E(
		function (m, c) {
			return !E(i, c, m);
		},
		a,
		n,
	);
});
/** @line 20 */
(function T(t, n, r, e) {
	var u = E(t);
	function i(t, n) {
		return M(t, n, r.slice(), e.slice());
	}
	return !_(
		function (t, n) {
			return !_(i, n, t);
		},
		E(n),
		u,
	);
});
/** @line 32 */
(function Pr(e, r, t, o) {
	if (sr(e, r)) return !0;
	var n = lr(e);
	if (n !== lr(r)) return !1;
	if (
		typeof e["fantasy-land/equals"] == "function" ||
		typeof r["fantasy-land/equals"] == "function"
	)
		return (
			typeof e["fantasy-land/equals"] == "function" &&
			e["fantasy-land/equals"](r) &&
			typeof r["fantasy-land/equals"] == "function" &&
			r["fantasy-land/equals"](e)
		);
	if (typeof e.equals == "function" || typeof r.equals == "function")
		return (
			typeof e.equals == "function" && e.equals(r) && typeof r.equals == "function" && r.equals(e)
		);
	switch (n) {
		case "Arguments":
		case "Array":
		case "Object":
			if (typeof e.constructor == "function" && Qt(e.constructor) === "Promise") return e === r;
			break;
		case "Boolean":
		case "Number":
		case "String":
			if (!(typeof e == typeof r && sr(e.valueOf(), r.valueOf()))) return !1;
			break;
		case "Date":
			if (!sr(e.valueOf(), r.valueOf())) return !1;
			break;
		case "Error":
			return e.name === r.name && e.message === r.message;
		case "RegExp":
			if (!(
				e.source === r.source &&
				e.global === r.global &&
				e.ignoreCase === r.ignoreCase &&
				e.multiline === r.multiline &&
				e.sticky === r.sticky &&
				e.unicode === r.unicode
			))
				return !1;
			break;
	}
	for (var a = t.length - 1; a >= 0;) {
		if (t[a] === e) return o[a] === r;
		a -= 1;
	}
	switch (n) {
		case "Map":
			return e.size !== r.size ? !1 : Fe(e.entries(), r.entries(), t.concat([e]), o.concat([r]));
		case "Set":
			return e.size !== r.size ? !1 : Fe(e.values(), r.values(), t.concat([e]), o.concat([r]));
		case "Arguments":
		case "Array":
		case "Object":
		case "Boolean":
		case "Number":
		case "String":
		case "Date":
		case "Error":
		case "RegExp":
		case "Int8Array":
		case "Uint8Array":
		case "Uint8ClampedArray":
		case "Int16Array":
		case "Uint16Array":
		case "Int32Array":
		case "Uint32Array":
		case "Float32Array":
		case "Float64Array":
		case "ArrayBuffer":
			break;
		default:
			return !1;
	}
	var i = w(e);
	if (i.length !== w(r).length) return !1;
	var m = t.concat([e]),
		c = o.concat([r]);
	for (a = i.length - 1; a >= 0;) {
		var x = i[a];
		if (!(h(x, r) && Pr(r[x], e[x], m, c))) return !1;
		a -= 1;
	}
	return !0;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_filter.js
 * @license MIT
 */
/** @line 1 */
(function dr(e, r) {
	for (var t = 0, o = r.length, n = []; t < o;) (e(r[t]) && (n[n.length] = r[t]), (t += 1));
	return n;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_flatCat.js
 * @license MIT
 */
/** @line 9 */
(function () {
	function XPreservingReduced2(xf) {
		this.xf = xf;
	}
	XPreservingReduced2.prototype[tInit] = xfBase_default.init;
	XPreservingReduced2.prototype[tResult] = xfBase_default.result;
	XPreservingReduced2.prototype[tStep] = function (result, input) {
		var ret = this.xf[tStep](result, input);
		return ret["@@transducer/reduced"] ? _forceReduced(ret) : ret;
	};
	return XPreservingReduced2;
});
/** @line 9 */
(function () {
	function e(r) {
		this.xf = r;
	}
	return (
		(e.prototype[eo] = s.init),
		(e.prototype[oo] = s.result),
		(e.prototype[ue] = function (r, t) {
			var o = this.xf[ue](r, t);
			return o["@@transducer/reduced"] ? ae(o) : o;
		}),
		e
	);
});
/** @line 21 */
(function () {
	function XFlatCat2(xf) {
		this.xf = new XPreservingReduced(xf);
	}
	XFlatCat2.prototype[tInit] = xfBase_default.init;
	XFlatCat2.prototype[tResult] = xfBase_default.result;
	XFlatCat2.prototype[tStep] = function (result, input) {
		return !isArrayLike_default(input)
			? _xArrayReduce(this.xf, result, [input])
			: xReduce_default(this.xf, result, input);
	};
	return XFlatCat2;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_fromPairs.js
 * @license MIT
 */
/** @line 1 */
(function Kr(e) {
	for (var r = {}, t = 0; t < e.length;) ((r[e[t][0]] = e[t][1]), (t += 1));
	return r;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_includesWith.js
 * @license MIT
 */
/** @line 1 */
(function E(e, r, t) {
	for (var o = 0, n = t.length; o < n;) {
		if (e(r, t[o])) return !0;
		o += 1;
	}
	return !1;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_indexOf.js
 * @license MIT
 */
/** @line 2 */
(function qr(e, r, t) {
	var o, n;
	if (typeof e.indexOf == "function")
		switch (typeof r) {
			case "number":
				if (r === 0) {
					for (o = 1 / r; t < e.length;) {
						if (((n = e[t]), n === 0 && 1 / n === o)) return t;
						t += 1;
					}
					return -1;
				} else if (r !== r) {
					for (; t < e.length;) {
						if (((n = e[t]), typeof n == "number" && n !== n)) return t;
						t += 1;
					}
					return -1;
				}
				return e.indexOf(r, t);
			case "string":
			case "boolean":
			case "function":
			case "undefined":
				return e.indexOf(r, t);
			case "object":
				if (r === null) return e.indexOf(r, t);
		}
	for (; t < e.length;) {
		if (g(e[t], r)) return t;
		t += 1;
	}
	return -1;
});
/** @line 2 */
(function D(t, n, r) {
	var e, u;
	if ("function" == typeof t.indexOf)
		switch (typeof n) {
			case "number":
				if (0 === n) {
					for (e = 1 / n; r < t.length;) {
						if (0 === (u = t[r]) && 1 / u === e) return r;
						r += 1;
					}
					return -1;
				}
				if (n != n) {
					for (; r < t.length;) {
						if ("number" == typeof (u = t[r]) && u != u) return r;
						r += 1;
					}
					return -1;
				}
				return t.indexOf(n, r);
			case "string":
			case "boolean":
			case "function":
			case "undefined":
				return t.indexOf(n, r);
			case "object":
				if (null === n) return t.indexOf(n, r);
		}
	for (; r < t.length;) {
		if (R(t[r], n)) return r;
		r += 1;
	}
	return -1;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_isArguments.js
 * @license MIT
 */
/** @line 3 */
(function () {
	return toString.call(arguments) === "[object Arguments]"
		? function _isArguments2(x) {
				return toString.call(x) === "[object Arguments]";
			}
		: function _isArguments2(x) {
				return _has("callee", x);
			};
});
/** @line 3 */
(function () {
	return Xe.call(arguments) === "[object Arguments]"
		? function (r) {
				return Xe.call(r) === "[object Arguments]";
			}
		: function (r) {
				return h("callee", r);
			};
});
/** @line 3 */
(function () {
	return "[object Arguments]" === N.call(arguments)
		? function (t) {
				return "[object Arguments]" === N.call(t);
			}
		: function (t) {
				return I("callee", t);
			};
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_isArrayLike.js
 * @license MIT
 */
/** @line 23 */
(function isArrayLike(x) {
	if (isArray_default(x)) {
		return true;
	}
	if (!x) {
		return false;
	}
	if (typeof x !== "object") {
		return false;
	}
	if (_isString(x)) {
		return false;
	}
	if (x.length === 0) {
		return true;
	}
	if (x.length > 0) {
		return x.hasOwnProperty(0) && x.hasOwnProperty(x.length - 1);
	}
	return false;
});
/** @line 23 */
(function (r) {
	return y(r)
		? !0
		: !r || typeof r != "object" || T(r)
			? !1
			: r.length === 0
				? !0
				: r.length > 0
					? r.hasOwnProperty(0) && r.hasOwnProperty(r.length - 1)
					: !1;
});
/** @line 23 */
(function (t) {
	return (
		!!b(t) ||
		(!(!t || "object" != typeof t || tl(t)) &&
			(0 === t.length || (t.length > 0 && t.hasOwnProperty(0) && t.hasOwnProperty(t.length - 1))))
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_isFunction.js
 * @license MIT
 */
/** @line 1 */
(function tG(t) {
	var n = Object.prototype.toString.call(t);
	return (
		"[object Function]" === n ||
		"[object AsyncFunction]" === n ||
		"[object GeneratorFunction]" === n ||
		"[object AsyncGeneratorFunction]" === n
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_makeFlat.js
 * @license MIT
 */
/** @line 10 */
(function flatt(list) {
	var value, jlen, j;
	var result = [];
	var idx = 0;
	var ilen = list.length;
	while (idx < ilen) {
		if (isArrayLike_default(list[idx])) {
			value = recursive ? flatt(list[idx]) : list[idx];
			j = 0;
			jlen = value.length;
			while (j < jlen) {
				result[result.length] = value[j];
				j += 1;
			}
		} else {
			result[result.length] = list[idx];
		}
		idx += 1;
	}
	return result;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_map.js
 * @license MIT
 */
/** @line 1 */
(function b(e, r) {
	for (var t = 0, o = r.length, n = Array(o); t < o;) ((n[t] = e(r[t])), (t += 1));
	return n;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_modify.js
 * @license MIT
 */
/** @line 16 */
(function Se(e, r, t) {
	if (I(e) && y(t)) {
		var o = [].concat(t);
		return ((o[e] = r(o[e])), o);
	}
	var n = {};
	for (var a in t) n[a] = t[a];
	return ((n[e] = r(n[e])), n);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_objectAssign.js
 * @license MIT
 */
/** @line 4 */
(function _objectAssign(target) {
	if (target == null) {
		throw new TypeError("Cannot convert undefined or null to object");
	}
	var output = Object(target);
	var idx = 1;
	var length3 = arguments.length;
	while (idx < length3) {
		var source = arguments[idx];
		if (source != null) {
			for (var nextKey in source) {
				if (_has(nextKey, source)) {
					output[nextKey] = source[nextKey];
				}
			}
		}
		idx += 1;
	}
	return output;
});
/** @line 4 */
(function Op(e) {
	if (e == null) throw new TypeError("Cannot convert undefined or null to object");
	for (var r = Object(e), t = 1, o = arguments.length; t < o;) {
		var n = arguments[t];
		if (n != null) for (var a in n) h(a, n) && (r[a] = n[a]);
		t += 1;
	}
	return r;
});
/** @line 4 */
(function (t) {
	if (null == t) throw TypeError("Cannot convert undefined or null to object");
	for (var n = Object(t), r = 1, e = arguments.length; r < e;) {
		var u = arguments[r];
		if (null != u) for (var i in u) I(i, u) && (n[i] = u[i]);
		r += 1;
	}
	return n;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_path.js
 * @license MIT
 */
/** @line 3 */
(function z(e, r) {
	for (var t = r, o = 0; o < e.length; o += 1) {
		if (t == null) return;
		var n = e[o];
		I(n) ? (t = k(n, t)) : (t = t[n]);
	}
	return t;
});
/** @line 3 */
(function r6(t, n) {
	for (var r = n, e = 0; e < t.length; e += 1) {
		if (null == r) return;
		var u = t[e];
		r = to(u) ? tc(u, r) : r[u];
	}
	return r;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_quote.js
 * @license MIT
 */
/** @line 1 */
(function V(t) {
	return (
		'"' +
		t
			.replace(/\\/g, "\\\\")
			.replace(/[\b]/g, "\\b")
			.replace(/\f/g, "\\f")
			.replace(/\n/g, "\\n")
			.replace(/\r/g, "\\r")
			.replace(/\t/g, "\\t")
			.replace(/\v/g, "\\v")
			.replace(/\0/g, "\\0")
			.replace(/"/g, '\\"') +
		'"'
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_reduce.js
 * @license MIT
 */
/** @line 3 */
(function _iterableReduce(reducer, acc, iter) {
	var step = iter.next();
	while (!step.done) {
		acc = reducer(acc, step.value);
		step = iter.next();
	}
	return acc;
});
/** @line 3 */
(function mi(e, r, t) {
	for (var o = t.next(); !o.done;) ((r = e(r, o.value)), (o = t.next()));
	return r;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_stepCat.js
 * @license MIT
 */
/** @line 28 */
(function Oe(e) {
	if (cr(e)) return e;
	if (Y(e)) return Ip;
	if (typeof e == "string") return Np;
	if (typeof e == "object") return kp;
	throw new Error("Cannot create transformer for " + e);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_toISOString.js
 * @license MIT
 */
/** @line 9 */
(function _toISOString3(d) {
	return (
		d.getUTCFullYear() +
		"-" +
		pad(d.getUTCMonth() + 1) +
		"-" +
		pad(d.getUTCDate()) +
		"T" +
		pad(d.getUTCHours()) +
		":" +
		pad(d.getUTCMinutes()) +
		":" +
		pad(d.getUTCSeconds()) +
		"." +
		(d.getUTCMilliseconds() / 1e3).toFixed(3).slice(2, 5) +
		"Z"
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_toPairs.js
 * @license MIT
 */
/** @line 2 */
(function Vr(e) {
	var r = [];
	for (var t in e) h(t, e) && (r[r.length] = [t, e[t]]);
	return r;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_toString.js
 * @license MIT
 */
/** @line 7 */
(function vr(e, r) {
	var t = function (i) {
			var m = r.concat([e]);
			return $(i, m) ? "<Circular>" : vr(i, m);
		},
		o = function (a, i) {
			return b(function (m) {
				return Er(m) + ": " + t(a[m]);
			}, i.slice().sort());
		};
	switch (Object.prototype.toString.call(e)) {
		case "[object Arguments]":
			return "(function() { return arguments; }(" + b(t, e).join(", ") + "))";
		case "[object Array]":
			return (
				"[" +
				b(t, e)
					.concat(
						o(
							e,
							rr(function (a) {
								return /^\d+$/.test(a);
							}, w(e)),
						),
					)
					.join(", ") +
				"]"
			);
		case "[object Boolean]":
			return typeof e == "object" ? "new Boolean(" + t(e.valueOf()) + ")" : e.toString();
		case "[object Date]":
			return "new Date(" + (isNaN(e.valueOf()) ? t(NaN) : Er(Ce(e))) + ")";
		case "[object Map]":
			return "new Map(" + t(Array.from(e)) + ")";
		case "[object Null]":
			return "null";
		case "[object Number]":
			return typeof e == "object"
				? "new Number(" + t(e.valueOf()) + ")"
				: 1 / e === -1 / 0
					? "-0"
					: e.toString(10);
		case "[object Set]":
			return "new Set(" + t(Array.from(e).sort()) + ")";
		case "[object String]":
			return typeof e == "object" ? "new String(" + t(e.valueOf()) + ")" : Er(e);
		case "[object Undefined]":
			return "undefined";
		default:
			if (typeof e.toString == "function") {
				var n = e.toString();
				if (n !== "[object Object]") return n;
			}
			return "{" + o(e, w(e)).join(", ") + "}";
	}
});
/** @line 14 */
(function (obj, keys4) {
	return _map(function (k) {
		return _quote(k) + ": " + recur(obj[k]);
	}, keys4.slice().sort());
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xArrayReduce.js
 * @license MIT
 */
/** @line 1 */
(function Tr(e, r, t) {
	for (var o = 0, n = t.length; o < n;) {
		if (((r = e["@@transducer/step"](r, t[o])), r && r["@@transducer/reduced"])) {
			r = r["@@transducer/value"];
			break;
		}
		o += 1;
	}
	return e["@@transducer/result"](r);
});
/** @line 1 */
(function td(t, n, r) {
	for (var e = 0, u = r.length; e < u;) {
		if ((n = t["@@transducer/step"](n, r[e])) && n["@@transducer/reduced"]) {
			n = n["@@transducer/value"];
			break;
		}
		e += 1;
	}
	return t["@@transducer/result"](n);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xReduce.js
 * @license MIT
 */
/** @line 4 */
(function _xIterableReduce(xf, acc, iter) {
	var step = iter.next();
	while (!step.done) {
		acc = xf["@@transducer/step"](acc, step.value);
		if (acc && acc["@@transducer/reduced"]) {
			acc = acc["@@transducer/value"];
			break;
		}
		step = iter.next();
	}
	return xf["@@transducer/result"](acc);
});
/** @line 4 */
(function $u(e, r, t) {
	for (var o = t.next(); !o.done;) {
		if (((r = e["@@transducer/step"](r, o.value)), r && r["@@transducer/reduced"])) {
			r = r["@@transducer/value"];
			break;
		}
		o = t.next();
	}
	return e["@@transducer/result"](r);
});
/** @line 4 */
(function (t, n, r) {
	for (var e = r.next(); !e.done;) {
		if ((n = t["@@transducer/step"](n, e.value)) && n["@@transducer/reduced"]) {
			n = n["@@transducer/value"];
			break;
		}
		e = r.next();
	}
	return t["@@transducer/result"](n);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xall.js
 * @license MIT
 */
/** @line 3 */
(function () {
	function XAll2(f, xf) {
		this.xf = xf;
		this.f = f;
		this.all = true;
	}
	XAll2.prototype["@@transducer/init"] = xfBase_default.init;
	XAll2.prototype["@@transducer/result"] = function (result) {
		if (this.all) {
			result = this.xf["@@transducer/step"](result, true);
		}
		return this.xf["@@transducer/result"](result);
	};
	XAll2.prototype["@@transducer/step"] = function (result, input) {
		if (!this.f(input)) {
			this.all = false;
			result = _reduced(this.xf["@@transducer/step"](result, false));
		}
		return result;
	};
	return XAll2;
});
/** @line 3 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.f = r), (this.all = !0));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = function (r) {
			return (
				this.all && (r = this.xf["@@transducer/step"](r, !0)), this.xf["@@transducer/result"](r)
			);
		}),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return (this.f(t) || ((this.all = !1), (r = S(this.xf["@@transducer/step"](r, !1)))), r);
		}),
		e
	);
});
/** @line 16 */
(function (result, input) {
	if (!this.f(input)) {
		this.all = false;
		result = _reduced(this.xf["@@transducer/step"](result, false));
	}
	return result;
});
/** @line 16 */
(function (r, t) {
	return (this.f(t) || ((this.all = !1), (r = S(this.xf["@@transducer/step"](r, !1)))), r);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xany.js
 * @license MIT
 */
/** @line 3 */
(function () {
	function XAny2(f, xf) {
		this.xf = xf;
		this.f = f;
		this.any = false;
	}
	XAny2.prototype["@@transducer/init"] = xfBase_default.init;
	XAny2.prototype["@@transducer/result"] = function (result) {
		if (!this.any) {
			result = this.xf["@@transducer/step"](result, false);
		}
		return this.xf["@@transducer/result"](result);
	};
	XAny2.prototype["@@transducer/step"] = function (result, input) {
		if (this.f(input)) {
			this.any = true;
			result = _reduced(this.xf["@@transducer/step"](result, true));
		}
		return result;
	};
	return XAny2;
});
/** @line 3 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.f = r), (this.any = !1));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = function (r) {
			return (
				this.any || (r = this.xf["@@transducer/step"](r, !1)), this.xf["@@transducer/result"](r)
			);
		}),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return (this.f(t) && ((this.any = !0), (r = S(this.xf["@@transducer/step"](r, !0)))), r);
		}),
		e
	);
});
/** @line 16 */
(function (result, input) {
	if (this.f(input)) {
		this.any = true;
		result = _reduced(this.xf["@@transducer/step"](result, true));
	}
	return result;
});
/** @line 16 */
(function (r, t) {
	return (this.f(t) && ((this.any = !0), (r = S(this.xf["@@transducer/step"](r, !0)))), r);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xaperture.js
 * @license MIT
 */
/** @line 3 */
(function () {
	function XAperture2(n, xf) {
		this.xf = xf;
		this.pos = 0;
		this.full = false;
		this.acc = new Array(n);
	}
	XAperture2.prototype["@@transducer/init"] = xfBase_default.init;
	XAperture2.prototype["@@transducer/result"] = function (result) {
		this.acc = null;
		return this.xf["@@transducer/result"](result);
	};
	XAperture2.prototype["@@transducer/step"] = function (result, input) {
		this.store(input);
		return this.full ? this.xf["@@transducer/step"](result, this.getCopy()) : result;
	};
	XAperture2.prototype.store = function (input) {
		this.acc[this.pos] = input;
		this.pos += 1;
		if (this.pos === this.acc.length) {
			this.pos = 0;
			this.full = true;
		}
	};
	XAperture2.prototype.getCopy = function () {
		return _concat(
			Array.prototype.slice.call(this.acc, this.pos),
			Array.prototype.slice.call(this.acc, 0, this.pos),
		);
	};
	return XAperture2;
});
/** @line 3 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.pos = 0), (this.full = !1), (this.acc = new Array(r)));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = function (r) {
			return ((this.acc = null), this.xf["@@transducer/result"](r));
		}),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return (this.store(t), this.full ? this.xf["@@transducer/step"](r, this.getCopy()) : r);
		}),
		(e.prototype.store = function (r) {
			((this.acc[this.pos] = r),
				(this.pos += 1),
				this.pos === this.acc.length && ((this.pos = 0), (this.full = !0)));
		}),
		(e.prototype.getCopy = function () {
			return _(
				Array.prototype.slice.call(this.acc, this.pos),
				Array.prototype.slice.call(this.acc, 0, this.pos),
			);
		}),
		e
	);
});
/** @line 3 */
(function () {
	function t(t, n) {
		((this.xf = n), (this.pos = 0), (this.full = !1), (this.acc = Array(t)));
	}
	return (
		(t.prototype["@@transducer/init"] = j.init),
		(t.prototype["@@transducer/result"] = function (t) {
			return ((this.acc = null), this.xf["@@transducer/result"](t));
		}),
		(t.prototype["@@transducer/step"] = function (t, n) {
			return (this.store(n), this.full ? this.xf["@@transducer/step"](t, this.getCopy()) : t);
		}),
		(t.prototype.store = function (t) {
			((this.acc[this.pos] = t),
				(this.pos += 1),
				this.pos === this.acc.length && ((this.pos = 0), (this.full = !0)));
		}),
		(t.prototype.getCopy = function () {
			return l(
				Array.prototype.slice.call(this.acc, this.pos),
				Array.prototype.slice.call(this.acc, 0, this.pos),
			);
		}),
		t
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xdrop.js
 * @license MIT
 */
/** @line 2 */
(function () {
	function XDrop2(n, xf) {
		this.xf = xf;
		this.n = n;
	}
	XDrop2.prototype["@@transducer/init"] = xfBase_default.init;
	XDrop2.prototype["@@transducer/result"] = xfBase_default.result;
	XDrop2.prototype["@@transducer/step"] = function (result, input) {
		if (this.n > 0) {
			this.n -= 1;
			return result;
		}
		return this.xf["@@transducer/step"](result, input);
	};
	return XDrop2;
});
/** @line 2 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.n = r));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = s.result),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return this.n > 0 ? ((this.n -= 1), r) : this.xf["@@transducer/step"](r, t);
		}),
		e
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xdropLast.js
 * @license MIT
 */
/** @line 2 */
(function () {
	function XDropLast2(n, xf) {
		if (n <= 0) {
			return xf;
		}
		this.xf = xf;
		this.pos = 0;
		this.full = false;
		this.acc = new Array(n);
	}
	XDropLast2.prototype["@@transducer/init"] = xfBase_default.init;
	XDropLast2.prototype["@@transducer/result"] = function (result) {
		this.acc = null;
		return this.xf["@@transducer/result"](result);
	};
	XDropLast2.prototype["@@transducer/step"] = function (result, input) {
		if (this.full) {
			result = this.xf["@@transducer/step"](result, this.acc[this.pos]);
		}
		this.store(input);
		return result;
	};
	XDropLast2.prototype.store = function (input) {
		this.acc[this.pos] = input;
		this.pos += 1;
		if (this.pos === this.acc.length) {
			this.pos = 0;
			this.full = true;
		}
	};
	return XDropLast2;
});
/** @line 2 */
(function () {
	function e(r, t) {
		if (r <= 0) return t;
		((this.xf = t), (this.pos = 0), (this.full = !1), (this.acc = new Array(r)));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = function (r) {
			return ((this.acc = null), this.xf["@@transducer/result"](r));
		}),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return (
				this.full && (r = this.xf["@@transducer/step"](r, this.acc[this.pos])), this.store(t), r
			);
		}),
		(e.prototype.store = function (r) {
			((this.acc[this.pos] = r),
				(this.pos += 1),
				this.pos === this.acc.length && ((this.pos = 0), (this.full = !0)));
		}),
		e
	);
});
/** @line 2 */
(function () {
	function t(t, n) {
		if (t <= 0) return n;
		((this.xf = n), (this.pos = 0), (this.full = !1), (this.acc = Array(t)));
	}
	return (
		(t.prototype["@@transducer/init"] = j.init),
		(t.prototype["@@transducer/result"] = function (t) {
			return ((this.acc = null), this.xf["@@transducer/result"](t));
		}),
		(t.prototype["@@transducer/step"] = function (t, n) {
			return (
				this.full && (t = this.xf["@@transducer/step"](t, this.acc[this.pos])), this.store(n), t
			);
		}),
		(t.prototype.store = function (t) {
			((this.acc[this.pos] = t),
				(this.pos += 1),
				this.pos === this.acc.length && ((this.pos = 0), (this.full = !0)));
		}),
		t
	);
});
/** @line 3 */
(function XDropLast2(n, xf) {
	if (n <= 0) {
		return xf;
	}
	this.xf = xf;
	this.pos = 0;
	this.full = false;
	this.acc = new Array(n);
});
/** @line 3 */
(function e(r, t) {
	if (r <= 0) return t;
	((this.xf = t), (this.pos = 0), (this.full = !1), (this.acc = new Array(r)));
});
/** @line 3 */
(function t(t, n) {
	if (t <= 0) return n;
	((this.xf = n), (this.pos = 0), (this.full = !1), (this.acc = Array(t)));
});
/** @line 17 */
(function (result, input) {
	if (this.full) {
		result = this.xf["@@transducer/step"](result, this.acc[this.pos]);
	}
	this.store(input);
	return result;
});
/** @line 17 */
(function (r, t) {
	return (this.full && (r = this.xf["@@transducer/step"](r, this.acc[this.pos])), this.store(t), r);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xdropLastWhile.js
 * @license MIT
 */
/** @line 3 */
(function () {
	function XDropLastWhile2(fn, xf) {
		this.f = fn;
		this.retained = [];
		this.xf = xf;
	}
	XDropLastWhile2.prototype["@@transducer/init"] = xfBase_default.init;
	XDropLastWhile2.prototype["@@transducer/result"] = function (result) {
		this.retained = null;
		return this.xf["@@transducer/result"](result);
	};
	XDropLastWhile2.prototype["@@transducer/step"] = function (result, input) {
		return this.f(input) ? this.retain(result, input) : this.flush(result, input);
	};
	XDropLastWhile2.prototype.flush = function (result, input) {
		result = xReduce_default(this.xf, result, this.retained);
		this.retained = [];
		return this.xf["@@transducer/step"](result, input);
	};
	XDropLastWhile2.prototype.retain = function (result, input) {
		this.retained.push(input);
		return result;
	};
	return XDropLastWhile2;
});
/** @line 17 */
(function (result, input) {
	result = xReduce_default(this.xf, result, this.retained);
	this.retained = [];
	return this.xf["@@transducer/step"](result, input);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xdropRepeatsWith.js
 * @license MIT
 */
/** @line 2 */
(function () {
	function XDropRepeatsWith2(pred, xf) {
		this.xf = xf;
		this.pred = pred;
		this.lastValue = void 0;
		this.seenFirstValue = false;
	}
	XDropRepeatsWith2.prototype["@@transducer/init"] = xfBase_default.init;
	XDropRepeatsWith2.prototype["@@transducer/result"] = xfBase_default.result;
	XDropRepeatsWith2.prototype["@@transducer/step"] = function (result, input) {
		var sameAsLast = false;
		if (!this.seenFirstValue) {
			this.seenFirstValue = true;
		} else if (this.pred(this.lastValue, input)) {
			sameAsLast = true;
		}
		this.lastValue = input;
		return sameAsLast ? result : this.xf["@@transducer/step"](result, input);
	};
	return XDropRepeatsWith2;
});
/** @line 2 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.pred = r), (this.lastValue = void 0), (this.seenFirstValue = !1));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = s.result),
		(e.prototype["@@transducer/step"] = function (r, t) {
			var o = !1;
			return (
				this.seenFirstValue ? this.pred(this.lastValue, t) && (o = !0) : (this.seenFirstValue = !0),
				(this.lastValue = t),
				o ? r : this.xf["@@transducer/step"](r, t)
			);
		}),
		e
	);
});
/** @line 11 */
(function (result, input) {
	var sameAsLast = false;
	if (!this.seenFirstValue) {
		this.seenFirstValue = true;
	} else if (this.pred(this.lastValue, input)) {
		sameAsLast = true;
	}
	this.lastValue = input;
	return sameAsLast ? result : this.xf["@@transducer/step"](result, input);
});
/** @line 11 */
(function (r, t) {
	var o = !1;
	return (
		this.seenFirstValue ? this.pred(this.lastValue, t) && (o = !0) : (this.seenFirstValue = !0),
		(this.lastValue = t),
		o ? r : this.xf["@@transducer/step"](r, t)
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xdropWhile.js
 * @license MIT
 */
/** @line 2 */
(function () {
	function XDropWhile2(f, xf) {
		this.xf = xf;
		this.f = f;
	}
	XDropWhile2.prototype["@@transducer/init"] = xfBase_default.init;
	XDropWhile2.prototype["@@transducer/result"] = xfBase_default.result;
	XDropWhile2.prototype["@@transducer/step"] = function (result, input) {
		if (this.f) {
			if (this.f(input)) {
				return result;
			}
			this.f = null;
		}
		return this.xf["@@transducer/step"](result, input);
	};
	return XDropWhile2;
});
/** @line 2 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.f = r));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = s.result),
		(e.prototype["@@transducer/step"] = function (r, t) {
			if (this.f) {
				if (this.f(t)) return r;
				this.f = null;
			}
			return this.xf["@@transducer/step"](r, t);
		}),
		e
	);
});
/** @line 9 */
(function (result, input) {
	if (this.f) {
		if (this.f(input)) {
			return result;
		}
		this.f = null;
	}
	return this.xf["@@transducer/step"](result, input);
});
/** @line 9 */
(function (r, t) {
	if (this.f) {
		if (this.f(t)) return r;
		this.f = null;
	}
	return this.xf["@@transducer/step"](r, t);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xfilter.js
 * @license MIT
 */
/** @line 2 */
(function () {
	function XFilter2(f, xf) {
		this.xf = xf;
		this.f = f;
	}
	XFilter2.prototype["@@transducer/init"] = xfBase_default.init;
	XFilter2.prototype["@@transducer/result"] = xfBase_default.result;
	XFilter2.prototype["@@transducer/step"] = function (result, input) {
		return this.f(input) ? this.xf["@@transducer/step"](result, input) : result;
	};
	return XFilter2;
});
/** @line 2 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.f = r));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = s.result),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return this.f(t) ? this.xf["@@transducer/step"](r, t) : r;
		}),
		e
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xfind.js
 * @license MIT
 */
/** @line 3 */
(function () {
	function XFind2(f, xf) {
		this.xf = xf;
		this.f = f;
		this.found = false;
	}
	XFind2.prototype["@@transducer/init"] = xfBase_default.init;
	XFind2.prototype["@@transducer/result"] = function (result) {
		if (!this.found) {
			result = this.xf["@@transducer/step"](result, void 0);
		}
		return this.xf["@@transducer/result"](result);
	};
	XFind2.prototype["@@transducer/step"] = function (result, input) {
		if (this.f(input)) {
			this.found = true;
			result = _reduced(this.xf["@@transducer/step"](result, input));
		}
		return result;
	};
	return XFind2;
});
/** @line 3 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.f = r), (this.found = !1));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = function (r) {
			return (
				this.found || (r = this.xf["@@transducer/step"](r, void 0)),
				this.xf["@@transducer/result"](r)
			);
		}),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return (this.f(t) && ((this.found = !0), (r = S(this.xf["@@transducer/step"](r, t)))), r);
		}),
		e
	);
});
/** @line 10 */
(function (result) {
	if (!this.found) {
		result = this.xf["@@transducer/step"](result, void 0);
	}
	return this.xf["@@transducer/result"](result);
});
/** @line 16 */
(function (result, input) {
	if (this.f(input)) {
		this.found = true;
		result = _reduced(this.xf["@@transducer/step"](result, input));
	}
	return result;
});
/** @line 16 */
(function (r, t) {
	return (this.f(t) && ((this.found = !0), (r = S(this.xf["@@transducer/step"](r, t)))), r);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xfindIndex.js
 * @license MIT
 */
/** @line 3 */
(function () {
	function XFindIndex2(f, xf) {
		this.xf = xf;
		this.f = f;
		this.idx = -1;
		this.found = false;
	}
	XFindIndex2.prototype["@@transducer/init"] = xfBase_default.init;
	XFindIndex2.prototype["@@transducer/result"] = function (result) {
		if (!this.found) {
			result = this.xf["@@transducer/step"](result, -1);
		}
		return this.xf["@@transducer/result"](result);
	};
	XFindIndex2.prototype["@@transducer/step"] = function (result, input) {
		this.idx += 1;
		if (this.f(input)) {
			this.found = true;
			result = _reduced(this.xf["@@transducer/step"](result, this.idx));
		}
		return result;
	};
	return XFindIndex2;
});
/** @line 3 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.f = r), (this.idx = -1), (this.found = !1));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = function (r) {
			return (
				this.found || (r = this.xf["@@transducer/step"](r, -1)), this.xf["@@transducer/result"](r)
			);
		}),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return (
				(this.idx += 1),
				this.f(t) && ((this.found = !0), (r = S(this.xf["@@transducer/step"](r, this.idx)))),
				r
			);
		}),
		e
	);
});
/** @line 11 */
(function (result) {
	if (!this.found) {
		result = this.xf["@@transducer/step"](result, -1);
	}
	return this.xf["@@transducer/result"](result);
});
/** @line 17 */
(function (result, input) {
	this.idx += 1;
	if (this.f(input)) {
		this.found = true;
		result = _reduced(this.xf["@@transducer/step"](result, this.idx));
	}
	return result;
});
/** @line 17 */
(function (r, t) {
	return (
		(this.idx += 1),
		this.f(t) && ((this.found = !0), (r = S(this.xf["@@transducer/step"](r, this.idx)))),
		r
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xfindLast.js
 * @license MIT
 */
/** @line 2 */
(function () {
	function XFindLast2(f, xf) {
		this.xf = xf;
		this.f = f;
	}
	XFindLast2.prototype["@@transducer/init"] = xfBase_default.init;
	XFindLast2.prototype["@@transducer/result"] = function (result) {
		return this.xf["@@transducer/result"](this.xf["@@transducer/step"](result, this.last));
	};
	XFindLast2.prototype["@@transducer/step"] = function (result, input) {
		if (this.f(input)) {
			this.last = input;
		}
		return result;
	};
	return XFindLast2;
});
/** @line 2 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.f = r));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = function (r) {
			return this.xf["@@transducer/result"](this.xf["@@transducer/step"](r, this.last));
		}),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return (this.f(t) && (this.last = t), r);
		}),
		e
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xfindLastIndex.js
 * @license MIT
 */
/** @line 2 */
(function () {
	function XFindLastIndex2(f, xf) {
		this.xf = xf;
		this.f = f;
		this.idx = -1;
		this.lastIdx = -1;
	}
	XFindLastIndex2.prototype["@@transducer/init"] = xfBase_default.init;
	XFindLastIndex2.prototype["@@transducer/result"] = function (result) {
		return this.xf["@@transducer/result"](this.xf["@@transducer/step"](result, this.lastIdx));
	};
	XFindLastIndex2.prototype["@@transducer/step"] = function (result, input) {
		this.idx += 1;
		if (this.f(input)) {
			this.lastIdx = this.idx;
		}
		return result;
	};
	return XFindLastIndex2;
});
/** @line 2 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.f = r), (this.idx = -1), (this.lastIdx = -1));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = function (r) {
			return this.xf["@@transducer/result"](this.xf["@@transducer/step"](r, this.lastIdx));
		}),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return ((this.idx += 1), this.f(t) && (this.lastIdx = this.idx), r);
		}),
		e
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xmap.js
 * @license MIT
 */
/** @line 2 */
(function () {
	function XMap2(f, xf) {
		this.xf = xf;
		this.f = f;
	}
	XMap2.prototype["@@transducer/init"] = xfBase_default.init;
	XMap2.prototype["@@transducer/result"] = xfBase_default.result;
	XMap2.prototype["@@transducer/step"] = function (result, input) {
		return this.xf["@@transducer/step"](result, this.f(input));
	};
	return XMap2;
});
/** @line 2 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.f = r));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = s.result),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return this.xf["@@transducer/step"](r, this.f(t));
		}),
		e
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xpromap.js
 * @license MIT
 */
/** @line 3 */
(function () {
	function XPromap2(f, g, xf) {
		this.xf = xf;
		this.f = f;
		this.g = g;
	}
	XPromap2.prototype["@@transducer/init"] = xfBase_default.init;
	XPromap2.prototype["@@transducer/result"] = xfBase_default.result;
	XPromap2.prototype["@@transducer/step"] = function (result, input) {
		return this.xf["@@transducer/step"](result, _promap(this.f, this.g, input));
	};
	return XPromap2;
});
/** @line 3 */
(function () {
	function e(r, t, o) {
		((this.xf = o), (this.f = r), (this.g = t));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = s.result),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return this.xf["@@transducer/step"](r, Hr(this.f, this.g, t));
		}),
		e
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xreduceBy.js
 * @license MIT
 */
/** @line 4 */
(function () {
	function XReduceBy2(valueFn, valueAcc, keyFn, xf) {
		this.valueFn = valueFn;
		this.valueAcc = valueAcc;
		this.keyFn = keyFn;
		this.xf = xf;
		this.inputs = {};
	}
	XReduceBy2.prototype["@@transducer/init"] = xfBase_default.init;
	XReduceBy2.prototype["@@transducer/result"] = function (result) {
		var key;
		for (key in this.inputs) {
			if (_has(key, this.inputs)) {
				result = this.xf["@@transducer/step"](result, this.inputs[key]);
				if (result["@@transducer/reduced"]) {
					result = result["@@transducer/value"];
					break;
				}
			}
		}
		this.inputs = null;
		return this.xf["@@transducer/result"](result);
	};
	XReduceBy2.prototype["@@transducer/step"] = function (result, input) {
		var key = this.keyFn(input);
		this.inputs[key] = this.inputs[key] || [key, _clone(this.valueAcc, false)];
		this.inputs[key][1] = this.valueFn(this.inputs[key][1], input);
		return result;
	};
	return XReduceBy2;
});
/** @line 4 */
(function () {
	function e(r, t, o, n) {
		((this.valueFn = r), (this.valueAcc = t), (this.keyFn = o), (this.xf = n), (this.inputs = {}));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = function (r) {
			var t;
			for (t in this.inputs)
				if (
					h(t, this.inputs) &&
					((r = this.xf["@@transducer/step"](r, this.inputs[t])), r["@@transducer/reduced"])
				) {
					r = r["@@transducer/value"];
					break;
				}
			return ((this.inputs = null), this.xf["@@transducer/result"](r));
		}),
		(e.prototype["@@transducer/step"] = function (r, t) {
			var o = this.keyFn(t);
			return (
				(this.inputs[o] = this.inputs[o] || [o, nr(this.valueAcc, !1)]),
				(this.inputs[o][1] = this.valueFn(this.inputs[o][1], t)),
				r
			);
		}),
		e
	);
});
/** @line 4 */
(function () {
	function t(t, n, r, e) {
		((this.valueFn = t), (this.valueAcc = n), (this.keyFn = r), (this.xf = e), (this.inputs = {}));
	}
	return (
		(t.prototype["@@transducer/init"] = j.init),
		(t.prototype["@@transducer/result"] = function (t) {
			var n;
			for (n in this.inputs)
				if (
					I(n, this.inputs) &&
					(t = this.xf["@@transducer/step"](t, this.inputs[n]))["@@transducer/reduced"]
				) {
					t = t["@@transducer/value"];
					break;
				}
			return ((this.inputs = null), this.xf["@@transducer/result"](t));
		}),
		(t.prototype["@@transducer/step"] = function (t, n) {
			var r = this.keyFn(n);
			return (
				(this.inputs[r] = this.inputs[r] || [r, t5(this.valueAcc, !1)]),
				(this.inputs[r][1] = this.valueFn(this.inputs[r][1], n)),
				t
			);
		}),
		t
	);
});
/** @line 5 */
(function XReduceBy2(valueFn, valueAcc, keyFn, xf) {
	this.valueFn = valueFn;
	this.valueAcc = valueAcc;
	this.keyFn = keyFn;
	this.xf = xf;
	this.inputs = {};
});
/** @line 13 */
(function (result) {
	var key;
	for (key in this.inputs) {
		if (_has(key, this.inputs)) {
			result = this.xf["@@transducer/step"](result, this.inputs[key]);
			if (result["@@transducer/reduced"]) {
				result = result["@@transducer/value"];
				break;
			}
		}
	}
	this.inputs = null;
	return this.xf["@@transducer/result"](result);
});
/** @line 13 */
(function (r) {
	var t;
	for (t in this.inputs)
		if (
			h(t, this.inputs) &&
			((r = this.xf["@@transducer/step"](r, this.inputs[t])), r["@@transducer/reduced"])
		) {
			r = r["@@transducer/value"];
			break;
		}
	return ((this.inputs = null), this.xf["@@transducer/result"](r));
});
/** @line 13 */
(function (t) {
	var n;
	for (n in this.inputs)
		if (
			I(n, this.inputs) &&
			(t = this.xf["@@transducer/step"](t, this.inputs[n]))["@@transducer/reduced"]
		) {
			t = t["@@transducer/value"];
			break;
		}
	return ((this.inputs = null), this.xf["@@transducer/result"](t));
});
/** @line 27 */
(function (result, input) {
	var key = this.keyFn(input);
	this.inputs[key] = this.inputs[key] || [key, _clone(this.valueAcc, false)];
	this.inputs[key][1] = this.valueFn(this.inputs[key][1], input);
	return result;
});
/** @line 27 */
(function (r, t) {
	var o = this.keyFn(t);
	return (
		(this.inputs[o] = this.inputs[o] || [o, nr(this.valueAcc, !1)]),
		(this.inputs[o][1] = this.valueFn(this.inputs[o][1], t)),
		r
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xscan.js
 * @license MIT
 */
/** @line 5 */
(function () {
	function XScan2(reducer, acc, xf) {
		this.xf = xf;
		this.f = reducer;
		this.acc = acc;
	}
	XScan2.prototype[tInit2] = function () {
		return this.xf[tStep2](this.xf[tInit2](), this.acc);
	};
	XScan2.prototype["@@transducer/result"] = xfBase_default.result;
	XScan2.prototype[tStep2] = function (result, input) {
		if (result["@@transducer/reduced"]) {
			return result;
		}
		this.acc = this.f(this.acc, input);
		return this.xf[tStep2](result, this.acc);
	};
	return XScan2;
});
/** @line 5 */
(function () {
	function e(r, t, o) {
		((this.xf = o), (this.f = r), (this.acc = t));
	}
	return (
		(e.prototype[wa] = function () {
			return this.xf[Ne](this.xf[wa](), this.acc);
		}),
		(e.prototype["@@transducer/result"] = s.result),
		(e.prototype[Ne] = function (r, t) {
			return r["@@transducer/reduced"]
				? r
				: ((this.acc = this.f(this.acc, t)), this.xf[Ne](r, this.acc));
		}),
		e
	);
});
/** @line 15 */
(function (result, input) {
	if (result["@@transducer/reduced"]) {
		return result;
	}
	this.acc = this.f(this.acc, input);
	return this.xf[tStep2](result, this.acc);
});
/** @line 15 */
(function (r, t) {
	return r["@@transducer/reduced"]
		? r
		: ((this.acc = this.f(this.acc, t)), this.xf[Ne](r, this.acc));
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xtake.js
 * @license MIT
 */
/** @line 3 */
(function () {
	function XTake2(n, xf) {
		this.xf = xf;
		this.n = n;
		this.i = 0;
	}
	XTake2.prototype["@@transducer/init"] = xfBase_default.init;
	XTake2.prototype["@@transducer/result"] = xfBase_default.result;
	XTake2.prototype["@@transducer/step"] = function (result, input) {
		this.i += 1;
		var ret = this.n === 0 ? result : this.xf["@@transducer/step"](result, input);
		return this.n >= 0 && this.i >= this.n ? _reduced(ret) : ret;
	};
	return XTake2;
});
/** @line 3 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.n = r), (this.i = 0));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = s.result),
		(e.prototype["@@transducer/step"] = function (r, t) {
			this.i += 1;
			var o = this.n === 0 ? r : this.xf["@@transducer/step"](r, t);
			return this.n >= 0 && this.i >= this.n ? S(o) : o;
		}),
		e
	);
});
/** @line 3 */
(function () {
	function t(t, n) {
		((this.xf = n), (this.n = t), (this.i = 0));
	}
	return (
		(t.prototype["@@transducer/init"] = j.init),
		(t.prototype["@@transducer/result"] = j.result),
		(t.prototype["@@transducer/step"] = function (t, n) {
			this.i += 1;
			var r = 0 === this.n ? t : this.xf["@@transducer/step"](t, n);
			return this.n >= 0 && this.i >= this.n ? A(r) : r;
		}),
		t
	);
});
/** @line 11 */
(function (result, input) {
	this.i += 1;
	var ret = this.n === 0 ? result : this.xf["@@transducer/step"](result, input);
	return this.n >= 0 && this.i >= this.n ? _reduced(ret) : ret;
});
/** @line 11 */
(function (t, n) {
	this.i += 1;
	var r = 0 === this.n ? t : this.xf["@@transducer/step"](t, n);
	return this.n >= 0 && this.i >= this.n ? A(r) : r;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xtakeWhile.js
 * @license MIT
 */
/** @line 3 */
(function () {
	function XTakeWhile2(f, xf) {
		this.xf = xf;
		this.f = f;
	}
	XTakeWhile2.prototype["@@transducer/init"] = xfBase_default.init;
	XTakeWhile2.prototype["@@transducer/result"] = xfBase_default.result;
	XTakeWhile2.prototype["@@transducer/step"] = function (result, input) {
		return this.f(input) ? this.xf["@@transducer/step"](result, input) : _reduced(result);
	};
	return XTakeWhile2;
});
/** @line 3 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.f = r));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = s.result),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return this.f(t) ? this.xf["@@transducer/step"](r, t) : S(r);
		}),
		e
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xtap.js
 * @license MIT
 */
/** @line 2 */
(function () {
	function XTap2(f, xf) {
		this.xf = xf;
		this.f = f;
	}
	XTap2.prototype["@@transducer/init"] = xfBase_default.init;
	XTap2.prototype["@@transducer/result"] = xfBase_default.result;
	XTap2.prototype["@@transducer/step"] = function (result, input) {
		this.f(input);
		return this.xf["@@transducer/step"](result, input);
	};
	return XTap2;
});
/** @line 2 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.f = r));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = s.result),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return (this.f(t), this.xf["@@transducer/step"](r, t));
		}),
		e
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xuniqBy.js
 * @license MIT
 */
/** @line 3 */
(function () {
	function XUniqBy2(f, xf) {
		this.xf = xf;
		this.f = f;
		this.set = new Set_default();
	}
	XUniqBy2.prototype["@@transducer/init"] = xfBase_default.init;
	XUniqBy2.prototype["@@transducer/result"] = xfBase_default.result;
	XUniqBy2.prototype["@@transducer/step"] = function (result, input) {
		return this.set.add(this.f(input)) ? this.xf["@@transducer/step"](result, input) : result;
	};
	return XUniqBy2;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xuniqWith.js
 * @license MIT
 */
/** @line 3 */
(function () {
	function XUniqWith2(pred, xf) {
		this.xf = xf;
		this.pred = pred;
		this.items = [];
	}
	XUniqWith2.prototype["@@transducer/init"] = xfBase_default.init;
	XUniqWith2.prototype["@@transducer/result"] = xfBase_default.result;
	XUniqWith2.prototype["@@transducer/step"] = function (result, input) {
		if (_includesWith(this.pred, input, this.items)) {
			return result;
		} else {
			this.items.push(input);
			return this.xf["@@transducer/step"](result, input);
		}
	};
	return XUniqWith2;
});
/** @line 3 */
(function () {
	function e(r, t) {
		((this.xf = t), (this.pred = r), (this.items = []));
	}
	return (
		(e.prototype["@@transducer/init"] = s.init),
		(e.prototype["@@transducer/result"] = s.result),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return E(this.pred, t, this.items)
				? r
				: (this.items.push(t), this.xf["@@transducer/step"](r, t));
		}),
		e
	);
});
/** @line 11 */
(function (result, input) {
	if (_includesWith(this.pred, input, this.items)) {
		return result;
	} else {
		this.items.push(input);
		return this.xf["@@transducer/step"](result, input);
	}
});
/** @line 11 */
(function (r, t) {
	return E(this.pred, t, this.items) ? r : (this.items.push(t), this.xf["@@transducer/step"](r, t));
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/internal/_xwrap.js
 * @license MIT
 */
/** @line 1 */
(function () {
	function XWrap2(fn) {
		this.f = fn;
	}
	XWrap2.prototype["@@transducer/init"] = function () {
		throw new Error("init not implemented on XWrap");
	};
	XWrap2.prototype["@@transducer/result"] = function (acc) {
		return acc;
	};
	XWrap2.prototype["@@transducer/step"] = function (acc, x) {
		return this.f(acc, x);
	};
	return XWrap2;
});
/** @line 1 */
(function () {
	function e(r) {
		this.f = r;
	}
	return (
		(e.prototype["@@transducer/init"] = function () {
			throw new Error("init not implemented on XWrap");
		}),
		(e.prototype["@@transducer/result"] = function (r) {
			return r;
		}),
		(e.prototype["@@transducer/step"] = function (r, t) {
			return this.f(r, t);
		}),
		e
	);
});
/** @line 1 */
(function () {
	function t(t) {
		this.f = t;
	}
	return (
		(t.prototype["@@transducer/init"] = function () {
			throw Error("init not implemented on XWrap");
		}),
		(t.prototype["@@transducer/result"] = function (t) {
			return t;
		}),
		(t.prototype["@@transducer/step"] = function (t, n) {
			return this.f(t, n);
		}),
		t
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/intersection.js
 * @license MIT
 */
/** @line 23 */
(function intersection2(list1, list2) {
	var toKeep = new Set_default();
	for (var i = 0; i < list1.length; i += 1) {
		toKeep.add(list1[i]);
	}
	return uniq_default(_filter(toKeep.has.bind(toKeep), list2));
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/intersperse.js
 * @license MIT
 */
/** @line 21 */
(function _intersperse(separator, list) {
	var length3 = list.length;
	if (length3 === 0) {
		return [];
	}
	var out = Array(length3 * 2 - 1);
	var idx = 0;
	while (idx < length3) {
		var i = idx * 2;
		if (idx === length3 - 1) {
			out[i] = list[idx];
		} else {
			out[i] = list[idx];
			out[i + 1] = separator;
		}
		idx += 1;
	}
	return out;
});
/** @line 21 */
(function (r, t) {
	var o = t.length;
	if (o === 0) return [];
	for (var n = Array(o * 2 - 1), a = 0; a < o;) {
		var i = a * 2;
		(a === o - 1 ? (n[i] = t[a]) : ((n[i] = t[a]), (n[i + 1] = r)), (a += 1));
	}
	return n;
});
/** @line 21 */
(function (t, n) {
	var r = n.length;
	if (0 === r) return [];
	for (var e = Array(2 * r - 1), u = 0; u < r;) {
		var i = 2 * u;
		(u === r - 1 ? (e[i] = n[u]) : ((e[i] = n[u]), (e[i + 1] = t)), (u += 1));
	}
	return e;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/invert.js
 * @license MIT
 */
/** @line 27 */
(function invert2(obj) {
	var props3 = keys_default(obj);
	var len = props3.length;
	var idx = 0;
	var out = {};
	while (idx < len) {
		var key = props3[idx];
		var val = obj[key];
		var list = _has(val, out) ? out[val] : (out[val] = []);
		list[list.length] = key;
		idx += 1;
	}
	return out;
});
/** @line 27 */
(function (r) {
	for (var t = w(r), o = t.length, n = 0, a = {}; n < o;) {
		var i = t[n],
			m = r[i],
			c = h(m, a) ? a[m] : (a[m] = []);
		((c[c.length] = i), (n += 1));
	}
	return a;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/invertObj.js
 * @license MIT
 */
/** @line 31 */
(function invertObj2(obj) {
	var props3 = keys_default(obj);
	var len = props3.length;
	var idx = 0;
	var out = {};
	while (idx < len) {
		var key = props3[idx];
		out[obj[key]] = key;
		idx += 1;
	}
	return out;
});
/** @line 31 */
(function (r) {
	for (var t = w(r), o = t.length, n = 0, a = {}; n < o;) {
		var i = t[n];
		((a[r[i]] = i), (n += 1));
	}
	return a;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/invoker.js
 * @license MIT
 */
/** @line 48 */
(function invoker2(arity, method) {
	return curryN_default(arity + 1, function () {
		var target = arguments[arity];
		if (target != null && _isFunction(target[method])) {
			return target[method].apply(target, Array.prototype.slice.call(arguments, 0, arity));
		}
		throw new TypeError(
			toString_default(target) + ' does not have a method named "' + method + '"',
		);
	});
});
/** @line 48 */
(function (r, t) {
	return d(r + 1, function () {
		var o = arguments[r];
		if (o != null && X(o[t])) return o[t].apply(o, Array.prototype.slice.call(arguments, 0, r));
		throw new TypeError(B(o) + ' does not have a method named "' + t + '"');
	});
});
/** @line 48 */
(function (t, n) {
	return y(t + 1, function () {
		var r = arguments[t];
		if (null != r && tG(r[n])) return r[n].apply(r, Array.prototype.slice.call(arguments, 0, t));
		throw TypeError(tn(r) + ' does not have a method named "' + n + '"');
	});
});
/** @line 49 */
(function () {
	var target = arguments[arity];
	if (target != null && _isFunction(target[method])) {
		return target[method].apply(target, Array.prototype.slice.call(arguments, 0, arity));
	}
	throw new TypeError(toString_default(target) + ' does not have a method named "' + method + '"');
});
/** @line 49 */
(function () {
	var o = arguments[r];
	if (o != null && X(o[t])) return o[t].apply(o, Array.prototype.slice.call(arguments, 0, r));
	throw new TypeError(B(o) + ' does not have a method named "' + t + '"');
});
/** @line 49 */
(function () {
	var r = arguments[t];
	if (null != r && tG(r[n])) return r[n].apply(r, Array.prototype.slice.call(arguments, 0, t));
	throw TypeError(tn(r) + ' does not have a method named "' + n + '"');
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/is.js
 * @license MIT
 */
/** @line 27 */
(function is2(Ctor, val) {
	return (
		val instanceof Ctor ||
		(val != null &&
			(val.constructor === Ctor || (Ctor.name === "Object" && typeof val === "object")))
	);
});
/** @line 27 */
(function (r, t) {
	return (
		t instanceof r ||
		(t != null && (t.constructor === r || (r.name === "Object" && typeof t == "object")))
	);
});
/** @line 27 */
(function (t, n) {
	return (
		n instanceof t ||
		(null != n && (n.constructor === t || ("Object" === t.name && "object" == typeof n)))
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/keys.js
 * @license MIT
 */
/** @line 16 */
(function contains2(list, item) {
	var idx = 0;
	while (idx < list.length) {
		if (list[idx] === item) {
			return true;
		}
		idx += 1;
	}
	return false;
});
/** @line 16 */
(function (r, t) {
	for (var o = 0; o < r.length;) {
		if (r[o] === t) return !0;
		o += 1;
	}
	return !1;
});
/** @line 47 */
(function keys3(obj) {
	if (Object(obj) !== obj) {
		return [];
	}
	var prop2, nIdx;
	var ks = [];
	var checkArgsLength = hasArgsEnumBug && isArguments_default(obj);
	for (prop2 in obj) {
		if (_has(prop2, obj) && (!checkArgsLength || prop2 !== "length")) {
			ks[ks.length] = prop2;
		}
	}
	if (hasEnumBug) {
		nIdx = nonEnumerableProps.length - 1;
		while (nIdx >= 0) {
			prop2 = nonEnumerableProps[nIdx];
			if (_has(prop2, obj) && !contains(ks, prop2)) {
				ks[ks.length] = prop2;
			}
			nIdx -= 1;
		}
	}
	return ks;
});
/** @line 47 */
(function (r) {
	if (Object(r) !== r) return [];
	var t,
		o,
		n = [],
		a = De && rt(r);
	for (t in r) h(t, r) && (!a || t !== "length") && (n[n.length] = t);
	if (bu)
		for (o = Me.length - 1; o >= 0;)
			((t = Me[o]), h(t, r) && !ju(n, t) && (n[n.length] = t), (o -= 1));
	return n;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/lastIndexOf.js
 * @license MIT
 */
/** @line 24 */
(function lastIndexOf2(target, xs) {
	if (typeof xs.lastIndexOf === "function" && !isArray_default(xs)) {
		return xs.lastIndexOf(target);
	} else {
		var idx = xs.length - 1;
		while (idx >= 0) {
			if (equals_default(xs[idx], target)) {
				return idx;
			}
			idx -= 1;
		}
		return -1;
	}
});
/** @line 24 */
(function (r, t) {
	if (typeof t.lastIndexOf == "function" && !y(t)) return t.lastIndexOf(r);
	for (var o = t.length - 1; o >= 0;) {
		if (g(t[o], r)) return o;
		o -= 1;
	}
	return -1;
});
/** @line 24 */
(function (t, n) {
	if ("function" == typeof n.lastIndexOf && !b(n)) return n.lastIndexOf(t);
	for (var r = n.length - 1; r >= 0;) {
		if (R(n[r], t)) return r;
		r -= 1;
	}
	return -1;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/lens.js
 * @license MIT
 */
/** @line 27 */
(function lens2(getter, setter) {
	return function (toFunctorFn) {
		return function (target) {
			return map_default(
				function (focus) {
					return setter(focus, target);
				},
				toFunctorFn(getter(target)),
			);
		};
	};
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/liftN.js
 * @license MIT
 */
/** @line 24 */
(function liftN2(arity, fn) {
	var lifted = curryN_default(arity, fn);
	return curryN_default(arity, function () {
		return _arrayReduce(
			ap_default,
			map_default(lifted, arguments[0]),
			Array.prototype.slice.call(arguments, 1),
		);
	});
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/map.js
 * @license MIT
 */
/** @line 44 */
(function map2(fn, functor) {
	switch (Object.prototype.toString.call(functor)) {
		case "[object Function]":
			return curryN_default(functor.length, function () {
				return fn.call(this, functor.apply(this, arguments));
			});
		case "[object Object]":
			return _arrayReduce(
				function (acc, key) {
					acc[key] = fn(functor[key]);
					return acc;
				},
				{},
				keys_default(functor),
			);
		default:
			return _map(fn, functor);
	}
});
/** @line 44 */
(function (r, t) {
	switch (Object.prototype.toString.call(t)) {
		case "[object Function]":
			return d(t.length, function () {
				return r.call(this, t.apply(this, arguments));
			});
		case "[object Object]":
			return F(
				function (o, n) {
					return ((o[n] = r(t[n])), o);
				},
				{},
				w(t),
			);
		default:
			return b(r, t);
	}
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/mapAccum.js
 * @license MIT
 */
/** @line 37 */
(function mapAccum2(fn, acc, list) {
	var idx = 0;
	var len = list.length;
	var result = Array(len);
	var tuple = [acc];
	while (idx < len) {
		tuple = fn(tuple[0], list[idx]);
		result[idx] = tuple[1];
		idx += 1;
	}
	return [tuple[0], result];
});
/** @line 37 */
(function (r, t, o) {
	for (var n = 0, a = o.length, i = Array(a), m = [t]; n < a;)
		((m = r(m[0], o[n])), (i[n] = m[1]), (n += 1));
	return [m[0], i];
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/mapAccumRight.js
 * @license MIT
 */
/** @line 40 */
(function mapAccumRight2(fn, acc, list) {
	var idx = list.length - 1;
	var result = Array(list.length);
	var tuple = [acc];
	while (idx >= 0) {
		tuple = fn(tuple[0], list[idx]);
		result[idx] = tuple[1];
		idx -= 1;
	}
	return [tuple[0], result];
});
/** @line 40 */
(function (r, t, o) {
	for (var n = o.length - 1, a = Array(o.length), i = [t]; n >= 0;)
		((i = r(i[0], o[n])), (a[n] = i[1]), (n -= 1));
	return [i[0], a];
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/mapObjIndexed.js
 * @license MIT
 */
/** @line 26 */
(function mapObjIndexed2(fn, obj) {
	return _arrayReduce(
		function (acc, key) {
			acc[key] = fn(obj[key], key, obj);
			return acc;
		},
		{},
		keys_default(obj),
	);
});
/** @line 26 */
(function (r, t) {
	return F(
		function (o, n) {
			return ((o[n] = r(t[n], n, t)), o);
		},
		{},
		w(t),
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/mathMod.js
 * @license MIT
 */
/** @line 37 */
(function mathMod2(m, p) {
	if (!isInteger_default(m)) {
		return NaN;
	}
	if (!isInteger_default(p) || p < 1) {
		return NaN;
	}
	return ((m % p) + p) % p;
});
/** @line 37 */
(function (r, t) {
	return I(r) ? (!I(t) || t < 1 ? NaN : ((r % t) + t) % t) : NaN;
});
/** @line 37 */
(function (t, n) {
	return to(t) && to(n) && !(n < 1) ? ((t % n) + n) % n : 0 / 0;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/max.js
 * @license MIT
 */
/** @line 21 */
(function max2(a, b) {
	if (a === b) {
		return b;
	}
	function safeMax(x, y) {
		if (x > y !== y > x) {
			return y > x ? y : x;
		}
		return void 0;
	}
	var maxByValue = safeMax(a, b);
	if (maxByValue !== void 0) {
		return maxByValue;
	}
	var maxByType = safeMax(typeof a, typeof b);
	if (maxByType !== void 0) {
		return maxByType === typeof a ? a : b;
	}
	var stringA = toString_default(a);
	var maxByStringValue = safeMax(stringA, toString_default(b));
	if (maxByStringValue !== void 0) {
		return maxByStringValue === stringA ? a : b;
	}
	return b;
});
/** @line 21 */
(function (r, t) {
	if (r === t) return t;
	function o(c, x) {
		if (c > x != x > c) return x > c ? x : c;
	}
	var n = o(r, t);
	if (n !== void 0) return n;
	var a = o(typeof r, typeof t);
	if (a !== void 0) return a === typeof r ? r : t;
	var i = B(r),
		m = o(i, B(t));
	return m !== void 0 && m === i ? r : t;
});
/** @line 21 */
(function (t, n) {
	if (t === n) return n;
	function r(t, n) {
		if (t > n != n > t) return n > t ? n : t;
	}
	var e = r(t, n);
	if (void 0 !== e) return e;
	var u = r(typeof t, typeof n);
	if (void 0 !== u) return u === typeof t ? t : n;
	var i = tn(t),
		o = r(i, tn(n));
	return void 0 !== o && o === i ? t : n;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/median.js
 * @license MIT
 */
/** @line 21 */
(function median2(list) {
	var len = list.length;
	if (len === 0) {
		return NaN;
	}
	var width = 2 - (len % 2);
	var idx = (len - width) / 2;
	return mean_default(
		Array.prototype.slice
			.call(list, 0)
			.sort(function (a, b) {
				return a < b ? -1 : a > b ? 1 : 0;
			})
			.slice(idx, idx + width),
	);
});
/** @line 21 */
(function (r) {
	var t = r.length;
	if (t === 0) return NaN;
	var o = 2 - (t % 2),
		n = (t - o) / 2;
	return Lt(
		Array.prototype.slice
			.call(r, 0)
			.sort(function (a, i) {
				return a < i ? -1 : a > i ? 1 : 0;
			})
			.slice(n, n + o),
	);
});
/** @line 21 */
(function (t) {
	var n = t.length;
	if (0 === n) return 0 / 0;
	var r = 2 - (n % 2),
		e = (n - r) / 2;
	return ef(
		Array.prototype.slice
			.call(t, 0)
			.sort(function (t, n) {
				return t < n ? -1 : +(t > n);
			})
			.slice(e, e + r),
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/memoizeWith.js
 * @license MIT
 */
/** @line 43 */
(function memoizeWith2(keyGen, fn) {
	var cache = {};
	return _arity(fn.length, function () {
		var key = keyGen.apply(this, arguments);
		if (!_has(key, cache)) {
			cache[key] = fn.apply(this, arguments);
		}
		return cache[key];
	});
});
/** @line 43 */
(function (r, t) {
	var o = {};
	return W(t.length, function () {
		var n = r.apply(this, arguments);
		return (h(n, o) || (o[n] = t.apply(this, arguments)), o[n]);
	});
});
/** @line 45 */
(function () {
	var key = keyGen.apply(this, arguments);
	if (!_has(key, cache)) {
		cache[key] = fn.apply(this, arguments);
	}
	return cache[key];
});
/** @line 45 */
(function () {
	var n = r.apply(this, arguments);
	return (h(n, o) || (o[n] = t.apply(this, arguments)), o[n]);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/mergeDeepWithKey.js
 * @license MIT
 */
/** @line 33 */
(function mergeDeepWithKey2(fn, lObj, rObj) {
	return mergeWithKey_default(
		function (k, lVal, rVal) {
			if (_isObject(lVal) && _isObject(rVal)) {
				return mergeDeepWithKey2(fn, lVal, rVal);
			} else {
				return fn(k, lVal, rVal);
			}
		},
		lObj,
		rObj,
	);
});
/** @line 33 */
(function e(r, t, o) {
	return Rr(
		function (n, a, i) {
			return L(a) && L(i) ? e(r, a, i) : r(n, a, i);
		},
		t,
		o,
	);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/mergeWithKey.js
 * @license MIT
 */
/** @line 29 */
(function mergeWithKey2(fn, l, r) {
	var result = {};
	var k;
	l = l || {};
	r = r || {};
	for (k in l) {
		if (_has(k, l)) {
			result[k] = _has(k, r) ? fn(k, l[k], r[k]) : l[k];
		}
	}
	for (k in r) {
		if (_has(k, r) && !_has(k, result)) {
			result[k] = r[k];
		}
	}
	return result;
});
/** @line 29 */
(function (r, t, o) {
	var n = {},
		a;
	((t = t || {}), (o = o || {}));
	for (a in t) h(a, t) && (n[a] = h(a, o) ? r(a, t[a], o[a]) : t[a]);
	for (a in o) h(a, o) && !h(a, n) && (n[a] = o[a]);
	return n;
});
/** @line 29 */
(function (t, n, r) {
	var e,
		u = {};
	for (e in ((r = r || {}), (n = n || {}))) I(e, n) && (u[e] = I(e, r) ? t(e, n[e], r[e]) : n[e]);
	for (e in r) I(e, r) && !I(e, u) && (u[e] = r[e]);
	return u;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/min.js
 * @license MIT
 */
/** @line 21 */
(function min2(a, b) {
	if (a === b) {
		return a;
	}
	function safeMin(x, y) {
		if (x < y !== y < x) {
			return y < x ? y : x;
		}
		return void 0;
	}
	var minByValue = safeMin(a, b);
	if (minByValue !== void 0) {
		return minByValue;
	}
	var minByType = safeMin(typeof a, typeof b);
	if (minByType !== void 0) {
		return minByType === typeof a ? a : b;
	}
	var stringA = toString_default(a);
	var minByStringValue = safeMin(stringA, toString_default(b));
	if (minByStringValue !== void 0) {
		return minByStringValue === stringA ? a : b;
	}
	return a;
});
/** @line 21 */
(function (r, t) {
	if (r === t) return r;
	function o(c, x) {
		if (c < x != x < c) return x < c ? x : c;
	}
	var n = o(r, t);
	if (n !== void 0) return n;
	var a = o(typeof r, typeof t);
	if (a !== void 0) return a === typeof r ? r : t;
	var i = B(r),
		m = o(i, B(t));
	return m !== void 0 ? (m === i ? r : t) : r;
});
/** @line 21 */
(function (t, n) {
	if (t === n) return t;
	function r(t, n) {
		if (t < n != n < t) return n < t ? n : t;
	}
	var e = r(t, n);
	if (void 0 !== e) return e;
	var u = r(typeof t, typeof n);
	if (void 0 !== u) return u === typeof t ? t : n;
	var i = tn(t),
		o = r(i, tn(n));
	return void 0 !== o ? (o === i ? t : n) : t;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/modifyPath.js
 * @license MIT
 */
/** @line 34 */
(function modifyPath2(path2, fn, object) {
	if (!_isObject(object) && !isArray_default(object)) {
		return object;
	}
	if (path2.length === 0) {
		return fn(object);
	}
	var idx = path2[0];
	if (!_has(idx, object)) {
		return object;
	}
	if (path2.length === 1) {
		return _modify(idx, fn, object);
	}
	var val = modifyPath2(Array.prototype.slice.call(path2, 1), fn, object[idx]);
	if (val === object[idx]) {
		return object;
	}
	return _assoc(idx, val, object);
});
/** @line 34 */
(function e(r, t, o) {
	if (!L(o) && !y(o)) return o;
	if (r.length === 0) return t(o);
	var n = r[0];
	if (!h(n, o)) return o;
	if (r.length === 1) return Se(n, t, o);
	var a = e(Array.prototype.slice.call(r, 1), t, o[n]);
	return a === o[n] ? o : hr(n, a, o);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/move.js
 * @license MIT
 */
/** @line 21 */
(function (from, to, list) {
	var length3 = list.length;
	var result = list.slice();
	var positiveFrom = from < 0 ? length3 + from : from;
	var positiveTo = to < 0 ? length3 + to : to;
	var item = result.splice(positiveFrom, 1);
	return positiveFrom < 0 ||
		positiveFrom >= list.length ||
		positiveTo < 0 ||
		positiveTo >= list.length
		? list
		: []
				.concat(result.slice(0, positiveTo))
				.concat(item)
				.concat(result.slice(positiveTo, list.length));
});
/** @line 21 */
(function (e, r, t) {
	var o = t.length,
		n = t.slice(),
		a = e < 0 ? o + e : e,
		i = r < 0 ? o + r : r,
		m = n.splice(a, 1);
	return a < 0 || a >= t.length || i < 0 || i >= t.length
		? t
		: [].concat(n.slice(0, i)).concat(m).concat(n.slice(i, t.length));
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/nAry.js
 * @license MIT
 */
/** @line 33 */
(function nAry2(n, fn) {
	switch (n) {
		case 0:
			return function () {
				return fn.call(this);
			};
		case 1:
			return function (a0) {
				return fn.call(this, a0);
			};
		case 2:
			return function (a0, a1) {
				return fn.call(this, a0, a1);
			};
		case 3:
			return function (a0, a1, a2) {
				return fn.call(this, a0, a1, a2);
			};
		case 4:
			return function (a0, a1, a2, a3) {
				return fn.call(this, a0, a1, a2, a3);
			};
		case 5:
			return function (a0, a1, a2, a3, a4) {
				return fn.call(this, a0, a1, a2, a3, a4);
			};
		case 6:
			return function (a0, a1, a2, a3, a4, a5) {
				return fn.call(this, a0, a1, a2, a3, a4, a5);
			};
		case 7:
			return function (a0, a1, a2, a3, a4, a5, a6) {
				return fn.call(this, a0, a1, a2, a3, a4, a5, a6);
			};
		case 8:
			return function (a0, a1, a2, a3, a4, a5, a6, a7) {
				return fn.call(this, a0, a1, a2, a3, a4, a5, a6, a7);
			};
		case 9:
			return function (a0, a1, a2, a3, a4, a5, a6, a7, a8) {
				return fn.call(this, a0, a1, a2, a3, a4, a5, a6, a7, a8);
			};
		case 10:
			return function (a0, a1, a2, a3, a4, a5, a6, a7, a8, a9) {
				return fn.call(this, a0, a1, a2, a3, a4, a5, a6, a7, a8, a9);
			};
		default:
			throw new Error("First argument to nAry must be a non-negative integer no greater than ten");
	}
});
/** @line 33 */
(function (t, n) {
	switch (t) {
		case 0:
			return function () {
				return n.call(this);
			};
		case 1:
			return function (t) {
				return n.call(this, t);
			};
		case 2:
			return function (t, r) {
				return n.call(this, t, r);
			};
		case 3:
			return function (t, r, e) {
				return n.call(this, t, r, e);
			};
		case 4:
			return function (t, r, e, u) {
				return n.call(this, t, r, e, u);
			};
		case 5:
			return function (t, r, e, u, i) {
				return n.call(this, t, r, e, u, i);
			};
		case 6:
			return function (t, r, e, u, i, o) {
				return n.call(this, t, r, e, u, i, o);
			};
		case 7:
			return function (t, r, e, u, i, o, c) {
				return n.call(this, t, r, e, u, i, o, c);
			};
		case 8:
			return function (t, r, e, u, i, o, c, a) {
				return n.call(this, t, r, e, u, i, o, c, a);
			};
		case 9:
			return function (t, r, e, u, i, o, c, a, f) {
				return n.call(this, t, r, e, u, i, o, c, a, f);
			};
		case 10:
			return function (t, r, e, u, i, o, c, a, f, s) {
				return n.call(this, t, r, e, u, i, o, c, a, f, s);
			};
		default:
			throw Error("First argument to nAry must be a non-negative integer no greater than ten");
	}
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/of.js
 * @license MIT
 */
/** @line 28 */
(function of2(Ctor, val) {
	return typeof Ctor["fantasy-land/of"] === "function"
		? Ctor["fantasy-land/of"](val)
		: typeof Ctor.of === "function"
			? Ctor.of(val)
			: [val];
});
/** @line 28 */
(function (r, t) {
	return typeof r["fantasy-land/of"] == "function"
		? r["fantasy-land/of"](t)
		: typeof r.of == "function"
			? r.of(t)
			: [t];
});
/** @line 28 */
(function (t, n) {
	return "function" == typeof t["fantasy-land/of"]
		? t["fantasy-land/of"](n)
		: "function" == typeof t.of
			? t.of(n)
			: [n];
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/omit.js
 * @license MIT
 */
/** @line 19 */
(function omit2(names, obj) {
	var result = {};
	var index = {};
	var idx = 0;
	var len = names.length;
	while (idx < len) {
		index[names[idx]] = 1;
		idx += 1;
	}
	for (var prop2 in obj) {
		if (!index.hasOwnProperty(prop2)) {
			result[prop2] = obj[prop2];
		}
	}
	return result;
});
/** @line 19 */
(function (r, t) {
	for (var o = {}, n = {}, a = 0, i = r.length; a < i;) ((n[r[a]] = 1), (a += 1));
	for (var m in t) n.hasOwnProperty(m) || (o[m] = t[m]);
	return o;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/once.js
 * @license MIT
 */
/** @line 23 */
(function once2(fn) {
	var called = false;
	var result;
	return _arity(fn.length, function () {
		if (called) {
			return result;
		}
		called = true;
		result = fn.apply(this, arguments);
		return result;
	});
});
/** @line 23 */
(function (r) {
	var t = !1,
		o;
	return W(r.length, function () {
		return (t || ((t = !0), (o = r.apply(this, arguments))), o);
	});
});
/** @line 23 */
(function (t) {
	var n,
		r = !1;
	return p(t.length, function () {
		return r ? n : ((r = !0), (n = t.apply(this, arguments)));
	});
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/paths.js
 * @license MIT
 */
/** @line 23 */
(function paths2(pathsArray, obj) {
	return pathsArray.map(function (paths3) {
		var val = obj;
		var idx = 0;
		var p;
		while (idx < paths3.length) {
			if (val == null) {
				return;
			}
			p = paths3[idx];
			val = isInteger_default(p) ? _nth(p, val) : val[p];
			idx += 1;
		}
		return val;
	});
});
/** @line 23 */
(function (r, t) {
	return r.map(function (o) {
		for (var n = t, a = 0, i; a < o.length;) {
			if (n == null) return;
			((i = o[a]), (n = I(i) ? k(i, n) : n[i]), (a += 1));
		}
		return n;
	});
});
/** @line 23 */
(function (t, n) {
	return t.map(function (t) {
		for (var r, e = n, u = 0; u < t.length;) {
			if (null == e) return;
			((e = to((r = t[u])) ? tc(r, e) : e[r]), (u += 1));
		}
		return e;
	});
});
/** @line 24 */
(function (paths3) {
	var val = obj;
	var idx = 0;
	var p;
	while (idx < paths3.length) {
		if (val == null) {
			return;
		}
		p = paths3[idx];
		val = isInteger_default(p) ? _nth(p, val) : val[p];
		idx += 1;
	}
	return val;
});
/** @line 24 */
(function (o) {
	for (var n = t, a = 0, i; a < o.length;) {
		if (n == null) return;
		((i = o[a]), (n = I(i) ? k(i, n) : n[i]), (a += 1));
	}
	return n;
});
/** @line 24 */
(function (t) {
	for (var r, e = n, u = 0; u < t.length;) {
		if (null == e) return;
		((e = to((r = t[u])) ? tc(r, e) : e[r]), (u += 1));
	}
	return e;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/pick.js
 * @license MIT
 */
/** @line 21 */
(function pick2(names, obj) {
	var result = {};
	var idx = 0;
	while (idx < names.length) {
		if (names[idx] in obj) {
			result[names[idx]] = obj[names[idx]];
		}
		idx += 1;
	}
	return result;
});
/** @line 21 */
(function (r, t) {
	for (var o = {}, n = 0; n < r.length;) (r[n] in t && (o[r[n]] = t[r[n]]), (n += 1));
	return o;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/pickAll.js
 * @license MIT
 */
/** @line 21 */
(function pickAll2(names, obj) {
	var result = {};
	var idx = 0;
	var len = names.length;
	while (idx < len) {
		var name = names[idx];
		result[name] = obj[name];
		idx += 1;
	}
	return result;
});
/** @line 21 */
(function (r, t) {
	for (var o = {}, n = 0, a = r.length; n < a;) {
		var i = r[n];
		((o[i] = t[i]), (n += 1));
	}
	return o;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/pickBy.js
 * @license MIT
 */
/** @line 23 */
(function pickBy2(test3, obj) {
	var result = {};
	for (var prop2 in obj) {
		if (test3(obj[prop2], prop2, obj)) {
			result[prop2] = obj[prop2];
		}
	}
	return result;
});
/** @line 23 */
(function (r, t) {
	var o = {};
	for (var n in t) r(t[n], n, t) && (o[n] = t[n]);
	return o;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/pipe.js
 * @license MIT
 */
/** @line 30 */
(function Dr() {
	if (arguments.length === 0) throw new Error("pipe requires at least one argument");
	return W(arguments[0].length, N(fe, arguments[0], Ar(arguments)));
});
/** @line 30 */
(function na() {
	if (0 == arguments.length) throw Error("pipe requires at least one argument");
	return p(arguments[0].length, tx(nu, arguments[0], nc(arguments)));
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/pipeWith.js
 * @license MIT
 */
/** @line 32 */
(function pipeWith2(xf, list) {
	if (list.length <= 0) {
		return identity_default;
	}
	var headList = head_default(list);
	var tailList = tail_default(list);
	return _arity(headList.length, function () {
		return reduce_default2(
			function (result, f) {
				return xf.call(this, f, result);
			},
			headList.apply(this, arguments),
			tailList,
		);
	});
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/range.js
 * @license MIT
 */
/** @line 21 */
(function range2(from, to) {
	if (!(_isNumber(from) && _isNumber(to))) {
		throw new TypeError("Both arguments to range must be numbers");
	}
	var length3 = from < to ? Math.ceil(to - from) : 0;
	var result = Array(length3);
	var idx = 0;
	while (idx < length3) {
		result[idx] = idx + from;
		idx += 1;
	}
	return result;
});
/** @line 21 */
(function (r, t) {
	if (!(Br(r) && Br(t))) throw new TypeError("Both arguments to range must be numbers");
	for (var o = r < t ? Math.ceil(t - r) : 0, n = Array(o), a = 0; a < o;)
		((n[a] = a + r), (a += 1));
	return n;
});
/** @line 21 */
(function (t, n) {
	if (!(rZ(t) && rZ(n))) throw TypeError("Both arguments to range must be numbers");
	for (var r = t < n ? Math.ceil(n - t) : 0, e = Array(r), u = 0; u < r;)
		((e[u] = u + t), (u += 1));
	return e;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/reduceBy.js
 * @license MIT
 */
/** @line 54 */
(function reduceBy2(valueFn, valueAcc, keyFn, list) {
	var xf = _xwrap(function (acc, elt) {
		var key = keyFn(elt);
		var value = valueFn(_has(key, acc) ? acc[key] : _clone(valueAcc, false), elt);
		if (value && value["@@transducer/reduced"]) {
			return _reduced(acc);
		}
		acc[key] = value;
		return acc;
	});
	return xReduce_default(xf, {}, list);
});
/** @line 54 */
(function (r, t, o, n) {
	var a = Z(function (i, m) {
		var c = o(m),
			x = r(h(c, i) ? i[c] : nr(t, !1), m);
		return x && x["@@transducer/reduced"] ? S(i) : ((i[c] = x), i);
	});
	return q(a, {}, n);
});
/** @line 55 */
(function (acc, elt) {
	var key = keyFn(elt);
	var value = valueFn(_has(key, acc) ? acc[key] : _clone(valueAcc, false), elt);
	if (value && value["@@transducer/reduced"]) {
		return _reduced(acc);
	}
	acc[key] = value;
	return acc;
});
/** @line 55 */
(function (i, m) {
	var c = o(m),
		x = r(h(c, i) ? i[c] : nr(t, !1), m);
	return x && x["@@transducer/reduced"] ? S(i) : ((i[c] = x), i);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/reduceRight.js
 * @license MIT
 */
/** @line 52 */
(function reduceRight2(fn, acc, list) {
	var idx = list.length - 1;
	while (idx >= 0) {
		acc = fn(list[idx], acc);
		if (acc && acc["@@transducer/reduced"]) {
			acc = acc["@@transducer/value"];
			break;
		}
		idx -= 1;
	}
	return acc;
});
/** @line 52 */
(function (r, t, o) {
	for (var n = o.length - 1; n >= 0;) {
		if (((t = r(o[n], t)), t && t["@@transducer/reduced"])) {
			t = t["@@transducer/value"];
			break;
		}
		n -= 1;
	}
	return t;
});
/** @line 52 */
(function (t, n, r) {
	for (var e = r.length - 1; e >= 0;) {
		if ((n = t(r[e], n)) && n["@@transducer/reduced"]) {
			n = n["@@transducer/value"];
			break;
		}
		e -= 1;
	}
	return n;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/reduceWhile.js
 * @license MIT
 */
/** @line 36 */
(function _reduceWhile(pred, fn, a, list) {
	var xf = _xwrap(function (acc, x) {
		return pred(acc, x) ? fn(acc, x) : _reduced(acc);
	});
	return xReduce_default(xf, a, list);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/reverse.js
 * @license MIT
 */
/** @line 28 */
(function reverse2(list) {
	return _isString(list)
		? list.split("").reverse().join("")
		: Array.prototype.slice.call(list, 0).reverse();
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/scan.js
 * @license MIT
 */
/** @line 28 */
(function scan2(fn, acc, list) {
	var idx = 0;
	var len = list.length;
	var result = Array(len + 1);
	result[0] = acc;
	while (idx < len) {
		acc = fn(acc, list[idx]);
		result[idx + 1] = acc;
		idx += 1;
	}
	return result;
});
/** @line 28 */
(function (r, t, o) {
	var n = 0,
		a = o.length,
		i = Array(a + 1);
	for (i[0] = t; n < a;) ((t = r(t, o[n])), (i[n + 1] = t), (n += 1));
	return i;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/sequence.js
 * @license MIT
 */
/** @line 34 */
(function sequence2(F2, traversable) {
	var of3 =
		typeof F2["fantasy-land/of"] === "function"
			? F2["fantasy-land/of"]
			: typeof F2.of === "function"
				? F2.of
				: F2;
	var TypeRep = {
		"fantasy-land/of": of3,
	};
	return typeof traversable["fantasy-land/traverse"] === "function"
		? traversable["fantasy-land/traverse"](TypeRep, _identity)
		: typeof traversable.traverse === "function"
			? traversable.traverse(TypeRep, _identity)
			: reduceRight_default(
					function (x, acc) {
						return ap_default(map_default(prepend_default, x), acc);
					},
					of3([]),
					traversable,
				);
});
/** @line 34 */
(function (r, t) {
	var o =
			typeof r["fantasy-land/of"] == "function"
				? r["fantasy-land/of"]
				: typeof r.of == "function"
					? r.of
					: r,
		n = { "fantasy-land/of": o };
	return typeof t["fantasy-land/traverse"] == "function"
		? t["fantasy-land/traverse"](n, M)
		: typeof t.traverse == "function"
			? t.traverse(n, M)
			: Kt(
					function (a, i) {
						return _r(O(Ut, a), i);
					},
					o([]),
					t,
				);
});
/** @line 34 */
(function (t, n) {
	var r =
			"function" == typeof t["fantasy-land/of"]
				? t["fantasy-land/of"]
				: "function" == typeof t.of
					? t.of
					: t,
		e = { "fantasy-land/of": r };
	return "function" == typeof n["fantasy-land/traverse"]
		? n["fantasy-land/traverse"](e, np)
		: "function" == typeof n.traverse
			? n.traverse(e, np)
			: ui(
					function (t, n) {
						return tI(ti(e1, t), n);
					},
					r([]),
					n,
				);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/sortBy.js
 * @license MIT
 */
/** @line 36 */
(function sortBy2(fn, list) {
	return Array.prototype.slice.call(list, 0).sort(function (a, b) {
		var aa = fn(a);
		var bb = fn(b);
		return aa < bb ? -1 : aa > bb ? 1 : 0;
	});
});
/** @line 36 */
(function (r, t) {
	return Array.prototype.slice.call(t, 0).sort(function (o, n) {
		var a = r(o),
			i = r(n);
		return a < i ? -1 : a > i ? 1 : 0;
	});
});
/** @line 36 */
(function (t, n) {
	return Array.prototype.slice.call(n, 0).sort(function (n, r) {
		var e = t(n),
			u = t(r);
		return e < u ? -1 : +(e > u);
	});
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/sortWith.js
 * @license MIT
 */
/** @line 36 */
(function sortWith2(fns, list) {
	return Array.prototype.slice.call(list, 0).sort(function (a, b) {
		var result = 0;
		var i = 0;
		while (result === 0 && i < fns.length) {
			result = fns[i](a, b);
			i += 1;
		}
		return result;
	});
});
/** @line 36 */
(function (r, t) {
	return Array.prototype.slice.call(t, 0).sort(function (o, n) {
		for (var a = 0, i = 0; a === 0 && i < r.length;) ((a = r[i](o, n)), (i += 1));
		return a;
	});
});
/** @line 36 */
(function (t, n) {
	return Array.prototype.slice.call(n, 0).sort(function (n, r) {
		for (var e = 0, u = 0; 0 === e && u < t.length;) ((e = t[u](n, r)), (u += 1));
		return e;
	});
});
/** @line 37 */
(function (a, b) {
	var result = 0;
	var i = 0;
	while (result === 0 && i < fns.length) {
		result = fns[i](a, b);
		i += 1;
	}
	return result;
});
/** @line 37 */
(function (o, n) {
	for (var a = 0, i = 0; a === 0 && i < r.length;) ((a = r[i](o, n)), (i += 1));
	return a;
});
/** @line 37 */
(function (n, r) {
	for (var e = 0, u = 0; 0 === e && u < t.length;) ((e = t[u](n, r)), (u += 1));
	return e;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/splitEvery.js
 * @license MIT
 */
/** @line 21 */
(function splitEvery2(n, list) {
	if (n <= 0) {
		throw new Error("First argument to splitEvery must be a positive integer");
	}
	var result = [];
	var idx = 0;
	while (idx < list.length) {
		result.push(slice_default(idx, (idx += n), list));
	}
	return result;
});
/** @line 21 */
(function (r, t) {
	if (r <= 0) throw new Error("First argument to splitEvery must be a positive integer");
	for (var o = [], n = 0; n < t.length;) o.push(A(n, (n += r), t));
	return o;
});
/** @line 21 */
(function (t, n) {
	if (t <= 0) throw Error("First argument to splitEvery must be a positive integer");
	for (var r = [], e = 0; e < n.length;) r.push(no(e, (e += t), n));
	return r;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/splitWhen.js
 * @license MIT
 */
/** @line 22 */
(function splitWhen2(pred, list) {
	var idx = 0;
	var len = list.length;
	var prefix = [];
	while (idx < len && !pred(list[idx])) {
		prefix.push(list[idx]);
		idx += 1;
	}
	return [prefix, Array.prototype.slice.call(list, idx)];
});
/** @line 22 */
(function (r, t) {
	for (var o = 0, n = t.length, a = []; o < n && !r(t[o]);) (a.push(t[o]), (o += 1));
	return [a, Array.prototype.slice.call(t, o)];
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/splitWhenever.js
 * @license MIT
 */
/** @line 17 */
(function splitWhenever2(pred, list) {
	var acc = [];
	var curr = [];
	for (var i = 0; i < list.length; i = i + 1) {
		if (!pred(list[i])) {
			curr.push(list[i]);
		}
		if (((i < list.length - 1 && pred(list[i + 1])) || i === list.length - 1) && curr.length > 0) {
			acc.push(curr);
			curr = [];
		}
	}
	return acc;
});
/** @line 17 */
(function (r, t) {
	for (var o = [], n = [], a = 0; a < t.length; a = a + 1)
		(r(t[a]) || n.push(t[a]),
			((a < t.length - 1 && r(t[a + 1])) || a === t.length - 1) &&
				n.length > 0 &&
				(o.push(n), (n = [])));
	return o;
});
/** @line 17 */
(function (t, n) {
	for (var r = [], e = [], u = 0; u < n.length; u += 1)
		(t(n[u]) || e.push(n[u]),
			((u < n.length - 1 && t(n[u + 1])) || u === n.length - 1) &&
				e.length > 0 &&
				(r.push(e), (e = [])));
	return r;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/swap.js
 * @license MIT
 */
/** @line 5 */
(function (indexA, indexB, o3) {
	var copy = clone_default(o3);
	var properties = Object.getOwnPropertyNames(copy);
	if (properties.includes(indexA) && properties.includes(indexB)) {
		var tmp = copy[indexA];
		copy[indexA] = copy[indexB];
		copy[indexB] = tmp;
	}
	return copy;
});
/** @line 5 */
(function (e, r, t) {
	var o = ct(t),
		n = Object.getOwnPropertyNames(o);
	if (n.includes(e) && n.includes(r)) {
		var a = o[e];
		((o[e] = o[r]), (o[r] = a));
	}
	return o;
});
/** @line 15 */
(function (indexA, indexB, list) {
	var length3 = list.length;
	var result = list.slice();
	var positiveIndexA = indexA < 0 ? length3 + indexA : indexA;
	var positiveIndexB = indexB < 0 ? length3 + indexB : indexB;
	var positiveMin = Math.min(positiveIndexA, positiveIndexB);
	var positiveMax = Math.max(positiveIndexA, positiveIndexB);
	if (positiveIndexA < 0 || positiveIndexA > length3) {
		return result;
	}
	if (positiveIndexB < 0 || positiveIndexB > length3) {
		return result;
	}
	if (positiveIndexA === positiveIndexB) {
		return result;
	}
	result = []
		.concat(result.slice(0, positiveMin))
		.concat([result[positiveMax]])
		.concat(result.slice(positiveMin + 1, positiveMax))
		.concat([result[positiveMin]])
		.concat(result.slice(positiveMax + 1, length3));
	return result;
});
/** @line 15 */
(function (e, r, t) {
	var o = t.length,
		n = t.slice(),
		a = e < 0 ? o + e : e,
		i = r < 0 ? o + r : r,
		m = Math.min(a, i),
		c = Math.max(a, i);
	return (
		a < 0 ||
			a > o ||
			i < 0 ||
			i > o ||
			a === i ||
			(n = []
				.concat(n.slice(0, m))
				.concat([n[c]])
				.concat(n.slice(m + 1, c))
				.concat([n[m]])
				.concat(n.slice(c + 1, o))),
		n
	);
});
/** @line 15 */
(function (t, n, r) {
	var e = r.length,
		u = r.slice(),
		i = t < 0 ? e + t : t,
		o = n < 0 ? e + n : n,
		c = Math.min(i, o),
		a = Math.max(i, o);
	return i < 0 || i > e || o < 0 || o > e || i === o
		? u
		: (u = []
				.concat(u.slice(0, c))
				.concat([u[a]])
				.concat(u.slice(c + 1, a))
				.concat([u[c]])
				.concat(u.slice(a + 1, e)));
});
/** @line 59 */
(function (indexA, indexB, o3) {
	if (isArray_default(o3)) {
		return swapList(indexA, indexB, o3);
	} else if (_isString(o3)) {
		return swapString(indexA, indexB, o3);
	} else {
		return swapObject(indexA, indexB, o3);
	}
});
/** @line 59 */
(function (e, r, t) {
	return y(t) ? ja(e, r, t) : T(t) ? Rc(e, r, t) : Bc(e, r, t);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/takeLastWhile.js
 * @license MIT
 */
/** @line 29 */
(function takeLastWhile2(fn, xs) {
	var idx = xs.length - 1;
	while (idx >= 0 && fn(xs[idx])) {
		idx -= 1;
	}
	return slice_default(idx + 1, Infinity, xs);
});
/** @line 29 */
(function (r, t) {
	for (var o = t.length - 1; o >= 0 && r(t[o]);) o -= 1;
	return A(o + 1, 1 / 0, t);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/takeWhile.js
 * @license MIT
 */
/** @line 35 */
(function takeWhile2(fn, xs) {
	var idx = 0;
	var len = xs.length;
	while (idx < len && fn(xs[idx])) {
		idx += 1;
	}
	return slice_default(0, idx, xs);
});
/** @line 35 */
(function (r, t) {
	for (var o = 0, n = t.length; o < n && r(t[o]);) o += 1;
	return A(0, o, t);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/times.js
 * @license MIT
 */
/** @line 26 */
(function times2(fn, n) {
	var len = Number(n);
	if (len < 0 || isNaN(len)) {
		throw new RangeError("n must be a non-negative number");
	}
	var idx = 0;
	var list = Array(len);
	while (idx < len) {
		list[idx] = fn(idx);
		idx += 1;
	}
	return list;
});
/** @line 26 */
(function (r, t) {
	var o = Number(t);
	if (o < 0 || isNaN(o)) throw new RangeError("n must be a non-negative number");
	for (var n = 0, a = Array(o); n < o;) ((a[n] = r(n)), (n += 1));
	return a;
});
/** @line 26 */
(function (t, n) {
	var r = Number(n);
	if (r < 0 || isNaN(r)) throw RangeError("n must be a non-negative number");
	for (var e = 0, u = Array(r); e < r;) ((u[e] = t(e)), (e += 1));
	return u;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/toPairsIn.js
 * @license MIT
 */
/** @line 24 */
(function toPairsIn2(obj) {
	var pairs = [];
	for (var prop2 in obj) {
		pairs[pairs.length] = [prop2, obj[prop2]];
	}
	return pairs;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/transpose.js
 * @license MIT
 */
/** @line 27 */
(function transpose2(outerlist) {
	var i = 0;
	var result = [];
	while (i < outerlist.length) {
		var innerlist = outerlist[i];
		var j = 0;
		while (j < innerlist.length) {
			if (typeof result[j] === "undefined") {
				result[j] = [];
			}
			result[j].push(innerlist[j]);
			j += 1;
		}
		i += 1;
	}
	return result;
});
/** @line 27 */
(function (r) {
	for (var t = 0, o = []; t < r.length;) {
		for (var n = r[t], a = 0; a < n.length;)
			(typeof o[a] > "u" && (o[a] = []), o[a].push(n[a]), (a += 1));
		t += 1;
	}
	return o;
});
/** @line 27 */
(function (t) {
	for (var n = 0, r = []; n < t.length;) {
		for (var e = t[n], u = 0; u < e.length;)
			(void 0 === r[u] && (r[u] = []), r[u].push(e[u]), (u += 1));
		n += 1;
	}
	return r;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/traverse.js
 * @license MIT
 */
/** @line 38 */
(function traverse2(F2, f, traversable) {
	var of3 =
		typeof F2["fantasy-land/of"] === "function"
			? F2["fantasy-land/of"]
			: typeof F2.of === "function"
				? F2.of
				: F2;
	var TypeRep = {
		"fantasy-land/of": of3,
	};
	return typeof traversable["fantasy-land/traverse"] === "function"
		? traversable["fantasy-land/traverse"](TypeRep, f)
		: typeof traversable.traverse === "function"
			? traversable.traverse(TypeRep, f)
			: sequence_default(TypeRep, map_default(f, traversable));
});
/** @line 38 */
(function (r, t, o) {
	var n =
			typeof r["fantasy-land/of"] == "function"
				? r["fantasy-land/of"]
				: typeof r.of == "function"
					? r.of
					: r,
		a = { "fantasy-land/of": n };
	return typeof o["fantasy-land/traverse"] == "function"
		? o["fantasy-land/traverse"](a, t)
		: typeof o.traverse == "function"
			? o.traverse(a, t)
			: Jt(a, O(t, o));
});
/** @line 38 */
(function (t, n, r) {
	var e = {
		"fantasy-land/of":
			"function" == typeof t["fantasy-land/of"]
				? t["fantasy-land/of"]
				: "function" == typeof t.of
					? t.of
					: t,
	};
	return "function" == typeof r["fantasy-land/traverse"]
		? r["fantasy-land/traverse"](e, n)
		: "function" == typeof r.traverse
			? r.traverse(e, n)
			: uv(e, ti(n, r));
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/trim.js
 * @license MIT
 */
/** @line 20 */
(function trim2(str) {
	var beginRx = new RegExp("^[" + ws + "][" + ws + "]*");
	var endRx = new RegExp("[" + ws + "][" + ws + "]*$");
	return str.replace(beginRx, "").replace(endRx, "");
});
/** @line 20 */
(function (r) {
	var t = new RegExp("^[" + Yr + "][" + Yr + "]*"),
		o = new RegExp("[" + Yr + "][" + Yr + "]*$");
	return r.replace(t, "").replace(o, "");
});
/** @line 20 */
(function (t) {
	var n = RegExp("^[" + uJ + "][" + uJ + "]*"),
		r = RegExp("[" + uJ + "][" + uJ + "]*$");
	return t.replace(n, "").replace(r, "");
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/tryCatch.js
 * @license MIT
 */
/** @line 29 */
(function _tryCatch(tryer, catcher) {
	return _arity(tryer.length, function () {
		try {
			return tryer.apply(this, arguments);
		} catch (e) {
			return catcher.apply(this, _concat([e], arguments));
		}
	});
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/type.js
 * @license MIT
 */
/** @line 32 */
(function type2(val) {
	return val === null
		? "Null"
		: val === void 0
			? "Undefined"
			: Object.prototype.toString.call(val).slice(8, -1);
});
/** @line 32 */
(function (t) {
	return null === t
		? "Null"
		: void 0 === t
			? "Undefined"
			: Object.prototype.toString.call(t).slice(8, -1);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/uncurryN.js
 * @license MIT
 */
/** @line 26 */
(function uncurryN2(depth, fn) {
	return curryN_default(depth, function () {
		var currentDepth = 1;
		var value = fn;
		var idx = 0;
		var endIdx;
		while (currentDepth <= depth && typeof value === "function") {
			endIdx = currentDepth === depth ? arguments.length : idx + value.length;
			value = value.apply(this, Array.prototype.slice.call(arguments, idx, endIdx));
			currentDepth += 1;
			idx = endIdx;
		}
		return value;
	});
});
/** @line 26 */
(function (r, t) {
	return d(r, function () {
		for (var o = 1, n = t, a = 0, i; o <= r && typeof n == "function";)
			((i = o === r ? arguments.length : a + n.length),
				(n = n.apply(this, Array.prototype.slice.call(arguments, a, i))),
				(o += 1),
				(a = i));
		return n;
	});
});
/** @line 26 */
(function (t, n) {
	return y(t, function () {
		for (var r, e = 1, u = n, i = 0; e <= t && "function" == typeof u;)
			((r = e === t ? arguments.length : i + u.length),
				(u = u.apply(this, Array.prototype.slice.call(arguments, i, r))),
				(e += 1),
				(i = r));
		return u;
	});
});
/** @line 27 */
(function () {
	var currentDepth = 1;
	var value = fn;
	var idx = 0;
	var endIdx;
	while (currentDepth <= depth && typeof value === "function") {
		endIdx = currentDepth === depth ? arguments.length : idx + value.length;
		value = value.apply(this, Array.prototype.slice.call(arguments, idx, endIdx));
		currentDepth += 1;
		idx = endIdx;
	}
	return value;
});
/** @line 27 */
(function () {
	for (var o = 1, n = t, a = 0, i; o <= r && typeof n == "function";)
		((i = o === r ? arguments.length : a + n.length),
			(n = n.apply(this, Array.prototype.slice.call(arguments, a, i))),
			(o += 1),
			(a = i));
	return n;
});
/** @line 27 */
(function () {
	for (var r, e = 1, u = n, i = 0; e <= t && "function" == typeof u;)
		((r = e === t ? arguments.length : i + u.length),
			(u = u.apply(this, Array.prototype.slice.call(arguments, i, r))),
			(e += 1),
			(i = r));
	return u;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/unfold.js
 * @license MIT
 */
/** @line 28 */
(function unfold2(fn, seed) {
	var pair3 = fn(seed);
	var result = [];
	while (pair3 && pair3.length) {
		result[result.length] = pair3[0];
		pair3 = fn(pair3[1]);
	}
	return result;
});
/** @line 28 */
(function (r, t) {
	for (var o = r(t), n = []; o && o.length;) ((n[n.length] = o[0]), (o = r(o[1])));
	return n;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/uniqBy.js
 * @license MIT
 */
/** @line 26 */
(function (fn, list) {
	var set3 = new Set_default();
	var result = [];
	var idx = 0;
	var appliedItem, item;
	while (idx < list.length) {
		item = list[idx];
		appliedItem = fn(item);
		if (set3.add(appliedItem)) {
			result.push(item);
		}
		idx += 1;
	}
	return result;
});
/** @line 26 */
(function (e, r) {
	for (var t = new G(), o = [], n = 0, a, i; n < r.length;)
		((i = r[n]), (a = e(i)), t.add(a) && o.push(i), (n += 1));
	return o;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/uniqWith.js
 * @license MIT
 */
/** @line 30 */
(function (pred, list) {
	var idx = 0;
	var len = list.length;
	var result = [];
	var item;
	while (idx < len) {
		item = list[idx];
		if (!_includesWith(pred, item, result)) {
			result[result.length] = item;
		}
		idx += 1;
	}
	return result;
});
/** @line 30 */
(function (e, r) {
	for (var t = 0, o = r.length, n = [], a; t < o;)
		((a = r[t]), E(e, a, n) || (n[n.length] = a), (t += 1));
	return n;
});
/** @line 30 */
(function (t, n) {
	for (var r, e = 0, u = n.length, i = []; e < u;)
		(_(t, (r = n[e]), i) || (i[i.length] = r), (e += 1));
	return i;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/unwind.js
 * @license MIT
 */
/** @line 32 */
(function (key, object) {
	if (!(key in object && isArray_default(object[key]))) {
		return [object];
	}
	return _map(function (item) {
		return _assoc(key, item, object);
	}, object[key]);
});
/** @line 32 */
(function (e, r) {
	return e in r && y(r[e])
		? b(function (t) {
				return hr(e, t, r);
			}, r[e])
		: [r];
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/useWith.js
 * @license MIT
 */
/** @line 33 */
(function useWith2(fn, transformers) {
	return curryN_default(transformers.length, function () {
		var args = [];
		var idx = 0;
		while (idx < transformers.length) {
			args.push(transformers[idx].call(this, arguments[idx]));
			idx += 1;
		}
		return fn.apply(this, args.concat(Array.prototype.slice.call(arguments, transformers.length)));
	});
});
/** @line 33 */
(function (r, t) {
	return d(t.length, function () {
		for (var o = [], n = 0; n < t.length;) (o.push(t[n].call(this, arguments[n])), (n += 1));
		return r.apply(this, o.concat(Array.prototype.slice.call(arguments, t.length)));
	});
});
/** @line 34 */
(function () {
	var args = [];
	var idx = 0;
	while (idx < transformers.length) {
		args.push(transformers[idx].call(this, arguments[idx]));
		idx += 1;
	}
	return fn.apply(this, args.concat(Array.prototype.slice.call(arguments, transformers.length)));
});
/** @line 34 */
(function () {
	for (var o = [], n = 0; n < t.length;) (o.push(t[n].call(this, arguments[n])), (n += 1));
	return r.apply(this, o.concat(Array.prototype.slice.call(arguments, t.length)));
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/values.js
 * @license MIT
 */
/** @line 21 */
(function values2(obj) {
	var props3 = keys_default(obj);
	var len = props3.length;
	var vals = [];
	var idx = 0;
	while (idx < len) {
		vals[idx] = obj[props3[idx]];
		idx += 1;
	}
	return vals;
});
/** @line 21 */
(function (r) {
	for (var t = w(r), o = t.length, n = [], a = 0; a < o;) ((n[a] = r[t[a]]), (a += 1));
	return n;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/where.js
 * @license MIT
 */
/** @line 39 */
(function where2(spec, testObj) {
	for (var prop2 in spec) {
		if (_has(prop2, spec) && !spec[prop2](testObj[prop2])) {
			return false;
		}
	}
	return true;
});
/** @line 39 */
(function (r, t) {
	for (var o in r) if (h(o, r) && !r[o](t[o])) return !1;
	return !0;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/whereAny.js
 * @license MIT
 */
/** @line 38 */
(function whereAny2(spec, testObj) {
	for (var prop2 in spec) {
		if (_has(prop2, spec) && spec[prop2](testObj[prop2])) {
			return true;
		}
	}
	return false;
});
/** @line 38 */
(function (r, t) {
	for (var o in r) if (h(o, r) && r[o](t[o])) return !0;
	return !1;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/without.js
 * @license MIT
 */
/** @line 24 */
(function without2(xs, list) {
	var toRemove = new Set_default();
	for (var i = 0; i < xs.length; i += 1) {
		toRemove.add(xs[i]);
	}
	return reject_default(toRemove.has.bind(toRemove), list);
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/xprod.js
 * @license MIT
 */
/** @line 21 */
(function xprod2(a, b) {
	var i = 0;
	var ilen = a.length;
	var j;
	var jlen = b.length;
	var result = Array(ilen * jlen);
	while (i < ilen) {
		j = 0;
		while (j < jlen) {
			result[i * jlen + j] = [a[i], b[j]];
			j += 1;
		}
		i += 1;
	}
	return result;
});
/** @line 21 */
(function (r, t) {
	for (var o = 0, n = r.length, a, i = t.length, m = Array(n * i); o < n;) {
		for (a = 0; a < i;) ((m[o * i + a] = [r[o], t[a]]), (a += 1));
		o += 1;
	}
	return m;
});
/** @line 21 */
(function (t, n) {
	for (var r, e = 0, u = t.length, i = n.length, o = Array(u * i); e < u;) {
		for (r = 0; r < i;) ((o[e * i + r] = [t[e], n[r]]), (r += 1));
		e += 1;
	}
	return o;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/zip.js
 * @license MIT
 */
/** @line 22 */
(function zip2(a, b) {
	var len = Math.min(a.length, b.length);
	var rv = Array(len);
	var idx = 0;
	while (idx < len) {
		rv[idx] = [a[idx], b[idx]];
		idx += 1;
	}
	return rv;
});
/** @line 22 */
(function (r, t) {
	for (var o = Math.min(r.length, t.length), n = Array(o), a = 0; a < o;)
		((n[a] = [r[a], t[a]]), (a += 1));
	return n;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/zipObj.js
 * @license MIT
 */
/** @line 20 */
(function zipObj2(keys4, values3) {
	var idx = 0;
	var len = Math.min(keys4.length, values3.length);
	var out = {};
	while (idx < len) {
		out[keys4[idx]] = values3[idx];
		idx += 1;
	}
	return out;
});
/** @line 20 */
(function (r, t) {
	for (var o = 0, n = Math.min(r.length, t.length), a = {}; o < n;) ((a[r[o]] = t[o]), (o += 1));
	return a;
});
/**
 * @package ramda
 * @version 0.32.0
 * @source https://unpkg.com/ramda@0.32.0/es/zipWith.js
 * @license MIT
 */
/** @line 27 */
(function zipWith2(fn, a, b) {
	var len = Math.min(a.length, b.length);
	var rv = Array(len);
	var idx = 0;
	while (idx < len) {
		rv[idx] = fn(a[idx], b[idx]);
		idx += 1;
	}
	return rv;
});
/** @line 27 */
(function (r, t, o) {
	for (var n = Math.min(t.length, o.length), a = Array(n), i = 0; i < n;)
		((a[i] = r(t[i], o[i])), (i += 1));
	return a;
});
