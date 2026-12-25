// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/scheduled/scheduleIterable.js
 * @license Apache-2.0
 */
/** @line 5 */
(function ut(r, t) {
	return new w(function (e) {
		var o;
		return (
			R(e, t, function () {
				((o = r[et]()),
					R(
						e,
						t,
						function () {
							var n, i, u;
							try {
								((n = o.next()), (i = n.value), (u = n.done));
							} catch (f) {
								e.error(f);
								return;
							}
							u ? e.complete() : e.next(i);
						},
						0,
						!0,
					));
			}),
			function () {
				return y(o?.return) && o.return();
			}
		);
	});
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/util/executeSchedule.js
 * @license Apache-2.0
 */
/** @line 1 */
(function nG(n, t, r, e, i) {
	(void 0 === e && (e = 0), void 0 === i && (i = !1));
	var o = t.schedule(function () {
		(r(), i ? n.add(this.schedule(null, e)) : this.unsubscribe());
	}, e);
	if ((n.add(o), !i)) return o;
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/operators/observeOn.js
 * @license Apache-2.0
 */
/** @line 6 */
(function (source, subscriber) {
	source.subscribe(
		createOperatorSubscriber(
			subscriber,
			function (value) {
				return executeSchedule(
					subscriber,
					scheduler,
					function () {
						return subscriber.next(value);
					},
					delay2,
				);
			},
			function () {
				return executeSchedule(
					subscriber,
					scheduler,
					function () {
						return subscriber.complete();
					},
					delay2,
				);
			},
			function (err) {
				return executeSchedule(
					subscriber,
					scheduler,
					function () {
						return subscriber.error(err);
					},
					delay2,
				);
			},
		),
	);
});
/**
 * @package rxjs
 * @version 6.6.7
 * @source https://unpkg.com/rxjs@6.6.7/_esm5/internal/Subscriber.js
 * @license Apache-2.0
 */
/** @line 100 */
(function e(t, n, o, i) {
	var s = r.call(this) || this;
	s._parentSubscriber = t;
	var f,
		a = s;
	return (
		C(n)
			? (f = n)
			: n &&
				((f = n.next),
				(o = n.error),
				(i = n.complete),
				n !== Y &&
					((a = Object.create(n)),
					C(a.unsubscribe) && s.add(a.unsubscribe.bind(a)),
					(a.unsubscribe = s.unsubscribe.bind(s)))),
		(s._context = a),
		(s._next = f),
		(s._error = o),
		(s._complete = i),
		s
	);
});
/**
 * @package rxjs
 * @version 6.6.7
 * @source https://unpkg.com/rxjs@6.6.7/_esm5/internal/util/UnsubscriptionError.js
 * @license Apache-2.0
 */
/** @line 3 */
(function r(e) {
	return (
		Error.call(this),
		(this.message = e
			? e.length +
				` errors occurred during unsubscription:
` +
				e.map(function (t, n) {
					return n + 1 + ") " + t.toString();
				}).join(`
  `)
			: ""),
		(this.name = "UnsubscriptionError"),
		(this.errors = e),
		this
	);
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/scheduled/scheduleIterable.js
 * @license Apache-2.0
 */
/** @line 8 */
(function () {
	((o = r[et]()),
		R(
			e,
			t,
			function () {
				var n, i, u;
				try {
					((n = o.next()), (i = n.value), (u = n.done));
				} catch (f) {
					e.error(f);
					return;
				}
				u ? e.complete() : e.next(i);
			},
			0,
			!0,
		));
});
/**
 * @package rxjs
 * @version 6.6.7
 * @source https://unpkg.com/rxjs@6.6.7/_esm5/internal/scheduled/scheduleArray.js
 * @license Apache-2.0
 */
/** @line 5 */
(function (t) {
	var n = new l(),
		o = 0;
	return (
		n.add(
			e.schedule(function () {
				if (o === r.length) {
					t.complete();
					return;
				}
				(t.next(r[o++]), t.closed || n.add(this.schedule()));
			}),
		),
		n
	);
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/observable/innerFrom.js
 * @license Apache-2.0
 */
/** @line 68 */
(function Bn(r) {
	return new w(function (t) {
		var e, o;
		try {
			for (var n = P(r), i = n.next(); !i.done; i = n.next()) {
				var u = i.value;
				if ((t.next(u), t.closed)) return;
			}
		} catch (f) {
			e = { error: f };
		} finally {
			try {
				i && !i.done && (o = n.return) && o.call(n);
			} finally {
				if (e) throw e.error;
			}
		}
		t.complete();
	});
});
/**
 * @package rxjs
 * @version 6.6.7
 * @source https://unpkg.com/rxjs@6.6.7/_esm5/internal/util/toSubscriber.js
 * @license Apache-2.0
 */
/** @line 5 */
(function Ft(r, e, t) {
	if (r) {
		if (r instanceof v) return r;
		if (r[M]) return r[M]();
	}
	return !r && !e && !t ? new v(Y) : new v(r, e, t);
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/scheduled/scheduleAsyncIterable.js
 * @license Apache-2.0
 */
/** @line 3 */
(function n$(n, t) {
	if (!n) throw Error("Iterable cannot be null");
	return new V(function (r) {
		nG(r, t, function () {
			var e = n[Symbol.asyncIterator]();
			nG(
				r,
				t,
				function () {
					e.next().then(function (n) {
						n.done ? r.complete() : r.next(n.value);
					});
				},
				0,
				!0,
			);
		});
	});
});
/**
 * @package rxjs
 * @version 6.6.7
 * @source https://unpkg.com/rxjs@6.6.7/_esm5/internal/Subscriber.js
 * @license Apache-2.0
 */
/** @line 170 */
(function () {
	var t = this;
	if (!this.isStopped) {
		var n = this._parentSubscriber;
		if (this._complete) {
			var o = function () {
				return t._complete.call(t._context);
			};
			!x.useDeprecatedSynchronousErrorHandling || !n.syncErrorThrowable
				? (this.__tryOrUnsub(o), this.unsubscribe())
				: (this.__tryOrSetError(n, o), this.unsubscribe());
		} else this.unsubscribe();
	}
});
/**
 * @package rxjs
 * @version 6.6.7
 * @source https://unpkg.com/rxjs@6.6.7/_esm5/internal/Subscription.js
 * @license Apache-2.0
 */
/** @line 121 */
(function (e) {
	var t = this._subscriptions;
	if (t) {
		var n = t.indexOf(e);
		n !== -1 && t.splice(n, 1);
	}
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/lastValueFrom.js
 * @license Apache-2.0
 */
/** @line 4 */
(function (o, n) {
	var i = !1,
		u;
	r.subscribe({
		next: function (f) {
			((u = f), (i = !0));
		},
		error: n,
		complete: function () {
			i ? o(u) : e ? o(t.defaultValue) : n(new q());
		},
	});
});
/**
 * @package rxjs
 * @version 6.6.7
 * @source https://unpkg.com/rxjs@6.6.7/_esm5/internal/Subscriber.js
 * @license Apache-2.0
 */
/** @line 126 */
(function (t) {
	if (!this.isStopped && this._next) {
		var n = this._parentSubscriber;
		!x.useDeprecatedSynchronousErrorHandling || !n.syncErrorThrowable
			? this.__tryOrUnsub(this._next, t)
			: this.__tryOrSetError(n, this._next, t) && this.unsubscribe();
	}
});
/**
 * @package rxjs
 * @version 6.6.7
 * @source https://unpkg.com/rxjs@6.6.7/_esm5/internal/operators/filter.js
 * @license Apache-2.0
 */
/** @line 19 */
(function (r) {
	c(e, r);
	function e(t, n, o) {
		var i = r.call(this, t) || this;
		return ((i.predicate = n), (i.thisArg = o), (i.count = 0), i);
	}
	return (
		(e.prototype._next = function (t) {
			var n;
			try {
				n = this.predicate.call(this.thisArg, t, this.count++);
			} catch (o) {
				this.destination.error(o);
				return;
			}
			n && this.destination.next(t);
		}),
		e
	);
});
/**
 * @package rxjs
 * @version 6.6.7
 * @source https://unpkg.com/rxjs@6.6.7/_esm5/internal/Subscriber.js
 * @license Apache-2.0
 */
/** @line 137 */
(function (t) {
	if (!this.isStopped) {
		var n = this._parentSubscriber,
			o = x.useDeprecatedSynchronousErrorHandling;
		if (this._error)
			!o || !n.syncErrorThrowable
				? (this.__tryOrUnsub(this._error, t), this.unsubscribe())
				: (this.__tryOrSetError(n, this._error, t), this.unsubscribe());
		else if (n.syncErrorThrowable)
			(o ? ((n.syncErrorValue = t), (n.syncErrorThrown = !0)) : P(t), this.unsubscribe());
		else {
			if ((this.unsubscribe(), o)) throw t;
			P(t);
		}
	}
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/operators/observeOn.js
 * @license Apache-2.0
 */
/** @line 4 */
(function nJ(n, t) {
	return (
		void 0 === t && (t = 0),
		B(function (r, e) {
			r.subscribe(
				H(
					e,
					function (r) {
						return nG(
							e,
							n,
							function () {
								return e.next(r);
							},
							t,
						);
					},
					function () {
						return nG(
							e,
							n,
							function () {
								return e.complete();
							},
							t,
						);
					},
					function (r) {
						return nG(
							e,
							n,
							function () {
								return e.error(r);
							},
							t,
						);
					},
				),
			);
		})
	);
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/operators/subscribeOn.js
 * @license Apache-2.0
 */
/** @line 2 */
(function nX(n, t) {
	return (
		void 0 === t && (t = 0),
		B(function (r, e) {
			e.add(
				n.schedule(function () {
					return r.subscribe(e);
				}, t),
			);
		})
	);
});
/**
 * @package rxjs
 * @version 6.6.7
 * @source https://unpkg.com/rxjs@6.6.7/_esm5/internal/Observable.js
 * @license Apache-2.0
 */
/** @line 20 */
(function (e, t, n) {
	var o = this.operator,
		i = Ft(e, t, n);
	if (
		(o
			? i.add(o.call(i, this.source))
			: i.add(
					this.source || (x.useDeprecatedSynchronousErrorHandling && !i.syncErrorThrowable)
						? this._subscribe(i)
						: this._trySubscribe(i),
				),
		x.useDeprecatedSynchronousErrorHandling &&
			i.syncErrorThrowable &&
			((i.syncErrorThrowable = !1), i.syncErrorThrown))
	)
		throw i.syncErrorValue;
	return i;
});
/**
 * @package rxjs
 * @version 6.6.7
 * @source https://unpkg.com/rxjs@6.6.7/_esm5/internal/operators/map.js
 * @license Apache-2.0
 */
/** @line 23 */
(function (r) {
	c(e, r);
	function e(t, n, o) {
		var i = r.call(this, t) || this;
		return ((i.project = n), (i.count = 0), (i.thisArg = o || i), i);
	}
	return (
		(e.prototype._next = function (t) {
			var n;
			try {
				n = this.project.call(this.thisArg, t, this.count++);
			} catch (o) {
				this.destination.error(o);
				return;
			}
			this.destination.next(n);
		}),
		e
	);
});
/**
 * @package rxjs
 * @version 6.6.7
 * @source https://unpkg.com/rxjs@6.6.7/_esm5/internal/Subscriber.js
 * @license Apache-2.0
 */
/** @line 86 */
(function () {
	var t = this._parentOrParents;
	return (
		(this._parentOrParents = null),
		this.unsubscribe(),
		(this.closed = !1),
		(this.isStopped = !1),
		(this._parentOrParents = t),
		this
	);
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/operators/scanInternals.js
 * @license Apache-2.0
 */
/** @line 3 */
(function (i, u) {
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
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/scheduled/scheduleAsyncIterable.js
 * @license Apache-2.0
 */
/** @line 3 */
(function ft(r, t) {
	if (!r) throw new Error("Iterable cannot be null");
	return new w(function (e) {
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
});
/**
 * @package rxjs
 * @version 7.8.2
 * @source https://unpkg.com/rxjs@7.8.2/dist/esm5/internal/scheduled/scheduleArray.js
 * @license Apache-2.0
 */
/** @line 2 */
(function Me(r, t) {
	return new w(function (e) {
		var o = 0;
		return t.schedule(function () {
			o === r.length ? e.complete() : (e.next(r[o++]), e.closed || this.schedule());
		});
	});
});
