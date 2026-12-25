// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/Component.js
 * @license MIT
 */
/** @line 23 */
(function bind(component, name, callback) {
	const index = component.$$.props[name];
	if (index !== void 0) {
		component.$$.bound[index] = callback;
		callback(component.$$.ctx[index]);
	}
});
/** @line 23 */
(function zr(t, e, n) {
	let r = t.$$.props[e];
	r !== void 0 && ((t.$$.bound[r] = n), n(t.$$.ctx[r]));
});
/** @line 23 */
(function nM(t, e, n) {
	let r = t.$$.props[e];
	void 0 !== r && ((t.$$.bound[r] = n), n(t.$$.ctx[r]));
});
/** @line 42 */
(function mount_component(component, target, anchor) {
	const { fragment, after_update } = component.$$;
	fragment && fragment.m(target, anchor);
	add_render_callback(() => {
		const new_on_destroy = component.$$.on_mount.map(run).filter(is_function);
		if (component.$$.on_destroy) {
			component.$$.on_destroy.push(...new_on_destroy);
		} else {
			run_all(new_on_destroy);
		}
		component.$$.on_mount = [];
	});
	after_update.forEach(add_render_callback);
});
/** @line 42 */
(function Oe(t, e, n) {
	let { fragment: r, after_update: o } = t.$$;
	(r && r.m(e, n),
		j(() => {
			let i = t.$$.on_mount.map(pt).filter(D);
			(t.$$.on_destroy ? t.$$.on_destroy.push(...i) : b(i), (t.$$.on_mount = []));
		}),
		o.forEach(j));
});
/** @line 46 */
() => {
	const new_on_destroy = component.$$.on_mount.map(run).filter(is_function);
	if (component.$$.on_destroy) {
		component.$$.on_destroy.push(...new_on_destroy);
	} else {
		run_all(new_on_destroy);
	}
	component.$$.on_mount = [];
};
/** @line 46 */
() => {
	let i = t.$$.on_mount.map(pt).filter(D);
	(t.$$.on_destroy ? t.$$.on_destroy.push(...i) : b(i), (t.$$.on_mount = []));
};
/** @line 64 */
(function destroy_component(component, detaching) {
	const $$ = component.$$;
	if ($$.fragment !== null) {
		flush_render_callbacks($$.after_update);
		run_all($$.on_destroy);
		$$.fragment && $$.fragment.d(detaching);
		$$.on_destroy = $$.fragment = null;
		$$.ctx = [];
	}
});
/** @line 64 */
(function Ae(t, e) {
	let n = t.$$;
	n.fragment !== null &&
		(Vt(n.after_update),
		b(n.on_destroy),
		n.fragment && n.fragment.d(e),
		(n.on_destroy = n.fragment = null),
		(n.ctx = []));
});
/** @line 64 */
(function nj(t, e) {
	let n = t.$$;
	null !== n.fragment &&
		(eV(n.after_update),
		b(n.on_destroy),
		n.fragment && n.fragment.d(e),
		(n.on_destroy = n.fragment = null),
		(n.ctx = []));
});
/** @line 78 */
(function make_dirty(component, i) {
	if (component.$$.dirty[0] === -1) {
		dirty_components.push(component);
		schedule_update();
		component.$$.dirty.fill(0);
	}
	component.$$.dirty[(i / 31) | 0] |= 1 << (i % 31);
});
/** @line 78 */
(function Hr(t, e) {
	(t.$$.dirty[0] === -1 && (R.push(t), wt(), t.$$.dirty.fill(0)),
		(t.$$.dirty[(e / 31) | 0] |= 1 << (e % 31)));
});
/** @line 98 */
(function init(
	component,
	options,
	instance,
	create_fragment,
	not_equal2,
	props,
	append_styles2 = null,
	dirty = [-1],
) {
	const parent_component = current_component;
	set_current_component(component);
	const $$ = (component.$$ = {
		fragment: null,
		ctx: [],
		// state
		props,
		update: noop,
		not_equal: not_equal2,
		bound: blank_object(),
		// lifecycle
		on_mount: [],
		on_destroy: [],
		on_disconnect: [],
		before_update: [],
		after_update: [],
		context: new Map(options.context || (parent_component ? parent_component.$$.context : [])),
		// everything else
		callbacks: blank_object(),
		dirty,
		skip_bound: false,
		root: options.target || parent_component.$$.root,
	});
	append_styles2 && append_styles2($$.root);
	let ready = false;
	$$.ctx = instance
		? instance(component, options.props || {}, (i, ret, ...rest) => {
				const value = rest.length ? rest[0] : ret;
				if ($$.ctx && not_equal2($$.ctx[i], ($$.ctx[i] = value))) {
					if (!$$.skip_bound && $$.bound[i]) $$.bound[i](value);
					if (ready) make_dirty(component, i);
				}
				return ret;
			})
		: [];
	$$.update();
	ready = true;
	run_all($$.before_update);
	$$.fragment = create_fragment ? create_fragment($$.ctx) : false;
	if (options.target) {
		if (options.hydrate) {
			start_hydrating();
			const nodes = children(options.target);
			$$.fragment && $$.fragment.l(nodes);
			nodes.forEach(detach);
		} else {
			$$.fragment && $$.fragment.c();
		}
		if (options.intro) transition_in(component.$$.fragment);
		mount_component(component, options.target, options.anchor);
		end_hydrating();
		flush();
	}
	set_current_component(parent_component);
});
/** @line 98 */
(function Vr(t, e, n, r, o, i, c = null, s = [-1]) {
	let l = A;
	g(t);
	let u = (t.$$ = {
		fragment: null,
		ctx: [],
		props: i,
		update: y,
		not_equal: o,
		bound: X(),
		on_mount: [],
		on_destroy: [],
		on_disconnect: [],
		before_update: [],
		after_update: [],
		context: new Map(e.context || (l ? l.$$.context : [])),
		callbacks: X(),
		dirty: s,
		skip_bound: !1,
		root: e.target || l.$$.root,
	});
	c && c(u.root);
	let p = !1;
	if (
		((u.ctx = n
			? n(t, e.props || {}, (f, d, ..._) => {
					let a = _.length ? _[0] : d;
					return (
						u.ctx &&
							o(u.ctx[f], (u.ctx[f] = a)) &&
							(!u.skip_bound && u.bound[f] && u.bound[f](a), p && Hr(t, f)),
						d
					);
				})
			: []),
		u.update(),
		(p = !0),
		b(u.before_update),
		(u.fragment = r ? r(u.ctx) : !1),
		e.target)
	) {
		if (e.hydrate) {
			Tt();
			let f = It(e.target);
			(u.fragment && u.fragment.l(f), f.forEach(k));
		} else u.fragment && u.fragment.c();
		(e.intro && J(t.$$.fragment), Oe(t, e.target, e.anchor), Lt(), tt());
	}
	g(l);
});
/** @line 135 */
(i, ret, ...rest) => {
	const value = rest.length ? rest[0] : ret;
	if ($$.ctx && not_equal2($$.ctx[i], ($$.ctx[i] = value))) {
		if (!$$.skip_bound && $$.bound[i]) $$.bound[i](value);
		if (ready) make_dirty(component, i);
	}
	return ret;
};
/** @line 135 */
(f, d, ..._) => {
	let a = _.length ? _[0] : d;
	return (
		u.ctx &&
			o(u.ctx[f], (u.ctx[f] = a)) &&
			(!u.skip_bound && u.bound[f] && u.bound[f](a), p && Hr(t, f)),
		d
	);
};
/** @line 135 */
(e, n, ...r) => {
	let o = r.length ? r[0] : n;
	return (
		a.ctx &&
			i(a.ctx[e], (a.ctx[e] = o)) &&
			(!a.skip_bound && a.bound[e] && a.bound[e](o),
			d &&
				(-1 === t.$$.dirty[0] && (eL.push(t), eW(), t.$$.dirty.fill(0)),
				(t.$$.dirty[(e / 31) | 0] |= 1 << (e % 31)))),
		n
	);
};
/** @line 192 */
(class extends Object {
	constructor($$componentCtor, $$slots, use_shadow_dom) {
		super();
		this.$$ctor = $$componentCtor;
		this.$$s = $$slots;
		if (use_shadow_dom) {
			this.attachShadow({ mode: "open" });
		}
	}
});
/** @line 225 */
({
	async method() {
		this.$$cn = true;
		if (!this.$$c) {
			let create_slot2 = function (name) {
				return () => {
					let node;
					const obj = {
						c: function create() {
							node = element("slot");
							if (name !== "default") {
								attr(node, "name", name);
							}
						},
						/**
						 * @param {HTMLElement} target
						 * @param {HTMLElement} [anchor]
						 */
						m: function mount(target, anchor) {
							insert(target, node, anchor);
						},
						d: function destroy(detaching) {
							if (detaching) {
								detach(node);
							}
						},
					};
					return obj;
				};
			};
			await Promise.resolve();
			if (!this.$$cn || this.$$c) {
				return;
			}
			const $$slots = {};
			const existing_slots = get_custom_elements_slots(this);
			for (const name of this.$$s) {
				if (name in existing_slots) {
					$$slots[name] = [create_slot2(name)];
				}
			}
			for (const attribute of this.attributes) {
				const name = this.$$g_p(attribute.name);
				if (!(name in this.$$d)) {
					this.$$d[name] = get_custom_element_value(name, attribute.value, this.$$p_d, "toProp");
				}
			}
			for (const key in this.$$p_d) {
				if (!(key in this.$$d) && this[key] !== void 0) {
					this.$$d[key] = this[key];
					delete this[key];
				}
			}
			this.$$c = new this.$$ctor({
				target: this.shadowRoot || this,
				props: {
					...this.$$d,
					$$slots,
					$$scope: {
						ctx: [],
					},
				},
			});
			const reflect_attributes = () => {
				this.$$r = true;
				for (const key in this.$$p_d) {
					this.$$d[key] = this.$$c.$$.ctx[this.$$c.$$.props[key]];
					if (this.$$p_d[key].reflect) {
						const attribute_value = get_custom_element_value(
							key,
							this.$$d[key],
							this.$$p_d,
							"toAttribute",
						);
						if (attribute_value == null) {
							this.removeAttribute(this.$$p_d[key].attribute || key);
						} else {
							this.setAttribute(this.$$p_d[key].attribute || key, attribute_value);
						}
					}
				}
				this.$$r = false;
			};
			this.$$c.$$.after_update.push(reflect_attributes);
			reflect_attributes();
			for (const type in this.$$l) {
				for (const listener of this.$$l[type]) {
					const unsub = this.$$c.$on(type, listener);
					this.$$l_u.set(listener, unsub);
				}
			}
			this.$$l = {};
		}
	},
});
/** @line 225 */
({
	async method() {
		if (((this.$$cn = !0), !this.$$c)) {
			let t = function (o) {
				return () => {
					let i;
					return {
						c: function () {
							((i = L("slot")), o !== "default" && P(i, "name", o));
						},
						m: function (l, u) {
							Y(l, i, u);
						},
						d: function (l) {
							l && k(i);
						},
					};
				};
			};
			if ((await Promise.resolve(), !this.$$cn || this.$$c)) return;
			let e = {},
				n = qt(this);
			for (let o of this.$$s) o in n && (e[o] = [t(o)]);
			for (let o of this.attributes) {
				let i = this.$$g_p(o.name);
				i in this.$$d || (this.$$d[i] = Et(i, o.value, this.$$p_d, "toProp"));
			}
			for (let o in this.$$p_d)
				!(o in this.$$d) && this[o] !== void 0 && ((this.$$d[o] = this[o]), delete this[o]);
			this.$$c = new this.$$ctor({
				target: this.shadowRoot || this,
				props: { ...this.$$d, $$slots: e, $$scope: { ctx: [] } },
			});
			let r = () => {
				this.$$r = !0;
				for (let o in this.$$p_d)
					if (((this.$$d[o] = this.$$c.$$.ctx[this.$$c.$$.props[o]]), this.$$p_d[o].reflect)) {
						let i = Et(o, this.$$d[o], this.$$p_d, "toAttribute");
						i == null
							? this.removeAttribute(this.$$p_d[o].attribute || o)
							: this.setAttribute(this.$$p_d[o].attribute || o, i);
					}
				this.$$r = !1;
			};
			(this.$$c.$$.after_update.push(r), r());
			for (let o in this.$$l)
				for (let i of this.$$l[o]) {
					let c = this.$$c.$on(o, i);
					this.$$l_u.set(i, c);
				}
			this.$$l = {};
		}
	},
});
/** @line 225 */
({
	async method() {
		if (((this.$$cn = !0), !this.$$c)) {
			if ((await Promise.resolve(), !this.$$cn || this.$$c)) return;
			let t = {},
				e = e$(this);
			for (let n of this.$$s)
				n in e &&
					(t[n] = [
						(function (t) {
							return () => {
								let e;
								return {
									c: function () {
										((e = t$("slot")), "default" !== t && tM(e, "name", t));
									},
									m: function (t, n) {
										td(t, e, n);
									},
									d: function (t) {
										t && t_(e);
									},
								};
							};
						})(n),
					]);
			for (let t of this.attributes) {
				let e = this.$$g_p(t.name);
				e in this.$$d || (this.$$d[e] = nP(e, t.value, this.$$p_d, "toProp"));
			}
			for (let t in this.$$p_d)
				t in this.$$d || void 0 === this[t] || ((this.$$d[t] = this[t]), delete this[t]);
			this.$$c = new this.$$ctor({
				target: this.shadowRoot || this,
				props: { ...this.$$d, $$slots: t, $$scope: { ctx: [] } },
			});
			let n = () => {
				for (let t in ((this.$$r = !0), this.$$p_d))
					if (((this.$$d[t] = this.$$c.$$.ctx[this.$$c.$$.props[t]]), this.$$p_d[t].reflect)) {
						let e = nP(t, this.$$d[t], this.$$p_d, "toAttribute");
						null == e
							? this.removeAttribute(this.$$p_d[t].attribute || t)
							: this.setAttribute(this.$$p_d[t].attribute || t, e);
					}
				this.$$r = !1;
			};
			for (let t in (this.$$c.$$.after_update.push(n), n(), this.$$l))
				for (let e of this.$$l[t]) {
					let n = this.$$c.$on(t, e);
					this.$$l_u.set(e, n);
				}
			this.$$l = {};
		}
	},
});
/** @line 225 */
(function (t) {
	return () => {
		let e;
		return {
			c: function () {
				((e = t$("slot")), "default" !== t && tM(e, "name", t));
			},
			m: function (t, n) {
				td(t, e, n);
			},
			d: function (t) {
				t && t_(e);
			},
		};
	};
});
/** @line 233 */
(function (name) {
	return () => {
		let node;
		const obj = {
			c: function create() {
				node = element("slot");
				if (name !== "default") {
					attr(node, "name", name);
				}
			},
			/**
			 * @param {HTMLElement} target
			 * @param {HTMLElement} [anchor]
			 */
			m: function mount(target, anchor) {
				insert(target, node, anchor);
			},
			d: function destroy(detaching) {
				if (detaching) {
					detach(node);
				}
			},
		};
		return obj;
	};
});
/** @line 233 */
(function (o) {
	return () => {
		let i;
		return {
			c: function () {
				((i = L("slot")), o !== "default" && P(i, "name", o));
			},
			m: function (l, u) {
				Y(l, i, u);
			},
			d: function (l) {
				l && k(i);
			},
		};
	};
});
/** @line 234 */
() => {
	let node;
	const obj = {
		c: function create() {
			node = element("slot");
			if (name !== "default") {
				attr(node, "name", name);
			}
		},
		/**
		 * @param {HTMLElement} target
		 * @param {HTMLElement} [anchor]
		 */
		m: function mount(target, anchor) {
			insert(target, node, anchor);
		},
		d: function destroy(detaching) {
			if (detaching) {
				detach(node);
			}
		},
	};
	return obj;
};
/** @line 234 */
() => {
	let i;
	return {
		c: function () {
			((i = L("slot")), o !== "default" && P(i, "name", o));
		},
		m: function (l, u) {
			Y(l, i, u);
		},
		d: function (l) {
			l && k(i);
		},
	};
};
/** @line 234 */
() => {
	let e;
	return {
		c: function () {
			((e = t$("slot")), "default" !== t && tM(e, "name", t));
		},
		m: function (t, n) {
			td(t, e, n);
		},
		d: function (t) {
			t && t_(e);
		},
	};
};
/** @line 292 */
() => {
	this.$$r = true;
	for (const key in this.$$p_d) {
		this.$$d[key] = this.$$c.$$.ctx[this.$$c.$$.props[key]];
		if (this.$$p_d[key].reflect) {
			const attribute_value = get_custom_element_value(
				key,
				this.$$d[key],
				this.$$p_d,
				"toAttribute",
			);
			if (attribute_value == null) {
				this.removeAttribute(this.$$p_d[key].attribute || key);
			} else {
				this.setAttribute(this.$$p_d[key].attribute || key, attribute_value);
			}
		}
	}
	this.$$r = false;
};
/** @line 292 */
() => {
	this.$$r = !0;
	for (let o in this.$$p_d)
		if (((this.$$d[o] = this.$$c.$$.ctx[this.$$c.$$.props[o]]), this.$$p_d[o].reflect)) {
			let i = Et(o, this.$$d[o], this.$$p_d, "toAttribute");
			i == null
				? this.removeAttribute(this.$$p_d[o].attribute || o)
				: this.setAttribute(this.$$p_d[o].attribute || o, i);
		}
	this.$$r = !1;
};
/** @line 292 */
() => {
	for (let t in ((this.$$r = !0), this.$$p_d))
		if (((this.$$d[t] = this.$$c.$$.ctx[this.$$c.$$.props[t]]), this.$$p_d[t].reflect)) {
			let e = nP(t, this.$$d[t], this.$$p_d, "toAttribute");
			null == e
				? this.removeAttribute(this.$$p_d[t].attribute || t)
				: this.setAttribute(this.$$p_d[t].attribute || t, e);
		}
	this.$$r = !1;
};
/** @line 334 */
({
	method() {
		this.$$cn = false;
		Promise.resolve().then(() => {
			if (!this.$$cn && this.$$c) {
				this.$$c.$destroy();
				this.$$c = void 0;
			}
		});
	},
});
/** @line 334 */
({
	method() {
		((this.$$cn = !1),
			Promise.resolve().then(() => {
				!this.$$cn && this.$$c && (this.$$c.$destroy(), (this.$$c = void 0));
			}));
	},
});
/** @line 345 */
({
	method(attribute_name) {
		return (
			Object.keys(this.$$p_d).find(
				(key) =>
					this.$$p_d[key].attribute === attribute_name ||
					(!this.$$p_d[key].attribute && key.toLowerCase() === attribute_name),
			) || attribute_name
		);
	},
});
/** @line 406 */
(function create_custom_element(
	Component,
	props_definition,
	slots,
	accessors,
	use_shadow_dom,
	extend,
) {
	let Class = class extends SvelteElement {
		constructor() {
			super(Component, slots, use_shadow_dom);
			this.$$p_d = props_definition;
		}
		static get observedAttributes() {
			return Object.keys(props_definition).map((key) =>
				(props_definition[key].attribute || key).toLowerCase(),
			);
		}
	};
	Object.keys(props_definition).forEach((prop) => {
		Object.defineProperty(Class.prototype, prop, {
			get() {
				return this.$$c && prop in this.$$c ? this.$$c[prop] : this.$$d[prop];
			},
			set(value) {
				value = get_custom_element_value(prop, value, props_definition);
				this.$$d[prop] = value;
				this.$$c?.$set({ [prop]: value });
			},
		});
	});
	accessors.forEach((accessor) => {
		Object.defineProperty(Class.prototype, accessor, {
			get() {
				return this.$$c?.[accessor];
			},
		});
	});
	if (extend) {
		Class = extend(Class);
	}
	Component.element = /** @type {any} */ Class;
	return Class;
});
/** @line 406 */
(function Ur(t, e, n, r, o, i) {
	let c = class extends te {
		constructor() {
			(super(t, n, o), (this.$$p_d = e));
		}
		static get observedAttributes() {
			return Object.keys(e).map((s) => (e[s].attribute || s).toLowerCase());
		}
	};
	return (
		Object.keys(e).forEach((s) => {
			Object.defineProperty(c.prototype, s, {
				get() {
					return this.$$c && s in this.$$c ? this.$$c[s] : this.$$d[s];
				},
				set(l) {
					((l = Et(s, l, e)), (this.$$d[s] = l), this.$$c?.$set({ [s]: l }));
				},
			});
		}),
		r.forEach((s) => {
			Object.defineProperty(c.prototype, s, {
				get() {
					return this.$$c?.[s];
				},
			});
		}),
		i && (c = i(c)),
		(t.element = c),
		c
	);
});
/** @line 425 */
(prop) => {
	Object.defineProperty(Class.prototype, prop, {
		get() {
			return this.$$c && prop in this.$$c ? this.$$c[prop] : this.$$d[prop];
		},
		set(value) {
			value = get_custom_element_value(prop, value, props_definition);
			this.$$d[prop] = value;
			this.$$c?.$set({ [prop]: value });
		},
	});
};
/** @line 425 */
(s) => {
	Object.defineProperty(c.prototype, s, {
		get() {
			return this.$$c && s in this.$$c ? this.$$c[s] : this.$$d[s];
		},
		set(l) {
			((l = Et(s, l, e)), (this.$$d[s] = l), this.$$c?.$set({ [s]: l }));
		},
	});
};
/** @line 430 */
({
	method(value) {
		value = get_custom_element_value(prop, value, props_definition);
		this.$$d[prop] = value;
		this.$$c?.$set({ [prop]: value });
	},
});
/** @line 430 */
({
	method(l) {
		((l = Et(s, l, e)), (this.$$d[s] = l), this.$$c?.$set({ [s]: l }));
	},
});
/** @line 488 */
({
	method(type, callback) {
		if (!is_function(callback)) {
			return noop;
		}
		const callbacks = this.$$.callbacks[type] || (this.$$.callbacks[type] = []);
		callbacks.push(callback);
		return () => {
			const index = callbacks.indexOf(callback);
			if (index !== -1) callbacks.splice(index, 1);
		};
	},
});
/** @line 488 */
({
	method(e, n) {
		if (!D(n)) return y;
		let r = this.$$.callbacks[e] || (this.$$.callbacks[e] = []);
		return (
			r.push(n),
			() => {
				let o = r.indexOf(n);
				o !== -1 && r.splice(o, 1);
			}
		);
	},
});
/** @line 488 */
({
	method(t, e) {
		if (!g(e)) return f;
		let n = this.$$.callbacks[t] || (this.$$.callbacks[t] = []);
		return (
			n.push(e),
			() => {
				let t = n.indexOf(e);
				-1 !== t && n.splice(t, 1);
			}
		);
	},
});
/** @line 504 */
({
	method(props) {
		if (this.$$set && !is_empty(props)) {
			this.$$.skip_bound = true;
			this.$$set(props);
			this.$$.skip_bound = false;
		}
	},
});
/** @line 504 */
({
	method(e) {
		this.$$set && !Ct(e) && ((this.$$.skip_bound = !0), this.$$set(e), (this.$$.skip_bound = !1));
	},
});
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/ResizeObserverSingleton.js
 * @license MIT
 */
/** @line 35 */
({
	method(element2, listener) {
		this._listeners.set(element2, listener);
		this._getObserver().observe(element2, this.options);
		return () => {
			this._listeners.delete(element2);
			this._observer.unobserve(element2);
		};
	},
});
/** @line 35 */
({
	method(e, n) {
		return (
			this._listeners.set(e, n),
			this._getObserver().observe(e, this.options),
			() => {
				(this._listeners.delete(e), this._observer.unobserve(e));
			}
		);
	},
});
/** @line 47 */
({
	method() {
		return (
			this._observer ??
			(this._observer = new ResizeObserver((entries) => {
				for (const entry of entries) {
					_ResizeObserverSingleton.entries.set(entry.target, entry);
					this._listeners.get(entry.target)?.(entry);
				}
			}))
		);
	},
});
/** @line 47 */
({
	method() {
		return (
			this._observer ??
			(this._observer = new ResizeObserver((e) => {
				for (let n of e) (t.entries.set(n.target, n), this._listeners.get(n.target)?.(n));
			}))
		);
	},
});
/** @line 50 */
(entries) => {
	for (const entry of entries) {
		_ResizeObserverSingleton.entries.set(entry.target, entry);
		this._listeners.get(entry.target)?.(entry);
	}
};
/** @line 50 */
(e) => {
	for (let n of e) (t.entries.set(n.target, n), this._listeners.get(n.target)?.(n));
};
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/animations.js
 * @license MIT
 */
/** @line 11 */
(function create_animation(node, from, fn, params) {
	if (!from) return noop;
	const to = node.getBoundingClientRect();
	if (
		from.left === to.left &&
		from.right === to.right &&
		from.top === to.top &&
		from.bottom === to.bottom
	)
		return noop;
	const {
		delay = 0,
		duration = 300,
		easing = identity,
		// @ts-ignore todo: should this be separated from destructuring? Or start/end added to public api and documentation?
		start: start_time = now() + delay,
		// @ts-ignore todo:
		end = start_time + duration,
		tick: tick2 = noop,
		css,
	} = fn(node, { from, to }, params);
	let running = true;
	let started = false;
	let name;
	function start() {
		if (css) {
			name = create_rule(node, 0, 1, duration, delay, easing, css);
		}
		if (!delay) {
			started = true;
		}
	}
	function stop() {
		if (css) delete_rule(node, name);
		running = false;
	}
	loop((now2) => {
		if (!started && now2 >= start_time) {
			started = true;
		}
		if (started && now2 >= end) {
			tick2(1, 0);
			stop();
		}
		if (!running) {
			return false;
		}
		if (started) {
			const p = now2 - start_time;
			const t = 0 + 1 * easing(p / duration);
			tick2(t, 1 - t);
		}
		return true;
	});
	start();
	tick2(0, 1);
	return stop;
});
/** @line 11 */
(function er(t, e, n, r) {
	if (!e) return y;
	let o = t.getBoundingClientRect();
	if (e.left === o.left && e.right === o.right && e.top === o.top && e.bottom === o.bottom)
		return y;
	let {
			delay: i = 0,
			duration: c = 300,
			easing: s = B,
			start: l = N() + i,
			end: u = l + c,
			tick: p = y,
			css: f,
		} = n(t, { from: e, to: o }, r),
		d = !0,
		_ = !1,
		a;
	function h() {
		(f && (a = H(t, 0, 1, c, i, s, f)), i || (_ = !0));
	}
	function m() {
		(f && V(t, a), (d = !1));
	}
	return (
		G((x) => {
			if ((!_ && x >= l && (_ = !0), _ && x >= u && (p(1, 0), m()), !d)) return !1;
			if (_) {
				let w = x - l,
					v = 0 + 1 * s(w / c);
				p(v, 1 - v);
			}
			return !0;
		}),
		h(),
		p(0, 1),
		m
	);
});
/** @line 11 */
(function eF(t, e, n, r) {
	let o;
	if (!e) return f;
	let i = t.getBoundingClientRect();
	if (e.left === i.left && e.right === i.right && e.top === i.top && e.bottom === i.bottom)
		return f;
	let {
			delay: l = 0,
			duration: s = 300,
			easing: u = d,
			start: c = U() + l,
			end: a = c + s,
			tick: h = f,
			css: _,
		} = n(t, { from: e, to: i }, r),
		p = !0,
		$ = !1;
	function m() {
		(_ && ey(t, o), (p = !1));
	}
	return (
		tt((t) => {
			if ((!$ && t >= c && ($ = !0), $ && t >= a && (h(1, 0), m()), !p)) return !1;
			if ($) {
				let e = 0 + +u((t - c) / s);
				h(e, 1 - e);
			}
			return !0;
		}),
		_ && (o = ev(t, 0, 1, s, l, u, _)),
		l || ($ = !0),
		h(0, 1),
		m
	);
});
/** @line 36 */
(function start() {
	if (css) {
		name = create_rule(node, 0, 1, duration, delay, easing, css);
	}
	if (!delay) {
		started = true;
	}
});
/** @line 49 */
(now2) => {
	if (!started && now2 >= start_time) {
		started = true;
	}
	if (started && now2 >= end) {
		tick2(1, 0);
		stop();
	}
	if (!running) {
		return false;
	}
	if (started) {
		const p = now2 - start_time;
		const t = 0 + 1 * easing(p / duration);
		tick2(t, 1 - t);
	}
	return true;
};
/** @line 49 */
(x) => {
	if ((!_ && x >= l && (_ = !0), _ && x >= u && (p(1, 0), m()), !d)) return !1;
	if (_) {
		let w = x - l,
			v = 0 + 1 * s(w / c);
		p(v, 1 - v);
	}
	return !0;
};
/** @line 49 */
(t) => {
	if ((!$ && t >= c && ($ = !0), $ && t >= a && (h(1, 0), m()), !p)) return !1;
	if ($) {
		let e = 0 + +u((t - c) / s);
		h(e, 1 - e);
	}
	return !0;
};
/** @line 76 */
(function fix_position(node) {
	const style = getComputedStyle(node);
	if (style.position !== "absolute" && style.position !== "fixed") {
		const { width, height } = style;
		const a = node.getBoundingClientRect();
		node.style.position = "absolute";
		node.style.width = width;
		node.style.height = height;
		add_transform(node, a);
	}
});
/** @line 76 */
(function nr(t) {
	let e = getComputedStyle(t);
	if (e.position !== "absolute" && e.position !== "fixed") {
		let { width: n, height: r } = e,
			o = t.getBoundingClientRect();
		((t.style.position = "absolute"), (t.style.width = n), (t.style.height = r), be(t, o));
	}
});
/** @line 76 */
(function ew(t) {
	let e = getComputedStyle(t);
	if ("absolute" !== e.position && "fixed" !== e.position) {
		let { width: n, height: r } = e,
			o = t.getBoundingClientRect();
		((t.style.position = "absolute"), (t.style.width = n), (t.style.height = r), ex(t, o));
	}
});
/** @line 93 */
(function add_transform(node, a) {
	const b = node.getBoundingClientRect();
	if (a.left !== b.left || a.top !== b.top) {
		const style = getComputedStyle(node);
		const transform = style.transform === "none" ? "" : style.transform;
		node.style.transform = `${transform} translate(${a.left - b.left}px, ${a.top - b.top}px)`;
	}
});
/** @line 93 */
(function be(t, e) {
	let n = t.getBoundingClientRect();
	if (e.left !== n.left || e.top !== n.top) {
		let r = getComputedStyle(t),
			o = r.transform === "none" ? "" : r.transform;
		t.style.transform = `${o} translate(${e.left - n.left}px, ${e.top - n.top}px)`;
	}
});
/** @line 93 */
(function ex(t, e) {
	let n = t.getBoundingClientRect();
	if (e.left !== n.left || e.top !== n.top) {
		let r = getComputedStyle(t),
			o = "none" === r.transform ? "" : r.transform;
		t.style.transform = `${o} translate(${e.left - n.left}px, ${e.top - n.top}px)`;
	}
});
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/await_block.js
 * @license MIT
 */
/** @line 12 */
(function handle_promise(promise2, info) {
	const token = (info.token = {});
	function update2(type, index, key, value) {
		if (info.token !== token) return;
		info.resolved = value;
		let child_ctx = info.ctx;
		if (key !== void 0) {
			child_ctx = child_ctx.slice();
			child_ctx[key] = value;
		}
		const block = type && (info.current = type)(child_ctx);
		let needs_flush = false;
		if (info.block) {
			if (info.blocks) {
				info.blocks.forEach((block2, i) => {
					if (i !== index && block2) {
						group_outros();
						transition_out(block2, 1, 1, () => {
							if (info.blocks[i] === block2) {
								info.blocks[i] = null;
							}
						});
						check_outros();
					}
				});
			} else {
				info.block.d(1);
			}
			block.c();
			transition_in(block, 1);
			block.m(info.mount(), info.anchor);
			needs_flush = true;
		}
		info.block = block;
		if (info.blocks) info.blocks[index] = block;
		if (needs_flush) {
			flush();
		}
	}
	if (is_promise(promise2)) {
		const current_component2 = get_current_component();
		promise2.then(
			(value) => {
				set_current_component(current_component2);
				update2(info.then, 1, info.value, value);
				set_current_component(null);
			},
			(error) => {
				set_current_component(current_component2);
				update2(info.catch, 2, info.error, error);
				set_current_component(null);
				if (!info.hasCatch) {
					throw error;
				}
			},
		);
		if (info.current !== info.pending) {
			update2(info.pending, 0);
			return true;
		}
	} else {
		if (info.current !== info.then) {
			update2(info.then, 1, info.value, promise2);
			return true;
		}
		info.resolved = /** @type {T} */ promise2;
	}
});
/** @line 12 */
(function gr(t, e) {
	let n = (e.token = {});
	function r(o, i, c, s) {
		if (e.token !== n) return;
		e.resolved = s;
		let l = e.ctx;
		c !== void 0 && ((l = l.slice()), (l[c] = s));
		let u = o && (e.current = o)(l),
			p = !1;
		(e.block &&
			(e.blocks
				? e.blocks.forEach((f, d) => {
						d !== i &&
							f &&
							(Jt(),
							ct(f, 1, 1, () => {
								e.blocks[d] === f && (e.blocks[d] = null);
							}),
							Xt());
					})
				: e.block.d(1),
			u.c(),
			J(u, 1),
			u.m(e.mount(), e.anchor),
			(p = !0)),
			(e.block = u),
			e.blocks && (e.blocks[i] = u),
			p && tt());
	}
	if (Mt(t)) {
		let o = E();
		if (
			(t.then(
				(i) => {
					(g(o), r(e.then, 1, e.value, i), g(null));
				},
				(i) => {
					if ((g(o), r(e.catch, 2, e.error, i), g(null), !e.hasCatch)) throw i;
				},
			),
			e.current !== e.pending)
		)
			return (r(e.pending, 0), !0);
	} else {
		if (e.current !== e.then) return (r(e.then, 1, e.value, t), !0);
		e.resolved = t;
	}
});
/** @line 21 */
(function update2(type, index, key, value) {
	if (info.token !== token) return;
	info.resolved = value;
	let child_ctx = info.ctx;
	if (key !== void 0) {
		child_ctx = child_ctx.slice();
		child_ctx[key] = value;
	}
	const block = type && (info.current = type)(child_ctx);
	let needs_flush = false;
	if (info.block) {
		if (info.blocks) {
			info.blocks.forEach((block2, i) => {
				if (i !== index && block2) {
					group_outros();
					transition_out(block2, 1, 1, () => {
						if (info.blocks[i] === block2) {
							info.blocks[i] = null;
						}
					});
					check_outros();
				}
			});
		} else {
			info.block.d(1);
		}
		block.c();
		transition_in(block, 1);
		block.m(info.mount(), info.anchor);
		needs_flush = true;
	}
	info.block = block;
	if (info.blocks) info.blocks[index] = block;
	if (needs_flush) {
		flush();
	}
});
/** @line 21 */
(function r(o, i, c, s) {
	if (e.token !== n) return;
	e.resolved = s;
	let l = e.ctx;
	c !== void 0 && ((l = l.slice()), (l[c] = s));
	let u = o && (e.current = o)(l),
		p = !1;
	(e.block &&
		(e.blocks
			? e.blocks.forEach((f, d) => {
					d !== i &&
						f &&
						(Jt(),
						ct(f, 1, 1, () => {
							e.blocks[d] === f && (e.blocks[d] = null);
						}),
						Xt());
				})
			: e.block.d(1),
		u.c(),
		J(u, 1),
		u.m(e.mount(), e.anchor),
		(p = !0)),
		(e.block = u),
		e.blocks && (e.blocks[i] = u),
		p && tt());
});
/** @line 21 */
(function o(t, n, o, i) {
	if (e.token !== r) return;
	e.resolved = i;
	let l = e.ctx;
	void 0 !== o && ((l = l.slice())[o] = i);
	let s = t && (e.current = t)(l),
		u = !1;
	(e.block &&
		(e.blocks
			? e.blocks.forEach((t, r) => {
					r !== n &&
						t &&
						(e1(),
						e6(t, 1, 1, () => {
							e.blocks[r] === t && (e.blocks[r] = null);
						}),
						e3());
				})
			: e.block.d(1),
		s.c(),
		e2(s, 1),
		s.m(e.mount(), e.anchor),
		(u = !0)),
		(e.block = s),
		e.blocks && (e.blocks[n] = s),
		u && eQ());
});
/** @line 33 */
(block2, i) => {
	if (i !== index && block2) {
		group_outros();
		transition_out(block2, 1, 1, () => {
			if (info.blocks[i] === block2) {
				info.blocks[i] = null;
			}
		});
		check_outros();
	}
};
/** @line 33 */
(f, d) => {
	d !== i &&
		f &&
		(Jt(),
		ct(f, 1, 1, () => {
			e.blocks[d] === f && (e.blocks[d] = null);
		}),
		Xt());
};
/** @line 66 */
(error) => {
	set_current_component(current_component2);
	update2(info.catch, 2, info.error, error);
	set_current_component(null);
	if (!info.hasCatch) {
		throw error;
	}
};
/** @line 90 */
(function update_await_block_branch(info, ctx, dirty) {
	const child_ctx = ctx.slice();
	const { resolved } = info;
	if (info.current === info.then) {
		child_ctx[info.value] = resolved;
	}
	if (info.current === info.catch) {
		child_ctx[info.error] = resolved;
	}
	info.block.p(child_ctx, dirty);
});
/** @line 90 */
(function br(t, e, n) {
	let r = e.slice(),
		{ resolved: o } = t;
	(t.current === t.then && (r[t.value] = o),
		t.current === t.catch && (r[t.error] = o),
		t.block.p(r, n));
});
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/dev.js
 * @license MIT
 */
/** @line 118 */
(function listen_dev(
	node,
	event,
	handler,
	options,
	has_prevent_default,
	has_stop_propagation,
	has_stop_immediate_propagation,
) {
	const modifiers =
		options === true ? ["capture"] : options ? Array.from(Object.keys(options)) : [];
	if (has_prevent_default) modifiers.push("preventDefault");
	if (has_stop_propagation) modifiers.push("stopPropagation");
	if (has_stop_immediate_propagation) modifiers.push("stopImmediatePropagation");
	dispatch_dev("SvelteDOMAddEventListener", { node, event, handler, modifiers });
	const dispose = listen(node, event, handler, options);
	return () => {
		dispatch_dev("SvelteDOMRemoveEventListener", { node, event, handler, modifiers });
		dispose();
	};
});
/** @line 118 */
(function eo(t, e, n, r, o, i, c) {
	let s = r === !0 ? ["capture"] : r ? Array.from(Object.keys(r)) : [];
	(o && s.push("preventDefault"),
		i && s.push("stopPropagation"),
		c && s.push("stopImmediatePropagation"),
		F("SvelteDOMAddEventListener", { node: t, event: e, handler: n, modifiers: s }));
	let l = rt(t, e, n, r);
	return () => {
		(F("SvelteDOMRemoveEventListener", { node: t, event: e, handler: n, modifiers: s }), l());
	};
});
/** @line 118 */
(function nK(t, e, n, r, o, i, l) {
	let s = !0 === r ? ["capture"] : r ? Array.from(Object.keys(r)) : [];
	(o && s.push("preventDefault"),
		i && s.push("stopPropagation"),
		l && s.push("stopImmediatePropagation"),
		nq("SvelteDOMAddEventListener", { node: t, event: e, handler: n, modifiers: s }));
	let u = tx(t, e, n, r);
	return () => {
		(nq("SvelteDOMRemoveEventListener", { node: t, event: e, handler: n, modifiers: s }), u());
	};
});
/** @line 146 */
(function attr_dev(node, attribute, value) {
	attr(node, attribute, value);
	if (value == null) dispatch_dev("SvelteDOMRemoveAttribute", { node, attribute });
	else dispatch_dev("SvelteDOMSetAttribute", { node, attribute, value });
});
/** @line 146 */
(function no(t, e, n) {
	(P(t, e, n),
		n == null
			? F("SvelteDOMRemoveAttribute", { node: t, attribute: e })
			: F("SvelteDOMSetAttribute", { node: t, attribute: e, value: n }));
});
/** @line 146 */
(function nY(t, e, n) {
	(tM(t, e, n),
		null == n
			? nq("SvelteDOMRemoveAttribute", { node: t, attribute: e })
			: nq("SvelteDOMSetAttribute", { node: t, attribute: e, value: n }));
});
/** @line 179 */
(function set_data_dev(text2, data) {
	data = "" + data;
	if (text2.data === data) return;
	dispatch_dev("SvelteDOMSetData", { node: text2, data });
	text2.data = /** @type {string} */ data;
});
/** @line 179 */
(function Ce(t, e) {
	((e = "" + e), t.data !== e && (F("SvelteDOMSetData", { node: t, data: e }), (t.data = e)));
});
/** @line 191 */
(function set_data_contenteditable_dev(text2, data) {
	data = "" + data;
	if (text2.wholeText === data) return;
	dispatch_dev("SvelteDOMSetData", { node: text2, data });
	text2.data = /** @type {string} */ data;
});
/** @line 191 */
(function De(t, e) {
	((e = "" + e), t.wholeText !== e && (F("SvelteDOMSetData", { node: t, data: e }), (t.data = e)));
});
/** @line 212 */
(function ensure_array_like_dev(arg) {
	if (
		typeof arg !== "string" &&
		!(arg && typeof arg === "object" && "length" in arg) &&
		!(typeof Symbol === "function" && arg && Symbol.iterator in arg)
	) {
		throw new Error("{#each} only works with iterable values.");
	}
	return ensure_array_like(arg);
});
/** @line 212 */
(function so(t) {
	if (
		typeof t != "string" &&
		!(t && typeof t == "object" && "length" in t) &&
		!(typeof Symbol == "function" && t && Symbol.iterator in t)
	)
		throw new Error("{#each} only works with iterable values.");
	return lt(t);
});
/** @line 212 */
(function n1(t) {
	if (
		"string" != typeof t &&
		!(t && "object" == typeof t && "length" in t) &&
		!("function" == typeof Symbol && t && Symbol.iterator in t)
	)
		throw Error("{#each} only works with iterable values.");
	return ne(t);
});
/** @line 225 */
(function validate_slots(name, slot, keys) {
	for (const slot_key of Object.keys(slot)) {
		if (!~keys.indexOf(slot_key)) {
			console.warn(`<${name}> received an unexpected slot "${slot_key}".`);
		}
	}
});
/** @line 225 */
(function co(t, e, n) {
	for (let r of Object.keys(e))
		~n.indexOf(r) || console.warn(`<${t}> received an unexpected slot "${r}".`);
});
/** @line 254 */
(function construct_svelte_component_dev(component, props) {
	const error_message = "this={...} of <svelte:component> should specify a Svelte component.";
	try {
		const instance = new component(props);
		if (!instance.$$ || !instance.$set || !instance.$on || !instance.$destroy) {
			throw new Error(error_message);
		}
		return instance;
	} catch (err) {
		const { message } = err;
		if (typeof message === "string" && message.indexOf("is not a constructor") !== -1) {
			throw new Error(error_message);
		} else {
			throw err;
		}
	}
});
/** @line 254 */
(function fo(t, e) {
	let n = "this={...} of <svelte:component> should specify a Svelte component.";
	try {
		let r = new t(e);
		if (!r.$$ || !r.$set || !r.$on || !r.$destroy) throw new Error(n);
		return r;
	} catch (r) {
		let { message: o } = r;
		throw typeof o == "string" && o.indexOf("is not a constructor") !== -1 ? new Error(n) : r;
	}
});
/** @line 254 */
(function n8(t, e) {
	let n = "this={...} of <svelte:component> should specify a Svelte component.";
	try {
		let r = new t(e);
		if (!r.$$ || !r.$set || !r.$on || !r.$destroy) throw Error(n);
		return r;
	} catch (e) {
		let { message: t } = e;
		if ("string" == typeof t && -1 !== t.indexOf("is not a constructor")) throw Error(n);
		throw e;
	}
});
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/dom.js
 * @license MIT
 */
/** @line 30 */
(function upper_bound(low, high, key, value) {
	while (low < high) {
		const mid = low + ((high - low) >> 1);
		if (key(mid) <= value) {
			low = mid + 1;
		} else {
			high = mid;
		}
	}
	return low;
});
/** @line 47 */
(function init_hydrate(target) {
	if (target.hydrate_init) return;
	target.hydrate_init = true;
	let children2 =
		/** @type {ArrayLike<NodeEx2>} */
		target.childNodes;
	if (target.nodeName === "HEAD") {
		const my_children = [];
		for (let i = 0; i < children2.length; i++) {
			const node = children2[i];
			if (node.claim_order !== void 0) {
				my_children.push(node);
			}
		}
		children2 = my_children;
	}
	const m = new Int32Array(children2.length + 1);
	const p = new Int32Array(children2.length);
	m[0] = -1;
	let longest = 0;
	for (let i = 0; i < children2.length; i++) {
		const current = children2[i].claim_order;
		const seq_len =
			(longest > 0 && children2[m[longest]].claim_order <= current
				? longest + 1
				: upper_bound(1, longest, (idx) => children2[m[idx]].claim_order, current)) - 1;
		p[i] = m[seq_len] + 1;
		const new_len = seq_len + 1;
		m[new_len] = i;
		longest = Math.max(new_len, longest);
	}
	const lis = [];
	const to_move = [];
	let last = children2.length - 1;
	for (let cur = m[longest] + 1; cur != 0; cur = p[cur - 1]) {
		lis.push(children2[cur - 1]);
		for (; last >= cur; last--) {
			to_move.push(children2[last]);
		}
		last--;
	}
	for (; last >= 0; last--) {
		to_move.push(children2[last]);
	}
	lis.reverse();
	to_move.sort((a, b) => a.claim_order - b.claim_order);
	for (let i = 0, j = 0; i < to_move.length; i++) {
		while (j < lis.length && to_move[i].claim_order >= lis[j].claim_order) {
			j++;
		}
		const anchor = j < lis.length ? lis[j] : null;
		target.insertBefore(to_move[i], anchor);
	}
});
/** @line 47 */
(function rn(t) {
	if (t.hydrate_init) return;
	t.hydrate_init = !0;
	let e = t.childNodes;
	if (t.nodeName === "HEAD") {
		let l = [];
		for (let u = 0; u < e.length; u++) {
			let p = e[u];
			p.claim_order !== void 0 && l.push(p);
		}
		e = l;
	}
	let n = new Int32Array(e.length + 1),
		r = new Int32Array(e.length);
	n[0] = -1;
	let o = 0;
	for (let l = 0; l < e.length; l++) {
		let u = e[l].claim_order,
			p = (o > 0 && e[n[o]].claim_order <= u ? o + 1 : nn(1, o, (d) => e[n[d]].claim_order, u)) - 1;
		r[l] = n[p] + 1;
		let f = p + 1;
		((n[f] = l), (o = Math.max(f, o)));
	}
	let i = [],
		c = [],
		s = e.length - 1;
	for (let l = n[o] + 1; l != 0; l = r[l - 1]) {
		for (i.push(e[l - 1]); s >= l; s--) c.push(e[s]);
		s--;
	}
	for (; s >= 0; s--) c.push(e[s]);
	(i.reverse(), c.sort((l, u) => l.claim_order - u.claim_order));
	for (let l = 0, u = 0; l < c.length; l++) {
		for (; u < i.length && c[l].claim_order >= i[u].claim_order;) u++;
		let p = u < i.length ? i[u] : null;
		t.insertBefore(c[l], p);
	}
});
/** @line 153 */
(function append_styles(target, style_sheet_id, styles) {
	const append_styles_to = get_root_for_style(target);
	if (!append_styles_to.getElementById(style_sheet_id)) {
		const style = element("style");
		style.id = style_sheet_id;
		style.textContent = styles;
		append_stylesheet(append_styles_to, style);
	}
});
/** @line 153 */
(function on(t, e, n) {
	let r = it(t);
	if (!r.getElementById(e)) {
		let o = L("style");
		((o.id = e), (o.textContent = n), fe(r, o));
	}
});
/** @line 167 */
(function get_root_for_style(node) {
	if (!node) return document;
	const root = node.getRootNode ? node.getRootNode() : node.ownerDocument;
	if (root && /** @type {ShadowRoot} */ root.host) {
		return (
			/** @type {ShadowRoot} */
			root
		);
	}
	return node.ownerDocument;
});
/** @line 167 */
(function it(t) {
	if (!t) return document;
	let e = t.getRootNode ? t.getRootNode() : t.ownerDocument;
	return e && e.host ? e : t.ownerDocument;
});
/** @line 207 */
(function append_hydration(target, node) {
	if (is_hydrating) {
		init_hydrate(target);
		if (
			target.actual_end_child === void 0 ||
			(target.actual_end_child !== null && target.actual_end_child.parentNode !== target)
		) {
			target.actual_end_child = target.firstChild;
		}
		while (target.actual_end_child !== null && target.actual_end_child.claim_order === void 0) {
			target.actual_end_child = target.actual_end_child.nextSibling;
		}
		if (node !== target.actual_end_child) {
			if (node.claim_order !== void 0 || node.parentNode !== target) {
				target.insertBefore(node, target.actual_end_child);
			}
		} else {
			target.actual_end_child = node.nextSibling;
		}
	} else if (node.parentNode !== target || node.nextSibling !== null) {
		target.appendChild(node);
	}
});
/** @line 207 */
(function xt(t, e) {
	if (mt) {
		for (
			rn(t),
				(t.actual_end_child === void 0 ||
					(t.actual_end_child !== null && t.actual_end_child.parentNode !== t)) &&
					(t.actual_end_child = t.firstChild);
			t.actual_end_child !== null && t.actual_end_child.claim_order === void 0;
		)
			t.actual_end_child = t.actual_end_child.nextSibling;
		e !== t.actual_end_child
			? (e.claim_order !== void 0 || e.parentNode !== t) && t.insertBefore(e, t.actual_end_child)
			: (t.actual_end_child = e.nextSibling);
	} else (e.parentNode !== t || e.nextSibling !== null) && t.appendChild(e);
});
/** @line 207 */
(function tf(t, e) {
	if (tr) {
		for (
			!(function (t) {
				if (t.hydrate_init) return;
				t.hydrate_init = !0;
				let e = t.childNodes;
				if ("HEAD" === t.nodeName) {
					let t = [];
					for (let n = 0; n < e.length; n++) {
						let r = e[n];
						void 0 !== r.claim_order && t.push(r);
					}
					e = t;
				}
				let n = new Int32Array(e.length + 1),
					r = new Int32Array(e.length);
				n[0] = -1;
				let o = 0;
				for (let t = 0; t < e.length; t++) {
					let i = e[t].claim_order,
						l =
							(o > 0 && e[n[o]].claim_order <= i
								? o + 1
								: (function (t, e, n, r) {
										for (; t < e;) {
											let o = t + ((e - t) >> 1);
											n(o) <= r ? (t = o + 1) : (e = o);
										}
										return t;
									})(1, o, (t) => e[n[t]].claim_order, i)) - 1;
					r[t] = n[l] + 1;
					let s = l + 1;
					((n[s] = t), (o = Math.max(s, o)));
				}
				let i = [],
					l = [],
					s = e.length - 1;
				for (let t = n[o] + 1; 0 != t; t = r[t - 1]) {
					for (i.push(e[t - 1]); s >= t; s--) l.push(e[s]);
					s--;
				}
				for (; s >= 0; s--) l.push(e[s]);
				(i.reverse(), l.sort((t, e) => t.claim_order - e.claim_order));
				for (let e = 0, n = 0; e < l.length; e++) {
					for (; n < i.length && l[e].claim_order >= i[n].claim_order;) n++;
					let r = n < i.length ? i[n] : null;
					t.insertBefore(l[e], r);
				}
			})(t),
				(void 0 === t.actual_end_child ||
					(null !== t.actual_end_child && t.actual_end_child.parentNode !== t)) &&
					(t.actual_end_child = t.firstChild);
			null !== t.actual_end_child && void 0 === t.actual_end_child.claim_order;
		)
			t.actual_end_child = t.actual_end_child.nextSibling;
		e !== t.actual_end_child
			? (void 0 !== e.claim_order || e.parentNode !== t) && t.insertBefore(e, t.actual_end_child)
			: (t.actual_end_child = e.nextSibling);
	} else (e.parentNode !== t || null !== e.nextSibling) && t.appendChild(e);
});
/** @line 249 */
(function insert_hydration(target, node, anchor) {
	if (is_hydrating && !anchor) {
		append_hydration(target, node);
	} else if (node.parentNode !== target || node.nextSibling != anchor) {
		target.insertBefore(node, anchor || null);
	}
});
/** @line 249 */
(function $t(t, e, n) {
	mt && !n ? xt(t, e) : (e.parentNode !== t || e.nextSibling != n) && t.insertBefore(e, n || null);
});
/** @line 269 */
(function destroy_each(iterations, detaching) {
	for (let i = 0; i < iterations.length; i += 1) {
		if (iterations[i]) iterations[i].d(detaching);
	}
});
/** @line 269 */
(function sn(t, e) {
	for (let n = 0; n < t.length; n += 1) t[n] && t[n].d(e);
});
/** @line 301 */
(function object_without_properties(obj, exclude) {
	const target =
		/** @type {Pick<T, Exclude<keyof T, K>>} */
		{};
	for (const k in obj) {
		if (
			has_prop(obj, k) && // @ts-ignore
			exclude.indexOf(k) === -1
		) {
			target[k] = obj[k];
		}
	}
	return target;
});
/** @line 301 */
(function ln(t, e) {
	let n = {};
	for (let r in t) jt(t, r) && e.indexOf(r) === -1 && (n[r] = t[r]);
	return n;
});
/** @line 301 */
(function tb(t, e) {
	let n = {};
	for (let r in t) z(t, r) && -1 === e.indexOf(r) && (n[r] = t[r]);
	return n;
});
/** @line 437 */
(function set_attributes(node, attributes) {
	const descriptors = Object.getOwnPropertyDescriptors(node.__proto__);
	for (const key in attributes) {
		if (attributes[key] == null) {
			node.removeAttribute(key);
		} else if (key === "style") {
			node.style.cssText = attributes[key];
		} else if (key === "__value") {
			node.value = node[key] = attributes[key];
		} else if (
			descriptors[key] &&
			descriptors[key].set &&
			always_set_through_set_attribute.indexOf(key) === -1
		) {
			node[key] = attributes[key];
		} else {
			attr(node, key, attributes[key]);
		}
	}
});
/** @line 437 */
(function pe(t, e) {
	let n = Object.getOwnPropertyDescriptors(t.__proto__);
	for (let r in e)
		e[r] == null
			? t.removeAttribute(r)
			: r === "style"
				? (t.style.cssText = e[r])
				: r === "__value"
					? (t.value = t[r] = e[r])
					: n[r] && n[r].set && mn.indexOf(r) === -1
						? (t[r] = e[r])
						: P(t, r, e[r]);
});
/** @line 437 */
(function tD(t, e) {
	let n = Object.getOwnPropertyDescriptors(t.__proto__);
	for (let r in e)
		null == e[r]
			? t.removeAttribute(r)
			: "style" === r
				? (t.style.cssText = e[r])
				: "__value" === r
					? (t.value = t[r] = e[r])
					: n[r] && n[r].set && -1 === tC.indexOf(r)
						? (t[r] = e[r])
						: tM(t, r, e[r]);
});
/** @line 482 */
(function set_custom_element_data(node, prop, value) {
	const lower = prop.toLowerCase();
	if (lower in node) {
		node[lower] = typeof node[lower] === "boolean" && value === "" ? true : value;
	} else if (prop in node) {
		node[prop] = typeof node[prop] === "boolean" && value === "" ? true : value;
	} else {
		attr(node, prop, value);
	}
});
/** @line 482 */
(function _e(t, e, n) {
	let r = e.toLowerCase();
	r in t
		? (t[r] = typeof t[r] == "boolean" && n === "" ? !0 : n)
		: e in t
			? (t[e] = typeof t[e] == "boolean" && n === "" ? !0 : n)
			: P(t, e, n);
});
/** @line 482 */
(function tN(t, e, n) {
	let r = e.toLowerCase();
	r in t
		? (t[r] = ("boolean" == typeof t[r] && "" === n) || n)
		: e in t
			? (t[e] = ("boolean" == typeof t[e] && "" === n) || n)
			: tM(t, e, n);
});
/** @line 517 */
(function get_binding_group_value(group, __value, checked) {
	const value = /* @__PURE__ */ new Set();
	for (let i = 0; i < group.length; i += 1) {
		if (group[i].checked) value.add(group[i].__value);
	}
	if (!checked) {
		value.delete(__value);
	}
	return Array.from(value);
});
/** @line 517 */
(function bn(t, e, n) {
	let r = new Set();
	for (let o = 0; o < t.length; o += 1) t[o].checked && r.add(t[o].__value);
	return (n || r.delete(e), Array.from(r));
});
/** @line 532 */
(function init_binding_group(group) {
	let _inputs;
	return {
		/* push */
		p(...inputs) {
			_inputs = inputs;
			_inputs.forEach((input) => group.push(input));
		},
		/* remove */
		r() {
			_inputs.forEach((input) => group.splice(group.indexOf(input), 1));
		},
	};
});
/** @line 532 */
(function wn(t) {
	let e;
	return {
		p(...n) {
			((e = n), e.forEach((r) => t.push(r)));
		},
		r() {
			e.forEach((n) => t.splice(t.indexOf(n), 1));
		},
	};
});
/** @line 532 */
(function tB(t) {
	let e;
	return {
		p(...n) {
			(e = n).forEach((e) => t.push(e));
		},
		r() {
			e.forEach((e) => t.splice(t.indexOf(e), 1));
		},
	};
});
/** @line 551 */
(function init_binding_group_dynamic(group, indexes) {
	let _group = get_binding_group(group);
	let _inputs;
	function get_binding_group(group2) {
		for (let i = 0; i < indexes.length; i++) {
			group2 = group2[indexes[i]] = group2[indexes[i]] || [];
		}
		return group2;
	}
	function push() {
		_inputs.forEach((input) => _group.push(input));
	}
	function remove() {
		_inputs.forEach((input) => _group.splice(_group.indexOf(input), 1));
	}
	return {
		/* update */
		u(new_indexes) {
			indexes = new_indexes;
			const new_group = get_binding_group(group);
			if (new_group !== _group) {
				remove();
				_group = new_group;
				push();
			}
		},
		/* push */
		p(...inputs) {
			_inputs = inputs;
			push();
		},
		/* remove */
		r: remove,
	};
});
/** @line 551 */
(function Fn(t, e) {
	let n = o(t),
		r;
	function o(s) {
		for (let l = 0; l < e.length; l++) s = s[e[l]] = s[e[l]] || [];
		return s;
	}
	function i() {
		r.forEach((s) => n.push(s));
	}
	function c() {
		r.forEach((s) => n.splice(n.indexOf(s), 1));
	}
	return {
		u(s) {
			e = s;
			let l = o(t);
			l !== n && (c(), (n = l), i());
		},
		p(...s) {
			((r = s), i());
		},
		r: c,
	};
});
/** @line 551 */
(function tI(t, e) {
	let n,
		r = o(t);
	function o(t) {
		for (let n = 0; n < e.length; n++) t = t[e[n]] = t[e[n]] || [];
		return t;
	}
	function i() {
		n.forEach((t) => r.push(t));
	}
	function l() {
		n.forEach((t) => r.splice(r.indexOf(t), 1));
	}
	return {
		u(n) {
			e = n;
			let s = o(t);
			s !== r && (l(), (r = s), i());
		},
		p(...t) {
			((n = t), i());
		},
		r: l,
	};
});
/** @line 560 */
(function get_binding_group(group2) {
	for (let i = 0; i < indexes.length; i++) {
		group2 = group2[indexes[i]] = group2[indexes[i]] || [];
	}
	return group2;
});
/** @line 560 */
(function o(s) {
	for (let l = 0; l < e.length; l++) s = s[e[l]] = s[e[l]] || [];
	return s;
});
/** @line 579 */
({
	method(new_indexes) {
		indexes = new_indexes;
		const new_group = get_binding_group(group);
		if (new_group !== _group) {
			remove();
			_group = new_group;
			push();
		}
	},
});
/** @line 579 */
({
	method(s) {
		e = s;
		let l = o(t);
		l !== n && (c(), (n = l), i());
	},
});
/** @line 602 */
(function kn(t) {
	let e = [];
	for (let n = 0; n < t.length; n += 1) e.push({ start: t.start(n), end: t.end(n) });
	return e;
});
/** @line 637 */
(function claim_node(nodes, predicate, process_node, create_node, dont_update_last_index = false) {
	init_claim_info(nodes);
	const result_node = (() => {
		for (let i = nodes.claim_info.last_index; i < nodes.length; i++) {
			const node = nodes[i];
			if (predicate(node)) {
				const replacement = process_node(node);
				if (replacement === void 0) {
					nodes.splice(i, 1);
				} else {
					nodes[i] = replacement;
				}
				if (!dont_update_last_index) {
					nodes.claim_info.last_index = i;
				}
				return node;
			}
		}
		for (let i = nodes.claim_info.last_index - 1; i >= 0; i--) {
			const node = nodes[i];
			if (predicate(node)) {
				const replacement = process_node(node);
				if (replacement === void 0) {
					nodes.splice(i, 1);
				} else {
					nodes[i] = replacement;
				}
				if (!dont_update_last_index) {
					nodes.claim_info.last_index = i;
				} else if (replacement === void 0) {
					nodes.claim_info.last_index--;
				}
				return node;
			}
		}
		return create_node();
	})();
	result_node.claim_order = nodes.claim_info.total_claimed;
	nodes.claim_info.total_claimed += 1;
	return result_node;
});
/** @line 637 */
(function Bt(t, e, n, r, o = !1) {
	he(t);
	let i = (() => {
		for (let c = t.claim_info.last_index; c < t.length; c++) {
			let s = t[c];
			if (e(s)) {
				let l = n(s);
				return (l === void 0 ? t.splice(c, 1) : (t[c] = l), o || (t.claim_info.last_index = c), s);
			}
		}
		for (let c = t.claim_info.last_index - 1; c >= 0; c--) {
			let s = t[c];
			if (e(s)) {
				let l = n(s);
				return (
					l === void 0 ? t.splice(c, 1) : (t[c] = l),
					o ? l === void 0 && t.claim_info.last_index-- : (t.claim_info.last_index = c),
					s
				);
			}
		}
		return r();
	})();
	return ((i.claim_order = t.claim_info.total_claimed), (t.claim_info.total_claimed += 1), i);
});
/** @line 637 */
(function tJ(t, e, n, r, o = !1) {
	tG(t);
	let i = (() => {
		for (let r = t.claim_info.last_index; r < t.length; r++) {
			let i = t[r];
			if (e(i)) {
				let e = n(i);
				return (void 0 === e ? t.splice(r, 1) : (t[r] = e), o || (t.claim_info.last_index = r), i);
			}
		}
		for (let r = t.claim_info.last_index - 1; r >= 0; r--) {
			let i = t[r];
			if (e(i)) {
				let e = n(i);
				return (
					void 0 === e ? t.splice(r, 1) : (t[r] = e),
					o ? void 0 === e && t.claim_info.last_index-- : (t.claim_info.last_index = r),
					i
				);
			}
		}
		return r();
	})();
	return ((i.claim_order = t.claim_info.total_claimed), (t.claim_info.total_claimed += 1), i);
});
/** @line 640 */
() => {
	for (let i = nodes.claim_info.last_index; i < nodes.length; i++) {
		const node = nodes[i];
		if (predicate(node)) {
			const replacement = process_node(node);
			if (replacement === void 0) {
				nodes.splice(i, 1);
			} else {
				nodes[i] = replacement;
			}
			if (!dont_update_last_index) {
				nodes.claim_info.last_index = i;
			}
			return node;
		}
	}
	for (let i = nodes.claim_info.last_index - 1; i >= 0; i--) {
		const node = nodes[i];
		if (predicate(node)) {
			const replacement = process_node(node);
			if (replacement === void 0) {
				nodes.splice(i, 1);
			} else {
				nodes[i] = replacement;
			}
			if (!dont_update_last_index) {
				nodes.claim_info.last_index = i;
			} else if (replacement === void 0) {
				nodes.claim_info.last_index--;
			}
			return node;
		}
	}
	return create_node();
};
/** @line 640 */
() => {
	for (let c = t.claim_info.last_index; c < t.length; c++) {
		let s = t[c];
		if (e(s)) {
			let l = n(s);
			return (l === void 0 ? t.splice(c, 1) : (t[c] = l), o || (t.claim_info.last_index = c), s);
		}
	}
	for (let c = t.claim_info.last_index - 1; c >= 0; c--) {
		let s = t[c];
		if (e(s)) {
			let l = n(s);
			return (
				l === void 0 ? t.splice(c, 1) : (t[c] = l),
				o ? l === void 0 && t.claim_info.last_index-- : (t.claim_info.last_index = c),
				s
			);
		}
	}
	return r();
};
/** @line 640 */
() => {
	for (let r = t.claim_info.last_index; r < t.length; r++) {
		let i = t[r];
		if (e(i)) {
			let e = n(i);
			return (void 0 === e ? t.splice(r, 1) : (t[r] = e), o || (t.claim_info.last_index = r), i);
		}
	}
	for (let r = t.claim_info.last_index - 1; r >= 0; r--) {
		let i = t[r];
		if (e(i)) {
			let e = n(i);
			return (
				void 0 === e ? t.splice(r, 1) : (t[r] = e),
				o ? void 0 === e && t.claim_info.last_index-- : (t.claim_info.last_index = r),
				i
			);
		}
	}
	return r();
};
/** @line 692 */
(function claim_element_base(nodes, name, attributes, create_element) {
	return claim_node(
		nodes,
		/** @returns {node is Element | SVGElement} */
		(node) => node.nodeName === name,
		/** @param {Element} node */
		(node) => {
			const remove = [];
			for (let j = 0; j < node.attributes.length; j++) {
				const attribute = node.attributes[j];
				if (!attributes[attribute.name]) {
					remove.push(attribute.name);
				}
			}
			remove.forEach((v) => node.removeAttribute(v));
			return void 0;
		},
		() => create_element(name),
	);
});
/** @line 692 */
(function me(t, e, n, r) {
	return Bt(
		t,
		(o) => o.nodeName === e,
		(o) => {
			let i = [];
			for (let c = 0; c < o.attributes.length; c++) {
				let s = o.attributes[c];
				n[s.name] || i.push(s.name);
			}
			i.forEach((c) => o.removeAttribute(c));
		},
		() => r(e),
	);
});
/** @line 698 */
(node) => {
	const remove = [];
	for (let j = 0; j < node.attributes.length; j++) {
		const attribute = node.attributes[j];
		if (!attributes[attribute.name]) {
			remove.push(attribute.name);
		}
	}
	remove.forEach((v) => node.removeAttribute(v));
	return void 0;
};
/** @line 698 */
(o) => {
	let i = [];
	for (let c = 0; c < o.attributes.length; c++) {
		let s = o.attributes[c];
		n[s.name] || i.push(s.name);
	}
	i.forEach((c) => o.removeAttribute(c));
};
/** @line 737 */
(function claim_text(nodes, data) {
	return claim_node(
		nodes,
		/** @returns {node is Text} */
		(node) => node.nodeType === 3,
		/** @param {Text} node */
		(node) => {
			const data_str = "" + data;
			if (node.data.startsWith(data_str)) {
				if (node.data.length !== data_str.length) {
					return node.splitText(data_str.length);
				}
			} else {
				node.data = data_str;
			}
		},
		() => text(data),
		true,
		// Text nodes should not update last index since it is likely not worth it to eliminate an increasing subsequence of actual elements
	);
});
/** @line 737 */
(function xe(t, e) {
	return Bt(
		t,
		(n) => n.nodeType === 3,
		(n) => {
			let r = "" + e;
			if (n.data.startsWith(r)) {
				if (n.data.length !== r.length) return n.splitText(r.length);
			} else n.data = r;
		},
		() => yt(e),
		!0,
	);
});
/** @line 737 */
(function tQ(t, e) {
	return tJ(
		t,
		(t) => 3 === t.nodeType,
		(t) => {
			let n = "" + e;
			if (t.data.startsWith(n)) {
				if (t.data.length !== n.length) return t.splitText(n.length);
			} else t.data = n;
		},
		() => tv(e),
		!0,
	);
});
/** @line 743 */
(node) => {
	const data_str = "" + data;
	if (node.data.startsWith(data_str)) {
		if (node.data.length !== data_str.length) {
			return node.splitText(data_str.length);
		}
	} else {
		node.data = data_str;
	}
};
/** @line 743 */
(n) => {
	let r = "" + e;
	if (n.data.startsWith(r)) {
		if (n.data.length !== r.length) return n.splitText(r.length);
	} else n.data = r;
};
/** @line 768 */
(function claim_comment(nodes, data) {
	return claim_node(
		nodes,
		/** @returns {node is Comment} */
		(node) => node.nodeType === 8,
		/** @param {Comment} node */
		(node) => {
			node.data = "" + data;
			return void 0;
		},
		() => comment(data),
		true,
	);
});
/** @line 768 */
(function An(t, e) {
	return Bt(
		t,
		(n) => n.nodeType === 8,
		(n) => {
			n.data = "" + e;
		},
		() => ae(e),
		!0,
	);
});
/** @line 768 */
(function tX(t, e) {
	return tJ(
		t,
		(t) => 8 === t.nodeType,
		(t) => {
			t.data = "" + e;
		},
		() => tw(e),
		!0,
	);
});
/** @line 783 */
(function get_comment_idx(nodes, text2, start) {
	for (let i = start; i < nodes.length; i += 1) {
		const node = nodes[i];
		if (node.nodeType === 8 && node.textContent.trim() === text2) {
			return i;
		}
	}
	return -1;
});
/** @line 783 */
(function ue(t, e, n) {
	for (let r = n; r < t.length; r += 1) {
		let o = t[r];
		if (o.nodeType === 8 && o.textContent.trim() === e) return r;
	}
	return -1;
});
/** @line 783 */
(function tZ(t, e, n) {
	for (let r = n; r < t.length; r += 1) {
		let n = t[r];
		if (8 === n.nodeType && n.textContent.trim() === e) return r;
	}
	return -1;
});
/** @line 797 */
(function claim_html_tag(nodes, is_svg) {
	const start_index = get_comment_idx(nodes, "HTML_TAG_START", 0);
	const end_index = get_comment_idx(nodes, "HTML_TAG_END", start_index + 1);
	if (start_index === -1 || end_index === -1) {
		return new HtmlTagHydration(is_svg);
	}
	init_claim_info(nodes);
	const html_tag_nodes = nodes.splice(start_index, end_index - start_index + 1);
	detach(html_tag_nodes[0]);
	detach(html_tag_nodes[html_tag_nodes.length - 1]);
	const claimed_nodes = html_tag_nodes.slice(1, html_tag_nodes.length - 1);
	if (claimed_nodes.length === 0) {
		return new HtmlTagHydration(is_svg);
	}
	for (const n of claimed_nodes) {
		n.claim_order = nodes.claim_info.total_claimed;
		nodes.claim_info.total_claimed += 1;
	}
	return new HtmlTagHydration(is_svg, claimed_nodes);
});
/** @line 797 */
(function Mn(t, e) {
	let n = ue(t, "HTML_TAG_START", 0),
		r = ue(t, "HTML_TAG_END", n + 1);
	if (n === -1 || r === -1) return new K(e);
	he(t);
	let o = t.splice(n, r - n + 1);
	(k(o[0]), k(o[o.length - 1]));
	let i = o.slice(1, o.length - 1);
	if (i.length === 0) return new K(e);
	for (let c of i)
		((c.claim_order = t.claim_info.total_claimed), (t.claim_info.total_claimed += 1));
	return new K(e, i);
});
/** @line 797 */
(function t0(t, e) {
	let n = tZ(t, "HTML_TAG_START", 0),
		r = tZ(t, "HTML_TAG_END", n + 1);
	if (-1 === n || -1 === r) return new ef(e);
	tG(t);
	let o = t.splice(n, r - n + 1);
	(t_(o[0]), t_(o[o.length - 1]));
	let i = o.slice(1, o.length - 1);
	if (0 === i.length) return new ef(e);
	for (let e of i)
		((e.claim_order = t.claim_info.total_claimed), (t.claim_info.total_claimed += 1));
	return new ef(e, i);
});
/** @line 874 */
(function set_style(node, key, value, important) {
	if (value == null) {
		node.style.removeProperty(key);
	} else {
		node.style.setProperty(key, value, important ? "important" : "");
	}
});
/** @line 884 */
(function select_option(select, value, mounting) {
	for (let i = 0; i < select.options.length; i += 1) {
		const option = select.options[i];
		if (option.__value === value) {
			option.selected = true;
			return;
		}
	}
	if (!mounting || value !== void 0) {
		select.selectedIndex = -1;
	}
});
/** @line 884 */
(function Tn(t, e, n) {
	for (let r = 0; r < t.options.length; r += 1) {
		let o = t.options[r];
		if (o.__value === e) {
			o.selected = !0;
			return;
		}
	}
	(!n || e !== void 0) && (t.selectedIndex = -1);
});
/** @line 884 */
(function t5(t, e, n) {
	for (let n = 0; n < t.options.length; n += 1) {
		let r = t.options[n];
		if (r.__value === e) {
			r.selected = !0;
			return;
		}
	}
	(n && void 0 === e) || (t.selectedIndex = -1);
});
/** @line 899 */
(function select_options(select, value) {
	for (let i = 0; i < select.options.length; i += 1) {
		const option = select.options[i];
		option.selected = ~value.indexOf(option.__value);
	}
});
/** @line 923 */
(function is_crossorigin() {
	if (crossorigin === void 0) {
		crossorigin = false;
		try {
			if (typeof window !== "undefined" && window.parent) {
				void window.parent.document;
			}
		} catch (error) {
			crossorigin = true;
		}
	}
	return crossorigin;
});
/** @line 923 */
(function ge() {
	if (_t === void 0) {
		_t = !1;
		try {
			typeof window < "u" && window.parent && window.parent.document;
		} catch {
			_t = !0;
		}
	}
	return _t;
});
/** @line 923 */
(function ee() {
	if (void 0 === e) {
		e = !1;
		try {
			"u" > typeof window && window.parent && window.parent.document;
		} catch (t) {
			e = !0;
		}
	}
	return e;
});
/** @line 942 */
(function add_iframe_resize_listener(node, fn) {
	const computed_style = getComputedStyle(node);
	if (computed_style.position === "static") {
		node.style.position = "relative";
	}
	const iframe = element("iframe");
	iframe.setAttribute(
		"style",
		"display: block; position: absolute; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; border: 0; opacity: 0; pointer-events: none; z-index: -1;",
	);
	iframe.setAttribute("aria-hidden", "true");
	iframe.tabIndex = -1;
	const crossorigin2 = is_crossorigin();
	let unsubscribe;
	if (crossorigin2) {
		iframe.src = "data:text/html,<script>onresize=function(){parent.postMessage(0,'*')}<\/script>";
		unsubscribe = listen(
			window,
			"message",
			/** @param {MessageEvent} event */
			(event) => {
				if (event.source === iframe.contentWindow) fn();
			},
		);
	} else {
		iframe.src = "about:blank";
		iframe.onload = () => {
			unsubscribe = listen(iframe.contentWindow, "resize", fn);
			fn();
		};
	}
	append(node, iframe);
	return () => {
		if (crossorigin2) {
			unsubscribe();
		} else if (unsubscribe && iframe.contentWindow) {
			unsubscribe();
		}
		detach(iframe);
	};
});
/** @line 942 */
(function In(t, e) {
	getComputedStyle(t).position === "static" && (t.style.position = "relative");
	let r = L("iframe");
	(r.setAttribute(
		"style",
		"display: block; position: absolute; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; border: 0; opacity: 0; pointer-events: none; z-index: -1;",
	),
		r.setAttribute("aria-hidden", "true"),
		(r.tabIndex = -1));
	let o = ge(),
		i;
	return (
		o
			? ((r.src =
					"data:text/html,<script>onresize=function(){parent.postMessage(0,'*')}<\/script>"),
				(i = rt(window, "message", (c) => {
					c.source === r.contentWindow && e();
				})))
			: ((r.src = "about:blank"),
				(r.onload = () => {
					((i = rt(r.contentWindow, "resize", e)), e());
				})),
		ot(t, r),
		() => {
			((o || (i && r.contentWindow)) && i(), k(r));
		}
	);
});
/** @line 942 */
(function en(t, e) {
	let n;
	"static" === getComputedStyle(t).position && (t.style.position = "relative");
	let r = t$("iframe");
	(r.setAttribute(
		"style",
		"display: block; position: absolute; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; border: 0; opacity: 0; pointer-events: none; z-index: -1;",
	),
		r.setAttribute("aria-hidden", "true"),
		(r.tabIndex = -1));
	let o = ee();
	return (
		o
			? ((r.src =
					"data:text/html,<script>onresize=function(){parent.postMessage(0,'*')}<\/script>"),
				(n = tx(window, "message", (t) => {
					t.source === r.contentWindow && e();
				})))
			: ((r.src = "about:blank"),
				(r.onload = () => {
					((n = tx(r.contentWindow, "resize", e)), e());
				})),
		tl(t, r),
		() => {
			(o ? n() : n && r.contentWindow && n(), t_(r));
		}
	);
});
/** @line 1032 */
(function head_selector(nodeId, head) {
	const result = [];
	let started = 0;
	for (const node of head.childNodes) {
		if (node.nodeType === 8) {
			const comment2 = node.textContent.trim();
			if (comment2 === `HEAD_${nodeId}_END`) {
				started -= 1;
				result.push(node);
			} else if (comment2 === `HEAD_${nodeId}_START`) {
				started += 1;
				result.push(node);
			}
		} else if (started > 0) {
			result.push(node);
		}
	}
	return result;
});
/** @line 1032 */
(function Hn(t, e) {
	let n = [],
		r = 0;
	for (let o of e.childNodes)
		if (o.nodeType === 8) {
			let i = o.textContent.trim();
			i === `HEAD_${t}_END`
				? ((r -= 1), n.push(o))
				: i === `HEAD_${t}_START` && ((r += 1), n.push(o));
		} else r > 0 && n.push(o);
	return n;
});
/** @line 1032 */
(function ec(t, e) {
	let n = [],
		r = 0;
	for (let o of e.childNodes)
		if (8 === o.nodeType) {
			let e = o.textContent.trim();
			e === `HEAD_${t}_END`
				? ((r -= 1), n.push(o))
				: e === `HEAD_${t}_START` && ((r += 1), n.push(o));
		} else r > 0 && n.push(o);
	return n;
});
/** @line 1085 */
({
	method(html, target, anchor = null) {
		if (!this.e) {
			if (this.is_svg)
				this.e = svg_element(
					/** @type {keyof SVGElementTagNameMap} */
					target.nodeName,
				);
			else
				this.e = element(
					/** @type {keyof HTMLElementTagNameMap} */
					target.nodeType === 11 ? "TEMPLATE" : target.nodeName,
				);
			this.t =
				target.tagName !== "TEMPLATE"
					? target
					: /** @type {HTMLTemplateElement} */
						target.content;
			this.c(html);
		}
		this.i(anchor);
	},
});
/** @line 1085 */
({
	method(e, n, r = null) {
		(this.e ||
			(this.is_svg
				? (this.e = Rt(n.nodeName))
				: (this.e = L(n.nodeType === 11 ? "TEMPLATE" : n.nodeName)),
			(this.t = n.tagName !== "TEMPLATE" ? n : n.content),
			this.c(e)),
			this.i(r));
	},
});
/** @line 1085 */
({
	method(t, e, n = null) {
		(this.e ||
			(this.is_svg
				? (this.e = tg(e.nodeName))
				: (this.e = t$(11 === e.nodeType ? "TEMPLATE" : e.nodeName)),
			(this.t = "TEMPLATE" !== e.tagName ? e : e.content),
			this.c(t)),
			this.i(n));
	},
});
/** @line 1108 */
({
	method(html) {
		this.e.innerHTML = html;
		this.n = Array.from(
			this.e.nodeName === "TEMPLATE" ? this.e.content.childNodes : this.e.childNodes,
		);
	},
});
/** @line 1108 */
({
	method(e) {
		((this.e.innerHTML = e),
			(this.n = Array.from(
				this.e.nodeName === "TEMPLATE" ? this.e.content.childNodes : this.e.childNodes,
			)));
	},
});
/** @line 1108 */
({
	method(t) {
		((this.e.innerHTML = t),
			(this.n = Array.from(
				"TEMPLATE" === this.e.nodeName ? this.e.content.childNodes : this.e.childNodes,
			)));
	},
});
/** @line 1117 */
({
	method(anchor) {
		for (let i = 0; i < this.n.length; i += 1) {
			insert(this.t, this.n[i], anchor);
		}
	},
});
/** @line 1117 */
({
	method(e) {
		for (let n = 0; n < this.n.length; n += 1) Y(this.t, this.n[n], e);
	},
});
/** @line 1202 */
(function stringify_spread(attributes) {
	let str = " ";
	for (const key in attributes) {
		if (attributes[key] != null) {
			str += `${key}="${escape_attribute(attributes[key])}" `;
		}
	}
	return str;
});
/** @line 1202 */
(function Kn(t) {
	let e = " ";
	for (let n in t) t[n] != null && (e += `${n}="${Xn(t[n])}" `);
	return e;
});
/** @line 1202 */
(function ep(t) {
	let e = " ";
	for (let n in t) null != t[n] && (e += `${n}="${String(t[n]).replace(e_, (t) => eh[t])}" `);
	return e;
});
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/each.js
 * @license MIT
 */
/** @line 40 */
(function update_keyed_each(
	old_blocks,
	dirty,
	get_key,
	dynamic,
	ctx,
	list,
	lookup,
	node,
	destroy,
	create_each_block,
	next,
	get_context,
) {
	let o = old_blocks.length;
	let n = list.length;
	let i = o;
	const old_indexes = {};
	while (i--) old_indexes[old_blocks[i].key] = i;
	const new_blocks = [];
	const new_lookup = /* @__PURE__ */ new Map();
	const deltas = /* @__PURE__ */ new Map();
	const updates = [];
	i = n;
	while (i--) {
		const child_ctx = get_context(ctx, list, i);
		const key = get_key(child_ctx);
		let block = lookup.get(key);
		if (!block) {
			block = create_each_block(key, child_ctx);
			block.c();
		} else if (dynamic) {
			updates.push(() => block.p(child_ctx, dirty));
		}
		new_lookup.set(key, (new_blocks[i] = block));
		if (key in old_indexes) deltas.set(key, Math.abs(i - old_indexes[key]));
	}
	const will_move = /* @__PURE__ */ new Set();
	const did_move = /* @__PURE__ */ new Set();
	function insert2(block) {
		transition_in(block, 1);
		block.m(node, next);
		lookup.set(block.key, block);
		next = block.first;
		n--;
	}
	while (o && n) {
		const new_block = new_blocks[n - 1];
		const old_block = old_blocks[o - 1];
		const new_key = new_block.key;
		const old_key = old_block.key;
		if (new_block === old_block) {
			next = new_block.first;
			o--;
			n--;
		} else if (!new_lookup.has(old_key)) {
			destroy(old_block, lookup);
			o--;
		} else if (!lookup.has(new_key) || will_move.has(new_key)) {
			insert2(new_block);
		} else if (did_move.has(old_key)) {
			o--;
		} else if (deltas.get(new_key) > deltas.get(old_key)) {
			did_move.add(new_key);
			insert2(new_block);
		} else {
			will_move.add(old_key);
			o--;
		}
	}
	while (o--) {
		const old_block = old_blocks[o];
		if (!new_lookup.has(old_block.key)) destroy(old_block, lookup);
	}
	while (n) insert2(new_blocks[n - 1]);
	run_all(updates);
	return new_blocks;
});
/** @line 40 */
(function vr(t, e, n, r, o, i, c, s, l, u, p, f) {
	let d = t.length,
		_ = i.length,
		a = d,
		h = {};
	for (; a--;) h[t[a].key] = a;
	let m = [],
		x = new Map(),
		w = new Map(),
		v = [];
	for (a = _; a--;) {
		let $ = f(o, i, a),
			S = n($),
			O = c.get(S);
		(O ? r && v.push(() => O.p($, e)) : ((O = u(S, $)), O.c()),
			x.set(S, (m[a] = O)),
			S in h && w.set(S, Math.abs(a - h[S])));
	}
	let C = new Set(),
		I = new Set();
	function et($) {
		(J($, 1), $.m(s, p), c.set($.key, $), (p = $.first), _--);
	}
	for (; d && _;) {
		let $ = m[_ - 1],
			S = t[d - 1],
			O = $.key,
			ft = S.key;
		$ === S
			? ((p = $.first), d--, _--)
			: x.has(ft)
				? !c.has(O) || C.has(O)
					? et($)
					: I.has(ft)
						? d--
						: w.get(O) > w.get(ft)
							? (I.add(O), et($))
							: (C.add(ft), d--)
				: (l(S, c), d--);
	}
	for (; d--;) {
		let $ = t[d];
		x.has($.key) || l($, c);
	}
	for (; _;) et(m[_ - 1]);
	return (b(v), m);
});
/** @line 40 */
(function nl(t, e, n, r, o, i, l, s, u, c, a, f) {
	let d = t.length,
		h = i.length,
		_ = d,
		p = {};
	for (; _--;) p[t[_].key] = _;
	let $ = [],
		m = new Map(),
		g = new Map(),
		v = [];
	for (_ = h; _--;) {
		let t = f(o, i, _),
			s = n(t),
			u = l.get(s);
		(u ? r && v.push(() => u.p(t, e)) : (u = c(s, t)).c(),
			m.set(s, ($[_] = u)),
			s in p && g.set(s, Math.abs(_ - p[s])));
	}
	let y = new Set(),
		F = new Set();
	function w(t) {
		(e2(t, 1), t.m(s, a), l.set(t.key, t), (a = t.first), h--);
	}
	for (; d && h;) {
		let e = $[h - 1],
			n = t[d - 1],
			r = e.key,
			o = n.key;
		e === n
			? ((a = e.first), d--, h--)
			: m.has(o)
				? !l.has(r) || y.has(r)
					? w(e)
					: F.has(o)
						? d--
						: g.get(r) > g.get(o)
							? (F.add(r), w(e))
							: (y.add(o), d--)
				: (u(n, l), d--);
	}
	for (; d--;) {
		let e = t[d];
		m.has(e.key) || u(e, l);
	}
	for (; h;) w($[h - 1]);
	return (b(v), $);
});
/** @line 81 */
(function insert2(block) {
	transition_in(block, 1);
	block.m(node, next);
	lookup.set(block.key, block);
	next = block.first;
	n--;
});
/** @line 81 */
(function et($) {
	(J($, 1), $.m(s, p), c.set($.key, $), (p = $.first), _--);
});
/** @line 124 */
(function validate_each_keys(ctx, list, get_context, get_key) {
	const keys = /* @__PURE__ */ new Map();
	for (let i = 0; i < list.length; i++) {
		const key = get_key(get_context(ctx, list, i));
		if (keys.has(key)) {
			let value = "";
			try {
				value = `with value '${String(key)}' `;
			} catch (e) {}
			throw new Error(
				`Cannot have duplicate keys in a keyed each: Keys at index ${keys.get(
					key,
				)} and ${i} ${value}are duplicates`,
			);
		}
		keys.set(key, i);
	}
});
/** @line 124 */
(function kr(t, e, n, r) {
	let o = new Map();
	for (let i = 0; i < e.length; i++) {
		let c = r(n(t, e, i));
		if (o.has(c)) {
			let s = "";
			try {
				s = `with value '${String(c)}' `;
			} catch {}
			throw new Error(
				`Cannot have duplicate keys in a keyed each: Keys at index ${o.get(c)} and ${i} ${s}are duplicates`,
			);
		}
		o.set(c, i);
	}
});
/** @line 124 */
(function ns(t, e, n, r) {
	let o = new Map();
	for (let i = 0; i < e.length; i++) {
		let l = r(n(t, e, i));
		if (o.has(l)) {
			let t = "";
			try {
				t = `with value '${String(l)}' `;
			} catch (t) {}
			throw Error(
				`Cannot have duplicate keys in a keyed each: Keys at index ${o.get(l)} and ${i} ${t}are duplicates`,
			);
		}
		o.set(l, i);
	}
});
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/lifecycle.js
 * @license MIT
 */
/** @line 96 */
(function createEventDispatcher() {
	const component = get_current_component();
	return (type, detail, { cancelable = false } = {}) => {
		const callbacks = component.$$.callbacks[type];
		if (callbacks) {
			const event = custom_event(
				/** @type {string} */
				type,
				detail,
				{ cancelable },
			);
			callbacks.slice().forEach((fn) => {
				fn.call(component, event);
			});
			return !event.defaultPrevented;
		}
		return true;
	};
});
/** @line 96 */
(function cr() {
	let t = E();
	return (e, n, { cancelable: r = !1 } = {}) => {
		let o = t.$$.callbacks[e];
		if (o) {
			let i = W(e, n, { cancelable: r });
			return (
				o.slice().forEach((c) => {
					c.call(t, i);
				}),
				!i.defaultPrevented
			);
		}
		return !0;
	};
});
/** @line 98 */
(type, detail, { cancelable = false } = {}) => {
	const callbacks = component.$$.callbacks[type];
	if (callbacks) {
		const event = custom_event(
			/** @type {string} */
			type,
			detail,
			{ cancelable },
		);
		callbacks.slice().forEach((fn) => {
			fn.call(component, event);
		});
		return !event.defaultPrevented;
	}
	return true;
};
/** @line 98 */
(e, n, { cancelable: r = !1 } = {}) => {
	let o = t.$$.callbacks[e];
	if (o) {
		let i = W(e, n, { cancelable: r });
		return (
			o.slice().forEach((c) => {
				c.call(t, i);
			}),
			!i.defaultPrevented
		);
	}
	return !0;
};
/** @line 177 */
(function bubble(component, event) {
	const callbacks = component.$$.callbacks[event.type];
	if (callbacks) {
		callbacks.slice().forEach((fn) => fn.call(this, event));
	}
});
/** @line 177 */
(function pr(t, e) {
	let n = t.$$.callbacks[e.type];
	n && n.slice().forEach((r) => r.call(this, e));
});
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/loop.js
 * @license MIT
 */
/** @line 9 */
(function run_tasks(now2) {
	tasks.forEach((task) => {
		if (!task.c(now2)) {
			tasks.delete(task);
			task.f();
		}
	});
	if (tasks.size !== 0) raf(run_tasks);
});
/** @line 9 */
(function le(t) {
	(z.forEach((e) => {
		e.c(t) || (z.delete(e), e.f());
	}),
		z.size !== 0 && q(le));
});
/** @line 9 */
(function X(t) {
	(V.forEach((e) => {
		e.c(t) || (V.delete(e), e.f());
	}),
		0 !== V.size && K(X));
});
/** @line 33 */
(function loop(callback) {
	let task;
	if (tasks.size === 0) raf(run_tasks);
	return {
		promise: new Promise((fulfill) => {
			tasks.add((task = { c: callback, f: fulfill }));
		}),
		abort() {
			tasks.delete(task);
		},
	};
});
/** @line 33 */
(function G(t) {
	let e;
	return (
		z.size === 0 && q(le),
		{
			promise: new Promise((n) => {
				z.add((e = { c: t, f: n }));
			}),
			abort() {
				z.delete(e);
			},
		}
	);
});
/** @line 33 */
(function tt(t) {
	let e;
	return (
		0 === V.size && K(X),
		{
			promise: new Promise((n) => {
				V.add((e = { c: t, f: n }));
			}),
			abort() {
				V.delete(e);
			},
		}
	);
});
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/scheduler.js
 * @license MIT
 */
/** @line 63 */
(function flush() {
	if (flushidx !== 0) {
		return;
	}
	const saved_component = current_component;
	do {
		try {
			while (flushidx < dirty_components.length) {
				const component = dirty_components[flushidx];
				flushidx++;
				set_current_component(component);
				update(component.$$);
			}
		} catch (e) {
			dirty_components.length = 0;
			flushidx = 0;
			throw e;
		}
		set_current_component(null);
		dirty_components.length = 0;
		flushidx = 0;
		while (binding_callbacks.length) binding_callbacks.pop()();
		for (let i = 0; i < render_callbacks.length; i += 1) {
			const callback = render_callbacks[i];
			if (!seen_callbacks.has(callback)) {
				seen_callbacks.add(callback);
				callback();
			}
		}
		render_callbacks.length = 0;
	} while (dirty_components.length);
	while (flush_callbacks.length) {
		flush_callbacks.pop()();
	}
	update_scheduled = false;
	seen_callbacks.clear();
	set_current_component(saved_component);
});
/** @line 63 */
(function tt() {
	if (Q !== 0) return;
	let t = A;
	do {
		try {
			for (; Q < R.length;) {
				let e = R[Q];
				(Q++, g(e), mr(e.$$));
			}
		} catch (e) {
			throw ((R.length = 0), (Q = 0), e);
		}
		for (g(null), R.length = 0, Q = 0; Gt.length;) Gt.pop()();
		for (let e = 0; e < Z.length; e += 1) {
			let n = Z[e];
			zt.has(n) || (zt.add(n), n());
		}
		Z.length = 0;
	} while (R.length);
	for (; Wt.length;) Wt.pop()();
	((Ht = !1), zt.clear(), g(t));
});
/** @line 113 */
(function update($$) {
	if ($$.fragment !== null) {
		$$.update();
		run_all($$.before_update);
		const dirty = $$.dirty;
		$$.dirty = [-1];
		$$.fragment && $$.fragment.p($$.ctx, dirty);
		$$.after_update.forEach(add_render_callback);
	}
});
/** @line 113 */
(function mr(t) {
	if (t.fragment !== null) {
		(t.update(), b(t.before_update));
		let e = t.dirty;
		((t.dirty = [-1]), t.fragment && t.fragment.p(t.ctx, e), t.after_update.forEach(j));
	}
});
/** @line 129 */
(function flush_render_callbacks(fns) {
	const filtered = [];
	const targets = [];
	render_callbacks.forEach((c) => (fns.indexOf(c) === -1 ? filtered.push(c) : targets.push(c)));
	targets.forEach((c) => c());
	render_callbacks = filtered;
});
/** @line 129 */
(function Vt(t) {
	let e = [],
		n = [];
	(Z.forEach((r) => (t.indexOf(r) === -1 ? e.push(r) : n.push(r))), n.forEach((r) => r()), (Z = e));
});
/** @line 129 */
(function eV(t) {
	let e = [],
		n = [];
	(eB.forEach((r) => (-1 === t.indexOf(r) ? e.push(r) : n.push(r))),
		n.forEach((t) => t()),
		(eB = e));
});
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/spread.js
 * @license MIT
 */
/** @line 2 */
(function get_spread_update(levels, updates) {
	const update2 = {};
	const to_null_out = {};
	const accounted_for = { $$scope: 1 };
	let i = levels.length;
	while (i--) {
		const o = levels[i];
		const n = updates[i];
		if (n) {
			for (const key in o) {
				if (!(key in n)) to_null_out[key] = 1;
			}
			for (const key in n) {
				if (!accounted_for[key]) {
					update2[key] = n[key];
					accounted_for[key] = 1;
				}
			}
			levels[i] = n;
		} else {
			for (const key in o) {
				accounted_for[key] = 1;
			}
		}
	}
	for (const key in to_null_out) {
		if (!(key in update2)) update2[key] = void 0;
	}
	return update2;
});
/** @line 2 */
(function Er(t, e) {
	let n = {},
		r = {},
		o = { $$scope: 1 },
		i = t.length;
	for (; i--;) {
		let c = t[i],
			s = e[i];
		if (s) {
			for (let l in c) l in s || (r[l] = 1);
			for (let l in s) o[l] || ((n[l] = s[l]), (o[l] = 1));
			t[i] = s;
		} else for (let l in c) o[l] = 1;
	}
	for (let c in r) c in n || (n[c] = void 0);
	return n;
});
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/ssr.js
 * @license MIT
 */
/** @line 15 */
(function spread(args, attrs_to_add) {
	const attributes = Object.assign({}, ...args);
	if (attrs_to_add) {
		const classes_to_add = attrs_to_add.classes;
		const styles_to_add = attrs_to_add.styles;
		if (classes_to_add) {
			if (attributes.class == null) {
				attributes.class = classes_to_add;
			} else {
				attributes.class += " " + classes_to_add;
			}
		}
		if (styles_to_add) {
			if (attributes.style == null) {
				attributes.style = style_object_to_string(styles_to_add);
			} else {
				attributes.style = style_object_to_string(
					merge_ssr_styles(attributes.style, styles_to_add),
				);
			}
		}
	}
	let str = "";
	Object.keys(attributes).forEach((name) => {
		if (invalid_attribute_name_character.test(name)) return;
		const value = attributes[name];
		if (value === true) str += " " + name;
		else if (boolean_attributes.has(name.toLowerCase())) {
			if (value) str += " " + name;
		} else if (value != null) {
			str += ` ${name}="${value}"`;
		}
	});
	return str;
});
/** @line 15 */
(function Dr(t, e) {
	let n = Object.assign({}, ...t);
	if (e) {
		let o = e.classes,
			i = e.styles;
		(o && (n.class == null ? (n.class = o) : (n.class += " " + o)),
			i && (n.style == null ? (n.style = Qt(i)) : (n.style = Qt(Se(n.style, i)))));
	}
	let r = "";
	return (
		Object.keys(n).forEach((o) => {
			if (Ee.test(o)) return;
			let i = n[o];
			i === !0
				? (r += " " + o)
				: ke.has(o.toLowerCase())
					? i && (r += " " + o)
					: i != null && (r += ` ${o}="${i}"`);
		}),
		r
	);
});
/** @line 15 */
(function nm(t, e) {
	let n = Object.assign({}, ...t);
	if (e) {
		let t = e.classes,
			r = e.styles;
		(t && (null == n.class ? (n.class = t) : (n.class += " " + t)),
			r && (null == n.style ? (n.style = nO(r)) : (n.style = nO(nb(n.style, r)))));
	}
	let r = "";
	return (
		Object.keys(n).forEach((t) => {
			if (n$.test(t)) return;
			let e = n[t];
			!0 === e
				? (r += " " + t)
				: na.has(t.toLowerCase())
					? e && (r += " " + t)
					: null != e && (r += ` ${t}="${e}"`);
		}),
		r
	);
});
/** @line 38 */
(name) => {
	if (invalid_attribute_name_character.test(name)) return;
	const value = attributes[name];
	if (value === true) str += " " + name;
	else if (boolean_attributes.has(name.toLowerCase())) {
		if (value) str += " " + name;
	} else if (value != null) {
		str += ` ${name}="${value}"`;
	}
};
/** @line 38 */
(o) => {
	if (Ee.test(o)) return;
	let i = n[o];
	i === !0
		? (r += " " + o)
		: ke.has(o.toLowerCase())
			? i && (r += " " + o)
			: i != null && (r += ` ${o}="${i}"`);
};
/** @line 38 */
(t) => {
	if (n$.test(t)) return;
	let e = n[t];
	!0 === e
		? (r += " " + t)
		: na.has(t.toLowerCase())
			? e && (r += " " + t)
			: null != e && (r += ` ${t}="${e}"`);
};
/** @line 52 */
(function merge_ssr_styles(style_attribute, style_directive) {
	const style_object = {};
	for (const individual_style of style_attribute.split(";")) {
		const colon_index = individual_style.indexOf(":");
		const name = individual_style.slice(0, colon_index).trim();
		const value = individual_style.slice(colon_index + 1).trim();
		if (!name) continue;
		style_object[name] = value;
	}
	for (const name in style_directive) {
		const value = style_directive[name];
		if (value) {
			style_object[name] = value;
		} else {
			delete style_object[name];
		}
	}
	return style_object;
});
/** @line 52 */
(function Se(t, e) {
	let n = {};
	for (let r of t.split(";")) {
		let o = r.indexOf(":"),
			i = r.slice(0, o).trim(),
			c = r.slice(o + 1).trim();
		i && (n[i] = c);
	}
	for (let r in e) {
		let o = e[r];
		o ? (n[r] = o) : delete n[r];
	}
	return n;
});
/** @line 88 */
(function each(items, fn) {
	items = ensure_array_like(items);
	let str = "";
	for (let i = 0; i < items.length; i += 1) {
		str += fn(items[i], i);
	}
	return str;
});
/** @line 88 */
(function Nr(t, e) {
	t = lt(t);
	let n = "";
	for (let r = 0; r < t.length; r += 1) n += e(t[r], r);
	return n;
});
/** @line 101 */
(function validate_component(component, name) {
	if (!component || !component.$$render) {
		if (name === "svelte:component") name += " this={...}";
		throw new Error(
			`<${name}> is not a valid SSR component. You may need to review your build config to ensure that dependencies are compiled, rather than imported as pre-compiled modules. Otherwise you may need to fix a <${name}>.`,
		);
	}
	return component;
});
/** @line 101 */
(function Lr(t, e) {
	if (!t || !t.$$render)
		throw (
			e === "svelte:component" && (e += " this={...}"),
			new Error(
				`<${e}> is not a valid SSR component. You may need to review your build config to ensure that dependencies are compiled, rather than imported as pre-compiled modules. Otherwise you may need to fix a <${e}>.`,
			)
		);
	return t;
});
/** @line 101 */
(function nw(t, e) {
	if (!t || !t.$$render)
		throw (
			"svelte:component" === e && (e += " this={...}"),
			Error(
				`<${e}> is not a valid SSR component. You may need to review your build config to ensure that dependencies are compiled, rather than imported as pre-compiled modules. Otherwise you may need to fix a <${e}>.`,
			)
		);
	return t;
});
/** @line 112 */
(function debug(file, line, column, values) {
	console.log(`{@debug} ${file ? file + " " : ""}(${line}:${column})`);
	console.log(values);
	return "";
});
/** @line 112 */
(function Pr(t, e, n, r) {
	return (console.log(`{@debug} ${t ? t + " " : ""}(${e}:${n})`), console.log(r), "");
});
/** @line 121 */
(function create_ssr_component(fn) {
	function $$render(result, props, bindings, slots, context) {
		const parent_component = current_component;
		const $$ = {
			on_destroy,
			context: new Map(context || (parent_component ? parent_component.$$.context : [])),
			// these will be immediately discarded
			on_mount: [],
			before_update: [],
			after_update: [],
			callbacks: blank_object(),
		};
		set_current_component({ $$ });
		const html = fn(result, props, bindings, slots);
		set_current_component(parent_component);
		return html;
	}
	return {
		render: (props = {}, { $$slots = {}, context = /* @__PURE__ */ new Map() } = {}) => {
			on_destroy = [];
			const result = { title: "", head: "", css: /* @__PURE__ */ new Set() };
			const html = $$render(result, props, {}, $$slots, context);
			run_all(on_destroy);
			return {
				html,
				css: {
					code: Array.from(result.css)
						.map((css) => css.code)
						.join("\n"),
					map: null,
					// TODO
				},
				head: result.title + result.head,
			};
		},
		$$render,
	};
});
/** @line 121 */
(function Rr(t) {
	function e(n, r, o, i, c) {
		let s = A,
			l = {
				on_destroy: Yt,
				context: new Map(c || (s ? s.$$.context : [])),
				on_mount: [],
				before_update: [],
				after_update: [],
				callbacks: X(),
			};
		g({ $$: l });
		let u = t(n, r, o, i);
		return (g(s), u);
	}
	return {
		render: (n = {}, { $$slots: r = {}, context: o = new Map() } = {}) => {
			Yt = [];
			let i = { title: "", head: "", css: new Set() },
				c = e(i, n, {}, r, o);
			return (
				b(Yt),
				{
					html: c,
					css: {
						code: Array.from(i.css).map((s) => s.code).join(`
`),
						map: null,
					},
					head: i.title + i.head,
				}
			);
		},
		$$render: e,
	};
});
/** @line 122 */
(function $$render(result, props, bindings, slots, context) {
	const parent_component = current_component;
	const $$ = {
		on_destroy,
		context: new Map(context || (parent_component ? parent_component.$$.context : [])),
		// these will be immediately discarded
		on_mount: [],
		before_update: [],
		after_update: [],
		callbacks: blank_object(),
	};
	set_current_component({ $$ });
	const html = fn(result, props, bindings, slots);
	set_current_component(parent_component);
	return html;
});
/** @line 122 */
(function e(n, r, o, i, c) {
	let s = A,
		l = {
			on_destroy: Yt,
			context: new Map(c || (s ? s.$$.context : [])),
			on_mount: [],
			before_update: [],
			after_update: [],
			callbacks: X(),
		};
	g({ $$: l });
	let u = t(n, r, o, i);
	return (g(s), u);
});
/** @line 139 */
(props = {}, { $$slots = {}, context = /* @__PURE__ */ new Map() } = {}) => {
	on_destroy = [];
	const result = { title: "", head: "", css: /* @__PURE__ */ new Set() };
	const html = $$render(result, props, {}, $$slots, context);
	run_all(on_destroy);
	return {
		html,
		css: {
			code: Array.from(result.css)
				.map((css) => css.code)
				.join("\n"),
			map: null,
			// TODO
		},
		head: result.title + result.head,
	};
};
/** @line 139 */
(n = {}, { $$slots: r = {}, context: o = new Map() } = {}) => {
	Yt = [];
	let i = { title: "", head: "", css: new Set() },
		c = e(i, n, {}, r, o);
	return (
		b(Yt),
		{
			html: c,
			css: {
				code: Array.from(i.css).map((s) => s.code).join(`
`),
				map: null,
			},
			head: i.title + i.head,
		}
	);
};
/** @line 139 */
(t = {}, { $$slots: n = {}, context: r = new Map() } = {}) => {
	i = [];
	let o = { title: "", head: "", css: new Set() },
		l = e(o, t, {}, n, r);
	return (
		b(i),
		{
			html: l,
			css: {
				code: Array.from(o.css)
					.map((t) => t.code)
					.join("\n"),
				map: null,
			},
			head: o.title + o.head,
		}
	);
};
/** @line 160 */
(function add_attribute(name, value, boolean) {
	if (value == null || (boolean && !value)) return "";
	const assignment = boolean && value === true ? "" : `="${escape(value, true)}"`;
	return ` ${name}${assignment}`;
});
/** @line 160 */
(function Ir(t, e, n) {
	if (e == null || (n && !e)) return "";
	let r = n && e === !0 ? "" : `="${vt(e, !0)}"`;
	return ` ${t}${r}`;
});
/** @line 160 */
(function nk(t, e, n) {
	if (null == e || (n && !e)) return "";
	let r = n && !0 === e ? "" : `="${nh(e, !0)}"`;
	return ` ${t}${r}`;
});
/** @line 172 */
(function style_object_to_string(style_object) {
	return Object.keys(style_object)
		.filter((key) => style_object[key] != null && style_object[key] !== "")
		.map((key) => `${key}: ${escape_attribute_value(style_object[key])};`)
		.join(" ");
});
/** @line 172 */
(function nO(t) {
	return Object.keys(t)
		.filter((e) => null != t[e] && "" !== t[e])
		.map((e) => `${e}: ${ng(t[e])};`)
		.join(" ");
});
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/style_manager.js
 * @license MIT
 */
/** @line 16 */
(function hash(str) {
	let hash2 = 5381;
	let i = str.length;
	while (i--) hash2 = ((hash2 << 5) - hash2) ^ str.charCodeAt(i);
	return hash2 >>> 0;
});
/** @line 45 */
(function create_rule(node, a, b, duration, delay, ease, fn, uid = 0) {
	const step = 16.666 / duration;
	let keyframes = "{\n";
	for (let p = 0; p <= 1; p += step) {
		const t = a + (b - a) * ease(p);
		keyframes +=
			p * 100 +
			`%{${fn(t, 1 - t)}}
`;
	}
	const rule =
		keyframes +
		`100% {${fn(b, 1 - b)}}
}`;
	const name = `__svelte_${hash(rule)}_${uid}`;
	const doc = get_root_for_style(node);
	const { stylesheet, rules } = managed_styles.get(doc) || create_style_information(doc, node);
	if (!rules[name]) {
		rules[name] = true;
		stylesheet.insertRule(`@keyframes ${name} ${rule}`, stylesheet.cssRules.length);
	}
	const animation = node.style.animation || "";
	node.style.animation = `${animation ? `${animation}, ` : ""}${name} ${duration}ms linear ${delay}ms 1 both`;
	active += 1;
	return name;
});
/** @line 45 */
(function H(t, e, n, r, o, i, c, s = 0) {
	let l = 16.666 / r,
		u = `{
`;
	for (let m = 0; m <= 1; m += l) {
		let x = e + (n - e) * i(m);
		u +=
			m * 100 +
			`%{${c(x, 1 - x)}}
`;
	}
	let p =
			u +
			`100% {${c(n, 1 - n)}}
}`,
		f = `__svelte_${Qn(p)}_${s}`,
		d = it(t),
		{ stylesheet: _, rules: a } = gt.get(d) || Zn(d, t);
	a[f] || ((a[f] = !0), _.insertRule(`@keyframes ${f} ${p}`, _.cssRules.length));
	let h = t.style.animation || "";
	return (
		(t.style.animation = `${h ? `${h}, ` : ""}${f} ${r}ms linear ${o}ms 1 both`), (bt += 1), f
	);
});
/** @line 45 */
(function ev(t, e, n, r, o, i, l, s = 0) {
	let u,
		c = 16.666 / r,
		a = "{\n";
	for (let t = 0; t <= 1; t += c) {
		let r = e + (n - e) * i(t);
		a +=
			100 * t +
			`%{${l(r, 1 - r)}}
`;
	}
	let f =
			a +
			`100% {${l(n, 1 - n)}}
}`,
		d = `__svelte_${(function (t) {
			let e = 5381,
				n = t.length;
			for (; n--;) e = ((e << 5) - e) ^ t.charCodeAt(n);
			return e >>> 0;
		})(f)}_${s}`,
		h = tu(t),
		{ stylesheet: _, rules: p } =
			eb.get(h) || ((u = { stylesheet: tc(t), rules: {} }), eb.set(h, u), u);
	p[d] || ((p[d] = !0), _.insertRule(`@keyframes ${d} ${f}`, _.cssRules.length));
	let $ = t.style.animation || "";
	return (
		(t.style.animation = `${$ ? `${$}, ` : ""}${d} ${r}ms linear ${o}ms 1 both`), (eg += 1), d
	);
});
/** @line 73 */
(function delete_rule(node, name) {
	const previous = (node.style.animation || "").split(", ");
	const next = previous.filter(
		name ? (anim) => anim.indexOf(name) < 0 : (anim) => anim.indexOf("__svelte") === -1,
		// remove all Svelte animations
	);
	const deleted = previous.length - next.length;
	if (deleted) {
		node.style.animation = next.join(", ");
		active -= deleted;
		if (!active) clear_rules();
	}
});
/** @line 73 */
(function V(t, e) {
	let n = (t.style.animation || "").split(", "),
		r = n.filter(e ? (i) => i.indexOf(e) < 0 : (i) => i.indexOf("__svelte") === -1),
		o = n.length - r.length;
	o && ((t.style.animation = r.join(", ")), (bt -= o), bt || tr());
});
/** @line 73 */
(function ey(t, e) {
	let n = (t.style.animation || "").split(", "),
		r = n.filter(e ? (t) => 0 > t.indexOf(e) : (t) => -1 === t.indexOf("__svelte")),
		o = n.length - r.length;
	o &&
		((t.style.animation = r.join(", ")),
		(eg -= o) ||
			K(() => {
				eg ||
					(eb.forEach((t) => {
						let { ownerNode: e } = t.stylesheet;
						e && t_(e);
					}),
					eb.clear());
			}));
});
/** @line 89 */
(function clear_rules() {
	raf(() => {
		if (active) return;
		managed_styles.forEach((info) => {
			const { ownerNode } = info.stylesheet;
			if (ownerNode) detach(ownerNode);
		});
		managed_styles.clear();
	});
});
/** @line 89 */
(function tr() {
	q(() => {
		bt ||
			(gt.forEach((t) => {
				let { ownerNode: e } = t.stylesheet;
				e && k(e);
			}),
			gt.clear());
	});
});
/** @line 90 */
() => {
	if (active) return;
	managed_styles.forEach((info) => {
		const { ownerNode } = info.stylesheet;
		if (ownerNode) detach(ownerNode);
	});
	managed_styles.clear();
};
/** @line 90 */
() => {
	bt ||
		(gt.forEach((t) => {
			let { ownerNode: e } = t.stylesheet;
			e && k(e);
		}),
		gt.clear());
};
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/transitions.js
 * @license MIT
 */
/** @line 81 */
(function transition_out(block, local, detach2, callback) {
	if (block && block.o) {
		if (outroing.has(block)) return;
		outroing.add(block);
		outros.c.push(() => {
			outroing.delete(block);
			if (callback) {
				if (detach2) block.d(1);
				callback();
			}
		});
		block.o(local);
	} else if (callback) {
		callback();
	}
});
/** @line 81 */
(function ct(t, e, n, r) {
	if (t && t.o) {
		if (Ft.has(t)) return;
		(Ft.add(t),
			M.c.push(() => {
				(Ft.delete(t), r && (n && t.d(1), r()));
			}),
			t.o(e));
	} else r && r();
});
/** @line 81 */
(function e6(t, e, n, r) {
	t && t.o
		? e0.has(t) ||
			(e0.add(t),
			o.c.push(() => {
				(e0.delete(t), r && (n && t.d(1), r()));
			}),
			t.o(e))
		: r && r();
});
/** @line 109 */
(function create_in_transition(node, fn, params) {
	const options = { direction: "in" };
	let config = fn(node, params, options);
	let running = false;
	let animation_name;
	let task;
	let uid = 0;
	function cleanup() {
		if (animation_name) delete_rule(node, animation_name);
	}
	function go() {
		const {
			delay = 0,
			duration = 300,
			easing = identity,
			tick: tick2 = noop,
			css,
		} = config || null_transition;
		if (css) animation_name = create_rule(node, 0, 1, duration, delay, easing, css, uid++);
		tick2(0, 1);
		const start_time = now() + delay;
		const end_time = start_time + duration;
		if (task) task.abort();
		running = true;
		add_render_callback(() => dispatch(node, true, "start"));
		task = loop((now2) => {
			if (running) {
				if (now2 >= end_time) {
					tick2(1, 0);
					dispatch(node, true, "end");
					cleanup();
					return (running = false);
				}
				if (now2 >= start_time) {
					const t = easing((now2 - start_time) / duration);
					tick2(t, 1 - t);
				}
			}
			return running;
		});
	}
	let started = false;
	return {
		start() {
			if (started) return;
			started = true;
			delete_rule(node);
			if (is_function(config)) {
				config = config(options);
				wait().then(go);
			} else {
				go();
			}
		},
		invalidate() {
			started = false;
		},
		end() {
			if (running) {
				cleanup();
				running = false;
			}
		},
	};
});
/** @line 109 */
(function xr(t, e, n) {
	let r = { direction: "in" },
		o = e(t, n, r),
		i = !1,
		c,
		s,
		l = 0;
	function u() {
		c && V(t, c);
	}
	function p() {
		let { delay: d = 0, duration: _ = 300, easing: a = B, tick: h = y, css: m } = o || Kt;
		(m && (c = H(t, 0, 1, _, d, a, m, l++)), h(0, 1));
		let x = N() + d,
			w = x + _;
		(s && s.abort(),
			(i = !0),
			j(() => U(t, !0, "start")),
			(s = G((v) => {
				if (i) {
					if (v >= w) return (h(1, 0), U(t, !0, "end"), u(), (i = !1));
					if (v >= x) {
						let C = a((v - x) / _);
						h(C, 1 - C);
					}
				}
				return i;
			})));
	}
	let f = !1;
	return {
		start() {
			f || ((f = !0), V(t), D(o) ? ((o = o(r)), Ut().then(p)) : p());
		},
		invalidate() {
			f = !1;
		},
		end() {
			i && (u(), (i = !1));
		},
	};
});
/** @line 109 */
(function e9(t, e, n) {
	let r,
		o,
		i = { direction: "in" },
		l = e(t, n, i),
		s = !1,
		u = 0;
	function c() {
		let { delay: e = 0, duration: n = 300, easing: i = d, tick: c = f, css: a } = l || e8;
		(a && (r = ev(t, 0, 1, n, e, i, a, u++)), c(0, 1));
		let h = U() + e,
			_ = h + n;
		(o && o.abort(),
			(s = !0),
			eJ(() => eZ(t, !0, "start")),
			(o = tt((e) => {
				if (s) {
					if (e >= _) return (c(1, 0), eZ(t, !0, "end"), r && ey(t, r), (s = !1));
					if (e >= h) {
						let t = i((e - h) / n);
						c(t, 1 - t);
					}
				}
				return s;
			})));
	}
	let a = !1;
	return {
		start() {
			a || ((a = !0), ey(t), g(l) ? ((l = l(i)), eX().then(c)) : c());
		},
		invalidate() {
			a = !1;
		},
		end() {
			s && (r && ey(t, r), (s = !1));
		},
	};
});
/** @line 127 */
(function go() {
	const {
		delay = 0,
		duration = 300,
		easing = identity,
		tick: tick2 = noop,
		css,
	} = config || null_transition;
	if (css) animation_name = create_rule(node, 0, 1, duration, delay, easing, css, uid++);
	tick2(0, 1);
	const start_time = now() + delay;
	const end_time = start_time + duration;
	if (task) task.abort();
	running = true;
	add_render_callback(() => dispatch(node, true, "start"));
	task = loop((now2) => {
		if (running) {
			if (now2 >= end_time) {
				tick2(1, 0);
				dispatch(node, true, "end");
				cleanup();
				return (running = false);
			}
			if (now2 >= start_time) {
				const t = easing((now2 - start_time) / duration);
				tick2(t, 1 - t);
			}
		}
		return running;
	});
});
/** @line 127 */
(function p() {
	let { delay: d = 0, duration: _ = 300, easing: a = B, tick: h = y, css: m } = o || Kt;
	(m && (c = H(t, 0, 1, _, d, a, m, l++)), h(0, 1));
	let x = N() + d,
		w = x + _;
	(s && s.abort(),
		(i = !0),
		j(() => U(t, !0, "start")),
		(s = G((v) => {
			if (i) {
				if (v >= w) return (h(1, 0), U(t, !0, "end"), u(), (i = !1));
				if (v >= x) {
					let C = a((v - x) / _);
					h(C, 1 - C);
				}
			}
			return i;
		})));
});
/** @line 127 */
(function c() {
	let { delay: e = 0, duration: n = 300, easing: i = d, tick: c = f, css: a } = l || e8;
	(a && (r = ev(t, 0, 1, n, e, i, a, u++)), c(0, 1));
	let h = U() + e,
		_ = h + n;
	(o && o.abort(),
		(s = !0),
		eJ(() => eZ(t, !0, "start")),
		(o = tt((e) => {
			if (s) {
				if (e >= _) return (c(1, 0), eZ(t, !0, "end"), r && ey(t, r), (s = !1));
				if (e >= h) {
					let t = i((e - h) / n);
					c(t, 1 - t);
				}
			}
			return s;
		})));
});
/** @line 142 */
(now2) => {
	if (running) {
		if (now2 >= end_time) {
			tick2(1, 0);
			dispatch(node, true, "end");
			cleanup();
			return (running = false);
		}
		if (now2 >= start_time) {
			const t = easing((now2 - start_time) / duration);
			tick2(t, 1 - t);
		}
	}
	return running;
};
/** @line 142 */
(v) => {
	if (i) {
		if (v >= w) return (h(1, 0), U(t, !0, "end"), u(), (i = !1));
		if (v >= x) {
			let C = a((v - x) / _);
			h(C, 1 - C);
		}
	}
	return i;
};
/** @line 142 */
(e) => {
	if (s) {
		if (e >= _) return (c(1, 0), eZ(t, !0, "end"), r && ey(t, r), (s = !1));
		if (e >= h) {
			let t = i((e - h) / n);
			c(t, 1 - t);
		}
	}
	return s;
};
/** @line 160 */
({
	method() {
		if (started) return;
		started = true;
		delete_rule(node);
		if (is_function(config)) {
			config = config(options);
			wait().then(go);
		} else {
			go();
		}
	},
});
/** @line 160 */
({
	method() {
		f || ((f = !0), V(t), D(o) ? ((o = o(r)), Ut().then(p)) : p());
	},
});
/** @line 189 */
(function create_out_transition(node, fn, params) {
	const options = { direction: "out" };
	let config = fn(node, params, options);
	let running = true;
	let animation_name;
	const group = outros;
	group.r += 1;
	let original_inert_value;
	function go() {
		const {
			delay = 0,
			duration = 300,
			easing = identity,
			tick: tick2 = noop,
			css,
		} = config || null_transition;
		if (css) animation_name = create_rule(node, 1, 0, duration, delay, easing, css);
		const start_time = now() + delay;
		const end_time = start_time + duration;
		add_render_callback(() => dispatch(node, false, "start"));
		if ("inert" in node) {
			original_inert_value = /** @type {HTMLElement} */ node.inert;
			node.inert = true;
		}
		loop((now2) => {
			if (running) {
				if (now2 >= end_time) {
					tick2(0, 1);
					dispatch(node, false, "end");
					if (!--group.r) {
						run_all(group.c);
					}
					return false;
				}
				if (now2 >= start_time) {
					const t = easing((now2 - start_time) / duration);
					tick2(1 - t, t);
				}
			}
			return running;
		});
	}
	if (is_function(config)) {
		wait().then(() => {
			config = config(options);
			go();
		});
	} else {
		go();
	}
	return {
		end(reset) {
			if (reset && "inert" in node) {
				node.inert = original_inert_value;
			}
			if (reset && config.tick) {
				config.tick(1, 0);
			}
			if (running) {
				if (animation_name) delete_rule(node, animation_name);
				running = false;
			}
		},
	};
});
/** @line 189 */
(function $r(t, e, n) {
	let r = { direction: "out" },
		o = e(t, n, r),
		i = !0,
		c,
		s = M;
	s.r += 1;
	let l;
	function u() {
		let { delay: p = 0, duration: f = 300, easing: d = B, tick: _ = y, css: a } = o || Kt;
		a && (c = H(t, 1, 0, f, p, d, a));
		let h = N() + p,
			m = h + f;
		(j(() => U(t, !1, "start")),
			"inert" in t && ((l = t.inert), (t.inert = !0)),
			G((x) => {
				if (i) {
					if (x >= m) return (_(0, 1), U(t, !1, "end"), --s.r || b(s.c), !1);
					if (x >= h) {
						let w = d((x - h) / f);
						_(1 - w, w);
					}
				}
				return i;
			}));
	}
	return (
		D(o)
			? Ut().then(() => {
					((o = o(r)), u());
				})
			: u(),
		{
			end(p) {
				(p && "inert" in t && (t.inert = l),
					p && o.tick && o.tick(1, 0),
					i && (c && V(t, c), (i = !1)));
			},
		}
	);
});
/** @line 189 */
(function e5(t, e, n) {
	let r,
		i,
		l = { direction: "out" },
		s = e(t, n, l),
		u = !0,
		c = o;
	function a() {
		let { delay: e = 0, duration: n = 300, easing: o = d, tick: l = f, css: a } = s || e8;
		a && (r = ev(t, 1, 0, n, e, o, a));
		let h = U() + e,
			_ = h + n;
		(eJ(() => eZ(t, !1, "start")),
			"inert" in t && ((i = t.inert), (t.inert = !0)),
			tt((e) => {
				if (u) {
					if (e >= _) return (l(0, 1), eZ(t, !1, "end"), --c.r || b(c.c), !1);
					if (e >= h) {
						let t = o((e - h) / n);
						l(1 - t, t);
					}
				}
				return u;
			}));
	}
	return (
		(c.r += 1),
		g(s)
			? eX().then(() => {
					((s = s(l)), a());
				})
			: a(),
		{
			end(e) {
				(e && "inert" in t && (t.inert = i),
					e && s.tick && s.tick(1, 0),
					u && (r && ey(t, r), (u = !1)));
			},
		}
	);
});
/** @line 202 */
(function go() {
	const {
		delay = 0,
		duration = 300,
		easing = identity,
		tick: tick2 = noop,
		css,
	} = config || null_transition;
	if (css) animation_name = create_rule(node, 1, 0, duration, delay, easing, css);
	const start_time = now() + delay;
	const end_time = start_time + duration;
	add_render_callback(() => dispatch(node, false, "start"));
	if ("inert" in node) {
		original_inert_value = /** @type {HTMLElement} */ node.inert;
		node.inert = true;
	}
	loop((now2) => {
		if (running) {
			if (now2 >= end_time) {
				tick2(0, 1);
				dispatch(node, false, "end");
				if (!--group.r) {
					run_all(group.c);
				}
				return false;
			}
			if (now2 >= start_time) {
				const t = easing((now2 - start_time) / duration);
				tick2(1 - t, t);
			}
		}
		return running;
	});
});
/** @line 202 */
(function u() {
	let { delay: p = 0, duration: f = 300, easing: d = B, tick: _ = y, css: a } = o || Kt;
	a && (c = H(t, 1, 0, f, p, d, a));
	let h = N() + p,
		m = h + f;
	(j(() => U(t, !1, "start")),
		"inert" in t && ((l = t.inert), (t.inert = !0)),
		G((x) => {
			if (i) {
				if (x >= m) return (_(0, 1), U(t, !1, "end"), --s.r || b(s.c), !1);
				if (x >= h) {
					let w = d((x - h) / f);
					_(1 - w, w);
				}
			}
			return i;
		}));
});
/** @line 222 */
(now2) => {
	if (running) {
		if (now2 >= end_time) {
			tick2(0, 1);
			dispatch(node, false, "end");
			if (!--group.r) {
				run_all(group.c);
			}
			return false;
		}
		if (now2 >= start_time) {
			const t = easing((now2 - start_time) / duration);
			tick2(1 - t, t);
		}
	}
	return running;
};
/** @line 222 */
(x) => {
	if (i) {
		if (x >= m) return (_(0, 1), U(t, !1, "end"), --s.r || b(s.c), !1);
		if (x >= h) {
			let w = d((x - h) / f);
			_(1 - w, w);
		}
	}
	return i;
};
/** @line 254 */
({
	method(reset) {
		if (reset && "inert" in node) {
			node.inert = original_inert_value;
		}
		if (reset && config.tick) {
			config.tick(1, 0);
		}
		if (running) {
			if (animation_name) delete_rule(node, animation_name);
			running = false;
		}
	},
});
/** @line 254 */
({
	method(p) {
		(p && "inert" in t && (t.inert = l),
			p && o.tick && o.tick(1, 0),
			i && (c && V(t, c), (i = !1)));
	},
});
/** @line 276 */
(function create_bidirectional_transition(node, fn, params, intro) {
	const options = { direction: "both" };
	let config = fn(node, params, options);
	let t = intro ? 0 : 1;
	let running_program = null;
	let pending_program = null;
	let animation_name = null;
	let original_inert_value;
	function clear_animation() {
		if (animation_name) delete_rule(node, animation_name);
	}
	function init2(program, duration) {
		const d =
			/** @type {Program['d']} */
			program.b - t;
		duration *= Math.abs(d);
		return {
			a: t,
			b: program.b,
			d,
			duration,
			start: program.start,
			end: program.start + duration,
			group: program.group,
		};
	}
	function go(b) {
		const {
			delay = 0,
			duration = 300,
			easing = identity,
			tick: tick2 = noop,
			css,
		} = config || null_transition;
		const program = {
			start: now() + delay,
			b,
		};
		if (!b) {
			program.group = outros;
			outros.r += 1;
		}
		if ("inert" in node) {
			if (b) {
				if (original_inert_value !== void 0) {
					node.inert = original_inert_value;
				}
			} else {
				original_inert_value = /** @type {HTMLElement} */ node.inert;
				node.inert = true;
			}
		}
		if (running_program || pending_program) {
			pending_program = program;
		} else {
			if (css) {
				clear_animation();
				animation_name = create_rule(node, t, b, duration, delay, easing, css);
			}
			if (b) tick2(0, 1);
			running_program = init2(program, duration);
			add_render_callback(() => dispatch(node, b, "start"));
			loop((now2) => {
				if (pending_program && now2 > pending_program.start) {
					running_program = init2(pending_program, duration);
					pending_program = null;
					dispatch(node, running_program.b, "start");
					if (css) {
						clear_animation();
						animation_name = create_rule(
							node,
							t,
							running_program.b,
							running_program.duration,
							0,
							easing,
							config.css,
						);
					}
				}
				if (running_program) {
					if (now2 >= running_program.end) {
						tick2((t = running_program.b), 1 - t);
						dispatch(node, running_program.b, "end");
						if (!pending_program) {
							if (running_program.b) {
								clear_animation();
							} else {
								if (!--running_program.group.r) run_all(running_program.group.c);
							}
						}
						running_program = null;
					} else if (now2 >= running_program.start) {
						const p = now2 - running_program.start;
						t = running_program.a + running_program.d * easing(p / running_program.duration);
						tick2(t, 1 - t);
					}
				}
				return !!(running_program || pending_program);
			});
		}
	}
	return {
		run(b) {
			if (is_function(config)) {
				wait().then(() => {
					const opts = { direction: b ? "in" : "out" };
					config = config(opts);
					go(b);
				});
			} else {
				go(b);
			}
		},
		end() {
			clear_animation();
			running_program = pending_program = null;
		},
	};
});
/** @line 276 */
(function yr(t, e, n, r) {
	let i = e(t, n, { direction: "both" }),
		c = r ? 0 : 1,
		s = null,
		l = null,
		u = null,
		p;
	function f() {
		u && V(t, u);
	}
	function d(a, h) {
		let m = a.b - c;
		return (
			(h *= Math.abs(m)),
			{ a: c, b: a.b, d: m, duration: h, start: a.start, end: a.start + h, group: a.group }
		);
	}
	function _(a) {
		let { delay: h = 0, duration: m = 300, easing: x = B, tick: w = y, css: v } = i || Kt,
			C = { start: N() + h, b: a };
		(a || ((C.group = M), (M.r += 1)),
			"inert" in t && (a ? p !== void 0 && (t.inert = p) : ((p = t.inert), (t.inert = !0))),
			s || l
				? (l = C)
				: (v && (f(), (u = H(t, c, a, m, h, x, v))),
					a && w(0, 1),
					(s = d(C, m)),
					j(() => U(t, a, "start")),
					G((I) => {
						if (
							(l &&
								I > l.start &&
								((s = d(l, m)),
								(l = null),
								U(t, s.b, "start"),
								v && (f(), (u = H(t, c, s.b, s.duration, 0, x, i.css)))),
							s)
						) {
							if (I >= s.end)
								(w((c = s.b), 1 - c),
									U(t, s.b, "end"),
									l || (s.b ? f() : --s.group.r || b(s.group.c)),
									(s = null));
							else if (I >= s.start) {
								let et = I - s.start;
								((c = s.a + s.d * x(et / s.duration)), w(c, 1 - c));
							}
						}
						return !!(s || l);
					})));
	}
	return {
		run(a) {
			D(i)
				? Ut().then(() => {
						((i = i({ direction: a ? "in" : "out" })), _(a));
					})
				: _(a);
		},
		end() {
			(f(), (s = l = null));
		},
	};
});
/** @line 276 */
(function e4(t, e, n, r) {
	let i,
		l = e(t, n, { direction: "both" }),
		s = +!r,
		u = null,
		c = null,
		a = null;
	function h() {
		a && ey(t, a);
	}
	function _(t, e) {
		let n = t.b - s;
		return (
			(e *= Math.abs(n)),
			{ a: s, b: t.b, d: n, duration: e, start: t.start, end: t.start + e, group: t.group }
		);
	}
	function p(e) {
		let { delay: n = 0, duration: r = 300, easing: p = d, tick: $ = f, css: m } = l || e8,
			g = { start: U() + n, b: e };
		(e || ((g.group = o), (o.r += 1)),
			"inert" in t && (e ? void 0 !== i && (t.inert = i) : ((i = t.inert), (t.inert = !0))),
			u || c
				? (c = g)
				: (m && (h(), (a = ev(t, s, e, r, n, p, m))),
					e && $(0, 1),
					(u = _(g, r)),
					eJ(() => eZ(t, e, "start")),
					tt((e) => {
						if (
							(c &&
								e > c.start &&
								((u = _(c, r)),
								(c = null),
								eZ(t, u.b, "start"),
								m && (h(), (a = ev(t, s, u.b, u.duration, 0, p, l.css)))),
							u)
						) {
							if (e >= u.end)
								($((s = u.b), 1 - s),
									eZ(t, u.b, "end"),
									!c && (u.b ? h() : --u.group.r || b(u.group.c)),
									(u = null));
							else if (e >= u.start) {
								let t = e - u.start;
								$((s = u.a + u.d * p(t / u.duration)), 1 - s);
							}
						}
						return !!(u || c);
					})));
	}
	return {
		run(t) {
			g(l)
				? eX().then(() => {
						((l = l({ direction: t ? "in" : "out" })), p(t));
					})
				: p(t);
		},
		end() {
			(h(), (u = c = null));
		},
	};
});
/** @line 306 */
(function init2(program, duration) {
	const d =
		/** @type {Program['d']} */
		program.b - t;
	duration *= Math.abs(d);
	return {
		a: t,
		b: program.b,
		d,
		duration,
		start: program.start,
		end: program.start + duration,
		group: program.group,
	};
});
/** @line 306 */
(function d(a, h) {
	let m = a.b - c;
	return (
		(h *= Math.abs(m)),
		{ a: c, b: a.b, d: m, duration: h, start: a.start, end: a.start + h, group: a.group }
	);
});
/** @line 324 */
(function go(b) {
	const {
		delay = 0,
		duration = 300,
		easing = identity,
		tick: tick2 = noop,
		css,
	} = config || null_transition;
	const program = {
		start: now() + delay,
		b,
	};
	if (!b) {
		program.group = outros;
		outros.r += 1;
	}
	if ("inert" in node) {
		if (b) {
			if (original_inert_value !== void 0) {
				node.inert = original_inert_value;
			}
		} else {
			original_inert_value = /** @type {HTMLElement} */ node.inert;
			node.inert = true;
		}
	}
	if (running_program || pending_program) {
		pending_program = program;
	} else {
		if (css) {
			clear_animation();
			animation_name = create_rule(node, t, b, duration, delay, easing, css);
		}
		if (b) tick2(0, 1);
		running_program = init2(program, duration);
		add_render_callback(() => dispatch(node, b, "start"));
		loop((now2) => {
			if (pending_program && now2 > pending_program.start) {
				running_program = init2(pending_program, duration);
				pending_program = null;
				dispatch(node, running_program.b, "start");
				if (css) {
					clear_animation();
					animation_name = create_rule(
						node,
						t,
						running_program.b,
						running_program.duration,
						0,
						easing,
						config.css,
					);
				}
			}
			if (running_program) {
				if (now2 >= running_program.end) {
					tick2((t = running_program.b), 1 - t);
					dispatch(node, running_program.b, "end");
					if (!pending_program) {
						if (running_program.b) {
							clear_animation();
						} else {
							if (!--running_program.group.r) run_all(running_program.group.c);
						}
					}
					running_program = null;
				} else if (now2 >= running_program.start) {
					const p = now2 - running_program.start;
					t = running_program.a + running_program.d * easing(p / running_program.duration);
					tick2(t, 1 - t);
				}
			}
			return !!(running_program || pending_program);
		});
	}
});
/** @line 324 */
(function _(a) {
	let { delay: h = 0, duration: m = 300, easing: x = B, tick: w = y, css: v } = i || Kt,
		C = { start: N() + h, b: a };
	(a || ((C.group = M), (M.r += 1)),
		"inert" in t && (a ? p !== void 0 && (t.inert = p) : ((p = t.inert), (t.inert = !0))),
		s || l
			? (l = C)
			: (v && (f(), (u = H(t, c, a, m, h, x, v))),
				a && w(0, 1),
				(s = d(C, m)),
				j(() => U(t, a, "start")),
				G((I) => {
					if (
						(l &&
							I > l.start &&
							((s = d(l, m)),
							(l = null),
							U(t, s.b, "start"),
							v && (f(), (u = H(t, c, s.b, s.duration, 0, x, i.css)))),
						s)
					) {
						if (I >= s.end)
							(w((c = s.b), 1 - c),
								U(t, s.b, "end"),
								l || (s.b ? f() : --s.group.r || b(s.group.c)),
								(s = null));
						else if (I >= s.start) {
							let et = I - s.start;
							((c = s.a + s.d * x(et / s.duration)), w(c, 1 - c));
						}
					}
					return !!(s || l);
				})));
});
/** @line 324 */
(function p(e) {
	let { delay: n = 0, duration: r = 300, easing: p = d, tick: $ = f, css: m } = l || e8,
		g = { start: U() + n, b: e };
	(e || ((g.group = o), (o.r += 1)),
		"inert" in t && (e ? void 0 !== i && (t.inert = i) : ((i = t.inert), (t.inert = !0))),
		u || c
			? (c = g)
			: (m && (h(), (a = ev(t, s, e, r, n, p, m))),
				e && $(0, 1),
				(u = _(g, r)),
				eJ(() => eZ(t, e, "start")),
				tt((e) => {
					if (
						(c &&
							e > c.start &&
							((u = _(c, r)),
							(c = null),
							eZ(t, u.b, "start"),
							m && (h(), (a = ev(t, s, u.b, u.duration, 0, p, l.css)))),
						u)
					) {
						if (e >= u.end)
							($((s = u.b), 1 - s),
								eZ(t, u.b, "end"),
								!c && (u.b ? h() : --u.group.r || b(u.group.c)),
								(u = null));
						else if (e >= u.start) {
							let t = e - u.start;
							$((s = u.a + u.d * p(t / u.duration)), 1 - s);
						}
					}
					return !!(u || c);
				})));
});
/** @line 370 */
(now2) => {
	if (pending_program && now2 > pending_program.start) {
		running_program = init2(pending_program, duration);
		pending_program = null;
		dispatch(node, running_program.b, "start");
		if (css) {
			clear_animation();
			animation_name = create_rule(
				node,
				t,
				running_program.b,
				running_program.duration,
				0,
				easing,
				config.css,
			);
		}
	}
	if (running_program) {
		if (now2 >= running_program.end) {
			tick2((t = running_program.b), 1 - t);
			dispatch(node, running_program.b, "end");
			if (!pending_program) {
				if (running_program.b) {
					clear_animation();
				} else {
					if (!--running_program.group.r) run_all(running_program.group.c);
				}
			}
			running_program = null;
		} else if (now2 >= running_program.start) {
			const p = now2 - running_program.start;
			t = running_program.a + running_program.d * easing(p / running_program.duration);
			tick2(t, 1 - t);
		}
	}
	return !!(running_program || pending_program);
};
/** @line 370 */
(I) => {
	if (
		(l &&
			I > l.start &&
			((s = d(l, m)),
			(l = null),
			U(t, s.b, "start"),
			v && (f(), (u = H(t, c, s.b, s.duration, 0, x, i.css)))),
		s)
	) {
		if (I >= s.end)
			(w((c = s.b), 1 - c),
				U(t, s.b, "end"),
				l || (s.b ? f() : --s.group.r || b(s.group.c)),
				(s = null));
		else if (I >= s.start) {
			let et = I - s.start;
			((c = s.a + s.d * x(et / s.duration)), w(c, 1 - c));
		}
	}
	return !!(s || l);
};
/** @line 370 */
(e) => {
	if (
		(c &&
			e > c.start &&
			((u = _(c, r)),
			(c = null),
			eZ(t, u.b, "start"),
			m && (h(), (a = ev(t, s, u.b, u.duration, 0, p, l.css)))),
		u)
	) {
		if (e >= u.end)
			($((s = u.b), 1 - s),
				eZ(t, u.b, "end"),
				!c && (u.b ? h() : --u.group.r || b(u.group.c)),
				(u = null));
		else if (e >= u.start) {
			let t = e - u.start;
			$((s = u.a + u.d * p(t / u.duration)), 1 - s);
		}
	}
	return !!(u || c);
};
/** @line 414 */
({
	method(b) {
		if (is_function(config)) {
			wait().then(() => {
				const opts = { direction: b ? "in" : "out" };
				config = config(opts);
				go(b);
			});
		} else {
			go(b);
		}
	},
});
/** @line 414 */
({
	method(a) {
		D(i)
			? Ut().then(() => {
					((i = i({ direction: a ? "in" : "out" })), _(a));
				})
			: _(a);
	},
});
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/runtime/internal/utils.js
 * @license MIT
 */
/** @line 65 */
(function safe_not_equal(a, b) {
	return a != a ? b == b : a !== b || (a && typeof a === "object") || typeof a === "function";
});
/** @line 65 */
(function Le(t, e) {
	return t != t ? e == e : t !== e || (t && typeof t == "object") || typeof t == "function";
});
/** @line 65 */
(function v(t, e) {
	return t != t ? e == e : t !== e || (t && "object" == typeof t) || "function" == typeof t;
});
/** @line 76 */
(function src_url_equal(element_src, url) {
	if (element_src === url) return true;
	if (!src_url_equal_anchor) {
		src_url_equal_anchor = document.createElement("a");
	}
	src_url_equal_anchor.href = url;
	return element_src === src_url_equal_anchor.href;
});
/** @line 76 */
(function At(t, e) {
	return t === e ? !0 : (at || (at = document.createElement("a")), (at.href = e), t === at.href);
});
/** @line 96 */
(function srcset_url_equal(element_srcset, srcset) {
	const element_urls = split_srcset(element_srcset.srcset);
	const urls = split_srcset(srcset || "");
	return (
		urls.length === element_urls.length &&
		urls.every(
			([url, width], i) =>
				width === element_urls[i][1] && // We need to test both ways because Vite will create an a full URL with
				// `new URL(asset, import.meta.url).href` for the client when `base: './'`, and the
				// relative URLs inside srcset are not automatically resolved to absolute URLs by
				// browsers (in contrast to img.src). This means both SSR and DOM code could
				// contain relative or absolute URLs.
				(src_url_equal(element_urls[i][0], url) || src_url_equal(url, element_urls[i][0])),
		)
	);
});
/** @line 96 */
(function Pe(t, e) {
	let n = re(t.srcset),
		r = re(e || "");
	return (
		r.length === n.length &&
		r.every(([o, i], c) => i === n[c][1] && (At(n[c][0], o) || At(o, n[c][0])))
	);
});
/** @line 132 */
(function subscribe(store, ...callbacks) {
	if (store == null) {
		for (const callback of callbacks) {
			callback(void 0);
		}
		return noop;
	}
	const unsub = store.subscribe(...callbacks);
	return unsub.unsubscribe ? () => unsub.unsubscribe() : unsub;
});
/** @line 132 */
(function Dt(t, ...e) {
	if (t == null) {
		for (let r of e) r(void 0);
		return y;
	}
	let n = t.subscribe(...e);
	return n.unsubscribe ? () => n.unsubscribe() : n;
});
/** @line 132 */
(function S(t, ...e) {
	if (null == t) {
		for (let t of e) t(void 0);
		return f;
	}
	let n = t.subscribe(...e);
	return n.unsubscribe ? () => n.unsubscribe() : n;
});
/** @line 173 */
(function get_slot_changes(definition, $$scope, dirty, fn) {
	if (definition[2] && fn) {
		const lets = definition[2](fn(dirty));
		if ($$scope.dirty === void 0) {
			return lets;
		}
		if (typeof lets === "object") {
			const merged = [];
			const len = Math.max($$scope.dirty.length, lets.length);
			for (let i = 0; i < len; i += 1) {
				merged[i] = $$scope.dirty[i] | lets[i];
			}
			return merged;
		}
		return $$scope.dirty | lets;
	}
	return $$scope.dirty;
});
/** @line 173 */
(function se(t, e, n, r) {
	if (t[2] && r) {
		let o = t[2](r(n));
		if (e.dirty === void 0) return o;
		if (typeof o == "object") {
			let i = [],
				c = Math.max(e.dirty.length, o.length);
			for (let s = 0; s < c; s += 1) i[s] = e.dirty[s] | o[s];
			return i;
		}
		return e.dirty | o;
	}
	return e.dirty;
});
/** @line 173 */
(function D(t, e, n, r) {
	if (t[2] && r) {
		let o = t[2](r(n));
		if (void 0 === e.dirty) return o;
		if ("object" == typeof o) {
			let t = [],
				n = Math.max(e.dirty.length, o.length);
			for (let r = 0; r < n; r += 1) t[r] = e.dirty[r] | o[r];
			return t;
		}
		return e.dirty | o;
	}
	return e.dirty;
});
/** @line 222 */
(function get_all_dirty_from_scope($$scope) {
	if ($$scope.ctx.length > 32) {
		const dirty = [];
		const length = $$scope.ctx.length / 32;
		for (let i = 0; i < length; i++) {
			dirty[i] = -1;
		}
		return dirty;
	}
	return -1;
});
/** @line 222 */
(function We(t) {
	if (t.ctx.length > 32) {
		let e = [],
			n = t.ctx.length / 32;
		for (let r = 0; r < n; r++) e[r] = -1;
		return e;
	}
	return -1;
});
/** @line 235 */
(function exclude_internal_props(props) {
	const result = {};
	for (const k in props) if (k[0] !== "$") result[k] = props[k];
	return result;
});
/** @line 235 */
(function He(t) {
	let e = {};
	for (let n in t) n[0] !== "$" && (e[n] = t[n]);
	return e;
});
/** @line 235 */
(function P(t) {
	let e = {};
	for (let n in t) "$" !== n[0] && (e[n] = t[n]);
	return e;
});
/** @line 242 */
(function compute_rest_props(props, keys) {
	const rest = {};
	keys = new Set(keys);
	for (const k in props) if (!keys.has(k) && k[0] !== "$") rest[k] = props[k];
	return rest;
});
/** @line 242 */
(function Ve(t, e) {
	let n = {};
	e = new Set(e);
	for (let r in t) !e.has(r) && r[0] !== "$" && (n[r] = t[r]);
	return n;
});
/** @line 242 */
(function L(t, e) {
	let n = {};
	for (let r in ((e = new Set(e)), t)) e.has(r) || "$" === r[0] || (n[r] = t[r]);
	return n;
});
/** @line 259 */
(function once(fn) {
	let ran = false;
	return function (...args) {
		if (ran) return;
		ran = true;
		fn.call(this, ...args);
	};
});
/** @line 259 */
(function Je(t) {
	let e = !1;
	return function (...n) {
		e || ((e = !0), t.call(this, ...n));
	};
});
/** @line 286 */
(function split_css_unit(value) {
	const split = typeof value === "string" && value.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);
	return split
		? [parseFloat(split[1]), split[2] || "px"]
		: [
				/** @type {number} */
				value,
				"px",
			];
});
/** @line 286 */
(function Qe(t) {
	let e = typeof t == "string" && t.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);
	return e ? [parseFloat(e[1]), e[2] || "px"] : [t, "px"];
});
/** @line 286 */
(function W(t) {
	let e = "string" == typeof t && t.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);
	return e ? [parseFloat(e[1]), e[2] || "px"] : [t, "px"];
});
/**
 * @package svelte
 * @version 4.2.19
 * @source https://unpkg.com/svelte@4.2.19/src/shared/utils/escape.js
 * @license MIT
 */
/** @line 10 */
(function escape(value, is_attr = false) {
	const str = String(value);
	const pattern = is_attr ? ATTR_REGEX : CONTENT_REGEX;
	pattern.lastIndex = 0;
	let escaped2 = "";
	let last = 0;
	while (pattern.test(str)) {
		const i = pattern.lastIndex - 1;
		const ch = str[i];
		escaped2 += str.substring(last, i) + (ch === "&" ? "&amp;" : ch === '"' ? "&quot;" : "&lt;");
		last = i + 1;
	}
	return escaped2 + str.substring(last);
});
/** @line 10 */
(function vt(t, e = !1) {
	let n = String(t),
		r = e ? Ar : Mr;
	r.lastIndex = 0;
	let o = "",
		i = 0;
	for (; r.test(n);) {
		let c = r.lastIndex - 1,
			s = n[c];
		((o += n.substring(i, c) + (s === "&" ? "&amp;" : s === '"' ? "&quot;" : "&lt;")), (i = c + 1));
	}
	return o + n.substring(i);
});
/** @line 10 */
(function nh(t, e = !1) {
	let n = String(t),
		r = e ? nf : nd;
	r.lastIndex = 0;
	let o = "",
		i = 0;
	for (; r.test(n);) {
		let t = r.lastIndex - 1,
			e = n[t];
		((o += n.substring(i, t) + ("&" === e ? "&amp;" : '"' === e ? "&quot;" : "&lt;")), (i = t + 1));
	}
	return o + n.substring(i);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/escaping.js
 * @license MIT
 */
/** @line 9 */
(function escape_html(value, is_attr) {
	const str = String(value ?? "");
	const pattern = is_attr ? ATTR_REGEX : CONTENT_REGEX;
	pattern.lastIndex = 0;
	let escaped = "";
	let last = 0;
	while (pattern.test(str)) {
		const i = pattern.lastIndex - 1;
		const ch = str[i];
		escaped += str.substring(last, i) + (ch === "&" ? "&amp;" : ch === '"' ? "&quot;" : "&lt;");
		last = i + 1;
	}
	return escaped + str.substring(last);
});
/** @line 9 */
(function Ju(e, t) {
	let r = String(e ?? ""),
		n = t ? Gd : Wd;
	n.lastIndex = 0;
	let o = "",
		i = 0;
	for (; n.test(r);) {
		let s = n.lastIndex - 1,
			a = r[s];
		((o += r.substring(i, s) + (a === "&" ? "&amp;" : a === '"' ? "&quot;" : "&lt;")), (i = s + 1));
	}
	return o + r.substring(i);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/index-client.js
 * @license MIT
 */
/** @line 16 */
(function (rune) {
	if (!(rune in globalThis)) {
		let value;
		Object.defineProperty(globalThis, rune, {
			configurable: true,
			// eslint-disable-next-line getter-return
			get: () => {
				if (value !== void 0) {
					return value;
				}
				rune_outside_svelte({ rune });
			},
			set: (v) => {
				value = v;
			},
		});
	}
});
/** @line 16 */
(function (t) {
	if (!(t in globalThis)) {
		let r;
		Object.defineProperty(globalThis, t, {
			configurable: !0,
			get: () => {
				if (r !== void 0) return r;
				ui({ rune: t });
			},
			set: (n) => {
				r = n;
			},
		});
	}
});
/** @line 91 */
(function onMount(fn) {
	if (component_context === null) {
		lifecycle_outside_component({ name: "onMount" });
	}
	if (legacy_mode_flag && component_context.l !== null) {
		init_update_callbacks(component_context).m.push(fn);
	} else {
		user_effect(() => {
			const cleanup = untrack(fn);
			if (typeof cleanup === "function")
				return (
					/** @type {() => void} */
					cleanup
				);
		});
	}
});
/** @line 91 */
(function ks(e) {
	(w === null && it({ name: "onMount" }),
		pt && w.l !== null
			? Mo(w).m.push(e)
			: $r(() => {
					let t = P(e);
					if (typeof t == "function") return t;
				}));
});
/** @line 91 */
(function r$(e) {
	(null === I && O({ name: "onMount" }),
		to(() => {
			let t = ri(e);
			if ("function" == typeof t) return t;
		}));
});
/** @line 157 */
(function createEventDispatcher() {
	const active_component_context = component_context;
	if (active_component_context === null) {
		lifecycle_outside_component({ name: "createEventDispatcher" });
	}
	return (type, detail, options) => {
		const events =
			/** @type {Record<string, Function | Function[]>} */
			active_component_context.s.$$events?.[
				/** @type {string} */
				type
			];
		if (events) {
			const callbacks = is_array(events) ? events.slice() : [events];
			const event2 = create_custom_event(
				/** @type {string} */
				type,
				detail,
				options,
			);
			for (const fn of callbacks) {
				fn.call(active_component_context.x, event2);
			}
			return !event2.defaultPrevented;
		}
		return true;
	};
});
/** @line 157 */
(function $f() {
	let e = w;
	return (
		e === null && it({ name: "createEventDispatcher" }),
		(t, r, n) => {
			let o = e.s.$$events?.[t];
			if (o) {
				let i = Fe(o) ? o.slice() : [o],
					s = Ef(t, r, n);
				for (let a of i) a.call(e.x, s);
				return !s.defaultPrevented;
			}
			return !0;
		}
	);
});
/** @line 157 */
(function rT() {
	let e = I;
	return (
		null === e && O({ name: "createEventDispatcher" }),
		(t, r, n) => {
			let l = e.s.$$events?.[t];
			if (l) {
				let i = o(l) ? l.slice() : [l],
					s = (function (e, t, { bubbles: r = !1, cancelable: n = !1 } = {}) {
						return new CustomEvent(e, { detail: t, bubbles: r, cancelable: n });
					})(t, r, n);
				for (let t of i) t.call(e.x, s);
				return !s.defaultPrevented;
			}
			return !0;
		}
	);
});
/** @line 167 */
(type, detail, options) => {
	const events =
		/** @type {Record<string, Function | Function[]>} */
		active_component_context.s.$$events?.[
			/** @type {string} */
			type
		];
	if (events) {
		const callbacks = is_array(events) ? events.slice() : [events];
		const event2 = create_custom_event(
			/** @type {string} */
			type,
			detail,
			options,
		);
		for (const fn of callbacks) {
			fn.call(active_component_context.x, event2);
		}
		return !event2.defaultPrevented;
	}
	return true;
};
/** @line 167 */
(t, r, n) => {
	let o = e.s.$$events?.[t];
	if (o) {
		let i = Fe(o) ? o.slice() : [o],
			s = Ef(t, r, n);
		for (let a of i) a.call(e.x, s);
		return !s.defaultPrevented;
	}
	return !0;
};
/** @line 167 */
(t, r, n) => {
	let l = e.s.$$events?.[t];
	if (l) {
		let i = o(l) ? l.slice() : [l],
			s = (function (e, t, { bubbles: r = !1, cancelable: n = !1 } = {}) {
				return new CustomEvent(e, { detail: t, bubbles: r, cancelable: n });
			})(t, r, n);
		for (let t of i) t.call(e.x, s);
		return !s.defaultPrevented;
	}
	return !0;
};
/** @line 200 */
(function beforeUpdate(fn) {
	if (component_context === null) {
		lifecycle_outside_component({ name: "beforeUpdate" });
	}
	if (component_context.l === null) {
		lifecycle_legacy_only({ name: "beforeUpdate" });
	}
	init_update_callbacks(component_context).b.push(fn);
});
/** @line 200 */
(function Tf(e) {
	(w === null && it({ name: "beforeUpdate" }),
		w.l === null && Ln({ name: "beforeUpdate" }),
		Mo(w).b.push(e));
});
/** @line 200 */
(function rA(e) {
	(null === I && O({ name: "beforeUpdate" }),
		null === I.l && D({ name: "beforeUpdate" }),
		rP(I).b.push(e));
});
/** @line 223 */
(function afterUpdate(fn) {
	if (component_context === null) {
		lifecycle_outside_component({ name: "afterUpdate" });
	}
	if (component_context.l === null) {
		lifecycle_legacy_only({ name: "afterUpdate" });
	}
	init_update_callbacks(component_context).a.push(fn);
});
/** @line 223 */
(function Sf(e) {
	(w === null && it({ name: "afterUpdate" }),
		w.l === null && Ln({ name: "afterUpdate" }),
		Mo(w).a.push(e));
});
/** @line 223 */
(function rq(e) {
	(null === I && O({ name: "afterUpdate" }),
		null === I.l && D({ name: "afterUpdate" }),
		rP(I).a.push(e));
});
/** @line 245 */
(function onAnimationFrame(fn) {
	user_effect(() => {
		if (typeof requestAnimationFrame !== "function" || typeof cancelAnimationFrame !== "function") {
			return;
		}
		let frame = requestAnimationFrame(function next2(t) {
			frame = requestAnimationFrame(next2);
			fn(t);
		});
		return () => {
			cancelAnimationFrame(frame);
		};
	});
});
/** @line 245 */
(function kf(e) {
	$r(() => {
		if (typeof requestAnimationFrame != "function" || typeof cancelAnimationFrame != "function")
			return;
		let t = requestAnimationFrame(function r(n) {
			((t = requestAnimationFrame(r)), e(n));
		});
		return () => {
			cancelAnimationFrame(t);
		};
	});
});
/** @line 245 */
(function rC(e) {
	to(() => {
		if ("function" != typeof requestAnimationFrame || "function" != typeof cancelAnimationFrame)
			return;
		let t = requestAnimationFrame(function r(n) {
			((t = requestAnimationFrame(r)), e(n));
		});
		return () => {
			cancelAnimationFrame(t);
		};
	});
});
/** @line 246 */
() => {
	if (typeof requestAnimationFrame !== "function" || typeof cancelAnimationFrame !== "function") {
		return;
	}
	let frame = requestAnimationFrame(function next2(t) {
		frame = requestAnimationFrame(next2);
		fn(t);
	});
	return () => {
		cancelAnimationFrame(frame);
	};
};
/** @line 246 */
() => {
	if (typeof requestAnimationFrame != "function" || typeof cancelAnimationFrame != "function")
		return;
	let t = requestAnimationFrame(function r(n) {
		((t = requestAnimationFrame(r)), e(n));
	});
	return () => {
		cancelAnimationFrame(t);
	};
};
/** @line 246 */
() => {
	if ("function" != typeof requestAnimationFrame || "function" != typeof cancelAnimationFrame)
		return;
	let t = requestAnimationFrame(function r(n) {
		((t = requestAnimationFrame(r)), e(n));
	});
	return () => {
		cancelAnimationFrame(t);
	};
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/context.js
 * @license MIT
 */
/** @line 122 */
(function setContext(key2, context) {
	const context_map = get_or_init_context_map(component_context, "setContext");
	if (async_mode_flag) {
		var flags2 =
			/** @type {Effect} */
			active_effect.f;
		var valid =
			!active_reaction &&
			(flags2 & BRANCH_EFFECT) !== 0 && // pop() runs synchronously, so this indicates we're setting context after an await
			!(/** @type {ComponentContext} */ component_context.i);
		if (!valid) {
			set_context_after_init();
		}
	}
	context_map.set(key2, context);
	return context;
});
/** @line 122 */
(function Yn(e, t) {
	let r = cr(w, "setContext");
	if (d) {
		var n = v.f,
			o = !x && (n & 32) !== 0 && !w.i;
		o || Xo();
	}
	return (r.set(e, t), t);
});
/** @line 173 */
(function push(props, runes = false, fn) {
	component_context = {
		p: component_context,
		i: false,
		c: null,
		e: null,
		s: props,
		x: null,
		r:
			/** @type {Effect} */
			active_effect,
		l: legacy_mode_flag && !runes ? { s: null, u: null, $: [] } : null,
	};
	if (dev_fallback_default) {
		component_context.function = fn;
		dev_current_component_function = fn;
	}
});
/** @line 173 */
(function qn(e, t = !1, r) {
	((w = {
		p: w,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: v,
		l: pt && !t ? { s: null, u: null, $: [] } : null,
	}),
		f && ((w.function = r), (Pe = r)));
});
/** @line 197 */
(function pop(component2) {
	var context =
		/** @type {ComponentContext} */
		component_context;
	var effects = context.e;
	if (effects !== null) {
		context.e = null;
		for (var fn of effects) {
			create_user_effect(fn);
		}
	}
	if (component2 !== void 0) {
		context.x = component2;
	}
	context.i = true;
	component_context = context.p;
	if (dev_fallback_default) {
		dev_current_component_function = component_context?.function ?? null;
	}
	return mark_as_component(component2);
});
/** @line 197 */
(function Bn(e) {
	var t = w,
		r = t.e;
	if (r !== null) {
		t.e = null;
		for (var n of r) Vn(n);
	}
	return (e !== void 0 && (t.x = e), (t.i = !0), (w = t.p), f && (Pe = w?.function ?? null), Ur(e));
});
/** @line 38 */
(function add_svelte_meta(callback, type, component2, line, column, additional) {
	const parent = dev_stack;
	dev_stack = {
		type,
		file: component2[FILENAME],
		line,
		column,
		parent,
		...additional,
	};
	try {
		return callback();
	} finally {
		dev_stack = parent;
	}
});
/** @line 173 */
(function ez(e, t = !1, n) {
	((eP = { p: eP, i: !1, c: null, e: null, s: e, x: null, r: rV, l: null }),
		p && ((eP.function = n), (eq = n)));
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/custom-renderer/containers.js
 * @license MIT
 */
/** @line 37 */
(function add_crossing(container, crossing) {
	var crossings = containers.get(container);
	if (crossings === void 0) {
		containers.set(container, [crossing]);
		return;
	}
	crossings.push(crossing);
	if (crossings.length === 2 && shared_containers++ === 0) {
		set_before_effects(sync_shared_containers);
	}
	if (!queued) {
		queued = true;
		queue_micro_task(() => {
			queued = false;
			sync_shared_containers();
		});
	}
});
/** @line 37 */
(function ku(e, t) {
	var r = co.get(e);
	if (r === void 0) {
		co.set(e, [t]);
		return;
	}
	(r.push(t),
		r.length === 2 && Zs++ === 0 && Ts(Su),
		Xs ||
			((Xs = !0),
			oe(() => {
				((Xs = !1), Su());
			})));
});
/** @line 69 */
(function remove_crossing(container, crossing) {
	var crossings =
		/** @type {Crossing[]} */
		containers.get(container);
	crossings.splice(crossings.indexOf(crossing), 1);
	if (crossings.length === 1 && --shared_containers === 0) {
		set_before_effects(null);
	}
	if (crossings.length === 0) containers.delete(container);
});
/** @line 69 */
(function Au(e, t) {
	var r = co.get(e);
	(r.splice(r.indexOf(t), 1),
		r.length === 1 && --Zs === 0 && Ts(null),
		r.length === 0 && co.delete(e));
});
/** @line 83 */
(function sync_shared_containers() {
	do {
		var moved = false;
		for (var crossings of containers.values()) {
			if (crossings.length > 1 && sync(crossings)) moved = true;
		}
	} while (moved && shared_containers > 1);
});
/** @line 83 */
(function Su() {
	do {
		var e = !1;
		for (var t of co.values()) t.length > 1 && Bd(t) && (e = !0);
	} while (e && Zs > 1);
});
/** @line 101 */
(function sync(crossings) {
	var host = crossings[0].host;
	for (var crossing of crossings) {
		if (crossing.host !== host) return false;
	}
	var previous_renderer = push_renderer(host);
	try {
		var paths = /* @__PURE__ */ new Map();
		var trees = /* @__PURE__ */ new Map();
		for (crossing of crossings) {
			var nodes = path(crossing.host_node);
			var tree = trees.get(nodes[0]);
			if (tree === void 0) trees.set(nodes[0], (tree = []));
			tree.push(crossing);
			paths.set(crossing, nodes);
		}
		for (tree of trees.values()) {
			tree.sort((a, b) =>
				compare(
					/** @type {TemplateNode[]} */
					paths.get(a),
					/** @type {TemplateNode[]} */
					paths.get(b),
				),
			);
		}
		var order = crossings.map((crossing2) => {
			var root =
				/** @type {TemplateNode[]} */
				paths.get(crossing2)[0];
			return (
				/** @type {Crossing} */
				/** @type {Crossing[]} */
				trees.get(root).shift()
			);
		});
		if (order.every((crossing2, index2) => crossing2 === crossings[index2])) return false;
	} finally {
		pop_renderer(previous_renderer);
	}
	previous_renderer = push_renderer(order[0].guest);
	try {
		for (var k = order.length - 2; k >= 0; k--) {
			var next2 = order[k + 1].start;
			if (get_next_sibling(order[k].end) === next2) continue;
			var node =
				/** @type {TemplateNode | null} */
				order[k].start;
			while (node !== null) {
				var sibling2 = node === order[k].end ? null : get_next_sibling(node);
				insert_before(next2, node);
				node = sibling2;
			}
		}
	} finally {
		pop_renderer(previous_renderer);
	}
	crossings.splice(0, crossings.length, ...order);
	return true;
});
/** @line 101 */
(function Bd(e) {
	var t = e[0].host;
	for (var r of e) if (r.host !== t) return !1;
	var n = pe(t);
	try {
		var o = new Map(),
			i = new Map();
		for (r of e) {
			var s = Vd(r.host_node),
				a = i.get(s[0]);
			(a === void 0 && i.set(s[0], (a = [])), a.push(r), o.set(r, s));
		}
		for (a of i.values()) a.sort((d, p) => Ud(o.get(d), o.get(p)));
		var f = e.map((d) => {
			var p = o.get(d)[0];
			return i.get(p).shift();
		});
		if (f.every((d, p) => d === e[p])) return !1;
	} finally {
		ve(n);
	}
	n = pe(f[0].guest);
	try {
		for (var l = f.length - 2; l >= 0; l--) {
			var c = f[l + 1].start;
			if (X(f[l].end) !== c)
				for (var u = f[l].start; u !== null;) {
					var m = u === f[l].end ? null : X(u);
					(Ee(c, u), (u = m));
				}
		}
	} finally {
		ve(n);
	}
	return (e.splice(0, e.length, ...f), !0);
});
/** @line 183 */
(function path(node) {
	var nodes = [];
	for (
		var n =
			/** @type {TemplateNode | null} */
			node;
		n !== null;
		n = get_parent_node(n)
	) {
		nodes.push(n);
		if (node_type(n) === DOCUMENT_FRAGMENT_NODE) break;
	}
	return nodes.reverse();
});
/** @line 183 */
(function Vd(e) {
	for (var t = [], r = e; r !== null && (t.push(r), Z(r) !== Fr); r = Vt(r));
	return t.reverse();
});
/** @line 200 */
(function compare(a, b) {
	var i = 0;
	while (i < a.length && i < b.length && a[i] === b[i]) i++;
	if (i === a.length || i === b.length) return 0;
	for (var node = get_next_sibling(a[i]); node !== null; node = get_next_sibling(node)) {
		if (node === b[i]) return -1;
	}
	return 1;
});
/** @line 200 */
(function Ud(e, t) {
	for (var r = 0; r < e.length && r < t.length && e[r] === t[r];) r++;
	if (r === e.length || r === t.length) return 0;
	for (var n = X(e[r]); n !== null; n = X(n)) if (n === t[r]) return -1;
	return 1;
});
/** @line 200 */
(function (e, t) {
	for (var n = 0; n < e.length && n < t.length && e[n] === t[n];) n++;
	if (n === e.length || n === t.length) return 0;
	for (var r = nw(e[n]); null !== r; r = nw(r)) if (r === t[n]) return -1;
	return 1;
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/custom-renderer/cross.js
 * @license MIT
 */
/** @line 41 */
(function cross(renderer, anchor, render) {
	var host = current_renderer;
	var parent = get_parent_node(anchor);
	var connection;
	if (renderer?.embed) {
		connection = renderer.embed({ host, parent, anchor });
	} else if (host?.host) {
		connection = host.host({ guest: renderer, parent, anchor });
	} else {
		renderer_cannot_cross({
			guest: renderer === null ? "the DOM" : "a custom renderer",
			host:
				host === null
					? "the DOM"
					: render !== null
						? "a different custom renderer"
						: "a custom renderer",
		});
	}
	var host_node =
		/** @type {TemplateNode} */
		connection.node ?? create_anchor();
	insert_before(anchor, host_node);
	assign_nodes(host_node, host_node);
	var start = null;
	var end = null;
	var stop_listening = null;
	var result;
	var previous_renderer = push_renderer(renderer);
	try {
		var first = create_anchor();
		var last = create_anchor();
		var container =
			/** @type {Node} */
			connection.container;
		append_child(container, first);
		append_child(container, last);
		start = first;
		end = last;
		var crossing = { host, guest: renderer, host_node, start, end };
		add_crossing(container, crossing);
		if (renderer === null) {
			stop_listening = listen_to_delegated_events(container);
		}
		branch(() => {
			result = render(last);
		});
	} finally {
		pop_renderer(previous_renderer);
		teardown(() => {
			if (crossing !== void 0) remove_crossing(container, crossing);
			var previous_renderer2 = push_renderer(renderer);
			try {
				var node = start;
				while (node !== null) {
					var next2 = node === end ? null : get_next_sibling(node);
					remove_node(
						/** @type {ChildNode} */
						node,
					);
					node = next2;
				}
			} finally {
				pop_renderer(previous_renderer2);
			}
			stop_listening?.();
			connection.destroy?.();
		});
	}
	return result;
});
/** @line 41 */
(function Yi(e, t, r) {
	var n = h,
		o = Vt(t),
		i;
	e?.embed
		? (i = e.embed({ host: n, parent: o, anchor: t }))
		: n?.host
			? (i = n.host({ guest: e, parent: o, anchor: t }))
			: yf({
					guest: e === null ? "the DOM" : "a custom renderer",
					host:
						n === null
							? "the DOM"
							: r !== null
								? "a different custom renderer"
								: "a custom renderer",
				});
	var s = i.node ?? be();
	(Ee(t, s), le(s, s));
	var a = null,
		f = null,
		l = null,
		c,
		u = pe(e);
	try {
		var m = be(),
			d = be(),
			p = i.container;
		(W(p, m), W(p, d), (a = m), (f = d));
		var y = { host: n, guest: e, host_node: s, start: a, end: f };
		(ku(p, y),
			e === null && (l = Mi(p)),
			ie(() => {
				c = r(d);
			}));
	} finally {
		(ve(u),
			Q(() => {
				y !== void 0 && Au(p, y);
				var v = pe(e);
				try {
					for (var g = a; g !== null;) {
						var w = g === f ? null : X(g);
						(st(g), (g = w));
					}
				} finally {
					ve(v);
				}
				(l?.(), i.destroy?.());
			}));
	}
	return c;
});
/** @line 122 */
() => {
	if (crossing !== void 0) remove_crossing(container, crossing);
	var previous_renderer2 = push_renderer(renderer);
	try {
		var node = start;
		while (node !== null) {
			var next2 = node === end ? null : get_next_sibling(node);
			remove_node(
				/** @type {ChildNode} */
				node,
			);
			node = next2;
		}
	} finally {
		pop_renderer(previous_renderer2);
	}
	stop_listening?.();
	connection.destroy?.();
};
/** @line 122 */
() => {
	y !== void 0 && Au(p, y);
	var v = pe(e);
	try {
		for (var g = a; g !== null;) {
			var w = g === f ? null : X(g);
			(st(g), (g = w));
		}
	} finally {
		ve(v);
	}
	(l?.(), i.destroy?.());
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/custom-renderer/state.js
 * @license MIT
 */
/** @line 33 */
(function push_renderer(value) {
	var previous = current_renderer;
	current_renderer = value;
	depth += 1;
	if (hydrating && value !== null) {
		set_hydrating(false);
		suspended_hydration_at.push(depth);
	}
	return previous;
});
/** @line 33 */
(function se(e) {
	var t = y;
	return ((y = e), (jr += 1), $ && e !== null && (G(!1), zr.push(jr)), t);
});
/** @line 51 */
(function pop_renderer(previous) {
	if (suspended_hydration_at[suspended_hydration_at.length - 1] === depth) {
		suspended_hydration_at.pop();
		set_hydrating(true);
	}
	depth -= 1;
	current_renderer = previous;
});
/** @line 51 */
(function ae(e) {
	(zr[zr.length - 1] === jr && (zr.pop(), G(!0)), (jr -= 1), (y = e));
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dev/assign.js
 * @license MIT
 */
/** @line 13 */
(function compare2(a, b, property, location) {
	if (a !== b && typeof b === "object" && STATE_SYMBOL in b) {
		assignment_value_stale({
			property,
			location:
				/** @type {string} */
				sanitize_location(location),
		});
	}
	return a;
});
/** @line 13 */
(function Du(e, t, r, n) {
	return (e !== t && typeof t == "object" && ue in t && La({ property: r, location: kn(n) }), e);
});
/** @line 31 */
(function assign(object, property, operator, rhs, location) {
	return compare2(
		operator === "="
			? (object[property] = rhs)
			: operator === "&&="
				? (object[property] &&= rhs())
				: operator === "||="
					? (object[property] ||= rhs())
					: operator === "??="
						? (object[property] ??= rhs())
						: null,
		untrack(() => object[property]),
		property,
		location,
	);
});
/** @line 31 */
(function iS(e, t, n, r, l) {
	return ix(
		"=" === n
			? (e[t] = r)
			: "&&=" === n
				? (e[t] &&= r())
				: "||=" === n
					? (e[t] ||= r())
					: "??=" === n
						? (e[t] ??= r())
						: null,
		lm(() => e[t]),
		t,
		l,
	);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dev/console-log.js
 * @license MIT
 */
/** @line 10 */
(function log_if_contains_state(method, ...objects) {
	untrack(() => {
		try {
			let has_state = false;
			const transformed = [];
			for (const obj of objects) {
				if (obj && typeof obj === "object" && STATE_SYMBOL in obj) {
					transformed.push(snapshot(obj, true));
					has_state = true;
				} else {
					transformed.push(obj);
				}
			}
			if (has_state) {
				console_log_state({ method });
				console.log("%c[snapshot]", "color: grey", ...transformed);
			}
		} catch {}
	});
	return objects;
});
/** @line 10 */
(function q_(e, ...t) {
	return (
		L(() => {
			try {
				let r = !1,
					n = [];
				for (let o of t)
					o && typeof o == "object" && ue in o ? (n.push(Kt(o, !0)), (r = !0)) : n.push(o);
				r && (qa({ method: e }), console.log("%c[snapshot]", "color: grey", ...n));
			} catch {}
		}),
		t
	);
});
/** @line 11 */
() => {
	try {
		let has_state = false;
		const transformed = [];
		for (const obj of objects) {
			if (obj && typeof obj === "object" && STATE_SYMBOL in obj) {
				transformed.push(snapshot(obj, true));
				has_state = true;
			} else {
				transformed.push(obj);
			}
		}
		if (has_state) {
			console_log_state({ method });
			console.log("%c[snapshot]", "color: grey", ...transformed);
		}
	} catch {}
};
/** @line 11 */
() => {
	try {
		let r = !1,
			n = [];
		for (let o of t)
			o && typeof o == "object" && ue in o ? (n.push(Kt(o, !0)), (r = !0)) : n.push(o);
		r && (qa({ method: e }), console.log("%c[snapshot]", "color: grey", ...n));
	} catch {}
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dev/css.js
 * @license MIT
 */
/** @line 10 */
(function register_style(hash2, style) {
	var styles = all_styles.get(hash2);
	if (!styles) {
		styles = /* @__PURE__ */ new Set();
		all_styles.set(hash2, styles);
	}
	styles.add(style);
});
/** @line 10 */
(function Lu(e, t) {
	var r = Hi.get(e);
	(r || ((r = new Set()), Hi.set(e, r)), r.add(t));
});
/** @line 24 */
(function cleanup_styles(hash2) {
	var styles = all_styles.get(hash2);
	if (!styles) return;
	for (const style of styles) {
		remove_node(style);
	}
	all_styles.delete(hash2);
});
/** @line 24 */
(function Pu(e) {
	var t = Hi.get(e);
	if (t) {
		for (let r of t) st(r);
		Hi.delete(e);
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dev/debug.js
 * @license MIT
 */
/** @line 327 */
(function stringify_derived(fn) {
	return `{${fn
		.toString()
		.replace(/^async \(\) => /, "")
		.replace(/^\(/, "")
		.replace(/\$\.get\((.+?)\)/g, (_, name) => name)
		.replace(/\$\.track_reactivity_loss\((.+?)\)\(\)/g, (_, name) => name)
		.replace(/\)$/, "")}}`;
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dev/elements.js
 * @license MIT
 */
/** @line 32 */
(function add_locations(fn, filename, locations) {
	var create = () => {
		var dom = fn();
		if (!hydrating) {
			assign_locations(
				node_type(dom) === DOCUMENT_FRAGMENT_NODE ? get_first_child(dom) : dom,
				filename,
				locations,
			);
		}
		return dom;
	};
	create.hydrate_assign_locations = (node) => {
		if (hydrating) assign_locations(node, filename, locations);
	};
	return create;
});
/** @line 32 */
(function Tu(e, t, r) {
	var n = () => {
		var o = e();
		return (x || Ks(Z(o) === Fr ? j(o) : o, t, r), o);
	};
	return (
		(n.hydrate_assign_locations = (o) => {
			x && Ks(o, t, r);
		}),
		n
	);
});
/** @line 33 */
() => {
	var dom = fn();
	if (!hydrating) {
		assign_locations(
			node_type(dom) === DOCUMENT_FRAGMENT_NODE ? get_first_child(dom) : dom,
			filename,
			locations,
		);
	}
	return dom;
};
/** @line 33 */
() => {
	var o = e();
	return (x || Ks(Z(o) === Fr ? j(o) : o, t, r), o);
};
/** @line 60 */
(function assign_location(element2, filename, location) {
	set_dev_metadata(element2, { file: filename, line: location[0], column: location[1] });
	if (location[2]) {
		assign_locations(get_first_child(element2), filename, location[2]);
	}
});
/** @line 60 */
(function qd(e, t, r) {
	(Cr(e, { file: t, line: r[0], column: r[1] }), r[2] && Ks(j(e), t, r[2]));
});
/** @line 73 */
(function assign_locations(node, filename, locations) {
	var i = 0;
	var depth2 = 0;
	while (node && i < locations.length) {
		if (hydrating && node_type(node) === COMMENT_NODE) {
			var comment2 =
				/** @type {Comment} */
				node;
			const data = get_node_value(comment2) ?? "";
			if (data[0] === HYDRATION_START) depth2 += 1;
			else if (data[0] === HYDRATION_END) depth2 -= 1;
		}
		if (depth2 === 0 && node_type(node) === ELEMENT_NODE && !node.__svelte_meta) {
			assign_location(
				/** @type {Element} */
				node,
				filename,
				locations[i++],
			);
		}
		node = get_next_sibling(node);
	}
});
/** @line 73 */
(function Ks(e, t, r) {
	for (var n = 0, o = 0; e && n < r.length;) {
		if (x && Z(e) === Oe) {
			var i = e;
			let s = $e(i) ?? "";
			s[0] === "[" ? (o += 1) : s[0] === "]" && (o -= 1);
		}
		(o === 0 && Z(e) === ur && !e.__svelte_meta && qd(e, t, r[n++]), (e = X(e)));
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dev/equality.js
 * @license MIT
 */
/** @line 77 */
(function strict_equals(a, b, equal = true) {
	try {
		if ((a === b) !== (get_proxied_value(a) === get_proxied_value(b))) {
			state_proxy_equality_mismatch({ operator: equal ? "===" : "!==" });
		}
	} catch {}
	return (a === b) === equal;
});
/** @line 77 */
(function ll(e, t, r = !0) {
	try {
		(e === t) != (Bt(e) === Bt(t)) && rs({ operator: r ? "===" : "!==" });
	} catch {}
	return (e === t) === r;
});
/** @line 95 */
(function equals2(a, b, equal = true) {
	if ((a == b) !== (get_proxied_value(a) == get_proxied_value(b))) {
		state_proxy_equality_mismatch({ operator: equal ? "==" : "!=" });
	}
	return (a == b) === equal;
});
/** @line 95 */
(function ul(e, t, r = !0) {
	return ((e == t) != (Bt(e) == Bt(t)) && rs({ operator: r ? "==" : "!=" }), (e == t) === r);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dev/hmr.js
 * @license MIT
 */
/** @line 14 */
(function hmr(fn) {
	function wrapper(initial_anchor, props) {
		let component2 = {};
		let instance = {};
		let effect2;
		let ran = false;
		let anchor = initial_anchor;
		block(() => {
			if (component2 === (component2 = get(wrapper[HMR].current))) {
				return;
			}
			if (effect2) {
				for (var k in instance) delete instance[k];
				destroy_effect(effect2);
			}
			effect2 = branch(() => {
				anchor = /** @type {any} */ anchor[HMR_ANCHOR] ?? anchor;
				if (ran) set_should_intro(false);
				var result =
					// @ts-expect-error
					new.target ? new component2(anchor, props) : component2(anchor, props);
				if (result) {
					Object.defineProperties(instance, Object.getOwnPropertyDescriptors(result));
				}
				if (ran) set_should_intro(true);
			});
			var inner_nodes = effect2.nodes;
			if (inner_nodes) {
				var ae =
					/** @type {Effect} */
					active_effect;
				if (ae.nodes) {
					ae.nodes.start = inner_nodes.start;
					ae.nodes.end = inner_nodes.end;
				} else {
					ae.nodes = { start: inner_nodes.start, end: inner_nodes.end, a: null, t: null };
				}
			}
		}, EFFECT_TRANSPARENT);
		ran = true;
		if (hydrating) {
			anchor = hydrate_node;
		}
		return instance;
	}
	wrapper[FILENAME] = fn[FILENAME];
	wrapper[HMR] = {
		fn,
		current: source(fn),
		update: (incoming) => {
			set(wrapper[HMR].current, incoming[HMR].fn);
			incoming[HMR].current = wrapper[HMR].current;
		},
	};
	return wrapper;
});
/** @line 14 */
(function Yu(e) {
	function t(r, n) {
		let o = {},
			i = {},
			s,
			a = !1,
			f = r;
		return (
			xe(() => {
				if (o !== (o = R(t[Gt].current))) {
					if (s) {
						for (var l in i) delete i[l];
						fe(s);
					}
					s = ie(() => {
						((f = f[Ro] ?? f), a && Rr(!1));
						var m = new.target ? new o(f, n) : o(f, n);
						(m && Object.defineProperties(i, Object.getOwnPropertyDescriptors(m)), a && Rr(!0));
					});
					var c = s.nodes;
					if (c) {
						var u = E;
						u.nodes
							? ((u.nodes.start = c.start), (u.nodes.end = c.end))
							: (u.nodes = { start: c.start, end: c.end, a: null, t: null });
					}
				}
			}, 65536),
			(a = !0),
			x && (f = k),
			i
		);
	}
	return (
		(t[re] = e[re]),
		(t[Gt] = {
			fn: e,
			current: ye(e),
			update: (r) => {
				(dt(t[Gt].current, r[Gt].fn), (r[Gt].current = t[Gt].current));
			},
		}),
		t
	);
});
/** @line 19 */
(function wrapper(initial_anchor, props) {
	let component2 = {};
	let instance = {};
	let effect2;
	let ran = false;
	let anchor = initial_anchor;
	block(() => {
		if (component2 === (component2 = get(wrapper[HMR].current))) {
			return;
		}
		if (effect2) {
			for (var k in instance) delete instance[k];
			destroy_effect(effect2);
		}
		effect2 = branch(() => {
			anchor = /** @type {any} */ anchor[HMR_ANCHOR] ?? anchor;
			if (ran) set_should_intro(false);
			var result =
				// @ts-expect-error
				new.target ? new component2(anchor, props) : component2(anchor, props);
			if (result) {
				Object.defineProperties(instance, Object.getOwnPropertyDescriptors(result));
			}
			if (ran) set_should_intro(true);
		});
		var inner_nodes = effect2.nodes;
		if (inner_nodes) {
			var ae =
				/** @type {Effect} */
				active_effect;
			if (ae.nodes) {
				ae.nodes.start = inner_nodes.start;
				ae.nodes.end = inner_nodes.end;
			} else {
				ae.nodes = { start: inner_nodes.start, end: inner_nodes.end, a: null, t: null };
			}
		}
	}, EFFECT_TRANSPARENT);
	ran = true;
	if (hydrating) {
		anchor = hydrate_node;
	}
	return instance;
});
/** @line 19 */
(function t(r, n) {
	let o = {},
		i = {},
		s,
		a = !1,
		f = r;
	return (
		xe(() => {
			if (o !== (o = R(t[Gt].current))) {
				if (s) {
					for (var l in i) delete i[l];
					fe(s);
				}
				s = ie(() => {
					((f = f[Ro] ?? f), a && Rr(!1));
					var m = new.target ? new o(f, n) : o(f, n);
					(m && Object.defineProperties(i, Object.getOwnPropertyDescriptors(m)), a && Rr(!0));
				});
				var c = s.nodes;
				if (c) {
					var u = E;
					u.nodes
						? ((u.nodes.start = c.start), (u.nodes.end = c.end))
						: (u.nodes = { start: c.start, end: c.end, a: null, t: null });
				}
			}
		}, 65536),
		(a = !0),
		x && (f = k),
		i
	);
});
/** @line 29 */
(class {
	static {
		() => {
			if (component2 === (component2 = get(wrapper[HMR].current))) {
				return;
			}
			if (effect2) {
				for (var k in instance) delete instance[k];
				destroy_effect(effect2);
			}
			effect2 = branch(() => {
				anchor = /** @type {any} */ anchor[HMR_ANCHOR] ?? anchor;
				if (ran) set_should_intro(false);
				var result =
					// @ts-expect-error
					new.target ? new component2(anchor, props) : component2(anchor, props);
				if (result) {
					Object.defineProperties(instance, Object.getOwnPropertyDescriptors(result));
				}
				if (ran) set_should_intro(true);
			});
			var inner_nodes = effect2.nodes;
			if (inner_nodes) {
				var ae =
					/** @type {Effect} */
					active_effect;
				if (ae.nodes) {
					ae.nodes.start = inner_nodes.start;
					ae.nodes.end = inner_nodes.end;
				} else {
					ae.nodes = { start: inner_nodes.start, end: inner_nodes.end, a: null, t: null };
				}
			}
		};
	}
});
/** @line 29 */
(class {
	static {
		() => {
			if (o !== (o = R(t[Gt].current))) {
				if (s) {
					for (var l in i) delete i[l];
					fe(s);
				}
				s = ie(() => {
					((f = f[Ro] ?? f), a && Rr(!1));
					var m = new.target ? new o(f, n) : o(f, n);
					(m && Object.defineProperties(i, Object.getOwnPropertyDescriptors(m)), a && Rr(!0));
				});
				var c = s.nodes;
				if (c) {
					var u = E;
					u.nodes
						? ((u.nodes.start = c.start), (u.nodes.end = c.end))
						: (u.nodes = { start: c.start, end: c.end, a: null, t: null });
				}
			}
		};
	}
});
/** @line 43 */
(class {
	static {
		() => {
			anchor = /** @type {any} */ anchor[HMR_ANCHOR] ?? anchor;
			if (ran) set_should_intro(false);
			var result =
				// @ts-expect-error
				new.target ? new component2(anchor, props) : component2(anchor, props);
			if (result) {
				Object.defineProperties(instance, Object.getOwnPropertyDescriptors(result));
			}
			if (ran) set_should_intro(true);
		};
	}
});
/** @line 43 */
(class {
	static {
		() => {
			((f = f[Ro] ?? f), a && Rr(!1));
			var m = new.target ? new o(f, n) : o(f, n);
			(m && Object.defineProperties(i, Object.getOwnPropertyDescriptors(m)), a && Rr(!0));
		};
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dev/inspect.js
 * @license MIT
 */
/** @line 12 */
(function inspect(get_value, inspector, show_stack = false) {
	validate_effect("$inspect");
	let initial = true;
	let error =
		/** @type {any} */
		UNINITIALIZED;
	eager_effect(() => {
		error = UNINITIALIZED;
		try {
			var value = get_value();
		} catch (e) {
			error = e;
			return;
		}
		var snap = snapshot(value, true, true);
		untrack(() => {
			if (show_stack) {
				inspector(...snap);
				if (!initial) {
					const stack2 = get_error("$inspect(...)");
					if (stack2) {
						console.groupCollapsed("stack trace");
						console.log(stack2);
						console.groupEnd();
					}
				}
			} else {
				inspector(initial ? "init" : "update", ...snap);
			}
		});
		initial = false;
	});
	render_effect(() => {
		try {
			get_value();
		} catch {}
		if (error !== UNINITIALIZED) {
			console.error(error);
			error = UNINITIALIZED;
		}
	});
});
/** @line 12 */
(function Uu(e, t, r = !1) {
	yi("$inspect");
	let n = !0,
		o = H;
	(fi(() => {
		o = H;
		try {
			var i = e();
		} catch (a) {
			o = a;
			return;
		}
		var s = Kt(i, !0, !0);
		(L(() => {
			if (r) {
				if ((t(...s), !n)) {
					let a = gt("$inspect(...)");
					a && (console.groupCollapsed("stack trace"), console.log(a), console.groupEnd());
				}
			} else t(n ? "init" : "update", ...s);
		}),
			(n = !1));
	}),
		G(() => {
			try {
				e();
			} catch {}
			o !== H && (console.error(o), (o = H));
		}));
});
/** @line 22 */
() => {
	error = UNINITIALIZED;
	try {
		var value = get_value();
	} catch (e) {
		error = e;
		return;
	}
	var snap = snapshot(value, true, true);
	untrack(() => {
		if (show_stack) {
			inspector(...snap);
			if (!initial) {
				const stack2 = get_error("$inspect(...)");
				if (stack2) {
					console.groupCollapsed("stack trace");
					console.log(stack2);
					console.groupEnd();
				}
			}
		} else {
			inspector(initial ? "init" : "update", ...snap);
		}
	});
	initial = false;
};
/** @line 22 */
() => {
	o = H;
	try {
		var i = e();
	} catch (a) {
		o = a;
		return;
	}
	var s = Kt(i, !0, !0);
	(L(() => {
		if (r) {
			if ((t(...s), !n)) {
				let a = gt("$inspect(...)");
				a && (console.groupCollapsed("stack trace"), console.log(a), console.groupEnd());
			}
		} else t(n ? "init" : "update", ...s);
	}),
		(n = !1));
};
/** @line 33 */
() => {
	if (show_stack) {
		inspector(...snap);
		if (!initial) {
			const stack2 = get_error("$inspect(...)");
			if (stack2) {
				console.groupCollapsed("stack trace");
				console.log(stack2);
				console.groupEnd();
			}
		}
	} else {
		inspector(initial ? "init" : "update", ...snap);
	}
};
/** @line 33 */
() => {
	if (r) {
		if ((t(...s), !n)) {
			let a = gt("$inspect(...)");
			a && (console.groupCollapsed("stack trace"), console.log(a), console.groupEnd());
		}
	} else t(n ? "init" : "update", ...s);
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dev/legacy.js
 * @license MIT
 */
/** @line 15 */
(function legacy_api() {
	const component2 = component_context?.function;
	function error(method) {
		component_api_changed({ method, component: component2[FILENAME] });
	}
	return {
		$destroy: () => error("$destroy()"),
		$on: () => error("$on(...)"),
		$set: () => error("$set(...)"),
	};
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dev/ownership.js
 * @license MIT
 */
/** @line 16 */
(function create_ownership_validator(props) {
	const component2 = component_context?.function;
	const parent = component_context?.p?.function;
	return {
		/**
		 * @param {any[]} path
		 * @param {any} result
		 * @param {number} line
		 * @param {number} column
		 */
		mutation: (path2, result, line, column) => {
			const name = path2[0];
			if (is_bound_or_unset(props, name) || !parent) {
				return result;
			}
			let value = props;
			for (let i = 0; i < path2.length - 1; i++) {
				value = value[path2[i]];
				if (!value?.[STATE_SYMBOL]) {
					return result;
				}
			}
			const location = sanitize_location(`${component2[FILENAME]}:${line}:${column}`);
			ownership_invalid_mutation({ prop: name, location, parent: parent[FILENAME] });
			return result;
		},
		/**
		 * @param {any} key
		 * @param {any} child_component
		 * @param {() => any} value
		 */
		binding: (key2, child_component, value) => {
			if (!is_bound_or_unset(props, key2) && parent && value()?.[STATE_SYMBOL]) {
				ownership_invalid_binding({
					parent: component2[FILENAME],
					prop: key2,
					child: child_component[FILENAME],
					owner: parent[FILENAME],
				});
			}
		},
	};
});
/** @line 16 */
(function qu(e) {
	let t = M?.function,
		r = M?.p?.function;
	return {
		mutation: (n, o, i, s) => {
			let a = n[0];
			if (Hu(e, a) || !r) return o;
			let f = e;
			for (let c = 0; c < n.length - 1; c++) if (((f = f[n[c]]), !f?.[ue])) return o;
			let l = kn(`${t[re]}:${i}:${s}`);
			return (Ka({ prop: a, location: l, parent: r[re] }), o);
		},
		binding: (n, o, i) => {
			!Hu(e, n) && r && i()?.[ue] && Wa({ parent: t[re], prop: n, child: o[re], owner: r[re] });
		},
	};
});
/** @line 27 */
(path2, result, line, column) => {
	const name = path2[0];
	if (is_bound_or_unset(props, name) || !parent) {
		return result;
	}
	let value = props;
	for (let i = 0; i < path2.length - 1; i++) {
		value = value[path2[i]];
		if (!value?.[STATE_SYMBOL]) {
			return result;
		}
	}
	const location = sanitize_location(`${component2[FILENAME]}:${line}:${column}`);
	ownership_invalid_mutation({ prop: name, location, parent: parent[FILENAME] });
	return result;
};
/** @line 27 */
(n, o, i, s) => {
	let a = n[0];
	if (Hu(e, a) || !r) return o;
	let f = e;
	for (let c = 0; c < n.length - 1; c++) if (((f = f[n[c]]), !f?.[ue])) return o;
	let l = kn(`${t[re]}:${i}:${s}`);
	return (Ka({ prop: a, location: l, parent: r[re] }), o);
};
/** @line 54 */
(key2, child_component, value) => {
	if (!is_bound_or_unset(props, key2) && parent && value()?.[STATE_SYMBOL]) {
		ownership_invalid_binding({
			parent: component2[FILENAME],
			prop: key2,
			child: child_component[FILENAME],
			owner: parent[FILENAME],
		});
	}
};
/** @line 54 */
(n, o, i) => {
	!Hu(e, n) && r && i()?.[ue] && Wa({ parent: t[re], prop: n, child: o[re], owner: r[re] });
};
/** @line 71 */
(function is_bound_or_unset(props, prop_name) {
	const is_entry_props = STATE_SYMBOL in props || LEGACY_PROPS in props;
	return (
		!!get_descriptor(props, prop_name)?.set ||
		(is_entry_props && prop_name in props) ||
		!(prop_name in props)
	);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dev/tracing.js
 * @license MIT
 */
/** @line 206 */
(function tag_proxy(value, label) {
	var update_path;
	try {
		update_path = value?.[PROXY_PATH_SYMBOL];
	} catch {
		return value;
	}
	update_path?.call(value, label);
	return value;
});
/** @line 206 */
(function cn(e, t) {
	var r;
	try {
		r = e?.[Ir];
	} catch {
		return e;
	}
	return (r?.call(e, t), e);
});
/** @line 25 */
(function view_of(signal) {
	if (batch_values === null) return signal;
	if ((signal.f & DERIVED) !== 0)
		return get_view(
			/** @type {Derived} */
			signal,
		);
	return batch_values.get(signal) ?? signal;
});
/** @line 38 */
(function run_in_view(reaction) {
	if ((reaction.f & DERIVED) !== 0 && batch_values !== null) {
		return view_batch?.get_record(reaction) ?? reaction;
	}
	return run_of(reaction);
});
/** @line 56 */
(function is_changed(signal, run3, since) {
	var i = run3.deps?.indexOf(signal) ?? -1;
	var seen2 = i === -1 ? void 0 : run3.dv?.[i];
	if (seen2 !== void 0) return version_of(signal) !== seen2;
	return since === 0 || version_of(signal) > since;
});
/** @line 56 */
(function od(e, t, r) {
	var n = t.deps?.indexOf(e) ?? -1,
		o = n === -1 ? void 0 : t.dv?.[n];
	return o !== void 0 ? Xn(e) !== o : r === 0 || Xn(e) > r;
});
/** @line 71 */
(function log_entry(signal, entry, run3, since) {
	const view = view_of(signal);
	const value = view.v;
	if (value === UNINITIALIZED) {
		return;
	}
	const type = get_type(signal);
	const dirty = is_changed(signal, run3, since);
	const style = dirty
		? "color: CornflowerBlue; font-weight: bold"
		: "color: grey; font-weight: normal";
	console.groupCollapsed(
		signal.label ? `%c${type}%c ${signal.label}` : `%c${type}%c`,
		style,
		dirty ? "font-weight: normal" : style,
		typeof value === "object" && value !== null && STATE_SYMBOL in value
			? snapshot(value, true)
			: value,
	);
	if ((signal.f & DERIVED) !== 0) {
		const deps = new Set(
			("deps" in view
				? view
				: run_in_view(
						/** @type {Derived} */
						signal,
					)
			).deps,
		);
		for (const dep of deps) {
			log_entry(dep, void 0, run3, since);
		}
	}
	if (signal.created) {
		console.log(signal.created);
	}
	if (dirty && signal.updated) {
		for (const updated of signal.updated.values()) {
			if (updated.error) {
				console.log(updated.error);
			}
		}
	}
	if (entry) {
		for (var trace2 of entry.traces) {
			console.log(trace2);
		}
	}
	console.groupEnd();
});
/** @line 71 */
(function tl(e, t, r, n) {
	let o = nd(e),
		i = o.v;
	if (i === H) return;
	let s = id(e),
		a = od(e, r, n),
		f = a ? "color: CornflowerBlue; font-weight: bold" : "color: grey; font-weight: normal";
	if (
		(console.groupCollapsed(
			e.label ? `%c${s}%c ${e.label}` : `%c${s}%c`,
			f,
			a ? "font-weight: normal" : f,
			typeof i == "object" && i !== null && ue in i ? Kt(i, !0) : i,
		),
		(e.f & 2) !== 0)
	) {
		let c = new Set(("deps" in o ? o : el(e)).deps);
		for (let u of c) tl(u, void 0, r, n);
	}
	if ((e.created && console.log(e.created), a && e.updated))
		for (let c of e.updated.values()) c.error && console.log(c.error);
	if (t) for (var l of t.traces) console.log(l);
	console.groupEnd();
});
/** @line 144 */
(function trace(label, fn) {
	var previously_tracing_expressions = tracing_expressions;
	try {
		tracing_expressions = { entries: /* @__PURE__ */ new Map(), reaction: active_reaction };
		var start = performance.now();
		var value = fn();
		var time = (performance.now() - start).toFixed(2);
		var prefix = untrack(label);
		if (!effect_tracking()) {
			console.log(`${prefix} %cran outside of an effect (${time}ms)`, "color: grey");
		} else if (tracing_expressions.entries.size === 0) {
			console.log(`${prefix} %cno reactive dependencies (${time}ms)`, "color: grey");
		} else {
			console.group(`${prefix} %c(${time}ms)`, "color: grey");
			var entries = tracing_expressions.entries;
			var reaction =
				/** @type {Reaction} */
				active_reaction;
			var run3 = run_in_view(reaction);
			var since = run3.wv ?? reaction.wv;
			untrack(() => {
				for (const [signal, traces] of entries) {
					log_entry(signal, traces, run3, since);
				}
			});
			tracing_expressions = null;
			console.groupEnd();
		}
		return value;
	} finally {
		tracing_expressions = previously_tracing_expressions;
	}
});
/** @line 144 */
(function rl(e, t) {
	var r = Ot;
	try {
		Ot = { entries: new Map(), reaction: A };
		var n = performance.now(),
			o = t(),
			i = (performance.now() - n).toFixed(2),
			s = L(e);
		if (!Tr()) console.log(`${s} %cran outside of an effect (${i}ms)`, "color: grey");
		else if (Ot.entries.size === 0)
			console.log(`${s} %cno reactive dependencies (${i}ms)`, "color: grey");
		else {
			console.group(`${s} %c(${i}ms)`, "color: grey");
			var a = Ot.entries,
				f = A,
				l = el(f),
				c = l.wv ?? f.wv;
			(L(() => {
				for (let [u, m] of a) tl(u, m, l, c);
			}),
				(Ot = null),
				console.groupEnd());
		}
		return o;
	} finally {
		Ot = r;
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dev/validation.js
 * @license MIT
 */
/** @line 7 */
(function validate_snippet_args(anchor, ...args) {
	if (!current_renderer && (typeof anchor !== "object" || !(anchor instanceof Node))) {
		invalid_snippet_arguments();
	}
	for (let arg of args) {
		if (typeof arg !== "function") {
			invalid_snippet_arguments();
		}
	}
});
/** @line 7 */
(function ju(e, ...t) {
	!h && (typeof e != "object" || !(e instanceof Node)) && os();
	for (let r of t) typeof r != "function" && os();
});
/** @line 7 */
(function iq(e, ...t) {
	for (let n of (eV || ("object" == typeof e && e instanceof Node) || eh(), t))
		"function" != typeof n && eh();
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/async.js
 * @license MIT
 */
/** @line 25 */
(function async(node, blockers = [], expressions = [], fn) {
	var was_hydrating = hydrating;
	var end = null;
	if (was_hydrating) {
		var start = hydrate_node;
		hydrate_next();
		end = skip_nodes(false);
		assign_nodes(start, end);
	}
	if (expressions.length === 0 && blockers.every((b) => b.settled)) {
		fn(node);
		if (was_hydrating) {
			set_hydrate_node(end);
		}
		return;
	}
	if (was_hydrating) {
		var previous_hydrate_node = hydrate_node;
		set_hydrate_node(end);
	} else if (
		/** @type {Effect} */
		active_effect.nodes === null
	) {
		var fragment =
			/** @type {DocumentFragment} */
			comment();
		var anchor =
			/** @type {TemplateNode} */
			get_last_child(fragment);
		append(node, fragment);
		node = anchor;
	}
	flatten(blockers, [], expressions, (values) => {
		for (const d of values) get(d);
		if (!was_hydrating) {
			fn(node, ...values);
			return;
		}
		var restore = capture();
		var parent =
			/** @type {Effect} */
			active_effect;
		var last = parent.last;
		set_hydrating_data(false);
		set_hydrating(true);
		set_hydrate_node(previous_hydrate_node);
		try {
			fn(node, ...values);
			return;
		} catch (error) {
			if (error !== HYDRATION_ERROR) throw error;
		} finally {
			set_hydrating(false);
		}
		restore(null);
		destroy_effect_children(parent, false, last);
		set_hydrate_node(previous_hydrate_node);
		fn(skip_nodes(), ...values);
	});
});
/** @line 25 */
(function zu(e, t = [], r = [], n) {
	var o = x,
		i = null;
	if (o) {
		var s = k;
		(se(), (i = it(!1)), le(s, i));
	}
	if (r.length === 0 && t.every((c) => c.settled)) {
		(n(e), o && I(i));
		return;
	}
	if (o) {
		var a = k;
		I(i);
	} else if (E.nodes === null) {
		var f = Ii(),
			l = ot(f);
		(Nr(e, f), (e = l));
	}
	xr(t, [], r, (c) => {
		for (let p of c) R(p);
		if (!o) {
			n(e, ...c);
			return;
		}
		var u = yr(),
			m = E,
			d = m.last;
		(pr(!1), q(!0), I(a));
		try {
			n(e, ...c);
			return;
		} catch (p) {
			if (p !== Ze) throw p;
		} finally {
			q(!1);
		}
		(u(null), Br(m, !1, d), I(a), n(it(), ...c));
	});
});
/** @line 68 */
(values) => {
	for (const d of values) get(d);
	if (!was_hydrating) {
		fn(node, ...values);
		return;
	}
	var restore = capture();
	var parent =
		/** @type {Effect} */
		active_effect;
	var last = parent.last;
	set_hydrating_data(false);
	set_hydrating(true);
	set_hydrate_node(previous_hydrate_node);
	try {
		fn(node, ...values);
		return;
	} catch (error) {
		if (error !== HYDRATION_ERROR) throw error;
	} finally {
		set_hydrating(false);
	}
	restore(null);
	destroy_effect_children(parent, false, last);
	set_hydrate_node(previous_hydrate_node);
	fn(skip_nodes(), ...values);
};
/** @line 68 */
(c) => {
	for (let p of c) R(p);
	if (!o) {
		n(e, ...c);
		return;
	}
	var u = yr(),
		m = E,
		d = m.last;
	(pr(!1), q(!0), I(a));
	try {
		n(e, ...c);
		return;
	} catch (p) {
		if (p !== Ze) throw p;
	} finally {
		q(!1);
	}
	(u(null), Br(m, !1, d), I(a), n(it(), ...c));
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/await.js
 * @license MIT
 */
/** @line 40 */
(function await_block(node, get_input, pending_fn, then_fn, catch_fn) {
	if (hydrating) {
		hydrate_next();
	}
	var runes = is_runes();
	var v =
		/** @type {V} */
		UNINITIALIZED;
	var value = runes ? source(v) : mutable_source(v, false, false);
	var error = runes ? source(v) : mutable_source(v, false, false);
	value.f |= ASYNC;
	error.f |= ASYNC;
	if (dev_fallback_default) {
		value.label = "{#await ...} value";
		error.label = "{#await ...} error";
	}
	var branches = new BranchManager(node);
	var current = {};
	var forks = /* @__PURE__ */ new Map();
	var commit = (batch) => {
		var run3 = forks.get(batch);
		if (run3) current = run3;
		forks.delete(batch);
	};
	var discard = (batch) => {
		forks.delete(batch);
	};
	var is_latest = (run3, batch) => {
		if (!async_mode_flag) return run3 === current;
		if (forks.has(batch)) return forks.get(batch) === run3;
		if (run3 !== current) return false;
		for (const [b, r] of forks) {
			if (!b.is_fork && r !== null) return false;
		}
		return true;
	};
	var owner = (batch) => {
		if (!async_mode_flag) return null;
		var target = merge_target(batch);
		return forks.has(batch) && target.linked ? target : null;
	};
	block(() => {
		var effect2 =
			/** @type {Effect} */
			active_effect;
		var batch =
			/** @type {Batch} */
			current_batch;
		var input = get_input();
		var run3 = {};
		var fork2 = async_mode_flag && batch.is_fork && should_defer_append();
		if (async_mode_flag && (fork2 || forks.has(batch))) {
			forks.set(batch, run3);
			batch.oncommit(commit);
			batch.ondiscard(discard);
		}
		if (!fork2) {
			if (async_mode_flag) {
				for (const b of forks.keys()) {
					if (!b.is_fork && b !== batch) forks.set(b, null);
				}
			}
			current = run3;
		}
		let mismatch =
			hydrating && is_promise(input) === (get_node_value(node) === HYDRATION_START_ELSE);
		if (mismatch) {
			set_hydrate_node(skip_nodes());
			set_hydrating(false);
		}
		if (is_promise(input)) {
			var restore = capture();
			var resolved = false;
			var sync2 = true;
			const resolve = (fn) => {
				if ((effect2.f & DESTROYED) !== 0 || !is_latest(run3, batch)) return;
				if (sync2 && hydrating) {
					queueMicrotask(() => resolve(fn));
					return;
				}
				resolved = true;
				var target = owner(batch);
				if (sync2) {
					try {
						fn(
							target === null
								? internal_set
								: (source2, v2) =>
										/** @type {Batch} */
										target.capture(source2, v2, source2.equals(v2)),
						);
					} catch (error2) {
						invoke_error_boundary(error2, effect2);
					}
					return;
				}
				if (target !== null) {
					var previous = current_batch;
					restore(target);
					try {
						fn((source2, v2) =>
							/** @type {Batch} */
							target.capture(source2, v2, source2.equals(v2)),
						);
					} catch (error2) {
						invoke_error_boundary(error2, effect2);
					} finally {
						unset_context(false);
						target.flush();
						if (previous?.linked) previous.activate();
					}
					return;
				}
				restore(null);
				if (current_batch === batch) {
					batch.deactivate();
				}
				Batch.ensure();
				try {
					fn(internal_set);
				} catch (error2) {
					invoke_error_boundary(error2, effect2);
				} finally {
					unset_context(false);
					if (!is_flushing_sync) flushSync();
				}
			};
			input.then(
				(v2) => {
					resolve((set2) => {
						set2(value, v2);
						branches.ensure(THEN, then_fn && ((target) => then_fn(target, value)));
					});
				},
				(e) => {
					resolve((set2) => {
						set2(error, e);
						branches.ensure(CATCH, catch_fn && ((target) => catch_fn(target, error)));
						if (!catch_fn) {
							throw e;
						}
					});
				},
			);
			sync2 = false;
			if (hydrating) {
				branches.ensure(PENDING, pending_fn);
			} else {
				queue_micro_task(() => {
					if (!resolved) {
						resolve(() => {
							branches.ensure(PENDING, pending_fn);
						});
					}
				});
			}
		} else {
			if (owner(batch) === batch) batch.capture(value, input, value.equals(input));
			else internal_set(value, input);
			branches.ensure(THEN, then_fn && ((target) => then_fn(target, value)));
		}
		if (mismatch) {
			set_hydrating(true);
		}
	}, EFFECT_PRESERVED);
});
/** @line 40 */
(function Ku(e, t, r, n, o) {
	x && se();
	var i = ct(),
		s = H,
		a = i ? ye(s) : Dt(s, !1, !1),
		f = i ? ye(s) : Dt(s, !1, !1);
	((a.f |= 4194304),
		(f.f |= 4194304),
		_ && ((a.label = "{#await ...} value"), (f.label = "{#await ...} error")));
	var l = new ut(e),
		c = {},
		u = new Map(),
		m = (v) => {
			var g = u.get(v);
			(g && (c = g), u.delete(v));
		},
		d = (v) => {
			u.delete(v);
		},
		p = (v, g) => {
			if (!$) return v === c;
			if (u.has(g)) return u.get(g) === v;
			if (v !== c) return !1;
			for (let [w, b] of u) if (!w.is_fork && b !== null) return !1;
			return !0;
		},
		y = (v) => {
			if (!$) return null;
			var g = we(v);
			return u.has(v) && g.linked ? g : null;
		};
	xe(() => {
		var v = E,
			g = S,
			w = t(),
			b = {},
			T = $ && g.is_fork && wn();
		if (($ && (T || u.has(g)) && (u.set(g, b), g.oncommit(m), g.ondiscard(d)), !T)) {
			if ($) for (let z of u.keys()) !z.is_fork && z !== g && u.set(z, null);
			c = b;
		}
		let N = x && es(w) === ($e(e) === "[!");
		if ((N && (I(it()), q(!1)), es(w))) {
			var te = yr(),
				C = !1,
				O = !0;
			let z = (V) => {
				if (!((v.f & 16384) !== 0 || !p(b, g))) {
					if (O && x) {
						queueMicrotask(() => z(V));
						return;
					}
					C = !0;
					var P = y(g);
					if (O) {
						try {
							V(P === null ? pt : (Ye, ht) => P.capture(Ye, ht, Ye.equals(ht)));
						} catch (Ye) {
							De(Ye, v);
						}
						return;
					}
					if (P !== null) {
						var ge = S;
						te(P);
						try {
							V((Ye, ht) => P.capture(Ye, ht, Ye.equals(ht)));
						} catch (Ye) {
							De(Ye, v);
						} finally {
							(St(!1), P.flush(), ge?.linked && ge.activate());
						}
						return;
					}
					(te(null), S === g && g.deactivate(), Ke.ensure());
					try {
						V(pt);
					} catch (Ye) {
						De(Ye, v);
					} finally {
						(St(!1), hr || qt());
					}
				}
			};
			(w.then(
				(V) => {
					z((P) => {
						(P(a, V), l.ensure(Wu, n && ((ge) => n(ge, a))));
					});
				},
				(V) => {
					z((P) => {
						if ((P(f, V), l.ensure(zd, o && ((ge) => o(ge, f))), !o)) throw V;
					});
				},
			),
				(O = !1),
				x
					? l.ensure(Gu, r)
					: oe(() => {
							C ||
								z(() => {
									l.ensure(Gu, r);
								});
						}));
		} else
			(y(g) === g ? g.capture(a, w, a.equals(w)) : pt(a, w), l.ensure(Wu, n && ((z) => n(z, a))));
		N && q(!0);
	}, 524288);
});
/** @line 89 */
(run3, batch) => {
	if (!async_mode_flag) return run3 === current;
	if (forks.has(batch)) return forks.get(batch) === run3;
	if (run3 !== current) return false;
	for (const [b, r] of forks) {
		if (!b.is_fork && r !== null) return false;
	}
	return true;
};
/** @line 89 */
(v, g) => {
	if (!$) return v === c;
	if (u.has(g)) return u.get(g) === v;
	if (v !== c) return !1;
	for (let [w, b] of u) if (!w.is_fork && b !== null) return !1;
	return !0;
};
/** @line 116 */
() => {
	var effect2 =
		/** @type {Effect} */
		active_effect;
	var batch =
		/** @type {Batch} */
		current_batch;
	var input = get_input();
	var run3 = {};
	var fork2 = async_mode_flag && batch.is_fork && should_defer_append();
	if (async_mode_flag && (fork2 || forks.has(batch))) {
		forks.set(batch, run3);
		batch.oncommit(commit);
		batch.ondiscard(discard);
	}
	if (!fork2) {
		if (async_mode_flag) {
			for (const b of forks.keys()) {
				if (!b.is_fork && b !== batch) forks.set(b, null);
			}
		}
		current = run3;
	}
	let mismatch = hydrating && is_promise(input) === (get_node_value(node) === HYDRATION_START_ELSE);
	if (mismatch) {
		set_hydrate_node(skip_nodes());
		set_hydrating(false);
	}
	if (is_promise(input)) {
		var restore = capture();
		var resolved = false;
		var sync2 = true;
		const resolve = (fn) => {
			if ((effect2.f & DESTROYED) !== 0 || !is_latest(run3, batch)) return;
			if (sync2 && hydrating) {
				queueMicrotask(() => resolve(fn));
				return;
			}
			resolved = true;
			var target = owner(batch);
			if (sync2) {
				try {
					fn(
						target === null
							? internal_set
							: (source2, v2) =>
									/** @type {Batch} */
									target.capture(source2, v2, source2.equals(v2)),
					);
				} catch (error2) {
					invoke_error_boundary(error2, effect2);
				}
				return;
			}
			if (target !== null) {
				var previous = current_batch;
				restore(target);
				try {
					fn((source2, v2) =>
						/** @type {Batch} */
						target.capture(source2, v2, source2.equals(v2)),
					);
				} catch (error2) {
					invoke_error_boundary(error2, effect2);
				} finally {
					unset_context(false);
					target.flush();
					if (previous?.linked) previous.activate();
				}
				return;
			}
			restore(null);
			if (current_batch === batch) {
				batch.deactivate();
			}
			Batch.ensure();
			try {
				fn(internal_set);
			} catch (error2) {
				invoke_error_boundary(error2, effect2);
			} finally {
				unset_context(false);
				if (!is_flushing_sync) flushSync();
			}
		};
		input.then(
			(v2) => {
				resolve((set2) => {
					set2(value, v2);
					branches.ensure(THEN, then_fn && ((target) => then_fn(target, value)));
				});
			},
			(e) => {
				resolve((set2) => {
					set2(error, e);
					branches.ensure(CATCH, catch_fn && ((target) => catch_fn(target, error)));
					if (!catch_fn) {
						throw e;
					}
				});
			},
		);
		sync2 = false;
		if (hydrating) {
			branches.ensure(PENDING, pending_fn);
		} else {
			queue_micro_task(() => {
				if (!resolved) {
					resolve(() => {
						branches.ensure(PENDING, pending_fn);
					});
				}
			});
		}
	} else {
		if (owner(batch) === batch) batch.capture(value, input, value.equals(input));
		else internal_set(value, input);
		branches.ensure(THEN, then_fn && ((target) => then_fn(target, value)));
	}
	if (mismatch) {
		set_hydrating(true);
	}
};
/** @line 116 */
() => {
	var v = E,
		g = S,
		w = t(),
		b = {},
		T = $ && g.is_fork && wn();
	if (($ && (T || u.has(g)) && (u.set(g, b), g.oncommit(m), g.ondiscard(d)), !T)) {
		if ($) for (let z of u.keys()) !z.is_fork && z !== g && u.set(z, null);
		c = b;
	}
	let N = x && es(w) === ($e(e) === "[!");
	if ((N && (I(it()), q(!1)), es(w))) {
		var te = yr(),
			C = !1,
			O = !0;
		let z = (V) => {
			if (!((v.f & 16384) !== 0 || !p(b, g))) {
				if (O && x) {
					queueMicrotask(() => z(V));
					return;
				}
				C = !0;
				var P = y(g);
				if (O) {
					try {
						V(P === null ? pt : (Ye, ht) => P.capture(Ye, ht, Ye.equals(ht)));
					} catch (Ye) {
						De(Ye, v);
					}
					return;
				}
				if (P !== null) {
					var ge = S;
					te(P);
					try {
						V((Ye, ht) => P.capture(Ye, ht, Ye.equals(ht)));
					} catch (Ye) {
						De(Ye, v);
					} finally {
						(St(!1), P.flush(), ge?.linked && ge.activate());
					}
					return;
				}
				(te(null), S === g && g.deactivate(), Ke.ensure());
				try {
					V(pt);
				} catch (Ye) {
					De(Ye, v);
				} finally {
					(St(!1), hr || qt());
				}
			}
		};
		(w.then(
			(V) => {
				z((P) => {
					(P(a, V), l.ensure(Wu, n && ((ge) => n(ge, a))));
				});
			},
			(V) => {
				z((P) => {
					if ((P(f, V), l.ensure(zd, o && ((ge) => o(ge, f))), !o)) throw V;
				});
			},
		),
			(O = !1),
			x
				? l.ensure(Gu, r)
				: oe(() => {
						C ||
							z(() => {
								l.ensure(Gu, r);
							});
					}));
	} else
		(y(g) === g ? g.capture(a, w, a.equals(w)) : pt(a, w), l.ensure(Wu, n && ((z) => n(z, a))));
	N && q(!0);
};
/** @line 160 */
(fn) => {
	if ((effect2.f & DESTROYED) !== 0 || !is_latest(run3, batch)) return;
	if (sync2 && hydrating) {
		queueMicrotask(() => resolve(fn));
		return;
	}
	resolved = true;
	var target = owner(batch);
	if (sync2) {
		try {
			fn(
				target === null
					? internal_set
					: (source2, v2) =>
							/** @type {Batch} */
							target.capture(source2, v2, source2.equals(v2)),
			);
		} catch (error2) {
			invoke_error_boundary(error2, effect2);
		}
		return;
	}
	if (target !== null) {
		var previous = current_batch;
		restore(target);
		try {
			fn((source2, v2) =>
				/** @type {Batch} */
				target.capture(source2, v2, source2.equals(v2)),
			);
		} catch (error2) {
			invoke_error_boundary(error2, effect2);
		} finally {
			unset_context(false);
			target.flush();
			if (previous?.linked) previous.activate();
		}
		return;
	}
	restore(null);
	if (current_batch === batch) {
		batch.deactivate();
	}
	Batch.ensure();
	try {
		fn(internal_set);
	} catch (error2) {
		invoke_error_boundary(error2, effect2);
	} finally {
		unset_context(false);
		if (!is_flushing_sync) flushSync();
	}
};
/** @line 160 */
(V) => {
	if (!((v.f & 16384) !== 0 || !p(b, g))) {
		if (O && x) {
			queueMicrotask(() => z(V));
			return;
		}
		C = !0;
		var P = y(g);
		if (O) {
			try {
				V(P === null ? pt : (Ye, ht) => P.capture(Ye, ht, Ye.equals(ht)));
			} catch (Ye) {
				De(Ye, v);
			}
			return;
		}
		if (P !== null) {
			var ge = S;
			te(P);
			try {
				V((Ye, ht) => P.capture(Ye, ht, Ye.equals(ht)));
			} catch (Ye) {
				De(Ye, v);
			} finally {
				(St(!1), P.flush(), ge?.linked && ge.activate());
			}
			return;
		}
		(te(null), S === g && g.deactivate(), Ke.ensure());
		try {
			V(pt);
		} catch (Ye) {
			De(Ye, v);
		} finally {
			(St(!1), hr || qt());
		}
	}
};
/** @line 234 */
(v2) => {
	resolve((set2) => {
		set2(value, v2);
		branches.ensure(THEN, then_fn && ((target) => then_fn(target, value)));
	});
};
/** @line 234 */
(V) => {
	z((P) => {
		(P(a, V), l.ensure(Wu, n && ((ge) => n(ge, a))));
	});
};
/** @line 234 */
(t) => {
	e((e) => {
		(e(i, t), s.ensure(1, r && ((e) => r(e, i))));
	});
};
/** @line 240 */
(e) => {
	resolve((set2) => {
		set2(error, e);
		branches.ensure(CATCH, catch_fn && ((target) => catch_fn(target, error)));
		if (!catch_fn) {
			throw e;
		}
	});
};
/** @line 240 */
(V) => {
	z((P) => {
		if ((P(f, V), l.ensure(zd, o && ((ge) => o(ge, f))), !o)) throw V;
	});
};
/** @line 240 */
(t) => {
	e((e) => {
		if ((e(o, t), s.ensure(2, l && ((e) => l(e, o))), !l)) throw t;
	});
};
/** @line 241 */
(set2) => {
	set2(error, e);
	branches.ensure(CATCH, catch_fn && ((target) => catch_fn(target, error)));
	if (!catch_fn) {
		throw e;
	}
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/boundary.js
 * @license MIT
 */
/** @line 161 */
(class {
	#anchor;
	#props;
	#children;
	#effect;
	#hydrate_open;
	#hydrate_failed_content;
	#hydrate_pending_content;
	#hydrate_resolved_content;
	#render;
	static {
		({
			method(node, props, children, transform_error) {
				this.#anchor = node;
				this.#props = props;
				this.#children = (anchor) => {
					var effect2 =
						/** @type {Effect} */
						active_effect;
					effect2.b = this;
					effect2.f |= BOUNDARY_EFFECT;
					children(anchor);
				};
				this.parent = /** @type {Effect} */ active_effect.b;
				this.transform_error = transform_error ?? this.parent?.transform_error ?? ((e) => e);
				this.#effect = block(() => {
					if (hydrating) {
						const comment_data = read_hydration_instruction(
							/** @type {TemplateNode} */
							this.#hydrate_open,
						);
						hydrate_next();
						const server_rendered_pending =
							async_mode_flag && comment_data === HYDRATION_START_ELSE;
						const server_rendered_failed = comment_data.startsWith(HYDRATION_START_FAILED);
						if (server_rendered_failed) {
							const serialized_error = JSON.parse(
								comment_data.slice(HYDRATION_START_FAILED.length),
							);
							this.#hydrate_failed_content(serialized_error);
						} else if (server_rendered_pending) {
							this.#hydrate_pending_content();
						} else {
							this.#hydrate_resolved_content();
						}
					} else {
						this.#render();
					}
					if (async_mode_flag && props.pending) {
						return () => {
							pending_boundaries.delete(this);
						};
					}
				}, flags);
				if (hydrating) {
					this.#anchor = hydrate_node;
				}
			},
		});
	}
});
/** @line 161 */
(class {
	#o;
	#e;
	#a;
	#r;
	#s;
	#_;
	#x;
	#m;
	#p;
	static {
		({
			method(t, r, n, o) {
				((this.#o = t),
					(this.#e = r),
					(this.#a = (i) => {
						var s = v;
						((s.b = this), (s.f |= 128), n(i));
					}),
					(this.parent = v.b),
					(this.transform_error = o ?? this.parent?.transform_error ?? ((i) => i)),
					(this.#r = Re(() => {
						if ($) {
							let i = ur(this.#s);
							pe();
							let s = d && i === "[!";
							if (i.startsWith("[?")) {
								let u = JSON.parse(i.slice("[?".length));
								this.#_(u);
							} else s ? this.#x() : this.#m();
						} else this.#p();
						if (d && r.pending)
							return () => {
								gt.delete(this);
							};
					}, ka)),
					$ && (this.#o = D));
			},
		});
	}
});
/** @line 179 */
(class {
	#hydrate_open;
	#hydrate_failed_content;
	#hydrate_pending_content;
	#hydrate_resolved_content;
	#render;
	static {
		() => {
			if (hydrating) {
				const comment_data = read_hydration_instruction(
					/** @type {TemplateNode} */
					this.#hydrate_open,
				);
				hydrate_next();
				const server_rendered_pending = async_mode_flag && comment_data === HYDRATION_START_ELSE;
				const server_rendered_failed = comment_data.startsWith(HYDRATION_START_FAILED);
				if (server_rendered_failed) {
					const serialized_error = JSON.parse(comment_data.slice(HYDRATION_START_FAILED.length));
					this.#hydrate_failed_content(serialized_error);
				} else if (server_rendered_pending) {
					this.#hydrate_pending_content();
				} else {
					this.#hydrate_resolved_content();
				}
			} else {
				this.#render();
			}
			if (async_mode_flag && props.pending) {
				return () => {
					pending_boundaries.delete(this);
				};
			}
		};
	}
});
/** @line 179 */
(class {
	#s;
	#_;
	#x;
	#m;
	#p;
	static {
		() => {
			if ($) {
				let i = ur(this.#s);
				pe();
				let s = d && i === "[!";
				if (i.startsWith("[?")) {
					let u = JSON.parse(i.slice("[?".length));
					this.#_(u);
				} else s ? this.#x() : this.#m();
			} else this.#p();
			if (d && r.pending)
				return () => {
					gt.delete(this);
				};
		};
	}
});
/** @line 215 */
(class {
	#main_effect;
	#children;
	#anchor;
	static {
		({
			method() {
				var was_hydrating = hydrating;
				try {
					this.#main_effect = branch(() => this.#children(this.#anchor));
				} catch (error) {
					if (was_hydrating) set_hydrating(true);
					this.error(error);
				}
			},
		});
	}
});
/** @line 215 */
(class {
	#i;
	#a;
	#o;
	static {
		({
			method() {
				var t = $;
				try {
					this.#i = fe(() => this.#a(this.#o));
				} catch (r) {
					(t && G(!0), this.error(r));
				}
			},
		});
	}
});
/** @line 230 */
(class {
	#props;
	#create_reset;
	#failed_effect;
	#anchor;
	static {
		({
			method(error) {
				const failed = this.#props.failed;
				const { reset: reset2, invoke_onerror } = this.#create_reset(error);
				queue_micro_task(invoke_onerror);
				if (!failed) return;
				this.#failed_effect = branch(() => {
					failed(
						this.#anchor,
						() => error,
						() => reset2,
					);
				});
			},
		});
	}
});
/** @line 230 */
(class {
	#e;
	#h;
	#n;
	#o;
	static {
		({
			method(t) {
				let r = this.#e.failed,
					{ reset: n, invoke_onerror: o } = this.#h(t);
				(te(o),
					r &&
						(this.#n = fe(() => {
							r(
								this.#o,
								() => t,
								() => n,
							);
						})));
			},
		});
	}
});
/** @line 254 */
(class {
	#is_destroyed;
	#failed_effect;
	#run;
	#render;
	#props;
	#effect;
	static {
		({
			method(error) {
				var did_reset = false;
				var calling_on_error = false;
				const reset2 = () => {
					if (this.#is_destroyed()) return;
					if (did_reset) {
						svelte_boundary_reset_noop();
						return;
					}
					did_reset = true;
					if (calling_on_error) {
						svelte_boundary_reset_onerror();
					}
					if (this.#failed_effect !== null) {
						pause_effect(this.#failed_effect, () => {
							this.#failed_effect = null;
						});
					}
					this.#run(() => {
						this.#render();
					});
				};
				const invoke_onerror = () => {
					if (this.#is_destroyed()) return;
					try {
						calling_on_error = true;
						this.#props.onerror?.(error, reset2);
						calling_on_error = false;
					} catch (err) {
						invoke_error_boundary(err, this.#effect && this.#effect.parent);
					}
				};
				return { reset: reset2, invoke_onerror };
			},
		});
	}
});
/** @line 254 */
(class {
	#l;
	#n;
	#v;
	#p;
	#e;
	#r;
	static {
		({
			method(t) {
				var r = !1,
					n = !1;
				let o = () => {
					if (!this.#l()) {
						if (r) {
							Go();
							return;
						}
						((r = !0),
							n && pi(),
							this.#n !== null &&
								nr(this.#n, () => {
									this.#n = null;
								}),
							this.#v(() => {
								this.#p();
							}));
					}
				};
				return {
					reset: o,
					invoke_onerror: () => {
						if (!this.#l())
							try {
								((n = !0), this.#e.onerror?.(t, o), (n = !1));
							} catch (s) {
								Te(s, this.#r && this.#r.parent);
							}
					},
				};
			},
		});
	}
});
/** @line 258 */
(class {
	#is_destroyed;
	#failed_effect;
	#run;
	#render;
	static {
		() => {
			if (this.#is_destroyed()) return;
			if (did_reset) {
				svelte_boundary_reset_noop();
				return;
			}
			did_reset = true;
			if (calling_on_error) {
				svelte_boundary_reset_onerror();
			}
			if (this.#failed_effect !== null) {
				pause_effect(this.#failed_effect, () => {
					this.#failed_effect = null;
				});
			}
			this.#run(() => {
				this.#render();
			});
		};
	}
});
/** @line 258 */
(class {
	#l;
	#n;
	#v;
	#p;
	static {
		() => {
			if (!this.#l()) {
				if (r) {
					Go();
					return;
				}
				((r = !0),
					n && pi(),
					this.#n !== null &&
						nr(this.#n, () => {
							this.#n = null;
						}),
					this.#v(() => {
						this.#p();
					}));
			}
		};
	}
});
/** @line 283 */
(class {
	#is_destroyed;
	#props;
	#effect;
	static {
		() => {
			if (this.#is_destroyed()) return;
			try {
				calling_on_error = true;
				this.#props.onerror?.(error, reset2);
				calling_on_error = false;
			} catch (err) {
				invoke_error_boundary(err, this.#effect && this.#effect.parent);
			}
		};
	}
});
/** @line 283 */
(class {
	#l;
	#e;
	#r;
	static {
		() => {
			if (!this.#l())
				try {
					((n = !0), this.#e.onerror?.(t, o), (n = !1));
				} catch (s) {
					Te(s, this.#r && this.#r.parent);
				}
		};
	}
});
/** @line 283 */
(class {
	#I;
	#C;
	#z;
	static {
		() => {
			if (!this.#I())
				try {
					((r = !0), this.#C.onerror?.(e, n), (r = !1));
				} catch (e) {
					tl(e, this.#z && this.#z.parent);
				}
		};
	}
});
/** @line 302 */
(class {
	#props;
	#pending_effect;
	#anchor;
	#is_destroyed;
	#effect;
	#offscreen_fragment;
	#main_effect;
	#run;
	#children;
	static {
		({
			method() {
				const pending2 = this.#props.pending;
				if (!async_mode_flag || !pending2) return;
				this.is_pending = true;
				this.#pending_effect = branch(() => pending2(this.#anchor));
				queue_micro_task(() => {
					if (this.#is_destroyed()) return;
					var previous_renderer = custom_renderers_flag ? push_renderer(this.#effect.r) : null;
					var fragment = (this.#offscreen_fragment = create_fragment());
					var anchor = create_anchor();
					append_child(fragment, anchor);
					try {
						this.#main_effect = this.#run(() => branch(() => this.#children(anchor)));
						var batch = Batch.ensure();
						if (!async_mode_flag || this.is_ready(batch)) {
							this.reveal();
						} else {
							pending_boundaries.add(this);
						}
					} catch (error) {
						try {
							this.error(error);
						} catch (error2) {
							invoke_error_boundary(error2, this.#effect.parent);
						}
					} finally {
						if (custom_renderers_flag) pop_renderer(previous_renderer);
					}
				});
			},
		});
	}
});
/** @line 302 */
(class {
	#e;
	#t;
	#o;
	#l;
	#r;
	#f;
	#i;
	#v;
	#a;
	static {
		({
			method() {
				let t = this.#e.pending;
				!d ||
					!t ||
					((this.is_pending = !0),
					(this.#t = fe(() => t(this.#o))),
					te(() => {
						if (!this.#l()) {
							var r = I ? se(this.#r.r) : null,
								n = (this.#f = tr()),
								o = Be();
							xe(n, o);
							try {
								this.#i = this.#v(() => fe(() => this.#a(o)));
								var i = ie.ensure();
								!d || this.is_ready(i) ? this.reveal() : gt.add(this);
							} catch (s) {
								try {
									this.error(s);
								} catch (a) {
									Te(a, this.#r.parent);
								}
							} finally {
								I && ae(r);
							}
						}
					}));
			},
		});
	}
});
/** @line 309 */
(class {
	#is_destroyed;
	#effect;
	#offscreen_fragment;
	#main_effect;
	#run;
	#children;
	static {
		() => {
			if (this.#is_destroyed()) return;
			var previous_renderer = custom_renderers_flag ? push_renderer(this.#effect.r) : null;
			var fragment = (this.#offscreen_fragment = create_fragment());
			var anchor = create_anchor();
			append_child(fragment, anchor);
			try {
				this.#main_effect = this.#run(() => branch(() => this.#children(anchor)));
				var batch = Batch.ensure();
				if (!async_mode_flag || this.is_ready(batch)) {
					this.reveal();
				} else {
					pending_boundaries.add(this);
				}
			} catch (error) {
				try {
					this.error(error);
				} catch (error2) {
					invoke_error_boundary(error2, this.#effect.parent);
				}
			} finally {
				if (custom_renderers_flag) pop_renderer(previous_renderer);
			}
		};
	}
});
/** @line 309 */
(class {
	#l;
	#r;
	#f;
	#i;
	#v;
	#a;
	static {
		() => {
			if (!this.#l()) {
				var r = I ? se(this.#r.r) : null,
					n = (this.#f = tr()),
					o = Be();
				xe(n, o);
				try {
					this.#i = this.#v(() => fe(() => this.#a(o)));
					var i = ie.ensure();
					!d || this.is_ready(i) ? this.reveal() : gt.add(this);
				} catch (s) {
					try {
						this.error(s);
					} catch (a) {
						Te(a, this.#r.parent);
					}
				} finally {
					I && ae(r);
				}
			}
		};
	}
});
/** @line 340 */
(class {
	#main_effect;
	#children;
	#anchor;
	#props;
	#offscreen_fragment;
	#pending_effect;
	static {
		({
			method() {
				try {
					this.local_pending_count = 0;
					this.#main_effect = branch(() => {
						this.#children(this.#anchor);
					});
					const pending2 = async_mode_flag ? this.#props.pending : void 0;
					var batch = Batch.ensure();
					if (pending2 && !this.is_ready(batch)) {
						this.is_pending = true;
						var fragment = (this.#offscreen_fragment = create_fragment());
						move_effect(this.#main_effect, fragment);
						this.#pending_effect = branch(() => pending2(this.#anchor));
						pending_boundaries.add(this);
					}
				} catch (error) {
					this.error(error);
				}
			},
		});
	}
});
/** @line 340 */
(class {
	#i;
	#a;
	#o;
	#e;
	#f;
	#t;
	static {
		({
			method() {
				try {
					((this.local_pending_count = 0),
						(this.#i = fe(() => {
							this.#a(this.#o);
						})));
					let n = d ? this.#e.pending : void 0;
					var t = ie.ensure();
					if (n && !this.is_ready(t)) {
						this.is_pending = !0;
						var r = (this.#f = tr());
						(dn(this.#i, r), (this.#t = fe(() => n(this.#o))), gt.add(this));
					}
				} catch (n) {
					this.error(n);
				}
			},
		});
	}
});
/** @line 381 */
(class {
	#effect;
	static {
		({
			method(fn) {
				var previous_effect = active_effect;
				var previous_reaction = active_reaction;
				var previous_ctx = component_context;
				set_active_effect(this.#effect);
				set_active_reaction(this.#effect);
				set_component_context(this.#effect.ctx);
				var previous_renderer = custom_renderers_flag ? push_renderer(this.#effect.r) : null;
				try {
					return Batch.ensure().with_view(fn);
				} finally {
					set_active_effect(previous_effect);
					set_active_reaction(previous_reaction);
					set_component_context(previous_ctx);
					if (custom_renderers_flag) pop_renderer(previous_renderer);
				}
			},
		});
	}
});
/** @line 381 */
(class {
	#r;
	static {
		({
			method(t) {
				var r = v,
					n = x,
					o = w;
				(le(this.#r), re(this.#r), St(this.#r.ctx));
				var i = I ? se(this.#r.r) : null;
				try {
					return ie.ensure().with_view(t);
				} finally {
					(le(r), re(n), St(o), I && ae(i));
				}
			},
		});
	}
});
/** @line 411 */
(class {
	#pending_effect;
	#offscreen_fragment;
	#effect;
	#anchor;
	static {
		({
			method() {
				this.is_pending = false;
				if (async_mode_flag) pending_boundaries.delete(this);
				if (this.#pending_effect) {
					pause_effect(this.#pending_effect, () => {
						this.#pending_effect = null;
					});
				}
				if (this.#offscreen_fragment) {
					var previous_renderer = custom_renderers_flag ? push_renderer(this.#effect.r) : null;
					try {
						insert_before(this.#anchor, this.#offscreen_fragment);
						this.#offscreen_fragment = null;
					} finally {
						if (custom_renderers_flag) pop_renderer(previous_renderer);
					}
				}
			},
		});
	}
});
/** @line 411 */
(class {
	#t;
	#f;
	#r;
	#o;
	static {
		({
			method() {
				if (
					((this.is_pending = !1),
					d && gt.delete(this),
					this.#t &&
						nr(this.#t, () => {
							this.#t = null;
						}),
					this.#f)
				) {
					var t = I ? se(this.#r.r) : null;
					try {
						(Me(this.#o, this.#f), (this.#f = null));
					} finally {
						I && ae(t);
					}
				}
			},
		});
	}
});
/** @line 411 */
(class {
	#j;
	#D;
	#A;
	static {
		({
			method() {
				((this.is_pending = !1),
					this.#j &&
						tp(this.#j, () => {
							this.#j = null;
						}),
					this.#D && (tt(this.#A, this.#D), (this.#D = null)));
			},
		});
	}
});
/** @line 436 */
(class {
	#effects;
	static {
		({
			method(queue) {
				for (const effect2 of this.#effects) {
					set_signal_status(effect2, DIRTY);
					queue.push(effect2);
				}
				this.#effects.length = 0;
			},
		});
	}
});
/** @line 450 */
(class {
	#pending_count_update_queued;
	static {
		({
			method(d) {
				if (!async_mode_flag) return;
				this.local_pending_count += d;
				if (!this.effect_pending || this.#pending_count_update_queued) return;
				this.#pending_count_update_queued = true;
				queue_micro_task(() => {
					this.#pending_count_update_queued = false;
					if (this.effect_pending) {
						internal_set(this.effect_pending, this.local_pending_count);
					}
				});
			},
		});
	}
});
/** @line 450 */
(class {
	#d;
	static {
		({
			method(t) {
				d &&
					((this.local_pending_count += t),
					!(!this.effect_pending || this.#d) &&
						((this.#d = !0),
						te(() => {
							((this.#d = !1),
								this.effect_pending && Dt(this.effect_pending, this.local_pending_count));
						})));
			},
		});
	}
});
/** @line 467 */
(class {
	#props;
	#main_effect;
	#pending_effect;
	#failed_effect;
	#is_destroyed;
	#handle_error;
	static {
		({
			method(error) {
				if (error === HYDRATION_ERROR) {
					throw error;
				}
				if (!boundaries_used || (!this.#props.onerror && !this.#props.failed)) {
					throw error;
				}
				if (async_mode_flag && current_batch?.is_fork) {
					if (this.#main_effect) current_batch.skip_effect(this.#main_effect);
					if (this.#pending_effect) current_batch.skip_effect(this.#pending_effect);
					if (this.#failed_effect) current_batch.skip_effect(this.#failed_effect);
					current_batch.oncommit(() => {
						if (!this.#is_destroyed()) this.#handle_error(error);
					});
				} else {
					this.#handle_error(error);
				}
			},
		});
	}
});
/** @line 467 */
(class {
	#e;
	#i;
	#t;
	#n;
	#l;
	#g;
	static {
		({
			method(t) {
				if (t === $e || !ws || (!this.#e.onerror && !this.#e.failed)) throw t;
				d && E?.is_fork
					? (this.#i && E.skip_effect(this.#i),
						this.#t && E.skip_effect(this.#t),
						this.#n && E.skip_effect(this.#n),
						E.oncommit(() => {
							this.#l() || this.#g(t);
						}))
					: this.#g(t);
			},
		});
	}
});
/** @line 495 */
(class {
	#main_effect;
	#pending_effect;
	#failed_effect;
	#hydrate_open;
	#props;
	#is_destroyed;
	#create_reset;
	#run;
	#anchor;
	#effect;
	static {
		({
			method(error) {
				if (!boundaries_used) return;
				if (async_mode_flag && this.is_pending) {
					this.is_pending = false;
					pending_boundaries.delete(this);
				}
				if (this.#main_effect) {
					destroy_effect(this.#main_effect);
					this.#main_effect = null;
				}
				if (this.#pending_effect) {
					destroy_effect(this.#pending_effect);
					this.#pending_effect = null;
				}
				if (this.#failed_effect) {
					destroy_effect(this.#failed_effect);
					this.#failed_effect = null;
				}
				if (hydrating) {
					set_hydrate_node(
						/** @type {TemplateNode} */
						this.#hydrate_open,
					);
					next();
					set_hydrate_node(skip_nodes());
				}
				let failed = this.#props.failed;
				const handle_error_result = (transformed_error) => {
					if (this.#is_destroyed()) return;
					const { reset: reset2, invoke_onerror } = this.#create_reset(transformed_error);
					invoke_onerror();
					if (failed && !this.#is_destroyed()) {
						this.#failed_effect = this.#run(() => {
							try {
								return branch(() => {
									var effect2 =
										/** @type {Effect} */
										active_effect;
									effect2.b = this;
									effect2.f |= BOUNDARY_EFFECT;
									failed(
										this.#anchor,
										() => transformed_error,
										() => reset2,
									);
								});
							} catch (error2) {
								invoke_error_boundary(
									error2,
									/** @type {Effect} */
									this.#effect.parent,
								);
								return null;
							}
						});
					}
				};
				queue_micro_task(() => {
					if (this.#is_destroyed()) return;
					var result;
					try {
						result = this.transform_error(error);
					} catch (e) {
						invoke_error_boundary(e, this.#effect && this.#effect.parent);
						return;
					}
					if (
						result !== null &&
						typeof result === "object" &&
						typeof (/** @type {any} */ result.then) === "function"
					) {
						result.then(
							handle_error_result,
							/** @param {unknown} e */
							(e) => invoke_error_boundary(e, this.#effect && this.#effect.parent),
						);
					} else {
						handle_error_result(result);
					}
				});
			},
		});
	}
});
/** @line 495 */
(class {
	#i;
	#t;
	#n;
	#s;
	#e;
	#l;
	#h;
	#v;
	#o;
	#r;
	static {
		({
			method(t) {
				if (!ws) return;
				(d && this.is_pending && ((this.is_pending = !1), gt.delete(this)),
					this.#i && (Q(this.#i), (this.#i = null)),
					this.#t && (Q(this.#t), (this.#t = null)),
					this.#n && (Q(this.#n), (this.#n = null)),
					$ && (W(this.#s), Cn(), W(Et())));
				let r = this.#e.failed,
					n = (o) => {
						if (this.#l()) return;
						let { reset: i, invoke_onerror: s } = this.#h(o);
						(s(),
							r &&
								!this.#l() &&
								(this.#n = this.#v(() => {
									try {
										return fe(() => {
											var a = v;
											((a.b = this),
												(a.f |= 128),
												r(
													this.#o,
													() => o,
													() => i,
												));
										});
									} catch (a) {
										return (Te(a, this.#r.parent), null);
									}
								})));
					};
				te(() => {
					if (!this.#l()) {
						var o;
						try {
							o = this.transform_error(t);
						} catch (i) {
							Te(i, this.#r && this.#r.parent);
							return;
						}
						o !== null && typeof o == "object" && typeof o.then == "function"
							? o.then(n, (i) => Te(i, this.#r && this.#r.parent))
							: n(o);
					}
				});
			},
		});
	}
});
/** @line 529 */
(class {
	#is_destroyed;
	#create_reset;
	#failed_effect;
	#run;
	#anchor;
	#effect;
	static {
		(transformed_error) => {
			if (this.#is_destroyed()) return;
			const { reset: reset2, invoke_onerror } = this.#create_reset(transformed_error);
			invoke_onerror();
			if (failed && !this.#is_destroyed()) {
				this.#failed_effect = this.#run(() => {
					try {
						return branch(() => {
							var effect2 =
								/** @type {Effect} */
								active_effect;
							effect2.b = this;
							effect2.f |= BOUNDARY_EFFECT;
							failed(
								this.#anchor,
								() => transformed_error,
								() => reset2,
							);
						});
					} catch (error2) {
						invoke_error_boundary(
							error2,
							/** @type {Effect} */
							this.#effect.parent,
						);
						return null;
					}
				});
			}
		};
	}
});
/** @line 529 */
(class {
	#l;
	#h;
	#n;
	#v;
	#o;
	#r;
	static {
		(o) => {
			if (this.#l()) return;
			let { reset: i, invoke_onerror: s } = this.#h(o);
			(s(),
				r &&
					!this.#l() &&
					(this.#n = this.#v(() => {
						try {
							return fe(() => {
								var a = v;
								((a.b = this),
									(a.f |= 128),
									r(
										this.#o,
										() => o,
										() => i,
									));
							});
						} catch (a) {
							return (Te(a, this.#r.parent), null);
						}
					})));
		};
	}
});
/** @line 537 */
(class {
	#anchor;
	#effect;
	static {
		() => {
			try {
				return branch(() => {
					var effect2 =
						/** @type {Effect} */
						active_effect;
					effect2.b = this;
					effect2.f |= BOUNDARY_EFFECT;
					failed(
						this.#anchor,
						() => transformed_error,
						() => reset2,
					);
				});
			} catch (error2) {
				invoke_error_boundary(
					error2,
					/** @type {Effect} */
					this.#effect.parent,
				);
				return null;
			}
		};
	}
});
/** @line 537 */
(class {
	#o;
	#r;
	static {
		() => {
			try {
				return fe(() => {
					var a = v;
					((a.b = this),
						(a.f |= 128),
						r(
							this.#o,
							() => o,
							() => i,
						));
				});
			} catch (a) {
				return (Te(a, this.#r.parent), null);
			}
		};
	}
});
/** @line 539 */
(class {
	#anchor;
	static {
		() => {
			var effect2 =
				/** @type {Effect} */
				active_effect;
			effect2.b = this;
			effect2.f |= BOUNDARY_EFFECT;
			failed(
				this.#anchor,
				() => transformed_error,
				() => reset2,
			);
		};
	}
});
/** @line 561 */
(class {
	#is_destroyed;
	#effect;
	static {
		() => {
			if (this.#is_destroyed()) return;
			var result;
			try {
				result = this.transform_error(error);
			} catch (e) {
				invoke_error_boundary(e, this.#effect && this.#effect.parent);
				return;
			}
			if (
				result !== null &&
				typeof result === "object" &&
				typeof (/** @type {any} */ result.then) === "function"
			) {
				result.then(
					handle_error_result,
					/** @param {unknown} e */
					(e) => invoke_error_boundary(e, this.#effect && this.#effect.parent),
				);
			} else {
				handle_error_result(result);
			}
		};
	}
});
/** @line 561 */
(class {
	#l;
	#r;
	static {
		() => {
			if (!this.#l()) {
				var o;
				try {
					o = this.transform_error(t);
				} catch (i) {
					Te(i, this.#r && this.#r.parent);
					return;
				}
				o !== null && typeof o == "object" && typeof o.then == "function"
					? o.then(n, (i) => Te(i, this.#r && this.#r.parent))
					: n(o);
			}
		};
	}
});
/** @line 161 */
(class {
	#t;
	#e;
	#i;
	#o;
	#r;
	#_;
	#x;
	#m;
	#p;
	static {
		({
			method(t, r, n, o) {
				((this.#t = t),
					(this.#e = r),
					(this.#i = (i) => {
						var s = E;
						((s.b = this), (s.f |= 128), n(i));
					}),
					(this.parent = E.b),
					(this.transform_error = o ?? this.parent?.transform_error ?? ((i) => i)),
					(this.#o = xe(() => {
						if (x) {
							let i = vr(this.#r);
							se();
							let s = $ && i === "[!";
							if (i.startsWith("[?")) {
								let f = JSON.parse(i.slice("[?".length));
								this.#_(f);
							} else s ? this.#x() : this.#m();
						} else this.#p();
						if ($ && r.pending)
							return () => {
								Er.delete(this);
							};
					}, Yd)),
					x && (this.#t = k));
			},
		});
	}
});
/** @line 179 */
(class {
	#r;
	#_;
	#x;
	#m;
	#p;
	static {
		() => {
			if (x) {
				let i = vr(this.#r);
				se();
				let s = $ && i === "[!";
				if (i.startsWith("[?")) {
					let f = JSON.parse(i.slice("[?".length));
					this.#_(f);
				} else s ? this.#x() : this.#m();
			} else this.#p();
			if ($ && r.pending)
				return () => {
					Er.delete(this);
				};
		};
	}
});
/** @line 215 */
(class {
	#a;
	#i;
	#t;
	static {
		({
			method() {
				var t = x;
				try {
					this.#a = ie(() => this.#i(this.#t));
				} catch (r) {
					(t && q(!0), this.error(r));
				}
			},
		});
	}
});
/** @line 230 */
(class {
	#e;
	#h;
	#s;
	#t;
	static {
		({
			method(t) {
				let r = this.#e.failed,
					{ reset: n, invoke_onerror: o } = this.#h(t);
				(oe(o),
					r &&
						(this.#s = ie(() => {
							r(
								this.#t,
								() => t,
								() => n,
							);
						})));
			},
		});
	}
});
/** @line 254 */
(class {
	#l;
	#s;
	#v;
	#p;
	#e;
	#o;
	static {
		({
			method(t) {
				var r = !1,
					n = !1;
				let o = () => {
					if (!this.#l()) {
						if (r) {
							Za();
							return;
						}
						((r = !0),
							n && kf(),
							this.#s !== null &&
								sr(this.#s, () => {
									this.#s = null;
								}),
							this.#v(() => {
								this.#p();
							}));
					}
				};
				return {
					reset: o,
					invoke_onerror: () => {
						if (!this.#l())
							try {
								((n = !0), this.#e.onerror?.(t, o), (n = !1));
							} catch (s) {
								De(s, this.#o && this.#o.parent);
							}
					},
				};
			},
		});
	}
});
/** @line 258 */
(class {
	#l;
	#s;
	#v;
	#p;
	static {
		() => {
			if (!this.#l()) {
				if (r) {
					Za();
					return;
				}
				((r = !0),
					n && kf(),
					this.#s !== null &&
						sr(this.#s, () => {
							this.#s = null;
						}),
					this.#v(() => {
						this.#p();
					}));
			}
		};
	}
});
/** @line 283 */
(class {
	#l;
	#e;
	#o;
	static {
		() => {
			if (!this.#l())
				try {
					((n = !0), this.#e.onerror?.(t, o), (n = !1));
				} catch (s) {
					De(s, this.#o && this.#o.parent);
				}
		};
	}
});
/** @line 283 */
(class {
	#G;
	#q;
	#R;
	static {
		() => {
			if (!this.#G())
				try {
					((n = !0), this.#q.onerror?.(e, r), (n = !1));
				} catch (e) {
					n2(e, this.#R && this.#R.parent);
				}
		};
	}
});
/** @line 302 */
(class {
	#e;
	#n;
	#t;
	#l;
	#o;
	#f;
	#a;
	#v;
	#i;
	static {
		({
			method() {
				let t = this.#e.pending;
				!$ ||
					!t ||
					((this.is_pending = !0),
					(this.#n = ie(() => t(this.#t))),
					oe(() => {
						if (!this.#l()) {
							var r = U ? pe(this.#o.r) : null,
								n = (this.#f = mt()),
								o = be();
							W(n, o);
							try {
								this.#a = this.#v(() => ie(() => this.#i(o)));
								var i = Ke.ensure();
								!$ || this.is_ready(i) ? this.reveal() : Er.add(this);
							} catch (s) {
								try {
									this.error(s);
								} catch (a) {
									De(a, this.#o.parent);
								}
							} finally {
								U && ve(r);
							}
						}
					}));
			},
		});
	}
});
/** @line 309 */
(class {
	#l;
	#o;
	#f;
	#a;
	#v;
	#i;
	static {
		() => {
			if (!this.#l()) {
				var r = U ? pe(this.#o.r) : null,
					n = (this.#f = mt()),
					o = be();
				W(n, o);
				try {
					this.#a = this.#v(() => ie(() => this.#i(o)));
					var i = Ke.ensure();
					!$ || this.is_ready(i) ? this.reveal() : Er.add(this);
				} catch (s) {
					try {
						this.error(s);
					} catch (a) {
						De(a, this.#o.parent);
					}
				} finally {
					U && ve(r);
				}
			}
		};
	}
});
/** @line 340 */
(class {
	#a;
	#i;
	#t;
	#e;
	#f;
	#n;
	static {
		({
			method() {
				try {
					((this.local_pending_count = 0),
						(this.#a = ie(() => {
							this.#i(this.#t);
						})));
					let n = $ ? this.#e.pending : void 0;
					var t = Ke.ensure();
					if (n && !this.is_ready(t)) {
						this.is_pending = !0;
						var r = (this.#f = mt());
						($n(this.#a, r), (this.#n = ie(() => n(this.#t))), Er.add(this));
					}
				} catch (n) {
					this.error(n);
				}
			},
		});
	}
});
/** @line 381 */
(class {
	#o;
	static {
		({
			method(t) {
				var r = E,
					n = A,
					o = M;
				(ce(this.#o), Te(this.#o), Xt(this.#o.ctx));
				var i = U ? pe(this.#o.r) : null;
				try {
					return Ke.ensure().with_view(t);
				} finally {
					(ce(r), Te(n), Xt(o), U && ve(i));
				}
			},
		});
	}
});
/** @line 411 */
(class {
	#n;
	#f;
	#o;
	#t;
	static {
		({
			method() {
				if (
					((this.is_pending = !1),
					$ && Er.delete(this),
					this.#n &&
						sr(this.#n, () => {
							this.#n = null;
						}),
					this.#f)
				) {
					var t = U ? pe(this.#o.r) : null;
					try {
						(Ee(this.#t, this.#f), (this.#f = null));
					} finally {
						U && ve(t);
					}
				}
			},
		});
	}
});
/** @line 411 */
(class {
	#V;
	#W;
	#L;
	static {
		({
			method() {
				((this.is_pending = !1),
					this.#V &&
						ry(this.#V, () => {
							this.#V = null;
						}),
					this.#W && (nz(this.#L, this.#W), (this.#W = null)));
			},
		});
	}
});
/** @line 467 */
(class {
	#e;
	#a;
	#n;
	#s;
	#l;
	#g;
	static {
		({
			method(t) {
				if (t === Ze || !zs || (!this.#e.onerror && !this.#e.failed)) throw t;
				$ && S?.is_fork
					? (this.#a && S.skip_effect(this.#a),
						this.#n && S.skip_effect(this.#n),
						this.#s && S.skip_effect(this.#s),
						S.oncommit(() => {
							this.#l() || this.#g(t);
						}))
					: this.#g(t);
			},
		});
	}
});
/** @line 467 */
(class {
	#q;
	#Z;
	static {
		({
			method(e) {
				if (e === o || !l6 || (!this.#q.onerror && !this.#q.failed)) throw e;
				this.#Z(e);
			},
		});
	}
});
/** @line 495 */
(class {
	#a;
	#n;
	#s;
	#r;
	#e;
	#l;
	#h;
	#v;
	#t;
	#o;
	static {
		({
			method(t) {
				if (!zs) return;
				($ && this.is_pending && ((this.is_pending = !1), Er.delete(this)),
					this.#a && (fe(this.#a), (this.#a = null)),
					this.#n && (fe(this.#n), (this.#n = null)),
					this.#s && (fe(this.#s), (this.#s = null)),
					x && (I(this.#r), Oo(), I(it())));
				let r = this.#e.failed,
					n = (o) => {
						if (this.#l()) return;
						let { reset: i, invoke_onerror: s } = this.#h(o);
						(s(),
							r &&
								!this.#l() &&
								(this.#s = this.#v(() => {
									try {
										return ie(() => {
											var a = E;
											((a.b = this),
												(a.f |= 128),
												r(
													this.#t,
													() => o,
													() => i,
												));
										});
									} catch (a) {
										return (De(a, this.#o.parent), null);
									}
								})));
					};
				oe(() => {
					if (!this.#l()) {
						var o;
						try {
							o = this.transform_error(t);
						} catch (i) {
							De(i, this.#o && this.#o.parent);
							return;
						}
						o !== null && typeof o == "object" && typeof o.then == "function"
							? o.then(n, (i) => De(i, this.#o && this.#o.parent))
							: n(o);
					}
				});
			},
		});
	}
});
/** @line 529 */
(class {
	#l;
	#h;
	#s;
	#v;
	#t;
	#o;
	static {
		(o) => {
			if (this.#l()) return;
			let { reset: i, invoke_onerror: s } = this.#h(o);
			(s(),
				r &&
					!this.#l() &&
					(this.#s = this.#v(() => {
						try {
							return ie(() => {
								var a = E;
								((a.b = this),
									(a.f |= 128),
									r(
										this.#t,
										() => o,
										() => i,
									));
							});
						} catch (a) {
							return (De(a, this.#o.parent), null);
						}
					})));
		};
	}
});
/** @line 537 */
(class {
	#t;
	#o;
	static {
		() => {
			try {
				return ie(() => {
					var a = E;
					((a.b = this),
						(a.f |= 128),
						r(
							this.#t,
							() => o,
							() => i,
						));
				});
			} catch (a) {
				return (De(a, this.#o.parent), null);
			}
		};
	}
});
/** @line 561 */
(class {
	#l;
	#o;
	static {
		() => {
			if (!this.#l()) {
				var o;
				try {
					o = this.transform_error(t);
				} catch (i) {
					De(i, this.#o && this.#o.parent);
					return;
				}
				o !== null && typeof o == "object" && typeof o.then == "function"
					? o.then(n, (i) => De(i, this.#o && this.#o.parent))
					: n(o);
			}
		};
	}
});
/** @line 561 */
(class {
	#G;
	#R;
	static {
		() => {
			var t;
			if (!this.#G()) {
				try {
					t = this.transform_error(e);
				} catch (e) {
					n2(e, this.#R && this.#R.parent);
					return;
				}
				null !== t && "object" == typeof t && "function" == typeof t.then
					? t.then(n, (e) => n2(e, this.#R && this.#R.parent))
					: n(t);
			}
		};
	}
});
/** @line 593 */
(function pending() {
	if (active_effect === null) {
		effect_pending_outside_reaction();
	}
	const boundary2 = active_effect.b;
	if (boundary2 === null) {
		return 0;
	}
	boundary2.effect_pending_subscriber ??= createSubscriber(() => {
		boundary2.effect_pending = source(boundary2.local_pending_count);
		if (dev_fallback_default) {
			tag(boundary2.effect_pending, "$effect.pending()");
		}
		return () => {
			boundary2.effect_pending = null;
		};
	});
	boundary2.effect_pending_subscriber();
	return get(
		/** @type {Source<number>} */
		boundary2.effect_pending,
	);
});
/** @line 593 */
(function gu() {
	E === null && mf();
	let e = E.b;
	return e === null
		? 0
		: ((e.effect_pending_subscriber ??= mu(
				() => (
					(e.effect_pending = ye(e.local_pending_count)),
					_ && rt(e.effect_pending, "$effect.pending()"),
					() => {
						e.effect_pending = null;
					}
				),
			)),
			e.effect_pending_subscriber(),
			R(e.effect_pending));
});
/** @line 607 */
() => {
	boundary2.effect_pending = source(boundary2.local_pending_count);
	if (dev_fallback_default) {
		tag(boundary2.effect_pending, "$effect.pending()");
	}
	return () => {
		boundary2.effect_pending = null;
	};
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/branches.js
 * @license MIT
 */
/** @line 104 */
(class {
	#batches;
	#discard;
	#renderer;
	#onscreen;
	#outroing;
	#offscreen;
	#transition;
	static {
		({
			method(block2, batch) {
				if (!this.#batches.has(batch)) return;
				if (block2 && batch.is_skipped(block2)) {
					set_signal_status(block2, DIRTY);
					this.#discard(batch);
					return;
				}
				var previous_renderer = custom_renderers_flag ? push_renderer(this.#renderer) : null;
				try {
					var key2 =
						/** @type {Key} */
						this.#batches.get(batch);
					var onscreen = this.#onscreen.get(key2);
					if (onscreen) {
						resume_effect(onscreen);
						this.#outroing.delete(key2);
					} else {
						var offscreen = this.#offscreen.get(key2);
						if (offscreen) {
							this.#onscreen.set(key2, offscreen.effect);
							this.#offscreen.delete(key2);
							if (dev_fallback_default) {
								get_last_child(offscreen.fragment)[HMR_ANCHOR] = this.anchor;
							}
							remove_node(
								/** @type {ChildNode} */
								get_last_child(offscreen.fragment),
							);
							insert_before(this.anchor, offscreen.fragment);
							onscreen = offscreen.effect;
							onscreen.f &= ~EFFECT_OFFSCREEN;
							resume_effect(onscreen);
						}
					}
					this.#discard(batch);
					for (const [k, effect2] of this.#onscreen) {
						if (k === key2 || this.#outroing.has(k)) continue;
						const on_destroy = () => {
							const keys = Array.from(this.#batches.values());
							if (keys.includes(k)) {
								var fragment = create_fragment();
								move_effect(effect2, fragment);
								effect2.f |= EFFECT_OFFSCREEN;
								resume_effect(effect2);
								append_child(fragment, create_anchor());
								this.#offscreen.set(k, { effect: effect2, fragment });
							} else {
								destroy_effect(effect2);
							}
							this.#outroing.delete(k);
							this.#onscreen.delete(k);
						};
						if (this.#transition || !onscreen) {
							this.#outroing.add(k);
							pause_effect(effect2, on_destroy, false);
						} else {
							on_destroy();
						}
					}
				} finally {
					if (custom_renderers_flag) pop_renderer(previous_renderer);
				}
			},
		});
	}
});
/** @line 104 */
(class {
	#t;
	#f;
	#a;
	#r;
	#i;
	#e;
	#o;
	static {
		({
			method(t, r) {
				if (this.#t.has(r)) {
					if (t && r.is_skipped(t)) {
						(ee(t, 2048), this.#f(r));
						return;
					}
					var n = U ? pe(this.#a) : null;
					try {
						var o = this.#t.get(r),
							i = this.#r.get(o);
						if (i) (Ut(i), this.#i.delete(o));
						else {
							var s = this.#e.get(o);
							s &&
								(this.#r.set(o, s.effect),
								this.#e.delete(o),
								_ && (ot(s.fragment)[Ro] = this.anchor),
								st(ot(s.fragment)),
								Ee(this.anchor, s.fragment),
								(i = s.effect),
								(i.f &= -268435457),
								Ut(i));
						}
						this.#f(r);
						for (let [a, f] of this.#r) {
							if (a === o || this.#i.has(a)) continue;
							let l = () => {
								if (Array.from(this.#t.values()).includes(a)) {
									var u = mt();
									($n(f, u),
										(f.f |= 268435456),
										Ut(f),
										W(u, be()),
										this.#e.set(a, { effect: f, fragment: u }));
								} else fe(f);
								(this.#i.delete(a), this.#r.delete(a));
							};
							this.#o || !i ? (this.#i.add(a), sr(f, l, !1)) : l();
						}
					} finally {
						U && ve(n);
					}
				}
			},
		});
	}
});
/** @line 161 */
(class {
	#batches;
	#offscreen;
	#outroing;
	#onscreen;
	static {
		() => {
			const keys = Array.from(this.#batches.values());
			if (keys.includes(k)) {
				var fragment = create_fragment();
				move_effect(effect2, fragment);
				effect2.f |= EFFECT_OFFSCREEN;
				resume_effect(effect2);
				append_child(fragment, create_anchor());
				this.#offscreen.set(k, { effect: effect2, fragment });
			} else {
				destroy_effect(effect2);
			}
			this.#outroing.delete(k);
			this.#onscreen.delete(k);
		};
	}
});
/** @line 161 */
(class {
	#t;
	#e;
	#i;
	#r;
	static {
		() => {
			if (Array.from(this.#t.values()).includes(a)) {
				var u = mt();
				($n(f, u),
					(f.f |= 268435456),
					Ut(f),
					W(u, be()),
					this.#e.set(a, { effect: f, fragment: u }));
			} else fe(f);
			(this.#i.delete(a), this.#r.delete(a));
		};
	}
});
/** @line 197 */
(class {
	#batches;
	#offscreen;
	static {
		(batch) => {
			for (const b of this.#batches.keys()) {
				if (b === batch || !b.linked) this.#batches.delete(b);
			}
			const keys = Array.from(this.#batches.values());
			for (const [k, branch2] of this.#offscreen) {
				if (!keys.includes(k)) {
					destroy_effect(branch2.effect);
					this.#offscreen.delete(k);
				}
			}
		};
	}
});
/** @line 197 */
(class {
	#t;
	#e;
	static {
		(t) => {
			for (let n of this.#t.keys()) (n === t || !n.linked) && this.#t.delete(n);
			let r = Array.from(this.#t.values());
			for (let [n, o] of this.#e) r.includes(n) || (fe(o.effect), this.#e.delete(n));
		};
	}
});
/** @line 197 */
(class {
	#Q;
	#et;
	static {
		(e) => {
			for (let t of this.#Q.keys()) (t !== e && t.linked) || this.#Q.delete(t);
			let t = Array.from(this.#Q.values());
			for (let [e, n] of this.#et) t.includes(e) || (r_(n.effect), this.#et.delete(e));
		};
	}
});
/** @line 218 */
(class {
	#onscreen;
	#offscreen;
	#batches;
	#oncommit;
	#commit;
	#discard;
	static {
		({
			method(key2, fn) {
				var batch =
					/** @type {Batch} */
					current_batch;
				var defer = should_defer_append();
				if (fn && !this.#onscreen.has(key2) && !this.#offscreen.has(key2)) {
					if (defer) {
						var fragment = create_fragment();
						var target = create_anchor();
						append_child(fragment, target);
						var effect2 = branch(() => fn(target));
						effect2.f |= EFFECT_OFFSCREEN;
						batch.unskip_new_effect(effect2);
						this.#offscreen.set(key2, { effect: effect2, fragment });
					} else {
						this.#onscreen.set(
							key2,
							branch(() => fn(this.anchor)),
						);
					}
				}
				this.#batches.set(batch, key2);
				if (hydrating) {
					this.anchor = hydrate_node;
				}
				if (defer || (async_mode_flag && batch?.started)) {
					for (const [k, effect3] of this.#onscreen) {
						if (k === key2) {
							batch.unskip_effect(effect3);
						} else {
							batch.skip_effect(effect3);
						}
					}
					for (const [k, branch2] of this.#offscreen) {
						if (k === key2) {
							batch.unskip_effect(branch2.effect);
						} else {
							batch.skip_effect(branch2.effect);
						}
					}
					this.#oncommit ??= this.#commit.bind(this, active_effect);
					batch.oncommit(this.#oncommit);
					batch.ondiscard(this.#discard);
				} else {
					this.#commit(null, batch);
					if (!async_mode_flag && batch !== null && batch.has_skipped_branches) {
						var selected = this.#onscreen.get(key2);
						if (selected !== void 0) {
							batch.unskip_effect(selected);
						}
					}
				}
			},
		});
	}
});
/** @line 218 */
(class {
	#r;
	#e;
	#t;
	#n;
	#s;
	#f;
	static {
		({
			method(t, r) {
				var n = S,
					o = wn();
				if (r && !this.#r.has(t) && !this.#e.has(t))
					if (o) {
						var i = mt(),
							s = be();
						W(i, s);
						var a = ie(() => r(s));
						((a.f |= 268435456),
							n.unskip_new_effect(a),
							this.#e.set(t, { effect: a, fragment: i }));
					} else
						this.#r.set(
							t,
							ie(() => r(this.anchor)),
						);
				if ((this.#t.set(n, t), x && (this.anchor = k), o || ($ && n?.started))) {
					for (let [l, c] of this.#r) l === t ? n.unskip_effect(c) : n.skip_effect(c);
					for (let [l, c] of this.#e) l === t ? n.unskip_effect(c.effect) : n.skip_effect(c.effect);
					((this.#n ??= this.#s.bind(this, E)), n.oncommit(this.#n), n.ondiscard(this.#f));
				} else if ((this.#s(null, n), !$ && n !== null && n.has_skipped_branches)) {
					var f = this.#r.get(t);
					f !== void 0 && n.unskip_effect(f);
				}
			},
		});
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/css-props.js
 * @license MIT
 */
/** @line 20 */
(function css_props(element2, get_styles) {
	if (hydrating) {
		set_hydrate_node(get_first_child(element2));
	}
	if (custom_renderers_flag && current_renderer !== null) {
		var base = get_attribute(element2, "style");
		render_effect(() => {
			var style = to_style(base, get_styles());
			if (style === null) {
				remove_attribute(element2, "style");
			} else {
				set_css_text(
					/** @type {HTMLElement} */
					element2,
					style,
				);
			}
		});
		return;
	}
	render_effect(() => {
		var styles = get_styles();
		for (var key2 in styles) {
			var value = styles[key2];
			if (value == null || value === "") {
				style_remove_property(
					/** @type {HTMLElement} */
					element2,
					key2,
				);
			} else {
				style_set_property(
					/** @type {HTMLElement} */
					element2,
					key2,
					value,
				);
			}
		}
	});
});
/** @line 20 */
(function nc(e, t) {
	if ((x && I(j(e)), U && h !== null)) {
		var r = bt(e, "style");
		G(() => {
			var n = Vi(r, t());
			n === null ? Xe(e, "style") : wi(e, n);
		});
		return;
	}
	G(() => {
		var n = t();
		for (var o in n) {
			var i = n[o];
			i == null || i === "" ? gi(e, o) : hi(e, o, i);
		}
	});
});
/** @line 20 */
(function iG(e, t) {
	(et && er(ny(e)),
		ra(() => {
			var n = t();
			for (var r in n) {
				var l = n[r];
				null == l || "" === l ? n0(e, r) : nQ(e, r, l);
			}
		}));
});
/** @line 30 */
() => {
	var style = to_style(base, get_styles());
	if (style === null) {
		remove_attribute(element2, "style");
	} else {
		set_css_text(
			/** @type {HTMLElement} */
			element2,
			style,
		);
	}
};
/** @line 43 */
() => {
	var styles = get_styles();
	for (var key2 in styles) {
		var value = styles[key2];
		if (value == null || value === "") {
			style_remove_property(
				/** @type {HTMLElement} */
				element2,
				key2,
			);
		} else {
			style_set_property(
				/** @type {HTMLElement} */
				element2,
				key2,
				value,
			);
		}
	}
};
/** @line 43 */
() => {
	var n = t();
	for (var o in n) {
		var i = n[o];
		i == null || i === "" ? gi(e, o) : hi(e, o, i);
	}
};
/** @line 43 */
() => {
	var n = t();
	for (var r in n) {
		var l = n[r];
		null == l || "" === l ? n0(e, r) : nQ(e, r, l);
	}
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/each.js
 * @license MIT
 */
/** @line 75 */
(function pause_effects(state2, to_destroy, controlled_anchor) {
	var done = [];
	var length = to_destroy.length;
	var group;
	for (var i = 0; i < length; i++) {
		let effect2 = to_destroy[i];
		pause_effect(
			effect2,
			() => {
				if (group) {
					group.pending.delete(effect2);
					group.done.add(effect2);
					if (group.pending.size === 0) {
						var groups =
							/** @type {Set<EachOutroGroup>} */
							state2.outrogroups;
						destroy_effects(state2, array_from(group.done));
						groups.delete(group);
						if (groups.size === 0) {
							state2.outrogroups = null;
						}
					}
				} else {
					done.push(effect2);
				}
			},
			false,
		);
	}
	if (done.length === length) {
		var fast_path = controlled_anchor !== null && state2.pending.size === 0;
		if (fast_path) {
			var anchor =
				/** @type {Element} */
				controlled_anchor;
			var parent_node =
				/** @type {Element} */
				get_parent_node(anchor);
			clear_text_content(parent_node);
			append_child(parent_node, anchor);
			state2.items.clear();
		}
		destroy_effects(state2, to_destroy, !fast_path);
	} else {
		group = {
			pending: new Set(to_destroy),
			done: new Set(done),
		};
		for (const effect2 of done) {
			group.pending.delete(effect2);
		}
		(state2.outrogroups ??= /* @__PURE__ */ new Set()).add(group);
	}
});
/** @line 75 */
(function tp(e, t, r) {
	for (var n = [], o = t.length, i, s = 0; s < o; s++) {
		let c = t[s];
		sr(
			c,
			() => {
				if (i) {
					if ((i.pending.delete(c), i.done.add(c), i.pending.size === 0)) {
						var u = e.outrogroups;
						(Qs(e, Jr(i.done)), u.delete(i), u.size === 0 && (e.outrogroups = null));
					}
				} else n.push(c);
			},
			!1,
		);
	}
	if (n.length === o) {
		var a = r !== null && e.pending.size === 0;
		if (a) {
			var f = r,
				l = Vt(f);
			(gn(l), W(l, f), e.items.clear());
		}
		Qs(e, t, !a);
	} else {
		i = { pending: new Set(t), done: new Set(n) };
		for (let c of n) i.pending.delete(c);
		(e.outrogroups ??= new Set()).add(i);
	}
});
/** @line 88 */
() => {
	if (group) {
		group.pending.delete(effect2);
		group.done.add(effect2);
		if (group.pending.size === 0) {
			var groups =
				/** @type {Set<EachOutroGroup>} */
				state2.outrogroups;
			destroy_effects(state2, array_from(group.done));
			groups.delete(group);
			if (groups.size === 0) {
				state2.outrogroups = null;
			}
		}
	} else {
		done.push(effect2);
	}
};
/** @line 88 */
() => {
	if (i) {
		if ((i.pending.delete(c), i.done.add(c), i.pending.size === 0)) {
			var u = e.outrogroups;
			(Qs(e, Jr(i.done)), u.delete(i), u.size === 0 && (e.outrogroups = null));
		}
	} else n.push(c);
};
/** @line 88 */
() => {
	if (r) {
		if ((r.pending.delete(n), r.done.add(n), 0 === r.pending.size)) {
			var t = e.outrogroups;
			(iZ(e, y(r.done)), t.delete(r), 0 === t.size && (e.outrogroups = null));
		}
	} else l.push(n);
};
/** @line 150 */
(function selected_effects(state2) {
	var selected = /* @__PURE__ */ new Set();
	for (const keys of state2.pending.values()) {
		for (const key2 of keys) {
			selected.add(
				/** @type {EachItem} */
				state2.items.get(key2).e,
			);
		}
	}
	return selected;
});
/** @line 150 */
(function lc(e) {
	var t = new Set();
	for (let r of e.pending.values()) for (let n of r) t.add(e.items.get(n).e);
	return t;
});
/** @line 166 */
(function destroy_effects(state2, to_destroy, remove_dom = true) {
	var preserved_effects = state2.pending.size > 0 ? selected_effects(state2) : void 0;
	for (var i = 0; i < to_destroy.length; i++) {
		var e = to_destroy[i];
		if (preserved_effects?.has(e)) {
			e.f |= EFFECT_OFFSCREEN;
			const fragment = create_fragment();
			move_effect(e, fragment);
			resume_effect(e);
			if (e !== state2.effect.last) {
				link(state2, e.prev, e.next);
				link(state2, state2.effect.last, e);
				link(state2, e, null);
			}
		} else {
			destroy_effect(to_destroy[i], remove_dom);
		}
	}
});
/** @line 166 */
(function Qs(e, t, r = !0) {
	for (var n = e.pending.size > 0 ? lc(e) : void 0, o = 0; o < t.length; o++) {
		var i = t[o];
		if (n?.has(i)) {
			i.f |= 268435456;
			let s = mt();
			($n(i, s),
				Ut(i),
				i !== e.effect.last && (Ft(e, i.prev, i.next), Ft(e, e.effect.last, i), Ft(e, i, null)));
		} else fe(t[o], r);
	}
});
/** @line 196 */
(function is_outroing(state2, effect2) {
	if (state2.outrogroups !== null) {
		for (const group of state2.outrogroups) {
			if (group.pending.has(effect2) || group.done.has(effect2)) return true;
		}
	}
	return false;
});
/** @line 196 */
(function rp(e, t) {
	if (e.outrogroups !== null) {
		for (let r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
	}
	return !1;
});
/** @line 219 */
(function get_offscreen_anchor() {
	var cached = offscreen_anchors.get(current_renderer ?? dom_weak_key);
	if (cached) return cached;
	var offscreen_anchor = create_anchor();
	if (current_renderer) {
		var fragment = create_fragment();
		append_child(fragment, offscreen_anchor);
	}
	offscreen_anchors.set(current_renderer ?? dom_weak_key, offscreen_anchor);
	return offscreen_anchor;
});
/** @line 219 */
(function sc() {
	var e = oc.get(h ?? ic);
	if (e) return e;
	var t = be();
	if (h) {
		var r = mt();
		W(r, t);
	}
	return (oc.set(h ?? ic, t), t);
});
/** @line 219 */
(function i1() {
	var e = iQ.get(eV ?? i0);
	if (e) return e;
	var t = nm();
	return (eV && nq(nM(), t), iQ.set(eV ?? i0, t), t);
});
/** @line 245 */
(function each(node, flags2, get_collection, get_key, render_fn, fallback_fn = null) {
	var anchor = node;
	var items = /* @__PURE__ */ new Map();
	var is_controlled = (flags2 & EACH_IS_CONTROLLED) !== 0;
	var renderer = current_renderer;
	if (is_controlled) {
		var parent_node =
			/** @type {Element} */
			node;
		anchor = hydrating
			? set_hydrate_node(get_first_child(parent_node))
			: /** @type {Text} */
				append_child(parent_node, create_anchor());
	}
	if (hydrating) {
		hydrate_next();
	}
	var fallback2 = null;
	var each_array = derived_safe_equal(() => {
		var collection = get_collection();
		return (
			/** @type {V[]} */
			is_array(collection) ? collection : collection == null ? [] : array_from(collection)
		);
	});
	if (dev_fallback_default) {
		tag(each_array, "{#each ...}");
	}
	var pending3 = /* @__PURE__ */ new Map();
	var runs = 0;
	function commit(batch) {
		if ((state2.effect.f & DESTROYED) !== 0) {
			return;
		}
		var previous_renderer = custom_renderers_flag ? push_renderer(renderer) : null;
		try {
			state2.pending.delete(batch);
			if (runs === 1) return;
			var array = get(each_array);
			state2.fallback = fallback2;
			reconcile(state2, array, anchor, flags2, get_key);
			if (fallback2 !== null) {
				if (array.length === 0) {
					if ((fallback2.f & EFFECT_OFFSCREEN) === 0) {
						resume_effect(fallback2);
					} else {
						fallback2.f ^= EFFECT_OFFSCREEN;
						move(fallback2, null, anchor);
					}
				} else {
					pause_effect(fallback2, () => {
						fallback2 = null;
					});
				}
			}
		} finally {
			if (custom_renderers_flag) pop_renderer(previous_renderer);
		}
		destroy_unselected();
	}
	function discard(batch) {
		state2.pending.delete(batch);
		if ((state2.effect.f & DESTROYED) === 0) {
			destroy_unselected();
		}
	}
	function destroy_unselected() {
		var selected;
		var effect3 = state2.effect.last;
		while (effect3 !== null) {
			var prev = effect3.prev;
			if ((effect3.f & BRANCH_EFFECT) !== 0 && effect3 !== fallback2) {
				if ((effect3.f & EFFECT_OFFSCREEN) === 0) break;
				selected ??= selected_effects(state2);
				if (!selected.has(effect3) && !is_outroing(state2, effect3)) {
					destroy_effect(effect3);
				}
			}
			effect3 = prev;
		}
	}
	var effect2 = block(() => {
		var first_run = ++runs === 1;
		var array =
			/** @type {V[]} */
			get(each_array);
		var length = array.length;
		let mismatch = false;
		if (hydrating) {
			var is_else = read_hydration_instruction(anchor) === HYDRATION_START_ELSE;
			if (is_else !== (length === 0)) {
				anchor = skip_nodes();
				set_hydrate_node(anchor);
				set_hydrating(false);
				mismatch = true;
			}
		}
		var keys = /* @__PURE__ */ new Set();
		var batch =
			/** @type {Batch} */
			current_batch;
		var defer = should_defer_append() || (async_mode_flag && batch?.started);
		for (var index2 = 0; index2 < length; index2 += 1) {
			if (
				hydrating &&
				node_type(hydrate_node) === COMMENT_NODE &&
				get_node_value(hydrate_node) === HYDRATION_END
			) {
				anchor = /** @type {Comment} */ hydrate_node;
				mismatch = true;
				set_hydrating(false);
			}
			var value = array[index2];
			var key2 = get_key(value, index2);
			if (dev_fallback_default) {
				var key_again = get_key(value, index2);
				if (key2 !== key_again) {
					each_key_volatile({ index: String(index2), a: String(key2), b: String(key_again) });
				}
			}
			var item = first_run ? null : items.get(key2);
			if (item) {
				if (item.v) internal_set(item.v, value);
				if (item.i) internal_set(item.i, index2);
				if (defer) {
					batch.unskip_effect(item.e);
				}
			} else {
				item = create_item(
					items,
					first_run ? anchor : get_offscreen_anchor(),
					value,
					key2,
					index2,
					render_fn,
					flags2,
					get_collection,
				);
				if (!first_run) {
					item.e.f |= EFFECT_OFFSCREEN;
				}
				if (defer) batch.unskip_new_effect(item.e);
				items.set(key2, item);
			}
			keys.add(key2);
		}
		if (length === 0 && fallback_fn && !fallback2) {
			if (first_run) {
				fallback2 = branch(() => fallback_fn(anchor));
			} else {
				fallback2 = branch(() => fallback_fn(get_offscreen_anchor()));
				fallback2.f |= EFFECT_OFFSCREEN;
				if (defer) batch.unskip_new_effect(fallback2);
			}
		}
		if (defer && fallback2 !== null) {
			if (length === 0) {
				batch.unskip_effect(fallback2);
			} else {
				batch.skip_effect(fallback2);
			}
		}
		if (length > keys.size) {
			if (dev_fallback_default) {
				validate_each_keys(array, get_key);
			} else {
				each_key_duplicate({ a: "", b: "", value: "" });
			}
		}
		if (hydrating && length > 0) {
			set_hydrate_node(skip_nodes());
		}
		if (!first_run || defer) {
			pending3.set(batch, keys);
			if (defer) {
				if (items.size !== keys.size) {
					for (const [key3, item2] of items) {
						if (!keys.has(key3)) {
							batch.skip_effect(item2.e);
						}
					}
				}
				batch.oncommit(commit);
				batch.ondiscard(discard);
			} else {
				commit(batch);
				if (!async_mode_flag && batch !== null && batch.has_skipped_branches) {
					for (const key3 of keys) {
						var selected = items.get(key3);
						if (selected !== void 0) {
							batch.unskip_effect(selected.e);
						}
					}
					if (length === 0 && fallback2 !== null) {
						batch.unskip_effect(fallback2);
					}
				}
			}
		}
		if (mismatch) {
			set_hydrating(true);
		}
		get(each_array);
	});
	var state2 = {
		effect: effect2,
		flags: flags2,
		items,
		pending: pending3,
		outrogroups: null,
		fallback: fallback2,
	};
	if (hydrating) {
		anchor = hydrate_node;
	}
});
/** @line 245 */
(function uc(e, t, r, n, o, i = null) {
	var s = e,
		a = new Map(),
		f = (t & 4) !== 0,
		l = h;
	if (f) {
		var c = e;
		s = x ? I(j(c)) : W(c, be());
	}
	x && se();
	var u = null,
		m = br(() => {
			var T = r();
			return He(T) ? T : T == null ? [] : Jr(T);
		});
	_ && rt(m, "{#each ...}");
	var d = new Map(),
		p = 0;
	function y(T) {
		if ((b.effect.f & 16384) === 0) {
			var N = U ? pe(l) : null;
			try {
				if ((b.pending.delete(T), p === 1)) return;
				var te = R(m);
				((b.fallback = u),
					np(b, te, s, t, n),
					u !== null &&
						(te.length === 0
							? (u.f & 268435456) === 0
								? Ut(u)
								: ((u.f ^= 268435456), po(u, null, s))
							: sr(u, () => {
									u = null;
								})));
			} finally {
				U && ve(N);
			}
			g();
		}
	}
	function v(T) {
		(b.pending.delete(T), (b.effect.f & 16384) === 0 && g());
	}
	function g() {
		for (var T, N = b.effect.last; N !== null;) {
			var te = N.prev;
			if ((N.f & 32) !== 0 && N !== u) {
				if ((N.f & 268435456) === 0) break;
				((T ??= lc(b)), !T.has(N) && !rp(b, N) && fe(N));
			}
			N = te;
		}
	}
	var w = xe(() => {
			var T = ++p === 1,
				N = R(m),
				te = N.length;
			let C = !1;
			if (x) {
				var O = vr(s) === "[!";
				O !== (te === 0) && ((s = it()), I(s), q(!1), (C = !0));
			}
			for (var z = new Set(), V = S, P = wn() || ($ && V?.started), ge = 0; ge < te; ge += 1) {
				x && Z(k) === Oe && $e(k) === "]" && ((s = k), (C = !0), q(!1));
				var Ye = N[ge],
					ht = n(Ye, ge);
				if (_) {
					var Sa = n(Ye, ge);
					ht !== Sa && _f({ index: String(ge), a: String(ht), b: String(Sa) });
				}
				var Lt = T ? null : a.get(ht);
				(Lt
					? (Lt.v && pt(Lt.v, Ye), Lt.i && pt(Lt.i, ge), P && V.unskip_effect(Lt.e))
					: ((Lt = op(a, T ? s : sc(), Ye, ht, ge, o, t, r)),
						T || (Lt.e.f |= 268435456),
						P && V.unskip_new_effect(Lt.e),
						a.set(ht, Lt)),
					z.add(ht));
			}
			if (
				(te === 0 &&
					i &&
					!u &&
					(T
						? (u = ie(() => i(s)))
						: ((u = ie(() => i(sc()))), (u.f |= 268435456), P && V.unskip_new_effect(u))),
				P && u !== null && (te === 0 ? V.unskip_effect(u) : V.skip_effect(u)),
				te > z.size && (_ ? ip(N, n) : ss({ a: "", b: "", value: "" })),
				x && te > 0 && I(it()),
				!T || P)
			) {
				if ((d.set(V, z), P)) {
					if (a.size !== z.size) for (let [Qi, B_] of a) z.has(Qi) || V.skip_effect(B_.e);
					(V.oncommit(y), V.ondiscard(v));
				} else if ((y(V), !$ && V !== null && V.has_skipped_branches)) {
					for (let Qi of z) {
						var ka = a.get(Qi);
						ka !== void 0 && V.unskip_effect(ka.e);
					}
					te === 0 && u !== null && V.unskip_effect(u);
				}
			}
			(C && q(!0), R(m));
		}),
		b = { effect: w, flags: t, items: a, pending: d, outrogroups: null, fallback: u };
	x && (s = k);
});
/** @line 296 */
(function commit(batch) {
	if ((state2.effect.f & DESTROYED) !== 0) {
		return;
	}
	var previous_renderer = custom_renderers_flag ? push_renderer(renderer) : null;
	try {
		state2.pending.delete(batch);
		if (runs === 1) return;
		var array = get(each_array);
		state2.fallback = fallback2;
		reconcile(state2, array, anchor, flags2, get_key);
		if (fallback2 !== null) {
			if (array.length === 0) {
				if ((fallback2.f & EFFECT_OFFSCREEN) === 0) {
					resume_effect(fallback2);
				} else {
					fallback2.f ^= EFFECT_OFFSCREEN;
					move(fallback2, null, anchor);
				}
			} else {
				pause_effect(fallback2, () => {
					fallback2 = null;
				});
			}
		}
	} finally {
		if (custom_renderers_flag) pop_renderer(previous_renderer);
	}
	destroy_unselected();
});
/** @line 296 */
(function y(T) {
	if ((b.effect.f & 16384) === 0) {
		var N = U ? pe(l) : null;
		try {
			if ((b.pending.delete(T), p === 1)) return;
			var te = R(m);
			((b.fallback = u),
				np(b, te, s, t, n),
				u !== null &&
					(te.length === 0
						? (u.f & 268435456) === 0
							? Ut(u)
							: ((u.f ^= 268435456), po(u, null, s))
						: sr(u, () => {
								u = null;
							})));
		} finally {
			U && ve(N);
		}
		g();
	}
});
/** @line 358 */
(function destroy_unselected() {
	var selected;
	var effect3 = state2.effect.last;
	while (effect3 !== null) {
		var prev = effect3.prev;
		if ((effect3.f & BRANCH_EFFECT) !== 0 && effect3 !== fallback2) {
			if ((effect3.f & EFFECT_OFFSCREEN) === 0) break;
			selected ??= selected_effects(state2);
			if (!selected.has(effect3) && !is_outroing(state2, effect3)) {
				destroy_effect(effect3);
			}
		}
		effect3 = prev;
	}
});
/** @line 358 */
(function g() {
	for (var T, N = b.effect.last; N !== null;) {
		var te = N.prev;
		if ((N.f & 32) !== 0 && N !== u) {
			if ((N.f & 268435456) === 0) break;
			((T ??= lc(b)), !T.has(N) && !rp(b, N) && fe(N));
		}
		N = te;
	}
});
/** @line 383 */
() => {
	var first_run = ++runs === 1;
	var array =
		/** @type {V[]} */
		get(each_array);
	var length = array.length;
	let mismatch = false;
	if (hydrating) {
		var is_else = read_hydration_instruction(anchor) === HYDRATION_START_ELSE;
		if (is_else !== (length === 0)) {
			anchor = skip_nodes();
			set_hydrate_node(anchor);
			set_hydrating(false);
			mismatch = true;
		}
	}
	var keys = /* @__PURE__ */ new Set();
	var batch =
		/** @type {Batch} */
		current_batch;
	var defer = should_defer_append() || (async_mode_flag && batch?.started);
	for (var index2 = 0; index2 < length; index2 += 1) {
		if (
			hydrating &&
			node_type(hydrate_node) === COMMENT_NODE &&
			get_node_value(hydrate_node) === HYDRATION_END
		) {
			anchor = /** @type {Comment} */ hydrate_node;
			mismatch = true;
			set_hydrating(false);
		}
		var value = array[index2];
		var key2 = get_key(value, index2);
		if (dev_fallback_default) {
			var key_again = get_key(value, index2);
			if (key2 !== key_again) {
				each_key_volatile({ index: String(index2), a: String(key2), b: String(key_again) });
			}
		}
		var item = first_run ? null : items.get(key2);
		if (item) {
			if (item.v) internal_set(item.v, value);
			if (item.i) internal_set(item.i, index2);
			if (defer) {
				batch.unskip_effect(item.e);
			}
		} else {
			item = create_item(
				items,
				first_run ? anchor : get_offscreen_anchor(),
				value,
				key2,
				index2,
				render_fn,
				flags2,
				get_collection,
			);
			if (!first_run) {
				item.e.f |= EFFECT_OFFSCREEN;
			}
			if (defer) batch.unskip_new_effect(item.e);
			items.set(key2, item);
		}
		keys.add(key2);
	}
	if (length === 0 && fallback_fn && !fallback2) {
		if (first_run) {
			fallback2 = branch(() => fallback_fn(anchor));
		} else {
			fallback2 = branch(() => fallback_fn(get_offscreen_anchor()));
			fallback2.f |= EFFECT_OFFSCREEN;
			if (defer) batch.unskip_new_effect(fallback2);
		}
	}
	if (defer && fallback2 !== null) {
		if (length === 0) {
			batch.unskip_effect(fallback2);
		} else {
			batch.skip_effect(fallback2);
		}
	}
	if (length > keys.size) {
		if (dev_fallback_default) {
			validate_each_keys(array, get_key);
		} else {
			each_key_duplicate({ a: "", b: "", value: "" });
		}
	}
	if (hydrating && length > 0) {
		set_hydrate_node(skip_nodes());
	}
	if (!first_run || defer) {
		pending3.set(batch, keys);
		if (defer) {
			if (items.size !== keys.size) {
				for (const [key3, item2] of items) {
					if (!keys.has(key3)) {
						batch.skip_effect(item2.e);
					}
				}
			}
			batch.oncommit(commit);
			batch.ondiscard(discard);
		} else {
			commit(batch);
			if (!async_mode_flag && batch !== null && batch.has_skipped_branches) {
				for (const key3 of keys) {
					var selected = items.get(key3);
					if (selected !== void 0) {
						batch.unskip_effect(selected.e);
					}
				}
				if (length === 0 && fallback2 !== null) {
					batch.unskip_effect(fallback2);
				}
			}
		}
	}
	if (mismatch) {
		set_hydrating(true);
	}
	get(each_array);
};
/** @line 383 */
() => {
	var T = ++p === 1,
		N = R(m),
		te = N.length;
	let C = !1;
	if (x) {
		var O = vr(s) === "[!";
		O !== (te === 0) && ((s = it()), I(s), q(!1), (C = !0));
	}
	for (var z = new Set(), V = S, P = wn() || ($ && V?.started), ge = 0; ge < te; ge += 1) {
		x && Z(k) === Oe && $e(k) === "]" && ((s = k), (C = !0), q(!1));
		var Ye = N[ge],
			ht = n(Ye, ge);
		if (_) {
			var Sa = n(Ye, ge);
			ht !== Sa && _f({ index: String(ge), a: String(ht), b: String(Sa) });
		}
		var Lt = T ? null : a.get(ht);
		(Lt
			? (Lt.v && pt(Lt.v, Ye), Lt.i && pt(Lt.i, ge), P && V.unskip_effect(Lt.e))
			: ((Lt = op(a, T ? s : sc(), Ye, ht, ge, o, t, r)),
				T || (Lt.e.f |= 268435456),
				P && V.unskip_new_effect(Lt.e),
				a.set(ht, Lt)),
			z.add(ht));
	}
	if (
		(te === 0 &&
			i &&
			!u &&
			(T
				? (u = ie(() => i(s)))
				: ((u = ie(() => i(sc()))), (u.f |= 268435456), P && V.unskip_new_effect(u))),
		P && u !== null && (te === 0 ? V.unskip_effect(u) : V.skip_effect(u)),
		te > z.size && (_ ? ip(N, n) : ss({ a: "", b: "", value: "" })),
		x && te > 0 && I(it()),
		!T || P)
	) {
		if ((d.set(V, z), P)) {
			if (a.size !== z.size) for (let [Qi, B_] of a) z.has(Qi) || V.skip_effect(B_.e);
			(V.oncommit(y), V.ondiscard(v));
		} else if ((y(V), !$ && V !== null && V.has_skipped_branches)) {
			for (let Qi of z) {
				var ka = a.get(Qi);
				ka !== void 0 && V.unskip_effect(ka.e);
			}
			te === 0 && u !== null && V.unskip_effect(u);
		}
	}
	(C && q(!0), R(m));
};
/** @line 578 */
(function reconcile(state2, array, anchor, flags2, get_key) {
	var is_animated = (flags2 & EACH_IS_ANIMATED) !== 0;
	var length = array.length;
	var items = state2.items;
	var current = skip_to_branch(state2.effect.first);
	var seen2;
	var prev = null;
	var to_animate;
	var matched = [];
	var stashed = [];
	var value;
	var key2;
	var effect2;
	var i;
	if (is_animated) {
		for (i = 0; i < length; i += 1) {
			value = array[i];
			key2 = get_key(value, i);
			effect2 = /** @type {EachItem} */ items.get(key2).e;
			if ((effect2.f & EFFECT_OFFSCREEN) === 0) {
				effect2.nodes?.a?.measure();
				(to_animate ??= /* @__PURE__ */ new Set()).add(effect2);
			}
		}
	}
	for (i = 0; i < length; i += 1) {
		value = array[i];
		key2 = get_key(value, i);
		effect2 = /** @type {EachItem} */ items.get(key2).e;
		if (state2.outrogroups !== null) {
			for (const group of state2.outrogroups) {
				group.pending.delete(effect2);
				group.done.delete(effect2);
			}
		}
		if ((effect2.f & INERT) !== 0) {
			resume_effect(effect2);
			if (is_animated) {
				effect2.nodes?.a?.unfix();
				(to_animate ??= /* @__PURE__ */ new Set()).delete(effect2);
			}
		}
		if ((effect2.f & EFFECT_OFFSCREEN) !== 0) {
			effect2.f ^= EFFECT_OFFSCREEN;
			if (is_animated) effect2.nodes?.a?.unfix();
			if (effect2 === current) {
				move(effect2, null, anchor);
				resume_effect(effect2);
			} else {
				var next2 = prev ? prev.next : current;
				if (effect2 === state2.effect.last) {
					state2.effect.last = effect2.prev;
				}
				if (effect2.prev) effect2.prev.next = effect2.next;
				if (effect2.next) effect2.next.prev = effect2.prev;
				link(state2, prev, effect2);
				link(state2, effect2, next2);
				move(effect2, next2, anchor);
				resume_effect(effect2);
				prev = effect2;
				matched = [];
				stashed = [];
				current = skip_to_branch(prev.next);
				continue;
			}
		}
		if (effect2 !== current) {
			if (seen2 !== void 0 && seen2.has(effect2)) {
				if (matched.length < stashed.length) {
					var start = stashed[0];
					var j;
					prev = start.prev;
					var a = matched[0];
					var b = matched[matched.length - 1];
					for (j = 0; j < matched.length; j += 1) {
						move(matched[j], start, anchor);
					}
					for (j = 0; j < stashed.length; j += 1) {
						seen2.delete(stashed[j]);
					}
					link(state2, a.prev, b.next);
					link(state2, prev, a);
					link(state2, b, start);
					current = start;
					prev = b;
					i -= 1;
					matched = [];
					stashed = [];
				} else {
					seen2.delete(effect2);
					move(effect2, current, anchor);
					link(state2, effect2.prev, effect2.next);
					link(state2, effect2, prev === null ? state2.effect.first : prev.next);
					link(state2, prev, effect2);
					prev = effect2;
				}
				continue;
			}
			matched = [];
			stashed = [];
			while (current !== null && current !== effect2) {
				(seen2 ??= /* @__PURE__ */ new Set()).add(current);
				stashed.push(current);
				current = skip_to_branch(current.next);
			}
			if (current === null) {
				continue;
			}
		}
		if ((effect2.f & EFFECT_OFFSCREEN) === 0) {
			matched.push(effect2);
		}
		prev = effect2;
		current = skip_to_branch(effect2.next);
	}
	if (state2.outrogroups !== null) {
		for (const group of state2.outrogroups) {
			if (group.pending.size === 0) {
				destroy_effects(state2, array_from(group.done));
				state2.outrogroups?.delete(group);
			}
		}
		if (state2.outrogroups.size === 0) {
			state2.outrogroups = null;
		}
	}
	if (current !== null || seen2 !== void 0) {
		var to_destroy = [];
		if (seen2 !== void 0) {
			for (effect2 of seen2) {
				if ((effect2.f & INERT) === 0) {
					to_destroy.push(effect2);
				}
			}
		}
		while (current !== null) {
			if ((current.f & (INERT | EFFECT_OFFSCREEN)) === 0 && current !== state2.fallback) {
				to_destroy.push(current);
			}
			current = skip_to_branch(current.next);
		}
		var destroy_length = to_destroy.length;
		if (destroy_length > 0) {
			var controlled_anchor = (flags2 & EACH_IS_CONTROLLED) !== 0 && length === 0 ? anchor : null;
			if (is_animated) {
				for (i = 0; i < destroy_length; i += 1) {
					var am = to_destroy[i].nodes?.a;
					am?.measure();
					am?.capture_size();
				}
				for (i = 0; i < destroy_length; i += 1) to_destroy[i].nodes?.a?.set_position();
				for (i = 0; i < destroy_length; i += 1) to_destroy[i].nodes?.a?.set_transform();
			}
			pause_effects(state2, to_destroy, controlled_anchor);
		}
	}
	if (is_animated) {
		queue_micro_task(() => {
			if (to_animate === void 0) return;
			for (effect2 of to_animate) {
				effect2.nodes?.a?.apply();
			}
		});
	}
});
/** @line 578 */
(function np(e, t, r, n, o) {
	var i = (n & 8) !== 0,
		s = t.length,
		a = e.items,
		f = _o(e.effect.first),
		l,
		c = null,
		u,
		m = [],
		d = [],
		p,
		y,
		v,
		g;
	if (i)
		for (g = 0; g < s; g += 1)
			((p = t[g]),
				(y = o(p, g)),
				(v = a.get(y).e),
				(v.f & 268435456) === 0 && (v.nodes?.a?.measure(), (u ??= new Set()).add(v)));
	for (g = 0; g < s; g += 1) {
		if (((p = t[g]), (y = o(p, g)), (v = a.get(y).e), e.outrogroups !== null))
			for (let P of e.outrogroups) (P.pending.delete(v), P.done.delete(v));
		if (
			((v.f & 8192) !== 0 && (Ut(v), i && (v.nodes?.a?.unfix(), (u ??= new Set()).delete(v))),
			(v.f & 268435456) !== 0)
		)
			if (((v.f ^= 268435456), i && v.nodes?.a?.unfix(), v === f)) (po(v, null, r), Ut(v));
			else {
				var w = c ? c.next : f;
				(v === e.effect.last && (e.effect.last = v.prev),
					v.prev && (v.prev.next = v.next),
					v.next && (v.next.prev = v.prev),
					Ft(e, c, v),
					Ft(e, v, w),
					po(v, w, r),
					Ut(v),
					(c = v),
					(m = []),
					(d = []),
					(f = _o(c.next)));
				continue;
			}
		if (v !== f) {
			if (l !== void 0 && l.has(v)) {
				if (m.length < d.length) {
					var b = d[0],
						T;
					c = b.prev;
					var N = m[0],
						te = m[m.length - 1];
					for (T = 0; T < m.length; T += 1) po(m[T], b, r);
					for (T = 0; T < d.length; T += 1) l.delete(d[T]);
					(Ft(e, N.prev, te.next),
						Ft(e, c, N),
						Ft(e, te, b),
						(f = b),
						(c = te),
						(g -= 1),
						(m = []),
						(d = []));
				} else
					(l.delete(v),
						po(v, f, r),
						Ft(e, v.prev, v.next),
						Ft(e, v, c === null ? e.effect.first : c.next),
						Ft(e, c, v),
						(c = v));
				continue;
			}
			for (m = [], d = []; f !== null && f !== v;)
				((l ??= new Set()).add(f), d.push(f), (f = _o(f.next)));
			if (f === null) continue;
		}
		((v.f & 268435456) === 0 && m.push(v), (c = v), (f = _o(v.next)));
	}
	if (e.outrogroups !== null) {
		for (let P of e.outrogroups)
			P.pending.size === 0 && (Qs(e, Jr(P.done)), e.outrogroups?.delete(P));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (f !== null || l !== void 0) {
		var C = [];
		if (l !== void 0) for (v of l) (v.f & 8192) === 0 && C.push(v);
		for (; f !== null;)
			((f.f & 268443648) === 0 && f !== e.fallback && C.push(f), (f = _o(f.next)));
		var O = C.length;
		if (O > 0) {
			var z = (n & 4) !== 0 && s === 0 ? r : null;
			if (i) {
				for (g = 0; g < O; g += 1) {
					var V = C[g].nodes?.a;
					(V?.measure(), V?.capture_size());
				}
				for (g = 0; g < O; g += 1) C[g].nodes?.a?.set_position();
				for (g = 0; g < O; g += 1) C[g].nodes?.a?.set_transform();
			}
			tp(e, C, z);
		}
	}
	i &&
		oe(() => {
			if (u !== void 0) for (v of u) v.nodes?.a?.apply();
		});
});
/** @line 823 */
(function create_item(items, anchor, value, key2, index2, render_fn, flags2, get_collection) {
	var v =
		(flags2 & EACH_ITEM_REACTIVE) !== 0
			? (flags2 & EACH_ITEM_IMMUTABLE) === 0
				? mutable_source(value, false, false)
				: source(value)
			: null;
	var i = (flags2 & EACH_INDEX_REACTIVE) !== 0 ? source(index2) : null;
	if (dev_fallback_default && v) {
		v.trace = () => {
			get_collection()[i?.v ?? index2];
		};
	}
	return {
		v,
		i,
		e: branch(() => {
			render_fn(anchor, v ?? value, i ?? index2, get_collection);
			return () => {
				items.delete(key2);
			};
		}),
	};
});
/** @line 823 */
(function op(e, t, r, n, o, i, s, a) {
	var f = (s & 1) !== 0 ? ((s & 16) === 0 ? Dt(r, !1, !1) : ye(r)) : null,
		l = (s & 2) !== 0 ? ye(o) : null;
	return (
		_ &&
			f &&
			(f.trace = () => {
				a()[l?.v ?? o];
			}),
		{
			v: f,
			i: l,
			e: ie(
				() => (
					i(t, f ?? r, l ?? o, a),
					() => {
						e.delete(n);
					}
				),
			),
		}
	);
});
/** @line 860 */
(function move(effect2, next2, anchor) {
	if (!effect2.nodes) return;
	var node = effect2.nodes.start;
	var end = effect2.nodes.end;
	var dest =
		next2 && (next2.f & EFFECT_OFFSCREEN) === 0
			? /** @type {EffectNodes} */
				next2.nodes.start
			: anchor;
	while (node !== null) {
		var next_node =
			/** @type {TemplateNode} */
			get_next_sibling(node);
		insert_before(dest, node);
		if (node === end) {
			return;
		}
		node = next_node;
	}
});
/** @line 860 */
(function po(e, t, r) {
	if (e.nodes)
		for (
			var n = e.nodes.start, o = e.nodes.end, i = t && (t.f & 268435456) === 0 ? t.nodes.start : r;
			n !== null;
		) {
			var s = X(n);
			if ((Ee(i, n), n === o)) return;
			n = s;
		}
});
/** @line 888 */
(function link(state2, prev, next2) {
	if (prev === null) {
		state2.effect.first = next2;
	} else {
		prev.next = next2;
	}
	if (next2 === null) {
		state2.effect.last = prev;
	} else {
		next2.prev = prev;
	}
});
/** @line 888 */
(function Ft(e, t, r) {
	(t === null ? (e.effect.first = r) : (t.next = r),
		r === null ? (e.effect.last = t) : (r.prev = t));
});
/** @line 888 */
(function i6(e, t, n) {
	(null === t ? (e.effect.first = n) : (t.next = n),
		null === n ? (e.effect.last = t) : (n.prev = t));
});
/** @line 907 */
(function validate_each_keys(array, key_fn) {
	const keys = /* @__PURE__ */ new Map();
	const length = array.length;
	for (let i = 0; i < length; i++) {
		const key2 = key_fn(array[i], i);
		if (keys.has(key2)) {
			const a = String(keys.get(key2));
			const b = String(i);
			let k = String(key2);
			if (k.startsWith("[object ")) k = null;
			each_key_duplicate(k === null ? { a, b } : { a, b, value: k });
		}
		keys.set(key2, i);
	}
});
/** @line 907 */
(function ip(e, t) {
	let r = new Map(),
		n = e.length;
	for (let o = 0; o < n; o++) {
		let i = t(e[o], o);
		if (r.has(i)) {
			let s = String(r.get(i)),
				a = String(o),
				f = String(i);
			(f.startsWith("[object ") && (f = null),
				ss(f === null ? { a: s, b: a } : { a: s, b: a, value: f }));
		}
		r.set(i, o);
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/html.js
 * @license MIT
 */
/** @line 36 */
(function check_hash(server_hash, value, loc) {
	if (!server_hash || server_hash === hash(String(value ?? ""))) return;
	let location;
	if (loc) {
		location = `near ${loc[0]}:${loc[1]}:${loc[2]}`;
	} else if (dev_current_component_function?.[FILENAME]) {
		location = `in ${dev_current_component_function[FILENAME]}`;
	}
	const sanitized = sanitize_location(location);
	hydration_html_changed(sanitized === void 0 ? void 0 : { location: sanitized });
});
/** @line 36 */
(function sp(e, t, r) {
	if (!e || e === Xl(String(t ?? ""))) return;
	let n;
	r ? (n = `near ${r[0]}:${r[1]}:${r[2]}`) : Qe?.[re] && (n = `in ${Qe[re]}`);
	let o = kn(n);
	ja(o === void 0 ? void 0 : { location: o });
});
/** @line 58 */
(function assign_locations2(effect2, parent, loc) {
	if (effect2.nodes === null) return;
	var node = effect2.nodes.start;
	while (node !== null) {
		if (node.nodeType === ELEMENT_NODE) {
			set_dev_metadata(
				/** @type {Element} */
				node,
				{ file: loc[0], line: loc[1], column: loc[2] },
				parent,
			);
		}
		if (node === effect2.nodes.end) break;
		node = get_next_sibling(node);
	}
});
/** @line 58 */
(function ea(e, t, r) {
	if (e.nodes !== null)
		for (
			var n = e.nodes.start;
			n !== null &&
			(n.nodeType === ur && Cr(n, { file: r[0], line: r[1], column: r[2] }, t), n !== e.nodes.end);
		)
			n = X(n);
});
/** @line 88 */
(function html(
	node,
	get_value,
	is_controlled = false,
	svg = false,
	mathml = false,
	skip_warning = false,
	location,
) {
	var anchor = node;
	var parent = dev_fallback_default ? dev_stack : null;
	var value = "";
	if (is_controlled) {
		var parent_node =
			/** @type {Element} */
			node;
		if (hydrating) {
			anchor = set_hydrate_node(get_first_child(parent_node));
		}
	}
	template_effect(() => {
		var effect2 =
			/** @type {Effect} */
			active_effect;
		if (value === (value = get_value() ?? "")) {
			if (hydrating) hydrate_next();
			return;
		}
		if (is_controlled && !hydrating) {
			effect2.nodes = null;
			set_inner_html(
				parent_node,
				/** @type {string} */
				value,
			);
			if (value !== "") {
				assign_nodes(
					/** @type {TemplateNode} */
					get_first_child(parent_node),
					/** @type {TemplateNode} */
					get_last_child(parent_node),
				);
				if (dev_fallback_default && location) assign_locations2(effect2, parent, location);
			}
			return;
		}
		if (effect2.nodes !== null) {
			remove_effect_dom(
				effect2.nodes.start,
				/** @type {TemplateNode} */
				effect2.nodes.end,
			);
			effect2.nodes = null;
		}
		if (value === "") return;
		if (hydrating) {
			var hash2 = get_node_value(hydrate_node);
			var next2 = hydrate_next();
			var last = next2;
			while (
				next2 !== null &&
				(node_type(next2) !== COMMENT_NODE || get_node_value(next2) !== "")
			) {
				last = next2;
				next2 = get_next_sibling(next2);
			}
			if (next2 === null) {
				hydration_mismatch();
				throw HYDRATION_ERROR;
			}
			if (dev_fallback_default && !skip_warning) {
				check_hash(hash2, value, location);
			}
			assign_nodes(hydrate_node, last);
			if (dev_fallback_default && location) assign_locations2(effect2, parent, location);
			anchor = set_hydrate_node(next2);
			return;
		}
		var ns = svg ? NAMESPACE_SVG : mathml ? NAMESPACE_MATHML : void 0;
		var wrapper =
			/** @type {HTMLTemplateElement | SVGElement | MathMLElement} */
			create_element(svg ? "svg" : mathml ? "math" : "template", ns);
		set_inner_html(
			wrapper,
			/** @type {any} */
			value,
		);
		var node2 =
			svg || mathml
				? wrapper
				: /** @type {HTMLTemplateElement} */
					wrapper.content;
		assign_nodes(
			/** @type {TemplateNode} */
			get_first_child(node2),
			/** @type {TemplateNode} */
			get_last_child(node2),
		);
		if (dev_fallback_default && location) assign_locations2(effect2, parent, location);
		if (svg || mathml) {
			while (get_first_child(node2)) {
				insert_before(
					anchor,
					/** @type {TemplateNode} */
					get_first_child(node2),
				);
			}
		} else {
			insert_before(anchor, node2);
		}
	});
});
/** @line 88 */
(function cc(e, t, r = !1, n = !1, o = !1, i = !1, s) {
	var a = e,
		f = _ ? je : null,
		l = "";
	if (r) {
		var c = e;
		x && (a = I(j(c)));
	}
	Ei(() => {
		var u = E;
		if (l === (l = t() ?? "")) {
			x && se();
			return;
		}
		if (r && !x) {
			((u.nodes = null), ro(c, l), l !== "" && (le(j(c), ot(c)), _ && s && ea(u, f, s)));
			return;
		}
		if ((u.nodes !== null && (no(u.nodes.start, u.nodes.end), (u.nodes = null)), l !== "")) {
			if (x) {
				for (var m = $e(k), d = se(), p = d; d !== null && (Z(d) !== Oe || $e(d) !== "");)
					((p = d), (d = X(d)));
				if (d === null) throw (_r(), Ze);
				(_ && !i && sp(m, l, s), le(k, p), _ && s && ea(u, f, s), (a = I(d)));
				return;
			}
			var y = n ? Pt : o ? Rn : void 0,
				v = Le(n ? "svg" : o ? "math" : "template", y);
			ro(v, l);
			var g = n || o ? v : v.content;
			if ((le(j(g), ot(g)), _ && s && ea(u, f, s), n || o)) for (; j(g);) Ee(a, j(g));
			else Ee(a, g);
		}
	});
});
/** @line 111 */
() => {
	var effect2 =
		/** @type {Effect} */
		active_effect;
	if (value === (value = get_value() ?? "")) {
		if (hydrating) hydrate_next();
		return;
	}
	if (is_controlled && !hydrating) {
		effect2.nodes = null;
		set_inner_html(
			parent_node,
			/** @type {string} */
			value,
		);
		if (value !== "") {
			assign_nodes(
				/** @type {TemplateNode} */
				get_first_child(parent_node),
				/** @type {TemplateNode} */
				get_last_child(parent_node),
			);
			if (dev_fallback_default && location) assign_locations2(effect2, parent, location);
		}
		return;
	}
	if (effect2.nodes !== null) {
		remove_effect_dom(
			effect2.nodes.start,
			/** @type {TemplateNode} */
			effect2.nodes.end,
		);
		effect2.nodes = null;
	}
	if (value === "") return;
	if (hydrating) {
		var hash2 = get_node_value(hydrate_node);
		var next2 = hydrate_next();
		var last = next2;
		while (next2 !== null && (node_type(next2) !== COMMENT_NODE || get_node_value(next2) !== "")) {
			last = next2;
			next2 = get_next_sibling(next2);
		}
		if (next2 === null) {
			hydration_mismatch();
			throw HYDRATION_ERROR;
		}
		if (dev_fallback_default && !skip_warning) {
			check_hash(hash2, value, location);
		}
		assign_nodes(hydrate_node, last);
		if (dev_fallback_default && location) assign_locations2(effect2, parent, location);
		anchor = set_hydrate_node(next2);
		return;
	}
	var ns = svg ? NAMESPACE_SVG : mathml ? NAMESPACE_MATHML : void 0;
	var wrapper =
		/** @type {HTMLTemplateElement | SVGElement | MathMLElement} */
		create_element(svg ? "svg" : mathml ? "math" : "template", ns);
	set_inner_html(
		wrapper,
		/** @type {any} */
		value,
	);
	var node2 =
		svg || mathml
			? wrapper
			: /** @type {HTMLTemplateElement} */
				wrapper.content;
	assign_nodes(
		/** @type {TemplateNode} */
		get_first_child(node2),
		/** @type {TemplateNode} */
		get_last_child(node2),
	);
	if (dev_fallback_default && location) assign_locations2(effect2, parent, location);
	if (svg || mathml) {
		while (get_first_child(node2)) {
			insert_before(
				anchor,
				/** @type {TemplateNode} */
				get_first_child(node2),
			);
		}
	} else {
		insert_before(anchor, node2);
	}
};
/** @line 111 */
() => {
	var u = E;
	if (l === (l = t() ?? "")) {
		x && se();
		return;
	}
	if (r && !x) {
		((u.nodes = null), ro(c, l), l !== "" && (le(j(c), ot(c)), _ && s && ea(u, f, s)));
		return;
	}
	if ((u.nodes !== null && (no(u.nodes.start, u.nodes.end), (u.nodes = null)), l !== "")) {
		if (x) {
			for (var m = $e(k), d = se(), p = d; d !== null && (Z(d) !== Oe || $e(d) !== "");)
				((p = d), (d = X(d)));
			if (d === null) throw (_r(), Ze);
			(_ && !i && sp(m, l, s), le(k, p), _ && s && ea(u, f, s), (a = I(d)));
			return;
		}
		var y = n ? Pt : o ? Rn : void 0,
			v = Le(n ? "svg" : o ? "math" : "template", y);
		ro(v, l);
		var g = n || o ? v : v.content;
		if ((le(j(g), ot(g)), _ && s && ea(u, f, s), n || o)) for (; j(g);) Ee(a, j(g));
		else Ee(a, g);
	}
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/if.js
 * @license MIT
 */
/** @line 21 */
(function if_block(node, fn, elseif = false) {
	var marker;
	if (hydrating) {
		marker = hydrate_node;
		hydrate_next();
	}
	var branches = new BranchManager(node);
	var flags2 = elseif ? EFFECT_TRANSPARENT : 0;
	function update_branch(key2, fn2) {
		if (hydrating) {
			var data = read_hydration_instruction(
				/** @type {TemplateNode} */
				marker,
			);
			if (key2 !== parseInt(data.substring(1))) {
				var anchor = skip_nodes();
				set_hydrate_node(anchor);
				branches.anchor = anchor;
				set_hydrating(false);
				branches.ensure(key2, fn2);
				set_hydrating(true);
				return;
			}
		}
		branches.ensure(key2, fn2);
	}
	block(() => {
		var has_branch = false;
		fn((fn2, key2 = 0) => {
			has_branch = true;
			update_branch(key2, fn2);
		});
		if (!has_branch) {
			update_branch(-1, null);
		}
	}, flags2);
});
/** @line 21 */
(function Xu(e, t, r = !1) {
	var n;
	x && ((n = k), se());
	var o = new ut(e),
		i = r ? 65536 : 0;
	function s(a, f) {
		if (x) {
			var l = vr(n);
			if (a !== parseInt(l.substring(1))) {
				var c = it();
				(I(c), (o.anchor = c), q(!1), o.ensure(a, f), q(!0));
				return;
			}
		}
		o.ensure(a, f);
	}
	xe(() => {
		var a = !1;
		(t((f, l = 0) => {
			((a = !0), s(l, f));
		}),
			a || s(-1, null));
	}, i);
});
/** @line 36 */
(function update_branch(key2, fn2) {
	if (hydrating) {
		var data = read_hydration_instruction(
			/** @type {TemplateNode} */
			marker,
		);
		if (key2 !== parseInt(data.substring(1))) {
			var anchor = skip_nodes();
			set_hydrate_node(anchor);
			branches.anchor = anchor;
			set_hydrating(false);
			branches.ensure(key2, fn2);
			set_hydrating(true);
			return;
		}
	}
	branches.ensure(key2, fn2);
});
/** @line 36 */
(function s(a, f) {
	if (x) {
		var l = vr(n);
		if (a !== parseInt(l.substring(1))) {
			var c = it();
			(I(c), (o.anchor = c), q(!1), o.ensure(a, f), q(!0));
			return;
		}
	}
	o.ensure(a, f);
});
/** @line 60 */
() => {
	var has_branch = false;
	fn((fn2, key2 = 0) => {
		has_branch = true;
		update_branch(key2, fn2);
	});
	if (!has_branch) {
		update_branch(-1, null);
	}
};
/** @line 60 */
() => {
	var a = !1;
	(t((f, l = 0) => {
		((a = !0), s(l, f));
	}),
		a || s(-1, null));
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/key.js
 * @license MIT
 */
/** @line 16 */
(function key(node, get_key, render_fn) {
	if (hydrating) {
		hydrate_next();
	}
	var branches = new BranchManager(node);
	var legacy = !is_runes();
	block(() => {
		var key2 = get_key();
		if (key2 !== key2) {
			key2 = /** @type {any} */ NAN;
		}
		if (legacy && key2 !== null && typeof key2 === "object") {
			key2 = /** @type {V} */ {};
		}
		branches.ensure(key2, render_fn);
	});
});
/** @line 16 */
(function Zu(e, t, r) {
	x && se();
	var n = new ut(e),
		o = !ct();
	xe(() => {
		var i = t();
		(i !== i && (i = jd), o && i !== null && typeof i == "object" && (i = {}), n.ensure(i, r));
	});
});
/** @line 25 */
() => {
	var key2 = get_key();
	if (key2 !== key2) {
		key2 = /** @type {any} */ NAN;
	}
	if (legacy && key2 !== null && typeof key2 === "object") {
		key2 = /** @type {V} */ {};
	}
	branches.ensure(key2, render_fn);
};
/** @line 25 */
() => {
	var i = t();
	(i !== i && (i = jd), o && i !== null && typeof i == "object" && (i = {}), n.ensure(i, r));
};
/** @line 25 */
() => {
	var e = t();
	(e != e && (e = iI), l && null !== e && "object" == typeof e && (e = {}), r.ensure(e, n));
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/slot.js
 * @license MIT
 */
/** @line 15 */
(function slot(anchor, $$props, name, slot_props, fallback_fn, location) {
	if (hydrating) {
		hydrate_next();
	}
	if ($$props.$$host?.$$shadowRoot) {
		const element2 = create_element("slot");
		if (name !== "default") set_attribute(element2, "name", name);
		if (dev_fallback_default && location) {
			set_dev_metadata(element2, {
				file: location[0],
				line: location[1],
				column: location[2],
			});
		}
		append(anchor, element2);
		if (fallback_fn !== null) {
			const fallback_anchor = create_anchor();
			append_child(element2, fallback_anchor);
			fallback_fn(fallback_anchor);
		}
		return;
	}
	var slot_fn = $$props.$$slots?.[name];
	var is_interop = false;
	if (slot_fn === true) {
		slot_fn = $$props[name === "default" ? "children" : name];
		is_interop = true;
	}
	if (slot_fn === void 0) {
		if (fallback_fn !== null) {
			fallback_fn(anchor);
		}
	} else {
		slot_fn(anchor, is_interop ? () => slot_props : slot_props);
	}
});
/** @line 15 */
(function _c(e, t, r, n, o, i) {
	if ((x && se(), t.$$host?.$$shadowRoot)) {
		let f = Le("slot");
		if (
			(r !== "default" && yt(f, "name", r),
			_ && i && Cr(f, { file: i[0], line: i[1], column: i[2] }),
			Nr(e, f),
			o !== null)
		) {
			let l = be();
			(W(f, l), o(l));
		}
		return;
	}
	var s = t.$$slots?.[r],
		a = !1;
	(s === !0 && ((s = t[r === "default" ? "children" : r]), (a = !0)),
		s === void 0 ? o !== null && o(e) : s(e, a ? () => n : n));
});
/** @line 15 */
(function i9(e, t, n, r, l, i) {
	if ((et && el(), t.$$host?.$$shadowRoot)) {
		let t = nT("slot");
		if (
			("default" !== n && nO(t, "name", n),
			p && i && iu(t, { file: i[0], line: i[1], column: i[2] }),
			l4(e, t),
			null !== l)
		) {
			let e = nm();
			(nq(t, e), l(e));
		}
		return;
	}
	var o = t.$$slots?.[n],
		a = !1;
	(!0 === o && ((o = t["default" === n ? "children" : n]), (a = !0)),
		void 0 === o ? null !== l && l(e) : o(e, a ? () => r : r));
});
/** @line 68 */
(function sanitize_slots(props) {
	const sanitized = {};
	if (props.children) sanitized.default = true;
	for (const key2 in props.$$slots) {
		sanitized[key2] = true;
	}
	return sanitized;
});
/** @line 68 */
(function dc(e) {
	let t = {};
	e.children && (t.default = !0);
	for (let r in e.$$slots) t[r] = !0;
	return t;
});
/** @line 68 */
(function i7(e) {
	let t = {};
	for (let n in (e.children && (t.default = !0), e.$$slots)) t[n] = !0;
	return t;
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/snippet.js
 * @license MIT
 */
/** @line 121 */
(function createRawSnippet(fn) {
	return (anchor, ...params) => {
		if (current_renderer != null) {
			invalid_snippet_in_custom_renderer();
		}
		var snippet2 = fn(...params);
		var element2;
		if (hydrating) {
			element2 = /** @type {Element} */ hydrate_node;
			hydrate_next();
		} else {
			var html2 = snippet2.render().trim();
			var fragment = create_fragment_from_html(html2);
			element2 = /** @type {Element} */ get_first_child(fragment);
			if (
				dev_fallback_default &&
				(get_next_sibling(element2) !== null || node_type(element2) !== ELEMENT_NODE)
			) {
				invalid_raw_snippet_render();
			}
			insert_before(anchor, element2);
		}
		if (dev_fallback_default && dev_stack !== null) {
			set_dev_metadata(element2, {
				file: dev_stack.file,
				line: dev_stack.line,
				column: dev_stack.column,
			});
		}
		const result = snippet2.setup?.(element2);
		assign_nodes(element2, element2);
		if (typeof result === "function") {
			teardown(result);
		}
	};
});
/** @line 121 */
(function bs(e) {
	return (t, ...r) => {
		y != null && li();
		var n = e(...r),
			o;
		if ($) ((o = D), pe());
		else {
			var i = n.render().trim(),
				s = To(i);
			((o = Oe(s)), f && (ee(o) !== null || ve(o) !== Pt) && zo(), Me(t, o));
		}
		f && me !== null && Sr(o, { file: me.file, line: me.line, column: me.column });
		let a = n.setup?.(o);
		(bt(o, o), typeof a == "function" && oe(a));
	};
});
/** @line 123 */
(anchor, ...params) => {
	if (current_renderer != null) {
		invalid_snippet_in_custom_renderer();
	}
	var snippet2 = fn(...params);
	var element2;
	if (hydrating) {
		element2 = /** @type {Element} */ hydrate_node;
		hydrate_next();
	} else {
		var html2 = snippet2.render().trim();
		var fragment = create_fragment_from_html(html2);
		element2 = /** @type {Element} */ get_first_child(fragment);
		if (
			dev_fallback_default &&
			(get_next_sibling(element2) !== null || node_type(element2) !== ELEMENT_NODE)
		) {
			invalid_raw_snippet_render();
		}
		insert_before(anchor, element2);
	}
	if (dev_fallback_default && dev_stack !== null) {
		set_dev_metadata(element2, {
			file: dev_stack.file,
			line: dev_stack.line,
			column: dev_stack.column,
		});
	}
	const result = snippet2.setup?.(element2);
	assign_nodes(element2, element2);
	if (typeof result === "function") {
		teardown(result);
	}
};
/** @line 123 */
(t, ...r) => {
	y != null && li();
	var n = e(...r),
		o;
	if ($) ((o = D), pe());
	else {
		var i = n.render().trim(),
			s = To(i);
		((o = Oe(s)), f && (ee(o) !== null || ve(o) !== Pt) && zo(), Me(t, o));
	}
	f && me !== null && Sr(o, { file: me.file, line: me.line, column: me.column });
	let a = n.setup?.(o);
	(bt(o, o), typeof a == "function" && oe(a));
};
/** @line 33 */
(function snippet(node, get_snippet, ...args) {
	var branches = new BranchManager(node);
	block(() => {
		const snippet2 = get_snippet() ?? null;
		if (dev_fallback_default) {
			validate_snippet(snippet2);
		}
		branches.ensure(snippet2, snippet2 && ((anchor) => snippet2(anchor, ...args)));
	}, EFFECT_TRANSPARENT);
});
/** @line 33 */
(function Nu(e, t, ...r) {
	var n = new ut(e);
	xe(() => {
		let o = t() ?? null;
		(_ && $u(o), n.ensure(o, o && ((i) => o(i, ...r))));
	}, 65536);
});
/** @line 36 */
() => {
	const snippet2 = get_snippet() ?? null;
	if (dev_fallback_default) {
		validate_snippet(snippet2);
	}
	branches.ensure(snippet2, snippet2 && ((anchor) => snippet2(anchor, ...args)));
};
/** @line 36 */
() => {
	let o = t() ?? null;
	(_ && $u(o), n.ensure(o, o && ((i) => o(i, ...r))));
};
/** @line 53 */
(function wrap_snippet(component2, fn) {
	const snippet2 = (node, ...args) => {
		var previous_component_function = dev_current_component_function;
		set_dev_current_component_function(component2);
		try {
			return fn(node, ...args);
		} finally {
			set_dev_current_component_function(previous_component_function);
		}
	};
	prevent_snippet_stringification(snippet2);
	return snippet2;
});
/** @line 53 */
(function Ru(e, t) {
	let r = (n, ...o) => {
		var i = Qe;
		rn(e);
		try {
			return t(n, ...o);
		} finally {
			rn(i);
		}
	};
	return (Li(r), r);
});
/** @line 79 */
(function renderer_snippet(renderer, fn) {
	var wrapped =
		/** @type {T} */
		(
			(anchor, ...args) => {
				if (is_crossing(renderer)) {
					return cross(renderer, anchor, (anchor2) => fn(anchor2, ...args));
				}
				return fn(anchor, ...args);
			}
		);
	wrapped.__renderer = renderer;
	return wrapped;
});
/** @line 79 */
(function Cu(e, t) {
	var r = (n, ...o) => (Pi(e) ? Yi(e, n, (i) => t(i, ...o)) : t(n, ...o));
	return ((r.__renderer = e), r);
});
/** @line 81 */
(anchor, ...args) => {
	if (is_crossing(renderer)) {
		return cross(renderer, anchor, (anchor2) => fn(anchor2, ...args));
	}
	return fn(anchor, ...args);
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/svelte-component.js
 * @license MIT
 */
/** @line 24 */
(function component(node, get_component, render_fn) {
	var hydration_start_node;
	if (hydrating) {
		hydration_start_node = hydrate_node;
		hydrate_next();
	}
	var branches = new BranchManager(node);
	block(() => {
		var component2 = get_component() ?? null;
		if (hydrating) {
			var data = read_hydration_instruction(
				/** @type {TemplateNode} */
				hydration_start_node,
			);
			var server_had_component = data === HYDRATION_START;
			var client_has_component = component2 !== null;
			if (server_had_component !== client_has_component) {
				var anchor = skip_nodes();
				set_hydrate_node(anchor);
				branches.anchor = anchor;
				set_hydrating(false);
				branches.ensure(component2, component2 && ((target) => render_fn(target, component2)));
				set_hydrating(true);
				return;
			}
		}
		branches.ensure(component2, component2 && ((target) => render_fn(target, component2)));
	}, EFFECT_TRANSPARENT);
});
/** @line 24 */
(function pc(e, t, r) {
	var n;
	x && ((n = k), se());
	var o = new ut(e);
	xe(() => {
		var i = t() ?? null;
		if (x) {
			var s = vr(n),
				a = s === "[",
				f = i !== null;
			if (a !== f) {
				var l = it();
				(I(l), (o.anchor = l), q(!1), o.ensure(i, i && ((c) => r(c, i))), q(!0));
				return;
			}
		}
		o.ensure(i, i && ((c) => r(c, i)));
	}, 65536);
});
/** @line 35 */
() => {
	var component2 = get_component() ?? null;
	if (hydrating) {
		var data = read_hydration_instruction(
			/** @type {TemplateNode} */
			hydration_start_node,
		);
		var server_had_component = data === HYDRATION_START;
		var client_has_component = component2 !== null;
		if (server_had_component !== client_has_component) {
			var anchor = skip_nodes();
			set_hydrate_node(anchor);
			branches.anchor = anchor;
			set_hydrating(false);
			branches.ensure(component2, component2 && ((target) => render_fn(target, component2)));
			set_hydrating(true);
			return;
		}
	}
	branches.ensure(component2, component2 && ((target) => render_fn(target, component2)));
};
/** @line 35 */
() => {
	var i = t() ?? null;
	if (x) {
		var s = vr(n),
			a = s === "[",
			f = i !== null;
		if (a !== f) {
			var l = it();
			(I(l), (o.anchor = l), q(!1), o.ensure(i, i && ((c) => r(c, i))), q(!0));
			return;
		}
	}
	o.ensure(i, i && ((c) => r(c, i)));
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/svelte-element.js
 * @license MIT
 */
/** @line 44 */
(function element(node, get_tag, is_svg, render_fn, get_namespace, location) {
	let was_hydrating = hydrating;
	if (hydrating) {
		hydrate_next();
	}
	var filename = dev_fallback_default && location && component_context?.function[FILENAME];
	var element2 = null;
	if (hydrating && node_type(hydrate_node) === ELEMENT_NODE) {
		element2 = /** @type {Element} */ hydrate_node;
		hydrate_next();
	}
	var anchor =
		/** @type {TemplateNode} */
		hydrating ? hydrate_node : node;
	var parent_effect =
		/** @type {Effect} */
		active_effect;
	var branches = new BranchManager(anchor, false);
	block(() => {
		const next_tag = get_tag() || null;
		var ns = get_namespace
			? get_namespace()
			: is_svg || next_tag === "svg"
				? NAMESPACE_SVG
				: void 0;
		if (next_tag === null) {
			branches.ensure(null, null);
			set_should_intro(true);
			return;
		}
		branches.ensure(next_tag, (anchor2) => {
			if (next_tag) {
				var is_hydrating = hydrating;
				element2 = hydrating
					? /** @type {Element} */
						element2
					: create_element(next_tag, ns);
				if (dev_fallback_default && location) {
					set_dev_metadata(element2, {
						file: filename,
						line: location[0],
						column: location[1],
					});
				}
				if (
					dev_fallback_default &&
					!current_renderer &&
					(ns == null || ns === NAMESPACE_HTML) &&
					is_svg_tag(next_tag) &&
					create_element(next_tag) instanceof HTMLUnknownElement
				) {
					svelte_element_invalid_namespace({ tag: next_tag });
				}
				assign_nodes(element2, element2);
				if (render_fn) {
					var tmp_comment = null;
					if (hydrating && is_raw_text_element(next_tag)) {
						append_child(element2, (tmp_comment = create_comment("")));
					}
					var child_anchor = hydrating
						? get_first_child(element2)
						: /** @type {Text} */
							append_child(element2, create_anchor());
					if (hydrating) {
						if (child_anchor === null) {
							set_hydrating(false);
						} else {
							set_hydrate_node(child_anchor);
						}
					}
					set_animation_effect_override(parent_effect);
					render_fn(element2, child_anchor);
					if (tmp_comment) {
						remove_node(tmp_comment);
					}
					set_animation_effect_override(null);
				}
				active_effect.nodes.end = element2;
				if (!is_hydrating) insert_before(anchor2, element2);
			}
			if (hydrating) {
				set_hydrate_node(anchor2);
			}
		});
		set_should_intro(true);
		return () => {
			if (next_tag) {
				set_should_intro(false);
			}
		};
	}, EFFECT_TRANSPARENT);
	teardown(() => {
		set_should_intro(true);
	});
	if (was_hydrating) {
		set_hydrating(true);
		set_hydrate_node(anchor);
	}
});
/** @line 44 */
(function xc(e, t, r, n, o, i) {
	let s = x;
	x && se();
	var a = _ && i && M?.function[re],
		f = null;
	x && Z(k) === ur && ((f = k), se());
	var l = x ? k : e,
		c = E,
		u = new ut(l, !1);
	(xe(() => {
		let m = t() || null;
		var d = o ? o() : r || m === "svg" ? Pt : void 0;
		if (m === null) {
			(u.ensure(null, null), Rr(!0));
			return;
		}
		return (
			u.ensure(m, (p) => {
				if (m) {
					var y = x;
					if (
						((f = x ? f : Le(m, d)),
						_ && i && Cr(f, { file: a, line: i[0], column: i[1] }),
						_ &&
							!h &&
							(d == null || d === Mr) &&
							dp(m) &&
							Le(m) instanceof HTMLUnknownElement &&
							Ja({ tag: m }),
						le(f, f),
						n)
					) {
						var v = null;
						x && ru(m) && W(f, (v = jr("")));
						var g = x ? j(f) : W(f, be());
						(x && (g === null ? q(!1) : I(g)), ra(c), n(f, g), v && st(v), ra(null));
					}
					((E.nodes.end = f), y || Ee(p, f));
				}
				x && I(p);
			}),
			Rr(!0),
			() => {
				m && Rr(!1);
			}
		);
	}, 65536),
		Q(() => {
			Rr(!0);
		}),
		s && (q(!0), I(l)));
});
/** @line 71 */
() => {
	const next_tag = get_tag() || null;
	var ns = get_namespace ? get_namespace() : is_svg || next_tag === "svg" ? NAMESPACE_SVG : void 0;
	if (next_tag === null) {
		branches.ensure(null, null);
		set_should_intro(true);
		return;
	}
	branches.ensure(next_tag, (anchor2) => {
		if (next_tag) {
			var is_hydrating = hydrating;
			element2 = hydrating
				? /** @type {Element} */
					element2
				: create_element(next_tag, ns);
			if (dev_fallback_default && location) {
				set_dev_metadata(element2, {
					file: filename,
					line: location[0],
					column: location[1],
				});
			}
			if (
				dev_fallback_default &&
				!current_renderer &&
				(ns == null || ns === NAMESPACE_HTML) &&
				is_svg_tag(next_tag) &&
				create_element(next_tag) instanceof HTMLUnknownElement
			) {
				svelte_element_invalid_namespace({ tag: next_tag });
			}
			assign_nodes(element2, element2);
			if (render_fn) {
				var tmp_comment = null;
				if (hydrating && is_raw_text_element(next_tag)) {
					append_child(element2, (tmp_comment = create_comment("")));
				}
				var child_anchor = hydrating
					? get_first_child(element2)
					: /** @type {Text} */
						append_child(element2, create_anchor());
				if (hydrating) {
					if (child_anchor === null) {
						set_hydrating(false);
					} else {
						set_hydrate_node(child_anchor);
					}
				}
				set_animation_effect_override(parent_effect);
				render_fn(element2, child_anchor);
				if (tmp_comment) {
					remove_node(tmp_comment);
				}
				set_animation_effect_override(null);
			}
			active_effect.nodes.end = element2;
			if (!is_hydrating) insert_before(anchor2, element2);
		}
		if (hydrating) {
			set_hydrate_node(anchor2);
		}
	});
	set_should_intro(true);
	return () => {
		if (next_tag) {
			set_should_intro(false);
		}
	};
};
/** @line 71 */
() => {
	let m = t() || null;
	var d = o ? o() : r || m === "svg" ? Pt : void 0;
	if (m === null) {
		(u.ensure(null, null), Rr(!0));
		return;
	}
	return (
		u.ensure(m, (p) => {
			if (m) {
				var y = x;
				if (
					((f = x ? f : Le(m, d)),
					_ && i && Cr(f, { file: a, line: i[0], column: i[1] }),
					_ &&
						!h &&
						(d == null || d === Mr) &&
						dp(m) &&
						Le(m) instanceof HTMLUnknownElement &&
						Ja({ tag: m }),
					le(f, f),
					n)
				) {
					var v = null;
					x && ru(m) && W(f, (v = jr("")));
					var g = x ? j(f) : W(f, be());
					(x && (g === null ? q(!1) : I(g)), ra(c), n(f, g), v && st(v), ra(null));
				}
				((E.nodes.end = f), y || Ee(p, f));
			}
			x && I(p);
		}),
		Rr(!0),
		() => {
			m && Rr(!1);
		}
	);
};
/** @line 85 */
(anchor2) => {
	if (next_tag) {
		var is_hydrating = hydrating;
		element2 = hydrating
			? /** @type {Element} */
				element2
			: create_element(next_tag, ns);
		if (dev_fallback_default && location) {
			set_dev_metadata(element2, {
				file: filename,
				line: location[0],
				column: location[1],
			});
		}
		if (
			dev_fallback_default &&
			!current_renderer &&
			(ns == null || ns === NAMESPACE_HTML) &&
			is_svg_tag(next_tag) &&
			create_element(next_tag) instanceof HTMLUnknownElement
		) {
			svelte_element_invalid_namespace({ tag: next_tag });
		}
		assign_nodes(element2, element2);
		if (render_fn) {
			var tmp_comment = null;
			if (hydrating && is_raw_text_element(next_tag)) {
				append_child(element2, (tmp_comment = create_comment("")));
			}
			var child_anchor = hydrating
				? get_first_child(element2)
				: /** @type {Text} */
					append_child(element2, create_anchor());
			if (hydrating) {
				if (child_anchor === null) {
					set_hydrating(false);
				} else {
					set_hydrate_node(child_anchor);
				}
			}
			set_animation_effect_override(parent_effect);
			render_fn(element2, child_anchor);
			if (tmp_comment) {
				remove_node(tmp_comment);
			}
			set_animation_effect_override(null);
		}
		active_effect.nodes.end = element2;
		if (!is_hydrating) insert_before(anchor2, element2);
	}
	if (hydrating) {
		set_hydrate_node(anchor2);
	}
};
/** @line 85 */
(p) => {
	if (m) {
		var y = x;
		if (
			((f = x ? f : Le(m, d)),
			_ && i && Cr(f, { file: a, line: i[0], column: i[1] }),
			_ &&
				!h &&
				(d == null || d === Mr) &&
				dp(m) &&
				Le(m) instanceof HTMLUnknownElement &&
				Ja({ tag: m }),
			le(f, f),
			n)
		) {
			var v = null;
			x && ru(m) && W(f, (v = jr("")));
			var g = x ? j(f) : W(f, be());
			(x && (g === null ? q(!1) : I(g)), ra(c), n(f, g), v && st(v), ra(null));
		}
		((E.nodes.end = f), y || Ee(p, f));
	}
	x && I(p);
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/blocks/svelte-head.js
 * @license MIT
 */
/** @line 22 */
(function head(hash2, render_fn) {
	let previous_hydrate_node = null;
	let was_hydrating = hydrating;
	var anchor;
	if (hydrating) {
		previous_hydrate_node = hydrate_node;
		var head_anchor = get_first_child(document.head);
		while (
			head_anchor !== null &&
			(node_type(head_anchor) !== COMMENT_NODE || get_node_value(head_anchor) !== hash2)
		) {
			head_anchor = get_next_sibling(head_anchor);
		}
		if (head_anchor === null) {
			set_hydrating(false);
		} else {
			var start =
				/** @type {TemplateNode} */
				get_next_sibling(head_anchor);
			remove_node(
				/** @type {ChildNode} */
				head_anchor,
			);
			set_hydrate_node(start);
		}
	}
	if (!hydrating) {
		anchor = /** @type {Comment | Text} */ append_child(document.head, create_anchor());
	}
	try {
		block(() => {
			var e = branch(() => {
				teardown(() => {
					var nodes = e?.nodes;
					if (nodes?.end && get_parent_node(nodes.start)) {
						remove_effect_dom(nodes.start, nodes.end);
					}
				});
				render_fn(anchor);
			});
			if (!hydrating) {
				if (e.nodes === null) {
					e.nodes = { start: anchor, end: anchor, a: null, t: null };
				} else {
					e.nodes.end = anchor;
				}
			}
		});
	} finally {
		if (was_hydrating) {
			set_hydrating(true);
			set_hydrate_node(
				/** @type {TemplateNode} */
				previous_hydrate_node,
			);
		}
	}
});
/** @line 22 */
(function yc(e, t) {
	let r = null,
		n = x;
	var o;
	if (x) {
		r = k;
		for (var i = j(document.head); i !== null && (Z(i) !== Oe || $e(i) !== e);) i = X(i);
		if (i === null) q(!1);
		else {
			var s = X(i);
			(st(i), I(s));
		}
	}
	x || (o = W(document.head, be()));
	try {
		xe(() => {
			var a = ie(() => {
				(Q(() => {
					var f = a?.nodes;
					f?.end && Vt(f.start) && no(f.start, f.end);
				}),
					t(o));
			});
			x ||
				(a.nodes === null ? (a.nodes = { start: o, end: o, a: null, t: null }) : (a.nodes.end = o));
		});
	} finally {
		n && (q(!0), I(r));
	}
});
/** @line 62 */
() => {
	var e = branch(() => {
		teardown(() => {
			var nodes = e?.nodes;
			if (nodes?.end && get_parent_node(nodes.start)) {
				remove_effect_dom(nodes.start, nodes.end);
			}
		});
		render_fn(anchor);
	});
	if (!hydrating) {
		if (e.nodes === null) {
			e.nodes = { start: anchor, end: anchor, a: null, t: null };
		} else {
			e.nodes.end = anchor;
		}
	}
};
/** @line 62 */
() => {
	var a = ie(() => {
		(Q(() => {
			var f = a?.nodes;
			f?.end && Vt(f.start) && no(f.start, f.end);
		}),
			t(o));
	});
	x || (a.nodes === null ? (a.nodes = { start: o, end: o, a: null, t: null }) : (a.nodes.end = o));
};
/** @line 62 */
() => {
	var e = rd(() => {
		(n5(() => {
			var t = e?.nodes;
			t?.end && nN(t.start) && rg(t.start, t.end);
		}),
			n(i));
	});
	et || (null === e.nodes ? (e.nodes = { start: i, end: i, a: null, t: null }) : (e.nodes.end = i));
};
/** @line 63 */
() => {
	teardown(() => {
		var nodes = e?.nodes;
		if (nodes?.end && get_parent_node(nodes.start)) {
			remove_effect_dom(nodes.start, nodes.end);
		}
	});
	render_fn(anchor);
};
/** @line 63 */
() => {
	(Q(() => {
		var f = a?.nodes;
		f?.end && Vt(f.start) && no(f.start, f.end);
	}),
		t(o));
};
/** @line 66 */
() => {
	var nodes = e?.nodes;
	if (nodes?.end && get_parent_node(nodes.start)) {
		remove_effect_dom(nodes.start, nodes.end);
	}
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/css.js
 * @license MIT
 */
/** @line 11 */
(function append_styles2(anchor, css) {
	effect(() => {
		anchor = active_effect?.parent?.nodes?.start ?? anchor;
		var root = anchor.getRootNode();
		var target =
			/** @type {ShadowRoot} */
			root.host
				? /** @type {ShadowRoot} */
					root
				: /** @type {Document} */
					(root.head ?? /** @type {Document} */ root.ownerDocument.head);
		if (!(/** @type {Element} */ target.querySelector("#" + css.hash))) {
			const style = create_element("style");
			style.id = css.hash;
			set_text_content(style, css.code);
			append_child(target, style);
			if (dev_fallback_default) {
				register_style(css.hash, style);
			}
		}
	});
});
/** @line 11 */
(function bc(e, t) {
	de(() => {
		e = E?.parent?.nodes?.start ?? e;
		var r = e.getRootNode(),
			n = r.host ? r : (r.head ?? r.ownerDocument.head);
		if (!n.querySelector("#" + t.hash)) {
			let o = Le("style");
			((o.id = t.hash), ui(o, t.code), W(n, o), _ && Lu(t.hash, o));
		}
	});
});
/** @line 13 */
() => {
	anchor = active_effect?.parent?.nodes?.start ?? anchor;
	var root = anchor.getRootNode();
	var target =
		/** @type {ShadowRoot} */
		root.host
			? /** @type {ShadowRoot} */
				root
			: /** @type {Document} */
				(root.head ?? /** @type {Document} */ root.ownerDocument.head);
	if (!(/** @type {Element} */ target.querySelector("#" + css.hash))) {
		const style = create_element("style");
		style.id = css.hash;
		set_text_content(style, css.code);
		append_child(target, style);
		if (dev_fallback_default) {
			register_style(css.hash, style);
		}
	}
};
/** @line 13 */
() => {
	e = E?.parent?.nodes?.start ?? e;
	var r = e.getRootNode(),
		n = r.host ? r : (r.head ?? r.ownerDocument.head);
	if (!n.querySelector("#" + t.hash)) {
		let o = Le("style");
		((o.id = t.hash), ui(o, t.code), W(n, o), _ && Lu(t.hash, o));
	}
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/actions.js
 * @license MIT
 */
/** @line 14 */
(function action(dom, action2, get_value) {
	effect(() => {
		var payload = untrack(() => action2(dom, get_value?.()) || {});
		if (get_value && payload?.update) {
			var inited = false;
			var prev =
				/** @type {any} */
				{};
			render_effect(() => {
				var value = get_value();
				deep_read_state(value);
				if (inited && safe_not_equal(prev, value)) {
					prev = value;
					payload.update(value);
				}
			}, EFFECT_POST_COMMIT);
			inited = true;
		}
		if (payload?.destroy) {
			return () =>
				/** @type {Function} */
				payload.destroy();
		}
	});
});
/** @line 15 */
() => {
	var payload = untrack(() => action2(dom, get_value?.()) || {});
	if (get_value && payload?.update) {
		var inited = false;
		var prev =
			/** @type {any} */
			{};
		render_effect(() => {
			var value = get_value();
			deep_read_state(value);
			if (inited && safe_not_equal(prev, value)) {
				prev = value;
				payload.update(value);
			}
		}, EFFECT_POST_COMMIT);
		inited = true;
	}
	if (payload?.destroy) {
		return () =>
			/** @type {Function} */
			payload.destroy();
	}
};
/** @line 23 */
() => {
	var value = get_value();
	deep_read_state(value);
	if (inited && safe_not_equal(prev, value)) {
		prev = value;
		payload.update(value);
	}
};
/** @line 23 */
() => {
	var s = r();
	(Sn(s), o && Do(i, s) && ((i = s), n.update(s)));
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/attachments.js
 * @license MIT
 */
/** @line 12 */
(function attach(node, get_fn) {
	var fn = void 0;
	var e;
	managed(() => {
		if (fn !== (fn = get_fn())) {
			if (e) {
				destroy_effect(e);
				e = null;
			}
			if (fn) {
				e = branch(() => {
					effect(() =>
						/** @type {(node: Element) => void} */
						fn(node),
					);
				});
			}
		}
	});
});
/** @line 12 */
(function An(e, t) {
	var r = void 0,
		n;
	$i(() => {
		r !== (r = t()) &&
			(n && (fe(n), (n = null)),
			r &&
				(n = ie(() => {
					de(() => r(e));
				})));
	});
});
/** @line 12 */
(function oh(e, t) {
	var n,
		r = void 0;
	rc(() => {
		r !== (r = t()) &&
			(n && (r_(n), (n = null)),
			r &&
				(n = rd(() => {
					rr(() => r(e));
				})));
	});
});
/** @line 19 */
() => {
	if (fn !== (fn = get_fn())) {
		if (e) {
			destroy_effect(e);
			e = null;
		}
		if (fn) {
			e = branch(() => {
				effect(() =>
					/** @type {(node: Element) => void} */
					fn(node),
				);
			});
		}
	}
};
/** @line 19 */
() => {
	r !== (r = t()) &&
		(n && (fe(n), (n = null)),
		r &&
			(n = ie(() => {
				de(() => r(e));
			})));
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/attributes.js
 * @license MIT
 */
/** @line 63 */
(function remove_input_defaults(input) {
	if (!hydrating) return;
	var already_removed = false;
	var remove_defaults = () => {
		if (already_removed) return;
		already_removed = true;
		if (has_attribute(input, "value")) {
			var value = input.value;
			set_attribute2(input, "value", null);
			input.value = value;
		}
		if (has_attribute(input, "checked")) {
			var checked = input.checked;
			set_attribute2(input, "checked", null);
			input.checked = checked;
		}
	};
	input[FORM_RESET_HANDLER] = remove_defaults;
	queue_micro_task(remove_defaults);
	add_form_reset_listener();
});
/** @line 63 */
(function sa(e) {
	if (x) {
		var t = !1,
			r = () => {
				if (!t) {
					if (((t = !0), yn(e, "value"))) {
						var n = e.value;
						(Or(e, "value", null), (e.value = n));
					}
					if (yn(e, "checked")) {
						var o = e.checked;
						(Or(e, "checked", null), (e.checked = o));
					}
				}
			};
		((e[fr] = r), oe(r), Si());
	}
});
/** @line 74 */
() => {
	if (already_removed) return;
	already_removed = true;
	if (has_attribute(input, "value")) {
		var value = input.value;
		set_attribute2(input, "value", null);
		input.value = value;
	}
	if (has_attribute(input, "checked")) {
		var checked = input.checked;
		set_attribute2(input, "checked", null);
		input.checked = checked;
	}
};
/** @line 74 */
() => {
	if (!t) {
		if (((t = !0), yn(e, "value"))) {
			var n = e.value;
			(Or(e, "value", null), (e.value = n));
		}
		if (yn(e, "checked")) {
			var o = e.checked;
			(Or(e, "checked", null), (e.checked = o));
		}
	}
};
/** @line 101 */
(function set_value(element2, value) {
	var attributes = get_attributes(element2);
	if (
		attributes.value ===
			(attributes.value = // treat null and undefined the same for the initial value
				value ?? void 0) || // Only skip when `value` is a string (e.g. `<input>` / `<textarea>`): numeric
		// getters like `progress.value` and `meter.value` return a clamped number (or `0`
		// when unset), so `element.value === value` can match even when the underlying
		// attribute is stale or missing.
		(current_renderer == null &&
			typeof value === "string" &&
			/** @type {any} */
			element2.value === value)
	) {
		return;
	}
	set_element_value(element2, value);
});
/** @line 101 */
(function Cc(e, t) {
	var r = ho(e);
	r.value === (r.value = t ?? void 0) ||
		(h == null && typeof t == "string" && e.value === t) ||
		ci(e, t);
});
/** @line 101 */
(function oN(e, t) {
	var n = oB(e);
	n.value !== (n.value = t ?? void 0) &&
		(null != eV || "string" != typeof t || e.value !== t) &&
		nW(e, t);
});
/** @line 127 */
(function set_checked(element2, checked) {
	var attributes = get_attributes(element2);
	if (
		attributes.checked ===
		(attributes.checked = // treat null and undefined the same for the initial value
			checked ?? void 0)
	) {
		return;
	}
	set_element_checked(element2, checked);
});
/** @line 146 */
(function set_multiple(select, value) {
	var multiple = typeof value === "string" || !!value;
	var attributes = get_attributes(select);
	if (attributes.multiple === multiple) return;
	var initial = !hydrating && attributes.multiple === void 0;
	attributes.multiple = multiple;
	if (select.multiple === multiple) return;
	var options = initial && !multiple ? select.selectedOptions : null;
	var last = options && options.length > 1 ? options[options.length - 1] : null;
	select.multiple = multiple;
	if (last && !last.selected) {
		last.defaultSelected = false;
		last.defaultSelected = true;
	}
});
/** @line 146 */
(function aa(e, t) {
	var r = typeof t == "string" || !!t,
		n = ho(e);
	if (n.multiple !== r) {
		var o = !x && n.multiple === void 0;
		if (((n.multiple = r), e.multiple !== r)) {
			var i = o && !r ? e.selectedOptions : null,
				s = i && i.length > 1 ? i[i.length - 1] : null;
			((e.multiple = r), s && !s.selected && ((s.defaultSelected = !1), (s.defaultSelected = !0)));
		}
	}
});
/** @line 146 */
(function oz(e, t) {
	var n = "string" == typeof t || !!t,
		r = oB(e);
	if (r.multiple !== n) {
		var l = !et && void 0 === r.multiple;
		if (((r.multiple = n), e.multiple !== n)) {
			var i = l && !n ? e.selectedOptions : null,
				o = i && i.length > 1 ? i[i.length - 1] : null;
			((e.multiple = n), o && !o.selected && ((o.defaultSelected = !1), (o.defaultSelected = !0)));
		}
	}
});
/** @line 193 */
(function set_attribute2(element2, attribute, value, skip_warning) {
	var attributes = get_attributes(element2);
	if (hydrating) {
		attributes[attribute] = get_attribute(element2, attribute);
		if (
			attribute === "src" ||
			attribute === "srcset" ||
			(attribute === "href" && node_name(element2) === LINK_TAG)
		) {
			if (!skip_warning) {
				check_src_in_dev_hydration(element2, attribute, value ?? "");
			}
			return;
		}
	}
	var previous = attributes[attribute];
	if (previous === (attributes[attribute] = value)) return;
	if (value == null) {
		remove_attribute(element2, attribute);
	} else if (typeof value !== "string" && get_setters(element2).has(attribute)) {
		element2[attribute] = value;
	} else if (
		// while hydrating, skip a number or boolean whose string the server already rendered
		!(
			hydrating &&
			(typeof value === "number" || typeof value === "boolean") &&
			previous === String(value)
		)
	) {
		set_attribute(element2, attribute, value);
	}
});
/** @line 193 */
(function Or(e, t, r, n) {
	var o = ho(e);
	if (x && ((o[t] = bt(e, t)), t === "src" || t === "srcset" || (t === "href" && nt(e) === vp))) {
		n || wp(e, t, r ?? "");
		return;
	}
	var i = o[t];
	i !== (o[t] = r) &&
		(r == null
			? Xe(e, t)
			: typeof r != "string" && fa(e).has(t)
				? (e[t] = r)
				: (x && (typeof r == "number" || typeof r == "boolean") && i === String(r)) || yt(e, t, r));
});
/** @line 251 */
(function set_custom_element_data(node, prop2, value) {
	var previous_reaction = active_reaction;
	var previous_effect = active_effect;
	let was_hydrating = hydrating;
	if (hydrating) {
		set_hydrating(false);
	}
	set_active_reaction(null);
	set_active_effect(null);
	try {
		if (
			// `style` should use `set_attribute` rather than the setter
			prop2 !== "style" && // Don't compute setters for custom elements while they aren't registered yet,
			// because during their upgrade/instantiation they might add more setters.
			// Instead, fall back to a simple "an object, then set as property" heuristic.
			(setters_cache.has(get_attribute(node, "is") || node_name(node)) || // customElements may not be available in browser extension contexts
			!customElements ||
			customElements.get(get_attribute(node, "is") || node_name(node).toLowerCase())
				? get_setters(node).has(prop2)
				: value && typeof value === "object")
		) {
			node[prop2] = value;
		} else {
			set_attribute2(node, prop2, value == null ? value : String(value));
		}
	} finally {
		set_active_reaction(previous_reaction);
		set_active_effect(previous_effect);
		if (was_hydrating) {
			set_hydrating(true);
		}
	}
});
/** @line 251 */
(function Fc(e, t, r) {
	var n = A,
		o = E;
	let i = x;
	(x && q(!1), Te(null), ce(null));
	try {
		t !== "style" &&
		(oa.has(bt(e, "is") || nt(e)) ||
		!customElements ||
		customElements.get(bt(e, "is") || nt(e).toLowerCase())
			? fa(e).has(t)
			: r && typeof r == "object")
			? (e[t] = r)
			: Or(e, t, r == null ? r : String(r));
	} finally {
		(Te(n), ce(o), i && q(!0));
	}
});
/** @line 311 */
(function set_attributes(
	element2,
	prev,
	next2,
	css_hash,
	should_remove_defaults = false,
	skip_warning = false,
) {
	if (hydrating && should_remove_defaults && node_name(element2) === INPUT_TAG) {
		if (!("defaultValue" in next2 || "defaultChecked" in next2)) {
			remove_input_defaults(
				/** @type {HTMLInputElement} */
				element2,
			);
		}
	}
	var attributes = get_attributes(element2);
	var is_custom_element = attributes[IS_CUSTOM_ELEMENT];
	var preserve_attribute_case = !attributes[IS_HTML];
	let is_hydrating_custom_element = hydrating && is_custom_element;
	if (is_hydrating_custom_element) {
		set_hydrating(false);
	}
	var current = prev || {};
	var is_option_element = node_name(element2) === OPTION_TAG;
	var is_select_element = node_name(element2) === SELECT_TAG;
	try {
		for (var key2 in prev) {
			if (!(key2 in next2) && key2[0] + key2[1] !== "$$") {
				next2[key2] = null;
			}
		}
		if (next2.class) {
			next2.class = clsx(next2.class);
		} else if (css_hash || next2[CLASS]) {
			next2.class = null;
		}
		if (next2[STYLE]) {
			next2.style ??= null;
		}
		var setters = get_setters(element2);
		if (
			// the following logic only makes sense in a DOM environment
			current_renderer == null &&
			node_name(element2) === INPUT_TAG &&
			"type" in next2 &&
			("value" in next2 || "__value" in next2)
		) {
			var type = next2.type;
			if (type !== current.type || (type === void 0 && element2.hasAttribute("type"))) {
				current.type = type;
				set_attribute2(element2, "type", type, skip_warning);
			}
		}
		var multiple;
		for (const key3 in next2) {
			let value = next2[key3];
			if (is_option_element && key3 === "value" && value == null) {
				element2.value = element2.__value = "";
				current[key3] = value;
				continue;
			}
			if (is_select_element && current_renderer == null && key3.toLowerCase() === "multiple") {
				multiple = value;
				continue;
			}
			if (key3 === "class") {
				var is_html = current_renderer == null && element2.namespaceURI === NAMESPACE_HTML;
				set_class(element2, is_html, value, css_hash, prev?.[CLASS], next2[CLASS]);
				current[key3] = value;
				current[CLASS] = next2[CLASS];
				continue;
			}
			if (key3 === "style") {
				set_style(element2, value, prev?.[STYLE], next2[STYLE]);
				current[key3] = value;
				current[STYLE] = next2[STYLE];
				continue;
			}
			var prev_value = current[key3];
			if (value === prev_value && !(value === void 0 && has_attribute(element2, key3))) {
				continue;
			}
			current[key3] = value;
			var prefix = key3[0] + key3[1];
			if (prefix === "$$") continue;
			if (prefix !== "on" && key3.length > 2 && prefix.toLowerCase() === "on") continue;
			if (prefix === "on") {
				const opts = {};
				const event_handle_key = "$$" + key3;
				let event_name = key3.slice(2);
				var is_delegated = current_renderer == null && can_delegate_event(event_name);
				if (is_capture_event(event_name)) {
					event_name = event_name.slice(0, -7);
					opts.capture = true;
				}
				if (!is_delegated && prev_value) {
					if (value != null) continue;
					remove_event_listener(element2, event_name, current[event_handle_key], opts);
					current[event_handle_key] = null;
				}
				if (is_delegated) {
					delegated(event_name, element2, value);
					delegate([event_name]);
				} else if (value != null) {
					let handle = function (...args) {
						current[key3].apply(this, args);
					};
					current[event_handle_key] = create_event(event_name, element2, handle, opts);
				}
			} else if (key3 === "style") {
				set_attribute2(element2, key3, value);
			} else if (key3 === "autofocus") {
				if (current_renderer == null) {
					autofocus(
						/** @type {HTMLElement} */
						element2,
						Boolean(value),
					);
				} else {
					if (value) {
						set_attribute(element2, key3, value);
					} else {
						remove_attribute(element2, key3);
					}
				}
			} else if (
				!is_custom_element &&
				(key3 === "__value" || (key3 === "value" && value != null))
			) {
				element2.__value = value;
				if (
					prev_value == null ||
					current_renderer != null || // Only skip when `value` is a string (see `set_value` for why numeric getters
					// like `progress.value` and `meter.value` cannot use this shortcut)
					typeof value !== "string" || // @ts-ignore
					element2.value !== value
				) {
					set_element_value(element2, value);
				}
			} else if (key3 === "selected" && is_option_element) {
				set_selected(
					/** @type {HTMLOptionElement} */
					element2,
					value,
				);
			} else {
				var name = key3;
				if (!preserve_attribute_case) {
					name = normalize_attribute(name);
				}
				var is_default = name === "defaultValue" || name === "defaultChecked";
				if (is_select_element && name === "defaultValue") continue;
				if (value == null && !is_custom_element && !is_default) {
					attributes[key3] = null;
					if ((name === "value" || name === "checked") && current_renderer == null) {
						let input =
							/** @type {HTMLInputElement} */
							element2;
						const use_default = prev === void 0;
						if (name === "value") {
							let previous = input.defaultValue;
							remove_attribute(input, name);
							set_element_default_value(input, previous);
							set_element_value(input, (input.__value = use_default ? previous : null));
						} else {
							let previous = input.defaultChecked;
							remove_attribute(input, name);
							set_element_default_checked(input, previous);
							set_element_checked(input, use_default ? previous : false);
						}
					} else {
						remove_attribute(element2, key3);
						if (name === "value") {
							element2.__value = null;
						}
					}
				} else if (is_default && current_renderer != null) {
					if (name === "defaultValue") {
						set_element_default_value(element2, value);
					} else {
						set_element_default_checked(element2, value);
					}
					if (name in attributes) attributes[name] = UNINITIALIZED;
				} else if (
					is_default ||
					((is_custom_element || typeof value !== "string") && setters.has(name))
				) {
					element2[name] = value;
					if (name in attributes) attributes[name] = UNINITIALIZED;
				} else if (current_renderer != null || typeof value !== "function") {
					set_attribute2(element2, name, value, skip_warning);
				}
			}
		}
		if (is_select_element && current_renderer == null) {
			set_multiple(
				/** @type {HTMLSelectElement} */
				element2,
				multiple,
			);
		}
	} finally {
		if (is_hydrating_custom_element) {
			set_hydrating(true);
		}
	}
	return current;
});
/** @line 311 */
(function hp(e, t, r, n, o = !1, i = !1) {
	x && o && nt(e) === Sc && ("defaultValue" in r || "defaultChecked" in r || sa(e));
	var s = ho(e),
		a = s[Ac],
		f = !s[Nc];
	let l = x && a;
	l && q(!1);
	var c = t || {},
		u = nt(e) === mp,
		m = nt(e) === Rc;
	try {
		for (var d in t) !(d in r) && d[0] + d[1] !== "$$" && (r[d] = null);
		(r.class ? (r.class = Bi(r.class)) : (n || r[Xr]) && (r.class = null),
			r[Zr] && (r.style ??= null));
		var p = fa(e);
		if (h == null && nt(e) === Sc && "type" in r && ("value" in r || "__value" in r)) {
			var y = r.type;
			(y !== c.type || (y === void 0 && e.hasAttribute("type"))) &&
				((c.type = y), Or(e, "type", y, i));
		}
		var v;
		for (let C in r) {
			let O = r[C];
			if (u && C === "value" && O == null) {
				((e.value = e.__value = ""), (c[C] = O));
				continue;
			}
			if (m && h == null && C.toLowerCase() === "multiple") {
				v = O;
				continue;
			}
			if (C === "class") {
				var g = h == null && e.namespaceURI === Mr;
				(ji(e, g, O, n, t?.[Xr], r[Xr]), (c[C] = O), (c[Xr] = r[Xr]));
				continue;
			}
			if (C === "style") {
				(Gi(e, O, t?.[Zr], r[Zr]), (c[C] = O), (c[Zr] = r[Zr]));
				continue;
			}
			var w = c[C];
			if (!(O === w && !(O === void 0 && yn(e, C)))) {
				c[C] = O;
				var b = C[0] + C[1];
				if (b !== "$$" && !(b !== "on" && C.length > 2 && b.toLowerCase() === "on"))
					if (b === "on") {
						let z = {},
							V = "$$" + C,
							P = C.slice(2);
						var T = h == null && Ql(P);
						if ((Jl(P) && ((P = P.slice(0, -7)), (z.capture = !0)), !T && w)) {
							if (O != null) continue;
							(mi(e, P, c[V], z), (c[V] = null));
						}
						if (T) (Ci(P, e, O), Oi([P]));
						else if (O != null) {
							let ge = function (...Ye) {
								c[C].apply(this, Ye);
							};
							c[V] = Bs(P, e, ge, z);
						}
					} else if (C === "style") Or(e, C, O);
					else if (C === "autofocus") h == null ? Ti(e, !!O) : O ? yt(e, C, O) : Xe(e, C);
					else if (!a && (C === "__value" || (C === "value" && O != null)))
						((e.__value = O),
							(w == null || h != null || typeof O != "string" || e.value !== O) && ci(e, O));
					else if (C === "selected" && u) vo(e, O);
					else {
						var N = C;
						f || (N = eu(N));
						var te = N === "defaultValue" || N === "defaultChecked";
						if (m && N === "defaultValue") continue;
						if (O == null && !a && !te)
							if (((s[C] = null), (N === "value" || N === "checked") && h == null)) {
								let z = e,
									V = t === void 0;
								if (N === "value") {
									let P = z.defaultValue;
									(Xe(z, N), _i(z, P), ci(z, (z.__value = V ? P : null)));
								} else {
									let P = z.defaultChecked;
									(Xe(z, N), di(z, P), Ms(z, V ? P : !1));
								}
							} else (Xe(e, C), N === "value" && (e.__value = null));
						else
							te && h != null
								? (N === "defaultValue" ? _i(e, O) : di(e, O), N in s && (s[N] = H))
								: te || ((a || typeof O != "string") && p.has(N))
									? ((e[N] = O), N in s && (s[N] = H))
									: (h != null || typeof O != "function") && Or(e, N, O, i);
					}
			}
		}
		m && h == null && aa(e, v);
	} finally {
		l && q(!0);
	}
	return c;
});
/** @line 593 */
(function attribute_effect(
	element2,
	fn,
	sync2 = [],
	async2 = [],
	blockers = [],
	css_hash,
	should_remove_defaults = false,
	skip_warning = false,
) {
	flatten(blockers, sync2, async2, (values) => {
		var prev = void 0;
		var effects = {};
		var is_select = node_name(element2) === SELECT_TAG;
		var inited = false;
		managed(() => {
			var next2 = fn(...values.map(get));
			var current = set_attributes(
				element2,
				prev,
				next2,
				css_hash,
				should_remove_defaults,
				skip_warning,
			);
			if (inited && is_select) {
				var select2 =
					/** @type {HTMLSelectElement} */
					element2;
				if ("defaultValue" in next2) {
					set_default_select_value(select2, next2.defaultValue);
				}
				if ("value" in next2) {
					select_option(select2, next2.value);
				}
			}
			for (let symbol of Object.getOwnPropertySymbols(effects)) {
				if (!next2[symbol]) destroy_effect(effects[symbol]);
			}
			for (let symbol of Object.getOwnPropertySymbols(next2)) {
				var n = next2[symbol];
				if (symbol.description === ATTACHMENT_KEY && (!prev || n !== prev[symbol])) {
					if (effects[symbol]) destroy_effect(effects[symbol]);
					effects[symbol] = branch(() => attach(element2, () => n));
				}
				current[symbol] = n;
			}
			prev = current;
		});
		if (is_select) {
			var select =
				/** @type {HTMLSelectElement} */
				element2;
			effect(() => {
				var attrs =
					/** @type {Record<string | symbol, any>} */
					prev;
				if ("defaultValue" in attrs) {
					set_default_select_value(select, attrs.defaultValue);
				}
				select_option(select, attrs.value, true);
				init_select(select);
			});
		}
		inited = true;
	});
});
/** @line 593 */
(function Lc(e, t, r = [], n = [], o = [], i, s = !1, a = !1) {
	xr(o, r, n, (f) => {
		var l = void 0,
			c = {},
			u = nt(e) === Rc,
			m = !1;
		if (
			($i(() => {
				var p = t(...f.map(R)),
					y = hp(e, l, p, i, s, a);
				if (m && u) {
					var v = e;
					("defaultValue" in p && mo(v, p.defaultValue), "value" in p && Kr(v, p.value));
				}
				for (let w of Object.getOwnPropertySymbols(c)) p[w] || fe(c[w]);
				for (let w of Object.getOwnPropertySymbols(p)) {
					var g = p[w];
					(w.description === xo &&
						(!l || g !== l[w]) &&
						(c[w] && fe(c[w]), (c[w] = ie(() => An(e, () => g)))),
						(y[w] = g));
				}
				l = y;
			}),
			u)
		) {
			var d = e;
			de(() => {
				var p = l;
				("defaultValue" in p && mo(d, p.defaultValue), Kr(d, p.value, !0), Wi(d));
			});
		}
		m = !0;
	});
});
/** @line 603 */
(values) => {
	var prev = void 0;
	var effects = {};
	var is_select = node_name(element2) === SELECT_TAG;
	var inited = false;
	managed(() => {
		var next2 = fn(...values.map(get));
		var current = set_attributes(
			element2,
			prev,
			next2,
			css_hash,
			should_remove_defaults,
			skip_warning,
		);
		if (inited && is_select) {
			var select2 =
				/** @type {HTMLSelectElement} */
				element2;
			if ("defaultValue" in next2) {
				set_default_select_value(select2, next2.defaultValue);
			}
			if ("value" in next2) {
				select_option(select2, next2.value);
			}
		}
		for (let symbol of Object.getOwnPropertySymbols(effects)) {
			if (!next2[symbol]) destroy_effect(effects[symbol]);
		}
		for (let symbol of Object.getOwnPropertySymbols(next2)) {
			var n = next2[symbol];
			if (symbol.description === ATTACHMENT_KEY && (!prev || n !== prev[symbol])) {
				if (effects[symbol]) destroy_effect(effects[symbol]);
				effects[symbol] = branch(() => attach(element2, () => n));
			}
			current[symbol] = n;
		}
		prev = current;
	});
	if (is_select) {
		var select =
			/** @type {HTMLSelectElement} */
			element2;
		effect(() => {
			var attrs =
				/** @type {Record<string | symbol, any>} */
				prev;
			if ("defaultValue" in attrs) {
				set_default_select_value(select, attrs.defaultValue);
			}
			select_option(select, attrs.value, true);
			init_select(select);
		});
	}
	inited = true;
};
/** @line 603 */
(f) => {
	var l = void 0,
		c = {},
		u = nt(e) === Rc,
		m = !1;
	if (
		($i(() => {
			var p = t(...f.map(R)),
				y = hp(e, l, p, i, s, a);
			if (m && u) {
				var v = e;
				("defaultValue" in p && mo(v, p.defaultValue), "value" in p && Kr(v, p.value));
			}
			for (let w of Object.getOwnPropertySymbols(c)) p[w] || fe(c[w]);
			for (let w of Object.getOwnPropertySymbols(p)) {
				var g = p[w];
				(w.description === xo &&
					(!l || g !== l[w]) &&
					(c[w] && fe(c[w]), (c[w] = ie(() => An(e, () => g)))),
					(y[w] = g));
			}
			l = y;
		}),
		u)
	) {
		var d = e;
		de(() => {
			var p = l;
			("defaultValue" in p && mo(d, p.defaultValue), Kr(d, p.value, !0), Wi(d));
		});
	}
	m = !0;
};
/** @line 613 */
() => {
	var next2 = fn(...values.map(get));
	var current = set_attributes(
		element2,
		prev,
		next2,
		css_hash,
		should_remove_defaults,
		skip_warning,
	);
	if (inited && is_select) {
		var select2 =
			/** @type {HTMLSelectElement} */
			element2;
		if ("defaultValue" in next2) {
			set_default_select_value(select2, next2.defaultValue);
		}
		if ("value" in next2) {
			select_option(select2, next2.value);
		}
	}
	for (let symbol of Object.getOwnPropertySymbols(effects)) {
		if (!next2[symbol]) destroy_effect(effects[symbol]);
	}
	for (let symbol of Object.getOwnPropertySymbols(next2)) {
		var n = next2[symbol];
		if (symbol.description === ATTACHMENT_KEY && (!prev || n !== prev[symbol])) {
			if (effects[symbol]) destroy_effect(effects[symbol]);
			effects[symbol] = branch(() => attach(element2, () => n));
		}
		current[symbol] = n;
	}
	prev = current;
};
/** @line 613 */
() => {
	var p = t(...f.map(R)),
		y = hp(e, l, p, i, s, a);
	if (m && u) {
		var v = e;
		("defaultValue" in p && mo(v, p.defaultValue), "value" in p && Kr(v, p.value));
	}
	for (let w of Object.getOwnPropertySymbols(c)) p[w] || fe(c[w]);
	for (let w of Object.getOwnPropertySymbols(p)) {
		var g = p[w];
		(w.description === xo &&
			(!l || g !== l[w]) &&
			(c[w] && fe(c[w]), (c[w] = ie(() => An(e, () => g)))),
			(y[w] = g));
	}
	l = y;
};
/** @line 658 */
() => {
	var attrs =
		/** @type {Record<string | symbol, any>} */
		prev;
	if ("defaultValue" in attrs) {
		set_default_select_value(select, attrs.defaultValue);
	}
	select_option(select, attrs.value, true);
	init_select(select);
};
/** @line 658 */
() => {
	var p = l;
	("defaultValue" in p && mo(d, p.defaultValue), Kr(d, p.value, !0), Wi(d));
};
/** @line 678 */
(function get_attributes(element2) {
	return (
		/** @type {Record<string | symbol, unknown>} **/
		/** @type {any} */
		(element2[ATTRIBUTES_CACHE] ??= {
			[IS_CUSTOM_ELEMENT]: node_name(element2).includes("-"),
			[IS_HTML]: current_renderer == null && element2.namespaceURI === NAMESPACE_HTML,
		})
	);
});
/** @line 678 */
(function oB(e) {
	return (e[W] ??= { [oM]: nP(e).includes("-"), [oA]: null == eV && e.namespaceURI === f });
});
/** @line 692 */
(function get_setters(element2) {
	if (current_renderer) return empty_setters;
	var is2 = get_attribute(element2, "is");
	var cache_key = is2 || node_name(element2);
	var setters = setters_cache.get(cache_key);
	if (setters) return setters;
	setters = /* @__PURE__ */ new Set();
	if (
		!customElements ||
		!(is2 || cache_key.includes("-")) ||
		customElements.get(is2 || cache_key.toLowerCase())
	) {
		setters_cache.set(cache_key, setters);
	}
	var descriptors;
	var proto = element2;
	var element_proto = Element.prototype;
	while (element_proto !== proto) {
		descriptors = get_descriptors(proto);
		for (var key2 in descriptors) {
			if (
				descriptors[key2].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
				key2 !== "innerHTML" &&
				key2 !== "textContent" &&
				key2 !== "innerText"
			) {
				setters.add(key2);
			}
		}
		proto = get_prototype_of(proto);
	}
	return setters;
});
/** @line 692 */
(function fa(e) {
	if (h) return gp;
	var t = bt(e, "is"),
		r = t || nt(e),
		n = oa.get(r);
	if (n) return n;
	((n = new Set()),
		(!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) &&
			oa.set(r, n));
	for (var o, i = e, s = Element.prototype; s !== i;) {
		o = bo(i);
		for (var a in o)
			o[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && n.add(a);
		i = Yt(i);
	}
	return n;
});
/** @line 692 */
(function oK(e) {
	if (eV) return oU;
	var t,
		n = nU(e, "is"),
		r = n || nP(e),
		l = oH.get(r);
	if (l) return l;
	((l = new Set()),
		(!customElements || !(n || r.includes("-")) || customElements.get(n || r.toLowerCase())) &&
			oH.set(r, l));
	for (var i = e, o = Element.prototype; o !== i;) {
		for (var a in (t = k(i)))
			t[a].set && "innerHTML" !== a && "textContent" !== a && "innerText" !== a && l.add(a);
		i = E(i);
	}
	return l;
});
/** @line 742 */
(function check_src_in_dev_hydration(element2, attribute, value) {
	if (!dev_fallback_default || current_renderer != null) return;
	if (attribute === "srcset" && srcset_url_equal(element2, value)) return;
	if (src_url_equal(get_attribute(element2, attribute) ?? "", value)) return;
	hydration_attribute_changed({
		attribute,
		html: element2.outerHTML.replace(element2.innerHTML, element2.innerHTML && "..."),
		value: String(value),
	});
});
/** @line 742 */
(function wp(e, t, r) {
	!_ ||
		h != null ||
		(t === "srcset" && xp(e, r)) ||
		ia(bt(e, t) ?? "", r) ||
		za({
			attribute: t,
			html: e.outerHTML.replace(e.innerHTML, e.innerHTML && "..."),
			value: String(r),
		});
});
/** @line 759 */
(function src_url_equal(element_src, url) {
	if (element_src === url || current_renderer != null) return true;
	return new URL(element_src, document.baseURI).href === new URL(url, document.baseURI).href;
});
/** @line 759 */
(function ia(e, t) {
	return e === t || h != null
		? !0
		: new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
});
/** @line 774 */
(function srcset_url_equal(element2, srcset) {
	if (current_renderer != null) return true;
	var element_urls = split_srcset(element2.srcset);
	var urls = split_srcset(srcset);
	return (
		urls.length === element_urls.length &&
		urls.every(
			([url, width], i) =>
				width === element_urls[i][1] && // We need to test both ways because Vite will create an a full URL with
				// `new URL(asset, import.meta.url).href` for the client when `base: './'`, and the
				// relative URLs inside srcset are not automatically resolved to absolute URLs by
				// browsers (in contrast to img.src). This means both SSR and DOM code could
				// contain relative or absolute URLs.
				(src_url_equal(element_urls[i][0], url) || src_url_equal(url, element_urls[i][0])),
		)
	);
});
/** @line 774 */
(function xp(e, t) {
	if (h != null) return !0;
	var r = kc(e.srcset),
		n = kc(t);
	return (
		n.length === r.length &&
		n.every(([o, i], s) => i === r[s][1] && (ia(r[s][0], o) || ia(o, r[s][0])))
	);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/bindings/document.js
 * @license MIT
 */
/** @line 7 */
(function bind_active_element(update2) {
	listen(document, ["focusin", "focusout"], (event2) => {
		if (event2 && event2.type === "focusout" && /** @type {FocusEvent} */ event2.relatedTarget) {
			return;
		}
		without_reactive_context(() => update2(document.activeElement));
	});
});
/** @line 7 */
(function qc(e) {
	Pe(document, ["focusin", "focusout"], (t) => {
		(t && t.type === "focusout" && t.relatedTarget) || lt(() => e(document.activeElement));
	});
});
/** @line 7 */
(function o0(e) {
	rM(document, ["focusin", "focusout"], (t) => {
		(t && "focusout" === t.type && t.relatedTarget) || rA(() => e(document.activeElement));
	});
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/bindings/input.js
 * @license MIT
 */
/** @line 18 */
(function bind_value(input, get3, set2 = get3) {
	var batches = /* @__PURE__ */ new WeakSet();
	listen_to_event_and_reset_event(input, "input", async (is_reset) => {
		if (dev_fallback_default && input.type === "checkbox") {
			bind_invalid_checkbox_value();
		}
		var value = is_reset ? input.defaultValue : input.value;
		value = is_numberlike_input(input) ? to_number(value) : value;
		set2(value);
		if (current_batch !== null) {
			batches.add(current_batch);
		}
		await tick();
		if (value !== (value = get3())) {
			var start = input.selectionStart;
			var end = input.selectionEnd;
			var length = input.value.length;
			input.value = value ?? "";
			if (end !== null) {
				var new_length = input.value.length;
				if (start === end && end === length && new_length > length) {
					input.selectionStart = new_length;
					input.selectionEnd = new_length;
				} else {
					input.selectionStart = start;
					input.selectionEnd = Math.min(end, new_length);
				}
			}
		}
	});
	if (
		// If we are hydrating and the value has since changed,
		// then use the updated value from the input instead.
		(hydrating && input.defaultValue !== input.value) || // If defaultValue is set, then value == defaultValue
		// TODO Svelte 6: remove input.value check and set to empty string?
		(untrack(get3) == null && input.value)
	) {
		set2(is_numberlike_input(input) ? to_number(input.value) : input.value);
		if (current_batch !== null) {
			batches.add(current_batch);
		}
	}
	render_effect(() => {
		if (dev_fallback_default && input.type === "checkbox") {
			bind_invalid_checkbox_value();
		}
		var value = get3();
		if (input === document.activeElement) {
			if (
				batches.has(
					/** @type {Batch} */
					view_batch,
				)
			) {
				return;
			}
		}
		if (is_numberlike_input(input) && value === to_number(input.value)) {
			return;
		}
		if (input.type === "date" && !value && !input.value) {
			return;
		}
		if (value !== input.value) {
			input.value = value ?? "";
		}
	});
});
/** @line 18 */
(function Vc(e, t, r = t) {
	var n = new WeakSet();
	(Wr(e, "input", async (o) => {
		_ && e.type === "checkbox" && is();
		var i = o ? e.defaultValue : e.value;
		if (((i = ca(e) ? _a(i) : i), r(i), S !== null && n.add(S), await ao(), i !== (i = t()))) {
			var s = e.selectionStart,
				a = e.selectionEnd,
				f = e.value.length;
			if (((e.value = i ?? ""), a !== null)) {
				var l = e.value.length;
				s === a && a === f && l > f
					? ((e.selectionStart = l), (e.selectionEnd = l))
					: ((e.selectionStart = s), (e.selectionEnd = Math.min(a, l)));
			}
		}
	}),
		((x && e.defaultValue !== e.value) || (L(t) == null && e.value)) &&
			(r(ca(e) ? _a(e.value) : e.value), S !== null && n.add(S)),
		G(() => {
			_ && e.type === "checkbox" && is();
			var o = t();
			(e === document.activeElement && n.has(J)) ||
				(ca(e) && o === _a(e.value)) ||
				(e.type === "date" && !o && !e.value) ||
				(o !== e.value && (e.value = o ?? ""));
		}));
});
/** @line 18 */
(function o1(e, t, n = t) {
	var r = new WeakSet();
	(rO(e, "input", async (l) => {
		p && "checkbox" === e.type && ep();
		var i = l ? e.defaultValue : e.value;
		if ((n((i = o3(e) ? o5(i) : i)), null !== tv && r.add(tv), await lv(), i !== (i = t()))) {
			var o = e.selectionStart,
				a = e.selectionEnd,
				s = e.value.length;
			if (((e.value = i ?? ""), null !== a)) {
				var u = e.value.length;
				o === a && a === s && u > s
					? ((e.selectionStart = u), (e.selectionEnd = u))
					: ((e.selectionStart = o), (e.selectionEnd = Math.min(a, u)));
			}
		}
	}),
		((et && e.defaultValue !== e.value) || (null == lm(t) && e.value)) &&
			(n(o3(e) ? o5(e.value) : e.value), null !== tv && r.add(tv)),
		ra(() => {
			p && "checkbox" === e.type && ep();
			var n = t();
			(e === document.activeElement && r.has(ty)) ||
				(o3(e) && n === o5(e.value)) ||
				(("date" !== e.type || n || e.value) && n !== e.value && (e.value = n ?? ""));
		}));
});
/** @line 21 */
async (is_reset) => {
	if (dev_fallback_default && input.type === "checkbox") {
		bind_invalid_checkbox_value();
	}
	var value = is_reset ? input.defaultValue : input.value;
	value = is_numberlike_input(input) ? to_number(value) : value;
	set2(value);
	if (current_batch !== null) {
		batches.add(current_batch);
	}
	await tick();
	if (value !== (value = get3())) {
		var start = input.selectionStart;
		var end = input.selectionEnd;
		var length = input.value.length;
		input.value = value ?? "";
		if (end !== null) {
			var new_length = input.value.length;
			if (start === end && end === length && new_length > length) {
				input.selectionStart = new_length;
				input.selectionEnd = new_length;
			} else {
				input.selectionStart = start;
				input.selectionEnd = Math.min(end, new_length);
			}
		}
	}
};
/** @line 21 */
async (o) => {
	_ && e.type === "checkbox" && is();
	var i = o ? e.defaultValue : e.value;
	if (((i = ca(e) ? _a(i) : i), r(i), S !== null && n.add(S), await ao(), i !== (i = t()))) {
		var s = e.selectionStart,
			a = e.selectionEnd,
			f = e.value.length;
		if (((e.value = i ?? ""), a !== null)) {
			var l = e.value.length;
			s === a && a === f && l > f
				? ((e.selectionStart = l), (e.selectionEnd = l))
				: ((e.selectionStart = s), (e.selectionEnd = Math.min(a, l)));
		}
	}
};
/** @line 21 */
async (l) => {
	p && "checkbox" === e.type && ep();
	var i = l ? e.defaultValue : e.value;
	if ((n((i = o3(e) ? o5(i) : i)), null !== tv && r.add(tv), await lv(), i !== (i = t()))) {
		var o = e.selectionStart,
			a = e.selectionEnd,
			s = e.value.length;
		if (((e.value = i ?? ""), null !== a)) {
			var u = e.value.length;
			o === a && a === s && u > s
				? ((e.selectionStart = u), (e.selectionEnd = u))
				: ((e.selectionStart = o), (e.selectionEnd = Math.min(a, u)));
		}
	}
};
/** @line 80 */
() => {
	if (dev_fallback_default && input.type === "checkbox") {
		bind_invalid_checkbox_value();
	}
	var value = get3();
	if (input === document.activeElement) {
		if (
			batches.has(
				/** @type {Batch} */
				view_batch,
			)
		) {
			return;
		}
	}
	if (is_numberlike_input(input) && value === to_number(input.value)) {
		return;
	}
	if (input.type === "date" && !value && !input.value) {
		return;
	}
	if (value !== input.value) {
		input.value = value ?? "";
	}
};
/** @line 80 */
() => {
	_ && e.type === "checkbox" && is();
	var o = t();
	(e === document.activeElement && n.has(J)) ||
		(ca(e) && o === _a(e.value)) ||
		(e.type === "date" && !o && !e.value) ||
		(o !== e.value && (e.value = o ?? ""));
};
/** @line 80 */
() => {
	p && "checkbox" === e.type && ep();
	var n = t();
	(e === document.activeElement && r.has(ty)) ||
		(o3(e) && n === o5(e.value)) ||
		(("date" !== e.type || n || e.value) && n !== e.value && (e.value = n ?? ""));
};
/** @line 130 */
(function bind_group(inputs, group_index, input, get3, set2 = get3) {
	var is_checkbox = input.type === "checkbox";
	var binding_group = inputs;
	let hydration_mismatch2 = false;
	if (group_index !== null) {
		for (var index2 of group_index) {
			binding_group = binding_group[index2] ??= [];
		}
	}
	binding_group.push(input);
	listen_to_event_and_reset_event(
		input,
		"change",
		() => {
			var value = input.__value;
			if (is_checkbox) {
				value = get_binding_group_value(binding_group, value, input.checked);
			}
			set2(value);
		},
		// TODO better default value handling
		() => set2(is_checkbox ? [] : null),
	);
	render_effect(() => {
		var value = get3();
		if (hydrating && input.defaultChecked !== input.checked) {
			hydration_mismatch2 = true;
			return;
		}
		if (is_checkbox) {
			value = value || [];
			input.checked = is_selected(value, input.__value);
		} else {
			input.checked = is(input.__value, value);
		}
	});
	teardown(() => {
		var index3 = binding_group.indexOf(input);
		if (index3 !== -1) {
			binding_group.splice(index3, 1);
		}
	});
	if (!pending2.has(binding_group)) {
		pending2.add(binding_group);
		queue_micro_task(() => {
			binding_group.sort((a, b) => (a.compareDocumentPosition(b) === 4 ? -1 : 1));
			pending2.delete(binding_group);
		});
	}
	queue_micro_task(() => {
		if (hydration_mismatch2) {
			var value;
			if (is_checkbox) {
				value = get_binding_group_value(binding_group, value, input.checked);
			} else {
				var hydration_input = binding_group.find((input2) => input2.checked);
				value = hydration_input?.__value;
			}
			set2(value);
		}
	});
});
/** @line 130 */
(function Uc(e, t, r, n, o = n) {
	var i = r.type === "checkbox",
		s = e;
	let a = !1;
	if (t !== null) for (var f of t) s = s[f] ??= [];
	(s.push(r),
		Wr(
			r,
			"change",
			() => {
				var l = r.__value;
				(i && (l = Bc(s, l, r.checked)), o(l));
			},
			() => o(i ? [] : null),
		),
		G(() => {
			var l = n();
			if (x && r.defaultChecked !== r.checked) {
				a = !0;
				return;
			}
			i ? ((l = l || []), (r.checked = oo(l, r.__value))) : (r.checked = eo(r.__value, l));
		}),
		Q(() => {
			var l = s.indexOf(r);
			l !== -1 && s.splice(l, 1);
		}),
		ua.has(s) ||
			(ua.add(s),
			oe(() => {
				(s.sort((l, c) => (l.compareDocumentPosition(c) === 4 ? -1 : 1)), ua.delete(s));
			})),
		oe(() => {
			if (a) {
				var l;
				if (i) l = Bc(s, l, r.checked);
				else {
					var c = s.find((u) => u.checked);
					l = c?.__value;
				}
				o(l);
			}
		}));
});
/** @line 130 */
(function o4(e, t, n, r, l = r) {
	var i = "checkbox" === n.type,
		o = e;
	let a = !1;
	if (null !== t) for (var s of t) o = o[s] ??= [];
	(o.push(n),
		rO(
			n,
			"change",
			() => {
				var e = n.__value;
				(i && (e = o6(o, e, n.checked)), l(e));
			},
			() => l(i ? [] : null),
		),
		ra(() => {
			var e = r();
			if (et && n.defaultChecked !== n.checked) {
				a = !0;
				return;
			}
			i ? (n.checked = rC((e = e || []), n.__value)) : (n.checked = nd(n.__value, e));
		}),
		n5(() => {
			var e = o.indexOf(n);
			-1 !== e && o.splice(e, 1);
		}),
		o2.has(o) ||
			(o2.add(o),
			eT(() => {
				(o.sort((e, t) => (4 === e.compareDocumentPosition(t) ? -1 : 1)), o2.delete(o));
			})),
		eT(() => {
			if (a) {
				var e;
				if (i) e = o6(o, e, n.checked);
				else {
					var t = o.find((e) => e.checked);
					e = t?.__value;
				}
				l(e);
			}
		}));
});
/** @line 163 */
() => {
	var value = get3();
	if (hydrating && input.defaultChecked !== input.checked) {
		hydration_mismatch2 = true;
		return;
	}
	if (is_checkbox) {
		value = value || [];
		input.checked = is_selected(value, input.__value);
	} else {
		input.checked = is(input.__value, value);
	}
};
/** @line 163 */
() => {
	var l = n();
	if (x && r.defaultChecked !== r.checked) {
		a = !0;
		return;
	}
	i ? ((l = l || []), (r.checked = oo(l, r.__value))) : (r.checked = eo(r.__value, l));
};
/** @line 163 */
() => {
	var e = r();
	if (et && n.defaultChecked !== n.checked) {
		a = !0;
		return;
	}
	i ? (n.checked = rC((e = e || []), n.__value)) : (n.checked = nd(n.__value, e));
};
/** @line 201 */
() => {
	if (hydration_mismatch2) {
		var value;
		if (is_checkbox) {
			value = get_binding_group_value(binding_group, value, input.checked);
		} else {
			var hydration_input = binding_group.find((input2) => input2.checked);
			value = hydration_input?.__value;
		}
		set2(value);
	}
};
/** @line 201 */
() => {
	if (a) {
		var l;
		if (i) l = Bc(s, l, r.checked);
		else {
			var c = s.find((u) => u.checked);
			l = c?.__value;
		}
		o(l);
	}
};
/** @line 224 */
(function bind_checked(input, get3, set2 = get3) {
	listen_to_event_and_reset_event(input, "change", (is_reset) => {
		var value = is_reset ? input.defaultChecked : input.checked;
		set2(value);
	});
	if (
		// If we are hydrating and the value has since changed,
		// then use the update value from the input instead.
		(hydrating && input.defaultChecked !== input.checked) || // If defaultChecked is set, then checked == defaultChecked
		untrack(get3) == null
	) {
		set2(input.checked);
	}
	render_effect(() => {
		var value = get3();
		input.checked = Boolean(value);
	});
});
/** @line 224 */
(function zc(e, t, r = t) {
	(Wr(e, "change", (n) => {
		var o = n ? e.defaultChecked : e.checked;
		r(o);
	}),
		((x && e.defaultChecked !== e.checked) || L(t) == null) && r(e.checked),
		G(() => {
			var n = t();
			e.checked = !!n;
		}));
});
/** @line 224 */
(function o8(e, t, n = t) {
	(rO(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}),
		((et && e.defaultChecked !== e.checked) || null == lm(t)) && n(e.checked),
		ra(() => {
			e.checked = !!t();
		}));
});
/** @line 253 */
(function get_binding_group_value(group, __value, checked) {
	var value = /* @__PURE__ */ new Set();
	for (var i = 0; i < group.length; i += 1) {
		if (group[i].checked) {
			value.add(group[i].__value);
		}
	}
	if (!checked) {
		value.delete(__value);
	}
	return Array.from(value);
});
/** @line 253 */
(function Bc(e, t, r) {
	for (var n = new Set(), o = 0; o < e.length; o += 1) e[o].checked && n.add(e[o].__value);
	return (r || n.delete(t), Array.from(n));
});
/** @line 291 */
(function bind_files(input, get3, set2 = get3) {
	listen_to_event_and_reset_event(
		input,
		"change",
		() => {
			set2(input.files);
		},
		() => {
			if (typeof DataTransfer === "function") {
				input.files = new DataTransfer().files;
			}
			set2(input.files);
		},
	);
	if (
		// If we are hydrating and the value has since changed,
		// then use the updated value from the input instead.
		hydrating &&
		input.files
	) {
		set2(input.files);
	}
	render_effect(() => {
		input.files = get3();
	});
});
/** @line 291 */
(function jc(e, t, r = t) {
	(Wr(
		e,
		"change",
		() => {
			r(e.files);
		},
		() => {
			(typeof DataTransfer == "function" && (e.files = new DataTransfer().files), r(e.files));
		},
	),
		x && e.files && r(e.files),
		G(() => {
			e.files = t();
		}));
});
/** @line 291 */
(function o9(e, t, n = t) {
	(rO(
		e,
		"change",
		() => {
			n(e.files);
		},
		() => {
			("function" == typeof DataTransfer && (e.files = new DataTransfer().files), n(e.files));
		},
	),
		et && e.files && n(e.files),
		ra(() => {
			e.files = t();
		}));
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/bindings/media.js
 * @license MIT
 */
/** @line 5 */
(function da(e) {
	for (var t = [], r = 0; r < e.length; r += 1) t.push({ start: e.start(r), end: e.end(r) });
	return t;
});
/** @line 21 */
(function bind_current_time(media, get3, set2 = get3) {
	var raf_id;
	var value;
	var callback = () => {
		cancelAnimationFrame(raf_id);
		if (!media.paused) {
			raf_id = requestAnimationFrame(callback);
		}
		var next_value = media.currentTime;
		if (value !== next_value) {
			set2((value = next_value));
		}
	};
	raf_id = requestAnimationFrame(callback);
	media.addEventListener("timeupdate", callback);
	render_effect(() => {
		var next_value = Number(get3());
		if (
			value !== next_value &&
			!isNaN(
				/** @type {any} */
				next_value,
			)
		) {
			media.currentTime = value = next_value;
		}
	});
	teardown(() => {
		cancelAnimationFrame(raf_id);
		media.removeEventListener("timeupdate", callback);
	});
});
/** @line 21 */
(function Gc(e, t, r = t) {
	var n,
		o,
		i = () => {
			(cancelAnimationFrame(n), e.paused || (n = requestAnimationFrame(i)));
			var s = e.currentTime;
			o !== s && r((o = s));
		};
	((n = requestAnimationFrame(i)),
		e.addEventListener("timeupdate", i),
		G(() => {
			var s = Number(t());
			o !== s && !isNaN(s) && (e.currentTime = o = s);
		}),
		Q(() => {
			(cancelAnimationFrame(n), e.removeEventListener("timeupdate", i));
		}));
});
/** @line 21 */
(function ae(e, t, n = t) {
	var r,
		l,
		i = () => {
			(cancelAnimationFrame(r), e.paused || (r = requestAnimationFrame(i)));
			var t = e.currentTime;
			l !== t && n((l = t));
		};
	((r = requestAnimationFrame(i)),
		e.addEventListener("timeupdate", i),
		ra(() => {
			var n = Number(t());
			l === n || isNaN(n) || (e.currentTime = l = n);
		}),
		n5(() => {
			(cancelAnimationFrame(r), e.removeEventListener("timeupdate", i));
		}));
});
/** @line 30 */
() => {
	cancelAnimationFrame(raf_id);
	if (!media.paused) {
		raf_id = requestAnimationFrame(callback);
	}
	var next_value = media.currentTime;
	if (value !== next_value) {
		set2((value = next_value));
	}
};
/** @line 30 */
() => {
	(cancelAnimationFrame(n), e.paused || (n = requestAnimationFrame(i)));
	var s = e.currentTime;
	o !== s && r((o = s));
};
/** @line 46 */
() => {
	var next_value = Number(get3());
	if (
		value !== next_value &&
		!isNaN(
			/** @type {any} */
			next_value,
		)
	) {
		media.currentTime = value = next_value;
	}
};
/** @line 46 */
() => {
	var s = Number(t());
	o !== s && !isNaN(s) && (e.currentTime = o = s);
};
/** @line 64 */
(function bind_buffered(media, set2) {
	var current;
	listen(media, ["loadedmetadata", "progress", "timeupdate", "seeking"], () => {
		var ranges = media.buffered;
		if (
			!current ||
			current.length !== ranges.length ||
			current.some((range, i) => ranges.start(i) !== range.start || ranges.end(i) !== range.end)
		) {
			current = time_ranges_to_array(ranges);
			set2(current);
		}
	});
});
/** @line 64 */
(function Wc(e, t) {
	var r;
	Pe(e, ["loadedmetadata", "progress", "timeupdate", "seeking"], () => {
		var n = e.buffered;
		(!r ||
			r.length !== n.length ||
			r.some((o, i) => n.start(i) !== o.start || n.end(i) !== o.end)) &&
			((r = da(n)), t(r));
	});
});
/** @line 64 */
(function at(e, t) {
	var n;
	rM(e, ["loadedmetadata", "progress", "timeupdate", "seeking"], () => {
		var r = e.buffered;
		(!n ||
			n.length !== r.length ||
			n.some((e, t) => r.start(t) !== e.start || r.end(t) !== e.end)) &&
			t((n = o7(r)));
	});
});
/** @line 70 */
() => {
	var ranges = media.buffered;
	if (
		!current ||
		current.length !== ranges.length ||
		current.some((range, i) => ranges.start(i) !== range.start || ranges.end(i) !== range.end)
	) {
		current = time_ranges_to_array(ranges);
		set2(current);
	}
};
/** @line 70 */
() => {
	var n = e.buffered;
	(!r || r.length !== n.length || r.some((o, i) => n.start(i) !== o.start || n.end(i) !== o.end)) &&
		((r = da(n)), t(r));
};
/** @line 70 */
() => {
	var r = e.buffered;
	(!n || n.length !== r.length || n.some((e, t) => r.start(t) !== e.start || r.end(t) !== e.end)) &&
		t((n = o7(r)));
};
/** @line 133 */
(function bind_playback_rate(media, get3, set2 = get3) {
	effect(() => {
		var value = Number(get3());
		if (value !== media.playbackRate && !isNaN(value)) {
			media.playbackRate = value;
		}
	});
	effect(() => {
		listen(media, ["ratechange"], () => {
			set2(media.playbackRate);
		});
	});
});
/** @line 133 */
(function e_(e, t, r = t) {
	(de(() => {
		var n = Number(t());
		n !== e.playbackRate && !isNaN(n) && (e.playbackRate = n);
	}),
		de(() => {
			Pe(e, ["ratechange"], () => {
				r(e.playbackRate);
			});
		}));
});
/** @line 133 */
(function aa(e, t, n = t) {
	(rr(() => {
		var n = Number(t());
		n === e.playbackRate || isNaN(n) || (e.playbackRate = n);
	}),
		rr(() => {
			rM(e, ["ratechange"], () => {
				n(e.playbackRate);
			});
		}));
});
/** @line 136 */
() => {
	var value = Number(get3());
	if (value !== media.playbackRate && !isNaN(value)) {
		media.playbackRate = value;
	}
};
/** @line 158 */
(function bind_paused(media, get3, set2 = get3) {
	var paused = get3();
	var update2 = () => {
		if (paused !== media.paused) {
			set2((paused = media.paused));
		}
	};
	listen(media, ["play", "pause", "canplay"], update2, paused == null);
	effect(() => {
		if ((paused = !!get3()) !== media.paused) {
			if (paused) {
				media.pause();
			} else {
				media.play().catch((error) => {
					set2((paused = true));
					throw error;
				});
			}
		}
	});
});
/** @line 158 */
(function t_(e, t, r = t) {
	var n = t(),
		o = () => {
			n !== e.paused && r((n = e.paused));
		};
	(Pe(e, ["play", "pause", "canplay"], o, n == null),
		de(() => {
			(n = !!t()) !== e.paused &&
				(n
					? e.pause()
					: e.play().catch((i) => {
							throw (r((n = !0)), i);
						}));
		}));
});
/** @line 158 */
(function as(e, t, n = t) {
	var r = t();
	(rM(
		e,
		["play", "pause", "canplay"],
		() => {
			r !== e.paused && n((r = e.paused));
		},
		null == r,
	),
		rr(() => {
			(r = !!t()) !== e.paused &&
				(r
					? e.pause()
					: e.play().catch((e) => {
							throw (n((r = !0)), e);
						}));
		}));
});
/** @line 173 */
() => {
	if ((paused = !!get3()) !== media.paused) {
		if (paused) {
			media.pause();
		} else {
			media.play().catch((error) => {
				set2((paused = true));
				throw error;
			});
		}
	}
};
/** @line 173 */
() => {
	(n = !!t()) !== e.paused &&
		(n
			? e.pause()
			: e.play().catch((i) => {
					throw (r((n = !0)), i);
				}));
};
/** @line 192 */
(function bind_volume(media, get3, set2 = get3) {
	var callback = () => {
		set2(media.volume);
	};
	if (get3() == null) {
		callback();
	}
	listen(media, ["volumechange"], callback, false);
	render_effect(() => {
		var value = Number(get3());
		if (value !== media.volume && !isNaN(value)) {
			media.volume = value;
		}
	});
});
/** @line 192 */
(function r_(e, t, r = t) {
	var n = () => {
		r(e.volume);
	};
	(t() == null && n(),
		Pe(e, ["volumechange"], n, !1),
		G(() => {
			var o = Number(t());
			o !== e.volume && !isNaN(o) && (e.volume = o);
		}));
});
/** @line 192 */
(function au(e, t, n = t) {
	var r = () => {
		n(e.volume);
	};
	(null == t() && r(),
		rM(e, ["volumechange"], r, !1),
		ra(() => {
			var n = Number(t());
			n === e.volume || isNaN(n) || (e.volume = n);
		}));
});
/** @line 203 */
() => {
	var value = Number(get3());
	if (value !== media.volume && !isNaN(value)) {
		media.volume = value;
	}
};
/** @line 217 */
(function bind_muted(media, get3, set2 = get3) {
	var callback = () => {
		set2(media.muted);
	};
	if (get3() == null) {
		callback();
	}
	listen(media, ["volumechange"], callback, false);
	render_effect(() => {
		var value = !!get3();
		if (media.muted !== value) media.muted = value;
	});
});
/** @line 217 */
(function n_(e, t, r = t) {
	var n = () => {
		r(e.muted);
	};
	(t() == null && n(),
		Pe(e, ["volumechange"], n, !1),
		G(() => {
			var o = !!t();
			e.muted !== o && (e.muted = o);
		}));
});
/** @line 217 */
(function af(e, t, n = t) {
	var r = () => {
		n(e.muted);
	};
	(null == t() && r(),
		rM(e, ["volumechange"], r, !1),
		ra(() => {
			var n = !!t();
			e.muted !== n && (e.muted = n);
		}));
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/bindings/props.js
 * @license MIT
 */
/** @line 13 */
(function bind_prop(props, prop2, value) {
	var desc = get_descriptor(props, prop2);
	if (desc && desc.set) {
		props[prop2] = value;
		teardown(() => {
			props[prop2] = null;
		});
	}
});
/** @line 13 */
(function i_(e, t, r) {
	var n = Ce(e, t);
	n &&
		n.set &&
		((e[t] = r),
		Q(() => {
			e[t] = null;
		}));
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/bindings/select.js
 * @license MIT
 */
/** @line 21 */
(function set_selected(option, selected) {
	if (current_renderer) {
		set_renderer_property(current_renderer, option, "selected", selected);
		return;
	}
	if (selected) {
		if (!has_attribute(option, "selected")) {
			set_attribute(option, "selected", "");
		}
	} else {
		remove_attribute(option, "selected");
	}
});
/** @line 21 */
(function vo(e, t) {
	if (h) {
		xn(h, e, "selected", t);
		return;
	}
	t ? yn(e, "selected") || yt(e, "selected", "") : Xe(e, "selected");
});
/** @line 21 */
(function om(e, t) {
	eV
		? nD(eV, e, "selected", t)
		: t
			? nJ(e, "selected") || nO(e, "selected", "")
			: nK(e, "selected");
});
/** @line 44 */
(function set_default_select_value(select, value) {
	var mounting = !("__defaultValue" in select);
	if (!mounting && select.__defaultValue === value) return;
	select.__defaultValue = value;
	apply_default_select_value(select, !mounting || "__value" in select);
});
/** @line 44 */
(function mo(e, t) {
	var r = !("__defaultValue" in e);
	(!r && e.__defaultValue === t) || ((e.__defaultValue = t), $c(e, !r || "__value" in e));
});
/** @line 44 */
(function oy(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && ((e.__defaultValue = t), ow(e, !n || "__value" in e));
});
/** @line 59 */
(function apply_default_select_value(select, preserve) {
	var value = select.__defaultValue;
	var multiple = select.multiple;
	var values = multiple ? (value ?? []) : null;
	if (multiple && !is_array(values)) return;
	var index2 = select.selectedIndex;
	var selected = preserve && multiple ? new Set(select.selectedOptions) : null;
	for (var option of select.options) {
		var option_value = get_option_value(option);
		set_selected(
			option,
			multiple
				? is_selected(
						/** @type {any[]} */
						values,
						option_value,
					)
				: is(option_value, value),
		);
	}
	if (!preserve) return;
	if (selected !== null) {
		for (option of select.options) {
			var was_selected = selected.has(option);
			if (option.selected !== was_selected) option.selected = was_selected;
		}
	} else if (select.selectedIndex !== index2) {
		select.selectedIndex = index2;
	}
});
/** @line 59 */
(function $c(e, t) {
	var r = e.__defaultValue,
		n = e.multiple,
		o = n ? (r ?? []) : null;
	if (!(n && !He(o))) {
		var i = e.selectedIndex,
			s = t && n ? new Set(e.selectedOptions) : null;
		for (var a of e.options) {
			var f = Nn(a);
			vo(a, n ? oo(o, f) : eo(f, r));
		}
		if (t)
			if (s !== null)
				for (a of e.options) {
					var l = s.has(a);
					a.selected !== l && (a.selected = l);
				}
			else e.selectedIndex !== i && (e.selectedIndex = i);
	}
});
/** @line 59 */
(function ow(e, t) {
	var n = e.__defaultValue,
		r = e.multiple,
		l = r ? (n ?? []) : null;
	if (!r || _(l)) {
		var i = e.selectedIndex,
			o = t && r ? new Set(e.selectedOptions) : null;
		for (var a of e.options) {
			var s = ox(a);
			om(a, r ? rC(l, s) : nd(s, n));
		}
		if (t)
			if (null !== o)
				for (a of e.options) {
					var u = o.has(a);
					a.selected !== u && (a.selected = u);
				}
			else e.selectedIndex !== i && (e.selectedIndex = i);
	}
});
/** @line 97 */
(function select_option(select, value, mounting = false) {
	if (select.multiple) {
		if (value == void 0) {
			return;
		}
		if (!is_array(value)) {
			return select_multiple_invalid_value();
		}
		for (var option of select.options) {
			option.selected = is_selected(value, get_option_value(option));
		}
		return;
	}
	for (option of select.options) {
		var option_value = get_option_value(option);
		if (is(option_value, value)) {
			if (select.size > 1 && !option.selected) {
				select.selectedIndex = option.index;
			} else {
				option.selected = true;
			}
			return;
		}
	}
	if (!mounting || value !== void 0) {
		select.selectedIndex = -1;
	}
});
/** @line 97 */
(function Kr(e, t, r = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!He(t)) return Xa();
		for (var n of e.options) n.selected = oo(t, Nn(n));
		return;
	}
	for (n of e.options) {
		var o = Nn(n);
		if (eo(o, t)) {
			e.size > 1 && !n.selected ? (e.selectedIndex = n.index) : (n.selected = !0);
			return;
		}
	}
	(!r || t !== void 0) && (e.selectedIndex = -1);
});
/** @line 143 */
(function init_select(select) {
	var observer = new MutationObserver((entries) => {
		if (entries.every(is_selectedcontent_mutation)) return;
		if ("__defaultValue" in select) {
			apply_default_select_value(select, false);
		}
		if ("__value" in select) {
			select_option(select, select.__value);
		}
	});
	observer.observe(select, {
		// Listen to option element changes
		childList: true,
		subtree: true,
		// because of <optgroup>
		// Listen to option element value attribute changes
		// (doesn't get notified of select value changes,
		// because that property is not reflected as an attribute)
		attributes: true,
		attributeFilter: ["value"],
	});
	teardown(() => {
		observer.disconnect();
	});
});
/** @line 143 */
(function Wi(e) {
	var t = new MutationObserver((r) => {
		r.every(pp) || ("__defaultValue" in e && $c(e, !1), "__value" in e && Kr(e, e.__value));
	});
	(t.observe(e, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["value"] }),
		Q(() => {
			t.disconnect();
		}));
});
/** @line 143 */
(function o$(e) {
	var t = new MutationObserver((t) => {
		!t.every(oS) && ("__defaultValue" in e && ow(e, !1), "__value" in e && ob(e, e.__value));
	});
	(t.observe(e, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["value"] }),
		n5(() => {
			t.disconnect();
		}));
});
/** @line 144 */
(entries) => {
	if (entries.every(is_selectedcontent_mutation)) return;
	if ("__defaultValue" in select) {
		apply_default_select_value(select, false);
	}
	if ("__value" in select) {
		select_option(select, select.__value);
	}
};
/** @line 144 */
(r) => {
	r.every(pp) || ("__defaultValue" in e && $c(e, !1), "__value" in e && Kr(e, e.__value));
};
/** @line 144 */
(t) => {
	!t.every(oS) && ("__defaultValue" in e && ow(e, !1), "__value" in e && ob(e, e.__value));
};
/** @line 184 */
(function bind_select_value(select, get3, set2 = get3) {
	var batches = /* @__PURE__ */ new WeakSet();
	var mounting = true;
	listen_to_event_and_reset_event(select, "change", (is_reset) => {
		var query = is_reset ? "[selected]" : ":checked";
		var value;
		if (select.multiple) {
			value = [].map.call(select.querySelectorAll(query), get_option_value);
		} else {
			var selected_option =
				select.querySelector(query) ?? // will fall back to first non-disabled option if no option is selected
				select.querySelector("option:not([disabled])");
			value = selected_option && get_option_value(selected_option);
		}
		set2(value);
		select.__value = value;
		if (current_batch !== null) {
			batches.add(current_batch);
		}
	});
	effect(() => {
		var value = get3();
		if (select === document.activeElement) {
			if (
				batches.has(
					/** @type {Batch} */
					view_batch,
				)
			) {
				if (select.multiple && is_array(value)) {
					for (let i = 0; i < value.length; i++) void value[i];
				}
				return;
			}
		}
		select_option(select, value, mounting);
		if (mounting && value === void 0) {
			var selected_option = select.querySelector(":checked");
			if (selected_option !== null) {
				value = get_option_value(selected_option);
				set2(value);
			}
		}
		select.__value = value;
		mounting = false;
	});
});
/** @line 184 */
(function Tc(e, t, r = t) {
	var n = new WeakSet(),
		o = !0;
	(Wr(e, "change", (i) => {
		var s = i ? "[selected]" : ":checked",
			a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(s), Nn);
		else {
			var f = e.querySelector(s) ?? e.querySelector("option:not([disabled])");
			a = f && Nn(f);
		}
		(r(a), (e.__value = a), S !== null && n.add(S));
	}),
		de(() => {
			var i = t();
			if (e === document.activeElement && n.has(J)) {
				if (e.multiple && He(i)) for (let a = 0; a < i.length; a++) i[a];
				return;
			}
			if ((Kr(e, i, o), o && i === void 0)) {
				var s = e.querySelector(":checked");
				s !== null && ((i = Nn(s)), r(i));
			}
			((e.__value = i), (o = !1));
		}));
});
/** @line 184 */
(function ok(e, t, n = t) {
	var r = new WeakSet(),
		l = !0;
	(rO(e, "change", (t) => {
		var l,
			i = t ? "[selected]" : ":checked";
		if (e.multiple) l = [].map.call(e.querySelectorAll(i), ox);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			l = o && ox(o);
		}
		(n(l), (e.__value = l), null !== tv && r.add(tv));
	}),
		rr(() => {
			var i = t();
			if (e === document.activeElement && r.has(ty)) {
				if (e.multiple && _(i)) for (let e = 0; e < i.length; e++) i[e];
				return;
			}
			if ((ob(e, i, l), l && void 0 === i)) {
				var o = e.querySelector(":checked");
				null !== o && n((i = ox(o)));
			}
			((e.__value = i), (l = !1));
		}));
});
/** @line 188 */
(is_reset) => {
	var query = is_reset ? "[selected]" : ":checked";
	var value;
	if (select.multiple) {
		value = [].map.call(select.querySelectorAll(query), get_option_value);
	} else {
		var selected_option =
			select.querySelector(query) ?? // will fall back to first non-disabled option if no option is selected
			select.querySelector("option:not([disabled])");
		value = selected_option && get_option_value(selected_option);
	}
	set2(value);
	select.__value = value;
	if (current_batch !== null) {
		batches.add(current_batch);
	}
};
/** @line 188 */
(i) => {
	var s = i ? "[selected]" : ":checked",
		a;
	if (e.multiple) a = [].map.call(e.querySelectorAll(s), Nn);
	else {
		var f = e.querySelector(s) ?? e.querySelector("option:not([disabled])");
		a = f && Nn(f);
	}
	(r(a), (e.__value = a), S !== null && n.add(S));
};
/** @line 188 */
(t) => {
	var l,
		i = t ? "[selected]" : ":checked";
	if (e.multiple) l = [].map.call(e.querySelectorAll(i), ox);
	else {
		var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
		l = o && ox(o);
	}
	(n(l), (e.__value = l), null !== tv && r.add(tv));
};
/** @line 215 */
() => {
	var value = get3();
	if (select === document.activeElement) {
		if (
			batches.has(
				/** @type {Batch} */
				view_batch,
			)
		) {
			if (select.multiple && is_array(value)) {
				for (let i = 0; i < value.length; i++) void value[i];
			}
			return;
		}
	}
	select_option(select, value, mounting);
	if (mounting && value === void 0) {
		var selected_option = select.querySelector(":checked");
		if (selected_option !== null) {
			value = get_option_value(selected_option);
			set2(value);
		}
	}
	select.__value = value;
	mounting = false;
};
/** @line 215 */
() => {
	var i = t();
	if (e === document.activeElement && n.has(J)) {
		if (e.multiple && He(i)) for (let a = 0; a < i.length; a++) i[a];
		return;
	}
	if ((Kr(e, i, o), o && i === void 0)) {
		var s = e.querySelector(":checked");
		s !== null && ((i = Nn(s)), r(i));
	}
	((e.__value = i), (o = !1));
};
/** @line 215 */
() => {
	var i = t();
	if (e === document.activeElement && r.has(ty)) {
		if (e.multiple && _(i)) for (let e = 0; e < i.length; e++) i[e];
		return;
	}
	if ((ob(e, i, l), l && void 0 === i)) {
		var o = e.querySelector(":checked");
		null !== o && n((i = ox(o)));
	}
	((e.__value = i), (l = !1));
};
/** @line 267 */
(function is_selectedcontent_mutation(entry) {
	if (
		/** @type {Element} */
		entry.target.closest("selectedcontent") !== null
	) {
		return true;
	}
	if (entry.type === "childList") {
		var nodes = [...entry.addedNodes, ...entry.removedNodes];
		return nodes.length > 0 && nodes.every((node) => node.nodeName === "SELECTEDCONTENT");
	}
	return false;
});
/** @line 267 */
(function pp(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
	}
	return !1;
});
/** @line 267 */
(function oS(e) {
	if (null !== e.target.closest("selectedcontent")) return !0;
	if ("childList" === e.type) {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => "SELECTEDCONTENT" === e.nodeName);
	}
	return !1;
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/bindings/shared.js
 * @license MIT
 */
/** @line 41 */
(function without_reactive_context(fn) {
	var previous_reaction = active_reaction;
	var previous_effect = active_effect;
	set_active_reaction(null);
	set_active_effect(null);
	try {
		return fn();
	} finally {
		set_active_reaction(previous_reaction);
		set_active_effect(previous_effect);
	}
});
/** @line 41 */
(function or(e) {
	var t = x,
		r = v;
	(re(null), le(null));
	try {
		return e();
	} finally {
		(re(t), le(r));
	}
});
/** @line 21 */
(function listen(target, events, handler, call_handler_immediately = true) {
	if (call_handler_immediately) {
		handler();
	}
	for (var name of events) {
		target.addEventListener(name, handler);
	}
	teardown(() => {
		for (var name2 of events) {
			target.removeEventListener(name2, handler);
		}
	});
});
/** @line 21 */
(function Pe(e, t, r, n = !0) {
	n && r();
	for (var o of t) e.addEventListener(o, r);
	Q(() => {
		for (var i of t) e.removeEventListener(i, r);
	});
});
/** @line 21 */
(function rM(e, t, n, r = !0) {
	for (var l of (r && n(), t)) e.addEventListener(l, n);
	n5(() => {
		for (var r of t) e.removeEventListener(r, n);
	});
});
/** @line 62 */
(function listen_to_event_and_reset_event(element2, event2, handler, on_reset = handler) {
	element2.addEventListener(event2, () => without_reactive_context(handler));
	const prev =
		/** @type {any} */
		element2[FORM_RESET_HANDLER];
	if (prev) {
		element2[FORM_RESET_HANDLER] = () => {
			prev();
			on_reset(true);
		};
	} else {
		element2[FORM_RESET_HANDLER] = () => on_reset(true);
	}
	add_form_reset_listener();
});
/** @line 62 */
(function Wr(e, t, r, n = r) {
	e.addEventListener(t, () => lt(r));
	let o = e[fr];
	(o
		? (e[fr] = () => {
				(o(), n(!0));
			})
		: (e[fr] = () => n(!0)),
		Si());
});
/** @line 83 */
(function is_selected(values, value) {
	return value !== null && typeof value === "object"
		? values.some((item) => item === value || get_proxied_value(item) === value)
		: values.includes(value);
});
/** @line 83 */
(function oo(e, t) {
	return t !== null && typeof t == "object" ? e.some((r) => r === t || Bt(r) === t) : e.includes(t);
});
/** @line 83 */
(function rC(e, t) {
	return null !== t && "object" == typeof t ? e.some((e) => e === t || nc(e) === t) : e.includes(t);
});
/** @line 95 */
(function proxy_selection(previous, values) {
	if (is_array(previous) && values.some((value) => value !== null && typeof value === "object")) {
		var proxies = /* @__PURE__ */ new Map();
		for (var item of previous) {
			var original = get_proxied_value(item);
			if (original !== item) proxies.set(original, item);
		}
		for (var i = 0; i < values.length; i++) {
			values[i] = proxies.get(values[i]) ?? values[i];
		}
	}
	return proxy(values);
});
/** @line 95 */
(function Il(e, t) {
	if (He(e) && t.some((s) => s !== null && typeof s == "object")) {
		var r = new Map();
		for (var n of e) {
			var o = Bt(n);
			o !== n && r.set(o, n);
		}
		for (var i = 0; i < t.length; i++) t[i] = r.get(t[i]) ?? t[i];
	}
	return vt(t);
});
/** @line 95 */
(function rj(e, t) {
	if (_(e) && t.some((e) => null !== e && "object" == typeof e)) {
		var n = new Map();
		for (var r of e) {
			var l = nc(r);
			l !== r && n.set(l, r);
		}
		for (var i = 0; i < t.length; i++) t[i] = n.get(t[i]) ?? t[i];
	}
	return nu(t);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/bindings/size.js
 * @license MIT
 */
/** @line 30 */
(class {
	#listeners;
	#getObserver;
	#options;
	#observer;
	static {
		({
			method(element2, listener) {
				var listeners = this.#listeners.get(element2) || /* @__PURE__ */ new Set();
				listeners.add(listener);
				this.#listeners.set(element2, listeners);
				this.#getObserver().observe(element2, this.#options);
				return () => {
					var listeners2 = this.#listeners.get(element2);
					listeners2.delete(listener);
					if (listeners2.size === 0) {
						this.#listeners.delete(element2);
						this.#observer.unobserve(element2);
					}
				};
			},
		});
	}
});
/** @line 30 */
(class {
	#t;
	#i;
	#e;
	#r;
	static {
		({
			method(t, r) {
				var n = this.#t.get(t) || new Set();
				return (
					n.add(r),
					this.#t.set(t, n),
					this.#i().observe(t, this.#e),
					() => {
						var o = this.#t.get(t);
						(o.delete(r), o.size === 0 && (this.#t.delete(t), this.#r.unobserve(t)));
					}
				);
			},
		});
	}
});
/** @line 30 */
(class {
	#ea;
	#ef;
	#eu;
	#es;
	static {
		({
			method(e, t) {
				var n = this.#ea.get(e) || new Set();
				return (
					n.add(t),
					this.#ea.set(e, n),
					this.#ef().observe(e, this.#eu),
					() => {
						var n = this.#ea.get(e);
						(n.delete(t), 0 === n.size && (this.#ea.delete(e), this.#es.unobserve(e)));
					}
				);
			},
		});
	}
});
/** @line 37 */
(class {
	#listeners;
	#observer;
	static {
		() => {
			var listeners2 = this.#listeners.get(element2);
			listeners2.delete(listener);
			if (listeners2.size === 0) {
				this.#listeners.delete(element2);
				this.#observer.unobserve(element2);
			}
		};
	}
});
/** @line 37 */
(class {
	#t;
	#r;
	static {
		() => {
			var o = this.#t.get(t);
			(o.delete(r), o.size === 0 && (this.#t.delete(t), this.#r.unobserve(t)));
		};
	}
});
/** @line 37 */
(class {
	#ea;
	#es;
	static {
		() => {
			var n = this.#ea.get(e);
			(n.delete(t), 0 === n.size && (this.#ea.delete(e), this.#es.unobserve(e)));
		};
	}
});
/** @line 48 */
(class {
	#observer;
	#listeners;
	static {
		({
			method() {
				return (
					this.#observer ??
					(this.#observer = new ResizeObserver(
						/** @param {any} entries */
						(entries) => {
							for (var entry of entries) {
								_ResizeObserverSingleton.entries.set(entry.target, entry);
								for (var listener of this.#listeners.get(entry.target) || []) {
									listener(entry);
								}
							}
						},
					))
				);
			},
		});
	}
});
/** @line 48 */
(class {
	#r;
	#t;
	static {
		({
			method() {
				return (
					this.#r ??
					(this.#r = new ResizeObserver((t) => {
						for (var r of t) {
							e.entries.set(r.target, r);
							for (var n of this.#t.get(r.target) || []) n(r);
						}
					}))
				);
			},
		});
	}
});
/** @line 52 */
(class {
	#listeners;
	static {
		(entries) => {
			for (var entry of entries) {
				_ResizeObserverSingleton.entries.set(entry.target, entry);
				for (var listener of this.#listeners.get(entry.target) || []) {
					listener(entry);
				}
			}
		};
	}
});
/** @line 52 */
(class {
	#t;
	static {
		(t) => {
			for (var r of t) {
				e.entries.set(r.target, r);
				for (var n of this.#t.get(r.target) || []) n(r);
			}
		};
	}
});
/** @line 52 */
(class {
	#ea;
	static {
		(t) => {
			for (var n of t)
				for (var r of (e.entries.set(n.target, n), this.#ea.get(n.target) || [])) r(n);
		};
	}
});
/** @line 82 */
(function bind_resize_observer(element2, type, set2) {
	var observer =
		type === "contentRect" || type === "contentBoxSize"
			? resize_observer_content_box
			: type === "borderBoxSize"
				? resize_observer_border_box
				: resize_observer_device_pixel_content_box;
	var unsub = observer.observe(
		element2,
		/** @param {any} entry */
		(entry) => set2(entry[type]),
	);
	teardown(unsub);
});
/** @line 82 */
(function a_(e, t, r) {
	var n = t === "contentRect" || t === "contentBoxSize" ? yp : t === "borderBoxSize" ? s_ : bp,
		o = n.observe(e, (i) => r(i[t]));
	Q(o);
});
/** @line 82 */
(function ag(e, t, n) {
	n5(
		("contentRect" === t || "contentBoxSize" === t ? ah : "borderBoxSize" === t ? ap : a_).observe(
			e,
			(e) => n(e[t]),
		),
	);
});
/** @line 99 */
(function bind_element_size(element2, type, set2) {
	var unsub = resize_observer_border_box.observe(element2, () => set2(element2[type]));
	effect(() => {
		untrack(() => set2(element2[type]));
		return unsub;
	});
});
/** @line 99 */
(function f_(e, t, r) {
	var n = s_.observe(e, () => r(e[t]));
	de(() => (L(() => r(e[t])), n));
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/bindings/this.js
 * @license MIT
 */
/** @line 26 */
(function bind_this(element_or_component = mark_as_component(), update2, get_value, get_parts) {
	var component_effect =
		/** @type {ComponentContext} */
		component_context.r;
	var parent =
		/** @type {Effect} */
		active_effect;
	effect(() => {
		var old_parts;
		var parts;
		render_effect(() => {
			old_parts = parts;
			parts = get_parts?.() || [];
			untrack(() => {
				if (!is_bound_this(get_value(...parts), element_or_component)) {
					update2(element_or_component, ...parts);
					if (old_parts && is_bound_this(get_value(...old_parts), element_or_component)) {
						update2(null, ...old_parts);
					}
				}
			});
		});
		return () => {
			let p = parent;
			while (p !== component_effect && p.parent !== null && p.parent.f & DESTROYING) {
				p = p.parent;
			}
			const teardown2 = () => {
				if (parts && is_bound_this(get_value(...parts), element_or_component)) {
					update2(null, ...parts);
				}
			};
			const original_teardown = p.teardown;
			p.teardown = () => {
				teardown2();
				original_teardown?.();
			};
		};
	});
	return element_or_component;
});
/** @line 26 */
(function l_(e = Fn(), t, r, n) {
	var o = M.r,
		i = E;
	return (
		de(() => {
			var s, a;
			return (
				G(() => {
					((s = a),
						(a = n?.() || []),
						L(() => {
							pa(r(...a), e) || (t(e, ...a), s && pa(r(...s), e) && t(null, ...s));
						}));
				}),
				() => {
					let f = i;
					for (; f !== o && f.parent !== null && f.parent.f & 33554432;) f = f.parent;
					let l = () => {
							a && pa(r(...a), e) && t(null, ...a);
						},
						c = f.teardown;
					f.teardown = () => {
						(l(), c?.());
					};
				}
			);
		}),
		e
	);
});
/** @line 35 */
() => {
	var old_parts;
	var parts;
	render_effect(() => {
		old_parts = parts;
		parts = get_parts?.() || [];
		untrack(() => {
			if (!is_bound_this(get_value(...parts), element_or_component)) {
				update2(element_or_component, ...parts);
				if (old_parts && is_bound_this(get_value(...old_parts), element_or_component)) {
					update2(null, ...old_parts);
				}
			}
		});
	});
	return () => {
		let p = parent;
		while (p !== component_effect && p.parent !== null && p.parent.f & DESTROYING) {
			p = p.parent;
		}
		const teardown2 = () => {
			if (parts && is_bound_this(get_value(...parts), element_or_component)) {
				update2(null, ...parts);
			}
		};
		const original_teardown = p.teardown;
		p.teardown = () => {
			teardown2();
			original_teardown?.();
		};
	};
};
/** @line 35 */
() => {
	var s, a;
	return (
		G(() => {
			((s = a),
				(a = n?.() || []),
				L(() => {
					pa(r(...a), e) || (t(e, ...a), s && pa(r(...s), e) && t(null, ...s));
				}));
		}),
		() => {
			let f = i;
			for (; f !== o && f.parent !== null && f.parent.f & 33554432;) f = f.parent;
			let l = () => {
					a && pa(r(...a), e) && t(null, ...a);
				},
				c = f.teardown;
			f.teardown = () => {
				(l(), c?.());
			};
		}
	);
};
/** @line 42 */
() => {
	old_parts = parts;
	parts = get_parts?.() || [];
	untrack(() => {
		if (!is_bound_this(get_value(...parts), element_or_component)) {
			update2(element_or_component, ...parts);
			if (old_parts && is_bound_this(get_value(...old_parts), element_or_component)) {
				update2(null, ...old_parts);
			}
		}
	});
};
/** @line 42 */
() => {
	((s = a),
		(a = n?.() || []),
		L(() => {
			pa(r(...a), e) || (t(e, ...a), s && pa(r(...s), e) && t(null, ...s));
		}));
};
/** @line 42 */
() => {
	((o = a),
		(a = r?.() || []),
		lm(() => {
			!ay(n(...a), e) && (t(e, ...a), o && ay(n(...o), e) && t(null, ...o));
		}));
};
/** @line 47 */
() => {
	if (!is_bound_this(get_value(...parts), element_or_component)) {
		update2(element_or_component, ...parts);
		if (old_parts && is_bound_this(get_value(...old_parts), element_or_component)) {
			update2(null, ...old_parts);
		}
	}
};
/** @line 47 */
() => {
	pa(r(...a), e) || (t(e, ...a), s && pa(r(...s), e) && t(null, ...s));
};
/** @line 47 */
() => {
	!ay(n(...a), e) && (t(e, ...a), o && ay(n(...o), e) && t(null, ...o));
};
/** @line 59 */
() => {
	let p = parent;
	while (p !== component_effect && p.parent !== null && p.parent.f & DESTROYING) {
		p = p.parent;
	}
	const teardown2 = () => {
		if (parts && is_bound_this(get_value(...parts), element_or_component)) {
			update2(null, ...parts);
		}
	};
	const original_teardown = p.teardown;
	p.teardown = () => {
		teardown2();
		original_teardown?.();
	};
};
/** @line 59 */
() => {
	let f = i;
	for (; f !== o && f.parent !== null && f.parent.f & 33554432;) f = f.parent;
	let l = () => {
			a && pa(r(...a), e) && t(null, ...a);
		},
		c = f.teardown;
	f.teardown = () => {
		(l(), c?.());
	};
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/bindings/universal.js
 * @license MIT
 */
/** @line 11 */
(function bind_content_editable(property, element2, get3, set2 = get3) {
	element2.addEventListener("input", () => {
		set2(element2[property]);
	});
	render_effect(() => {
		var value = get3();
		if (element2[property] !== value) {
			if (value == null) {
				var non_null_value = element2[property];
				set2(non_null_value);
			} else {
				element2[property] = value + "";
			}
		}
	});
});
/** @line 11 */
(function u_(e, t, r, n = r) {
	(t.addEventListener("input", () => {
		n(t[e]);
	}),
		G(() => {
			var o = r();
			if (t[e] !== o)
				if (o == null) {
					var i = t[e];
					n(i);
				} else t[e] = o + "";
		}));
});
/** @line 11 */
(function ab(e, t, n, r = n) {
	(t.addEventListener("input", () => {
		r(t[e]);
	}),
		ra(() => {
			var l = n();
			t[e] !== l && (null == l ? r(t[e]) : (t[e] = l + ""));
		}));
});
/** @line 17 */
() => {
	var value = get3();
	if (element2[property] !== value) {
		if (value == null) {
			var non_null_value = element2[property];
			set2(non_null_value);
		} else {
			element2[property] = value + "";
		}
	}
};
/** @line 17 */
() => {
	var o = r();
	if (t[e] !== o)
		if (o == null) {
			var i = t[e];
			n(i);
		} else t[e] = o + "";
};
/** @line 17 */
() => {
	var l = n();
	t[e] !== l && (null == l ? r(t[e]) : (t[e] = l + ""));
};
/** @line 41 */
(function bind_property(property, event_name, element2, set2, get3) {
	var handler = () => {
		set2(element2[property]);
	};
	element2.addEventListener(event_name, handler);
	if (get3) {
		render_effect(() => {
			element2[property] = get3();
		});
	} else {
		handler();
	}
	if (element2 === document.body || element2 === window || element2 === document) {
		teardown(() => {
			element2.removeEventListener(event_name, handler);
		});
	}
});
/** @line 41 */
(function c_(e, t, r, n, o) {
	var i = () => {
		n(r[e]);
	};
	(r.addEventListener(t, i),
		o
			? G(() => {
					r[e] = o();
				})
			: i(),
		(r === document.body || r === window || r === document) &&
			Q(() => {
				r.removeEventListener(t, i);
			}));
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/bindings/window.js
 * @license MIT
 */
/** @line 10 */
(function bind_window_scroll(type, get3, set2 = get3) {
	var is_scrolling_x = type === "x";
	var target_handler = () =>
		without_reactive_context(() => {
			scrolling = true;
			clearTimeout(timeout);
			timeout = setTimeout(clear, 100);
			set2(window[is_scrolling_x ? "scrollX" : "scrollY"]);
		});
	addEventListener("scroll", target_handler, {
		passive: true,
	});
	var scrolling = false;
	var timeout;
	var clear = () => {
		scrolling = false;
	};
	var first = true;
	render_effect(() => {
		var latest_value = get3();
		if (first) {
			first = false;
		} else if (!scrolling && latest_value != null) {
			scrolling = true;
			clearTimeout(timeout);
			if (is_scrolling_x) {
				scrollTo(latest_value, window.scrollY);
			} else {
				scrollTo(window.scrollX, latest_value);
			}
			timeout = setTimeout(clear, 100);
		}
	});
	effect(target_handler);
	teardown(() => {
		removeEventListener("scroll", target_handler);
	});
});
/** @line 10 */
(function d_(e, t, r = t) {
	var n = e === "x",
		o = () =>
			lt(() => {
				((i = !0), clearTimeout(s), (s = setTimeout(a, 100)), r(window[n ? "scrollX" : "scrollY"]));
			});
	addEventListener("scroll", o, { passive: !0 });
	var i = !1,
		s,
		a = () => {
			i = !1;
		},
		f = !0;
	(G(() => {
		var l = t();
		f
			? (f = !1)
			: !i &&
				l != null &&
				((i = !0),
				clearTimeout(s),
				n ? scrollTo(l, window.scrollY) : scrollTo(window.scrollX, l),
				(s = setTimeout(a, 100)));
	}),
		de(o),
		Q(() => {
			removeEventListener("scroll", o);
		}));
});
/** @line 10 */
(function ax(e, t, n = t) {
	var r,
		l = "x" === e,
		i = () =>
			rA(() => {
				((o = !0), clearTimeout(r), (r = setTimeout(a, 100)), n(window[l ? "scrollX" : "scrollY"]));
			});
	addEventListener("scroll", i, { passive: !0 });
	var o = !1,
		a = () => {
			o = !1;
		},
		s = !0;
	(ra(() => {
		var e = t();
		s
			? (s = !1)
			: o ||
				null == e ||
				((o = !0),
				clearTimeout(r),
				l ? scrollTo(e, window.scrollY) : scrollTo(window.scrollX, e),
				(r = setTimeout(a, 100)));
	}),
		rr(i),
		n5(() => {
			removeEventListener("scroll", i);
		}));
});
/** @line 13 */
() =>
	without_reactive_context(() => {
		scrolling = true;
		clearTimeout(timeout);
		timeout = setTimeout(clear, 100);
		set2(window[is_scrolling_x ? "scrollX" : "scrollY"]);
	});
/** @line 13 */
() =>
	lt(() => {
		((i = !0), clearTimeout(s), (s = setTimeout(a, 100)), r(window[n ? "scrollX" : "scrollY"]));
	});
/** @line 14 */
() => {
	scrolling = true;
	clearTimeout(timeout);
	timeout = setTimeout(clear, 100);
	set2(window[is_scrolling_x ? "scrollX" : "scrollY"]);
};
/** @line 14 */
() => {
	((i = !0), clearTimeout(s), (s = setTimeout(a, 100)), r(window[n ? "scrollX" : "scrollY"]));
};
/** @line 35 */
() => {
	var latest_value = get3();
	if (first) {
		first = false;
	} else if (!scrolling && latest_value != null) {
		scrolling = true;
		clearTimeout(timeout);
		if (is_scrolling_x) {
			scrollTo(latest_value, window.scrollY);
		} else {
			scrollTo(window.scrollX, latest_value);
		}
		timeout = setTimeout(clear, 100);
	}
};
/** @line 35 */
() => {
	var l = t();
	f
		? (f = !1)
		: !i &&
			l != null &&
			((i = !0),
			clearTimeout(s),
			n ? scrollTo(l, window.scrollY) : scrollTo(window.scrollX, l),
			(s = setTimeout(a, 100)));
};
/** @line 35 */
() => {
	var e = t();
	s
		? (s = !1)
		: o ||
			null == e ||
			((o = !0),
			clearTimeout(r),
			l ? scrollTo(e, window.scrollY) : scrollTo(window.scrollX, e),
			(r = setTimeout(a, 100)));
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/class.js
 * @license MIT
 */
/** @line 22 */
(function set_class(dom, is_html, value, hash2, prev_classes, next_classes) {
	var prev =
		/** @type {any} */
		dom[CLASS_CACHE];
	if (
		hydrating ||
		prev !== value ||
		prev === void 0 || // for edge case of `class={undefined}`
		// custom renderers only deal in attributes, so rather than toggling individual classes
		// (which would mean editing the `class` attribute), always set the whole thing
		(custom_renderers_flag && current_renderer !== null)
	) {
		var next_class_name = to_class(value, hash2, next_classes);
		if (!hydrating || next_class_name !== get_attribute(dom, "class")) {
			if (next_class_name == null) {
				remove_attribute(dom, "class");
			} else if (is_html) {
				dom.className = next_class_name;
			} else {
				set_attribute(dom, "class", next_class_name);
			}
		}
		dom[CLASS_CACHE] = value;
	} else if (next_classes && prev_classes !== next_classes) {
		for (var key2 in next_classes) {
			var is_present = !!next_classes[key2];
			if (prev_classes == null || is_present !== !!prev_classes[key2]) {
				class_list_toggle(
					/** @type {HTMLElement} */
					dom,
					key2,
					is_present,
				);
			}
		}
	}
	return next_classes;
});
/** @line 22 */
(function ji(e, t, r, n, o, i) {
	var s = e[ko];
	if (x || s !== r || s === void 0 || (U && h !== null)) {
		var a = rc(r, n, i);
		((!x || a !== bt(e, "class")) &&
			(a == null ? Xe(e, "class") : t ? (e.className = a) : yt(e, "class", a)),
			(e[ko] = r));
	} else if (i && o !== i)
		for (var f in i) {
			var l = !!i[f];
			(o == null || l !== !!o[f]) && yl(e, f, l);
		}
	return i;
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/custom-element.js
 * @license MIT
 */
/** @line 47 */
(class extends Object {
	constructor($$componentCtor, $$slots, shadow_root_init) {
		super();
		this.$$ctor = $$componentCtor;
		this.$$s = $$slots;
		if (shadow_root_init) {
			this.$$shadowRoot = this.attachShadow(shadow_root_init);
		}
	}
});
/** @line 93 */
({
	async method() {
		this.$$cn = true;
		if (!this.$$c) {
			let create_slot = function (name) {
				return (anchor) => {
					const slot2 = create_element("slot");
					if (name !== "default") slot2.name = name;
					append(anchor, slot2);
				};
			};
			await Promise.resolve();
			if (!this.$$cn || this.$$c) {
				return;
			}
			const $$slots = {};
			const existing_slots = get_custom_elements_slots(this);
			for (const name of this.$$s) {
				if (name in existing_slots) {
					if (name === "default" && !this.$$d.children) {
						this.$$d.children = create_slot(name);
						$$slots.default = true;
					} else {
						$$slots[name] = create_slot(name);
					}
				}
			}
			for (const attribute of this.attributes) {
				const name = this.$$g_p(attribute.name);
				if (!(name in this.$$d)) {
					this.$$d[name] = get_custom_element_value(name, attribute.value, this.$$p_d, "toProp");
				}
			}
			for (const key2 in this.$$p_d) {
				if (!(key2 in this.$$d) && this[key2] !== void 0) {
					this.$$d[key2] = this[key2];
					delete this[key2];
				}
			}
			this.$$c = createClassComponent({
				component: this.$$ctor,
				target: this.$$shadowRoot || this,
				props: {
					...this.$$d,
					$$slots,
					$$host: this,
				},
			});
			this.$$me = effect_root(() => {
				render_effect(() => {
					this.$$r = true;
					for (const key2 of object_keys(this.$$c)) {
						if (!this.$$p_d[key2]?.reflect) continue;
						this.$$d[key2] = this.$$c[key2];
						const attribute_value = get_custom_element_value(
							key2,
							this.$$d[key2],
							this.$$p_d,
							"toAttribute",
						);
						if (attribute_value == null) {
							this.removeAttribute(this.$$p_d[key2].attribute || key2);
						} else {
							this.setAttribute(this.$$p_d[key2].attribute || key2, attribute_value);
						}
					}
					this.$$r = false;
				});
			});
			for (const type in this.$$l) {
				for (const listener of this.$$l[type]) {
					const unsub = this.$$c.$on(type, listener);
					this.$$l_u.set(listener, unsub);
				}
			}
			this.$$l = {};
		}
	},
});
/** @line 93 */
({
	async method() {
		if (((this.$$cn = !0), !this.$$c)) {
			let e = function (n) {
				return (o) => {
					let i = Qe("slot");
					(n !== "default" && (i.name = n), Ar(o, i));
				};
			};
			if ((await Promise.resolve(), !this.$$cn || this.$$c)) return;
			let t = {},
				r = xf(this);
			for (let n of this.$$s)
				n in r &&
					(n === "default" && !this.$$d.children
						? ((this.$$d.children = e(n)), (t.default = !0))
						: (t[n] = e(n)));
			for (let n of this.attributes) {
				let o = this.$$g_p(n.name);
				o in this.$$d || (this.$$d[o] = Oo(o, n.value, this.$$p_d, "toProp"));
			}
			for (let n in this.$$p_d)
				!(n in this.$$d) && this[n] !== void 0 && ((this.$$d[n] = this[n]), delete this[n]);
			((this.$$c = Ts({
				component: this.$$ctor,
				target: this.$$shadowRoot || this,
				props: { ...this.$$d, $$slots: t, $$host: this },
			})),
				(this.$$me = ho(() => {
					ye(() => {
						this.$$r = !0;
						for (let n of kn(this.$$c)) {
							if (!this.$$p_d[n]?.reflect) continue;
							this.$$d[n] = this.$$c[n];
							let o = Oo(n, this.$$d[n], this.$$p_d, "toAttribute");
							o == null
								? this.removeAttribute(this.$$p_d[n].attribute || n)
								: this.setAttribute(this.$$p_d[n].attribute || n, o);
						}
						this.$$r = !1;
					});
				})));
			for (let n in this.$$l)
				for (let o of this.$$l[n]) {
					let i = this.$$c.$on(n, o);
					this.$$l_u.set(o, i);
				}
			this.$$l = {};
		}
	},
});
/** @line 102 */
(function (name) {
	return (anchor) => {
		const slot2 = create_element("slot");
		if (name !== "default") slot2.name = name;
		append(anchor, slot2);
	};
});
/** @line 102 */
(function (n) {
	return (o) => {
		let i = Qe("slot");
		(n !== "default" && (i.name = n), Ar(o, i));
	};
});
/** @line 154 */
() => {
	render_effect(() => {
		this.$$r = true;
		for (const key2 of object_keys(this.$$c)) {
			if (!this.$$p_d[key2]?.reflect) continue;
			this.$$d[key2] = this.$$c[key2];
			const attribute_value = get_custom_element_value(
				key2,
				this.$$d[key2],
				this.$$p_d,
				"toAttribute",
			);
			if (attribute_value == null) {
				this.removeAttribute(this.$$p_d[key2].attribute || key2);
			} else {
				this.setAttribute(this.$$p_d[key2].attribute || key2, attribute_value);
			}
		}
		this.$$r = false;
	});
};
/** @line 154 */
() => {
	ye(() => {
		this.$$r = !0;
		for (let n of kn(this.$$c)) {
			if (!this.$$p_d[n]?.reflect) continue;
			this.$$d[n] = this.$$c[n];
			let o = Oo(n, this.$$d[n], this.$$p_d, "toAttribute");
			o == null
				? this.removeAttribute(this.$$p_d[n].attribute || n)
				: this.setAttribute(this.$$p_d[n].attribute || n, o);
		}
		this.$$r = !1;
	});
};
/** @line 155 */
() => {
	this.$$r = true;
	for (const key2 of object_keys(this.$$c)) {
		if (!this.$$p_d[key2]?.reflect) continue;
		this.$$d[key2] = this.$$c[key2];
		const attribute_value = get_custom_element_value(
			key2,
			this.$$d[key2],
			this.$$p_d,
			"toAttribute",
		);
		if (attribute_value == null) {
			this.removeAttribute(this.$$p_d[key2].attribute || key2);
		} else {
			this.setAttribute(this.$$p_d[key2].attribute || key2, attribute_value);
		}
	}
	this.$$r = false;
};
/** @line 155 */
() => {
	this.$$r = !0;
	for (let n of kn(this.$$c)) {
		if (!this.$$p_d[n]?.reflect) continue;
		this.$$d[n] = this.$$c[n];
		let o = Oo(n, this.$$d[n], this.$$p_d, "toAttribute");
		o == null
			? this.removeAttribute(this.$$p_d[n].attribute || n)
			: this.setAttribute(this.$$p_d[n].attribute || n, o);
	}
	this.$$r = !1;
};
/** @line 201 */
({
	method() {
		this.$$cn = false;
		Promise.resolve().then(() => {
			if (!this.$$cn && this.$$c) {
				this.$$c.$destroy();
				this.$$me();
				this.$$c = void 0;
			}
		});
	},
});
/** @line 201 */
({
	method() {
		((this.$$cn = !1),
			Promise.resolve().then(() => {
				!this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), (this.$$c = void 0));
			}));
	},
});
/** @line 204 */
() => {
	if (!this.$$cn && this.$$c) {
		this.$$c.$destroy();
		this.$$me();
		this.$$c = void 0;
	}
};
/** @line 216 */
({
	method(attribute_name) {
		return (
			object_keys(this.$$p_d).find(
				(key2) =>
					this.$$p_d[key2].attribute === attribute_name ||
					(!this.$$p_d[key2].attribute && key2.toLowerCase() === attribute_name),
			) || attribute_name
		);
	},
});
/** @line 102 */
(function (e) {
	return (t) => {
		let n = nT("slot");
		("default" !== e && (n.name = e), l4(t, n));
	};
});
/** @line 154 */
() => {
	ra(() => {
		for (let e of ((this.$$r = !0), w(this.$$c))) {
			if (!this.$$p_d[e]?.reflect) continue;
			this.$$d[e] = this.$$c[e];
			let t = a9(e, this.$$d[e], this.$$p_d, "toAttribute");
			null == t
				? this.removeAttribute(this.$$p_d[e].attribute || e)
				: this.setAttribute(this.$$p_d[e].attribute || e, t);
		}
		this.$$r = !1;
	});
};
/** @line 155 */
() => {
	for (let e of ((this.$$r = !0), w(this.$$c))) {
		if (!this.$$p_d[e]?.reflect) continue;
		this.$$d[e] = this.$$c[e];
		let t = a9(e, this.$$d[e], this.$$p_d, "toAttribute");
		null == t
			? this.removeAttribute(this.$$p_d[e].attribute || e)
			: this.setAttribute(this.$$p_d[e].attribute || e, t);
	}
	this.$$r = !1;
};
/** @line 289 */
(function create_custom_element(
	Component,
	props_definition,
	slots,
	exports,
	shadow_root_init,
	extend,
) {
	let Class = class extends SvelteElement {
		constructor() {
			super(Component, slots, shadow_root_init);
			this.$$p_d = props_definition;
		}
		static get observedAttributes() {
			return object_keys(props_definition).map((key2) =>
				(props_definition[key2].attribute || key2).toLowerCase(),
			);
		}
	};
	object_keys(props_definition).forEach((prop2) => {
		define_property(Class.prototype, prop2, {
			get() {
				return this.$$c && prop2 in this.$$c ? this.$$c[prop2] : this.$$d[prop2];
			},
			set(value) {
				value = get_custom_element_value(prop2, value, props_definition);
				this.$$d[prop2] = value;
				var component2 = this.$$c;
				if (component2) {
					var setter = get_descriptor(component2, prop2)?.get;
					if (setter) {
						component2[prop2] = value;
					} else {
						component2.$set({ [prop2]: value });
					}
				}
			},
		});
	});
	exports.forEach((property) => {
		define_property(Class.prototype, property, {
			get() {
				return this.$$c?.[property];
			},
		});
	});
	if (extend) {
		Class = extend(Class);
	}
	Component.element = /** @type {any} */ Class;
	return Class;
});
/** @line 289 */
(function H_(e, t, r, n, o, i) {
	let s = class extends Y_ {
		constructor() {
			(super(e, r, o), (this.$$p_d = t));
		}
		static get observedAttributes() {
			return Cn(t).map((a) => (t[a].attribute || a).toLowerCase());
		}
	};
	return (
		Cn(t).forEach((a) => {
			ne(s.prototype, a, {
				get() {
					return this.$$c && a in this.$$c ? this.$$c[a] : this.$$d[a];
				},
				set(f) {
					((f = Ji(a, f, t)), (this.$$d[a] = f));
					var l = this.$$c;
					if (l) {
						var c = Ce(l, a)?.get;
						c ? (l[a] = f) : l.$set({ [a]: f });
					}
				},
			});
		}),
		n.forEach((a) => {
			ne(s.prototype, a, {
				get() {
					return this.$$c?.[a];
				},
			});
		}),
		i && (s = i(s)),
		(e.element = s),
		s
	);
});
/** @line 289 */
(function a7(e, n, r, l, i, o) {
	let a = class extends t {
		constructor() {
			(super(e, r, i), (this.$$p_d = n));
		}
		static get observedAttributes() {
			return w(n).map((e) => (n[e].attribute || e).toLowerCase());
		}
	};
	return (
		w(n).forEach((e) => {
			b(a.prototype, e, {
				get() {
					return this.$$c && e in this.$$c ? this.$$c[e] : this.$$d[e];
				},
				set(t) {
					((t = a9(e, t, n)), (this.$$d[e] = t));
					var r = this.$$c;
					r && ($(r, e)?.get ? (r[e] = t) : r.$set({ [e]: t }));
				},
			});
		}),
		l.forEach((e) => {
			b(a.prototype, e, {
				get() {
					return this.$$c?.[e];
				},
			});
		}),
		o && (a = o(a)),
		(e.element = a),
		a
	);
});
/** @line 308 */
(prop2) => {
	define_property(Class.prototype, prop2, {
		get() {
			return this.$$c && prop2 in this.$$c ? this.$$c[prop2] : this.$$d[prop2];
		},
		set(value) {
			value = get_custom_element_value(prop2, value, props_definition);
			this.$$d[prop2] = value;
			var component2 = this.$$c;
			if (component2) {
				var setter = get_descriptor(component2, prop2)?.get;
				if (setter) {
					component2[prop2] = value;
				} else {
					component2.$set({ [prop2]: value });
				}
			}
		},
	});
};
/** @line 308 */
(a) => {
	ne(s.prototype, a, {
		get() {
			return this.$$c && a in this.$$c ? this.$$c[a] : this.$$d[a];
		},
		set(f) {
			((f = Ji(a, f, t)), (this.$$d[a] = f));
			var l = this.$$c;
			if (l) {
				var c = Ce(l, a)?.get;
				c ? (l[a] = f) : l.$set({ [a]: f });
			}
		},
	});
};
/** @line 308 */
(e) => {
	b(a.prototype, e, {
		get() {
			return this.$$c && e in this.$$c ? this.$$c[e] : this.$$d[e];
		},
		set(t) {
			((t = a9(e, t, n)), (this.$$d[e] = t));
			var r = this.$$c;
			r && ($(r, e)?.get ? (r[e] = t) : r.$set({ [e]: t }));
		},
	});
};
/** @line 313 */
({
	method(value) {
		value = get_custom_element_value(prop2, value, props_definition);
		this.$$d[prop2] = value;
		var component2 = this.$$c;
		if (component2) {
			var setter = get_descriptor(component2, prop2)?.get;
			if (setter) {
				component2[prop2] = value;
			} else {
				component2.$set({ [prop2]: value });
			}
		}
	},
});
/** @line 313 */
({
	method(f) {
		((f = Ji(a, f, t)), (this.$$d[a] = f));
		var l = this.$$c;
		if (l) {
			var c = Ce(l, a)?.get;
			c ? (l[a] = f) : l.$set({ [a]: f });
		}
	},
});
/** @line 313 */
({
	method(t) {
		((t = a9(e, t, n)), (this.$$d[e] = t));
		var r = this.$$c;
		r && ($(r, e)?.get ? (r[e] = t) : r.$set({ [e]: t }));
	},
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/customizable-select.js
 * @license MIT
 */
/** @line 15 */
(function is_supported() {
	if (supported === null) {
		var select = create_element("select");
		select.innerHTML = create_trusted_html("<option><span>t</span></option>");
		supported = /** @type {Element} */ select.firstChild?.firstChild?.nodeType === 1;
	}
	return supported;
});
/** @line 15 */
(function Pc() {
	if (la === null) {
		var e = Le("select");
		((e.innerHTML = Vs("<option><span>t</span></option>")),
			(la = e.firstChild?.firstChild?.nodeType === 1));
	}
	return la;
});
/** @line 15 */
(function oX() {
	if (null === oY) {
		var e = nT("select");
		((e.innerHTML = lB("<option><span>t</span></option>")),
			(oY = e.firstChild?.firstChild?.nodeType === 1));
	}
	return oY;
});
/** @line 30 */
(function selectedcontent(element2, update_element) {
	if (!is_supported()) return;
	attach(element2, () => () => {
		const select = element2.closest("select");
		if (!select) return;
		const observer = new MutationObserver((entries) => {
			var selected = false;
			for (const entry of entries) {
				if (entry.target === element2) {
					return;
				}
				selected ||= !!entry.target.parentElement?.closest("option")?.selected;
			}
			if (selected) {
				element2.replaceWith((element2 = element2.ownerDocument.importNode(element2, true)));
				update_element(element2);
			}
		});
		observer.observe(select, {
			childList: true,
			characterData: true,
			subtree: true,
		});
		return () => {
			observer.disconnect();
		};
	});
});
/** @line 30 */
(function Yc(e, t) {
	Pc() &&
		An(e, () => () => {
			let r = e.closest("select");
			if (!r) return;
			let n = new MutationObserver((o) => {
				var i = !1;
				for (let s of o) {
					if (s.target === e) return;
					i ||= !!s.target.parentElement?.closest("option")?.selected;
				}
				i && (e.replaceWith((e = e.ownerDocument.importNode(e, !0))), t(e));
			});
			return (
				n.observe(r, { childList: !0, characterData: !0, subtree: !0 }),
				() => {
					n.disconnect();
				}
			);
		});
});
/** @line 35 */
() => () => {
	const select = element2.closest("select");
	if (!select) return;
	const observer = new MutationObserver((entries) => {
		var selected = false;
		for (const entry of entries) {
			if (entry.target === element2) {
				return;
			}
			selected ||= !!entry.target.parentElement?.closest("option")?.selected;
		}
		if (selected) {
			element2.replaceWith((element2 = element2.ownerDocument.importNode(element2, true)));
			update_element(element2);
		}
	});
	observer.observe(select, {
		childList: true,
		characterData: true,
		subtree: true,
	});
	return () => {
		observer.disconnect();
	};
};
/** @line 35 */
() => () => {
	let r = e.closest("select");
	if (!r) return;
	let n = new MutationObserver((o) => {
		var i = !1;
		for (let s of o) {
			if (s.target === e) return;
			i ||= !!s.target.parentElement?.closest("option")?.selected;
		}
		i && (e.replaceWith((e = e.ownerDocument.importNode(e, !0))), t(e));
	});
	return (
		n.observe(r, { childList: !0, characterData: !0, subtree: !0 }),
		() => {
			n.disconnect();
		}
	);
};
/** @line 35 */
() => {
	const select = element2.closest("select");
	if (!select) return;
	const observer = new MutationObserver((entries) => {
		var selected = false;
		for (const entry of entries) {
			if (entry.target === element2) {
				return;
			}
			selected ||= !!entry.target.parentElement?.closest("option")?.selected;
		}
		if (selected) {
			element2.replaceWith((element2 = element2.ownerDocument.importNode(element2, true)));
			update_element(element2);
		}
	});
	observer.observe(select, {
		childList: true,
		characterData: true,
		subtree: true,
	});
	return () => {
		observer.disconnect();
	};
};
/** @line 35 */
() => {
	let r = e.closest("select");
	if (!r) return;
	let n = new MutationObserver((o) => {
		var i = !1;
		for (let s of o) {
			if (s.target === e) return;
			i ||= !!s.target.parentElement?.closest("option")?.selected;
		}
		i && (e.replaceWith((e = e.ownerDocument.importNode(e, !0))), t(e));
	});
	return (
		n.observe(r, { childList: !0, characterData: !0, subtree: !0 }),
		() => {
			n.disconnect();
		}
	);
};
/** @line 39 */
(entries) => {
	var selected = false;
	for (const entry of entries) {
		if (entry.target === element2) {
			return;
		}
		selected ||= !!entry.target.parentElement?.closest("option")?.selected;
	}
	if (selected) {
		element2.replaceWith((element2 = element2.ownerDocument.importNode(element2, true)));
		update_element(element2);
	}
};
/** @line 39 */
(o) => {
	var i = !1;
	for (let s of o) {
		if (s.target === e) return;
		i ||= !!s.target.parentElement?.closest("option")?.selected;
	}
	i && (e.replaceWith((e = e.ownerDocument.importNode(e, !0))), t(e));
};
/** @line 78 */
(function customizable_select(element2, rich_fn) {
	var was_hydrating = hydrating;
	if (!is_supported()) {
		set_hydrating(false);
		element2.textContent = "";
		element2.append(create_comment(""));
	}
	try {
		rich_fn();
	} finally {
		if (was_hydrating) {
			if (hydrating) {
				reset(element2);
			} else {
				set_hydrating(true);
				set_hydrate_node(element2);
			}
		}
	}
});
/** @line 78 */
(function Hc(e, t) {
	var r = x;
	Pc() || (q(!1), (e.textContent = ""), e.append(jr("")));
	try {
		t();
	} finally {
		r && (x ? en(e) : (q(!0), I(e)));
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/events.js
 * @license MIT
 */
/** @line 193 */
(function listen_to_delegated_events(target) {
	var registered_events = /* @__PURE__ */ new Set();
	var event_handle = (events) => {
		for (var i = 0; i < events.length; i++) {
			var event_name = events[i];
			if (registered_events.has(event_name)) continue;
			registered_events.add(event_name);
			var passive2 = is_passive_event(event_name);
			for (const node of [target, document]) {
				var counts = delegated_listeners.get(node);
				if (counts === void 0) {
					counts = /* @__PURE__ */ new Map();
					delegated_listeners.set(node, counts);
				}
				var count = counts.get(event_name);
				if (count === void 0) {
					node.addEventListener(event_name, handle_event_propagation, { passive: passive2 });
					counts.set(event_name, 1);
				} else {
					counts.set(event_name, count + 1);
				}
			}
		}
	};
	event_handle(array_from(all_registered_events));
	root_event_handles.add(event_handle);
	return () => {
		for (var event_name of registered_events) {
			for (const node of [target, document]) {
				var counts =
					/** @type {Map<string, number>} */
					delegated_listeners.get(node);
				var count =
					/** @type {number} */
					counts.get(event_name);
				if (--count == 0) {
					node.removeEventListener(event_name, handle_event_propagation);
					counts.delete(event_name);
					if (counts.size === 0) {
						delegated_listeners.delete(node);
					}
				} else {
					counts.set(event_name, count);
				}
			}
		}
		root_event_handles.delete(event_handle);
	};
});
/** @line 193 */
(function $o(e) {
	var t = new Set(),
		r = (n) => {
			for (var o = 0; o < n.length; o++) {
				var i = n[o];
				if (!t.has(i)) {
					t.add(i);
					var s = ds(i);
					for (let _ of [e, document]) {
						var a = gn.get(_);
						a === void 0 && ((a = new Map()), gn.set(_, a));
						var u = a.get(i);
						u === void 0
							? (_.addEventListener(i, ms, { passive: s }), a.set(i, 1))
							: a.set(i, u + 1);
					}
				}
			}
		};
	return (
		r(Sn(ba)),
		vs.add(r),
		() => {
			for (var n of t)
				for (let s of [e, document]) {
					var o = gn.get(s),
						i = o.get(n);
					--i == 0
						? (s.removeEventListener(n, ms), o.delete(n), o.size === 0 && gn.delete(s))
						: o.set(n, i);
				}
			vs.delete(r);
		}
	);
});
/** @line 198 */
(events) => {
	for (var i = 0; i < events.length; i++) {
		var event_name = events[i];
		if (registered_events.has(event_name)) continue;
		registered_events.add(event_name);
		var passive2 = is_passive_event(event_name);
		for (const node of [target, document]) {
			var counts = delegated_listeners.get(node);
			if (counts === void 0) {
				counts = /* @__PURE__ */ new Map();
				delegated_listeners.set(node, counts);
			}
			var count = counts.get(event_name);
			if (count === void 0) {
				node.addEventListener(event_name, handle_event_propagation, { passive: passive2 });
				counts.set(event_name, 1);
			} else {
				counts.set(event_name, count + 1);
			}
		}
	}
};
/** @line 198 */
(n) => {
	for (var o = 0; o < n.length; o++) {
		var i = n[o];
		if (!t.has(i)) {
			t.add(i);
			var s = ds(i);
			for (let _ of [e, document]) {
				var a = gn.get(_);
				a === void 0 && ((a = new Map()), gn.set(_, a));
				var u = a.get(i);
				u === void 0 ? (_.addEventListener(i, ms, { passive: s }), a.set(i, 1)) : a.set(i, u + 1);
			}
		}
	}
};
/** @line 236 */
() => {
	for (var event_name of registered_events) {
		for (const node of [target, document]) {
			var counts =
				/** @type {Map<string, number>} */
				delegated_listeners.get(node);
			var count =
				/** @type {number} */
				counts.get(event_name);
			if (--count == 0) {
				node.removeEventListener(event_name, handle_event_propagation);
				counts.delete(event_name);
				if (counts.size === 0) {
					delegated_listeners.delete(node);
				}
			} else {
				counts.set(event_name, count);
			}
		}
	}
	root_event_handles.delete(event_handle);
};
/** @line 236 */
() => {
	for (var n of t)
		for (let s of [e, document]) {
			var o = gn.get(s),
				i = o.get(n);
			--i == 0
				? (s.removeEventListener(n, ms), o.delete(n), o.size === 0 && gn.delete(s))
				: o.set(n, i);
		}
	vs.delete(r);
};
/** @line 274 */
(function handle_event_propagation(event2) {
	var handler_element = this;
	var was_stopped = event2.cancelBubble;
	if (was_stopped && event2[propagation_stopped_at] === handler_element) return;
	if (!was_stopped) {
		delete event2[propagation_stopped_at];
	}
	var owner_document =
		/** @type {Node} */
		handler_element.ownerDocument;
	var event_name = event2.type;
	var path = event2.composedPath?.() || [];
	var current_target =
		/** @type {null | Element} */
		path[0] || event2.target;
	last_propagated_event = event2;
	if (!last_propagated_event_clear_scheduled) {
		last_propagated_event_clear_scheduled = true;
		setTimeout(() => {
			last_propagated_event_clear_scheduled = false;
			last_propagated_event = null;
		});
	}
	var path_idx = 0;
	var handled_at = last_propagated_event === event2 && event2[event_symbol];
	if (handled_at) {
		var at_idx = path.indexOf(handled_at);
		if (
			at_idx !== -1 &&
			(handler_element === document || handler_element === /** @type {any} */ window)
		) {
			event2[event_symbol] = handler_element;
			return;
		}
		var handler_idx = path.indexOf(handler_element);
		if (handler_idx === -1) {
			return;
		}
		if (at_idx <= handler_idx) {
			path_idx = at_idx;
		}
	}
	current_target = /** @type {Element} */ path[path_idx] || event2.target;
	if (current_target === handler_element) return;
	define_property(event2, "currentTarget", {
		configurable: true,
		get() {
			return current_target || owner_document;
		},
	});
	var previous_reaction = active_reaction;
	var previous_effect = active_effect;
	set_active_reaction(null);
	set_active_effect(null);
	try {
		var throw_error;
		var other_errors = [];
		while (current_target !== null) {
			if (current_target === handler_element) break;
			try {
				var delegated2 = current_target[event_symbol]?.[event_name];
				if (
					delegated2 != null &&
					(!(/** @type {any} */ current_target.disabled) || // DOM could've been updated already by the time this is reached, so we check this as well
						// -> the target could not have been disabled because it emits the event in the first place
						event2.target === current_target)
				) {
					delegated2.call(current_target, event2);
				}
			} catch (error) {
				if (throw_error) {
					other_errors.push(error);
				} else {
					throw_error = error;
				}
			}
			if (event2.cancelBubble) {
				if (!was_stopped) {
					event2[propagation_stopped_at] = handler_element;
				}
				break;
			}
			path_idx++;
			current_target =
				path_idx < path.length
					? /** @type {Element} */
						path[path_idx]
					: null;
		}
		if (throw_error) {
			for (let error of other_errors) {
				queueMicrotask(() => {
					throw error;
				});
			}
			throw throw_error;
		}
	} finally {
		current_target = null;
		event2[event_symbol] = handler_element;
		delete event2.currentTarget;
		set_active_reaction(previous_reaction);
		set_active_effect(previous_effect);
	}
});
/** @line 274 */
(function ms(e) {
	var t = this,
		r = e.cancelBubble;
	if (!(r && e[yo] === t)) {
		r || delete e[yo];
		var n = t.ownerDocument,
			o = e.type,
			i = e.composedPath?.() || [],
			s = i[0] || e.target;
		((bo = e),
			Eo ||
				((Eo = !0),
				setTimeout(() => {
					((Eo = !1), (bo = null));
				})));
		var a = 0,
			u = bo === e && e[hn];
		if (u) {
			var _ = i.indexOf(u);
			if (_ !== -1 && (t === document || t === window)) {
				e[hn] = t;
				return;
			}
			var m = i.indexOf(t);
			if (m === -1) return;
			_ <= m && (a = _);
		}
		if (((s = i[a] || e.target), s !== t)) {
			V(e, "currentTarget", {
				configurable: !0,
				get() {
					return s || n;
				},
			});
			var h = x,
				A = v;
			(re(null), le(null));
			try {
				for (var l, c = []; s !== null && s !== t;) {
					try {
						var g = s[hn]?.[o];
						g != null && (!s.disabled || e.target === s) && g.call(s, e);
					} catch (b) {
						l ? c.push(b) : (l = b);
					}
					if (e.cancelBubble) {
						r || (e[yo] = t);
						break;
					}
					(a++, (s = a < i.length ? i[a] : null));
				}
				if (l) {
					for (let b of c)
						queueMicrotask(() => {
							throw b;
						});
					throw l;
				}
			} finally {
				((s = null), (e[hn] = t), delete e.currentTarget, re(h), le(A));
			}
		}
	}
});
/** @line 42 */
(function replay_events(dom) {
	if (!hydrating) return;
	remove_attribute(dom, "onload");
	remove_attribute(dom, "onerror");
	const event2 = dom.__e;
	if (event2 !== void 0) {
		dom.__e = void 0;
		queueMicrotask(() => {
			if (dom.isConnected) {
				dispatch_event(dom, event2);
			}
		});
	}
});
/** @line 42 */
(function ou(e) {
	if (!x) return;
	(Xe(e, "onload"), Xe(e, "onerror"));
	let t = e.__e;
	t !== void 0 &&
		((e.__e = void 0),
		queueMicrotask(() => {
			e.isConnected && xl(e, t);
		}));
});
/** @line 67 */
(function create_event(event_name, dom, handler, options = {}) {
	var is_custom_renderer = current_renderer != null;
	function target_handler(...args) {
		if (is_custom_renderer) {
			return without_reactive_context(() => {
				return handler?.apply(
					this,
					/** @type {any} */
					args,
				);
			});
		}
		var event2 =
			/** @type {Event} */
			args[0];
		if (!options.capture) {
			handle_event_propagation.call(dom, event2);
		}
		if (options.capture || event2[propagation_stopped_at] !== dom) {
			return without_reactive_context(() => {
				return handler?.call(this, event2);
			});
		}
	}
	add_event_listener(dom, event_name, target_handler, options);
	return target_handler;
});
/** @line 67 */
(function Bs(e, t, r, n = {}) {
	var o = h != null;
	function i(...s) {
		if (o) return lt(() => r?.apply(this, s));
		var a = s[0];
		if ((n.capture || qs.call(t, a), n.capture || a[Ri] !== t)) return lt(() => r?.call(this, a));
	}
	return (vi(t, e, i, n), i);
});
/** @line 67 */
(function lP(e, t, n, r = {}) {
	var l = null != eV;
	function i(...e) {
		if (l) return rA(() => n?.apply(this, e));
		var o = e[0];
		if ((r.capture || lD.call(t, o), r.capture || o[lA] !== t)) return rA(() => n?.call(this, o));
	}
	return (nX(t, e, i, r), i);
});
/** @line 76 */
(function target_handler(...args) {
	if (is_custom_renderer) {
		return without_reactive_context(() => {
			return handler?.apply(
				this,
				/** @type {any} */
				args,
			);
		});
	}
	var event2 =
		/** @type {Event} */
		args[0];
	if (!options.capture) {
		handle_event_propagation.call(dom, event2);
	}
	if (options.capture || event2[propagation_stopped_at] !== dom) {
		return without_reactive_context(() => {
			return handler?.call(this, event2);
		});
	}
});
/** @line 76 */
(function i(...s) {
	if (o) return lt(() => r?.apply(this, s));
	var a = s[0];
	if ((n.capture || qs.call(t, a), n.capture || a[Ri] !== t)) return lt(() => r?.call(this, a));
});
/** @line 130 */
(function event(event_name, dom, handler, capture2, passive2) {
	var options = { capture: capture2, passive: passive2 };
	var target_handler = create_event(event_name, dom, handler, options);
	if (
		// if there's a renderer we will never add to body, window or document.
		current_renderer == null &&
		(dom === document.body || // @ts-ignore
			dom === window || // @ts-ignore
			dom === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
			dom instanceof HTMLMediaElement)
	) {
		teardown(() => {
			remove_event_listener(dom, event_name, target_handler, options);
		});
	}
});
/** @line 130 */
(function iu(e, t, r, n, o) {
	var i = { capture: n, passive: o },
		s = Bs(e, t, r, i);
	h == null &&
		(t === document.body || t === window || t === document || t instanceof HTMLMediaElement) &&
		Q(() => {
			mi(t, e, s, i);
		});
});
/** @line 130 */
(function lL(e, t, n, r, l) {
	var i = { capture: r, passive: l },
		o = lP(e, t, n, i);
	null == eV &&
		(t === document.body || t === window || t === document || t instanceof HTMLMediaElement) &&
		n5(() => {
			nZ(t, e, o, i);
		});
});
/** @line 166 */
(function delegate(events) {
	for (var i = 0; i < events.length; i++) {
		all_registered_events.add(events[i]);
	}
	for (var fn of root_event_handles) {
		fn(events);
	}
});
/** @line 166 */
(function Oi(e) {
	for (var t = 0; t < e.length; t++) nu.add(e[t]);
	for (var r of Hs) r(e);
});
/** @line 456 */
(function apply2(
	thunk,
	element2,
	args,
	component2,
	loc,
	has_side_effects = false,
	remove_parens = false,
) {
	let handler;
	let error;
	try {
		handler = thunk();
	} catch (e) {
		error = e;
	}
	if (typeof handler !== "function" && (has_side_effects || handler != null || error)) {
		const filename = component2?.[FILENAME];
		const location = loc ? ` at ${filename}:${loc[0]}:${loc[1]}` : ` in ${filename}`;
		const phase = args[0]?.eventPhase < Event.BUBBLING_PHASE ? "capture" : "";
		const event_name = args[0]?.type + phase;
		const description = `\`${event_name}\` handler${location}`;
		const suggestion = remove_parens ? "remove the trailing `()`" : "add a leading `() =>`";
		event_handler_invalid({ handler: description, suggestion });
		if (error) {
			throw error;
		}
	}
	handler?.apply(element2, args);
});
/** @line 456 */
(function su(e, t, r, n, o, i = !1, s = !1) {
	let a, f;
	try {
		a = e();
	} catch (l) {
		f = l;
	}
	if (typeof a != "function" && (i || a != null || f)) {
		let l = n?.[re],
			c = o ? ` at ${l}:${o[0]}:${o[1]}` : ` in ${l}`,
			u = r[0]?.eventPhase < Event.BUBBLING_PHASE ? "capture" : "",
			d = `\`${r[0]?.type + u}\` handler${c}`;
		if (
			(Va({ handler: d, suggestion: s ? "remove the trailing `()`" : "add a leading `() =>`" }), f)
		)
			throw f;
	}
	a?.apply(t, r);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/misc.js
 * @license MIT
 */
/** @line 11 */
(function autofocus(dom, value) {
	if (value) {
		const body = document.body;
		dom.autofocus = true;
		queue_micro_task(() => {
			if (document.activeElement === body) {
				dom.focus();
			}
		});
	}
});
/** @line 11 */
(function Ti(e, t) {
	if (t) {
		let r = document.body;
		((e.autofocus = !0),
			oe(() => {
				document.activeElement === r && e.focus();
			}));
	}
});
/** @line 38 */
(function add_form_reset_listener() {
	if (!listening_to_form_reset) {
		listening_to_form_reset = true;
		add_event_listener(
			document,
			"reset",
			(evt) => {
				if (!(evt.target instanceof HTMLFormElement)) return;
				const form = evt.target;
				Promise.resolve().then(function callback() {
					if (evt.eventPhase !== Event.NONE) {
						setTimeout(callback);
						return;
					}
					if (!evt.defaultPrevented) {
						for (const e of form.elements) {
							e[FORM_RESET_HANDLER]?.();
						}
					}
				});
			},
			// In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
			{ capture: true },
		);
	}
});
/** @line 38 */
(function Si() {
	Ml ||
		((Ml = !0),
		vi(
			document,
			"reset",
			(e) => {
				if (!(e.target instanceof HTMLFormElement)) return;
				let t = e.target;
				Promise.resolve().then(function r() {
					if (e.eventPhase !== Event.NONE) {
						setTimeout(r);
						return;
					}
					if (!e.defaultPrevented) for (let n of t.elements) n[fr]?.();
				});
			},
			{ capture: !0 },
		));
});
/** @line 38 */
(function rT() {
	rE ||
		((rE = !0),
		nX(
			document,
			"reset",
			(e) => {
				if (!(e.target instanceof HTMLFormElement)) return;
				let t = e.target;
				Promise.resolve().then(function n() {
					if (e.eventPhase !== Event.NONE) return void setTimeout(n);
					if (!e.defaultPrevented) for (let e of t.elements) e[U]?.();
				});
			},
			{ capture: !0 },
		));
});
/** @line 44 */
(evt) => {
	if (!(evt.target instanceof HTMLFormElement)) return;
	const form = evt.target;
	Promise.resolve().then(function callback() {
		if (evt.eventPhase !== Event.NONE) {
			setTimeout(callback);
			return;
		}
		if (!evt.defaultPrevented) {
			for (const e of form.elements) {
				e[FORM_RESET_HANDLER]?.();
			}
		}
	});
};
/** @line 44 */
(e) => {
	if (!(e.target instanceof HTMLFormElement)) return;
	let t = e.target;
	Promise.resolve().then(function r() {
		if (e.eventPhase !== Event.NONE) {
			setTimeout(r);
			return;
		}
		if (!e.defaultPrevented) for (let n of t.elements) n[fr]?.();
	});
};
/** @line 44 */
(e) => {
	if (!(e.target instanceof HTMLFormElement)) return;
	let t = e.target;
	Promise.resolve().then(function n() {
		if (e.eventPhase !== Event.NONE) return void setTimeout(n);
		if (!e.defaultPrevented) for (let e of t.elements) e[U]?.();
	});
};
/** @line 51 */
(function callback() {
	if (evt.eventPhase !== Event.NONE) {
		setTimeout(callback);
		return;
	}
	if (!evt.defaultPrevented) {
		for (const e of form.elements) {
			e[FORM_RESET_HANDLER]?.();
		}
	}
});
/** @line 51 */
(function r() {
	if (e.eventPhase !== Event.NONE) {
		setTimeout(r);
		return;
	}
	if (!e.defaultPrevented) for (let n of t.elements) n[fr]?.();
});
/** @line 51 */
(function n() {
	if (e.eventPhase !== Event.NONE) return void setTimeout(n);
	if (!e.defaultPrevented) for (let e of t.elements) e[U]?.();
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/style.js
 * @license MIT
 */
/** @line 20 */
(function update_styles(dom, prev = {}, next2, priority) {
	for (var key2 in next2) {
		var value = next2[key2];
		if (prev[key2] !== value) {
			if (next2[key2] == null) {
				style_remove_property(
					/** @type {HTMLElement} */
					dom,
					key2,
				);
			} else {
				style_set_property(
					/** @type {HTMLElement} */
					dom,
					key2,
					value,
					priority,
				);
			}
		}
	}
});
/** @line 20 */
(function na(e, t = {}, r, n) {
	for (var o in r) {
		var i = r[o];
		t[o] !== i && (r[o] == null ? gi(e, o) : hi(e, o, i, n));
	}
});
/** @line 20 */
(function o_(e, t = {}, n, r) {
	for (var l in n) {
		var i = n[l];
		t[l] !== i && (null == n[l] ? n0(e, l) : nQ(e, l, i, r));
	}
});
/** @line 40 */
(function set_style(dom, value, prev_styles, next_styles) {
	var prev =
		/** @type {any} */
		dom[STYLE_CACHE];
	if (hydrating || prev !== value || (custom_renderers_flag && current_renderer !== null)) {
		var next_style_attr = to_style(value, next_styles);
		if (!hydrating || next_style_attr !== get_attribute(dom, "style")) {
			if (next_style_attr == null) {
				remove_attribute(dom, "style");
			} else {
				set_css_text(
					/** @type {HTMLElement} */
					dom,
					next_style_attr,
				);
			}
		}
		dom[STYLE_CACHE] = value;
	} else if (next_styles) {
		if (Array.isArray(next_styles)) {
			update_styles(dom, prev_styles?.[0], next_styles[0]);
			update_styles(dom, prev_styles?.[1], next_styles[1], "important");
		} else {
			update_styles(dom, prev_styles, next_styles);
		}
	}
	return next_styles;
});
/** @line 40 */
(function Gi(e, t, r, n) {
	var o = e[Ao];
	if (x || o !== t || (U && h !== null)) {
		var i = Vi(t, n);
		((!x || i !== bt(e, "style")) && (i == null ? Xe(e, "style") : wi(e, i)), (e[Ao] = t));
	} else
		n && (Array.isArray(n) ? (na(e, r?.[0], n[0]), na(e, r?.[1], n[1], "important")) : na(e, r, n));
	return n;
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/elements/transitions.js
 * @license MIT
 */
/** @line 28 */
(function css_property_to_camelcase(style) {
	if (style === "float") return "cssFloat";
	if (style === "offset") return "cssOffset";
	if (style.startsWith("--")) return style;
	const parts = style.split("-");
	if (parts.length === 1) return parts[0];
	return (
		parts[0] +
		parts
			.slice(1)
			.map(
				/** @param {any} word */
				(word) => word[0].toUpperCase() + word.slice(1),
			)
			.join("")
	);
});
/** @line 28 */
(function cp(e) {
	if (e === "float") return "cssFloat";
	if (e === "offset") return "cssOffset";
	if (e.startsWith("--")) return e;
	let t = e.split("-");
	return t.length === 1
		? t[0]
		: t[0] +
				t
					.slice(1)
					.map((r) => r[0].toUpperCase() + r.slice(1))
					.join("");
});
/** @line 51 */
(function css_to_keyframe(css) {
	const keyframe = {};
	const parts = css.split(";");
	for (const part of parts) {
		const [property, value] = part.split(":");
		if (!property || value === void 0) break;
		const formatted_property = css_property_to_camelcase(property.trim());
		keyframe[formatted_property] = value.trim();
	}
	return keyframe;
});
/** @line 51 */
(function ta(e) {
	let t = {},
		r = e.split(";");
	for (let n of r) {
		let [o, i] = n.split(":");
		if (!o || i === void 0) break;
		let s = cp(o.trim());
		t[s] = i.trim();
	}
	return t;
});
/** @line 51 */
(function ol(e) {
	let t = {};
	for (let n of e.split(";")) {
		let [e, r] = n.split(":");
		if (!e || void 0 === r) break;
		t[
			(function (e) {
				if ("float" === e) return "cssFloat";
				if ("offset" === e) return "cssOffset";
				if (e.startsWith("--")) return e;
				let t = e.split("-");
				return 1 === t.length
					? t[0]
					: t[0] +
							t
								.slice(1)
								.map((e) => e[0].toUpperCase() + e.slice(1))
								.join("");
			})(e.trim())
		] = r.trim();
	}
	return t;
});
/** @line 84 */
(function animation(element2, get_fn, get_params) {
	var effect2 = animation_effect_override ?? /** @type {Effect} */ active_effect;
	var nodes =
		/** @type {EffectNodes} */
		effect2.nodes;
	var from;
	var to;
	var animation2;
	var original_styles = null;
	var frozen_width = "";
	var frozen_height = "";
	nodes.a ??= {
		element: element2,
		measure() {
			from = this.element.getBoundingClientRect();
		},
		apply() {
			animation2?.abort();
			to = this.element.getBoundingClientRect();
			if (
				from.left !== to.left ||
				from.right !== to.right ||
				from.top !== to.top ||
				from.bottom !== to.bottom
			) {
				const options = get_fn()(this.element, { from, to }, get_params?.());
				animation2 = animate(
					this.element,
					options,
					void 0,
					1,
					() => {},
					() => {
						animation2?.abort();
						animation2 = void 0;
					},
				);
			}
		},
		capture_size() {
			original_styles = null;
			if (this.element.getAnimations().length) return;
			var { position, width, height } = getComputedStyle(this.element);
			if (position === "absolute" || position === "fixed") return;
			var style =
				/** @type {HTMLElement | SVGElement} */
				this.element.style;
			original_styles = {
				position: style.position,
				width: style.width,
				height: style.height,
				transform: style.transform,
			};
			frozen_width = width;
			frozen_height = height;
		},
		set_position() {
			if (original_styles === null) return;
			var style =
				/** @type {HTMLElement | SVGElement} */
				this.element.style;
			style.position = "absolute";
			style.width = frozen_width;
			style.height = frozen_height;
		},
		set_transform() {
			if (original_styles === null) return;
			var to2 = this.element.getBoundingClientRect();
			if (from.left !== to2.left || from.top !== to2.top) {
				var style =
					/** @type {HTMLElement | SVGElement} */
					this.element.style;
				var translate = `translate(${from.left - to2.left}px, ${from.top - to2.top}px)`;
				style.transform = style.transform ? `${style.transform} ${translate}` : translate;
			}
		},
		unfix() {
			if (original_styles) {
				var style =
					/** @type {HTMLElement | SVGElement} */
					this.element.style;
				style.position = original_styles.position;
				style.width = original_styles.width;
				style.height = original_styles.height;
				style.transform = original_styles.transform;
			}
		},
	};
	nodes.a.element = element2;
});
/** @line 84 */
(function gc(e, t, r) {
	var n = hc ?? E,
		o = n.nodes,
		i,
		s,
		a,
		f = null,
		l = "",
		c = "";
	((o.a ??= {
		element: e,
		measure() {
			i = this.element.getBoundingClientRect();
		},
		apply() {
			if (
				(a?.abort(),
				(s = this.element.getBoundingClientRect()),
				i.left !== s.left || i.right !== s.right || i.top !== s.top || i.bottom !== s.bottom)
			) {
				let u = t()(this.element, { from: i, to: s }, r?.());
				a = zi(
					this.element,
					u,
					void 0,
					1,
					() => {},
					() => {
						(a?.abort(), (a = void 0));
					},
				);
			}
		},
		capture_size() {
			if (((f = null), !this.element.getAnimations().length)) {
				var { position: u, width: m, height: d } = getComputedStyle(this.element);
				if (!(u === "absolute" || u === "fixed")) {
					var p = this.element.style;
					((f = { position: p.position, width: p.width, height: p.height, transform: p.transform }),
						(l = m),
						(c = d));
				}
			}
		},
		set_position() {
			if (f !== null) {
				var u = this.element.style;
				((u.position = "absolute"), (u.width = l), (u.height = c));
			}
		},
		set_transform() {
			if (f !== null) {
				var u = this.element.getBoundingClientRect();
				if (i.left !== u.left || i.top !== u.top) {
					var m = this.element.style,
						d = `translate(${i.left - u.left}px, ${i.top - u.top}px)`;
					m.transform = m.transform ? `${m.transform} ${d}` : d;
				}
			}
		},
		unfix() {
			if (f) {
				var u = this.element.style;
				((u.position = f.position),
					(u.width = f.width),
					(u.height = f.height),
					(u.transform = f.transform));
			}
		},
	}),
		(o.a.element = e));
});
/** @line 84 */
(function oa(e, t, n) {
	var r,
		l,
		i,
		o = (oo ?? rV).nodes,
		a = null,
		s = "",
		u = "";
	((o.a ??= {
		element: e,
		measure() {
			r = this.element.getBoundingClientRect();
		},
		apply() {
			if (
				(i?.abort(),
				(l = this.element.getBoundingClientRect()),
				r.left !== l.left || r.right !== l.right || r.top !== l.top || r.bottom !== l.bottom)
			) {
				let e = t()(this.element, { from: r, to: l }, n?.());
				i = ou(
					this.element,
					e,
					void 0,
					1,
					() => {},
					() => {
						(i?.abort(), (i = void 0));
					},
				);
			}
		},
		capture_size() {
			if (((a = null), !this.element.getAnimations().length)) {
				var { position: e, width: t, height: n } = getComputedStyle(this.element);
				if ("absolute" !== e && "fixed" !== e) {
					var r = this.element.style;
					((a = { position: r.position, width: r.width, height: r.height, transform: r.transform }),
						(s = t),
						(u = n));
				}
			}
		},
		set_position() {
			if (null !== a) {
				var e = this.element.style;
				((e.position = "absolute"), (e.width = s), (e.height = u));
			}
		},
		set_transform() {
			if (null !== a) {
				var e = this.element.getBoundingClientRect();
				if (r.left !== e.left || r.top !== e.top) {
					var t = this.element.style,
						n = `translate(${r.left - e.left}px, ${r.top - e.top}px)`;
					t.transform = t.transform ? `${t.transform} ${n}` : n;
				}
			}
		},
		unfix() {
			if (a) {
				var e = this.element.style;
				((e.position = a.position),
					(e.width = a.width),
					(e.height = a.height),
					(e.transform = a.transform));
			}
		},
	}),
		(o.a.element = e));
});
/** @line 109 */
({
	method() {
		animation2?.abort();
		to = this.element.getBoundingClientRect();
		if (
			from.left !== to.left ||
			from.right !== to.right ||
			from.top !== to.top ||
			from.bottom !== to.bottom
		) {
			const options = get_fn()(this.element, { from, to }, get_params?.());
			animation2 = animate(
				this.element,
				options,
				void 0,
				1,
				() => {},
				() => {
					animation2?.abort();
					animation2 = void 0;
				},
			);
		}
	},
});
/** @line 109 */
({
	method() {
		if (
			(a?.abort(),
			(s = this.element.getBoundingClientRect()),
			i.left !== s.left || i.right !== s.right || i.top !== s.top || i.bottom !== s.bottom)
		) {
			let u = t()(this.element, { from: i, to: s }, r?.());
			a = zi(
				this.element,
				u,
				void 0,
				1,
				() => {},
				() => {
					(a?.abort(), (a = void 0));
				},
			);
		}
	},
});
/** @line 135 */
({
	method() {
		original_styles = null;
		if (this.element.getAnimations().length) return;
		var { position, width, height } = getComputedStyle(this.element);
		if (position === "absolute" || position === "fixed") return;
		var style =
			/** @type {HTMLElement | SVGElement} */
			this.element.style;
		original_styles = {
			position: style.position,
			width: style.width,
			height: style.height,
			transform: style.transform,
		};
		frozen_width = width;
		frozen_height = height;
	},
});
/** @line 135 */
({
	method() {
		if (((f = null), !this.element.getAnimations().length)) {
			var { position: u, width: m, height: d } = getComputedStyle(this.element);
			if (!(u === "absolute" || u === "fixed")) {
				var p = this.element.style;
				((f = { position: p.position, width: p.width, height: p.height, transform: p.transform }),
					(l = m),
					(c = d));
			}
		}
	},
});
/** @line 135 */
({
	method() {
		if (((a = null), !this.element.getAnimations().length)) {
			var { position: e, width: t, height: n } = getComputedStyle(this.element);
			if ("absolute" !== e && "fixed" !== e) {
				var r = this.element.style;
				((a = { position: r.position, width: r.width, height: r.height, transform: r.transform }),
					(s = t),
					(u = n));
			}
		}
	},
});
/** @line 163 */
({
	method() {
		if (original_styles === null) return;
		var style =
			/** @type {HTMLElement | SVGElement} */
			this.element.style;
		style.position = "absolute";
		style.width = frozen_width;
		style.height = frozen_height;
	},
});
/** @line 163 */
({
	method() {
		if (f !== null) {
			var u = this.element.style;
			((u.position = "absolute"), (u.width = l), (u.height = c));
		}
	},
});
/** @line 163 */
({
	method() {
		if (null !== a) {
			var e = this.element.style;
			((e.position = "absolute"), (e.width = s), (e.height = u));
		}
	},
});
/** @line 172 */
({
	method() {
		if (original_styles === null) return;
		var to2 = this.element.getBoundingClientRect();
		if (from.left !== to2.left || from.top !== to2.top) {
			var style =
				/** @type {HTMLElement | SVGElement} */
				this.element.style;
			var translate = `translate(${from.left - to2.left}px, ${from.top - to2.top}px)`;
			style.transform = style.transform ? `${style.transform} ${translate}` : translate;
		}
	},
});
/** @line 172 */
({
	method() {
		if (f !== null) {
			var u = this.element.getBoundingClientRect();
			if (i.left !== u.left || i.top !== u.top) {
				var m = this.element.style,
					d = `translate(${i.left - u.left}px, ${i.top - u.top}px)`;
				m.transform = m.transform ? `${m.transform} ${d}` : d;
			}
		}
	},
});
/** @line 172 */
({
	method() {
		if (null !== a) {
			var e = this.element.getBoundingClientRect();
			if (r.left !== e.left || r.top !== e.top) {
				var t = this.element.style,
					n = `translate(${r.left - e.left}px, ${r.top - e.top}px)`;
				t.transform = t.transform ? `${t.transform} ${n}` : n;
			}
		}
	},
});
/** @line 183 */
({
	method() {
		if (original_styles) {
			var style =
				/** @type {HTMLElement | SVGElement} */
				this.element.style;
			style.position = original_styles.position;
			style.width = original_styles.width;
			style.height = original_styles.height;
			style.transform = original_styles.transform;
		}
	},
});
/** @line 183 */
({
	method() {
		if (f) {
			var u = this.element.style;
			((u.position = f.position),
				(u.width = f.width),
				(u.height = f.height),
				(u.transform = f.transform));
		}
	},
});
/** @line 213 */
(function transition(flags2, element2, get_fn, get_params) {
	var is_intro = (flags2 & TRANSITION_IN) !== 0;
	var is_outro = (flags2 & TRANSITION_OUT) !== 0;
	var is_both = is_intro && is_outro;
	var is_global = (flags2 & TRANSITION_GLOBAL) !== 0;
	var intro_pending = is_intro && should_intro;
	var direction = is_both ? "both" : is_intro ? "in" : "out";
	var current_options;
	var inert = element2.inert;
	var overflow = element2.style.overflow;
	var intro;
	var outro;
	function get_options() {
		return without_reactive_context(() => {
			return (current_options ??= get_fn()(element2, get_params?.() ?? /** @type {P} */ {}, {
				direction,
			}));
		});
	}
	var transition2 = {
		is_global,
		in() {
			intro_pending = false;
			element2.inert = inert;
			if (!is_intro) {
				outro?.abort();
				outro?.reset?.();
				return;
			}
			if (!is_outro) {
				intro?.abort();
			}
			intro = animate(
				element2,
				get_options(),
				outro,
				1,
				() => {
					dispatch_event2(element2, "introstart");
				},
				() => {
					dispatch_event2(element2, "introend");
					intro?.abort();
					intro = current_options = void 0;
					element2.style.overflow = overflow;
				},
			);
		},
		out(fn) {
			if (!is_outro) {
				fn?.();
				current_options = void 0;
				return;
			}
			element2.inert = true;
			outro = animate(
				element2,
				get_options(),
				intro,
				0,
				() => {
					dispatch_event2(element2, "outrostart");
				},
				() => {
					dispatch_event2(element2, "outroend");
					fn?.();
				},
			);
		},
		stop: () => {
			intro?.abort();
			outro?.abort();
		},
	};
	var e =
		/** @type {Effect & { nodes: EffectNodes }} */
		active_effect;
	(e.nodes.t ??= []).push(transition2);
	if (intro_pending && !is_global) {
		var block2 =
			/** @type {Effect | null} */
			e.parent;
		while (block2 && (block2.f & EFFECT_TRANSPARENT) !== 0) {
			while ((block2 = block2.parent)) {
				if ((block2.f & BLOCK_EFFECT) !== 0) break;
			}
		}
		intro_pending = !block2 || (block2.f & REACTION_RAN) !== 0;
	}
	if (intro_pending) {
		effect(() => {
			if (intro_pending) untrack(() => transition2.in());
		});
	}
});
/** @line 213 */
(function wc(e, t, r, n) {
	var o = (e & 1) !== 0,
		i = (e & 2) !== 0,
		s = o && i,
		a = (e & 4) !== 0,
		f = o && uo,
		l = s ? "both" : o ? "in" : "out",
		c,
		u = t.inert,
		m = t.style.overflow,
		d,
		p;
	function y() {
		return lt(() => (c ??= r()(t, n?.() ?? {}, { direction: l })));
	}
	var v = {
			is_global: a,
			in() {
				if (((f = !1), (t.inert = u), !o)) {
					(p?.abort(), p?.reset?.());
					return;
				}
				(i || d?.abort(),
					(d = zi(
						t,
						y(),
						p,
						1,
						() => {
							Ui(t, "introstart");
						},
						() => {
							(Ui(t, "introend"), d?.abort(), (d = c = void 0), (t.style.overflow = m));
						},
					)));
			},
			out(b) {
				if (!i) {
					(b?.(), (c = void 0));
					return;
				}
				((t.inert = !0),
					(p = zi(
						t,
						y(),
						d,
						0,
						() => {
							Ui(t, "outrostart");
						},
						() => {
							(Ui(t, "outroend"), b?.());
						},
					)));
			},
			stop: () => {
				(d?.abort(), p?.abort());
			},
		},
		g = E;
	if (((g.nodes.t ??= []).push(v), f && !a)) {
		for (var w = g.parent; w && (w.f & 65536) !== 0;) for (; (w = w.parent) && (w.f & 16) === 0;);
		f = !w || (w.f & 32768) !== 0;
	}
	f &&
		de(() => {
			f && L(() => v.in());
		});
});
/** @line 255 */
({
	method() {
		intro_pending = false;
		element2.inert = inert;
		if (!is_intro) {
			outro?.abort();
			outro?.reset?.();
			return;
		}
		if (!is_outro) {
			intro?.abort();
		}
		intro = animate(
			element2,
			get_options(),
			outro,
			1,
			() => {
				dispatch_event2(element2, "introstart");
			},
			() => {
				dispatch_event2(element2, "introend");
				intro?.abort();
				intro = current_options = void 0;
				element2.style.overflow = overflow;
			},
		);
	},
});
/** @line 255 */
({
	method() {
		if (((f = !1), (t.inert = u), !o)) {
			(p?.abort(), p?.reset?.());
			return;
		}
		(i || d?.abort(),
			(d = zi(
				t,
				y(),
				p,
				1,
				() => {
					Ui(t, "introstart");
				},
				() => {
					(Ui(t, "introend"), d?.abort(), (d = c = void 0), (t.style.overflow = m));
				},
			)));
	},
});
/** @line 279 */
() => {
	dispatch_event2(element2, "introend");
	intro?.abort();
	intro = current_options = void 0;
	element2.style.overflow = overflow;
};
/** @line 290 */
({
	method(fn) {
		if (!is_outro) {
			fn?.();
			current_options = void 0;
			return;
		}
		element2.inert = true;
		outro = animate(
			element2,
			get_options(),
			intro,
			0,
			() => {
				dispatch_event2(element2, "outrostart");
			},
			() => {
				dispatch_event2(element2, "outroend");
				fn?.();
			},
		);
	},
});
/** @line 290 */
({
	method(b) {
		if (!i) {
			(b?.(), (c = void 0));
			return;
		}
		((t.inert = !0),
			(p = zi(
				t,
				y(),
				d,
				0,
				() => {
					Ui(t, "outrostart");
				},
				() => {
					(Ui(t, "outroend"), b?.());
				},
			)));
	},
});
/** @line 357 */
(function animate(element2, options, counterpart, t2, on_begin, on_finish) {
	var is_intro = t2 === 1;
	var aborted = false;
	if (is_function(options)) {
		var a;
		queue_micro_task(() => {
			if (aborted) return;
			var o = options({ direction: is_intro ? "in" : "out" });
			a = animate(element2, o, counterpart, t2, on_begin, on_finish);
		});
		return {
			abort: () => {
				aborted = true;
				a?.abort();
			},
			deactivate: () => a?.deactivate(),
			reset: () => a?.reset(),
			t: () => a?.t() ?? 1 - t2,
		};
	}
	counterpart?.deactivate();
	const { delay = 0, duration = 0, css, tick: tick2, easing = linear } = options ?? {};
	var animation2;
	var get_t = () => 1 - t2;
	function finish() {
		get_t = () => t2;
		tick2?.(t2, 1 - t2);
		on_finish();
	}
	function start() {
		on_begin();
		var t1 = counterpart?.t() ?? 1 - t2;
		counterpart?.abort();
		var delta = t2 - t1;
		var d = duration * Math.abs(delta);
		if (!d) {
			if (css && !is_intro) {
				var keyframe = css_to_keyframe(css(t2, 1 - t2));
				animation2 = element2.animate([keyframe], { duration: 0, fill: "forwards" });
			}
			finish();
			return;
		}
		var keyframes = [];
		var needs_overflow_hidden = false;
		if (css) {
			var n = Math.ceil(d / (1e3 / 60));
			for (var i = 0; i <= n; i += 1) {
				var t = t1 + delta * easing(i / n);
				var styles = css_to_keyframe(css(t, 1 - t));
				keyframes.push(styles);
				needs_overflow_hidden ||= styles.overflow === "hidden";
			}
		}
		if (needs_overflow_hidden) {
			element2.style.overflow = "hidden";
		}
		get_t = () => {
			var time =
				/** @type {number} */
				/** @type {globalThis.Animation} */
				animation2.currentTime;
			return t1 + delta * easing(time / d);
		};
		if (tick2) {
			loop(() => {
				if (animation2.playState !== "running") return false;
				var t3 = get_t();
				tick2(t3, 1 - t3);
				return true;
			});
		}
		animation2 = element2.animate(keyframes, { duration: d, fill: "forwards" });
		animation2.onfinish = finish;
	}
	if (!duration && !delay) {
		start();
	} else {
		queue_micro_task(() => {
			if (aborted) return;
			var keyframes = [];
			if (is_intro && counterpart === void 0) {
				if (tick2) {
					tick2(0, 1);
				}
				if (css) {
					var styles = css_to_keyframe(css(0, 1));
					keyframes.push(styles, styles);
				}
			}
			animation2 = element2.animate(keyframes, { duration: delay, fill: "forwards" });
			animation2.onfinish = () => {
				animation2.cancel();
				start();
			};
		});
	}
	return {
		abort: () => {
			aborted = true;
			if (animation2) {
				animation2.cancel();
				animation2.effect = null;
				animation2.onfinish = noop;
			}
		},
		deactivate: () => {
			on_finish = noop;
		},
		reset: () => {
			if (t2 === 0) {
				tick2?.(1, 0);
			}
		},
		t: () => get_t(),
	};
});
/** @line 357 */
(function zi(e, t, r, n, o, i) {
	var s = n === 1,
		a = !1;
	if (ar(t)) {
		var f;
		return (
			oe(() => {
				if (!a) {
					var w = t({ direction: s ? "in" : "out" });
					f = zi(e, w, r, n, o, i);
				}
			}),
			{
				abort: () => {
					((a = !0), f?.abort());
				},
				deactivate: () => f?.deactivate(),
				reset: () => f?.reset(),
				t: () => f?.t() ?? 1 - n,
			}
		);
	}
	r?.deactivate();
	let { delay: l = 0, duration: c = 0, css: u, tick: m, easing: d = _p } = t ?? {};
	var p,
		y = () => 1 - n;
	function v() {
		((y = () => n), m?.(n, 1 - n), i());
	}
	function g() {
		o();
		var w = r?.t() ?? 1 - n;
		r?.abort();
		var b = n - w,
			T = c * Math.abs(b);
		if (!T) {
			if (u && !s) {
				var N = ta(u(n, 1 - n));
				p = e.animate([N], { duration: 0, fill: "forwards" });
			}
			v();
			return;
		}
		var te = [],
			C = !1;
		if (u)
			for (var O = Math.ceil(T / 16.666666666666668), z = 0; z <= O; z += 1) {
				var V = w + b * d(z / O),
					P = ta(u(V, 1 - V));
				(te.push(P), (C ||= P.overflow === "hidden"));
			}
		(C && (e.style.overflow = "hidden"),
			(y = () => {
				var ge = p.currentTime;
				return w + b * d(ge / T);
			}),
			m &&
				mc(() => {
					if (p.playState !== "running") return !1;
					var ge = y();
					return (m(ge, 1 - ge), !0);
				}),
			(p = e.animate(te, { duration: T, fill: "forwards" })),
			(p.onfinish = v));
	}
	return (
		!c && !l
			? g()
			: oe(() => {
					if (!a) {
						var w = [];
						if (s && r === void 0 && (m && m(0, 1), u)) {
							var b = ta(u(0, 1));
							w.push(b, b);
						}
						((p = e.animate(w, { duration: l, fill: "forwards" })),
							(p.onfinish = () => {
								(p.cancel(), g());
							}));
					}
				}),
		{
			abort: () => {
				((a = !0), p && (p.cancel(), (p.effect = null), (p.onfinish = qe)));
			},
			deactivate: () => {
				i = qe;
			},
			reset: () => {
				n === 0 && m?.(1, 0);
			},
			t: () => y(),
		}
	);
});
/** @line 368 */
() => {
	if (aborted) return;
	var o = options({ direction: is_intro ? "in" : "out" });
	a = animate(element2, o, counterpart, t2, on_begin, on_finish);
};
/** @line 368 */
() => {
	if (!a) {
		var w = t({ direction: s ? "in" : "out" });
		f = zi(e, w, r, n, o, i);
	}
};
/** @line 402 */
(function start() {
	on_begin();
	var t1 = counterpart?.t() ?? 1 - t2;
	counterpart?.abort();
	var delta = t2 - t1;
	var d = duration * Math.abs(delta);
	if (!d) {
		if (css && !is_intro) {
			var keyframe = css_to_keyframe(css(t2, 1 - t2));
			animation2 = element2.animate([keyframe], { duration: 0, fill: "forwards" });
		}
		finish();
		return;
	}
	var keyframes = [];
	var needs_overflow_hidden = false;
	if (css) {
		var n = Math.ceil(d / (1e3 / 60));
		for (var i = 0; i <= n; i += 1) {
			var t = t1 + delta * easing(i / n);
			var styles = css_to_keyframe(css(t, 1 - t));
			keyframes.push(styles);
			needs_overflow_hidden ||= styles.overflow === "hidden";
		}
	}
	if (needs_overflow_hidden) {
		element2.style.overflow = "hidden";
	}
	get_t = () => {
		var time =
			/** @type {number} */
			/** @type {globalThis.Animation} */
			animation2.currentTime;
		return t1 + delta * easing(time / d);
	};
	if (tick2) {
		loop(() => {
			if (animation2.playState !== "running") return false;
			var t3 = get_t();
			tick2(t3, 1 - t3);
			return true;
		});
	}
	animation2 = element2.animate(keyframes, { duration: d, fill: "forwards" });
	animation2.onfinish = finish;
});
/** @line 402 */
(function g() {
	o();
	var w = r?.t() ?? 1 - n;
	r?.abort();
	var b = n - w,
		T = c * Math.abs(b);
	if (!T) {
		if (u && !s) {
			var N = ta(u(n, 1 - n));
			p = e.animate([N], { duration: 0, fill: "forwards" });
		}
		v();
		return;
	}
	var te = [],
		C = !1;
	if (u)
		for (var O = Math.ceil(T / 16.666666666666668), z = 0; z <= O; z += 1) {
			var V = w + b * d(z / O),
				P = ta(u(V, 1 - V));
			(te.push(P), (C ||= P.overflow === "hidden"));
		}
	(C && (e.style.overflow = "hidden"),
		(y = () => {
			var ge = p.currentTime;
			return w + b * d(ge / T);
		}),
		m &&
			mc(() => {
				if (p.playState !== "running") return !1;
				var ge = y();
				return (m(ge, 1 - ge), !0);
			}),
		(p = e.animate(te, { duration: T, fill: "forwards" })),
		(p.onfinish = v));
});
/** @line 458 */
() => {
	if (p.playState !== "running") return !1;
	var ge = y();
	return (m(ge, 1 - ge), !0);
};
/** @line 458 */
() => {
	if ("running" !== a.playState) return !1;
	var e = p();
	return (v(e, 1 - e), !0);
};
/** @line 479 */
() => {
	if (aborted) return;
	var keyframes = [];
	if (is_intro && counterpart === void 0) {
		if (tick2) {
			tick2(0, 1);
		}
		if (css) {
			var styles = css_to_keyframe(css(0, 1));
			keyframes.push(styles, styles);
		}
	}
	animation2 = element2.animate(keyframes, { duration: delay, fill: "forwards" });
	animation2.onfinish = () => {
		animation2.cancel();
		start();
	};
};
/** @line 479 */
() => {
	if (!a) {
		var w = [];
		if (s && r === void 0 && (m && m(0, 1), u)) {
			var b = ta(u(0, 1));
			w.push(b, b);
		}
		((p = e.animate(w, { duration: l, fill: "forwards" })),
			(p.onfinish = () => {
				(p.cancel(), g());
			}));
	}
};
/** @line 479 */
() => {
	if (!u) {
		var t = [];
		if (s && void 0 === n && (v && v(0, 1), d)) {
			var r = ol(d(0, 1));
			t.push(r, r);
		}
		(a = e.animate(t, { duration: f, fill: "forwards" })).onfinish = () => {
			(a.cancel(), g());
		};
	}
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/hydration.js
 * @license MIT
 */
/** @line 80 */
(function next(count = 1) {
	if (hydrating) {
		var i = count;
		var node = hydrate_node;
		while (i--) {
			node = /** @type {TemplateNode} */ get_next_sibling(node);
		}
		hydrate_node = node;
	}
});
/** @line 80 */
(function Cn(e = 1) {
	if ($) {
		for (var t = e, r = D; t--;) r = ee(r);
		D = r;
	}
});
/** @line 97 */
(function skip_nodes(remove = true) {
	var depth2 = 0;
	var node = hydrate_node;
	while (true) {
		if (node_type(node) === COMMENT_NODE) {
			var data = get_node_value(node) ?? "";
			if (data === HYDRATION_END) {
				if (depth2 === 0) return node;
				depth2 -= 1;
			} else if (
				data === HYDRATION_START ||
				data === HYDRATION_START_ELSE || // "[?" followed by the serialized error, for failed boundaries
				data.startsWith(HYDRATION_START_FAILED) || // "[1", "[2", etc. for if blocks
				(data[0] === "[" && !isNaN(Number(data.slice(1))))
			) {
				depth2 += 1;
			}
		}
		var next2 =
			/** @type {TemplateNode} */
			get_next_sibling(node);
		if (remove) remove_node(node);
		node = next2;
	}
});
/** @line 97 */
(function Et(e = !0) {
	for (var t = 0, r = D; ;) {
		if (ve(r) === Ee) {
			var n = Ae(r) ?? "";
			if (n === "]") {
				if (t === 0) return r;
				t -= 1;
			} else
				(n === "[" ||
					n === "[!" ||
					n.startsWith("[?") ||
					(n[0] === "[" && !isNaN(Number(n.slice(1))))) &&
					(t += 1);
		}
		var o = ee(r);
		(e && ot(r), (r = o));
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/legacy/event-modifiers.js
 * @license MIT
 */
/** @line 27 */
(function self(fn) {
	return function (...args) {
		var event2 =
			/** @type {Event} */
			args[0];
		if (event2.target === this) {
			fn?.apply(this, args);
		}
	};
});
/** @line 27 */
(function ma(e) {
	return function (...t) {
		var r = t[0];
		r.target === this && e?.apply(this, t);
	};
});
/** @line 59 */
(function once(fn) {
	var ran = false;
	return function (...args) {
		if (ran) return;
		ran = true;
		return fn?.apply(this, args);
	};
});
/** @line 59 */
(function ga(e) {
	var t = !1;
	return function (...r) {
		if (!t) return ((t = !0), e?.apply(this, r));
	};
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/legacy/lifecycle.js
 * @license MIT
 */
/** @line 12 */
(function init(immutable = false) {
	const context =
		/** @type {ComponentContextLegacy} */
		component_context;
	const callbacks = context.l.u;
	if (!callbacks) return;
	let props = () => deep_read_state(context.s);
	if (immutable) {
		let version = 0;
		let prev =
			/** @type {Record<string, any>} */
			{};
		const d = derived(() => {
			let changed = false;
			const props2 = context.s;
			for (const key2 in props2) {
				if (props2[key2] !== prev[key2]) {
					prev[key2] = props2[key2];
					changed = true;
				}
			}
			if (changed) version++;
			return version;
		});
		props = () => get(d);
	}
	if (callbacks.b.length) {
		user_pre_effect(() => {
			observe_all(context, props);
			run_all(callbacks.b);
		});
	}
	user_effect(() => {
		const fns = untrack(() => callbacks.m.map(run));
		return () => {
			for (const fn of fns) {
				if (typeof fn === "function") {
					fn();
				}
			}
		};
	});
	if (callbacks.a.length) {
		user_effect(() => {
			observe_all(context, props);
			run_all(callbacks.a);
		});
	}
});
/** @line 12 */
(function m_(e = !1) {
	let t = M,
		r = t.l.u;
	if (!r) return;
	let n = () => Sn(t.s);
	if (e) {
		let o = 0,
			i = {},
			s = Jt(() => {
				let a = !1,
					f = t.s;
				for (let l in f) f[l] !== i[l] && ((i[l] = f[l]), (a = !0));
				return (a && o++, o);
			});
		n = () => R(s);
	}
	(r.b.length &&
		En(() => {
			(v_(t, n), Qr(r.b));
		}),
		bn(() => {
			let o = L(() => r.m.map(Ca));
			return () => {
				for (let i of o) typeof i == "function" && i();
			};
		}),
		r.a.length &&
			bn(() => {
				(v_(t, n), Qr(r.a));
			}));
});
/** @line 12 */
(function aj(e = !1) {
	let t = eP,
		n = t.l.u;
	if (!n) return;
	let r = () => ly(t.s);
	if (e) {
		let e = 0,
			n = {},
			l = te(() => {
				let r = !1,
					l = t.s;
				for (let e in l) l[e] !== n[e] && ((n[e] = l[e]), (r = !0));
				return (r && e++, e);
			});
		r = () => lh(l);
	}
	(n.b.length &&
		n7(() => {
			(aP(t, r), j(n.b));
		}),
		n9(() => {
			let e = lm(() => n.m.map(C));
			return () => {
				for (let t of e) "function" == typeof t && t();
			};
		}),
		n.a.length &&
			n9(() => {
				(aP(t, r), j(n.a));
			}));
});
/** @line 25 */
() => {
	let changed = false;
	const props2 = context.s;
	for (const key2 in props2) {
		if (props2[key2] !== prev[key2]) {
			prev[key2] = props2[key2];
			changed = true;
		}
	}
	if (changed) version++;
	return version;
};
/** @line 25 */
() => {
	let a = !1,
		f = t.s;
	for (let l in f) f[l] !== i[l] && ((i[l] = f[l]), (a = !0));
	return (a && o++, o);
};
/** @line 50 */
() => {
	const fns = untrack(() => callbacks.m.map(run));
	return () => {
		for (const fn of fns) {
			if (typeof fn === "function") {
				fn();
			}
		}
	};
};
/** @line 50 */
() => {
	let o = L(() => r.m.map(Ca));
	return () => {
		for (let i of o) typeof i == "function" && i();
	};
};
/** @line 50 */
() => {
	let e = lm(() => n.m.map(C));
	return () => {
		for (let t of e) "function" == typeof t && t();
	};
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/legacy/misc.js
 * @license MIT
 */
/** @line 10 */
(function reactive_import(fn) {
	var s = source(0);
	return function () {
		if (arguments.length === 1) {
			set(s, get(s) + 1);
			return arguments[0];
		} else {
			get(s);
			return fn();
		}
	};
});
/** @line 10 */
(function h_(e) {
	var t = ye(0);
	return function () {
		return arguments.length === 1 ? (dt(t, R(t) + 1), arguments[0]) : (R(t), e());
	};
});
/** @line 10 */
(function aL(e) {
	var t = t4(0);
	return function () {
		return 1 == arguments.length ? (t9(t, lh(t) + 1), arguments[0]) : (lh(t), e());
	};
});
/** @line 13 */
(function () {
	if (arguments.length === 1) {
		set(s, get(s) + 1);
		return arguments[0];
	} else {
		get(s);
		return fn();
	}
});
/** @line 13 */
(function () {
	return arguments.length === 1 ? (dt(t, R(t) + 1), arguments[0]) : (R(t), e());
});
/** @line 13 */
(function () {
	return 1 == arguments.length ? (t9(t, lh(t) + 1), arguments[0]) : (lh(t), e());
});
/** @line 30 */
(function bubble_event($$props, event2) {
	var events =
		/** @type {Record<string, Function[] | Function>} */
		$$props.$$events?.[event2.type];
	var callbacks = is_array(events) ? events.slice() : events == null ? [] : [events];
	for (var fn of callbacks) {
		fn.call(this, event2);
	}
});
/** @line 30 */
(function g_(e, t) {
	var r = e.$$events?.[t.type],
		n = He(r) ? r.slice() : r == null ? [] : [r];
	for (var o of n) o.call(this, t);
});
/** @line 30 */
(function aN(e, t) {
	var n = e.$$events?.[t.type];
	for (var r of _(n) ? n.slice() : null == n ? [] : [n]) r.call(this, t);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/operations.js
 * @license MIT
 */
/** @line 277 */
(function clear_text_content(node) {
	if (current_renderer) {
		var child2 = current_renderer.getFirstChild(node);
		while (child2 !== null) {
			var next2 = current_renderer.getNextSibling(child2);
			current_renderer.remove(child2);
			child2 = next2;
		}
		return;
	}
	node.textContent = "";
});
/** @line 277 */
(function _n(e) {
	if (y) {
		for (var t = y.getFirstChild(e); t !== null;) {
			var r = y.getNextSibling(t);
			(y.remove(t), (t = r));
		}
		return;
	}
	e.textContent = "";
});
/** @line 316 */
(function create_element(tag2, namespace, is2) {
	if (current_renderer) {
		return current_renderer.createElement(tag2);
	}
	if (namespace == null || namespace === NAMESPACE_HTML) {
		return (
			/** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
			is2 ? document.createElement(tag2, { is: is2 }) : document.createElement(tag2)
		);
	}
	return (
		/** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
		is2
			? document.createElementNS(namespace, tag2, { is: is2 })
			: document.createElementNS(namespace, tag2)
	);
});
/** @line 316 */
(function Qe(e, t, r) {
	return y
		? y.createElement(e)
		: t == null || t === Pr
			? r
				? document.createElement(e, { is: r })
				: document.createElement(e)
			: r
				? document.createElementNS(t, e, { is: r })
				: document.createElementNS(t, e);
});
/** @line 400 */
(function node_type(node) {
	if (node == null) return void 0;
	if (current_renderer) {
		const type = current_renderer.getNodeType(node);
		return CUSTOM_RENDERER_NODE_TYPE_MAP[type];
	}
	return node.nodeType;
});
/** @line 460 */
(function insert_before(ref_node, new_node) {
	if (current_renderer) {
		var parent = current_renderer.getParent(ref_node);
		current_renderer.insert(parent, new_node, ref_node);
		return;
	}
	ref_node.before(new_node);
});
/** @line 150 */
(function child(node, is_text) {
	if (!hydrating) {
		return /* @__PURE__ */ get_first_child(node);
	}
	var child2 = /* @__PURE__ */ get_first_child(hydrate_node);
	if (child2 === null) {
		child2 = /** @type {TemplateNode} */ append_child(hydrate_node, create_hydration_text());
	} else if (is_text && node_type(child2) !== TEXT_NODE) {
		var text2 = create_hydration_text();
		insert_before(child2, text2);
		set_hydrate_node(text2);
		return text2;
	}
	if (is_text) {
		merge_text_nodes(
			/** @type {Text} */
			child2,
		);
	}
	set_hydrate_node(child2);
	return child2;
});
/** @line 150 */
(function Os(e, t) {
	if (!x) return j(e);
	var r = j(k);
	if (r === null) r = W(k, hn());
	else if (t && Z(r) !== cr) {
		var n = hn();
		return (Ee(r, n), I(n), n);
	}
	return (t && to(r), I(r), r);
});
/** @line 181 */
(function first_child(node, is_text = false) {
	if (!hydrating) {
		var first = /* @__PURE__ */ get_first_child(node);
		if (is_comment(first) && get_node_value(first) === "")
			return /* @__PURE__ */ get_next_sibling(first);
		return first;
	}
	if (is_text) {
		if (node_type(hydrate_node) !== TEXT_NODE) {
			var text2 = create_hydration_text();
			if (hydrate_node) insert_before(hydrate_node, text2);
			set_hydrate_node(text2);
			return text2;
		}
		merge_text_nodes(
			/** @type {Text} */
			hydrate_node,
		);
	}
	return hydrate_node;
});
/** @line 181 */
(function pl(e, t = !1) {
	if (!x) {
		var r = j(e);
		return _d(r) && $e(r) === "" ? X(r) : r;
	}
	if (t) {
		if (Z(k) !== cr) {
			var n = hn();
			return (k && Ee(k, n), I(n), n);
		}
		to(k);
	}
	return k;
});
/** @line 235 */
(function sibling(node, count = 1, is_text = false) {
	let next_sibling = hydrating ? hydrate_node : node;
	var last_sibling;
	while (count--) {
		last_sibling = next_sibling;
		next_sibling = /** @type {TemplateNode} */ /* @__PURE__ */ get_next_sibling(next_sibling);
	}
	if (!hydrating) {
		return next_sibling;
	}
	if (is_text) {
		if (node_type(next_sibling) !== TEXT_NODE) {
			var text2 = create_hydration_text();
			if (next_sibling === null) {
				if (last_sibling) insert_after(last_sibling, text2);
			} else {
				insert_before(next_sibling, text2);
			}
			set_hydrate_node(text2);
			return text2;
		}
		merge_text_nodes(
			/** @type {Text} */
			next_sibling,
		);
	}
	set_hydrate_node(next_sibling);
	return next_sibling;
});
/** @line 235 */
(function ml(e, t = 1, r = !1) {
	let n = x ? k : e;
	for (var o; t--;) ((o = n), (n = X(n)));
	if (!x) return n;
	if (r) {
		if (Z(n) !== cr) {
			var i = hn();
			return (n === null ? o && dd(o, i) : Ee(n, i), I(i), i);
		}
		to(n);
	}
	return (I(n), n);
});
/** @line 316 */
(function nT(e, t, n) {
	return eV
		? eV.createElement(e)
		: null == t || t === f
			? n
				? document.createElement(e, { is: n })
				: document.createElement(e)
			: n
				? document.createElementNS(t, e, { is: n })
				: document.createElementNS(t, e);
});
/** @line 352 */
(function set_attribute(element2, key2, value = "") {
	if (current_renderer) {
		current_renderer.setAttribute(element2, key2, value);
		return;
	}
	if (key2.startsWith("xlink:")) {
		element2.setAttributeNS("http://www.w3.org/1999/xlink", key2, value);
		return;
	}
	return element2.setAttribute(key2, value);
});
/** @line 352 */
(function nO(e, t, n = "") {
	return eV
		? void eV.setAttribute(e, t, n)
		: t.startsWith("xlink:")
			? void e.setAttributeNS("http://www.w3.org/1999/xlink", t, n)
			: e.setAttribute(t, n);
});
/** @line 369 */
(function merge_text_nodes(text2) {
	if (current_renderer) return;
	if (
		/** @type {string} */
		text2.nodeValue.length < 65536
	) {
		return;
	}
	let next2 = text2.nextSibling;
	while (next2 !== null && node_type(next2) === TEXT_NODE) {
		next2.remove();
		text2.nodeValue += /** @type {string} */ next2.nodeValue;
		next2 = text2.nextSibling;
	}
});
/** @line 369 */
(function to(e) {
	if (h || e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && Z(t) === cr;)
		(t.remove(), (e.nodeValue += t.nodeValue), (t = e.nextSibling));
});
/** @line 474 */
(function insert_after(ref_node, new_node) {
	if (current_renderer) {
		var parent = current_renderer.getParent(ref_node);
		var next2 = current_renderer.getNextSibling(ref_node);
		current_renderer.insert(parent, new_node, next2);
		return;
	}
	ref_node.after(new_node);
});
/** @line 512 */
(function replace_with(old_node, new_node) {
	if (current_renderer) {
		var parent = current_renderer.getParent(old_node);
		current_renderer.insert(parent, new_node, old_node);
		current_renderer.remove(old_node);
		return;
	}
	old_node.replaceWith(new_node);
});
/** @line 605 */
(function set_element_default_value(element2, value) {
	if (current_renderer) {
		set_renderer_property(current_renderer, element2, "defaultValue", value);
		return;
	}
	const existing_value = element2.value;
	element2.defaultValue = value;
	element2.value = existing_value;
});
/** @line 605 */
(function _i(e, t) {
	if (h) {
		xn(h, e, "defaultValue", t);
		return;
	}
	let r = e.value;
	((e.defaultValue = t), (e.value = r));
});
/** @line 605 */
(function nB(e, t) {
	if (eV) return void nD(eV, e, "defaultValue", t);
	let n = e.value;
	((e.defaultValue = t), (e.value = n));
});
/** @line 624 */
(function set_element_default_checked(element2, checked) {
	if (current_renderer) {
		set_renderer_property(current_renderer, element2, "defaultChecked", checked);
		return;
	}
	const existing_value = element2.checked;
	element2.defaultChecked = checked;
	element2.checked = existing_value;
});
/** @line 624 */
(function di(e, t) {
	if (h) {
		xn(h, e, "defaultChecked", t);
		return;
	}
	let r = e.checked;
	((e.defaultChecked = t), (e.checked = r));
});
/** @line 624 */
(function nH(e, t) {
	if (eV) return void nD(eV, e, "defaultChecked", t);
	let n = e.checked;
	((e.defaultChecked = t), (e.checked = n));
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/task.js
 * @license MIT
 */
/** @line 16 */
(function queue_micro_task(fn) {
	if (micro_tasks.length === 0 && !is_flushing_sync) {
		var tasks = micro_tasks;
		queueMicrotask(() => {
			if (tasks === micro_tasks) run_micro_tasks();
		});
	}
	micro_tasks.push(fn);
});
/** @line 16 */
(function te(e) {
	if ($t.length === 0 && !Tt) {
		var t = $t;
		queueMicrotask(() => {
			t === $t && mi();
		});
	}
	$t.push(e);
});
/** @line 16 */
(function R(e) {
	if (0 === F.length && !ew) {
		var t = F;
		queueMicrotask(() => {
			t === F && N();
		});
	}
	F.push(e);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/dom/template.js
 * @license MIT
 */
/** @line 49 */
(function assign_nodes(start, end) {
	var effect2 =
		/** @type {Effect} */
		active_effect;
	if (effect2.nodes === null) {
		effect2.nodes = { start, end, a: null, t: null };
	}
});
/** @line 379 */
(function append(anchor, dom) {
	if (hydrating) {
		var effect2 =
			/** @type {Effect & { nodes: EffectNodes }} */
			active_effect;
		if ((effect2.f & REACTION_RAN) === 0 || effect2.nodes.end === null) {
			effect2.nodes.end = hydrate_node;
		}
		hydrate_next();
		return;
	}
	if (anchor === null) {
		return;
	}
	insert_before(
		anchor,
		/** @type {Node} */
		dom,
	);
});
/** @line 379 */
(function Ar(e, t) {
	if ($) {
		var r = v;
		(((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = D), pe());
		return;
	}
	e !== null && Me(e, t);
});
/** @line 62 */
(function from_html(content, flags2) {
	var is_fragment = (flags2 & TEMPLATE_FRAGMENT) !== 0;
	var node;
	var has_start = !content.startsWith("<!>");
	return () => {
		if (hydrating) {
			assign_nodes(hydrate_node, null);
			return hydrate_node;
		}
		if (node === void 0) {
			node = create_fragment_from_html(has_start ? content : "<!>" + content);
			if (!is_fragment) node = /** @type {TemplateNode} */ get_first_child(node);
		}
		var clone2 =
			/** @type {TemplateNode} */
			import_node2(node, true);
		if (is_fragment) {
			var start =
				/** @type {TemplateNode} */
				get_first_child(clone2);
			var end =
				/** @type {TemplateNode} */
				get_last_child(clone2);
			assign_nodes(start, end);
		} else {
			assign_nodes(clone2, clone2);
		}
		return clone2;
	};
});
/** @line 62 */
(function au(e, t) {
	var r = (t & 1) !== 0,
		n,
		o = !e.startsWith("<!>");
	return () => {
		if (x) return (le(k, null), k);
		n === void 0 && ((n = Di(o ? e : "<!>" + e)), r || (n = j(n)));
		var i = pi(n, !0);
		if (r) {
			var s = j(i),
				a = ot(i);
			le(s, a);
		} else le(i, i);
		return i;
	};
});
/** @line 73 */
() => {
	if (hydrating) {
		assign_nodes(hydrate_node, null);
		return hydrate_node;
	}
	if (node === void 0) {
		node = create_fragment_from_html(has_start ? content : "<!>" + content);
		if (!is_fragment) node = /** @type {TemplateNode} */ get_first_child(node);
	}
	var clone2 =
		/** @type {TemplateNode} */
		import_node2(node, true);
	if (is_fragment) {
		var start =
			/** @type {TemplateNode} */
			get_first_child(clone2);
		var end =
			/** @type {TemplateNode} */
			get_last_child(clone2);
		assign_nodes(start, end);
	} else {
		assign_nodes(clone2, clone2);
	}
	return clone2;
};
/** @line 73 */
() => {
	if (x) return (le(k, null), k);
	n === void 0 && ((n = Di(o ? e : "<!>" + e)), r || (n = j(n)));
	var i = pi(n, !0);
	if (r) {
		var s = j(i),
			a = ot(i);
		le(s, a);
	} else le(i, i);
	return i;
};
/** @line 73 */
() => {
	if (et) return (lJ(e, null), e);
	void 0 === r && ((r = lH(i ? t : "<!>" + t)), l || (r = ny(r)));
	var n = nY(r, !0);
	return (l ? lJ(ny(n), nL(n)) : lJ(n, n), n);
};
/** @line 108 */
(function from_namespace(content, flags2, ns = "svg") {
	var has_start = !content.startsWith("<!>");
	var is_fragment = (flags2 & TEMPLATE_FRAGMENT) !== 0;
	var wrapped = `<${ns}>${has_start ? content : "<!>" + content}</${ns}>`;
	var node;
	return () => {
		if (hydrating) {
			assign_nodes(hydrate_node, null);
			return hydrate_node;
		}
		if (!node) {
			var fragment =
				/** @type {DocumentFragment} */
				create_fragment_from_html(wrapped);
			var root =
				/** @type {Element} */
				get_first_child(fragment);
			if (is_fragment) {
				node = create_fragment();
				while (get_first_child(root)) {
					append_child(
						node,
						/** @type {TemplateNode} */
						get_first_child(root),
					);
				}
			} else {
				node = /** @type {Element} */ get_first_child(root);
			}
		}
		var clone2 =
			/** @type {TemplateNode} */
			import_node2(node, true);
		if (is_fragment) {
			var start =
				/** @type {TemplateNode} */
				get_first_child(clone2);
			var end =
				/** @type {TemplateNode} */
				get_last_child(clone2);
			assign_nodes(start, end);
		} else {
			assign_nodes(clone2, clone2);
		}
		return clone2;
	};
});
/** @line 108 */
(function fu(e, t, r = "svg") {
	var n = !e.startsWith("<!>"),
		o = (t & 1) !== 0,
		i = `<${r}>${n ? e : "<!>" + e}</${r}>`,
		s;
	return () => {
		if (x) return (le(k, null), k);
		if (!s) {
			var a = Di(i),
				f = j(a);
			if (o) for (s = mt(); j(f);) W(s, j(f));
			else s = j(f);
		}
		var l = pi(s, !0);
		if (o) {
			var c = j(l),
				u = ot(l);
			le(c, u);
		} else le(l, l);
		return l;
	};
});
/** @line 121 */
() => {
	if (hydrating) {
		assign_nodes(hydrate_node, null);
		return hydrate_node;
	}
	if (!node) {
		var fragment =
			/** @type {DocumentFragment} */
			create_fragment_from_html(wrapped);
		var root =
			/** @type {Element} */
			get_first_child(fragment);
		if (is_fragment) {
			node = create_fragment();
			while (get_first_child(root)) {
				append_child(
					node,
					/** @type {TemplateNode} */
					get_first_child(root),
				);
			}
		} else {
			node = /** @type {Element} */ get_first_child(root);
		}
	}
	var clone2 =
		/** @type {TemplateNode} */
		import_node2(node, true);
	if (is_fragment) {
		var start =
			/** @type {TemplateNode} */
			get_first_child(clone2);
		var end =
			/** @type {TemplateNode} */
			get_last_child(clone2);
		assign_nodes(start, end);
	} else {
		assign_nodes(clone2, clone2);
	}
	return clone2;
};
/** @line 121 */
() => {
	if (x) return (le(k, null), k);
	if (!s) {
		var a = Di(i),
			f = j(a);
		if (o) for (s = mt(); j(f);) W(s, j(f));
		else s = j(f);
	}
	var l = pi(s, !0);
	if (o) {
		var c = j(l),
			u = ot(l);
		le(c, u);
	} else le(l, l);
	return l;
};
/** @line 121 */
() => {
	if (et) return (lJ(e, null), e);
	if (!l) {
		var t = ny(lH(a));
		if (o) for (l = nM(); ny(t);) nq(l, ny(t));
		else l = ny(t);
	}
	var n = nY(l, !0);
	return (o ? lJ(ny(n), nL(n)) : lJ(n, n), n);
};
/** @line 178 */
(function fragment_from_tree(structure, ns) {
	var fragment = create_fragment();
	for (var item of structure) {
		if (typeof item === "string") {
			append_child(fragment, create_text(item));
			continue;
		}
		if (item === void 0 || item[0][0] === "/") {
			append_child(fragment, create_comment(item ? item[0].slice(3) : ""));
			continue;
		}
		const [name, attributes, ...children] = item;
		const namespace = name === "svg" ? NAMESPACE_SVG : name === "math" ? NAMESPACE_MATHML : ns;
		var element2 = create_element(name, namespace, attributes?.is);
		for (var key2 in attributes) {
			set_attribute(element2, key2, attributes[key2]);
		}
		if (children.length > 0) {
			var target =
				node_name(element2) === TEMPLATE_TAG
					? // this is safe for custom renderers because the name will never be `template` due to how `node_name` works
						/** @type {HTMLTemplateElement} */
						element2.content
					: element2;
			append_child(
				target,
				fragment_from_tree(children, node_name(element2) === "foreignObject" ? void 0 : namespace),
			);
		}
		append_child(fragment, element2);
	}
	return fragment;
});
/** @line 178 */
(function cu(e, t) {
	var r = mt();
	for (var n of e) {
		if (typeof n == "string") {
			W(r, Cs(n));
			continue;
		}
		if (n === void 0 || n[0][0] === "/") {
			W(r, jr(n ? n[0].slice(3) : ""));
			continue;
		}
		let [a, f, ...l] = n,
			c = a === "svg" ? Pt : a === "math" ? Rn : t;
		var o = Le(a, c, f?.is);
		for (var i in f) yt(o, i, f[i]);
		if (l.length > 0) {
			var s = nt(o) === Fd ? o.content : o;
			W(s, cu(l, nt(o) === "foreignObject" ? void 0 : c));
		}
		W(r, o);
	}
	return r;
});
/** @line 228 */
(function from_tree(structure, flags2) {
	var is_fragment = (flags2 & TEMPLATE_FRAGMENT) !== 0;
	const ns =
		(flags2 & TEMPLATE_USE_SVG) !== 0
			? NAMESPACE_SVG
			: (flags2 & TEMPLATE_USE_MATHML) !== 0
				? NAMESPACE_MATHML
				: void 0;
	var node;
	function create() {
		var fragment = fragment_from_tree(structure, ns);
		return is_fragment
			? fragment
			: /** @type {TemplateNode} */
				get_first_child(fragment);
	}
	return () => {
		if (hydrating) {
			assign_nodes(hydrate_node, null);
			return hydrate_node;
		}
		var clone2;
		if (current_renderer !== null) {
			clone2 = /** @type {TemplateNode} */ create();
		} else {
			node ??= create();
			clone2 = /** @type {TemplateNode} */ import_node2(node, true);
		}
		if (is_fragment) {
			var start =
				/** @type {TemplateNode} */
				get_first_child(clone2);
			var end =
				/** @type {TemplateNode} */
				get_last_child(clone2);
			assign_nodes(start, end);
		} else {
			assign_nodes(clone2, clone2);
		}
		return clone2;
	};
});
/** @line 228 */
(function _u(e, t) {
	var r = (t & 1) !== 0;
	let n = (t & 4) !== 0 ? Pt : (t & 8) !== 0 ? Rn : void 0;
	var o;
	function i() {
		var s = cu(e, n);
		return r ? s : j(s);
	}
	return () => {
		if (x) return (le(k, null), k);
		var s;
		if ((h !== null ? (s = i()) : ((o ??= i()), (s = pi(o, !0))), r)) {
			var a = j(s),
				f = ot(s);
			le(a, f);
		} else le(s, s);
		return s;
	};
});
/** @line 241 */
(function o() {
	var e = (function e(t, n) {
		var r = nM();
		for (var l of t) {
			if ("string" == typeof l) {
				nq(r, n_(l));
				continue;
			}
			if (void 0 === l || "/" === l[0][0]) {
				nq(r, nA(l ? l[0].slice(3) : ""));
				continue;
			}
			let [t, a, ...s] = l,
				u = "svg" === t ? c : "math" === t ? d : n;
			var i = nT(t, u, a?.is);
			for (var o in a) nO(i, o, a[o]);
			(s.length > 0 &&
				nq(nP(i) === lU ? i.content : i, e(s, "foreignObject" === nP(i) ? void 0 : u)),
				nq(r, i));
		}
		return r;
	})(t, i);
	return l ? e : ny(e);
});
/** @line 246 */
() => {
	if (hydrating) {
		assign_nodes(hydrate_node, null);
		return hydrate_node;
	}
	var clone2;
	if (current_renderer !== null) {
		clone2 = /** @type {TemplateNode} */ create();
	} else {
		node ??= create();
		clone2 = /** @type {TemplateNode} */ import_node2(node, true);
	}
	if (is_fragment) {
		var start =
			/** @type {TemplateNode} */
			get_first_child(clone2);
		var end =
			/** @type {TemplateNode} */
			get_last_child(clone2);
		assign_nodes(start, end);
	} else {
		assign_nodes(clone2, clone2);
	}
	return clone2;
};
/** @line 246 */
() => {
	if (x) return (le(k, null), k);
	var s;
	if ((h !== null ? (s = i()) : ((o ??= i()), (s = pi(o, !0))), r)) {
		var a = j(s),
			f = ot(s);
		le(a, f);
	} else le(s, s);
	return s;
};
/** @line 246 */
() => {
	if (et) return (lJ(e, null), e);
	if ((null !== eV ? (t = o()) : ((r ??= o()), (t = nY(r, !0))), l)) {
		var t;
		lJ(ny(t), nL(t));
	} else lJ(t, t);
	return t;
};
/** @line 292 */
(function run_scripts(node) {
	if (hydrating) return node;
	const is_fragment = node_type(node) === DOCUMENT_FRAGMENT_NODE;
	const scripts =
		node_name(node) === SCRIPT_TAG
			? [
					/** @type {HTMLScriptElement} */
					node,
				]
			: node.querySelectorAll("script");
	const effect2 =
		/** @type {Effect & { nodes: EffectNodes }} */
		active_effect;
	for (const script of scripts) {
		const clone2 = create_element("script");
		for (var attribute of script.attributes) {
			set_attribute(clone2, attribute.name, attribute.value);
		}
		set_text_content(clone2, script.textContent ?? "");
		if (is_fragment ? get_first_child(node) === script : node === script) {
			effect2.nodes.start = clone2;
		}
		if (is_fragment ? get_last_child(node) === script : node === script) {
			effect2.nodes.end = clone2;
		}
		replace_with(script, clone2);
	}
	return node;
});
/** @line 292 */
(function Pd(e) {
	if (x) return e;
	let t = Z(e) === Fr,
		r = nt(e) === Ld ? [e] : e.querySelectorAll("script"),
		n = E;
	for (let i of r) {
		let s = Le("script");
		for (var o of i.attributes) yt(s, o.name, o.value);
		(ui(s, i.textContent ?? ""),
			(t ? j(e) === i : e === i) && (n.nodes.start = s),
			(t ? ot(e) === i : e === i) && (n.nodes.end = s),
			gl(i, s));
	}
	return e;
});
/** @line 331 */
(function text(value = "") {
	if (!hydrating) {
		var t = create_text(value + "");
		assign_nodes(t, t);
		return t;
	}
	var node = hydrate_node;
	if (node_type(node) !== TEXT_NODE) {
		insert_before(node, (node = create_hydration_text()));
		set_hydrate_node(node);
	} else {
		merge_text_nodes(
			/** @type {Text} */
			node,
		);
	}
	assign_nodes(node, node);
	return node;
});
/** @line 331 */
(function pu(e = "") {
	if (!x) {
		var t = Cs(e + "");
		return (le(t, t), t);
	}
	var r = k;
	return (Z(r) !== cr ? (Ee(r, (r = hn())), I(r)) : to(r), le(r, r), r);
});
/** @line 355 */
(function comment() {
	if (hydrating) {
		assign_nodes(hydrate_node, null);
		return hydrate_node;
	}
	var frag = create_fragment();
	var start = create_comment("");
	var anchor = create_anchor();
	append_child(frag, start);
	append_child(frag, anchor);
	assign_nodes(start, anchor);
	return frag;
});
/** @line 355 */
(function Ii() {
	if (x) return (le(k, null), k);
	var e = mt(),
		t = jr(""),
		r = be();
	return (W(e, t), W(e, r), le(t, r), e);
});
/** @line 405 */
(function props_id() {
	let node_value;
	if (
		hydrating &&
		hydrate_node &&
		node_type(hydrate_node) === COMMENT_NODE &&
		(node_value = get_node_value(hydrate_node))?.startsWith(`$`)
	) {
		const id = node_value.substring(1);
		hydrate_next();
		return id;
	}
	(globalThis.__svelte ??= {}).uid ??= 1;
	return `c${globalThis.__svelte.uid++}`;
});
/** @line 405 */
(function vu() {
	let e;
	if (x && k && Z(k) === Oe && (e = $e(k))?.startsWith("$")) {
		let t = e.substring(1);
		return (se(), t);
	}
	return (((globalThis.__svelte ??= {}).uid ??= 1), `c${globalThis.__svelte.uid++}`);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/error-handling.js
 * @license MIT
 */
/** @line 15 */
(function handle_error(error) {
	var effect2 = active_effect;
	if (effect2 === null) {
		return error;
	}
	if (dev_fallback_default && error instanceof Error && !adjustments.has(error)) {
		adjustments.set(error, get_adjustments(error, effect2));
	}
	if ((effect2.f & REACTION_RAN) === 0 && (effect2.f & EFFECT) === 0) {
		if (dev_fallback_default && !effect2.parent && error instanceof Error) {
			apply_adjustments(error);
		}
		throw error;
	}
	invoke_error_boundary(error, effect2);
});
/** @line 15 */
(function Bi(e) {
	var t = v;
	if (t === null) return e;
	if (
		(f && e instanceof Error && !vo.has(e) && vo.set(e, na(e, t)),
		(t.f & 32768) === 0 && (t.f & 4) === 0)
	)
		throw (f && !t.parent && e instanceof Error && Vi(e), e);
	Te(e, t);
});
/** @line 46 */
(function invoke_error_boundary(error, effect2) {
	if (error === HYDRATION_ERROR) {
		throw error;
	}
	if (effect2 !== null && (effect2.f & DESTROYED) !== 0) {
		return;
	}
	while (effect2 !== null) {
		if ((effect2.f & BOUNDARY_EFFECT) !== 0 && (effect2.f & (DESTROYED | DESTROYING)) === 0) {
			if ((effect2.f & REACTION_RAN) === 0) {
				throw error;
			}
			try {
				effect2.b.error(error);
				return;
			} catch (e) {
				error = e;
			}
		}
		effect2 = effect2.parent;
	}
	if (dev_fallback_default && error instanceof Error) {
		apply_adjustments(error);
	}
	throw error;
});
/** @line 46 */
(function Te(e, t) {
	if (e === $e) throw e;
	if (!(t !== null && (t.f & 16384) !== 0)) {
		for (; t !== null;) {
			if ((t.f & 128) !== 0 && (t.f & 33570816) === 0) {
				if ((t.f & 32768) === 0) throw e;
				try {
					t.b.error(e);
					return;
				} catch (r) {
					e = r;
				}
			}
			t = t.parent;
		}
		throw (f && e instanceof Error && Vi(e), e);
	}
});
/** @line 86 */
(function get_adjustments(error, effect2) {
	const message_descriptor = get_descriptor(error, "message");
	if (message_descriptor && !message_descriptor.configurable) return;
	var indent = is_firefox ? "  " : "	";
	var component_stack = `
${indent}in ${effect2.fn?.name || "<unknown>"}`;
	var context = effect2.ctx;
	while (context !== null) {
		component_stack += `
${indent}in ${context.function?.[FILENAME].split("/").pop()}`;
		context = context.p;
	}
	return {
		message:
			error.message +
			`
${component_stack}
`,
		stack: error.stack
			?.split("\n")
			.filter((line) => !line.includes("svelte/src/internal"))
			.join("\n"),
	};
});
/** @line 86 */
(function na(e, t) {
	let r = be(e, "message");
	if (!(r && !r.configurable)) {
		for (
			var n = Hi ? "  " : "	",
				o = `
${n}in ${t.fn?.name || "<unknown>"}`,
				i = t.ctx;
			i !== null;
		)
			((o += `
${n}in ${i.function?.[ke].split("/").pop()}`),
				(i = i.p));
		return {
			message:
				e.message +
				`
${o}
`,
			stack: e.stack
				?.split(`
`)
				.filter((s) => !s.includes("svelte/src/internal")).join(`
`),
		};
	}
});
/** @line 114 */
(function apply_adjustments(error) {
	const adjusted = adjustments.get(error);
	if (adjusted) {
		define_property(error, "message", {
			value: adjusted.message,
		});
		define_property(error, "stack", {
			value: adjusted.stack,
		});
	}
});
/** @line 114 */
(function Vi(e) {
	let t = vo.get(e);
	t && (V(e, "message", { value: t.message }), V(e, "stack", { value: t.stack }));
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/errors.js
 * @license MIT
 */
/** @line 102 */
(function custom_renderer_unsupported_operation(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"custom_renderer_unsupported_operation"}
${`\`${values.operation}\` is not supported when rendering with a custom renderer`}
https://svelte.dev/e/${"custom_renderer_unsupported_operation"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"custom_renderer_unsupported_operation"}`);
	}
});
/** @line 102 */
(function Jo(e) {
	if (f) {
		let t = new Error(`custom_renderer_unsupported_operation
${`\`${e.operation}\` is not supported when rendering with a custom renderer`}
https://svelte.dev/e/custom_renderer_unsupported_operation`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
});
/** @line 117 */
(function derived_references_self(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"derived_references_self"}
${`A derived value cannot reference itself recursively`}
https://svelte.dev/e/${"derived_references_self"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"derived_references_self"}`);
	}
});
/** @line 162 */
(function effect_in_teardown(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"effect_in_teardown"}
${`\`${values.rune}\` cannot be used inside an effect cleanup function`}
https://svelte.dev/e/${"effect_in_teardown"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"effect_in_teardown"}`);
	}
});
/** @line 162 */
(function ei(e) {
	if (f) {
		let t = new Error(`effect_in_teardown
${`\`${e.rune}\` cannot be used inside an effect cleanup function`}
https://svelte.dev/e/effect_in_teardown`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/effect_in_teardown");
});
/** @line 177 */
(function effect_in_unowned_derived(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"effect_in_unowned_derived"}
${`Effect cannot be created inside a \`$derived\` value that was not itself created inside an effect`}
https://svelte.dev/e/${"effect_in_unowned_derived"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"effect_in_unowned_derived"}`);
	}
});
/** @line 192 */
(function effect_orphan(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"effect_orphan"}
${`\`${values.rune}\` can only be used inside an effect (e.g. during component initialisation)`}
https://svelte.dev/e/${"effect_orphan"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"effect_orphan"}`);
	}
});
/** @line 192 */
(function ri(e) {
	if (f) {
		let t = new Error(`effect_orphan
${`\`${e.rune}\` can only be used inside an effect (e.g. during component initialisation)`}
https://svelte.dev/e/effect_orphan`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/effect_orphan");
});
/** @line 222 */
(function effect_update_depth_exceeded(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"effect_update_depth_exceeded"}
${`Maximum update depth exceeded. This typically indicates that an effect reads and writes the same piece of state`}
https://svelte.dev/e/${"effect_update_depth_exceeded"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"effect_update_depth_exceeded"}`);
	}
});
/** @line 252 */
(function fork_discarded(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"fork_discarded"}
${`Cannot commit a fork that was already discarded`}
https://svelte.dev/e/${"fork_discarded"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"fork_discarded"}`);
	}
});
/** @line 267 */
(function fork_timing(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"fork_timing"}
${`Cannot create or commit a fork inside an effect or when state changes are pending`}
https://svelte.dev/e/${"fork_timing"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"fork_timing"}`);
	}
});
/** @line 282 */
(function get_abort_signal_after_await(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"get_abort_signal_after_await"}
${`\`getAbortSignal()\` cannot be called after an \`await\``}
https://svelte.dev/e/${"get_abort_signal_after_await"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"get_abort_signal_after_await"}`);
	}
});
/** @line 297 */
(function get_abort_signal_outside_reaction(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"get_abort_signal_outside_reaction"}
${`\`getAbortSignal()\` can only be called inside an effect or derived`}
https://svelte.dev/e/${"get_abort_signal_outside_reaction"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"get_abort_signal_outside_reaction"}`);
	}
});
/** @line 312 */
(function hydratable_missing_but_required(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"hydratable_missing_but_required"}
${`Expected to find a hydratable with key \`${values.key}\` during hydration, but did not.`}
https://svelte.dev/e/${"hydratable_missing_but_required"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"hydratable_missing_but_required"}`);
	}
});
/** @line 312 */
(function ai(e) {
	if (f) {
		let t = new Error(`hydratable_missing_but_required
${`Expected to find a hydratable with key \`${e.key}\` during hydration, but did not.`}
https://svelte.dev/e/hydratable_missing_but_required`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/hydratable_missing_but_required");
});
/** @line 327 */
(function hydration_failed(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"hydration_failed"}
${`Failed to hydrate the application`}
https://svelte.dev/e/${"hydration_failed"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"hydration_failed"}`);
	}
});
/** @line 342 */
(function invalid_bundler_config(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"invalid_bundler_config"}
${`Svelte's DOM operations have not been initialized. This can happen if a bundler incorrectly removes side-effect-only imports. Check the \`sideEffects\` setting in your package.json`}
https://svelte.dev/e/${"invalid_bundler_config"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"invalid_bundler_config"}`);
	}
});
/** @line 357 */
(function invalid_snippet_in_custom_renderer(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"invalid_snippet_in_custom_renderer"}
${`\`createRawSnippet\` cannot be used with a custom renderer`}
https://svelte.dev/e/${"invalid_snippet_in_custom_renderer"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"invalid_snippet_in_custom_renderer"}`);
	}
});
/** @line 372 */
(function lifecycle_legacy_only(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"lifecycle_legacy_only"}
${`\`${values.name}(...)\` cannot be used in runes mode`}
https://svelte.dev/e/${"lifecycle_legacy_only"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"lifecycle_legacy_only"}`);
	}
});
/** @line 372 */
(function Ln(e) {
	if (f) {
		let t = new Error(`lifecycle_legacy_only
${`\`${e.name}(...)\` cannot be used in runes mode`}
https://svelte.dev/e/lifecycle_legacy_only`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/lifecycle_legacy_only");
});
/** @line 432 */
(function rune_outside_svelte(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"rune_outside_svelte"}
${`The \`${values.rune}\` rune is only available inside \`.svelte\` and \`.svelte.js/ts\` files`}
https://svelte.dev/e/${"rune_outside_svelte"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"rune_outside_svelte"}`);
	}
});
/** @line 432 */
(function ui(e) {
	if (f) {
		let t = new Error(`rune_outside_svelte
${`The \`${e.rune}\` rune is only available inside \`.svelte\` and \`.svelte.js/ts\` files`}
https://svelte.dev/e/rune_outside_svelte`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/rune_outside_svelte");
});
/** @line 462 */
(function state_descriptors_fixed(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"state_descriptors_fixed"}
${`Property descriptors defined on \`$state\` objects must contain \`value\` and always be \`enumerable\`, \`configurable\` and \`writable\`.`}
https://svelte.dev/e/${"state_descriptors_fixed"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"state_descriptors_fixed"}`);
	}
});
/** @line 477 */
(function state_prototype_fixed(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"state_prototype_fixed"}
${`Cannot set prototype of \`$state\` object`}
https://svelte.dev/e/${"state_prototype_fixed"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"state_prototype_fixed"}`);
	}
});
/** @line 492 */
(function state_unsafe_mutation(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"state_unsafe_mutation"}
${`Updating state inside \`$derived(...)\`, \`$inspect(...)\` or a template expression is forbidden. If the value should not be reactive, declare it without \`$state\``}
https://svelte.dev/e/${"state_unsafe_mutation"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"state_unsafe_mutation"}`);
	}
});
/** @line 507 */
(function svelte_boundary_reset_onerror(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"svelte_boundary_reset_onerror"}
${`A \`<svelte:boundary>\` \`reset\` function cannot be called while an error is still being handled`}
https://svelte.dev/e/${"svelte_boundary_reset_onerror"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"svelte_boundary_reset_onerror"}`);
	}
});
/** @line 12 */
(function async_derived_orphan(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"async_derived_orphan"}
${`Can only create a \`$derived(...)\` with an \`await\` expression during component initialization or in a declaration tag`}
https://svelte.dev/e/${"async_derived_orphan"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"async_derived_orphan"}`);
	}
});
/** @line 27 */
(function bind_invalid_checkbox_value(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"bind_invalid_checkbox_value"}
${`Using \`bind:value\` together with a checkbox input is not allowed. Use \`bind:checked\` instead`}
https://svelte.dev/e/${"bind_invalid_checkbox_value"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"bind_invalid_checkbox_value"}`);
	}
});
/** @line 72 */
(function component_api_changed(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"component_api_changed"}
${`Calling \`${values.method}\` on a component instance (of ${values.component}) is no longer valid in Svelte 5`}
https://svelte.dev/e/${"component_api_changed"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"component_api_changed"}`);
	}
});
/** @line 72 */
(function lf(e) {
	if (_) {
		let t = new Error(`component_api_changed
${`Calling \`${e.method}\` on a component instance (of ${e.component}) is no longer valid in Svelte 5`}
https://svelte.dev/e/component_api_changed`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/component_api_changed");
});
/** @line 87 */
(function component_api_invalid_new(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"component_api_invalid_new"}
${`Attempted to instantiate ${values.component} with \`new ${values.name}\`, which is no longer valid in Svelte 5. Use \`mount\` or \`hydrate\` (imported from \`svelte\`) instead.`}
https://svelte.dev/e/${"component_api_invalid_new"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"component_api_invalid_new"}`);
	}
});
/** @line 87 */
(function uf(e) {
	if (_) {
		let t = new Error(`component_api_invalid_new
${`Attempted to instantiate ${e.component} with \`new ${e.name}\`, which is no longer valid in Svelte 5. Use \`mount\` or \`hydrate\` (imported from \`svelte\`) instead.`}
https://svelte.dev/e/component_api_invalid_new`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/component_api_invalid_new");
});
/** @line 132 */
(function each_key_duplicate(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"each_key_duplicate"}
${values?.value !== void 0 ? `Keyed each block has duplicate key \`${values.value}\` at indexes ${values.a} and ${values.b}` : `Keyed each block has duplicate key at indexes ${values.a} and ${values.b}`}
https://svelte.dev/e/${"each_key_duplicate"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"each_key_duplicate"}`);
	}
});
/** @line 132 */
(function ss(e) {
	if (_) {
		let t = new Error(`each_key_duplicate
${e?.value !== void 0 ? `Keyed each block has duplicate key \`${e.value}\` at indexes ${e.a} and ${e.b}` : `Keyed each block has duplicate key at indexes ${e.a} and ${e.b}`}
https://svelte.dev/e/each_key_duplicate`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/each_key_duplicate");
});
/** @line 147 */
(function each_key_volatile(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"each_key_volatile"}
${`Keyed each block has key that is not idempotent \u2014 the key for item at index ${values.index} was \`${values.a}\` but is now \`${values.b}\`. Keys must be the same each time for a given item`}
https://svelte.dev/e/${"each_key_volatile"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"each_key_volatile"}`);
	}
});
/** @line 147 */
(function _f(e) {
	if (_) {
		let t = new Error(`each_key_volatile
${`Keyed each block has key that is not idempotent \u2014 the key for item at index ${e.index} was \`${e.a}\` but is now \`${e.b}\`. Keys must be the same each time for a given item`}
https://svelte.dev/e/each_key_volatile`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/each_key_volatile");
});
/** @line 207 */
(function effect_pending_outside_reaction(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"effect_pending_outside_reaction"}
${`\`$effect.pending()\` can only be called inside an effect or derived`}
https://svelte.dev/e/${"effect_pending_outside_reaction"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"effect_pending_outside_reaction"}`);
	}
});
/** @line 387 */
(function props_invalid_value(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"props_invalid_value"}
${`Cannot do \`bind:${values.key}={undefined}\` when \`${values.key}\` has a fallback value`}
https://svelte.dev/e/${"props_invalid_value"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"props_invalid_value"}`);
	}
});
/** @line 387 */
(function wf(e) {
	if (_) {
		let t = new Error(`props_invalid_value
${`Cannot do \`bind:${e.key}={undefined}\` when \`${e.key}\` has a fallback value`}
https://svelte.dev/e/props_invalid_value`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/props_invalid_value");
});
/** @line 402 */
(function props_rest_readonly(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"props_rest_readonly"}
${`Rest element properties of \`$props()\` such as \`${values.property}\` are readonly`}
https://svelte.dev/e/${"props_rest_readonly"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"props_rest_readonly"}`);
	}
});
/** @line 402 */
(function xf(e) {
	if (_) {
		let t = new Error(`props_rest_readonly
${`Rest element properties of \`$props()\` such as \`${e.property}\` are readonly`}
https://svelte.dev/e/props_rest_readonly`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/props_rest_readonly");
});
/** @line 417 */
(function renderer_cannot_cross(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"renderer_cannot_cross"}
${`Cannot render content belonging to ${values.guest} inside ${values.host}. A custom renderer must define \`embed\` or \`host\` to be combined with another renderer`}
https://svelte.dev/e/${"renderer_cannot_cross"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"renderer_cannot_cross"}`);
	}
});
/** @line 417 */
(function yf(e) {
	if (_) {
		let t = new Error(`renderer_cannot_cross
${`Cannot render content belonging to ${e.guest} inside ${e.host}. A custom renderer must define \`embed\` or \`host\` to be combined with another renderer`}
https://svelte.dev/e/renderer_cannot_cross`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/renderer_cannot_cross");
});
/** @line 447 */
(function snippet_renderer_mismatch(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"snippet_renderer_mismatch"}
${`A snippet created in a component that was compiled without \`experimental.customRenderer\` cannot be rendered by a custom renderer`}
https://svelte.dev/e/${"snippet_renderer_mismatch"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"snippet_renderer_mismatch"}`);
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/hydratable.js
 * @license MIT
 */
/** @line 13 */
(function hydratable(key2, fn) {
	if (!async_mode_flag) {
		experimental_async_required({ name: "hydratable" });
	}
	if (hydrating || hydrating_data) {
		const store = window.__svelte?.h;
		if (store?.has(key2)) {
			return (
				/** @type {T} */
				store.get(key2)
			);
		}
	}
	if (hydrating) {
		if (dev_fallback_default) {
			hydratable_missing_but_required({ key: key2 });
		} else {
			hydratable_missing_but_expected({ key: key2 });
		}
	}
	return fn();
});
/** @line 13 */
(function Ss(e, t) {
	if ((d || Hr({ name: "hydratable" }), $ || Ht)) {
		let r = window.__svelte?.h;
		if (r?.has(e)) return r.get(e);
	}
	return ($ && (f ? ai({ key: e }) : Uo({ key: e })), t());
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/legacy.js
 * @license MIT
 */
/** @line 16 */
(function capture_signals(fn) {
	var previous_captured_signals = captured_signals;
	try {
		captured_signals = /* @__PURE__ */ new Set();
		untrack(fn);
		if (previous_captured_signals !== null) {
			for (var signal of captured_signals) {
				previous_captured_signals.add(signal);
			}
		}
		return captured_signals;
	} finally {
		captured_signals = previous_captured_signals;
	}
});
/** @line 16 */
(function md(e) {
	var t = Gr;
	try {
		if (((Gr = new Set()), L(e), t !== null)) for (var r of Gr) t.add(r);
		return Gr;
	} finally {
		Gr = t;
	}
});
/** @line 42 */
(function rk(e) {
	for (var t of (function (e) {
		var t = r$;
		try {
			if (((r$ = new Set()), lm(e), null !== t)) for (var n of r$) t.add(n);
			return r$;
		} finally {
			r$ = t;
		}
	})(e))
		nt(t, t.v);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/loop.js
 * @license MIT
 */
/** @line 9 */
(function run_tasks() {
	const now2 = raf.now();
	raf.tasks.forEach((task) => {
		if (!task.c(now2)) {
			raf.tasks.delete(task);
			task.f();
		}
	});
	if (raf.tasks.size !== 0) {
		raf.tick(run_tasks);
	}
});
/** @line 9 */
(function vc() {
	let e = $t.now();
	($t.tasks.forEach((t) => {
		t.c(e) || ($t.tasks.delete(t), t.f());
	}),
		$t.tasks.size !== 0 && $t.tick(vc));
});
/** @line 9 */
(function on() {
	let e = ot.now();
	(ot.tasks.forEach((t) => {
		t.c(e) || (ot.tasks.delete(t), t.f());
	}),
		0 !== ot.tasks.size && ot.tick(on));
});
/** @line 32 */
(function loop(callback) {
	let task;
	if (raf.tasks.size === 0) {
		raf.tick(run_tasks);
	}
	return {
		promise: new Promise((fulfill) => {
			raf.tasks.add((task = { c: callback, f: fulfill }));
		}),
		abort() {
			raf.tasks.delete(task);
		},
	};
});
/** @line 32 */
(function mc(e) {
	let t;
	return (
		$t.tasks.size === 0 && $t.tick(vc),
		{
			promise: new Promise((r) => {
				$t.tasks.add((t = { c: e, f: r }));
			}),
			abort() {
				$t.tasks.delete(t);
			},
		}
	);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/proxy.js
 * @license MIT
 */
/** @line 55 */
(function observed_value(source2) {
	var entry =
		is_destroying_effect && !is_eager && source2.wv <= teardown_version
			? teardown_context?.reverted_values.get(source2)
			: void 0;
	return (entry ?? batch_values?.get(source2) ?? source2).v;
});
/** @line 55 */
(function e8(e) {
	return ((t_ && e.wv <= tg ? ef?.reverted_values.get(e) : void 0) ?? ev?.get(e) ?? e).v;
});
/** @line 69 */
(function proxy(value) {
	if (
		typeof value !== "object" ||
		value === null ||
		STATE_SYMBOL in value ||
		COMPONENT_SYMBOL in value
	) {
		return value;
	}
	const prototype = get_prototype_of(value);
	if (prototype !== object_prototype && prototype !== array_prototype) {
		return value;
	}
	var sources = /* @__PURE__ */ new Map();
	var is_proxied_array = is_array(value);
	var version = state(0);
	var stack2 = dev_fallback_default && tracing_mode_flag ? get_error("created at") : null;
	var parent_version = update_version;
	var with_parent = (fn) => {
		if (update_version === parent_version) {
			return fn();
		}
		var reaction = active_reaction;
		var version2 = update_version;
		set_active_reaction(null);
		set_update_version(parent_version);
		var result = fn();
		set_active_reaction(reaction);
		set_update_version(version2);
		return result;
	};
	var target =
		/** @type {any} */
		value;
	if (is_proxied_array) {
		sources.set(
			"length",
			state(
				/** @type {any[]} */
				value.length,
				stack2,
			),
		);
		if (dev_fallback_default) {
			target = inspectable_array(target);
		}
	}
	var path = "";
	let updating = false;
	function update_path(new_path) {
		if (updating) return;
		updating = true;
		path = new_path;
		tag(version, `${path} version`);
		for (const [prop2, source2] of sources) {
			tag(source2, get_label(path, prop2));
		}
		updating = false;
	}
	var initial_source = (prop2, descriptor) =>
		with_parent(() => {
			var value2 = descriptor?.writable ? descriptor.value : UNINITIALIZED;
			var s = state(value2, stack2);
			try {
				s.v = proxy(value2);
			} catch {}
			if (dev_fallback_default) {
				tag(s, get_label(path, prop2));
			}
			return s;
		});
	return new Proxy(target, {
		defineProperty(_, prop2, descriptor) {
			if (
				!("value" in descriptor) ||
				descriptor.configurable === false ||
				descriptor.enumerable === false ||
				descriptor.writable === false
			) {
				state_descriptors_fixed();
			}
			check_mutation(version);
			var s = sources.get(prop2);
			if (s === void 0) {
				with_parent(() => {
					var s2 = state(descriptor.value, stack2);
					sources.set(prop2, s2);
					if (dev_fallback_default && typeof prop2 === "string") {
						tag(s2, get_label(path, prop2));
					}
					return s2;
				});
			} else {
				unchecked_set(s, descriptor.value, true);
			}
			return true;
		},
		deleteProperty(target2, prop2) {
			check_mutation(version);
			var s = sources.get(prop2);
			if (s === void 0 && prop2 in target2) {
				s = initial_source(prop2, get_descriptor(target2, prop2));
				sources.set(prop2, s);
			}
			if (s !== void 0) {
				unchecked_set(s, UNINITIALIZED);
				unchecked_increment(version);
			}
			return true;
		},
		get(target2, prop2, receiver) {
			if (prop2 === STATE_SYMBOL) {
				return value;
			}
			if (dev_fallback_default && prop2 === PROXY_PATH_SYMBOL) {
				return update_path;
			}
			var s = sources.get(prop2);
			var exists = prop2 in target2;
			if (s === void 0 && (!exists || get_descriptor(target2, prop2)?.writable)) {
				s = with_parent(() => {
					var p = proxy(exists ? target2[prop2] : UNINITIALIZED);
					var s2 = state(p, stack2);
					if (dev_fallback_default) {
						tag(s2, get_label(path, prop2));
					}
					return s2;
				});
				sources.set(prop2, s);
			}
			if (s !== void 0) {
				var v = get(s);
				return v === UNINITIALIZED ? void 0 : v;
			}
			return Reflect.get(target2, prop2, receiver);
		},
		getOwnPropertyDescriptor(target2, prop2) {
			this.has?.(target2, prop2);
			var descriptor = Reflect.getOwnPropertyDescriptor(target2, prop2);
			var s = sources.get(prop2);
			if (s !== void 0) {
				var value2 = get(s);
				if (value2 === UNINITIALIZED) {
					return void 0;
				}
				if (descriptor && "value" in descriptor) {
					descriptor.value = value2;
				} else {
					return {
						enumerable: true,
						configurable: true,
						value: value2,
						writable: true,
					};
				}
			}
			return descriptor;
		},
		has(target2, prop2) {
			if (prop2 === STATE_SYMBOL) {
				return true;
			}
			var s = sources.get(prop2);
			var has = s === void 0 && Reflect.has(target2, prop2);
			if (
				s !== void 0 ||
				((active_effect !== null || active_reaction !== null) &&
					(!has || get_descriptor(target2, prop2)?.writable))
			) {
				if (s === void 0) {
					s = with_parent(() => {
						var p = has ? proxy(target2[prop2]) : UNINITIALIZED;
						var s2 = state(p, stack2);
						if (dev_fallback_default) {
							tag(s2, get_label(path, prop2));
						}
						return s2;
					});
					sources.set(prop2, s);
				}
				var value2 = get(s);
				return value2 !== UNINITIALIZED;
			}
			return has;
		},
		set(target2, prop2, value2, receiver) {
			check_mutation(version);
			var s = sources.get(prop2);
			var has = prop2 in target2;
			if (is_proxied_array && prop2 === "length") {
				for (
					var i = value2;
					i <
					batch_value(
						/** @type {Source<number>} */
						s,
					);
					i += 1
				) {
					var other_s = sources.get(i + "");
					if (other_s === void 0 && i in target2) {
						other_s = initial_source(i + "", get_descriptor(target2, i));
						sources.set(i + "", other_s);
					}
					if (other_s !== void 0) {
						unchecked_set(other_s, UNINITIALIZED);
					}
				}
			}
			var descriptor = get_descriptor(target2, prop2);
			if (s === void 0) {
				if (!has || descriptor?.writable) {
					s = initial_source(prop2, descriptor);
					unchecked_set(s, proxy(value2));
					sources.set(prop2, s);
				}
			} else {
				has = batch_value(s) !== UNINITIALIZED;
				var p = with_parent(() => proxy(value2));
				unchecked_set(s, p);
			}
			if (descriptor?.set) {
				descriptor.set.call(receiver, value2);
			}
			if (!has) {
				if (is_proxied_array && typeof prop2 === "string") {
					var ls =
						/** @type {Source<number>} */
						sources.get("length");
					var n = Number(prop2);
					if (Number.isInteger(n) && n >= batch_value(ls)) {
						unchecked_set(ls, n + 1);
					}
				}
				unchecked_increment(version);
			}
			return true;
		},
		ownKeys(target2) {
			get(version);
			var own_keys = Reflect.ownKeys(target2).filter((key3) => {
				var source3 = sources.get(key3);
				return source3 === void 0 || observed_value(source3) !== UNINITIALIZED;
			});
			for (var [key2, source2] of sources) {
				if (observed_value(source2) !== UNINITIALIZED && !(key2 in target2)) {
					own_keys.push(key2);
				}
			}
			return own_keys;
		},
		setPrototypeOf() {
			state_prototype_fixed();
		},
	});
});
/** @line 69 */
(function Je(e) {
	if (typeof e != "object" || e === null || Le in e || Mr in e) return e;
	let t = Lt(e);
	if (t !== An && t !== Po) return e;
	var r = new Map(),
		n = Fe(e),
		o = wt(0),
		i = f && Ue ? ze("created at") : null,
		s = xt,
		a = (l) => {
			if (xt === s) return l();
			var c = x,
				g = xt;
			(re(null), _o(s));
			var b = l();
			return (re(c), _o(g), b);
		},
		u = e;
	n && (r.set("length", wt(e.length, i)), f && (u = Ks(u)));
	var _ = "";
	let m = !1;
	function h(l) {
		if (!m) {
			((m = !0), (_ = l), He(o, `${_} version`));
			for (let [c, g] of r) He(g, Er(_, c));
			m = !1;
		}
	}
	var A = (l, c) =>
		a(() => {
			var g = c?.writable ? c.value : q,
				b = wt(g, i);
			try {
				b.v = Je(g);
			} catch {}
			return (f && He(b, Er(_, l)), b);
		});
	return new Proxy(u, {
		defineProperty(l, c, g) {
			((!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) &&
				ci(),
				Qt(o));
			var b = r.get(c);
			return (
				b === void 0
					? a(() => {
							var T = wt(g.value, i);
							return (r.set(c, T), f && typeof c == "string" && He(T, Er(_, c)), T);
						})
					: ct(b, g.value, !0),
				!0
			);
		},
		deleteProperty(l, c) {
			Qt(o);
			var g = r.get(c);
			return (
				g === void 0 && c in l && ((g = A(c, be(l, c))), r.set(c, g)),
				g !== void 0 && (ct(g, q), uo(o)),
				!0
			);
		},
		get(l, c, g) {
			if (c === Le) return e;
			if (f && c === Ir) return h;
			var b = r.get(c),
				T = c in l;
			if (
				(b === void 0 &&
					(!T || be(l, c)?.writable) &&
					((b = a(() => {
						var R = Je(T ? l[c] : q),
							O = wt(R, i);
						return (f && He(O, Er(_, c)), O);
					})),
					r.set(c, b)),
				b !== void 0)
			) {
				var p = Y(b);
				return p === q ? void 0 : p;
			}
			return Reflect.get(l, c, g);
		},
		getOwnPropertyDescriptor(l, c) {
			this.has?.(l, c);
			var g = Reflect.getOwnPropertyDescriptor(l, c),
				b = r.get(c);
			if (b !== void 0) {
				var T = Y(b);
				if (T === q) return;
				if (g && "value" in g) g.value = T;
				else return { enumerable: !0, configurable: !0, value: T, writable: !0 };
			}
			return g;
		},
		has(l, c) {
			if (c === Le) return !0;
			var g = r.get(c),
				b = g === void 0 && Reflect.has(l, c);
			if (g !== void 0 || ((v !== null || x !== null) && (!b || be(l, c)?.writable))) {
				g === void 0 &&
					((g = a(() => {
						var p = b ? Je(l[c]) : q,
							R = wt(p, i);
						return (f && He(R, Er(_, c)), R);
					})),
					r.set(c, g));
				var T = Y(g);
				return T !== q;
			}
			return b;
		},
		set(l, c, g, b) {
			Qt(o);
			var T = r.get(c),
				p = c in l;
			if (n && c === "length")
				for (var R = g; R < co(T); R += 1) {
					var O = r.get(R + "");
					(O === void 0 && R in l && ((O = A(R + "", be(l, R))), r.set(R + "", O)),
						O !== void 0 && ct(O, q));
				}
			var Cr = be(l, c);
			if (T === void 0) (!p || Cr?.writable) && ((T = A(c, Cr)), ct(T, Je(g)), r.set(c, T));
			else {
				p = co(T) !== q;
				var As = a(() => Je(g));
				ct(T, As);
			}
			if ((Cr?.set && Cr.set.call(b, g), !p)) {
				if (n && typeof c == "string") {
					var Io = r.get("length"),
						Tn = Number(c);
					Number.isInteger(Tn) && Tn >= co(Io) && ct(Io, Tn + 1);
				}
				uo(o);
			}
			return !0;
		},
		ownKeys(l) {
			Y(o);
			var c = Reflect.ownKeys(l).filter((T) => {
				var p = r.get(T);
				return p === void 0 || Pi(p) !== q;
			});
			for (var [g, b] of r) Pi(b) !== q && !(g in l) && c.push(g);
			return c;
		},
		setPrototypeOf() {
			_i();
		},
	});
});
/** @line 69 */
(t, r) =>
	u(() => {
		var n = r?.writable ? r.value : E,
			l = eQ(n, null);
		try {
			l.v = e(n);
		} catch {}
		return (s && eV(l, e6(d, t)), l);
	});
/** @line 69 */
({
	method(r, l, i) {
		if (l === g) return t;
		if (s && l === y) return m;
		var o = n.get(l),
			a = l in r;
		if (
			(void 0 === o &&
				(!a || c(r, l)?.writable) &&
				((o = u(() => {
					var t = eQ(e(a ? r[l] : E), null);
					return (s && eV(t, e6(d, l)), t);
				})),
				n.set(l, o)),
			void 0 !== o)
		) {
			var f = rr(o);
			return f === E ? void 0 : f;
		}
		return Reflect.get(r, l, i);
	},
});
/** @line 69 */
({
	method(t, r) {
		if (r === g) return !0;
		var l = n.get(r),
			i = void 0 === l && Reflect.has(t, r);
		return void 0 !== l || ((null !== tx || null !== ty) && (!i || c(t, r)?.writable))
			? (void 0 === l &&
					((l = u(() => {
						var n = eQ(i ? e(t[r]) : E, null);
						return (s && eV(n, e6(d, r)), n);
					})),
					n.set(r, l)),
				rr(l) !== E)
			: i;
	},
});
/** @line 99 */
(fn) => {
	if (update_version === parent_version) {
		return fn();
	}
	var reaction = active_reaction;
	var version2 = update_version;
	set_active_reaction(null);
	set_update_version(parent_version);
	var result = fn();
	set_active_reaction(reaction);
	set_update_version(version2);
	return result;
};
/** @line 99 */
(l) => {
	if (xt === s) return l();
	var c = x,
		g = xt;
	(re(null), _o(s));
	var b = l();
	return (re(c), _o(g), b);
};
/** @line 134 */
(function update_path(new_path) {
	if (updating) return;
	updating = true;
	path = new_path;
	tag(version, `${path} version`);
	for (const [prop2, source2] of sources) {
		tag(source2, get_label(path, prop2));
	}
	updating = false;
});
/** @line 134 */
(function h(l) {
	if (!m) {
		((m = !0), (_ = l), He(o, `${_} version`));
		for (let [c, g] of r) He(g, Er(_, c));
		m = !1;
	}
});
/** @line 134 */
(function m(e) {
	if (!_) {
		for (let [t, r] of ((_ = !0), (d = e), eV(i, `${d} version`), n)) eV(r, e6(d, t));
		_ = !1;
	}
});
/** @line 153 */
(prop2, descriptor) =>
	with_parent(() => {
		var value2 = descriptor?.writable ? descriptor.value : UNINITIALIZED;
		var s = state(value2, stack2);
		try {
			s.v = proxy(value2);
		} catch {}
		if (dev_fallback_default) {
			tag(s, get_label(path, prop2));
		}
		return s;
	});
/** @line 153 */
(l, c) =>
	a(() => {
		var g = c?.writable ? c.value : q,
			b = wt(g, i);
		try {
			b.v = Je(g);
		} catch {}
		return (f && He(b, Er(_, l)), b);
	});
/** @line 154 */
() => {
	var value2 = descriptor?.writable ? descriptor.value : UNINITIALIZED;
	var s = state(value2, stack2);
	try {
		s.v = proxy(value2);
	} catch {}
	if (dev_fallback_default) {
		tag(s, get_label(path, prop2));
	}
	return s;
};
/** @line 154 */
() => {
	var g = c?.writable ? c.value : q,
		b = wt(g, i);
	try {
		b.v = Je(g);
	} catch {}
	return (f && He(b, Er(_, l)), b);
};
/** @line 154 */
() => {
	var n = r?.writable ? r.value : E,
		l = eQ(n, null);
	try {
		l.v = e(n);
	} catch {}
	return (s && eV(l, e6(d, t)), l);
};
/** @line 172 */
({
	method(_, prop2, descriptor) {
		if (
			!("value" in descriptor) ||
			descriptor.configurable === false ||
			descriptor.enumerable === false ||
			descriptor.writable === false
		) {
			state_descriptors_fixed();
		}
		check_mutation(version);
		var s = sources.get(prop2);
		if (s === void 0) {
			with_parent(() => {
				var s2 = state(descriptor.value, stack2);
				sources.set(prop2, s2);
				if (dev_fallback_default && typeof prop2 === "string") {
					tag(s2, get_label(path, prop2));
				}
				return s2;
			});
		} else {
			unchecked_set(s, descriptor.value, true);
		}
		return true;
	},
});
/** @line 172 */
({
	method(l, c, g) {
		((!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && ci(),
			Qt(o));
		var b = r.get(c);
		return (
			b === void 0
				? a(() => {
						var T = wt(g.value, i);
						return (r.set(c, T), f && typeof c == "string" && He(T, Er(_, c)), T);
					})
				: ct(b, g.value, !0),
			!0
		);
	},
});
/** @line 190 */
() => {
	var s2 = state(descriptor.value, stack2);
	sources.set(prop2, s2);
	if (dev_fallback_default && typeof prop2 === "string") {
		tag(s2, get_label(path, prop2));
	}
	return s2;
};
/** @line 190 */
() => {
	var T = wt(g.value, i);
	return (r.set(c, T), f && typeof c == "string" && He(T, Er(_, c)), T);
};
/** @line 190 */
() => {
	var e = eQ(r.value, null);
	return (n.set(t, e), s && "string" == typeof t && eV(e, e6(d, t)), e);
};
/** @line 205 */
({
	method(target2, prop2) {
		check_mutation(version);
		var s = sources.get(prop2);
		if (s === void 0 && prop2 in target2) {
			s = initial_source(prop2, get_descriptor(target2, prop2));
			sources.set(prop2, s);
		}
		if (s !== void 0) {
			unchecked_set(s, UNINITIALIZED);
			unchecked_increment(version);
		}
		return true;
	},
});
/** @line 205 */
({
	method(l, c) {
		Qt(o);
		var g = r.get(c);
		return (
			g === void 0 && c in l && ((g = A(c, be(l, c))), r.set(c, g)),
			g !== void 0 && (ct(g, q), uo(o)),
			!0
		);
	},
});
/** @line 223 */
({
	method(target2, prop2, receiver) {
		if (prop2 === STATE_SYMBOL) {
			return value;
		}
		if (dev_fallback_default && prop2 === PROXY_PATH_SYMBOL) {
			return update_path;
		}
		var s = sources.get(prop2);
		var exists = prop2 in target2;
		if (s === void 0 && (!exists || get_descriptor(target2, prop2)?.writable)) {
			s = with_parent(() => {
				var p = proxy(exists ? target2[prop2] : UNINITIALIZED);
				var s2 = state(p, stack2);
				if (dev_fallback_default) {
					tag(s2, get_label(path, prop2));
				}
				return s2;
			});
			sources.set(prop2, s);
		}
		if (s !== void 0) {
			var v = get(s);
			return v === UNINITIALIZED ? void 0 : v;
		}
		return Reflect.get(target2, prop2, receiver);
	},
});
/** @line 223 */
({
	method(l, c, g) {
		if (c === Le) return e;
		if (f && c === Ir) return h;
		var b = r.get(c),
			T = c in l;
		if (
			(b === void 0 &&
				(!T || be(l, c)?.writable) &&
				((b = a(() => {
					var R = Je(T ? l[c] : q),
						O = wt(R, i);
					return (f && He(O, Er(_, c)), O);
				})),
				r.set(c, b)),
			b !== void 0)
		) {
			var p = Y(b);
			return p === q ? void 0 : p;
		}
		return Reflect.get(l, c, g);
	},
});
/** @line 237 */
() => {
	var p = proxy(exists ? target2[prop2] : UNINITIALIZED);
	var s2 = state(p, stack2);
	if (dev_fallback_default) {
		tag(s2, get_label(path, prop2));
	}
	return s2;
};
/** @line 237 */
() => {
	var R = Je(T ? l[c] : q),
		O = wt(R, i);
	return (f && He(O, Er(_, c)), O);
};
/** @line 237 */
() => {
	var t = eQ(e(a ? r[l] : E), null);
	return (s && eV(t, e6(d, l)), t);
};
/** @line 259 */
({
	method(target2, prop2) {
		this.has?.(target2, prop2);
		var descriptor = Reflect.getOwnPropertyDescriptor(target2, prop2);
		var s = sources.get(prop2);
		if (s !== void 0) {
			var value2 = get(s);
			if (value2 === UNINITIALIZED) {
				return void 0;
			}
			if (descriptor && "value" in descriptor) {
				descriptor.value = value2;
			} else {
				return {
					enumerable: true,
					configurable: true,
					value: value2,
					writable: true,
				};
			}
		}
		return descriptor;
	},
});
/** @line 259 */
({
	method(l, c) {
		this.has?.(l, c);
		var g = Reflect.getOwnPropertyDescriptor(l, c),
			b = r.get(c);
		if (b !== void 0) {
			var T = Y(b);
			if (T === q) return;
			if (g && "value" in g) g.value = T;
			else return { enumerable: !0, configurable: !0, value: T, writable: !0 };
		}
		return g;
	},
});
/** @line 259 */
({
	method(e, t) {
		this.has?.(e, t);
		var r = Reflect.getOwnPropertyDescriptor(e, t),
			l = n.get(t);
		if (void 0 !== l) {
			var i = rr(l);
			if (i === E) return;
			if (!r || !("value" in r))
				return { enumerable: !0, configurable: !0, value: i, writable: !0 };
			r.value = i;
		}
		return r;
	},
});
/** @line 287 */
({
	method(target2, prop2) {
		if (prop2 === STATE_SYMBOL) {
			return true;
		}
		var s = sources.get(prop2);
		var has = s === void 0 && Reflect.has(target2, prop2);
		if (
			s !== void 0 ||
			((active_effect !== null || active_reaction !== null) &&
				(!has || get_descriptor(target2, prop2)?.writable))
		) {
			if (s === void 0) {
				s = with_parent(() => {
					var p = has ? proxy(target2[prop2]) : UNINITIALIZED;
					var s2 = state(p, stack2);
					if (dev_fallback_default) {
						tag(s2, get_label(path, prop2));
					}
					return s2;
				});
				sources.set(prop2, s);
			}
			var value2 = get(s);
			return value2 !== UNINITIALIZED;
		}
		return has;
	},
});
/** @line 287 */
({
	method(l, c) {
		if (c === Le) return !0;
		var g = r.get(c),
			b = g === void 0 && Reflect.has(l, c);
		if (g !== void 0 || ((v !== null || x !== null) && (!b || be(l, c)?.writable))) {
			g === void 0 &&
				((g = a(() => {
					var p = b ? Je(l[c]) : q,
						R = wt(p, i);
					return (f && He(R, Er(_, c)), R);
				})),
				r.set(c, g));
			var T = Y(g);
			return T !== q;
		}
		return b;
	},
});
/** @line 301 */
() => {
	var p = has ? proxy(target2[prop2]) : UNINITIALIZED;
	var s2 = state(p, stack2);
	if (dev_fallback_default) {
		tag(s2, get_label(path, prop2));
	}
	return s2;
};
/** @line 301 */
() => {
	var p = b ? Je(l[c]) : q,
		R = wt(p, i);
	return (f && He(R, Er(_, c)), R);
};
/** @line 301 */
() => {
	var n = eQ(i ? e(t[r]) : E, null);
	return (s && eV(n, e6(d, r)), n);
};
/** @line 322 */
({
	method(target2, prop2, value2, receiver) {
		check_mutation(version);
		var s = sources.get(prop2);
		var has = prop2 in target2;
		if (is_proxied_array && prop2 === "length") {
			for (
				var i = value2;
				i <
				batch_value(
					/** @type {Source<number>} */
					s,
				);
				i += 1
			) {
				var other_s = sources.get(i + "");
				if (other_s === void 0 && i in target2) {
					other_s = initial_source(i + "", get_descriptor(target2, i));
					sources.set(i + "", other_s);
				}
				if (other_s !== void 0) {
					unchecked_set(other_s, UNINITIALIZED);
				}
			}
		}
		var descriptor = get_descriptor(target2, prop2);
		if (s === void 0) {
			if (!has || descriptor?.writable) {
				s = initial_source(prop2, descriptor);
				unchecked_set(s, proxy(value2));
				sources.set(prop2, s);
			}
		} else {
			has = batch_value(s) !== UNINITIALIZED;
			var p = with_parent(() => proxy(value2));
			unchecked_set(s, p);
		}
		if (descriptor?.set) {
			descriptor.set.call(receiver, value2);
		}
		if (!has) {
			if (is_proxied_array && typeof prop2 === "string") {
				var ls =
					/** @type {Source<number>} */
					sources.get("length");
				var n = Number(prop2);
				if (Number.isInteger(n) && n >= batch_value(ls)) {
					unchecked_set(ls, n + 1);
				}
			}
			unchecked_increment(version);
		}
		return true;
	},
});
/** @line 322 */
({
	method(l, c, g, b) {
		Qt(o);
		var T = r.get(c),
			p = c in l;
		if (n && c === "length")
			for (var R = g; R < co(T); R += 1) {
				var O = r.get(R + "");
				(O === void 0 && R in l && ((O = A(R + "", be(l, R))), r.set(R + "", O)),
					O !== void 0 && ct(O, q));
			}
		var Cr = be(l, c);
		if (T === void 0) (!p || Cr?.writable) && ((T = A(c, Cr)), ct(T, Je(g)), r.set(c, T));
		else {
			p = co(T) !== q;
			var As = a(() => Je(g));
			ct(T, As);
		}
		if ((Cr?.set && Cr.set.call(b, g), !p)) {
			if (n && typeof c == "string") {
				var Io = r.get("length"),
					Tn = Number(c);
				Number.isInteger(Tn) && Tn >= co(Io) && ct(Io, Tn + 1);
			}
			uo(o);
		}
		return !0;
	},
});
/** @line 389 */
({
	method(target2) {
		get(version);
		var own_keys = Reflect.ownKeys(target2).filter((key3) => {
			var source3 = sources.get(key3);
			return source3 === void 0 || observed_value(source3) !== UNINITIALIZED;
		});
		for (var [key2, source2] of sources) {
			if (observed_value(source2) !== UNINITIALIZED && !(key2 in target2)) {
				own_keys.push(key2);
			}
		}
		return own_keys;
	},
});
/** @line 389 */
({
	method(l) {
		Y(o);
		var c = Reflect.ownKeys(l).filter((T) => {
			var p = r.get(T);
			return p === void 0 || Pi(p) !== q;
		});
		for (var [g, b] of r) Pi(b) !== q && !(g in l) && c.push(g);
		return c;
	},
});
/** @line 389 */
({
	method(e) {
		rr(i);
		var t = Reflect.ownKeys(e).filter((e) => {
			var t = n.get(e);
			return void 0 === t || e8(t) !== E;
		});
		for (var [r, l] of n) e8(l) === E || r in e || t.push(r);
		return t;
	},
});
/** @line 416 */
(function get_label(path, prop2) {
	if (typeof prop2 === "symbol") return `${path}[Symbol(${prop2.description ?? ""})]`;
	if (regex_is_valid_identifier.test(prop2)) return `${path}.${prop2}`;
	return /^\d+$/.test(prop2) ? `${path}[${prop2}]` : `${path}['${prop2}']`;
});
/** @line 416 */
(function Er(e, t) {
	return typeof t == "symbol"
		? `${e}[Symbol(${t.description ?? ""})]`
		: Gs.test(t)
			? `${e}.${t}`
			: /^\d+$/.test(t)
				? `${e}[${t}]`
				: `${e}['${t}']`;
});
/** @line 416 */
(function e6(e, t) {
	return "symbol" == typeof t
		? `${e}[Symbol(${t.description ?? ""})]`
		: e2.test(t)
			? `${e}.${t}`
			: /^\d+$/.test(t)
				? `${e}[${t}]`
				: `${e}['${t}']`;
});
/** @line 468 */
(function inspectable_array(array) {
	return new Proxy(array, {
		get(target, prop2, receiver) {
			var value = Reflect.get(target, prop2, receiver);
			if (
				!ARRAY_MUTATING_METHODS.has(
					/** @type {string} */
					prop2,
				)
			) {
				return value;
			}
			return function (...args) {
				defer_eager_effects();
				try {
					return value.apply(this, args);
				} finally {
					flush_deferred_eager_effects();
				}
			};
		},
	});
});
/** @line 468 */
(function Ks(e) {
	return new Proxy(e, {
		get(t, r, n) {
			var o = Reflect.get(t, r, n);
			return Ws.has(r)
				? function (...i) {
						Ii();
						try {
							return o.apply(this, i);
						} finally {
							Fi();
						}
					}
				: o;
		},
	});
});
/** @line 470 */
({
	method(target, prop2, receiver) {
		var value = Reflect.get(target, prop2, receiver);
		if (
			!ARRAY_MUTATING_METHODS.has(
				/** @type {string} */
				prop2,
			)
		) {
			return value;
		}
		return function (...args) {
			defer_eager_effects();
			try {
				return value.apply(this, args);
			} finally {
				flush_deferred_eager_effects();
			}
		};
	},
});
/** @line 470 */
({
	method(t, r, n) {
		var o = Reflect.get(t, r, n);
		return Ws.has(r)
			? function (...i) {
					Ii();
					try {
						return o.apply(this, i);
					} finally {
						Fi();
					}
				}
			: o;
	},
});
/** @line 55 */
(function ns(e) {
	return ((rP && !tK && e.wv <= rL ? tp?.reverted_values.get(e) : void 0) ?? tm?.get(e) ?? e).v;
});
/** @line 425 */
(function get_proxied_value(value) {
	try {
		if (value !== null && typeof value === "object" && STATE_SYMBOL in value) {
			return value[STATE_SYMBOL];
		}
	} catch {}
	return value;
});
/** @line 425 */
(function Bt(e) {
	try {
		if (e !== null && typeof e == "object" && ue in e) return e[ue];
	} catch {}
	return e;
});
/** @line 425 */
(function nc(e) {
	try {
		if (null !== e && "object" == typeof e && R in e) return e[R];
	} catch {}
	return e;
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/async.js
 * @license MIT
 */
/** @line 40 */
(function flatten(blockers, sync2, async2, fn) {
	var parent =
		/** @type {Effect} */
		active_effect;
	var deriveds = sync2.map(is_runes() ? derived : derived_safe_equal);
	if (dev_fallback_default) {
		deriveds.forEach((d, i) => {
			d.label = sync2[i]
				.toString()
				.replace("() => ", "")
				.replaceAll("$.eager(() => ", "$state.eager(")
				.replace(/\$\.get\((.+?)\)/g, (_, id) => id);
		});
	}
	if (!async_mode_flag) {
		fn(deriveds);
		return;
	}
	var pending3 = blockers.filter((b) => !b.settled);
	if (pending3.length > 0) {
		var restore = capture(hydrating || hydrating_data);
		var decrement_pending = increment_pending();
		var p =
			pending3.length === 1 ? pending3[0].promise : Promise.all(pending3.map((b) => b.promise));
		p.then(() => {
			if ((parent.f & DESTROYED) !== 0) {
				return;
			}
			restore(pending3[0].run.get_batch());
			try {
				run3();
			} catch (error) {
				invoke_error_boundary(error, parent);
			} finally {
				unset_context();
			}
		}).finally(decrement_pending);
	} else {
		run3();
	}
	function run3() {
		if (blockers.some((b) => b.failed)) return;
		if (async2.length === 0) {
			fn(deriveds);
			return;
		}
		var signals = async2.map((fn2) => async_expression(fn2));
		var effect2 = null;
		block(() => {
			for (var s of signals) {
				if (is_uninitialized(s)) {
					get(s);
					return;
				}
			}
			if (effect2 !== null) {
				current_batch.revalidate_branch(effect2);
			} else {
				effect2 = branch(() => {
					try {
						fn([...deriveds, ...signals]);
					} catch (error) {
						invoke_error_boundary(error, parent);
					}
				});
			}
		}, EFFECT_TRANSPARENT);
	}
});
/** @line 40 */
(function xr(e, t, r, n) {
	var o = E,
		i = t.map(ct() ? Jt : br);
	if (
		(_ &&
			i.forEach((u, m) => {
				u.label = t[m]
					.toString()
					.replace("() => ", "")
					.replaceAll("$.eager(() => ", "$state.eager(")
					.replace(/\$\.get\((.+?)\)/g, (d, p) => p);
			}),
		!$)
	) {
		n(i);
		return;
	}
	var s = e.filter((u) => !u.settled);
	if (s.length > 0) {
		var a = yr(x || dr),
			f = Bo(),
			l = s.length === 1 ? s[0].promise : Promise.all(s.map((u) => u.promise));
		l.then(() => {
			if ((o.f & 16384) === 0) {
				a(s[0].run.get_batch());
				try {
					c();
				} catch (u) {
					De(u, o);
				} finally {
					St();
				}
			}
		}).finally(f);
	} else c();
	function c() {
		if (!e.some((d) => d.failed)) {
			if (r.length === 0) {
				n(i);
				return;
			}
			var u = r.map((d) => ds(d)),
				m = null;
			xe(() => {
				for (var d of u)
					if (Vo(d)) {
						R(d);
						return;
					}
				m !== null
					? S.revalidate_branch(m)
					: (m = ie(() => {
							try {
								n([...i, ...u]);
							} catch (p) {
								De(p, o);
							}
						}));
			}, 65536);
		}
	}
});
/** @line 40 */
(function eH(e, t, n, r) {
	var l = t.map(te);
	(p &&
		l.forEach((e, n) => {
			e.label = t[n]
				.toString()
				.replace("() => ", "")
				.replaceAll("$.eager(() => ", "$state.eager(")
				.replace(/\$\.get\((.+?)\)/g, (e, t) => t);
		}),
		void r(l));
});
/** @line 45 */
(d, i) => {
	d.label = sync2[i]
		.toString()
		.replace("() => ", "")
		.replaceAll("$.eager(() => ", "$state.eager(")
		.replace(/\$\.get\((.+?)\)/g, (_, id) => id);
};
/** @line 69 */
() => {
	if ((parent.f & DESTROYED) !== 0) {
		return;
	}
	restore(pending3[0].run.get_batch());
	try {
		run3();
	} catch (error) {
		invoke_error_boundary(error, parent);
	} finally {
		unset_context();
	}
};
/** @line 69 */
() => {
	if ((o.f & 16384) === 0) {
		a(s[0].run.get_batch());
		try {
			c();
		} catch (u) {
			De(u, o);
		} finally {
			St();
		}
	}
};
/** @line 89 */
(function run3() {
	if (blockers.some((b) => b.failed)) return;
	if (async2.length === 0) {
		fn(deriveds);
		return;
	}
	var signals = async2.map((fn2) => async_expression(fn2));
	var effect2 = null;
	block(() => {
		for (var s of signals) {
			if (is_uninitialized(s)) {
				get(s);
				return;
			}
		}
		if (effect2 !== null) {
			current_batch.revalidate_branch(effect2);
		} else {
			effect2 = branch(() => {
				try {
					fn([...deriveds, ...signals]);
				} catch (error) {
					invoke_error_boundary(error, parent);
				}
			});
		}
	}, EFFECT_TRANSPARENT);
});
/** @line 89 */
(function c() {
	if (!e.some((d) => d.failed)) {
		if (r.length === 0) {
			n(i);
			return;
		}
		var u = r.map((d) => ds(d)),
			m = null;
		xe(() => {
			for (var d of u)
				if (Vo(d)) {
					R(d);
					return;
				}
			m !== null
				? S.revalidate_branch(m)
				: (m = ie(() => {
						try {
							n([...i, ...u]);
						} catch (p) {
							De(p, o);
						}
					}));
		}, 65536);
	}
});
/** @line 102 */
() => {
	for (var s of signals) {
		if (is_uninitialized(s)) {
			get(s);
			return;
		}
	}
	if (effect2 !== null) {
		current_batch.revalidate_branch(effect2);
	} else {
		effect2 = branch(() => {
			try {
				fn([...deriveds, ...signals]);
			} catch (error) {
				invoke_error_boundary(error, parent);
			}
		});
	}
};
/** @line 102 */
() => {
	for (var d of u)
		if (Vo(d)) {
			R(d);
			return;
		}
	m !== null
		? S.revalidate_branch(m)
		: (m = ie(() => {
				try {
					n([...i, ...u]);
				} catch (p) {
					De(p, o);
				}
			}));
};
/** @line 139 */
(function capture(hydrate_data = false) {
	var previous_effect =
		/** @type {Effect} */
		active_effect;
	var previous_reaction = active_reaction;
	var previous_component_context = component_context;
	var previous_batch =
		/** @type {Batch} */
		current_batch;
	var previous_renderer = custom_renderers_flag ? current_renderer : null;
	if (dev_fallback_default) {
		var previous_dev_stack = dev_stack;
	}
	return function restore(batch = previous_batch) {
		set_active_effect(previous_effect);
		set_active_reaction(previous_reaction);
		set_component_context(previous_component_context);
		set_hydrating_data(hydrate_data);
		if (custom_renderers_flag) {
			set_renderer(previous_renderer);
		}
		if (batch !== null && (previous_effect.f & DESTROYED) === 0) {
			merge_target(batch).activate();
		}
		if (dev_fallback_default) {
			set_reactivity_loss_tracker(null);
			set_dev_stack(previous_dev_stack);
		}
	};
});
/** @line 139 */
(function yr(e = !1) {
	var t = E,
		r = A,
		n = M,
		o = S,
		i = U ? h : null;
	if (_) var s = je;
	return function (f = o) {
		(ce(t),
			Te(r),
			Xt(n),
			pr(e),
			U && us(i),
			f !== null && (t.f & 16384) === 0 && we(f).activate(),
			_ && (wr(null), tn(s)));
	};
});
/** @line 153 */
(function restore(batch = previous_batch) {
	set_active_effect(previous_effect);
	set_active_reaction(previous_reaction);
	set_component_context(previous_component_context);
	set_hydrating_data(hydrate_data);
	if (custom_renderers_flag) {
		set_renderer(previous_renderer);
	}
	if (batch !== null && (previous_effect.f & DESTROYED) === 0) {
		merge_target(batch).activate();
	}
	if (dev_fallback_default) {
		set_reactivity_loss_tracker(null);
		set_dev_stack(previous_dev_stack);
	}
});
/** @line 153 */
(function (f = o) {
	(ce(t),
		Te(r),
		Xt(n),
		pr(e),
		U && us(i),
		f !== null && (t.f & 16384) === 0 && we(f).activate(),
		_ && (wr(null), tn(s)));
});
/** @line 188 */
(async function save(value) {
	var restore = capture(hydrating || hydrating_data);
	var promise = Promise.resolve(value);
	unsave();
	try {
		var resolved = await promise;
	} catch (error) {
		return () => {
			restore();
			restored = true;
			throw error;
		};
	}
	return () => {
		restore();
		restored = true;
		return resolved;
	};
});
/** @line 245 */
(async function track_reactivity_loss(promise) {
	var previous_reactivity_loss_tracker = reactivity_loss_tracker;
	queueMicrotask(() => {
		if (reactivity_loss_tracker === previous_reactivity_loss_tracker) {
			set_reactivity_loss_tracker(null);
		}
	});
	var value = await promise;
	return () => {
		set_reactivity_loss_tracker(previous_reactivity_loss_tracker);
		queueMicrotask(() => {
			if (reactivity_loss_tracker === previous_reactivity_loss_tracker) {
				set_reactivity_loss_tracker(null);
			}
		});
		return value;
	};
});
/** @line 281 */
(async function* for_await_track_reactivity_loss(iterable) {
	const iterator = iterable[Symbol.asyncIterator]?.() ?? iterable[Symbol.iterator]?.();
	if (iterator === void 0) {
		throw new TypeError("value is not async iterable");
	}
	let invoke_return = true;
	try {
		while (true) {
			const { done, value } = (await track_reactivity_loss(iterator.next()))();
			if (done) {
				invoke_return = false;
				break;
			}
			var prev = reactivity_loss_tracker;
			try {
				yield value;
			} catch (e) {
				set_reactivity_loss_tracker(prev);
				if (iterator.return !== void 0) {
					(await track_reactivity_loss(iterator.return()))();
				}
				throw e;
			}
			set_reactivity_loss_tracker(prev);
		}
	} catch (error) {
		invoke_return = false;
		throw error;
	} finally {
		if (invoke_return && iterator.return !== void 0) {
			return (
				/** @type {TReturn} */
				(await track_reactivity_loss(iterator.return()))().value
			);
		}
	}
});
/** @line 331 */
(function unset_context(deactivate_batch = true) {
	restored = false;
	set_hydrating_data(false);
	set_active_effect(null);
	set_active_reaction(null);
	set_component_context(null);
	if (custom_renderers_flag) {
		set_renderer(null);
	}
	if (deactivate_batch) current_batch?.deactivate();
	if (dev_fallback_default) {
		set_reactivity_loss_tracker(null);
		set_dev_stack(null);
	}
});
/** @line 331 */
(function St(e = !0) {
	((Pn = !1),
		pr(!1),
		ce(null),
		Te(null),
		Xt(null),
		U && us(null),
		e && S?.deactivate(),
		_ && (wr(null), tn(null)));
});
/** @line 389 */
(class {
	#batch;
	#adopters;
	static {
		({
			method() {
				if (!merge_target(this.#batch).linked) {
					for (const b of this.#adopters) {
						var target = merge_target(b);
						if (target.linked) this.#batch = target;
					}
				}
				return this.#batch;
			},
		});
	}
});
/** @line 389 */
(class {
	#e;
	#r;
	static {
		({
			method() {
				if (!we(this.#e).linked)
					for (let r of this.#r) {
						var t = we(r);
						t.linked && (this.#e = t);
					}
				return this.#e;
			},
		});
	}
});
/** @line 389 */
(class {
	#n;
	#t;
	static {
		({
			method() {
				if (!e5(this.#n).linked)
					for (let t of this.#t) {
						var e = e5(t);
						e.linked && (this.#n = e);
					}
				return this.#n;
			},
		});
	}
});
/** @line 408 */
(class {
	#invoke;
	#continue;
	#adopters;
	static {
		({
			method(thunks) {
				var active =
					/** @type {Effect} */
					active_effect;
				var promise = Promise.resolve(this.#invoke(thunks[0]));
				var blockers = [new Blocker(this, promise)];
				for (const fn of thunks.slice(1)) {
					promise = promise.then(() => {
						if ((active.f & DESTROYED) !== 0) {
							throw STALE_REACTION;
						}
						try {
							this.restore();
							return this.#invoke(fn);
						} finally {
							unset_context();
							this.#continue();
						}
					});
					blockers.push(new Blocker(this, promise));
				}
				promise = promise
					.catch((error) => {
						if ((active.f & DESTROYED) === 0) {
							this.restore();
							try {
								invoke_error_boundary(error, active);
							} finally {
								unset_context();
							}
						}
					})
					.finally(() => this.#continue());
				async_effect(() => {
					var batch =
						/** @type {Batch} */
						current_batch;
					this.#adopters.add(batch);
					var decrement_pending = increment_pending();
					promise.finally(() => {
						var target = merge_target(batch);
						if (target.linked && (active.f & DESTROYED) === 0) {
							target.revalidate_branch(active);
						}
						decrement_pending();
						this.running = false;
					});
				});
				return blockers;
			},
		});
	}
});
/** @line 408 */
(class {
	#o;
	#i;
	#r;
	static {
		({
			method(t) {
				var r = E,
					n = Promise.resolve(this.#o(t[0])),
					o = [new Ho(this, n)];
				for (let i of t.slice(1))
					((n = n.then(() => {
						if ((r.f & 16384) !== 0) throw Ir;
						try {
							return (this.restore(), this.#o(i));
						} finally {
							(St(), this.#i());
						}
					})),
						o.push(new Ho(this, n)));
				return (
					(n = n
						.catch((i) => {
							if ((r.f & 16384) === 0) {
								this.restore();
								try {
									De(i, r);
								} finally {
									St();
								}
							}
						})
						.finally(() => this.#i())),
					Uo(() => {
						var i = S;
						this.#r.add(i);
						var s = Bo();
						n.finally(() => {
							var a = we(i);
							(a.linked && (r.f & 16384) === 0 && a.revalidate_branch(r), s(), (this.running = !1));
						});
					}),
					o
				);
			},
		});
	}
});
/** @line 415 */
(class {
	#invoke;
	#continue;
	static {
		() => {
			if ((active.f & DESTROYED) !== 0) {
				throw STALE_REACTION;
			}
			try {
				this.restore();
				return this.#invoke(fn);
			} finally {
				unset_context();
				this.#continue();
			}
		};
	}
});
/** @line 415 */
(class {
	#o;
	#i;
	static {
		() => {
			if ((r.f & 16384) !== 0) throw Ir;
			try {
				return (this.restore(), this.#o(i));
			} finally {
				(St(), this.#i());
			}
		};
	}
});
/** @line 436 */
(error) => {
	if ((active.f & DESTROYED) === 0) {
		this.restore();
		try {
			invoke_error_boundary(error, active);
		} finally {
			unset_context();
		}
	}
};
/** @line 436 */
(i) => {
	if ((r.f & 16384) === 0) {
		this.restore();
		try {
			De(i, r);
		} finally {
			St();
		}
	}
};
/** @line 450 */
(class {
	#adopters;
	static {
		() => {
			var batch =
				/** @type {Batch} */
				current_batch;
			this.#adopters.add(batch);
			var decrement_pending = increment_pending();
			promise.finally(() => {
				var target = merge_target(batch);
				if (target.linked && (active.f & DESTROYED) === 0) {
					target.revalidate_branch(active);
				}
				decrement_pending();
				this.running = false;
			});
		};
	}
});
/** @line 450 */
(class {
	#r;
	static {
		() => {
			var i = S;
			this.#r.add(i);
			var s = Bo();
			n.finally(() => {
				var a = we(i);
				(a.linked && (r.f & 16384) === 0 && a.revalidate_branch(r), s(), (this.running = !1));
			});
		};
	}
});
/** @line 456 */
() => {
	var target = merge_target(batch);
	if (target.linked && (active.f & DESTROYED) === 0) {
		target.revalidate_branch(active);
	}
	decrement_pending();
	this.running = false;
};
/** @line 456 */
() => {
	var a = we(i);
	(a.linked && (r.f & 16384) === 0 && a.revalidate_branch(r), s(), (this.running = !1));
};
/** @line 509 */
({
	method(run3, promise) {
		this.run = run3;
		this.promise = promise
			.catch(() => {
				this.failed = true;
			})
			.finally(() => {
				this.settled = true;
				unset_context();
			});
	},
});
/** @line 509 */
({
	method(t, r) {
		((this.run = t),
			(this.promise = r
				.catch(() => {
					this.failed = !0;
				})
				.finally(() => {
					((this.settled = !0), St());
				})));
	},
});
/** @line 541 */
(function increment_pending() {
	var effect2 =
		/** @type {Effect} */
		active_effect;
	var boundary2 = effect2.b;
	var batch = merge_target(
		/** @type {Batch} */
		current_batch,
	);
	batch.increment(effect2);
	boundary2?.update_effect_pending(1);
	return () => {
		boundary2?.update_effect_pending(-1);
		merge_target(batch).decrement(effect2);
	};
});
/** @line 541 */
(function Bo() {
	var e = E,
		t = e.b,
		r = we(S);
	return (
		r.increment(e),
		t?.update_effect_pending(1),
		() => {
			(t?.update_effect_pending(-1), we(r).decrement(e));
		}
	);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/batch.js
 * @license MIT
 */
/** @line 102 */
(function push_teardown_context(values) {
	var context = (teardown_context = {
		reverted_values: new Map(teardown_context?.reverted_values),
		derived_cache: null,
		parent: teardown_context,
	});
	for (const [source2, value] of values ?? []) context.reverted_values.set(source2, value);
	return context;
});
/** @line 119 */
(function teardown_write(source2) {
	for (var context = teardown_context; context !== null; context = context.parent) {
		context.reverted_values.delete(source2);
		context.derived_cache?.clear();
	}
});
/** @line 119 */
(function so(e) {
	for (var t = H; t !== null; t = t.parent) (t.reverted_values.delete(e), t.derived_cache?.clear());
});
/** @line 119 */
(function ec(e) {
	for (var t = ef; null !== t; t = t.parent)
		(t.reverted_values.delete(e), t.derived_cache?.clear());
});
/** @line 239 */
(function enqueue_detached_root(effect2) {
	for (let i = active_version_stack.length - 1; i >= 0; i--) {
		if (effect2.wv >= active_version_stack[i]) {
			active_roots_stack[i].push(effect2);
		}
	}
});
/** @line 239 */
(function Ni(e) {
	for (let t = rn.length - 1; t >= 0; t--) e.wv >= rn[t] && to[t].push(e);
});
/** @line 388 */
({
	method() {
		if (last_batch === null) {
			first_batch = last_batch = this;
		} else {
			last_batch.next = this;
			this.prev = last_batch;
		}
		last_batch = this;
	},
});
/** @line 388 */
({
	method() {
		(Rt === null ? (K = Rt = this) : ((Rt.next = this), (this.prev = Rt)), (Rt = this));
	},
});
/** @line 388 */
({
	method() {
		(null === eo ? (es = eo = this) : ((eo.next = this), (this.prev = eo)), (eo = this));
	},
});
/** @line 399 */
(class {
	#pending;
	static {
		({
			method() {
				if (!async_mode_flag) return false;
				if (this.is_fork) return true;
				if (this.#pending !== null) {
					for (const effect2 of this.#pending.keys()) {
						if (this.is_blocked_by(effect2)) {
							return true;
						}
					}
				}
				return false;
			},
		});
	}
});
/** @line 399 */
(class {
	#e;
	static {
		({
			method() {
				if (!d) return !1;
				if (this.is_fork) return !0;
				if (this.#e !== null) {
					for (let t of this.#e.keys()) if (this.is_blocked_by(t)) return !0;
				}
				return !1;
			},
		});
	}
});
/** @line 420 */
(class {
	#skipped_branches;
	#unskipped_branches;
	static {
		({
			method(effect2) {
				if (this.#skipped_branches?.has(effect2)) return true;
				if (this.#unskipped_branches?.has(effect2)) return false;
				if ((effect2.f & EFFECT_OFFSCREEN) !== 0) return true;
				for (var i = this.folded.length - 1; i >= 0; i--) {
					var batch = this.folded[i];
					if (batch.#skipped_branches?.has(effect2)) return true;
					if (batch.#unskipped_branches?.has(effect2)) return false;
				}
				return false;
			},
		});
	}
});
/** @line 420 */
(class {
	#n;
	#f;
	static {
		({
			method(t) {
				if (this.#n?.has(t)) return !0;
				if (this.#f?.has(t)) return !1;
				if ((t.f & 268435456) !== 0) return !0;
				for (var r = this.folded.length - 1; r >= 0; r--) {
					var n = this.folded[r];
					if (n.#n?.has(t)) return !0;
					if (n.#f?.has(t)) return !1;
				}
				return !1;
			},
		});
	}
});
/** @line 439 */
(class {
	#_;
	static {
		({
			method(t) {
				for (var r = t; r !== null; r = r.parent) if (this.#_(r)) return !0;
				return !1;
			},
		});
	}
});
/** @line 439 */
(class {
	#c;
	static {
		({
			method(e) {
				for (var t = e; null !== t; t = t.parent) if (this.#c(t)) return !0;
				return !1;
			},
		});
	}
});
/** @line 456 */
(class {
	#skips;
	static {
		({
			method(effect2, root = null) {
				if (!async_mode_flag) return false;
				for (
					var e =
						/** @type {Effect | null} */
						effect2;
					e !== null && e !== root;
					e = e.parent
				) {
					if (this.#skips(e)) return false;
					if (
						(e.f & (BOUNDARY_EFFECT | DESTROYED)) === BOUNDARY_EFFECT &&
						/** @type {Boundary} */
						e.b.is_pending
					) {
						return false;
					}
				}
				return e === root;
			},
		});
	}
});
/** @line 456 */
(class {
	#_;
	static {
		({
			method(t, r = null) {
				if (!d) return !1;
				for (var n = t; n !== null && n !== r; n = n.parent)
					if (this.#_(n) || ((n.f & 16512) === 128 && n.b.is_pending)) return !1;
				return n === r;
			},
		});
	}
});
/** @line 479 */
(class {
	#skips;
	#committed;
	#pending;
	static {
		({
			method(root) {
				if (!async_mode_flag) return true;
				for (
					var e =
						/** @type {Effect | null} */
						root;
					e !== null;
					e = e.parent
				) {
					if ((e.f & (INERT | DESTROYED)) !== 0 || this.#skips(e)) return false;
				}
				for (var b = first_batch; b !== null; b = b.next) {
					if ((b !== this && !b.#committed) || b.#pending === null) continue;
					for (const effect2 of b.#pending.keys()) {
						if (this.is_blocked_by(effect2, root)) {
							return false;
						}
					}
				}
				return true;
			},
		});
	}
});
/** @line 479 */
(class {
	#_;
	#d;
	#e;
	static {
		({
			method(t) {
				if (!d) return !0;
				for (var r = t; r !== null; r = r.parent) if ((r.f & 24576) !== 0 || this.#_(r)) return !1;
				for (var n = K; n !== null; n = n.next)
					if (!((n !== this && !n.#d) || n.#e === null)) {
						for (let o of n.#e.keys()) if (this.is_blocked_by(o, t)) return !1;
					}
				return !0;
			},
		});
	}
});
/** @line 512 */
(class {
	#skipped_branches;
	#unskipped_branches;
	static {
		({
			method(effect2) {
				if (
					this.#skipped_branches?.delete(effect2) ||
					(!this.#unskipped_branches?.has(effect2) &&
						((effect2.f & EFFECT_OFFSCREEN) !== 0 ||
							(async_mode_flag &&
								this.folded.some((batch) => batch.#skipped_branches?.has(effect2)))))
				) {
					this.revalidate_branch(effect2);
				}
				(this.#unskipped_branches ??= /* @__PURE__ */ new Set()).add(effect2);
			},
		});
	}
});
/** @line 512 */
(class {
	#n;
	#f;
	static {
		({
			method(t) {
				((this.#n?.delete(t) ||
					(!this.#f?.has(t) &&
						((t.f & 268435456) !== 0 || (d && this.folded.some((r) => r.#n?.has(t)))))) &&
					this.revalidate_branch(t),
					(this.#f ??= new Set()).add(t));
			},
		});
	}
});
/** @line 550 */
(class {
	#skips;
	static {
		({
			method(effect2) {
				for (var e = effect2.first; e !== null; e = e.next) {
					var flags2 = e.f;
					if ((flags2 & (DESTROYED | INERT)) === 0 && !this.#skips(e)) {
						if ((flags2 & (BRANCH_EFFECT | ROOT_EFFECT | EAGER_EFFECT)) === 0 && e.fn !== null) {
							this.schedule(e, MAYBE_DIRTY);
						}
						this.revalidate_branch(e);
					}
				}
			},
		});
	}
});
/** @line 550 */
(class {
	#_;
	static {
		({
			method(t) {
				for (var r = t.first; r !== null; r = r.next) {
					var n = r.f;
					(n & 24576) === 0 &&
						!this.#_(r) &&
						((n & 131168) === 0 && r.fn !== null && this.schedule(r, 4096),
						this.revalidate_branch(r));
				}
			},
		});
	}
});
/** @line 574 */
(class {
	#scheduled;
	static {
		({
			method(version) {
				var roots = [];
				for (const effect2 of this.#scheduled) {
					if (
						(effect2.f & (DESTROYED | INERT)) !== 0 ||
						(effect2.f & (DIRTY | MAYBE_DIRTY)) === 0
					) {
						continue;
					}
					var e = effect2;
					var covered = false;
					while (e.parent !== null) {
						e = e.parent;
						var flags2 = e.f;
						if ((flags2 & (ROOT_EFFECT | BRANCH_EFFECT)) !== 0) {
							if (e.wv === version) {
								covered = true;
								break;
							}
							e.wv = version;
						}
					}
					if (!covered) {
						roots.push(e);
					}
				}
				this.#scheduled = [];
				return roots;
			},
		});
	}
});
/** @line 574 */
(class {
	#t;
	static {
		({
			method(t) {
				var r = [];
				for (let s of this.#t)
					if (!((s.f & 24576) !== 0 || (s.f & 6144) === 0)) {
						for (var n = s, o = !1; n.parent !== null;) {
							n = n.parent;
							var i = n.f;
							if ((i & 96) !== 0) {
								if (n.wv === t) {
									o = !0;
									break;
								}
								n.wv = t;
							}
						}
						o || r.push(n);
					}
				return ((this.#t = []), r);
			},
		});
	}
});
/** @line 631 */
(class {
	#pending;
	#decremented;
	#revalidate;
	#unprocessed;
	#add;
	#scheduled;
	#unlink;
	#resolve;
	#traverse;
	#is_deferred;
	#defer_effects;
	#merge;
	#skipped_branches;
	#find_earlier_batch;
	#release_records;
	#run_callbacks;
	#commit_callbacks;
	#deferred;
	static {
		({
			method() {
				current_batch = processing_batch = this;
				if (this.#pending !== null && this.#decremented.length > 0) {
					for (const effect2 of this.#decremented) {
						var count = this.#pending.get(effect2) ?? 0;
						if (count <= 1) {
							this.#pending.delete(effect2);
						} else {
							this.#pending.set(effect2, count - 1);
						}
					}
					this.#decremented.length = 0;
				}
				teardown_context?.derived_cache?.clear();
				if (async_mode_flag && this.started && last_processed !== this.id) {
					this.#revalidate(this.current.keys());
				}
				this.started = true;
				last_processed = this.id;
				if (this.#unprocessed !== null) {
					for (const [e, status] of this.#unprocessed) this.#add(e, status);
					this.#unprocessed.clear();
				}
				if (dev_fallback_default) {
					for (const value of this.current.keys()) {
						source_stacks.add(value);
					}
				}
				this.activate();
				var effects = (collected_effects = []);
				var render_effects = [];
				var updates = (legacy_updates = []);
				var first_version = traversal_version + 1;
				while (this.#scheduled.length > 0) {
					if (flush_count++ > 1e3) {
						this.#unlink();
						infinite_loop_guard();
					}
					var version = ++traversal_version;
					var roots = this.#resolve(version);
					active_roots_stack.push(roots);
					active_version_stack.push(version);
					try {
						for (let i2 = 0; i2 < roots.length; i2++) {
							var root = roots[i2];
							if ((root.f & DESTROYED) !== 0) continue;
							this.#traverse(root, effects, render_effects, version);
						}
					} catch (e) {
						const is_deferred = this.#is_deferred();
						if (is_deferred) {
							this.#defer_effects(render_effects);
							this.#defer_effects(effects);
							this.#defer_effects(this.#scheduled);
							this.#defer_effects(updates);
						} else {
							for (const effect2 of this.#scheduled) {
								set_signal_status(effect2, 0);
							}
							for (const effect2 of updates) {
								set_signal_status(effect2, 0);
							}
						}
						this.#scheduled = [];
						for (const root2 of roots) {
							reset_branch(root2, 0);
						}
						if (!is_deferred) this.discard();
						throw e;
					} finally {
						active_roots_stack.pop();
						active_version_stack.pop();
					}
					if (this.#scheduled.length > 0) {
						for (const effect2 of render_effects) this.#scheduled.push(effect2);
						for (const effect2 of effects) this.#scheduled.push(effect2);
						render_effects.length = 0;
						effects.length = 0;
					}
				}
				current_batch = null;
				if (updates.length > 0) {
					var batch = _Batch.ensure();
					for (const e of updates) {
						if ((e.f & (DIRTY | MAYBE_DIRTY)) !== 0) batch.schedule(e, MAYBE_DIRTY);
					}
				}
				collected_effects = null;
				legacy_updates = null;
				if (this.merge_requests !== null && this.merge_requests.size > 0) {
					const sorted = Array.from(this.merge_requests, merge_target)
						.filter((batch2) => batch2 !== this && batch2.linked && !batch2.is_fork)
						.sort((a, b) => a.id - b.id);
					this.merge_requests.clear();
					if (sorted.length > 0) {
						this.#defer_effects(render_effects);
						this.#defer_effects(effects);
						var target = this;
						var i = sorted.length;
						while (i--) {
							var earlier = sorted[i];
							if (earlier === target) continue;
							earlier.#merge(target);
							target = earlier;
						}
						return target;
					}
				}
				if (async_mode_flag && this.#is_deferred()) {
					this.#defer_effects(render_effects);
					this.#defer_effects(effects);
					if (this.#skipped_branches !== null) {
						for (const e of this.#skipped_branches) {
							reset_branch(e, first_version);
						}
					}
					if (updates.length > 0) {
						return (
							/** @type {Batch} */
							/** @type {unknown} */
							current_batch
						);
					}
					return null;
				}
				const earlier_batch = this.#find_earlier_batch();
				if (earlier_batch) {
					this.#defer_effects(render_effects);
					this.#defer_effects(effects);
					earlier_batch.#merge(this);
					return earlier_batch;
				}
				if (async_mode_flag && pending_boundaries.size > 0) {
					for (const boundary2 of pending_boundaries) {
						if (boundary2.is_ready(this)) {
							boundary2.reveal();
							boundary2.queue_effects(effects);
						}
					}
				}
				this.#release_records(true);
				this.#run_callbacks(this.#commit_callbacks);
				var was_flushing_effects = is_flushing_effects;
				var previous_captured_writes = captured_writes;
				try {
					is_flushing_effects = true;
					var earlier_writes = flush_queued_effects(render_effects);
					if (custom_renderers_flag && before_effects !== null) {
						before_effects();
					}
					flush_queued_effects(effects, earlier_writes);
				} finally {
					is_flushing_effects = was_flushing_effects;
					captured_writes = previous_captured_writes;
				}
				this.#deferred?.resolve();
				var next_batch =
					/** @type {Batch | null} */
					/** @type {unknown} */
					current_batch;
				if (!this.#pending?.size && (this.#scheduled.length === 0 || next_batch !== null)) {
					this.#unlink();
				}
				if (async_mode_flag) {
					this.commit_writes();
				}
				if (next_batch !== null) {
					if (teardown_context !== null) {
						for (const [source2, snapshot2] of teardown_context.reverted_values) {
							if (next_batch.previous.get(source2)?.wv !== snapshot2.wv) {
								teardown_context.reverted_values.delete(source2);
							}
						}
					}
				}
				return next_batch;
			},
		});
	}
});
/** @line 631 */
(class {
	#e;
	#a;
	#p;
	#i;
	#b;
	#t;
	#w;
	#h;
	#v;
	#m;
	#u;
	#$;
	#n;
	#g;
	#S;
	#T;
	#o;
	#r;
	static {
		({
			method() {
				if (((E = Jr = this), this.#e !== null && this.#a.length > 0)) {
					for (let p of this.#a) {
						var t = this.#e.get(p) ?? 0;
						t <= 1 ? this.#e.delete(p) : this.#e.set(p, t - 1);
					}
					this.#a.length = 0;
				}
				if (
					(H?.derived_cache?.clear(),
					d && this.started && en !== this.id && this.#p(this.current.keys()),
					(this.started = !0),
					(en = this.id),
					this.#i !== null)
				) {
					for (let [p, R] of this.#i) this.#b(p, R);
					this.#i.clear();
				}
				if (f) for (let p of this.current.keys()) vr.add(p);
				this.activate();
				for (var r = (Ot = []), n = [], o = (jt = []), i = Si + 1; this.#t.length > 0;) {
					Ti++ > 1e3 && (this.#w(), Ys());
					var s = ++Si,
						a = this.#h(s);
					(to.push(a), rn.push(s));
					try {
						for (let p = 0; p < a.length; p++) {
							var u = a[p];
							(u.f & 16384) === 0 && this.#v(u, r, n, s);
						}
					} catch (p) {
						let R = this.#m();
						if (R) (this.#u(n), this.#u(r), this.#u(this.#t), this.#u(o));
						else {
							for (let O of this.#t) F(O, 0);
							for (let O of o) F(O, 0);
						}
						this.#t = [];
						for (let O of a) no(O, 0);
						throw (R || this.discard(), p);
					} finally {
						(to.pop(), rn.pop());
					}
					if (this.#t.length > 0) {
						for (let p of n) this.#t.push(p);
						for (let p of r) this.#t.push(p);
						((n.length = 0), (r.length = 0));
					}
				}
				if (((E = null), o.length > 0)) {
					var _ = e.ensure();
					for (let p of o) (p.f & 6144) !== 0 && _.schedule(p, 4096);
				}
				if (
					((Ot = null), (jt = null), this.merge_requests !== null && this.merge_requests.size > 0)
				) {
					let p = Array.from(this.merge_requests, kt)
						.filter((R) => R !== this && R.linked && !R.is_fork)
						.sort((R, O) => R.id - O.id);
					if ((this.merge_requests.clear(), p.length > 0)) {
						(this.#u(n), this.#u(r));
						for (var m = this, h = p.length; h--;) {
							var A = p[h];
							A !== m && (A.#$(m), (m = A));
						}
						return m;
					}
				}
				if (d && this.#m()) {
					if ((this.#u(n), this.#u(r), this.#n !== null)) for (let p of this.#n) no(p, i);
					return o.length > 0 ? E : null;
				}
				let l = this.#g();
				if (l) return (this.#u(n), this.#u(r), l.#$(this), l);
				if (d && gt.size > 0)
					for (let p of gt) p.is_ready(this) && (p.reveal(), p.queue_effects(r));
				(this.#S(!0), this.#T(this.#o));
				var c = tn,
					g = Gt;
				try {
					tn = !0;
					var b = Ai(n);
					(I && ki !== null && ki(), Ai(r, b));
				} finally {
					((tn = c), (Gt = g));
				}
				this.#r?.resolve();
				var T = E;
				if (
					(!this.#e?.size && (this.#t.length === 0 || T !== null) && this.#w(),
					d && this.commit_writes(),
					T !== null && H !== null)
				)
					for (let [p, R] of H.reverted_values)
						T.previous.get(p)?.wv !== R.wv && H.reverted_values.delete(p);
				return T;
			},
		});
	}
});
/** @line 906 */
({
	method(sources) {
		if (!async_mode_flag) return;
		var values = new Set(sources);
		var effects = /* @__PURE__ */ new Set();
		for (const value of values) {
			var reactions = value.reactions;
			if (reactions === null) continue;
			for (const reaction of reactions) {
				var flags2 = reaction.f;
				if ((flags2 & DERIVED) !== 0) {
					if ((flags2 & (DIRTY | MAYBE_DIRTY)) === 0) set_signal_status(reaction, MAYBE_DIRTY);
					values.add(
						/** @type {Derived} */
						reaction,
					);
					continue;
				}
				var effect2 =
					/** @type {Effect} */
					reaction;
				if (effects.has(effect2)) continue;
				effects.add(effect2);
				if (
					(flags2 & (EAGER_EFFECT | INERT | DESTROYED)) === 0 && // branches that this batch skips don't exist in its view of the world
					!this.is_skipped(effect2)
				) {
					this.schedule(effect2, MAYBE_DIRTY);
				}
			}
		}
	},
});
/** @line 906 */
({
	method(t) {
		if (d) {
			var r = new Set(t),
				n = new Set();
			for (let a of r) {
				var o = a.reactions;
				if (o !== null)
					for (let u of o) {
						var i = u.f;
						if ((i & 2) !== 0) {
							((i & 6144) === 0 && F(u, 4096), r.add(u));
							continue;
						}
						var s = u;
						n.has(s) ||
							(n.add(s), (i & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, 4096));
					}
			}
		}
	},
});
/** @line 952 */
(class {
	#skips;
	static {
		({
			method(root, effects, render_effects, version) {
				root.wv = version - 1;
				var effect2 = root.first;
				while (effect2 !== null) {
					var flags2 = effect2.f;
					var is_branch = (flags2 & (BRANCH_EFFECT | ROOT_EFFECT)) !== 0;
					var is_skippable_branch = is_branch && effect2.wv < version;
					var skip =
						is_skippable_branch || (flags2 & (INERT | EAGER_EFFECT)) !== 0 || this.#skips(effect2);
					if (!skip && effect2.fn !== null) {
						if (is_branch) {
							if ((flags2 & ROOT_EFFECT) !== 0) {
								effect2.wv = version - 1;
							}
						} else if ((flags2 & EFFECT) !== 0) {
							effects.push(effect2);
						} else if (
							(async_mode_flag && (flags2 & (BLOCK_EFFECT | ASYNC)) === 0) ||
							(flags2 & EFFECT_POST_COMMIT) !== 0
						) {
							render_effects.push(effect2);
						} else if (is_dirty(effect2)) {
							update_effect(effect2);
						}
						var child2 = effect2.first;
						if (child2 !== null) {
							effect2 = child2;
							continue;
						}
					}
					while (effect2 !== null) {
						var next2 = effect2.next;
						if (next2 !== null) {
							effect2 = next2;
							break;
						}
						effect2 = effect2.parent;
					}
				}
			},
		});
	}
});
/** @line 952 */
(class {
	#_;
	static {
		({
			method(t, r, n, o) {
				t.wv = o - 1;
				for (var i = t.first; i !== null;) {
					var s = i.f,
						a = (s & 96) !== 0,
						u = a && i.wv < o,
						_ = u || (s & 139264) !== 0 || this.#_(i);
					if (!_ && i.fn !== null) {
						a
							? (s & 64) !== 0 && (i.wv = o - 1)
							: (s & 4) !== 0
								? r.push(i)
								: (d && (s & 4194320) === 0) || (s & 1048576) !== 0
									? n.push(i)
									: Ke(i) && Xe(i);
						var m = i.first;
						if (m !== null) {
							i = m;
							continue;
						}
					}
					for (; i !== null;) {
						var h = i.next;
						if (h !== null) {
							i = h;
							break;
						}
						i = i.parent;
					}
				}
			},
		});
	}
});
/** @line 1012 */
(class {
	#intersects;
	static {
		({
			method() {
				for (var batch = this.prev; batch !== null; batch = batch.prev) {
					if (!batch.is_fork && this.#intersects(batch)) return batch;
				}
				return null;
			},
		});
	}
});
/** @line 1012 */
(class {
	#E;
	static {
		({
			method() {
				for (var t = this.prev; t !== null; t = t.prev) if (!t.is_fork && this.#E(t)) return t;
				return null;
			},
		});
	}
});
/** @line 1036 */
(class {
	#scheduled;
	#pending;
	#decremented;
	#unprocessed;
	#add_dirty_effect;
	#unlink;
	static {
		({
			method(batch) {
				if (dev_fallback_default) {
					invariant(batch.#scheduled.length === 0, "Batch has scheduled effects");
				}
				if (batch.merge_requests !== null) {
					for (const target of batch.merge_requests)
						(this.merge_requests ??= /* @__PURE__ */ new Set()).add(target);
					batch.merge_requests.clear();
				}
				for (const [source2, entry] of batch.current) {
					if (!this.previous.has(source2)) {
						const previous = batch.previous.get(source2);
						if (previous) this.previous.set(source2, previous);
					}
					this.current.set(source2, entry);
				}
				if (async_mode_flag && batch.async_deriveds !== null) {
					this.async_deriveds ??= /* @__PURE__ */ new Map();
					for (const [effect2, deferred2] of batch.async_deriveds) {
						const d = this.async_deriveds.get(effect2);
						if (d && d !== deferred2) deferred2.promise.then(d.resolve, d.reject);
						this.async_deriveds.set(effect2, deferred2);
					}
				}
				for (const [reaction, record] of batch.records ?? []) {
					if ((reaction.f & BLOCK_EFFECT) === 0) {
						var replaced = this.records?.get(reaction);
						(this.records ??= /* @__PURE__ */ new Map()).set(reaction, record);
						batch.records?.delete(reaction);
						abort_record(reaction, replaced);
					}
				}
				if (async_mode_flag) batch.async_deriveds?.clear();
				if (async_mode_flag && batch.#pending !== null) {
					this.#pending ??= /* @__PURE__ */ new Map();
					for (const [effect2, count] of batch.#pending) {
						this.#pending.set(effect2, (this.#pending.get(effect2) ?? 0) + count);
					}
					batch.#pending.clear();
				}
				if (batch.#decremented.length > 0) {
					for (const effect2 of batch.#decremented) {
						this.#decremented.push(effect2);
					}
					batch.#decremented.length = 0;
				}
				if (batch.#unprocessed !== null) {
					for (const [effect2, status] of batch.#unprocessed) {
						this.#add_dirty_effect(effect2, status);
					}
					batch.#unprocessed.clear();
				}
				const discard = () => batch.discard();
				this.oncommit(discard);
				this.ondiscard(discard);
				batch.merged = this;
				batch.#unlink();
			},
		});
	}
});
/** @line 1036 */
(class {
	#t;
	#e;
	#a;
	#i;
	#y;
	#w;
	static {
		({
			method(t) {
				if (
					(f && qr(t.#t.length === 0, "Batch has scheduled effects"), t.merge_requests !== null)
				) {
					for (let o of t.merge_requests) (this.merge_requests ??= new Set()).add(o);
					t.merge_requests.clear();
				}
				for (let [o, i] of t.current) {
					if (!this.previous.has(o)) {
						let s = t.previous.get(o);
						s && this.previous.set(o, s);
					}
					this.current.set(o, i);
				}
				if (d && t.async_deriveds !== null) {
					this.async_deriveds ??= new Map();
					for (let [o, i] of t.async_deriveds) {
						let s = this.async_deriveds.get(o);
						(s && s !== i && i.promise.then(s.resolve, s.reject), this.async_deriveds.set(o, i));
					}
				}
				for (let [o, i] of t.records ?? [])
					if ((o.f & 16) === 0) {
						var r = this.records?.get(o);
						((this.records ??= new Map()).set(o, i), t.records?.delete(o), hr(o, r));
					}
				if ((d && t.async_deriveds?.clear(), d && t.#e !== null)) {
					this.#e ??= new Map();
					for (let [o, i] of t.#e) this.#e.set(o, (this.#e.get(o) ?? 0) + i);
					t.#e.clear();
				}
				if (t.#a.length > 0) {
					for (let o of t.#a) this.#a.push(o);
					t.#a.length = 0;
				}
				if (t.#i !== null) {
					for (let [o, i] of t.#i) this.#y(o, i);
					t.#i.clear();
				}
				let n = () => t.discard();
				(this.oncommit(n), this.ondiscard(n), (t.merged = this), t.#w());
			},
		});
	}
});
/** @line 1126 */
(class {
	#unprocessed;
	static {
		({
			method(effect2, status) {
				if (status === DIRTY || this.#unprocessed?.get(effect2) !== DIRTY) {
					(this.#unprocessed ??= /* @__PURE__ */ new Map()).set(effect2, status);
				}
			},
		});
	}
});
/** @line 1126 */
(class {
	#i;
	static {
		({
			method(t, r) {
				(r === 2048 || this.#i?.get(t) !== 2048) && (this.#i ??= new Map()).set(t, r);
			},
		});
	}
});
/** @line 1135 */
(class {
	#add_dirty_effect;
	static {
		({
			method(effects) {
				for (var i = 0; i < effects.length; i += 1) {
					var effect2 = effects[i];
					var status = effect2.f & (DIRTY | MAYBE_DIRTY);
					if (status !== 0) {
						this.#add_dirty_effect(effect2, effect2.dv === null ? MAYBE_DIRTY : status);
						set_signal_status(effect2, 0);
					}
				}
			},
		});
	}
});
/** @line 1135 */
(class {
	#y;
	static {
		({
			method(t) {
				for (var r = 0; r < t.length; r += 1) {
					var n = t[r],
						o = n.f & 6144;
					o !== 0 && (this.#y(n, n.dv === null ? 4096 : o), F(n, 0));
				}
			},
		});
	}
});
/** @line 1162 */
({
	method(source2, value, same, error = false, updated_during_traversal = null) {
		var previous = this.previous.get(source2);
		var later = later_writer(this, source2);
		if (previous === void 0) {
			previous = later?.previous.get(source2);
			if (
				previous === void 0 &&
				(source2.v !== UNINITIALIZED || (source2.f & (DERIVED | ASYNC)) === 0)
			) {
				previous = {
					v: source2.v,
					wv: source2.wv,
					e: (source2.f & ERROR_VALUE) !== 0,
					assigned: (source2.f & ASSIGNED) !== 0,
				};
			}
			if (previous !== void 0) this.previous.set(source2, previous);
		}
		if (is_destroying_effect) {
			teardown_write(source2);
		} else if (previous !== void 0) {
			teardown_context?.reverted_values.set(source2, previous);
			teardown_context?.derived_cache?.clear();
		}
		var entry = {
			v: value,
			wv: same ? source2.wv : increment_write_version(),
			e: error,
			// a write to a derived is an assignment
			assigned: (source2.f & DERIVED) !== 0,
			async: (source2.f & ASYNC) !== 0,
		};
		this.current.set(source2, entry);
		if (is_flushing_effects) {
			(captured_writes ??= /* @__PURE__ */ new Set()).add(source2);
		}
		batch_values?.set(source2, entry);
		if (same) invalidate_derived_checks();
		view_cache?.delete(
			/** @type {Derived} */
			source2,
		);
		if (!this.is_fork && later !== null) later.previous.set(source2, entry);
		if (!this.is_fork && !same && later === null) {
			apply(source2, entry);
		}
		if (!same) {
			seen = null;
			count_deps = 0;
			this.mark(source2, DIRTY, updated_during_traversal);
			seen = null;
			if (
				dev_fallback_default &&
				eager_effects_used &&
				eager_effects.size > 0 &&
				eager_effects_deferred === 0
			) {
				flush_eager_effects();
			}
		}
	},
});
/** @line 1162 */
({
	method(t, r, n, o = !1, i = null) {
		var s = this.previous.get(t),
			a = Ci(this, t);
		(s === void 0 &&
			((s = a?.previous.get(t)),
			s === void 0 &&
				(t.v !== q || (t.f & 4194306) === 0) &&
				(s = { v: t.v, wv: t.wv, e: (t.f & 8388608) !== 0, assigned: (t.f & 67108864) !== 0 }),
			s !== void 0 && this.previous.set(t, s)),
			de ? so(t) : s !== void 0 && (H?.reverted_values.set(t, s), H?.derived_cache?.clear()));
		var u = {
			v: r,
			wv: n ? t.wv : xr(),
			e: o,
			assigned: (t.f & 2) !== 0,
			async: (t.f & 4194304) !== 0,
		};
		(this.current.set(t, u),
			tn && (Gt ??= new Set()).add(t),
			k?.set(t, u),
			n && wr(),
			ge?.delete(t),
			!this.is_fork && a !== null && a.previous.set(t, u),
			!this.is_fork && !n && a === null && Oi(t, u),
			n ||
				((Ct = null),
				(Qn = 0),
				this.mark(t, 2048, i),
				(Ct = null),
				f && oo && We.size > 0 && ln === 0 && un()));
	},
});
/** @line 1254 */
(class {
	#process;
	#decrement_queued;
	static {
		({
			method() {
				var context = push_teardown_context(this.previous);
				try {
					this.#process();
					if (async_mode_flag && rebases.size > 0) {
						for (const batch of rebases) {
							rebases.delete(batch);
							if (batch.linked && !batch.#decrement_queued) {
								batch.#process();
							}
						}
					}
				} finally {
					flush_count = 0;
					last_scheduled_effect = null;
					collected_effects = null;
					legacy_updates = null;
					teardown_context = context.parent;
					this.deactivate();
					if (dev_fallback_default) {
						for (const source2 of source_stacks) {
							source2.updated = null;
						}
						source_stacks.clear();
					}
				}
			},
		});
	}
});
/** @line 1254 */
(class {
	#l;
	#c;
	static {
		({
			method() {
				var t = mr(this.previous);
				try {
					if ((this.#l(), d && Qr.size > 0))
						for (let r of Qr) (Qr.delete(r), r.linked && !r.#c && r.#l());
				} finally {
					if (
						((Ti = 0), (eo = null), (Ot = null), (jt = null), (H = t.parent), this.deactivate(), f)
					) {
						for (let r of vr) r.updated = null;
						vr.clear();
					}
				}
			},
		});
	}
});
/** @line 1254 */
(class {
	#h;
	static {
		({
			method() {
				var e = ed(this.previous);
				try {
					this.#h();
				} finally {
					if (
						((eb = 0), (e_ = null), (em = null), (ey = null), (ef = e.parent), this.deactivate(), s)
					) {
						for (let e of ek) e.updated = null;
						ek.clear();
					}
				}
			},
		});
	}
});
/** @line 1291 */
(class {
	#run_callbacks;
	#discard_callbacks;
	#unlink;
	#deferred;
	static {
		({
			method() {
				this.#run_callbacks(this.#discard_callbacks);
				if (async_mode_flag && this.async_deriveds !== null) {
					for (const deferred2 of this.async_deriveds.values()) {
						deferred2.reject(OBSOLETE);
					}
				}
				this.#unlink();
				this.#deferred?.resolve();
			},
		});
	}
});
/** @line 1291 */
(class {
	#T;
	#s;
	#w;
	#r;
	static {
		({
			method() {
				if ((this.#T(this.#s), d && this.async_deriveds !== null))
					for (let t of this.async_deriveds.values()) t.reject(Kn);
				(this.#w(), this.#r?.resolve());
			},
		});
	}
});
/** @line 1304 */
(class {
	#scheduled;
	#revalidate;
	static {
		({
			method() {
				if (!async_mode_flag) return;
				for (let batch = first_batch; batch !== null; batch = batch.next) {
					if (batch === this) continue;
					var is_earlier = batch.id < this.id;
					var sources = [];
					for (const [source2, entry] of this.current) {
						var own = batch.current.get(source2);
						if (own !== void 0) {
							if (is_earlier && entry.v !== own.v && !own.async) {
								batch.current.set(source2, entry);
							} else {
								continue;
							}
						}
						sources.push(source2);
					}
					if (!batch.started || batch.current.size === 0) continue;
					var obsolete = true;
					for (const source2 of batch.current.keys()) {
						if (!this.current.has(source2)) {
							obsolete = false;
							break;
						}
					}
					if (obsolete && is_earlier) {
						batch.discard();
					} else if (sources.length > 0) {
						if (dev_fallback_default) {
							invariant(batch.#scheduled.length === 0, "Batch has scheduled effects");
						}
						batch.#revalidate(sources);
						rebases.add(batch);
					}
				}
				this.current.clear();
				this.previous.clear();
			},
		});
	}
});
/** @line 1304 */
(class {
	#t;
	#p;
	static {
		({
			method() {
				if (d) {
					for (let i = K; i !== null; i = i.next)
						if (i !== this) {
							var t = i.id < this.id,
								r = [];
							for (let [s, a] of this.current) {
								var n = i.current.get(s);
								if (n !== void 0)
									if (t && a.v !== n.v && !n.async) i.current.set(s, a);
									else continue;
								r.push(s);
							}
							if (!(!i.started || i.current.size === 0)) {
								var o = !0;
								for (let s of i.current.keys())
									if (!this.current.has(s)) {
										o = !1;
										break;
									}
								o && t
									? i.discard()
									: r.length > 0 &&
										(f && qr(i.#t.length === 0, "Batch has scheduled effects"), i.#p(r), Qr.add(i));
							}
						}
					(this.current.clear(), this.previous.clear());
				}
			},
		});
	}
});
/** @line 1376 */
(class {
	#committed;
	#commit;
	#move_to_front;
	static {
		({
			method() {
				if (!async_mode_flag) return;
				this.#committed = true;
				this.#commit();
				if (this.linked && this.prev !== null) this.#move_to_front();
			},
		});
	}
});
/** @line 1376 */
(class {
	#d;
	#k;
	#A;
	static {
		({
			method() {
				d && ((this.#d = !0), this.#k(), this.linked && this.prev !== null && this.#A());
			},
		});
	}
});
/** @line 1387 */
(class {
	#pending;
	static {
		({
			method(effect2) {
				if (!async_mode_flag) return;
				this.#pending ??= /* @__PURE__ */ new Map();
				this.#pending.set(effect2, (this.#pending.get(effect2) ?? 0) + 1);
			},
		});
	}
});
/** @line 1387 */
(class {
	#e;
	static {
		({
			method(t) {
				d && ((this.#e ??= new Map()), this.#e.set(t, (this.#e.get(t) ?? 0) + 1));
			},
		});
	}
});
/** @line 1397 */
(class {
	#decremented;
	#decrement_queued;
	static {
		({
			method(effect2) {
				if (!async_mode_flag) return;
				this.#decremented.push(effect2);
				if (this.#decrement_queued) return;
				this.#decrement_queued = true;
				queue_micro_task(() => {
					this.#decrement_queued = false;
					if (this.linked) {
						this.flush();
					}
				});
			},
		});
	}
});
/** @line 1397 */
(class {
	#a;
	#c;
	static {
		({
			method(t) {
				d &&
					(this.#a.push(t),
					!this.#c &&
						((this.#c = !0),
						te(() => {
							((this.#c = !1), this.linked && this.flush());
						})));
			},
		});
	}
});
/** @line 1439 */
({
	method(callbacks) {
		if (callbacks === null || callbacks.size === 0) return;
		untrack(() => {
			for (const [fn, writes] of callbacks) {
				if (writes === null) {
					fn(this);
					continue;
				}
				var context = push_teardown_context();
				for (const [source2, write] of writes) {
					if (context.reverted_values.has(source2)) context.reverted_values.set(source2, write);
				}
				try {
					fn(this);
				} finally {
					teardown_context = context.parent;
				}
			}
		});
		callbacks.clear();
	},
});
/** @line 1439 */
({
	method(t) {
		t === null ||
			t.size === 0 ||
			(P(() => {
				for (let [n, o] of t) {
					if (o === null) {
						n(this);
						continue;
					}
					var r = mr();
					for (let [i, s] of o) r.reverted_values.has(i) && r.reverted_values.set(i, s);
					try {
						n(this);
					} finally {
						H = r.parent;
					}
				}
			}),
			t.clear());
	},
});
/** @line 1442 */
() => {
	for (const [fn, writes] of callbacks) {
		if (writes === null) {
			fn(this);
			continue;
		}
		var context = push_teardown_context();
		for (const [source2, write] of writes) {
			if (context.reverted_values.has(source2)) context.reverted_values.set(source2, write);
		}
		try {
			fn(this);
		} finally {
			teardown_context = context.parent;
		}
	}
};
/** @line 1442 */
() => {
	for (let [n, o] of t) {
		if (o === null) {
			n(this);
			continue;
		}
		var r = mr();
		for (let [i, s] of o) r.reverted_values.has(i) && r.reverted_values.set(i, s);
		try {
			n(this);
		} finally {
			H = r.parent;
		}
	}
};
/** @line 1442 */
() => {
	for (let [r, n] of e) {
		if (null === n) {
			r(this);
			continue;
		}
		var t = ed();
		for (let [e, r] of n) t.reverted_values.has(e) && t.reverted_values.set(e, r);
		try {
			r(this);
		} finally {
			ef = t.parent;
		}
	}
};
/** @line 1470 */
({
	method() {
		if (current_batch === null) {
			const batch = (current_batch = new _Batch());
			if (processing_batch === null && !is_flushing_sync) {
				queue_micro_task(() => {
					if (!batch.started) {
						batch.flush();
					}
				});
			}
		}
		return current_batch;
	},
});
/** @line 1470 */
({
	method() {
		if (E === null) {
			let t = (E = new e());
			Jr === null &&
				!Tt &&
				te(() => {
					t.started || t.flush();
				});
		}
		return E;
	},
});
/** @line 1470 */
({
	method() {
		if (null === ea) {
			let t = (ea = new e());
			null !== eu ||
				ew ||
				R(() => {
					t.started || t.flush();
				});
		}
		return ea;
	},
});
/** @line 1489 */
(class {
	#intersects;
	static {
		({
			method() {
				current_batch = this;
				view_batch = this;
				if (last_processed !== this.id) last_processed = null;
				if (!async_mode_flag) return;
				this.folded = [];
				if (!this.is_fork && this.prev === null && this.next === null) {
					batch_values = view_cache = null;
					return;
				}
				batch_values = new Map(this.current);
				view_cache = /* @__PURE__ */ new Map();
				for (let batch = first_batch; batch !== null; batch = batch.next) {
					if (batch === this || batch.is_fork) continue;
					if (batch.id < this.id && batch.#intersects(this)) {
						this.folded.push(batch);
					} else {
						for (const [source2, previous] of batch.previous) {
							if (
								!batch_values.has(source2) &&
								((source2.f & DERIVED) !== 0 || !source2.equals(previous.v))
							) {
								batch_values.set(source2, previous);
							}
						}
					}
				}
			},
		});
	}
});
/** @line 1489 */
(class {
	#E;
	static {
		({
			method() {
				if (((E = this), (L = this), en !== this.id && (en = null), !!d)) {
					if (((this.folded = []), !this.is_fork && this.prev === null && this.next === null)) {
						k = ge = null;
						return;
					}
					((k = new Map(this.current)), (ge = new Map()));
					for (let t = K; t !== null; t = t.next)
						if (!(t === this || t.is_fork))
							if (t.id < this.id && t.#E(this)) this.folded.push(t);
							else
								for (let [r, n] of t.previous)
									!k.has(r) && ((r.f & 2) !== 0 || !r.equals(n.v)) && k.set(r, n);
				}
			},
		});
	}
});
/** @line 1561 */
({
	method(reaction) {
		var record = this.records?.get(reaction);
		if (!async_mode_flag) return record;
		var i = this.folded.length;
		while (record === void 0 && i--) {
			record = this.folded[i].records?.get(reaction);
		}
		return record;
	},
});
/** @line 1561 */
({
	method(t) {
		var r = this.records?.get(t);
		if (!d) return r;
		for (var n = this.folded.length; r === void 0 && n--;) r = this.folded[n].records?.get(t);
		return r;
	},
});
/** @line 1580 */
({
	method(signal, status, updated_during_traversal = null) {
		var reactions = signal.reactions;
		if (reactions === null) return;
		var runes = is_runes();
		var length = reactions.length;
		count_deps += length;
		if (count_deps > 1e5 && seen === null) seen = /* @__PURE__ */ new Set();
		if (seen !== null) {
			if (seen.has(signal)) return;
			seen.add(signal);
		}
		for (var i = 0; i < length; i++) {
			var reaction = reactions[i];
			var flags2 = reaction.f;
			if (!runes && reaction === active_effect) continue;
			var not_dirty = (flags2 & DIRTY) === 0;
			if (eager_effects_used && (flags2 & EAGER_EFFECT) !== 0) {
				if (!this.is_fork) {
					if (not_dirty) {
						set_signal_status(reaction, status);
					}
					var eager2 =
						/** @type {Effect} */
						reaction;
					if (dev_fallback_default && eager2.fn !== null) {
						eager_effects.add(eager2);
					} else {
						if (eager_updates.size === 0) queue_micro_task(eager_flush);
						eager_updates.set(eager2, this);
					}
				}
			} else if ((flags2 & DERIVED) !== 0) {
				if (not_dirty) {
					set_signal_status(reaction, status);
				}
				var derived2 =
					/** @type {Derived} */
					reaction;
				view_cache?.delete(derived2);
				this.mark(derived2, MAYBE_DIRTY, updated_during_traversal);
			} else if (not_dirty) {
				var effect2 =
					/** @type {Effect} */
					reaction;
				if ((flags2 & BLOCK_EFFECT) !== 0 && eager_block_effects !== null) {
					set_signal_status(effect2, status);
					eager_block_effects.add(effect2);
				}
				if (updated_during_traversal !== null) {
					set_signal_status(effect2, status);
					updated_during_traversal.push(effect2);
				} else {
					this.schedule(effect2, status);
				}
			}
		}
	},
});
/** @line 1580 */
({
	method(t, r, n = null) {
		var o = t.reactions;
		if (o !== null) {
			var i = je(),
				s = o.length;
			if (((Qn += s), Qn > 1e5 && Ct === null && (Ct = new Set()), Ct !== null)) {
				if (Ct.has(t)) return;
				Ct.add(t);
			}
			for (var a = 0; a < s; a++) {
				var u = o[a],
					_ = u.f;
				if (!(!i && u === v)) {
					var m = (_ & 2048) === 0;
					if (oo && (_ & 131072) !== 0) {
						if (!this.is_fork) {
							m && F(u, r);
							var h = u;
							f && h.fn !== null ? We.add(h) : (nn.size === 0 && te(Bs), nn.set(h, this));
						}
					} else if ((_ & 2) !== 0) {
						m && F(u, r);
						var A = u;
						(ge?.delete(A), this.mark(A, 4096, n));
					} else if (m) {
						var l = u;
						((_ & 16) !== 0 && lt !== null && (F(l, r), lt.add(l)),
							n !== null ? (F(l, r), n.push(l)) : this.schedule(l, r));
					}
				}
			}
		}
	},
});
/** @line 1664 */
(class {
	#add;
	#add_dirty_effect;
	static {
		({
			method(effect2, status) {
				last_scheduled_effect = effect2;
				if (
					processing_batch === this ||
					(!this.started && !this.is_fork && effect2 === active_reaction)
				) {
					this.#add(effect2, status);
					return;
				}
				if (
					!this.started &&
					!this.is_fork &&
					this.prev === null &&
					this.next === null &&
					view_batch === null
				) {
					this.#add(effect2, status);
					return;
				}
				if ((effect2.f & REACTION_IS_UPDATING) === 0) {
					status = MAYBE_DIRTY;
				}
				this.#add_dirty_effect(effect2, status);
			},
		});
	}
});
/** @line 1664 */
(class {
	#b;
	#y;
	static {
		({
			method(t, r) {
				if (((eo = t), Jr === this || (!this.started && !this.is_fork && t === x))) {
					this.#b(t, r);
					return;
				}
				if (
					!this.started &&
					!this.is_fork &&
					this.prev === null &&
					this.next === null &&
					L === null
				) {
					this.#b(t, r);
					return;
				}
				((t.f & 2097152) === 0 && (r = 4096), this.#y(t, r));
			},
		});
	}
});
/** @line 1715 */
({
	method(commit = false) {
		var records = this.records;
		if (records === null) return;
		this.records = null;
		for (const [reaction, record] of records) {
			if ((reaction.f & (DERIVED | DESTROYED)) === 0) {
				var replaced = async_mode_flag
					? (reaction.f & ASYNC) !== 0 && is_outdated(record) && !is_outdated(reaction)
					: false;
				if (commit && !replaced) {
					promote_record(reaction, record);
					if (async_mode_flag && (reaction.f & ASYNC) !== 0) {
						for (let b = first_batch; b !== null; b = b.next) {
							if (b !== this && !b.records?.has(reaction)) {
								b.async_deriveds
									?.get(
										/** @type {Effect} */
										reaction,
									)
									?.reject(OBSOLETE);
							}
						}
					}
				}
				prune_edges(reaction);
			}
			abort_record(reaction, record);
		}
	},
});
/** @line 1715 */
({
	method(t = !1) {
		var r = this.records;
		if (r !== null) {
			this.records = null;
			for (let [o, i] of r) {
				if ((o.f & 16386) === 0) {
					var n = d ? (o.f & 4194304) !== 0 && sn(i) && !sn(o) : !1;
					if (t && !n && (Zr(o, i), d && (o.f & 4194304) !== 0))
						for (let s = K; s !== null; s = s.next)
							s !== this && !s.records?.has(o) && s.async_deriveds?.get(o)?.reject(Kn);
					Di(o);
				}
				hr(o, i);
			}
		}
	},
});
/** @line 1766 */
({
	method() {
		if (!async_mode_flag) return;
		var prev =
			/** @type {Batch} */
			this.prev;
		var first =
			/** @type {Batch} */
			first_batch;
		prev.next = this.next;
		if (this.next === null) last_batch = prev;
		else this.next.prev = prev;
		this.prev = null;
		this.next = first;
		first.prev = first_batch = this;
		this.id = first.id - 1;
	},
});
/** @line 1766 */
({
	method() {
		if (d) {
			var t = this.prev,
				r = K;
			((t.next = this.next),
				this.next === null ? (Rt = t) : (this.next.prev = t),
				(this.prev = null),
				(this.next = r),
				(r.prev = K = this),
				(this.id = r.id - 1));
		}
	},
});
/** @line 1782 */
(class {
	#release_records;
	static {
		({
			method() {
				if (!this.linked) return;
				var prev = this.prev;
				var next2 = this.next;
				if (prev === null) {
					first_batch = next2;
				} else {
					prev.next = next2;
				}
				if (next2 === null) {
					last_batch = prev;
				} else {
					next2.prev = prev;
				}
				this.linked = false;
				this.#release_records();
			},
		});
	}
});
/** @line 1782 */
(class {
	#S;
	static {
		({
			method() {
				if (this.linked) {
					var t = this.prev,
						r = this.next;
					(t === null ? (K = r) : (t.next = r),
						r === null ? (Rt = t) : (r.prev = t),
						(this.linked = !1),
						this.#S());
				}
			},
		});
	}
});
/** @line 1824 */
(function is_flush_blocked() {
	var reaction = active_reaction ?? active_effect;
	while (reaction !== null && (reaction.f & ROOT_EFFECT) !== 0) {
		reaction = /** @type {Effect} */ reaction.parent;
	}
	return (
		reaction !== null ||
		collected_effects !== null ||
		current_runner !== null ||
		current_batch?.is_fork ||
		is_destroying_effect
	);
});
/** @line 1824 */
(function ro() {
	for (var e = x ?? v; e !== null && (e.f & 64) !== 0;) e = e.parent;
	return e !== null || Ot !== null || Un !== null || E?.is_fork || de;
});
/** @line 1849 */
(function flushSync(fn) {
	if ((dev_fallback_default || async_mode_flag) && is_flush_blocked()) {
		if (dev_fallback_default) flush_sync_ignored();
		if (async_mode_flag)
			return (
				/** @type {T} */
				fn?.()
			);
	}
	return flush_sync(fn);
});
/** @line 1864 */
(function flush_sync(fn) {
	var was_flushing_sync = is_flushing_sync;
	var previous_view_batch = view_batch !== current_batch ? view_batch : null;
	is_flushing_sync = true;
	try {
		var result;
		if (fn) {
			flush_sync();
			result = fn();
		}
		while (true) {
			flush_tasks();
			if (current_batch === null) {
				return (
					/** @type {T} */
					result
				);
			}
			current_batch.flush();
		}
	} finally {
		is_flushing_sync = was_flushing_sync;
		view_batch = previous_view_batch;
	}
});
/** @line 1864 */
(function Ri(e) {
	var t = Tt,
		r = L !== E ? L : null;
	Tt = !0;
	try {
		var n;
		for (e && (Ri(), (n = e())); ;) {
			if ((hi(), E === null)) return n;
			E.flush();
		}
	} finally {
		((Tt = t), (L = r));
	}
});
/** @line 1894 */
(function infinite_loop_guard() {
	if (dev_fallback_default) {
		var updates = /* @__PURE__ */ new Map();
		/** @type {Batch} */
		for (const source2 of current_batch.current.keys()) {
			for (const [stack2, update2] of source2.updated ?? []) {
				var entry = updates.get(stack2);
				if (!entry) {
					entry = { error: update2.error, count: 0 };
					updates.set(stack2, entry);
				}
				entry.count += update2.count;
			}
		}
		for (const update2 of updates.values()) {
			if (update2.error) {
				console.error(update2.error);
			}
		}
	}
	try {
		effect_update_depth_exceeded();
	} catch (error) {
		if (dev_fallback_default) {
			define_property(error, "stack", { value: "" });
		}
		invoke_error_boundary(error, last_scheduled_effect);
	}
});
/** @line 1894 */
(function Ys() {
	if (f) {
		var e = new Map();
		for (let r of E.current.keys())
			for (let [n, o] of r.updated ?? []) {
				var t = e.get(n);
				(t || ((t = { error: o.error, count: 0 }), e.set(n, t)), (t.count += o.count));
			}
		for (let r of e.values()) r.error && console.error(r.error);
	}
	try {
		ni();
	} catch (r) {
		(f && V(r, "stack", { value: "" }), Te(r, eo));
	}
});
/** @line 1962 */
(function defer_if_pending(effect2) {
	if ((effect2.f & (EFFECT | REACTION_RAN)) !== EFFECT) return false;
	for (var boundary2 = effect2.b; boundary2 !== null; boundary2 = boundary2.parent) {
		if (boundary2.is_pending) {
			boundary2.defer_effect(effect2);
			return true;
		}
	}
	return false;
});
/** @line 1962 */
(function Hs(e) {
	if ((e.f & 32772) !== 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return (t.defer_effect(e), !0);
	return !1;
});
/** @line 1984 */
(function flush_queued_effects(effects, earlier_writes = null) {
	var length = effects.length;
	if (length === 0) return earlier_writes;
	var i = 0;
	while (i < length) {
		var effect2 = effects[i++];
		if (
			(effect2.f & (DESTROYED | INERT)) === 0 && // don't run if already marked for destruction in the next batch
			// (this can happen if an effect writes a value which e.g. makes an if block falsy)
			!current_batch?.is_skipped(effect2) &&
			!defer_if_pending(effect2) &&
			is_dirty(effect2)
		) {
			eager_block_effects = /* @__PURE__ */ new Set();
			var version = write_version;
			update_effect(effect2);
			if (
				effect2.edges === null &&
				effect2.first === null &&
				effect2.nodes === null &&
				effect2.teardown === null &&
				effect2.ac === null
			) {
				unlink_effect(effect2);
			}
			if (eager_block_effects?.size > 0) {
				var previous_teardown_context = teardown_context;
				if (earlier_writes !== null) push_teardown_context(earlier_writes);
				var previous_eager_block_writes = eager_block_writes;
				eager_block_writes = new Map(earlier_writes);
				try {
					for (const e of eager_block_effects) {
						if ((e.f & (DESTROYED | INERT)) !== 0 || current_batch?.is_skipped(e)) continue;
						const ordered_effects = [e];
						let ancestor = e.parent;
						while (ancestor !== null) {
							if (eager_block_effects.has(ancestor)) {
								eager_block_effects.delete(ancestor);
								ordered_effects.push(ancestor);
							}
							ancestor = ancestor.parent;
						}
						for (let j = ordered_effects.length - 1; j >= 0; j--) {
							const e2 = ordered_effects[j];
							if ((e2.f & (DESTROYED | INERT)) !== 0 || current_batch?.is_skipped(e2)) continue;
							update_effect(e2);
						}
					}
				} finally {
					eager_block_writes = previous_eager_block_writes;
					eager_block_effects?.clear();
					teardown_context = previous_teardown_context;
				}
			}
			if (write_version !== version && current_batch !== null && captured_writes !== null) {
				for (const value of captured_writes) {
					var write = current_batch.current.get(value);
					if (write !== void 0 && write.wv > version) {
						(earlier_writes ??= /* @__PURE__ */ new Map()).set(value, write);
					}
				}
			}
		}
		captured_writes?.clear();
	}
	eager_block_effects = null;
	return earlier_writes;
});
/** @line 1984 */
(function Ai(e, t = null) {
	var r = e.length;
	if (r === 0) return t;
	for (var n = 0; n < r;) {
		var o = e[n++];
		if ((o.f & 24576) === 0 && !E?.is_skipped(o) && !Hs(o) && Ke(o)) {
			lt = new Set();
			var i = Xt;
			if (
				(Xe(o),
				o.edges === null &&
					o.first === null &&
					o.nodes === null &&
					o.teardown === null &&
					o.ac === null &&
					gr(o),
				lt?.size > 0)
			) {
				var s = H;
				t !== null && mr(t);
				var a = ht;
				ht = new Map(t);
				try {
					for (let _ of lt) {
						if ((_.f & 24576) !== 0 || E?.is_skipped(_)) continue;
						let m = [_],
							h = _.parent;
						for (; h !== null;) (lt.has(h) && (lt.delete(h), m.push(h)), (h = h.parent));
						for (let A = m.length - 1; A >= 0; A--) {
							let l = m[A];
							(l.f & 24576) !== 0 || E?.is_skipped(l) || Xe(l);
						}
					}
				} finally {
					((ht = a), lt?.clear(), (H = s));
				}
			}
			if (Xt !== i && E !== null && Gt !== null)
				for (let _ of Gt) {
					var u = E.current.get(_);
					u !== void 0 && u.wv > i && (t ??= new Map()).set(_, u);
				}
		}
		Gt?.clear();
	}
	return ((lt = null), t);
});
/** @line 2094 */
(function later_writer(batch, source2) {
	var later = batch.next;
	while (later !== null && (later.is_fork || !later.current.has(source2))) {
		later = later.next;
	}
	return later;
});
/** @line 2094 */
(function Ci(e, t) {
	for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t));) r = r.next;
	return r;
});
/** @line 2110 */
(function apply(source2, entry) {
	invalidate_derived_checks();
	source2.v = entry.v;
	source2.wv = entry.wv;
	source2.f = entry.e ? source2.f | ERROR_VALUE : source2.f & ~ERROR_VALUE;
	if ((source2.f & DERIVED) !== 0) {
		source2.f |= ASSIGNED;
		update_derived_status(
			/** @type {Derived} */
			source2,
		);
	}
});
/** @line 2110 */
(function Oi(e, t) {
	(wr(),
		(e.v = t.v),
		(e.wv = t.wv),
		(e.f = t.e ? e.f | 8388608 : e.f & -8388609),
		(e.f & 2) !== 0 && ((e.f |= 67108864), vt(e)));
});
/** @line 2138 */
(function qs(e) {
	var t = Wt;
	Wt = !0;
	try {
		return e();
	} catch {
		return q;
	} finally {
		Wt = t;
	}
});
/** @line 2150 */
(function eager_flush() {
	flushSync(() => {
		const pending2 = async_mode_flag && first_batch !== null;
		const updates = eager_updates;
		eager_updates = /* @__PURE__ */ new Map();
		for (const [effect2, origin] of updates) {
			const version =
				/** @type {Source<number>} */
				version_map.get(effect2);
			if ((effect2.f & DESTROYED) !== 0) {
				if (async_mode_flag) {
					const batch = merge_target(origin);
					if (batch.linked && batch.current.size > 0) increment(version);
				}
				continue;
			}
			if ((effect2.f & (INERT | DIRTY)) === 0) {
				if ((effect2.f & MAYBE_DIRTY) === 0) set_signal_status(effect2, MAYBE_DIRTY);
				const dirty = pending2 ? speculate(() => is_dirty(effect2)) : is_dirty(effect2);
				if (dirty === false) continue;
			}
			increment(version);
		}
	});
});
/** @line 2150 */
(function Bs() {
	Ze(() => {
		let e = d && K !== null,
			t = nn;
		nn = new Map();
		for (let [r, n] of t) {
			let o = Vs.get(r);
			if ((r.f & 16384) !== 0) {
				if (d) {
					let i = kt(n);
					i.linked && i.current.size > 0 && on(o);
				}
				continue;
			}
			((r.f & 10240) === 0 &&
				((r.f & 4096) === 0 && F(r, 4096), (e ? qs(() => Ke(r)) : Ke(r)) === !1)) ||
				on(o);
		}
	});
});
/** @line 2151 */
() => {
	const pending2 = async_mode_flag && first_batch !== null;
	const updates = eager_updates;
	eager_updates = /* @__PURE__ */ new Map();
	for (const [effect2, origin] of updates) {
		const version =
			/** @type {Source<number>} */
			version_map.get(effect2);
		if ((effect2.f & DESTROYED) !== 0) {
			if (async_mode_flag) {
				const batch = merge_target(origin);
				if (batch.linked && batch.current.size > 0) increment(version);
			}
			continue;
		}
		if ((effect2.f & (INERT | DIRTY)) === 0) {
			if ((effect2.f & MAYBE_DIRTY) === 0) set_signal_status(effect2, MAYBE_DIRTY);
			const dirty = pending2 ? speculate(() => is_dirty(effect2)) : is_dirty(effect2);
			if (dirty === false) continue;
		}
		increment(version);
	}
};
/** @line 2151 */
() => {
	let e = d && K !== null,
		t = nn;
	nn = new Map();
	for (let [r, n] of t) {
		let o = Vs.get(r);
		if ((r.f & 16384) !== 0) {
			if (d) {
				let i = kt(n);
				i.linked && i.current.size > 0 && on(o);
			}
			continue;
		}
		((r.f & 10240) === 0 &&
			((r.f & 4096) === 0 && F(r, 4096), (e ? qs(() => Ke(r)) : Ke(r)) === !1)) ||
			on(o);
	}
};
/** @line 2268 */
(function in_real_world(fn) {
	var previous_batch_values = batch_values;
	var previous_view_cache = view_cache;
	var previous_view_batch = view_batch;
	view_batch = null;
	if (async_mode_flag) batch_values = view_cache = null;
	try {
		return fn();
	} finally {
		if (async_mode_flag) {
			batch_values = previous_batch_values;
			view_cache = previous_view_cache;
		}
		view_batch = previous_view_batch;
	}
});
/** @line 2268 */
(function fn(e) {
	var t = k,
		r = ge,
		n = L;
	((L = null), d && (k = ge = null));
	try {
		return e();
	} finally {
		(d && ((k = t), (ge = r)), (L = n));
	}
});
/** @line 2294 */
(function reset_branch(effect2, min_version) {
	if (min_version !== 0 && (effect2.f & BRANCH_EFFECT) !== 0 && effect2.wv < min_version) {
		return;
	}
	set_signal_status(effect2, 0);
	var e = effect2.first;
	while (e !== null) {
		reset_branch(e, min_version);
		e = e.next;
	}
});
/** @line 2294 */
(function no(e, t) {
	if (!(t !== 0 && (e.f & 32) !== 0 && e.wv < t)) {
		F(e, 0);
		for (var r = e.first; r !== null;) (no(r, t), (r = r.next));
	}
});
/** @line 2328 */
(function fork(fn) {
	if (!async_mode_flag) {
		experimental_async_required({ name: "fork" });
	}
	if (active_effect !== null || is_flush_blocked()) {
		fork_timing();
	}
	var batch = flushSync(() => {
		var batch2 = Batch.ensure();
		batch2.is_fork = true;
		try {
			in_real_world(() => {
				batch_values = /* @__PURE__ */ new Map();
				view_cache = /* @__PURE__ */ new Map();
				view_batch = batch2;
				fn();
			});
		} catch (error) {
			batch2.discard();
			batch2.deactivate();
			throw error;
		}
		return batch2;
	});
	var settled2 = batch.settled();
	var committed = false;
	var discarded = false;
	return {
		commit: async () => {
			if (active_effect !== null || is_flush_blocked()) {
				fork_timing();
			}
			if (committed) {
				await settled2;
				return;
			}
			if (discarded) {
				fork_discarded();
			}
			if (!batch.linked) {
				committed = true;
				return;
			}
			committed = true;
			batch.is_fork = false;
			for (const [source2, entry] of batch.current) {
				const later = later_writer(batch, source2);
				if (later !== null) {
					later.previous.set(source2, entry);
				} else {
					batch.mark(source2, MAYBE_DIRTY);
					apply(source2, entry);
				}
			}
			if (dev_fallback_default && eager_effects.size > 0) {
				flush_eager_effects();
			}
			batch.flush();
			await settled2;
		},
		discard: () => {
			if (!committed && batch.linked) {
				batch.discard();
			}
			discarded = true;
		},
	};
});
/** @line 2328 */
(function Mi(e) {
	(d || Hr({ name: "fork" }), (v !== null || ro()) && In());
	var t = Ze(() => {
			var i = ie.ensure();
			i.is_fork = !0;
			try {
				fn(() => {
					((k = new Map()), (ge = new Map()), (L = i), e());
				});
			} catch (s) {
				throw (i.discard(), i.deactivate(), s);
			}
			return i;
		}),
		r = t.settled(),
		n = !1,
		o = !1;
	return {
		commit: async () => {
			if (((v !== null || ro()) && In(), n)) {
				await r;
				return;
			}
			if ((o && oi(), !t.linked)) {
				n = !0;
				return;
			}
			((n = !0), (t.is_fork = !1));
			for (let [i, s] of t.current) {
				let a = Ci(t, i);
				a !== null ? a.previous.set(i, s) : (t.mark(i, 4096), Oi(i, s));
			}
			(f && We.size > 0 && un(), t.flush(), await r);
		},
		discard: () => {
			(!n && t.linked && t.discard(), (o = !0));
		},
	};
});
/** @line 2337 */
() => {
	var batch2 = Batch.ensure();
	batch2.is_fork = true;
	try {
		in_real_world(() => {
			batch_values = /* @__PURE__ */ new Map();
			view_cache = /* @__PURE__ */ new Map();
			view_batch = batch2;
			fn();
		});
	} catch (error) {
		batch2.discard();
		batch2.deactivate();
		throw error;
	}
	return batch2;
};
/** @line 2337 */
() => {
	var i = ie.ensure();
	i.is_fork = !0;
	try {
		fn(() => {
			((k = new Map()), (ge = new Map()), (L = i), e());
		});
	} catch (s) {
		throw (i.discard(), i.deactivate(), s);
	}
	return i;
};
/** @line 2363 */
async () => {
	if (active_effect !== null || is_flush_blocked()) {
		fork_timing();
	}
	if (committed) {
		await settled2;
		return;
	}
	if (discarded) {
		fork_discarded();
	}
	if (!batch.linked) {
		committed = true;
		return;
	}
	committed = true;
	batch.is_fork = false;
	for (const [source2, entry] of batch.current) {
		const later = later_writer(batch, source2);
		if (later !== null) {
			later.previous.set(source2, entry);
		} else {
			batch.mark(source2, MAYBE_DIRTY);
			apply(source2, entry);
		}
	}
	if (dev_fallback_default && eager_effects.size > 0) {
		flush_eager_effects();
	}
	batch.flush();
	await settled2;
};
/** @line 2363 */
async () => {
	if (((v !== null || ro()) && In(), n)) {
		await r;
		return;
	}
	if ((o && oi(), !t.linked)) {
		n = !0;
		return;
	}
	((n = !0), (t.is_fork = !1));
	for (let [i, s] of t.current) {
		let a = Ci(t, i);
		a !== null ? a.previous.set(i, s) : (t.mark(i, 4096), Oi(i, s));
	}
	(f && We.size > 0 && un(), t.flush(), await r);
};
/** @line 420 */
(class {
	#s;
	#f;
	static {
		({
			method(t) {
				if (this.#s?.has(t)) return !0;
				if (this.#f?.has(t)) return !1;
				if ((t.f & 268435456) !== 0) return !0;
				for (var r = this.folded.length - 1; r >= 0; r--) {
					var n = this.folded[r];
					if (n.#s?.has(t)) return !0;
					if (n.#f?.has(t)) return !1;
				}
				return !1;
			},
		});
	}
});
/** @line 439 */
(class {
	#g;
	static {
		({
			method(e) {
				for (var t = e; null !== t; t = t.parent) if (this.#g(t)) return !0;
				return !1;
			},
		});
	}
});
/** @line 512 */
(class {
	#s;
	#f;
	static {
		({
			method(t) {
				((this.#s?.delete(t) ||
					(!this.#f?.has(t) &&
						((t.f & 268435456) !== 0 || ($ && this.folded.some((r) => r.#s?.has(t)))))) &&
					this.revalidate_branch(t),
					(this.#f ??= new Set()).add(t));
			},
		});
	}
});
/** @line 574 */
(class {
	#n;
	static {
		({
			method(t) {
				var r = [];
				for (let s of this.#n)
					if (!((s.f & 24576) !== 0 || (s.f & 6144) === 0)) {
						for (var n = s, o = !1; n.parent !== null;) {
							n = n.parent;
							var i = n.f;
							if ((i & 96) !== 0) {
								if (n.wv === t) {
									o = !0;
									break;
								}
								n.wv = t;
							}
						}
						o || r.push(n);
					}
				return ((this.#n = []), r);
			},
		});
	}
});
/** @line 631 */
(class {
	#e;
	#i;
	#p;
	#a;
	#b;
	#n;
	#w;
	#h;
	#v;
	#m;
	#u;
	#$;
	#s;
	#g;
	#S;
	#T;
	#t;
	#o;
	static {
		({
			method() {
				if (((S = Xo = this), this.#e !== null && this.#i.length > 0)) {
					for (let w of this.#i) {
						var t = this.#e.get(w) ?? 0;
						t <= 1 ? this.#e.delete(w) : this.#e.set(w, t - 1);
					}
					this.#i.length = 0;
				}
				if (
					(_e?.derived_cache?.clear(),
					$ && this.started && Jo !== this.id && this.#p(this.current.keys()),
					(this.started = !0),
					(Jo = this.id),
					this.#a !== null)
				) {
					for (let [w, b] of this.#a) this.#b(w, b);
					this.#a.clear();
				}
				if (_) for (let w of this.current.keys()) Un.add(w);
				this.activate();
				for (var r = (zr = []), n = [], o = (fn = []), i = Wf + 1; this.#n.length > 0;) {
					Gf++ > 1e3 && (this.#w(), J_());
					var s = ++Wf,
						a = this.#h(s);
					(xs.push(a), ti.push(s));
					try {
						for (let w = 0; w < a.length; w++) {
							var f = a[w];
							(f.f & 16384) === 0 && this.#v(f, r, n, s);
						}
					} catch (w) {
						let b = this.#m();
						if (b) (this.#u(n), this.#u(r), this.#u(this.#n), this.#u(o));
						else {
							for (let T of this.#n) ee(T, 0);
							for (let T of o) ee(T, 0);
						}
						this.#n = [];
						for (let T of a) Es(T, 0);
						throw (b || this.discard(), w);
					} finally {
						(xs.pop(), ti.pop());
					}
					if (this.#n.length > 0) {
						for (let w of n) this.#n.push(w);
						for (let w of r) this.#n.push(w);
						((n.length = 0), (r.length = 0));
					}
				}
				if (((S = null), o.length > 0)) {
					var l = e.ensure();
					for (let w of o) (w.f & 6144) !== 0 && l.schedule(w, 4096);
				}
				if (
					((zr = null), (fn = null), this.merge_requests !== null && this.merge_requests.size > 0)
				) {
					let w = Array.from(this.merge_requests, we)
						.filter((b) => b !== this && b.linked && !b.is_fork)
						.sort((b, T) => b.id - T.id);
					if ((this.merge_requests.clear(), w.length > 0)) {
						(this.#u(n), this.#u(r));
						for (var c = this, u = w.length; u--;) {
							var m = w[u];
							m !== c && (m.#$(c), (c = m));
						}
						return c;
					}
				}
				if ($ && this.#m()) {
					if ((this.#u(n), this.#u(r), this.#s !== null)) for (let w of this.#s) Es(w, i);
					return o.length > 0 ? S : null;
				}
				let d = this.#g();
				if (d) return (this.#u(n), this.#u(r), d.#$(this), d);
				if ($ && Er.size > 0)
					for (let w of Er) w.is_ready(this) && (w.reveal(), w.queue_effects(r));
				(this.#S(!0), this.#T(this.#t));
				var p = Qo,
					y = ln;
				try {
					Qo = !0;
					var v = Kf(n);
					(U && ys !== null && ys(), Kf(r, v));
				} finally {
					((Qo = p), (ln = y));
				}
				this.#o?.resolve();
				var g = S;
				if (
					(!this.#e?.size && (this.#n.length === 0 || g !== null) && this.#w(),
					$ && this.commit_writes(),
					g !== null && _e !== null)
				)
					for (let [w, b] of _e.reverted_values)
						g.previous.get(w)?.wv !== b.wv && _e.reverted_values.delete(w);
				return g;
			},
		});
	}
});
/** @line 1036 */
(class {
	#n;
	#e;
	#i;
	#a;
	#y;
	#w;
	static {
		({
			method(t) {
				if (
					(_ && In(t.#n.length === 0, "Batch has scheduled effects"), t.merge_requests !== null)
				) {
					for (let o of t.merge_requests) (this.merge_requests ??= new Set()).add(o);
					t.merge_requests.clear();
				}
				for (let [o, i] of t.current) {
					if (!this.previous.has(o)) {
						let s = t.previous.get(o);
						s && this.previous.set(o, s);
					}
					this.current.set(o, i);
				}
				if ($ && t.async_deriveds !== null) {
					this.async_deriveds ??= new Map();
					for (let [o, i] of t.async_deriveds) {
						let s = this.async_deriveds.get(o);
						(s && s !== i && i.promise.then(s.resolve, s.reject), this.async_deriveds.set(o, i));
					}
				}
				for (let [o, i] of t.records ?? [])
					if ((o.f & 16) === 0) {
						var r = this.records?.get(o);
						((this.records ??= new Map()).set(o, i), t.records?.delete(o), jn(o, r));
					}
				if (($ && t.async_deriveds?.clear(), $ && t.#e !== null)) {
					this.#e ??= new Map();
					for (let [o, i] of t.#e) this.#e.set(o, (this.#e.get(o) ?? 0) + i);
					t.#e.clear();
				}
				if (t.#i.length > 0) {
					for (let o of t.#i) this.#i.push(o);
					t.#i.length = 0;
				}
				if (t.#a !== null) {
					for (let [o, i] of t.#a) this.#y(o, i);
					t.#a.clear();
				}
				let n = () => t.discard();
				(this.oncommit(n), this.ondiscard(n), (t.merged = this), t.#w());
			},
		});
	}
});
/** @line 1126 */
(class {
	#a;
	static {
		({
			method(t, r) {
				(r === 2048 || this.#a?.get(t) !== 2048) && (this.#a ??= new Map()).set(t, r);
			},
		});
	}
});
/** @line 1254 */
(class {
	#y;
	static {
		({
			method() {
				var e = t_(this.previous);
				try {
					this.#y();
				} finally {
					if (
						((tS = 0), (tw = null), (tk = null), (tx = null), (tp = e.parent), this.deactivate(), p)
					) {
						for (let e of tE) e.updated = null;
						tE.clear();
					}
				}
			},
		});
	}
});
/** @line 1291 */
(class {
	#T;
	#r;
	#w;
	#o;
	static {
		({
			method() {
				if ((this.#T(this.#r), $ && this.async_deriveds !== null))
					for (let t of this.async_deriveds.values()) t.reject(wt);
				(this.#w(), this.#o?.resolve());
			},
		});
	}
});
/** @line 1304 */
(class {
	#n;
	#p;
	static {
		({
			method() {
				if ($) {
					for (let i = Fe; i !== null; i = i.next)
						if (i !== this) {
							var t = i.id < this.id,
								r = [];
							for (let [s, a] of this.current) {
								var n = i.current.get(s);
								if (n !== void 0)
									if (t && a.v !== n.v && !n.async) i.current.set(s, a);
									else continue;
								r.push(s);
							}
							if (!(!i.started || i.current.size === 0)) {
								var o = !0;
								for (let s of i.current.keys())
									if (!this.current.has(s)) {
										o = !1;
										break;
									}
								o && t
									? i.discard()
									: r.length > 0 &&
										(_ && In(i.#n.length === 0, "Batch has scheduled effects"), i.#p(r), Zo.add(i));
							}
						}
					(this.current.clear(), this.previous.clear());
				}
			},
		});
	}
});
/** @line 1397 */
(class {
	#i;
	#c;
	static {
		({
			method(t) {
				$ &&
					(this.#i.push(t),
					!this.#c &&
						((this.#c = !0),
						oe(() => {
							((this.#c = !1), this.linked && this.flush());
						})));
			},
		});
	}
});
/** @line 2199 */
(function eager(fn) {
	var speculative = async_mode_flag && batch_values !== null;
	if (active_reaction === null) {
		if (speculative && active_effect !== null && !is_destroying_effect) {
			const result = in_real_world(() => speculate(fn));
			return result === UNINITIALIZED ? fn() : result;
		}
		var was_eager = is_eager;
		try {
			is_eager = true;
			return in_real_world(fn);
		} finally {
			is_eager = was_eager;
		}
	}
	let version = version_map.get(active_reaction);
	if (version === void 0) {
		version = source(0);
		version_map.set(active_reaction, version);
		if (dev_fallback_default) {
			version.label = "$state.eager version";
		}
	}
	get(version);
	var value = in_real_world(() => {
		var result =
			/** @type {T | typeof UNINITIALIZED} */
			UNINITIALIZED;
		var effect2 = eager_effect(() => {
			result = speculative ? speculate(fn) : fn();
		});
		effect2.fn = null;
		version_map.set(effect2, version);
		if (result === UNINITIALIZED) effect2.dv = null;
		return result;
	});
	if (value !== UNINITIALIZED) return value;
	var previous = eager_fallback;
	eager_fallback = active_reaction;
	try {
		return fn();
	} finally {
		eager_fallback = previous;
	}
});
/** @line 2199 */
(function Jf(e) {
	var t = $ && F !== null;
	if (A === null) {
		if (t && E !== null && !We) {
			let s = _n(() => bs(e));
			return s === H ? e() : s;
		}
		var r = nr;
		try {
			return ((nr = !0), _n(e));
		} finally {
			nr = r;
		}
	}
	let n = ei.get(A);
	(n === void 0 && ((n = ye(0)), ei.set(A, n), _ && (n.label = "$state.eager version")), R(n));
	var o = _n(() => {
		var s = H,
			a = fi(() => {
				s = t ? bs(e) : e();
			});
		return ((a.fn = null), ei.set(a, n), s === H && (a.dv = null), s);
	});
	if (o !== H) return o;
	var i = cn;
	cn = A;
	try {
		return e();
	} finally {
		cn = i;
	}
});
/** @line 2233 */
() => {
	var result =
		/** @type {T | typeof UNINITIALIZED} */
		UNINITIALIZED;
	var effect2 = eager_effect(() => {
		result = speculative ? speculate(fn) : fn();
	});
	effect2.fn = null;
	version_map.set(effect2, version);
	if (result === UNINITIALIZED) effect2.dv = null;
	return result;
};
/** @line 2233 */
() => {
	var s = H,
		a = fi(() => {
			s = t ? bs(e) : e();
		});
	return ((a.fn = null), ei.set(a, n), s === H && (a.dv = null), s);
};
/** @line 2233 */
() => {
	var t = a,
		r = rt(() => {
			t = e();
		});
	return ((r.fn = null), tU.set(r, n), t === a && (r.dv = null), t);
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/deriveds.js
 * @license MIT
 */
/** @line 425 */
(function destroy_derived_effects(derived2) {
	var effects = derived2.effects;
	if (effects !== null) {
		derived2.effects = null;
		for (var i = 0; i < effects.length; i += 1) {
			destroy_effect(
				/** @type {Effect} */
				effects[i],
			);
		}
	}
});
/** @line 425 */
(function Ls(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var r = 0; r < t.length; r += 1) Q(t[r]);
	}
});
/** @line 449 */
(function execute_derived(derived2) {
	var prev_active_effect = active_effect;
	var parent = derived2.parent;
	if (
		!is_destroying_effect &&
		parent !== null &&
		derived2.v !== UNINITIALIZED && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
		(parent.f & (DESTROYED | INERT)) !== 0
	) {
		derived_inert();
		update_derived_status(derived2);
		return derived2.v;
	}
	if (dev_fallback_default && includes.call(stack, derived2)) {
		derived_references_self();
	}
	set_active_effect(parent);
	var prev_eager_effects = eager_effects;
	if (dev_fallback_default) {
		set_eager_effects(/* @__PURE__ */ new Set());
		stack.push(derived2);
	}
	try {
		destroy_derived_effects(derived2);
		return update_reaction(derived2);
	} finally {
		set_active_effect(prev_active_effect);
		if (dev_fallback_default) {
			set_eager_effects(prev_eager_effects);
			stack.pop();
		}
	}
});
/** @line 449 */
(function Vt(e) {
	var t = v,
		r = e.parent;
	if (!de && r !== null && e.v !== q && (r.f & 24576) !== 0) return (Bo(), vt(e), e.v);
	(f && nt.call(Gn, e) && Qo(), le(r));
	var n = We;
	f && (Wn(new Set()), Gn.push(e));
	try {
		return (Ls(e), Jn(e));
	} finally {
		(le(t), f && (Wn(n), Gn.pop()));
	}
});
/** @line 502 */
(function update_derived(signal) {
	var derived2 =
		/** @type {Derived} */
		signal;
	if (!is_dirty(derived2)) return;
	var records = view_batch?.records;
	var record = records?.get(derived2);
	var owner = record === void 0 ? null : get_live_effect(derived2);
	if (record !== void 0 && is_current(record.deps, record.dv, owner)) {
		if (is_destroyed(owner)) return;
		records.delete(derived2);
		promote_record(derived2, record);
	} else {
		execute_derived(derived2);
	}
});
/** @line 502 */
(function _r(e) {
	var t = e;
	if (Ke(t)) {
		var r = L?.records,
			n = r?.get(t),
			o = n === void 0 ? null : Xr(t);
		if (n !== void 0 && Bt(n.deps, n.dv, o)) {
			if (ft(o)) return;
			(r.delete(t), Zr(t, n));
		} else Vt(t);
	}
});
/** @line 502 */
(function el(e) {
	if (tB(e)) {
		var t = ep?.records,
			r = t?.get(e),
			n = void 0 === r ? null : tW(e);
		if (void 0 !== r && tU(r.deps, r.dv, n)) {
			if (tI(n)) return;
			(t.delete(e), t8(e, r));
		} else en(e);
	}
});
/** @line 531 */
(function get_view(derived2) {
	if (!async_mode_flag) return derived2;
	var cache =
		/** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
		view_cache;
	var entry = cache.get(derived2);
	if (entry !== void 0) return entry;
	if (derived_checks !== null && (derived2.f & CONNECTED) === 0) {
		entry = get_view_check(derived2);
		if (entry !== void 0) return entry;
	}
	var checks_version = derived_checks_version;
	var owner = get_live_effect(derived2);
	var batch =
		/** @type {Batch} */
		view_batch;
	var written =
		/** @type {Map<Value, BatchValue>} */
		batch_values.get(derived2);
	var held = written ?? derived2;
	var assigned = written === void 0 ? (derived2.f & ASSIGNED) !== 0 : written.assigned;
	var record =
		/** @type {DerivedRecord | undefined} */
		batch.get_record(derived2);
	if (assigned && !changed_since((record ?? derived2).deps, held.wv, owner)) {
		entry = held;
	} else if (record !== void 0 && is_current(record.deps, record.dv, owner)) {
		entry = record;
	} else if (
		written === void 0 &&
		!assigned &&
		derived2.dv !== null &&
		is_current(derived2.deps, derived2.dv, owner)
	) {
		entry = derived2;
	} else {
		execute_derived(derived2);
		entry = /** @type {DerivedRecord | undefined} */ batch.records?.get(derived2) ?? derived2;
	}
	if (is_destroyed(owner) || checks_version !== derived_checks_version) return entry;
	if ((derived2.f & CONNECTED) !== 0) {
		cache.set(derived2, entry);
	} else if (derived_checks !== null) {
		derived_checks.set(derived2, { entry, wv: entry.wv });
	}
	return entry;
});
/** @line 531 */
(function Ut(e) {
	if (!d) return e;
	var t = ge,
		r = t.get(e);
	if (r !== void 0 || (Ce !== null && (e.f & 512) === 0 && ((r = $i(e)), r !== void 0))) return r;
	var n = qt,
		o = Xr(e),
		i = L,
		s = k.get(e),
		a = s ?? e,
		u = s === void 0 ? (e.f & 67108864) !== 0 : s.assigned,
		_ = i.get_record(e);
	return (
		u && !Kr((_ ?? e).deps, a.wv, o)
			? (r = a)
			: _ !== void 0 && Bt(_.deps, _.dv, o)
				? (r = _)
				: s === void 0 && !u && e.dv !== null && Bt(e.deps, e.dv, o)
					? (r = e)
					: (Vt(e), (r = i.records?.get(e) ?? e)),
		ft(o) ||
			n !== qt ||
			((e.f & 512) !== 0 ? t.set(e, r) : Ce !== null && Ce.set(e, { entry: r, wv: r.wv })),
		r
	);
});
/** @line 594 */
(function freeze_derived_effects(derived2) {
	if (derived2.effects === null) return;
	for (const e of derived2.effects) {
		if (e.teardown || (e.f & HAS_ABORT_CONTROLLER) !== 0) {
			e.teardown?.();
			abort_all(e);
			if (e.fn !== null) e.teardown = noop;
			remove_reactions(e);
			destroy_effect_children(e);
		}
	}
});
/** @line 594 */
(function Ei(e) {
	if (e.effects !== null)
		for (let t of e.effects)
			(t.teardown || (t.f & 134217728) !== 0) &&
				(t.teardown?.(), dr(t), t.fn !== null && (t.teardown = Ve), pr(t), zt(t));
});
/** @line 618 */
(function unfreeze_derived_effects(derived2) {
	if (derived2.effects === null) return;
	for (const e of derived2.effects) {
		if (e.teardown && e.fn !== null) {
			update_effect(e);
		}
	}
});
/** @line 618 */
(function Xn(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Xe(t);
});
/** @line 618 */
(function ei(e) {
	if (null !== e.effects) for (let t of e.effects) t.teardown && null !== t.fn && t7(t);
});
/** @line 76 */
(function derived(fn) {
	var flags2 = DERIVED | DIRTY;
	if (active_effect !== null) {
		active_effect.f |= EFFECT_PRESERVED;
	}
	const signal = {
		ctx: component_context,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals,
		f: flags2,
		fn,
		reactions: null,
		rv: 0,
		v:
			/** @type {V} */
			UNINITIALIZED,
		wv: 0,
		parent: active_effect,
		ac: null,
	};
	if (dev_fallback_default && tracing_mode_flag) {
		signal.created = get_error("created at");
	}
	return signal;
});
/** @line 76 */
(function Jt(e) {
	var t = 2050;
	E !== null && (E.f |= 524288);
	let r = {
		ctx: M,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: Mo,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: H,
		wv: 0,
		parent: E,
		ac: null,
	};
	return (_ && Tt && (r.created = gt("created at")), r);
});
/** @line 121 */
(function async_expression(fn, label, location, onready) {
	var signal = source(
		/** @type {V} */
		UNINITIALIZED,
	);
	signal.f |= ASYNC;
	if (dev_fallback_default) signal.label = label ?? stringify_derived(fn);
	var deferreds = /* @__PURE__ */ new Set();
	var runner = current_runner;
	var resolver = runner && current_batch;
	var waiting = runner && [];
	function flush_waiting(continued = false) {
		var fns = waiting;
		if (fns === null) return;
		waiting = continued ? null : [];
		if (continued) resolver = null;
		for (const fn2 of fns) fn2();
	}
	async_effect(() => {
		var effect2 =
			/** @type {Effect} */
			active_effect;
		if (dev_fallback_default) {
			reactivity_loss_tracker = {
				effect: effect2,
				effect_deps: /* @__PURE__ */ new Set(),
				warned: false,
			};
		}
		var d = deferred();
		try {
			var result = fn();
			if (result === UNINITIALIZED) return;
			var promise = Promise.resolve(result);
			var abort_signal2 = abort_controller?.signal;
			promise.then(
				(value) => {
					unset_context();
					if (!abort_signal2?.aborted) d.resolve(value);
				},
				(e) => {
					unset_context();
					if (abort_signal2?.aborted || (e === STALE_REACTION && runner === null)) {
						return;
					}
					d.reject(e === STALE_REACTION ? OBSOLETE : e);
				},
			);
		} catch (error) {
			d.reject(error);
		}
		if (dev_fallback_default) {
			if (reactivity_loss_tracker) {
				if (effect2.deps !== null) {
					const skipped_deps = get_skipped_deps();
					for (let i = 0; i < skipped_deps; i += 1) {
						reactivity_loss_tracker.effect_deps.add(effect2.deps[i]);
					}
				}
				if (new_deps !== null) {
					for (let i = 0; i < new_deps.length; i += 1) {
						reactivity_loss_tracker.effect_deps.add(new_deps[i]);
					}
				}
			}
			reactivity_loss_tracker = null;
		}
		var batch =
			/** @type {Batch} */
			current_batch;
		var decrement_pending = increment_pending();
		batch.async_deriveds?.get(effect2)?.reject(OBSOLETE);
		deferreds.add(d);
		(batch.async_deriveds ??= /* @__PURE__ */ new Map()).set(effect2, d);
		const handler = (value, error = void 0) => {
			if (dev_fallback_default) {
				invariant(view_batch === null, "Batch is currently active");
				reactivity_loss_tracker = null;
			}
			if (waiting !== null && error !== OBSOLETE) {
				resolver ??= batch;
				if (merge_target(batch) !== merge_target(resolver)) {
					waiting.push(() => {
						var obsolete =
							(effect2.f & DESTROYED) !== 0 ||
							(batch.linked
								? batch.async_deriveds?.get(effect2) !== d
								: !merge_target(batch).linked);
						handler(value, obsolete ? OBSOLETE : error);
					});
					return;
				}
			}
			decrement_pending();
			deferreds.delete(d);
			if (error) {
				if (
					waiting !== null &&
					resolver !== null &&
					(deferreds.size > 0 || error === OBSOLETE) &&
					merge_target(resolver) === merge_target(batch) &&
					merge_target(batch).async_deriveds?.get(effect2) === d
				) {
					resolver = null;
					flush_waiting();
					return;
				} else if (error === OBSOLETE) {
					return;
				}
			}
			var same = signal.equals(value) && !error && (signal.f & ERROR_VALUE) === 0;
			merge_target(batch).capture(signal, error ?? value, same, !!error);
			if (runner !== null) {
				runner.switch(batch);
				runner.continued.push(() => flush_waiting(true));
				runner = null;
			}
			onready?.(error);
			onready = void 0;
			if (dev_fallback_default && location !== void 0 && !signal.equals(value)) {
				recent_async_deriveds.add(signal);
				setTimeout(() => {
					if (recent_async_deriveds.has(signal) && (effect2.f & DESTROYED) === 0) {
						await_waterfall({
							name:
								/** @type {string} */
								signal.label,
							location,
						});
						recent_async_deriveds.delete(signal);
					}
				});
			}
		};
		d.promise.then(handler, (e) => handler(null, e || "unknown"));
	});
	teardown(() => {
		onready?.(OBSOLETE);
		onready = void 0;
		for (const d of deferreds) {
			d.reject(OBSOLETE);
		}
		if (waiting !== null) queueMicrotask(() => flush_waiting(true));
	});
	return signal;
});
/** @line 121 */
(function ds(e, t, r, n) {
	var o = ye(H);
	((o.f |= 4194304), _ && (o.label = t ?? Bf(e)));
	var i = new Set(),
		s = Zt,
		a = s && S,
		f = s && [];
	function l(c = !1) {
		var u = f;
		if (u !== null) {
			((f = c ? null : []), c && (a = null));
			for (let m of u) m();
		}
	}
	return (
		Uo(() => {
			var c = E;
			_ && (Ue = { effect: c, effect_deps: new Set(), warned: !1 });
			var u = $o();
			try {
				var m = e();
				if (m === H) return;
				var d = Promise.resolve(m),
					p = et?.signal;
				d.then(
					(w) => {
						(St(), p?.aborted || u.resolve(w));
					},
					(w) => {
						(St(), !(p?.aborted || (w === Ir && s === null)) && u.reject(w === Ir ? wt : w));
					},
				);
			} catch (w) {
				u.reject(w);
			}
			if (_) {
				if (Ue) {
					if (c.deps !== null) {
						let w = qn();
						for (let b = 0; b < w; b += 1) Ue.effect_deps.add(c.deps[b]);
					}
					if (ae !== null) for (let w = 0; w < ae.length; w += 1) Ue.effect_deps.add(ae[w]);
				}
				Ue = null;
			}
			var y = S,
				v = Bo();
			(y.async_deriveds?.get(c)?.reject(wt), i.add(u), (y.async_deriveds ??= new Map()).set(c, u));
			let g = (w, b = void 0) => {
				if (
					(_ && (In(J === null, "Batch is currently active"), (Ue = null)),
					f !== null && b !== wt && ((a ??= y), we(y) !== we(a)))
				) {
					f.push(() => {
						var N =
							(c.f & 16384) !== 0 || (y.linked ? y.async_deriveds?.get(c) !== u : !we(y).linked);
						g(w, N ? wt : b);
					});
					return;
				}
				if ((v(), i.delete(u), b)) {
					if (
						f !== null &&
						a !== null &&
						(i.size > 0 || b === wt) &&
						we(a) === we(y) &&
						we(y).async_deriveds?.get(c) === u
					) {
						((a = null), l());
						return;
					} else if (b === wt) return;
				}
				var T = o.equals(w) && !b && (o.f & 8388608) === 0;
				(we(y).capture(o, b ?? w, T, !!b),
					s !== null && (s.switch(y), s.continued.push(() => l(!0)), (s = null)),
					n?.(b),
					(n = void 0),
					_ &&
						r !== void 0 &&
						!o.equals(w) &&
						(Yn.add(o),
						setTimeout(() => {
							Yn.has(o) &&
								(c.f & 16384) === 0 &&
								(Ya({ name: o.label, location: r }), Yn.delete(o));
						})));
			};
			u.promise.then(g, (w) => g(null, w || "unknown"));
		}),
		Q(() => {
			(n?.(wt), (n = void 0));
			for (let c of i) c.reject(wt);
			f !== null && queueMicrotask(() => l(!0));
		}),
		o
	);
});
/** @line 150 */
(function flush_waiting(continued = false) {
	var fns = waiting;
	if (fns === null) return;
	waiting = continued ? null : [];
	if (continued) resolver = null;
	for (const fn2 of fns) fn2();
});
/** @line 150 */
(function l(c = !1) {
	var u = f;
	if (u !== null) {
		((f = c ? null : []), c && (a = null));
		for (let m of u) m();
	}
});
/** @line 150 */
(function f(e = !1) {
	var t = u;
	if (null !== t) for (let n of ((u = e ? null : []), e && (s = null), t)) n();
});
/** @line 158 */
() => {
	var effect2 =
		/** @type {Effect} */
		active_effect;
	if (dev_fallback_default) {
		reactivity_loss_tracker = {
			effect: effect2,
			effect_deps: /* @__PURE__ */ new Set(),
			warned: false,
		};
	}
	var d = deferred();
	try {
		var result = fn();
		if (result === UNINITIALIZED) return;
		var promise = Promise.resolve(result);
		var abort_signal2 = abort_controller?.signal;
		promise.then(
			(value) => {
				unset_context();
				if (!abort_signal2?.aborted) d.resolve(value);
			},
			(e) => {
				unset_context();
				if (abort_signal2?.aborted || (e === STALE_REACTION && runner === null)) {
					return;
				}
				d.reject(e === STALE_REACTION ? OBSOLETE : e);
			},
		);
	} catch (error) {
		d.reject(error);
	}
	if (dev_fallback_default) {
		if (reactivity_loss_tracker) {
			if (effect2.deps !== null) {
				const skipped_deps = get_skipped_deps();
				for (let i = 0; i < skipped_deps; i += 1) {
					reactivity_loss_tracker.effect_deps.add(effect2.deps[i]);
				}
			}
			if (new_deps !== null) {
				for (let i = 0; i < new_deps.length; i += 1) {
					reactivity_loss_tracker.effect_deps.add(new_deps[i]);
				}
			}
		}
		reactivity_loss_tracker = null;
	}
	var batch =
		/** @type {Batch} */
		current_batch;
	var decrement_pending = increment_pending();
	batch.async_deriveds?.get(effect2)?.reject(OBSOLETE);
	deferreds.add(d);
	(batch.async_deriveds ??= /* @__PURE__ */ new Map()).set(effect2, d);
	const handler = (value, error = void 0) => {
		if (dev_fallback_default) {
			invariant(view_batch === null, "Batch is currently active");
			reactivity_loss_tracker = null;
		}
		if (waiting !== null && error !== OBSOLETE) {
			resolver ??= batch;
			if (merge_target(batch) !== merge_target(resolver)) {
				waiting.push(() => {
					var obsolete =
						(effect2.f & DESTROYED) !== 0 ||
						(batch.linked ? batch.async_deriveds?.get(effect2) !== d : !merge_target(batch).linked);
					handler(value, obsolete ? OBSOLETE : error);
				});
				return;
			}
		}
		decrement_pending();
		deferreds.delete(d);
		if (error) {
			if (
				waiting !== null &&
				resolver !== null &&
				(deferreds.size > 0 || error === OBSOLETE) &&
				merge_target(resolver) === merge_target(batch) &&
				merge_target(batch).async_deriveds?.get(effect2) === d
			) {
				resolver = null;
				flush_waiting();
				return;
			} else if (error === OBSOLETE) {
				return;
			}
		}
		var same = signal.equals(value) && !error && (signal.f & ERROR_VALUE) === 0;
		merge_target(batch).capture(signal, error ?? value, same, !!error);
		if (runner !== null) {
			runner.switch(batch);
			runner.continued.push(() => flush_waiting(true));
			runner = null;
		}
		onready?.(error);
		onready = void 0;
		if (dev_fallback_default && location !== void 0 && !signal.equals(value)) {
			recent_async_deriveds.add(signal);
			setTimeout(() => {
				if (recent_async_deriveds.has(signal) && (effect2.f & DESTROYED) === 0) {
					await_waterfall({
						name:
							/** @type {string} */
							signal.label,
						location,
					});
					recent_async_deriveds.delete(signal);
				}
			});
		}
	};
	d.promise.then(handler, (e) => handler(null, e || "unknown"));
};
/** @line 158 */
() => {
	var c = E;
	_ && (Ue = { effect: c, effect_deps: new Set(), warned: !1 });
	var u = $o();
	try {
		var m = e();
		if (m === H) return;
		var d = Promise.resolve(m),
			p = et?.signal;
		d.then(
			(w) => {
				(St(), p?.aborted || u.resolve(w));
			},
			(w) => {
				(St(), !(p?.aborted || (w === Ir && s === null)) && u.reject(w === Ir ? wt : w));
			},
		);
	} catch (w) {
		u.reject(w);
	}
	if (_) {
		if (Ue) {
			if (c.deps !== null) {
				let w = qn();
				for (let b = 0; b < w; b += 1) Ue.effect_deps.add(c.deps[b]);
			}
			if (ae !== null) for (let w = 0; w < ae.length; w += 1) Ue.effect_deps.add(ae[w]);
		}
		Ue = null;
	}
	var y = S,
		v = Bo();
	(y.async_deriveds?.get(c)?.reject(wt), i.add(u), (y.async_deriveds ??= new Map()).set(c, u));
	let g = (w, b = void 0) => {
		if (
			(_ && (In(J === null, "Batch is currently active"), (Ue = null)),
			f !== null && b !== wt && ((a ??= y), we(y) !== we(a)))
		) {
			f.push(() => {
				var N = (c.f & 16384) !== 0 || (y.linked ? y.async_deriveds?.get(c) !== u : !we(y).linked);
				g(w, N ? wt : b);
			});
			return;
		}
		if ((v(), i.delete(u), b)) {
			if (
				f !== null &&
				a !== null &&
				(i.size > 0 || b === wt) &&
				we(a) === we(y) &&
				we(y).async_deriveds?.get(c) === u
			) {
				((a = null), l());
				return;
			} else if (b === wt) return;
		}
		var T = o.equals(w) && !b && (o.f & 8388608) === 0;
		(we(y).capture(o, b ?? w, T, !!b),
			s !== null && (s.switch(y), s.continued.push(() => l(!0)), (s = null)),
			n?.(b),
			(n = void 0),
			_ &&
				r !== void 0 &&
				!o.equals(w) &&
				(Yn.add(o),
				setTimeout(() => {
					Yn.has(o) && (c.f & 16384) === 0 && (Ya({ name: o.label, location: r }), Yn.delete(o));
				})));
	};
	u.promise.then(g, (w) => g(null, w || "unknown"));
};
/** @line 185 */
(e) => {
	unset_context();
	if (abort_signal2?.aborted || (e === STALE_REACTION && runner === null)) {
		return;
	}
	d.reject(e === STALE_REACTION ? OBSOLETE : e);
};
/** @line 185 */
(w) => {
	(St(), !(p?.aborted || (w === Ir && s === null)) && u.reject(w === Ir ? wt : w));
};
/** @line 185 */
(e) => {
	(e0(), h?.aborted || (e === J && null === o) || c.reject(e === J ? tt : e));
};
/** @line 235 */
(value, error = void 0) => {
	if (dev_fallback_default) {
		invariant(view_batch === null, "Batch is currently active");
		reactivity_loss_tracker = null;
	}
	if (waiting !== null && error !== OBSOLETE) {
		resolver ??= batch;
		if (merge_target(batch) !== merge_target(resolver)) {
			waiting.push(() => {
				var obsolete =
					(effect2.f & DESTROYED) !== 0 ||
					(batch.linked ? batch.async_deriveds?.get(effect2) !== d : !merge_target(batch).linked);
				handler(value, obsolete ? OBSOLETE : error);
			});
			return;
		}
	}
	decrement_pending();
	deferreds.delete(d);
	if (error) {
		if (
			waiting !== null &&
			resolver !== null &&
			(deferreds.size > 0 || error === OBSOLETE) &&
			merge_target(resolver) === merge_target(batch) &&
			merge_target(batch).async_deriveds?.get(effect2) === d
		) {
			resolver = null;
			flush_waiting();
			return;
		} else if (error === OBSOLETE) {
			return;
		}
	}
	var same = signal.equals(value) && !error && (signal.f & ERROR_VALUE) === 0;
	merge_target(batch).capture(signal, error ?? value, same, !!error);
	if (runner !== null) {
		runner.switch(batch);
		runner.continued.push(() => flush_waiting(true));
		runner = null;
	}
	onready?.(error);
	onready = void 0;
	if (dev_fallback_default && location !== void 0 && !signal.equals(value)) {
		recent_async_deriveds.add(signal);
		setTimeout(() => {
			if (recent_async_deriveds.has(signal) && (effect2.f & DESTROYED) === 0) {
				await_waterfall({
					name:
						/** @type {string} */
						signal.label,
					location,
				});
				recent_async_deriveds.delete(signal);
			}
		});
	}
};
/** @line 235 */
(w, b = void 0) => {
	if (
		(_ && (In(J === null, "Batch is currently active"), (Ue = null)),
		f !== null && b !== wt && ((a ??= y), we(y) !== we(a)))
	) {
		f.push(() => {
			var N = (c.f & 16384) !== 0 || (y.linked ? y.async_deriveds?.get(c) !== u : !we(y).linked);
			g(w, N ? wt : b);
		});
		return;
	}
	if ((v(), i.delete(u), b)) {
		if (
			f !== null &&
			a !== null &&
			(i.size > 0 || b === wt) &&
			we(a) === we(y) &&
			we(y).async_deriveds?.get(c) === u
		) {
			((a = null), l());
			return;
		} else if (b === wt) return;
	}
	var T = o.equals(w) && !b && (o.f & 8388608) === 0;
	(we(y).capture(o, b ?? w, T, !!b),
		s !== null && (s.switch(y), s.continued.push(() => l(!0)), (s = null)),
		n?.(b),
		(n = void 0),
		_ &&
			r !== void 0 &&
			!o.equals(w) &&
			(Yn.add(o),
			setTimeout(() => {
				Yn.has(o) && (c.f & 16384) === 0 && (Ya({ name: o.label, location: r }), Yn.delete(o));
			})));
};
/** @line 248 */
() => {
	var obsolete =
		(effect2.f & DESTROYED) !== 0 ||
		(batch.linked ? batch.async_deriveds?.get(effect2) !== d : !merge_target(batch).linked);
	handler(value, obsolete ? OBSOLETE : error);
};
/** @line 248 */
() => {
	var N = (c.f & 16384) !== 0 || (y.linked ? y.async_deriveds?.get(c) !== u : !we(y).linked);
	g(w, N ? wt : b);
};
/** @line 302 */
() => {
	if (recent_async_deriveds.has(signal) && (effect2.f & DESTROYED) === 0) {
		await_waterfall({
			name:
				/** @type {string} */
				signal.label,
			location,
		});
		recent_async_deriveds.delete(signal);
	}
};
/** @line 302 */
() => {
	Yn.has(o) && (c.f & 16384) === 0 && (Ya({ name: o.label, location: r }), Yn.delete(o));
};
/** @line 317 */
() => {
	onready?.(OBSOLETE);
	onready = void 0;
	for (const d of deferreds) {
		d.reject(OBSOLETE);
	}
	if (waiting !== null) queueMicrotask(() => flush_waiting(true));
};
/** @line 317 */
() => {
	(n?.(wt), (n = void 0));
	for (let c of i) c.reject(wt);
	f !== null && queueMicrotask(() => l(!0));
};
/** @line 317 */
() => {
	for (let e of (r?.(tt), (r = void 0), i)) e.reject(tt);
	null !== u && queueMicrotask(() => f(!0));
};
/** @line 342 */
(function async_derived(fn, label, location) {
	if (!current_runner) {
		async_derived_orphan();
	}
	const runner = current_runner;
	const batch =
		/** @type {Batch} */
		current_batch;
	return new Promise((fulfil, reject) => {
		var source2 = /* @__PURE__ */ async_expression(
			() => {
				var effect2 =
					/** @type {Effect} */
					active_effect;
				var target = merge_target(
					/** @type {Batch} */
					current_batch,
				);
				if (runner.running && target !== batch && is_uninitialized(source2)) {
					for (var i = index2 - 1; i >= 0; i--) {
						var s = runner.signals[i];
						if (is_uninitialized(s)) {
							get(s);
							var pending3 =
								/** @type {Batch} */
								current_batch.async_deriveds;
							pending3?.get(effect2)?.reject(OBSOLETE);
							pending3?.delete(effect2);
							return UNINITIALIZED;
						}
					}
				}
				return fn();
			},
			label,
			location,
			(error) => {
				if (error === void 0)
					fulfil(
						/** @type {Source<V>} */
						source2,
					);
				else reject(error);
			},
		);
		var index2 = runner.signals.push(source2) - 1;
	});
});
/** @line 342 */
(function Vf(e, t, r) {
	Zt || ff();
	let n = Zt,
		o = S;
	return new Promise((i, s) => {
		var a = ds(
				() => {
					var l = E,
						c = we(S);
					if (n.running && c !== o && Vo(a))
						for (var u = f - 1; u >= 0; u--) {
							var m = n.signals[u];
							if (Vo(m)) {
								R(m);
								var d = S.async_deriveds;
								return (d?.get(l)?.reject(wt), d?.delete(l), H);
							}
						}
					return e();
				},
				t,
				r,
				(l) => {
					l === void 0 ? i(a) : s(l);
				},
			),
			f = n.signals.push(a) - 1;
	});
});
/** @line 350 */
(fulfil, reject) => {
	var source2 = /* @__PURE__ */ async_expression(
		() => {
			var effect2 =
				/** @type {Effect} */
				active_effect;
			var target = merge_target(
				/** @type {Batch} */
				current_batch,
			);
			if (runner.running && target !== batch && is_uninitialized(source2)) {
				for (var i = index2 - 1; i >= 0; i--) {
					var s = runner.signals[i];
					if (is_uninitialized(s)) {
						get(s);
						var pending3 =
							/** @type {Batch} */
							current_batch.async_deriveds;
						pending3?.get(effect2)?.reject(OBSOLETE);
						pending3?.delete(effect2);
						return UNINITIALIZED;
					}
				}
			}
			return fn();
		},
		label,
		location,
		(error) => {
			if (error === void 0)
				fulfil(
					/** @type {Source<V>} */
					source2,
				);
			else reject(error);
		},
	);
	var index2 = runner.signals.push(source2) - 1;
};
/** @line 350 */
(i, s) => {
	var a = ds(
			() => {
				var l = E,
					c = we(S);
				if (n.running && c !== o && Vo(a))
					for (var u = f - 1; u >= 0; u--) {
						var m = n.signals[u];
						if (Vo(m)) {
							R(m);
							var d = S.async_deriveds;
							return (d?.get(l)?.reject(wt), d?.delete(l), H);
						}
					}
				return e();
			},
			t,
			r,
			(l) => {
				l === void 0 ? i(a) : s(l);
			},
		),
		f = n.signals.push(a) - 1;
};
/** @line 350 */
(i, o) => {
	var s = tn(
			() => {
				var t = rV,
					n = e5(tv);
				if (r.running && n !== l && tl(s))
					for (var i = u - 1; i >= 0; i--) {
						var o = r.signals[i];
						if (tl(o)) {
							lh(o);
							var f = tv.async_deriveds;
							return (f?.get(t)?.reject(tt), f?.delete(t), a);
						}
					}
				return e();
			},
			t,
			n,
			(e) => {
				void 0 === e ? i(s) : o(e);
			},
		),
		u = r.signals.push(s) - 1;
};
/** @line 352 */
() => {
	var effect2 =
		/** @type {Effect} */
		active_effect;
	var target = merge_target(
		/** @type {Batch} */
		current_batch,
	);
	if (runner.running && target !== batch && is_uninitialized(source2)) {
		for (var i = index2 - 1; i >= 0; i--) {
			var s = runner.signals[i];
			if (is_uninitialized(s)) {
				get(s);
				var pending3 =
					/** @type {Batch} */
					current_batch.async_deriveds;
				pending3?.get(effect2)?.reject(OBSOLETE);
				pending3?.delete(effect2);
				return UNINITIALIZED;
			}
		}
	}
	return fn();
};
/** @line 352 */
() => {
	var l = E,
		c = we(S);
	if (n.running && c !== o && Vo(a))
		for (var u = f - 1; u >= 0; u--) {
			var m = n.signals[u];
			if (Vo(m)) {
				R(m);
				var d = S.async_deriveds;
				return (d?.get(l)?.reject(wt), d?.delete(l), H);
			}
		}
	return e();
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/effects.js
 * @license MIT
 */
/** @line 61 */
(function validate_effect(rune) {
	if (active_effect === null) {
		if (active_reaction === null) {
			effect_orphan({ rune });
		}
		effect_in_unowned_derived();
	}
	if (is_destroying_effect) {
		effect_in_teardown({ rune });
	}
});
/** @line 61 */
(function zi(e) {
	(v === null && (x === null && ri({ rune: e }), ti()), de && ei({ rune: e }));
});
/** @line 79 */
(function push_effect(effect2, parent_effect) {
	var parent_last = parent_effect.last;
	if (parent_last === null) {
		parent_effect.last = parent_effect.first = effect2;
	} else {
		parent_last.next = effect2;
		effect2.prev = parent_last;
		parent_effect.last = effect2;
	}
});
/** @line 79 */
(function ia(e, t) {
	var r = t.last;
	r === null ? (t.last = t.first = e) : ((r.next = e), (e.prev = r), (t.last = e));
});
/** @line 95 */
(function create_effect(type, fn) {
	var parent = active_effect;
	if (dev_fallback_default) {
		while (parent !== null && (parent.f & EAGER_EFFECT) !== 0) {
			parent = parent.parent;
		}
	}
	if (parent !== null && (parent.f & INERT) !== 0) {
		type |= INERT;
	}
	var effect2 = {
		ctx: component_context,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: type | DIRTY | CONNECTED,
		first: null,
		fn,
		last: null,
		next: null,
		parent,
		b: parent && parent.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null,
		r: current_renderer,
	};
	if (dev_fallback_default) {
		effect2.component_function = dev_current_component_function;
	}
	var e = effect2;
	if ((type & EFFECT) !== 0) {
		if (collected_effects !== null) {
			collected_effects.push(effect2);
		} else {
			Batch.ensure().schedule(effect2, DIRTY);
		}
	} else if (fn !== null) {
		try {
			update_effect(effect2);
		} catch (e2) {
			destroy_effect(effect2);
			throw e2;
		}
		if (
			e.edges === null &&
			e.teardown === null &&
			e.nodes === null &&
			e.first === e.last && // either `null`, or a singular child
			(e.f & EFFECT_PRESERVED) === 0
		) {
			e = e.first;
			if ((type & BLOCK_EFFECT) !== 0 && (type & EFFECT_TRANSPARENT) !== 0 && e !== null) {
				e.f |= EFFECT_TRANSPARENT;
			}
		}
	}
	if (e !== null) {
		e.parent = parent;
		if (parent !== null) {
			push_effect(e, parent);
		}
		if (
			active_reaction !== null &&
			(active_reaction.f & DERIVED) !== 0 &&
			(type & ROOT_EFFECT) === 0
		) {
			var derived2 =
				/** @type {Derived} */
				active_reaction;
			(derived2.effects ??= []).push(e);
		}
	}
	return effect2;
});
/** @line 95 */
(function Ft(e, t) {
	var r = v;
	if (f) for (; r !== null && (r.f & 131072) !== 0;) r = r.parent;
	r !== null && (r.f & 8192) !== 0 && (e |= 8192);
	var n = {
		ctx: w,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | 2048 | 512,
		first: null,
		fn: t,
		last: null,
		next: null,
		parent: r,
		b: r && r.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null,
		r: y,
	};
	f && (n.component_function = Pe);
	var o = n;
	if ((e & 4) !== 0) Ot !== null ? Ot.push(n) : ie.ensure().schedule(n, 2048);
	else if (t !== null) {
		try {
			Xe(n);
		} catch (s) {
			throw (Q(n), s);
		}
		o.edges === null &&
			o.teardown === null &&
			o.nodes === null &&
			o.first === o.last &&
			(o.f & 524288) === 0 &&
			((o = o.first), (e & 16) !== 0 && (e & 65536) !== 0 && o !== null && (o.f |= 65536));
	}
	if (
		o !== null &&
		((o.parent = r), r !== null && ia(o, r), x !== null && (x.f & 2) !== 0 && (e & 64) === 0)
	) {
		var i = x;
		(i.effects ??= []).push(o);
	}
	return n;
});
/** @line 213 */
(function user_effect(fn) {
	validate_effect("$effect");
	if (dev_fallback_default) {
		define_property(fn, "name", {
			value: "$effect",
		});
	}
	var flags2 =
		/** @type {Effect} */
		active_effect.f;
	var defer =
		!active_reaction &&
		(flags2 & BRANCH_EFFECT) !== 0 &&
		component_context !== null &&
		!component_context.i;
	if (defer) {
		var context =
			/** @type {ComponentContext} */
			component_context;
		(context.e ??= []).push(fn);
	} else {
		return create_user_effect(fn);
	}
});
/** @line 213 */
(function $r(e) {
	(zi("$effect"), f && V(e, "name", { value: "$effect" }));
	var t = v.f,
		r = !x && (t & 32) !== 0 && w !== null && !w.i;
	if (r) {
		var n = w;
		(n.e ??= []).push(e);
	} else return Vn(e);
});
/** @line 297 */
(function component_root(fn) {
	Batch.ensure();
	const effect2 = create_effect(ROOT_EFFECT | EFFECT_PRESERVED, fn);
	return (options = {}) => {
		return new Promise((fulfil) => {
			if (options.outro) {
				pause_effect(effect2, () => {
					destroy_effect(effect2);
					fulfil(void 0);
				});
			} else {
				destroy_effect(effect2);
				fulfil(void 0);
			}
		});
	};
});
/** @line 297 */
(function ji(e) {
	ie.ensure();
	let t = Ft(524352, e);
	return (r = {}) =>
		new Promise((n) => {
			r.outro
				? nr(t, () => {
						(Q(t), n(void 0));
					})
				: (Q(t), n(void 0));
		});
});
/** @line 301 */
(options = {}) => {
	return new Promise((fulfil) => {
		if (options.outro) {
			pause_effect(effect2, () => {
				destroy_effect(effect2);
				fulfil(void 0);
			});
		} else {
			destroy_effect(effect2);
			fulfil(void 0);
		}
	});
};
/** @line 301 */
(r = {}) =>
	new Promise((n) => {
		r.outro
			? nr(t, () => {
					(Q(t), n(void 0));
				})
			: (Q(t), n(void 0));
	});
/** @line 302 */
(fulfil) => {
	if (options.outro) {
		pause_effect(effect2, () => {
			destroy_effect(effect2);
			fulfil(void 0);
		});
	} else {
		destroy_effect(effect2);
		fulfil(void 0);
	}
};
/** @line 302 */
(n) => {
	r.outro
		? nr(t, () => {
				(Q(t), n(void 0));
			})
		: (Q(t), n(void 0));
};
/** @line 463 */
(function execute_effect_teardown(effect2) {
	var teardown2 = effect2.teardown;
	if (teardown2 !== null) {
		effect2.teardown = null;
		const previously_destroying_effect = is_destroying_effect;
		const previous_teardown_version = teardown_version;
		const previous_teardown_context = teardown_context;
		const previous_reaction = active_reaction;
		set_is_destroying_effect(true);
		set_active_reaction(null);
		try {
			teardown2.call(null);
		} catch (error) {
			invoke_error_boundary(error, effect2.parent);
		} finally {
			set_is_destroying_effect(previously_destroying_effect, previous_teardown_version);
			set_teardown_context(previous_teardown_context);
			set_active_reaction(previous_reaction);
		}
	}
});
/** @line 463 */
(function go(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let r = de,
			n = er,
			o = H,
			i = x;
		(mo(!0), re(null));
		try {
			t.call(null);
		} catch (s) {
			Te(s, e.parent);
		} finally {
			(mo(r, n), an(o), re(i));
		}
	}
});
/** @line 496 */
(function destroy_effect_children(signal, remove_dom = false, after = null) {
	var effect2 = after === null ? signal.first : after.next;
	if (after === null) signal.first = signal.last = null;
	while (effect2 !== null) {
		abort_all(effect2);
		var next2 = effect2.next;
		if ((effect2.f & ROOT_EFFECT) !== 0) {
			if (after !== null) unlink_effect(effect2);
			detach_root_effect(effect2);
		} else {
			destroy_effect(effect2, remove_dom);
		}
		effect2 = next2;
	}
});
/** @line 496 */
(function zt(e, t = !1, r = null) {
	var n = r === null ? e.first : r.next;
	for (r === null && (e.first = e.last = null); n !== null;) {
		dr(n);
		var o = n.next;
		((n.f & 64) !== 0 ? (r !== null && gr(n), Wi(n)) : Q(n, t), (n = o));
	}
});
/** @line 520 */
(function destroy_block_effect_children(signal) {
	var effect2 = signal.first;
	while (effect2 !== null) {
		var next2 = effect2.next;
		if ((effect2.f & ROOT_EFFECT) !== 0) {
			unlink_effect(effect2);
			detach_root_effect(effect2);
		} else if ((effect2.f & BRANCH_EFFECT) === 0) {
			destroy_effect(effect2);
		}
		effect2 = next2;
	}
});
/** @line 520 */
(function Gi(e) {
	for (var t = e.first; t !== null;) {
		var r = t.next;
		((t.f & 64) !== 0 ? (gr(t), Wi(t)) : (t.f & 32) === 0 && Q(t), (t = r));
	}
});
/** @line 554 */
(function destroy_effect(effect2, remove_dom = true) {
	var removed = false;
	var previous_renderer = custom_renderers_flag ? push_renderer(effect2.r) : null;
	try {
		if (remove_dom && effect2.nodes !== null && effect2.nodes.end !== null) {
			remove_effect_dom(
				effect2.nodes.start,
				/** @type {TemplateNode} */
				effect2.nodes.end,
			);
			removed = true;
		}
		effect2.f |= DESTROYING;
		destroy_effect_children(effect2, remove_dom && !removed);
		remove_reactions(effect2);
		var transitions = effect2.nodes && effect2.nodes.t;
		if (transitions !== null) {
			for (const transition2 of transitions) {
				transition2.stop();
			}
		}
		execute_effect_teardown(effect2);
	} finally {
		if (custom_renderers_flag) pop_renderer(previous_renderer);
	}
	effect2.f ^= DESTROYING;
	effect2.f |= DESTROYED;
	var parent = effect2.parent;
	if (parent !== null && parent.first !== null) {
		unlink_effect(effect2);
	}
	if (dev_fallback_default) {
		effect2.component_function = null;
	}
	effect2.next =
		effect2.prev =
		effect2.teardown =
		effect2.ctx =
		effect2.deps =
		effect2.dv =
		effect2.edges =
		effect2.fn =
		effect2.nodes =
		effect2.ac =
		effect2.b =
		effect2.r =
			null;
});
/** @line 554 */
(function Q(e, t = !0) {
	var r = !1,
		n = I ? se(e.r) : null;
	try {
		(t && e.nodes !== null && e.nodes.end !== null && (wo(e.nodes.start, e.nodes.end), (r = !0)),
			(e.f |= 33554432),
			zt(e, t && !r),
			pr(e));
		var o = e.nodes && e.nodes.t;
		if (o !== null) for (let s of o) s.stop();
		go(e);
	} finally {
		I && ae(n);
	}
	((e.f ^= 33554432), (e.f |= 16384));
	var i = e.parent;
	(i !== null && i.first !== null && gr(e),
		f && (e.component_function = null),
		(e.next =
			e.prev =
			e.teardown =
			e.ctx =
			e.deps =
			e.dv =
			e.edges =
			e.fn =
			e.nodes =
			e.ac =
			e.b =
			e.r =
				null));
});
/** @line 619 */
(function remove_effect_dom(node, end) {
	while (node !== null) {
		var next2 = node === end ? null : get_next_sibling(node);
		remove_node(
			/** @type {ChildNode} */
			node,
		);
		node = next2;
	}
});
/** @line 619 */
(function wo(e, t) {
	for (; e !== null;) {
		var r = e === t ? null : ee(e);
		(ot(e), (e = r));
	}
});
/** @line 634 */
(function unlink_effect(effect2) {
	var parent = effect2.parent;
	var prev = effect2.prev;
	var next2 = effect2.next;
	if (prev !== null) prev.next = next2;
	if (next2 !== null) next2.prev = prev;
	if (parent !== null) {
		if (parent.first === effect2) parent.first = next2;
		if (parent.last === effect2) parent.last = prev;
	}
});
/** @line 634 */
(function gr(e) {
	var t = e.parent,
		r = e.prev,
		n = e.next;
	(r !== null && (r.next = n),
		n !== null && (n.prev = r),
		t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r)));
});
/** @line 634 */
(function th(e) {
	var t = e.parent,
		r = e.prev,
		n = e.next;
	(null !== r && (r.next = n),
		null !== n && (n.prev = r),
		null !== t && (t.first === e && (t.first = n), t.last === e && (t.last = r)));
});
/** @line 659 */
(function pause_effect(effect2, callback, destroy = true) {
	var transitions = [];
	effect2.f |= PAUSED;
	pause_children(effect2, transitions, true);
	var fn = () => {
		if (destroy) destroy_effect(effect2);
		if (callback) callback();
	};
	var remaining = transitions.length;
	if (remaining > 0) {
		var context = teardown_context;
		var check = () => {
			if (!--remaining) {
				var previous_context = teardown_context;
				try {
					if (context) {
						context.derived_cache?.clear();
						set_teardown_context(context);
					}
					fn();
				} finally {
					if (context) set_teardown_context(previous_context);
				}
			}
		};
		for (var transition2 of transitions) {
			transition2.out(check);
		}
	} else {
		fn();
	}
});
/** @line 659 */
(function nr(e, t, r = !0) {
	var n = [];
	((e.f |= 256), Ki(e, n, !0));
	var o = () => {
			(r && Q(e), t && t());
		},
		i = n.length;
	if (i > 0) {
		var s = H,
			a = () => {
				if (!--i) {
					var _ = H;
					try {
						(s && (s.derived_cache?.clear(), an(s)), o());
					} finally {
						s && an(_);
					}
				}
			};
		for (var u of n) u.out(a);
	} else o();
});
/** @line 676 */
() => {
	if (!--remaining) {
		var previous_context = teardown_context;
		try {
			if (context) {
				context.derived_cache?.clear();
				set_teardown_context(context);
			}
			fn();
		} finally {
			if (context) set_teardown_context(previous_context);
		}
	}
};
/** @line 676 */
() => {
	if (!--i) {
		var _ = H;
		try {
			(s && (s.derived_cache?.clear(), an(s)), o());
		} finally {
			s && an(_);
		}
	}
};
/** @line 707 */
(function pause_children(effect2, transitions, local) {
	if ((effect2.f & INERT) !== 0) return;
	effect2.f ^= INERT;
	var t = effect2.nodes && effect2.nodes.t;
	if (t !== null) {
		for (const transition2 of t) {
			if (transition2.is_global || local) {
				transitions.push(transition2);
			}
		}
	}
	var child2 = effect2.first;
	while (child2 !== null) {
		var sibling2 = child2.next;
		if ((child2.f & (ROOT_EFFECT | EFFECT_OFFSCREEN)) === 0) {
			var transparent =
				(child2.f & EFFECT_TRANSPARENT) !== 0 || // If this is a branch effect without a block effect parent,
				// it means the parent block effect was pruned. In that case,
				// transparency information was transferred to the branch effect.
				((child2.f & BRANCH_EFFECT) !== 0 && (effect2.f & BLOCK_EFFECT) !== 0);
			pause_children(child2, transitions, transparent ? local : false);
		}
		child2 = sibling2;
	}
});
/** @line 707 */
(function Ki(e, t, r) {
	if ((e.f & 8192) === 0) {
		e.f ^= 8192;
		var n = e.nodes && e.nodes.t;
		if (n !== null) for (let a of n) (a.is_global || r) && t.push(a);
		for (var o = e.first; o !== null;) {
			var i = o.next;
			if ((o.f & 268435520) === 0) {
				var s = (o.f & 65536) !== 0 || ((o.f & 32) !== 0 && (e.f & 16) !== 0);
				Ki(o, t, s ? r : !1);
			}
			o = i;
		}
	}
});
/** @line 810 */
(function move_effect(effect2, fragment) {
	if (!effect2.nodes) return;
	var previous_renderer = custom_renderers_flag ? push_renderer(effect2.r) : null;
	try {
		var node = effect2.nodes.start;
		var end = effect2.nodes.end;
		while (node !== null) {
			var next2 = node === end ? null : get_next_sibling(node);
			append_child(fragment, node);
			node = next2;
		}
	} finally {
		if (custom_renderers_flag) pop_renderer(previous_renderer);
	}
});
/** @line 810 */
(function dn(e, t) {
	if (e.nodes) {
		var r = I ? se(e.r) : null;
		try {
			for (var n = e.nodes.start, o = e.nodes.end; n !== null;) {
				var i = n === o ? null : ee(n);
				(xe(t, n), (n = i));
			}
		} finally {
			I && ae(r);
		}
	}
});
/** @line 329 */
(function legacy_pre_effect(deps, fn) {
	var context =
		/** @type {ComponentContextLegacy} */
		component_context;
	var token = { effect: null, ran: false, deps };
	context.l.$.push(token);
	token.effect = render_effect(() => {
		deps();
		if (token.ran) return;
		token.ran = true;
		var effect2 =
			/** @type {Effect} */
			active_effect;
		try {
			set_active_effect(effect2.parent);
			untrack(fn);
		} finally {
			set_active_effect(effect2);
		}
	});
});
/** @line 329 */
(function Tl(e, t) {
	var r = M,
		n = { effect: null, ran: !1, deps: e };
	(r.l.$.push(n),
		(n.effect = G(() => {
			if ((e(), !n.ran)) {
				n.ran = !0;
				var o = E;
				try {
					(ce(o.parent), L(t));
				} finally {
					ce(o);
				}
			}
		})));
});
/** @line 337 */
() => {
	deps();
	if (token.ran) return;
	token.ran = true;
	var effect2 =
		/** @type {Effect} */
		active_effect;
	try {
		set_active_effect(effect2.parent);
		untrack(fn);
	} finally {
		set_active_effect(effect2);
	}
};
/** @line 337 */
() => {
	if ((e(), !n.ran)) {
		n.ran = !0;
		var o = E;
		try {
			(ce(o.parent), L(t));
		} finally {
			ce(o);
		}
	}
};
/** @line 361 */
(function legacy_pre_effect_reset() {
	var context =
		/** @type {ComponentContextLegacy} */
		component_context;
	render_effect(() => {
		for (var token of context.l.$) {
			token.deps();
			var effect2 = token.effect;
			if ((effect2.f & (DIRTY | MAYBE_DIRTY)) === 0 && effect2.edges !== null) {
				set_signal_status(effect2, MAYBE_DIRTY);
			}
			if (is_dirty(effect2)) {
				update_effect(effect2);
			}
			token.ran = false;
		}
	});
});
/** @line 361 */
(function Sl() {
	var e = M;
	G(() => {
		for (var t of e.l.$) {
			t.deps();
			var r = t.effect;
			((r.f & 6144) === 0 && r.edges !== null && ee(r, 4096), Rt(r) && Ct(r), (t.ran = !1));
		}
	});
});
/** @line 364 */
() => {
	for (var token of context.l.$) {
		token.deps();
		var effect2 = token.effect;
		if ((effect2.f & (DIRTY | MAYBE_DIRTY)) === 0 && effect2.edges !== null) {
			set_signal_status(effect2, MAYBE_DIRTY);
		}
		if (is_dirty(effect2)) {
			update_effect(effect2);
		}
		token.ran = false;
	}
};
/** @line 364 */
() => {
	for (var t of e.l.$) {
		t.deps();
		var r = t.effect;
		((r.f & 6144) === 0 && r.edges !== null && ee(r, 4096), Rt(r) && Ct(r), (t.ran = !1));
	}
};
/** @line 408 */
(function template_effect(fn, sync2 = [], async2 = [], blockers = []) {
	flatten(blockers, sync2, async2, (values) => {
		create_effect(0, () => {
			fn(...values.map(get));
		});
	});
});
/** @line 619 */
(function rg(e, t) {
	for (; null !== e;) {
		var n = e === t ? null : nw(e);
		(nR(e), (e = n));
	}
});
/** @line 750 */
(function resume_effect(effect2) {
	if ((effect2.f & (PAUSED | INERT)) === 0) return;
	var intro = (effect2.f & EFFECT_OFFSCREEN) === 0;
	if (intro) effect2.f &= ~PAUSED;
	resume_children(effect2, true, intro);
});
/** @line 750 */
(function Ut(e) {
	if ((e.f & 8448) !== 0) {
		var t = (e.f & 268435456) === 0;
		(t && (e.f &= -257), Cl(e, !0, t));
	}
});
/** @line 765 */
(function resume_children(effect2, local, intro) {
	effect2.f &= ~INERT;
	var needs_reveal =
		async_mode_flag && (effect2.f & BOUNDARY_EFFECT) !== 0 && effect2.b?.is_pending;
	if ((effect2.f & (DIRTY | MAYBE_DIRTY)) !== 0 || needs_reveal) {
		Batch.ensure().schedule(effect2, MAYBE_DIRTY);
	}
	var child2 = effect2.first;
	while (child2 !== null) {
		var sibling2 = child2.next;
		var transparent = (child2.f & EFFECT_TRANSPARENT) !== 0 || (child2.f & BRANCH_EFFECT) !== 0;
		if ((child2.f & (PAUSED | ROOT_EFFECT | EFFECT_OFFSCREEN)) === 0) {
			resume_children(child2, transparent ? local : false, intro);
		}
		child2 = sibling2;
	}
	var t = effect2.nodes && effect2.nodes.t;
	if (intro && t !== null) {
		for (const transition2 of t) {
			if (transition2.is_global || local) {
				transition2.in();
			}
		}
	}
});
/** @line 765 */
(function Cl(e, t, r) {
	e.f &= -8193;
	var n = $ && (e.f & 128) !== 0 && e.b?.is_pending;
	((e.f & 6144) !== 0 || n) && Ke.ensure().schedule(e, 4096);
	for (var o = e.first; o !== null;) {
		var i = o.next,
			s = (o.f & 65536) !== 0 || (o.f & 32) !== 0;
		((o.f & 268435776) === 0 && Cl(o, s ? t : !1, r), (o = i));
	}
	var a = e.nodes && e.nodes.t;
	if (r && a !== null) for (let f of a) (f.is_global || t) && f.in();
});
/** @line 810 */
(function rb(e, t) {
	if (e.nodes)
		for (var n = e.nodes.start, r = e.nodes.end; null !== n;) {
			var l = n === r ? null : nw(n);
			(nq(t, n), (n = l));
		}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/equality.js
 * @license MIT
 */
/** @line 13 */
(function safe_not_equal(a, b) {
	return a != a
		? b == b
		: a !== b || (a !== null && typeof a === "object") || typeof a === "function";
});
/** @line 13 */
(function Mn(e, t) {
	return e != e
		? t == t
		: e !== t || (e !== null && typeof e == "object") || typeof e == "function";
});
/** @line 13 */
(function ec(e, t) {
	return e != e
		? t == t
		: e !== t || (null !== e && "object" == typeof e) || "function" == typeof e;
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/props.js
 * @license MIT
 */
/** @line 60 */
({
	method(target, key2) {
		if (target.exclude.has(key2)) return;
		if (key2 in target.props) {
			return {
				enumerable: true,
				configurable: true,
				value: target.props[key2],
			};
		}
	},
});
/** @line 60 */
({
	method(e, t) {
		if (!e.exclude.has(t) && t in e.props)
			return { enumerable: !0, configurable: !0, value: e.props[t] };
	},
});
/** @line 95 */
({
	method(target, key2) {
		if (target.exclude.includes(key2)) return;
		get(target.version);
		return key2 in target.special ? target.special[key2]() : target.props[key2];
	},
});
/** @line 95 */
({
	method(e, t) {
		if (!e.exclude.includes(t)) return (R(e.version), t in e.special ? e.special[t]() : e.props[t]);
	},
});
/** @line 100 */
({
	method(target, key2, value) {
		if (!(key2 in target.special)) {
			var previous_effect = active_effect;
			try {
				set_active_effect(target.parent_effect);
				target.special[key2] = prop(
					{
						get [key2]() {
							return target.props[key2];
						},
					},
					/** @type {string} */
					key2,
					PROPS_IS_UPDATED,
				);
			} finally {
				set_active_effect(previous_effect);
			}
		}
		target.special[key2](value);
		update(target.version);
		return true;
	},
});
/** @line 100 */
({
	method(e, t, r) {
		if (!(t in e.special)) {
			var n = E;
			try {
				(ce(e.parent_effect),
					(e.special[t] = Ea(
						{
							get [t]() {
								return e.props[t];
							},
						},
						t,
						4,
					)));
			} finally {
				ce(n);
			}
		}
		return (e.special[t](r), Jn(e.version), !0);
	},
});
/** @line 127 */
({
	method(target, key2) {
		if (target.exclude.includes(key2)) return;
		if (key2 in target.props) {
			return {
				enumerable: true,
				configurable: true,
				value: target.props[key2],
			};
		}
	},
});
/** @line 127 */
({
	method(e, t) {
		if (!e.exclude.includes(t) && t in e.props)
			return { enumerable: !0, configurable: !0, value: e.props[t] };
	},
});
/** @line 181 */
({
	method(target, key2) {
		let i = target.props.length;
		while (i--) {
			let p = target.props[i];
			if (is_function(p)) p = p();
			if (typeof p === "object" && p !== null && key2 in p) return p[key2];
		}
	},
});
/** @line 181 */
({
	method(e, t) {
		let r = e.props.length;
		for (; r--;) {
			let n = e.props[r];
			if ((ar(n) && (n = n()), typeof n == "object" && n !== null && t in n)) return n[t];
		}
	},
});
/** @line 181 */
({
	method(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if ((M(r) && (r = r()), "object" == typeof r && null !== r && t in r)) return r[t];
		}
	},
});
/** @line 189 */
({
	method(target, key2, value) {
		let i = target.props.length;
		while (i--) {
			let p = target.props[i];
			if (is_function(p)) p = p();
			const desc = get_descriptor(p, key2);
			if (desc && desc.set) {
				desc.set(value);
				return true;
			}
		}
		return false;
	},
});
/** @line 189 */
({
	method(e, t, r) {
		let n = e.props.length;
		for (; n--;) {
			let o = e.props[n];
			ar(o) && (o = o());
			let i = Ce(o, t);
			if (i && i.set) return (i.set(r), !0);
		}
		return !1;
	},
});
/** @line 202 */
({
	method(target, key2) {
		let i = target.props.length;
		while (i--) {
			let p = target.props[i];
			if (is_function(p)) p = p();
			if (typeof p === "object" && p !== null && key2 in p) {
				const descriptor = get_descriptor(p, key2);
				if (descriptor && !descriptor.configurable) {
					descriptor.configurable = true;
				}
				return descriptor;
			}
		}
	},
});
/** @line 202 */
({
	method(e, t) {
		let r = e.props.length;
		for (; r--;) {
			let n = e.props[r];
			if ((ar(n) && (n = n()), typeof n == "object" && n !== null && t in n)) {
				let o = Ce(n, t);
				return (o && !o.configurable && (o.configurable = !0), o);
			}
		}
	},
});
/** @line 202 */
({
	method(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if ((M(r) && (r = r()), "object" == typeof r && null !== r && t in r)) {
				let e = $(r, t);
				return (e && !e.configurable && (e.configurable = !0), e);
			}
		}
	},
});
/** @line 219 */
({
	method(target, key2) {
		if (key2 === STATE_SYMBOL || key2 === LEGACY_PROPS) return false;
		for (let p of target.props) {
			if (is_function(p)) p = p();
			if (p != null && key2 in p) return true;
		}
		return false;
	},
});
/** @line 219 */
({
	method(e, t) {
		if (t === ue || t === Dr) return !1;
		for (let r of e.props) if ((ar(r) && (r = r()), r != null && t in r)) return !0;
		return !1;
	},
});
/** @line 219 */
({
	method(e, t) {
		if (t === R || t === V) return !1;
		for (let n of e.props) if ((M(n) && (n = n()), null != n && t in n)) return !0;
		return !1;
	},
});
/** @line 230 */
({
	method(target) {
		const keys = [];
		for (let p of target.props) {
			if (is_function(p)) p = p();
			if (!p) continue;
			for (const key2 in p) {
				if (!keys.includes(key2)) keys.push(key2);
			}
			for (const key2 of Object.getOwnPropertySymbols(p)) {
				if (!keys.includes(key2)) keys.push(key2);
			}
		}
		return keys;
	},
});
/** @line 230 */
({
	method(e) {
		let t = [];
		for (let r of e.props)
			if ((ar(r) && (r = r()), !!r)) {
				for (let n in r) t.includes(n) || t.push(n);
				for (let n of Object.getOwnPropertySymbols(r)) t.includes(n) || t.push(n);
			}
		return t;
	},
});
/** @line 230 */
({
	method(e) {
		let t = [];
		for (let n of e.props)
			if ((M(n) && (n = n()), n)) {
				for (let e in n) t.includes(e) || t.push(e);
				for (let e of Object.getOwnPropertySymbols(n)) t.includes(e) || t.push(e);
			}
		return t;
	},
});
/** @line 269 */
(function prop(props, key2, flags2, fallback2) {
	var runes = !legacy_mode_flag || (flags2 & PROPS_IS_RUNES) !== 0;
	var bindable = (flags2 & PROPS_IS_BINDABLE) !== 0;
	var lazy = (flags2 & PROPS_IS_LAZY_INITIAL) !== 0;
	var fallback_value =
		/** @type {V} */
		fallback2;
	var fallback_dirty = true;
	var fallback_signal =
		/** @type {Derived<V> | undefined} */
		void 0;
	var get_fallback = () => {
		if (lazy && runes) {
			fallback_signal ??= derived(
				/** @type {() => V} */
				fallback2,
			);
			return get(fallback_signal);
		}
		if (fallback_dirty) {
			fallback_dirty = false;
			fallback_value = lazy
				? untrack(
						/** @type {() => V} */
						fallback2,
					)
				: /** @type {V} */
					fallback2;
		}
		return fallback_value;
	};
	let setter;
	if (bindable) {
		var is_entry_props = STATE_SYMBOL in props || LEGACY_PROPS in props;
		setter =
			get_descriptor(props, key2)?.set ??
			(is_entry_props && key2 in props ? (v) => (props[key2] = v) : void 0);
	}
	var initial_value;
	var is_store_sub = false;
	if (bindable) {
		[initial_value, is_store_sub] = capture_store_binding(
			() =>
				/** @type {V} */
				props[key2],
		);
	} else {
		initial_value = /** @type {V} */ props[key2];
	}
	if (initial_value === void 0 && fallback2 !== void 0) {
		initial_value = get_fallback();
		if (setter) {
			if (runes) props_invalid_value({ key: key2 });
			setter(initial_value);
		}
	}
	var getter;
	if (runes) {
		getter = () => {
			var value =
				/** @type {V} */
				props[key2];
			if (value === void 0) return get_fallback();
			fallback_dirty = true;
			return value;
		};
	} else {
		getter = () => {
			var value =
				/** @type {V} */
				props[key2];
			if (value !== void 0) {
				fallback_value = /** @type {V} */ void 0;
			}
			return value === void 0 ? fallback_value : value;
		};
	}
	if (runes && (flags2 & PROPS_IS_UPDATED) === 0) {
		return getter;
	}
	if (setter) {
		var legacy_parent = props.$$legacy;
		return (
			/** @type {() => V} */
			(
				function (value, mutation) {
					if (arguments.length > 0) {
						if (!runes || !mutation || legacy_parent || is_store_sub) {
							setter(mutation ? getter() : value);
						}
						return value;
					}
					return getter();
				}
			)
		);
	}
	var d = ((flags2 & PROPS_IS_IMMUTABLE) !== 0 ? derived : derived_safe_equal)(getter);
	if (dev_fallback_default) {
		d.label = key2;
	}
	if (bindable) get(d);
	var parent_effect =
		/** @type {Effect} */
		active_effect;
	return (
		/** @type {() => V} */
		(
			function (value, mutation) {
				if (arguments.length > 0) {
					const new_value = mutation ? get(d) : runes && bindable ? proxy(value) : value;
					set(d, new_value);
					if (fallback_value !== void 0) {
						fallback_value = new_value;
					}
					return value;
				}
				if ((parent_effect.f & DESTROYED) !== 0) {
					return d.v;
				}
				return get(d);
			}
		)
	);
});
/** @line 269 */
(function Ea(e, t, r, n) {
	var o = !mr || (r & 2) !== 0,
		i = (r & 8) !== 0,
		s = (r & 16) !== 0,
		a = n,
		f = !0,
		l = void 0,
		c = () => (s && o ? ((l ??= Jt(n)), R(l)) : (f && ((f = !1), (a = s ? L(n) : n)), a));
	let u;
	if (i) {
		var m = ue in e || Dr in e;
		u = Ce(e, t)?.set ?? (m && t in e ? (b) => (e[t] = b) : void 0);
	}
	var d,
		p = !1;
	(i ? ([d, p] = Zi(() => e[t])) : (d = e[t]),
		d === void 0 && n !== void 0 && ((d = c()), u && (o && wf({ key: t }), u(d))));
	var y;
	if (
		(o
			? (y = () => {
					var b = e[t];
					return b === void 0 ? c() : ((f = !0), b);
				})
			: (y = () => {
					var b = e[t];
					return (b !== void 0 && (a = void 0), b === void 0 ? a : b);
				}),
		o && (r & 4) === 0)
	)
		return y;
	if (u) {
		var v = e.$$legacy;
		return function (b, T) {
			return arguments.length > 0 ? ((!o || !T || v || p) && u(T ? y() : b), b) : y();
		};
	}
	var g = ((r & 1) !== 0 ? Jt : br)(y);
	(_ && (g.label = t), i && R(g));
	var w = E;
	return function (b, T) {
		if (arguments.length > 0) {
			let N = T ? R(g) : o && i ? vt(b) : b;
			return (dt(g, N), a !== void 0 && (a = N), b);
		}
		return (w.f & 16384) !== 0 ? g.v : R(g);
	};
});
/** @line 269 */
() => (s && 1 ? lh((c ??= te(r))) : (f && ((f = !1), (u = s ? lm(r) : r)), u));
/** @line 278 */
() => {
	if (lazy && runes) {
		fallback_signal ??= derived(
			/** @type {() => V} */
			fallback2,
		);
		return get(fallback_signal);
	}
	if (fallback_dirty) {
		fallback_dirty = false;
		fallback_value = lazy
			? untrack(
					/** @type {() => V} */
					fallback2,
				)
			: /** @type {V} */
				fallback2;
	}
	return fallback_value;
};
/** @line 278 */
() => (s && o ? ((l ??= Jt(n)), R(l)) : (f && ((f = !1), (a = s ? L(n) : n)), a));
/** @line 338 */
() => {
	var value =
		/** @type {V} */
		props[key2];
	if (value !== void 0) {
		fallback_value = /** @type {V} */ void 0;
	}
	return value === void 0 ? fallback_value : value;
};
/** @line 338 */
() => {
	var b = e[t];
	return (b !== void 0 && (a = void 0), b === void 0 ? a : b);
};
/** @line 363 */
(function (value, mutation) {
	if (arguments.length > 0) {
		if (!runes || !mutation || legacy_parent || is_store_sub) {
			setter(mutation ? getter() : value);
		}
		return value;
	}
	return getter();
});
/** @line 363 */
(function (b, T) {
	return arguments.length > 0 ? ((!o || !T || v || p) && u(T ? y() : b), b) : y();
});
/** @line 363 */
(function (e, t) {
	return arguments.length > 0 ? ((!t || _ || h) && l(t ? o() : e), e) : o();
});
/** @line 397 */
(function (value, mutation) {
	if (arguments.length > 0) {
		const new_value = mutation ? get(d) : runes && bindable ? proxy(value) : value;
		set(d, new_value);
		if (fallback_value !== void 0) {
			fallback_value = new_value;
		}
		return value;
	}
	if ((parent_effect.f & DESTROYED) !== 0) {
		return d.v;
	}
	return get(d);
});
/** @line 397 */
(function (b, T) {
	if (arguments.length > 0) {
		let N = T ? R(g) : o && i ? vt(b) : b;
		return (dt(g, N), a !== void 0 && (a = N), b);
	}
	return (w.f & 16384) !== 0 ? g.v : R(g);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/sources.js
 * @license MIT
 */
/** @line 76 */
(function source(v, stack2) {
	var signal = {
		f: 0,
		v,
		reactions: null,
		equals,
		rv: 0,
		wv: 0,
	};
	if (dev_fallback_default && tracing_mode_flag) {
		signal.created = stack2 ?? get_error("created at");
		signal.updated = null;
		signal.set_during_effect = false;
		signal.trace = null;
	}
	return signal;
});
/** @line 76 */
(function Ye(e, t) {
	var r = { f: 0, v: e, reactions: null, equals: On, rv: 0, wv: 0 };
	return (
		f &&
			Ue &&
			((r.created = t ?? ze("created at")),
			(r.updated = null),
			(r.set_during_effect = !1),
			(r.trace = null)),
		r
	);
});
/** @line 118 */
(function mutable_source(initial_value, immutable = false, trackable = true) {
	const s = source(initial_value);
	if (!immutable) {
		s.equals = safe_equals;
	}
	if (legacy_mode_flag && trackable && component_context !== null && component_context.l !== null) {
		(component_context.l.s ??= []).push(s);
	}
	return s;
});
/** @line 118 */
(function Jt(e, t = !1, r = !0) {
	let n = Ye(e);
	return (t || (n.equals = Dn), pt && r && w !== null && w.l !== null && (w.l.s ??= []).push(n), n);
});
/** @line 153 */
(function check_mutation(source2) {
	if (active_reaction === null) return;
	var flags2 =
		eager_fallback && active_reaction === eager_fallback ? EAGER_EFFECT : active_reaction.f;
	if (
		((flags2 & EAGER_EFFECT) !== 0 ||
			(!untracking && (flags2 & (DERIVED | BLOCK_EFFECT | ASYNC)) !== 0)) &&
		is_runes() &&
		(current_sources === null || !current_sources.has(source2))
	) {
		state_unsafe_mutation();
	}
});
/** @line 153 */
(function Qt(e) {
	if (x !== null) {
		var t = ao && x === ao ? 131072 : x.f;
		((t & 131072) !== 0 || (!we && (t & 4194322) !== 0)) &&
			je() &&
			(qe === null || !qe.has(e)) &&
			di();
	}
});
/** @line 193 */
(function unchecked_set(source2, value, should_proxy = false) {
	let new_value = should_proxy ? proxy(value) : value;
	if (dev_fallback_default) {
		tag_proxy(
			new_value,
			/** @type {string} */
			source2.label,
		);
	}
	return internal_set(source2, new_value, legacy_updates);
});
/** @line 193 */
(function ct(e, t, r = !1) {
	let n = r ? Je(t) : t;
	return (f && cn(n, e.label), Dt(e, n, jt));
});
/** @line 225 */
(function internal_set(source2, value, updated_during_traversal = null) {
	var same = source2.equals(value) && (source2.f & ERROR_VALUE) === 0;
	var entry = batch_values?.get(source2);
	if (!same || (entry !== void 0 && (entry.e || !source2.equals.call(entry, value)))) {
		var batch = Batch.ensure();
		if ((source2.f & (DERIVED | DIRTY | ASSIGNED)) === (DERIVED | DIRTY)) {
			execute_derived(
				/** @type {Derived} */
				source2,
			);
		}
		batch.capture(source2, value, same, false, updated_during_traversal);
		if (dev_fallback_default) {
			if (tracing_mode_flag || active_effect !== null) {
				source2.updated ??= /* @__PURE__ */ new Map();
				source_stacks.add(source2);
				const count = (source2.updated.get("")?.count ?? 0) + 1;
				source2.updated.set("", {
					error:
						/** @type {any} */
						null,
					count,
				});
				if (tracing_mode_flag || count > 5) {
					const error = get_error("updated at");
					if (error !== null) {
						let entry2 = source2.updated.get(error.stack);
						if (!entry2) {
							entry2 = { error, count: 0 };
							source2.updated.set(error.stack, entry2);
						}
						entry2.count++;
					}
				}
			}
			if (active_effect !== null) {
				source2.set_during_effect = true;
			}
		}
		if (
			is_runes() &&
			active_effect !== null &&
			(active_effect.f & (DIRTY | MAYBE_DIRTY | BRANCH_EFFECT | ROOT_EFFECT)) === 0
		) {
			record_write(source2);
		}
	} else if (is_destroying_effect) {
		teardown_write(source2);
	}
	return value;
});
/** @line 225 */
(function Dt(e, t, r = null) {
	var n = e.equals(t) && (e.f & 8388608) === 0,
		o = k?.get(e);
	if (!n || (o !== void 0 && (o.e || !e.equals.call(o, t)))) {
		var i = ie.ensure();
		if (((e.f & 67110914) === 2050 && Vt(e), i.capture(e, t, n, !1, r), f)) {
			if (Ue || v !== null) {
				((e.updated ??= new Map()), vr.add(e));
				let s = (e.updated.get("")?.count ?? 0) + 1;
				if ((e.updated.set("", { error: null, count: s }), Ue || s > 5)) {
					let a = ze("updated at");
					if (a !== null) {
						let u = e.updated.get(a.stack);
						(u || ((u = { error: a, count: 0 }), e.updated.set(a.stack, u)), u.count++);
					}
				}
			}
			v !== null && (e.set_during_effect = !0);
		}
		je() && v !== null && (v.f & 6240) === 0 && Li(e);
	} else de && so(e);
	return t;
});
/** @line 295 */
(function run_eager_effects() {
	for (const effect2 of eager_effects) {
		if ((effect2.f & (DIRTY | MAYBE_DIRTY)) === 0) {
			set_signal_status(effect2, MAYBE_DIRTY);
		}
		let dirty;
		try {
			dirty = is_dirty(effect2);
		} catch {
			dirty = true;
		}
		if (dirty) {
			update_effect(effect2);
		}
	}
	eager_effects.clear();
});
/** @line 295 */
(function js() {
	for (let e of We) {
		(e.f & 6144) === 0 && F(e, 4096);
		let t;
		try {
			t = Ke(e);
		} catch {
			t = !0;
		}
		t && Xe(e);
	}
	We.clear();
});
/** @line 328 */
(function update(source2, d = 1) {
	var value = get(source2);
	var result = d === 1 ? value++ : value--;
	set_number(source2, value);
	return result;
});
/** @line 328 */
(function Jn(e, t = 1) {
	var r = R(e),
		n = t === 1 ? r++ : r--;
	return (ks(e, r), n);
});
/** @line 328 */
(function nr(e, t = 1) {
	var n = lh(e),
		r = 1 === t ? n++ : n--;
	return (ne(e, n), r);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/status.js
 * @license MIT
 */
/** @line 18 */
(function update_derived_status(derived2) {
	if ((derived2.f & CONNECTED) !== 0 || derived2.edges === null) {
		set_signal_status(derived2, 0);
	} else {
		set_signal_status(derived2, MAYBE_DIRTY);
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/reactivity/store.js
 * @license MIT
 */
/** @line 36 */
(function store_get(store, store_name, stores) {
	const entry = (stores[store_name] ??= {
		store: null,
		source: mutable_source(void 0),
		unsubscribe: noop,
	});
	if (dev_fallback_default) {
		entry.source.label = store_name;
	}
	if (entry.store !== store && !(IS_UNMOUNTED in stores)) {
		entry.unsubscribe();
		entry.store = store ?? null;
		if (store == null) {
			entry.source.v = void 0;
			entry.unsubscribe = noop;
		} else {
			var is_synchronous_callback = true;
			entry.unsubscribe = subscribe_to_store(store, (v) => {
				if (is_synchronous_callback) {
					entry.source.v = v;
				} else {
					set(entry.source, v);
				}
			});
			is_synchronous_callback = false;
		}
	}
	if (store && IS_UNMOUNTED in stores) {
		return get2(store);
	}
	return get(entry.source);
});
/** @line 36 */
(function E_(e, t, r) {
	let n = (r[t] ??= { store: null, source: Dt(void 0), unsubscribe: qe });
	if ((_ && (n.source.label = t), n.store !== e && !(ya in r)))
		if ((n.unsubscribe(), (n.store = e ?? null), e == null))
			((n.source.v = void 0), (n.unsubscribe = qe));
		else {
			var o = !0;
			((n.unsubscribe = Ki(e, (i) => {
				o ? (n.source.v = i) : dt(n.source, i);
			})),
				(o = !1));
		}
	return e && ya in r ? y_(e) : R(n.source);
});
/** @line 90 */
(function store_unsub(store, store_name, stores) {
	let entry = stores[store_name];
	if (entry && entry.store !== store) {
		entry.unsubscribe();
		entry.unsubscribe = noop;
	}
	return store;
});
/** @line 90 */
(function $_(e, t, r) {
	let n = r[t];
	return (n && n.store !== e && (n.unsubscribe(), (n.unsubscribe = qe)), e);
});
/** @line 130 */
(function setup_stores() {
	const stores = {};
	function cleanup() {
		teardown(() => {
			for (var store_name in stores) {
				const ref = stores[store_name];
				ref.unsubscribe();
			}
			define_property(stores, IS_UNMOUNTED, {
				enumerable: false,
				value: true,
			});
		});
	}
	return [stores, cleanup];
});
/** @line 130 */
(function S_() {
	let e = {};
	function t() {
		Q(() => {
			for (var r in e) e[r].unsubscribe();
			ne(e, ya, { enumerable: !1, value: !0 });
		});
	}
	return [e, t];
});
/** @line 130 */
(function aH() {
	let e = {};
	return [
		e,
		function () {
			n5(() => {
				for (var t in e) e[t].unsubscribe();
				b(e, aV, { enumerable: !1, value: !0 });
			});
		},
	];
});
/** @line 134 */
(function cleanup() {
	teardown(() => {
		for (var store_name in stores) {
			const ref = stores[store_name];
			ref.unsubscribe();
		}
		define_property(stores, IS_UNMOUNTED, {
			enumerable: false,
			value: true,
		});
	});
});
/** @line 134 */
(function t() {
	Q(() => {
		for (var r in e) e[r].unsubscribe();
		ne(e, ya, { enumerable: !1, value: !0 });
	});
});
/** @line 135 */
() => {
	for (var store_name in stores) {
		const ref = stores[store_name];
		ref.unsubscribe();
	}
	define_property(stores, IS_UNMOUNTED, {
		enumerable: false,
		value: true,
	});
};
/** @line 135 */
() => {
	for (var r in e) e[r].unsubscribe();
	ne(e, ya, { enumerable: !1, value: !0 });
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/render.js
 * @license MIT
 */
/** @line 95 */
(function hydrate(component2, options) {
	options.intro = options.intro ?? false;
	const target = options.target;
	const was_hydrating = hydrating;
	const previous_hydrate_node = hydrate_node;
	try {
		var anchor = get_first_child(target);
		while (
			anchor &&
			(node_type(anchor) !== COMMENT_NODE || get_node_value(anchor) !== HYDRATION_START)
		) {
			anchor = get_next_sibling(anchor);
		}
		if (!anchor) {
			throw HYDRATION_ERROR;
		}
		set_hydrating(true);
		set_hydrate_node(
			/** @type {Comment} */
			anchor,
		);
		const instance = _mount(component2, { ...options, anchor });
		if (async_mode_flag && current_batch !== null) {
			current_batch.commit_writes();
		}
		set_hydrating(false);
		return (
			/**  @type {Exports} */
			instance
		);
	} catch (error) {
		if (
			error instanceof Error &&
			error.message.split("\n").some((line) => line.startsWith("https://svelte.dev/e/"))
		) {
			throw error;
		}
		if (error !== HYDRATION_ERROR) {
			console.warn("Failed to hydrate: ", error);
		}
		if (options.recover === false) {
			hydration_failed();
		}
		clear_text_content(target);
		set_hydrating(false);
		return mount(component2, options);
	} finally {
		set_hydrating(was_hydrating);
		set_hydrate_node(previous_hydrate_node);
	}
});
/** @line 95 */
(function bn(e, t) {
	t.intro = t.intro ?? !1;
	let r = t.target,
		n = $,
		o = D;
	try {
		for (var i = Oe(r); i && (ve(i) !== Ee || Ae(i) !== "[");) i = ee(i);
		if (!i) throw $e;
		(G(!0), W(i));
		let s = xs(e, { ...t, anchor: i });
		return (d && E !== null && E.commit_writes(), G(!1), s);
	} catch (s) {
		if (
			s instanceof Error &&
			s.message
				.split(`
`)
				.some((a) => a.startsWith("https://svelte.dev/e/"))
		)
			throw s;
		return (
			s !== $e && console.warn("Failed to hydrate: ", s),
			t.recover === !1 && fi(),
			_n(r),
			G(!1),
			Nr(e, t)
		);
	} finally {
		(G(n), W(o));
	}
});
/** @line 165 */
(function _mount(Component, options) {
	var previous_renderer =
		custom_renderers_flag && options.renderer ? push_renderer(options.renderer) : void 0;
	var was_hydrating_data = hydrating_data;
	set_hydrating_data(false);
	try {
		return _mount_inner(Component, options);
	} finally {
		set_hydrating_data(was_hydrating_data);
		if (custom_renderers_flag && previous_renderer !== void 0) pop_renderer(previous_renderer);
	}
});
/** @line 165 */
(function xs(e, t) {
	var r = I && t.renderer ? se(t.renderer) : void 0,
		n = Ht;
	lr(!1);
	try {
		return Aa(e, t);
	} finally {
		(lr(n), I && r !== void 0 && ae(r));
	}
});
/** @line 187 */
(function _mount_inner(
	Component,
	{ target, anchor, props = {}, events, context, intro = true, transformError, renderer },
) {
	var component2 = void 0;
	var unmount2 = component_root(() => {
		var anchor_node =
			anchor ??
			/** @type {Text} */
			append_child(
				/** @type {Node} */
				target,
				create_anchor(),
			);
		new Boundary(
			/** @type {TemplateNode} */
			anchor_node,
			{
				pending: () => {},
			},
			(anchor_node2) => {
				push({});
				var ctx =
					/** @type {ComponentContext} */
					component_context;
				if (context) ctx.c = context;
				if (events) {
					props.$$events = events;
				}
				if (hydrating) {
					assign_nodes(
						/** @type {TemplateNode} */
						anchor_node2,
						null,
					);
				}
				should_intro = intro;
				component2 = Component(anchor_node2, props) || mark_as_component();
				should_intro = true;
				if (hydrating) {
					active_effect.nodes.end = hydrate_node;
					if (
						hydrate_node === null ||
						node_type(hydrate_node) !== COMMENT_NODE ||
						get_node_value(hydrate_node) !== HYDRATION_END
					) {
						hydration_mismatch();
						throw HYDRATION_ERROR;
					}
				}
				pop();
			},
			transformError,
		);
		var stop_listening = renderer
			? null
			: listen_to_delegated_events(
					/** @type {EventTarget} */
					target,
				);
		return () => {
			stop_listening?.();
			if (anchor_node !== anchor) {
				var parent = get_parent_node(
					/** @type {Node} */
					anchor_node,
				);
				if (parent)
					remove_child(
						parent,
						/** @type {ChildNode} */
						anchor_node,
					);
			}
		};
	});
	mounted_components.set(component2, unmount2);
	return component2;
});
/** @line 187 */
(function Aa(
	e,
	{
		target: t,
		anchor: r,
		props: n = {},
		events: o,
		context: i,
		intro: s = !0,
		transformError: a,
		renderer: u,
	},
) {
	var _ = void 0,
		m = ji(() => {
			var h = r ?? xe(t, Be());
			new yn(
				h,
				{ pending: () => {} },
				(l) => {
					qn({});
					var c = w;
					if (
						(i && (c.c = i),
						o && (n.$$events = o),
						$ && bt(l, null),
						(ko = s),
						(_ = e(l, n) || Ur()),
						(ko = !0),
						$ && ((v.nodes.end = D), D === null || ve(D) !== Ee || Ae(D) !== "]"))
					)
						throw (Yt(), $e);
					Bn();
				},
				a,
			);
			var A = u ? null : $o(t);
			return () => {
				if ((A?.(), h !== r)) {
					var l = rr(h);
					l && qi(l, h);
				}
			};
		});
	return (Ao.set(_, m), _);
});
/** @line 195 */
() => {
	var anchor_node =
		anchor ??
		/** @type {Text} */
		append_child(
			/** @type {Node} */
			target,
			create_anchor(),
		);
	new Boundary(
		/** @type {TemplateNode} */
		anchor_node,
		{
			pending: () => {},
		},
		(anchor_node2) => {
			push({});
			var ctx =
				/** @type {ComponentContext} */
				component_context;
			if (context) ctx.c = context;
			if (events) {
				props.$$events = events;
			}
			if (hydrating) {
				assign_nodes(
					/** @type {TemplateNode} */
					anchor_node2,
					null,
				);
			}
			should_intro = intro;
			component2 = Component(anchor_node2, props) || mark_as_component();
			should_intro = true;
			if (hydrating) {
				active_effect.nodes.end = hydrate_node;
				if (
					hydrate_node === null ||
					node_type(hydrate_node) !== COMMENT_NODE ||
					get_node_value(hydrate_node) !== HYDRATION_END
				) {
					hydration_mismatch();
					throw HYDRATION_ERROR;
				}
			}
			pop();
		},
		transformError,
	);
	var stop_listening = renderer
		? null
		: listen_to_delegated_events(
				/** @type {EventTarget} */
				target,
			);
	return () => {
		stop_listening?.();
		if (anchor_node !== anchor) {
			var parent = get_parent_node(
				/** @type {Node} */
				anchor_node,
			);
			if (parent)
				remove_child(
					parent,
					/** @type {ChildNode} */
					anchor_node,
				);
		}
	};
};
/** @line 195 */
() => {
	var h = r ?? xe(t, Be());
	new yn(
		h,
		{ pending: () => {} },
		(l) => {
			qn({});
			var c = w;
			if (
				(i && (c.c = i),
				o && (n.$$events = o),
				$ && bt(l, null),
				(ko = s),
				(_ = e(l, n) || Ur()),
				(ko = !0),
				$ && ((v.nodes.end = D), D === null || ve(D) !== Ee || Ae(D) !== "]"))
			)
				throw (Yt(), $e);
			Bn();
		},
		a,
	);
	var A = u ? null : $o(t);
	return () => {
		if ((A?.(), h !== r)) {
			var l = rr(h);
			l && qi(l, h);
		}
	};
};
/** @line 205 */
(anchor_node2) => {
	push({});
	var ctx =
		/** @type {ComponentContext} */
		component_context;
	if (context) ctx.c = context;
	if (events) {
		props.$$events = events;
	}
	if (hydrating) {
		assign_nodes(
			/** @type {TemplateNode} */
			anchor_node2,
			null,
		);
	}
	should_intro = intro;
	component2 = Component(anchor_node2, props) || mark_as_component();
	should_intro = true;
	if (hydrating) {
		active_effect.nodes.end = hydrate_node;
		if (
			hydrate_node === null ||
			node_type(hydrate_node) !== COMMENT_NODE ||
			get_node_value(hydrate_node) !== HYDRATION_END
		) {
			hydration_mismatch();
			throw HYDRATION_ERROR;
		}
	}
	pop();
};
/** @line 205 */
(l) => {
	qn({});
	var c = w;
	if (
		(i && (c.c = i),
		o && (n.$$events = o),
		$ && bt(l, null),
		(ko = s),
		(_ = e(l, n) || Ur()),
		(ko = !0),
		$ && ((v.nodes.end = D), D === null || ve(D) !== Ee || Ae(D) !== "]"))
	)
		throw (Yt(), $e);
	Bn();
};
/** @line 289 */
(function unmount(component2, options) {
	const fn = mounted_components.get(component2);
	if (fn) {
		mounted_components.delete(component2);
		return fn(options);
	}
	if (dev_fallback_default) {
		lifecycle_double_unmount();
	}
	return Promise.resolve();
});
/** @line 289 */
(function En(e, t) {
	let r = Ao.get(e);
	return r ? (Ao.delete(e), r(t)) : (f && jo(), Promise.resolve());
});
/** @line 56 */
(function set_text(text2, value) {
	var str = value == null ? "" : typeof value === "object" ? `${value}` : value;
	if (str !== /** @type {any} */ (text2[TEXT_CACHE] ??= get_node_value(text2))) {
		text2[TEXT_CACHE] = str;
		set_node_value(text2, `${str}`);
	}
});
/** @line 56 */
(function wu(e, t) {
	var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
	r !== (e[No] ??= $e(e)) && ((e[No] = r), wl(e, `${r}`));
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/runtime.js
 * @license MIT
 */
/** @line 128 */
(function push_reaction_value(value) {
	if (
		active_reaction !== null &&
		((!async_mode_flag && (active_reaction.f & REACTION_IS_UPDATING) !== 0) ||
			(active_reaction.f & DERIVED) !== 0)
	) {
		(current_sources ??= /* @__PURE__ */ new Set()).add(value);
	}
});
/** @line 128 */
(function Zn(e) {
	x !== null && ((!d && (x.f & 2097152) !== 0) || (x.f & 2) !== 0) && (qe ??= new Set()).add(e);
});
/** @line 242 */
(function get_view_check(derived2) {
	if (derived_checks === null) return;
	var check = derived_checks.get(derived2);
	if (check && check.entry.wv === check.wv) return check.entry;
});
/** @line 242 */
(function $i(e) {
	if (Ce !== null) {
		var t = Ce.get(e);
		if (t && t.entry.wv === t.wv) return t.entry;
	}
});
/** @line 259 */
(function version_of(signal) {
	if (batch_values === null) {
		update_derived(signal);
		return signal.wv;
	}
	if ((signal.f & DERIVED) !== 0) {
		return get_view(
			/** @type {Derived} */
			signal,
		).wv;
	}
	return (batch_values.get(signal) ?? signal).wv;
});
/** @line 259 */
(function fo(e) {
	return k === null ? (_r(e), e.wv) : (e.f & 2) !== 0 ? Ut(e).wv : (k.get(e) ?? e).wv;
});
/** @line 280 */
(function is_current(deps, dv, owner = null) {
	if (deps !== null) {
		if (checked_deps !== 0 && batch_values !== null) {
			checked_deps += dv.length;
			if (checked_deps > 1e5) derived_checks ??= /* @__PURE__ */ new Map();
		}
		for (var i = 0; i < dv.length; i++) {
			var version = version_of(deps[i]);
			if (is_destroyed(owner)) return true;
			if (version !== dv[i]) return false;
		}
	}
	return true;
});
/** @line 280 */
(function Bt(e, t, r = null) {
	if (e !== null) {
		tt !== 0 && k !== null && ((tt += t.length), tt > 1e5 && (Ce ??= new Map()));
		for (var n = 0; n < t.length; n++) {
			var o = fo(e[n]);
			if (ft(r)) return !0;
			if (o !== t[n]) return !1;
		}
	}
	return !0;
});
/** @line 280 */
(function tU(e, t, r = null) {
	if (null !== e) {
		0 !== tj && null !== ev && (tj += t.length) > 1e5 && (tL ??= new Map());
		for (var n = 0; n < t.length; n++) {
			var l = tR(e[n]);
			if (tI(r)) break;
			if (l !== t[n]) return !1;
		}
	}
	return !0;
});
/** @line 324 */
(function changed_since(deps, wv, owner = null, unchanged = null) {
	if (deps !== null) {
		for (var i = 0; i < deps.length; i++) {
			if (is_destroyed(owner)) return false;
			var dep = deps[i];
			if ((dep.f & DERIVED) === 0) {
				if (version_of(dep) > wv) return true;
				continue;
			}
			var run3 =
				/** @type {Derived} */
				dep;
			if (batch_values === null) {
				update_derived(
					/** @type {Derived} */
					dep,
				);
			} else {
				run3 = get_view(
					/** @type {Derived} */
					dep,
				);
			}
			if (is_destroyed(owner)) return false;
			if (run3.wv > wv) {
				var assigned = run3 === dep ? (dep.f & ASSIGNED) !== 0 : !("dv" in run3);
				if (assigned) return true;
				if (unchanged === null) {
					unchanged = /* @__PURE__ */ new Set();
				} else if (unchanged.has(run3)) {
					continue;
				}
				if (
					changed_since(
						/** @type {DerivedRecord} */
						run3.deps,
						wv,
						owner,
						unchanged,
					)
				) {
					return true;
				}
				unchanged.add(run3);
			}
		}
	}
	return false;
});
/** @line 324 */
(function Kr(e, t, r = null, n = null) {
	if (e !== null)
		for (var o = 0; o < e.length; o++) {
			if (ft(r)) return !1;
			var i = e[o];
			if ((i.f & 2) === 0) {
				if (fo(i) > t) return !0;
				continue;
			}
			var s = i;
			if ((k === null ? _r(i) : (s = Ut(i)), ft(r))) return !1;
			if (s.wv > t) {
				var a = s === i ? (i.f & 67108864) !== 0 : !("dv" in s);
				if (a) return !0;
				if (n === null) n = new Set();
				else if (n.has(s)) continue;
				if (Kr(s.deps, t, r, n)) return !0;
				n.add(s);
			}
		}
	return !1;
});
/** @line 412 */
(function is_dirty(reaction) {
	var flags2 = reaction.f;
	if ((flags2 & (DIRTY | MAYBE_DIRTY)) === 0) {
		return false;
	}
	if ((flags2 & (DIRTY | ASSIGNED)) === DIRTY) return true;
	var owner = get_live_effect(reaction);
	if ((flags2 & ASSIGNED) !== 0) {
		if (changed_since(reaction.deps, reaction.wv, owner)) return true;
	} else {
		var run3 = run_of(reaction);
		var deps = run3.deps;
		var dv = run3.dv;
		if (dv === null) return true;
		if (batch_values === null) {
			var checking = checked_deps !== 0;
			var checks_version = derived_checks_version;
			if (checking) {
				checked_deps += dv.length;
				if (checked_deps > 1e5) {
					derived_checks ??= /* @__PURE__ */ new Map();
					if (
						(flags2 & CONNECTED) === 0 &&
						derived_checks.get(
							/** @type {Derived} */
							reaction,
						) === null
					) {
						return false;
					}
				}
			}
			if (!is_current(deps, dv, owner)) return true;
			if (
				checking &&
				(flags2 & (CONNECTED | DERIVED)) === DERIVED &&
				checks_version === derived_checks_version &&
				!is_destroyed(owner)
			) {
				derived_checks?.set(
					/** @type {Derived} */
					reaction,
					null,
				);
			}
		} else if (!is_current(deps, dv, owner)) {
			return true;
		}
	}
	if (is_destroyed(owner)) return false;
	if ((flags2 & CONNECTED) !== 0) {
		set_signal_status(reaction, 0);
	}
	return false;
});
/** @line 412 */
(function Ke(e) {
	var t = e.f;
	if ((t & 6144) === 0) return !1;
	if ((t & 67110912) === 2048) return !0;
	var r = Xr(e);
	if ((t & 67108864) !== 0) {
		if (Kr(e.deps, e.wv, r)) return !0;
	} else {
		var n = lo(e),
			o = n.deps,
			i = n.dv;
		if (i === null) return !0;
		if (k === null) {
			var s = tt !== 0,
				a = qt;
			if (
				s &&
				((tt += i.length), tt > 1e5 && ((Ce ??= new Map()), (t & 512) === 0 && Ce.get(e) === null))
			)
				return !1;
			if (!Bt(o, i, r)) return !0;
			s && (t & 514) === 2 && a === qt && !ft(r) && Ce?.set(e, null);
		} else if (!Bt(o, i, r)) return !0;
	}
	return (ft(r) || ((t & 512) !== 0 && F(e, 0)), !1);
});
/** @line 486 */
(function schedule_possible_effect_self_invalidation(value, effect2, seen2) {
	var reactions = value.reactions;
	if (reactions === null) return;
	if (!async_mode_flag && current_sources !== null && current_sources.has(value)) {
		return;
	}
	var status = seen2 === void 0 ? DIRTY : MAYBE_DIRTY;
	for (var i = 0; i < reactions.length; i++) {
		var reaction = reactions[i];
		if ((reaction.f & DERIVED) !== 0) {
			var derived2 =
				/** @type {Derived} */
				reaction;
			seen2 ??= /* @__PURE__ */ new Set();
			if (seen2.has(derived2)) continue;
			seen2.add(derived2);
			schedule_possible_effect_self_invalidation(derived2, effect2, seen2);
		} else if (effect2 === reaction) {
			Batch.ensure().schedule(effect2, status);
		}
	}
});
/** @line 486 */
(function rs(e, t, r) {
	var n = e.reactions;
	if (n !== null && !(!d && qe !== null && qe.has(e)))
		for (var o = r === void 0 ? 2048 : 4096, i = 0; i < n.length; i++) {
			var s = n[i];
			if ((s.f & 2) !== 0) {
				var a = s;
				if (((r ??= new Set()), r.has(a))) continue;
				(r.add(a), rs(a, t, r));
			} else t === s && ie.ensure().schedule(t, o);
		}
});
/** @line 539 */
(function get_abort_signal(reaction) {
	if ((reaction.f & REACTION_IS_UPDATING) === 0) {
		get_abort_signal_after_await();
	}
	abort_signals_used = true;
	reaction.f |= HAS_ABORT_CONTROLLER;
	return (abort_controller ??= new AbortController()).signal;
});
/** @line 539 */
(function ns(e) {
	return (
		(e.f & 2097152) === 0 && ii(),
		(Ie = !0),
		(e.f |= 134217728),
		(he ??= new AbortController()).signal
	);
});
/** @line 567 */
(function abort_record(reaction, record, rerun = false) {
	if (!abort_signals_used || !record?.ac) return;
	for (var b = first_batch; b !== null; b = b.next) {
		if (
			b.records?.get(reaction) === record &&
			!(rerun && (b === view_batch || supersedes(current_batch, b)))
		) {
			return;
		}
	}
	abort_signal(record.ac);
	record.ac = null;
});
/** @line 567 */
(function hr(e, t, r = !1) {
	if (!(!Ie || !t?.ac)) {
		for (var n = K; n !== null; n = n.next)
			if (n.records?.get(e) === t && !(r && (n === L || xo(E, n)))) return;
		(yt(t.ac), (t.ac = null));
	}
});
/** @line 567 */
(function tJ(e, t, r = !1) {
	if (tK && t?.ac) {
		for (var n = es; null !== n; n = n.next)
			if (n.records?.get(e) === t && !(r && (n === ep || tQ(ea, n)))) return;
		(tZ(t.ac), (t.ac = null));
	}
});
/** @line 593 */
(function abort_replaced(reaction, flags2) {
	var batch = current_batch;
	var is_derived = (flags2 & DERIVED) !== 0;
	if (is_derived && is_destroying_effect && !is_eager) return;
	var real = batch === null || !batch.is_fork;
	abort_record(reaction, view_batch?.records?.get(reaction), true);
	if (is_derived ? batch_values === null || (real && is_outdated(reaction)) : real) {
		abort_signal(reaction.ac);
	}
	for (var b = first_batch; b !== null; b = b.next) {
		if (supersedes(batch, b)) abort_record(reaction, b.records?.get(reaction), true);
	}
});
/** @line 593 */
(function ca(e, t) {
	var r = E,
		n = (t & 2) !== 0;
	if (!(n && de && !Zt)) {
		var o = r === null || !r.is_fork;
		(hr(e, L?.records?.get(e), !0), (n ? k === null || (o && sn(e)) : o) && yt(e.ac));
		for (var i = K; i !== null; i = i.next) xo(r, i) && hr(e, i.records?.get(e), !0);
	}
});
/** @line 642 */
(function supersedes(batch, other) {
	return (
		batch !== null &&
		!batch.is_fork &&
		!other.is_fork &&
		other.id < batch.id &&
		(batch_values === null || other.previous.size === 0 || batch.folded.includes(other))
	);
});
/** @line 642 */
(function tQ(e, t) {
	return (
		null !== e &&
		!e.is_fork &&
		!t.is_fork &&
		t.id < e.id &&
		(null === ev || 0 === t.previous.size || e.folded.includes(t))
	);
});
/** @line 657 */
(function abort_all(reaction) {
	if (!abort_signals_used || (reaction.f & HAS_ABORT_CONTROLLER) === 0) return false;
	reaction.f ^= HAS_ABORT_CONTROLLER;
	abort_signal(reaction.ac);
	reaction.ac = null;
	for (var b = first_batch; b !== null; b = b.next) {
		var record = b.records?.get(reaction);
		if (record?.ac) {
			abort_signal(record.ac);
			record.ac = null;
		}
	}
	return true;
});
/** @line 657 */
(function dr(e) {
	if (!Ie || (e.f & 134217728) === 0) return !1;
	((e.f ^= 134217728), yt(e.ac), (e.ac = null));
	for (var t = K; t !== null; t = t.next) {
		var r = t.records?.get(e);
		r?.ac && (yt(r.ac), (r.ac = null));
	}
	return !0;
});
/** @line 682 */
(function is_recorded_effect(flags2) {
	if (
		(flags2 & ASYNC) === 0 &&
		(flags2 & (BLOCK_EFFECT | REACTION_RAN)) !== (BLOCK_EFFECT | REACTION_RAN)
	) {
		return false;
	}
	return view_batch !== null && view_batch === current_batch;
});
/** @line 694 */
(function update_reaction(reaction) {
	const batch = current_batch;
	var previous_deps = new_deps;
	var previous_read_start = read_start;
	var previous_view_read_versions = view_read_versions;
	var previous_untracked_writes = untracked_writes;
	var previous_reaction = active_reaction;
	var previous_updating_reaction = updating_reaction;
	var previous_sources = current_sources;
	var previous_component_context = component_context;
	var previous_untracking = untracking;
	var previous_update_version = update_version;
	var flags2 = reaction.f;
	var deps = reaction.deps;
	read_start = read_end;
	new_deps = /** @type {null | Value[]} */ null;
	view_read_versions = null;
	untracked_writes = null;
	active_reaction = (flags2 & (BRANCH_EFFECT | ROOT_EFFECT)) === 0 ? reaction : null;
	current_sources = null;
	updating_reaction = reaction;
	set_component_context(reaction.ctx);
	untracking = false;
	update_version = ++update_id;
	var previous_abort_controller = abort_controller;
	abort_controller = null;
	if (abort_signals_used && (flags2 & HAS_ABORT_CONTROLLER) !== 0) {
		abort_replaced(reaction, flags2);
	}
	try {
		reaction.f |= REACTION_IS_UPDATING;
		var fn =
			/** @type {Function} */
			reaction.fn;
		var result = fn();
		reaction.f |= REACTION_RAN;
		update_dependencies(reaction, flags2, result, false);
		if (
			untracked_writes !== null &&
			is_runes() &&
			!untracking && // bail out if the effect didn't read anything
			read_end > read_start &&
			(reaction.f & (DERIVED | MAYBE_DIRTY | DIRTY)) === 0
		) {
			for (var i = 0; i < /** @type {Source[]} */ untracked_writes.length; i++) {
				schedule_possible_effect_self_invalidation(
					untracked_writes[i],
					/** @type {Effect} */
					reaction,
				);
			}
		}
		if (
			untracked_writes !== null &&
			previous_reaction !== null &&
			previous_reaction === previous_updating_reaction &&
			previous_reaction !== reaction
		) {
			if (previous_untracked_writes === null) {
				previous_untracked_writes = untracked_writes;
			} else {
				previous_untracked_writes.push(.../** @type {Source[]} */ untracked_writes);
			}
		}
		return result;
	} catch (error) {
		var value = error;
		try {
			if (speculating && (flags2 & DERIVED) !== 0) throw error;
			value = handle_error(error);
		} finally {
			update_dependencies(reaction, flags2, value, value === error);
		}
		return value;
	} finally {
		var signal =
			/** @type {AbortController | null} */
			abort_controller?.signal;
		if (abort_signals_used && batch !== null && signal !== void 0) {
			signal.addEventListener("abort", () => {
				if (current_batch !== null) {
					const target = merge_target(batch);
					if (target !== current_batch && target.linked && !target.is_fork) {
						(current_batch.merge_requests ??= /* @__PURE__ */ new Set()).add(target);
					}
				}
			});
		}
		if (new_deps !== null) restore_reads(new_deps, new_deps.length);
		if (deps !== null) restore_reads(deps, get_skipped_deps());
		reaction.f ^= REACTION_IS_UPDATING;
		read_end = read_start;
		read_start = previous_read_start;
		new_deps = previous_deps;
		view_read_versions = previous_view_read_versions;
		untracked_writes = previous_untracked_writes;
		active_reaction = previous_reaction;
		updating_reaction = previous_updating_reaction;
		current_sources = previous_sources;
		set_component_context(previous_component_context);
		untracking = previous_untracking;
		update_version = previous_update_version;
		abort_controller = previous_abort_controller;
	}
});
/** @line 694 */
(function Jn(e) {
	let t = E;
	var r = B,
		n = De,
		o = Tr,
		i = et,
		s = x,
		a = pn,
		u = qe,
		_ = w,
		m = we,
		h = xt,
		A = e.f,
		l = e.deps;
	((De = ir),
		(B = null),
		(Tr = null),
		(et = null),
		(x = (A & 96) === 0 ? e : null),
		(qe = null),
		(pn = e),
		St(e.ctx),
		(we = !1),
		(xt = ++la));
	var c = he;
	((he = null), Ie && (A & 134217728) !== 0 && ca(e, A));
	try {
		e.f |= 2097152;
		var g = e.fn,
			b = g();
		if (
			((e.f |= 32768), Qi(e, A, b, !1), et !== null && je() && !we && ir > De && (e.f & 6146) === 0)
		)
			for (var T = 0; T < et.length; T++) rs(et[T], e);
		return (
			et !== null && s !== null && s === a && s !== e && (i === null ? (i = et) : i.push(...et)), b
		);
	} catch (O) {
		var p = O;
		try {
			if (Wt && (A & 2) !== 0) throw O;
			p = Bi(O);
		} finally {
			Qi(e, A, p, p === O);
		}
		return p;
	} finally {
		var R = he?.signal;
		(Ie &&
			t !== null &&
			R !== void 0 &&
			R.addEventListener("abort", () => {
				if (E !== null) {
					let O = kt(t);
					O !== E && O.linked && !O.is_fork && (E.merge_requests ??= new Set()).add(O);
				}
			}),
			B !== null && Ji(B, B.length),
			l !== null && Ji(l, Wr()),
			(e.f ^= 2097152),
			(ir = De),
			(De = n),
			(B = r),
			(Tr = o),
			(et = i),
			(x = s),
			(pn = a),
			(qe = u),
			St(_),
			(we = m),
			(xt = h),
			(he = c));
	}
});
/** @line 789 */
() => {
	if (current_batch !== null) {
		const target = merge_target(batch);
		if (target !== current_batch && target.linked && !target.is_fork) {
			(current_batch.merge_requests ??= /* @__PURE__ */ new Set()).add(target);
		}
	}
};
/** @line 789 */
() => {
	if (E !== null) {
		let O = kt(t);
		O !== E && O.linked && !O.is_fork && (E.merge_requests ??= new Set()).add(O);
	}
};
/** @line 789 */
() => {
	if (null !== ea) {
		let e = ee(t);
		e !== ea && e.linked && !e.is_fork && (ea.merge_requests ??= new Set()).add(e);
	}
};
/** @line 824 */
(function restore_reads(deps, length) {
	if (read_start === 1) {
		for (let i = 0; i < length; i++) deps[i].rv = 0;
	} else {
		for (let i = length - 1; i >= 0; i--) deps[i].rv = /** @type {number} */ read_stack.pop();
	}
});
/** @line 824 */
(function Ji(e, t) {
	if (De === 1) for (let r = 0; r < t; r++) e[r].rv = 0;
	else for (let r = t - 1; r >= 0; r--) e[r].rv = ts.pop();
});
/** @line 824 */
(function t0(e, t) {
	if (1 === tq) for (let r = 0; r < t; r++) e[r].rv = 0;
	else for (let r = t - 1; r >= 0; r--) e[r].rv = tA.pop();
});
/** @line 850 */
(function update_dependencies(reaction, flags2, value, error) {
	var deps = reaction.deps;
	var length = read_end - read_start;
	var dv = reaction.dv;
	if ((reaction.f & DESTROYED) !== 0) {
		abort_signal(abort_controller);
		return;
	}
	if (
		abort_signals_used &&
		abort_controller !== null &&
		(reaction.f & HAS_ABORT_CONTROLLER) === 0
	) {
		abort_signal(abort_controller);
		abort_controller = null;
	}
	if ((flags2 & DERIVED) !== 0 && is_destroying_effect && !is_eager) {
		store_teardown_run(deps, length, flags2, value, error);
		return;
	}
	if (
		(flags2 & DERIVED) !== 0 &&
		batch_values === null &&
		first_batch !== null &&
		first_batch.next !== null
	) {
		keep_global_run(
			/** @type {Derived} */
			reaction,
			flags2,
		);
	}
	if (
		new_deps === null &&
		batch_values === null &&
		dv !== null &&
		length === deps?.length &&
		reaction.edges === deps &&
		(flags2 & (BLOCK_EFFECT | ASYNC)) === 0
	) {
		for (var i = 0; i < length; i++) dv[i] = deps[i].wv;
		if (dv.length !== length) dv.length = length;
		if ((flags2 & DERIVED) !== 0)
			set_derived_value(
				/** @type {Derived} */
				reaction,
				value,
				error,
			);
		if (abort_signals_used && (reaction.ac || abort_controller)) set_global_signal(reaction);
		return;
	}
	update_record(reaction, flags2, length, value, error);
});
/** @line 850 */
(function Qi(e, t, r, n) {
	var o = e.deps,
		i = ir - De,
		s = e.dv;
	if ((e.f & 16384) !== 0) {
		yt(he);
		return;
	}
	if (
		(Ie && he !== null && (e.f & 134217728) === 0 && (yt(he), (he = null)),
		(t & 2) !== 0 && de && !Zt)
	) {
		ma(o, i, t, r, n);
		return;
	}
	if (
		((t & 2) !== 0 && k === null && K !== null && K.next !== null && ss(e, t),
		B === null &&
			k === null &&
			s !== null &&
			i === o?.length &&
			e.edges === o &&
			(t & 4194320) === 0)
	) {
		for (var a = 0; a < i; a++) s[a] = o[a].wv;
		(s.length !== i && (s.length = i), (t & 2) !== 0 && is(e, r, n), Ie && (e.ac || he) && os(e));
		return;
	}
	da(e, t, i, r, n);
});
/** @line 917 */
(function set_derived_value(derived2, value, error) {
	if (speculating && error) {
		derived2.dv = null;
		set_signal_status(derived2, DIRTY);
		return;
	}
	var flags2 = derived2.f & ~ASSIGNED;
	if (error || (flags2 & ERROR_VALUE) !== 0 || !derived2.equals(value)) {
		derived2.v = value;
		derived2.wv = increment_write_version(true);
		flags2 = error ? flags2 | ERROR_VALUE : flags2 & ~ERROR_VALUE;
	}
	derived2.f = flags2;
	update_derived_status(derived2);
});
/** @line 917 */
(function is(e, t, r) {
	if (Wt && r) {
		((e.dv = null), F(e, 2048));
		return;
	}
	var n = e.f & -67108865;
	((r || (n & 8388608) !== 0 || !e.equals(t)) &&
		((e.v = t), (e.wv = xr(!0)), (n = r ? n | 8388608 : n & -8388609)),
		(e.f = n),
		vt(e));
});
/** @line 952 */
(function update_record(reaction, flags2, length, value, error) {
	var should_record = is_recorded_effect(flags2);
	var deps = reaction.deps;
	var read = deps;
	var skipped_deps = get_skipped_deps();
	if (new_deps !== null || skipped_deps !== deps?.length) {
		read =
			skipped_deps === 0
				? new_deps
				: /** @type {Value[]} */
					deps.slice(0, skipped_deps).concat(new_deps ?? []);
	}
	var dv = (!should_record && batch_values === null ? reaction.dv : view_read_versions) ?? [];
	if (batch_values === null) {
		for (var i = 0; i < length; i++) dv[i] = /** @type {Value[]} */ read[i].wv;
	} else {
		for (i = 0; i < length; i++) {
			var dep =
				/** @type {Value[]} */
				read[i];
			if ((dep.f & DERIVED) === 0) {
				dv[i] = (batch_values.get(dep) ?? dep).wv;
			} else {
				dv[i] ??= -1;
			}
		}
	}
	if (batch_values !== null && (flags2 & DERIVED) !== 0) {
		var derived2 =
			/** @type {Derived} */
			reaction;
		var written = batch_values.get(derived2);
		should_record = written !== void 0 && written.wv !== derived2.wv;
		for (i = 0; !should_record && i < length; i++) {
			dep = /** @type {Value[]} */ read[i];
			should_record = dv[i] !== dep.wv || (dep.f & (DIRTY | MAYBE_DIRTY)) !== 0;
		}
		if (!should_record) keep_global_run(derived2, flags2);
	}
	if (dv.length !== length) dv.length = length;
	var keep = should_record || has_batch_record(reaction);
	var tracking = effect_tracking() && (reaction.f & CONNECTED) !== 0;
	var edges = reaction.edges;
	if (should_record && edges !== null) {
		if (new_deps !== null) {
			reaction.edges = edges = edges.slice();
			for (dep of new_deps) {
				if (!includes.call(edges, dep)) {
					edges.push(dep);
					if (tracking) (dep.reactions ??= []).push(reaction);
				}
			}
		}
	} else if (!keep && edges === deps) {
		if (edges !== null) {
			for (i = skipped_deps; i < edges.length; i++) remove_reaction(reaction, edges[i]);
		}
		if (tracking && new_deps !== null) {
			for (dep of new_deps) (dep.reactions ??= []).push(reaction);
		}
		reaction.edges = read;
	} else {
		var added = new Set(read);
		if (keep) {
			for (var b = first_batch; b !== null; b = b.next) {
				for (dep of b.records?.get(reaction)?.deps ?? []) added.add(dep);
			}
		}
		var next2 = keep ? Array.from(added) : read;
		for (dep of edges ?? []) {
			if (!added.delete(dep)) remove_reaction(reaction, dep);
		}
		if (tracking) {
			for (dep of added) (dep.reactions ??= []).push(reaction);
		}
		reaction.edges = next2;
	}
	if (should_record) {
		var batch =
			/** @type {Batch} */
			view_batch;
		(batch.records ??= /* @__PURE__ */ new Map()).set(
			reaction,
			(flags2 & DERIVED) !== 0
				? {
						deps: read,
						dv,
						v: value,
						e: error,
						wv: derived_version(
							/** @type {Derived} */
							reaction,
							batch,
							value,
							error,
						),
						ac: abort_controller,
					}
				: { deps: read, dv, ac: abort_controller },
		);
	} else {
		reaction.deps = read;
		reaction.dv = dv;
		if (abort_signals_used && (reaction.ac || abort_controller)) set_global_signal(reaction);
		if ((flags2 & DERIVED) !== 0) {
			set_derived_value(
				/** @type {Derived} */
				reaction,
				value,
				error,
			);
			view_batch?.records?.delete(reaction);
		}
	}
});
/** @line 952 */
(function da(e, t, r, n, o) {
	var i = _a(t),
		s = e.deps,
		a = s,
		u = Wr();
	(B !== null || u !== s?.length) && (a = u === 0 ? B : s.slice(0, u).concat(B ?? []));
	var _ = (!i && k === null ? e.dv : Tr) ?? [];
	if (k === null) for (var m = 0; m < r; m++) _[m] = a[m].wv;
	else
		for (m = 0; m < r; m++) {
			var h = a[m];
			(h.f & 2) === 0 ? (_[m] = (k.get(h) ?? h).wv) : (_[m] ??= -1);
		}
	if (k !== null && (t & 2) !== 0) {
		var A = e,
			l = k.get(A);
		for (i = l !== void 0 && l.wv !== A.wv, m = 0; !i && m < r; m++)
			((h = a[m]), (i = _[m] !== h.wv || (h.f & 6144) !== 0));
		i || ss(A, t);
	}
	_.length !== r && (_.length = r);
	var c = i || as(e),
		g = br() && (e.f & 512) !== 0,
		b = e.edges;
	if (i && b !== null) {
		if (B !== null) {
			e.edges = b = b.slice();
			for (h of B) nt.call(b, h) || (b.push(h), g && (h.reactions ??= []).push(e));
		}
	} else if (!c && b === s) {
		if (b !== null) for (m = u; m < b.length; m++) vn(e, b[m]);
		if (g && B !== null) for (h of B) (h.reactions ??= []).push(e);
		e.edges = a;
	} else {
		var T = new Set(a);
		if (c)
			for (var p = K; p !== null; p = p.next) for (h of p.records?.get(e)?.deps ?? []) T.add(h);
		var R = c ? Array.from(T) : a;
		for (h of b ?? []) T.delete(h) || vn(e, h);
		if (g) for (h of T) (h.reactions ??= []).push(e);
		e.edges = R;
	}
	if (i) {
		var O = L;
		(O.records ??= new Map()).set(
			e,
			(t & 2) !== 0
				? { deps: a, dv: _, v: n, e: o, wv: pa(e, O, n, o), ac: he }
				: { deps: a, dv: _, ac: he },
		);
	} else
		((e.deps = a),
			(e.dv = _),
			Ie && (e.ac || he) && os(e),
			(t & 2) !== 0 && (is(e, n, o), L?.records?.delete(e)));
});
/** @line 1108 */
(function keep_global_run(derived2, flags2) {
	var dv = derived2.dv;
	if (
		// no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
		dv === null ||
		dv.length === 0 || // an assigned value isn't a run, see `get_view`
		(flags2 & ASSIGNED) !== 0
	) {
		return;
	}
	var record;
	var ac = abort_signals_used ? derived2.ac : null;
	var live = ac !== null && current_batch !== null && current_batch.is_fork && !ac.signal.aborted;
	for (var batch = first_batch; batch !== null; batch = batch.next) {
		if (batch !== view_batch && !batch.records?.has(derived2)) {
			if (ac === null || live || supersedes(current_batch, batch)) {
				record ??= {
					deps: derived2.deps,
					dv: dv.slice(),
					v: derived2.v,
					wv: derived2.wv,
					e: (flags2 & ERROR_VALUE) !== 0,
				};
				(batch.records ??= /* @__PURE__ */ new Map()).set(derived2, record);
			}
		}
	}
	if (live && record !== void 0) {
		record.ac = ac;
		derived2.ac = null;
	}
});
/** @line 1108 */
(function ss(e, t) {
	var r = e.dv;
	if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
		for (
			var n,
				o = Ie ? e.ac : null,
				i = o !== null && E !== null && E.is_fork && !o.signal.aborted,
				s = K;
			s !== null;
			s = s.next
		)
			s !== L &&
				!s.records?.has(e) &&
				(o === null || i || xo(E, s)) &&
				((n ??= { deps: e.deps, dv: r.slice(), v: e.v, wv: e.wv, e: (t & 8388608) !== 0 }),
				(s.records ??= new Map()).set(e, n));
		i && n !== void 0 && ((n.ac = o), (e.ac = null));
	}
});
/** @line 1164 */
(function derived_version(derived2, batch, value, error) {
	if (!async_mode_flag) return derived2.wv;
	if (!error) {
		var previous =
			/** @type {DerivedRecord | undefined} */
			batch.get_record(derived2);
		if (previous !== void 0 && !previous.e && derived2.equals.call(previous, value)) {
			return previous.wv;
		}
		if ((derived2.f & ERROR_VALUE) === 0 && derived2.equals(value)) return derived2.wv;
	}
	return increment_write_version(true);
});
/** @line 1164 */
(function pa(e, t, r, n) {
	if (!d) return e.wv;
	if (!n) {
		var o = t.get_record(e);
		if (o !== void 0 && !o.e && e.equals.call(o, r)) return o.wv;
		if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
	}
	return xr(!0);
});
/** @line 1185 */
(function promote_record(reaction, record) {
	reaction.deps = record.deps;
	reaction.dv = (reaction.f & DERIVED) !== 0 ? record.dv.slice() : record.dv;
	if ((reaction.f & DERIVED) !== 0) {
		var derived2 =
			/** @type {Derived} */
			reaction;
		derived2.v = record.v;
		derived2.wv = /** @type {number} */ record.wv;
		derived2.f = (record.e ? derived2.f | ERROR_VALUE : derived2.f & ~ERROR_VALUE) & ~ASSIGNED;
		update_derived_status(derived2);
	}
	if (abort_signals_used) abort_signal(reaction.ac);
	reaction.ac = record.ac ?? null;
	record.ac = null;
});
/** @line 1185 */
(function Zr(e, t) {
	if (((e.deps = t.deps), (e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv), (e.f & 2) !== 0)) {
		var r = e;
		((r.v = t.v), (r.wv = t.wv), (r.f = (t.e ? r.f | 8388608 : r.f & -8388609) & -67108865), vt(r));
	}
	(Ie && yt(e.ac), (e.ac = t.ac ?? null), (t.ac = null));
});
/** @line 1207 */
(function has_batch_record(reaction) {
	for (var batch = first_batch; batch !== null; batch = batch.next) {
		if (batch.records?.has(reaction)) return true;
	}
	return false;
});
/** @line 1207 */
(function as(e) {
	for (var t = K; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
});
/** @line 1207 */
(function t6(e) {
	for (var t = es; null !== t; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
});
/** @line 1224 */
(function prune_edges(effect2) {
	var edges = effect2.edges;
	var deps = effect2.deps;
	if (edges === deps || has_batch_record(effect2)) return;
	/** @type {Value[]} */
	for (var dep of edges) {
		if (deps === null || !includes.call(deps, dep)) remove_reaction(effect2, dep);
	}
	effect2.edges = deps;
});
/** @line 1224 */
(function Di(e) {
	var t = e.edges,
		r = e.deps;
	if (!(t === r || as(e))) {
		for (var n of t) (r === null || !nt.call(r, n)) && vn(e, n);
		e.edges = r;
	}
});
/** @line 1254 */
(function remove_reaction(signal, dependency) {
	let reactions = dependency.reactions;
	if (reactions !== null) {
		var index2 = index_of.call(reactions, signal);
		if (index2 !== -1) {
			var new_length = reactions.length - 1;
			if (new_length === 0) {
				reactions = dependency.reactions = null;
			} else {
				reactions[index2] = reactions[new_length];
				reactions.pop();
			}
		}
	}
	if (
		reactions === null &&
		(dependency.f & DERIVED) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
		// to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
		// allows us to skip the expensive work of disconnecting and immediately reconnecting it
		(new_deps === null || !includes.call(new_deps, dependency))
	) {
		var derived2 =
			/** @type {Derived} */
			dependency;
		if ((derived2.f & CONNECTED) !== 0) {
			derived2.f ^= CONNECTED;
			view_cache?.delete(derived2);
		}
		if (derived2.v !== UNINITIALIZED) {
			update_derived_status(derived2);
		}
		if (abort_signals_used && abort_all(derived2)) {
			invalidate_derived_checks();
			set_signal_status(derived2, DIRTY);
			derived2.dv = null;
			for (var b = first_batch; b !== null; b = b.next) b.records?.delete(derived2);
			view_cache?.delete(derived2);
		}
		freeze_derived_effects(derived2);
		remove_reactions(derived2);
	}
});
/** @line 1254 */
(function vn(e, t) {
	let r = t.reactions;
	if (r !== null) {
		var n = Lo.call(r, e);
		if (n !== -1) {
			var o = r.length - 1;
			o === 0 ? (r = t.reactions = null) : ((r[n] = r[o]), r.pop());
		}
	}
	if (r === null && (t.f & 2) !== 0 && (B === null || !nt.call(B, t))) {
		var i = t;
		if (((i.f & 512) !== 0 && ((i.f ^= 512), ge?.delete(i)), i.v !== q && vt(i), Ie && dr(i))) {
			(wr(), F(i, 2048), (i.dv = null));
			for (var s = K; s !== null; s = s.next) s.records?.delete(i);
			ge?.delete(i);
		}
		(Ei(i), pr(i));
	}
});
/** @line 1323 */
(function remove_reactions(signal) {
	var dependencies = signal.edges;
	if (dependencies === null) return;
	for (var i = 0; i < dependencies.length; i++) {
		remove_reaction(signal, dependencies[i]);
	}
});
/** @line 1323 */
(function pr(e) {
	var t = e.edges;
	if (t !== null) for (var r = 0; r < t.length; r++) vn(e, t[r]);
});
/** @line 1323 */
(function t9(e) {
	var t = e.edges;
	if (null !== t) for (var r = 0; r < t.length; r++) t5(e, t[r]);
});
/** @line 1336 */
(function update_effect(effect2) {
	var flags2 = effect2.f;
	if ((flags2 & DESTROYED) !== 0) {
		return;
	}
	set_signal_status(effect2, 0);
	var previous_effect = active_effect;
	active_effect = effect2;
	var previous_renderer = custom_renderers_flag ? push_renderer(effect2.r) : null;
	if (dev_fallback_default) {
		var previous_component_fn = dev_current_component_function;
		set_dev_current_component_function(effect2.component_function);
		var previous_stack =
			/** @type {any} */
			dev_stack;
		set_dev_stack(effect2.dev_stack ?? dev_stack);
	}
	try {
		if ((flags2 & (BLOCK_EFFECT | MANAGED_EFFECT)) !== 0) {
			destroy_block_effect_children(effect2);
		} else {
			destroy_effect_children(effect2);
		}
		execute_effect_teardown(effect2);
		if ((effect2.f & DESTROYED) !== 0) return;
		var teardown2 = update_reaction(effect2);
		effect2.teardown = typeof teardown2 === "function" ? teardown2 : null;
		if ((flags2 & (BRANCH_EFFECT | ROOT_EFFECT)) === 0) {
			effect2.wv = write_version;
		}
		if (
			dev_fallback_default &&
			tracing_mode_flag &&
			(effect2.f & DIRTY) !== 0 &&
			effect2.edges !== null
		) {
			for (var dep of effect2.edges) {
				if (dep.set_during_effect) {
					dep.wv = increment_write_version();
					dep.set_during_effect = false;
				}
			}
		}
	} finally {
		active_effect = previous_effect;
		if (custom_renderers_flag) pop_renderer(previous_renderer);
		if (dev_fallback_default) {
			set_dev_current_component_function(previous_component_fn);
			set_dev_stack(previous_stack);
		}
	}
});
/** @line 1336 */
(function Xe(e) {
	var t = e.f;
	if ((t & 16384) === 0) {
		F(e, 0);
		var r = v;
		v = e;
		var n = I ? se(e.r) : null;
		if (f) {
			var o = Pe;
			Vr(e.component_function);
			var i = me;
			Br(e.dev_stack ?? me);
		}
		try {
			if (((t & 16777232) !== 0 ? Gi(e) : zt(e), go(e), (e.f & 16384) !== 0)) return;
			var s = Jn(e);
			if (
				((e.teardown = typeof s == "function" ? s : null),
				(t & 96) === 0 && (e.wv = Xt),
				f && Ue && (e.f & 2048) !== 0 && e.edges !== null)
			)
				for (var a of e.edges) a.set_during_effect && ((a.wv = xr()), (a.set_during_effect = !1));
		} finally {
			((v = r), I && ae(n), f && (Vr(o), Br(i)));
		}
	}
});
/** @line 1407 */
(async function tick() {
	if (async_mode_flag) {
		return new Promise((f) => {
			if (typeof requestAnimationFrame === "function") {
				requestAnimationFrame(() => f());
			}
			setTimeout(() => f());
		});
	}
	await Promise.resolve();
	flushSync();
});
/** @line 1444 */
(function get(signal) {
	var flags2 = signal.f;
	var is_derived = (flags2 & DERIVED) !== 0;
	var should_connect = false;
	captured_signals?.add(signal);
	var late_reader = null;
	var tracked = false;
	if (active_reaction !== null && !untracking) {
		var destroyed = active_effect !== null && (active_effect.f & DESTROYED) !== 0;
		if (!destroyed && (current_sources === null || !current_sources.has(signal))) {
			should_connect =
				is_derived && (signal.f & CONNECTED) === 0 && (active_reaction.f & CONNECTED) !== 0;
			var deps = active_reaction.deps;
			if ((active_reaction.f & REACTION_IS_UPDATING) !== 0) {
				if (signal.rv < read_start) {
					if (read_start !== 1) read_stack.push(signal.rv);
					signal.rv = read_end++;
					if (new_deps !== null) {
						new_deps.push(signal);
					} else if (deps === null || deps[signal.rv - read_start] !== signal) {
						new_deps = [signal];
					}
				}
				tracked = true;
			} else {
				late_reader = active_reaction;
				var edges = active_reaction.edges;
				if (edges === null || !includes.call(edges, signal)) {
					active_reaction.edges = edges === null ? [signal] : [...edges, signal];
				}
				add_reaction(signal, active_reaction);
			}
		}
	}
	if (dev_fallback_default) {
		if (
			!untracking && // By checking that no batch is active we filter out false positives.
			// reactivity_loss_tracker is only reset after a microtask, so if a flush happens
			// before that, we get warnings for things we shouldn't warn on.
			view_batch === null &&
			reactivity_loss_tracker &&
			!reactivity_loss_tracker.warned && // Another reaction can run before the tracker is cleared (e.g. an eager effect).
			// Reads tracked by that reaction aren't lost dependencies of the async expression.
			(active_reaction === null || (active_reaction.f & REACTION_IS_UPDATING) === 0) &&
			(reactivity_loss_tracker.effect.f & REACTION_IS_UPDATING) === 0 &&
			!reactivity_loss_tracker.effect_deps.has(signal)
		) {
			reactivity_loss_tracker.warned = true;
			await_reactivity_loss({
				name:
					/** @type {string} */
					signal.label,
			});
			var trace2 = get_error("traced at");
			if (trace2) console.warn(trace2);
		}
		recent_async_deriveds.delete(signal);
		if (
			tracing_mode_flag &&
			!untracking &&
			tracing_expressions !== null &&
			active_reaction !== null &&
			tracing_expressions.reaction === active_reaction
		) {
			if (signal.trace) {
				signal.trace();
			} else {
				trace2 = get_error("traced at");
				if (trace2) {
					var entry = tracing_expressions.entries.get(signal);
					if (entry === void 0) {
						entry = { traces: [] };
						tracing_expressions.entries.set(signal, entry);
					}
					var last = entry.traces[entry.traces.length - 1];
					if (trace2.stack !== last?.stack) {
						entry.traces.push(trace2);
					}
				}
			}
		}
	}
	if (is_destroying_effect && !is_eager) {
		var held = teardown_view(signal);
		if (held !== void 0) {
			if (held.e) throw held.v;
			return held.v;
		}
	}
	var view;
	if (is_derived) {
		var derived2 =
			/** @type {Derived} */
			signal;
		var is_new = (flags2 & REACTION_RAN) === 0 && derived2.edges === null;
		if (should_connect) {
			derived2.f |= CONNECTED;
		}
		if ((flags2 & CONNECTED) === 0 && !is_new) {
			var outermost = checked_deps === 0;
			if (outermost) checked_deps = 1;
			try {
				if (batch_values === null) {
					update_derived(derived2);
				} else {
					view = get_view(derived2);
				}
			} finally {
				if (outermost) end_derived_checks();
				if (should_connect) {
					unfreeze_derived_effects(derived2);
					reconnect(derived2);
				}
			}
		} else if (batch_values === null) {
			update_derived(derived2);
		} else {
			view = get_view(derived2);
		}
		if (view !== void 0 && tracked) {
			var index2 = signal.rv - read_start;
			var versions = (view_read_versions ??= new Array(index2 + 1));
			var seen2 = versions[index2];
			if (seen2 === void 0) versions[index2] = view.wv;
			else if (seen2 !== view.wv) versions[index2] = -1;
		}
	} else if (batch_values !== null) {
		view = batch_values.get(signal);
	}
	if (late_reader !== null) {
		record_late_read(late_reader, signal, view === void 0 ? signal.wv : view.wv);
	}
	if (view !== void 0 && view !== signal) {
		if (view.e) throw view.v;
		return view.v;
	}
	if ((signal.f & ERROR_VALUE) !== 0) {
		throw signal.v;
	}
	return signal.v;
});
/** @line 1444 */
(function Y(e) {
	var t = e.f,
		r = (t & 2) !== 0,
		n = !1;
	Xi?.add(e);
	var o = null,
		i = !1;
	if (x !== null && !we) {
		var s = v !== null && (v.f & 16384) !== 0;
		if (!s && (qe === null || !qe.has(e))) {
			n = r && (e.f & 512) === 0 && (x.f & 512) !== 0;
			var a = x.deps;
			if ((x.f & 2097152) !== 0)
				(e.rv < De &&
					(De !== 1 && ts.push(e.rv),
					(e.rv = ir++),
					B !== null ? B.push(e) : (a === null || a[e.rv - De] !== e) && (B = [e])),
					(i = !0));
			else {
				o = x;
				var u = x.edges;
				((u === null || !nt.call(u, e)) && (x.edges = u === null ? [e] : [...u, e]), fs(e, x));
			}
		}
	}
	if (f) {
		if (
			!we &&
			L === null &&
			At &&
			!At.warned &&
			(x === null || (x.f & 2097152) === 0) &&
			(At.effect.f & 2097152) === 0 &&
			!At.effect_deps.has(e)
		) {
			((At.warned = !0), qo({ name: e.label }));
			var _ = ze("traced at");
			_ && console.warn(_);
		}
		if ((bi.delete(e), Ue && !we && yr !== null && x !== null && yr.reaction === x)) {
			if (e.trace) e.trace();
			else if (((_ = ze("traced at")), _)) {
				var m = yr.entries.get(e);
				m === void 0 && ((m = { traces: [] }), yr.entries.set(e, m));
				var h = m.traces[m.traces.length - 1];
				_.stack !== h?.stack && m.traces.push(_);
			}
		}
	}
	if (de && !Zt) {
		var A = cs(e);
		if (A !== void 0) {
			if (A.e) throw A.v;
			return A.v;
		}
	}
	var l;
	if (r) {
		var c = e,
			g = (t & 32768) === 0 && c.edges === null;
		if ((n && (c.f |= 512), (t & 512) === 0 && !g)) {
			var b = tt === 0;
			b && (tt = 1);
			try {
				k === null ? _r(c) : (l = Ut(c));
			} finally {
				(b && ua(), n && (Xn(c), us(c)));
			}
		} else k === null ? _r(c) : (l = Ut(c));
		if (l !== void 0 && i) {
			var T = e.rv - De,
				p = (Tr ??= new Array(T + 1)),
				R = p[T];
			R === void 0 ? (p[T] = l.wv) : R !== l.wv && (p[T] = -1);
		}
	} else k !== null && (l = k.get(e));
	if ((o !== null && va(o, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e)) {
		if (l.e) throw l.v;
		return l.v;
	}
	if ((e.f & 8388608) !== 0) throw e.v;
	return e.v;
});
/** @line 1657 */
(function record_late_read(reaction, signal, version) {
	var run3 = run_of(reaction);
	var deps = run3.deps;
	if (run3.dv !== null && (deps === null || !includes.call(deps, signal))) {
		run3.deps = deps === null ? [signal] : [...deps, signal];
		run3.dv.push(version);
	}
});
/** @line 1657 */
(function va(e, t, r) {
	var n = lo(e),
		o = n.deps;
	n.dv !== null &&
		(o === null || !nt.call(o, t)) &&
		((n.deps = o === null ? [t] : [...o, t]), n.dv.push(r));
});
/** @line 1672 */
(function reconnect(derived2) {
	derived2.f |= CONNECTED;
	if (derived2.edges === null) return;
	for (const dep of derived2.edges) {
		add_reaction(dep, derived2);
		if ((dep.f & DERIVED) !== 0 && (dep.f & CONNECTED) === 0) {
			unfreeze_derived_effects(
				/** @type {Derived} */
				dep,
			);
			reconnect(
				/** @type {Derived} */
				dep,
			);
		}
	}
});
/** @line 1672 */
(function us(e) {
	if (((e.f |= 512), e.edges !== null))
		for (let t of e.edges) (fs(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Xn(t), us(t)));
});
/** @line 1695 */
(function store_teardown_run(deps, length, flags2, value, error) {
	var wv = 0;
	var skipped_deps = get_skipped_deps();
	for (var i = 0; i < length; i++) {
		var dep =
			i < skipped_deps
				? /** @type {Value[]} */
					deps[i]
				: /** @type {Value[]} */
					new_deps[i - skipped_deps];
		wv = Math.max(wv, teardown_version_of(dep));
	}
	teardown_run = {
		v: value,
		wv,
		e: error,
		assigned: (flags2 & ASSIGNED) !== 0,
	};
});
/** @line 1695 */
(function ma(e, t, r, n, o) {
	for (var i = 0, s = Wr(), a = 0; a < t; a++) {
		var u = a < s ? e[a] : B[a - s];
		i = Math.max(i, _s(u));
	}
	es = { v: n, wv: i, e: o, assigned: (r & 67108864) !== 0 };
});
/** @line 1728 */
(function teardown_view(signal) {
	var written =
		signal.wv > teardown_version ? void 0 : teardown_context?.reverted_values.get(signal);
	if ((signal.f & DERIVED) === 0) return written;
	var derived2 =
		/** @type {Derived} */
		signal;
	var cache = ((teardown_context ?? push_teardown_context()).derived_cache ??=
		/* @__PURE__ */ new Map());
	var record = cache.get(derived2);
	if (record !== void 0) return record;
	var held = written ?? batch_values?.get(derived2);
	var assigned = held === void 0 ? (derived2.f & ASSIGNED) !== 0 : held.assigned;
	var dv = held === void 0 && !assigned ? derived2.dv : null;
	var deps = derived2.deps ?? [];
	var holds = assigned || dv !== null;
	var length = dv?.length ?? deps.length;
	held ??= {
		v: derived2.v,
		wv: derived2.wv,
		e: (derived2.f & ERROR_VALUE) !== 0,
		assigned: (derived2.f & ASSIGNED) !== 0,
	};
	for (var i = 0; holds && i < length; i++) {
		var version = teardown_version_of(deps[i]);
		holds = dv === null ? version <= held.wv : version === dv[i];
	}
	if (holds) {
		record = held;
	} else {
		execute_derived(derived2);
		record = teardown_run;
		if (held.wv < record.wv && !held.e && !record.e && derived2.equals.call(held, record.v)) {
			record.wv = held.wv;
		}
	}
	cache.set(derived2, record);
	return record;
});
/** @line 1728 */
(function cs(e) {
	var t = e.wv > er ? void 0 : H?.reverted_values.get(e);
	if ((e.f & 2) === 0) return t;
	var r = e,
		n = ((H ?? mr()).derived_cache ??= new Map()),
		o = n.get(r);
	if (o !== void 0) return o;
	var i = t ?? k?.get(r),
		s = i === void 0 ? (r.f & 67108864) !== 0 : i.assigned,
		a = i === void 0 && !s ? r.dv : null,
		u = r.deps ?? [],
		_ = s || a !== null,
		m = a?.length ?? u.length;
	i ??= { v: r.v, wv: r.wv, e: (r.f & 8388608) !== 0, assigned: (r.f & 67108864) !== 0 };
	for (var h = 0; _ && h < m; h++) {
		var A = _s(u[h]);
		_ = a === null ? A <= i.wv : A === a[h];
	}
	return (
		_
			? (o = i)
			: (Vt(r), (o = es), i.wv < o.wv && !i.e && !o.e && r.equals.call(i, o.v) && (o.wv = i.wv)),
		n.set(r, o),
		o
	);
});
/** @line 1827 */
(function deep_read_state(value) {
	if (typeof value !== "object" || !value || value instanceof EventTarget) {
		return;
	}
	if (STATE_SYMBOL in value) {
		deep_read(value);
	} else if (!Array.isArray(value)) {
		for (let key2 in value) {
			const prop2 = value[key2];
			if (typeof prop2 === "object" && prop2 && STATE_SYMBOL in prop2) {
				deep_read(prop2);
			}
		}
	}
});
/** @line 1827 */
(function Sn(e) {
	if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
		if (ue in e) so(e);
		else if (!Array.isArray(e))
			for (let t in e) {
				let r = e[t];
				typeof r == "object" && r && ue in r && so(r);
			}
	}
});
/** @line 1827 */
(function ly(e) {
	if (!("object" != typeof e || !e || e instanceof EventTarget)) {
		if (R in e) lw(e);
		else if (!Array.isArray(e))
			for (let t in e) {
				let n = e[t];
				"object" == typeof n && n && R in n && lw(n);
			}
	}
});
/** @line 1851 */
(function deep_read(value, visited = /* @__PURE__ */ new Set()) {
	if (
		typeof value === "object" &&
		value !== null && // We don't want to traverse DOM elements
		!(value instanceof EventTarget) &&
		!visited.has(value)
	) {
		visited.add(value);
		if (value instanceof Date) {
			value.getTime();
		}
		for (let key2 in value) {
			try {
				deep_read(value[key2], visited);
			} catch (e) {}
		}
		const proto = get_prototype_of(value);
		if (
			proto !== Object.prototype &&
			proto !== Array.prototype &&
			proto !== Map.prototype &&
			proto !== Set.prototype &&
			proto !== Date.prototype
		) {
			const descriptors = get_descriptors(proto);
			for (let key2 in descriptors) {
				const get3 = descriptors[key2].get;
				if (get3) {
					try {
						get3.call(value);
					} catch (e) {}
				}
			}
		}
	}
});
/** @line 1851 */
(function so(e, t = new Set()) {
	if (typeof e == "object" && e !== null && !(e instanceof EventTarget) && !t.has(e)) {
		(t.add(e), e instanceof Date && e.getTime());
		for (let n in e)
			try {
				so(e[n], t);
			} catch {}
		let r = Yt(e);
		if (
			r !== Object.prototype &&
			r !== Array.prototype &&
			r !== Map.prototype &&
			r !== Set.prototype &&
			r !== Date.prototype
		) {
			let n = bo(r);
			for (let o in n) {
				let i = n[o].get;
				if (i)
					try {
						i.call(e);
					} catch {}
			}
		}
	}
});
/** @line 1851 */
(function lw(e, t = new Set()) {
	if ("object" == typeof e && null !== e && !(e instanceof EventTarget) && !t.has(e)) {
		for (let n in (t.add(e), e instanceof Date && e.getTime(), e))
			try {
				lw(e[n], t);
			} catch (e) {}
		let n = E(e);
		if (
			n !== Object.prototype &&
			n !== Array.prototype &&
			n !== Map.prototype &&
			n !== Set.prototype &&
			n !== Date.prototype
		) {
			let t = k(n);
			for (let n in t) {
				let r = t[n].get;
				if (r)
					try {
						r.call(e);
					} catch (e) {}
			}
		}
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/timing.js
 * @license MIT
 */
/** @line 14 */
(_) => {
	if (custom_renderers_flag) {
		return typeof requestAnimationFrame === "function"
			? requestAnimationFrame(_)
			: setTimeout(_, 1e3 / 60);
	}
	return (true_default ? requestAnimationFrame : noop)(_);
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/validate.js
 * @license MIT
 */
/** @line 17 */
(function validate_binding(binding, blockers, get_object, get_property, line, column) {
	run_after_blockers(blockers, () => {
		var warned = false;
		var filename = dev_current_component_function?.[FILENAME];
		render_effect(() => {
			if (warned) return;
			var [object, is_store_sub] = capture_store_binding(get_object);
			if (is_store_sub) return;
			var property = get_property();
			var ran = false;
			var effect2 = render_effect(() => {
				if (ran) return;
				object[property];
			});
			ran = true;
			if (effect2.edges === null) {
				var location = `${filename}:${line}:${column}`;
				binding_property_non_reactive({ binding, location });
				warned = true;
			}
		});
	});
});
/** @line 17 */
(function L_(e, t, r, n, o, i) {
	qo(t, () => {
		var s = !1,
			a = Qe?.[re];
		G(() => {
			if (!s) {
				var [f, l] = Zi(r);
				if (!l) {
					var c = n(),
						u = !1,
						m = G(() => {
							u || f[c];
						});
					if (((u = !0), m.edges === null)) {
						var d = `${a}:${o}:${i}`;
						(Ha({ binding: e, location: d }), (s = !0));
					}
				}
			}
		});
	});
});
/** @line 18 */
() => {
	var warned = false;
	var filename = dev_current_component_function?.[FILENAME];
	render_effect(() => {
		if (warned) return;
		var [object, is_store_sub] = capture_store_binding(get_object);
		if (is_store_sub) return;
		var property = get_property();
		var ran = false;
		var effect2 = render_effect(() => {
			if (ran) return;
			object[property];
		});
		ran = true;
		if (effect2.edges === null) {
			var location = `${filename}:${line}:${column}`;
			binding_property_non_reactive({ binding, location });
			warned = true;
		}
	});
};
/** @line 18 */
() => {
	var s = !1,
		a = Qe?.[re];
	G(() => {
		if (!s) {
			var [f, l] = Zi(r);
			if (!l) {
				var c = n(),
					u = !1,
					m = G(() => {
						u || f[c];
					});
				if (((u = !0), m.edges === null)) {
					var d = `${a}:${o}:${i}`;
					(Ha({ binding: e, location: d }), (s = !0));
				}
			}
		}
	});
};
/** @line 23 */
() => {
	if (warned) return;
	var [object, is_store_sub] = capture_store_binding(get_object);
	if (is_store_sub) return;
	var property = get_property();
	var ran = false;
	var effect2 = render_effect(() => {
		if (ran) return;
		object[property];
	});
	ran = true;
	if (effect2.edges === null) {
		var location = `${filename}:${line}:${column}`;
		binding_property_non_reactive({ binding, location });
		warned = true;
	}
};
/** @line 23 */
() => {
	if (!s) {
		var [f, l] = Zi(r);
		if (!l) {
			var c = n(),
				u = !1,
				m = G(() => {
					u || f[c];
				});
			if (((u = !0), m.edges === null)) {
				var d = `${a}:${o}:${i}`;
				(Ha({ binding: e, location: d }), (s = !0));
			}
		}
	}
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/client/warnings.js
 * @license MIT
 */
/** @line 28 */
(function await_reactivity_loss(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"await_reactivity_loss"}
%c${`Detected reactivity loss when reading \`${values.name}\`. This happens when state is read in an async function after an earlier \`await\``}
https://svelte.dev/e/${"await_reactivity_loss"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"await_reactivity_loss"}`);
	}
});
/** @line 92 */
(function derived_inert(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"derived_inert"}
%c${`Reading a derived belonging to a now-destroyed effect may result in stale values`}
https://svelte.dev/e/${"derived_inert"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"derived_inert"}`);
	}
});
/** @line 124 */
(function flush_sync_ignored(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"flush_sync_ignored"}
%c${`In Svelte 6, \`flushSync\` will be a no-op while updates are being processed. Its callback will still run, but pending updates will not be flushed by this call. Using the \`experimental.async\` flag opts into this behaviour today`}
https://svelte.dev/e/${"flush_sync_ignored"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"flush_sync_ignored"}`);
	}
});
/** @line 140 */
(function hydratable_missing_but_expected(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"hydratable_missing_but_expected"}
%c${`Expected to find a hydratable with key \`${values.key}\` during hydration, but did not`}
https://svelte.dev/e/${"hydratable_missing_but_expected"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"hydratable_missing_but_expected"}`);
	}
});
/** @line 188 */
(function hydration_mismatch(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"hydration_mismatch"}
%c${values?.location !== void 0 ? `Hydration failed because the initial UI does not match what was rendered on the server. The error occurred near ${values.location}` : `Hydration failed because the initial UI does not match what was rendered on the server`}
https://svelte.dev/e/${"hydration_mismatch"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"hydration_mismatch"}`);
	}
});
/** @line 204 */
(function invalid_raw_snippet_render(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"invalid_raw_snippet_render"}
%c${`The \`render\` function passed to \`createRawSnippet\` should return HTML for a single element`}
https://svelte.dev/e/${"invalid_raw_snippet_render"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"invalid_raw_snippet_render"}`);
	}
});
/** @line 236 */
(function lifecycle_double_unmount(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"lifecycle_double_unmount"}
%c${`Tried to unmount a component that was not mounted`}
https://svelte.dev/e/${"lifecycle_double_unmount"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"lifecycle_double_unmount"}`);
	}
});
/** @line 316 */
(function svelte_boundary_reset_noop(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"svelte_boundary_reset_noop"}
%c${`A \`<svelte:boundary>\` \`reset\` function only resets the boundary the first time it is called`}
https://svelte.dev/e/${"svelte_boundary_reset_noop"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"svelte_boundary_reset_noop"}`);
	}
});
/** @line 12 */
(function assignment_value_stale(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"assignment_value_stale"}
%c${`Assignment to \`${values.property}\` property (${values.location}) will evaluate to the right-hand side, not the value of \`${values.property}\` following the assignment. This may result in unexpected behaviour.`}
https://svelte.dev/e/${"assignment_value_stale"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"assignment_value_stale"}`);
	}
});
/** @line 12 */
(function La(e) {
	_
		? console.warn(
				`%c[svelte] assignment_value_stale
%c${`Assignment to \`${e.property}\` property (${e.location}) will evaluate to the right-hand side, not the value of \`${e.property}\` following the assignment. This may result in unexpected behaviour.`}
https://svelte.dev/e/assignment_value_stale`,
				Be,
				Ve,
			)
		: console.warn("https://svelte.dev/e/assignment_value_stale");
});
/** @line 44 */
(function await_waterfall(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"await_waterfall"}
%c${`An async derived, \`${values.name}\` (${values.location}) was not read immediately after it resolved. This often indicates an unnecessary waterfall, which can slow down your app`}
https://svelte.dev/e/${"await_waterfall"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"await_waterfall"}`);
	}
});
/** @line 44 */
(function Ya(e) {
	_
		? console.warn(
				`%c[svelte] await_waterfall
%c${`An async derived, \`${e.name}\` (${e.location}) was not read immediately after it resolved. This often indicates an unnecessary waterfall, which can slow down your app`}
https://svelte.dev/e/await_waterfall`,
				Be,
				Ve,
			)
		: console.warn("https://svelte.dev/e/await_waterfall");
});
/** @line 60 */
(function binding_property_non_reactive(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"binding_property_non_reactive"}
%c${values?.location !== void 0 ? `\`${values.binding}\` (${values.location}) is binding to a non-reactive property` : `\`${values.binding}\` is binding to a non-reactive property`}
https://svelte.dev/e/${"binding_property_non_reactive"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"binding_property_non_reactive"}`);
	}
});
/** @line 60 */
(function Ha(e) {
	_
		? console.warn(
				`%c[svelte] binding_property_non_reactive
%c${e?.location !== void 0 ? `\`${e.binding}\` (${e.location}) is binding to a non-reactive property` : `\`${e.binding}\` is binding to a non-reactive property`}
https://svelte.dev/e/binding_property_non_reactive`,
				Be,
				Ve,
			)
		: console.warn("https://svelte.dev/e/binding_property_non_reactive");
});
/** @line 76 */
(function console_log_state(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"console_log_state"}
%c${`Your \`console.${values.method}\` contained \`$state\` proxies. Consider using \`$inspect(...)\` or \`$state.snapshot(...)\` instead`}
https://svelte.dev/e/${"console_log_state"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"console_log_state"}`);
	}
});
/** @line 108 */
(function event_handler_invalid(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"event_handler_invalid"}
%c${`${values.handler} should be a function. Did you mean to ${values.suggestion}?`}
https://svelte.dev/e/${"event_handler_invalid"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"event_handler_invalid"}`);
	}
});
/** @line 108 */
(function Va(e) {
	_
		? console.warn(
				`%c[svelte] event_handler_invalid
%c${`${e.handler} should be a function. Did you mean to ${e.suggestion}?`}
https://svelte.dev/e/event_handler_invalid`,
				Be,
				Ve,
			)
		: console.warn("https://svelte.dev/e/event_handler_invalid");
});
/** @line 156 */
(function hydration_attribute_changed(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"hydration_attribute_changed"}
%c${`The \`${values.attribute}\` attribute on \`${values.html}\` changed its value between server and client renders. The client value, \`${values.value}\`, will be ignored in favour of the server value`}
https://svelte.dev/e/${"hydration_attribute_changed"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"hydration_attribute_changed"}`);
	}
});
/** @line 156 */
(function za(e) {
	_
		? console.warn(
				`%c[svelte] hydration_attribute_changed
%c${`The \`${e.attribute}\` attribute on \`${e.html}\` changed its value between server and client renders. The client value, \`${e.value}\`, will be ignored in favour of the server value`}
https://svelte.dev/e/hydration_attribute_changed`,
				Be,
				Ve,
			)
		: console.warn("https://svelte.dev/e/hydration_attribute_changed");
});
/** @line 172 */
(function hydration_html_changed(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"hydration_html_changed"}
%c${values?.location !== void 0 ? `The value of an \`{@html ...}\` block ${values.location} changed between server and client renders. The client value will be ignored in favour of the server value` : `The value of an \`{@html ...}\` block changed between server and client renders. The client value will be ignored in favour of the server value`}
https://svelte.dev/e/${"hydration_html_changed"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"hydration_html_changed"}`);
	}
});
/** @line 172 */
(function ja(e) {
	_
		? console.warn(
				`%c[svelte] hydration_html_changed
%c${e?.location !== void 0 ? `The value of an \`{@html ...}\` block ${e.location} changed between server and client renders. The client value will be ignored in favour of the server value` : "The value of an `{@html ...}` block changed between server and client renders. The client value will be ignored in favour of the server value"}
https://svelte.dev/e/hydration_html_changed`,
				Be,
				Ve,
			)
		: console.warn("https://svelte.dev/e/hydration_html_changed");
});
/** @line 252 */
(function ownership_invalid_binding(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"ownership_invalid_binding"}
%c${`${values.parent} passed property \`${values.prop}\` to ${values.child} with \`bind:\`, but its parent component ${values.owner} did not declare \`${values.prop}\` as a binding. Consider creating a binding between ${values.owner} and ${values.parent} (e.g. \`bind:${values.prop}={...}\` instead of \`${values.prop}={...}\`)`}
https://svelte.dev/e/${"ownership_invalid_binding"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"ownership_invalid_binding"}`);
	}
});
/** @line 252 */
(function Wa(e) {
	_
		? console.warn(
				`%c[svelte] ownership_invalid_binding
%c${`${e.parent} passed property \`${e.prop}\` to ${e.child} with \`bind:\`, but its parent component ${e.owner} did not declare \`${e.prop}\` as a binding. Consider creating a binding between ${e.owner} and ${e.parent} (e.g. \`bind:${e.prop}={...}\` instead of \`${e.prop}={...}\`)`}
https://svelte.dev/e/ownership_invalid_binding`,
				Be,
				Ve,
			)
		: console.warn("https://svelte.dev/e/ownership_invalid_binding");
});
/** @line 268 */
(function ownership_invalid_mutation(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"ownership_invalid_mutation"}
%c${`Mutating unbound props (\`${values.prop}\`, at ${values.location}) is strongly discouraged. Consider using \`bind:${values.prop}={...}\` in ${values.parent} (or using a callback) instead`}
https://svelte.dev/e/${"ownership_invalid_mutation"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"ownership_invalid_mutation"}`);
	}
});
/** @line 268 */
(function Ka(e) {
	_
		? console.warn(
				`%c[svelte] ownership_invalid_mutation
%c${`Mutating unbound props (\`${e.prop}\`, at ${e.location}) is strongly discouraged. Consider using \`bind:${e.prop}={...}\` in ${e.parent} (or using a callback) instead`}
https://svelte.dev/e/ownership_invalid_mutation`,
				Be,
				Ve,
			)
		: console.warn("https://svelte.dev/e/ownership_invalid_mutation");
});
/** @line 284 */
(function select_multiple_invalid_value(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"select_multiple_invalid_value"}
%c${`The \`value\` property of a \`<select multiple>\` element should be an array, but it received a non-array value. The selection will be kept as is.`}
https://svelte.dev/e/${"select_multiple_invalid_value"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"select_multiple_invalid_value"}`);
	}
});
/** @line 300 */
(function state_proxy_equality_mismatch(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"state_proxy_equality_mismatch"}
%c${`Reactive \`$state(...)\` proxies and the values they proxy have different identities. Because of this, comparisons with \`${values.operator}\` will produce unexpected results`}
https://svelte.dev/e/${"state_proxy_equality_mismatch"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"state_proxy_equality_mismatch"}`);
	}
});
/** @line 332 */
(function svelte_element_invalid_namespace(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"svelte_element_invalid_namespace"}
%c${`\`<svelte:element this={'${values.tag}'}>\` will be created without the SVG namespace. Add an \`xmlns="http://www.w3.org/2000/svg"\` attribute to this element or an ancestor \`<svelte:element>\``}
https://svelte.dev/e/${"svelte_element_invalid_namespace"}`,
			bold,
			normal,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"svelte_element_invalid_namespace"}`);
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/shared/attributes.js
 * @license MIT
 */
/** @line 24 */
(function attr(name, value, is_boolean = false) {
	if (name === "hidden" && value !== "until-found") {
		is_boolean = true;
	}
	if (value == null || (is_boolean && !value && value !== "")) return "";
	const normalized =
		(has_own_property.call(replacements, name) && replacements[name].get(value)) || value;
	const assignment = is_boolean ? `=""` : `="${escape_html(normalized, true)}"`;
	return ` ${name}${assignment}`;
});
/** @line 24 */
(function tc(e, t, r = !1) {
	if ((e === "hidden" && t !== "until-found" && (r = !0), t == null || (r && !t && t !== "")))
		return "";
	let n = (On.call(Qu, e) && Qu[e].get(t)) || t,
		o = r ? '=""' : `="${Ju(n, !0)}"`;
	return ` ${e}${o}`;
});
/** @line 42 */
(function iH(e) {
	return "object" == typeof e
		? (function (e) {
				var t = [],
					n = new Map();
				function r(e) {
					var r = t.length;
					if ((t.push(e), !iU.test(e))) {
						var l = n.get(e);
						l ? l.push(r) : n.set(e, [r]);
					}
				}
				function l() {
					for (t.pop(); "" === t[t.length - 1];) t.pop();
				}
				return (
					!(function e(i) {
						if (i) {
							if ("string" == typeof i || "number" == typeof i)
								for (var o of (t.length && r(" "),
								("" + i).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g) || []))
									r(o);
							else if (_(i)) for (var a = 0; a < i.length; a++) e(i[a]);
							else if ("object" == typeof i)
								for (var s in i) {
									var u = i[s];
									if (u && s) e(s);
									else if (!1 === u)
										for (var f of s.split(iU)) {
											var c = n.get(f);
											if (c)
												for (var d of (n.delete(f), c))
													d < t.length - 2 ? (t[d] = t[d + 1] = "") : (l(), l());
										}
								}
						}
					})(e),
					t.join("")
				);
			})(e)
		: (e ?? "");
});
/** @line 55 */
(function merge_classes(value) {
	var parts = [];
	var classes = /* @__PURE__ */ new Map();
	function append2(part) {
		var index2 = parts.length;
		parts.push(part);
		if (!whitespace.test(part)) {
			var occurrences = classes.get(part);
			if (occurrences) occurrences.push(index2);
			else classes.set(part, [index2]);
		}
	}
	function pop2() {
		parts.pop();
		while (parts[parts.length - 1] === "") parts.pop();
	}
	function visit(value2) {
		if (!value2) return;
		if (typeof value2 === "string" || typeof value2 === "number") {
			if (parts.length) append2(" ");
			for (var part of ("" + value2).match(
				/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g,
			) || []) {
				append2(part);
			}
		} else if (is_array(value2)) {
			for (var i = 0; i < value2.length; i++) {
				visit(value2[i]);
			}
		} else if (typeof value2 === "object") {
			for (var key2 in value2) {
				var enabled = value2[key2];
				if (enabled && key2) {
					visit(key2);
				} else if (enabled === false) {
					for (var name of key2.split(whitespace)) {
						var occurrences = classes.get(name);
						if (!occurrences) continue;
						classes.delete(name);
						for (var index2 of occurrences) {
							if (index2 < parts.length - 2) {
								parts[index2] = parts[index2 + 1] = "";
							} else {
								pop2();
								pop2();
							}
						}
					}
				}
			}
		}
	}
	visit(value);
	return parts.join("");
});
/** @line 55 */
(function Kd(e) {
	var t = [],
		r = new Map();
	function n(s) {
		var a = t.length;
		if ((t.push(s), !qi.test(s))) {
			var f = r.get(s);
			f ? f.push(a) : r.set(s, [a]);
		}
	}
	function o() {
		for (t.pop(); t[t.length - 1] === "";) t.pop();
	}
	function i(s) {
		if (s) {
			if (typeof s == "string" || typeof s == "number") {
				t.length && n(" ");
				for (var a of ("" + s).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g) ||
					[])
					n(a);
			} else if (He(s)) for (var f = 0; f < s.length; f++) i(s[f]);
			else if (typeof s == "object")
				for (var l in s) {
					var c = s[l];
					if (c && l) i(l);
					else if (c === !1)
						for (var u of l.split(qi)) {
							var m = r.get(u);
							if (m) {
								r.delete(u);
								for (var d of m) d < t.length - 2 ? (t[d] = t[d + 1] = "") : (o(), o());
							}
						}
				}
		}
	}
	return (i(e), t.join(""));
});
/** @line 55 */
(function e(i) {
	if (i) {
		if ("string" == typeof i || "number" == typeof i)
			for (var o of (t.length && r(" "),
			("" + i).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g) || []))
				r(o);
		else if (_(i)) for (var a = 0; a < i.length; a++) e(i[a]);
		else if ("object" == typeof i)
			for (var s in i) {
				var u = i[s];
				if (u && s) e(s);
				else if (!1 === u)
					for (var f of s.split(iU)) {
						var c = n.get(f);
						if (c)
							for (var d of (n.delete(f), c))
								d < t.length - 2 ? (t[d] = t[d + 1] = "") : (l(), l());
					}
			}
	}
});
/** @line 62 */
(function append2(part) {
	var index2 = parts.length;
	parts.push(part);
	if (!whitespace.test(part)) {
		var occurrences = classes.get(part);
		if (occurrences) occurrences.push(index2);
		else classes.set(part, [index2]);
	}
});
/** @line 62 */
(function n(s) {
	var a = t.length;
	if ((t.push(s), !qi.test(s))) {
		var f = r.get(s);
		f ? f.push(a) : r.set(s, [a]);
	}
});
/** @line 79 */
(function visit(value2) {
	if (!value2) return;
	if (typeof value2 === "string" || typeof value2 === "number") {
		if (parts.length) append2(" ");
		for (var part of ("" + value2).match(
			/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g,
		) || []) {
			append2(part);
		}
	} else if (is_array(value2)) {
		for (var i = 0; i < value2.length; i++) {
			visit(value2[i]);
		}
	} else if (typeof value2 === "object") {
		for (var key2 in value2) {
			var enabled = value2[key2];
			if (enabled && key2) {
				visit(key2);
			} else if (enabled === false) {
				for (var name of key2.split(whitespace)) {
					var occurrences = classes.get(name);
					if (!occurrences) continue;
					classes.delete(name);
					for (var index2 of occurrences) {
						if (index2 < parts.length - 2) {
							parts[index2] = parts[index2 + 1] = "";
						} else {
							pop2();
							pop2();
						}
					}
				}
			}
		}
	}
});
/** @line 79 */
(function i(s) {
	if (s) {
		if (typeof s == "string" || typeof s == "number") {
			t.length && n(" ");
			for (var a of ("" + s).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g) || [])
				n(a);
		} else if (He(s)) for (var f = 0; f < s.length; f++) i(s[f]);
		else if (typeof s == "object")
			for (var l in s) {
				var c = s[l];
				if (c && l) i(l);
				else if (c === !1)
					for (var u of l.split(qi)) {
						var m = r.get(u);
						if (m) {
							r.delete(u);
							for (var d of m) d < t.length - 2 ? (t[d] = t[d + 1] = "") : (o(), o());
						}
					}
			}
	}
});
/** @line 130 */
(function remove_class(classname, key2) {
	var a = 0;
	while ((a = classname.indexOf(key2, a)) >= 0) {
		var b = a + key2.length;
		if (
			(a === 0 || whitespace.test(classname[a - 1])) &&
			(b === classname.length || whitespace.test(classname[b]))
		) {
			if (b === classname.length) return classname.substring(0, a - 1);
			classname = classname.substring(0, a) + classname.substring(b + 1);
		} else {
			a = b;
		}
	}
	return classname;
});
/** @line 130 */
(function Xd(e, t) {
	for (var r = 0; (r = e.indexOf(t, r)) >= 0;) {
		var n = r + t.length;
		if ((r === 0 || qi.test(e[r - 1])) && (n === e.length || qi.test(e[n]))) {
			if (n === e.length) return e.substring(0, r - 1);
			e = e.substring(0, r) + e.substring(n + 1);
		} else r = n;
	}
	return e;
});
/** @line 157 */
(function to_class(value, hash2, directives) {
	var classname = value == null ? "" : "" + value;
	if (hash2) {
		classname = classname ? classname + " " + hash2 : hash2;
	}
	if (directives) {
		for (var key2 of Object.keys(directives)) {
			if (directives[key2]) {
				classname = classname ? classname + " " + key2 : key2;
			} else if (classname.length) {
				classname = remove_class(classname, key2);
			}
		}
	}
	return classname === "" ? null : classname;
});
/** @line 157 */
(function rc(e, t, r) {
	var n = e == null ? "" : "" + e;
	if ((t && (n = n ? n + " " + t : t), r))
		for (var o of Object.keys(r)) r[o] ? (n = n ? n + " " + o : o) : n.length && (n = Xd(n, o));
	return n === "" ? null : n;
});
/** @line 182 */
(function append_styles(styles, important = false) {
	var separator = important ? " !important;" : ";";
	var css = "";
	for (var key2 of Object.keys(styles)) {
		var value = styles[key2];
		if (value != null && value !== "") {
			css += " " + key2 + ": " + value + separator;
		}
	}
	return css;
});
/** @line 182 */
(function ec(e, t = !1) {
	var r = t ? " !important;" : ";",
		n = "";
	for (var o of Object.keys(e)) {
		var i = e[o];
		i != null && i !== "" && (n += " " + o + ": " + i + r);
	}
	return n;
});
/** @line 182 */
(function iK(e, t = !1) {
	var n = t ? " !important;" : ";",
		r = "";
	for (var l of Object.keys(e)) {
		var i = e[l];
		null != i && "" !== i && (r += " " + l + ": " + i + n);
	}
	return r;
});
/** @line 212 */
(function to_style(value, styles) {
	if (styles) {
		var new_style = "";
		var normal_styles;
		var important_styles;
		if (Array.isArray(styles)) {
			normal_styles = styles[0];
			important_styles = styles[1];
		} else {
			normal_styles = styles;
		}
		if (value) {
			value = String(value).trim();
			var in_str = false;
			var in_apo = 0;
			var reserved_names = [];
			if (normal_styles) {
				reserved_names.push(...Object.keys(normal_styles).map(to_css_name));
			}
			if (important_styles) {
				reserved_names.push(...Object.keys(important_styles).map(to_css_name));
			}
			var start_index = 0;
			var property = "";
			var name = null;
			const len = value.length;
			for (var i = 0; i <= len; i++) {
				var c = value[i];
				if (in_str) {
					if (in_str === c) {
						in_str = false;
					}
				} else if (c === "/" && value[i + 1] === "*") {
					var end = value.indexOf("*/", i + 2);
					if (end === -1) break;
					property += value.slice(start_index, i);
					i = end + 1;
					start_index = i + 1;
				} else if (c === '"' || c === "'") {
					in_str = c;
				} else if (c === "(") {
					in_apo++;
				} else if (c === ")") {
					in_apo--;
				} else if (in_apo === 0) {
					if (c === ":" && name === null) {
						name = to_css_name((property + value.slice(start_index, i)).trim());
					} else if (c === ";" || i === len) {
						if (name !== null && !reserved_names.includes(name)) {
							property += value.slice(start_index, i);
							new_style += " " + property.trim() + ";";
						}
						start_index = i + 1;
						property = "";
						name = null;
					}
				}
			}
		}
		if (normal_styles) {
			new_style += append_styles(normal_styles);
		}
		if (important_styles) {
			new_style += append_styles(important_styles, true);
		}
		new_style = new_style.trim();
		return new_style === "" ? null : new_style;
	}
	return value == null ? null : String(value);
});
/** @line 212 */
(function Vi(e, t) {
	if (t) {
		var r = "",
			n,
			o;
		if ((Array.isArray(t) ? ((n = t[0]), (o = t[1])) : (n = t), e)) {
			e = String(e).trim();
			var i = !1,
				s = 0,
				a = [];
			(n && a.push(...Object.keys(n).map(Js)), o && a.push(...Object.keys(o).map(Js)));
			var f = 0,
				l = "",
				c = null;
			let p = e.length;
			for (var u = 0; u <= p; u++) {
				var m = e[u];
				if (i) i === m && (i = !1);
				else if (m === "/" && e[u + 1] === "*") {
					var d = e.indexOf("*/", u + 2);
					if (d === -1) break;
					((l += e.slice(f, u)), (u = d + 1), (f = u + 1));
				} else
					m === '"' || m === "'"
						? (i = m)
						: m === "("
							? s++
							: m === ")"
								? s--
								: s === 0 &&
									(m === ":" && c === null
										? (c = Js((l + e.slice(f, u)).trim()))
										: (m === ";" || u === p) &&
											(c !== null &&
												!a.includes(c) &&
												((l += e.slice(f, u)), (r += " " + l.trim() + ";")),
											(f = u + 1),
											(l = ""),
											(c = null)));
			}
		}
		return (n && (r += ec(n)), o && (r += ec(o, !0)), (r = r.trim()), r === "" ? null : r);
	}
	return e == null ? null : String(e);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/shared/clone.js
 * @license MIT
 */
/** @line 21 */
(function snapshot(value, skip_warning = false, no_tojson = false) {
	if (dev_fallback_default && !skip_warning) {
		const paths = [];
		const copy = clone(value, /* @__PURE__ */ new Map(), "", paths, null, no_tojson);
		if (paths.length === 1 && paths[0] === "") {
			state_snapshot_uncloneable();
		} else if (paths.length > 0) {
			const slice = paths.length > 10 ? paths.slice(0, 7) : paths.slice(0, 10);
			const excess = paths.length - slice.length;
			let uncloned = slice.map((path2) => `- <value>${path2}`).join("\n");
			if (excess > 0)
				uncloned += `
- ...and ${excess} more`;
			state_snapshot_uncloneable({ properties: uncloned });
		}
		return copy;
	}
	return clone(value, /* @__PURE__ */ new Map(), "", empty, null, no_tojson);
});
/** @line 21 */
(function Kt(e, t = !1, r = !1) {
	if (_ && !t) {
		let n = [],
			o = Dn(e, new Map(), "", n, null, r);
		if (n.length === 1 && n[0] === "") fs();
		else if (n.length > 0) {
			let i = n.length > 10 ? n.slice(0, 7) : n.slice(0, 10),
				s = n.length - i.length,
				a = i.map((f) => `- <value>${f}`).join(`
`);
			(s > 0 &&
				(a += `
- ...and ${s} more`),
				fs({ properties: a }));
		}
		return o;
	}
	return Dn(e, new Map(), "", z_, null, r);
});
/** @line 21 */
(function ek(e, t = !1, n = !1) {
	if (p && !t) {
		let t = [],
			r = ex(e, new Map(), "", t, null, n);
		if (1 === t.length && "" === t[0]) eb();
		else if (t.length > 0) {
			let e = t.length > 10 ? t.slice(0, 7) : t.slice(0, 10),
				n = t.length - e.length,
				r = e.map((e) => `- <value>${e}`).join("\n");
			(n > 0 &&
				(r += `
- ...and ${n} more`),
				eb({ properties: r }));
		}
		return r;
	}
	return ex(e, new Map(), "", e$, null, n);
});
/** @line 57 */
(function clone(value, cloned, path2, paths, original = null, no_tojson = false) {
	if (typeof value === "object" && value !== null) {
		var unwrapped = cloned.get(value);
		if (unwrapped !== void 0) return unwrapped;
		if (value instanceof Map)
			return (
				/** @type {Snapshot<T>} */
				new Map(value)
			);
		if (value instanceof Set)
			return (
				/** @type {Snapshot<T>} */
				new Set(value)
			);
		if (is_array(value)) {
			var copy =
				/** @type {Snapshot<any>} */
				Array(value.length);
			cloned.set(value, copy);
			if (original !== null) {
				cloned.set(original, copy);
			}
			for (var i = 0; i < value.length; i += 1) {
				var element2 = value[i];
				if (i in value) {
					copy[i] = clone(
						element2,
						cloned,
						dev_fallback_default ? `${path2}[${i}]` : path2,
						paths,
						null,
						no_tojson,
					);
				}
			}
			return copy;
		}
		if (get_prototype_of(value) === object_prototype) {
			copy = {};
			cloned.set(value, copy);
			if (original !== null) {
				cloned.set(original, copy);
			}
			for (var key2 of Object.keys(value)) {
				define_property(copy, key2, {
					value: clone(
						// @ts-expect-error
						value[key2],
						cloned,
						dev_fallback_default ? `${path2}.${key2}` : path2,
						paths,
						null,
						no_tojson,
					),
					writable: true,
					enumerable: true,
					configurable: true,
				});
			}
			return copy;
		}
		if (value instanceof Date) {
			value.getTime();
			return (
				/** @type {Snapshot<T>} */
				structuredClone(value)
			);
		}
		if (typeof (/** @type {T & { toJSON?: any } } */ value.toJSON) === "function" && !no_tojson) {
			return clone(
				/** @type {T & { toJSON(): any } } */
				value.toJSON(),
				cloned,
				dev_fallback_default ? `${path2}.toJSON()` : path2,
				paths,
				// Associate the instance with the toJSON clone
				value,
			);
		}
	}
	if (value instanceof EventTarget) {
		return (
			/** @type {Snapshot<T>} */
			value
		);
	}
	try {
		return (
			/** @type {Snapshot<T>} */
			structuredClone(value)
		);
	} catch (e) {
		if (dev_fallback_default) {
			paths.push(path2);
		}
		return (
			/** @type {Snapshot<T>} */
			value
		);
	}
});
/** @line 57 */
(function Dn(e, t, r, n, o = null, i = !1) {
	if (typeof e == "object" && e !== null) {
		var s = t.get(e);
		if (s !== void 0) return s;
		if (e instanceof Map) return new Map(e);
		if (e instanceof Set) return new Set(e);
		if (He(e)) {
			var a = Array(e.length);
			(t.set(e, a), o !== null && t.set(o, a));
			for (var f = 0; f < e.length; f += 1) {
				var l = e[f];
				f in e && (a[f] = Dn(l, t, _ ? `${r}[${f}]` : r, n, null, i));
			}
			return a;
		}
		if (Yt(e) === Eo) {
			((a = {}), t.set(e, a), o !== null && t.set(o, a));
			for (var c of Object.keys(e))
				ne(a, c, {
					value: Dn(e[c], t, _ ? `${r}.${c}` : r, n, null, i),
					writable: !0,
					enumerable: !0,
					configurable: !0,
				});
			return a;
		}
		if (e instanceof Date) return (e.getTime(), structuredClone(e));
		if (typeof e.toJSON == "function" && !i)
			return Dn(e.toJSON(), t, _ ? `${r}.toJSON()` : r, n, e);
	}
	if (e instanceof EventTarget) return e;
	try {
		return structuredClone(e);
	} catch {
		return (_ && n.push(r), e);
	}
});
/** @line 57 */
(function ex(e, t, n, r, l = null, i = !1) {
	if ("object" == typeof e && null !== e) {
		var o = t.get(e);
		if (void 0 !== o) return o;
		if (e instanceof Map) return new Map(e);
		if (e instanceof Set) return new Set(e);
		if (_(e)) {
			var a = Array(e.length);
			(t.set(e, a), null !== l && t.set(l, a));
			for (var s = 0; s < e.length; s += 1) {
				var u = e[s];
				s in e && (a[s] = ex(u, t, p ? `${n}[${s}]` : n, r, null, i));
			}
			return a;
		}
		if (E(e) === x) {
			for (var f of ((a = {}), t.set(e, a), null !== l && t.set(l, a), Object.keys(e)))
				b(a, f, {
					value: ex(e[f], t, p ? `${n}.${f}` : n, r, null, i),
					writable: !0,
					enumerable: !0,
					configurable: !0,
				});
			return a;
		}
		if (e instanceof Date) return (e.getTime(), structuredClone(e));
		if ("function" == typeof e.toJSON && !i)
			return ex(e.toJSON(), t, p ? `${n}.toJSON()` : n, r, e);
	}
	if (e instanceof EventTarget) return e;
	try {
		return structuredClone(e);
	} catch (t) {
		return (p && r.push(n), e);
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/shared/context.js
 * @license MIT
 */
/** @line 10 */
(function create_context(get_context, set_context, has_context) {
	const key2 = {};
	return [
		() => {
			if (!has_context(key2)) {
				missing_context();
			}
			return get_context(key2);
		},
		(context) => set_context(key2, context),
		() => has_context(key2),
	];
});
/** @line 10 */
(function gi(e, t, r) {
	let n = {};
	return [() => (r(n) || Ko(), e(n)), (o) => t(n, o), () => r(n)];
});
/** @line 34 */
(function get_parent_context(context) {
	let parent = context.p;
	while (parent !== null && parent.c === null) {
		parent = parent.p;
	}
	return parent?.c ?? null;
});
/** @line 34 */
(function Ds(e) {
	let t = e.p;
	for (; t !== null && t.c === null;) t = t.p;
	return t?.c ?? null;
});
/** @line 47 */
(function get_or_init_context_map(context, name) {
	if (context === null) {
		lifecycle_outside_component({ name });
	}
	return (context.c ??= new Map(get_parent_context(context) || void 0));
});
/** @line 47 */
(function W(e, t) {
	return (
		null === e && O({ name: t }),
		(e.c ??= new Map(
			(function (e) {
				let t = e.p;
				for (; null !== t && null === t.c;) t = t.p;
				return t?.c ?? null;
			})(e) || void 0,
		))
	);
});
/** @line 62 */
(function for_await(iterable, restore, unsave2) {
	var async_iterator =
		/** @type {AsyncIterable<any>} */
		iterable[Symbol.asyncIterator];
	var iterator =
		async_iterator == null
			? /** @type {Iterable<any>} */
				iterable[Symbol.iterator]()
			: Reflect.apply(async_iterator, iterable, []);
	var next2 = iterator.next;
	function step(method) {
		restore();
		try {
			var result = Reflect.apply(method, iterator, []);
			if (async_iterator != null) return Promise.resolve(result);
			if (Object(result) !== result) throw new TypeError("Iterator result is not an object");
			return { done: result.done, value: Promise.resolve(result.value) };
		} finally {
			unsave2();
		}
	}
	return {
		[async_iterator == null ? Symbol.iterator : Symbol.asyncIterator]() {
			return this;
		},
		next() {
			return step(next2);
		},
		// Only look up `return` when closing the iterator, not on normal completion.
		get return() {
			restore();
			try {
				const close = iterator.return;
				return close == null ? void 0 : () => step(close);
			} finally {
				unsave2();
			}
		},
	};
});
/** @line 62 */
(function If(e, t, r) {
	var n = e[Symbol.asyncIterator],
		o = n == null ? e[Symbol.iterator]() : Reflect.apply(n, e, []),
		i = o.next;
	function s(a) {
		t();
		try {
			var f = Reflect.apply(a, o, []);
			if (n != null) return Promise.resolve(f);
			if (Object(f) !== f) throw new TypeError("Iterator result is not an object");
			return { done: f.done, value: Promise.resolve(f.value) };
		} finally {
			r();
		}
	}
	return {
		[n == null ? Symbol.iterator : Symbol.asyncIterator]() {
			return this;
		},
		next() {
			return s(i);
		},
		get return() {
			t();
			try {
				let a = o.return;
				return a == null ? void 0 : () => s(a);
			} finally {
				r();
			}
		},
	};
});
/** @line 62 */
(function ej(e, t, n) {
	var r = e[Symbol.asyncIterator],
		l = null == r ? e[Symbol.iterator]() : Reflect.apply(r, e, []),
		i = l.next;
	function o(e) {
		t();
		try {
			var i = Reflect.apply(e, l, []);
			if (null != r) return Promise.resolve(i);
			if (Object(i) !== i) throw TypeError("Iterator result is not an object");
			return { done: i.done, value: Promise.resolve(i.value) };
		} finally {
			n();
		}
	}
	return {
		[null == r ? Symbol.iterator : Symbol.asyncIterator]() {
			return this;
		},
		next: () => o(i),
		get return() {
			t();
			try {
				let e = l.return;
				return null == e ? void 0 : () => o(e);
			} finally {
				n();
			}
		},
	};
});
/** @line 71 */
(function step(method) {
	restore();
	try {
		var result = Reflect.apply(method, iterator, []);
		if (async_iterator != null) return Promise.resolve(result);
		if (Object(result) !== result) throw new TypeError("Iterator result is not an object");
		return { done: result.done, value: Promise.resolve(result.value) };
	} finally {
		unsave2();
	}
});
/** @line 71 */
(function o(e) {
	t();
	try {
		var i = Reflect.apply(e, l, []);
		if (null != r) return Promise.resolve(i);
		if (Object(i) !== i) throw TypeError("Iterator result is not an object");
		return { done: i.done, value: Promise.resolve(i.value) };
	} finally {
		n();
	}
});
/** @line 93 */
({
	method() {
		restore();
		try {
			const close = iterator.return;
			return close == null ? void 0 : () => step(close);
		} finally {
			unsave2();
		}
	},
});
/** @line 93 */
({
	method() {
		t();
		try {
			let e = l.return;
			return null == e ? void 0 : () => o(e);
		} finally {
			n();
		}
	},
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/shared/dev.js
 * @license MIT
 */
/** @line 9 */
(function get_error(label) {
	const error = new Error();
	const stack2 = get_stack();
	if (stack2.length === 0) {
		return null;
	}
	stack2.unshift("\n");
	define_property(error, "stack", {
		value: stack2.join("\n"),
	});
	define_property(error, "name", {
		value: label,
	});
	return (
		/** @type {Error & { stack: string }} */
		error
	);
});
/** @line 9 */
(function ze(e) {
	let t = new Error(),
		r = Ms();
	return r.length === 0
		? null
		: (r.unshift(`
`),
			V(t, "stack", {
				value: r.join(`
`),
			}),
			V(t, "name", { value: e }),
			t);
});
/** @line 33 */
(function get_stack() {
	const limit = Error.stackTraceLimit;
	Error.stackTraceLimit = Infinity;
	const stack2 = new Error().stack;
	Error.stackTraceLimit = limit;
	if (!stack2) return [];
	const lines = stack2.split("\n");
	const new_lines = [];
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		const posixified = line.replaceAll("\\", "/");
		if (line.trim() === "Error") {
			continue;
		}
		if (line.includes("validate_each_keys")) {
			return [];
		}
		if (posixified.includes("svelte/src/internal") || posixified.includes("node_modules/.vite")) {
			continue;
		}
		new_lines.push(line);
	}
	return new_lines;
});
/** @line 33 */
(function Ms() {
	let e = Error.stackTraceLimit;
	Error.stackTraceLimit = 1 / 0;
	let t = new Error().stack;
	if (((Error.stackTraceLimit = e), !t)) return [];
	let r = t.split(`
`),
		n = [];
	for (let o = 0; o < r.length; o++) {
		let i = r[o],
			s = i.replaceAll("\\", "/");
		if (i.trim() !== "Error") {
			if (i.includes("validate_each_keys")) return [];
			s.includes("svelte/src/internal") || s.includes("node_modules/.vite") || n.push(i);
		}
	}
	return n;
});
/** @line 9 */
(function eO(e) {
	let t = Error(),
		n = (function () {
			let e = Error.stackTraceLimit;
			Error.stackTraceLimit = 1 / 0;
			let t = Error().stack;
			if (((Error.stackTraceLimit = e), !t)) return [];
			let n = t.split("\n"),
				r = [];
			for (let e = 0; e < n.length; e++) {
				let t = n[e],
					l = t.replaceAll("\\", "/");
				if ("Error" !== t.trim()) {
					if (t.includes("validate_each_keys")) return [];
					l.includes("svelte/src/internal") || l.includes("node_modules/.vite") || r.push(t);
				}
			}
			return r;
		})();
	return 0 === n.length
		? null
		: (n.unshift("\n"), b(t, "stack", { value: n.join("\n") }), b(t, "name", { value: e }), t);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/shared/errors.js
 * @license MIT
 */
/** @line 29 */
(function experimental_async_required(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"experimental_async_required"}
${`Cannot use \`${values.name}(...)\` unless the \`experimental.async\` compiler option is \`true\``}
https://svelte.dev/e/${"experimental_async_required"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"experimental_async_required"}`);
	}
});
/** @line 29 */
(function Hr(e) {
	if (f) {
		let t = new Error(`experimental_async_required
${`Cannot use \`${e.name}(...)\` unless the \`experimental.async\` compiler option is \`true\``}
https://svelte.dev/e/experimental_async_required`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/experimental_async_required");
});
/** @line 104 */
(function invariant_violation(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"invariant_violation"}
${`An invariant violation occurred, meaning Svelte's internal assumptions were flawed. This is a bug in Svelte, not your app \u2014 please open an issue at https://github.com/sveltejs/svelte, citing the following message: "${values.message}"`}
https://svelte.dev/e/${"invariant_violation"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"invariant_violation"}`);
	}
});
/** @line 104 */
(function Wo(e) {
	if (f) {
		let t = new Error(`invariant_violation
${`An invariant violation occurred, meaning Svelte's internal assumptions were flawed. This is a bug in Svelte, not your app \u2014 please open an issue at https://github.com/sveltejs/svelte, citing the following message: "${e.message}"`}
https://svelte.dev/e/invariant_violation`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/invariant_violation");
});
/** @line 119 */
(function lifecycle_outside_component(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"lifecycle_outside_component"}
${`\`${values.name}(...)\` can only be used during component initialisation`}
https://svelte.dev/e/${"lifecycle_outside_component"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"lifecycle_outside_component"}`);
	}
});
/** @line 119 */
(function it(e) {
	if (f) {
		let t = new Error(`lifecycle_outside_component
${`\`${e.name}(...)\` can only be used during component initialisation`}
https://svelte.dev/e/lifecycle_outside_component`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/lifecycle_outside_component");
});
/** @line 134 */
(function missing_context(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"missing_context"}
${`Context was not set in the current component or any of its ancestors`}
https://svelte.dev/e/${"missing_context"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"missing_context"}`);
	}
});
/** @line 149 */
(function set_context_after_init(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"set_context_after_init"}
${`\`setContext\` must be called when a component first initializes, not in a subsequent effect or after an \`await\` expression`}
https://svelte.dev/e/${"set_context_after_init"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"set_context_after_init"}`);
	}
});
/** @line 44 */
(function invalid_default_snippet(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"invalid_default_snippet"}
${`Cannot use \`{@render children(...)}\` if the parent component uses \`let:\` directives. Consider using a named snippet instead`}
https://svelte.dev/e/${"invalid_default_snippet"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"invalid_default_snippet"}`);
	}
});
/** @line 59 */
(function invalid_snippet(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"invalid_snippet"}
${`Could not \`{@render}\` a non-snippet value`}
https://svelte.dev/e/${"invalid_snippet"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"invalid_snippet"}`);
	}
});
/** @line 74 */
(function invalid_snippet_arguments(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"invalid_snippet_arguments"}
${`A snippet function was passed invalid arguments. Snippets should only be instantiated via \`{@render ...}\``}
https://svelte.dev/e/${"invalid_snippet_arguments"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"invalid_snippet_arguments"}`);
	}
});
/** @line 89 */
(function invalid_snippet_nullish(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"invalid_snippet_nullish"}
${`Could not \`{@render}\` snippet due to the expression being \`null\` or \`undefined\`. Consider using optional chaining \`{@render snippet?.()}\``}
https://svelte.dev/e/${"invalid_snippet_nullish"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"invalid_snippet_nullish"}`);
	}
});
/** @line 164 */
(function snippet_without_render_tag(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"snippet_without_render_tag"}
${`Attempted to render a snippet without a \`{@render}\` block. This would cause the snippet code to be stringified instead of its content being rendered to the DOM. To fix this, change \`{snippet}\` to \`{@render snippet()}\`.`}
https://svelte.dev/e/${"snippet_without_render_tag"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"snippet_without_render_tag"}`);
	}
});
/** @line 179 */
(function store_invalid_shape(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"store_invalid_shape"}
${`\`${values.name}\` is not a store with a \`subscribe\` method`}
https://svelte.dev/e/${"store_invalid_shape"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"store_invalid_shape"}`);
	}
});
/** @line 179 */
(function of(e) {
	if (_) {
		let t = new Error(`store_invalid_shape
${`\`${e.name}\` is not a store with a \`subscribe\` method`}
https://svelte.dev/e/store_invalid_shape`);
		throw ((t.name = "Svelte error"), t);
	} else throw new Error("https://svelte.dev/e/store_invalid_shape");
});
/** @line 194 */
(function svelte_element_invalid_this_value(values) {
	if (dev_fallback_default) {
		const error = new Error(`${"svelte_element_invalid_this_value"}
${`The \`this\` prop on \`<svelte:element>\` must be a string, if defined`}
https://svelte.dev/e/${"svelte_element_invalid_this_value"}`);
		error.name = "Svelte error";
		throw error;
	} else {
		throw new Error(`https://svelte.dev/e/${"svelte_element_invalid_this_value"}`);
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/shared/utils.js
 * @license MIT
 */
/** @line 67 */
(function Nn() {
	var e,
		t,
		r = new Promise((n, o) => {
			((e = n), (t = o));
		});
	return { promise: r, resolve: e, reject: t };
});
/** @line 108 */
(function to_array(value, n) {
	if (Array.isArray(value)) {
		return value;
	}
	if (n === void 0) {
		return Array.from(value);
	}
	if (!(Symbol.iterator in Object(value))) {
		const length = Math.min(
			n,
			/** @type {ArrayLike<T>} */
			value.length,
		);
		return Array.from(
			{ length },
			(_, i) =>
				/** @type {ArrayLike<T>} */
				value[i],
		);
	}
	const array = [];
	/** @type {Iterable<T>} */
	for (const element2 of value) {
		array.push(element2);
		if (array.length === n) break;
	}
	return array;
});
/** @line 108 */
(function Ma(e, t) {
	if (Array.isArray(e)) return e;
	if (t === void 0) return Array.from(e);
	if (!(Symbol.iterator in Object(e))) {
		let n = Math.min(t, e.length);
		return Array.from({ length: n }, (o, i) => e[i]);
	}
	let r = [];
	for (let n of e) if ((r.push(n), r.length === t)) break;
	return r;
});
/** @line 108 */
(function N(e, t) {
	if (Array.isArray(e)) return e;
	if (void 0 === t) return Array.from(e);
	if (!(Symbol.iterator in Object(e)))
		return Array.from({ length: Math.min(t, e.length) }, (t, n) => e[n]);
	let n = [];
	for (let r of e) if ((n.push(r), n.length === t)) break;
	return n;
});
/** @line 145 */
(function exclude_from_object(obj, keys) {
	var result = {};
	for (var key2 in obj) {
		if (!keys.includes(key2) && has_own_property.call(obj, key2)) {
			result[key2] = obj[key2];
		}
	}
	for (var symbol of Object.getOwnPropertySymbols(obj)) {
		if (Object.propertyIsEnumerable.call(obj, symbol) && !keys.includes(symbol)) {
			result[symbol] = obj[symbol];
		}
	}
	return result;
});
/** @line 145 */
(function Da(e, t) {
	var r = {};
	for (var n in e) !t.includes(n) && On.call(e, n) && (r[n] = e[n]);
	for (var o of Object.getOwnPropertySymbols(e))
		Object.propertyIsEnumerable.call(e, o) && !t.includes(o) && (r[o] = e[o]);
	return r;
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/shared/validate.js
 * @license MIT
 */
/** @line 43 */
(function validate_snippet(snippet2, optional = false) {
	if (snippet2 == null) {
		if (!optional) {
			invalid_snippet_nullish();
		}
	} else if (
		typeof snippet2 !== "function" ||
		snippet2 === Function.prototype.call ||
		snippet2 === Function.prototype.apply ||
		snippet2 === Function.prototype.bind
	) {
		invalid_snippet();
	}
	return snippet2;
});
/** @line 43 */
(function $u(e, t = !1) {
	return (
		e == null
			? t || tf()
			: (typeof e != "function" ||
					e === Function.prototype.call ||
					e === Function.prototype.apply ||
					e === Function.prototype.bind) &&
				ef(),
		e
	);
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/internal/shared/warnings.js
 * @license MIT
 */
/** @line 12 */
(function dynamic_void_element_content(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"dynamic_void_element_content"}
%c${`\`<svelte:element this="${values.tag}">\` is a void element \u2014 it cannot have content`}
https://svelte.dev/e/${"dynamic_void_element_content"}`,
			bold2,
			normal2,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"dynamic_void_element_content"}`);
	}
});
/** @line 28 */
(function state_snapshot_uncloneable(values) {
	if (dev_fallback_default) {
		console.warn(
			`%c[svelte] ${"state_snapshot_uncloneable"}
%c${
				values?.properties !== void 0
					? `The following properties cannot be cloned with \`$state.snapshot\` \u2014 the return value contains the originals:

${values.properties}`
					: `Value cannot be cloned with \`$state.snapshot\` \u2014 the original value was returned`
			}
https://svelte.dev/e/${"state_snapshot_uncloneable"}`,
			bold2,
			normal2,
		);
	} else {
		console.warn(`https://svelte.dev/e/${"state_snapshot_uncloneable"}`);
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/legacy/legacy-client.js
 * @license MIT
 */
/** @line 80 */
(class {
	#instance;
	#events;
	static {
		({
			method(options) {
				var sources = /* @__PURE__ */ new Map();
				var add_source = (key2, value) => {
					var s = mutable_source(value, false, false);
					sources.set(key2, s);
					return s;
				};
				const props = new Proxy(
					{ ...(options.props || {}), $$events: {} },
					{
						get(target, prop2) {
							return get(sources.get(prop2) ?? add_source(prop2, Reflect.get(target, prop2)));
						},
						has(target, prop2) {
							if (prop2 === LEGACY_PROPS) return true;
							get(sources.get(prop2) ?? add_source(prop2, Reflect.get(target, prop2)));
							return Reflect.has(target, prop2);
						},
						set(target, prop2, value) {
							set(sources.get(prop2) ?? add_source(prop2, value), value);
							return Reflect.set(target, prop2, value);
						},
					},
				);
				const render_options = {
					target: options.target,
					anchor: options.anchor,
					props,
					context: options.context,
					intro: options.intro ?? false,
					recover: options.recover,
					transformError: options.transformError,
				};
				this.#instance = options.hydrate
					? hydrate(options.component, render_options)
					: mount(options.component, render_options);
				if (!async_mode_flag && (!options?.props?.$$host || options.sync === false)) {
					flushSync();
				}
				this.#events = props.$$events;
				for (const key2 of Object.keys(this.#instance)) {
					if (key2 === "$set" || key2 === "$destroy" || key2 === "$on") continue;
					define_property(this, key2, {
						get() {
							return this.#instance[key2];
						},
						/** @param {any} value */
						set(value) {
							this.#instance[key2] = value;
						},
						enumerable: true,
					});
				}
				this.#instance.$set =
					/** @param {Record<string, any>} next */
					(next2) => {
						Object.assign(props, next2);
					};
				this.#instance.$destroy = () => {
					unmount(this.#instance);
				};
			},
		});
	}
});
/** @line 80 */
(class {
	#s;
	#o;
	static {
		({
			method(t) {
				var r = new Map(),
					n = (s, a) => {
						var u = Jt(a, !1, !1);
						return (r.set(s, u), u);
					};
				let o = new Proxy(
						{ ...(t.props || {}), $$events: {} },
						{
							get(s, a) {
								return Y(r.get(a) ?? n(a, Reflect.get(s, a)));
							},
							has(s, a) {
								return a === Dr ? !0 : (Y(r.get(a) ?? n(a, Reflect.get(s, a))), Reflect.has(s, a));
							},
							set(s, a, u) {
								return (Mt(r.get(a) ?? n(a, u), u), Reflect.set(s, a, u));
							},
						},
					),
					i = {
						target: t.target,
						anchor: t.anchor,
						props: o,
						context: t.context,
						intro: t.intro ?? !1,
						recover: t.recover,
						transformError: t.transformError,
					};
				((this.#s = t.hydrate ? bn(t.component, i) : Nr(t.component, i)),
					!d && (!t?.props?.$$host || t.sync === !1) && Ze(),
					(this.#o = o.$$events));
				for (let s of Object.keys(this.#s))
					s === "$set" ||
						s === "$destroy" ||
						s === "$on" ||
						V(this, s, {
							get() {
								return this.#s[s];
							},
							set(a) {
								this.#s[s] = a;
							},
							enumerable: !0,
						});
				((this.#s.$set = (s) => {
					Object.assign(o, s);
				}),
					(this.#s.$destroy = () => {
						En(this.#s);
					}));
			},
		});
	}
});
/** @line 102 */
({
	method(target, prop2) {
		if (prop2 === LEGACY_PROPS) return true;
		get(sources.get(prop2) ?? add_source(prop2, Reflect.get(target, prop2)));
		return Reflect.has(target, prop2);
	},
});
/** @line 102 */
({
	method(s, a) {
		return a === Dr ? !0 : (Y(r.get(a) ?? n(a, Reflect.get(s, a))), Reflect.has(s, a));
	},
});
/** @line 171 */
(class {
	#events;
	static {
		({
			method(event2, callback) {
				this.#events[event2] = this.#events[event2] || [];
				const cb = (...args) => callback.call(this, ...args);
				this.#events[event2].push(cb);
				return () => {
					this.#events[event2] = this.#events[event2].filter(
						/** @param {any} fn */
						(fn) => fn !== cb,
					);
				};
			},
		});
	}
});
/** @line 171 */
(class {
	#o;
	static {
		({
			method(t, r) {
				this.#o[t] = this.#o[t] || [];
				let n = (...o) => r.call(this, ...o);
				return (
					this.#o[t].push(n),
					() => {
						this.#o[t] = this.#o[t].filter((o) => o !== n);
					}
				);
			},
		});
	}
});
/** @line 80 */
(class {
	#r;
	#t;
	static {
		({
			method(t) {
				var r = new Map(),
					n = (s, a) => {
						var f = Dt(a, !1, !1);
						return (r.set(s, f), f);
					};
				let o = new Proxy(
						{ ...(t.props || {}), $$events: {} },
						{
							get(s, a) {
								return R(r.get(a) ?? n(a, Reflect.get(s, a)));
							},
							has(s, a) {
								return a === Dr ? !0 : (R(r.get(a) ?? n(a, Reflect.get(s, a))), Reflect.has(s, a));
							},
							set(s, a, f) {
								return (dt(r.get(a) ?? n(a, f), f), Reflect.set(s, a, f));
							},
						},
					),
					i = {
						target: t.target,
						anchor: t.anchor,
						props: o,
						context: t.context,
						intro: t.intro ?? !1,
						recover: t.recover,
						transformError: t.transformError,
					};
				((this.#r = t.hydrate ? Gs(t.component, i) : Fi(t.component, i)),
					!$ && (!t?.props?.$$host || t.sync === !1) && qt(),
					(this.#t = o.$$events));
				for (let s of Object.keys(this.#r))
					s === "$set" ||
						s === "$destroy" ||
						s === "$on" ||
						ne(this, s, {
							get() {
								return this.#r[s];
							},
							set(a) {
								this.#r[s] = a;
							},
							enumerable: !0,
						});
				((this.#r.$set = (s) => {
					Object.assign(o, s);
				}),
					(this.#r.$destroy = () => {
						Ws(this.#r);
					}));
			},
		});
	}
});
/** @line 102 */
(e, t) => t === V || (lh(n.get(t) ?? r(t, Reflect.get(e, t))), Reflect.has(e, t));
/** @line 171 */
(class {
	#t;
	static {
		({
			method(t, r) {
				this.#t[t] = this.#t[t] || [];
				let n = (...o) => r.call(this, ...o);
				return (
					this.#t[t].push(n),
					() => {
						this.#t[t] = this.#t[t].filter((o) => o !== n);
					}
				);
			},
		});
	}
});
/** @line 171 */
(class {
	#ec;
	static {
		({
			method(e, t) {
				this.#ec[e] = this.#ec[e] || [];
				let n = (...e) => t.call(this, ...e);
				return (
					this.#ec[e].push(n),
					() => {
						this.#ec[e] = this.#ec[e].filter((e) => e !== n);
					}
				);
			},
		});
	}
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/reactivity/create-subscriber.js
 * @license MIT
 */
/** @line 54 */
(function createSubscriber(start) {
	let subscribers = 0;
	let version = source(0);
	let stop;
	if (dev_fallback_default) {
		tag(version, "createSubscriber version");
	}
	return () => {
		if (effect_tracking()) {
			get(version);
			render_effect(() => {
				if (subscribers === 0) {
					stop = untrack(() => start(() => increment(version)));
				}
				subscribers += 1;
				return () => {
					queue_micro_task(() => {
						subscribers -= 1;
						if (subscribers === 0) {
							stop?.();
							stop = void 0;
							increment(version);
						}
					});
				};
			});
		}
	};
});
/** @line 54 */
(function mu(e) {
	let t = 0,
		r = ye(0),
		n;
	return (
		_ && rt(r, "createSubscriber version"),
		() => {
			Tr() &&
				(R(r),
				G(
					() => (
						t === 0 && (n = L(() => e(() => dn(r)))),
						(t += 1),
						() => {
							oe(() => {
								((t -= 1), t === 0 && (n?.(), (n = void 0), dn(r)));
							});
						}
					),
				));
		}
	);
});
/** @line 64 */
() => {
	if (effect_tracking()) {
		get(version);
		render_effect(() => {
			if (subscribers === 0) {
				stop = untrack(() => start(() => increment(version)));
			}
			subscribers += 1;
			return () => {
				queue_micro_task(() => {
					subscribers -= 1;
					if (subscribers === 0) {
						stop?.();
						stop = void 0;
						increment(version);
					}
				});
			};
		});
	}
};
/** @line 64 */
() => {
	Tr() &&
		(R(r),
		G(
			() => (
				t === 0 && (n = L(() => e(() => dn(r)))),
				(t += 1),
				() => {
					oe(() => {
						((t -= 1), t === 0 && (n?.(), (n = void 0), dn(r)));
					});
				}
			),
		));
};
/** @line 64 */
() => {
	n3() &&
		(lh(r),
		ra(
			() => (
				0 === n && (t = lm(() => e())),
				(n += 1),
				() => {
					eT(() => {
						0 == (n -= 1) && (t?.(), (t = void 0), ni(r));
					});
				}
			),
		));
};
/** @line 68 */
() => {
	if (subscribers === 0) {
		stop = untrack(() => start(() => increment(version)));
	}
	subscribers += 1;
	return () => {
		queue_micro_task(() => {
			subscribers -= 1;
			if (subscribers === 0) {
				stop?.();
				stop = void 0;
				increment(version);
			}
		});
	};
};
/** @line 68 */
() => (
	t === 0 && (n = L(() => e(() => dn(r)))),
	(t += 1),
	() => {
		oe(() => {
			((t -= 1), t === 0 && (n?.(), (n = void 0), dn(r)));
		});
	}
);
/** @line 68 */
() => (
	0 === n && (t = lm(() => e())),
	(n += 1),
	() => {
		eT(() => {
			0 == (n -= 1) && (t?.(), (t = void 0), ni(r));
		});
	}
);
/** @line 75 */
() => {
	queue_micro_task(() => {
		subscribers -= 1;
		if (subscribers === 0) {
			stop?.();
			stop = void 0;
			increment(version);
		}
	});
};
/** @line 75 */
() => {
	oe(() => {
		((t -= 1), t === 0 && (n?.(), (n = void 0), dn(r)));
	});
};
/** @line 75 */
() => {
	eT(() => {
		0 == (n -= 1) && (t?.(), (t = void 0), ni(r));
	});
};
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/store/utils.js
 * @license MIT
 */
/** @line 12 */
(function subscribe_to_store(store, run3, invalidate) {
	if (store == null) {
		run3(void 0);
		if (invalidate) invalidate(void 0);
		return noop;
	}
	const unsub = untrack(() =>
		store.subscribe(
			run3,
			// @ts-expect-error
			invalidate,
		),
	);
	return unsub.unsubscribe ? () => unsub.unsubscribe() : unsub;
});
/** @line 12 */
(function Ki(e, t, r) {
	if (e == null) return (t(void 0), r && r(void 0), qe);
	let n = L(() => e.subscribe(t, r));
	return n.unsubscribe ? () => n.unsubscribe() : n;
});
/** @line 12 */
(function aR(e, t, n) {
	if (null == e) return (t(void 0), n && n(void 0), A);
	let r = lm(() => e.subscribe(t, n));
	return r.unsubscribe ? () => r.unsubscribe() : r;
});
/**
 * @package svelte
 * @version 5.62.0
 * @source https://unpkg.com/svelte@5.62.0/src/utils.js
 * @license MIT
 */
/** @line 7 */
(function hash(str) {
	str = str.replace(regex_return_characters, "");
	let hash2 = 5381;
	let i = str.length;
	while (i--) hash2 = ((hash2 << 5) - hash2) ^ str.charCodeAt(i);
	return (hash2 >>> 0).toString(36);
});
