// Extracted from bundled and minified builds, then reformatted for review.
// See REFERENCES-LICENSE.txt for upstream copyright and license notices.
/**
 * @package @preact/signals-core
 * @version 1.15.0
 * @source https://unpkg.com/@preact/signals-core@1.15.0/dist/signals-core.module.js
 * @license MIT
 */

/** @line 1 */
(function C() {
	var i2 = r;
	r = [];
	return function () {
		var t2 = r;
		if (r && i2) i2 = i2.concat(r);
		r = i2;
		return t2;
	};
});
/** @line 1 */
(function E(i2) {
	return function () {
		var t2 = arguments,
			r2 = this;
		return n(function () {
			return f(function () {
				return i2.apply(r2, [].slice.call(t2));
			});
		});
	};
});

/** @line 1 */
(function () {
	var t2 = arguments,
		r2 = this;
	return n(function () {
		return f(function () {
			return i2.apply(r2, [].slice.call(t2));
		});
	});
});

/** @line 1 */
(function () {
	if (!(2 & this.f)) {
		this.f |= 6;
		for (var i2 = this.t; void 0 !== i2; i2 = i2.x) i2.t.N();
	}
});
/** @line 1 */
(function O(i2) {
	var n2 = i2.j;
	i2.j = void 0;
	if ("function" == typeof n2) {
		e++;
		var r2 = o;
		o = void 0;
		try {
			n2();
		} catch (t2) {
			i2.x = void 0;
			i2.f &= -2;
			i2.f |= 8;
			m(i2);
			throw t2;
		} finally {
			o = r2;
			t();
		}
	}
});
/** @line 1 */
(function P(i2) {
	return function () {
		var t2,
			o2,
			f2 = C();
		try {
			o2 = i2.apply(void 0, [].slice.call(arguments));
		} catch (i3) {
			var v2 = r;
			r = void 0;
			if (v2)
				try {
					n(function () {
						for (var i4 = 0; i4 < v2.length; i4++)
							try {
								v2[i4].dispose();
							} catch (i5) {}
					});
				} catch (i4) {}
			throw i3;
		} finally {
			t2 = f2();
		}
		k(o2, []);
		o2[Symbol.dispose] = E(function (i3, n2) {
			var r2 = t2;
			if (i3 !== o2) t2 = void 0;
			if (r2)
				for (var f3 = 0; f3 < r2.length; f3++) {
					var v3 = r2[f3];
					if (i3 !== o2) v3.dispose();
					else if (n2) {
						if (v3.x && 8 & v3.f) v3.c();
					} else {
						v3.f |= 8;
						if (!(1 & v3.f)) m(v3);
					}
				}
		});
		return o2;
	};
});
(function Z(i) {
	return function () {
		var o,
			n,
			r,
			e =
				((o = t),
				(t = []),
				function () {
					var i = t;
					return (t && o && (o = o.concat(t)), (t = o), i);
				});
		try {
			r = i.apply(void 0, [].slice.call(arguments));
		} catch (i) {
			var f = t;
			if (((t = void 0), f))
				try {
					s(function () {
						for (var t = 0; t < f.length; t++)
							try {
								f[t].dispose();
							} catch (t) {}
					});
				} catch (t) {}
			throw i;
		} finally {
			n = e();
		}
		return (
			W(r, []),
			(r[Symbol.dispose] = k(function (t, i) {
				var o = n;
				if ((t !== r && (n = void 0), o))
					for (var e = 0; e < o.length; e++) {
						var f = o[e];
						t !== r ? f.dispose() : i ? f.x && 8 & f.f && f.c() : ((f.f |= 8), 1 & f.f || U(f));
					}
			})),
			r
		);
	};
});

/** @line 1 */
(function () {
	var t2,
		o2,
		f2 = C();
	try {
		o2 = i2.apply(void 0, [].slice.call(arguments));
	} catch (i3) {
		var v2 = r;
		r = void 0;
		if (v2)
			try {
				n(function () {
					for (var i4 = 0; i4 < v2.length; i4++)
						try {
							v2[i4].dispose();
						} catch (i5) {}
				});
			} catch (i4) {}
		throw i3;
	} finally {
		t2 = f2();
	}
	k(o2, []);
	o2[Symbol.dispose] = E(function (i3, n2) {
		var r2 = t2;
		if (i3 !== o2) t2 = void 0;
		if (r2)
			for (var f3 = 0; f3 < r2.length; f3++) {
				var v3 = r2[f3];
				if (i3 !== o2) v3.dispose();
				else if (n2) {
					if (v3.x && 8 & v3.f) v3.c();
				} else {
					v3.f |= 8;
					if (!(1 & v3.f)) m(v3);
				}
			}
	});
	return o2;
});
(function () {
	var o,
		n,
		r,
		e =
			((o = t),
			(t = []),
			function () {
				var i = t;
				return (t && o && (o = o.concat(t)), (t = o), i);
			});
	try {
		r = i.apply(void 0, [].slice.call(arguments));
	} catch (i) {
		var f = t;
		if (((t = void 0), f))
			try {
				s(function () {
					for (var t = 0; t < f.length; t++)
						try {
							f[t].dispose();
						} catch (t) {}
				});
			} catch (t) {}
		throw i;
	} finally {
		n = e();
	}
	return (
		W(r, []),
		(r[Symbol.dispose] = k(function (t, i) {
			var o = n;
			if ((t !== r && (n = void 0), o))
				for (var e = 0; e < o.length; e++) {
					var f = o[e];
					t !== r ? f.dispose() : i ? f.x && 8 & f.f && f.c() : ((f.f |= 8), 1 & f.f || U(f));
				}
		})),
		r
	);
});

/** @line 1 */
(function (i3, n2) {
	var r2 = t2;
	if (i3 !== o2) t2 = void 0;
	if (r2)
		for (var f3 = 0; f3 < r2.length; f3++) {
			var v3 = r2[f3];
			if (i3 !== o2) v3.dispose();
			else if (n2) {
				if (v3.x && 8 & v3.f) v3.c();
			} else {
				v3.f |= 8;
				if (!(1 & v3.f)) m(v3);
			}
		}
});
/** @line 1 */
(function (i2) {
	var t2 = this,
		n2 = this.t;
	if (n2 !== i2 && void 0 === i2.e) {
		i2.x = n2;
		this.t = i2;
		if (void 0 !== n2) n2.e = i2;
		else
			f(function () {
				var i3;
				null == (i3 = t2.W) || i3.call(t2);
			});
	}
});
(function (i2) {
	if (void 0 === this.t) {
		this.f |= 36;
		for (var t2 = this.s; void 0 !== t2; t2 = t2.n) t2.S.S(t2);
	}
	l.prototype.S.call(this, i2);
});
(function S(i2, t2) {
	this.x = i2;
	this.j = void 0;
	this.s = void 0;
	this.u = void 0;
	this.f = 32;
	this.name = null == t2 ? void 0 : t2.name;
	if (r) r.push(this);
});
(function () {
	if (1 & this.f) throw new Error("Cycle detected");
	this.f |= 1;
	this.f &= -9;
	O(this);
	b(this);
	e++;
	var i2 = o;
	o = this;
	return g.bind(this, i2);
});
/** @line 1 */
(function T(i2, t2) {
	var r2 = new l(void 0, t2),
		o2 = new l(false),
		f2 = new l(false),
		v2 = new l(false),
		e2 = new l(void 0),
		h2 = r2;
	h2.pending = o2;
	h2.settled = f2;
	h2.failed = v2;
	h2.error = e2;
	h2.settlement = void 0;
	var s2,
		u2 = 0;
	function c2() {
		h2.settlement = void 0;
		null == s2 || s2();
		s2 = void 0;
	}
	function a2(i3, t3, v3) {
		if (i3 === u2)
			n(function () {
				if (t3) e2.value = v3;
				else {
					e2.value = void 0;
					r2.value = v3;
				}
				h2.failed.value = t3;
				f2.value = true;
				o2.value = false;
				c2();
			});
	}
	var d2 = x(
		function () {
			var t3,
				n2,
				r3 = this,
				f3 = ++u2;
			try {
				n2 = null != (t3 = i2()) && "function" == typeof t3.then;
			} catch (i3) {
				a2(f3, true, i3);
				return function () {
					if (f3 === u2) u2++;
				};
			}
			if (n2) {
				h2.settlement = new Promise(function (i3) {
					s2 = i3;
				});
				o2.value = true;
				Promise.resolve(t3).then(
					function (i3) {
						return a2(f3, false, i3);
					},
					function (i3) {
						return a2(f3, true, i3);
					},
				);
			} else a2(f3, false, t3);
			return function i3() {
				if (r3.x && 8 & r3.f) r3.j = i3;
				else if (f3 === u2) {
					u2++;
					o2.value = false;
					c2();
				}
			};
		},
		{ name: null == t2 ? void 0 : t2.name },
	);
	h2.dispose = d2;
	return h2;
});
/** @line 1 */
(function () {
	var t3,
		n2,
		r3 = this,
		f3 = ++u2;
	try {
		n2 = null != (t3 = i2()) && "function" == typeof t3.then;
	} catch (i3) {
		a2(f3, true, i3);
		return function () {
			if (f3 === u2) u2++;
		};
	}
	if (n2) {
		h2.settlement = new Promise(function (i3) {
			s2 = i3;
		});
		o2.value = true;
		Promise.resolve(t3).then(
			function (i3) {
				return a2(f3, false, i3);
			},
			function (i3) {
				return a2(f3, true, i3);
			},
		);
	} else a2(f3, false, t3);
	return function i3() {
		if (r3.x && 8 & r3.f) r3.j = i3;
		else if (f3 === u2) {
			u2++;
			o2.value = false;
			c2();
		}
	};
});
/** @line 1 */
(function i3() {
	if (r3.x && 8 & r3.f) r3.j = i3;
	else if (f3 === u2) {
		u2++;
		o2.value = false;
		c2();
	}
});
/** @line 1 */
(function a2(i3, t3, v3) {
	if (i3 === u2)
		n(function () {
			if (t3) e2.value = v3;
			else {
				e2.value = void 0;
				r2.value = v3;
			}
			h2.failed.value = t3;
			f2.value = true;
			o2.value = false;
			c2();
		});
});
/** @line 1 */
(function () {
	if (t3) e2.value = v3;
	else {
		e2.value = void 0;
		r2.value = v3;
	}
	h2.failed.value = t3;
	f2.value = true;
	o2.value = false;
	c2();
});
/** @line 1 */
(function (i2) {
	var t2 = this;
	if (void 0 !== this.t) {
		var n2 = i2.e,
			r2 = i2.x;
		if (void 0 !== n2) {
			n2.x = r2;
			i2.e = void 0;
		}
		if (void 0 !== r2) {
			r2.e = n2;
			i2.x = void 0;
		}
		if (i2 === this.t) {
			this.t = r2;
			if (void 0 === r2)
				f(function () {
					var i3;
					null == (i3 = t2.Z) || i3.call(t2);
				});
		}
	}
});
(function (i2) {
	if (void 0 !== this.t) {
		l.prototype.U.call(this, i2);
		if (void 0 === this.t) {
			this.f &= -33;
			for (var t2 = this.s; void 0 !== t2; t2 = t2.n) t2.S.U(t2);
		}
	}
});
/** @line 1 */
(function _(i2) {
	var t2 = i2.s,
		n2 = void 0;
	while (void 0 !== t2) {
		var r2 = t2.p;
		if (-1 === t2.i) {
			t2.S.U(t2);
			if (void 0 !== r2) r2.n = t2.n;
			if (void 0 !== t2.n) t2.n.p = r2;
		} else n2 = t2;
		t2.S.n = t2.r;
		if (void 0 !== t2.r) t2.r = void 0;
		t2 = r2;
	}
	i2.s = n2;
});
/** @line 1 */
(function b(i2) {
	for (var t2 = i2.s; void 0 !== t2; t2 = t2.n) {
		var n2 = t2.S.n;
		if (void 0 !== n2) t2.r = n2;
		t2.S.n = t2;
		t2.i = -1;
		if (void 0 === t2.n) {
			i2.s = t2;
			break;
		}
	}
});
/** @line 1 */
(function () {
	var i2 = this.S();
	try {
		if (8 & this.f) return;
		if (void 0 === this.x) return;
		var t2 = this.x();
		if ("function" == typeof t2) this.j = t2;
	} finally {
		i2();
	}
});
/** @line 1 */
(function d(i2) {
	if (void 0 !== o) {
		var t2 = i2.n;
		if (void 0 === t2 || t2.t !== o) {
			t2 = { i: 0, S: i2, p: o.s, n: void 0, t: o, e: void 0, x: void 0, r: t2 };
			if (void 0 !== o.s) o.s.n = t2;
			o.s = t2;
			i2.n = t2;
			if (32 & o.f) i2.S(t2);
			return t2;
		} else if (-1 === t2.i) {
			t2.i = 0;
			if (void 0 !== t2.n) {
				t2.n.p = t2.p;
				if (void 0 !== t2.p) t2.p.n = t2.n;
				t2.p = o.s;
				t2.n = void 0;
				o.s.n = t2;
				o.s = t2;
			}
			return t2;
		}
	}
});
/** @line 1 */
(function f(i2) {
	var t2 = o,
		n2 = r;
	o = void 0;
	r = void 0;
	try {
		return i2();
	} finally {
		o = t2;
		r = n2;
	}
});
/** @line 1 */
(function g(i2) {
	if (o !== this) throw new Error("Out-of-order effect");
	_(this);
	o = i2;
	this.f &= -2;
	try {
		if (8 & this.f) m(this);
	} finally {
		t();
	}
});
/** @line 1 */
(function () {
	if (1 & this.f) throw new Error("Cycle detected");
	var i2 = d(this);
	this.h();
	if (void 0 !== i2) i2.i = this.i;
	if (16 & this.f) throw this.v;
	return this.v;
});
/** @line 1 */
(function () {
	this.f &= -3;
	if (1 & this.f) return false;
	if (32 == (36 & this.f)) return true;
	this.f &= -5;
	if (this.g === a) return true;
	this.g = a;
	this.f |= 1;
	if (this.i > 0 && !w(this)) {
		this.f &= -2;
		return true;
	}
	var i2 = o;
	try {
		b(this);
		o = this;
		var t2 = this.x();
		if (16 & this.f || this.v !== t2 || 0 === this.i) {
			this.v = t2;
			this.f &= -17;
			this.i++;
		}
	} catch (i3) {
		this.v = i3;
		this.f |= 16;
		this.i++;
	}
	o = i2;
	_(this);
	this.f &= -2;
	return true;
});
/** @line 1 */
(function j(i2, t2) {
	l.call(this, void 0, t2);
	this.x = i2;
	this.s = void 0;
	this.g = a - 1;
	this.f = 4;
});
/** @line 1 */
(function (i2, t2) {
	t2.push(i2);
	for (
		var n2 = "[object Object]" === Object.prototype.toString.call(i2),
			r2 = /* @__PURE__ */ Object.create(null),
			o2 = i2;
		o2 && o2 !== Object.prototype;
		o2 = n2 && Object.getPrototypeOf(o2)
	) {
		var f2 = Object.getOwnPropertyDescriptors(o2);
		for (var v2 in f2)
			if (!r2[v2]) {
				r2[v2] = true;
				var e2 = f2[v2].value;
				if ("function" == typeof e2) {
					if ("constructor" !== v2) i2[v2] = E(e2);
				} else if (
					o2 === i2 &&
					"object" == typeof e2 &&
					null !== e2 &&
					!("brand" in e2) &&
					t2.indexOf(e2) < 0
				)
					k(e2, t2);
			}
	}
});
/** @line 1 */
(function l(i2, t2) {
	this.v = i2;
	this.i = 0;
	this.n = void 0;
	this.t = void 0;
	this.l = 0;
	this.W = null == t2 ? void 0 : t2.watched;
	this.Z = null == t2 ? void 0 : t2.unwatched;
	this.name = null == t2 ? void 0 : t2.name;
});
/** @line 1 */
(function m(i2) {
	for (var t2 = i2.s; void 0 !== t2; t2 = t2.n) t2.S.U(t2);
	i2.s = void 0;
	O(i2);
});
/** @line 1 */
(function n(i2) {
	if (e > 0) return i2();
	u = ++s;
	e++;
	try {
		return i2();
	} finally {
		t();
	}
});
/** @line 1 */
(function (i2) {
	if (i2 !== this.v) {
		if (h > 100) throw new Error("Cycle detected");
		!(function (i3) {
			if (0 !== e && 0 === h) {
				if (i3.l !== u) {
					i3.l = u;
					c = { S: i3, v: i3.v, i: i3.i, o: c };
				}
			}
		})(this);
		this.v = i2;
		this.i++;
		a++;
		e++;
		try {
			for (var n2 = this.t; void 0 !== n2; n2 = n2.x) n2.t.N();
		} finally {
			t();
		}
	}
});
/** @line 1 */
(function (i3) {
	if (0 !== e && 0 === h) {
		if (i3.l !== u) {
			i3.l = u;
			c = { S: i3, v: i3.v, i: i3.i, o: c };
		}
	}
});
/** @line 1 */
(function (i2) {
	var t2 = this;
	return x(
		function () {
			var n2 = t2.value;
			f(function () {
				return i2(n2);
			});
		},
		{ name: "sub" },
	);
});

/** @line 1 */
(function t() {
	if (!(e > 1)) {
		var i2,
			t2 = false;
		!(function () {
			var i3 = c;
			c = void 0;
			while (void 0 !== i3) {
				var t3 = i3.S;
				if (t3.v === i3.v) {
					for (var n3 = t3.t; void 0 !== n3; n3 = n3.x) if (n3.i === i3.i) n3.i = t3.i;
				}
				i3 = i3.o;
			}
		})();
		while (void 0 !== v) {
			var n2 = v;
			v = void 0;
			h++;
			while (void 0 !== n2) {
				var r2 = n2.u;
				n2.u = void 0;
				n2.f &= -3;
				if (!(8 & n2.f) && w(n2))
					try {
						n2.c();
					} catch (n3) {
						if (!t2) {
							i2 = n3;
							t2 = true;
						}
					}
				n2 = r2;
			}
		}
		h = 0;
		e--;
		if (t2) throw i2;
	} else e--;
});
/** @line 1 */
(function () {
	var i3 = c;
	c = void 0;
	while (void 0 !== i3) {
		var t3 = i3.S;
		if (t3.v === i3.v) {
			for (var n3 = t3.t; void 0 !== n3; n3 = n3.x) if (n3.i === i3.i) n3.i = t3.i;
		}
		i3 = i3.o;
	}
});
/** @line 1 */
(function w(i2) {
	for (var t2 = i2.s; void 0 !== t2; t2 = t2.n)
		if (t2.S.i !== t2.i || !t2.S.h() || t2.S.i !== t2.i) return true;
	return false;
});
/** @line 1 */
(function x(i2, t2) {
	var n2 = new S(i2, t2);
	try {
		n2.c();
	} catch (i3) {
		n2.d();
		throw i3;
	}
	var r2 = n2.d.bind(n2);
	r2[Symbol.dispose] = r2;
	return r2;
});
