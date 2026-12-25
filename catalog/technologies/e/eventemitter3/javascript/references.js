// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package eventemitter3
 * @version 5.0.4
 * @source https://unpkg.com/eventemitter3@5.0.4/index.js
 * @license MIT
 */
/** @line 58 */
(function addListener(emitter, event, fn, context, once) {
	if (typeof fn !== "function") {
		throw new TypeError("The listener must be a function");
	}
	var listener = new EE(fn, context || emitter, once),
		evt = prefix ? prefix + event : event;
	if (!emitter._events[evt]) ((emitter._events[evt] = listener), emitter._eventsCount++);
	else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
	else emitter._events[evt] = [emitter._events[evt], listener];
	return emitter;
});
/** @line 58 */
(function g(n, e, t, s, i) {
	if (typeof t != "function") throw new TypeError("The listener must be a function");
	var u = new q(t, s || n, i),
		o = l ? l + e : e;
	return (
		n._events[o]
			? n._events[o].fn
				? (n._events[o] = [n._events[o], u])
				: n._events[o].push(u)
			: ((n._events[o] = u), n._eventsCount++),
		n
	);
});
/** @line 58 */
(function i(e, t, n, o, i) {
	if ("function" != typeof n) throw TypeError("The listener must be a function");
	var c = new s(n, o || e, i),
		f = r ? r + t : t;
	return (
		e._events[f]
			? e._events[f].fn
				? (e._events[f] = [e._events[f], c])
				: e._events[f].push(c)
			: ((e._events[f] = c), e._eventsCount++),
		e
	);
});
/** @line 104 */
(function eventNames() {
	var names = [],
		events,
		name;
	if (this._eventsCount === 0) return names;
	for (name in (events = this._events)) {
		if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
	}
	if (Object.getOwnPropertySymbols) {
		return names.concat(Object.getOwnPropertySymbols(events));
	}
	return names;
});
/** @line 104 */
(function () {
	var e = [],
		t,
		s;
	if (this._eventsCount === 0) return e;
	for (s in (t = this._events)) j.call(t, s) && e.push(l ? s.slice(1) : s);
	return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
});
/** @line 104 */
(function () {
	var e,
		t,
		o = [];
	if (0 === this._eventsCount) return o;
	for (t in (e = this._events)) n.call(e, t) && o.push(r ? t.slice(1) : t);
	return Object.getOwnPropertySymbols ? o.concat(Object.getOwnPropertySymbols(e)) : o;
});
/** @line 129 */
(function listeners(event) {
	var evt = prefix ? prefix + event : event,
		handlers = this._events[evt];
	if (!handlers) return [];
	if (handlers.fn) return [handlers.fn];
	for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
		ee[i] = handlers[i].fn;
	}
	return ee;
});
/** @line 129 */
(function (e) {
	var t = l ? l + e : e,
		s = this._events[t];
	if (!s) return [];
	if (s.fn) return [s.fn];
	for (var i = 0, u = s.length, o = new Array(u); i < u; i++) o[i] = s[i].fn;
	return o;
});
/** @line 129 */
(function (e) {
	var t = r ? r + e : e,
		n = this._events[t];
	if (!n) return [];
	if (n.fn) return [n.fn];
	for (var o = 0, s = n.length, i = Array(s); o < s; o++) i[o] = n[o].fn;
	return i;
});
/** @line 150 */
(function listenerCount(event) {
	var evt = prefix ? prefix + event : event,
		listeners = this._events[evt];
	if (!listeners) return 0;
	if (listeners.fn) return 1;
	return listeners.length;
});
/** @line 150 */
(function (e) {
	var t = l ? l + e : e,
		s = this._events[t];
	return s ? (s.fn ? 1 : s.length) : 0;
});
/** @line 166 */
(function emit(event, a1, a2, a3, a4, a5) {
	var evt = prefix ? prefix + event : event;
	if (!this._events[evt]) return false;
	var listeners = this._events[evt],
		len = arguments.length,
		args,
		i;
	if (listeners.fn) {
		if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
		switch (len) {
			case 1:
				return (listeners.fn.call(listeners.context), true);
			case 2:
				return (listeners.fn.call(listeners.context, a1), true);
			case 3:
				return (listeners.fn.call(listeners.context, a1, a2), true);
			case 4:
				return (listeners.fn.call(listeners.context, a1, a2, a3), true);
			case 5:
				return (listeners.fn.call(listeners.context, a1, a2, a3, a4), true);
			case 6:
				return (listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true);
		}
		for (i = 1, args = new Array(len - 1); i < len; i++) {
			args[i - 1] = arguments[i];
		}
		listeners.fn.apply(listeners.context, args);
	} else {
		var length = listeners.length,
			j;
		for (i = 0; i < length; i++) {
			if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
			switch (len) {
				case 1:
					listeners[i].fn.call(listeners[i].context);
					break;
				case 2:
					listeners[i].fn.call(listeners[i].context, a1);
					break;
				case 3:
					listeners[i].fn.call(listeners[i].context, a1, a2);
					break;
				case 4:
					listeners[i].fn.call(listeners[i].context, a1, a2, a3);
					break;
				default:
					if (!args)
						for (j = 1, args = new Array(len - 1); j < len; j++) {
							args[j - 1] = arguments[j];
						}
					listeners[i].fn.apply(listeners[i].context, args);
			}
		}
	}
	return true;
});
/** @line 166 */
(function (e, t, s, i, u, o) {
	var a = l ? l + e : e;
	if (!this._events[a]) return !1;
	var r = this._events[a],
		p = arguments.length,
		h,
		f;
	if (r.fn) {
		switch ((r.once && this.removeListener(e, r.fn, void 0, !0), p)) {
			case 1:
				return (r.fn.call(r.context), !0);
			case 2:
				return (r.fn.call(r.context, t), !0);
			case 3:
				return (r.fn.call(r.context, t, s), !0);
			case 4:
				return (r.fn.call(r.context, t, s, i), !0);
			case 5:
				return (r.fn.call(r.context, t, s, i, u), !0);
			case 6:
				return (r.fn.call(r.context, t, s, i, u, o), !0);
		}
		for (f = 1, h = new Array(p - 1); f < p; f++) h[f - 1] = arguments[f];
		r.fn.apply(r.context, h);
	} else {
		var E = r.length,
			v;
		for (f = 0; f < E; f++)
			switch ((r[f].once && this.removeListener(e, r[f].fn, void 0, !0), p)) {
				case 1:
					r[f].fn.call(r[f].context);
					break;
				case 2:
					r[f].fn.call(r[f].context, t);
					break;
				case 3:
					r[f].fn.call(r[f].context, t, s);
					break;
				case 4:
					r[f].fn.call(r[f].context, t, s, i);
					break;
				default:
					if (!h) for (v = 1, h = new Array(p - 1); v < p; v++) h[v - 1] = arguments[v];
					r[f].fn.apply(r[f].context, h);
			}
	}
	return !0;
});
/** @line 166 */
(function (e, t, n, o, s, i) {
	var c = r ? r + e : e;
	if (!this._events[c]) return !1;
	var f,
		a,
		u = this._events[c],
		l = arguments.length;
	if (u.fn) {
		switch ((u.once && this.removeListener(e, u.fn, void 0, !0), l)) {
			case 1:
				return (u.fn.call(u.context), !0);
			case 2:
				return (u.fn.call(u.context, t), !0);
			case 3:
				return (u.fn.call(u.context, t, n), !0);
			case 4:
				return (u.fn.call(u.context, t, n, o), !0);
			case 5:
				return (u.fn.call(u.context, t, n, o, s), !0);
			case 6:
				return (u.fn.call(u.context, t, n, o, s, i), !0);
		}
		for (a = 1, f = Array(l - 1); a < l; a++) f[a - 1] = arguments[a];
		u.fn.apply(u.context, f);
	} else {
		var p,
			v = u.length;
		for (a = 0; a < v; a++)
			switch ((u[a].once && this.removeListener(e, u[a].fn, void 0, !0), l)) {
				case 1:
					u[a].fn.call(u[a].context);
					break;
				case 2:
					u[a].fn.call(u[a].context, t);
					break;
				case 3:
					u[a].fn.call(u[a].context, t, n);
					break;
				case 4:
					u[a].fn.call(u[a].context, t, n, o);
					break;
				default:
					if (!f) for (p = 1, f = Array(l - 1); p < l; p++) f[p - 1] = arguments[p];
					u[a].fn.apply(u[a].context, f);
			}
	}
	return !0;
});
/** @line 254 */
(function removeListener(event, fn, context, once) {
	var evt = prefix ? prefix + event : event;
	if (!this._events[evt]) return this;
	if (!fn) {
		clearEvent(this, evt);
		return this;
	}
	var listeners = this._events[evt];
	if (listeners.fn) {
		if (
			listeners.fn === fn &&
			(!once || listeners.once) &&
			(!context || listeners.context === context)
		) {
			clearEvent(this, evt);
		}
	} else {
		for (var i = 0, events = [], length = listeners.length; i < length; i++) {
			if (
				listeners[i].fn !== fn ||
				(once && !listeners[i].once) ||
				(context && listeners[i].context !== context)
			) {
				events.push(listeners[i]);
			}
		}
		if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
		else clearEvent(this, evt);
	}
	return this;
});
/** @line 254 */
(function (e, t, s, i) {
	var u = l ? l + e : e;
	if (!this._events[u]) return this;
	if (!t) return (y(this, u), this);
	var o = this._events[u];
	if (o.fn) o.fn === t && (!i || o.once) && (!s || o.context === s) && y(this, u);
	else {
		for (var a = 0, r = [], p = o.length; a < p; a++)
			(o[a].fn !== t || (i && !o[a].once) || (s && o[a].context !== s)) && r.push(o[a]);
		r.length ? (this._events[u] = r.length === 1 ? r[0] : r) : y(this, u);
	}
	return this;
});
/** @line 254 */
(function (e, t, n, o) {
	var s = r ? r + e : e;
	if (!this._events[s]) return this;
	if (!t) return (c(this, s), this);
	var i = this._events[s];
	if (i.fn) i.fn !== t || (o && !i.once) || (n && i.context !== n) || c(this, s);
	else {
		for (var f = 0, a = [], u = i.length; f < u; f++)
			(i[f].fn !== t || (o && !i[f].once) || (n && i[f].context !== n)) && a.push(i[f]);
		a.length ? (this._events[s] = 1 === a.length ? a[0] : a) : c(this, s);
	}
	return this;
});
/** @line 301 */
(function removeAllListeners(event) {
	var evt;
	if (event) {
		evt = prefix ? prefix + event : event;
		if (this._events[evt]) clearEvent(this, evt);
	} else {
		this._events = new Events();
		this._eventsCount = 0;
	}
	return this;
});
/** @line 301 */
(function (e) {
	var t;
	return (
		e
			? ((t = l ? l + e : e), this._events[t] && y(this, t))
			: ((this._events = new _()), (this._eventsCount = 0)),
		this
	);
});
