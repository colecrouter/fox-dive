// Extracted from bundled and minified builds, then reformatted for review.
// See REFERENCES-LICENSE.txt for upstream copyright and license notices.
/**
 * @package d3-selection
 * @version 3.0.1
 * @source https://unpkg.com/d3-selection@3.0.1/dist/d3-selection.mjs
 * @license ISC
 */

/** @line 12 */
(function namespace(name) {
	var prefix = (name += ""),
		i = prefix.indexOf(":");
	if (i >= 0 && (prefix = name.slice(0, i)) !== "xmlns") name = name.slice(i + 1);
	return namespaces.hasOwnProperty(prefix) ? { space: namespaces[prefix], local: name } : name;
});
/** @line 18 */
(function creatorInherit(name) {
	return function () {
		var document2 = this.ownerDocument,
			uri = this.namespaceURI;
		return uri === xhtml && document2.documentElement.namespaceURI === xhtml
			? document2.createElement(name)
			: document2.createElementNS(uri, name);
	};
});

/** @line 19 */
(function () {
	var document2 = this.ownerDocument,
		uri = this.namespaceURI;
	return uri === xhtml && document2.documentElement.namespaceURI === xhtml
		? document2.createElement(name)
		: document2.createElementNS(uri, name);
});

/** @line 34 */
(function s(t) {
	var n = u(t);
	return (
		n.local
			? function (t) {
					return function () {
						return this.ownerDocument.createElementNS(t.space, t.local);
					};
				}
			: function (t) {
					return function () {
						var n = this.ownerDocument,
							e = this.namespaceURI;
						return e === i && n.documentElement.namespaceURI === i
							? n.createElement(t)
							: n.createElementNS(e, t);
					};
				}
	)(n);
});

/** @line 49 */
(function selection_select(select2) {
	if (typeof select2 !== "function") select2 = selector(select2);
	for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
		for (
			var group = groups[j],
				n = group.length,
				subgroup = (subgroups[j] = new Array(n)),
				node,
				subnode,
				i = 0;
			i < n;
			++i
		) {
			if ((node = group[i]) && (subnode = select2.call(node, node.__data__, i, group))) {
				if ("__data__" in node) subnode.__data__ = node.__data__;
				subgroup[i] = subnode;
			}
		}
	}
	return new Selection(subgroups, this._parents);
});
/** @line 90 */
(function selection_selectAll(select2) {
	if (typeof select2 === "function") select2 = arrayAll(select2);
	else select2 = selectorAll(select2);
	for (
		var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0;
		j < m;
		++j
	) {
		for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
			if ((node = group[i])) {
				subgroups.push(select2.call(node, node.__data__, i, group));
				parents.push(node);
			}
		}
	}
	return new Selection(subgroups, parents);
});
(function (t) {
	if ("function" == typeof t) {
		var n;
		((n = t),
			(t = function () {
				return a(n.apply(this, arguments));
			}));
	} else t = h(t);
	for (var e = this._groups, r = e.length, i = [], o = [], u = 0; u < r; ++u)
		for (var s, c = e[u], l = c.length, f = 0; f < l; ++f)
			(s = c[f]) && (i.push(t.call(s, s.__data__, f, c)), o.push(s));
	return new Y(i, o);
});

/** @line 130 */
(function (t) {
	var n;
	return this.select(
		null == t
			? d
			: ((n = "function" == typeof t ? t : _(t)),
				function () {
					return y.call(this.children, n);
				}),
	);
});

/** @line 147 */
(function (t) {
	var n;
	return this.selectAll(
		null == t
			? m
			: ((n = "function" == typeof t ? t : _(t)),
				function () {
					return v.call(this.children, n);
				}),
	);
});

/** @line 152 */
(function selection_filter(match) {
	if (typeof match !== "function") match = matcher(match);
	for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
		for (
			var group = groups[j], n = group.length, subgroup = (subgroups[j] = []), node, i = 0;
			i < n;
			++i
		) {
			if ((node = group[i]) && match.call(node, node.__data__, i, group)) {
				subgroup.push(node);
			}
		}
	}
	return new Selection(subgroups, this._parents);
});
/** @line 174 */
(function EnterNode(parent, datum2) {
	this.ownerDocument = parent.ownerDocument;
	this.namespaceURI = parent.namespaceURI;
	this._next = null;
	this._parent = parent;
	this.__data__ = datum2;
});
/** @line 196 */
(function bindIndex(parent, group, enter, update, exit, data) {
	var i = 0,
		node,
		groupLength = group.length,
		dataLength = data.length;
	for (; i < dataLength; ++i) {
		if ((node = group[i])) {
			node.__data__ = data[i];
			update[i] = node;
		} else {
			enter[i] = new EnterNode(parent, data[i]);
		}
	}
	for (; i < groupLength; ++i) {
		if ((node = group[i])) {
			exit[i] = node;
		}
	}
});
/** @line 222 */
(function bindKey(parent, group, enter, update, exit, data, key) {
	var i,
		node,
		nodeByKeyValue = /* @__PURE__ */ new Map(),
		groupLength = group.length,
		dataLength = data.length,
		keyValues = new Array(groupLength),
		keyValue;
	for (i = 0; i < groupLength; ++i) {
		if ((node = group[i])) {
			keyValues[i] = keyValue = key.call(node, node.__data__, i, group) + "";
			if (nodeByKeyValue.has(keyValue)) {
				exit[i] = node;
			} else {
				nodeByKeyValue.set(keyValue, node);
			}
		}
	}
	for (i = 0; i < dataLength; ++i) {
		keyValue = key.call(parent, data[i], i, data) + "";
		if ((node = nodeByKeyValue.get(keyValue))) {
			update[i] = node;
			node.__data__ = data[i];
			nodeByKeyValue.delete(keyValue);
		} else {
			enter[i] = new EnterNode(parent, data[i]);
		}
	}
	for (i = 0; i < groupLength; ++i) {
		if ((node = group[i]) && nodeByKeyValue.get(keyValues[i]) === node) {
			exit[i] = node;
		}
	}
});
/** @line 270 */
(function selection_data(value, key) {
	if (!arguments.length) return Array.from(this, datum);
	var bind = key ? bindKey : bindIndex,
		parents = this._parents,
		groups = this._groups;
	if (typeof value !== "function") value = constant(value);
	for (
		var m = groups.length, update = new Array(m), enter = new Array(m), exit = new Array(m), j = 0;
		j < m;
		++j
	) {
		var parent = parents[j],
			group = groups[j],
			groupLength = group.length,
			data = arraylike(value.call(parent, parent && parent.__data__, j, parents)),
			dataLength = data.length,
			enterGroup = (enter[j] = new Array(dataLength)),
			updateGroup = (update[j] = new Array(dataLength)),
			exitGroup = (exit[j] = new Array(groupLength));
		bind(parent, group, enterGroup, updateGroup, exitGroup, data, key);
		for (var i0 = 0, i1 = 0, previous, next; i0 < dataLength; ++i0) {
			if ((previous = enterGroup[i0])) {
				if (i0 >= i1) i1 = i0 + 1;
				while (!(next = updateGroup[i1]) && ++i1 < dataLength);
				previous._next = next || null;
			}
		}
	}
	update = new Selection(update, parents);
	update._enter = enter;
	update._exit = exit;
	return update;
});
(function (t, n) {
	if (!arguments.length) return Array.from(this, S);
	var e = n ? x : A,
		r = this._parents,
		i = this._groups;
	"function" != typeof t &&
		((m = t),
		(t = function () {
			return m;
		}));
	for (var o = i.length, u = Array(o), s = Array(o), c = Array(o), l = 0; l < o; ++l) {
		var a = r[l],
			f = i[l],
			h = f.length,
			p =
				"object" == typeof (v = t.call(a, a && a.__data__, l, r)) && "length" in v
					? v
					: Array.from(v),
			_ = p.length,
			y = (s[l] = Array(_)),
			d = (u[l] = Array(_));
		e(a, f, y, d, (c[l] = Array(h)), p, n);
		for (var v, m, g, w, b = 0, E = 0; b < _; ++b)
			if ((g = y[b])) {
				for (b >= E && (E = b + 1); !(w = d[E]) && ++E < _;);
				g._next = w || null;
			}
	}
	return (((u = new Y(u, r))._enter = s), (u._exit = c), u);
});

/** @line 325 */
(function selection_join(onenter, onupdate, onexit) {
	var enter = this.enter(),
		update = this,
		exit = this.exit();
	if (typeof onenter === "function") {
		enter = onenter(enter);
		if (enter) enter = enter.selection();
	} else {
		enter = enter.append(onenter + "");
	}
	if (onupdate != null) {
		update = onupdate(update);
		if (update) update = update.selection();
	}
	if (onexit == null) exit.remove();
	else onexit(exit);
	return enter && update ? enter.merge(update).order() : update;
});
/** @line 341 */
(function selection_merge(context) {
	var selection2 = context.selection ? context.selection() : context;
	for (
		var groups0 = this._groups,
			groups1 = selection2._groups,
			m0 = groups0.length,
			m1 = groups1.length,
			m = Math.min(m0, m1),
			merges = new Array(m0),
			j = 0;
		j < m;
		++j
	) {
		for (
			var group0 = groups0[j],
				group1 = groups1[j],
				n = group0.length,
				merge = (merges[j] = new Array(n)),
				node,
				i = 0;
			i < n;
			++i
		) {
			if ((node = group0[i] || group1[i])) {
				merge[i] = node;
			}
		}
	}
	for (; j < m0; ++j) {
		merges[j] = groups0[j];
	}
	return new Selection(merges, this._parents);
});
/** @line 359 */
(function selection_order() {
	for (var groups = this._groups, j = -1, m = groups.length; ++j < m;) {
		for (var group = groups[j], i = group.length - 1, next = group[i], node; --i >= 0;) {
			if ((node = group[i])) {
				if (next && node.compareDocumentPosition(next) ^ 4)
					next.parentNode.insertBefore(node, next);
				next = node;
			}
		}
	}
	return this;
});
/** @line 373 */
(function selection_sort(compare) {
	if (!compare) compare = ascending;
	function compareNode(a, b) {
		return a && b ? compare(a.__data__, b.__data__) : !a - !b;
	}
	for (var groups = this._groups, m = groups.length, sortgroups = new Array(m), j = 0; j < m; ++j) {
		for (
			var group = groups[j],
				n = group.length,
				sortgroup = (sortgroups[j] = new Array(n)),
				node,
				i = 0;
			i < n;
			++i
		) {
			if ((node = group[i])) {
				sortgroup[i] = node;
			}
		}
		sortgroup.sort(compareNode);
	}
	return new Selection(sortgroups, this._parents).order();
});
/** @line 407 */
(function selection_node() {
	for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
		for (var group = groups[j], i = 0, n = group.length; i < n; ++i) {
			var node = group[i];
			if (node) return node;
		}
	}
	return null;
});
/** @line 429 */
(function selection_each(callback) {
	for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
		for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
			if ((node = group[i])) callback.call(node, node.__data__, i, group);
		}
	}
	return this;
});
/** @line 464 */
(function attrFunction(name, value) {
	return function () {
		var v = value.apply(this, arguments);
		if (v == null) this.removeAttribute(name);
		else this.setAttribute(name, v);
	};
});
/** @line 465 */
(function () {
	var v = value.apply(this, arguments);
	if (v == null) this.removeAttribute(name);
	else this.setAttribute(name, v);
});

/** @line 472 */
(function attrFunctionNS(fullname, value) {
	return function () {
		var v = value.apply(this, arguments);
		if (v == null) this.removeAttributeNS(fullname.space, fullname.local);
		else this.setAttributeNS(fullname.space, fullname.local, v);
	};
});
/** @line 473 */
(function () {
	var v = value.apply(this, arguments);
	if (v == null) this.removeAttributeNS(fullname.space, fullname.local);
	else this.setAttributeNS(fullname.space, fullname.local, v);
});
/** @line 480 */
(function selection_attr(name, value) {
	var fullname = namespace(name);
	if (arguments.length < 2) {
		var node = this.node();
		return fullname.local
			? node.getAttributeNS(fullname.space, fullname.local)
			: node.getAttribute(fullname);
	}
	return this.each(
		(value == null
			? fullname.local
				? attrRemoveNS
				: attrRemove
			: typeof value === "function"
				? fullname.local
					? attrFunctionNS
					: attrFunction
				: fullname.local
					? attrConstantNS
					: attrConstant)(fullname, value),
	);
});
(function (t, n) {
	var e = u(t);
	if (arguments.length < 2) {
		var r = this.node();
		return e.local ? r.getAttributeNS(e.space, e.local) : r.getAttribute(e);
	}
	return this.each(
		(null == n
			? e.local
				? function (t) {
						return function () {
							this.removeAttributeNS(t.space, t.local);
						};
					}
				: function (t) {
						return function () {
							this.removeAttribute(t);
						};
					}
			: "function" == typeof n
				? e.local
					? function (t, n) {
							return function () {
								var e = n.apply(this, arguments);
								null == e
									? this.removeAttributeNS(t.space, t.local)
									: this.setAttributeNS(t.space, t.local, e);
							};
						}
					: function (t, n) {
							return function () {
								var e = n.apply(this, arguments);
								null == e ? this.removeAttribute(t) : this.setAttribute(t, e);
							};
						}
				: e.local
					? function (t, n) {
							return function () {
								this.setAttributeNS(t.space, t.local, n);
							};
						}
					: function (t, n) {
							return function () {
								this.setAttribute(t, n);
							};
						})(e, n),
	);
});

/** @line 514 */
(function styleFunction(name, value, priority) {
	return function () {
		var v = value.apply(this, arguments);
		if (v == null) this.style.removeProperty(name);
		else this.style.setProperty(name, v, priority);
	};
});
/** @line 515 */
(function () {
	var v = value.apply(this, arguments);
	if (v == null) this.style.removeProperty(name);
	else this.style.setProperty(name, v, priority);
});
/** @line 522 */
(function selection_style(name, value, priority) {
	return arguments.length > 1
		? this.each(
				(value == null ? styleRemove : typeof value === "function" ? styleFunction : styleConstant)(
					name,
					value,
					priority == null ? "" : priority,
				),
			)
		: styleValue(this.node(), name);
});
(function (t, n, e) {
	return arguments.length > 1
		? this.each(
				(null == n
					? function (t) {
							return function () {
								this.style.removeProperty(t);
							};
						}
					: "function" == typeof n
						? function (t, n, e) {
								return function () {
									var r = n.apply(this, arguments);
									null == r ? this.style.removeProperty(t) : this.style.setProperty(t, r, e);
								};
							}
						: function (t, n, e) {
								return function () {
									this.style.setProperty(t, n, e);
								};
							})(t, n, null == e ? "" : e),
			)
		: C(this.node(), t);
});

/** @line 548 */
(function propertyFunction(name, value) {
	return function () {
		var v = value.apply(this, arguments);
		if (v == null) delete this[name];
		else this[name] = v;
	};
});
/** @line 549 */
(function () {
	var v = value.apply(this, arguments);
	if (v == null) delete this[name];
	else this[name] = v;
});

/** @line 556 */
(function selection_property(name, value) {
	return arguments.length > 1
		? this.each(
				(value == null
					? propertyRemove
					: typeof value === "function"
						? propertyFunction
						: propertyConstant)(name, value),
			)
		: this.node()[name];
});
(function (t, n) {
	return arguments.length > 1
		? this.each(
				(null == n
					? function (t) {
							return function () {
								delete this[t];
							};
						}
					: "function" == typeof n
						? function (t, n) {
								return function () {
									var e = n.apply(this, arguments);
									null == e ? delete this[t] : (this[t] = e);
								};
							}
						: function (t, n) {
								return function () {
									this[t] = n;
								};
							})(t, n),
			)
		: this.node()[t];
});

/** @line 579 */
(function (name) {
	var i = this._names.indexOf(name);
	if (i < 0) {
		this._names.push(name);
		this._node.setAttribute("class", this._names.join(" "));
	}
});
/** @line 586 */
(function (name) {
	var i = this._names.indexOf(name);
	if (i >= 0) {
		this._names.splice(i, 1);
		this._node.setAttribute("class", this._names.join(" "));
	}
});
/** @line 598 */
(function classedAdd(node, names) {
	var list = classList(node),
		i = -1,
		n = names.length;
	while (++i < n) list.add(names[i]);
});
/** @line 603 */
(function classedRemove(node, names) {
	var list = classList(node),
		i = -1,
		n = names.length;
	while (++i < n) list.remove(names[i]);
});
/** @line 626 */
(function selection_classed(name, value) {
	var names = classArray(name + "");
	if (arguments.length < 2) {
		var list = classList(this.node()),
			i = -1,
			n = names.length;
		while (++i < n) if (!list.contains(names[i])) return false;
		return true;
	}
	return this.each(
		(typeof value === "function" ? classedFunction : value ? classedTrue : classedFalse)(
			names,
			value,
		),
	);
});
(function (t, n) {
	var e = N(t + "");
	if (arguments.length < 2) {
		for (var r = L(this.node()), i = -1, o = e.length; ++i < o;) if (!r.contains(e[i])) return !1;
		return !0;
	}
	return this.each(
		("function" == typeof n
			? function (t, n) {
					return function () {
						(n.apply(this, arguments) ? B : T)(this, t);
					};
				}
			: n
				? function (t) {
						return function () {
							B(this, t);
						};
					}
				: function (t) {
						return function () {
							T(this, t);
						};
					})(e, n),
	);
});

/** @line 658 */
(function selection_text(value) {
	return arguments.length
		? this.each(
				value == null
					? textRemove
					: (typeof value === "function" ? textFunction : textConstant)(value),
			)
		: this.node().textContent;
});
(function (t) {
	return arguments.length
		? this.each(
				null == t
					? q
					: ("function" == typeof t
							? function (t) {
									return function () {
										var n = t.apply(this, arguments);
										this.textContent = null == n ? "" : n;
									};
								}
							: function (t) {
									return function () {
										this.textContent = t;
									};
								})(t),
			)
		: this.node().textContent;
});

/** @line 684 */
(function selection_html(value) {
	return arguments.length
		? this.each(
				value == null
					? htmlRemove
					: (typeof value === "function" ? htmlFunction : htmlConstant)(value),
			)
		: this.node().innerHTML;
});
(function (t) {
	return arguments.length
		? this.each(
				null == t
					? M
					: ("function" == typeof t
							? function (t) {
									return function () {
										var n = t.apply(this, arguments);
										this.innerHTML = null == n ? "" : n;
									};
								}
							: function (t) {
									return function () {
										this.innerHTML = t;
									};
								})(t),
			)
		: this.node().innerHTML;
});

/** @line 709 */
(function selection_append(name) {
	var create2 = typeof name === "function" ? name : creator(name);
	return this.select(function () {
		return this.appendChild(create2.apply(this, arguments));
	});
});
/** @line 720 */
(function selection_insert(name, before) {
	var create2 = typeof name === "function" ? name : creator(name),
		select2 =
			before == null ? constantNull : typeof before === "function" ? before : selector(before);
	return this.select(function () {
		return this.insertBefore(
			create2.apply(this, arguments),
			select2.apply(this, arguments) || null,
		);
	});
});
/** @line 763 */
(function parseTypenames(typenames) {
	return typenames
		.trim()
		.split(/^|\s+/)
		.map(function (t) {
			var name = "",
				i = t.indexOf(".");
			if (i >= 0) ((name = t.slice(i + 1)), (t = t.slice(0, i)));
			return { type: t, name };
		});
});
/** @line 764 */
(function (t) {
	var name = "",
		i = t.indexOf(".");
	if (i >= 0) ((name = t.slice(i + 1)), (t = t.slice(0, i)));
	return { type: t, name };
});
/** @line 771 */
(function onRemove(typename) {
	return function () {
		var on = this.__on;
		if (!on) return;
		for (var j = 0, i = -1, m = on.length, o; j < m; ++j) {
			if (((o = on[j]), (!typename.type || o.type === typename.type) && o.name === typename.name)) {
				this.removeEventListener(o.type, o.listener, o.options);
			} else {
				on[++i] = o;
			}
		}
		if (++i) on.length = i;
		else delete this.__on;
	};
});
/** @line 772 */
(function () {
	var on = this.__on;
	if (!on) return;
	for (var j = 0, i = -1, m = on.length, o; j < m; ++j) {
		if (((o = on[j]), (!typename.type || o.type === typename.type) && o.name === typename.name)) {
			this.removeEventListener(o.type, o.listener, o.options);
		} else {
			on[++i] = o;
		}
	}
	if (++i) on.length = i;
	else delete this.__on;
});
/** @line 787 */
(function onAdd(typename, value, options) {
	return function () {
		var on = this.__on,
			o,
			listener = contextListener(value);
		if (on)
			for (var j = 0, m = on.length; j < m; ++j) {
				if ((o = on[j]).type === typename.type && o.name === typename.name) {
					this.removeEventListener(o.type, o.listener, o.options);
					this.addEventListener(o.type, (o.listener = listener), (o.options = options));
					o.value = value;
					return;
				}
			}
		this.addEventListener(typename.type, listener, options);
		o = { type: typename.type, name: typename.name, value, listener, options };
		if (!on) this.__on = [o];
		else on.push(o);
	};
});
(function U(t, n, e) {
	return function () {
		var r,
			i = this.__on,
			o = function (t) {
				n.call(this, t, this.__data__);
			};
		if (i) {
			for (var u = 0, s = i.length; u < s; ++u)
				if ((r = i[u]).type === t.type && r.name === t.name) {
					(this.removeEventListener(r.type, r.listener, r.options),
						this.addEventListener(r.type, (r.listener = o), (r.options = e)),
						(r.value = n));
					return;
				}
		}
		(this.addEventListener(t.type, o, e),
			(r = { type: t.type, name: t.name, value: n, listener: o, options: e }),
			i ? i.push(r) : (this.__on = [r]));
	};
});

/** @line 788 */
(function () {
	var on = this.__on,
		o,
		listener = contextListener(value);
	if (on)
		for (var j = 0, m = on.length; j < m; ++j) {
			if ((o = on[j]).type === typename.type && o.name === typename.name) {
				this.removeEventListener(o.type, o.listener, o.options);
				this.addEventListener(o.type, (o.listener = listener), (o.options = options));
				o.value = value;
				return;
			}
		}
	this.addEventListener(typename.type, listener, options);
	o = { type: typename.type, name: typename.name, value, listener, options };
	if (!on) this.__on = [o];
	else on.push(o);
});
(function () {
	var r,
		i = this.__on,
		o = function (t) {
			n.call(this, t, this.__data__);
		};
	if (i) {
		for (var u = 0, s = i.length; u < s; ++u)
			if ((r = i[u]).type === t.type && r.name === t.name) {
				(this.removeEventListener(r.type, r.listener, r.options),
					this.addEventListener(r.type, (r.listener = o), (r.options = e)),
					(r.value = n));
				return;
			}
	}
	(this.addEventListener(t.type, o, e),
		(r = { type: t.type, name: t.name, value: n, listener: o, options: e }),
		i ? i.push(r) : (this.__on = [r]));
});

/** @line 805 */
(function selection_on(typename, value, options) {
	var typenames = parseTypenames(typename + ""),
		i,
		n = typenames.length,
		t;
	if (arguments.length < 2) {
		var on = this.node().__on;
		if (on)
			for (var j = 0, m = on.length, o; j < m; ++j) {
				for (i = 0, o = on[j]; i < n; ++i) {
					if ((t = typenames[i]).type === o.type && t.name === o.name) {
						return o.value;
					}
				}
			}
		return;
	}
	on = value ? onAdd : onRemove;
	for (i = 0; i < n; ++i) this.each(on(typenames[i], value, options));
	return this;
});
(function (t, n, e) {
	var r,
		i,
		o = (t + "")
			.trim()
			.split(/^|\s+/)
			.map(function (t) {
				var n = "",
					e = t.indexOf(".");
				return (e >= 0 && ((n = t.slice(e + 1)), (t = t.slice(0, e))), { type: t, name: n });
			}),
		u = o.length;
	if (arguments.length < 2) {
		var s = this.node().__on;
		if (s) {
			for (var c, l = 0, a = s.length; l < a; ++l)
				for (r = 0, c = s[l]; r < u; ++r)
					if ((i = o[r]).type === c.type && i.name === c.name) return c.value;
		}
		return;
	}
	for (s = n ? U : I, r = 0; r < u; ++r) this.each(s(o[r], n, e));
	return this;
});

/** @line 825 */
(function dispatchEvent(node, type, params) {
	var window = defaultView(node),
		event = window.CustomEvent;
	if (typeof event === "function") {
		event = new event(type, params);
	} else {
		event = window.document.createEvent("Event");
		if (params)
			(event.initEvent(type, params.bubbles, params.cancelable), (event.detail = params.detail));
		else event.initEvent(type, false, false);
	}
	node.dispatchEvent(event);
});
/** @line 852 */
(function (t, n) {
	return this.each(
		("function" == typeof n
			? function (t, n) {
					return function () {
						return X(this, t, n.apply(this, arguments));
					};
				}
			: function (t, n) {
					return function () {
						return X(this, t, n);
					};
				})(t, n),
	);
});

/** @line 858 */
(function* selection_iterator() {
	for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
		for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
			if ((node = group[i])) yield node;
		}
	}
});
/** @line 920 */
(function select(selector2) {
	return typeof selector2 === "string"
		? new Selection([[document.querySelector(selector2)]], [document.documentElement])
		: new Selection([[selector2]], root);
});
/** @line 964 */
(function pointer(event, node) {
	event = sourceEvent(event);
	if (node === void 0) node = event.currentTarget;
	if (node) {
		var svg = node.ownerSVGElement || node;
		if (svg.createSVGPoint) {
			var point = svg.createSVGPoint();
			((point.x = event.clientX), (point.y = event.clientY));
			point = point.matrixTransform(node.getScreenCTM().inverse());
			return [point.x, point.y];
		}
		if (node.getBoundingClientRect) {
			var rect = node.getBoundingClientRect();
			return [
				event.clientX - rect.left - node.clientLeft,
				event.clientY - rect.top - node.clientTop,
			];
		}
	}
	return [event.pageX, event.pageY];
});
/** @line 983 */
(function pointers(events, node) {
	if (events.target) {
		events = sourceEvent(events);
		if (node === void 0) node = events.currentTarget;
		events = events.touches || [events];
	}
	return Array.from(events, (event) => pointer(event, node));
});
/** @line 992 */
(function selectAll(selector2) {
	return typeof selector2 === "string"
		? new Selection([document.querySelectorAll(selector2)], [document.documentElement])
		: new Selection([array(selector2)], root);
});
