// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package events
 * @version 3.3.0
 * @source https://unpkg.com/events@3.3.0/events.js
 * @license MIT
 */
/** @line 81 */
(function (arg) {
	if (typeof arg !== "number" || arg < 0 || NumberIsNaN(arg)) {
		throw new RangeError(
			'The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' +
				arg +
				".",
		);
	}
	defaultMaxListeners = arg;
});
/** @line 81 */
(function (t) {
	if (typeof t != "number" || t < 0 || y(t))
		throw new RangeError(
			'The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' +
				t +
				".",
		);
	L = t;
});
/** @line 81 */
(function (e) {
	if ("number" != typeof e || e < 0 || i(e))
		throw RangeError(
			'The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' +
				e +
				".",
		);
	u = e;
});
/** @line 89 */
(function () {
	if (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) {
		this._events = /* @__PURE__ */ Object.create(null);
		this._eventsCount = 0;
	}
	this._maxListeners = this._maxListeners || void 0;
});
/** @line 89 */
(function () {
	((this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) &&
		((this._events = Object.create(null)), (this._eventsCount = 0)),
		(this._maxListeners = this._maxListeners || void 0));
});
/** @line 89 */
(function () {
	((void 0 === this._events || this._events === Object.getPrototypeOf(this)._events) &&
		((this._events = Object.create(null)), (this._eventsCount = 0)),
		(this._maxListeners = this._maxListeners || void 0));
});
/** @line 102 */
(function setMaxListeners(n) {
	if (typeof n !== "number" || n < 0 || NumberIsNaN(n)) {
		throw new RangeError(
			'The value of "n" is out of range. It must be a non-negative number. Received ' + n + ".",
		);
	}
	this._maxListeners = n;
	return this;
});
/** @line 102 */
(function (e) {
	if (typeof e != "number" || e < 0 || y(e))
		throw new RangeError(
			'The value of "n" is out of range. It must be a non-negative number. Received ' + e + ".",
		);
	return ((this._maxListeners = e), this);
});
/** @line 102 */
(function (e) {
	if ("number" != typeof e || e < 0 || i(e))
		throw RangeError(
			'The value of "n" is out of range. It must be a non-negative number. Received ' + e + ".",
		);
	return ((this._maxListeners = e), this);
});
/** @line 120 */
(function emit(type) {
	var args = [];
	for (var i = 1; i < arguments.length; i++) args.push(arguments[i]);
	var doError = type === "error";
	var events = this._events;
	if (events !== void 0) doError = doError && events.error === void 0;
	else if (!doError) return false;
	if (doError) {
		var er;
		if (args.length > 0) er = args[0];
		if (er instanceof Error) {
			throw er;
		}
		var err = new Error("Unhandled error." + (er ? " (" + er.message + ")" : ""));
		err.context = er;
		throw err;
	}
	var handler = events[type];
	if (handler === void 0) return false;
	if (typeof handler === "function") {
		ReflectApply(handler, this, args);
	} else {
		var len = handler.length;
		var listeners = arrayClone(handler, len);
		for (var i = 0; i < len; ++i) ReflectApply(listeners[i], this, args);
	}
	return true;
});
/** @line 120 */
(function (e) {
	for (var n = [], r = 1; r < arguments.length; r++) n.push(arguments[r]);
	var i = e === "error",
		f = this._events;
	if (f !== void 0) i = i && f.error === void 0;
	else if (!i) return !1;
	if (i) {
		var s;
		if ((n.length > 0 && (s = n[0]), s instanceof Error)) throw s;
		var u = new Error("Unhandled error." + (s ? " (" + s.message + ")" : ""));
		throw ((u.context = s), u);
	}
	var c = f[e];
	if (c === void 0) return !1;
	if (typeof c == "function") m(c, this, n);
	else for (var h = c.length, j = O(c, h), r = 0; r < h; ++r) m(j[r], this, n);
	return !0;
});
/** @line 120 */
(function (e) {
	for (var t = [], n = 1; n < arguments.length; n++) t.push(arguments[n]);
	var r = "error" === e,
		i = this._events;
	if (void 0 !== i) r = r && void 0 === i.error;
	else if (!r) return !1;
	if (r) {
		if ((t.length > 0 && (s = t[0]), s instanceof Error)) throw s;
		var s,
			u = Error("Unhandled error." + (s ? " (" + s.message + ")" : ""));
		throw ((u.context = s), u);
	}
	var f = i[e];
	if (void 0 === f) return !1;
	if ("function" == typeof f) o(f, this, t);
	else for (var c = f.length, l = y(f, c), n = 0; n < c; ++n) o(l[n], this, t);
	return !0;
});
/** @line 164 */
(function _addListener(target, type, listener, prepend) {
	var m;
	var events;
	var existing;
	checkListener(listener);
	events = target._events;
	if (events === void 0) {
		events = target._events = /* @__PURE__ */ Object.create(null);
		target._eventsCount = 0;
	} else {
		if (events.newListener !== void 0) {
			target.emit("newListener", type, listener.listener ? listener.listener : listener);
			events = target._events;
		}
		existing = events[type];
	}
	if (existing === void 0) {
		existing = events[type] = listener;
		++target._eventsCount;
	} else {
		if (typeof existing === "function") {
			existing = events[type] = prepend ? [listener, existing] : [existing, listener];
		} else if (prepend) {
			existing.unshift(listener);
		} else {
			existing.push(listener);
		}
		m = _getMaxListeners(target);
		if (m > 0 && existing.length > m && !existing.warned) {
			existing.warned = true;
			var w = new Error(
				"Possible EventEmitter memory leak detected. " +
					existing.length +
					" " +
					String(type) +
					" listeners added. Use emitter.setMaxListeners() to increase limit",
			);
			w.name = "MaxListenersExceededWarning";
			w.emitter = target;
			w.type = type;
			w.count = existing.length;
			ProcessEmitWarning(w);
		}
	}
	return target;
});
/** @line 164 */
(function _(t, e, n, r) {
	var i, f, s;
	if (
		(v(n),
		(f = t._events),
		f === void 0
			? ((f = t._events = Object.create(null)), (t._eventsCount = 0))
			: (f.newListener !== void 0 &&
					(t.emit("newListener", e, n.listener ? n.listener : n), (f = t._events)),
				(s = f[e])),
		s === void 0)
	)
		((s = f[e] = n), ++t._eventsCount);
	else if (
		(typeof s == "function" ? (s = f[e] = r ? [n, s] : [s, n]) : r ? s.unshift(n) : s.push(n),
		(i = g(t)),
		i > 0 && s.length > i && !s.warned)
	) {
		s.warned = !0;
		var u = new Error(
			"Possible EventEmitter memory leak detected. " +
				s.length +
				" " +
				String(e) +
				" listeners added. Use emitter.setMaxListeners() to increase limit",
		);
		((u.name = "MaxListenersExceededWarning"),
			(u.emitter = t),
			(u.type = e),
			(u.count = s.length),
			K(u));
	}
	return t;
});
/** @line 164 */
(function l(e, t, n, r) {
	if (
		(f(n),
		void 0 === (i = e._events)
			? ((i = e._events = Object.create(null)), (e._eventsCount = 0))
			: (void 0 !== i.newListener &&
					(e.emit("newListener", t, n.listener ? n.listener : n), (i = e._events)),
				(s = i[t])),
		void 0 === s)
	)
		((s = i[t] = n), ++e._eventsCount);
	else if (
		("function" == typeof s ? (s = i[t] = r ? [n, s] : [s, n]) : r ? s.unshift(n) : s.push(n),
		(o = c(e)) > 0 && s.length > o && !s.warned)
	) {
		s.warned = !0;
		var o,
			i,
			s,
			u = Error(
				"Possible EventEmitter memory leak detected. " +
					s.length +
					" " +
					String(t) +
					" listeners added. Use emitter.setMaxListeners() to increase limit",
			);
		((u.name = "MaxListenersExceededWarning"),
			(u.emitter = e),
			(u.type = t),
			(u.count = s.length),
			console && console.warn && console.warn(u));
	}
	return e;
});
/** @line 237 */
(function onceWrapper() {
	if (!this.fired) {
		this.target.removeListener(this.type, this.wrapFn);
		this.fired = true;
		if (arguments.length === 0) return this.listener.call(this.target);
		return this.listener.apply(this.target, arguments);
	}
});
/** @line 237 */
(function W() {
	if (!this.fired)
		return (
			this.target.removeListener(this.type, this.wrapFn),
			(this.fired = !0),
			arguments.length === 0
				? this.listener.call(this.target)
				: this.listener.apply(this.target, arguments)
		);
});
/** @line 237 */
(function p() {
	if (!this.fired)
		return (this.target.removeListener(this.type, this.wrapFn),
		(this.fired = !0),
		0 == arguments.length)
			? this.listener.call(this.target)
			: this.listener.apply(this.target, arguments);
});
/** @line 247 */
(function _onceWrap(target, type, listener) {
	var state = { fired: false, wrapFn: void 0, target, type, listener };
	var wrapped = onceWrapper.bind(state);
	wrapped.listener = listener;
	state.wrapFn = wrapped;
	return wrapped;
});
/** @line 247 */
(function w(t, e, n) {
	var r = { fired: !1, wrapFn: void 0, target: t, type: e, listener: n },
		i = W.bind(r);
	return ((i.listener = n), (r.wrapFn = i), i);
});
/** @line 270 */
(function removeListener(type, listener) {
	var list, events, position, i, originalListener;
	checkListener(listener);
	events = this._events;
	if (events === void 0) return this;
	list = events[type];
	if (list === void 0) return this;
	if (list === listener || list.listener === listener) {
		if (--this._eventsCount === 0) this._events = /* @__PURE__ */ Object.create(null);
		else {
			delete events[type];
			if (events.removeListener) this.emit("removeListener", type, list.listener || listener);
		}
	} else if (typeof list !== "function") {
		position = -1;
		for (i = list.length - 1; i >= 0; i--) {
			if (list[i] === listener || list[i].listener === listener) {
				originalListener = list[i].listener;
				position = i;
				break;
			}
		}
		if (position < 0) return this;
		if (position === 0) list.shift();
		else {
			spliceOne(list, position);
		}
		if (list.length === 1) events[type] = list[0];
		if (events.removeListener !== void 0)
			this.emit("removeListener", type, originalListener || listener);
	}
	return this;
});
/** @line 270 */
(function (e, n) {
	var r, i, f, s, u;
	if ((v(n), (i = this._events), i === void 0)) return this;
	if (((r = i[e]), r === void 0)) return this;
	if (r === n || r.listener === n)
		--this._eventsCount === 0
			? (this._events = Object.create(null))
			: (delete i[e], i.removeListener && this.emit("removeListener", e, r.listener || n));
	else if (typeof r != "function") {
		for (f = -1, s = r.length - 1; s >= 0; s--)
			if (r[s] === n || r[s].listener === n) {
				((u = r[s].listener), (f = s));
				break;
			}
		if (f < 0) return this;
		(f === 0 ? r.shift() : S(r, f),
			r.length === 1 && (i[e] = r[0]),
			i.removeListener !== void 0 && this.emit("removeListener", e, u || n));
	}
	return this;
});
/** @line 270 */
(function (e, t) {
	var n, r, o, i, s;
	if ((f(t), void 0 === (r = this._events) || void 0 === (n = r[e]))) return this;
	if (n === t || n.listener === t)
		0 == --this._eventsCount
			? (this._events = Object.create(null))
			: (delete r[e], r.removeListener && this.emit("removeListener", e, n.listener || t));
	else if ("function" != typeof n) {
		for (o = -1, i = n.length - 1; i >= 0; i--)
			if (n[i] === t || n[i].listener === t) {
				((s = n[i].listener), (o = i));
				break;
			}
		if (o < 0) return this;
		(0 === o
			? n.shift()
			: (function (e, t) {
					for (; t + 1 < e.length; t++) e[t] = e[t + 1];
					e.pop();
				})(n, o),
			1 === n.length && (r[e] = n[0]),
			void 0 !== r.removeListener && this.emit("removeListener", e, s || t));
	}
	return this;
});
/** @line 324 */
(function removeAllListeners(type) {
	var listeners, events, i;
	events = this._events;
	if (events === void 0) return this;
	if (events.removeListener === void 0) {
		if (arguments.length === 0) {
			this._events = /* @__PURE__ */ Object.create(null);
			this._eventsCount = 0;
		} else if (events[type] !== void 0) {
			if (--this._eventsCount === 0) this._events = /* @__PURE__ */ Object.create(null);
			else delete events[type];
		}
		return this;
	}
	if (arguments.length === 0) {
		var keys = Object.keys(events);
		var key;
		for (i = 0; i < keys.length; ++i) {
			key = keys[i];
			if (key === "removeListener") continue;
			this.removeAllListeners(key);
		}
		this.removeAllListeners("removeListener");
		this._events = /* @__PURE__ */ Object.create(null);
		this._eventsCount = 0;
		return this;
	}
	listeners = events[type];
	if (typeof listeners === "function") {
		this.removeListener(type, listeners);
	} else if (listeners !== void 0) {
		for (i = listeners.length - 1; i >= 0; i--) {
			this.removeListener(type, listeners[i]);
		}
	}
	return this;
});
/** @line 324 */
(function (e) {
	var n, r, i;
	if (((r = this._events), r === void 0)) return this;
	if (r.removeListener === void 0)
		return (
			arguments.length === 0
				? ((this._events = Object.create(null)), (this._eventsCount = 0))
				: r[e] !== void 0 &&
					(--this._eventsCount === 0 ? (this._events = Object.create(null)) : delete r[e]),
			this
		);
	if (arguments.length === 0) {
		var f = Object.keys(r),
			s;
		for (i = 0; i < f.length; ++i)
			((s = f[i]), s !== "removeListener" && this.removeAllListeners(s));
		return (
			this.removeAllListeners("removeListener"),
			(this._events = Object.create(null)),
			(this._eventsCount = 0),
			this
		);
	}
	if (((n = r[e]), typeof n == "function")) this.removeListener(e, n);
	else if (n !== void 0) for (i = n.length - 1; i >= 0; i--) this.removeListener(e, n[i]);
	return this;
});
/** @line 324 */
(function (e) {
	var t, n, r;
	if (void 0 === (n = this._events)) return this;
	if (void 0 === n.removeListener)
		return (
			0 == arguments.length
				? ((this._events = Object.create(null)), (this._eventsCount = 0))
				: void 0 !== n[e] &&
					(0 == --this._eventsCount ? (this._events = Object.create(null)) : delete n[e]),
			this
		);
	if (0 == arguments.length) {
		var o,
			i = Object.keys(n);
		for (r = 0; r < i.length; ++r) "removeListener" !== (o = i[r]) && this.removeAllListeners(o);
		return (
			this.removeAllListeners("removeListener"),
			(this._events = Object.create(null)),
			(this._eventsCount = 0),
			this
		);
	}
	if ("function" == typeof (t = n[e])) this.removeListener(e, t);
	else if (void 0 !== t) for (r = t.length - 1; r >= 0; r--) this.removeListener(e, t[r]);
	return this;
});
/** @line 374 */
(function _listeners(target, type, unwrap) {
	var events = target._events;
	if (events === void 0) return [];
	var evlistener = events[type];
	if (evlistener === void 0) return [];
	if (typeof evlistener === "function")
		return unwrap ? [evlistener.listener || evlistener] : [evlistener];
	return unwrap ? unwrapListeners(evlistener) : arrayClone(evlistener, evlistener.length);
});
/** @line 374 */
(function b(t, e, n) {
	var r = t._events;
	if (r === void 0) return [];
	var i = r[e];
	return i === void 0
		? []
		: typeof i == "function"
			? n
				? [i.listener || i]
				: [i]
			: n
				? U(i)
				: O(i, i.length);
});
/** @line 374 */
(function a(e, t, n) {
	var r = e._events;
	if (void 0 === r) return [];
	var o = r[t];
	return void 0 === o
		? []
		: "function" == typeof o
			? n
				? [o.listener || o]
				: [o]
			: n
				? (function (e) {
						for (var t = Array(e.length), n = 0; n < t.length; ++n) t[n] = e[n].listener || e[n];
						return t;
					})(o)
				: y(o, o.length);
});
/** @line 408 */
(function listenerCount(type) {
	var events = this._events;
	if (events !== void 0) {
		var evlistener = events[type];
		if (typeof evlistener === "function") {
			return 1;
		} else if (evlistener !== void 0) {
			return evlistener.length;
		}
	}
	return 0;
});
/** @line 408 */
(function E(t) {
	var e = this._events;
	if (e !== void 0) {
		var n = e[t];
		if (typeof n == "function") return 1;
		if (n !== void 0) return n.length;
	}
	return 0;
});
/** @line 408 */
(function h(e) {
	var t = this._events;
	if (void 0 !== t) {
		var n = t[e];
		if ("function" == typeof n) return 1;
		if (void 0 !== n) return n.length;
	}
	return 0;
});
/** @line 428 */
(function arrayClone(arr, n) {
	var copy = new Array(n);
	for (var i = 0; i < n; ++i) copy[i] = arr[i];
	return copy;
});
/** @line 428 */
(function O(t, e) {
	for (var n = new Array(e), r = 0; r < e; ++r) n[r] = t[r];
	return n;
});
/** @line 428 */
(function y(e, t) {
	for (var n = Array(t), r = 0; r < t; ++r) n[r] = e[r];
	return n;
});
/** @line 441 */
(function unwrapListeners(arr) {
	var ret = new Array(arr.length);
	for (var i = 0; i < ret.length; ++i) {
		ret[i] = arr[i].listener || arr[i];
	}
	return ret;
});
/** @line 441 */
(function U(t) {
	for (var e = new Array(t.length), n = 0; n < e.length; ++n) e[n] = t[n].listener || t[n];
	return e;
});
/** @line 449 */
(function once(emitter, name) {
        return new Promise(function(resolve, reject) {
          function errorListener(err) {
            emitter.removeListener(name, resolver);
            reject(err);
          }
          function resolver() {
            if (typeof emitter.removeListener === "function") {
              emitter.removeListener("error", errorListener);
            }
            resolve([].slice.call(arguments));
          }
          ;
          eventTargetAgnosticAddListener(emitter, name, resolver, { once: true });
          if (name !== "error") {
            addErrorHandlerIfEventEmitter(emitter, errorListener, { once: true });
          }
        });
      });
/** @line 449 */
(function k(t, e) {
	return new Promise(function (n, r) {
		function i(s) {
			(t.removeListener(e, f), r(s));
		}
		function f() {
			(typeof t.removeListener == "function" && t.removeListener("error", i),
				n([].slice.call(arguments)));
		}
		(x(t, e, f, { once: !0 }), e !== "error" && H(t, i, { once: !0 }));
	});
});
/** @line 449 */
(function (e, t) {
	return new Promise(function (n, r) {
		var o;
		function i(n) {
			(e.removeListener(t, s), r(n));
		}
		function s() {
			("function" == typeof e.removeListener && e.removeListener("error", i),
				n([].slice.call(arguments)));
		}
		(d(e, t, s, { once: !0 }),
			"error" !== t && ((o = { once: !0 }), "function" == typeof e.on && d(e, "error", i, o)));
	});
});
/** @line 450 */
(function(resolve, reject) {
          function errorListener(err) {
            emitter.removeListener(name, resolver);
            reject(err);
          }
          function resolver() {
            if (typeof emitter.removeListener === "function") {
              emitter.removeListener("error", errorListener);
            }
            resolve([].slice.call(arguments));
          }
          ;
          eventTargetAgnosticAddListener(emitter, name, resolver, { once: true });
          if (name !== "error") {
            addErrorHandlerIfEventEmitter(emitter, errorListener, { once: true });
          }
        });
/** @line 450 */
(function (n, r) {
	function i(s) {
		(t.removeListener(e, f), r(s));
	}
	function f() {
		(typeof t.removeListener == "function" && t.removeListener("error", i),
			n([].slice.call(arguments)));
	}
	(x(t, e, f, { once: !0 }), e !== "error" && H(t, i, { once: !0 }));
});
/** @line 450 */
(function (n, r) {
	var o;
	function i(n) {
		(e.removeListener(t, s), r(n));
	}
	function s() {
		("function" == typeof e.removeListener && e.removeListener("error", i),
			n([].slice.call(arguments)));
	}
	(d(e, t, s, { once: !0 }),
		"error" !== t && ((o = { once: !0 }), "function" == typeof e.on && d(e, "error", i, o)));
});
/** @line 476 */
(function eventTargetAgnosticAddListener(emitter, name, listener, flags) {
	if (typeof emitter.on === "function") {
		if (flags.once) {
			emitter.once(name, listener);
		} else {
			emitter.on(name, listener);
		}
	} else if (typeof emitter.addEventListener === "function") {
		emitter.addEventListener(name, function wrapListener(arg) {
			if (flags.once) {
				emitter.removeEventListener(name, wrapListener);
			}
			listener(arg);
		});
	} else {
		throw new TypeError(
			'The "emitter" argument must be of type EventEmitter. Received type ' + typeof emitter,
		);
	}
});
/** @line 476 */
(function x(t, e, n, r) {
	if (typeof t.on == "function") r.once ? t.once(e, n) : t.on(e, n);
	else if (typeof t.addEventListener == "function")
		t.addEventListener(e, function i(f) {
			(r.once && t.removeEventListener(e, i), n(f));
		});
	else
		throw new TypeError(
			'The "emitter" argument must be of type EventEmitter. Received type ' + typeof t,
		);
});
/** @line 476 */
(function d(e, t, n, r) {
	if ("function" == typeof e.on) r.once ? e.once(t, n) : e.on(t, n);
	else if ("function" == typeof e.addEventListener)
		e.addEventListener(t, function o(i) {
			(r.once && e.removeEventListener(t, o), n(i));
		});
	else
		throw TypeError(
			'The "emitter" argument must be of type EventEmitter. Received type ' + typeof e,
		);
});
