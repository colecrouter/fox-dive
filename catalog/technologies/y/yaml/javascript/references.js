// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/compose-collection.js
 * @license ISC
 */
/** @line 9 */
(function resolveCollection(CN2, ctx, token, onError, tagName, tag) {
	const coll =
		token.type === "block-map"
			? resolveBlockMap(CN2, ctx, token, onError, tag)
			: token.type === "block-seq"
				? resolveBlockSeq(CN2, ctx, token, onError, tag)
				: resolveFlowCollection(CN2, ctx, token, onError, tag);
	const Coll = coll.constructor;
	if (tagName === "!" || tagName === Coll.tagName) {
		coll.tag = Coll.tagName;
		return coll;
	}
	if (tagName) coll.tag = tagName;
	return coll;
});
/** @line 9 */
(function os(s, e, t, n, i, r) {
	let o =
			t.type === "block-map"
				? Qs(s, e, t, n, r)
				: t.type === "block-seq"
					? Gs(s, e, t, n, r)
					: Ws(s, e, t, n, r),
		l = o.constructor;
	return i === "!" || i === l.tagName ? ((o.tag = l.tagName), o) : (i && (o.tag = i), o);
});
/** @line 26 */
(function composeCollection(CN2, ctx, token, props, onError) {
	const tagToken = props.tag;
	const tagName = !tagToken
		? null
		: ctx.directives.tagName(tagToken.source, (msg) =>
				onError(tagToken, "TAG_RESOLVE_FAILED", msg),
			);
	if (token.type === "block-seq") {
		const { anchor, newlineAfterProp: nl } = props;
		const lastProp =
			anchor && tagToken
				? anchor.offset > tagToken.offset
					? anchor
					: tagToken
				: (anchor ?? tagToken);
		if (lastProp && (!nl || nl.offset < lastProp.offset)) {
			const message = "Missing newline after block sequence props";
			onError(lastProp, "MISSING_CHAR", message);
		}
	}
	const expType =
		token.type === "block-map"
			? "map"
			: token.type === "block-seq"
				? "seq"
				: token.start.source === "{"
					? "map"
					: "seq";
	if (
		!tagToken ||
		!tagName ||
		tagName === "!" ||
		(tagName === YAMLMap.tagName && expType === "map") ||
		(tagName === YAMLSeq.tagName && expType === "seq")
	) {
		return resolveCollection(CN2, ctx, token, onError, tagName);
	}
	let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
	if (!tag) {
		const kt = ctx.schema.knownTags[tagName];
		if (kt?.collection === expType) {
			ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
			tag = kt;
		} else {
			if (kt) {
				onError(
					tagToken,
					"BAD_COLLECTION_TYPE",
					`${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`,
					true,
				);
			} else {
				onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
			}
			return resolveCollection(CN2, ctx, token, onError, tagName);
		}
	}
	const coll = resolveCollection(CN2, ctx, token, onError, tagName, tag);
	const res =
		tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
	const node = isNode(res) ? res : new Scalar(res);
	node.range = coll.range;
	node.tag = tagName;
	if (tag?.format) node.format = tag.format;
	return node;
});
/** @line 26 */
(function Hs(s, e, t, n, i) {
	let r = n.tag,
		o = r ? e.directives.tagName(r.source, (u) => i(r, "TAG_RESOLVE_FAILED", u)) : null;
	if (t.type === "block-seq") {
		let { anchor: u, newlineAfterProp: d } = n,
			g = u && r ? (u.offset > r.offset ? u : r) : (u ?? r);
		g &&
			(!d || d.offset < g.offset) &&
			i(g, "MISSING_CHAR", "Missing newline after block sequence props");
	}
	let l =
		t.type === "block-map"
			? "map"
			: t.type === "block-seq"
				? "seq"
				: t.start.source === "{"
					? "map"
					: "seq";
	if (!r || !o || o === "!" || (o === $.tagName && l === "map") || (o === B.tagName && l === "seq"))
		return os(s, e, t, i, o);
	let a = e.schema.tags.find((u) => u.tag === o && u.collection === l);
	if (!a) {
		let u = e.schema.knownTags[o];
		if (u?.collection === l) (e.schema.tags.push(Object.assign({}, u, { default: !1 })), (a = u));
		else
			return (
				u
					? i(
							r,
							"BAD_COLLECTION_TYPE",
							`${u.tag} used for ${l} collection, but expects ${u.collection ?? "scalar"}`,
							!0,
						)
					: i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${o}`, !0),
				os(s, e, t, i, o)
			);
	}
	let c = os(s, e, t, i, o, a),
		p = a.resolve?.(c, (u) => i(r, "TAG_RESOLVE_FAILED", u), e.options) ?? c,
		f = I(p) ? p : new y(p);
	return ((f.range = c.range), (f.tag = o), a?.format && (f.format = a.format), f);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/compose-doc.js
 * @license ISC
 */
/** @line 6 */
(function composeDoc(options, directives, { offset, start, value, end }, onError) {
	const opts = Object.assign({ _directives: directives }, options);
	const doc = new Document(void 0, opts);
	const ctx = {
		atKey: false,
		atRoot: true,
		directives: doc.directives,
		options: doc.options,
		schema: doc.schema,
	};
	const props = resolveProps(start, {
		indicator: "doc-start",
		next: value ?? end?.[0],
		offset,
		onError,
		parentIndent: 0,
		startOnNewline: true,
	});
	if (props.found) {
		doc.directives.docStart = true;
		if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
			onError(
				props.end,
				"MISSING_CHAR",
				"Block collection cannot start on same line with directives-end marker",
			);
	}
	doc.contents = value
		? composeNode(ctx, value, props, onError)
		: composeEmptyNode(ctx, props.end, start, null, props, onError);
	const contentEnd = doc.contents.range[2];
	const re = resolveEnd(end, contentEnd, false, onError);
	if (re.comment) doc.comment = re.comment;
	doc.range = [offset, contentEnd, re.offset];
	return doc;
});
/** @line 6 */
(function Zs(s, e, { offset: t, start: n, value: i, end: r }, o) {
	let l = Object.assign({ _directives: e }, s),
		a = new z(void 0, l),
		c = { atKey: !1, atRoot: !0, directives: a.directives, options: a.options, schema: a.schema },
		p = ne(n, {
			indicator: "doc-start",
			next: i ?? r?.[0],
			offset: t,
			onError: o,
			parentIndent: 0,
			startOnNewline: !0,
		});
	(p.found &&
		((a.directives.docStart = !0),
		i &&
			(i.type === "block-map" || i.type === "block-seq") &&
			!p.hasNewline &&
			o(
				p.end,
				"MISSING_CHAR",
				"Block collection cannot start on same line with directives-end marker",
			)),
		(a.contents = i ? as(c, i, p, o) : Pt(c, p.end, n, null, p, o)));
	let f = a.contents.range[2],
		u = ie(r, f, !1, o);
	return (u.comment && (a.comment = u.comment), (a.range = [t, f, u.offset]), a);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/compose-node.js
 * @license ISC
 */
/** @line 9 */
(function composeNode(ctx, token, props, onError) {
	const atKey = ctx.atKey;
	const { spaceBefore, comment, anchor, tag } = props;
	let node;
	let isSrcToken = true;
	switch (token.type) {
		case "alias":
			node = composeAlias(ctx, token, onError);
			if (anchor || tag)
				onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
			break;
		case "scalar":
		case "single-quoted-scalar":
		case "double-quoted-scalar":
		case "block-scalar":
			node = composeScalar(ctx, token, tag, onError);
			if (anchor) node.anchor = anchor.source.substring(1);
			break;
		case "block-map":
		case "block-seq":
		case "flow-collection":
			try {
				node = composeCollection(CN, ctx, token, props, onError);
				if (anchor) node.anchor = anchor.source.substring(1);
			} catch (error) {
				const message = error instanceof Error ? error.message : String(error);
				onError(token, "RESOURCE_EXHAUSTION", message);
			}
			break;
		default: {
			const message =
				token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
			onError(token, "UNEXPECTED_TOKEN", message);
			isSrcToken = false;
		}
	}
	node ?? (node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
	if (anchor && node.anchor === "")
		onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
	if (
		atKey &&
		ctx.options.stringKeys &&
		(!isScalar(node) ||
			typeof node.value !== "string" ||
			(node.tag && node.tag !== "tag:yaml.org,2002:str"))
	) {
		const msg = "With stringKeys, all keys must be strings";
		onError(tag ?? token, "NON_STRING_KEY", msg);
	}
	if (spaceBefore) node.spaceBefore = true;
	if (comment) {
		if (token.type === "scalar" && token.source === "") node.comment = comment;
		else node.commentBefore = comment;
	}
	if (ctx.options.keepSourceTokens && isSrcToken) node.srcToken = token;
	return node;
});
/** @line 9 */
(function as(s, e, t, n) {
	let i = s.atKey,
		{ spaceBefore: r, comment: o, anchor: l, tag: a } = t,
		c,
		p = !0;
	switch (e.type) {
		case "alias":
			((c = Rn(s, e, n)),
				(l || a) && n(e, "ALIAS_PROPS", "An alias node must not specify any properties"));
			break;
		case "scalar":
		case "single-quoted-scalar":
		case "double-quoted-scalar":
		case "block-scalar":
			((c = ls(s, e, a, n)), l && (c.anchor = l.source.substring(1)));
			break;
		case "block-map":
		case "block-seq":
		case "flow-collection":
			try {
				((c = Hs(qn, s, e, t, n)), l && (c.anchor = l.source.substring(1)));
			} catch (f) {
				let u = f instanceof Error ? f.message : String(f);
				n(e, "RESOURCE_EXHAUSTION", u);
			}
			break;
		default: {
			let f = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
			(n(e, "UNEXPECTED_TOKEN", f), (p = !1));
		}
	}
	return (
		c ?? (c = Pt(s, e.offset, void 0, null, t, n)),
		l && c.anchor === "" && n(l, "BAD_ALIAS", "Anchor cannot be an empty string"),
		i &&
			s.options.stringKeys &&
			(!A(c) || typeof c.value != "string" || (c.tag && c.tag !== "tag:yaml.org,2002:str")) &&
			n(a ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"),
		r && (c.spaceBefore = !0),
		o && (e.type === "scalar" && e.source === "" ? (c.comment = o) : (c.commentBefore = o)),
		s.options.keepSourceTokens && p && (c.srcToken = e),
		c
	);
});
/** @line 74 */
(function composeEmptyNode(
	ctx,
	offset,
	before,
	pos,
	{ spaceBefore, comment, anchor, tag, end },
	onError,
) {
	const token = {
		type: "scalar",
		offset: emptyScalarPosition(offset, before, pos),
		indent: -1,
		source: "",
	};
	const node = composeScalar(ctx, token, tag, onError);
	if (anchor) {
		node.anchor = anchor.source.substring(1);
		if (node.anchor === "") onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
	}
	if (spaceBefore) node.spaceBefore = true;
	if (comment) {
		node.comment = comment;
		node.range[2] = end;
	}
	return node;
});
/** @line 74 */
(function Pt(s, e, t, n, { spaceBefore: i, comment: r, anchor: o, tag: l, end: a }, c) {
	let p = { type: "scalar", offset: zs(e, t, n), indent: -1, source: "" },
		f = ls(s, p, l, c);
	return (
		o &&
			((f.anchor = o.source.substring(1)),
			f.anchor === "" && c(o, "BAD_ALIAS", "Anchor cannot be an empty string")),
		i && (f.spaceBefore = !0),
		r && ((f.comment = r), (f.range[2] = a)),
		f
	);
});
/** @line 95 */
(function composeAlias({ options }, { offset, source, end }, onError) {
	const alias = new Alias(source.substring(1));
	if (alias.source === "") onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
	if (alias.source.endsWith(":"))
		onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
	const valueEnd = offset + source.length;
	const re = resolveEnd(end, valueEnd, options.strict, onError);
	alias.range = [offset, valueEnd, re.offset];
	if (re.comment) alias.comment = re.comment;
	return alias;
});
/** @line 95 */
(function Rn({ options: s }, { offset: e, source: t, end: n }, i) {
	let r = new G(t.substring(1));
	(r.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"),
		r.source.endsWith(":") &&
			i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", !0));
	let o = e + t.length,
		l = ie(n, o, s.strict, i);
	return ((r.range = [e, o, l.offset]), l.comment && (r.comment = l.comment), r);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/compose-scalar.js
 * @license ISC
 */
/** @line 6 */
(function composeScalar(ctx, token, tagToken, onError) {
	const { value, type, comment, range } =
		token.type === "block-scalar"
			? resolveBlockScalar(ctx, token, onError)
			: resolveFlowScalar(token, ctx.options.strict, onError);
	const tagName = tagToken
		? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg))
		: null;
	let tag;
	if (ctx.options.stringKeys && ctx.atKey) {
		tag = ctx.schema[SCALAR];
	} else if (tagName) tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
	else if (token.type === "scalar") tag = findScalarTagByTest(ctx, value, token, onError);
	else tag = ctx.schema[SCALAR];
	let scalar;
	try {
		const res = tag.resolve(
			value,
			(msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg),
			ctx.options,
		);
		scalar = isScalar(res) ? res : new Scalar(res);
	} catch (error) {
		const msg = error instanceof Error ? error.message : String(error);
		onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
		scalar = new Scalar(value);
	}
	scalar.range = range;
	scalar.source = value;
	if (type) scalar.type = type;
	if (tagName) scalar.tag = tagName;
	if (tag.format) scalar.format = tag.format;
	if (comment) scalar.comment = comment;
	return scalar;
});
/** @line 6 */
(function ls(s, e, t, n) {
	let {
			value: i,
			type: r,
			comment: o,
			range: l,
		} = e.type === "block-scalar" ? $t(s, e, n) : _t(e, s.options.strict, n),
		a = t ? s.directives.tagName(t.source, (f) => n(t, "TAG_RESOLVE_FAILED", f)) : null,
		c;
	s.options.stringKeys && s.atKey
		? (c = s.schema[R])
		: a
			? (c = Kn(s.schema, i, a, t, n))
			: e.type === "scalar"
				? (c = jn(s, i, e, n))
				: (c = s.schema[R]);
	let p;
	try {
		let f = c.resolve(i, (u) => n(t ?? e, "TAG_RESOLVE_FAILED", u), s.options);
		p = A(f) ? f : new y(f);
	} catch (f) {
		let u = f instanceof Error ? f.message : String(f);
		(n(t ?? e, "TAG_RESOLVE_FAILED", u), (p = new y(i)));
	}
	return (
		(p.range = l),
		(p.source = i),
		r && (p.type = r),
		a && (p.tag = a),
		c.format && (p.format = c.format),
		o && (p.comment = o),
		p
	);
});
/** @line 6 */
(function tN(e, t, s, n) {
	let i,
		r,
		{
			value: o,
			type: l,
			comment: a,
			range: u,
		} = "block-scalar" === t.type ? tw(e, t, n) : tv(t, e.options.strict, n),
		f = s ? e.directives.tagName(s.source, (e) => n(s, "TAG_RESOLVE_FAILED", e)) : null;
	i =
		e.options.stringKeys && e.atKey
			? e.schema[c]
			: f
				? (function (e, t, s, n, i) {
						if ("!" === s) return e[c];
						let r = [];
						for (let t of e.tags)
							if (!t.collection && t.tag === s)
								if (!t.default || !t.test) return t;
								else r.push(t);
						for (let e of r) if (e.test?.test(t)) return e;
						let o = e.knownTags[s];
						return o && !o.collection
							? (e.tags.push(Object.assign({}, o, { default: !1, test: void 0 })), o)
							: (i(n, "TAG_RESOLVE_FAILED", `Unresolved tag: ${s}`, "tag:yaml.org,2002:str" !== s),
								e[c]);
					})(e.schema, o, f, s, n)
				: "scalar" === t.type
					? (function ({ atKey: e, directives: t, schema: s }, n, i, r) {
							let o =
								s.tags.find(
									(t) => (!0 === t.default || (e && "key" === t.default)) && t.test?.test(n),
								) || s[c];
							if (s.compat) {
								let e = s.compat.find((e) => e.default && e.test?.test(n)) ?? s[c];
								if (o.tag !== e.tag) {
									let s = t.tagString(o.tag),
										n = t.tagString(e.tag);
									r(i, "TAG_RESOLVE_FAILED", `Value may be parsed as either ${s} or ${n}`, !0);
								}
							}
							return o;
						})(e, o, t, n)
					: e.schema[c];
	try {
		let l = i.resolve(o, (e) => n(s ?? t, "TAG_RESOLVE_FAILED", e), e.options);
		r = y(l) ? l : new R(l);
	} catch (e) {
		(n(s ?? t, "TAG_RESOLVE_FAILED", e instanceof Error ? e.message : String(e)), (r = new R(o)));
	}
	return (
		(r.range = u),
		(r.source = o),
		l && (r.type = l),
		f && (r.tag = f),
		i.format && (r.format = i.format),
		a && (r.comment = a),
		r
	);
});
/** @line 45 */
(function findScalarTagByName(schema4, value, tagName, tagToken, onError) {
	if (tagName === "!") return schema4[SCALAR];
	const matchWithTest = [];
	for (const tag of schema4.tags) {
		if (!tag.collection && tag.tag === tagName) {
			if (tag.default && tag.test) matchWithTest.push(tag);
			else return tag;
		}
	}
	for (const tag of matchWithTest) if (tag.test?.test(value)) return tag;
	const kt = schema4.knownTags[tagName];
	if (kt && !kt.collection) {
		schema4.tags.push(Object.assign({}, kt, { default: false, test: void 0 }));
		return kt;
	}
	onError(
		tagToken,
		"TAG_RESOLVE_FAILED",
		`Unresolved tag: ${tagName}`,
		tagName !== "tag:yaml.org,2002:str",
	);
	return schema4[SCALAR];
});
/** @line 45 */
(function Kn(s, e, t, n, i) {
	if (t === "!") return s[R];
	let r = [];
	for (let l of s.tags)
		if (!l.collection && l.tag === t)
			if (l.default && l.test) r.push(l);
			else return l;
	for (let l of r) if (l.test?.test(e)) return l;
	let o = s.knownTags[t];
	return o && !o.collection
		? (s.tags.push(Object.assign({}, o, { default: !1, test: void 0 })), o)
		: (i(n, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), s[R]);
});
/** @line 70 */
(function findScalarTagByTest({ atKey, directives, schema: schema4 }, value, token, onError) {
	const tag =
		schema4.tags.find(
			(tag2) =>
				(tag2.default === true || (atKey && tag2.default === "key")) && tag2.test?.test(value),
		) || schema4[SCALAR];
	if (schema4.compat) {
		const compat =
			schema4.compat.find((tag2) => tag2.default && tag2.test?.test(value)) ?? schema4[SCALAR];
		if (tag.tag !== compat.tag) {
			const ts = directives.tagString(tag.tag);
			const cs = directives.tagString(compat.tag);
			const msg = `Value may be parsed as either ${ts} or ${cs}`;
			onError(token, "TAG_RESOLVE_FAILED", msg, true);
		}
	}
	return tag;
});
/** @line 70 */
(function jn({ atKey: s, directives: e, schema: t }, n, i, r) {
	let o =
		t.tags.find((l) => (l.default === !0 || (s && l.default === "key")) && l.test?.test(n)) || t[R];
	if (t.compat) {
		let l = t.compat.find((a) => a.default && a.test?.test(n)) ?? t[R];
		if (o.tag !== l.tag) {
			let a = e.tagString(o.tag),
				c = e.tagString(l.tag),
				p = `Value may be parsed as either ${a} or ${c}`;
			r(i, "TAG_RESOLVE_FAILED", p, !0);
		}
	}
	return o;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/composer.js
 * @license ISC
 */
/** @line 8 */
(function getErrorPos(src) {
	if (typeof src === "number") return [src, src + 1];
	if (Array.isArray(src)) return src.length === 2 ? src : [src[0], src[1]];
	const { offset, source } = src;
	return [offset, offset + (typeof source === "string" ? source.length : 1)];
});
/** @line 8 */
(function Xe(s) {
	if (typeof s == "number") return [s, s + 1];
	if (Array.isArray(s)) return s.length === 2 ? s : [s[0], s[1]];
	let { offset: e, source: t } = s;
	return [e, e + (typeof t == "string" ? t.length : 1)];
});
/** @line 8 */
(function tL(e) {
	if ("number" == typeof e) return [e, e + 1];
	if (Array.isArray(e)) return 2 === e.length ? e : [e[0], e[1]];
	let { offset: t, source: s } = e;
	return [t, t + ("string" == typeof s ? s.length : 1)];
});
/** @line 16 */
(function parsePrelude(prelude) {
	let comment = "";
	let atComment = false;
	let afterEmptyLine = false;
	for (let i = 0; i < prelude.length; ++i) {
		const source = prelude[i];
		switch (source[0]) {
			case "#":
				comment +=
					(comment === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
				atComment = true;
				afterEmptyLine = false;
				break;
			case "%":
				if (prelude[i + 1]?.[0] !== "#") i += 1;
				atComment = false;
				break;
			default:
				if (!atComment) afterEmptyLine = true;
				atComment = false;
		}
	}
	return { comment, afterEmptyLine };
});
/** @line 16 */
(function en(s) {
	let e = "",
		t = !1,
		n = !1;
	for (let i = 0; i < s.length; ++i) {
		let r = s[i];
		switch (r[0]) {
			case "#":
				((e +=
					(e === ""
						? ""
						: n
							? `

`
							: `
`) + (r.substring(1) || " ")),
					(t = !0),
					(n = !1));
				break;
			case "%":
				(s[i + 1]?.[0] !== "#" && (i += 1), (t = !1));
				break;
			default:
				(t || (n = !0), (t = !1));
		}
	}
	return { comment: e, afterEmptyLine: n };
});
/** @line 16 */
(function tI(e) {
	let t = "",
		s = !1,
		n = !1;
	for (let i = 0; i < e.length; ++i) {
		let r = e[i];
		switch (r[0]) {
			case "#":
				((t += ("" === t ? "" : n ? "\n\n" : "\n") + (r.substring(1) || " ")), (s = !0), (n = !1));
				break;
			case "%":
				(e[i + 1]?.[0] !== "#" && (i += 1), (s = !1));
				break;
			default:
				(s || (n = !0), (s = !1));
		}
	}
	return { comment: t, afterEmptyLine: n };
});
/** @line 56 */
({
	method(options = {}) {
		this.doc = null;
		this.atDirectives = false;
		this.prelude = [];
		this.errors = [];
		this.warnings = [];
		this.onError = (source, code, message, warning) => {
			const pos = getErrorPos(source);
			if (warning) this.warnings.push(new YAMLWarning(pos, code, message));
			else this.errors.push(new YAMLParseError(pos, code, message));
		};
		this.directives = new Directives({ version: options.version || "1.2" });
		this.options = options;
	},
});
/** @line 56 */
({
	method(e = {}) {
		((this.doc = null),
			(this.atDirectives = !1),
			(this.prelude = []),
			(this.errors = []),
			(this.warnings = []),
			(this.onError = (t, n, i, r) => {
				let o = Xe(t);
				r ? this.warnings.push(new Ne(o, n, i)) : this.errors.push(new q(o, n, i));
			}),
			(this.directives = new te({ version: e.version || "1.2" })),
			(this.options = e));
	},
});
/** @line 62 */
(source, code, message, warning) => {
	const pos = getErrorPos(source);
	if (warning) this.warnings.push(new YAMLWarning(pos, code, message));
	else this.errors.push(new YAMLParseError(pos, code, message));
};
/** @line 62 */
(t, n, i, r) => {
	let o = Xe(t);
	r ? this.warnings.push(new Ne(o, n, i)) : this.errors.push(new q(o, n, i));
};
/** @line 73 */
({
	method(doc, afterDoc) {
		const { comment, afterEmptyLine } = parsePrelude(this.prelude);
		if (comment) {
			const dc = doc.contents;
			if (afterDoc) {
				doc.comment = doc.comment
					? `${doc.comment}
${comment}`
					: comment;
			} else if (afterEmptyLine || doc.directives.docStart || !dc) {
				doc.commentBefore = comment;
			} else if (isCollection(dc) && !dc.flow && dc.items.length > 0) {
				let it = dc.items[0];
				if (isPair(it)) it = it.key;
				const cb = it.commentBefore;
				it.commentBefore = cb
					? `${comment}
${cb}`
					: comment;
			} else {
				const cb = dc.commentBefore;
				dc.commentBefore = cb
					? `${comment}
${cb}`
					: comment;
			}
		}
		if (afterDoc) {
			for (let i = 0; i < this.errors.length; ++i) doc.errors.push(this.errors[i]);
			for (let i = 0; i < this.warnings.length; ++i) doc.warnings.push(this.warnings[i]);
		} else {
			doc.errors = this.errors;
			doc.warnings = this.warnings;
		}
		this.prelude = [];
		this.errors = [];
		this.warnings = [];
	},
});
/** @line 73 */
({
	method(e, t) {
		let { comment: n, afterEmptyLine: i } = en(this.prelude);
		if (n) {
			let r = e.contents;
			if (t)
				e.comment = e.comment
					? `${e.comment}
${n}`
					: n;
			else if (i || e.directives.docStart || !r) e.commentBefore = n;
			else if (L(r) && !r.flow && r.items.length > 0) {
				let o = r.items[0];
				T(o) && (o = o.key);
				let l = o.commentBefore;
				o.commentBefore = l
					? `${n}
${l}`
					: n;
			} else {
				let o = r.commentBefore;
				r.commentBefore = o
					? `${n}
${o}`
					: n;
			}
		}
		if (t) {
			for (let r = 0; r < this.errors.length; ++r) e.errors.push(this.errors[r]);
			for (let r = 0; r < this.warnings.length; ++r) e.warnings.push(this.warnings[r]);
		} else ((e.errors = this.errors), (e.warnings = this.warnings));
		((this.prelude = []), (this.errors = []), (this.warnings = []));
	},
});
/** @line 135 */
({
	*method(token) {
		switch (token.type) {
			case "directive":
				this.directives.add(token.source, (offset, message, warning) => {
					const pos = getErrorPos(token);
					pos[0] += offset;
					this.onError(pos, "BAD_DIRECTIVE", message, warning);
				});
				this.prelude.push(token.source);
				this.atDirectives = true;
				break;
			case "document": {
				const doc = composeDoc(this.options, this.directives, token, this.onError);
				if (this.atDirectives && !doc.directives.docStart)
					this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
				this.decorate(doc, false);
				if (this.doc) yield this.doc;
				this.doc = doc;
				this.atDirectives = false;
				break;
			}
			case "byte-order-mark":
			case "space":
				break;
			case "comment":
			case "newline":
				this.prelude.push(token.source);
				break;
			case "error": {
				const msg = token.source
					? `${token.message}: ${JSON.stringify(token.source)}`
					: token.message;
				const error = new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
				if (this.atDirectives || !this.doc) this.errors.push(error);
				else this.doc.errors.push(error);
				break;
			}
			case "doc-end": {
				if (!this.doc) {
					const msg = "Unexpected doc-end without preceding document";
					this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
					break;
				}
				this.doc.directives.docEnd = true;
				const end = resolveEnd(
					token.end,
					token.offset + token.source.length,
					this.doc.options.strict,
					this.onError,
				);
				this.decorate(this.doc, true);
				if (end.comment) {
					const dc = this.doc.comment;
					this.doc.comment = dc
						? `${dc}
${end.comment}`
						: end.comment;
				}
				this.doc.range[2] = end.offset;
				break;
			}
			default:
				this.errors.push(
					new YAMLParseError(
						getErrorPos(token),
						"UNEXPECTED_TOKEN",
						`Unsupported token ${token.type}`,
					),
				);
		}
	},
});
/** @line 135 */
({
	*method(e) {
		switch (e.type) {
			case "directive":
				(this.directives.add(e.source, (t, n, i) => {
					let r = Xe(e);
					((r[0] += t), this.onError(r, "BAD_DIRECTIVE", n, i));
				}),
					this.prelude.push(e.source),
					(this.atDirectives = !0));
				break;
			case "document": {
				let t = Zs(this.options, this.directives, e, this.onError);
				(this.atDirectives &&
					!t.directives.docStart &&
					this.onError(e, "MISSING_CHAR", "Missing directives-end/doc-start indicator line"),
					this.decorate(t, !1),
					this.doc && (yield this.doc),
					(this.doc = t),
					(this.atDirectives = !1));
				break;
			}
			case "byte-order-mark":
			case "space":
				break;
			case "comment":
			case "newline":
				this.prelude.push(e.source);
				break;
			case "error": {
				let t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message,
					n = new q(Xe(e), "UNEXPECTED_TOKEN", t);
				this.atDirectives || !this.doc ? this.errors.push(n) : this.doc.errors.push(n);
				break;
			}
			case "doc-end": {
				if (!this.doc) {
					let n = "Unexpected doc-end without preceding document";
					this.errors.push(new q(Xe(e), "UNEXPECTED_TOKEN", n));
					break;
				}
				this.doc.directives.docEnd = !0;
				let t = ie(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
				if ((this.decorate(this.doc, !0), t.comment)) {
					let n = this.doc.comment;
					this.doc.comment = n
						? `${n}
${t.comment}`
						: t.comment;
				}
				this.doc.range[2] = t.offset;
				break;
			}
			default:
				this.errors.push(new q(Xe(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
		}
	},
});
/** @line 201 */
({
	*method(forceDoc = false, endOffset = -1) {
		if (this.doc) {
			this.decorate(this.doc, true);
			yield this.doc;
			this.doc = null;
		} else if (forceDoc) {
			const opts = Object.assign({ _directives: this.directives }, this.options);
			const doc = new Document(void 0, opts);
			if (this.atDirectives)
				this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
			doc.range = [0, endOffset, endOffset];
			this.decorate(doc, false);
			yield doc;
		}
	},
});
/** @line 201 */
({
	*method(e = !1, t = -1) {
		if (this.doc) (this.decorate(this.doc, !0), yield this.doc, (this.doc = null));
		else if (e) {
			let n = Object.assign({ _directives: this.directives }, this.options),
				i = new z(void 0, n);
			(this.atDirectives &&
				this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"),
				(i.range = [0, t, t]),
				this.decorate(i, !1),
				yield i);
		}
	},
});
/** @line 201 */
({
	*method(e = !1, t = -1) {
		if (this.doc) (this.decorate(this.doc, !0), yield this.doc, (this.doc = null));
		else if (e) {
			let e = new tr(void 0, Object.assign({ _directives: this.directives }, this.options));
			(this.atDirectives &&
				this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"),
				(e.range = [0, t, t]),
				this.decorate(e, !1),
				yield e);
		}
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/resolve-block-map.js
 * @license ISC
 */
/** @line 9 */
(function resolveBlockMap(
	{ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 },
	ctx,
	bm,
	onError,
	tag,
) {
	const NodeClass = tag?.nodeClass ?? YAMLMap;
	const map2 = new NodeClass(ctx.schema);
	if (ctx.atRoot) ctx.atRoot = false;
	let offset = bm.offset;
	let commentEnd = null;
	for (const collItem of bm.items) {
		const { start, key, sep, value } = collItem;
		const keyProps = resolveProps(start, {
			indicator: "explicit-key-ind",
			next: key ?? sep?.[0],
			offset,
			onError,
			parentIndent: bm.indent,
			startOnNewline: true,
		});
		const implicitKey = !keyProps.found;
		if (implicitKey) {
			if (key) {
				if (key.type === "block-seq")
					onError(
						offset,
						"BLOCK_AS_IMPLICIT_KEY",
						"A block sequence may not be used as an implicit map key",
					);
				else if ("indent" in key && key.indent !== bm.indent)
					onError(offset, "BAD_INDENT", startColMsg);
			}
			if (!keyProps.anchor && !keyProps.tag && !sep) {
				commentEnd = keyProps.end;
				if (keyProps.comment) {
					if (map2.comment) map2.comment += "\n" + keyProps.comment;
					else map2.comment = keyProps.comment;
				}
				continue;
			}
			if (keyProps.newlineAfterProp || containsNewline(key)) {
				onError(
					key ?? start[start.length - 1],
					"MULTILINE_IMPLICIT_KEY",
					"Implicit keys need to be on a single line",
				);
			}
		} else if (keyProps.found?.indent !== bm.indent) {
			onError(offset, "BAD_INDENT", startColMsg);
		}
		ctx.atKey = true;
		const keyStart = keyProps.end;
		const keyNode = key
			? composeNode2(ctx, key, keyProps, onError)
			: composeEmptyNode2(ctx, keyStart, start, null, keyProps, onError);
		if (ctx.schema.compat) flowIndentCheck(bm.indent, key, onError);
		ctx.atKey = false;
		if (mapIncludes(ctx, map2.items, keyNode))
			onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
		const valueProps = resolveProps(sep ?? [], {
			indicator: "map-value-ind",
			next: value,
			offset: keyNode.range[2],
			onError,
			parentIndent: bm.indent,
			startOnNewline: !key || key.type === "block-scalar",
		});
		offset = valueProps.end;
		if (valueProps.found) {
			if (implicitKey) {
				if (value?.type === "block-map" && !valueProps.hasNewline)
					onError(
						offset,
						"BLOCK_AS_IMPLICIT_KEY",
						"Nested mappings are not allowed in compact mappings",
					);
				if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
					onError(
						keyNode.range,
						"KEY_OVER_1024_CHARS",
						"The : indicator must be at most 1024 chars after the start of an implicit block mapping key",
					);
			}
			const valueNode = value
				? composeNode2(ctx, value, valueProps, onError)
				: composeEmptyNode2(ctx, offset, sep, null, valueProps, onError);
			if (ctx.schema.compat) flowIndentCheck(bm.indent, value, onError);
			offset = valueNode.range[2];
			const pair = new Pair(keyNode, valueNode);
			if (ctx.options.keepSourceTokens) pair.srcToken = collItem;
			map2.items.push(pair);
		} else {
			if (implicitKey)
				onError(
					keyNode.range,
					"MISSING_CHAR",
					"Implicit map keys need to be followed by map values",
				);
			if (valueProps.comment) {
				if (keyNode.comment) keyNode.comment += "\n" + valueProps.comment;
				else keyNode.comment = valueProps.comment;
			}
			const pair = new Pair(keyNode);
			if (ctx.options.keepSourceTokens) pair.srcToken = collItem;
			map2.items.push(pair);
		}
	}
	if (commentEnd && commentEnd < offset)
		onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
	map2.range = [bm.offset, offset, commentEnd ?? offset];
	return map2;
});
/** @line 9 */
(function Qs({ composeNode: s, composeEmptyNode: e }, t, n, i, r) {
	let o = r?.nodeClass ?? $,
		l = new o(t.schema);
	t.atRoot && (t.atRoot = !1);
	let a = n.offset,
		c = null;
	for (let p of n.items) {
		let { start: f, key: u, sep: d, value: g } = p,
			h = ne(f, {
				indicator: "explicit-key-ind",
				next: u ?? d?.[0],
				offset: a,
				onError: i,
				parentIndent: n.indent,
				startOnNewline: !0,
			}),
			m = !h.found;
		if (m) {
			if (
				(u &&
					(u.type === "block-seq"
						? i(
								a,
								"BLOCK_AS_IMPLICIT_KEY",
								"A block sequence may not be used as an implicit map key",
							)
						: "indent" in u && u.indent !== n.indent && i(a, "BAD_INDENT", Ys)),
				!h.anchor && !h.tag && !d)
			) {
				((c = h.end),
					h.comment &&
						(l.comment
							? (l.comment +=
									`
` + h.comment)
							: (l.comment = h.comment)));
				continue;
			}
			(h.newlineAfterProp || me(u)) &&
				i(
					u ?? f[f.length - 1],
					"MULTILINE_IMPLICIT_KEY",
					"Implicit keys need to be on a single line",
				);
		} else h.found?.indent !== n.indent && i(a, "BAD_INDENT", Ys);
		t.atKey = !0;
		let w = h.end,
			S = u ? s(t, u, h, i) : e(t, w, f, null, h, i);
		(t.schema.compat && He(n.indent, u, i),
			(t.atKey = !1),
			vt(t, l.items, S) && i(w, "DUPLICATE_KEY", "Map keys must be unique"));
		let k = ne(d ?? [], {
			indicator: "map-value-ind",
			next: g,
			offset: S.range[2],
			onError: i,
			parentIndent: n.indent,
			startOnNewline: !u || u.type === "block-scalar",
		});
		if (((a = k.end), k.found)) {
			m &&
				(g?.type === "block-map" &&
					!k.hasNewline &&
					i(a, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"),
				t.options.strict &&
					h.start < k.found.offset - 1024 &&
					i(
						S.range,
						"KEY_OVER_1024_CHARS",
						"The : indicator must be at most 1024 chars after the start of an implicit block mapping key",
					));
			let N = g ? s(t, g, k, i) : e(t, a, d, null, k, i);
			(t.schema.compat && He(n.indent, g, i), (a = N.range[2]));
			let O = new v(S, N);
			(t.options.keepSourceTokens && (O.srcToken = p), l.items.push(O));
		} else {
			(m && i(S.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"),
				k.comment &&
					(S.comment
						? (S.comment +=
								`
` + k.comment)
						: (S.comment = k.comment)));
			let N = new v(S);
			(t.options.keepSourceTokens && (N.srcToken = p), l.items.push(N));
		}
	}
	return (
		c && c < a && i(c, "IMPOSSIBLE", "Map comment with trailing content"),
		(l.range = [n.offset, a, c ?? a]),
		l
	);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/resolve-block-scalar.js
 * @license ISC
 */
/** @line 3 */
(function resolveBlockScalar(ctx, scalar, onError) {
	const start = scalar.offset;
	const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
	if (!header) return { value: "", type: null, comment: "", range: [start, start, start] };
	const type = header.mode === ">" ? Scalar.BLOCK_FOLDED : Scalar.BLOCK_LITERAL;
	const lines = scalar.source ? splitLines(scalar.source) : [];
	let chompStart = lines.length;
	for (let i = lines.length - 1; i >= 0; --i) {
		const content = lines[i][1];
		if (content === "" || content === "\r") chompStart = i;
		else break;
	}
	if (chompStart === 0) {
		const value2 =
			header.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
		let end2 = start + header.length;
		if (scalar.source) end2 += scalar.source.length;
		return { value: value2, type, comment: header.comment, range: [start, end2, end2] };
	}
	let trimIndent = scalar.indent + header.indent;
	let offset = scalar.offset + header.length;
	let contentStart = 0;
	for (let i = 0; i < chompStart; ++i) {
		const [indent, content] = lines[i];
		if (content === "" || content === "\r") {
			if (header.indent === 0 && indent.length > trimIndent) trimIndent = indent.length;
		} else {
			if (indent.length < trimIndent) {
				const message =
					"Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
				onError(offset + indent.length, "MISSING_CHAR", message);
			}
			if (header.indent === 0) trimIndent = indent.length;
			contentStart = i;
			if (trimIndent === 0 && !ctx.atRoot) {
				const message = "Block scalar values in collections must be indented";
				onError(offset, "BAD_INDENT", message);
			}
			break;
		}
		offset += indent.length + content.length + 1;
	}
	for (let i = lines.length - 1; i >= chompStart; --i) {
		if (lines[i][0].length > trimIndent) chompStart = i + 1;
	}
	let value = "";
	let sep = "";
	let prevMoreIndented = false;
	for (let i = 0; i < contentStart; ++i) value += lines[i][0].slice(trimIndent) + "\n";
	for (let i = contentStart; i < chompStart; ++i) {
		let [indent, content] = lines[i];
		offset += indent.length + content.length + 1;
		const crlf = content[content.length - 1] === "\r";
		if (crlf) content = content.slice(0, -1);
		if (content && indent.length < trimIndent) {
			const src = header.indent ? "explicit indentation indicator" : "first line";
			const message = `Block scalar lines must not be less indented than their ${src}`;
			onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
			indent = "";
		}
		if (type === Scalar.BLOCK_LITERAL) {
			value += sep + indent.slice(trimIndent) + content;
			sep = "\n";
		} else if (indent.length > trimIndent || content[0] === "	") {
			if (sep === " ") sep = "\n";
			else if (!prevMoreIndented && sep === "\n") sep = "\n\n";
			value += sep + indent.slice(trimIndent) + content;
			sep = "\n";
			prevMoreIndented = true;
		} else if (content === "") {
			if (sep === "\n") value += "\n";
			else sep = "\n";
		} else {
			value += sep + content;
			sep = " ";
			prevMoreIndented = false;
		}
	}
	switch (header.chomp) {
		case "-":
			break;
		case "+":
			for (let i = chompStart; i < lines.length; ++i) value += "\n" + lines[i][0].slice(trimIndent);
			if (value[value.length - 1] !== "\n") value += "\n";
			break;
		default:
			value += "\n";
	}
	const end = start + header.length + scalar.source.length;
	return { value, type, comment: header.comment, range: [start, end, end] };
});
/** @line 3 */
(function $t(s, e, t) {
	let n = e.offset,
		i = Cn(e, s.options.strict, t);
	if (!i) return { value: "", type: null, comment: "", range: [n, n, n] };
	let r = i.mode === ">" ? y.BLOCK_FOLDED : y.BLOCK_LITERAL,
		o = e.source ? vn(e.source) : [],
		l = o.length;
	for (let h = o.length - 1; h >= 0; --h) {
		let m = o[h][1];
		if (m === "" || m === "\r") l = h;
		else break;
	}
	if (l === 0) {
		let h =
				i.chomp === "+" && o.length > 0
					? `
`.repeat(Math.max(1, o.length - 1))
					: "",
			m = n + i.length;
		return (
			e.source && (m += e.source.length),
			{ value: h, type: r, comment: i.comment, range: [n, m, m] }
		);
	}
	let a = e.indent + i.indent,
		c = e.offset + i.length,
		p = 0;
	for (let h = 0; h < l; ++h) {
		let [m, w] = o[h];
		if (w === "" || w === "\r") i.indent === 0 && m.length > a && (a = m.length);
		else {
			(m.length < a &&
				t(
					c + m.length,
					"MISSING_CHAR",
					"Block scalars with more-indented leading empty lines must use an explicit indentation indicator",
				),
				i.indent === 0 && (a = m.length),
				(p = h),
				a === 0 &&
					!s.atRoot &&
					t(c, "BAD_INDENT", "Block scalar values in collections must be indented"));
			break;
		}
		c += m.length + w.length + 1;
	}
	for (let h = o.length - 1; h >= l; --h) o[h][0].length > a && (l = h + 1);
	let f = "",
		u = "",
		d = !1;
	for (let h = 0; h < p; ++h)
		f +=
			o[h][0].slice(a) +
			`
`;
	for (let h = p; h < l; ++h) {
		let [m, w] = o[h];
		c += m.length + w.length + 1;
		let S = w[w.length - 1] === "\r";
		if ((S && (w = w.slice(0, -1)), w && m.length < a)) {
			let N = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
			(t(c - w.length - (S ? 2 : 1), "BAD_INDENT", N), (m = ""));
		}
		r === y.BLOCK_LITERAL
			? ((f += u + m.slice(a) + w),
				(u = `
`))
			: m.length > a || w[0] === "	"
				? (u === " "
						? (u = `
`)
						: !d &&
							u ===
								`
` &&
							(u = `

`),
					(f += u + m.slice(a) + w),
					(u = `
`),
					(d = !0))
				: w === ""
					? u ===
						`
`
						? (f += `
`)
						: (u = `
`)
					: ((f += u + w), (u = " "), (d = !1));
	}
	switch (i.chomp) {
		case "-":
			break;
		case "+":
			for (let h = l; h < o.length; ++h)
				f +=
					`
` + o[h][0].slice(a);
			f[f.length - 1] !==
				`
` &&
				(f += `
`);
			break;
		default:
			f += `
`;
	}
	let g = n + i.length + e.source.length;
	return { value: f, type: r, comment: i.comment, range: [n, g, g] };
});
/** @line 3 */
(function tw(e, t, s) {
	let n = t.offset,
		i = (function ({ offset: e, props: t }, s, n) {
			if ("block-scalar-header" !== t[0].type)
				return (n(t[0], "IMPOSSIBLE", "Block scalar header not found"), null);
			let { source: i } = t[0],
				r = i[0],
				o = 0,
				l = "",
				a = -1;
			for (let t = 1; t < i.length; ++t) {
				let s = i[t];
				if (l || ("-" !== s && "+" !== s)) {
					let n = Number(s);
					!o && n ? (o = n) : -1 === a && (a = e + t);
				} else l = s;
			}
			-1 !== a && n(a, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
			let c = !1,
				u = "",
				f = i.length;
			for (let e = 1; e < t.length; ++e) {
				let i = t[e];
				switch (i.type) {
					case "space":
						c = !0;
					case "newline":
						f += i.source.length;
						break;
					case "comment":
						(s &&
							!c &&
							n(
								i,
								"MISSING_CHAR",
								"Comments must be separated from other tokens by white space characters",
							),
							(f += i.source.length),
							(u = i.source.substring(1)));
						break;
					case "error":
						(n(i, "UNEXPECTED_TOKEN", i.message), (f += i.source.length));
						break;
					default: {
						let e = `Unexpected token in block scalar header: ${i.type}`;
						n(i, "UNEXPECTED_TOKEN", e);
						let t = i.source;
						t && "string" == typeof t && (f += t.length);
					}
				}
			}
			return { mode: r, indent: o, chomp: l, comment: u, length: f };
		})(t, e.options.strict, s);
	if (!i) return { value: "", type: null, comment: "", range: [n, n, n] };
	let r = ">" === i.mode ? R.BLOCK_FOLDED : R.BLOCK_LITERAL,
		o = t.source
			? (function (e) {
					let t = e.split(/\n( *)/),
						s = t[0],
						n = s.match(/^( *)/),
						i = [n?.[1] ? [n[1], s.slice(n[1].length)] : ["", s]];
					for (let e = 1; e < t.length; e += 2) i.push([t[e], t[e + 1]]);
					return i;
				})(t.source)
			: [],
		l = o.length;
	for (let e = o.length - 1; e >= 0; --e) {
		let t = o[e][1];
		if ("" === t || "\r" === t) l = e;
		else break;
	}
	if (0 === l) {
		let e = "+" === i.chomp && o.length > 0 ? "\n".repeat(Math.max(1, o.length - 1)) : "",
			s = n + i.length;
		return (
			t.source && (s += t.source.length),
			{ value: e, type: r, comment: i.comment, range: [n, s, s] }
		);
	}
	let a = t.indent + i.indent,
		c = t.offset + i.length,
		u = 0;
	for (let t = 0; t < l; ++t) {
		let [n, r] = o[t];
		if ("" === r || "\r" === r) 0 === i.indent && n.length > a && (a = n.length);
		else {
			(n.length < a &&
				s(
					c + n.length,
					"MISSING_CHAR",
					"Block scalars with more-indented leading empty lines must use an explicit indentation indicator",
				),
				0 === i.indent && (a = n.length),
				(u = t),
				0 !== a ||
					e.atRoot ||
					s(c, "BAD_INDENT", "Block scalar values in collections must be indented"));
			break;
		}
		c += n.length + r.length + 1;
	}
	for (let e = o.length - 1; e >= l; --e) o[e][0].length > a && (l = e + 1);
	let f = "",
		h = "",
		d = !1;
	for (let e = 0; e < u; ++e) f += o[e][0].slice(a) + "\n";
	for (let e = u; e < l; ++e) {
		let [t, n] = o[e];
		c += t.length + n.length + 1;
		let l = "\r" === n[n.length - 1];
		if ((l && (n = n.slice(0, -1)), n && t.length < a)) {
			let e = i.indent ? "explicit indentation indicator" : "first line",
				r = `Block scalar lines must not be less indented than their ${e}`;
			(s(c - n.length - (l ? 2 : 1), "BAD_INDENT", r), (t = ""));
		}
		r === R.BLOCK_LITERAL
			? ((f += h + t.slice(a) + n), (h = "\n"))
			: t.length > a || "	" === n[0]
				? (" " === h ? (h = "\n") : d || "\n" !== h || (h = "\n\n"),
					(f += h + t.slice(a) + n),
					(h = "\n"),
					(d = !0))
				: "" === n
					? "\n" === h
						? (f += "\n")
						: (h = "\n")
					: ((f += h + n), (h = " "), (d = !1));
	}
	switch (i.chomp) {
		case "-":
			break;
		case "+":
			for (let e = l; e < o.length; ++e) f += "\n" + o[e][0].slice(a);
			"\n" !== f[f.length - 1] && (f += "\n");
			break;
		default:
			f += "\n";
	}
	let p = n + i.length + t.source.length;
	return { value: f, type: r, comment: i.comment, range: [n, p, p] };
});
/** @line 123 */
(function parseBlockScalarHeader({ offset, props }, strict, onError) {
	if (props[0].type !== "block-scalar-header") {
		onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
		return null;
	}
	const { source } = props[0];
	const mode = source[0];
	let indent = 0;
	let chomp = "";
	let error = -1;
	for (let i = 1; i < source.length; ++i) {
		const ch = source[i];
		if (!chomp && (ch === "-" || ch === "+")) chomp = ch;
		else {
			const n = Number(ch);
			if (!indent && n) indent = n;
			else if (error === -1) error = offset + i;
		}
	}
	if (error !== -1)
		onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
	let hasSpace = false;
	let comment = "";
	let length = source.length;
	for (let i = 1; i < props.length; ++i) {
		const token = props[i];
		switch (token.type) {
			case "space":
				hasSpace = true;
			// fallthrough
			case "newline":
				length += token.source.length;
				break;
			case "comment":
				if (strict && !hasSpace) {
					const message = "Comments must be separated from other tokens by white space characters";
					onError(token, "MISSING_CHAR", message);
				}
				length += token.source.length;
				comment = token.source.substring(1);
				break;
			case "error":
				onError(token, "UNEXPECTED_TOKEN", token.message);
				length += token.source.length;
				break;
			/* istanbul ignore next should not happen */
			default: {
				const message = `Unexpected token in block scalar header: ${token.type}`;
				onError(token, "UNEXPECTED_TOKEN", message);
				const ts = token.source;
				if (ts && typeof ts === "string") length += ts.length;
			}
		}
	}
	return { mode, indent, chomp, comment, length };
});
/** @line 123 */
(function Cn({ offset: s, props: e }, t, n) {
	if (e[0].type !== "block-scalar-header")
		return (n(e[0], "IMPOSSIBLE", "Block scalar header not found"), null);
	let { source: i } = e[0],
		r = i[0],
		o = 0,
		l = "",
		a = -1;
	for (let u = 1; u < i.length; ++u) {
		let d = i[u];
		if (!l && (d === "-" || d === "+")) l = d;
		else {
			let g = Number(d);
			!o && g ? (o = g) : a === -1 && (a = s + u);
		}
	}
	a !== -1 && n(a, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
	let c = !1,
		p = "",
		f = i.length;
	for (let u = 1; u < e.length; ++u) {
		let d = e[u];
		switch (d.type) {
			case "space":
				c = !0;
			case "newline":
				f += d.source.length;
				break;
			case "comment":
				(t &&
					!c &&
					n(
						d,
						"MISSING_CHAR",
						"Comments must be separated from other tokens by white space characters",
					),
					(f += d.source.length),
					(p = d.source.substring(1)));
				break;
			case "error":
				(n(d, "UNEXPECTED_TOKEN", d.message), (f += d.source.length));
				break;
			default: {
				let g = `Unexpected token in block scalar header: ${d.type}`;
				n(d, "UNEXPECTED_TOKEN", g);
				let h = d.source;
				h && typeof h == "string" && (f += h.length);
			}
		}
	}
	return { mode: r, indent: o, chomp: l, comment: p, length: f };
});
/** @line 185 */
(function splitLines(source) {
	const split = source.split(/\n( *)/);
	const first = split[0];
	const m = first.match(/^( *)/);
	const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
	const lines = [line0];
	for (let i = 1; i < split.length; i += 2) lines.push([split[i], split[i + 1]]);
	return lines;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/resolve-block-seq.js
 * @license ISC
 */
/** @line 5 */
(function resolveBlockSeq(
	{ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 },
	ctx,
	bs,
	onError,
	tag,
) {
	const NodeClass = tag?.nodeClass ?? YAMLSeq;
	const seq2 = new NodeClass(ctx.schema);
	if (ctx.atRoot) ctx.atRoot = false;
	if (ctx.atKey) ctx.atKey = false;
	let offset = bs.offset;
	let commentEnd = null;
	for (const { start, value } of bs.items) {
		const props = resolveProps(start, {
			indicator: "seq-item-ind",
			next: value,
			offset,
			onError,
			parentIndent: bs.indent,
			startOnNewline: true,
		});
		if (!props.found) {
			if (props.anchor || props.tag || value) {
				if (value?.type === "block-seq")
					onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
				else onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
			} else {
				commentEnd = props.end;
				if (props.comment) seq2.comment = props.comment;
				continue;
			}
		}
		const node = value
			? composeNode2(ctx, value, props, onError)
			: composeEmptyNode2(ctx, props.end, start, null, props, onError);
		if (ctx.schema.compat) flowIndentCheck(bs.indent, value, onError);
		offset = node.range[2];
		seq2.items.push(node);
	}
	seq2.range = [bs.offset, offset, commentEnd ?? offset];
	return seq2;
});
/** @line 5 */
(function Gs({ composeNode: s, composeEmptyNode: e }, t, n, i, r) {
	let o = r?.nodeClass ?? B,
		l = new o(t.schema);
	(t.atRoot && (t.atRoot = !1), t.atKey && (t.atKey = !1));
	let a = n.offset,
		c = null;
	for (let { start: p, value: f } of n.items) {
		let u = ne(p, {
			indicator: "seq-item-ind",
			next: f,
			offset: a,
			onError: i,
			parentIndent: n.indent,
			startOnNewline: !0,
		});
		if (!u.found)
			if (u.anchor || u.tag || f)
				f?.type === "block-seq"
					? i(u.end, "BAD_INDENT", "All sequence items must start at the same column")
					: i(a, "MISSING_CHAR", "Sequence item without - indicator");
			else {
				((c = u.end), u.comment && (l.comment = u.comment));
				continue;
			}
		let d = f ? s(t, f, u, i) : e(t, u.end, p, null, u, i);
		(t.schema.compat && He(n.indent, f, i), (a = d.range[2]), l.items.push(d));
	}
	return ((l.range = [n.offset, a, c ?? a]), l);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/resolve-end.js
 * @license ISC
 */
/** @line 1 */
(function resolveEnd(end, offset, reqSpace, onError) {
	let comment = "";
	if (end) {
		let hasSpace = false;
		let sep = "";
		for (const token of end) {
			const { source, type } = token;
			switch (type) {
				case "space":
					hasSpace = true;
					break;
				case "comment": {
					if (reqSpace && !hasSpace)
						onError(
							token,
							"MISSING_CHAR",
							"Comments must be separated from other tokens by white space characters",
						);
					const cb = source.substring(1) || " ";
					if (!comment) comment = cb;
					else comment += sep + cb;
					sep = "";
					break;
				}
				case "newline":
					if (comment) sep += source;
					hasSpace = true;
					break;
				default:
					onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
			}
			offset += source.length;
		}
	}
	return { comment, offset };
});
/** @line 1 */
(function ie(s, e, t, n) {
	let i = "";
	if (s) {
		let r = !1,
			o = "";
		for (let l of s) {
			let { source: a, type: c } = l;
			switch (c) {
				case "space":
					r = !0;
					break;
				case "comment": {
					t &&
						!r &&
						n(
							l,
							"MISSING_CHAR",
							"Comments must be separated from other tokens by white space characters",
						);
					let p = a.substring(1) || " ";
					(i ? (i += o + p) : (i = p), (o = ""));
					break;
				}
				case "newline":
					(i && (o += a), (r = !0));
					break;
				default:
					n(l, "UNEXPECTED_TOKEN", `Unexpected ${c} at node end`);
			}
			e += a.length;
		}
	}
	return { comment: i, offset: e };
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/resolve-flow-collection.js
 * @license ISC
 */
/** @line 12 */
(function resolveFlowCollection(
	{ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 },
	ctx,
	fc,
	onError,
	tag,
) {
	const isMap2 = fc.start.source === "{";
	const fcName = isMap2 ? "flow map" : "flow sequence";
	const NodeClass = tag?.nodeClass ?? (isMap2 ? YAMLMap : YAMLSeq);
	const coll = new NodeClass(ctx.schema);
	coll.flow = true;
	const atRoot = ctx.atRoot;
	if (atRoot) ctx.atRoot = false;
	if (ctx.atKey) ctx.atKey = false;
	let offset = fc.offset + fc.start.source.length;
	for (let i = 0; i < fc.items.length; ++i) {
		const collItem = fc.items[i];
		const { start, key, sep, value } = collItem;
		const props = resolveProps(start, {
			flow: fcName,
			indicator: "explicit-key-ind",
			next: key ?? sep?.[0],
			offset,
			onError,
			parentIndent: fc.indent,
			startOnNewline: false,
		});
		if (!props.found) {
			if (!props.anchor && !props.tag && !sep && !value) {
				if (i === 0 && props.comma)
					onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
				else if (i < fc.items.length - 1)
					onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
				if (props.comment) {
					if (coll.comment) coll.comment += "\n" + props.comment;
					else coll.comment = props.comment;
				}
				offset = props.end;
				continue;
			}
			if (!isMap2 && ctx.options.strict && containsNewline(key))
				onError(
					key,
					// checked by containsNewline()
					"MULTILINE_IMPLICIT_KEY",
					"Implicit keys of flow sequence pairs need to be on a single line",
				);
		}
		if (i === 0) {
			if (props.comma) onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
		} else {
			if (!props.comma) onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
			if (props.comment) {
				let prevItemComment = "";
				loop: for (const st of start) {
					switch (st.type) {
						case "comma":
						case "space":
							break;
						case "comment":
							prevItemComment = st.source.substring(1);
							break loop;
						default:
							break loop;
					}
				}
				if (prevItemComment) {
					let prev = coll.items[coll.items.length - 1];
					if (isPair(prev)) prev = prev.value ?? prev.key;
					if (prev.comment) prev.comment += "\n" + prevItemComment;
					else prev.comment = prevItemComment;
					props.comment = props.comment.substring(prevItemComment.length + 1);
				}
			}
		}
		if (!isMap2 && !sep && !props.found) {
			const valueNode = value
				? composeNode2(ctx, value, props, onError)
				: composeEmptyNode2(ctx, props.end, sep, null, props, onError);
			coll.items.push(valueNode);
			offset = valueNode.range[2];
			if (isBlock(value)) onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
		} else {
			ctx.atKey = true;
			const keyStart = props.end;
			const keyNode = key
				? composeNode2(ctx, key, props, onError)
				: composeEmptyNode2(ctx, keyStart, start, null, props, onError);
			if (isBlock(key)) onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
			ctx.atKey = false;
			const valueProps = resolveProps(sep ?? [], {
				flow: fcName,
				indicator: "map-value-ind",
				next: value,
				offset: keyNode.range[2],
				onError,
				parentIndent: fc.indent,
				startOnNewline: false,
			});
			if (valueProps.found) {
				if (!isMap2 && !props.found && ctx.options.strict) {
					if (sep)
						for (const st of sep) {
							if (st === valueProps.found) break;
							if (st.type === "newline") {
								onError(
									st,
									"MULTILINE_IMPLICIT_KEY",
									"Implicit keys of flow sequence pairs need to be on a single line",
								);
								break;
							}
						}
					if (props.start < valueProps.found.offset - 1024)
						onError(
							valueProps.found,
							"KEY_OVER_1024_CHARS",
							"The : indicator must be at most 1024 chars after the start of an implicit flow sequence key",
						);
				}
			} else if (value) {
				if ("source" in value && value.source?.[0] === ":")
					onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
				else onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
			}
			const valueNode = value
				? composeNode2(ctx, value, valueProps, onError)
				: valueProps.found
					? composeEmptyNode2(ctx, valueProps.end, sep, null, valueProps, onError)
					: null;
			if (valueNode) {
				if (isBlock(value)) onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
			} else if (valueProps.comment) {
				if (keyNode.comment) keyNode.comment += "\n" + valueProps.comment;
				else keyNode.comment = valueProps.comment;
			}
			const pair = new Pair(keyNode, valueNode);
			if (ctx.options.keepSourceTokens) pair.srcToken = collItem;
			if (isMap2) {
				const map2 = coll;
				if (mapIncludes(ctx, map2.items, keyNode))
					onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
				map2.items.push(pair);
			} else {
				const map2 = new YAMLMap(ctx.schema);
				map2.flow = true;
				map2.items.push(pair);
				const endRange = (valueNode ?? keyNode).range;
				map2.range = [keyNode.range[0], endRange[1], endRange[2]];
				coll.items.push(map2);
			}
			offset = valueNode ? valueNode.range[2] : valueProps.end;
		}
	}
	const expectedEnd = isMap2 ? "}" : "]";
	const [ce, ...ee] = fc.end;
	let cePos = offset;
	if (ce?.source === expectedEnd) cePos = ce.offset + ce.source.length;
	else {
		const name = fcName[0].toUpperCase() + fcName.substring(1);
		const msg = atRoot
			? `${name} must end with a ${expectedEnd}`
			: `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
		onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
		if (ce && ce.source.length !== 1) ee.unshift(ce);
	}
	if (ee.length > 0) {
		const end = resolveEnd(ee, cePos, ctx.options.strict, onError);
		if (end.comment) {
			if (coll.comment) coll.comment += "\n" + end.comment;
			else coll.comment = end.comment;
		}
		coll.range = [fc.offset, cePos, end.offset];
	} else {
		coll.range = [fc.offset, cePos, cePos];
	}
	return coll;
});
/** @line 12 */
(function Ws({ composeNode: s, composeEmptyNode: e }, t, n, i, r) {
	let o = n.start.source === "{",
		l = o ? "flow map" : "flow sequence",
		a = r?.nodeClass ?? (o ? $ : B),
		c = new a(t.schema);
	c.flow = !0;
	let p = t.atRoot;
	(p && (t.atRoot = !1), t.atKey && (t.atKey = !1));
	let f = n.offset + n.start.source.length;
	for (let m = 0; m < n.items.length; ++m) {
		let w = n.items[m],
			{ start: S, key: k, sep: N, value: O } = w,
			E = ne(S, {
				flow: l,
				indicator: "explicit-key-ind",
				next: k ?? N?.[0],
				offset: f,
				onError: i,
				parentIndent: n.indent,
				startOnNewline: !1,
			});
		if (!E.found) {
			if (!E.anchor && !E.tag && !N && !O) {
				(m === 0 && E.comma
					? i(E.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${l}`)
					: m < n.items.length - 1 &&
						i(E.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${l}`),
					E.comment &&
						(c.comment
							? (c.comment +=
									`
` + E.comment)
							: (c.comment = E.comment)),
					(f = E.end));
				continue;
			}
			!o &&
				t.options.strict &&
				me(k) &&
				i(
					k,
					"MULTILINE_IMPLICIT_KEY",
					"Implicit keys of flow sequence pairs need to be on a single line",
				);
		}
		if (m === 0) E.comma && i(E.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${l}`);
		else if ((E.comma || i(E.start, "MISSING_CHAR", `Missing , between ${l} items`), E.comment)) {
			let C = "";
			e: for (let b of S)
				switch (b.type) {
					case "comma":
					case "space":
						break;
					case "comment":
						C = b.source.substring(1);
						break e;
					default:
						break e;
				}
			if (C) {
				let b = c.items[c.items.length - 1];
				(T(b) && (b = b.value ?? b.key),
					b.comment
						? (b.comment +=
								`
` + C)
						: (b.comment = C),
					(E.comment = E.comment.substring(C.length + 1)));
			}
		}
		if (!o && !N && !E.found) {
			let C = O ? s(t, O, E, i) : e(t, E.end, N, null, E, i);
			(c.items.push(C), (f = C.range[2]), rs(O) && i(C.range, "BLOCK_IN_FLOW", is));
		} else {
			t.atKey = !0;
			let C = E.end,
				b = k ? s(t, k, E, i) : e(t, C, S, null, E, i);
			(rs(k) && i(b.range, "BLOCK_IN_FLOW", is), (t.atKey = !1));
			let _ = ne(N ?? [], {
				flow: l,
				indicator: "map-value-ind",
				next: O,
				offset: b.range[2],
				onError: i,
				parentIndent: n.indent,
				startOnNewline: !1,
			});
			if (_.found) {
				if (!o && !E.found && t.options.strict) {
					if (N)
						for (let P of N) {
							if (P === _.found) break;
							if (P.type === "newline") {
								i(
									P,
									"MULTILINE_IMPLICIT_KEY",
									"Implicit keys of flow sequence pairs need to be on a single line",
								);
								break;
							}
						}
					E.start < _.found.offset - 1024 &&
						i(
							_.found,
							"KEY_OVER_1024_CHARS",
							"The : indicator must be at most 1024 chars after the start of an implicit flow sequence key",
						);
				}
			} else
				O &&
					("source" in O && O.source?.[0] === ":"
						? i(O, "MISSING_CHAR", `Missing space after : in ${l}`)
						: i(_.start, "MISSING_CHAR", `Missing , or : between ${l} items`));
			let ce = O ? s(t, O, _, i) : _.found ? e(t, _.end, N, null, _, i) : null;
			ce
				? rs(O) && i(ce.range, "BLOCK_IN_FLOW", is)
				: _.comment &&
					(b.comment
						? (b.comment +=
								`
` + _.comment)
						: (b.comment = _.comment));
			let Ee = new v(b, ce);
			if ((t.options.keepSourceTokens && (Ee.srcToken = w), o)) {
				let P = c;
				(vt(t, P.items, b) && i(C, "DUPLICATE_KEY", "Map keys must be unique"), P.items.push(Ee));
			} else {
				let P = new $(t.schema);
				((P.flow = !0), P.items.push(Ee));
				let bs = (ce ?? b).range;
				((P.range = [b.range[0], bs[1], bs[2]]), c.items.push(P));
			}
			f = ce ? ce.range[2] : _.end;
		}
	}
	let u = o ? "}" : "]",
		[d, ...g] = n.end,
		h = f;
	if (d?.source === u) h = d.offset + d.source.length;
	else {
		let m = l[0].toUpperCase() + l.substring(1),
			w = p
				? `${m} must end with a ${u}`
				: `${m} in block collection must be sufficiently indented and end with a ${u}`;
		(i(f, p ? "MISSING_CHAR" : "BAD_INDENT", w), d && d.source.length !== 1 && g.unshift(d));
	}
	if (g.length > 0) {
		let m = ie(g, h, t.options.strict, i);
		(m.comment &&
			(c.comment
				? (c.comment +=
						`
` + m.comment)
				: (c.comment = m.comment)),
			(c.range = [n.offset, h, m.offset]));
	} else c.range = [n.offset, h, h];
	return c;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/resolve-flow-scalar.js
 * @license ISC
 */
/** @line 4 */
(function resolveFlowScalar(scalar, strict, onError) {
	const { offset, type, source, end } = scalar;
	let _type;
	let value;
	const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
	switch (type) {
		case "scalar":
			_type = Scalar.PLAIN;
			value = plainValue(source, _onError);
			break;
		case "single-quoted-scalar":
			_type = Scalar.QUOTE_SINGLE;
			value = singleQuotedValue(source, _onError);
			break;
		case "double-quoted-scalar":
			_type = Scalar.QUOTE_DOUBLE;
			value = doubleQuotedValue(source, _onError);
			break;
		/* istanbul ignore next should not happen */
		default:
			onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
			return {
				value: "",
				type: null,
				comment: "",
				range: [offset, offset + source.length, offset + source.length],
			};
	}
	const valueEnd = offset + source.length;
	const re = resolveEnd(end, valueEnd, strict, onError);
	return {
		value,
		type: _type,
		comment: re.comment,
		range: [offset, valueEnd, re.offset],
	};
});
/** @line 4 */
(function _t(s, e, t) {
	let { offset: n, type: i, source: r, end: o } = s,
		l,
		a,
		c = (u, d, g) => t(n + u, d, g);
	switch (i) {
		case "scalar":
			((l = y.PLAIN), (a = $n(r, c)));
			break;
		case "single-quoted-scalar":
			((l = y.QUOTE_SINGLE), (a = _n(r, c)));
			break;
		case "double-quoted-scalar":
			((l = y.QUOTE_DOUBLE), (a = Pn(r, c)));
			break;
		default:
			return (
				t(s, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${i}`),
				{ value: "", type: null, comment: "", range: [n, n + r.length, n + r.length] }
			);
	}
	let p = n + r.length,
		f = ie(o, p, e, t);
	return { value: a, type: l, comment: f.comment, range: [n, p, f.offset] };
});
/** @line 4 */
(function tv(e, t, s) {
	let n,
		i,
		{ offset: r, type: o, source: l, end: a } = e,
		c = (e, t, n) => s(r + e, t, n);
	switch (o) {
		case "scalar":
			((n = R.PLAIN),
				(i = (function (e, t) {
					let s = "";
					switch (e[0]) {
						case "	":
							s = "a tab character";
							break;
						case ",":
							s = "flow indicator character ,";
							break;
						case "%":
							s = "directive indicator character %";
							break;
						case "|":
						case ">":
							s = `block scalar indicator ${e[0]}`;
							break;
						case "@":
						case "`":
							s = `reserved character ${e[0]}`;
					}
					return (s && t(0, "BAD_SCALAR_START", `Plain value cannot start with ${s}`), tS(e));
				})(l, c)));
			break;
		case "single-quoted-scalar":
			((n = R.QUOTE_SINGLE),
				("'" !== l[l.length - 1] || 1 === l.length) &&
					c(l.length, "MISSING_CHAR", "Missing closing 'quote"),
				(i = tS(l.slice(1, -1)).replace(/''/g, "'")));
			break;
		case "double-quoted-scalar":
			((n = R.QUOTE_DOUBLE),
				(i = (function (e, t) {
					let s = "";
					for (let n = 1; n < e.length - 1; ++n) {
						let i = e[n];
						if ("\r" !== i || "\n" !== e[n + 1])
							if ("\n" === i) {
								let { fold: t, offset: i } = (function (e, t) {
									let s = "",
										n = e[t + 1];
									for (
										;
										(" " === n || "	" === n || "\n" === n || "\r" === n) &&
										("\r" !== n || "\n" === e[t + 2]);
									)
										("\n" === n && (s += "\n"), (t += 1), (n = e[t + 1]));
									return (s || (s = " "), { fold: s, offset: t });
								})(e, n);
								((s += t), (n = i));
							} else if ("\\" === i) {
								let i = e[++n],
									r = tE[i];
								if (r) s += r;
								else if ("\n" === i) for (i = e[n + 1]; " " === i || "	" === i;) i = e[++n + 1];
								else if ("\r" === i && "\n" === e[n + 1])
									for (i = e[++n + 1]; " " === i || "	" === i;) i = e[++n + 1];
								else if ("x" === i || "u" === i || "U" === i) {
									let r = "x" === i ? 2 : "u" === i ? 4 : 8;
									((s += (function (e, t, s, n) {
										let i = e.substr(t, s),
											r = i.length === s && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : 0 / 0;
										try {
											return String.fromCodePoint(r);
										} catch {
											let i = e.substr(t - 2, s + 2);
											return (n(t - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${i}`), i);
										}
									})(e, n + 1, r, t)),
										(n += r));
								} else {
									let i = e.substr(n - 1, 2);
									(t(n - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${i}`), (s += i));
								}
							} else if (" " === i || "	" === i) {
								let t = n,
									r = e[n + 1];
								for (; " " === r || "	" === r;) r = e[++n + 1];
								"\n" !== r &&
									("\r" !== r || "\n" !== e[n + 2]) &&
									(s += n > t ? e.slice(t, n + 1) : i);
							} else s += i;
					}
					return (
						('"' !== e[e.length - 1] || 1 === e.length) &&
							t(e.length, "MISSING_CHAR", 'Missing closing "quote'),
						s
					);
				})(l, c)));
			break;
		default:
			return (
				s(e, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${o}`),
				{ value: "", type: null, comment: "", range: [r, r + l.length, r + l.length] }
			);
	}
	let u = r + l.length,
		f = ty(a, u, t, s);
	return { value: i, type: n, comment: f.comment, range: [r, u, f.offset] };
});
/** @line 41 */
(function plainValue(source, onError) {
	let badChar = "";
	switch (source[0]) {
		/* istanbul ignore next should not happen */
		case "	":
			badChar = "a tab character";
			break;
		case ",":
			badChar = "flow indicator character ,";
			break;
		case "%":
			badChar = "directive indicator character %";
			break;
		case "|":
		case ">": {
			badChar = `block scalar indicator ${source[0]}`;
			break;
		}
		case "@":
		case "`": {
			badChar = `reserved character ${source[0]}`;
			break;
		}
	}
	if (badChar) onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
	return unfoldLines(source);
});
/** @line 41 */
(function $n(s, e) {
	let t = "";
	switch (s[0]) {
		case "	":
			t = "a tab character";
			break;
		case ",":
			t = "flow indicator character ,";
			break;
		case "%":
			t = "directive indicator character %";
			break;
		case "|":
		case ">": {
			t = `block scalar indicator ${s[0]}`;
			break;
		}
		case "@":
		case "`": {
			t = `reserved character ${s[0]}`;
			break;
		}
	}
	return (t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Xs(s));
});
/** @line 69 */
(function singleQuotedValue(source, onError) {
	if (source[source.length - 1] !== "'" || source.length === 1)
		onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
	return unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
});
/** @line 69 */
(function _n(s, e) {
	return (
		(s[s.length - 1] !== "'" || s.length === 1) &&
			e(s.length, "MISSING_CHAR", "Missing closing 'quote"),
		Xs(s.slice(1, -1)).replace(/''/g, "'")
	);
});
/** @line 74 */
(function unfoldLines(source) {
	const line = /(.*?)\r?\n/sy;
	let match = line.exec(source);
	if (!match) return source;
	let trimEnd, trimBoth;
	try {
		trimEnd = new RegExp("(?<![ 	])[ 	]+$");
		trimBoth = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
	} catch {
		trimEnd = /[ \t]+$/;
		trimBoth = /^[ \t]+|[ \t]+$/g;
	}
	let res = match[1].replace(trimEnd, "");
	let sep = " ";
	let pos = line.lastIndex;
	while ((match = line.exec(source))) {
		const lm = match[1].replace(trimBoth, "");
		if (lm === "") {
			if (sep === "\n") res += sep;
			else sep = "\n";
		} else {
			res += sep + lm;
			sep = " ";
		}
		pos = line.lastIndex;
	}
	const last = /[ \t]*(.*)/sy;
	last.lastIndex = pos;
	match = last.exec(source);
	return res + sep + (match?.[1] ?? "");
});
/** @line 74 */
(function Xs(s) {
	let e = /(.*?)\r?\n/sy,
		t = e.exec(s);
	if (!t) return s;
	let n, i;
	try {
		((n = new RegExp("(?<![ 	])[ 	]+$")), (i = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g")));
	} catch {
		((n = /[ \t]+$/), (i = /^[ \t]+|[ \t]+$/g));
	}
	let r = t[1].replace(n, ""),
		o = " ",
		l = e.lastIndex;
	for (; (t = e.exec(s));) {
		let c = t[1].replace(i, "");
		(c === ""
			? o ===
				`
`
				? (r += o)
				: (o = `
`)
			: ((r += o + c), (o = " ")),
			(l = e.lastIndex));
	}
	let a = /[ \t]*(.*)/sy;
	return ((a.lastIndex = l), (t = a.exec(s)), r + o + (t?.[1] ?? ""));
});
/** @line 74 */
(function tS(e) {
	let t,
		s,
		n = /(.*?)\r?\n/sy,
		i = n.exec(e);
	if (!i) return e;
	try {
		((t = RegExp("(?<![ 	])[ 	]+$")), (s = RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g")));
	} catch {
		((t = /[ \t]+$/), (s = /^[ \t]+|[ \t]+$/g));
	}
	let r = i[1].replace(t, ""),
		o = " ",
		l = n.lastIndex;
	for (; (i = n.exec(e));) {
		let e = i[1].replace(s, "");
		("" === e ? ("\n" === o ? (r += o) : (o = "\n")) : ((r += o + e), (o = " ")),
			(l = n.lastIndex));
	}
	let a = /[ \t]*(.*)/sy;
	return ((a.lastIndex = l), (i = a.exec(e)), r + o + (i?.[1] ?? ""));
});
/** @line 117 */
(function doubleQuotedValue(source, onError) {
	let res = "";
	for (let i = 1; i < source.length - 1; ++i) {
		const ch = source[i];
		if (ch === "\r" && source[i + 1] === "\n") continue;
		if (ch === "\n") {
			const { fold, offset } = foldNewline(source, i);
			res += fold;
			i = offset;
		} else if (ch === "\\") {
			let next = source[++i];
			const cc = escapeCodes[next];
			if (cc) res += cc;
			else if (next === "\n") {
				next = source[i + 1];
				while (next === " " || next === "	") next = source[++i + 1];
			} else if (next === "\r" && source[i + 1] === "\n") {
				next = source[++i + 1];
				while (next === " " || next === "	") next = source[++i + 1];
			} else if (next === "x" || next === "u" || next === "U") {
				const length = next === "x" ? 2 : next === "u" ? 4 : 8;
				res += parseCharCode(source, i + 1, length, onError);
				i += length;
			} else {
				const raw = source.substr(i - 1, 2);
				onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
				res += raw;
			}
		} else if (ch === " " || ch === "	") {
			const wsStart = i;
			let next = source[i + 1];
			while (next === " " || next === "	") next = source[++i + 1];
			if (next !== "\n" && !(next === "\r" && source[i + 2] === "\n"))
				res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
		} else {
			res += ch;
		}
	}
	if (source[source.length - 1] !== '"' || source.length === 1)
		onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
	return res;
});
/** @line 117 */
(function Pn(s, e) {
	let t = "";
	for (let n = 1; n < s.length - 1; ++n) {
		let i = s[n];
		if (!(
			i === "\r" &&
			s[n + 1] ===
				`
`
		))
			if (
				i ===
				`
`
			) {
				let { fold: r, offset: o } = Mn(s, n);
				((t += r), (n = o));
			} else if (i === "\\") {
				let r = s[++n],
					o = Bn[r];
				if (o) t += o;
				else if (
					r ===
					`
`
				)
					for (r = s[n + 1]; r === " " || r === "	";) r = s[++n + 1];
				else if (
					r === "\r" &&
					s[n + 1] ===
						`
`
				)
					for (r = s[++n + 1]; r === " " || r === "	";) r = s[++n + 1];
				else if (r === "x" || r === "u" || r === "U") {
					let l = r === "x" ? 2 : r === "u" ? 4 : 8;
					((t += Dn(s, n + 1, l, e)), (n += l));
				} else {
					let l = s.substr(n - 1, 2);
					(e(n - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${l}`), (t += l));
				}
			} else if (i === " " || i === "	") {
				let r = n,
					o = s[n + 1];
				for (; o === " " || o === "	";) o = s[++n + 1];
				o !==
					`
` &&
					!(
						o === "\r" &&
						s[n + 2] ===
							`
`
					) &&
					(t += n > r ? s.slice(r, n + 1) : i);
			} else t += i;
	}
	return (
		(s[s.length - 1] !== '"' || s.length === 1) &&
			e(s.length, "MISSING_CHAR", 'Missing closing "quote'),
		t
	);
});
/** @line 177 */
(function foldNewline(source, offset) {
	let fold = "";
	let ch = source[offset + 1];
	while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
		if (ch === "\r" && source[offset + 2] !== "\n") break;
		if (ch === "\n") fold += "\n";
		offset += 1;
		ch = source[offset + 1];
	}
	if (!fold) fold = " ";
	return { fold, offset };
});
/** @line 177 */
(function Mn(s, e) {
	let t = "",
		n = s[e + 1];
	for (
		;
		(n === " " ||
			n === "	" ||
			n ===
				`
` ||
			n === "\r") &&
		!(
			n === "\r" &&
			s[e + 2] !==
				`
`
		);
	)
		(n ===
			`
` &&
			(t += `
`),
			(e += 1),
			(n = s[e + 1]));
	return (t || (t = " "), { fold: t, offset: e });
});
/** @line 212 */
(function parseCharCode(source, offset, length, onError) {
	const cc = source.substr(offset, length);
	const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
	const code = ok ? parseInt(cc, 16) : NaN;
	try {
		return String.fromCodePoint(code);
	} catch {
		const raw = source.substr(offset - 2, length + 2);
		onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
		return raw;
	}
});
/** @line 212 */
(function Dn(s, e, t, n) {
	let i = s.substr(e, t),
		o = i.length === t && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
	try {
		return String.fromCodePoint(o);
	} catch {
		let l = s.substr(e - 2, t + 2);
		return (n(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${l}`), l);
	}
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/resolve-props.js
 * @license ISC
 */
/** @line 1 */
(function resolveProps(
	tokens,
	{ flow, indicator, next, offset, onError, parentIndent, startOnNewline },
) {
	let spaceBefore = false;
	let atNewline = startOnNewline;
	let hasSpace = startOnNewline;
	let comment = "";
	let commentSep = "";
	let hasNewline = false;
	let reqSpace = false;
	let tab = null;
	let anchor = null;
	let tag = null;
	let newlineAfterProp = null;
	let comma = null;
	let found = null;
	let start = null;
	for (const token of tokens) {
		if (reqSpace) {
			if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
				onError(
					token.offset,
					"MISSING_CHAR",
					"Tags and anchors must be separated from the next token by white space",
				);
			reqSpace = false;
		}
		if (tab) {
			if (atNewline && token.type !== "comment" && token.type !== "newline") {
				onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
			}
			tab = null;
		}
		switch (token.type) {
			case "space":
				if (
					!flow &&
					(indicator !== "doc-start" || next?.type !== "flow-collection") &&
					token.source.includes("	")
				) {
					tab = token;
				}
				hasSpace = true;
				break;
			case "comment": {
				if (!hasSpace)
					onError(
						token,
						"MISSING_CHAR",
						"Comments must be separated from other tokens by white space characters",
					);
				const cb = token.source.substring(1) || " ";
				if (!comment) comment = cb;
				else comment += commentSep + cb;
				commentSep = "";
				atNewline = false;
				break;
			}
			case "newline":
				if (atNewline) {
					if (comment) comment += token.source;
					else if (!found || indicator !== "seq-item-ind") spaceBefore = true;
				} else commentSep += token.source;
				atNewline = true;
				hasNewline = true;
				if (anchor || tag) newlineAfterProp = token;
				hasSpace = true;
				break;
			case "anchor":
				if (anchor) onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
				if (token.source.endsWith(":"))
					onError(
						token.offset + token.source.length - 1,
						"BAD_ALIAS",
						"Anchor ending in : is ambiguous",
						true,
					);
				anchor = token;
				start ?? (start = token.offset);
				atNewline = false;
				hasSpace = false;
				reqSpace = true;
				break;
			case "tag": {
				if (tag) onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
				tag = token;
				start ?? (start = token.offset);
				atNewline = false;
				hasSpace = false;
				reqSpace = true;
				break;
			}
			case indicator:
				if (anchor || tag)
					onError(
						token,
						"BAD_PROP_ORDER",
						`Anchors and tags must be after the ${token.source} indicator`,
					);
				if (found)
					onError(
						token,
						"UNEXPECTED_TOKEN",
						`Unexpected ${token.source} in ${flow ?? "collection"}`,
					);
				found = token;
				atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
				hasSpace = false;
				break;
			case "comma":
				if (flow) {
					if (comma) onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
					comma = token;
					atNewline = false;
					hasSpace = false;
					break;
				}
			// else fallthrough
			default:
				onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
				atNewline = false;
				hasSpace = false;
		}
	}
	const last = tokens[tokens.length - 1];
	const end = last ? last.offset + last.source.length : offset;
	if (
		reqSpace &&
		next &&
		next.type !== "space" &&
		next.type !== "newline" &&
		next.type !== "comma" &&
		(next.type !== "scalar" || next.source !== "")
	) {
		onError(
			next.offset,
			"MISSING_CHAR",
			"Tags and anchors must be separated from the next token by white space",
		);
	}
	if (
		tab &&
		((atNewline && tab.indent <= parentIndent) ||
			next?.type === "block-map" ||
			next?.type === "block-seq")
	)
		onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
	return {
		comma,
		found,
		spaceBefore,
		comment,
		hasNewline,
		anchor,
		tag,
		newlineAfterProp,
		end,
		start: start ?? end,
	};
});
/** @line 1 */
(function ne(
	s,
	{ flow: e, indicator: t, next: n, offset: i, onError: r, parentIndent: o, startOnNewline: l },
) {
	let a = !1,
		c = l,
		p = l,
		f = "",
		u = "",
		d = !1,
		g = !1,
		h = null,
		m = null,
		w = null,
		S = null,
		k = null,
		N = null,
		O = null;
	for (let b of s)
		switch (
			(g &&
				(b.type !== "space" &&
					b.type !== "newline" &&
					b.type !== "comma" &&
					r(
						b.offset,
						"MISSING_CHAR",
						"Tags and anchors must be separated from the next token by white space",
					),
				(g = !1)),
			h &&
				(c &&
					b.type !== "comment" &&
					b.type !== "newline" &&
					r(h, "TAB_AS_INDENT", "Tabs are not allowed as indentation"),
				(h = null)),
			b.type)
		) {
			case "space":
				(!e &&
					(t !== "doc-start" || n?.type !== "flow-collection") &&
					b.source.includes("	") &&
					(h = b),
					(p = !0));
				break;
			case "comment": {
				p ||
					r(
						b,
						"MISSING_CHAR",
						"Comments must be separated from other tokens by white space characters",
					);
				let _ = b.source.substring(1) || " ";
				(f ? (f += u + _) : (f = _), (u = ""), (c = !1));
				break;
			}
			case "newline":
				(c ? (f ? (f += b.source) : (!N || t !== "seq-item-ind") && (a = !0)) : (u += b.source),
					(c = !0),
					(d = !0),
					(m || w) && (S = b),
					(p = !0));
				break;
			case "anchor":
				(m && r(b, "MULTIPLE_ANCHORS", "A node can have at most one anchor"),
					b.source.endsWith(":") &&
						r(b.offset + b.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", !0),
					(m = b),
					O ?? (O = b.offset),
					(c = !1),
					(p = !1),
					(g = !0));
				break;
			case "tag": {
				(w && r(b, "MULTIPLE_TAGS", "A node can have at most one tag"),
					(w = b),
					O ?? (O = b.offset),
					(c = !1),
					(p = !1),
					(g = !0));
				break;
			}
			case t:
				((m || w) &&
					r(b, "BAD_PROP_ORDER", `Anchors and tags must be after the ${b.source} indicator`),
					N && r(b, "UNEXPECTED_TOKEN", `Unexpected ${b.source} in ${e ?? "collection"}`),
					(N = b),
					(c = t === "seq-item-ind" || t === "explicit-key-ind"),
					(p = !1));
				break;
			case "comma":
				if (e) {
					(k && r(b, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), (k = b), (c = !1), (p = !1));
					break;
				}
			default:
				(r(b, "UNEXPECTED_TOKEN", `Unexpected ${b.type} token`), (c = !1), (p = !1));
		}
	let E = s[s.length - 1],
		C = E ? E.offset + E.source.length : i;
	return (
		g &&
			n &&
			n.type !== "space" &&
			n.type !== "newline" &&
			n.type !== "comma" &&
			(n.type !== "scalar" || n.source !== "") &&
			r(
				n.offset,
				"MISSING_CHAR",
				"Tags and anchors must be separated from the next token by white space",
			),
		h &&
			((c && h.indent <= o) || n?.type === "block-map" || n?.type === "block-seq") &&
			r(h, "TAB_AS_INDENT", "Tabs are not allowed as indentation"),
		{
			comma: k,
			found: N,
			spaceBefore: a,
			comment: f,
			hasNewline: d,
			anchor: m,
			tag: w,
			newlineAfterProp: S,
			end: C,
			start: O ?? C,
		}
	);
});
/** @line 1 */
(function tf(
	e,
	{ flow: t, indicator: s, next: n, offset: i, onError: r, parentIndent: o, startOnNewline: l },
) {
	let a = !1,
		c = l,
		u = l,
		f = "",
		h = "",
		d = !1,
		p = !1,
		m = null,
		y = null,
		g = null,
		b = null,
		k = null,
		w = null,
		v = null;
	for (let i of e)
		switch (
			(p &&
				("space" !== i.type &&
					"newline" !== i.type &&
					"comma" !== i.type &&
					r(
						i.offset,
						"MISSING_CHAR",
						"Tags and anchors must be separated from the next token by white space",
					),
				(p = !1)),
			m &&
				(c &&
					"comment" !== i.type &&
					"newline" !== i.type &&
					r(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"),
				(m = null)),
			i.type)
		) {
			case "space":
				(!t &&
					("doc-start" !== s || n?.type !== "flow-collection") &&
					i.source.includes("	") &&
					(m = i),
					(u = !0));
				break;
			case "comment": {
				u ||
					r(
						i,
						"MISSING_CHAR",
						"Comments must be separated from other tokens by white space characters",
					);
				let e = i.source.substring(1) || " ";
				(f ? (f += h + e) : (f = e), (h = ""), (c = !1));
				break;
			}
			case "newline":
				(c ? (f ? (f += i.source) : (w && "seq-item-ind" === s) || (a = !0)) : (h += i.source),
					(c = !0),
					(d = !0),
					(y || g) && (b = i),
					(u = !0));
				break;
			case "anchor":
				(y && r(i, "MULTIPLE_ANCHORS", "A node can have at most one anchor"),
					i.source.endsWith(":") &&
						r(i.offset + i.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", !0),
					(y = i),
					v ?? (v = i.offset),
					(c = !1),
					(u = !1),
					(p = !0));
				break;
			case "tag":
				(g && r(i, "MULTIPLE_TAGS", "A node can have at most one tag"),
					(g = i),
					v ?? (v = i.offset),
					(c = !1),
					(u = !1),
					(p = !0));
				break;
			case s:
				((y || g) &&
					r(i, "BAD_PROP_ORDER", `Anchors and tags must be after the ${i.source} indicator`),
					w && r(i, "UNEXPECTED_TOKEN", `Unexpected ${i.source} in ${t ?? "collection"}`),
					(w = i),
					(c = "seq-item-ind" === s || "explicit-key-ind" === s),
					(u = !1));
				break;
			case "comma":
				if (t) {
					(k && r(i, "UNEXPECTED_TOKEN", `Unexpected , in ${t}`), (k = i), (c = !1), (u = !1));
					break;
				}
			default:
				(r(i, "UNEXPECTED_TOKEN", `Unexpected ${i.type} token`), (c = !1), (u = !1));
		}
	let S = e[e.length - 1],
		E = S ? S.offset + S.source.length : i;
	return (
		p &&
			n &&
			"space" !== n.type &&
			"newline" !== n.type &&
			"comma" !== n.type &&
			("scalar" !== n.type || "" !== n.source) &&
			r(
				n.offset,
				"MISSING_CHAR",
				"Tags and anchors must be separated from the next token by white space",
			),
		m &&
			((c && m.indent <= o) || n?.type === "block-map" || n?.type === "block-seq") &&
			r(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"),
		{
			comma: k,
			found: w,
			spaceBefore: a,
			comment: f,
			hasNewline: d,
			anchor: y,
			tag: g,
			newlineAfterProp: b,
			end: E,
			start: v ?? E,
		}
	);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/util-contains-newline.js
 * @license ISC
 */
/** @line 1 */
(function containsNewline(key) {
	if (!key) return null;
	switch (key.type) {
		case "alias":
		case "scalar":
		case "double-quoted-scalar":
		case "single-quoted-scalar":
			if (key.source.includes("\n")) return true;
			if (key.end) {
				for (const st of key.end) if (st.type === "newline") return true;
			}
			return false;
		case "flow-collection":
			for (const it of key.items) {
				for (const st of it.start) if (st.type === "newline") return true;
				if (it.sep) {
					for (const st of it.sep) if (st.type === "newline") return true;
				}
				if (containsNewline(it.key) || containsNewline(it.value)) return true;
			}
			return false;
		default:
			return true;
	}
});
/** @line 1 */
(function me(s) {
	if (!s) return null;
	switch (s.type) {
		case "alias":
		case "scalar":
		case "double-quoted-scalar":
		case "single-quoted-scalar":
			if (
				s.source.includes(`
`)
			)
				return !0;
			if (s.end) {
				for (let e of s.end) if (e.type === "newline") return !0;
			}
			return !1;
		case "flow-collection":
			for (let e of s.items) {
				for (let t of e.start) if (t.type === "newline") return !0;
				if (e.sep) {
					for (let t of e.sep) if (t.type === "newline") return !0;
				}
				if (me(e.key) || me(e.value)) return !0;
			}
			return !1;
		default:
			return !0;
	}
});
/** @line 1 */
(function th(e) {
	if (!e) return null;
	switch (e.type) {
		case "alias":
		case "scalar":
		case "double-quoted-scalar":
		case "single-quoted-scalar":
			if (e.source.includes("\n")) return !0;
			if (e.end) {
				for (let t of e.end) if ("newline" === t.type) return !0;
			}
			return !1;
		case "flow-collection":
			for (let t of e.items) {
				for (let e of t.start) if ("newline" === e.type) return !0;
				if (t.sep) {
					for (let e of t.sep) if ("newline" === e.type) return !0;
				}
				if (th(t.key) || th(t.value)) return !0;
			}
			return !1;
		default:
			return !0;
	}
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/util-empty-scalar-position.js
 * @license ISC
 */
/** @line 1 */
(function emptyScalarPosition(offset, before, pos) {
	if (before) {
		pos ?? (pos = before.length);
		for (let i = pos - 1; i >= 0; --i) {
			let st = before[i];
			switch (st.type) {
				case "space":
				case "comment":
				case "newline":
					offset -= st.source.length;
					continue;
			}
			st = before[++i];
			while (st?.type === "space") {
				offset += st.source.length;
				st = before[++i];
			}
			break;
		}
	}
	return offset;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/util-flow-indent-check.js
 * @license ISC
 */
/** @line 3 */
(function flowIndentCheck(indent, fc, onError) {
	if (fc?.type === "flow-collection") {
		const end = fc.end[0];
		if (
			end.indent === indent &&
			(end.source === "]" || end.source === "}") &&
			containsNewline(fc)
		) {
			const msg = "Flow end indicator should be more indented than parent";
			onError(end, "BAD_INDENT", msg, true);
		}
	}
});
/** @line 3 */
(function He(s, e, t) {
	if (e?.type === "flow-collection") {
		let n = e.end[0];
		n.indent === s &&
			(n.source === "]" || n.source === "}") &&
			me(e) &&
			t(n, "BAD_INDENT", "Flow end indicator should be more indented than parent", !0);
	}
});
/** @line 3 */
(function td(e, t, s) {
	if (t?.type === "flow-collection") {
		let n = t.end[0];
		n.indent === e &&
			("]" === n.source || "}" === n.source) &&
			th(t) &&
			s(n, "BAD_INDENT", "Flow end indicator should be more indented than parent", !0);
	}
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/compose/util-map-includes.js
 * @license ISC
 */
/** @line 3 */
(function mapIncludes(ctx, items, search) {
	const { uniqueKeys } = ctx.options;
	if (uniqueKeys === false) return false;
	const isEqual =
		typeof uniqueKeys === "function"
			? uniqueKeys
			: (a, b) => a === b || (isScalar(a) && isScalar(b) && a.value === b.value);
	return items.some((pair) => isEqual(pair.key, search));
});
/** @line 3 */
(function vt(s, e, t) {
	let { uniqueKeys: n } = s.options;
	if (n === !1) return !1;
	let i = typeof n == "function" ? n : (r, o) => r === o || (A(r) && A(o) && r.value === o.value);
	return e.some((r) => i(r.key, t));
});
/** @line 3 */
(function tp(e, t, s) {
	let { uniqueKeys: n } = e.options;
	if (!1 === n) return !1;
	let i = "function" == typeof n ? n : (e, t) => e === t || (y(e) && y(t) && e.value === t.value);
	return t.some((e) => i(e.key, s));
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/doc/Document.js
 * @license ISC
 */
/** @line 14 */
({
	method(value, replacer, options) {
		this.commentBefore = null;
		this.comment = null;
		this.errors = [];
		this.warnings = [];
		Object.defineProperty(this, NODE_TYPE, { value: DOC });
		let _replacer = null;
		if (typeof replacer === "function" || Array.isArray(replacer)) {
			_replacer = replacer;
		} else if (options === void 0 && replacer) {
			options = replacer;
			replacer = void 0;
		}
		const opt = Object.assign(
			{
				intAsBigInt: false,
				keepSourceTokens: false,
				logLevel: "warn",
				prettyErrors: true,
				strict: true,
				stringKeys: false,
				uniqueKeys: true,
				version: "1.2",
			},
			options,
		);
		this.options = opt;
		let { version } = opt;
		if (options?._directives) {
			this.directives = options._directives.atDocument();
			if (this.directives.yaml.explicit) version = this.directives.yaml.version;
		} else this.directives = new Directives({ version });
		this.setSchema(version, options);
		this.contents = value === void 0 ? null : this.createNode(value, _replacer, options);
	},
});
/** @line 14 */
({
	method(e, t, n) {
		((this.commentBefore = null),
			(this.comment = null),
			(this.errors = []),
			(this.warnings = []),
			Object.defineProperty(this, K, { value: st }));
		let i = null;
		typeof t == "function" || Array.isArray(t)
			? (i = t)
			: n === void 0 && t && ((n = t), (t = void 0));
		let r = Object.assign(
			{
				intAsBigInt: !1,
				keepSourceTokens: !1,
				logLevel: "warn",
				prettyErrors: !0,
				strict: !0,
				stringKeys: !1,
				uniqueKeys: !0,
				version: "1.2",
			},
			n,
		);
		this.options = r;
		let { version: o } = r;
		(n?._directives
			? ((this.directives = n._directives.atDocument()),
				this.directives.yaml.explicit && (o = this.directives.yaml.version))
			: (this.directives = new te({ version: o })),
			this.setSchema(o, n),
			(this.contents = e === void 0 ? null : this.createNode(e, i, n)));
	},
});
/** @line 14 */
({
	method(e, t, s) {
		((this.commentBefore = null),
			(this.comment = null),
			(this.errors = []),
			(this.warnings = []),
			Object.defineProperty(this, f, { value: o }));
		let n = null;
		"function" == typeof t || Array.isArray(t)
			? (n = t)
			: void 0 === s && t && ((s = t), (t = void 0));
		let i = Object.assign(
			{
				intAsBigInt: !1,
				keepSourceTokens: !1,
				logLevel: "warn",
				prettyErrors: !0,
				strict: !0,
				stringKeys: !1,
				uniqueKeys: !0,
				version: "1.2",
			},
			s,
		);
		this.options = i;
		let { version: r } = i;
		(s?._directives
			? ((this.directives = s._directives.atDocument()),
				this.directives.yaml.explicit && (r = this.directives.yaml.version))
			: (this.directives = new _({ version: r })),
			this.setSchema(r, s),
			(this.contents = void 0 === e ? null : this.createNode(e, n, s)));
	},
});
/** @line 61 */
({
	method() {
		const copy = Object.create(_Document.prototype, {
			[NODE_TYPE]: { value: DOC },
		});
		copy.commentBefore = this.commentBefore;
		copy.comment = this.comment;
		copy.errors = this.errors.slice();
		copy.warnings = this.warnings.slice();
		copy.options = Object.assign({}, this.options);
		if (this.directives) copy.directives = this.directives.clone();
		copy.schema = this.schema.clone();
		copy.contents = isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
		if (this.range) copy.range = this.range.slice();
		return copy;
	},
});
/** @line 61 */
({
	method() {
		let e = Object.create(s.prototype, { [K]: { value: st } });
		return (
			(e.commentBefore = this.commentBefore),
			(e.comment = this.comment),
			(e.errors = this.errors.slice()),
			(e.warnings = this.warnings.slice()),
			(e.options = Object.assign({}, this.options)),
			this.directives && (e.directives = this.directives.clone()),
			(e.schema = this.schema.clone()),
			(e.contents = I(this.contents) ? this.contents.clone(e.schema) : this.contents),
			this.range && (e.range = this.range.slice()),
			e
		);
	},
});
/** @line 100 */
({
	method(node, name) {
		if (!node.anchor) {
			const prev = anchorNames(this);
			node.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
				!name || prev.has(name) ? findNewAnchor(name || "a", prev) : name;
		}
		return new Alias(node.anchor);
	},
});
/** @line 109 */
({
	method(value, replacer, options) {
		let _replacer = void 0;
		if (typeof replacer === "function") {
			value = replacer.call({ "": value }, "", value);
			_replacer = replacer;
		} else if (Array.isArray(replacer)) {
			const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
			const asStr = replacer.filter(keyToStr).map(String);
			if (asStr.length > 0) replacer = replacer.concat(asStr);
			_replacer = replacer;
		} else if (options === void 0 && replacer) {
			options = replacer;
			replacer = void 0;
		}
		const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } =
			options ?? {};
		const { onAnchor, setAnchors, sourceObjects } = createNodeAnchors(
			this,
			// eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
			anchorPrefix || "a",
		);
		const ctx = {
			aliasDuplicateObjects: aliasDuplicateObjects ?? true,
			keepUndefined: keepUndefined ?? false,
			onAnchor,
			onTagObj,
			replacer: _replacer,
			schema: this.schema,
			sourceObjects,
		};
		const node = createNode(value, tag, ctx);
		if (flow && isCollection(node)) node.flow = true;
		setAnchors();
		return node;
	},
});
/** @line 109 */
({
	method(e, t, n) {
		let i;
		if (typeof t == "function") ((e = t.call({ "": e }, "", e)), (i = t));
		else if (Array.isArray(t)) {
			let m = (S) => typeof S == "number" || S instanceof String || S instanceof Number,
				w = t.filter(m).map(String);
			(w.length > 0 && (t = t.concat(w)), (i = t));
		} else n === void 0 && t && ((n = t), (t = void 0));
		let {
				aliasDuplicateObjects: r,
				anchorPrefix: o,
				flow: l,
				keepUndefined: a,
				onTagObj: c,
				tag: p,
			} = n ?? {},
			{ onAnchor: f, setAnchors: u, sourceObjects: d } = Os(this, o || "a"),
			g = {
				aliasDuplicateObjects: r ?? !0,
				keepUndefined: a ?? !1,
				onAnchor: f,
				onTagObj: c,
				replacer: i,
				schema: this.schema,
				sourceObjects: d,
			},
			h = oe(e, p, g);
		return (l && L(h) && (h.flow = !0), u(), h);
	},
});
/** @line 149 */
({
	method(key, value, options = {}) {
		const k = this.createNode(key, null, options);
		const v = this.createNode(value, null, options);
		return new Pair(k, v);
	},
});
/** @line 165 */
({
	method(path) {
		if (isEmptyPath(path)) {
			if (this.contents == null) return false;
			this.contents = null;
			return true;
		}
		return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
	},
});
/** @line 165 */
({
	method(e) {
		return ve(e)
			? this.contents == null
				? !1
				: ((this.contents = null), !0)
			: De(this.contents)
				? this.contents.deleteIn(e)
				: !1;
	},
});
/** @line 165 */
({
	method(e) {
		return V(e)
			? null != this.contents && ((this.contents = null), !0)
			: !!to(this.contents) && this.contents.deleteIn(e);
	},
});
/** @line 192 */
({
	method(path, keepScalar) {
		if (isEmptyPath(path))
			return !keepScalar && isScalar(this.contents) ? this.contents.value : this.contents;
		return isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : void 0;
	},
});
/** @line 192 */
({
	method(e, t) {
		return ve(e)
			? !t && A(this.contents)
				? this.contents.value
				: this.contents
			: L(this.contents)
				? this.contents.getIn(e, t)
				: void 0;
	},
});
/** @line 219 */
({
	method(key, value) {
		if (this.contents == null) {
			this.contents = collectionFromPath(this.schema, [key], value);
		} else if (assertCollection(this.contents)) {
			this.contents.set(key, value);
		}
	},
});
/** @line 219 */
({
	method(e, t) {
		this.contents == null
			? (this.contents = qe(this.schema, [e], t))
			: De(this.contents) && this.contents.set(e, t);
	},
});
/** @line 219 */
({
	method(e, t) {
		null == this.contents
			? (this.contents = J(this.schema, [e], t))
			: to(this.contents) && this.contents.set(e, t);
	},
});
/** @line 232 */
({
	method(path, value) {
		if (isEmptyPath(path)) {
			this.contents = value;
		} else if (this.contents == null) {
			this.contents = collectionFromPath(this.schema, Array.from(path), value);
		} else if (assertCollection(this.contents)) {
			this.contents.setIn(path, value);
		}
	},
});
/** @line 232 */
({
	method(e, t) {
		ve(e)
			? (this.contents = t)
			: this.contents == null
				? (this.contents = qe(this.schema, Array.from(e), t))
				: De(this.contents) && this.contents.setIn(e, t);
	},
});
/** @line 232 */
({
	method(e, t) {
		V(e)
			? (this.contents = t)
			: null == this.contents
				? (this.contents = J(this.schema, Array.from(e), t))
				: to(this.contents) && this.contents.setIn(e, t);
	},
});
/** @line 252 */
({
	method(version, options = {}) {
		if (typeof version === "number") version = String(version);
		let opt;
		switch (version) {
			case "1.1":
				if (this.directives) this.directives.yaml.version = "1.1";
				else this.directives = new Directives({ version: "1.1" });
				opt = { resolveKnownTags: false, schema: "yaml-1.1" };
				break;
			case "1.2":
			case "next":
				if (this.directives) this.directives.yaml.version = version;
				else this.directives = new Directives({ version });
				opt = { resolveKnownTags: true, schema: "core" };
				break;
			case null:
				if (this.directives) delete this.directives;
				opt = null;
				break;
			default: {
				const sv = JSON.stringify(version);
				throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
			}
		}
		if (options.schema instanceof Object) this.schema = options.schema;
		else if (opt) this.schema = new Schema(Object.assign(opt, options));
		else throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
	},
});
/** @line 252 */
({
	method(e, t = {}) {
		typeof e == "number" && (e = String(e));
		let n;
		switch (e) {
			case "1.1":
				(this.directives
					? (this.directives.yaml.version = "1.1")
					: (this.directives = new te({ version: "1.1" })),
					(n = { resolveKnownTags: !1, schema: "yaml-1.1" }));
				break;
			case "1.2":
			case "next":
				(this.directives
					? (this.directives.yaml.version = e)
					: (this.directives = new te({ version: e })),
					(n = { resolveKnownTags: !0, schema: "core" }));
				break;
			case null:
				(this.directives && delete this.directives, (n = null));
				break;
			default: {
				let i = JSON.stringify(e);
				throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${i}`);
			}
		}
		if (t.schema instanceof Object) this.schema = t.schema;
		else if (n) this.schema = new Se(Object.assign(n, t));
		else throw new Error("With a null YAML version, the { schema: Schema } option is required");
	},
});
/** @line 252 */
({
	method(e, t = {}) {
		let s;
		switch (("number" == typeof e && (e = String(e)), e)) {
			case "1.1":
				(this.directives
					? (this.directives.yaml.version = "1.1")
					: (this.directives = new _({ version: "1.1" })),
					(s = { resolveKnownTags: !1, schema: "yaml-1.1" }));
				break;
			case "1.2":
			case "next":
				(this.directives
					? (this.directives.yaml.version = e)
					: (this.directives = new _({ version: e })),
					(s = { resolveKnownTags: !0, schema: "core" }));
				break;
			case null:
				(this.directives && delete this.directives, (s = null));
				break;
			default: {
				let t = JSON.stringify(e);
				throw Error(`Expected '1.1', '1.2' or null as first argument, but found: ${t}`);
			}
		}
		if (t.schema instanceof Object) this.schema = t.schema;
		else if (s) this.schema = new ti(Object.assign(s, t));
		else throw Error("With a null YAML version, the { schema: Schema } option is required");
	},
});
/** @line 291 */
({
	method({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
		const ctx = {
			anchors: /* @__PURE__ */ new Map(),
			doc: this,
			keep: !json,
			mapAsMap: mapAsMap === true,
			mapKeyWarned: false,
			maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100,
		};
		const res = toJS(this.contents, jsonArg ?? "", ctx);
		if (typeof onAnchor === "function")
			for (const { count, res: res2 } of ctx.anchors.values()) onAnchor(res2, count);
		return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
	},
});
/** @line 291 */
({
	method({ json: e, jsonArg: t, mapAsMap: n, maxAliasCount: i, onAnchor: r, reviver: o } = {}) {
		let l = {
				anchors: new Map(),
				doc: this,
				keep: !e,
				mapAsMap: n === !0,
				mapKeyWarned: !1,
				maxAliasCount: typeof i == "number" ? i : 100,
			},
			a = M(this.contents, t ?? "", l);
		if (typeof r == "function") for (let { count: c, res: p } of l.anchors.values()) r(p, c);
		return typeof o == "function" ? fe(o, { "": a }, "", a) : a;
	},
});
/** @line 291 */
({
	method({ json: e, jsonArg: t, mapAsMap: s, maxAliasCount: n, onAnchor: i, reviver: r } = {}) {
		let o = {
				anchors: new Map(),
				doc: this,
				keep: !e,
				mapAsMap: !0 === s,
				mapKeyWarned: !1,
				maxAliasCount: "number" == typeof n ? n : 100,
			},
			l = D(this.contents, t ?? "", o);
		if ("function" == typeof i) for (let { count: e, res: t } of o.anchors.values()) i(t, e);
		return "function" == typeof r ? j(r, { "": l }, "", l) : l;
	},
});
/** @line 318 */
({
	method(options = {}) {
		if (this.errors.length > 0) throw new Error("Document with errors cannot be stringified");
		if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
			const s = JSON.stringify(options.indent);
			throw new Error(`"indent" option must be a positive integer, not ${s}`);
		}
		return stringifyDocument(this, options);
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/doc/anchors.js
 * @license ISC
 */
/** @line 9 */
(function anchorIsValid(anchor) {
	if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
		const sa = JSON.stringify(anchor);
		const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
		throw new Error(msg);
	}
	return true;
});
/** @line 9 */
(function it(s) {
	if (/[\x00-\x19\s,[\]{}]/.test(s)) {
		let t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(s)}`;
		throw new Error(t);
	}
	return !0;
});
/** @line 9 */
(function M(e) {
	if (/[\x00-\x19\s,[\]{}]/.test(e)) {
		let t = JSON.stringify(e);
		throw Error(`Anchor must not contain whitespace or control characters: ${t}`);
	}
	return !0;
});
/** @line 17 */
(function anchorNames(root) {
	const anchors = /* @__PURE__ */ new Set();
	visit(root, {
		Value(_key, node) {
			if (node.anchor) anchors.add(node.anchor);
		},
	});
	return anchors;
});
/** @line 17 */
(function Ut(s) {
	let e = new Set();
	return (
		J(s, {
			Value(t, n) {
				n.anchor && e.add(n.anchor);
			},
		}),
		e
	);
});
/** @line 28 */
(function findNewAnchor(prefix, exclude) {
	for (let i = 1; true; ++i) {
		const name = `${prefix}${i}`;
		if (!exclude.has(name)) return name;
	}
});
/** @line 28 */
(function Vt(s, e) {
	for (let t = 1; ; ++t) {
		let n = `${s}${t}`;
		if (!e.has(n)) return n;
	}
});
/** @line 35 */
(function createNodeAnchors(doc, prefix) {
	const aliasObjects = [];
	const sourceObjects = /* @__PURE__ */ new Map();
	let prevAnchors = null;
	return {
		onAnchor: (source) => {
			aliasObjects.push(source);
			prevAnchors ?? (prevAnchors = anchorNames(doc));
			const anchor = findNewAnchor(prefix, prevAnchors);
			prevAnchors.add(anchor);
			return anchor;
		},
		/**
		 * With circular references, the source node is only resolved after all
		 * of its child nodes are. This is why anchors are set only after all of
		 * the nodes have been created.
		 */
		setAnchors: () => {
			for (const source of aliasObjects) {
				const ref = sourceObjects.get(source);
				if (
					typeof ref === "object" &&
					ref.anchor &&
					(isScalar(ref.node) || isCollection(ref.node))
				) {
					ref.node.anchor = ref.anchor;
				} else {
					const error = new Error("Failed to resolve repeated object (this should not happen)");
					error.source = source;
					throw error;
				}
			}
		},
		sourceObjects,
	};
});
/** @line 35 */
(function Os(s, e) {
	let t = [],
		n = new Map(),
		i = null;
	return {
		onAnchor: (r) => {
			(t.push(r), i ?? (i = Ut(s)));
			let o = Vt(e, i);
			return (i.add(o), o);
		},
		setAnchors: () => {
			for (let r of t) {
				let o = n.get(r);
				if (typeof o == "object" && o.anchor && (A(o.node) || L(o.node))) o.node.anchor = o.anchor;
				else {
					let l = new Error("Failed to resolve repeated object (this should not happen)");
					throw ((l.source = r), l);
				}
			}
		},
		sourceObjects: n,
	};
});
/** @line 40 */
(source) => {
	aliasObjects.push(source);
	prevAnchors ?? (prevAnchors = anchorNames(doc));
	const anchor = findNewAnchor(prefix, prevAnchors);
	prevAnchors.add(anchor);
	return anchor;
};
/** @line 40 */
(r) => {
	(t.push(r), i ?? (i = Ut(s)));
	let o = Vt(e, i);
	return (i.add(o), o);
};
/** @line 52 */
() => {
	for (const source of aliasObjects) {
		const ref = sourceObjects.get(source);
		if (typeof ref === "object" && ref.anchor && (isScalar(ref.node) || isCollection(ref.node))) {
			ref.node.anchor = ref.anchor;
		} else {
			const error = new Error("Failed to resolve repeated object (this should not happen)");
			error.source = source;
			throw error;
		}
	}
};
/** @line 52 */
() => {
	for (let r of t) {
		let o = n.get(r);
		if (typeof o == "object" && o.anchor && (A(o.node) || L(o.node))) o.node.anchor = o.anchor;
		else {
			let l = new Error("Failed to resolve repeated object (this should not happen)");
			throw ((l.source = r), l);
		}
	}
};
/** @line 52 */
() => {
	for (let e of o) {
		let t = l.get(e);
		if ("object" == typeof t && t.anchor && (y(t.node) || b(t.node))) t.node.anchor = t.anchor;
		else {
			let t = Error("Failed to resolve repeated object (this should not happen)");
			throw ((t.source = e), t);
		}
	}
};
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/doc/applyReviver.js
 * @license ISC
 */
/** @line 8 */
(function applyReviver(reviver, obj, key, val) {
	if (val && typeof val === "object") {
		if (Array.isArray(val)) {
			for (let i = 0, len = val.length; i < len; ++i) {
				const v0 = val[i];
				const v1 = applyReviver(reviver, val, String(i), v0);
				if (v1 === void 0) delete val[i];
				else if (v1 !== v0) val[i] = v1;
			}
		} else if (val instanceof Map) {
			for (const k of Array.from(val.keys())) {
				const v0 = val.get(k);
				const v1 = applyReviver(reviver, val, k, v0);
				if (v1 === void 0) val.delete(k);
				else if (v1 !== v0) val.set(k, v1);
			}
		} else if (val instanceof Set) {
			for (const v0 of Array.from(val)) {
				const v1 = applyReviver(reviver, val, v0, v0);
				if (v1 === void 0) val.delete(v0);
				else if (v1 !== v0) {
					val.delete(v0);
					val.add(v1);
				}
			}
		} else {
			for (const [k, v0] of Object.entries(val)) {
				const v1 = applyReviver(reviver, val, k, v0);
				if (v1 === void 0) delete val[k];
				else if (v1 !== v0) val[k] = v1;
			}
		}
	}
	return reviver.call(obj, key, val);
});
/** @line 8 */
(function fe(s, e, t, n) {
	if (n && typeof n == "object")
		if (Array.isArray(n))
			for (let i = 0, r = n.length; i < r; ++i) {
				let o = n[i],
					l = fe(s, n, String(i), o);
				l === void 0 ? delete n[i] : l !== o && (n[i] = l);
			}
		else if (n instanceof Map)
			for (let i of Array.from(n.keys())) {
				let r = n.get(i),
					o = fe(s, n, i, r);
				o === void 0 ? n.delete(i) : o !== r && n.set(i, o);
			}
		else if (n instanceof Set)
			for (let i of Array.from(n)) {
				let r = fe(s, n, i, i);
				r === void 0 ? n.delete(i) : r !== i && (n.delete(i), n.add(r));
			}
		else
			for (let [i, r] of Object.entries(n)) {
				let o = fe(s, n, i, r);
				o === void 0 ? delete n[i] : o !== r && (n[i] = o);
			}
	return s.call(e, t, n);
});
/** @line 8 */
(function j(e, t, s, n) {
	if (n && "object" == typeof n)
		if (Array.isArray(n))
			for (let t = 0, s = n.length; t < s; ++t) {
				let s = n[t],
					i = j(e, n, String(t), s);
				void 0 === i ? delete n[t] : i !== s && (n[t] = i);
			}
		else if (n instanceof Map)
			for (let t of Array.from(n.keys())) {
				let s = n.get(t),
					i = j(e, n, t, s);
				void 0 === i ? n.delete(t) : i !== s && n.set(t, i);
			}
		else if (n instanceof Set)
			for (let t of Array.from(n)) {
				let s = j(e, n, t, t);
				void 0 === s ? n.delete(t) : s !== t && (n.delete(t), n.add(s));
			}
		else
			for (let [t, s] of Object.entries(n)) {
				let i = j(e, n, t, s);
				void 0 === i ? delete n[t] : i !== s && (n[t] = i);
			}
	return e.call(t, s, n);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/doc/createNode.js
 * @license ISC
 */
/** @line 6 */
(function findTagObject(value, tagName, tags) {
	if (tagName) {
		const match = tags.filter((t) => t.tag === tagName);
		const tagObj = match.find((t) => !t.format) ?? match[0];
		if (!tagObj) throw new Error(`Tag ${tagName} not found`);
		return tagObj;
	}
	return tags.find((t) => t.identify?.(value) && !t.format);
});
/** @line 6 */
(function bn(s, e, t) {
	if (e) {
		let n = t.filter((r) => r.tag === e),
			i = n.find((r) => !r.format) ?? n[0];
		if (!i) throw new Error(`Tag ${e} not found`);
		return i;
	}
	return t.find((n) => n.identify?.(s) && !n.format);
});
/** @line 16 */
(function createNode(value, tagName, ctx) {
	if (isDocument(value)) value = value.contents;
	if (isNode(value)) return value;
	if (isPair(value)) {
		const map2 = ctx.schema[MAP].createNode?.(ctx.schema, null, ctx);
		map2.items.push(value);
		return map2;
	}
	if (
		value instanceof String ||
		value instanceof Number ||
		value instanceof Boolean ||
		(typeof BigInt !== "undefined" && value instanceof BigInt)
	) {
		value = value.valueOf();
	}
	const { aliasDuplicateObjects, onAnchor, onTagObj, schema: schema4, sourceObjects } = ctx;
	let ref = void 0;
	if (aliasDuplicateObjects && value && typeof value === "object") {
		ref = sourceObjects.get(value);
		if (ref) {
			ref.anchor ?? (ref.anchor = onAnchor(value));
			return new Alias(ref.anchor);
		} else {
			ref = { anchor: null, node: null };
			sourceObjects.set(value, ref);
		}
	}
	if (tagName?.startsWith("!!")) tagName = defaultTagPrefix + tagName.slice(2);
	let tagObj = findTagObject(value, tagName, schema4.tags);
	if (!tagObj) {
		if (value && typeof value.toJSON === "function") {
			value = value.toJSON();
		}
		if (!value || typeof value !== "object") {
			const node2 = new Scalar(value);
			if (ref) ref.node = node2;
			return node2;
		}
		tagObj =
			value instanceof Map
				? schema4[MAP]
				: Symbol.iterator in Object(value)
					? schema4[SEQ]
					: schema4[MAP];
	}
	if (onTagObj) {
		onTagObj(tagObj);
		delete ctx.onTagObj;
	}
	const node = tagObj?.createNode
		? tagObj.createNode(ctx.schema, value, ctx)
		: typeof tagObj?.nodeClass?.from === "function"
			? tagObj.nodeClass.from(ctx.schema, value, ctx)
			: new Scalar(value);
	if (tagName) node.tag = tagName;
	else if (!tagObj.default) node.tag = tagObj.tag;
	if (ref) ref.node = node;
	return node;
});
/** @line 16 */
(function oe(s, e, t) {
	if ((x(s) && (s = s.contents), I(s))) return s;
	if (T(s)) {
		let f = t.schema[Q].createNode?.(t.schema, null, t);
		return (f.items.push(s), f);
	}
	(s instanceof String ||
		s instanceof Number ||
		s instanceof Boolean ||
		(typeof BigInt < "u" && s instanceof BigInt)) &&
		(s = s.valueOf());
	let { aliasDuplicateObjects: n, onAnchor: i, onTagObj: r, schema: o, sourceObjects: l } = t,
		a;
	if (n && s && typeof s == "object") {
		if (((a = l.get(s)), a)) return (a.anchor ?? (a.anchor = i(s)), new G(a.anchor));
		((a = { anchor: null, node: null }), l.set(s, a));
	}
	e?.startsWith("!!") && (e = yn + e.slice(2));
	let c = bn(s, e, o.tags);
	if (!c) {
		if ((s && typeof s.toJSON == "function" && (s = s.toJSON()), !s || typeof s != "object")) {
			let f = new y(s);
			return (a && (a.node = f), f);
		}
		c = s instanceof Map ? o[Q] : Symbol.iterator in Object(s) ? o[re] : o[Q];
	}
	r && (r(c), delete t.onTagObj);
	let p = c?.createNode
		? c.createNode(t.schema, s, t)
		: typeof c?.nodeClass?.from == "function"
			? c.nodeClass.from(t.schema, s, t)
			: new y(s);
	return (e ? (p.tag = e) : c.default || (p.tag = c.tag), a && (a.node = p), p);
});
/** @line 16 */
(function F(e, t, s) {
	let n;
	if ((d(e) && (e = e.contents), k(e))) return e;
	if (m(e)) {
		let t = s.schema[l].createNode?.(s.schema, null, s);
		return (t.items.push(e), t);
	}
	(e instanceof String ||
		e instanceof Number ||
		e instanceof Boolean ||
		("u" > typeof BigInt && e instanceof BigInt)) &&
		(e = e.valueOf());
	let { aliasDuplicateObjects: i, onAnchor: r, onTagObj: o, schema: a, sourceObjects: c } = s;
	if (i && e && "object" == typeof e) {
		if ((n = c.get(e))) return (n.anchor ?? (n.anchor = r(e)), new P(n.anchor));
		((n = { anchor: null, node: null }), c.set(e, n));
	}
	t?.startsWith("!!") && (t = "tag:yaml.org,2002:" + t.slice(2));
	let f = (function (e, t, s) {
		if (t) {
			let e = s.filter((e) => e.tag === t),
				n = e.find((e) => !e.format) ?? e[0];
			if (!n) throw Error(`Tag ${t} not found`);
			return n;
		}
		return s.find((t) => t.identify?.(e) && !t.format);
	})(e, t, a.tags);
	if (!f) {
		if ((e && "function" == typeof e.toJSON && (e = e.toJSON()), !e || "object" != typeof e)) {
			let t = new R(e);
			return (n && (n.node = t), t);
		}
		f = e instanceof Map ? a[l] : Symbol.iterator in Object(e) ? a[u] : a[l];
	}
	o && (o(f), delete s.onTagObj);
	let h = f?.createNode
		? f.createNode(s.schema, e, s)
		: "function" == typeof f?.nodeClass?.from
			? f.nodeClass.from(s.schema, e, s)
			: new R(e);
	return (t ? (h.tag = t) : f.default || (h.tag = f.tag), n && (n.node = h), h);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/doc/directives.js
 * @license ISC
 */
/** @line 14 */
({
	method(yaml, tags) {
		this.docStart = null;
		this.docEnd = false;
		this.yaml = Object.assign({}, _Directives.defaultYaml, yaml);
		this.tags = Object.assign({}, _Directives.defaultTags, tags);
	},
});
/** @line 14 */
({
	method(e, t) {
		((this.docStart = null),
			(this.docEnd = !1),
			(this.yaml = Object.assign({}, s.defaultYaml, e)),
			(this.tags = Object.assign({}, s.defaultTags, t)));
	},
});
/** @line 34 */
({
	method() {
		const res = new _Directives(this.yaml, this.tags);
		switch (this.yaml.version) {
			case "1.1":
				this.atNextDocument = true;
				break;
			case "1.2":
				this.atNextDocument = false;
				this.yaml = {
					explicit: _Directives.defaultYaml.explicit,
					version: "1.2",
				};
				this.tags = Object.assign({}, _Directives.defaultTags);
				break;
		}
		return res;
	},
});
/** @line 34 */
({
	method() {
		let e = new s(this.yaml, this.tags);
		switch (this.yaml.version) {
			case "1.1":
				this.atNextDocument = !0;
				break;
			case "1.2":
				((this.atNextDocument = !1),
					(this.yaml = { explicit: s.defaultYaml.explicit, version: "1.2" }),
					(this.tags = Object.assign({}, s.defaultTags)));
				break;
		}
		return e;
	},
});
/** @line 34 */
({
	method() {
		let t = new e(this.yaml, this.tags);
		switch (this.yaml.version) {
			case "1.1":
				this.atNextDocument = !0;
				break;
			case "1.2":
				((this.atNextDocument = !1),
					(this.yaml = { explicit: e.defaultYaml.explicit, version: "1.2" }),
					(this.tags = Object.assign({}, e.defaultTags)));
		}
		return t;
	},
});
/** @line 55 */
({
	method(line, onError) {
		if (this.atNextDocument) {
			this.yaml = { explicit: _Directives.defaultYaml.explicit, version: "1.1" };
			this.tags = Object.assign({}, _Directives.defaultTags);
			this.atNextDocument = false;
		}
		const parts = line.trim().split(/[ \t]+/);
		const name = parts.shift();
		switch (name) {
			case "%TAG": {
				if (parts.length !== 2) {
					onError(0, "%TAG directive should contain exactly two parts");
					if (parts.length < 2) return false;
				}
				const [handle, prefix] = parts;
				this.tags[handle] = prefix;
				return true;
			}
			case "%YAML": {
				this.yaml.explicit = true;
				if (parts.length !== 1) {
					onError(0, "%YAML directive should contain exactly one part");
					return false;
				}
				const [version] = parts;
				if (version === "1.1" || version === "1.2") {
					this.yaml.version = version;
					return true;
				} else {
					const isValid = /^\d+\.\d+$/.test(version);
					onError(6, `Unsupported YAML version ${version}`, isValid);
					return false;
				}
			}
			default:
				onError(0, `Unknown directive ${name}`, true);
				return false;
		}
	},
});
/** @line 55 */
({
	method(e, t) {
		this.atNextDocument &&
			((this.yaml = { explicit: s.defaultYaml.explicit, version: "1.1" }),
			(this.tags = Object.assign({}, s.defaultTags)),
			(this.atNextDocument = !1));
		let n = e.trim().split(/[ \t]+/),
			i = n.shift();
		switch (i) {
			case "%TAG": {
				if (
					n.length !== 2 &&
					(t(0, "%TAG directive should contain exactly two parts"), n.length < 2)
				)
					return !1;
				let [r, o] = n;
				return ((this.tags[r] = o), !0);
			}
			case "%YAML": {
				if (((this.yaml.explicit = !0), n.length !== 1))
					return (t(0, "%YAML directive should contain exactly one part"), !1);
				let [r] = n;
				if (r === "1.1" || r === "1.2") return ((this.yaml.version = r), !0);
				{
					let o = /^\d+\.\d+$/.test(r);
					return (t(6, `Unsupported YAML version ${r}`, o), !1);
				}
			}
			default:
				return (t(0, `Unknown directive ${i}`, !0), !1);
		}
	},
});
/** @line 55 */
({
	method(t, s) {
		this.atNextDocument &&
			((this.yaml = { explicit: e.defaultYaml.explicit, version: "1.1" }),
			(this.tags = Object.assign({}, e.defaultTags)),
			(this.atNextDocument = !1));
		let n = t.trim().split(/[ \t]+/),
			i = n.shift();
		switch (i) {
			case "%TAG": {
				if (
					2 !== n.length &&
					(s(0, "%TAG directive should contain exactly two parts"), n.length < 2)
				)
					return !1;
				let [e, t] = n;
				return ((this.tags[e] = t), !0);
			}
			case "%YAML": {
				if (((this.yaml.explicit = !0), 1 !== n.length))
					return (s(0, "%YAML directive should contain exactly one part"), !1);
				let [e] = n;
				if ("1.1" === e || "1.2" === e) return ((this.yaml.version = e), !0);
				{
					let t = /^\d+\.\d+$/.test(e);
					return (s(6, `Unsupported YAML version ${e}`, t), !1);
				}
			}
			default:
				return (s(0, `Unknown directive ${i}`, !0), !1);
		}
	},
});
/** @line 102 */
({
	method(source, onError) {
		if (source === "!") return "!";
		if (source[0] !== "!") {
			onError(`Not a valid tag: ${source}`);
			return null;
		}
		if (source[1] === "<") {
			const verbatim = source.slice(2, -1);
			if (verbatim === "!" || verbatim === "!!") {
				onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
				return null;
			}
			if (source[source.length - 1] !== ">") onError("Verbatim tags must end with a >");
			return verbatim;
		}
		const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
		if (!suffix) onError(`The ${source} tag has no suffix`);
		const prefix = this.tags[handle];
		if (prefix) {
			try {
				return prefix + decodeURIComponent(suffix);
			} catch (error) {
				onError(String(error));
				return null;
			}
		}
		if (handle === "!") return source;
		onError(`Could not resolve tag: ${source}`);
		return null;
	},
});
/** @line 102 */
({
	method(e, t) {
		if (e === "!") return "!";
		if (e[0] !== "!") return (t(`Not a valid tag: ${e}`), null);
		if (e[1] === "<") {
			let o = e.slice(2, -1);
			return o === "!" || o === "!!"
				? (t(`Verbatim tags aren't resolved, so ${e} is invalid.`), null)
				: (e[e.length - 1] !== ">" && t("Verbatim tags must end with a >"), o);
		}
		let [, n, i] = e.match(/^(.*!)([^!]*)$/s);
		i || t(`The ${e} tag has no suffix`);
		let r = this.tags[n];
		if (r)
			try {
				return r + decodeURIComponent(i);
			} catch (o) {
				return (t(String(o)), null);
			}
		return n === "!" ? e : (t(`Could not resolve tag: ${e}`), null);
	},
});
/** @line 102 */
({
	method(e, t) {
		if ("!" === e) return "!";
		if ("!" !== e[0]) return (t(`Not a valid tag: ${e}`), null);
		if ("<" === e[1]) {
			let s = e.slice(2, -1);
			return "!" === s || "!!" === s
				? (t(`Verbatim tags aren't resolved, so ${e} is invalid.`), null)
				: (">" !== e[e.length - 1] && t("Verbatim tags must end with a >"), s);
		}
		let [, s, n] = e.match(/^(.*!)([^!]*)$/s);
		n || t(`The ${e} tag has no suffix`);
		let i = this.tags[s];
		if (i)
			try {
				return i + decodeURIComponent(n);
			} catch (e) {
				return (t(String(e)), null);
			}
		return "!" === s ? e : (t(`Could not resolve tag: ${e}`), null);
	},
});
/** @line 141 */
({
	method(tag) {
		for (const [handle, prefix] of Object.entries(this.tags)) {
			if (tag.startsWith(prefix)) return handle + escapeTagName(tag.substring(prefix.length));
		}
		return tag[0] === "!" ? tag : `!<${tag}>`;
	},
});
/** @line 141 */
({
	method(e) {
		for (let [t, n] of Object.entries(this.tags))
			if (e.startsWith(n)) return t + gn(e.substring(n.length));
		return e[0] === "!" ? e : `!<${e}>`;
	},
});
/** @line 141 */
({
	method(e) {
		for (let [t, s] of Object.entries(this.tags))
			if (e.startsWith(s)) return t + C(e.substring(s.length));
		return "!" === e[0] ? e : `!<${e}>`;
	},
});
/** @line 148 */
({
	method(doc) {
		const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
		const tagEntries = Object.entries(this.tags);
		let tagNames;
		if (doc && tagEntries.length > 0 && isNode(doc.contents)) {
			const tags = {};
			visit(doc.contents, (_key, node) => {
				if (isNode(node) && node.tag) tags[node.tag] = true;
			});
			tagNames = Object.keys(tags);
		} else tagNames = [];
		for (const [handle, prefix] of tagEntries) {
			if (handle === "!!" && prefix === "tag:yaml.org,2002:") continue;
			if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
				lines.push(`%TAG ${handle} ${prefix}`);
		}
		return lines.join("\n");
	},
});
/** @line 148 */
({
	method(e) {
		let t = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [],
			n = Object.entries(this.tags),
			i;
		if (e && n.length > 0 && I(e.contents)) {
			let r = {};
			(J(e.contents, (o, l) => {
				I(l) && l.tag && (r[l.tag] = !0);
			}),
				(i = Object.keys(r)));
		} else i = [];
		for (let [r, o] of n)
			(r === "!!" && o === "tag:yaml.org,2002:") ||
				((!e || i.some((l) => l.startsWith(o))) && t.push(`%TAG ${r} ${o}`));
		return t.join(`
`);
	},
});
/** @line 148 */
({
	method(e) {
		let t,
			s = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [],
			n = Object.entries(this.tags);
		if (e && n.length > 0 && k(e.contents)) {
			let s = {};
			(N(e.contents, (e, t) => {
				k(t) && t.tag && (s[t.tag] = !0);
			}),
				(t = Object.keys(s)));
		} else t = [];
		for (let [i, r] of n)
			("!!" !== i || "tag:yaml.org,2002:" !== r) &&
				(!e || t.some((e) => e.startsWith(r))) &&
				s.push(`%TAG ${i} ${r}`);
		return s.join("\n");
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/errors.js
 * @license ISC
 */
/** @line 2 */
(class extends Object {
	constructor(name, pos, code, message) {
		super();
		this.name = name;
		this.code = code;
		this.message = message;
		this.pos = pos;
	}
});
/** @line 20 */
(src, lc) => (error) => {
	if (error.pos[0] === -1) return;
	error.linePos = error.pos.map((pos) => lc.linePos(pos));
	const { line, col } = error.linePos[0];
	error.message += ` at line ${line}, column ${col}`;
	let ci = col - 1;
	let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
	if (ci >= 60 && lineStr.length > 80) {
		const trimStart = Math.min(ci - 39, lineStr.length - 79);
		lineStr = "\u2026" + lineStr.substring(trimStart);
		ci -= trimStart - 1;
	}
	if (lineStr.length > 80) lineStr = lineStr.substring(0, 79) + "\u2026";
	if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
		let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
		if (prev.length > 80) prev = prev.substring(0, 79) + "\u2026\n";
		lineStr = prev + lineStr;
	}
	if (/[^ ]/.test(lineStr)) {
		let count = 1;
		const end = error.linePos[1];
		if (end?.line === line && end.col > col) {
			count = Math.max(1, Math.min(end.col - col, 80 - ci));
		}
		const pointer = " ".repeat(ci) + "^".repeat(count);
		error.message += `:

${lineStr}
${pointer}
`;
	}
};
/** @line 20 */
(s, e) => (t) => {
	if (t.pos[0] === -1) return;
	t.linePos = t.pos.map((l) => e.linePos(l));
	let { line: n, col: i } = t.linePos[0];
	t.message += ` at line ${n}, column ${i}`;
	let r = i - 1,
		o = s.substring(e.lineStarts[n - 1], e.lineStarts[n]).replace(/[\n\r]+$/, "");
	if (r >= 60 && o.length > 80) {
		let l = Math.min(r - 39, o.length - 79);
		((o = "\u2026" + o.substring(l)), (r -= l - 1));
	}
	if (
		(o.length > 80 && (o = o.substring(0, 79) + "\u2026"), n > 1 && /^ *$/.test(o.substring(0, r)))
	) {
		let l = s.substring(e.lineStarts[n - 2], e.lineStarts[n - 1]);
		(l.length > 80 &&
			(l =
				l.substring(0, 79) +
				`\u2026
`),
			(o = l + o));
	}
	if (/[^ ]/.test(o)) {
		let l = 1,
			a = t.linePos[1];
		a?.line === n && a.col > i && (l = Math.max(1, Math.min(a.col - i, 80 - r)));
		let c = " ".repeat(r) + "^".repeat(l);
		t.message += `:

${o}
${c}
`;
	}
};
/** @line 20 */
(e, t) => (s) => {
	if (-1 === s.pos[0]) return;
	s.linePos = s.pos.map((e) => t.linePos(e));
	let { line: n, col: i } = s.linePos[0];
	s.message += ` at line ${n}, column ${i}`;
	let r = i - 1,
		o = e.substring(t.lineStarts[n - 1], t.lineStarts[n]).replace(/[\n\r]+$/, "");
	if (r >= 60 && o.length > 80) {
		let e = Math.min(r - 39, o.length - 79);
		((o = "…" + o.substring(e)), (r -= e - 1));
	}
	if ((o.length > 80 && (o = o.substring(0, 79) + "…"), n > 1 && /^ *$/.test(o.substring(0, r)))) {
		let s = e.substring(t.lineStarts[n - 2], t.lineStarts[n - 1]);
		(s.length > 80 && (s = s.substring(0, 79) + "…\n"), (o = s + o));
	}
	if (/[^ ]/.test(o)) {
		let e = 1,
			t = s.linePos[1];
		t?.line === n && t.col > i && (e = Math.max(1, Math.min(t.col - i, 80 - r)));
		let l = " ".repeat(r) + "^".repeat(e);
		s.message += `:

${o}
${l}
`;
	}
};
/** @line 20 */
(error) => {
	if (error.pos[0] === -1) return;
	error.linePos = error.pos.map((pos) => lc.linePos(pos));
	const { line, col } = error.linePos[0];
	error.message += ` at line ${line}, column ${col}`;
	let ci = col - 1;
	let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
	if (ci >= 60 && lineStr.length > 80) {
		const trimStart = Math.min(ci - 39, lineStr.length - 79);
		lineStr = "\u2026" + lineStr.substring(trimStart);
		ci -= trimStart - 1;
	}
	if (lineStr.length > 80) lineStr = lineStr.substring(0, 79) + "\u2026";
	if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
		let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
		if (prev.length > 80) prev = prev.substring(0, 79) + "\u2026\n";
		lineStr = prev + lineStr;
	}
	if (/[^ ]/.test(lineStr)) {
		let count = 1;
		const end = error.linePos[1];
		if (end?.line === line && end.col > col) {
			count = Math.max(1, Math.min(end.col - col, 80 - ci));
		}
		const pointer = " ".repeat(ci) + "^".repeat(count);
		error.message += `:

${lineStr}
${pointer}
`;
	}
};
/** @line 20 */
(t) => {
	if (t.pos[0] === -1) return;
	t.linePos = t.pos.map((l) => e.linePos(l));
	let { line: n, col: i } = t.linePos[0];
	t.message += ` at line ${n}, column ${i}`;
	let r = i - 1,
		o = s.substring(e.lineStarts[n - 1], e.lineStarts[n]).replace(/[\n\r]+$/, "");
	if (r >= 60 && o.length > 80) {
		let l = Math.min(r - 39, o.length - 79);
		((o = "\u2026" + o.substring(l)), (r -= l - 1));
	}
	if (
		(o.length > 80 && (o = o.substring(0, 79) + "\u2026"), n > 1 && /^ *$/.test(o.substring(0, r)))
	) {
		let l = s.substring(e.lineStarts[n - 2], e.lineStarts[n - 1]);
		(l.length > 80 &&
			(l =
				l.substring(0, 79) +
				`\u2026
`),
			(o = l + o));
	}
	if (/[^ ]/.test(o)) {
		let l = 1,
			a = t.linePos[1];
		a?.line === n && a.col > i && (l = Math.max(1, Math.min(a.col - i, 80 - r)));
		let c = " ".repeat(r) + "^".repeat(l);
		t.message += `:

${o}
${c}
`;
	}
};
/** @line 20 */
(s) => {
	if (-1 === s.pos[0]) return;
	s.linePos = s.pos.map((e) => t.linePos(e));
	let { line: n, col: i } = s.linePos[0];
	s.message += ` at line ${n}, column ${i}`;
	let r = i - 1,
		o = e.substring(t.lineStarts[n - 1], t.lineStarts[n]).replace(/[\n\r]+$/, "");
	if (r >= 60 && o.length > 80) {
		let e = Math.min(r - 39, o.length - 79);
		((o = "…" + o.substring(e)), (r -= e - 1));
	}
	if ((o.length > 80 && (o = o.substring(0, 79) + "…"), n > 1 && /^ *$/.test(o.substring(0, r)))) {
		let s = e.substring(t.lineStarts[n - 2], t.lineStarts[n - 1]);
		(s.length > 80 && (s = s.substring(0, 79) + "…\n"), (o = s + o));
	}
	if (/[^ ]/.test(o)) {
		let e = 1,
			t = s.linePos[1];
		t?.line === n && t.col > i && (e = Math.max(1, Math.min(t.col - i, 80 - r)));
		let l = " ".repeat(r) + "^".repeat(e);
		s.message += `:

${o}
${l}
`;
	}
};
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/nodes/Alias.js
 * @license ISC
 */
/** @line 8 */
(class extends Object {
	constructor(source) {
		super(ALIAS);
		this.source = source;
		Object.defineProperty(this, "tag", {
			set() {
				throw new Error("Alias nodes cannot have tags");
			},
		});
	}
});
/** @line 21 */
({
	method(doc, ctx) {
		if (ctx?.maxAliasCount === 0) throw new ReferenceError("Alias resolution is disabled");
		let nodes;
		if (ctx?.aliasResolveCache) {
			nodes = ctx.aliasResolveCache;
		} else {
			nodes = [];
			visit(doc, {
				Node: (_key, node) => {
					if (isAlias(node) || hasAnchor(node)) nodes.push(node);
				},
			});
			if (ctx) ctx.aliasResolveCache = nodes;
		}
		let found = void 0;
		for (const node of nodes) {
			if (node === this) break;
			if (node.anchor === this.source) found = node;
		}
		if (found && ctx) {
			const { anchors, doc: doc2, maxAliasCount } = ctx;
			let data = anchors.get(found);
			if (!data) {
				toJS(found, null, ctx);
				data = anchors.get(found);
			}
			if (data?.res === void 0) {
				const msg = "This should not happen: Alias anchor was not resolved?";
				throw new ReferenceError(msg);
			}
			if (maxAliasCount >= 0) {
				data.count += 1;
				if (data.aliasCount === 0) data.aliasCount = getAliasCount(doc2, found, anchors);
				if (data.count * data.aliasCount > maxAliasCount) {
					const msg = "Excessive alias count indicates a resource exhaustion attack";
					throw new ReferenceError(msg);
				}
			}
		}
		return found;
	},
});
/** @line 21 */
({
	method(e, t) {
		if (t?.maxAliasCount === 0) throw new ReferenceError("Alias resolution is disabled");
		let n;
		t?.aliasResolveCache
			? (n = t.aliasResolveCache)
			: ((n = []),
				J(e, {
					Node: (r, o) => {
						(F(o) || nt(o)) && n.push(o);
					},
				}),
				t && (t.aliasResolveCache = n));
		let i;
		for (let r of n) {
			if (r === this) break;
			r.anchor === this.source && (i = r);
		}
		if (i && t) {
			let { anchors: r, doc: o, maxAliasCount: l } = t,
				a = r.get(i);
			if ((a || (M(i, null, t), (a = r.get(i))), a?.res === void 0)) {
				let c = "This should not happen: Alias anchor was not resolved?";
				throw new ReferenceError(c);
			}
			if (
				l >= 0 &&
				((a.count += 1),
				a.aliasCount === 0 && (a.aliasCount = rt(o, i, r)),
				a.count * a.aliasCount > l)
			) {
				let c = "Excessive alias count indicates a resource exhaustion attack";
				throw new ReferenceError(c);
			}
		}
		return i;
	},
});
/** @line 71 */
({
	method(_arg, ctx) {
		if (!ctx) return { source: this.source };
		const source = this.resolve(ctx.doc, ctx);
		if (!source) {
			const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
			throw new ReferenceError(msg);
		}
		return ctx.anchors.get(source).res;
	},
});
/** @line 71 */
({
	method(e, t) {
		if (!t) return { source: this.source };
		let s = this.resolve(t.doc, t);
		if (!s)
			throw ReferenceError(
				`Unresolved alias (the anchor must be set before the alias): ${this.source}`,
			);
		return t.anchors.get(s).res;
	},
});
/** @line 81 */
({
	method(ctx, _onComment, _onChompKeep) {
		const src = `*${this.source}`;
		if (ctx) {
			anchorIsValid(this.source);
			if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
				const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
				throw new Error(msg);
			}
			if (ctx.implicitKey) return `${src} `;
		}
		return src;
	},
});
/** @line 81 */
({
	method(e, t, n) {
		let i = `*${this.source}`;
		if (e) {
			if ((it(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source))) {
				let r = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
				throw new Error(r);
			}
			if (e.implicitKey) return `${i} `;
		}
		return i;
	},
});
/** @line 81 */
({
	method(e, t, s) {
		let n = `*${this.source}`;
		if (e) {
			if ((M(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)))
				throw Error(`Unresolved alias (the anchor must be set before the alias): ${this.source}`);
			if (e.implicitKey) return `${n} `;
		}
		return n;
	},
});
/** @line 95 */
(function getAliasCount(doc, node, anchors) {
	if (isAlias(node)) {
		const source = node.resolve(doc);
		const anchor = anchors && source && anchors.get(source);
		return anchor ? anchor.count * anchor.aliasCount : 0;
	} else if (isCollection(node)) {
		let count = 0;
		for (const item of node.items) {
			const c = getAliasCount(doc, item, anchors);
			if (c > count) count = c;
		}
		return count;
	} else if (isPair(node)) {
		const kc = getAliasCount(doc, node.key, anchors);
		const vc = getAliasCount(doc, node.value, anchors);
		return Math.max(kc, vc);
	}
	return 1;
});
/** @line 95 */
(function rt(s, e, t) {
	if (F(e)) {
		let n = e.resolve(s),
			i = t && n && t.get(n);
		return i ? i.count * i.aliasCount : 0;
	} else if (L(e)) {
		let n = 0;
		for (let i of e.items) {
			let r = rt(s, i, t);
			r > n && (n = r);
		}
		return n;
	} else if (T(e)) {
		let n = rt(s, e.key, t),
			i = rt(s, e.value, t);
		return Math.max(n, i);
	}
	return 1;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/nodes/Collection.js
 * @license ISC
 */
/** @line 5 */
(function collectionFromPath(schema4, path, value) {
	let v = value;
	for (let i = path.length - 1; i >= 0; --i) {
		const k = path[i];
		if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
			const a = [];
			a[k] = v;
			v = a;
		} else {
			v = /* @__PURE__ */ new Map([[k, v]]);
		}
	}
	return createNode(v, void 0, {
		aliasDuplicateObjects: false,
		keepUndefined: false,
		onAnchor: () => {
			throw new Error("This should not happen, please report a bug.");
		},
		schema: schema4,
		sourceObjects: /* @__PURE__ */ new Map(),
	});
});
/** @line 5 */
(function qe(s, e, t) {
	let n = t;
	for (let i = e.length - 1; i >= 0; --i) {
		let r = e[i];
		if (typeof r == "number" && Number.isInteger(r) && r >= 0) {
			let o = [];
			((o[r] = n), (n = o));
		} else n = new Map([[r, n]]);
	}
	return oe(n, void 0, {
		aliasDuplicateObjects: !1,
		keepUndefined: !1,
		onAnchor: () => {
			throw new Error("This should not happen, please report a bug.");
		},
		schema: s,
		sourceObjects: new Map(),
	});
});
/** @line 5 */
(function J(e, t, s) {
	let n = s;
	for (let e = t.length - 1; e >= 0; --e) {
		let s = t[e];
		if ("number" == typeof s && Number.isInteger(s) && s >= 0) {
			let e = [];
			((e[s] = n), (n = e));
		} else n = new Map([[s, n]]);
	}
	return F(n, void 0, {
		aliasDuplicateObjects: !1,
		keepUndefined: !1,
		onAnchor: () => {
			throw Error("This should not happen, please report a bug.");
		},
		schema: e,
		sourceObjects: new Map(),
	});
});
/** @line 47 */
({
	method(schema4) {
		const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
		if (schema4) copy.schema = schema4;
		copy.items = copy.items.map((it) => (isNode(it) || isPair(it) ? it.clone(schema4) : it));
		if (this.range) copy.range = this.range.slice();
		return copy;
	},
});
/** @line 47 */
({
	method(e) {
		let t = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
		return (
			e && (t.schema = e),
			(t.items = t.items.map((n) => (I(n) || T(n) ? n.clone(e) : n))),
			this.range && (t.range = this.range.slice()),
			t
		);
	},
});
/** @line 61 */
({
	method(path, value) {
		if (isEmptyPath(path)) this.add(value);
		else {
			const [key, ...rest] = path;
			const node = this.get(key, true);
			if (isCollection(node)) node.addIn(rest, value);
			else if (node === void 0 && this.schema)
				this.set(key, collectionFromPath(this.schema, rest, value));
			else throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
		}
	},
});
/** @line 61 */
({
	method(e, t) {
		if (ve(e)) this.add(t);
		else {
			let [n, ...i] = e,
				r = this.get(n, !0);
			if (L(r)) r.addIn(i, t);
			else if (r === void 0 && this.schema) this.set(n, qe(this.schema, i, t));
			else throw new Error(`Expected YAML collection at ${n}. Remaining path: ${i}`);
		}
	},
});
/** @line 61 */
({
	method(e, t) {
		if (V(e)) this.add(t);
		else {
			let [s, ...n] = e,
				i = this.get(s, !0);
			if (b(i)) i.addIn(n, t);
			else if (void 0 === i && this.schema) this.set(s, J(this.schema, n, t));
			else throw Error(`Expected YAML collection at ${s}. Remaining path: ${n}`);
		}
	},
});
/** @line 79 */
({
	method(path) {
		const [key, ...rest] = path;
		if (rest.length === 0) return this.delete(key);
		const node = this.get(key, true);
		if (isCollection(node)) return node.deleteIn(rest);
		else throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
	},
});
/** @line 79 */
({
	method(e) {
		let [t, ...n] = e;
		if (n.length === 0) return this.delete(t);
		let i = this.get(t, !0);
		if (L(i)) return i.deleteIn(n);
		throw new Error(`Expected YAML collection at ${t}. Remaining path: ${n}`);
	},
});
/** @line 79 */
({
	method(e) {
		let [t, ...s] = e;
		if (0 === s.length) return this.delete(t);
		let n = this.get(t, !0);
		if (b(n)) return n.deleteIn(s);
		throw Error(`Expected YAML collection at ${t}. Remaining path: ${s}`);
	},
});
/** @line 94 */
({
	method(path, keepScalar) {
		const [key, ...rest] = path;
		const node = this.get(key, true);
		if (rest.length === 0) return !keepScalar && isScalar(node) ? node.value : node;
		else return isCollection(node) ? node.getIn(rest, keepScalar) : void 0;
	},
});
/** @line 94 */
({
	method(e, t) {
		let [n, ...i] = e,
			r = this.get(n, !0);
		return i.length === 0 ? (!t && A(r) ? r.value : r) : L(r) ? r.getIn(i, t) : void 0;
	},
});
/** @line 94 */
({
	method(e, t) {
		let [s, ...n] = e,
			i = this.get(s, !0);
		return 0 === n.length ? (!t && y(i) ? i.value : i) : b(i) ? i.getIn(n, t) : void 0;
	},
});
/** @line 102 */
({
	method(allowScalar) {
		return this.items.every((node) => {
			if (!isPair(node)) return false;
			const n = node.value;
			return (
				n == null ||
				(allowScalar && isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag)
			);
		});
	},
});
/** @line 102 */
({
	method(e) {
		return this.items.every((t) => {
			if (!T(t)) return !1;
			let n = t.value;
			return (
				n == null || (e && A(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag)
			);
		});
	},
});
/** @line 102 */
({
	method(e) {
		return this.items.every((t) => {
			if (!m(t)) return !1;
			let s = t.value;
			return (
				null == s || (e && y(s) && null == s.value && !s.commentBefore && !s.comment && !s.tag)
			);
		});
	},
});
/** @line 103 */
(node) => {
	if (!isPair(node)) return false;
	const n = node.value;
	return (
		n == null ||
		(allowScalar && isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag)
	);
};
/** @line 103 */
(t) => {
	if (!T(t)) return !1;
	let n = t.value;
	return n == null || (e && A(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag);
};
/** @line 103 */
(t) => {
	if (!m(t)) return !1;
	let s = t.value;
	return null == s || (e && y(s) && null == s.value && !s.commentBefore && !s.comment && !s.tag);
};
/** @line 119 */
({
	method(path) {
		const [key, ...rest] = path;
		if (rest.length === 0) return this.has(key);
		const node = this.get(key, true);
		return isCollection(node) ? node.hasIn(rest) : false;
	},
});
/** @line 119 */
({
	method(e) {
		let [t, ...n] = e;
		if (n.length === 0) return this.has(t);
		let i = this.get(t, !0);
		return L(i) ? i.hasIn(n) : !1;
	},
});
/** @line 119 */
({
	method(e) {
		let [t, ...s] = e;
		if (0 === s.length) return this.has(t);
		let n = this.get(t, !0);
		return !!b(n) && n.hasIn(s);
	},
});
/** @line 130 */
({
	method(path, value) {
		const [key, ...rest] = path;
		if (rest.length === 0) {
			this.set(key, value);
		} else {
			const node = this.get(key, true);
			if (isCollection(node)) node.setIn(rest, value);
			else if (node === void 0 && this.schema)
				this.set(key, collectionFromPath(this.schema, rest, value));
			else throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
		}
	},
});
/** @line 130 */
({
	method(e, t) {
		let [n, ...i] = e;
		if (i.length === 0) this.set(n, t);
		else {
			let r = this.get(n, !0);
			if (L(r)) r.setIn(i, t);
			else if (r === void 0 && this.schema) this.set(n, qe(this.schema, i, t));
			else throw new Error(`Expected YAML collection at ${n}. Remaining path: ${i}`);
		}
	},
});
/** @line 130 */
({
	method(e, t) {
		let [s, ...n] = e;
		if (0 === n.length) this.set(s, t);
		else {
			let e = this.get(s, !0);
			if (b(e)) e.setIn(n, t);
			else if (void 0 === e && this.schema) this.set(s, J(this.schema, n, t));
			else throw Error(`Expected YAML collection at ${s}. Remaining path: ${n}`);
		}
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/nodes/Node.js
 * @license ISC
 */
/** @line 10 */
({
	method() {
		const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
		if (this.range) copy.range = this.range.slice();
		return copy;
	},
});
/** @line 10 */
({
	method() {
		let e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
		return (this.range && (e.range = this.range.slice()), e);
	},
});
/** @line 17 */
({
	method(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
		if (!isDocument(doc)) throw new TypeError("A document argument is required");
		const ctx = {
			anchors: /* @__PURE__ */ new Map(),
			doc,
			keep: true,
			mapAsMap: mapAsMap === true,
			mapKeyWarned: false,
			maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100,
		};
		const res = toJS(this, "", ctx);
		if (typeof onAnchor === "function")
			for (const { count, res: res2 } of ctx.anchors.values()) onAnchor(res2, count);
		return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
	},
});
/** @line 17 */
({
	method(e, { mapAsMap: t, maxAliasCount: n, onAnchor: i, reviver: r } = {}) {
		if (!x(e)) throw new TypeError("A document argument is required");
		let o = {
				anchors: new Map(),
				doc: e,
				keep: !0,
				mapAsMap: t === !0,
				mapKeyWarned: !1,
				maxAliasCount: typeof n == "number" ? n : 100,
			},
			l = M(this, "", o);
		if (typeof i == "function") for (let { count: a, res: c } of o.anchors.values()) i(c, a);
		return typeof r == "function" ? fe(r, { "": l }, "", l) : l;
	},
});
/** @line 17 */
({
	method(e, { mapAsMap: t, maxAliasCount: s, onAnchor: n, reviver: i } = {}) {
		if (!d(e)) throw TypeError("A document argument is required");
		let r = {
				anchors: new Map(),
				doc: e,
				keep: !0,
				mapAsMap: !0 === t,
				mapKeyWarned: !1,
				maxAliasCount: "number" == typeof s ? s : 100,
			},
			o = D(this, "", r);
		if ("function" == typeof n) for (let { count: e, res: t } of r.anchors.values()) n(t, e);
		return "function" == typeof i ? j(i, { "": o }, "", o) : o;
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/nodes/Pair.js
 * @license ISC
 */
/** @line 6 */
(function createPair(key, value, ctx) {
	const k = createNode(key, void 0, ctx);
	const v = createNode(value, void 0, ctx);
	return new Pair(k, v);
});
/** @line 17 */
({
	method(schema4) {
		let { key, value } = this;
		if (isNode(key)) key = key.clone(schema4);
		if (isNode(value)) value = value.clone(schema4);
		return new _Pair(key, value);
	},
});
/** @line 17 */
({
	method(e) {
		let { key: t, value: n } = this;
		return (I(t) && (t = t.clone(e)), I(n) && (n = n.clone(e)), new s(t, n));
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/nodes/YAMLMap.js
 * @license ISC
 */
/** @line 8 */
(function findPair(items, key) {
	const k = isScalar(key) ? key.value : key;
	for (const it of items) {
		if (isPair(it)) {
			if (it.key === key || it.key === k) return it;
			if (isScalar(it.key) && it.key.value === k) return it;
		}
	}
	return void 0;
});
/** @line 8 */
(function he(s, e) {
	let t = A(e) ? e.value : e;
	for (let n of s)
		if (T(n) && (n.key === e || n.key === t || (A(n.key) && n.key.value === t))) return n;
});
/** @line 32 */
({
	method(schema4, obj, ctx) {
		const { keepUndefined, replacer } = ctx;
		const map2 = new this(schema4);
		const add = (key, value) => {
			if (typeof replacer === "function") value = replacer.call(obj, key, value);
			else if (Array.isArray(replacer) && !replacer.includes(key)) return;
			if (value !== void 0 || keepUndefined) map2.items.push(createPair(key, value, ctx));
		};
		if (obj instanceof Map) {
			for (const [key, value] of obj) add(key, value);
		} else if (obj && typeof obj === "object") {
			for (const key of Object.keys(obj)) add(key, obj[key]);
		}
		if (typeof schema4.sortMapEntries === "function") {
			map2.items.sort(schema4.sortMapEntries);
		}
		return map2;
	},
});
/** @line 32 */
({
	method(e, t, n) {
		let { keepUndefined: i, replacer: r } = n,
			o = new this(e),
			l = (a, c) => {
				if (typeof r == "function") c = r.call(t, a, c);
				else if (Array.isArray(r) && !r.includes(a)) return;
				(c !== void 0 || i) && o.items.push(_e(a, c, n));
			};
		if (t instanceof Map) for (let [a, c] of t) l(a, c);
		else if (t && typeof t == "object") for (let a of Object.keys(t)) l(a, t[a]);
		return (typeof e.sortMapEntries == "function" && o.items.sort(e.sortMapEntries), o);
	},
});
/** @line 32 */
({
	method(e, t, s) {
		let { keepUndefined: n, replacer: i } = s,
			r = new this(e),
			o = (e, o) => {
				if ("function" == typeof i) o = i.call(t, e, o);
				else if (Array.isArray(i) && !i.includes(e)) return;
				(void 0 !== o || n) && r.items.push(ey(e, o, s));
			};
		if (t instanceof Map) for (let [e, s] of t) o(e, s);
		else if (t && "object" == typeof t) for (let e of Object.keys(t)) o(e, t[e]);
		return ("function" == typeof e.sortMapEntries && r.items.sort(e.sortMapEntries), r);
	},
});
/** @line 35 */
(key, value) => {
	if (typeof replacer === "function") value = replacer.call(obj, key, value);
	else if (Array.isArray(replacer) && !replacer.includes(key)) return;
	if (value !== void 0 || keepUndefined) map2.items.push(createPair(key, value, ctx));
};
/** @line 35 */
(a, c) => {
	if (typeof r == "function") c = r.call(t, a, c);
	else if (Array.isArray(r) && !r.includes(a)) return;
	(c !== void 0 || i) && o.items.push(_e(a, c, n));
};
/** @line 35 */
(e, o) => {
	if ("function" == typeof i) o = i.call(t, e, o);
	else if (Array.isArray(i) && !i.includes(e)) return;
	(void 0 !== o || n) && r.items.push(ey(e, o, s));
};
/** @line 62 */
({
	method(pair, overwrite) {
		let _pair;
		if (isPair(pair)) _pair = pair;
		else if (!pair || typeof pair !== "object" || !("key" in pair)) {
			_pair = new Pair(pair, pair?.value);
		} else _pair = new Pair(pair.key, pair.value);
		const prev = findPair(this.items, _pair.key);
		const sortEntries = this.schema?.sortMapEntries;
		if (prev) {
			if (!overwrite) throw new Error(`Key ${_pair.key} already set`);
			if (isScalar(prev.value) && isScalarValue(_pair.value)) prev.value.value = _pair.value;
			else prev.value = _pair.value;
		} else if (sortEntries) {
			const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
			if (i === -1) this.items.push(_pair);
			else this.items.splice(i, 0, _pair);
		} else {
			this.items.push(_pair);
		}
	},
});
/** @line 62 */
({
	method(e, t) {
		let n;
		T(e)
			? (n = e)
			: !e || typeof e != "object" || !("key" in e)
				? (n = new v(e, e?.value))
				: (n = new v(e.key, e.value));
		let i = he(this.items, n.key),
			r = this.schema?.sortMapEntries;
		if (i) {
			if (!t) throw new Error(`Key ${n.key} already set`);
			A(i.value) && ot(n.value) ? (i.value.value = n.value) : (i.value = n.value);
		} else if (r) {
			let o = this.items.findIndex((l) => r(n, l) < 0);
			o === -1 ? this.items.push(n) : this.items.splice(o, 0, n);
		} else this.items.push(n);
	},
});
/** @line 62 */
({
	method(e, t) {
		let s;
		s = m(e)
			? e
			: e && "object" == typeof e && "key" in e
				? new eg(e.key, e.value)
				: new eg(e, e?.value);
		let n = ew(this.items, s.key),
			i = this.schema?.sortMapEntries;
		if (n) {
			if (!t) throw Error(`Key ${s.key} already set`);
			y(n.value) && U(s.value) ? (n.value.value = s.value) : (n.value = s.value);
		} else if (i) {
			let e = this.items.findIndex((e) => 0 > i(s, e));
			-1 === e ? this.items.push(s) : this.items.splice(e, 0, s);
		} else this.items.push(s);
	},
});
/** @line 94 */
({
	method(key) {
		const it = findPair(this.items, key);
		if (!it) return false;
		const del = this.items.splice(this.items.indexOf(it), 1);
		return del.length > 0;
	},
});
/** @line 94 */
({
	method(e) {
		let t = he(this.items, e);
		return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : !1;
	},
});
/** @line 94 */
({
	method(e) {
		let t = ew(this.items, e);
		return !!t && this.items.splice(this.items.indexOf(t), 1).length > 0;
	},
});
/** @line 101 */
({
	method(key, keepScalar) {
		const it = findPair(this.items, key);
		const node = it?.value;
		return (!keepScalar && isScalar(node) ? node.value : node) ?? void 0;
	},
});
/** @line 101 */
({
	method(e, t) {
		let i = he(this.items, e)?.value;
		return (!t && A(i) ? i.value : i) ?? void 0;
	},
});
/** @line 101 */
({
	method(e, t) {
		let s = ew(this.items, e),
			n = s?.value;
		return (!t && y(n) ? n.value : n) ?? void 0;
	},
});
/** @line 117 */
({
	method(_, ctx, Type) {
		const map2 = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
		if (ctx?.onCreate) ctx.onCreate(map2);
		for (const item of this.items) addPairToJSMap(ctx, map2, item);
		return map2;
	},
});
/** @line 117 */
({
	method(e, t, n) {
		let i = n ? new n() : t?.mapAsMap ? new Map() : {};
		t?.onCreate && t.onCreate(i);
		for (let r of this.items) mt(t, i, r);
		return i;
	},
});
/** @line 117 */
({
	method(e, t, s) {
		let n = s ? new s() : t?.mapAsMap ? new Map() : {};
		for (let e of (t?.onCreate && t.onCreate(n), this.items)) em(t, n, e);
		return n;
	},
});
/** @line 125 */
({
	method(ctx, onComment, onChompKeep) {
		if (!ctx) return JSON.stringify(this);
		for (const item of this.items) {
			if (!isPair(item))
				throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
		}
		if (!ctx.allNullValues && this.hasAllNullValues(false))
			ctx = Object.assign({}, ctx, { allNullValues: true });
		return stringifyCollection(this, ctx, {
			blockItemPrefix: "",
			flowChars: { start: "{", end: "}" },
			itemIndent: ctx.indent || "",
			onChompKeep,
			onComment,
		});
	},
});
/** @line 125 */
({
	method(e, t, n) {
		if (!e) return JSON.stringify(this);
		for (let i of this.items)
			if (!T(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
		return (
			!e.allNullValues &&
				this.hasAllNullValues(!1) &&
				(e = Object.assign({}, e, { allNullValues: !0 })),
			gt(this, e, {
				blockItemPrefix: "",
				flowChars: { start: "{", end: "}" },
				itemIndent: e.indent || "",
				onChompKeep: n,
				onComment: t,
			})
		);
	},
});
/** @line 125 */
({
	method(e, t, s) {
		if (!e) return JSON.stringify(this);
		for (let e of this.items)
			if (!m(e)) throw Error(`Map items must all be pairs; found ${JSON.stringify(e)} instead`);
		return (
			!e.allNullValues &&
				this.hasAllNullValues(!1) &&
				(e = Object.assign({}, e, { allNullValues: !0 })),
			eb(this, e, {
				blockItemPrefix: "",
				flowChars: { start: "{", end: "}" },
				itemIndent: e.indent || "",
				onChompKeep: s,
				onComment: t,
			})
		);
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/nodes/YAMLSeq.js
 * @license ISC
 */
/** @line 27 */
({
	method(key) {
		const idx = asItemIndex(key);
		if (typeof idx !== "number") return false;
		const del = this.items.splice(idx, 1);
		return del.length > 0;
	},
});
/** @line 27 */
({
	method(e) {
		let t = yt(e);
		return typeof t != "number" ? !1 : this.items.splice(t, 1).length > 0;
	},
});
/** @line 34 */
({
	method(key, keepScalar) {
		const idx = asItemIndex(key);
		if (typeof idx !== "number") return void 0;
		const it = this.items[idx];
		return !keepScalar && isScalar(it) ? it.value : it;
	},
});
/** @line 34 */
({
	method(e, t) {
		let n = yt(e);
		if (typeof n != "number") return;
		let i = this.items[n];
		return !t && A(i) ? i.value : i;
	},
});
/** @line 34 */
({
	method(e, t) {
		let s = eN(e);
		if ("number" != typeof s) return;
		let n = this.items[s];
		return !t && y(n) ? n.value : n;
	},
});
/** @line 58 */
({
	method(key, value) {
		const idx = asItemIndex(key);
		if (typeof idx !== "number") throw new Error(`Expected a valid index, not ${key}.`);
		const prev = this.items[idx];
		if (isScalar(prev) && isScalarValue(value)) prev.value = value;
		else this.items[idx] = value;
	},
});
/** @line 58 */
({
	method(e, t) {
		let n = yt(e);
		if (typeof n != "number") throw new Error(`Expected a valid index, not ${e}.`);
		let i = this.items[n];
		A(i) && ot(t) ? (i.value = t) : (this.items[n] = t);
	},
});
/** @line 58 */
({
	method(e, t) {
		let s = eN(e);
		if ("number" != typeof s) throw Error(`Expected a valid index, not ${e}.`);
		let n = this.items[s];
		y(n) && U(t) ? (n.value = t) : (this.items[s] = t);
	},
});
/** @line 68 */
({
	method(_, ctx) {
		const seq2 = [];
		if (ctx?.onCreate) ctx.onCreate(seq2);
		let i = 0;
		for (const item of this.items) seq2.push(toJS(item, String(i++), ctx));
		return seq2;
	},
});
/** @line 68 */
({
	method(e, t) {
		let n = [];
		t?.onCreate && t.onCreate(n);
		let i = 0;
		for (let r of this.items) n.push(M(r, String(i++), t));
		return n;
	},
});
/** @line 77 */
({
	method(ctx, onComment, onChompKeep) {
		if (!ctx) return JSON.stringify(this);
		return stringifyCollection(this, ctx, {
			blockItemPrefix: "- ",
			flowChars: { start: "[", end: "]" },
			itemIndent: (ctx.indent || "") + "  ",
			onChompKeep,
			onComment,
		});
	},
});
/** @line 77 */
({
	method(e, t, n) {
		return e
			? gt(this, e, {
					blockItemPrefix: "- ",
					flowChars: { start: "[", end: "]" },
					itemIndent: (e.indent || "") + "  ",
					onChompKeep: n,
					onComment: t,
				})
			: JSON.stringify(this);
	},
});
/** @line 88 */
({
	method(schema4, obj, ctx) {
		const { replacer } = ctx;
		const seq2 = new this(schema4);
		if (obj && Symbol.iterator in Object(obj)) {
			let i = 0;
			for (let it of obj) {
				if (typeof replacer === "function") {
					const key = obj instanceof Set ? it : String(i++);
					it = replacer.call(obj, key, it);
				}
				seq2.items.push(createNode(it, void 0, ctx));
			}
		}
		return seq2;
	},
});
/** @line 88 */
({
	method(e, t, n) {
		let { replacer: i } = n,
			r = new this(e);
		if (t && Symbol.iterator in Object(t)) {
			let o = 0;
			for (let l of t) {
				if (typeof i == "function") {
					let a = t instanceof Set ? l : String(o++);
					l = i.call(t, a, l);
				}
				r.items.push(oe(l, void 0, n));
			}
		}
		return r;
	},
});
/** @line 88 */
({
	method(e, t, s) {
		let { replacer: n } = s,
			i = new this(e);
		if (t && Symbol.iterator in Object(t)) {
			let e = 0;
			for (let r of t) {
				if ("function" == typeof n) {
					let s = t instanceof Set ? r : String(e++);
					r = n.call(t, s, r);
				}
				i.items.push(F(r, void 0, s));
			}
		}
		return i;
	},
});
/** @line 104 */
(function asItemIndex(key) {
	let idx = isScalar(key) ? key.value : key;
	if (idx && typeof idx === "string") idx = Number(idx);
	return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
});
/** @line 104 */
(function yt(s) {
	let e = A(s) ? s.value : s;
	return (
		e && typeof e == "string" && (e = Number(e)),
		typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null
	);
});
/** @line 104 */
(function eN(e) {
	let t = y(e) ? e.value : e;
	return (
		t && "string" == typeof t && (t = Number(t)),
		"number" == typeof t && Number.isInteger(t) && t >= 0 ? t : null
	);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/nodes/addPairToJSMap.js
 * @license ISC
 */
/** @line 7 */
(function addPairToJSMap(ctx, map2, { key, value }) {
	if (isNode(key) && key.addToJSMap) key.addToJSMap(ctx, map2, value);
	else if (isMergeKey(ctx, key)) addMergeToJSMap(ctx, map2, value);
	else {
		const jsKey = toJS(key, "", ctx);
		if (map2 instanceof Map) {
			map2.set(jsKey, toJS(value, jsKey, ctx));
		} else if (map2 instanceof Set) {
			map2.add(jsKey);
		} else {
			const stringKey = stringifyKey(key, jsKey, ctx);
			const jsValue = toJS(value, stringKey, ctx);
			if (stringKey in map2)
				Object.defineProperty(map2, stringKey, {
					value: jsValue,
					writable: true,
					enumerable: true,
					configurable: true,
				});
			else map2[stringKey] = jsValue;
		}
	}
	return map2;
});
/** @line 7 */
(function mt(s, e, { key: t, value: n }) {
	if (I(t) && t.addToJSMap) t.addToJSMap(s, e, n);
	else if (Is(s, t)) Wt(s, e, n);
	else {
		let i = M(t, "", s);
		if (e instanceof Map) e.set(i, M(n, i, s));
		else if (e instanceof Set) e.add(i);
		else {
			let r = On(t, i, s),
				o = M(n, r, s);
			r in e
				? Object.defineProperty(e, r, { value: o, writable: !0, enumerable: !0, configurable: !0 })
				: (e[r] = o);
		}
	}
	return e;
});
/** @line 37 */
(function stringifyKey(key, jsKey, ctx) {
	if (jsKey === null) return "";
	if (typeof jsKey !== "object") return String(jsKey);
	if (isNode(key) && ctx?.doc) {
		const strCtx = createStringifyContext(ctx.doc, {});
		strCtx.anchors = /* @__PURE__ */ new Set();
		for (const node of ctx.anchors.keys()) strCtx.anchors.add(node.anchor);
		strCtx.inFlow = true;
		strCtx.inStringifyKey = true;
		const strKey = key.toString(strCtx);
		if (!ctx.mapKeyWarned) {
			let jsonStr = JSON.stringify(strKey);
			if (jsonStr.length > 40) jsonStr = jsonStr.substring(0, 36) + '..."';
			warn(
				ctx.doc.options.logLevel,
				`Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`,
			);
			ctx.mapKeyWarned = true;
		}
		return strKey;
	}
	return JSON.stringify(jsKey);
});
/** @line 37 */
(function On(s, e, t) {
	if (e === null) return "";
	if (typeof e != "object") return String(e);
	if (I(s) && t?.doc) {
		let n = ut(t.doc, {});
		n.anchors = new Set();
		for (let r of t.anchors.keys()) n.anchors.add(r.anchor);
		((n.inFlow = !0), (n.inStringifyKey = !0));
		let i = s.toString(n);
		if (!t.mapKeyWarned) {
			let r = JSON.stringify(i);
			(r.length > 40 && (r = r.substring(0, 36) + '..."'),
				ht(
					t.doc.options.logLevel,
					`Keys with collection values will be stringified due to JS Object restrictions: ${r}. Set mapAsMap: true to use object keys.`,
				),
				(t.mapKeyWarned = !0));
		}
		return i;
	}
	return JSON.stringify(e);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/nodes/identity.js
 * @license ISC
 */
/** @line 23 */
(function isNode(node) {
	if (node && typeof node === "object")
		switch (node[NODE_TYPE]) {
			case ALIAS:
			case MAP:
			case SCALAR:
			case SEQ:
				return true;
		}
	return false;
});
/** @line 23 */
(function I(s) {
	if (s && typeof s == "object")
		switch (s[K]) {
			case tt:
			case Q:
			case R:
			case re:
				return !0;
		}
	return !1;
});
/** @line 23 */
(function k(e) {
	if (e && "object" == typeof e)
		switch (e[f]) {
			case r:
			case l:
			case c:
			case u:
				return !0;
		}
	return !1;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/nodes/toJS.js
 * @license ISC
 */
/** @line 13 */
(function toJS(value, arg, ctx) {
	if (Array.isArray(value)) return value.map((v, i) => toJS(v, String(i), ctx));
	if (value && typeof value.toJSON === "function") {
		if (!ctx || !hasAnchor(value)) return value.toJSON(arg, ctx);
		const data = { aliasCount: 0, count: 1, res: void 0 };
		ctx.anchors.set(value, data);
		ctx.onCreate = (res2) => {
			data.res = res2;
			delete ctx.onCreate;
		};
		const res = value.toJSON(arg, ctx);
		if (ctx.onCreate) ctx.onCreate(res);
		return res;
	}
	if (typeof value === "bigint" && !ctx?.keep) return Number(value);
	return value;
});
/** @line 13 */
(function M(s, e, t) {
	if (Array.isArray(s)) return s.map((n, i) => M(n, String(i), t));
	if (s && typeof s.toJSON == "function") {
		if (!t || !nt(s)) return s.toJSON(e, t);
		let n = { aliasCount: 0, count: 1, res: void 0 };
		(t.anchors.set(s, n),
			(t.onCreate = (r) => {
				((n.res = r), delete t.onCreate);
			}));
		let i = s.toJSON(e, t);
		return (t.onCreate && t.onCreate(i), i);
	}
	return typeof s == "bigint" && !t?.keep ? Number(s) : s;
});
/** @line 13 */
(function D(e, t, s) {
	if (Array.isArray(e)) return e.map((e, t) => D(e, String(t), s));
	if (e && "function" == typeof e.toJSON) {
		if (!s || !w(e)) return e.toJSON(t, s);
		let n = { aliasCount: 0, count: 1, res: void 0 };
		(s.anchors.set(e, n),
			(s.onCreate = (e) => {
				((n.res = e), delete s.onCreate);
			}));
		let i = e.toJSON(t, s);
		return (s.onCreate && s.onCreate(i), i);
	}
	return "bigint" != typeof e || s?.keep ? e : Number(e);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/parse/cst-scalar.js
 * @license ISC
 */
/** @line 6 */
(function resolveAsScalar(token, strict = true, onError) {
	if (token) {
		const _onError = (pos, code, message) => {
			const offset = typeof pos === "number" ? pos : Array.isArray(pos) ? pos[0] : pos.offset;
			if (onError) onError(offset, code, message);
			else throw new YAMLParseError([offset, offset + 1], code, message);
		};
		switch (token.type) {
			case "scalar":
			case "single-quoted-scalar":
			case "double-quoted-scalar":
				return resolveFlowScalar(token, strict, _onError);
			case "block-scalar":
				return resolveBlockScalar({ options: { strict } }, token, _onError);
		}
	}
	return null;
});
/** @line 6 */
(function tn(s, e = !0, t) {
	if (s) {
		let n = (i, r, o) => {
			let l = typeof i == "number" ? i : Array.isArray(i) ? i[0] : i.offset;
			if (t) t(l, r, o);
			else throw new q([l, l + 1], r, o);
		};
		switch (s.type) {
			case "scalar":
			case "single-quoted-scalar":
			case "double-quoted-scalar":
				return _t(s, e, n);
			case "block-scalar":
				return $t({ options: { strict: e } }, s, n);
		}
	}
	return null;
});
/** @line 6 */
(function tC(e, t = !0, s) {
	if (e) {
		let n = (e, t, n) => {
			let i = "number" == typeof e ? e : Array.isArray(e) ? e[0] : e.offset;
			if (s) s(i, t, n);
			else throw new ta([i, i + 1], t, n);
		};
		switch (e.type) {
			case "scalar":
			case "single-quoted-scalar":
			case "double-quoted-scalar":
				return tv(e, t, n);
			case "block-scalar":
				return tw({ options: { strict: t } }, e, n);
		}
	}
	return null;
});
/** @line 8 */
(pos, code, message) => {
	const offset = typeof pos === "number" ? pos : Array.isArray(pos) ? pos[0] : pos.offset;
	if (onError) onError(offset, code, message);
	else throw new YAMLParseError([offset, offset + 1], code, message);
};
/** @line 8 */
(i, r, o) => {
	let l = typeof i == "number" ? i : Array.isArray(i) ? i[0] : i.offset;
	if (t) t(l, r, o);
	else throw new q([l, l + 1], r, o);
};
/** @line 8 */
(e, t, n) => {
	let i = "number" == typeof e ? e : Array.isArray(e) ? e[0] : e.offset;
	if (s) s(i, t, n);
	else throw new ta([i, i + 1], t, n);
};
/** @line 40 */
(function createScalarToken(value, context) {
	const { implicitKey = false, indent, inFlow = false, offset = -1, type = "PLAIN" } = context;
	const source = stringifyString(
		{ type, value },
		{
			implicitKey,
			indent: indent > 0 ? " ".repeat(indent) : "",
			inFlow,
			options: { blockQuote: true, lineWidth: -1 },
		},
	);
	const end = context.end ?? [{ type: "newline", offset: -1, indent, source: "\n" }];
	switch (source[0]) {
		case "|":
		case ">": {
			const he = source.indexOf("\n");
			const head = source.substring(0, he);
			const body = source.substring(he + 1) + "\n";
			const props = [{ type: "block-scalar-header", offset, indent, source: head }];
			if (!addEndtoBlockProps(props, end))
				props.push({ type: "newline", offset: -1, indent, source: "\n" });
			return { type: "block-scalar", offset, indent, props, source: body };
		}
		case '"':
			return { type: "double-quoted-scalar", offset, indent, source, end };
		case "'":
			return { type: "single-quoted-scalar", offset, indent, source, end };
		default:
			return { type: "scalar", offset, indent, source, end };
	}
});
/** @line 40 */
(function sn(s, e) {
	let { implicitKey: t = !1, indent: n, inFlow: i = !1, offset: r = -1, type: o = "PLAIN" } = e,
		l = le(
			{ type: o, value: s },
			{
				implicitKey: t,
				indent: n > 0 ? " ".repeat(n) : "",
				inFlow: i,
				options: { blockQuote: !0, lineWidth: -1 },
			},
		),
		a = e.end ?? [
			{
				type: "newline",
				offset: -1,
				indent: n,
				source: `
`,
			},
		];
	switch (l[0]) {
		case "|":
		case ">": {
			let c = l.indexOf(`
`),
				p = l.substring(0, c),
				f =
					l.substring(c + 1) +
					`
`,
				u = [{ type: "block-scalar-header", offset: r, indent: n, source: p }];
			return (
				rn(u, a) ||
					u.push({
						type: "newline",
						offset: -1,
						indent: n,
						source: `
`,
					}),
				{ type: "block-scalar", offset: r, indent: n, props: u, source: f }
			);
		}
		case '"':
			return { type: "double-quoted-scalar", offset: r, indent: n, source: l, end: a };
		case "'":
			return { type: "single-quoted-scalar", offset: r, indent: n, source: l, end: a };
		default:
			return { type: "scalar", offset: r, indent: n, source: l, end: a };
	}
});
/** @line 40 */
(function t_(e, t) {
	let { implicitKey: s = !1, indent: n, inFlow: i = !1, offset: r = -1, type: o = "PLAIN" } = t,
		l = el(
			{ type: o, value: e },
			{
				implicitKey: s,
				indent: n > 0 ? " ".repeat(n) : "",
				inFlow: i,
				options: { blockQuote: !0, lineWidth: -1 },
			},
		),
		a = t.end ?? [{ type: "newline", offset: -1, indent: n, source: "\n" }];
	switch (l[0]) {
		case "|":
		case ">": {
			let e = l.indexOf("\n"),
				t = l.substring(0, e),
				s = l.substring(e + 1) + "\n",
				i = [{ type: "block-scalar-header", offset: r, indent: n, source: t }];
			return (
				tB(i, a) || i.push({ type: "newline", offset: -1, indent: n, source: "\n" }),
				{ type: "block-scalar", offset: r, indent: n, props: i, source: s }
			);
		}
		case '"':
			return { type: "double-quoted-scalar", offset: r, indent: n, source: l, end: a };
		case "'":
			return { type: "single-quoted-scalar", offset: r, indent: n, source: l, end: a };
		default:
			return { type: "scalar", offset: r, indent: n, source: l, end: a };
	}
});
/** @line 88 */
(function setScalarValue(token, value, context = {}) {
	let { afterKey = false, implicitKey = false, inFlow = false, type } = context;
	let indent = "indent" in token ? token.indent : null;
	if (afterKey && typeof indent === "number") indent += 2;
	if (!type)
		switch (token.type) {
			case "single-quoted-scalar":
				type = "QUOTE_SINGLE";
				break;
			case "double-quoted-scalar":
				type = "QUOTE_DOUBLE";
				break;
			case "block-scalar": {
				const header = token.props[0];
				if (header.type !== "block-scalar-header") throw new Error("Invalid block scalar header");
				type = header.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
				break;
			}
			default:
				type = "PLAIN";
		}
	const source = stringifyString(
		{ type, value },
		{
			implicitKey: implicitKey || indent === null,
			indent: indent !== null && indent > 0 ? " ".repeat(indent) : "",
			inFlow,
			options: { blockQuote: true, lineWidth: -1 },
		},
	);
	switch (source[0]) {
		case "|":
		case ">":
			setBlockScalarValue(token, source);
			break;
		case '"':
			setFlowScalarValue(token, source, "double-quoted-scalar");
			break;
		case "'":
			setFlowScalarValue(token, source, "single-quoted-scalar");
			break;
		default:
			setFlowScalarValue(token, source, "scalar");
	}
});
/** @line 88 */
(function nn(s, e, t = {}) {
	let { afterKey: n = !1, implicitKey: i = !1, inFlow: r = !1, type: o } = t,
		l = "indent" in s ? s.indent : null;
	if ((n && typeof l == "number" && (l += 2), !o))
		switch (s.type) {
			case "single-quoted-scalar":
				o = "QUOTE_SINGLE";
				break;
			case "double-quoted-scalar":
				o = "QUOTE_DOUBLE";
				break;
			case "block-scalar": {
				let c = s.props[0];
				if (c.type !== "block-scalar-header") throw new Error("Invalid block scalar header");
				o = c.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
				break;
			}
			default:
				o = "PLAIN";
		}
	let a = le(
		{ type: o, value: e },
		{
			implicitKey: i || l === null,
			indent: l !== null && l > 0 ? " ".repeat(l) : "",
			inFlow: r,
			options: { blockQuote: !0, lineWidth: -1 },
		},
	);
	switch (a[0]) {
		case "|":
		case ">":
			Fn(s, a);
			break;
		case '"':
			cs(s, a, "double-quoted-scalar");
			break;
		case "'":
			cs(s, a, "single-quoted-scalar");
			break;
		default:
			cs(s, a, "scalar");
	}
});
/** @line 88 */
(function tM(e, t, s = {}) {
	let { afterKey: n = !1, implicitKey: i = !1, inFlow: r = !1, type: o } = s,
		l = "indent" in e ? e.indent : null;
	if ((n && "number" == typeof l && (l += 2), !o))
		switch (e.type) {
			case "single-quoted-scalar":
				o = "QUOTE_SINGLE";
				break;
			case "double-quoted-scalar":
				o = "QUOTE_DOUBLE";
				break;
			case "block-scalar": {
				let t = e.props[0];
				if ("block-scalar-header" !== t.type) throw Error("Invalid block scalar header");
				o = ">" === t.source[0] ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
				break;
			}
			default:
				o = "PLAIN";
		}
	let a = el(
		{ type: o, value: t },
		{
			implicitKey: i || null === l,
			indent: null !== l && l > 0 ? " ".repeat(l) : "",
			inFlow: r,
			options: { blockQuote: !0, lineWidth: -1 },
		},
	);
	switch (a[0]) {
		case "|":
		case ">":
			!(function (e, t) {
				let s = t.indexOf("\n"),
					n = t.substring(0, s),
					i = t.substring(s + 1) + "\n";
				if ("block-scalar" === e.type) {
					let t = e.props[0];
					if ("block-scalar-header" !== t.type) throw Error("Invalid block scalar header");
					((t.source = n), (e.source = i));
				} else {
					let { offset: t } = e,
						s = "indent" in e ? e.indent : -1,
						r = [{ type: "block-scalar-header", offset: t, indent: s, source: n }];
					for (let t of (tB(r, "end" in e ? e.end : void 0) ||
						r.push({ type: "newline", offset: -1, indent: s, source: "\n" }),
					Object.keys(e)))
						"type" !== t && "offset" !== t && delete e[t];
					Object.assign(e, { type: "block-scalar", indent: s, props: r, source: i });
				}
			})(e, a);
			break;
		case '"':
			tK(e, a, "double-quoted-scalar");
			break;
		case "'":
			tK(e, a, "single-quoted-scalar");
			break;
		default:
			tK(e, a, "scalar");
	}
});
/** @line 132 */
(function setBlockScalarValue(token, source) {
	const he = source.indexOf("\n");
	const head = source.substring(0, he);
	const body = source.substring(he + 1) + "\n";
	if (token.type === "block-scalar") {
		const header = token.props[0];
		if (header.type !== "block-scalar-header") throw new Error("Invalid block scalar header");
		header.source = head;
		token.source = body;
	} else {
		const { offset } = token;
		const indent = "indent" in token ? token.indent : -1;
		const props = [{ type: "block-scalar-header", offset, indent, source: head }];
		if (!addEndtoBlockProps(props, "end" in token ? token.end : void 0))
			props.push({ type: "newline", offset: -1, indent, source: "\n" });
		for (const key of Object.keys(token)) if (key !== "type" && key !== "offset") delete token[key];
		Object.assign(token, { type: "block-scalar", indent, props, source: body });
	}
});
/** @line 132 */
(function Fn(s, e) {
	let t = e.indexOf(`
`),
		n = e.substring(0, t),
		i =
			e.substring(t + 1) +
			`
`;
	if (s.type === "block-scalar") {
		let r = s.props[0];
		if (r.type !== "block-scalar-header") throw new Error("Invalid block scalar header");
		((r.source = n), (s.source = i));
	} else {
		let { offset: r } = s,
			o = "indent" in s ? s.indent : -1,
			l = [{ type: "block-scalar-header", offset: r, indent: o, source: n }];
		rn(l, "end" in s ? s.end : void 0) ||
			l.push({
				type: "newline",
				offset: -1,
				indent: o,
				source: `
`,
			});
		for (let a of Object.keys(s)) a !== "type" && a !== "offset" && delete s[a];
		Object.assign(s, { type: "block-scalar", indent: o, props: l, source: i });
	}
});
/** @line 158 */
(function addEndtoBlockProps(props, end) {
	if (end)
		for (const st of end)
			switch (st.type) {
				case "space":
				case "comment":
					props.push(st);
					break;
				case "newline":
					props.push(st);
					return true;
			}
	return false;
});
/** @line 158 */
(function rn(s, e) {
	if (e)
		for (let t of e)
			switch (t.type) {
				case "space":
				case "comment":
					s.push(t);
					break;
				case "newline":
					return (s.push(t), !0);
			}
	return !1;
});
/** @line 172 */
(function setFlowScalarValue(token, source, type) {
	switch (token.type) {
		case "scalar":
		case "double-quoted-scalar":
		case "single-quoted-scalar":
			token.type = type;
			token.source = source;
			break;
		case "block-scalar": {
			const end = token.props.slice(1);
			let oa = source.length;
			if (token.props[0].type === "block-scalar-header") oa -= token.props[0].source.length;
			for (const tok of end) tok.offset += oa;
			delete token.props;
			Object.assign(token, { type, source, end });
			break;
		}
		case "block-map":
		case "block-seq": {
			const offset = token.offset + source.length;
			const nl = { type: "newline", offset, indent: token.indent, source: "\n" };
			delete token.items;
			Object.assign(token, { type, source, end: [nl] });
			break;
		}
		default: {
			const indent = "indent" in token ? token.indent : -1;
			const end =
				"end" in token && Array.isArray(token.end)
					? token.end.filter(
							(st) => st.type === "space" || st.type === "comment" || st.type === "newline",
						)
					: [];
			for (const key of Object.keys(token))
				if (key !== "type" && key !== "offset") delete token[key];
			Object.assign(token, { type, indent, source, end });
		}
	}
});
/** @line 172 */
(function cs(s, e, t) {
	switch (s.type) {
		case "scalar":
		case "double-quoted-scalar":
		case "single-quoted-scalar":
			((s.type = t), (s.source = e));
			break;
		case "block-scalar": {
			let n = s.props.slice(1),
				i = e.length;
			s.props[0].type === "block-scalar-header" && (i -= s.props[0].source.length);
			for (let r of n) r.offset += i;
			(delete s.props, Object.assign(s, { type: t, source: e, end: n }));
			break;
		}
		case "block-map":
		case "block-seq": {
			let i = {
				type: "newline",
				offset: s.offset + e.length,
				indent: s.indent,
				source: `
`,
			};
			(delete s.items, Object.assign(s, { type: t, source: e, end: [i] }));
			break;
		}
		default: {
			let n = "indent" in s ? s.indent : -1,
				i =
					"end" in s && Array.isArray(s.end)
						? s.end.filter(
								(r) => r.type === "space" || r.type === "comment" || r.type === "newline",
							)
						: [];
			for (let r of Object.keys(s)) r !== "type" && r !== "offset" && delete s[r];
			Object.assign(s, { type: t, indent: n, source: e, end: i });
		}
	}
});
/** @line 172 */
(function tK(e, t, s) {
	switch (e.type) {
		case "scalar":
		case "double-quoted-scalar":
		case "single-quoted-scalar":
			((e.type = s), (e.source = t));
			break;
		case "block-scalar": {
			let n = e.props.slice(1),
				i = t.length;
			for (let t of ("block-scalar-header" === e.props[0].type && (i -= e.props[0].source.length),
			n))
				t.offset += i;
			(delete e.props, Object.assign(e, { type: s, source: t, end: n }));
			break;
		}
		case "block-map":
		case "block-seq": {
			let n = { type: "newline", offset: e.offset + t.length, indent: e.indent, source: "\n" };
			(delete e.items, Object.assign(e, { type: s, source: t, end: [n] }));
			break;
		}
		default: {
			let n = "indent" in e ? e.indent : -1,
				i =
					"end" in e && Array.isArray(e.end)
						? e.end.filter(
								(e) => "space" === e.type || "comment" === e.type || "newline" === e.type,
							)
						: [];
			for (let t of Object.keys(e)) "type" !== t && "offset" !== t && delete e[t];
			Object.assign(e, { type: s, indent: n, source: t, end: i });
		}
	}
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/parse/cst-stringify.js
 * @license ISC
 */
/** @line 8 */
(function stringifyToken(token) {
	switch (token.type) {
		case "block-scalar": {
			let res = "";
			for (const tok of token.props) res += stringifyToken(tok);
			return res + token.source;
		}
		case "block-map":
		case "block-seq": {
			let res = "";
			for (const item of token.items) res += stringifyItem(item);
			return res;
		}
		case "flow-collection": {
			let res = token.start.source;
			for (const item of token.items) res += stringifyItem(item);
			for (const st of token.end) res += st.source;
			return res;
		}
		case "document": {
			let res = stringifyItem(token);
			if (token.end) for (const st of token.end) res += st.source;
			return res;
		}
		default: {
			let res = token.source;
			if ("end" in token && token.end) for (const st of token.end) res += st.source;
			return res;
		}
	}
});
/** @line 47 */
(function stringifyItem({ start, key, sep, value }) {
	let res = "";
	for (const st of start) res += st.source;
	if (key) res += stringifyToken(key);
	if (sep) for (const st of sep) res += st.source;
	if (value) res += stringifyToken(value);
	return res;
});
/** @line 47 */
(function Mt({ start: s, key: e, sep: t, value: n }) {
	let i = "";
	for (let r of s) i += r.source;
	if ((e && (i += Bt(e)), t)) for (let r of t) i += r.source;
	return (n && (i += Bt(n)), i);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/parse/cst-visit.js
 * @license ISC
 */
/** @line 32 */
(function visit2(cst, visitor) {
	if ("type" in cst && cst.type === "document") cst = { start: cst.start, value: cst.value };
	_visit(Object.freeze([]), cst, visitor);
});
/** @line 32 */
(function ge(s, e) {
	("type" in s && s.type === "document" && (s = { start: s.start, value: s.value }),
		an(Object.freeze([]), s, e));
});
/** @line 32 */
(function tF(e, t) {
	("type" in e && "document" === e.type && (e = { start: e.start, value: e.value }),
		(function e(t, s, n) {
			let i = n(s, t);
			if ("symbol" == typeof i) return i;
			for (let r of ["key", "value"]) {
				let o = s[r];
				if (o && "items" in o) {
					for (let s = 0; s < o.items.length; ++s) {
						let i = e(Object.freeze(t.concat([[r, s]])), o.items[s], n);
						if ("number" == typeof i) s = i - 1;
						else {
							if (i === tP) return tP;
							i === tR && (o.items.splice(s, 1), (s -= 1));
						}
					}
					"function" == typeof i && "key" === r && (i = i(s, t));
				}
			}
			return "function" == typeof i ? i(s, t) : i;
		})(Object.freeze([]), e, t));
});
/** @line 47 */
(cst, path) => {
	let item = cst;
	for (const [field, index] of path) {
		const tok = item?.[field];
		if (tok && "items" in tok) {
			item = tok.items[index];
		} else return void 0;
	}
	return item;
};
/** @line 47 */
(s, e) => {
	let t = s;
	for (let [n, i] of e) {
		let r = t?.[n];
		if (r && "items" in r) t = r.items[i];
		else return;
	}
	return t;
};
/** @line 47 */
(e, t) => {
	let s = e;
	for (let [e, n] of t) {
		let t = s?.[e];
		if (!t || !("items" in t)) return;
		s = t.items[n];
	}
	return s;
};
/** @line 64 */
(cst, path) => {
	const parent = visit2.itemAtPath(cst, path.slice(0, -1));
	const field = path[path.length - 1][0];
	const coll = parent?.[field];
	if (coll && "items" in coll) return coll;
	throw new Error("Parent collection not found");
};
/** @line 64 */
(s, e) => {
	let t = ge.itemAtPath(s, e.slice(0, -1)),
		n = e[e.length - 1][0],
		i = t?.[n];
	if (i && "items" in i) return i;
	throw new Error("Parent collection not found");
};
/** @line 64 */
(e, t) => {
	let s = tF.itemAtPath(e, t.slice(0, -1)),
		n = t[t.length - 1][0],
		i = s?.[n];
	if (i && "items" in i) return i;
	throw Error("Parent collection not found");
};
/** @line 72 */
(function _visit(path, item, visitor) {
	let ctrl = visitor(item, path);
	if (typeof ctrl === "symbol") return ctrl;
	for (const field of ["key", "value"]) {
		const token = item[field];
		if (token && "items" in token) {
			for (let i = 0; i < token.items.length; ++i) {
				const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
				if (typeof ci === "number") i = ci - 1;
				else if (ci === BREAK2) return BREAK2;
				else if (ci === REMOVE2) {
					token.items.splice(i, 1);
					i -= 1;
				}
			}
			if (typeof ctrl === "function" && field === "key") ctrl = ctrl(item, path);
		}
	}
	return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
});
/** @line 72 */
(function an(s, e, t) {
	let n = t(e, s);
	if (typeof n == "symbol") return n;
	for (let i of ["key", "value"]) {
		let r = e[i];
		if (r && "items" in r) {
			for (let o = 0; o < r.items.length; ++o) {
				let l = an(Object.freeze(s.concat([[i, o]])), r.items[o], t);
				if (typeof l == "number") o = l - 1;
				else {
					if (l === fs) return fs;
					l === ln && (r.items.splice(o, 1), (o -= 1));
				}
			}
			typeof n == "function" && i === "key" && (n = n(e, s));
		}
	}
	return typeof n == "function" ? n(e, s) : n;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/parse/cst.js
 * @license ISC
 */
/** @line 23 */
(function prettyToken(token) {
	switch (token) {
		case BOM:
			return "<BOM>";
		case DOCUMENT:
			return "<DOC>";
		case FLOW_END:
			return "<FLOW_END>";
		case SCALAR2:
			return "<SCALAR>";
		default:
			return JSON.stringify(token);
	}
});
/** @line 38 */
(function tokenType(source) {
	switch (source) {
		case BOM:
			return "byte-order-mark";
		case DOCUMENT:
			return "doc-mode";
		case FLOW_END:
			return "flow-error-end";
		case SCALAR2:
			return "scalar";
		case "---":
			return "doc-start";
		case "...":
			return "doc-end";
		case "":
		case "\n":
		case "\r\n":
			return "newline";
		case "-":
			return "seq-item-ind";
		case "?":
			return "explicit-key-ind";
		case ":":
			return "map-value-ind";
		case "{":
			return "flow-map-start";
		case "}":
			return "flow-map-end";
		case "[":
			return "flow-seq-start";
		case "]":
			return "flow-seq-end";
		case ",":
			return "comma";
	}
	switch (source[0]) {
		case " ":
		case "	":
			return "space";
		case "#":
			return "comment";
		case "%":
			return "directive-line";
		case "*":
			return "alias";
		case "&":
			return "anchor";
		case "!":
			return "tag";
		case "'":
			return "single-quoted-scalar";
		case '"':
			return "double-quoted-scalar";
		case "|":
		case ">":
			return "block-scalar-header";
	}
	return null;
});
/** @line 38 */
(function us(s) {
	switch (s) {
		case ze:
			return "byte-order-mark";
		case Ze:
			return "doc-mode";
		case et:
			return "flow-error-end";
		case Ke:
			return "scalar";
		case "---":
			return "doc-start";
		case "...":
			return "doc-end";
		case "":
		case `
`:
		case `\r
`:
			return "newline";
		case "-":
			return "seq-item-ind";
		case "?":
			return "explicit-key-ind";
		case ":":
			return "map-value-ind";
		case "{":
			return "flow-map-start";
		case "}":
			return "flow-map-end";
		case "[":
			return "flow-seq-start";
		case "]":
			return "flow-seq-end";
		case ",":
			return "comma";
	}
	switch (s[0]) {
		case " ":
		case "	":
			return "space";
		case "#":
			return "comment";
		case "%":
			return "directive-line";
		case "*":
			return "alias";
		case "&":
			return "anchor";
		case "!":
			return "tag";
		case "'":
			return "single-quoted-scalar";
		case '"':
			return "double-quoted-scalar";
		case "|":
		case ">":
			return "block-scalar-header";
	}
	return null;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/parse/lexer.js
 * @license ISC
 */
/** @line 103 */
({
	method() {
		this.atEnd = false;
		this.blockScalarIndent = -1;
		this.blockScalarKeep = false;
		this.buffer = "";
		this.flowKey = false;
		this.flowLevel = 0;
		this.indentNext = 0;
		this.indentValue = 0;
		this.lineEndPos = null;
		this.next = null;
		this.pos = 0;
	},
});
/** @line 103 */
({
	method() {
		((this.atEnd = !1),
			(this.blockScalarIndent = -1),
			(this.blockScalarKeep = !1),
			(this.buffer = ""),
			(this.flowKey = !1),
			(this.flowLevel = 0),
			(this.indentNext = 0),
			(this.indentValue = 0),
			(this.lineEndPos = null),
			(this.next = null),
			(this.pos = 0));
	},
});
/** @line 150 */
({
	*method(source, incomplete = false) {
		if (source) {
			if (typeof source !== "string") throw TypeError("source is not a string");
			this.buffer = this.buffer ? this.buffer + source : source;
			this.lineEndPos = null;
		}
		this.atEnd = !incomplete;
		let next = this.next ?? "stream";
		while (next && (incomplete || this.hasChars(1))) next = yield* this.parseNext(next);
	},
});
/** @line 150 */
({
	*method(e, t = !1) {
		if (e) {
			if (typeof e != "string") throw TypeError("source is not a string");
			((this.buffer = this.buffer ? this.buffer + e : e), (this.lineEndPos = null));
		}
		this.atEnd = !t;
		let n = this.next ?? "stream";
		for (; n && (t || this.hasChars(1));) n = yield* this.parseNext(n);
	},
});
/** @line 150 */
({
	*method(e, t = !1) {
		if (e) {
			if ("string" != typeof e) throw TypeError("source is not a string");
			((this.buffer = this.buffer ? this.buffer + e : e), (this.lineEndPos = null));
		}
		this.atEnd = !t;
		let s = this.next ?? "stream";
		for (; s && (t || this.hasChars(1));) s = yield* this.parseNext(s);
	},
});
/** @line 162 */
({
	method() {
		let i = this.pos;
		let ch = this.buffer[i];
		while (ch === " " || ch === "	") ch = this.buffer[++i];
		if (!ch || ch === "#" || ch === "\n") return true;
		if (ch === "\r") return this.buffer[i + 1] === "\n";
		return false;
	},
});
/** @line 162 */
({
	method() {
		let e = this.pos,
			t = this.buffer[e];
		for (; t === " " || t === "	";) t = this.buffer[++e];
		return !t ||
			t === "#" ||
			t ===
				`
`
			? !0
			: t === "\r"
				? this.buffer[e + 1] ===
					`
`
				: !1;
	},
});
/** @line 162 */
({
	method() {
		let e = this.pos,
			t = this.buffer[e];
		for (; " " === t || "	" === t;) t = this.buffer[++e];
		return !t || "#" === t || "\n" === t || ("\r" === t && "\n" === this.buffer[e + 1]);
	},
});
/** @line 176 */
({
	method(offset) {
		let ch = this.buffer[offset];
		if (this.indentNext > 0) {
			let indent = 0;
			while (ch === " ") ch = this.buffer[++indent + offset];
			if (ch === "\r") {
				const next = this.buffer[indent + offset + 1];
				if (next === "\n" || (!next && !this.atEnd)) return offset + indent + 1;
			}
			return ch === "\n" || indent >= this.indentNext || (!ch && !this.atEnd)
				? offset + indent
				: -1;
		}
		if (ch === "-" || ch === ".") {
			const dt = this.buffer.substr(offset, 3);
			if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3])) return -1;
		}
		return offset;
	},
});
/** @line 176 */
({
	method(e) {
		let t = this.buffer[e];
		if (this.indentNext > 0) {
			let n = 0;
			for (; t === " ";) t = this.buffer[++n + e];
			if (t === "\r") {
				let i = this.buffer[n + e + 1];
				if (
					i ===
						`
` ||
					(!i && !this.atEnd)
				)
					return e + n + 1;
			}
			return t ===
				`
` ||
				n >= this.indentNext ||
				(!t && !this.atEnd)
				? e + n
				: -1;
		}
		if (t === "-" || t === ".") {
			let n = this.buffer.substr(e, 3);
			if ((n === "---" || n === "...") && Z(this.buffer[e + 3])) return -1;
		}
		return e;
	},
});
/** @line 176 */
({
	method(e) {
		let t = this.buffer[e];
		if (this.indentNext > 0) {
			let s = 0;
			for (; " " === t;) t = this.buffer[++s + e];
			if ("\r" === t) {
				let t = this.buffer[s + e + 1];
				if ("\n" === t || (!t && !this.atEnd)) return e + s + 1;
			}
			return "\n" !== t && !(s >= this.indentNext) && (t || this.atEnd) ? -1 : e + s;
		}
		if ("-" === t || "." === t) {
			let t = this.buffer.substr(e, 3);
			if (("---" === t || "..." === t) && tz(this.buffer[e + 3])) return -1;
		}
		return e;
	},
});
/** @line 198 */
({
	method() {
		let end = this.lineEndPos;
		if (typeof end !== "number" || (end !== -1 && end < this.pos)) {
			end = this.buffer.indexOf("\n", this.pos);
			this.lineEndPos = end;
		}
		if (end === -1) return this.atEnd ? this.buffer.substring(this.pos) : null;
		if (this.buffer[end - 1] === "\r") end -= 1;
		return this.buffer.substring(this.pos, end);
	},
});
/** @line 198 */
({
	method() {
		let e = this.lineEndPos;
		return (
			(typeof e != "number" || (e !== -1 && e < this.pos)) &&
				((e = this.buffer.indexOf(
					`
`,
					this.pos,
				)),
				(this.lineEndPos = e)),
			e === -1
				? this.atEnd
					? this.buffer.substring(this.pos)
					: null
				: (this.buffer[e - 1] === "\r" && (e -= 1), this.buffer.substring(this.pos, e))
		);
	},
});
/** @line 198 */
({
	method() {
		let e = this.lineEndPos;
		return (("number" != typeof e || (-1 !== e && e < this.pos)) &&
			((e = this.buffer.indexOf("\n", this.pos)), (this.lineEndPos = e)),
		-1 === e)
			? this.atEnd
				? this.buffer.substring(this.pos)
				: null
			: ("\r" === this.buffer[e - 1] && (e -= 1), this.buffer.substring(this.pos, e));
	},
});
/** @line 213 */
({
	method(state) {
		this.buffer = this.buffer.substring(this.pos);
		this.pos = 0;
		this.lineEndPos = null;
		this.next = state;
		return null;
	},
});
/** @line 213 */
({
	method(e) {
		return (
			(this.buffer = this.buffer.substring(this.pos)),
			(this.pos = 0),
			(this.lineEndPos = null),
			(this.next = e),
			null
		);
	},
});
/** @line 223 */
({
	*method(next) {
		switch (next) {
			case "stream":
				return yield* this.parseStream();
			case "line-start":
				return yield* this.parseLineStart();
			case "block-start":
				return yield* this.parseBlockStart();
			case "doc":
				return yield* this.parseDocument();
			case "flow":
				return yield* this.parseFlowCollection();
			case "quoted-scalar":
				return yield* this.parseQuotedScalar();
			case "block-scalar":
				return yield* this.parseBlockScalar();
			case "plain-scalar":
				return yield* this.parsePlainScalar();
		}
	},
});
/** @line 243 */
({
	*method() {
		let line = this.getLine();
		if (line === null) return this.setNext("stream");
		if (line[0] === BOM) {
			yield* this.pushCount(1);
			line = line.substring(1);
		}
		if (line[0] === "%") {
			let dirEnd = line.length;
			let cs = line.indexOf("#");
			while (cs !== -1) {
				const ch = line[cs - 1];
				if (ch === " " || ch === "	") {
					dirEnd = cs - 1;
					break;
				} else {
					cs = line.indexOf("#", cs + 1);
				}
			}
			while (true) {
				const ch = line[dirEnd - 1];
				if (ch === " " || ch === "	") dirEnd -= 1;
				else break;
			}
			const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
			yield* this.pushCount(line.length - n);
			this.pushNewline();
			return "stream";
		}
		if (this.atLineEnd()) {
			const sp = yield* this.pushSpaces(true);
			yield* this.pushCount(line.length - sp);
			yield* this.pushNewline();
			return "stream";
		}
		yield DOCUMENT;
		return yield* this.parseLineStart();
	},
});
/** @line 243 */
({
	*method() {
		let e = this.getLine();
		if (e === null) return this.setNext("stream");
		if ((e[0] === ze && (yield* this.pushCount(1), (e = e.substring(1))), e[0] === "%")) {
			let t = e.length,
				n = e.indexOf("#");
			for (; n !== -1;) {
				let r = e[n - 1];
				if (r === " " || r === "	") {
					t = n - 1;
					break;
				} else n = e.indexOf("#", n + 1);
			}
			for (;;) {
				let r = e[t - 1];
				if (r === " " || r === "	") t -= 1;
				else break;
			}
			let i = (yield* this.pushCount(t)) + (yield* this.pushSpaces(!0));
			return (yield* this.pushCount(e.length - i), this.pushNewline(), "stream");
		}
		if (this.atLineEnd()) {
			let t = yield* this.pushSpaces(!0);
			return (yield* this.pushCount(e.length - t), yield* this.pushNewline(), "stream");
		}
		return (yield Ze, yield* this.parseLineStart());
	},
});
/** @line 243 */
({
	*method() {
		let e = this.getLine();
		if (null === e) return this.setNext("stream");
		if ((e[0] === tJ && (yield* this.pushCount(1), (e = e.substring(1))), "%" === e[0])) {
			let t = e.length,
				s = e.indexOf("#");
			for (; -1 !== s;) {
				let n = e[s - 1];
				if (" " === n || "	" === n) {
					t = s - 1;
					break;
				}
				s = e.indexOf("#", s + 1);
			}
			for (;;) {
				let s = e[t - 1];
				if (" " === s || "	" === s) t -= 1;
				else break;
			}
			let n = (yield* this.pushCount(t)) + (yield* this.pushSpaces(!0));
			return (yield* this.pushCount(e.length - n), this.pushNewline(), "stream");
		}
		if (this.atLineEnd()) {
			let t = yield* this.pushSpaces(!0);
			return (yield* this.pushCount(e.length - t), yield* this.pushNewline(), "stream");
		}
		return (yield tV, yield* this.parseLineStart());
	},
});
/** @line 285 */
({
	*method() {
		const ch = this.charAt(0);
		if (!ch && !this.atEnd) return this.setNext("line-start");
		if (ch === "-" || ch === ".") {
			if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
			const s = this.peek(3);
			if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
				yield* this.pushCount(3);
				this.indentValue = 0;
				this.indentNext = 0;
				return s === "---" ? "doc" : "stream";
			}
		}
		this.indentValue = yield* this.pushSpaces(false);
		if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
			this.indentNext = this.indentValue;
		return yield* this.parseBlockStart();
	},
});
/** @line 285 */
({
	*method() {
		let e = this.charAt(0);
		if (!e && !this.atEnd) return this.setNext("line-start");
		if (e === "-" || e === ".") {
			if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
			let t = this.peek(3);
			if ((t === "---" || t === "...") && Z(this.charAt(3)))
				return (
					yield* this.pushCount(3),
					(this.indentValue = 0),
					(this.indentNext = 0),
					t === "---" ? "doc" : "stream"
				);
		}
		return (
			(this.indentValue = yield* this.pushSpaces(!1)),
			this.indentNext > this.indentValue &&
				!Z(this.charAt(1)) &&
				(this.indentNext = this.indentValue),
			yield* this.parseBlockStart()
		);
	},
});
/** @line 285 */
({
	*method() {
		let e = this.charAt(0);
		if (!e && !this.atEnd) return this.setNext("line-start");
		if ("-" === e || "." === e) {
			if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
			let e = this.peek(3);
			if (("---" === e || "..." === e) && tz(this.charAt(3)))
				return (
					yield* this.pushCount(3),
					(this.indentValue = 0),
					(this.indentNext = 0),
					"---" === e ? "doc" : "stream"
				);
		}
		return (
			(this.indentValue = yield* this.pushSpaces(!1)),
			this.indentNext > this.indentValue &&
				!tz(this.charAt(1)) &&
				(this.indentNext = this.indentValue),
			yield* this.parseBlockStart()
		);
	},
});
/** @line 305 */
({
	*method() {
		const [ch0, ch1] = this.peek(2);
		if (!ch1 && !this.atEnd) return this.setNext("block-start");
		if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
			const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
			this.indentNext = this.indentValue + 1;
			this.indentValue += n;
			return "block-start";
		}
		return "doc";
	},
});
/** @line 305 */
({
	*method() {
		let [e, t] = this.peek(2);
		if (!t && !this.atEnd) return this.setNext("block-start");
		if ((e === "-" || e === "?" || e === ":") && Z(t)) {
			let n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(!0));
			return ((this.indentNext = this.indentValue + 1), (this.indentValue += n), "block-start");
		}
		return "doc";
	},
});
/** @line 305 */
({
	*method() {
		let [e, t] = this.peek(2);
		if (!t && !this.atEnd) return this.setNext("block-start");
		if (("-" === e || "?" === e || ":" === e) && tz(t)) {
			let e = (yield* this.pushCount(1)) + (yield* this.pushSpaces(!0));
			return ((this.indentNext = this.indentValue + 1), (this.indentValue += e), "block-start");
		}
		return "doc";
	},
});
/** @line 317 */
({
	*method() {
		yield* this.pushSpaces(true);
		const line = this.getLine();
		if (line === null) return this.setNext("doc");
		let n = yield* this.pushIndicators();
		switch (line[n]) {
			case "#":
				yield* this.pushCount(line.length - n);
			// fallthrough
			case void 0:
				yield* this.pushNewline();
				return yield* this.parseLineStart();
			case "{":
			case "[":
				yield* this.pushCount(1);
				this.flowKey = false;
				this.flowLevel = 1;
				return "flow";
			case "}":
			case "]":
				yield* this.pushCount(1);
				return "doc";
			case "*":
				yield* this.pushUntil(isNotAnchorChar);
				return "doc";
			case '"':
			case "'":
				return yield* this.parseQuotedScalar();
			case "|":
			case ">":
				n += yield* this.parseBlockScalarHeader();
				n += yield* this.pushSpaces(true);
				yield* this.pushCount(line.length - n);
				yield* this.pushNewline();
				return yield* this.parseBlockScalar();
			default:
				return yield* this.parsePlainScalar();
		}
	},
});
/** @line 317 */
({
	*method() {
		yield* this.pushSpaces(!0);
		let e = this.getLine();
		if (e === null) return this.setNext("doc");
		let t = yield* this.pushIndicators();
		switch (e[t]) {
			case "#":
				yield* this.pushCount(e.length - t);
			case void 0:
				return (yield* this.pushNewline(), yield* this.parseLineStart());
			case "{":
			case "[":
				return (yield* this.pushCount(1), (this.flowKey = !1), (this.flowLevel = 1), "flow");
			case "}":
			case "]":
				return (yield* this.pushCount(1), "doc");
			case "*":
				return (yield* this.pushUntil(hs), "doc");
			case '"':
			case "'":
				return yield* this.parseQuotedScalar();
			case "|":
			case ">":
				return (
					(t += yield* this.parseBlockScalarHeader()),
					(t += yield* this.pushSpaces(!0)),
					yield* this.pushCount(e.length - t),
					yield* this.pushNewline(),
					yield* this.parseBlockScalar()
				);
			default:
				return yield* this.parsePlainScalar();
		}
	},
});
/** @line 317 */
({
	*method() {
		yield* this.pushSpaces(!0);
		let e = this.getLine();
		if (null === e) return this.setNext("doc");
		let t = yield* this.pushIndicators();
		switch (e[t]) {
			case "#":
				yield* this.pushCount(e.length - t);
			case void 0:
				return (yield* this.pushNewline(), yield* this.parseLineStart());
			case "{":
			case "[":
				return (yield* this.pushCount(1), (this.flowKey = !1), (this.flowLevel = 1), "flow");
			case "}":
			case "]":
				return (yield* this.pushCount(1), "doc");
			case "*":
				return (yield* this.pushUntil(t9), "doc");
			case '"':
			case "'":
				return yield* this.parseQuotedScalar();
			case "|":
			case ">":
				return (
					(t += yield* this.parseBlockScalarHeader()),
					(t += yield* this.pushSpaces(!0)),
					yield* this.pushCount(e.length - t),
					yield* this.pushNewline(),
					yield* this.parseBlockScalar()
				);
			default:
				return yield* this.parsePlainScalar();
		}
	},
});
/** @line 358 */
({
	*method() {
		let nl, sp;
		let indent = -1;
		do {
			nl = yield* this.pushNewline();
			if (nl > 0) {
				sp = yield* this.pushSpaces(false);
				this.indentValue = indent = sp;
			} else {
				sp = 0;
			}
			sp += yield* this.pushSpaces(true);
		} while (nl + sp > 0);
		const line = this.getLine();
		if (line === null) return this.setNext("flow");
		if (
			(indent !== -1 && indent < this.indentNext && line[0] !== "#") ||
			(indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3]))
		) {
			const atFlowEndMarker =
				indent === this.indentNext - 1 &&
				this.flowLevel === 1 &&
				(line[0] === "]" || line[0] === "}");
			if (!atFlowEndMarker) {
				this.flowLevel = 0;
				yield FLOW_END;
				return yield* this.parseLineStart();
			}
		}
		let n = 0;
		while (line[n] === ",") {
			n += yield* this.pushCount(1);
			n += yield* this.pushSpaces(true);
			this.flowKey = false;
		}
		n += yield* this.pushIndicators();
		switch (line[n]) {
			case void 0:
				return "flow";
			case "#":
				yield* this.pushCount(line.length - n);
				return "flow";
			case "{":
			case "[":
				yield* this.pushCount(1);
				this.flowKey = false;
				this.flowLevel += 1;
				return "flow";
			case "}":
			case "]":
				yield* this.pushCount(1);
				this.flowKey = true;
				this.flowLevel -= 1;
				return this.flowLevel ? "flow" : "doc";
			case "*":
				yield* this.pushUntil(isNotAnchorChar);
				return "flow";
			case '"':
			case "'":
				this.flowKey = true;
				return yield* this.parseQuotedScalar();
			case ":": {
				const next = this.charAt(1);
				if (this.flowKey || isEmpty(next) || next === ",") {
					this.flowKey = false;
					yield* this.pushCount(1);
					yield* this.pushSpaces(true);
					return "flow";
				}
			}
			// fallthrough
			default:
				this.flowKey = false;
				return yield* this.parsePlainScalar();
		}
	},
});
/** @line 358 */
({
	*method() {
		let e,
			t,
			n = -1;
		do
			((e = yield* this.pushNewline()),
				e > 0 ? ((t = yield* this.pushSpaces(!1)), (this.indentValue = n = t)) : (t = 0),
				(t += yield* this.pushSpaces(!0)));
		while (e + t > 0);
		let i = this.getLine();
		if (i === null) return this.setNext("flow");
		if (
			((n !== -1 && n < this.indentNext && i[0] !== "#") ||
				(n === 0 && (i.startsWith("---") || i.startsWith("...")) && Z(i[3]))) &&
			!(n === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))
		)
			return ((this.flowLevel = 0), yield et, yield* this.parseLineStart());
		let r = 0;
		for (; i[r] === ",";)
			((r += yield* this.pushCount(1)), (r += yield* this.pushSpaces(!0)), (this.flowKey = !1));
		switch (((r += yield* this.pushIndicators()), i[r])) {
			case void 0:
				return "flow";
			case "#":
				return (yield* this.pushCount(i.length - r), "flow");
			case "{":
			case "[":
				return (yield* this.pushCount(1), (this.flowKey = !1), (this.flowLevel += 1), "flow");
			case "}":
			case "]":
				return (
					yield* this.pushCount(1),
					(this.flowKey = !0),
					(this.flowLevel -= 1),
					this.flowLevel ? "flow" : "doc"
				);
			case "*":
				return (yield* this.pushUntil(hs), "flow");
			case '"':
			case "'":
				return ((this.flowKey = !0), yield* this.parseQuotedScalar());
			case ":": {
				let o = this.charAt(1);
				if (this.flowKey || Z(o) || o === ",")
					return (
						(this.flowKey = !1), yield* this.pushCount(1), yield* this.pushSpaces(!0), "flow"
					);
			}
			default:
				return ((this.flowKey = !1), yield* this.parsePlainScalar());
		}
	},
});
/** @line 358 */
({
	*method() {
		let e,
			t,
			s = -1;
		do
			((e = yield* this.pushNewline()) > 0
				? ((t = yield* this.pushSpaces(!1)), (this.indentValue = s = t))
				: (t = 0),
				(t += yield* this.pushSpaces(!0)));
		while (e + t > 0);
		let n = this.getLine();
		if (null === n) return this.setNext("flow");
		if (
			((-1 !== s && s < this.indentNext && "#" !== n[0]) ||
				(0 === s && (n.startsWith("---") || n.startsWith("...")) && tz(n[3]))) &&
			(s !== this.indentNext - 1 || 1 !== this.flowLevel || ("]" !== n[0] && "}" !== n[0]))
		)
			return ((this.flowLevel = 0), yield tY, yield* this.parseLineStart());
		let i = 0;
		for (; "," === n[i];)
			((i += yield* this.pushCount(1)), (i += yield* this.pushSpaces(!0)), (this.flowKey = !1));
		switch (n[(i += yield* this.pushIndicators())]) {
			case void 0:
				return "flow";
			case "#":
				return (yield* this.pushCount(n.length - i), "flow");
			case "{":
			case "[":
				return (yield* this.pushCount(1), (this.flowKey = !1), (this.flowLevel += 1), "flow");
			case "}":
			case "]":
				return (
					yield* this.pushCount(1),
					(this.flowKey = !0),
					(this.flowLevel -= 1),
					this.flowLevel ? "flow" : "doc"
				);
			case "*":
				return (yield* this.pushUntil(t9), "flow");
			case '"':
			case "'":
				return ((this.flowKey = !0), yield* this.parseQuotedScalar());
			case ":": {
				let e = this.charAt(1);
				if (this.flowKey || tz(e) || "," === e)
					return (
						(this.flowKey = !1), yield* this.pushCount(1), yield* this.pushSpaces(!0), "flow"
					);
			}
			default:
				return ((this.flowKey = !1), yield* this.parsePlainScalar());
		}
	},
});
/** @line 439 */
({
	*method() {
		const quote = this.charAt(0);
		let end = this.buffer.indexOf(quote, this.pos + 1);
		if (quote === "'") {
			while (end !== -1 && this.buffer[end + 1] === "'") end = this.buffer.indexOf("'", end + 2);
		} else {
			while (end !== -1) {
				let n = 0;
				while (this.buffer[end - 1 - n] === "\\") n += 1;
				if (n % 2 === 0) break;
				end = this.buffer.indexOf('"', end + 1);
			}
		}
		const qb = this.buffer.substring(0, end);
		let nl = qb.indexOf("\n", this.pos);
		if (nl !== -1) {
			while (nl !== -1) {
				const cs = this.continueScalar(nl + 1);
				if (cs === -1) break;
				nl = qb.indexOf("\n", cs);
			}
			if (nl !== -1) {
				end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
			}
		}
		if (end === -1) {
			if (!this.atEnd) return this.setNext("quoted-scalar");
			end = this.buffer.length;
		}
		yield* this.pushToIndex(end + 1, false);
		return this.flowLevel ? "flow" : "doc";
	},
});
/** @line 439 */
({
	*method() {
		let e = this.charAt(0),
			t = this.buffer.indexOf(e, this.pos + 1);
		if (e === "'")
			for (; t !== -1 && this.buffer[t + 1] === "'";) t = this.buffer.indexOf("'", t + 2);
		else
			for (; t !== -1;) {
				let r = 0;
				for (; this.buffer[t - 1 - r] === "\\";) r += 1;
				if (r % 2 === 0) break;
				t = this.buffer.indexOf('"', t + 1);
			}
		let n = this.buffer.substring(0, t),
			i = n.indexOf(
				`
`,
				this.pos,
			);
		if (i !== -1) {
			for (; i !== -1;) {
				let r = this.continueScalar(i + 1);
				if (r === -1) break;
				i = n.indexOf(
					`
`,
					r,
				);
			}
			i !== -1 && (t = i - (n[i - 1] === "\r" ? 2 : 1));
		}
		if (t === -1) {
			if (!this.atEnd) return this.setNext("quoted-scalar");
			t = this.buffer.length;
		}
		return (yield* this.pushToIndex(t + 1, !1), this.flowLevel ? "flow" : "doc");
	},
});
/** @line 439 */
({
	*method() {
		let e = this.charAt(0),
			t = this.buffer.indexOf(e, this.pos + 1);
		if ("'" === e)
			for (; -1 !== t && "'" === this.buffer[t + 1];) t = this.buffer.indexOf("'", t + 2);
		else
			for (; -1 !== t;) {
				let e = 0;
				for (; "\\" === this.buffer[t - 1 - e];) e += 1;
				if (e % 2 == 0) break;
				t = this.buffer.indexOf('"', t + 1);
			}
		let s = this.buffer.substring(0, t),
			n = s.indexOf("\n", this.pos);
		if (-1 !== n) {
			for (; -1 !== n;) {
				let e = this.continueScalar(n + 1);
				if (-1 === e) break;
				n = s.indexOf("\n", e);
			}
			-1 !== n && (t = n - ("\r" === s[n - 1] ? 2 : 1));
		}
		if (-1 === t) {
			if (!this.atEnd) return this.setNext("quoted-scalar");
			t = this.buffer.length;
		}
		return (yield* this.pushToIndex(t + 1, !1), this.flowLevel ? "flow" : "doc");
	},
});
/** @line 480 */
({
	*method() {
		this.blockScalarIndent = -1;
		this.blockScalarKeep = false;
		let i = this.pos;
		while (true) {
			const ch = this.buffer[++i];
			if (ch === "+") this.blockScalarKeep = true;
			else if (ch > "0" && ch <= "9") this.blockScalarIndent = Number(ch) - 1;
			else if (ch !== "-") break;
		}
		return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
	},
});
/** @line 480 */
({
	*method() {
		((this.blockScalarIndent = -1), (this.blockScalarKeep = !1));
		let e = this.pos;
		for (;;) {
			let t = this.buffer[++e];
			if (t === "+") this.blockScalarKeep = !0;
			else if (t > "0" && t <= "9") this.blockScalarIndent = Number(t) - 1;
			else if (t !== "-") break;
		}
		return yield* this.pushUntil((t) => Z(t) || t === "#");
	},
});
/** @line 480 */
({
	*method() {
		((this.blockScalarIndent = -1), (this.blockScalarKeep = !1));
		let e = this.pos;
		for (;;) {
			let t = this.buffer[++e];
			if ("+" === t) this.blockScalarKeep = !0;
			else if (t > "0" && t <= "9") this.blockScalarIndent = Number(t) - 1;
			else if ("-" !== t) break;
		}
		return yield* this.pushUntil((e) => tz(e) || "#" === e);
	},
});
/** @line 495 */
({
	*method() {
		let nl = this.pos - 1;
		let indent = 0;
		let ch;
		loop: for (let i2 = this.pos; (ch = this.buffer[i2]); ++i2) {
			switch (ch) {
				case " ":
					indent += 1;
					break;
				case "\n":
					nl = i2;
					indent = 0;
					break;
				case "\r": {
					const next = this.buffer[i2 + 1];
					if (!next && !this.atEnd) return this.setNext("block-scalar");
					if (next === "\n") break;
				}
				// fallthrough
				default:
					break loop;
			}
		}
		if (!ch && !this.atEnd) return this.setNext("block-scalar");
		if (indent >= this.indentNext) {
			if (this.blockScalarIndent === -1) this.indentNext = indent;
			else {
				this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
			}
			do {
				const cs = this.continueScalar(nl + 1);
				if (cs === -1) break;
				nl = this.buffer.indexOf("\n", cs);
			} while (nl !== -1);
			if (nl === -1) {
				if (!this.atEnd) return this.setNext("block-scalar");
				nl = this.buffer.length;
			}
		}
		let i = nl + 1;
		ch = this.buffer[i];
		while (ch === " ") ch = this.buffer[++i];
		if (ch === "	") {
			while (ch === "	" || ch === " " || ch === "\r" || ch === "\n") ch = this.buffer[++i];
			nl = i - 1;
		} else if (!this.blockScalarKeep) {
			do {
				let i2 = nl - 1;
				let ch2 = this.buffer[i2];
				if (ch2 === "\r") ch2 = this.buffer[--i2];
				const lastChar = i2;
				while (ch2 === " ") ch2 = this.buffer[--i2];
				if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent > lastChar) nl = i2;
				else break;
			} while (true);
		}
		yield SCALAR2;
		yield* this.pushToIndex(nl + 1, true);
		return yield* this.parseLineStart();
	},
});
/** @line 495 */
({
	*method() {
		let e = this.pos - 1,
			t = 0,
			n;
		e: for (let r = this.pos; (n = this.buffer[r]); ++r)
			switch (n) {
				case " ":
					t += 1;
					break;
				case `
`:
					((e = r), (t = 0));
					break;
				case "\r": {
					let o = this.buffer[r + 1];
					if (!o && !this.atEnd) return this.setNext("block-scalar");
					if (
						o ===
						`
`
					)
						break;
				}
				default:
					break e;
			}
		if (!n && !this.atEnd) return this.setNext("block-scalar");
		if (t >= this.indentNext) {
			this.blockScalarIndent === -1
				? (this.indentNext = t)
				: (this.indentNext =
						this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext));
			do {
				let r = this.continueScalar(e + 1);
				if (r === -1) break;
				e = this.buffer.indexOf(
					`
`,
					r,
				);
			} while (e !== -1);
			if (e === -1) {
				if (!this.atEnd) return this.setNext("block-scalar");
				e = this.buffer.length;
			}
		}
		let i = e + 1;
		for (n = this.buffer[i]; n === " ";) n = this.buffer[++i];
		if (n === "	") {
			for (
				;
				n === "	" ||
				n === " " ||
				n === "\r" ||
				n ===
					`
`;
			)
				n = this.buffer[++i];
			e = i - 1;
		} else if (!this.blockScalarKeep)
			do {
				let r = e - 1,
					o = this.buffer[r];
				o === "\r" && (o = this.buffer[--r]);
				let l = r;
				for (; o === " ";) o = this.buffer[--r];
				if (
					o ===
						`
` &&
					r >= this.pos &&
					r + 1 + t > l
				)
					e = r;
				else break;
			} while (!0);
		return (yield Ke, yield* this.pushToIndex(e + 1, !0), yield* this.parseLineStart());
	},
});
/** @line 495 */
({
	*method() {
		let e,
			t = this.pos - 1,
			s = 0;
		e: for (let n = this.pos; (e = this.buffer[n]); ++n)
			switch (e) {
				case " ":
					s += 1;
					break;
				case "\n":
					((t = n), (s = 0));
					break;
				case "\r": {
					let e = this.buffer[n + 1];
					if (!e && !this.atEnd) return this.setNext("block-scalar");
					if ("\n" === e) break;
				}
				default:
					break e;
			}
		if (!e && !this.atEnd) return this.setNext("block-scalar");
		if (s >= this.indentNext) {
			-1 === this.blockScalarIndent
				? (this.indentNext = s)
				: (this.indentNext =
						this.blockScalarIndent + (0 === this.indentNext ? 1 : this.indentNext));
			do {
				let e = this.continueScalar(t + 1);
				if (-1 === e) break;
				t = this.buffer.indexOf("\n", e);
			} while (-1 !== t);
			if (-1 === t) {
				if (!this.atEnd) return this.setNext("block-scalar");
				t = this.buffer.length;
			}
		}
		let n = t + 1;
		for (e = this.buffer[n]; " " === e;) e = this.buffer[++n];
		if ("	" === e) {
			for (; "	" === e || " " === e || "\r" === e || "\n" === e;) e = this.buffer[++n];
			t = n - 1;
		} else if (!this.blockScalarKeep)
			for (;;) {
				let e = t - 1,
					n = this.buffer[e];
				"\r" === n && (n = this.buffer[--e]);
				let i = e;
				for (; " " === n;) n = this.buffer[--e];
				if ("\n" === n && e >= this.pos && e + 1 + s > i) t = e;
				else break;
			}
		return (yield tW, yield* this.pushToIndex(t + 1, !0), yield* this.parseLineStart());
	},
});
/** @line 570 */
({
	*method() {
		const inFlow = this.flowLevel > 0;
		let end = this.pos - 1;
		let i = this.pos - 1;
		let ch;
		while ((ch = this.buffer[++i])) {
			if (ch === ":") {
				const next = this.buffer[i + 1];
				if (isEmpty(next) || (inFlow && flowIndicatorChars.has(next))) break;
				end = i;
			} else if (isEmpty(ch)) {
				let next = this.buffer[i + 1];
				if (ch === "\r") {
					if (next === "\n") {
						i += 1;
						ch = "\n";
						next = this.buffer[i + 1];
					} else end = i;
				}
				if (next === "#" || (inFlow && flowIndicatorChars.has(next))) break;
				if (ch === "\n") {
					const cs = this.continueScalar(i + 1);
					if (cs === -1) break;
					i = Math.max(i, cs - 2);
				}
			} else {
				if (inFlow && flowIndicatorChars.has(ch)) break;
				end = i;
			}
		}
		if (!ch && !this.atEnd) return this.setNext("plain-scalar");
		yield SCALAR2;
		yield* this.pushToIndex(end + 1, true);
		return inFlow ? "flow" : "doc";
	},
});
/** @line 570 */
({
	*method() {
		let e = this.flowLevel > 0,
			t = this.pos - 1,
			n = this.pos - 1,
			i;
		for (; (i = this.buffer[++n]);)
			if (i === ":") {
				let r = this.buffer[n + 1];
				if (Z(r) || (e && Kt.has(r))) break;
				t = n;
			} else if (Z(i)) {
				let r = this.buffer[n + 1];
				if (
					(i === "\r" &&
						(r ===
						`
`
							? ((n += 1),
								(i = `
`),
								(r = this.buffer[n + 1]))
							: (t = n)),
					r === "#" || (e && Kt.has(r)))
				)
					break;
				if (
					i ===
					`
`
				) {
					let o = this.continueScalar(n + 1);
					if (o === -1) break;
					n = Math.max(n, o - 2);
				}
			} else {
				if (e && Kt.has(i)) break;
				t = n;
			}
		return !i && !this.atEnd
			? this.setNext("plain-scalar")
			: (yield Ke, yield* this.pushToIndex(t + 1, !0), e ? "flow" : "doc");
	},
});
/** @line 570 */
({
	*method() {
		let e,
			t = this.flowLevel > 0,
			s = this.pos - 1,
			n = this.pos - 1;
		for (; (e = this.buffer[++n]);)
			if (":" === e) {
				let e = this.buffer[n + 1];
				if (tz(e) || (t && t1.has(e))) break;
				s = n;
			} else if (tz(e)) {
				let i = this.buffer[n + 1];
				if (
					("\r" === e && ("\n" === i ? ((n += 1), (e = "\n"), (i = this.buffer[n + 1])) : (s = n)),
					"#" === i || (t && t1.has(i)))
				)
					break;
				if ("\n" === e) {
					let e = this.continueScalar(n + 1);
					if (-1 === e) break;
					n = Math.max(n, e - 2);
				}
			} else {
				if (t && t1.has(e)) break;
				s = n;
			}
		return e || this.atEnd
			? (yield tW, yield* this.pushToIndex(s + 1, !0), t ? "flow" : "doc")
			: this.setNext("plain-scalar");
	},
});
/** @line 614 */
({
	*method(n) {
		if (n > 0) {
			yield this.buffer.substr(this.pos, n);
			this.pos += n;
			return n;
		}
		return 0;
	},
});
/** @line 622 */
({
	*method(i, allowEmpty) {
		const s = this.buffer.slice(this.pos, i);
		if (s) {
			yield s;
			this.pos += s.length;
			return s.length;
		} else if (allowEmpty) yield "";
		return 0;
	},
});
/** @line 622 */
({
	*method(e, t) {
		let n = this.buffer.slice(this.pos, e);
		return n ? (yield n, (this.pos += n.length), n.length) : (t && (yield ""), 0);
	},
});
/** @line 633 */
({
	*method() {
		let n = 0;
		loop: while (true) {
			switch (this.charAt(0)) {
				case "!":
					n += yield* this.pushTag();
					n += yield* this.pushSpaces(true);
					continue loop;
				case "&":
					n += yield* this.pushUntil(isNotAnchorChar);
					n += yield* this.pushSpaces(true);
					continue loop;
				case "-":
				// this is an error
				case "?":
				// this is an error outside flow collections
				case ":": {
					const inFlow = this.flowLevel > 0;
					const ch1 = this.charAt(1);
					if (isEmpty(ch1) || (inFlow && flowIndicatorChars.has(ch1))) {
						if (!inFlow) this.indentNext = this.indentValue + 1;
						else if (this.flowKey) this.flowKey = false;
						n += yield* this.pushCount(1);
						n += yield* this.pushSpaces(true);
						continue loop;
					}
				}
			}
			break loop;
		}
		return n;
	},
});
/** @line 633 */
({
	*method() {
		let e = 0;
		e: for (;;) {
			switch (this.charAt(0)) {
				case "!":
					((e += yield* this.pushTag()), (e += yield* this.pushSpaces(!0)));
					continue e;
				case "&":
					((e += yield* this.pushUntil(hs)), (e += yield* this.pushSpaces(!0)));
					continue e;
				case "-":
				case "?":
				case ":": {
					let t = this.flowLevel > 0,
						n = this.charAt(1);
					if (Z(n) || (t && Kt.has(n))) {
						(t ? this.flowKey && (this.flowKey = !1) : (this.indentNext = this.indentValue + 1),
							(e += yield* this.pushCount(1)),
							(e += yield* this.pushSpaces(!0)));
						continue e;
					}
				}
			}
			break e;
		}
		return e;
	},
});
/** @line 633 */
({
	*method() {
		let e = 0;
		for (;;) {
			switch (this.charAt(0)) {
				case "!":
					((e += yield* this.pushTag()), (e += yield* this.pushSpaces(!0)));
					continue;
				case "&":
					((e += yield* this.pushUntil(t9)), (e += yield* this.pushSpaces(!0)));
					continue;
				case "-":
				case "?":
				case ":": {
					let t = this.flowLevel > 0,
						s = this.charAt(1);
					if (tz(s) || (t && t1.has(s))) {
						(t ? this.flowKey && (this.flowKey = !1) : (this.indentNext = this.indentValue + 1),
							(e += yield* this.pushCount(1)),
							(e += yield* this.pushSpaces(!0)));
						continue;
					}
				}
			}
			break;
		}
		return e;
	},
});
/** @line 665 */
({
	*method() {
		if (this.charAt(1) === "<") {
			let i = this.pos + 2;
			let ch = this.buffer[i];
			while (!isEmpty(ch) && ch !== ">") ch = this.buffer[++i];
			return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
		} else {
			let i = this.pos + 1;
			let ch = this.buffer[i];
			while (ch) {
				if (tagChars.has(ch)) ch = this.buffer[++i];
				else if (
					ch === "%" &&
					hexDigits.has(this.buffer[i + 1]) &&
					hexDigits.has(this.buffer[i + 2])
				) {
					ch = this.buffer[(i += 3)];
				} else break;
			}
			return yield* this.pushToIndex(i, false);
		}
	},
});
/** @line 665 */
({
	*method() {
		if (this.charAt(1) === "<") {
			let e = this.pos + 2,
				t = this.buffer[e];
			for (; !Z(t) && t !== ">";) t = this.buffer[++e];
			return yield* this.pushToIndex(t === ">" ? e + 1 : e, !1);
		} else {
			let e = this.pos + 1,
				t = this.buffer[e];
			for (; t;)
				if (Yn.has(t)) t = this.buffer[++e];
				else if (t === "%" && cn.has(this.buffer[e + 1]) && cn.has(this.buffer[e + 2]))
					t = this.buffer[(e += 3)];
				else break;
			return yield* this.pushToIndex(e, !1);
		}
	},
});
/** @line 665 */
({
	*method() {
		if ("<" === this.charAt(1)) {
			let e = this.pos + 2,
				t = this.buffer[e];
			for (; !tz(t) && ">" !== t;) t = this.buffer[++e];
			return yield* this.pushToIndex(">" === t ? e + 1 : e, !1);
		}
		{
			let e = this.pos + 1,
				t = this.buffer[e];
			for (; t;)
				if (t0.has(t)) t = this.buffer[++e];
				else if ("%" === t && tZ.has(this.buffer[e + 1]) && tZ.has(this.buffer[e + 2]))
					t = this.buffer[(e += 3)];
				else break;
			return yield* this.pushToIndex(e, !1);
		}
	},
});
/** @line 690 */
({
	*method() {
		const ch = this.buffer[this.pos];
		if (ch === "\n") return yield* this.pushCount(1);
		else if (ch === "\r" && this.charAt(1) === "\n") return yield* this.pushCount(2);
		else return 0;
	},
});
/** @line 690 */
({
	*method() {
		let e = this.buffer[this.pos];
		return e ===
			`
`
			? yield* this.pushCount(1)
			: e === "\r" &&
				  this.charAt(1) ===
						`
`
				? yield* this.pushCount(2)
				: 0;
	},
});
/** @line 690 */
({
	*method() {
		let e = this.buffer[this.pos];
		return "\n" === e
			? yield* this.pushCount(1)
			: "\r" === e && "\n" === this.charAt(1)
				? yield* this.pushCount(2)
				: 0;
	},
});
/** @line 699 */
({
	*method(allowTabs) {
		let i = this.pos - 1;
		let ch;
		do {
			ch = this.buffer[++i];
		} while (ch === " " || (allowTabs && ch === "	"));
		const n = i - this.pos;
		if (n > 0) {
			yield this.buffer.substr(this.pos, n);
			this.pos = i;
		}
		return n;
	},
});
/** @line 699 */
({
	*method(e) {
		let t = this.pos - 1,
			n;
		do n = this.buffer[++t];
		while (n === " " || (e && n === "	"));
		let i = t - this.pos;
		return (i > 0 && (yield this.buffer.substr(this.pos, i), (this.pos = t)), i);
	},
});
/** @line 699 */
({
	*method(e) {
		let t,
			s = this.pos - 1;
		do t = this.buffer[++s];
		while (" " === t || (e && "	" === t));
		let n = s - this.pos;
		return (n > 0 && (yield this.buffer.substr(this.pos, n), (this.pos = s)), n);
	},
});
/** @line 712 */
({
	*method(test) {
		let i = this.pos;
		let ch = this.buffer[i];
		while (!test(ch)) ch = this.buffer[++i];
		return yield* this.pushToIndex(i, false);
	},
});
/** @line 712 */
({
	*method(e) {
		let t = this.pos,
			n = this.buffer[t];
		for (; !e(n);) n = this.buffer[++t];
		return yield* this.pushToIndex(t, !1);
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/parse/line-counter.js
 * @license ISC
 */
/** @line 7 */
({
	method() {
		this.lineStarts = [];
		this.addNewLine = (offset) => this.lineStarts.push(offset);
		this.linePos = (offset) => {
			let low = 0;
			let high = this.lineStarts.length;
			while (low < high) {
				const mid = (low + high) >> 1;
				if (this.lineStarts[mid] < offset) low = mid + 1;
				else high = mid;
			}
			if (this.lineStarts[low] === offset) return { line: low + 1, col: 1 };
			if (low === 0) return { line: 0, col: offset };
			const start = this.lineStarts[low - 1];
			return { line: low, col: offset - start + 1 };
		};
	},
});
/** @line 7 */
({
	method() {
		((this.lineStarts = []),
			(this.addNewLine = (e) => this.lineStarts.push(e)),
			(this.linePos = (e) => {
				let t = 0,
					n = this.lineStarts.length;
				for (; t < n;) {
					let r = (t + n) >> 1;
					this.lineStarts[r] < e ? (t = r + 1) : (n = r);
				}
				if (this.lineStarts[t] === e) return { line: t + 1, col: 1 };
				if (t === 0) return { line: 0, col: e };
				let i = this.lineStarts[t - 1];
				return { line: t, col: e - i + 1 };
			}));
	},
});
/** @line 7 */
({
	method() {
		((this.lineStarts = []),
			(this.addNewLine = (e) => this.lineStarts.push(e)),
			(this.linePos = (e) => {
				let t = 0,
					s = this.lineStarts.length;
				for (; t < s;) {
					let n = (t + s) >> 1;
					this.lineStarts[n] < e ? (t = n + 1) : (s = n);
				}
				if (this.lineStarts[t] === e) return { line: t + 1, col: 1 };
				if (0 === t) return { line: 0, col: e };
				let n = this.lineStarts[t - 1];
				return { line: t, col: e - n + 1 };
			}));
	},
});
/** @line 19 */
(offset) => {
	let low = 0;
	let high = this.lineStarts.length;
	while (low < high) {
		const mid = (low + high) >> 1;
		if (this.lineStarts[mid] < offset) low = mid + 1;
		else high = mid;
	}
	if (this.lineStarts[low] === offset) return { line: low + 1, col: 1 };
	if (low === 0) return { line: 0, col: offset };
	const start = this.lineStarts[low - 1];
	return { line: low, col: offset - start + 1 };
};
/** @line 19 */
(e) => {
	let t = 0,
		n = this.lineStarts.length;
	for (; t < n;) {
		let r = (t + n) >> 1;
		this.lineStarts[r] < e ? (t = r + 1) : (n = r);
	}
	if (this.lineStarts[t] === e) return { line: t + 1, col: 1 };
	if (t === 0) return { line: 0, col: e };
	let i = this.lineStarts[t - 1];
	return { line: t, col: e - i + 1 };
};
/** @line 19 */
(e) => {
	let t = 0,
		s = this.lineStarts.length;
	for (; t < s;) {
		let n = (t + s) >> 1;
		this.lineStarts[n] < e ? (t = n + 1) : (s = n);
	}
	if (this.lineStarts[t] === e) return { line: t + 1, col: 1 };
	if (0 === t) return { line: 0, col: e };
	let n = this.lineStarts[t - 1];
	return { line: t, col: e - n + 1 };
};
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/parse/parser.js
 * @license ISC
 */
/** @line 4 */
(function ye(s, e) {
	for (let t = 0; t < s.length; ++t) if (s[t].type === e) return !0;
	return !1;
});
/** @line 10 */
(function findNonEmptyIndex(list) {
	for (let i = 0; i < list.length; ++i) {
		switch (list[i].type) {
			case "space":
			case "comment":
			case "newline":
				break;
			default:
				return i;
		}
	}
	return -1;
});
/** @line 10 */
(function fn(s) {
	for (let e = 0; e < s.length; ++e)
		switch (s[e].type) {
			case "space":
			case "comment":
			case "newline":
				break;
			default:
				return e;
		}
	return -1;
});
/** @line 35 */
(function getPrevProps(parent) {
	switch (parent.type) {
		case "document":
			return parent.start;
		case "block-map": {
			const it = parent.items[parent.items.length - 1];
			return it.sep ?? it.start;
		}
		case "block-seq":
			return parent.items[parent.items.length - 1].start;
		/* istanbul ignore next should not happen */
		default:
			return [];
	}
});
/** @line 51 */
(function getFirstKeyStartProps(prev) {
	if (prev.length === 0) return [];
	let i = prev.length;
	loop: while (--i >= 0) {
		switch (prev[i].type) {
			case "doc-start":
			case "explicit-key-ind":
			case "map-value-ind":
			case "seq-item-ind":
			case "newline":
				break loop;
		}
	}
	while (prev[++i]?.type === "space") {}
	return prev.splice(i, prev.length);
});
/** @line 51 */
(function je(s) {
	if (s.length === 0) return [];
	let e = s.length;
	e: for (; --e >= 0;)
		switch (s[e].type) {
			case "doc-start":
			case "explicit-key-ind":
			case "map-value-ind":
			case "seq-item-ind":
			case "newline":
				break e;
		}
	for (; s[++e]?.type === "space";);
	return s.splice(e, s.length);
});
/** @line 51 */
(function se(e) {
	if (0 === e.length) return [];
	let t = e.length;
	e: for (; --t >= 0;)
		switch (e[t].type) {
			case "doc-start":
			case "explicit-key-ind":
			case "map-value-ind":
			case "seq-item-ind":
			case "newline":
				break e;
		}
	for (; e[++t]?.type === "space";);
	return e.splice(t, e.length);
});
/** @line 70 */
(function arrayPushArray(target, source) {
	if (source.length < 1e5) Array.prototype.push.apply(target, source);
	else for (let i = 0; i < source.length; ++i) target.push(source[i]);
});
/** @line 78 */
(function fixFlowSeqItems(fc) {
	if (fc.start.type === "flow-seq-start") {
		for (const it of fc.items) {
			if (
				it.sep &&
				!it.value &&
				!includesToken(it.start, "explicit-key-ind") &&
				!includesToken(it.sep, "map-value-ind")
			) {
				if (it.key) it.value = it.key;
				delete it.key;
				if (isFlowToken(it.value)) {
					if (it.value.end) arrayPushArray(it.value.end, it.sep);
					else it.value.end = it.sep;
				} else arrayPushArray(it.start, it.sep);
				delete it.sep;
			}
		}
	}
});
/** @line 78 */
(function un(s) {
	if (s.start.type === "flow-seq-start")
		for (let e of s.items)
			e.sep &&
				!e.value &&
				!ye(e.start, "explicit-key-ind") &&
				!ye(e.sep, "map-value-ind") &&
				(e.key && (e.value = e.key),
				delete e.key,
				hn(e.value)
					? e.value.end
						? qt(e.value.end, e.sep)
						: (e.value.end = e.sep)
					: qt(e.start, e.sep),
				delete e.sep);
});
/** @line 78 */
(function ss(e) {
	if ("flow-seq-start" === e.start.type)
		for (let t of e.items)
			!t.sep ||
				t.value ||
				t6(t.start, "explicit-key-ind") ||
				t6(t.sep, "map-value-ind") ||
				(t.key && (t.value = t.key),
				delete t.key,
				t7(t.value)
					? t.value.end
						? st(t.value.end, t.sep)
						: (t.value.end = t.sep)
					: st(t.start, t.sep),
				delete t.sep);
});
/** @line 133 */
({
	method(onNewLine) {
		this.atNewLine = true;
		this.atScalar = false;
		this.indent = 0;
		this.offset = 0;
		this.onKeyLine = false;
		this.stack = [];
		this.source = "";
		this.type = "";
		this.lexer = new Lexer();
		this.onNewLine = onNewLine;
	},
});
/** @line 133 */
({
	method(e) {
		((this.atNewLine = !0),
			(this.atScalar = !1),
			(this.indent = 0),
			(this.offset = 0),
			(this.onKeyLine = !1),
			(this.stack = []),
			(this.source = ""),
			(this.type = ""),
			(this.lexer = new Oe()),
			(this.onNewLine = e));
	},
});
/** @line 162 */
({
	*method(source, incomplete = false) {
		if (this.onNewLine && this.offset === 0) this.onNewLine(0);
		for (const lexeme of this.lexer.lex(source, incomplete)) yield* this.next(lexeme);
		if (!incomplete) yield* this.end();
	},
});
/** @line 162 */
({
	*method(e, t = !1) {
		this.onNewLine && this.offset === 0 && this.onNewLine(0);
		for (let n of this.lexer.lex(e, t)) yield* this.next(n);
		t || (yield* this.end());
	},
});
/** @line 162 */
({
	*method(e, t = !1) {
		for (let s of (this.onNewLine && 0 === this.offset && this.onNewLine(0), this.lexer.lex(e, t)))
			yield* this.next(s);
		t || (yield* this.end());
	},
});
/** @line 173 */
({
	*method(source) {
		this.source = source;
		if (this.atScalar) {
			this.atScalar = false;
			yield* this.step();
			this.offset += source.length;
			return;
		}
		const type = tokenType(source);
		if (!type) {
			const message = `Not a YAML token: ${source}`;
			yield* this.pop({ type: "error", offset: this.offset, message, source });
			this.offset += source.length;
		} else if (type === "scalar") {
			this.atNewLine = false;
			this.atScalar = true;
			this.type = "scalar";
		} else {
			this.type = type;
			yield* this.step();
			switch (type) {
				case "newline":
					this.atNewLine = true;
					this.indent = 0;
					if (this.onNewLine) this.onNewLine(this.offset + source.length);
					break;
				case "space":
					if (this.atNewLine && source[0] === " ") this.indent += source.length;
					break;
				case "explicit-key-ind":
				case "map-value-ind":
				case "seq-item-ind":
					if (this.atNewLine) this.indent += source.length;
					break;
				case "doc-mode":
				case "flow-error-end":
					return;
				default:
					this.atNewLine = false;
			}
			this.offset += source.length;
		}
	},
});
/** @line 173 */
({
	*method(e) {
		if (((this.source = e), this.atScalar)) {
			((this.atScalar = !1), yield* this.step(), (this.offset += e.length));
			return;
		}
		let t = us(e);
		if (t)
			if (t === "scalar") ((this.atNewLine = !1), (this.atScalar = !0), (this.type = "scalar"));
			else {
				switch (((this.type = t), yield* this.step(), t)) {
					case "newline":
						((this.atNewLine = !0),
							(this.indent = 0),
							this.onNewLine && this.onNewLine(this.offset + e.length));
						break;
					case "space":
						this.atNewLine && e[0] === " " && (this.indent += e.length);
						break;
					case "explicit-key-ind":
					case "map-value-ind":
					case "seq-item-ind":
						this.atNewLine && (this.indent += e.length);
						break;
					case "doc-mode":
					case "flow-error-end":
						return;
					default:
						this.atNewLine = !1;
				}
				this.offset += e.length;
			}
		else {
			let n = `Not a YAML token: ${e}`;
			(yield* this.pop({ type: "error", offset: this.offset, message: n, source: e }),
				(this.offset += e.length));
		}
	},
});
/** @line 173 */
({
	*method(e) {
		if (((this.source = e), this.atScalar)) {
			((this.atScalar = !1), yield* this.step(), (this.offset += e.length));
			return;
		}
		let t = tX(e);
		if (t)
			if ("scalar" === t) ((this.atNewLine = !1), (this.atScalar = !0), (this.type = "scalar"));
			else {
				switch (((this.type = t), yield* this.step(), t)) {
					case "newline":
						((this.atNewLine = !0),
							(this.indent = 0),
							this.onNewLine && this.onNewLine(this.offset + e.length));
						break;
					case "space":
						this.atNewLine && " " === e[0] && (this.indent += e.length);
						break;
					case "explicit-key-ind":
					case "map-value-ind":
					case "seq-item-ind":
						this.atNewLine && (this.indent += e.length);
						break;
					case "doc-mode":
					case "flow-error-end":
						return;
					default:
						this.atNewLine = !1;
				}
				this.offset += e.length;
			}
		else {
			let t = `Not a YAML token: ${e}`;
			(yield* this.pop({ type: "error", offset: this.offset, message: t, source: e }),
				(this.offset += e.length));
		}
	},
});
/** @line 235 */
({
	*method() {
		const top = this.peek(1);
		if (this.type === "doc-end" && top?.type !== "doc-end") {
			while (this.stack.length > 0) yield* this.pop();
			this.stack.push({
				type: "doc-end",
				offset: this.offset,
				source: this.source,
			});
			return;
		}
		if (!top) return yield* this.stream();
		switch (top.type) {
			case "document":
				return yield* this.document(top);
			case "alias":
			case "scalar":
			case "single-quoted-scalar":
			case "double-quoted-scalar":
				return yield* this.scalar(top);
			case "block-scalar":
				return yield* this.blockScalar(top);
			case "block-map":
				return yield* this.blockMap(top);
			case "block-seq":
				return yield* this.blockSequence(top);
			case "flow-collection":
				return yield* this.flowCollection(top);
			case "doc-end":
				return yield* this.documentEnd(top);
		}
		yield* this.pop();
	},
});
/** @line 235 */
({
	*method() {
		let e = this.peek(1);
		if (this.type === "doc-end" && e?.type !== "doc-end") {
			for (; this.stack.length > 0;) yield* this.pop();
			this.stack.push({ type: "doc-end", offset: this.offset, source: this.source });
			return;
		}
		if (!e) return yield* this.stream();
		switch (e.type) {
			case "document":
				return yield* this.document(e);
			case "alias":
			case "scalar":
			case "single-quoted-scalar":
			case "double-quoted-scalar":
				return yield* this.scalar(e);
			case "block-scalar":
				return yield* this.blockScalar(e);
			case "block-map":
				return yield* this.blockMap(e);
			case "block-seq":
				return yield* this.blockSequence(e);
			case "flow-collection":
				return yield* this.flowCollection(e);
			case "doc-end":
				return yield* this.documentEnd(e);
		}
		yield* this.pop();
	},
});
/** @line 235 */
({
	*method() {
		let e = this.peek(1);
		if ("doc-end" === this.type && e?.type !== "doc-end") {
			for (; this.stack.length > 0;) yield* this.pop();
			this.stack.push({ type: "doc-end", offset: this.offset, source: this.source });
			return;
		}
		if (!e) return yield* this.stream();
		switch (e.type) {
			case "document":
				return yield* this.document(e);
			case "alias":
			case "scalar":
			case "single-quoted-scalar":
			case "double-quoted-scalar":
				return yield* this.scalar(e);
			case "block-scalar":
				return yield* this.blockScalar(e);
			case "block-map":
				return yield* this.blockMap(e);
			case "block-seq":
				return yield* this.blockSequence(e);
			case "flow-collection":
				return yield* this.flowCollection(e);
			case "doc-end":
				return yield* this.documentEnd(e);
		}
		yield* this.pop();
	},
});
/** @line 274 */
({
	*method(error) {
		const token = error ?? this.stack.pop();
		if (!token) {
			const message = "Tried to pop an empty stack";
			yield { type: "error", offset: this.offset, source: "", message };
		} else if (this.stack.length === 0) {
			yield token;
		} else {
			const top = this.peek(1);
			if (token.type === "block-scalar") {
				token.indent = "indent" in top ? top.indent : 0;
			} else if (token.type === "flow-collection" && top.type === "document") {
				token.indent = 0;
			}
			if (token.type === "flow-collection") fixFlowSeqItems(token);
			switch (top.type) {
				case "document":
					top.value = token;
					break;
				case "block-scalar":
					top.props.push(token);
					break;
				case "block-map": {
					const it = top.items[top.items.length - 1];
					if (it.value) {
						top.items.push({ start: [], key: token, sep: [] });
						this.onKeyLine = true;
						return;
					} else if (it.sep) {
						it.value = token;
					} else {
						Object.assign(it, { key: token, sep: [] });
						this.onKeyLine = !it.explicitKey;
						return;
					}
					break;
				}
				case "block-seq": {
					const it = top.items[top.items.length - 1];
					if (it.value) top.items.push({ start: [], value: token });
					else it.value = token;
					break;
				}
				case "flow-collection": {
					const it = top.items[top.items.length - 1];
					if (!it || it.value) top.items.push({ start: [], key: token, sep: [] });
					else if (it.sep) it.value = token;
					else Object.assign(it, { key: token, sep: [] });
					return;
				}
				/* istanbul ignore next should not happen */
				default:
					yield* this.pop();
					yield* this.pop(token);
			}
			if (
				(top.type === "document" || top.type === "block-map" || top.type === "block-seq") &&
				(token.type === "block-map" || token.type === "block-seq")
			) {
				const last = token.items[token.items.length - 1];
				if (
					last &&
					!last.sep &&
					!last.value &&
					last.start.length > 0 &&
					findNonEmptyIndex(last.start) === -1 &&
					(token.indent === 0 ||
						last.start.every((st) => st.type !== "comment" || st.indent < token.indent))
				) {
					if (top.type === "document") top.end = last.start;
					else top.items.push({ start: last.start });
					token.items.splice(-1, 1);
				}
			}
		}
	},
});
/** @line 274 */
({
	*method(e) {
		let t = e ?? this.stack.pop();
		if (!t)
			yield {
				type: "error",
				offset: this.offset,
				source: "",
				message: "Tried to pop an empty stack",
			};
		else if (this.stack.length === 0) yield t;
		else {
			let n = this.peek(1);
			switch (
				(t.type === "block-scalar"
					? (t.indent = "indent" in n ? n.indent : 0)
					: t.type === "flow-collection" && n.type === "document" && (t.indent = 0),
				t.type === "flow-collection" && un(t),
				n.type)
			) {
				case "document":
					n.value = t;
					break;
				case "block-scalar":
					n.props.push(t);
					break;
				case "block-map": {
					let i = n.items[n.items.length - 1];
					if (i.value) {
						(n.items.push({ start: [], key: t, sep: [] }), (this.onKeyLine = !0));
						return;
					} else if (i.sep) i.value = t;
					else {
						(Object.assign(i, { key: t, sep: [] }), (this.onKeyLine = !i.explicitKey));
						return;
					}
					break;
				}
				case "block-seq": {
					let i = n.items[n.items.length - 1];
					i.value ? n.items.push({ start: [], value: t }) : (i.value = t);
					break;
				}
				case "flow-collection": {
					let i = n.items[n.items.length - 1];
					!i || i.value
						? n.items.push({ start: [], key: t, sep: [] })
						: i.sep
							? (i.value = t)
							: Object.assign(i, { key: t, sep: [] });
					return;
				}
				default:
					(yield* this.pop(), yield* this.pop(t));
			}
			if (
				(n.type === "document" || n.type === "block-map" || n.type === "block-seq") &&
				(t.type === "block-map" || t.type === "block-seq")
			) {
				let i = t.items[t.items.length - 1];
				i &&
					!i.sep &&
					!i.value &&
					i.start.length > 0 &&
					fn(i.start) === -1 &&
					(t.indent === 0 || i.start.every((r) => r.type !== "comment" || r.indent < t.indent)) &&
					(n.type === "document" ? (n.end = i.start) : n.items.push({ start: i.start }),
					t.items.splice(-1, 1));
			}
		}
	},
});
/** @line 274 */
({
	*method(e) {
		let t = e ?? this.stack.pop();
		if (t)
			if (0 === this.stack.length) yield t;
			else {
				let e = this.peek(1);
				switch (
					("block-scalar" === t.type
						? (t.indent = "indent" in e ? e.indent : 0)
						: "flow-collection" === t.type && "document" === e.type && (t.indent = 0),
					"flow-collection" === t.type && ss(t),
					e.type)
				) {
					case "document":
						e.value = t;
						break;
					case "block-scalar":
						e.props.push(t);
						break;
					case "block-map": {
						let s = e.items[e.items.length - 1];
						if (s.value) {
							(e.items.push({ start: [], key: t, sep: [] }), (this.onKeyLine = !0));
							return;
						}
						if (s.sep) s.value = t;
						else {
							(Object.assign(s, { key: t, sep: [] }), (this.onKeyLine = !s.explicitKey));
							return;
						}
						break;
					}
					case "block-seq": {
						let s = e.items[e.items.length - 1];
						s.value ? e.items.push({ start: [], value: t }) : (s.value = t);
						break;
					}
					case "flow-collection": {
						let s = e.items[e.items.length - 1];
						!s || s.value
							? e.items.push({ start: [], key: t, sep: [] })
							: s.sep
								? (s.value = t)
								: Object.assign(s, { key: t, sep: [] });
						return;
					}
					default:
						(yield* this.pop(), yield* this.pop(t));
				}
				if (
					("document" === e.type || "block-map" === e.type || "block-seq" === e.type) &&
					("block-map" === t.type || "block-seq" === t.type)
				) {
					let s = t.items[t.items.length - 1];
					s &&
						!s.sep &&
						!s.value &&
						s.start.length > 0 &&
						-1 === t3(s.start) &&
						(0 === t.indent || s.start.every((e) => "comment" !== e.type || e.indent < t.indent)) &&
						("document" === e.type ? (e.end = s.start) : e.items.push({ start: s.start }),
						t.items.splice(-1, 1));
				}
			}
		else
			yield {
				type: "error",
				offset: this.offset,
				source: "",
				message: "Tried to pop an empty stack",
			};
	},
});
/** @line 364 */
({
	*method() {
		switch (this.type) {
			case "directive-line":
				yield { type: "directive", offset: this.offset, source: this.source };
				return;
			case "byte-order-mark":
			case "space":
			case "comment":
			case "newline":
				yield this.sourceToken;
				return;
			case "doc-mode":
			case "doc-start": {
				const doc = {
					type: "document",
					offset: this.offset,
					start: [],
				};
				if (this.type === "doc-start") doc.start.push(this.sourceToken);
				this.stack.push(doc);
				return;
			}
		}
		yield {
			type: "error",
			offset: this.offset,
			message: `Unexpected ${this.type} token in YAML stream`,
			source: this.source,
		};
	},
});
/** @line 364 */
({
	*method() {
		switch (this.type) {
			case "directive-line":
				yield { type: "directive", offset: this.offset, source: this.source };
				return;
			case "byte-order-mark":
			case "space":
			case "comment":
			case "newline":
				yield this.sourceToken;
				return;
			case "doc-mode":
			case "doc-start": {
				let e = { type: "document", offset: this.offset, start: [] };
				(this.type === "doc-start" && e.start.push(this.sourceToken), this.stack.push(e));
				return;
			}
		}
		yield {
			type: "error",
			offset: this.offset,
			message: `Unexpected ${this.type} token in YAML stream`,
			source: this.source,
		};
	},
});
/** @line 364 */
({
	*method() {
		switch (this.type) {
			case "directive-line":
				yield { type: "directive", offset: this.offset, source: this.source };
				return;
			case "byte-order-mark":
			case "space":
			case "comment":
			case "newline":
				yield this.sourceToken;
				return;
			case "doc-mode":
			case "doc-start": {
				let e = { type: "document", offset: this.offset, start: [] };
				("doc-start" === this.type && e.start.push(this.sourceToken), this.stack.push(e));
				return;
			}
		}
		yield {
			type: "error",
			offset: this.offset,
			message: `Unexpected ${this.type} token in YAML stream`,
			source: this.source,
		};
	},
});
/** @line 395 */
({
	*method(doc) {
		if (doc.value) return yield* this.lineEnd(doc);
		switch (this.type) {
			case "doc-start": {
				if (findNonEmptyIndex(doc.start) !== -1) {
					yield* this.pop();
					yield* this.step();
				} else doc.start.push(this.sourceToken);
				return;
			}
			case "anchor":
			case "tag":
			case "space":
			case "comment":
			case "newline":
				doc.start.push(this.sourceToken);
				return;
		}
		const bv = this.startBlockValue(doc);
		if (bv) this.stack.push(bv);
		else {
			yield {
				type: "error",
				offset: this.offset,
				message: `Unexpected ${this.type} token in YAML document`,
				source: this.source,
			};
		}
	},
});
/** @line 395 */
({
	*method(e) {
		if (e.value) return yield* this.lineEnd(e);
		switch (this.type) {
			case "doc-start": {
				fn(e.start) !== -1
					? (yield* this.pop(), yield* this.step())
					: e.start.push(this.sourceToken);
				return;
			}
			case "anchor":
			case "tag":
			case "space":
			case "comment":
			case "newline":
				e.start.push(this.sourceToken);
				return;
		}
		let t = this.startBlockValue(e);
		t
			? this.stack.push(t)
			: yield {
					type: "error",
					offset: this.offset,
					message: `Unexpected ${this.type} token in YAML document`,
					source: this.source,
				};
	},
});
/** @line 395 */
({
	*method(e) {
		if (e.value) return yield* this.lineEnd(e);
		switch (this.type) {
			case "doc-start":
				-1 !== t3(e.start)
					? (yield* this.pop(), yield* this.step())
					: e.start.push(this.sourceToken);
				return;
			case "anchor":
			case "tag":
			case "space":
			case "comment":
			case "newline":
				e.start.push(this.sourceToken);
				return;
		}
		let t = this.startBlockValue(e);
		t
			? this.stack.push(t)
			: yield {
					type: "error",
					offset: this.offset,
					message: `Unexpected ${this.type} token in YAML document`,
					source: this.source,
				};
	},
});
/** @line 428 */
({
	*method(scalar) {
		if (this.type === "map-value-ind") {
			const prev = getPrevProps(this.peek(2));
			const start = getFirstKeyStartProps(prev);
			let sep;
			if (scalar.end) {
				sep = scalar.end;
				sep.push(this.sourceToken);
				delete scalar.end;
			} else sep = [this.sourceToken];
			const map2 = {
				type: "block-map",
				offset: scalar.offset,
				indent: scalar.indent,
				items: [{ start, key: scalar, sep }],
			};
			this.onKeyLine = true;
			this.stack[this.stack.length - 1] = map2;
		} else yield* this.lineEnd(scalar);
	},
});
/** @line 428 */
({
	*method(e) {
		if (this.type === "map-value-ind") {
			let t = jt(this.peek(2)),
				n = je(t),
				i;
			e.end ? ((i = e.end), i.push(this.sourceToken), delete e.end) : (i = [this.sourceToken]);
			let r = {
				type: "block-map",
				offset: e.offset,
				indent: e.indent,
				items: [{ start: n, key: e, sep: i }],
			};
			((this.onKeyLine = !0), (this.stack[this.stack.length - 1] = r));
		} else yield* this.lineEnd(e);
	},
});
/** @line 428 */
({
	*method(e) {
		if ("map-value-ind" === this.type) {
			let t,
				s = se(t5(this.peek(2)));
			e.end ? ((t = e.end).push(this.sourceToken), delete e.end) : (t = [this.sourceToken]);
			let n = {
				type: "block-map",
				offset: e.offset,
				indent: e.indent,
				items: [{ start: s, key: e, sep: t }],
			};
			((this.onKeyLine = !0), (this.stack[this.stack.length - 1] = n));
		} else yield* this.lineEnd(e);
	},
});
/** @line 452 */
({
	*method(scalar) {
		switch (this.type) {
			case "space":
			case "comment":
			case "newline":
				scalar.props.push(this.sourceToken);
				return;
			case "scalar":
				scalar.source = this.source;
				this.atNewLine = true;
				this.indent = 0;
				if (this.onNewLine) {
					let nl = this.source.indexOf("\n") + 1;
					while (nl !== 0) {
						this.onNewLine(this.offset + nl);
						nl = this.source.indexOf("\n", nl) + 1;
					}
				}
				yield* this.pop();
				break;
			/* istanbul ignore next should not happen */
			default:
				yield* this.pop();
				yield* this.step();
		}
	},
});
/** @line 452 */
({
	*method(e) {
		switch (this.type) {
			case "space":
			case "comment":
			case "newline":
				e.props.push(this.sourceToken);
				return;
			case "scalar":
				if (((e.source = this.source), (this.atNewLine = !0), (this.indent = 0), this.onNewLine)) {
					let t =
						this.source.indexOf(`
`) + 1;
					for (; t !== 0;)
						(this.onNewLine(this.offset + t),
							(t =
								this.source.indexOf(
									`
`,
									t,
								) + 1));
				}
				yield* this.pop();
				break;
			default:
				(yield* this.pop(), yield* this.step());
		}
	},
});
/** @line 452 */
({
	*method(e) {
		switch (this.type) {
			case "space":
			case "comment":
			case "newline":
				e.props.push(this.sourceToken);
				return;
			case "scalar":
				if (((e.source = this.source), (this.atNewLine = !0), (this.indent = 0), this.onNewLine)) {
					let e = this.source.indexOf("\n") + 1;
					for (; 0 !== e;)
						(this.onNewLine(this.offset + e), (e = this.source.indexOf("\n", e) + 1));
				}
				yield* this.pop();
				break;
			default:
				(yield* this.pop(), yield* this.step());
		}
	},
});
/** @line 479 */
({
	*method(map2) {
		const it = map2.items[map2.items.length - 1];
		switch (this.type) {
			case "newline":
				this.onKeyLine = false;
				if (it.value) {
					const end = "end" in it.value ? it.value.end : void 0;
					const last = Array.isArray(end) ? end[end.length - 1] : void 0;
					if (last?.type === "comment") end?.push(this.sourceToken);
					else map2.items.push({ start: [this.sourceToken] });
				} else if (it.sep) {
					it.sep.push(this.sourceToken);
				} else {
					it.start.push(this.sourceToken);
				}
				return;
			case "space":
			case "comment":
				if (it.value) {
					map2.items.push({ start: [this.sourceToken] });
				} else if (it.sep) {
					it.sep.push(this.sourceToken);
				} else {
					if (this.atIndentedComment(it.start, map2.indent)) {
						const prev = map2.items[map2.items.length - 2];
						const end = prev?.value?.end;
						if (Array.isArray(end)) {
							arrayPushArray(end, it.start);
							end.push(this.sourceToken);
							map2.items.pop();
							return;
						}
					}
					it.start.push(this.sourceToken);
				}
				return;
		}
		if (this.indent >= map2.indent) {
			const atMapIndent = !this.onKeyLine && this.indent === map2.indent;
			const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
			let start = [];
			if (atNextItem && it.sep && !it.value) {
				const nl = [];
				for (let i = 0; i < it.sep.length; ++i) {
					const st = it.sep[i];
					switch (st.type) {
						case "newline":
							nl.push(i);
							break;
						case "space":
							break;
						case "comment":
							if (st.indent > map2.indent) nl.length = 0;
							break;
						default:
							nl.length = 0;
					}
				}
				if (nl.length >= 2) start = it.sep.splice(nl[1]);
			}
			switch (this.type) {
				case "anchor":
				case "tag":
					if (atNextItem || it.value) {
						start.push(this.sourceToken);
						map2.items.push({ start });
						this.onKeyLine = true;
					} else if (it.sep) {
						it.sep.push(this.sourceToken);
					} else {
						it.start.push(this.sourceToken);
					}
					return;
				case "explicit-key-ind":
					if (!it.sep && !it.explicitKey) {
						it.start.push(this.sourceToken);
						it.explicitKey = true;
					} else if (atNextItem || it.value) {
						start.push(this.sourceToken);
						map2.items.push({ start, explicitKey: true });
					} else {
						this.stack.push({
							type: "block-map",
							offset: this.offset,
							indent: this.indent,
							items: [{ start: [this.sourceToken], explicitKey: true }],
						});
					}
					this.onKeyLine = true;
					return;
				case "map-value-ind":
					if (it.explicitKey) {
						if (!it.sep) {
							if (includesToken(it.start, "newline")) {
								Object.assign(it, { key: null, sep: [this.sourceToken] });
							} else {
								const start2 = getFirstKeyStartProps(it.start);
								this.stack.push({
									type: "block-map",
									offset: this.offset,
									indent: this.indent,
									items: [{ start: start2, key: null, sep: [this.sourceToken] }],
								});
							}
						} else if (it.value) {
							map2.items.push({ start: [], key: null, sep: [this.sourceToken] });
						} else if (includesToken(it.sep, "map-value-ind")) {
							this.stack.push({
								type: "block-map",
								offset: this.offset,
								indent: this.indent,
								items: [{ start, key: null, sep: [this.sourceToken] }],
							});
						} else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
							const start2 = getFirstKeyStartProps(it.start);
							const key = it.key;
							const sep = it.sep;
							sep.push(this.sourceToken);
							delete it.key;
							delete it.sep;
							this.stack.push({
								type: "block-map",
								offset: this.offset,
								indent: this.indent,
								items: [{ start: start2, key, sep }],
							});
						} else if (start.length > 0) {
							it.sep = it.sep.concat(start, this.sourceToken);
						} else {
							it.sep.push(this.sourceToken);
						}
					} else {
						if (!it.sep) {
							Object.assign(it, { key: null, sep: [this.sourceToken] });
						} else if (it.value || atNextItem) {
							map2.items.push({ start, key: null, sep: [this.sourceToken] });
						} else if (includesToken(it.sep, "map-value-ind")) {
							this.stack.push({
								type: "block-map",
								offset: this.offset,
								indent: this.indent,
								items: [{ start: [], key: null, sep: [this.sourceToken] }],
							});
						} else {
							it.sep.push(this.sourceToken);
						}
					}
					this.onKeyLine = true;
					return;
				case "alias":
				case "scalar":
				case "single-quoted-scalar":
				case "double-quoted-scalar": {
					const fs = this.flowScalar(this.type);
					if (atNextItem || it.value) {
						map2.items.push({ start, key: fs, sep: [] });
						this.onKeyLine = true;
					} else if (it.sep) {
						this.stack.push(fs);
					} else {
						Object.assign(it, { key: fs, sep: [] });
						this.onKeyLine = true;
					}
					return;
				}
				default: {
					const bv = this.startBlockValue(map2);
					if (bv) {
						if (bv.type === "block-seq") {
							if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
								yield* this.pop({
									type: "error",
									offset: this.offset,
									message: "Unexpected block-seq-ind on same line with key",
									source: this.source,
								});
								return;
							}
						} else if (atMapIndent) {
							map2.items.push({ start });
						}
						this.stack.push(bv);
						return;
					}
				}
			}
		}
		yield* this.pop();
		yield* this.step();
	},
});
/** @line 479 */
({
	*method(e) {
		let t = e.items[e.items.length - 1];
		switch (this.type) {
			case "newline":
				if (((this.onKeyLine = !1), t.value)) {
					let n = "end" in t.value ? t.value.end : void 0;
					(Array.isArray(n) ? n[n.length - 1] : void 0)?.type === "comment"
						? n?.push(this.sourceToken)
						: e.items.push({ start: [this.sourceToken] });
				} else t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
				return;
			case "space":
			case "comment":
				if (t.value) e.items.push({ start: [this.sourceToken] });
				else if (t.sep) t.sep.push(this.sourceToken);
				else {
					if (this.atIndentedComment(t.start, e.indent)) {
						let i = e.items[e.items.length - 2]?.value?.end;
						if (Array.isArray(i)) {
							(qt(i, t.start), i.push(this.sourceToken), e.items.pop());
							return;
						}
					}
					t.start.push(this.sourceToken);
				}
				return;
		}
		if (this.indent >= e.indent) {
			let n = !this.onKeyLine && this.indent === e.indent,
				i = n && (t.sep || t.explicitKey) && this.type !== "seq-item-ind",
				r = [];
			if (i && t.sep && !t.value) {
				let o = [];
				for (let l = 0; l < t.sep.length; ++l) {
					let a = t.sep[l];
					switch (a.type) {
						case "newline":
							o.push(l);
							break;
						case "space":
							break;
						case "comment":
							a.indent > e.indent && (o.length = 0);
							break;
						default:
							o.length = 0;
					}
				}
				o.length >= 2 && (r = t.sep.splice(o[1]));
			}
			switch (this.type) {
				case "anchor":
				case "tag":
					i || t.value
						? (r.push(this.sourceToken), e.items.push({ start: r }), (this.onKeyLine = !0))
						: t.sep
							? t.sep.push(this.sourceToken)
							: t.start.push(this.sourceToken);
					return;
				case "explicit-key-ind":
					(!t.sep && !t.explicitKey
						? (t.start.push(this.sourceToken), (t.explicitKey = !0))
						: i || t.value
							? (r.push(this.sourceToken), e.items.push({ start: r, explicitKey: !0 }))
							: this.stack.push({
									type: "block-map",
									offset: this.offset,
									indent: this.indent,
									items: [{ start: [this.sourceToken], explicitKey: !0 }],
								}),
						(this.onKeyLine = !0));
					return;
				case "map-value-ind":
					if (t.explicitKey)
						if (t.sep)
							if (t.value) e.items.push({ start: [], key: null, sep: [this.sourceToken] });
							else if (ye(t.sep, "map-value-ind"))
								this.stack.push({
									type: "block-map",
									offset: this.offset,
									indent: this.indent,
									items: [{ start: r, key: null, sep: [this.sourceToken] }],
								});
							else if (hn(t.key) && !ye(t.sep, "newline")) {
								let o = je(t.start),
									l = t.key,
									a = t.sep;
								(a.push(this.sourceToken),
									delete t.key,
									delete t.sep,
									this.stack.push({
										type: "block-map",
										offset: this.offset,
										indent: this.indent,
										items: [{ start: o, key: l, sep: a }],
									}));
							} else
								r.length > 0
									? (t.sep = t.sep.concat(r, this.sourceToken))
									: t.sep.push(this.sourceToken);
						else if (ye(t.start, "newline"))
							Object.assign(t, { key: null, sep: [this.sourceToken] });
						else {
							let o = je(t.start);
							this.stack.push({
								type: "block-map",
								offset: this.offset,
								indent: this.indent,
								items: [{ start: o, key: null, sep: [this.sourceToken] }],
							});
						}
					else
						t.sep
							? t.value || i
								? e.items.push({ start: r, key: null, sep: [this.sourceToken] })
								: ye(t.sep, "map-value-ind")
									? this.stack.push({
											type: "block-map",
											offset: this.offset,
											indent: this.indent,
											items: [{ start: [], key: null, sep: [this.sourceToken] }],
										})
									: t.sep.push(this.sourceToken)
							: Object.assign(t, { key: null, sep: [this.sourceToken] });
					this.onKeyLine = !0;
					return;
				case "alias":
				case "scalar":
				case "single-quoted-scalar":
				case "double-quoted-scalar": {
					let o = this.flowScalar(this.type);
					i || t.value
						? (e.items.push({ start: r, key: o, sep: [] }), (this.onKeyLine = !0))
						: t.sep
							? this.stack.push(o)
							: (Object.assign(t, { key: o, sep: [] }), (this.onKeyLine = !0));
					return;
				}
				default: {
					let o = this.startBlockValue(e);
					if (o) {
						if (o.type === "block-seq") {
							if (!t.explicitKey && t.sep && !ye(t.sep, "newline")) {
								yield* this.pop({
									type: "error",
									offset: this.offset,
									message: "Unexpected block-seq-ind on same line with key",
									source: this.source,
								});
								return;
							}
						} else n && e.items.push({ start: r });
						this.stack.push(o);
						return;
					}
				}
			}
		}
		(yield* this.pop(), yield* this.step());
	},
});
/** @line 479 */
({
	*method(e) {
		let t = e.items[e.items.length - 1];
		switch (this.type) {
			case "newline":
				if (((this.onKeyLine = !1), t.value)) {
					let s = "end" in t.value ? t.value.end : void 0,
						n = Array.isArray(s) ? s[s.length - 1] : void 0;
					n?.type === "comment"
						? s?.push(this.sourceToken)
						: e.items.push({ start: [this.sourceToken] });
				} else t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
				return;
			case "space":
			case "comment":
				if (t.value) e.items.push({ start: [this.sourceToken] });
				else if (t.sep) t.sep.push(this.sourceToken);
				else {
					if (this.atIndentedComment(t.start, e.indent)) {
						let s = e.items[e.items.length - 2],
							n = s?.value?.end;
						if (Array.isArray(n)) {
							(st(n, t.start), n.push(this.sourceToken), e.items.pop());
							return;
						}
					}
					t.start.push(this.sourceToken);
				}
				return;
		}
		if (this.indent >= e.indent) {
			let s = !this.onKeyLine && this.indent === e.indent,
				n = s && (t.sep || t.explicitKey) && "seq-item-ind" !== this.type,
				i = [];
			if (n && t.sep && !t.value) {
				let s = [];
				for (let n = 0; n < t.sep.length; ++n) {
					let i = t.sep[n];
					switch (i.type) {
						case "newline":
							s.push(n);
							break;
						case "space":
							break;
						case "comment":
							i.indent > e.indent && (s.length = 0);
							break;
						default:
							s.length = 0;
					}
				}
				s.length >= 2 && (i = t.sep.splice(s[1]));
			}
			switch (this.type) {
				case "anchor":
				case "tag":
					n || t.value
						? (i.push(this.sourceToken), e.items.push({ start: i }), (this.onKeyLine = !0))
						: t.sep
							? t.sep.push(this.sourceToken)
							: t.start.push(this.sourceToken);
					return;
				case "explicit-key-ind":
					(t.sep || t.explicitKey
						? n || t.value
							? (i.push(this.sourceToken), e.items.push({ start: i, explicitKey: !0 }))
							: this.stack.push({
									type: "block-map",
									offset: this.offset,
									indent: this.indent,
									items: [{ start: [this.sourceToken], explicitKey: !0 }],
								})
						: (t.start.push(this.sourceToken), (t.explicitKey = !0)),
						(this.onKeyLine = !0));
					return;
				case "map-value-ind":
					if (t.explicitKey)
						if (t.sep)
							if (t.value) e.items.push({ start: [], key: null, sep: [this.sourceToken] });
							else if (t6(t.sep, "map-value-ind"))
								this.stack.push({
									type: "block-map",
									offset: this.offset,
									indent: this.indent,
									items: [{ start: i, key: null, sep: [this.sourceToken] }],
								});
							else if (t7(t.key) && !t6(t.sep, "newline")) {
								let e = se(t.start),
									s = t.key,
									n = t.sep;
								(n.push(this.sourceToken),
									delete t.key,
									delete t.sep,
									this.stack.push({
										type: "block-map",
										offset: this.offset,
										indent: this.indent,
										items: [{ start: e, key: s, sep: n }],
									}));
							} else
								i.length > 0
									? (t.sep = t.sep.concat(i, this.sourceToken))
									: t.sep.push(this.sourceToken);
						else if (t6(t.start, "newline"))
							Object.assign(t, { key: null, sep: [this.sourceToken] });
						else {
							let e = se(t.start);
							this.stack.push({
								type: "block-map",
								offset: this.offset,
								indent: this.indent,
								items: [{ start: e, key: null, sep: [this.sourceToken] }],
							});
						}
					else
						t.sep
							? t.value || n
								? e.items.push({ start: i, key: null, sep: [this.sourceToken] })
								: t6(t.sep, "map-value-ind")
									? this.stack.push({
											type: "block-map",
											offset: this.offset,
											indent: this.indent,
											items: [{ start: [], key: null, sep: [this.sourceToken] }],
										})
									: t.sep.push(this.sourceToken)
							: Object.assign(t, { key: null, sep: [this.sourceToken] });
					this.onKeyLine = !0;
					return;
				case "alias":
				case "scalar":
				case "single-quoted-scalar":
				case "double-quoted-scalar": {
					let s = this.flowScalar(this.type);
					n || t.value
						? (e.items.push({ start: i, key: s, sep: [] }), (this.onKeyLine = !0))
						: t.sep
							? this.stack.push(s)
							: (Object.assign(t, { key: s, sep: [] }), (this.onKeyLine = !0));
					return;
				}
				default: {
					let n = this.startBlockValue(e);
					if (n) {
						if ("block-seq" === n.type) {
							if (!t.explicitKey && t.sep && !t6(t.sep, "newline"))
								return void (yield* this.pop({
									type: "error",
									offset: this.offset,
									message: "Unexpected block-seq-ind on same line with key",
									source: this.source,
								}));
						} else s && e.items.push({ start: i });
						this.stack.push(n);
						return;
					}
				}
			}
		}
		(yield* this.pop(), yield* this.step());
	},
});
/** @line 704 */
({
	*method(seq2) {
		const it = seq2.items[seq2.items.length - 1];
		switch (this.type) {
			case "newline":
				if (it.value) {
					const end = "end" in it.value ? it.value.end : void 0;
					const last = Array.isArray(end) ? end[end.length - 1] : void 0;
					if (last?.type === "comment") end?.push(this.sourceToken);
					else seq2.items.push({ start: [this.sourceToken] });
				} else it.start.push(this.sourceToken);
				return;
			case "space":
			case "comment":
				if (it.value) seq2.items.push({ start: [this.sourceToken] });
				else {
					if (this.atIndentedComment(it.start, seq2.indent)) {
						const prev = seq2.items[seq2.items.length - 2];
						const end = prev?.value?.end;
						if (Array.isArray(end)) {
							arrayPushArray(end, it.start);
							end.push(this.sourceToken);
							seq2.items.pop();
							return;
						}
					}
					it.start.push(this.sourceToken);
				}
				return;
			case "anchor":
			case "tag":
				if (it.value || this.indent <= seq2.indent) break;
				it.start.push(this.sourceToken);
				return;
			case "seq-item-ind":
				if (this.indent !== seq2.indent) break;
				if (it.value || includesToken(it.start, "seq-item-ind"))
					seq2.items.push({ start: [this.sourceToken] });
				else it.start.push(this.sourceToken);
				return;
		}
		if (this.indent > seq2.indent) {
			const bv = this.startBlockValue(seq2);
			if (bv) {
				this.stack.push(bv);
				return;
			}
		}
		yield* this.pop();
		yield* this.step();
	},
});
/** @line 704 */
({
	*method(e) {
		let t = e.items[e.items.length - 1];
		switch (this.type) {
			case "newline":
				if (t.value) {
					let n = "end" in t.value ? t.value.end : void 0;
					(Array.isArray(n) ? n[n.length - 1] : void 0)?.type === "comment"
						? n?.push(this.sourceToken)
						: e.items.push({ start: [this.sourceToken] });
				} else t.start.push(this.sourceToken);
				return;
			case "space":
			case "comment":
				if (t.value) e.items.push({ start: [this.sourceToken] });
				else {
					if (this.atIndentedComment(t.start, e.indent)) {
						let i = e.items[e.items.length - 2]?.value?.end;
						if (Array.isArray(i)) {
							(qt(i, t.start), i.push(this.sourceToken), e.items.pop());
							return;
						}
					}
					t.start.push(this.sourceToken);
				}
				return;
			case "anchor":
			case "tag":
				if (t.value || this.indent <= e.indent) break;
				t.start.push(this.sourceToken);
				return;
			case "seq-item-ind":
				if (this.indent !== e.indent) break;
				t.value || ye(t.start, "seq-item-ind")
					? e.items.push({ start: [this.sourceToken] })
					: t.start.push(this.sourceToken);
				return;
		}
		if (this.indent > e.indent) {
			let n = this.startBlockValue(e);
			if (n) {
				this.stack.push(n);
				return;
			}
		}
		(yield* this.pop(), yield* this.step());
	},
});
/** @line 704 */
({
	*method(e) {
		let t = e.items[e.items.length - 1];
		switch (this.type) {
			case "newline":
				if (t.value) {
					let s = "end" in t.value ? t.value.end : void 0,
						n = Array.isArray(s) ? s[s.length - 1] : void 0;
					n?.type === "comment"
						? s?.push(this.sourceToken)
						: e.items.push({ start: [this.sourceToken] });
				} else t.start.push(this.sourceToken);
				return;
			case "space":
			case "comment":
				if (t.value) e.items.push({ start: [this.sourceToken] });
				else {
					if (this.atIndentedComment(t.start, e.indent)) {
						let s = e.items[e.items.length - 2],
							n = s?.value?.end;
						if (Array.isArray(n)) {
							(st(n, t.start), n.push(this.sourceToken), e.items.pop());
							return;
						}
					}
					t.start.push(this.sourceToken);
				}
				return;
			case "anchor":
			case "tag":
				if (t.value || this.indent <= e.indent) break;
				t.start.push(this.sourceToken);
				return;
			case "seq-item-ind":
				if (this.indent !== e.indent) break;
				t.value || t6(t.start, "seq-item-ind")
					? e.items.push({ start: [this.sourceToken] })
					: t.start.push(this.sourceToken);
				return;
		}
		if (this.indent > e.indent) {
			let t = this.startBlockValue(e);
			if (t) return void this.stack.push(t);
		}
		(yield* this.pop(), yield* this.step());
	},
});
/** @line 762 */
({
	*method(fc) {
		const it = fc.items[fc.items.length - 1];
		if (this.type === "flow-error-end") {
			let top;
			do {
				yield* this.pop();
				top = this.peek(1);
			} while (top?.type === "flow-collection");
		} else if (fc.end.length === 0) {
			switch (this.type) {
				case "comma":
				case "explicit-key-ind":
					if (!it || it.sep) fc.items.push({ start: [this.sourceToken] });
					else it.start.push(this.sourceToken);
					return;
				case "map-value-ind":
					if (!it || it.value) fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
					else if (it.sep) it.sep.push(this.sourceToken);
					else Object.assign(it, { key: null, sep: [this.sourceToken] });
					return;
				case "space":
				case "comment":
				case "newline":
				case "anchor":
				case "tag":
					if (!it || it.value) fc.items.push({ start: [this.sourceToken] });
					else if (it.sep) it.sep.push(this.sourceToken);
					else it.start.push(this.sourceToken);
					return;
				case "alias":
				case "scalar":
				case "single-quoted-scalar":
				case "double-quoted-scalar": {
					const fs = this.flowScalar(this.type);
					if (!it || it.value) fc.items.push({ start: [], key: fs, sep: [] });
					else if (it.sep) this.stack.push(fs);
					else Object.assign(it, { key: fs, sep: [] });
					return;
				}
				case "flow-map-end":
				case "flow-seq-end":
					fc.end.push(this.sourceToken);
					return;
			}
			const bv = this.startBlockValue(fc);
			if (bv) this.stack.push(bv);
			else {
				yield* this.pop();
				yield* this.step();
			}
		} else {
			const parent = this.peek(2);
			if (
				parent.type === "block-map" &&
				((this.type === "map-value-ind" && parent.indent === fc.indent) ||
					(this.type === "newline" && !parent.items[parent.items.length - 1].sep))
			) {
				yield* this.pop();
				yield* this.step();
			} else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
				const prev = getPrevProps(parent);
				const start = getFirstKeyStartProps(prev);
				fixFlowSeqItems(fc);
				const sep = fc.end.splice(1, fc.end.length);
				sep.push(this.sourceToken);
				const map2 = {
					type: "block-map",
					offset: fc.offset,
					indent: fc.indent,
					items: [{ start, key: fc, sep }],
				};
				this.onKeyLine = true;
				this.stack[this.stack.length - 1] = map2;
			} else {
				yield* this.lineEnd(fc);
			}
		}
	},
});
/** @line 762 */
({
	*method(e) {
		let t = e.items[e.items.length - 1];
		if (this.type === "flow-error-end") {
			let n;
			do (yield* this.pop(), (n = this.peek(1)));
			while (n?.type === "flow-collection");
		} else if (e.end.length === 0) {
			switch (this.type) {
				case "comma":
				case "explicit-key-ind":
					!t || t.sep
						? e.items.push({ start: [this.sourceToken] })
						: t.start.push(this.sourceToken);
					return;
				case "map-value-ind":
					!t || t.value
						? e.items.push({ start: [], key: null, sep: [this.sourceToken] })
						: t.sep
							? t.sep.push(this.sourceToken)
							: Object.assign(t, { key: null, sep: [this.sourceToken] });
					return;
				case "space":
				case "comment":
				case "newline":
				case "anchor":
				case "tag":
					!t || t.value
						? e.items.push({ start: [this.sourceToken] })
						: t.sep
							? t.sep.push(this.sourceToken)
							: t.start.push(this.sourceToken);
					return;
				case "alias":
				case "scalar":
				case "single-quoted-scalar":
				case "double-quoted-scalar": {
					let i = this.flowScalar(this.type);
					!t || t.value
						? e.items.push({ start: [], key: i, sep: [] })
						: t.sep
							? this.stack.push(i)
							: Object.assign(t, { key: i, sep: [] });
					return;
				}
				case "flow-map-end":
				case "flow-seq-end":
					e.end.push(this.sourceToken);
					return;
			}
			let n = this.startBlockValue(e);
			n ? this.stack.push(n) : (yield* this.pop(), yield* this.step());
		} else {
			let n = this.peek(2);
			if (
				n.type === "block-map" &&
				((this.type === "map-value-ind" && n.indent === e.indent) ||
					(this.type === "newline" && !n.items[n.items.length - 1].sep))
			)
				(yield* this.pop(), yield* this.step());
			else if (this.type === "map-value-ind" && n.type !== "flow-collection") {
				let i = jt(n),
					r = je(i);
				un(e);
				let o = e.end.splice(1, e.end.length);
				o.push(this.sourceToken);
				let l = {
					type: "block-map",
					offset: e.offset,
					indent: e.indent,
					items: [{ start: r, key: e, sep: o }],
				};
				((this.onKeyLine = !0), (this.stack[this.stack.length - 1] = l));
			} else yield* this.lineEnd(e);
		}
	},
});
/** @line 762 */
({
	*method(e) {
		let t = e.items[e.items.length - 1];
		if ("flow-error-end" === this.type) {
			let e;
			do (yield* this.pop(), (e = this.peek(1)));
			while (e?.type === "flow-collection");
		} else if (0 === e.end.length) {
			switch (this.type) {
				case "comma":
				case "explicit-key-ind":
					!t || t.sep
						? e.items.push({ start: [this.sourceToken] })
						: t.start.push(this.sourceToken);
					return;
				case "map-value-ind":
					!t || t.value
						? e.items.push({ start: [], key: null, sep: [this.sourceToken] })
						: t.sep
							? t.sep.push(this.sourceToken)
							: Object.assign(t, { key: null, sep: [this.sourceToken] });
					return;
				case "space":
				case "comment":
				case "newline":
				case "anchor":
				case "tag":
					!t || t.value
						? e.items.push({ start: [this.sourceToken] })
						: t.sep
							? t.sep.push(this.sourceToken)
							: t.start.push(this.sourceToken);
					return;
				case "alias":
				case "scalar":
				case "single-quoted-scalar":
				case "double-quoted-scalar": {
					let s = this.flowScalar(this.type);
					!t || t.value
						? e.items.push({ start: [], key: s, sep: [] })
						: t.sep
							? this.stack.push(s)
							: Object.assign(t, { key: s, sep: [] });
					return;
				}
				case "flow-map-end":
				case "flow-seq-end":
					e.end.push(this.sourceToken);
					return;
			}
			let s = this.startBlockValue(e);
			s ? this.stack.push(s) : (yield* this.pop(), yield* this.step());
		} else {
			let t = this.peek(2);
			if (
				"block-map" !== t.type ||
				(("map-value-ind" !== this.type || t.indent !== e.indent) &&
					("newline" !== this.type || t.items[t.items.length - 1].sep))
			)
				if ("map-value-ind" === this.type && "flow-collection" !== t.type) {
					let s = se(t5(t));
					ss(e);
					let n = e.end.splice(1, e.end.length);
					n.push(this.sourceToken);
					let i = {
						type: "block-map",
						offset: e.offset,
						indent: e.indent,
						items: [{ start: s, key: e, sep: n }],
					};
					((this.onKeyLine = !0), (this.stack[this.stack.length - 1] = i));
				} else yield* this.lineEnd(e);
			else (yield* this.pop(), yield* this.step());
		}
	},
});
/** @line 857 */
({
	method(type) {
		if (this.onNewLine) {
			let nl = this.source.indexOf("\n") + 1;
			while (nl !== 0) {
				this.onNewLine(this.offset + nl);
				nl = this.source.indexOf("\n", nl) + 1;
			}
		}
		return {
			type,
			offset: this.offset,
			indent: this.indent,
			source: this.source,
		};
	},
});
/** @line 857 */
({
	method(e) {
		if (this.onNewLine) {
			let t =
				this.source.indexOf(`
`) + 1;
			for (; t !== 0;)
				(this.onNewLine(this.offset + t),
					(t =
						this.source.indexOf(
							`
`,
							t,
						) + 1));
		}
		return { type: e, offset: this.offset, indent: this.indent, source: this.source };
	},
});
/** @line 857 */
({
	method(e) {
		if (this.onNewLine) {
			let e = this.source.indexOf("\n") + 1;
			for (; 0 !== e;) (this.onNewLine(this.offset + e), (e = this.source.indexOf("\n", e) + 1));
		}
		return { type: e, offset: this.offset, indent: this.indent, source: this.source };
	},
});
/** @line 872 */
({
	method(parent) {
		switch (this.type) {
			case "alias":
			case "scalar":
			case "single-quoted-scalar":
			case "double-quoted-scalar":
				return this.flowScalar(this.type);
			case "block-scalar-header":
				return {
					type: "block-scalar",
					offset: this.offset,
					indent: this.indent,
					props: [this.sourceToken],
					source: "",
				};
			case "flow-map-start":
			case "flow-seq-start":
				return {
					type: "flow-collection",
					offset: this.offset,
					indent: this.indent,
					start: this.sourceToken,
					items: [],
					end: [],
				};
			case "seq-item-ind":
				return {
					type: "block-seq",
					offset: this.offset,
					indent: this.indent,
					items: [{ start: [this.sourceToken] }],
				};
			case "explicit-key-ind": {
				this.onKeyLine = true;
				const prev = getPrevProps(parent);
				const start = getFirstKeyStartProps(prev);
				start.push(this.sourceToken);
				return {
					type: "block-map",
					offset: this.offset,
					indent: this.indent,
					items: [{ start, explicitKey: true }],
				};
			}
			case "map-value-ind": {
				this.onKeyLine = true;
				const prev = getPrevProps(parent);
				const start = getFirstKeyStartProps(prev);
				return {
					type: "block-map",
					offset: this.offset,
					indent: this.indent,
					items: [{ start, key: null, sep: [this.sourceToken] }],
				};
			}
		}
		return null;
	},
});
/** @line 872 */
({
	method(e) {
		switch (this.type) {
			case "alias":
			case "scalar":
			case "single-quoted-scalar":
			case "double-quoted-scalar":
				return this.flowScalar(this.type);
			case "block-scalar-header":
				return {
					type: "block-scalar",
					offset: this.offset,
					indent: this.indent,
					props: [this.sourceToken],
					source: "",
				};
			case "flow-map-start":
			case "flow-seq-start":
				return {
					type: "flow-collection",
					offset: this.offset,
					indent: this.indent,
					start: this.sourceToken,
					items: [],
					end: [],
				};
			case "seq-item-ind":
				return {
					type: "block-seq",
					offset: this.offset,
					indent: this.indent,
					items: [{ start: [this.sourceToken] }],
				};
			case "explicit-key-ind": {
				this.onKeyLine = !0;
				let t = jt(e),
					n = je(t);
				return (
					n.push(this.sourceToken),
					{
						type: "block-map",
						offset: this.offset,
						indent: this.indent,
						items: [{ start: n, explicitKey: !0 }],
					}
				);
			}
			case "map-value-ind": {
				this.onKeyLine = !0;
				let t = jt(e),
					n = je(t);
				return {
					type: "block-map",
					offset: this.offset,
					indent: this.indent,
					items: [{ start: n, key: null, sep: [this.sourceToken] }],
				};
			}
		}
		return null;
	},
});
/** @line 872 */
({
	method(e) {
		switch (this.type) {
			case "alias":
			case "scalar":
			case "single-quoted-scalar":
			case "double-quoted-scalar":
				return this.flowScalar(this.type);
			case "block-scalar-header":
				return {
					type: "block-scalar",
					offset: this.offset,
					indent: this.indent,
					props: [this.sourceToken],
					source: "",
				};
			case "flow-map-start":
			case "flow-seq-start":
				return {
					type: "flow-collection",
					offset: this.offset,
					indent: this.indent,
					start: this.sourceToken,
					items: [],
					end: [],
				};
			case "seq-item-ind":
				return {
					type: "block-seq",
					offset: this.offset,
					indent: this.indent,
					items: [{ start: [this.sourceToken] }],
				};
			case "explicit-key-ind": {
				this.onKeyLine = !0;
				let t = se(t5(e));
				return (
					t.push(this.sourceToken),
					{
						type: "block-map",
						offset: this.offset,
						indent: this.indent,
						items: [{ start: t, explicitKey: !0 }],
					}
				);
			}
			case "map-value-ind": {
				this.onKeyLine = !0;
				let t = se(t5(e));
				return {
					type: "block-map",
					offset: this.offset,
					indent: this.indent,
					items: [{ start: t, key: null, sep: [this.sourceToken] }],
				};
			}
		}
		return null;
	},
});
/** @line 930 */
({
	method(start, indent) {
		if (this.type !== "comment") return false;
		if (this.indent <= indent) return false;
		return start.every((st) => st.type === "newline" || st.type === "space");
	},
});
/** @line 930 */
({
	method(e, t) {
		return this.type !== "comment" || this.indent <= t
			? !1
			: e.every((n) => n.type === "newline" || n.type === "space");
	},
});
/** @line 930 */
({
	method(e, t) {
		return (
			"comment" === this.type &&
			!(this.indent <= t) &&
			e.every((e) => "newline" === e.type || "space" === e.type)
		);
	},
});
/** @line 937 */
({
	*method(docEnd) {
		if (this.type !== "doc-mode") {
			if (docEnd.end) docEnd.end.push(this.sourceToken);
			else docEnd.end = [this.sourceToken];
			if (this.type === "newline") yield* this.pop();
		}
	},
});
/** @line 937 */
({
	*method(e) {
		this.type !== "doc-mode" &&
			(e.end ? e.end.push(this.sourceToken) : (e.end = [this.sourceToken]),
			this.type === "newline" && (yield* this.pop()));
	},
});
/** @line 937 */
({
	*method(e) {
		"doc-mode" !== this.type &&
			(e.end ? e.end.push(this.sourceToken) : (e.end = [this.sourceToken]),
			"newline" === this.type && (yield* this.pop()));
	},
});
/** @line 947 */
({
	*method(token) {
		switch (this.type) {
			case "comma":
			case "doc-start":
			case "doc-end":
			case "flow-seq-end":
			case "flow-map-end":
			case "map-value-ind":
				yield* this.pop();
				yield* this.step();
				break;
			case "newline":
				this.onKeyLine = false;
			// fallthrough
			case "space":
			case "comment":
			default:
				if (token.end) token.end.push(this.sourceToken);
				else token.end = [this.sourceToken];
				if (this.type === "newline") yield* this.pop();
		}
	},
});
/** @line 947 */
({
	*method(e) {
		switch (this.type) {
			case "comma":
			case "doc-start":
			case "doc-end":
			case "flow-seq-end":
			case "flow-map-end":
			case "map-value-ind":
				(yield* this.pop(), yield* this.step());
				break;
			case "newline":
				this.onKeyLine = !1;
			default:
				(e.end ? e.end.push(this.sourceToken) : (e.end = [this.sourceToken]),
					this.type === "newline" && (yield* this.pop()));
		}
	},
});
/** @line 947 */
({
	*method(e) {
		switch (this.type) {
			case "comma":
			case "doc-start":
			case "doc-end":
			case "flow-seq-end":
			case "flow-map-end":
			case "map-value-ind":
				(yield* this.pop(), yield* this.step());
				break;
			case "newline":
				this.onKeyLine = !1;
			default:
				(e.end ? e.end.push(this.sourceToken) : (e.end = [this.sourceToken]),
					"newline" === this.type && (yield* this.pop()));
		}
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/public-api.js
 * @license ISC
 */
/** @line 9 */
(function parseOptions(options) {
	const prettyErrors = options.prettyErrors !== false;
	const lineCounter = options.lineCounter || (prettyErrors && new LineCounter()) || null;
	return { lineCounter, prettyErrors };
});
/** @line 23 */
(function parseAllDocuments(source, options = {}) {
	const { lineCounter, prettyErrors } = parseOptions(options);
	const parser = new Parser(lineCounter?.addNewLine);
	const composer = new Composer(options);
	const docs = Array.from(composer.compose(parser.parse(source)));
	if (prettyErrors && lineCounter)
		for (const doc of docs) {
			doc.errors.forEach(prettifyError(source, lineCounter));
			doc.warnings.forEach(prettifyError(source, lineCounter));
		}
	if (docs.length > 0) return docs;
	return Object.assign([], { empty: true }, composer.streamInfo());
});
/** @line 23 */
(function ps(s, e = {}) {
	let { lineCounter: t, prettyErrors: n } = pn(e),
		i = new be(t?.addNewLine),
		r = new de(e),
		o = Array.from(r.compose(i.parse(s)));
	if (n && t) for (let l of o) (l.errors.forEach(We(s, t)), l.warnings.forEach(We(s, t)));
	return o.length > 0 ? o : Object.assign([], { empty: !0 }, r.streamInfo());
});
/** @line 38 */
(function parseDocument(source, options = {}) {
	const { lineCounter, prettyErrors } = parseOptions(options);
	const parser = new Parser(lineCounter?.addNewLine);
	const composer = new Composer(options);
	let doc = null;
	for (const _doc of composer.compose(parser.parse(source), true, source.length)) {
		if (!doc) doc = _doc;
		else if (doc.options.logLevel !== "silent") {
			doc.errors.push(
				new YAMLParseError(
					_doc.range.slice(0, 2),
					"MULTIPLE_DOCS",
					"Source contains multiple documents; please use YAML.parseAllDocuments()",
				),
			);
			break;
		}
	}
	if (prettyErrors && lineCounter) {
		doc.errors.forEach(prettifyError(source, lineCounter));
		doc.warnings.forEach(prettifyError(source, lineCounter));
	}
	return doc;
});
/** @line 38 */
(function Rt(s, e = {}) {
	let { lineCounter: t, prettyErrors: n } = pn(e),
		i = new be(t?.addNewLine),
		r = new de(e),
		o = null;
	for (let l of r.compose(i.parse(s), !0, s.length))
		if (!o) o = l;
		else if (o.options.logLevel !== "silent") {
			o.errors.push(
				new q(
					l.range.slice(0, 2),
					"MULTIPLE_DOCS",
					"Source contains multiple documents; please use YAML.parseAllDocuments()",
				),
			);
			break;
		}
	return (n && t && (o.errors.forEach(We(s, t)), o.warnings.forEach(We(s, t))), o);
});
/** @line 38 */
(function so(e, t = {}) {
	let { lineCounter: s, prettyErrors: n } = si(t),
		i = new sn(s?.addNewLine),
		r = new tx(t),
		o = null;
	for (let t of r.compose(i.parse(e), !0, e.length))
		if (o) {
			if ("silent" !== o.options.logLevel) {
				o.errors.push(
					new ta(
						t.range.slice(0, 2),
						"MULTIPLE_DOCS",
						"Source contains multiple documents; please use YAML.parseAllDocuments()",
					),
				);
				break;
			}
		} else o = t;
	return (n && s && (o.errors.forEach(tu(e, s)), o.warnings.forEach(tu(e, s))), o);
});
/** @line 58 */
(function parse(src, reviver, options) {
	let _reviver = void 0;
	if (typeof reviver === "function") {
		_reviver = reviver;
	} else if (options === void 0 && reviver && typeof reviver === "object") {
		options = reviver;
	}
	const doc = parseDocument(src, options);
	if (!doc) return null;
	doc.warnings.forEach((warning) => warn(doc.options.logLevel, warning));
	if (doc.errors.length > 0) {
		if (doc.options.logLevel !== "silent") throw doc.errors[0];
		else doc.errors = [];
	}
	return doc.toJS(Object.assign({ reviver: _reviver }, options));
});
/** @line 58 */
(function ms(s, e, t) {
	let n;
	typeof e == "function" ? (n = e) : t === void 0 && e && typeof e == "object" && (t = e);
	let i = Rt(s, t);
	if (!i) return null;
	if ((i.warnings.forEach((r) => ht(i.options.logLevel, r)), i.errors.length > 0)) {
		if (i.options.logLevel !== "silent") throw i.errors[0];
		i.errors = [];
	}
	return i.toJS(Object.assign({ reviver: n }, t));
});
/** @line 58 */
(function sl(e, t, s) {
	let n;
	"function" == typeof t ? (n = t) : void 0 === s && t && "object" == typeof t && (s = t);
	let i = so(e, s);
	if (!i) return null;
	if ((i.warnings.forEach((e) => eu(i.options.logLevel, e)), i.errors.length > 0))
		if ("silent" !== i.options.logLevel) throw i.errors[0];
		else i.errors = [];
	return i.toJS(Object.assign({ reviver: n }, s));
});
/** @line 78 */
(function stringify3(value, replacer, options) {
	let _replacer = null;
	if (typeof replacer === "function" || Array.isArray(replacer)) {
		_replacer = replacer;
	} else if (options === void 0 && replacer) {
		options = replacer;
	}
	if (typeof options === "string") options = options.length;
	if (typeof options === "number") {
		const indent = Math.round(options);
		options = indent < 1 ? void 0 : indent > 8 ? { indent: 8 } : { indent };
	}
	if (value === void 0) {
		const { keepUndefined } = options ?? replacer ?? {};
		if (!keepUndefined) return void 0;
	}
	if (isDocument(value) && !_replacer) return value.toString(options);
	return new Document(value, _replacer, options).toString(options);
});
/** @line 78 */
(function ds(s, e, t) {
	let n = null;
	if (
		(typeof e == "function" || Array.isArray(e) ? (n = e) : t === void 0 && e && (t = e),
		typeof t == "string" && (t = t.length),
		typeof t == "number")
	) {
		let i = Math.round(t);
		t = i < 1 ? void 0 : i > 8 ? { indent: 8 } : { indent: i };
	}
	if (s === void 0) {
		let { keepUndefined: i } = t ?? e ?? {};
		if (!i) return;
	}
	return x(s) && !n ? s.toString(t) : new z(s, n, t).toString(t);
});
/** @line 78 */
(function sa(e, t, s) {
	let n = null;
	if (
		("function" == typeof t || Array.isArray(t) ? (n = t) : void 0 === s && t && (s = t),
		"string" == typeof s && (s = s.length),
		"number" == typeof s)
	) {
		let e = Math.round(s);
		s = e < 1 ? void 0 : e > 8 ? { indent: 8 } : { indent: e };
	}
	if (void 0 === e) {
		let { keepUndefined: e } = s ?? t ?? {};
		if (!e) return;
	}
	return d(e) && !n ? e.toString(s) : new tr(e, n, s).toString(s);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/Schema.js
 * @license ISC
 */
/** @line 9 */
({
	method({
		compat,
		customTags,
		merge: merge2,
		resolveKnownTags,
		schema: schema4,
		sortMapEntries,
		toStringDefaults,
	}) {
		this.compat = Array.isArray(compat)
			? getTags(compat, "compat")
			: compat
				? getTags(null, compat)
				: null;
		this.name = (typeof schema4 === "string" && schema4) || "core";
		this.knownTags = resolveKnownTags ? coreKnownTags : {};
		this.tags = getTags(customTags, this.name, merge2);
		this.toStringOptions = toStringDefaults ?? null;
		Object.defineProperty(this, MAP, { value: map });
		Object.defineProperty(this, SCALAR, { value: string });
		Object.defineProperty(this, SEQ, { value: seq });
		this.sortMapEntries =
			typeof sortMapEntries === "function"
				? sortMapEntries
				: sortMapEntries === true
					? sortMapEntriesByKey
					: null;
	},
});
/** @line 9 */
({
	method({
		compat: e,
		customTags: t,
		merge: n,
		resolveKnownTags: i,
		schema: r,
		sortMapEntries: o,
		toStringDefaults: l,
	}) {
		((this.compat = Array.isArray(e) ? Ct(e, "compat") : e ? Ct(null, e) : null),
			(this.name = (typeof r == "string" && r) || "core"),
			(this.knownTags = i ? Vs : {}),
			(this.tags = Ct(t, this.name, n)),
			(this.toStringOptions = l ?? null),
			Object.defineProperty(this, Q, { value: H }),
			Object.defineProperty(this, R, { value: pe }),
			Object.defineProperty(this, re, { value: X }),
			(this.sortMapEntries = typeof o == "function" ? o : o === !0 ? Ln : null));
	},
});
/** @line 9 */
({
	method({
		compat: e,
		customTags: t,
		merge: s,
		resolveKnownTags: n,
		schema: i,
		sortMapEntries: r,
		toStringDefaults: o,
	}) {
		((this.compat = Array.isArray(e) ? ts(e, "compat") : e ? ts(null, e) : null),
			(this.name = ("string" == typeof i && i) || "core"),
			(this.knownTags = n ? tt : {}),
			(this.tags = ts(t, this.name, s)),
			(this.toStringOptions = o ?? null),
			Object.defineProperty(this, l, { value: eS }),
			Object.defineProperty(this, c, { value: eA }),
			Object.defineProperty(this, u, { value: eO }),
			(this.sortMapEntries = "function" == typeof r ? r : !0 === r ? tn : null));
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/core/bool.js
 * @license ISC
 */
/** @line 9 */
({
	method({ source, value }, ctx) {
		if (source && boolTag.test.test(source)) {
			const sv = source[0] === "t" || source[0] === "T";
			if (value === sv) return source;
		}
		return value ? ctx.options.trueStr : ctx.options.falseStr;
	},
});
/** @line 9 */
({ source: e, value: t }, s) =>
	e && eL.test.test(e) && t === ("t" === e[0] || "T" === e[0])
		? e
		: t
			? s.options.trueStr
			: s.options.falseStr;
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/core/float.js
 * @license ISC
 */
/** @line 33 */
({
	method(str) {
		const node = new Scalar(parseFloat(str));
		const dot = str.indexOf(".");
		if (dot !== -1 && str[str.length - 1] === "0") node.minFractionDigits = str.length - dot - 1;
		return node;
	},
});
/** @line 33 */
({
	method(s) {
		let e = new y(parseFloat(s)),
			t = s.indexOf(".");
		return (t !== -1 && s[s.length - 1] === "0" && (e.minFractionDigits = s.length - t - 1), e);
	},
});
/** @line 33 */
({
	method(e) {
		let t = new R(parseFloat(e)),
			s = e.indexOf(".");
		return (-1 !== s && "0" === e[e.length - 1] && (t.minFractionDigits = e.length - s - 1), t);
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/core/int.js
 * @license ISC
 */
/** @line 5 */
(function intStringify(node, radix, prefix) {
	const { value } = node;
	if (intIdentify(value) && value >= 0) return prefix + value.toString(radix);
	return stringifyNumber(node);
});
/** @line 5 */
(function Cs(s, e, t) {
	let { value: n } = s;
	return kt(n) && n >= 0 ? t + n.toString(e) : D(s);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/tags.js
 * @license ISC
 */
/** @line 53 */
(function getTags(customTags, schemaName, addMergeTag) {
	const schemaTags = schemas.get(schemaName);
	if (schemaTags && !customTags) {
		return addMergeTag && !schemaTags.includes(merge)
			? schemaTags.concat(merge)
			: schemaTags.slice();
	}
	let tags = schemaTags;
	if (!tags) {
		if (Array.isArray(customTags)) tags = [];
		else {
			const keys = Array.from(schemas.keys())
				.filter((key) => key !== "yaml11")
				.map((key) => JSON.stringify(key))
				.join(", ");
			throw new Error(
				`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`,
			);
		}
	}
	if (Array.isArray(customTags)) {
		for (const tag of customTags) tags = tags.concat(tag);
	} else if (typeof customTags === "function") {
		tags = customTags(tags.slice());
	}
	if (addMergeTag) tags = tags.concat(merge);
	return tags.reduce((tags2, tag) => {
		const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
		if (!tagObj) {
			const tagName = JSON.stringify(tag);
			const keys = Object.keys(tagsByName)
				.map((key) => JSON.stringify(key))
				.join(", ");
			throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
		}
		if (!tags2.includes(tagObj)) tags2.push(tagObj);
		return tags2;
	}, []);
});
/** @line 53 */
(function Ct(s, e, t) {
	let n = xs.get(e);
	if (n && !s) return t && !n.includes(W) ? n.concat(W) : n.slice();
	let i = n;
	if (!i)
		if (Array.isArray(s)) i = [];
		else {
			let r = Array.from(xs.keys())
				.filter((o) => o !== "yaml11")
				.map((o) => JSON.stringify(o))
				.join(", ");
			throw new Error(`Unknown schema "${e}"; use one of ${r} or define customTags array`);
		}
	if (Array.isArray(s)) for (let r of s) i = i.concat(r);
	else typeof s == "function" && (i = s(i.slice()));
	return (
		t && (i = i.concat(W)),
		i.reduce((r, o) => {
			let l = typeof o == "string" ? Us[o] : o;
			if (!l) {
				let a = JSON.stringify(o),
					c = Object.keys(Us)
						.map((p) => JSON.stringify(p))
						.join(", ");
				throw new Error(`Unknown custom tag ${a}; use one of ${c}`);
			}
			return (r.includes(l) || r.push(l), r);
		}, [])
	);
});
/** @line 53 */
(function ts(e, t, s) {
	let n = e5.get(t);
	if (n && !e) return s && !n.includes(ef) ? n.concat(ef) : n.slice();
	let i = n;
	if (!i)
		if (Array.isArray(e)) i = [];
		else {
			let e = Array.from(e5.keys())
				.filter((e) => "yaml11" !== e)
				.map((e) => JSON.stringify(e))
				.join(", ");
			throw Error(`Unknown schema "${t}"; use one of ${e} or define customTags array`);
		}
	if (Array.isArray(e)) for (let t of e) i = i.concat(t);
	else "function" == typeof e && (i = e(i.slice()));
	return (
		s && (i = i.concat(ef)),
		i.reduce((e, t) => {
			let s = "string" == typeof t ? te[t] : t;
			if (!s) {
				let e = JSON.stringify(t),
					s = Object.keys(te)
						.map((e) => JSON.stringify(e))
						.join(", ");
				throw Error(`Unknown custom tag ${e}; use one of ${s}`);
			}
			return (e.includes(s) || e.push(s), e);
		}, [])
	);
});
/** @line 81 */
(tags2, tag) => {
	const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
	if (!tagObj) {
		const tagName = JSON.stringify(tag);
		const keys = Object.keys(tagsByName)
			.map((key) => JSON.stringify(key))
			.join(", ");
		throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
	}
	if (!tags2.includes(tagObj)) tags2.push(tagObj);
	return tags2;
};
/** @line 81 */
(r, o) => {
	let l = typeof o == "string" ? Us[o] : o;
	if (!l) {
		let a = JSON.stringify(o),
			c = Object.keys(Us)
				.map((p) => JSON.stringify(p))
				.join(", ");
		throw new Error(`Unknown custom tag ${a}; use one of ${c}`);
	}
	return (r.includes(l) || r.push(l), r);
};
/** @line 81 */
(e, t) => {
	let s = "string" == typeof t ? te[t] : t;
	if (!s) {
		let e = JSON.stringify(t),
			s = Object.keys(te)
				.map((e) => JSON.stringify(e))
				.join(", ");
		throw Error(`Unknown custom tag ${e}; use one of ${s}`);
	}
	return (e.includes(s) || e.push(s), e);
};
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/yaml-1.1/binary.js
 * @license ISC
 */
/** @line 16 */
({
	method(src, onError) {
		if (typeof atob === "function") {
			const str = atob(src.replace(/[\n\r]/g, ""));
			const buffer = new Uint8Array(str.length);
			for (let i = 0; i < str.length; ++i) buffer[i] = str.charCodeAt(i);
			return buffer;
		} else {
			onError(
				"This environment does not support reading binary tags; either Buffer or atob is required",
			);
			return src;
		}
	},
});
/** @line 16 */
({
	method(s, e) {
		if (typeof atob == "function") {
			let t = atob(s.replace(/[\n\r]/g, "")),
				n = new Uint8Array(t.length);
			for (let i = 0; i < t.length; ++i) n[i] = t.charCodeAt(i);
			return n;
		} else
			return (
				e(
					"This environment does not support reading binary tags; either Buffer or atob is required",
				),
				s
			);
	},
});
/** @line 16 */
({
	method(e, t) {
		if ("function" != typeof atob)
			return (
				t(
					"This environment does not support reading binary tags; either Buffer or atob is required",
				),
				e
			);
		{
			let t = atob(e.replace(/[\n\r]/g, "")),
				s = new Uint8Array(t.length);
			for (let e = 0; e < t.length; ++e) s[e] = t.charCodeAt(e);
			return s;
		}
	},
});
/** @line 30 */
({
	method({ comment, type, value }, ctx, onComment, onChompKeep) {
		if (!value) return "";
		const buf = value;
		let str;
		if (typeof btoa === "function") {
			let s = "";
			for (let i = 0; i < buf.length; ++i) s += String.fromCharCode(buf[i]);
			str = btoa(s);
		} else {
			throw new Error(
				"This environment does not support writing binary tags; either Buffer or btoa is required",
			);
		}
		type ?? (type = Scalar.BLOCK_LITERAL);
		if (type !== Scalar.QUOTE_DOUBLE) {
			const lineWidth = Math.max(
				ctx.options.lineWidth - ctx.indent.length,
				ctx.options.minContentWidth,
			);
			const n = Math.ceil(str.length / lineWidth);
			const lines = new Array(n);
			for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
				lines[i] = str.substr(o, lineWidth);
			}
			str = lines.join(type === Scalar.BLOCK_LITERAL ? "\n" : " ");
		}
		return stringifyString({ comment, type, value: str }, ctx, onComment, onChompKeep);
	},
});
/** @line 30 */
({
	method({ comment: s, type: e, value: t }, n, i, r) {
		if (!t) return "";
		let o = t,
			l;
		if (typeof btoa == "function") {
			let a = "";
			for (let c = 0; c < o.length; ++c) a += String.fromCharCode(o[c]);
			l = btoa(a);
		} else
			throw new Error(
				"This environment does not support writing binary tags; either Buffer or btoa is required",
			);
		if ((e ?? (e = y.BLOCK_LITERAL), e !== y.QUOTE_DOUBLE)) {
			let a = Math.max(n.options.lineWidth - n.indent.length, n.options.minContentWidth),
				c = Math.ceil(l.length / a),
				p = new Array(c);
			for (let f = 0, u = 0; f < c; ++f, u += a) p[f] = l.substr(u, a);
			l = p.join(
				e === y.BLOCK_LITERAL
					? `
`
					: " ",
			);
		}
		return le({ comment: s, type: e, value: l }, n, i, r);
	},
});
/** @line 30 */
({
	method({ comment: e, type: t, value: s }, n, i, r) {
		let o;
		if (!s) return "";
		if ("function" == typeof btoa) {
			let e = "";
			for (let t = 0; t < s.length; ++t) e += String.fromCharCode(s[t]);
			o = btoa(e);
		} else
			throw Error(
				"This environment does not support writing binary tags; either Buffer or btoa is required",
			);
		if ((t ?? (t = R.BLOCK_LITERAL), t !== R.QUOTE_DOUBLE)) {
			let e = Math.max(n.options.lineWidth - n.indent.length, n.options.minContentWidth),
				s = Math.ceil(o.length / e),
				i = Array(s);
			for (let t = 0, n = 0; t < s; ++t, n += e) i[t] = o.substr(n, e);
			o = i.join(t === R.BLOCK_LITERAL ? "\n" : " ");
		}
		return el({ comment: e, type: t, value: o }, n, i, r);
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/yaml-1.1/bool.js
 * @license ISC
 */
/** @line 3 */
(function boolStringify({ value, source }, ctx) {
	const boolObj = value ? trueTag : falseTag;
	if (source && boolObj.test.test(source)) return source;
	return value ? ctx.options.trueStr : ctx.options.falseStr;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/yaml-1.1/float.js
 * @license ISC
 */
/** @line 33 */
({
	method(str) {
		const node = new Scalar(parseFloat(str.replace(/_/g, "")));
		const dot = str.indexOf(".");
		if (dot !== -1) {
			const f = str.substring(dot + 1).replace(/_/g, "");
			if (f[f.length - 1] === "0") node.minFractionDigits = f.length;
		}
		return node;
	},
});
/** @line 33 */
({
	method(s) {
		let e = new y(parseFloat(s.replace(/_/g, ""))),
			t = s.indexOf(".");
		if (t !== -1) {
			let n = s.substring(t + 1).replace(/_/g, "");
			n[n.length - 1] === "0" && (e.minFractionDigits = n.length);
		}
		return e;
	},
});
/** @line 33 */
({
	method(e) {
		let t = new R(parseFloat(e.replace(/_/g, ""))),
			s = e.indexOf(".");
		if (-1 !== s) {
			let n = e.substring(s + 1).replace(/_/g, "");
			"0" === n[n.length - 1] && (t.minFractionDigits = n.length);
		}
		return t;
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/yaml-1.1/int.js
 * @license ISC
 */
/** @line 4 */
(function intResolve2(str, offset, radix, { intAsBigInt }) {
	const sign = str[0];
	if (sign === "-" || sign === "+") offset += 1;
	str = str.substring(offset).replace(/_/g, "");
	if (intAsBigInt) {
		switch (radix) {
			case 2:
				str = `0b${str}`;
				break;
			case 8:
				str = `0o${str}`;
				break;
			case 16:
				str = `0x${str}`;
				break;
		}
		const n2 = BigInt(str);
		return sign === "-" ? BigInt(-1) * n2 : n2;
	}
	const n = parseInt(str, radix);
	return sign === "-" ? -1 * n : n;
});
/** @line 4 */
(function Tt(s, e, t, { intAsBigInt: n }) {
	let i = s[0];
	if (((i === "-" || i === "+") && (e += 1), (s = s.substring(e).replace(/_/g, "")), n)) {
		switch (t) {
			case 2:
				s = `0b${s}`;
				break;
			case 8:
				s = `0o${s}`;
				break;
			case 16:
				s = `0x${s}`;
				break;
		}
		let o = BigInt(s);
		return i === "-" ? BigInt(-1) * o : o;
	}
	let r = parseInt(s, t);
	return i === "-" ? -1 * r : r;
});
/** @line 4 */
(function eZ(e, t, s, { intAsBigInt: n }) {
	let i = e[0];
	if ((("-" === i || "+" === i) && (t += 1), (e = e.substring(t).replace(/_/g, "")), n)) {
		switch (s) {
			case 2:
				e = `0b${e}`;
				break;
			case 8:
				e = `0o${e}`;
				break;
			case 16:
				e = `0x${e}`;
		}
		let t = BigInt(e);
		return "-" === i ? BigInt(-1) * t : t;
	}
	let r = parseInt(e, s);
	return "-" === i ? -1 * r : r;
});
/** @line 27 */
(function intStringify2(node, radix, prefix) {
	const { value } = node;
	if (intIdentify3(value)) {
		const str = value.toString(radix);
		return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
	}
	return stringifyNumber(node);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/yaml-1.1/merge.js
 * @license ISC
 */
/** @line 23 */
(ctx, key) =>
	(merge.identify(key) ||
		(isScalar(key) && (!key.type || key.type === Scalar.PLAIN) && merge.identify(key.value))) &&
	ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
/** @line 28 */
(function addMergeToJSMap(ctx, map2, value) {
	const source = resolveAliasValue(ctx, value);
	if (isSeq(source)) for (const it of source.items) mergeValue(ctx, map2, it);
	else if (Array.isArray(source)) for (const it of source) mergeValue(ctx, map2, it);
	else mergeValue(ctx, map2, source);
});
/** @line 39 */
(function mergeValue(ctx, map2, value) {
	const source = resolveAliasValue(ctx, value);
	if (!isMap(source)) throw new Error("Merge sources must be maps or map aliases");
	const srcMap = source.toJSON(null, ctx, Map);
	for (const [key, value2] of srcMap) {
		if (map2 instanceof Map) {
			if (!map2.has(key)) map2.set(key, value2);
		} else if (map2 instanceof Set) {
			map2.add(key);
		} else if (!Object.prototype.hasOwnProperty.call(map2, key)) {
			Object.defineProperty(map2, key, {
				value: value2,
				writable: true,
				enumerable: true,
				configurable: true,
			});
		}
	}
	return map2;
});
/** @line 39 */
(function Gt(s, e, t) {
	let n = Ls(s, t);
	if (!U(n)) throw new Error("Merge sources must be maps or map aliases");
	let i = n.toJSON(null, s, Map);
	for (let [r, o] of i)
		e instanceof Map
			? e.has(r) || e.set(r, o)
			: e instanceof Set
				? e.add(r)
				: Object.prototype.hasOwnProperty.call(e, r) ||
					Object.defineProperty(e, r, { value: o, writable: !0, enumerable: !0, configurable: !0 });
	return e;
});
/** @line 39 */
(function ed(e, t, s) {
	let n = ep(e, s);
	if (!p(n)) throw Error("Merge sources must be maps or map aliases");
	for (let [s, i] of n.toJSON(null, e, Map))
		t instanceof Map
			? t.has(s) || t.set(s, i)
			: t instanceof Set
				? t.add(s)
				: Object.prototype.hasOwnProperty.call(t, s) ||
					Object.defineProperty(t, s, { value: i, writable: !0, enumerable: !0, configurable: !0 });
	return t;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/yaml-1.1/omap.js
 * @license ISC
 */
/** @line 8 */
(class extends Object {
	constructor() {
		super();
		this.add = YAMLMap.prototype.add.bind(this);
		this.delete = YAMLMap.prototype.delete.bind(this);
		this.get = YAMLMap.prototype.get.bind(this);
		this.has = YAMLMap.prototype.has.bind(this);
		this.set = YAMLMap.prototype.set.bind(this);
		this.tag = _YAMLOMap.tag;
	}
});
/** @line 8 */
(class extends Object {
	constructor() {
		(super(),
			(this.add = $.prototype.add.bind(this)),
			(this.delete = $.prototype.delete.bind(this)),
			(this.get = $.prototype.get.bind(this)),
			(this.has = $.prototype.has.bind(this)),
			(this.set = $.prototype.set.bind(this)),
			(this.tag = s.tag));
	}
});
/** @line 21 */
({
	method(_, ctx) {
		if (!ctx) return super.toJSON(_);
		const map2 = /* @__PURE__ */ new Map();
		if (ctx?.onCreate) ctx.onCreate(map2);
		for (const pair of this.items) {
			let key, value;
			if (isPair(pair)) {
				key = toJS(pair.key, "", ctx);
				value = toJS(pair.value, key, ctx);
			} else {
				key = toJS(pair, "", ctx);
			}
			if (map2.has(key)) throw new Error("Ordered maps must not include duplicate keys");
			map2.set(key, value);
		}
		return map2;
	},
});
/** @line 21 */
({
	method(e, t) {
		if (!t) return super.toJSON(e);
		let n = new Map();
		t?.onCreate && t.onCreate(n);
		for (let i of this.items) {
			let r, o;
			if ((T(i) ? ((r = M(i.key, "", t)), (o = M(i.value, r, t))) : (r = M(i, "", t)), n.has(r)))
				throw new Error("Ordered maps must not include duplicate keys");
			n.set(r, o);
		}
		return n;
	},
});
/** @line 21 */
({
	method(e, t) {
		if (!t) return super.toJSON(e);
		let s = new Map();
		for (let e of (t?.onCreate && t.onCreate(s), this.items)) {
			let n, i;
			if ((m(e) ? ((n = D(e.key, "", t)), (i = D(e.value, n, t))) : (n = D(e, "", t)), s.has(n)))
				throw Error("Ordered maps must not include duplicate keys");
			s.set(n, i);
		}
		return s;
	},
});
/** @line 56 */
({
	method(seq2, onError) {
		const pairs2 = resolvePairs(seq2, onError);
		const seenKeys = [];
		for (const { key } of pairs2.items) {
			if (isScalar(key)) {
				if (seenKeys.includes(key.value)) {
					onError(`Ordered maps must not include duplicate keys: ${key.value}`);
				} else {
					seenKeys.push(key.value);
				}
			}
		}
		return Object.assign(new YAMLOMap(), pairs2);
	},
});
/** @line 56 */
({
	method(s, e) {
		let t = Xt(s, e),
			n = [];
		for (let { key: i } of t.items)
			A(i) &&
				(n.includes(i.value)
					? e(`Ordered maps must not include duplicate keys: ${i.value}`)
					: n.push(i.value));
		return Object.assign(new Pe(), t);
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/yaml-1.1/pairs.js
 * @license ISC
 */
/** @line 6 */
(function resolvePairs(seq2, onError) {
	if (isSeq(seq2)) {
		for (let i = 0; i < seq2.items.length; ++i) {
			let item = seq2.items[i];
			if (isPair(item)) continue;
			else if (isMap(item)) {
				if (item.items.length > 1) onError("Each pair must have its own sequence indicator");
				const pair = item.items[0] || new Pair(new Scalar(null));
				if (item.commentBefore)
					pair.key.commentBefore = pair.key.commentBefore
						? `${item.commentBefore}
${pair.key.commentBefore}`
						: item.commentBefore;
				if (item.comment) {
					const cn = pair.value ?? pair.key;
					cn.comment = cn.comment
						? `${item.comment}
${cn.comment}`
						: item.comment;
				}
				item = pair;
			}
			seq2.items[i] = isPair(item) ? item : new Pair(item);
		}
	} else onError("Expected a sequence for this tag");
	return seq2;
});
/** @line 6 */
(function Xt(s, e) {
	if (V(s))
		for (let t = 0; t < s.items.length; ++t) {
			let n = s.items[t];
			if (!T(n)) {
				if (U(n)) {
					n.items.length > 1 && e("Each pair must have its own sequence indicator");
					let i = n.items[0] || new v(new y(null));
					if (
						(n.commentBefore &&
							(i.key.commentBefore = i.key.commentBefore
								? `${n.commentBefore}
${i.key.commentBefore}`
								: n.commentBefore),
						n.comment)
					) {
						let r = i.value ?? i.key;
						r.comment = r.comment
							? `${n.comment}
${r.comment}`
							: n.comment;
					}
					n = i;
				}
				s.items[t] = T(n) ? n : new v(n);
			}
		}
	else e("Expected a sequence for this tag");
	return s;
});
/** @line 35 */
(function createPairs(schema4, iterable, ctx) {
	const { replacer } = ctx;
	const pairs2 = new YAMLSeq(schema4);
	pairs2.tag = "tag:yaml.org,2002:pairs";
	let i = 0;
	if (iterable && Symbol.iterator in Object(iterable))
		for (let it of iterable) {
			if (typeof replacer === "function") it = replacer.call(iterable, String(i++), it);
			let key, value;
			if (Array.isArray(it)) {
				if (it.length === 2) {
					key = it[0];
					value = it[1];
				} else throw new TypeError(`Expected [key, value] tuple: ${it}`);
			} else if (it && it instanceof Object) {
				const keys = Object.keys(it);
				if (keys.length === 1) {
					key = keys[0];
					value = it[key];
				} else {
					throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
				}
			} else {
				key = it;
			}
			pairs2.items.push(createPair(key, value, ctx));
		}
	return pairs2;
});
/** @line 35 */
(function zt(s, e, t) {
	let { replacer: n } = t,
		i = new B(s);
	i.tag = "tag:yaml.org,2002:pairs";
	let r = 0;
	if (e && Symbol.iterator in Object(e))
		for (let o of e) {
			typeof n == "function" && (o = n.call(e, String(r++), o));
			let l, a;
			if (Array.isArray(o))
				if (o.length === 2) ((l = o[0]), (a = o[1]));
				else throw new TypeError(`Expected [key, value] tuple: ${o}`);
			else if (o && o instanceof Object) {
				let c = Object.keys(o);
				if (c.length === 1) ((l = c[0]), (a = o[l]));
				else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`);
			} else l = o;
			i.items.push(_e(l, a, t));
		}
	return i;
});
/** @line 35 */
(function eV(e, t, s) {
	let { replacer: n } = s,
		i = new eE(e);
	i.tag = "tag:yaml.org,2002:pairs";
	let r = 0;
	if (t && Symbol.iterator in Object(t))
		for (let e of t) {
			let o, l;
			if (("function" == typeof n && (e = n.call(t, String(r++), e)), Array.isArray(e)))
				if (2 === e.length) ((o = e[0]), (l = e[1]));
				else throw TypeError(`Expected [key, value] tuple: ${e}`);
			else if (e && e instanceof Object) {
				let t = Object.keys(e);
				if (1 === t.length) l = e[(o = t[0])];
				else throw TypeError(`Expected tuple with one key, not ${t.length} keys`);
			} else o = e;
			i.items.push(ey(o, l, s));
		}
	return i;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/yaml-1.1/set.js
 * @license ISC
 */
/** @line 10 */
({
	method(key) {
		let pair;
		if (isPair(key)) pair = key;
		else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
			pair = new Pair(key.key, null);
		else pair = new Pair(key, null);
		const prev = findPair(this.items, pair.key);
		if (!prev) this.items.push(pair);
	},
});
/** @line 10 */
({
	method(e) {
		let t;
		(T(e)
			? (t = e)
			: e && typeof e == "object" && "key" in e && "value" in e && e.value === null
				? (t = new v(e.key, null))
				: (t = new v(e, null)),
			he(this.items, t.key) || this.items.push(t));
	},
});
/** @line 10 */
({
	method(e) {
		let t;
		((t = m(e)
			? e
			: e && "object" == typeof e && "key" in e && "value" in e && null === e.value
				? new eg(e.key, null)
				: new eg(e, null)),
			ew(this.items, t.key) || this.items.push(t));
	},
});
/** @line 30 */
({
	method(key, keepPair) {
		const pair = findPair(this.items, key);
		return !keepPair && isPair(pair) ? (isScalar(pair.key) ? pair.key.value : pair.key) : pair;
	},
});
/** @line 38 */
({
	method(key, value) {
		if (typeof value !== "boolean")
			throw new Error(
				`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`,
			);
		const prev = findPair(this.items, key);
		if (prev && !value) {
			this.items.splice(this.items.indexOf(prev), 1);
		} else if (!prev && value) {
			this.items.push(new Pair(key));
		}
	},
});
/** @line 38 */
({
	method(e, t) {
		if (typeof t != "boolean")
			throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
		let n = he(this.items, e);
		n && !t ? this.items.splice(this.items.indexOf(n), 1) : !n && t && this.items.push(new v(e));
	},
});
/** @line 38 */
({
	method(e, t) {
		if ("boolean" != typeof t)
			throw Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
		let s = ew(this.items, e);
		s && !t ? this.items.splice(this.items.indexOf(s), 1) : !s && t && this.items.push(new eg(e));
	},
});
/** @line 52 */
({
	method(ctx, onComment, onChompKeep) {
		if (!ctx) return JSON.stringify(this);
		if (this.hasAllNullValues(true))
			return super.toString(
				Object.assign({}, ctx, { allNullValues: true }),
				onComment,
				onChompKeep,
			);
		else throw new Error("Set items must all have null values");
	},
});
/** @line 52 */
({
	method(e, t, n) {
		if (!e) return JSON.stringify(this);
		if (this.hasAllNullValues(!0))
			return super.toString(Object.assign({}, e, { allNullValues: !0 }), t, n);
		throw new Error("Set items must all have null values");
	},
});
/** @line 52 */
({
	method(e, t, s) {
		if (!e) return JSON.stringify(this);
		if (this.hasAllNullValues(!0))
			return super.toString(Object.assign({}, e, { allNullValues: !0 }), t, s);
		throw Error("Set items must all have null values");
	},
});
/** @line 60 */
({
	method(schema4, iterable, ctx) {
		const { replacer } = ctx;
		const set2 = new this(schema4);
		if (iterable && Symbol.iterator in Object(iterable))
			for (let value of iterable) {
				if (typeof replacer === "function") value = replacer.call(iterable, value, value);
				set2.items.push(createPair(value, null, ctx));
			}
		return set2;
	},
});
/** @line 60 */
({
	method(e, t, n) {
		let { replacer: i } = n,
			r = new this(e);
		if (t && Symbol.iterator in Object(t))
			for (let o of t)
				(typeof i == "function" && (o = i.call(t, o, o)), r.items.push(_e(o, null, n)));
		return r;
	},
});
/** @line 60 */
({
	method(e, t, s) {
		let { replacer: n } = s,
			i = new this(e);
		if (t && Symbol.iterator in Object(t))
			for (let e of t)
				("function" == typeof n && (e = n.call(t, e, e)), i.items.push(ey(e, null, s)));
		return i;
	},
});
/** @line 80 */
({
	method(map2, onError) {
		if (isMap(map2)) {
			if (map2.hasAllNullValues(true)) return Object.assign(new YAMLSet(), map2);
			else onError("Set items must all have null values");
		} else onError("Expected a mapping for this tag");
		return map2;
	},
});
/** @line 80 */
({
	method(s, e) {
		if (U(s)) {
			if (s.hasAllNullValues(!0)) return Object.assign(new Me(), s);
			e("Set items must all have null values");
		} else e("Expected a mapping for this tag");
		return s;
	},
});
/** @line 80 */
({
	method(e, t) {
		if (p(e))
			if (e.hasAllNullValues(!0)) return Object.assign(new e1(), e);
			else t("Set items must all have null values");
		else t("Expected a mapping for this tag");
		return e;
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/schema/yaml-1.1/timestamp.js
 * @license ISC
 */
/** @line 4 */
(function parseSexagesimal(str, asBigInt) {
	const sign = str[0];
	const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
	const num = (n) => (asBigInt ? BigInt(n) : Number(n));
	const res = parts
		.replace(/_/g, "")
		.split(":")
		.reduce((res2, p) => res2 * num(60) + num(p), num(0));
	return sign === "-" ? num(-1) * res : res;
});
/** @line 4 */
(function ss(s, e) {
	let t = s[0],
		n = t === "-" || t === "+" ? s.substring(1) : s,
		i = (o) => (e ? BigInt(o) : Number(o)),
		r = n
			.replace(/_/g, "")
			.split(":")
			.reduce((o, l) => o * i(60) + i(l), i(0));
	return t === "-" ? i(-1) * r : r;
});
/** @line 4 */
(function e9(e, t) {
	let s = e[0],
		n = "-" === s || "+" === s ? e.substring(1) : e,
		i = (e) => (t ? BigInt(e) : Number(e)),
		r = n
			.replace(/_/g, "")
			.split(":")
			.reduce((e, t) => e * i(60) + i(t), i(0));
	return "-" === s ? i(-1) * r : r;
});
/** @line 19 */
(function stringifySexagesimal(node) {
	let { value } = node;
	let num = (n) => n;
	if (typeof value === "bigint") num = (n) => BigInt(n);
	else if (isNaN(value) || !isFinite(value)) return stringifyNumber(node);
	let sign = "";
	if (value < 0) {
		sign = "-";
		value *= num(-1);
	}
	const _60 = num(60);
	const parts = [value % _60];
	if (value < 60) {
		parts.unshift(0);
	} else {
		value = (value - parts[0]) / _60;
		parts.unshift(value % _60);
		if (value >= 60) {
			value = (value - parts[0]) / _60;
			parts.unshift(value);
		}
	}
	return (
		sign +
		parts
			.map((n) => String(n).padStart(2, "0"))
			.join(":")
			.replace(/000000\d*$/, "")
	);
});
/** @line 19 */
(function Fs(s) {
	let { value: e } = s,
		t = (o) => o;
	if (typeof e == "bigint") t = (o) => BigInt(o);
	else if (isNaN(e) || !isFinite(e)) return D(s);
	let n = "";
	e < 0 && ((n = "-"), (e *= t(-1)));
	let i = t(60),
		r = [e % i];
	return (
		e < 60
			? r.unshift(0)
			: ((e = (e - r[0]) / i), r.unshift(e % i), e >= 60 && ((e = (e - r[0]) / i), r.unshift(e))),
		n +
			r
				.map((o) => String(o).padStart(2, "0"))
				.join(":")
				.replace(/000000\d*$/, "")
	);
});
/** @line 19 */
(function e8(e) {
	let { value: t } = e,
		s = (e) => e;
	if ("bigint" == typeof t) s = (e) => BigInt(e);
	else if (isNaN(t) || !isFinite(t)) return eI(e);
	let n = "";
	t < 0 && ((n = "-"), (t *= s(-1)));
	let i = s(60),
		r = [t % i];
	return (
		t < 60
			? r.unshift(0)
			: ((t = (t - r[0]) / i), r.unshift(t % i), t >= 60 && ((t = (t - r[0]) / i), r.unshift(t))),
		n +
			r
				.map((e) => String(e).padStart(2, "0"))
				.join(":")
				.replace(/000000\d*$/, "")
	);
});
/** @line 82 */
({
	method(str) {
		const match = str.match(timestamp.test);
		if (!match) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
		const [, year, month, day, hour, minute, second] = match.map(Number);
		const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
		let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
		const tz = match[8];
		if (tz && tz !== "Z") {
			let d = parseSexagesimal(tz, false);
			if (Math.abs(d) < 30) d *= 60;
			date -= 6e4 * d;
		}
		return new Date(date);
	},
});
/** @line 82 */
({
	method(s) {
		let e = s.match(Be.test);
		if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
		let [, t, n, i, r, o, l] = e.map(Number),
			a = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0,
			c = Date.UTC(t, n - 1, i, r || 0, o || 0, l || 0, a),
			p = e[8];
		if (p && p !== "Z") {
			let f = ss(p, !1);
			(Math.abs(f) < 30 && (f *= 60), (c -= 6e4 * f));
		}
		return new Date(c);
	},
});
/** @line 82 */
({
	method(e) {
		let t = e.match(e3.test);
		if (!t) throw Error("!!timestamp expects a date, starting with yyyy-mm-dd");
		let [, s, n, i, r, o, l] = t.map(Number),
			a = Date.UTC(
				s,
				n - 1,
				i,
				r || 0,
				o || 0,
				l || 0,
				t[7] ? Number((t[7] + "00").substr(1, 3)) : 0,
			),
			c = t[8];
		if (c && "Z" !== c) {
			let e = e9(c, !1);
			(30 > Math.abs(e) && (e *= 60), (a -= 6e4 * e));
		}
		return new Date(a);
	},
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/stringify/foldFlowLines.js
 * @license ISC
 */
/** @line 9 */
(function foldFlowLines(
	text,
	indent,
	mode = "flow",
	{ indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {},
) {
	if (!lineWidth || lineWidth < 0) return text;
	if (lineWidth < minContentWidth) minContentWidth = 0;
	const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
	if (text.length <= endStep) return text;
	const folds = [];
	const escapedFolds = {};
	let end = lineWidth - indent.length;
	if (typeof indentAtStart === "number") {
		if (indentAtStart > lineWidth - Math.max(2, minContentWidth)) folds.push(0);
		else end = lineWidth - indentAtStart;
	}
	let split = void 0;
	let prev = void 0;
	let overflow = false;
	let i = -1;
	let escStart = -1;
	let escEnd = -1;
	if (mode === FOLD_BLOCK) {
		i = consumeMoreIndentedLines(text, i, indent.length);
		if (i !== -1) end = i + endStep;
	}
	for (let ch; (ch = text[(i += 1)]);) {
		if (mode === FOLD_QUOTED && ch === "\\") {
			escStart = i;
			switch (text[i + 1]) {
				case "x":
					i += 3;
					break;
				case "u":
					i += 5;
					break;
				case "U":
					i += 9;
					break;
				default:
					i += 1;
			}
			escEnd = i;
		}
		if (ch === "\n") {
			if (mode === FOLD_BLOCK) i = consumeMoreIndentedLines(text, i, indent.length);
			end = i + indent.length + endStep;
			split = void 0;
		} else {
			if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
				const next = text[i + 1];
				if (next && next !== " " && next !== "\n" && next !== "	") split = i;
			}
			if (i >= end) {
				if (split) {
					folds.push(split);
					end = split + endStep;
					split = void 0;
				} else if (mode === FOLD_QUOTED) {
					while (prev === " " || prev === "	") {
						prev = ch;
						ch = text[(i += 1)];
						overflow = true;
					}
					const j = i > escEnd + 1 ? i - 2 : escStart - 1;
					if (escapedFolds[j]) return text;
					folds.push(j);
					escapedFolds[j] = true;
					end = j + endStep;
					split = void 0;
				} else {
					overflow = true;
				}
			}
		}
		prev = ch;
	}
	if (overflow && onOverflow) onOverflow();
	if (folds.length === 0) return text;
	if (onFold) onFold();
	let res = text.slice(0, folds[0]);
	for (let i2 = 0; i2 < folds.length; ++i2) {
		const fold = folds[i2];
		const end2 = folds[i2 + 1] || text.length;
		if (fold === 0)
			res = `
${indent}${text.slice(0, end2)}`;
		else {
			if (mode === FOLD_QUOTED && escapedFolds[fold]) res += `${text[fold]}\\`;
			res += `
${indent}${text.slice(fold + 1, end2)}`;
		}
	}
	return res;
});
/** @line 9 */
(function Fe(
	s,
	e,
	t = "flow",
	{ indentAtStart: n, lineWidth: i = 80, minContentWidth: r = 20, onFold: o, onOverflow: l } = {},
) {
	if (!i || i < 0) return s;
	i < r && (r = 0);
	let a = Math.max(1 + r, 1 + i - e.length);
	if (s.length <= a) return s;
	let c = [],
		p = {},
		f = i - e.length;
	typeof n == "number" && (n > i - Math.max(2, r) ? c.push(0) : (f = i - n));
	let u,
		d,
		g = !1,
		h = -1,
		m = -1,
		w = -1;
	t === lt && ((h = Es(s, h, e.length)), h !== -1 && (f = h + a));
	for (let k; (k = s[(h += 1)]);) {
		if (t === Re && k === "\\") {
			switch (((m = h), s[h + 1])) {
				case "x":
					h += 3;
					break;
				case "u":
					h += 5;
					break;
				case "U":
					h += 9;
					break;
				default:
					h += 1;
			}
			w = h;
		}
		if (
			k ===
			`
`
		)
			(t === lt && (h = Es(s, h, e.length)), (f = h + e.length + a), (u = void 0));
		else {
			if (
				k === " " &&
				d &&
				d !== " " &&
				d !==
					`
` &&
				d !== "	"
			) {
				let N = s[h + 1];
				N &&
					N !== " " &&
					N !==
						`
` &&
					N !== "	" &&
					(u = h);
			}
			if (h >= f)
				if (u) (c.push(u), (f = u + a), (u = void 0));
				else if (t === Re) {
					for (; d === " " || d === "	";) ((d = k), (k = s[(h += 1)]), (g = !0));
					let N = h > w + 1 ? h - 2 : m - 1;
					if (p[N]) return s;
					(c.push(N), (p[N] = !0), (f = N + a), (u = void 0));
				} else g = !0;
		}
		d = k;
	}
	if ((g && l && l(), c.length === 0)) return s;
	o && o();
	let S = s.slice(0, c[0]);
	for (let k = 0; k < c.length; ++k) {
		let N = c[k],
			O = c[k + 1] || s.length;
		N === 0
			? (S = `
${e}${s.slice(0, O)}`)
			: (t === Re && p[N] && (S += `${s[N]}\\`),
				(S += `
${e}${s.slice(N + 1, O)}`));
	}
	return S;
});
/** @line 9 */
(function Z(
	e,
	t,
	s = "flow",
	{ indentAtStart: n, lineWidth: i = 80, minContentWidth: r = 20, onFold: o, onOverflow: l } = {},
) {
	let a, c, u;
	if (!i || i < 0) return e;
	i < r && (r = 0);
	let f = Math.max(1 + r, 1 + i - t.length);
	if (e.length <= f) return e;
	let h = [],
		d = {},
		p = i - t.length;
	"number" == typeof n && (n > i - Math.max(2, r) ? h.push(0) : (p = i - n));
	let m = !1,
		y = -1,
		g = -1,
		b = -1;
	for (s === X && -1 !== (y = ee(e, y, t.length)) && (p = y + f); (u = e[(y += 1)]);) {
		if (s === z && "\\" === u) {
			switch (((g = y), e[y + 1])) {
				case "x":
					y += 3;
					break;
				case "u":
					y += 5;
					break;
				case "U":
					y += 9;
					break;
				default:
					y += 1;
			}
			b = y;
		}
		if ("\n" === u) (s === X && (y = ee(e, y, t.length)), (p = y + t.length + f), (a = void 0));
		else {
			if (" " === u && c && " " !== c && "\n" !== c && "	" !== c) {
				let t = e[y + 1];
				t && " " !== t && "\n" !== t && "	" !== t && (a = y);
			}
			if (y >= p)
				if (a) (h.push(a), (p = a + f), (a = void 0));
				else if (s === z) {
					for (; " " === c || "	" === c;) ((c = u), (u = e[(y += 1)]), (m = !0));
					let t = y > b + 1 ? y - 2 : g - 1;
					if (d[t]) return e;
					(h.push(t), (d[t] = !0), (p = t + f), (a = void 0));
				} else m = !0;
		}
		c = u;
	}
	if ((m && l && l(), 0 === h.length)) return e;
	o && o();
	let k = e.slice(0, h[0]);
	for (let n = 0; n < h.length; ++n) {
		let i = h[n],
			r = h[n + 1] || e.length;
		0 === i
			? (k = `
${t}${e.slice(0, r)}`)
			: (s === z && d[i] && (k += `${e[i]}\\`),
				(k += `
${t}${e.slice(i + 1, r)}`));
	}
	return k;
});
/** @line 126 */
(function consumeMoreIndentedLines(text, i, indent) {
	let end = i;
	let start = i + 1;
	let ch = text[start];
	while (ch === " " || ch === "	") {
		if (i < start + indent) {
			ch = text[++i];
		} else {
			do {
				ch = text[++i];
			} while (ch && ch !== "\n");
			end = i;
			start = i + 1;
			ch = text[start];
		}
	}
	return end;
});
/** @line 126 */
(function Es(s, e, t) {
	let n = e,
		i = e + 1,
		r = s[i];
	for (; r === " " || r === "	";)
		if (e < i + t) r = s[++e];
		else {
			do r = s[++e];
			while (
				r &&
				r !==
					`
`
			);
			((n = e), (i = e + 1), (r = s[i]));
		}
	return n;
});
/** @line 126 */
(function ee(e, t, s) {
	let n = t,
		i = t + 1,
		r = e[i];
	for (; " " === r || "	" === r;)
		if (t < i + s) r = e[++t];
		else {
			do r = e[++t];
			while (r && "\n" !== r);
			((n = t), (r = e[(i = t + 1)]));
		}
	return n;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/stringify/stringify.js
 * @license ISC
 */
/** @line 6 */
(function createStringifyContext(doc, options) {
	const opt = Object.assign(
		{
			blockQuote: true,
			commentString: stringifyComment,
			defaultKeyType: null,
			defaultStringType: "PLAIN",
			directives: null,
			doubleQuotedAsJSON: false,
			doubleQuotedMinMultiLineLength: 40,
			falseStr: "false",
			flowCollectionPadding: true,
			indentSeq: true,
			lineWidth: 80,
			minContentWidth: 20,
			nullStr: "null",
			simpleKeys: false,
			singleQuote: null,
			trailingComma: false,
			trueStr: "true",
			verifyAliasOrder: true,
		},
		doc.schema.toStringOptions,
		options,
	);
	let inFlow;
	switch (opt.collectionStyle) {
		case "block":
			inFlow = false;
			break;
		case "flow":
			inFlow = true;
			break;
		default:
			inFlow = null;
	}
	return {
		anchors: /* @__PURE__ */ new Set(),
		doc,
		flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
		indent: "",
		indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
		inFlow,
		options: opt,
	};
});
/** @line 6 */
(function ut(s, e) {
	let t = Object.assign(
			{
				blockQuote: !0,
				commentString: As,
				defaultKeyType: null,
				defaultStringType: "PLAIN",
				directives: null,
				doubleQuotedAsJSON: !1,
				doubleQuotedMinMultiLineLength: 40,
				falseStr: "false",
				flowCollectionPadding: !0,
				indentSeq: !0,
				lineWidth: 80,
				minContentWidth: 20,
				nullStr: "null",
				simpleKeys: !1,
				singleQuote: null,
				trailingComma: !1,
				trueStr: "true",
				verifyAliasOrder: !0,
			},
			s.schema.toStringOptions,
			e,
		),
		n;
	switch (t.collectionStyle) {
		case "block":
			n = !1;
			break;
		case "flow":
			n = !0;
			break;
		default:
			n = null;
	}
	return {
		anchors: new Set(),
		doc: s,
		flowCollectionPadding: t.flowCollectionPadding ? " " : "",
		indent: "",
		indentStep: typeof t.indent == "number" ? " ".repeat(t.indent) : "  ",
		inFlow: n,
		options: t,
	};
});
/** @line 6 */
(function ea(e, t) {
	let s,
		n = Object.assign(
			{
				blockQuote: !0,
				commentString: W,
				defaultKeyType: null,
				defaultStringType: "PLAIN",
				directives: null,
				doubleQuotedAsJSON: !1,
				doubleQuotedMinMultiLineLength: 40,
				falseStr: "false",
				flowCollectionPadding: !0,
				indentSeq: !0,
				lineWidth: 80,
				minContentWidth: 20,
				nullStr: "null",
				simpleKeys: !1,
				singleQuote: null,
				trailingComma: !1,
				trueStr: "true",
				verifyAliasOrder: !0,
			},
			e.schema.toStringOptions,
			t,
		);
	switch (n.collectionStyle) {
		case "block":
			s = !1;
			break;
		case "flow":
			s = !0;
			break;
		default:
			s = null;
	}
	return {
		anchors: new Set(),
		doc: e,
		flowCollectionPadding: n.flowCollectionPadding ? " " : "",
		indent: "",
		indentStep: "number" == typeof n.indent ? " ".repeat(n.indent) : "  ",
		inFlow: s,
		options: n,
	};
});
/** @line 48 */
(function getTagObject(tags, item) {
	if (item.tag) {
		const match = tags.filter((t) => t.tag === item.tag);
		if (match.length > 0) return match.find((t) => t.format === item.format) ?? match[0];
	}
	let tagObj = void 0;
	let obj;
	if (isScalar(item)) {
		obj = item.value;
		let match = tags.filter((t) => t.identify?.(obj));
		if (match.length > 1) {
			const testMatch = match.filter((t) => t.test);
			if (testMatch.length > 0) match = testMatch;
		}
		tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
	} else {
		obj = item;
		tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
	}
	if (!tagObj) {
		const name = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
		throw new Error(`Tag not resolved for ${name} value`);
	}
	return tagObj;
});
/** @line 48 */
(function kn(s, e) {
	if (e.tag) {
		let i = s.filter((r) => r.tag === e.tag);
		if (i.length > 0) return i.find((r) => r.format === e.format) ?? i[0];
	}
	let t, n;
	if (A(e)) {
		n = e.value;
		let i = s.filter((r) => r.identify?.(n));
		if (i.length > 1) {
			let r = i.filter((o) => o.test);
			r.length > 0 && (i = r);
		}
		t = i.find((r) => r.format === e.format) ?? i.find((r) => !r.format);
	} else ((n = e), (t = s.find((i) => i.nodeClass && n instanceof i.nodeClass)));
	if (!t) {
		let i = n?.constructor?.name ?? (n === null ? "null" : typeof n);
		throw new Error(`Tag not resolved for ${i} value`);
	}
	return t;
});
/** @line 78 */
(function stringifyProps(node, tagObj, { anchors, doc }) {
	if (!doc.directives) return "";
	const props = [];
	const anchor = (isScalar(node) || isCollection(node)) && node.anchor;
	if (anchor && anchorIsValid(anchor)) {
		anchors.add(anchor);
		props.push(`&${anchor}`);
	}
	const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
	if (tag) props.push(doc.directives.tagString(tag));
	return props.join(" ");
});
/** @line 92 */
(function stringify(item, ctx, onComment, onChompKeep) {
	if (isPair(item)) return item.toString(ctx, onComment, onChompKeep);
	if (isAlias(item)) {
		if (ctx.doc.directives) return item.toString(ctx);
		if (ctx.resolvedAliases?.has(item)) {
			throw new TypeError(`Cannot stringify circular structure without alias nodes`);
		} else {
			if (ctx.resolvedAliases) ctx.resolvedAliases.add(item);
			else ctx.resolvedAliases = /* @__PURE__ */ new Set([item]);
			item = item.resolve(ctx.doc);
		}
	}
	let tagObj = void 0;
	const node = isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => (tagObj = o) });
	tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
	const props = stringifyProps(node, tagObj, ctx);
	if (props.length > 0) ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
	const str =
		typeof tagObj.stringify === "function"
			? tagObj.stringify(node, ctx, onComment, onChompKeep)
			: isScalar(node)
				? stringifyString(node, ctx, onComment, onChompKeep)
				: node.toString(ctx, onComment, onChompKeep);
	if (!props) return str;
	return isScalar(node) || str[0] === "{" || str[0] === "["
		? `${props} ${str}`
		: `${props}
${ctx.indent}${str}`;
});
/** @line 92 */
(function ae(s, e, t, n) {
	if (T(s)) return s.toString(e, t, n);
	if (F(s)) {
		if (e.doc.directives) return s.toString(e);
		if (e.resolvedAliases?.has(s))
			throw new TypeError("Cannot stringify circular structure without alias nodes");
		(e.resolvedAliases ? e.resolvedAliases.add(s) : (e.resolvedAliases = new Set([s])),
			(s = s.resolve(e.doc)));
	}
	let i,
		r = I(s) ? s : e.doc.createNode(s, { onTagObj: (a) => (i = a) });
	i ?? (i = kn(e.doc.schema.tags, r));
	let o = Nn(r, i, e);
	o.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + o.length + 1);
	let l =
		typeof i.stringify == "function"
			? i.stringify(r, e, t, n)
			: A(r)
				? le(r, e, t, n)
				: r.toString(e, t, n);
	return o
		? A(r) || l[0] === "{" || l[0] === "["
			? `${o} ${l}`
			: `${o}
${e.indent}${l}`
		: l;
});
/** @line 92 */
(function ec(e, t, s, n) {
	let i;
	if (m(e)) return e.toString(t, s, n);
	if (h(e)) {
		if (t.doc.directives) return e.toString(t);
		if (t.resolvedAliases?.has(e))
			throw TypeError("Cannot stringify circular structure without alias nodes");
		(t.resolvedAliases ? t.resolvedAliases.add(e) : (t.resolvedAliases = new Set([e])),
			(e = e.resolve(t.doc)));
	}
	let r = k(e) ? e : t.doc.createNode(e, { onTagObj: (e) => (i = e) });
	i ??
		(i = (function (e, t) {
			let s, n;
			if (t.tag) {
				let s = e.filter((e) => e.tag === t.tag);
				if (s.length > 0) return s.find((e) => e.format === t.format) ?? s[0];
			}
			if (y(t)) {
				s = t.value;
				let i = e.filter((e) => e.identify?.(s));
				if (i.length > 1) {
					let e = i.filter((e) => e.test);
					e.length > 0 && (i = e);
				}
				n = i.find((e) => e.format === t.format) ?? i.find((e) => !e.format);
			} else ((s = t), (n = e.find((e) => e.nodeClass && s instanceof e.nodeClass)));
			if (!n) {
				let e = s?.constructor?.name ?? (null === s ? "null" : typeof s);
				throw Error(`Tag not resolved for ${e} value`);
			}
			return n;
		})(t.doc.schema.tags, r));
	let o = (function (e, t, { anchors: s, doc: n }) {
		if (!n.directives) return "";
		let i = [],
			r = (y(e) || b(e)) && e.anchor;
		r && M(r) && (s.add(r), i.push(`&${r}`));
		let o = e.tag ?? (t.default ? null : t.tag);
		return (o && i.push(n.directives.tagString(o)), i.join(" "));
	})(r, i, t);
	o.length > 0 && (t.indentAtStart = (t.indentAtStart ?? 0) + o.length + 1);
	let l =
		"function" == typeof i.stringify
			? i.stringify(r, t, s, n)
			: y(r)
				? el(r, t, s, n)
				: r.toString(t, s, n);
	return o
		? y(r) || "{" === l[0] || "[" === l[0]
			? `${o} ${l}`
			: `${o}
${t.indent}${l}`
		: l;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/stringify/stringifyCollection.js
 * @license ISC
 */
/** @line 5 */
(function eb(e, t, s) {
	return (
		(t.inFlow ?? e.flow)
			? function ({ items: e }, t, { flowChars: s, itemIndent: n }) {
					let {
							indent: i,
							indentStep: r,
							flowCollectionPadding: o,
							options: { commentString: l },
						} = t,
						a = Object.assign({}, t, { indent: (n += r), inFlow: !0, type: null }),
						c = !1,
						u = 0,
						f = [];
					for (let s = 0; s < e.length; ++s) {
						let i = e[s],
							r = null;
						if (k(i))
							(i.spaceBefore && f.push(""),
								ek(t, f, i.commentBefore, !1),
								i.comment && (r = i.comment));
						else if (m(i)) {
							let e = k(i.key) ? i.key : null;
							e &&
								(e.spaceBefore && f.push(""), ek(t, f, e.commentBefore, !1), e.comment && (c = !0));
							let s = k(i.value) ? i.value : null;
							s
								? (s.comment && (r = s.comment), s.commentBefore && (c = !0))
								: null == i.value && e?.comment && (r = e.comment);
						}
						r && (c = !0);
						let o = ec(i, a, () => (r = null));
						(c || (c = f.length > u || o.includes("\n")),
							s < e.length - 1
								? (o += ",")
								: t.options.trailingComma &&
									(t.options.lineWidth > 0 &&
										(c ||
											(c =
												f.reduce((e, t) => e + t.length + 2, 2) + (o.length + 2) >
												t.options.lineWidth)),
									c && (o += ",")),
							r && (o += Q(o, n, l(r))),
							f.push(o),
							(u = f.length));
					}
					let { start: h, end: d } = s;
					if (0 === f.length) return h + d;
					if (!c) {
						let e = f.reduce((e, t) => e + t.length + 2, 2);
						c = t.options.lineWidth > 0 && e > t.options.lineWidth;
					}
					if (!c) return `${h}${o}${f.join(" ")}${o}${d}`;
					{
						let e = h;
						for (let t of f)
							e += t
								? `
${r}${i}${t}`
								: "\n";
						return `${e}
${i}${d}`;
					}
				}
			: function (
					{ comment: e, items: t },
					s,
					{ blockItemPrefix: n, flowChars: i, itemIndent: r, onChompKeep: o, onComment: l },
				) {
					let a,
						{
							indent: c,
							options: { commentString: u },
						} = s,
						f = Object.assign({}, s, { indent: r, type: null }),
						h = !1,
						d = [];
					for (let e = 0; e < t.length; ++e) {
						let i = t[e],
							o = null;
						if (k(i))
							(!h && i.spaceBefore && d.push(""),
								ek(s, d, i.commentBefore, h),
								i.comment && (o = i.comment));
						else if (m(i)) {
							let e = k(i.key) ? i.key : null;
							e && (!h && e.spaceBefore && d.push(""), ek(s, d, e.commentBefore, h));
						}
						h = !1;
						let l = ec(
							i,
							f,
							() => (o = null),
							() => (h = !0),
						);
						(o && (l += Q(l, r, u(o))), h && o && (h = !1), d.push(n + l));
					}
					if (0 === d.length) a = i.start + i.end;
					else {
						a = d[0];
						for (let e = 1; e < d.length; ++e) {
							let t = d[e];
							a += t
								? `
${c}${t}`
								: "\n";
						}
					}
					return (e ? ((a += "\n" + G(u(e), c)), l && l()) : h && o && o(), a);
				}
	)(e, t, s);
});
/** @line 10 */
(function stringifyBlockCollection(
	{ comment, items },
	ctx,
	{ blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment },
) {
	const {
		indent,
		options: { commentString },
	} = ctx;
	const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
	let chompKeep = false;
	const lines = [];
	for (let i = 0; i < items.length; ++i) {
		const item = items[i];
		let comment2 = null;
		if (isNode(item)) {
			if (!chompKeep && item.spaceBefore) lines.push("");
			addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
			if (item.comment) comment2 = item.comment;
		} else if (isPair(item)) {
			const ik = isNode(item.key) ? item.key : null;
			if (ik) {
				if (!chompKeep && ik.spaceBefore) lines.push("");
				addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
			}
		}
		chompKeep = false;
		let str2 = stringify(
			item,
			itemCtx,
			() => (comment2 = null),
			() => (chompKeep = true),
		);
		if (comment2) str2 += lineComment(str2, itemIndent, commentString(comment2));
		if (chompKeep && comment2) chompKeep = false;
		lines.push(blockItemPrefix + str2);
	}
	let str;
	if (lines.length === 0) {
		str = flowChars.start + flowChars.end;
	} else {
		str = lines[0];
		for (let i = 1; i < lines.length; ++i) {
			const line = lines[i];
			str += line
				? `
${indent}${line}`
				: "\n";
		}
	}
	if (comment) {
		str += "\n" + indentComment(commentString(comment), indent);
		if (onComment) onComment();
	} else if (chompKeep && onChompKeep) onChompKeep();
	return str;
});
/** @line 10 */
(function An(
	{ comment: s, items: e },
	t,
	{ blockItemPrefix: n, flowChars: i, itemIndent: r, onChompKeep: o, onComment: l },
) {
	let {
			indent: a,
			options: { commentString: c },
		} = t,
		p = Object.assign({}, t, { indent: r, type: null }),
		f = !1,
		u = [];
	for (let g = 0; g < e.length; ++g) {
		let h = e[g],
			m = null;
		if (I(h))
			(!f && h.spaceBefore && u.push(""),
				dt(t, u, h.commentBefore, f),
				h.comment && (m = h.comment));
		else if (T(h)) {
			let S = I(h.key) ? h.key : null;
			S && (!f && S.spaceBefore && u.push(""), dt(t, u, S.commentBefore, f));
		}
		f = !1;
		let w = ae(
			h,
			p,
			() => (m = null),
			() => (f = !0),
		);
		(m && (w += se(w, r, c(m))), f && m && (f = !1), u.push(n + w));
	}
	let d;
	if (u.length === 0) d = i.start + i.end;
	else {
		d = u[0];
		for (let g = 1; g < u.length; ++g) {
			let h = u[g];
			d += h
				? `
${a}${h}`
				: `
`;
		}
	}
	return (
		s
			? ((d +=
					`
` + Y(c(s), a)),
				l && l())
			: f && o && o(),
		d
	);
});
/** @line 10 */
(function (
	{ comment: e, items: t },
	s,
	{ blockItemPrefix: n, flowChars: i, itemIndent: r, onChompKeep: o, onComment: l },
) {
	let a,
		{
			indent: c,
			options: { commentString: u },
		} = s,
		f = Object.assign({}, s, { indent: r, type: null }),
		h = !1,
		d = [];
	for (let e = 0; e < t.length; ++e) {
		let i = t[e],
			o = null;
		if (k(i))
			(!h && i.spaceBefore && d.push(""),
				ek(s, d, i.commentBefore, h),
				i.comment && (o = i.comment));
		else if (m(i)) {
			let e = k(i.key) ? i.key : null;
			e && (!h && e.spaceBefore && d.push(""), ek(s, d, e.commentBefore, h));
		}
		h = !1;
		let l = ec(
			i,
			f,
			() => (o = null),
			() => (h = !0),
		);
		(o && (l += Q(l, r, u(o))), h && o && (h = !1), d.push(n + l));
	}
	if (0 === d.length) a = i.start + i.end;
	else {
		a = d[0];
		for (let e = 1; e < d.length; ++e) {
			let t = d[e];
			a += t
				? `
${c}${t}`
				: "\n";
		}
	}
	return (e ? ((a += "\n" + G(u(e), c)), l && l()) : h && o && o(), a);
});
/** @line 61 */
(function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
	const {
		indent,
		indentStep,
		flowCollectionPadding: fcPadding,
		options: { commentString },
	} = ctx;
	itemIndent += indentStep;
	const itemCtx = Object.assign({}, ctx, {
		indent: itemIndent,
		inFlow: true,
		type: null,
	});
	let reqNewline = false;
	let linesAtValue = 0;
	const lines = [];
	for (let i = 0; i < items.length; ++i) {
		const item = items[i];
		let comment = null;
		if (isNode(item)) {
			if (item.spaceBefore) lines.push("");
			addCommentBefore(ctx, lines, item.commentBefore, false);
			if (item.comment) comment = item.comment;
		} else if (isPair(item)) {
			const ik = isNode(item.key) ? item.key : null;
			if (ik) {
				if (ik.spaceBefore) lines.push("");
				addCommentBefore(ctx, lines, ik.commentBefore, false);
				if (ik.comment) reqNewline = true;
			}
			const iv = isNode(item.value) ? item.value : null;
			if (iv) {
				if (iv.comment) comment = iv.comment;
				if (iv.commentBefore) reqNewline = true;
			} else if (item.value == null && ik?.comment) {
				comment = ik.comment;
			}
		}
		if (comment) reqNewline = true;
		let str = stringify(item, itemCtx, () => (comment = null));
		reqNewline || (reqNewline = lines.length > linesAtValue || str.includes("\n"));
		if (i < items.length - 1) {
			str += ",";
		} else if (ctx.options.trailingComma) {
			if (ctx.options.lineWidth > 0) {
				reqNewline ||
					(reqNewline =
						lines.reduce((sum, line) => sum + line.length + 2, 2) + (str.length + 2) >
						ctx.options.lineWidth);
			}
			if (reqNewline) {
				str += ",";
			}
		}
		if (comment) str += lineComment(str, itemIndent, commentString(comment));
		lines.push(str);
		linesAtValue = lines.length;
	}
	const { start, end } = flowChars;
	if (lines.length === 0) {
		return start + end;
	} else {
		if (!reqNewline) {
			const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
			reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
		}
		if (reqNewline) {
			let str = start;
			for (const line of lines)
				str += line
					? `
${indentStep}${indent}${line}`
					: "\n";
			return `${str}
${indent}${end}`;
		} else {
			return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
		}
	}
});
/** @line 61 */
(function En({ items: s }, e, { flowChars: t, itemIndent: n }) {
	let {
		indent: i,
		indentStep: r,
		flowCollectionPadding: o,
		options: { commentString: l },
	} = e;
	n += r;
	let a = Object.assign({}, e, { indent: n, inFlow: !0, type: null }),
		c = !1,
		p = 0,
		f = [];
	for (let g = 0; g < s.length; ++g) {
		let h = s[g],
			m = null;
		if (I(h))
			(h.spaceBefore && f.push(""), dt(e, f, h.commentBefore, !1), h.comment && (m = h.comment));
		else if (T(h)) {
			let S = I(h.key) ? h.key : null;
			S && (S.spaceBefore && f.push(""), dt(e, f, S.commentBefore, !1), S.comment && (c = !0));
			let k = I(h.value) ? h.value : null;
			k
				? (k.comment && (m = k.comment), k.commentBefore && (c = !0))
				: h.value == null && S?.comment && (m = S.comment);
		}
		m && (c = !0);
		let w = ae(h, a, () => (m = null));
		(c ||
			(c =
				f.length > p ||
				w.includes(`
`)),
			g < s.length - 1
				? (w += ",")
				: e.options.trailingComma &&
					(e.options.lineWidth > 0 &&
						(c ||
							(c = f.reduce((S, k) => S + k.length + 2, 2) + (w.length + 2) > e.options.lineWidth)),
					c && (w += ",")),
			m && (w += se(w, n, l(m))),
			f.push(w),
			(p = f.length));
	}
	let { start: u, end: d } = t;
	if (f.length === 0) return u + d;
	if (!c) {
		let g = f.reduce((h, m) => h + m.length + 2, 2);
		c = e.options.lineWidth > 0 && g > e.options.lineWidth;
	}
	if (c) {
		let g = u;
		for (let h of f)
			g += h
				? `
${r}${i}${h}`
				: `
`;
		return `${g}
${i}${d}`;
	} else return `${u}${o}${f.join(" ")}${o}${d}`;
});
/** @line 61 */
(function ({ items: e }, t, { flowChars: s, itemIndent: n }) {
	let {
			indent: i,
			indentStep: r,
			flowCollectionPadding: o,
			options: { commentString: l },
		} = t,
		a = Object.assign({}, t, { indent: (n += r), inFlow: !0, type: null }),
		c = !1,
		u = 0,
		f = [];
	for (let s = 0; s < e.length; ++s) {
		let i = e[s],
			r = null;
		if (k(i))
			(i.spaceBefore && f.push(""), ek(t, f, i.commentBefore, !1), i.comment && (r = i.comment));
		else if (m(i)) {
			let e = k(i.key) ? i.key : null;
			e && (e.spaceBefore && f.push(""), ek(t, f, e.commentBefore, !1), e.comment && (c = !0));
			let s = k(i.value) ? i.value : null;
			s
				? (s.comment && (r = s.comment), s.commentBefore && (c = !0))
				: null == i.value && e?.comment && (r = e.comment);
		}
		r && (c = !0);
		let o = ec(i, a, () => (r = null));
		(c || (c = f.length > u || o.includes("\n")),
			s < e.length - 1
				? (o += ",")
				: t.options.trailingComma &&
					(t.options.lineWidth > 0 &&
						(c ||
							(c = f.reduce((e, t) => e + t.length + 2, 2) + (o.length + 2) > t.options.lineWidth)),
					c && (o += ",")),
			r && (o += Q(o, n, l(r))),
			f.push(o),
			(u = f.length));
	}
	let { start: h, end: d } = s;
	if (0 === f.length) return h + d;
	if (!c) {
		let e = f.reduce((e, t) => e + t.length + 2, 2);
		c = t.options.lineWidth > 0 && e > t.options.lineWidth;
	}
	if (!c) return `${h}${o}${f.join(" ")}${o}${d}`;
	{
		let e = h;
		for (let t of f)
			e += t
				? `
${r}${i}${t}`
				: "\n";
		return `${e}
${i}${d}`;
	}
});
/** @line 144 */
(function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
	if (comment && chompKeep) comment = comment.replace(/^\n+/, "");
	if (comment) {
		const ic = indentComment(commentString(comment), indent);
		lines.push(ic.trimStart());
	}
});
/** @line 144 */
(function dt({ indent: s, options: { commentString: e } }, t, n, i) {
	if ((n && i && (n = n.replace(/^\n+/, "")), n)) {
		let r = Y(e(n), s);
		t.push(r.trimStart());
	}
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/stringify/stringifyComment.js
 * @license ISC
 */
/** @line 14 */
(str, indent, comment) =>
	str.endsWith("\n")
		? indentComment(comment, indent)
		: comment.includes("\n")
			? "\n" + indentComment(comment, indent)
			: (str.endsWith(" ") ? "" : " ") + comment;
/** @line 14 */
(s, e, t) =>
	s.endsWith(`
`)
		? Y(t, e)
		: t.includes(`
`)
			? `
` + Y(t, e)
			: (s.endsWith(" ") ? "" : " ") + t;
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/stringify/stringifyDocument.js
 * @license ISC
 */
/** @line 5 */
(function stringifyDocument(doc, options) {
	const lines = [];
	let hasDirectives = options.directives === true;
	if (options.directives !== false && doc.directives) {
		const dir = doc.directives.toString(doc);
		if (dir) {
			lines.push(dir);
			hasDirectives = true;
		} else if (doc.directives.docStart) hasDirectives = true;
	}
	if (hasDirectives) lines.push("---");
	const ctx = createStringifyContext(doc, options);
	const { commentString } = ctx.options;
	if (doc.commentBefore) {
		if (lines.length !== 1) lines.unshift("");
		const cs = commentString(doc.commentBefore);
		lines.unshift(indentComment(cs, ""));
	}
	let chompKeep = false;
	let contentComment = null;
	if (doc.contents) {
		if (isNode(doc.contents)) {
			if (doc.contents.spaceBefore && hasDirectives) lines.push("");
			if (doc.contents.commentBefore) {
				const cs = commentString(doc.contents.commentBefore);
				lines.push(indentComment(cs, ""));
			}
			ctx.forceBlockIndent = !!doc.comment;
			contentComment = doc.contents.comment;
		}
		const onChompKeep = contentComment ? void 0 : () => (chompKeep = true);
		let body = stringify(doc.contents, ctx, () => (contentComment = null), onChompKeep);
		if (contentComment) body += lineComment(body, "", commentString(contentComment));
		if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
			lines[lines.length - 1] = `--- ${body}`;
		} else lines.push(body);
	} else {
		lines.push(stringify(doc.contents, ctx));
	}
	if (doc.directives?.docEnd) {
		if (doc.comment) {
			const cs = commentString(doc.comment);
			if (cs.includes("\n")) {
				lines.push("...");
				lines.push(indentComment(cs, ""));
			} else {
				lines.push(`... ${cs}`);
			}
		} else {
			lines.push("...");
		}
	} else {
		let dc = doc.comment;
		if (dc && chompKeep) dc = dc.replace(/^\n+/, "");
		if (dc) {
			if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "") lines.push("");
			lines.push(indentComment(commentString(dc), ""));
		}
	}
	return lines.join("\n") + "\n";
});
/** @line 5 */
(function Js(s, e) {
	let t = [],
		n = e.directives === !0;
	if (e.directives !== !1 && s.directives) {
		let a = s.directives.toString(s);
		a ? (t.push(a), (n = !0)) : s.directives.docStart && (n = !0);
	}
	n && t.push("---");
	let i = ut(s, e),
		{ commentString: r } = i.options;
	if (s.commentBefore) {
		t.length !== 1 && t.unshift("");
		let a = r(s.commentBefore);
		t.unshift(Y(a, ""));
	}
	let o = !1,
		l = null;
	if (s.contents) {
		if (I(s.contents)) {
			if ((s.contents.spaceBefore && n && t.push(""), s.contents.commentBefore)) {
				let p = r(s.contents.commentBefore);
				t.push(Y(p, ""));
			}
			((i.forceBlockIndent = !!s.comment), (l = s.contents.comment));
		}
		let a = l ? void 0 : () => (o = !0),
			c = ae(s.contents, i, () => (l = null), a);
		(l && (c += se(c, "", r(l))),
			(c[0] === "|" || c[0] === ">") && t[t.length - 1] === "---"
				? (t[t.length - 1] = `--- ${c}`)
				: t.push(c));
	} else t.push(ae(s.contents, i));
	if (s.directives?.docEnd)
		if (s.comment) {
			let a = r(s.comment);
			a.includes(`
`)
				? (t.push("..."), t.push(Y(a, "")))
				: t.push(`... ${a}`);
		} else t.push("...");
	else {
		let a = s.comment;
		(a && o && (a = a.replace(/^\n+/, "")),
			a && ((!o || l) && t[t.length - 1] !== "" && t.push(""), t.push(Y(r(a), ""))));
	}
	return (
		t.join(`
`) +
		`
`
	);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/stringify/stringifyNumber.js
 * @license ISC
 */
/** @line 1 */
(function stringifyNumber({ format, minFractionDigits, tag, value }) {
	if (typeof value === "bigint") return String(value);
	const num = typeof value === "number" ? value : Number(value);
	if (!isFinite(num)) return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
	let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
	if (
		!format &&
		minFractionDigits &&
		(!tag || tag === "tag:yaml.org,2002:float") &&
		/^-?\d/.test(n) &&
		!n.includes("e")
	) {
		let i = n.indexOf(".");
		if (i < 0) {
			i = n.length;
			n += ".";
		}
		let d = minFractionDigits - (n.length - i - 1);
		while (d-- > 0) n += "0";
	}
	return n;
});
/** @line 1 */
(function D({ format: s, minFractionDigits: e, tag: t, value: n }) {
	if (typeof n == "bigint") return String(n);
	let i = typeof n == "number" ? n : Number(n);
	if (!isFinite(i)) return isNaN(i) ? ".nan" : i < 0 ? "-.inf" : ".inf";
	let r = Object.is(n, -0) ? "-0" : JSON.stringify(n);
	if (!s && e && (!t || t === "tag:yaml.org,2002:float") && /^-?\d/.test(r) && !r.includes("e")) {
		let o = r.indexOf(".");
		o < 0 && ((o = r.length), (r += "."));
		let l = e - (r.length - o - 1);
		for (; l-- > 0;) r += "0";
	}
	return r;
});
/** @line 1 */
(function eI({ format: e, minFractionDigits: t, tag: s, value: n }) {
	if ("bigint" == typeof n) return String(n);
	let i = "number" == typeof n ? n : Number(n);
	if (!isFinite(i)) return isNaN(i) ? ".nan" : i < 0 ? "-.inf" : ".inf";
	let r = Object.is(n, -0) ? "-0" : JSON.stringify(n);
	if (!e && t && (!s || "tag:yaml.org,2002:float" === s) && /^-?\d/.test(r) && !r.includes("e")) {
		let e = r.indexOf(".");
		e < 0 && ((e = r.length), (r += "."));
		let s = t - (r.length - e - 1);
		for (; s-- > 0;) r += "0";
	}
	return r;
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/stringify/stringifyPair.js
 * @license ISC
 */
/** @line 6 */
(function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
	const {
		allNullValues,
		doc,
		indent,
		indentStep,
		options: { commentString, indentSeq, simpleKeys },
	} = ctx;
	let keyComment = (isNode(key) && key.comment) || null;
	if (simpleKeys) {
		if (keyComment) {
			throw new Error("With simple keys, key nodes cannot have comments");
		}
		if (isCollection(key) || (!isNode(key) && typeof key === "object")) {
			const msg = "With simple keys, collection cannot be used as a key value";
			throw new Error(msg);
		}
	}
	let explicitKey =
		!simpleKeys &&
		(!key ||
			(keyComment && value == null && !ctx.inFlow) ||
			isCollection(key) ||
			(isScalar(key)
				? key.type === Scalar.BLOCK_FOLDED || key.type === Scalar.BLOCK_LITERAL
				: typeof key === "object"));
	ctx = Object.assign({}, ctx, {
		allNullValues: false,
		implicitKey: !explicitKey && (simpleKeys || !allNullValues),
		indent: indent + indentStep,
	});
	let keyCommentDone = false;
	let chompKeep = false;
	let str = stringify(
		key,
		ctx,
		() => (keyCommentDone = true),
		() => (chompKeep = true),
	);
	if (!explicitKey && !ctx.inFlow && str.length > 1024) {
		if (simpleKeys)
			throw new Error(
				"With simple keys, single line scalar must not span more than 1024 characters",
			);
		explicitKey = true;
	}
	if (ctx.inFlow) {
		if (allNullValues || value == null) {
			if (keyCommentDone && onComment) onComment();
			return str === "" ? "?" : explicitKey ? `? ${str}` : str;
		}
	} else if ((allNullValues && !simpleKeys) || (value == null && explicitKey)) {
		str = `? ${str}`;
		if (keyComment && !keyCommentDone) {
			str += lineComment(str, ctx.indent, commentString(keyComment));
		} else if (chompKeep && onChompKeep) onChompKeep();
		return str;
	}
	if (keyCommentDone) keyComment = null;
	if (explicitKey) {
		if (keyComment) str += lineComment(str, ctx.indent, commentString(keyComment));
		str = `? ${str}
${indent}:`;
	} else {
		str = `${str}:`;
		if (keyComment) str += lineComment(str, ctx.indent, commentString(keyComment));
	}
	let vsb, vcb, valueComment;
	if (isNode(value)) {
		vsb = !!value.spaceBefore;
		vcb = value.commentBefore;
		valueComment = value.comment;
	} else {
		vsb = false;
		vcb = null;
		valueComment = null;
		if (value && typeof value === "object") value = doc.createNode(value);
	}
	ctx.implicitKey = false;
	if (!explicitKey && !keyComment && isScalar(value)) ctx.indentAtStart = str.length + 1;
	chompKeep = false;
	if (
		!indentSeq &&
		indentStep.length >= 2 &&
		!ctx.inFlow &&
		!explicitKey &&
		isSeq(value) &&
		!value.flow &&
		!value.tag &&
		!value.anchor
	) {
		ctx.indent = ctx.indent.substring(2);
	}
	let valueCommentDone = false;
	const valueStr = stringify(
		value,
		ctx,
		() => (valueCommentDone = true),
		() => (chompKeep = true),
	);
	let ws = " ";
	if (keyComment || vsb || vcb) {
		ws = vsb ? "\n" : "";
		if (vcb) {
			const cs = commentString(vcb);
			ws += `
${indentComment(cs, ctx.indent)}`;
		}
		if (valueStr === "" && !ctx.inFlow) {
			if (ws === "\n" && valueComment) ws = "\n\n";
		} else {
			ws += `
${ctx.indent}`;
		}
	} else if (!explicitKey && isCollection(value)) {
		const vs0 = valueStr[0];
		const nl0 = valueStr.indexOf("\n");
		const hasNewline = nl0 !== -1;
		const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
		if (hasNewline || !flow) {
			let hasPropsLine = false;
			if (hasNewline && (vs0 === "&" || vs0 === "!")) {
				let sp0 = valueStr.indexOf(" ");
				if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
					sp0 = valueStr.indexOf(" ", sp0 + 1);
				}
				if (sp0 === -1 || nl0 < sp0) hasPropsLine = true;
			}
			if (!hasPropsLine)
				ws = `
${ctx.indent}`;
		}
	} else if (valueStr === "" || valueStr[0] === "\n") {
		ws = "";
	}
	str += ws + valueStr;
	if (ctx.inFlow) {
		if (valueCommentDone && onComment) onComment();
	} else if (valueComment && !valueCommentDone) {
		str += lineComment(str, ctx.indent, commentString(valueComment));
	} else if (chompKeep && onChompKeep) {
		onChompKeep();
	}
	return str;
});
/** @line 6 */
(function Ts({ key: s, value: e }, t, n, i) {
	let {
			allNullValues: r,
			doc: o,
			indent: l,
			indentStep: a,
			options: { commentString: c, indentSeq: p, simpleKeys: f },
		} = t,
		u = (I(s) && s.comment) || null;
	if (f) {
		if (u) throw new Error("With simple keys, key nodes cannot have comments");
		if (L(s) || (!I(s) && typeof s == "object")) {
			let C = "With simple keys, collection cannot be used as a key value";
			throw new Error(C);
		}
	}
	let d =
		!f &&
		(!s ||
			(u && e == null && !t.inFlow) ||
			L(s) ||
			(A(s) ? s.type === y.BLOCK_FOLDED || s.type === y.BLOCK_LITERAL : typeof s == "object"));
	t = Object.assign({}, t, { allNullValues: !1, implicitKey: !d && (f || !r), indent: l + a });
	let g = !1,
		h = !1,
		m = ae(
			s,
			t,
			() => (g = !0),
			() => (h = !0),
		);
	if (!d && !t.inFlow && m.length > 1024) {
		if (f)
			throw new Error(
				"With simple keys, single line scalar must not span more than 1024 characters",
			);
		d = !0;
	}
	if (t.inFlow) {
		if (r || e == null) return (g && n && n(), m === "" ? "?" : d ? `? ${m}` : m);
	} else if ((r && !f) || (e == null && d))
		return ((m = `? ${m}`), u && !g ? (m += se(m, t.indent, c(u))) : h && i && i(), m);
	(g && (u = null),
		d
			? (u && (m += se(m, t.indent, c(u))),
				(m = `? ${m}
${l}:`))
			: ((m = `${m}:`), u && (m += se(m, t.indent, c(u)))));
	let w, S, k;
	(I(e)
		? ((w = !!e.spaceBefore), (S = e.commentBefore), (k = e.comment))
		: ((w = !1), (S = null), (k = null), e && typeof e == "object" && (e = o.createNode(e))),
		(t.implicitKey = !1),
		!d && !u && A(e) && (t.indentAtStart = m.length + 1),
		(h = !1),
		!p &&
			a.length >= 2 &&
			!t.inFlow &&
			!d &&
			V(e) &&
			!e.flow &&
			!e.tag &&
			!e.anchor &&
			(t.indent = t.indent.substring(2)));
	let N = !1,
		O = ae(
			e,
			t,
			() => (N = !0),
			() => (h = !0),
		),
		E = " ";
	if (u || w || S) {
		if (
			((E = w
				? `
`
				: ""),
			S)
		) {
			let C = c(S);
			E += `
${Y(C, t.indent)}`;
		}
		O === "" && !t.inFlow
			? E ===
					`
` &&
				k &&
				(E = `

`)
			: (E += `
${t.indent}`);
	} else if (!d && L(e)) {
		let C = O[0],
			b = O.indexOf(`
`),
			_ = b !== -1,
			ce = t.inFlow ?? e.flow ?? e.items.length === 0;
		if (_ || !ce) {
			let Ee = !1;
			if (_ && (C === "&" || C === "!")) {
				let P = O.indexOf(" ");
				(C === "&" && P !== -1 && P < b && O[P + 1] === "!" && (P = O.indexOf(" ", P + 1)),
					(P === -1 || b < P) && (Ee = !0));
			}
			Ee ||
				(E = `
${t.indent}`);
		}
	} else
		(O === "" ||
			O[0] ===
				`
`) &&
			(E = "");
	return (
		(m += E + O),
		t.inFlow ? N && n && n() : k && !N ? (m += se(m, t.indent, c(k))) : h && i && i(),
		m
	);
});
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/stringify/stringifyString.js
 * @license ISC
 */
/** @line 12 */
(function lineLengthOverLimit(str, lineWidth, indentLength) {
	if (!lineWidth || lineWidth < 0) return false;
	const limit = lineWidth - indentLength;
	const strLen = str.length;
	if (strLen <= limit) return false;
	for (let i = 0, start = 0; i < strLen; ++i) {
		if (str[i] === "\n") {
			if (i - start > limit) return true;
			start = i + 1;
			if (strLen - start <= limit) return false;
		}
	}
	return true;
});
/** @line 12 */
(function wn(s, e, t) {
	if (!e || e < 0) return !1;
	let n = e - t,
		i = s.length;
	if (i <= n) return !1;
	for (let r = 0, o = 0; r < i; ++r)
		if (
			s[r] ===
			`
`
		) {
			if (r - o > n) return !0;
			if (((o = r + 1), i - o <= n)) return !1;
		}
	return !0;
});
/** @line 30 */
(function doubleQuotedString(value, ctx) {
	const json = JSON.stringify(value);
	if (ctx.options.doubleQuotedAsJSON) return json;
	const { implicitKey } = ctx;
	const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
	const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
	let str = "";
	let start = 0;
	for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
		if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
			str += json.slice(start, i) + "\\ ";
			i += 1;
			start = i;
			ch = "\\";
		}
		if (ch === "\\")
			switch (json[i + 1]) {
				case "u":
					{
						str += json.slice(start, i);
						const code = json.substr(i + 2, 4);
						switch (code) {
							case "0000":
								str += "\\0";
								break;
							case "0007":
								str += "\\a";
								break;
							case "000b":
								str += "\\v";
								break;
							case "001b":
								str += "\\e";
								break;
							case "0085":
								str += "\\N";
								break;
							case "00a0":
								str += "\\_";
								break;
							case "2028":
								str += "\\L";
								break;
							case "2029":
								str += "\\P";
								break;
							default:
								if (code.substr(0, 2) === "00") str += "\\x" + code.substr(2);
								else str += json.substr(i, 6);
						}
						i += 5;
						start = i + 1;
					}
					break;
				case "n":
					if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
						i += 1;
					} else {
						str += json.slice(start, i) + "\n\n";
						while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
							str += "\n";
							i += 2;
						}
						str += indent;
						if (json[i + 2] === " ") str += "\\";
						i += 1;
						start = i + 1;
					}
					break;
				default:
					i += 1;
			}
	}
	str = start ? str + json.slice(start) : json;
	return implicitKey ? str : foldFlowLines(str, indent, FOLD_QUOTED, getFoldOptions(ctx, false));
});
/** @line 30 */
(function xe(s, e) {
	let t = JSON.stringify(s);
	if (e.options.doubleQuotedAsJSON) return t;
	let { implicitKey: n } = e,
		i = e.options.doubleQuotedMinMultiLineLength,
		r = e.indent || (ft(s) ? "  " : ""),
		o = "",
		l = 0;
	for (let a = 0, c = t[a]; c; c = t[++a])
		if (
			(c === " " &&
				t[a + 1] === "\\" &&
				t[a + 2] === "n" &&
				((o += t.slice(l, a) + "\\ "), (a += 1), (l = a), (c = "\\")),
			c === "\\")
		)
			switch (t[a + 1]) {
				case "u":
					{
						o += t.slice(l, a);
						let p = t.substr(a + 2, 4);
						switch (p) {
							case "0000":
								o += "\\0";
								break;
							case "0007":
								o += "\\a";
								break;
							case "000b":
								o += "\\v";
								break;
							case "001b":
								o += "\\e";
								break;
							case "0085":
								o += "\\N";
								break;
							case "00a0":
								o += "\\_";
								break;
							case "2028":
								o += "\\L";
								break;
							case "2029":
								o += "\\P";
								break;
							default:
								p.substr(0, 2) === "00" ? (o += "\\x" + p.substr(2)) : (o += t.substr(a, 6));
						}
						((a += 5), (l = a + 1));
					}
					break;
				case "n":
					if (n || t[a + 2] === '"' || t.length < i) a += 1;
					else {
						for (
							o +=
								t.slice(l, a) +
								`

`;
							t[a + 2] === "\\" && t[a + 3] === "n" && t[a + 4] !== '"';
						)
							((o += `
`),
								(a += 2));
						((o += r), t[a + 2] === " " && (o += "\\"), (a += 1), (l = a + 1));
					}
					break;
				default:
					a += 1;
			}
	return ((o = l ? o + t.slice(l) : t), n ? o : Fe(o, r, Re, ct(e, !1)));
});
/** @line 30 */
(function en(e, t) {
	let s = JSON.stringify(e);
	if (t.options.doubleQuotedAsJSON) return s;
	let { implicitKey: n } = t,
		i = t.options.doubleQuotedMinMultiLineLength,
		r = t.indent || (es(e) ? "  " : ""),
		o = "",
		l = 0;
	for (let e = 0, t = s[e]; t; t = s[++e])
		if (
			(" " === t &&
				"\\" === s[e + 1] &&
				"n" === s[e + 2] &&
				((o += s.slice(l, e) + "\\ "), (e += 1), (l = e), (t = "\\")),
			"\\" === t)
		)
			switch (s[e + 1]) {
				case "u":
					{
						o += s.slice(l, e);
						let t = s.substr(e + 2, 4);
						switch (t) {
							case "0000":
								o += "\\0";
								break;
							case "0007":
								o += "\\a";
								break;
							case "000b":
								o += "\\v";
								break;
							case "001b":
								o += "\\e";
								break;
							case "0085":
								o += "\\N";
								break;
							case "00a0":
								o += "\\_";
								break;
							case "2028":
								o += "\\L";
								break;
							case "2029":
								o += "\\P";
								break;
							default:
								"00" === t.substr(0, 2) ? (o += "\\x" + t.substr(2)) : (o += s.substr(e, 6));
						}
						((e += 5), (l = e + 1));
					}
					break;
				case "n":
					if (n || '"' === s[e + 2] || s.length < i) e += 1;
					else {
						for (
							o += s.slice(l, e) + "\n\n";
							"\\" === s[e + 2] && "n" === s[e + 3] && '"' !== s[e + 4];
						)
							((o += "\n"), (e += 2));
						((o += r), " " === s[e + 2] && (o += "\\"), (e += 1), (l = e + 1));
					}
					break;
				default:
					e += 1;
			}
	return ((o = l ? o + s.slice(l) : s), n ? o : Z(o, r, z, et(t, !1)));
});
/** @line 120 */
(function singleQuotedString(value, ctx) {
	if (
		ctx.options.singleQuote === false ||
		(ctx.implicitKey && value.includes("\n")) ||
		/[ \t]\n|\n[ \t]/.test(value)
	)
		return doubleQuotedString(value, ctx);
	const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
	const res =
		"'" +
		value.replace(/'/g, "''").replace(
			/\n+/g,
			`$&
${indent}`,
		) +
		"'";
	return ctx.implicitKey ? res : foldFlowLines(res, indent, FOLD_FLOW, getFoldOptions(ctx, false));
});
/** @line 120 */
(function Yt(s, e) {
	if (
		e.options.singleQuote === !1 ||
		(e.implicitKey &&
			s.includes(`
`)) ||
		/[ \t]\n|\n[ \t]/.test(s)
	)
		return xe(s, e);
	let t = e.indent || (ft(s) ? "  " : ""),
		n =
			"'" +
			s.replace(/'/g, "''").replace(
				/\n+/g,
				`$&
${t}`,
			) +
			"'";
	return e.implicitKey ? n : Fe(n, t, Jt, ct(e, !1));
});
/** @line 120 */
(function ei(e, t) {
	if (
		!1 === t.options.singleQuote ||
		(t.implicitKey && e.includes("\n")) ||
		/[ \t]\n|\n[ \t]/.test(e)
	)
		return en(e, t);
	let s = t.indent || (es(e) ? "  " : ""),
		n =
			"'" +
			e.replace(/'/g, "''").replace(
				/\n+/g,
				`$&
${s}`,
			) +
			"'";
	return t.implicitKey ? n : Z(n, s, H, et(t, !1));
});
/** @line 132 */
(function quotedString(value, ctx) {
	const { singleQuote } = ctx.options;
	let qs;
	if (singleQuote === false) qs = doubleQuotedString;
	else {
		const hasDouble = value.includes('"');
		const hasSingle = value.includes("'");
		if (hasDouble && !hasSingle) qs = singleQuotedString;
		else if (hasSingle && !hasDouble) qs = doubleQuotedString;
		else qs = singleQuote ? singleQuotedString : doubleQuotedString;
	}
	return qs(value, ctx);
});
/** @line 132 */
(function $e(s, e) {
	let { singleQuote: t } = e.options,
		n;
	if (t === !1) n = xe;
	else {
		let i = s.includes('"'),
			r = s.includes("'");
		i && !r ? (n = Yt) : r && !i ? (n = xe) : (n = t ? Yt : xe);
	}
	return n(s, e);
});
/** @line 132 */
(function er(e, t) {
	let s,
		{ singleQuote: n } = t.options;
	if (!1 === n) s = en;
	else {
		let t = e.includes('"'),
			i = e.includes("'");
		s = t && !i ? ei : i && !t ? en : n ? ei : en;
	}
	return s(e, t);
});
/** @line 158 */
(function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
	const { blockQuote, commentString, lineWidth } = ctx.options;
	if (!blockQuote || /\n[\t ]+$/.test(value)) {
		return quotedString(value, ctx);
	}
	const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
	const literal =
		blockQuote === "literal"
			? true
			: blockQuote === "folded" || type === Scalar.BLOCK_FOLDED
				? false
				: type === Scalar.BLOCK_LITERAL
					? true
					: !lineLengthOverLimit(value, lineWidth, indent.length);
	if (!value) return literal ? "|\n" : ">\n";
	let chomp;
	let endStart;
	for (endStart = value.length; endStart > 0; --endStart) {
		const ch = value[endStart - 1];
		if (ch !== "\n" && ch !== "	" && ch !== " ") break;
	}
	let end = value.substring(endStart);
	const endNlPos = end.indexOf("\n");
	if (endNlPos === -1) {
		chomp = "-";
	} else if (value === end || endNlPos !== end.length - 1) {
		chomp = "+";
		if (onChompKeep) onChompKeep();
	} else {
		chomp = "";
	}
	if (end) {
		value = value.slice(0, -end.length);
		if (end[end.length - 1] === "\n") end = end.slice(0, -1);
		end = end.replace(blockEndNewlines, `$&${indent}`);
	}
	let startWithSpace = false;
	let startEnd;
	let startNlPos = -1;
	for (startEnd = 0; startEnd < value.length; ++startEnd) {
		const ch = value[startEnd];
		if (ch === " ") startWithSpace = true;
		else if (ch === "\n") startNlPos = startEnd;
		else break;
	}
	let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
	if (start) {
		value = value.substring(start.length);
		start = start.replace(/\n+/g, `$&${indent}`);
	}
	const indentSize = indent ? "2" : "1";
	let header = (startWithSpace ? indentSize : "") + chomp;
	if (comment) {
		header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
		if (onComment) onComment();
	}
	if (!literal) {
		const foldedValue = value
			.replace(/\n+/g, "\n$&")
			.replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2")
			.replace(/\n+/g, `$&${indent}`);
		let literalFallback = false;
		const foldOptions = getFoldOptions(ctx, true);
		if (blockQuote !== "folded" && type !== Scalar.BLOCK_FOLDED) {
			foldOptions.onOverflow = () => {
				literalFallback = true;
			};
		}
		const body = foldFlowLines(`${start}${foldedValue}${end}`, indent, FOLD_BLOCK, foldOptions);
		if (!literalFallback)
			return `>${header}
${indent}${body}`;
	}
	value = value.replace(/\n+/g, `$&${indent}`);
	return `|${header}
${indent}${start}${value}${end}`;
});
/** @line 158 */
(function at({ comment: s, type: e, value: t }, n, i, r) {
	let { blockQuote: o, commentString: l, lineWidth: a } = n.options;
	if (!o || /\n[\t ]+$/.test(t)) return $e(t, n);
	let c = n.indent || (n.forceBlockIndent || ft(t) ? "  " : ""),
		p =
			o === "literal"
				? !0
				: o === "folded" || e === y.BLOCK_FOLDED
					? !1
					: e === y.BLOCK_LITERAL
						? !0
						: !wn(t, a, c.length);
	if (!t)
		return p
			? `|
`
			: `>
`;
	let f, u;
	for (u = t.length; u > 0; --u) {
		let O = t[u - 1];
		if (
			O !==
				`
` &&
			O !== "	" &&
			O !== " "
		)
			break;
	}
	let d = t.substring(u),
		g = d.indexOf(`
`);
	(g === -1 ? (f = "-") : t === d || g !== d.length - 1 ? ((f = "+"), r && r()) : (f = ""),
		d &&
			((t = t.slice(0, -d.length)),
			d[d.length - 1] ===
				`
` && (d = d.slice(0, -1)),
			(d = d.replace(Qt, `$&${c}`))));
	let h = !1,
		m,
		w = -1;
	for (m = 0; m < t.length; ++m) {
		let O = t[m];
		if (O === " ") h = !0;
		else if (
			O ===
			`
`
		)
			w = m;
		else break;
	}
	let S = t.substring(0, w < m ? w + 1 : m);
	S && ((t = t.substring(S.length)), (S = S.replace(/\n+/g, `$&${c}`)));
	let N = (h ? (c ? "2" : "1") : "") + f;
	if ((s && ((N += " " + l(s.replace(/ ?[\r\n]+/g, " "))), i && i()), !p)) {
		let O = t
				.replace(
					/\n+/g,
					`
$&`,
				)
				.replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2")
				.replace(/\n+/g, `$&${c}`),
			E = !1,
			C = ct(n, !0);
		o !== "folded" &&
			e !== y.BLOCK_FOLDED &&
			(C.onOverflow = () => {
				E = !0;
			});
		let b = Fe(`${S}${O}${d}`, c, lt, C);
		if (!E)
			return `>${N}
${c}${b}`;
	}
	return (
		(t = t.replace(/\n+/g, `$&${c}`)),
		`|${N}
${c}${S}${t}${d}`
	);
});
/** @line 158 */
(function eo({ comment: t, type: s, value: n }, i, r, o) {
	let l,
		a,
		c,
		{ blockQuote: u, commentString: f, lineWidth: h } = i.options;
	if (!u || /\n[\t ]+$/.test(n)) return er(n, i);
	let d = i.indent || (i.forceBlockIndent || es(n) ? "  " : ""),
		p =
			"literal" === u ||
			("folded" !== u &&
				s !== R.BLOCK_FOLDED &&
				(s === R.BLOCK_LITERAL ||
					!(function (e, t, s) {
						if (!t || t < 0) return !1;
						let n = t - s,
							i = e.length;
						if (i <= n) return !1;
						for (let t = 0, s = 0; t < i; ++t)
							if ("\n" === e[t]) {
								if (t - s > n) return !0;
								if (i - (s = t + 1) <= n) return !1;
							}
						return !0;
					})(n, h, d.length)));
	if (!n) return p ? "|\n" : ">\n";
	for (a = n.length; a > 0; --a) {
		let e = n[a - 1];
		if ("\n" !== e && "	" !== e && " " !== e) break;
	}
	let m = n.substring(a),
		y = m.indexOf("\n");
	(-1 === y ? (l = "-") : n === m || y !== m.length - 1 ? ((l = "+"), o && o()) : (l = ""),
		m &&
			((n = n.slice(0, -m.length)),
			"\n" === m[m.length - 1] && (m = m.slice(0, -1)),
			(m = m.replace(e, `$&${d}`))));
	let g = !1,
		b = -1;
	for (c = 0; c < n.length; ++c) {
		let e = n[c];
		if (" " === e) g = !0;
		else if ("\n" === e) b = c;
		else break;
	}
	let k = n.substring(0, b < c ? b + 1 : c);
	k && ((n = n.substring(k.length)), (k = k.replace(/\n+/g, `$&${d}`)));
	let w = d ? "2" : "1",
		v = (g ? w : "") + l;
	if ((t && ((v += " " + f(t.replace(/ ?[\r\n]+/g, " "))), r && r()), !p)) {
		let e = n
				.replace(/\n+/g, "\n$&")
				.replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2")
				.replace(/\n+/g, `$&${d}`),
			t = !1,
			r = et(i, !0);
		"folded" !== u &&
			s !== R.BLOCK_FOLDED &&
			(r.onOverflow = () => {
				t = !0;
			});
		let o = Z(`${k}${e}${m}`, d, X, r);
		if (!t)
			return `>${v}
${d}${o}`;
	}
	return (
		(n = n.replace(/\n+/g, `$&${d}`)),
		`|${v}
${d}${k}${n}${m}`
	);
});
/** @line 249 */
(function plainString(item, ctx, onComment, onChompKeep) {
	const { type, value } = item;
	const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
	if ((implicitKey && value.includes("\n")) || (inFlow && /[[\]{},]/.test(value))) {
		return quotedString(value, ctx);
	}
	if (
		/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)
	) {
		return implicitKey || inFlow || !value.includes("\n")
			? quotedString(value, ctx)
			: blockString(item, ctx, onComment, onChompKeep);
	}
	if (!implicitKey && !inFlow && type !== Scalar.PLAIN && value.includes("\n")) {
		return blockString(item, ctx, onComment, onChompKeep);
	}
	if (containsDocumentMarker(value)) {
		if (indent === "") {
			ctx.forceBlockIndent = true;
			return blockString(item, ctx, onComment, onChompKeep);
		} else if (implicitKey && indent === indentStep) {
			return quotedString(value, ctx);
		}
	}
	const str = value.replace(
		/\n+/g,
		`$&
${indent}`,
	);
	if (actualString) {
		const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
		const { compat, tags } = ctx.doc.schema;
		if (tags.some(test) || compat?.some(test)) return quotedString(value, ctx);
	}
	return implicitKey ? str : foldFlowLines(str, indent, FOLD_FLOW, getFoldOptions(ctx, false));
});
/** @line 249 */
(function Sn(s, e, t, n) {
	let { type: i, value: r } = s,
		{ actualString: o, implicitKey: l, indent: a, indentStep: c, inFlow: p } = e;
	if (
		(l &&
			r.includes(`
`)) ||
		(p && /[[\]{},]/.test(r))
	)
		return $e(r, e);
	if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(r))
		return l ||
			p ||
			!r.includes(`
`)
			? $e(r, e)
			: at(s, e, t, n);
	if (
		!l &&
		!p &&
		i !== y.PLAIN &&
		r.includes(`
`)
	)
		return at(s, e, t, n);
	if (ft(r)) {
		if (a === "") return ((e.forceBlockIndent = !0), at(s, e, t, n));
		if (l && a === c) return $e(r, e);
	}
	let f = r.replace(
		/\n+/g,
		`$&
${a}`,
	);
	if (o) {
		let u = (h) => h.default && h.tag !== "tag:yaml.org,2002:str" && h.test?.test(f),
			{ compat: d, tags: g } = e.doc.schema;
		if (g.some(u) || d?.some(u)) return $e(r, e);
	}
	return l ? f : Fe(f, a, Jt, ct(e, !1));
});
/** @line 297 */
(function stringifyString(item, ctx, onComment, onChompKeep) {
	const { implicitKey, inFlow } = ctx;
	const ss =
		typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
	let { type } = item;
	if (type !== Scalar.QUOTE_DOUBLE) {
		if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
			type = Scalar.QUOTE_DOUBLE;
	}
	const _stringify = (_type) => {
		switch (_type) {
			case Scalar.BLOCK_FOLDED:
			case Scalar.BLOCK_LITERAL:
				return implicitKey || inFlow
					? quotedString(ss.value, ctx)
					: blockString(ss, ctx, onComment, onChompKeep);
			case Scalar.QUOTE_DOUBLE:
				return doubleQuotedString(ss.value, ctx);
			case Scalar.QUOTE_SINGLE:
				return singleQuotedString(ss.value, ctx);
			case Scalar.PLAIN:
				return plainString(ss, ctx, onComment, onChompKeep);
			default:
				return null;
		}
	};
	let res = _stringify(type);
	if (res === null) {
		const { defaultKeyType, defaultStringType } = ctx.options;
		const t = (implicitKey && defaultKeyType) || defaultStringType;
		res = _stringify(t);
		if (res === null) throw new Error(`Unsupported default string type ${t}`);
	}
	return res;
});
/** @line 297 */
(function le(s, e, t, n) {
	let { implicitKey: i, inFlow: r } = e,
		o = typeof s.value == "string" ? s : Object.assign({}, s, { value: String(s.value) }),
		{ type: l } = s;
	l !== y.QUOTE_DOUBLE &&
		/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value) &&
		(l = y.QUOTE_DOUBLE);
	let a = (p) => {
			switch (p) {
				case y.BLOCK_FOLDED:
				case y.BLOCK_LITERAL:
					return i || r ? $e(o.value, e) : at(o, e, t, n);
				case y.QUOTE_DOUBLE:
					return xe(o.value, e);
				case y.QUOTE_SINGLE:
					return Yt(o.value, e);
				case y.PLAIN:
					return Sn(o, e, t, n);
				default:
					return null;
			}
		},
		c = a(l);
	if (c === null) {
		let { defaultKeyType: p, defaultStringType: f } = e.options,
			u = (i && p) || f;
		if (((c = a(u)), c === null)) throw new Error(`Unsupported default string type ${u}`);
	}
	return c;
});
/** @line 297 */
(function el(e, t, s, n) {
	let { implicitKey: i, inFlow: r } = t,
		o = "string" == typeof e.value ? e : Object.assign({}, e, { value: String(e.value) }),
		{ type: l } = e;
	l !== R.QUOTE_DOUBLE &&
		/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value) &&
		(l = R.QUOTE_DOUBLE);
	let a = (e) => {
			switch (e) {
				case R.BLOCK_FOLDED:
				case R.BLOCK_LITERAL:
					return i || r ? er(o.value, t) : eo(o, t, s, n);
				case R.QUOTE_DOUBLE:
					return en(o.value, t);
				case R.QUOTE_SINGLE:
					return ei(o.value, t);
				case R.PLAIN:
					return (function (e, t, s, n) {
						let { type: i, value: r } = e,
							{ actualString: o, implicitKey: l, indent: a, indentStep: c, inFlow: u } = t;
						if ((l && r.includes("\n")) || (u && /[[\]{},]/.test(r))) return er(r, t);
						if (
							/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(
								r,
							)
						)
							return l || u || !r.includes("\n") ? er(r, t) : eo(e, t, s, n);
						if (!l && !u && i !== R.PLAIN && r.includes("\n")) return eo(e, t, s, n);
						if (es(r)) {
							if ("" === a) return ((t.forceBlockIndent = !0), eo(e, t, s, n));
							else if (l && a === c) return er(r, t);
						}
						let f = r.replace(
							/\n+/g,
							`$&
${a}`,
						);
						if (o) {
							let e = (e) => e.default && "tag:yaml.org,2002:str" !== e.tag && e.test?.test(f),
								{ compat: s, tags: n } = t.doc.schema;
							if (n.some(e) || s?.some(e)) return er(r, t);
						}
						return l ? f : Z(f, a, H, et(t, !1));
					})(o, t, s, n);
				default:
					return null;
			}
		},
		c = a(l);
	if (null === c) {
		let { defaultKeyType: e, defaultStringType: s } = t.options,
			n = (i && e) || s;
		if (null === (c = a(n))) throw Error(`Unsupported default string type ${n}`);
	}
	return c;
});
/** @line 308 */
(_type) => {
	switch (_type) {
		case Scalar.BLOCK_FOLDED:
		case Scalar.BLOCK_LITERAL:
			return implicitKey || inFlow
				? quotedString(ss.value, ctx)
				: blockString(ss, ctx, onComment, onChompKeep);
		case Scalar.QUOTE_DOUBLE:
			return doubleQuotedString(ss.value, ctx);
		case Scalar.QUOTE_SINGLE:
			return singleQuotedString(ss.value, ctx);
		case Scalar.PLAIN:
			return plainString(ss, ctx, onComment, onChompKeep);
		default:
			return null;
	}
};
/** @line 308 */
(e) => {
	switch (e) {
		case R.BLOCK_FOLDED:
		case R.BLOCK_LITERAL:
			return i || r ? er(o.value, t) : eo(o, t, s, n);
		case R.QUOTE_DOUBLE:
			return en(o.value, t);
		case R.QUOTE_SINGLE:
			return ei(o.value, t);
		case R.PLAIN:
			return (function (e, t, s, n) {
				let { type: i, value: r } = e,
					{ actualString: o, implicitKey: l, indent: a, indentStep: c, inFlow: u } = t;
				if ((l && r.includes("\n")) || (u && /[[\]{},]/.test(r))) return er(r, t);
				if (
					/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(
						r,
					)
				)
					return l || u || !r.includes("\n") ? er(r, t) : eo(e, t, s, n);
				if (!l && !u && i !== R.PLAIN && r.includes("\n")) return eo(e, t, s, n);
				if (es(r)) {
					if ("" === a) return ((t.forceBlockIndent = !0), eo(e, t, s, n));
					else if (l && a === c) return er(r, t);
				}
				let f = r.replace(
					/\n+/g,
					`$&
${a}`,
				);
				if (o) {
					let e = (e) => e.default && "tag:yaml.org,2002:str" !== e.tag && e.test?.test(f),
						{ compat: s, tags: n } = t.doc.schema;
					if (n.some(e) || s?.some(e)) return er(r, t);
				}
				return l ? f : Z(f, a, H, et(t, !1));
			})(o, t, s, n);
		default:
			return null;
	}
};
/**
 * @package yaml
 * @version 2.9.1
 * @source https://unpkg.com/yaml@2.9.1/browser/dist/visit.js
 * @license ISC
 */
/** @line 36 */
(function visit(node, visitor) {
	const visitor_ = initVisitor(visitor);
	if (isDocument(node)) {
		const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
		if (cd === REMOVE) node.contents = null;
	} else visit_(null, node, visitor_, Object.freeze([]));
});
/** @line 36 */
(function J(s, e) {
	let t = Ss(e);
	x(s)
		? Te(null, s.contents, t, Object.freeze([s])) === ee && (s.contents = null)
		: Te(null, s, t, Object.freeze([]));
});
/** @line 55 */
(function visit_(key, node, visitor, path) {
	const ctrl = callVisitor(key, node, visitor, path);
	if (isNode(ctrl) || isPair(ctrl)) {
		replaceNode(key, path, ctrl);
		return visit_(key, ctrl, visitor, path);
	}
	if (typeof ctrl !== "symbol") {
		if (isCollection(node)) {
			path = Object.freeze(path.concat(node));
			for (let i = 0; i < node.items.length; ++i) {
				const ci = visit_(i, node.items[i], visitor, path);
				if (typeof ci === "number") i = ci - 1;
				else if (ci === BREAK) return BREAK;
				else if (ci === REMOVE) {
					node.items.splice(i, 1);
					i -= 1;
				}
			}
		} else if (isPair(node)) {
			path = Object.freeze(path.concat(node));
			const ck = visit_("key", node.key, visitor, path);
			if (ck === BREAK) return BREAK;
			else if (ck === REMOVE) node.key = null;
			const cv = visit_("value", node.value, visitor, path);
			if (cv === BREAK) return BREAK;
			else if (cv === REMOVE) node.value = null;
		}
	}
	return ctrl;
});
/** @line 55 */
(function Te(s, e, t, n) {
	let i = ks(s, e, t, n);
	if (I(i) || T(i)) return (Ns(s, n, i), Te(s, i, t, n));
	if (typeof i != "symbol") {
		if (L(e)) {
			n = Object.freeze(n.concat(e));
			for (let r = 0; r < e.items.length; ++r) {
				let o = Te(r, e.items[r], t, n);
				if (typeof o == "number") r = o - 1;
				else {
					if (o === j) return j;
					o === ee && (e.items.splice(r, 1), (r -= 1));
				}
			}
		} else if (T(e)) {
			n = Object.freeze(n.concat(e));
			let r = Te("key", e.key, t, n);
			if (r === j) return j;
			r === ee && (e.key = null);
			let o = Te("value", e.value, t, n);
			if (o === j) return j;
			o === ee && (e.value = null);
		}
	}
	return i;
});
/** @line 55 */
(function O(e, t, s, n) {
	let i = I(e, t, s, n);
	if (k(i) || m(i)) return (x(e, n, i), O(e, i, s, n));
	if ("symbol" != typeof i) {
		if (b(t)) {
			n = Object.freeze(n.concat(t));
			for (let e = 0; e < t.items.length; ++e) {
				let i = O(e, t.items[e], s, n);
				if ("number" == typeof i) e = i - 1;
				else {
					if (i === v) return v;
					i === E && (t.items.splice(e, 1), (e -= 1));
				}
			}
		} else if (m(t)) {
			n = Object.freeze(n.concat(t));
			let e = O("key", t.key, s, n);
			if (e === v) return v;
			e === E && (t.key = null);
			let i = O("value", t.value, s, n);
			if (i === v) return v;
			i === E && (t.value = null);
		}
	}
	return i;
});
/** @line 123 */
(async function visitAsync(node, visitor) {
	const visitor_ = initVisitor(visitor);
	if (isDocument(node)) {
		const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
		if (cd === REMOVE) node.contents = null;
	} else await visitAsync_(null, node, visitor_, Object.freeze([]));
});
/** @line 123 */
(async function Le(s, e) {
	let t = Ss(e);
	x(s)
		? (await Ie(null, s.contents, t, Object.freeze([s]))) === ee && (s.contents = null)
		: await Ie(null, s, t, Object.freeze([]));
});
/** @line 142 */
(async function visitAsync_(key, node, visitor, path) {
	const ctrl = await callVisitor(key, node, visitor, path);
	if (isNode(ctrl) || isPair(ctrl)) {
		replaceNode(key, path, ctrl);
		return visitAsync_(key, ctrl, visitor, path);
	}
	if (typeof ctrl !== "symbol") {
		if (isCollection(node)) {
			path = Object.freeze(path.concat(node));
			for (let i = 0; i < node.items.length; ++i) {
				const ci = await visitAsync_(i, node.items[i], visitor, path);
				if (typeof ci === "number") i = ci - 1;
				else if (ci === BREAK) return BREAK;
				else if (ci === REMOVE) {
					node.items.splice(i, 1);
					i -= 1;
				}
			}
		} else if (isPair(node)) {
			path = Object.freeze(path.concat(node));
			const ck = await visitAsync_("key", node.key, visitor, path);
			if (ck === BREAK) return BREAK;
			else if (ck === REMOVE) node.key = null;
			const cv = await visitAsync_("value", node.value, visitor, path);
			if (cv === BREAK) return BREAK;
			else if (cv === REMOVE) node.value = null;
		}
	}
	return ctrl;
});
/** @line 142 */
(async function Ie(s, e, t, n) {
	let i = await ks(s, e, t, n);
	if (I(i) || T(i)) return (Ns(s, n, i), Ie(s, i, t, n));
	if (typeof i != "symbol") {
		if (L(e)) {
			n = Object.freeze(n.concat(e));
			for (let r = 0; r < e.items.length; ++r) {
				let o = await Ie(r, e.items[r], t, n);
				if (typeof o == "number") r = o - 1;
				else {
					if (o === j) return j;
					o === ee && (e.items.splice(r, 1), (r -= 1));
				}
			}
		} else if (T(e)) {
			n = Object.freeze(n.concat(e));
			let r = await Ie("key", e.key, t, n);
			if (r === j) return j;
			r === ee && (e.key = null);
			let o = await Ie("value", e.value, t, n);
			if (o === j) return j;
			o === ee && (e.value = null);
		}
	}
	return i;
});
/** @line 142 */
(async function T(e, t, s, n) {
	let i = await I(e, t, s, n);
	if (k(i) || m(i)) return (x(e, n, i), T(e, i, s, n));
	if ("symbol" != typeof i) {
		if (b(t)) {
			n = Object.freeze(n.concat(t));
			for (let e = 0; e < t.items.length; ++e) {
				let i = await T(e, t.items[e], s, n);
				if ("number" == typeof i) e = i - 1;
				else {
					if (i === v) return v;
					i === E && (t.items.splice(e, 1), (e -= 1));
				}
			}
		} else if (m(t)) {
			n = Object.freeze(n.concat(t));
			let e = await T("key", t.key, s, n);
			if (e === v) return v;
			e === E && (t.key = null);
			let i = await T("value", t.value, s, n);
			if (i === v) return v;
			i === E && (t.value = null);
		}
	}
	return i;
});
/** @line 179 */
(function initVisitor(visitor) {
	if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
		return Object.assign(
			{
				Alias: visitor.Node,
				Map: visitor.Node,
				Scalar: visitor.Node,
				Seq: visitor.Node,
			},
			visitor.Value && {
				Map: visitor.Value,
				Scalar: visitor.Value,
				Seq: visitor.Value,
			},
			visitor.Collection && {
				Map: visitor.Collection,
				Seq: visitor.Collection,
			},
			visitor,
		);
	}
	return visitor;
});
/** @line 179 */
(function Ss(s) {
	return typeof s == "object" && (s.Collection || s.Node || s.Value)
		? Object.assign(
				{ Alias: s.Node, Map: s.Node, Scalar: s.Node, Seq: s.Node },
				s.Value && { Map: s.Value, Scalar: s.Value, Seq: s.Value },
				s.Collection && { Map: s.Collection, Seq: s.Collection },
				s,
			)
		: s;
});
/** @line 179 */
(function L(e) {
	return "object" == typeof e && (e.Collection || e.Node || e.Value)
		? Object.assign(
				{ Alias: e.Node, Map: e.Node, Scalar: e.Node, Seq: e.Node },
				e.Value && { Map: e.Value, Scalar: e.Value, Seq: e.Value },
				e.Collection && { Map: e.Collection, Seq: e.Collection },
				e,
			)
		: e;
});
/** @line 198 */
(function callVisitor(key, node, visitor, path) {
	if (typeof visitor === "function") return visitor(key, node, path);
	if (isMap(node)) return visitor.Map?.(key, node, path);
	if (isSeq(node)) return visitor.Seq?.(key, node, path);
	if (isPair(node)) return visitor.Pair?.(key, node, path);
	if (isScalar(node)) return visitor.Scalar?.(key, node, path);
	if (isAlias(node)) return visitor.Alias?.(key, node, path);
	return void 0;
});
/** @line 198 */
(function ks(s, e, t, n) {
	if (typeof t == "function") return t(s, e, n);
	if (U(e)) return t.Map?.(s, e, n);
	if (V(e)) return t.Seq?.(s, e, n);
	if (T(e)) return t.Pair?.(s, e, n);
	if (A(e)) return t.Scalar?.(s, e, n);
	if (F(e)) return t.Alias?.(s, e, n);
});
/** @line 198 */
(function I(e, t, s, n) {
	return "function" == typeof s
		? s(e, t, n)
		: p(t)
			? s.Map?.(e, t, n)
			: g(t)
				? s.Seq?.(e, t, n)
				: m(t)
					? s.Pair?.(e, t, n)
					: y(t)
						? s.Scalar?.(e, t, n)
						: h(t)
							? s.Alias?.(e, t, n)
							: void 0;
});
/** @line 213 */
(function replaceNode(key, path, node) {
	const parent = path[path.length - 1];
	if (isCollection(parent)) {
		parent.items[key] = node;
	} else if (isPair(parent)) {
		if (key === "key") parent.key = node;
		else parent.value = node;
	} else if (isDocument(parent)) {
		parent.contents = node;
	} else {
		const pt = isAlias(parent) ? "alias" : "scalar";
		throw new Error(`Cannot replace node with ${pt} parent`);
	}
});
/** @line 213 */
(function Ns(s, e, t) {
	let n = e[e.length - 1];
	if (L(n)) n.items[s] = t;
	else if (T(n)) s === "key" ? (n.key = t) : (n.value = t);
	else if (x(n)) n.contents = t;
	else {
		let i = F(n) ? "alias" : "scalar";
		throw new Error(`Cannot replace node with ${i} parent`);
	}
});
/** @line 213 */
(function x(e, t, s) {
	let n = t[t.length - 1];
	if (b(n)) n.items[e] = s;
	else if (m(n)) "key" === e ? (n.key = s) : (n.value = s);
	else if (d(n)) n.contents = s;
	else {
		let e = h(n) ? "alias" : "scalar";
		throw Error(`Cannot replace node with ${e} parent`);
	}
});
