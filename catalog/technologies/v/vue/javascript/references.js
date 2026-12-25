// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package @vue/runtime-core
 * @version 3.5.48
 * @source https://unpkg.com/@vue/runtime-core@3.5.48/dist/runtime-core.esm-bundler.js
 * @license MIT
 */
/** @line 19 */
(function warn$1(msg, ...args) {
	if (isWarning) return;
	isWarning = true;
	pauseTracking();
	const instance = stack.length ? stack[stack.length - 1].component : null;
	const appWarnHandler = instance && instance.appContext.config.warnHandler;
	const trace = getComponentTrace();
	if (appWarnHandler) {
		callWithErrorHandling(appWarnHandler, instance, 11, [
			// eslint-disable-next-line no-restricted-syntax
			msg +
				args
					.map((a) => {
						var _a, _b;
						return (_b = (_a = a.toString) == null ? void 0 : _a.call(a)) != null
							? _b
							: JSON.stringify(a);
					})
					.join(""),
			instance && instance.proxy,
			trace.map(({ vnode }) => `at <${formatComponentName(instance, vnode.type)}>`).join("\n"),
			trace,
		]);
	} else {
		const warnArgs = [`[Vue warn]: ${msg}`, ...args];
		if (
			trace.length && // avoid spamming console during tests
			true
		) {
			warnArgs.push(
				`
`,
				...formatTrace(trace),
			);
		}
		console.warn(...warnArgs);
	}
	resetTracking();
	isWarning = false;
});
/** @line 19 */
(function ot(e, ...t) {
	if (Yr) return;
	((Yr = !0), je());
	let n = en.length ? en[en.length - 1].component : null,
		s = n && n.appContext.config.warnHandler,
		r = Ga();
	if (s)
		cn(s, n, 11, [
			e +
				t
					.map((o) => {
						var i, c;
						return (c = (i = o.toString) == null ? void 0 : i.call(o)) != null
							? c
							: JSON.stringify(o);
					})
					.join(""),
			n && n.proxy,
			r.map(({ vnode: o }) => `at <${dl(n, o.type)}>`).join(`
`),
			r,
		]);
	else {
		let o = [`[Vue warn]: ${e}`, ...t];
		(r.length &&
			o.push(
				`
`,
				...za(r),
			),
			console.warn(...o));
	}
	(Be(), (Yr = !1));
});
/** @line 19 */
(function ni(e, ...t) {
	if (nl) return;
	((nl = !0), eq());
	let n = nr.length ? nr[nr.length - 1].component : null,
		r = n && n.appContext.config.warnHandler,
		l = (function () {
			let e = nr[nr.length - 1];
			if (!e) return [];
			let t = [];
			for (; e;) {
				let n = t[0];
				n && n.vnode === e ? n.recurseCount++ : t.push({ vnode: e, recurseCount: 0 });
				let r = e.component && e.component.parent;
				e = r && r.vnode;
			}
			return t;
		})();
	if (r)
		na(r, n, 11, [
			e +
				t
					.map((e) => {
						var t, n;
						return null != (n = null == (t = e.toString) ? void 0 : t.call(e))
							? n
							: JSON.stringify(e);
					})
					.join(""),
			n && n.proxy,
			l.map(({ vnode: e }) => `at <${ov(n, e.type)}>`).join("\n"),
			l,
		]);
	else {
		let n,
			r = [`[Vue warn]: ${e}`, ...t];
		(l.length &&
			r.push(
				`
`,
				...((n = []),
				l.forEach((e, t) => {
					n.push(
						...(0 === t
							? []
							: [
									`
`,
								]),
						...(function ({ vnode: e, recurseCount: t }) {
							var n;
							let r,
								l,
								i = t > 0 ? `... (${t} recursive calls)` : "",
								o = !!e.component && null == e.component.parent,
								s = ` at <${ov(e.component, e.type, o)}`,
								a = ">" + i;
							return e.props
								? [
										s,
										...((n = e.props),
										(r = []),
										(l = Object.keys(n)).slice(0, 3).forEach((e) => {
											r.push(
												...(function e(t, n, r) {
													return V(n)
														? ((n = JSON.stringify(n)), r ? n : [`${t}=${n}`])
														: "number" == typeof n || "boolean" == typeof n || null == n
															? r
																? n
																: [`${t}=${n}`]
															: tH(n)
																? ((n = e(t, tU(n.value), !0)), r ? n : [`${t}=Ref<`, n, ">"])
																: I(n)
																	? [`${t}=fn${n.name ? `<${n.name}>` : ""}`]
																	: ((n = tU(n)), r ? n : [`${t}=`, n]);
												})(e, n[e]),
											);
										}),
										l.length > 3 && r.push(" ..."),
										r),
										a,
									]
								: [s + a];
						})(e),
					);
				}),
				n),
			),
			console.warn(...r));
	}
	(eG(), (nl = !1));
});
/** @line 33 */
(a) => {
	var _a, _b;
	return (_b = (_a = a.toString) == null ? void 0 : _a.call(a)) != null ? _b : JSON.stringify(a);
};
/** @line 33 */
(e) => {
	var t, n;
	return null != (n = null == (t = e.toString) ? void 0 : t.call(e)) ? n : JSON.stringify(e);
};
/** @line 56 */
(function getComponentTrace() {
	let currentVNode = stack[stack.length - 1];
	if (!currentVNode) {
		return [];
	}
	const normalizedStack = [];
	while (currentVNode) {
		const last = normalizedStack[0];
		if (last && last.vnode === currentVNode) {
			last.recurseCount++;
		} else {
			normalizedStack.push({
				vnode: currentVNode,
				recurseCount: 0,
			});
		}
		const parentInstance = currentVNode.component && currentVNode.component.parent;
		currentVNode = parentInstance && parentInstance.vnode;
	}
	return normalizedStack;
});
/** @line 77 */
(function formatTrace(trace) {
	const logs = [];
	trace.forEach((entry, i) => {
		logs.push(
			...(i === 0
				? []
				: [
						`
`,
					]),
			...formatTraceEntry(entry),
		);
	});
	return logs;
});
/** @line 77 */
(function za(e) {
	let t = [];
	return (
		e.forEach((n, s) => {
			t.push(
				...(s === 0
					? []
					: [
							`
`,
						]),
				...qa(n),
			);
		}),
		t
	);
});
/** @line 79 */
(e, t) => {
	n.push(
		...(0 === t
			? []
			: [
					`
`,
				]),
		...(function ({ vnode: e, recurseCount: t }) {
			var n;
			let r,
				l,
				i = t > 0 ? `... (${t} recursive calls)` : "",
				o = !!e.component && null == e.component.parent,
				s = ` at <${ov(e.component, e.type, o)}`,
				a = ">" + i;
			return e.props
				? [
						s,
						...((n = e.props),
						(r = []),
						(l = Object.keys(n)).slice(0, 3).forEach((e) => {
							r.push(
								...(function e(t, n, r) {
									return V(n)
										? ((n = JSON.stringify(n)), r ? n : [`${t}=${n}`])
										: "number" == typeof n || "boolean" == typeof n || null == n
											? r
												? n
												: [`${t}=${n}`]
											: tH(n)
												? ((n = e(t, tU(n.value), !0)), r ? n : [`${t}=Ref<`, n, ">"])
												: I(n)
													? [`${t}=fn${n.name ? `<${n.name}>` : ""}`]
													: ((n = tU(n)), r ? n : [`${t}=`, n]);
								})(e, n[e]),
							);
						}),
						l.length > 3 && r.push(" ..."),
						r),
						a,
					]
				: [s + a];
		})(e),
	);
};
/** @line 85 */
(function formatTraceEntry({ vnode, recurseCount }) {
	const postfix = recurseCount > 0 ? `... (${recurseCount} recursive calls)` : ``;
	const isRoot = vnode.component ? vnode.component.parent == null : false;
	const open = ` at <${formatComponentName(vnode.component, vnode.type, isRoot)}`;
	const close = `>` + postfix;
	return vnode.props ? [open, ...formatProps(vnode.props), close] : [open + close];
});
/** @line 85 */
(function qa({ vnode: e, recurseCount: t }) {
	let n = t > 0 ? `... (${t} recursive calls)` : "",
		s = e.component ? e.component.parent == null : !1,
		r = ` at <${dl(e.component, e.type, s)}`,
		o = ">" + n;
	return e.props ? [r, ...Ja(e.props), o] : [r + o];
});
/** @line 96 */
(function formatProps(props) {
	const res = [];
	const keys = Object.keys(props);
	keys.slice(0, 3).forEach((key) => {
		res.push(...formatProp(key, props[key]));
	});
	if (keys.length > 3) {
		res.push(` ...`);
	}
	return res;
});
/** @line 96 */
(function Ja(e) {
	let t = [],
		n = Object.keys(e);
	return (
		n.slice(0, 3).forEach((s) => {
			t.push(...ic(s, e[s]));
		}),
		n.length > 3 && t.push(" ..."),
		t
	);
});
/** @line 99 */
(e) => {
	r.push(
		...(function e(t, n, r) {
			return V(n)
				? ((n = JSON.stringify(n)), r ? n : [`${t}=${n}`])
				: "number" == typeof n || "boolean" == typeof n || null == n
					? r
						? n
						: [`${t}=${n}`]
					: tH(n)
						? ((n = e(t, tU(n.value), !0)), r ? n : [`${t}=Ref<`, n, ">"])
						: I(n)
							? [`${t}=fn${n.name ? `<${n.name}>` : ""}`]
							: ((n = tU(n)), r ? n : [`${t}=`, n]);
		})(e, n[e]),
	);
};
/** @line 107 */
(function formatProp(key, value, raw) {
	if (isString(value)) {
		value = JSON.stringify(value);
		return raw ? value : [`${key}=${value}`];
	} else if (typeof value === "number" || typeof value === "boolean" || value == null) {
		return raw ? value : [`${key}=${value}`];
	} else if (isRef2(value)) {
		value = formatProp(key, toRaw(value.value), true);
		return raw ? value : [`${key}=Ref<`, value, `>`];
	} else if (isFunction(value)) {
		return [`${key}=fn${value.name ? `<${value.name}>` : ``}`];
	} else {
		value = toRaw(value);
		return raw ? value : [`${key}=`, value];
	}
});
/** @line 107 */
(function ic(e, t, n) {
	return ne(t)
		? ((t = JSON.stringify(t)), n ? t : [`${e}=${t}`])
		: typeof t == "number" || typeof t == "boolean" || t == null
			? n
				? t
				: [`${e}=${t}`]
			: ue(t)
				? ((t = ic(e, q(t.value), !0)), n ? t : [`${e}=Ref<`, t, ">"])
				: K(t)
					? [`${e}=fn${t.name ? `<${t.name}>` : ""}`]
					: ((t = q(t)), n ? t : [`${e}=`, t]);
});
/** @line 123 */
(function assertNumber(val, type) {
	if (true) return;
	if (val === void 0) {
		return;
	} else if (typeof val !== "number") {
		warn$1(`${type} is not a valid number - got ${JSON.stringify(val)}.`);
	} else if (isNaN(val)) {
		warn$1(`${type} is NaN - the duration expression might be incorrect.`);
	}
});
/** @line 204 */
(function callWithAsyncErrorHandling(fn, instance, type, args) {
	if (isFunction(fn)) {
		const res = callWithErrorHandling(fn, instance, type, args);
		if (res && isPromise(res)) {
			res.catch((err) => {
				handleError(err, instance, type, void 0, true);
			});
		}
		return res;
	}
	if (isArray(fn)) {
		const values = [];
		for (let i = 0; i < fn.length; i++) {
			values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
		}
		return values;
	} else if (false) {
		warn$1(`Invalid value type passed to callWithAsyncErrorHandling(): ${typeof fn}`);
	}
});
/** @line 204 */
(function Fe(e, t, n, s) {
	if (K(e)) {
		let r = cn(e, t, n, s);
		return (
			r &&
				gs(r) &&
				r.catch((o) => {
					ln(o, t, n, void 0, !0);
				}),
			r
		);
	}
	if (H(e)) {
		let r = [];
		for (let o = 0; o < e.length; o++) r.push(Fe(e[o], t, n, s));
		return r;
	}
});
/** @line 226 */
(function handleError(err, instance, type, throwInDev = true, isAsyncError = false) {
	const contextVNode = instance ? instance.vnode : null;
	const { errorHandler, throwUnhandledErrorInProduction } =
		(instance && instance.appContext.config) || EMPTY_OBJ;
	if (instance) {
		let cur = instance.parent;
		const exposedInstance = instance.proxy;
		const errorInfo = false
			? ErrorTypeStrings$1[type]
			: `https://vuejs.org/error-reference/#runtime-${type}`;
		while (cur) {
			const errorCapturedHooks = cur.ec;
			if (
				errorCapturedHooks &&
				!cur.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
				// are deferred or discarded by Suspense.
				(!isAsyncError || cur.scope.active)
			) {
				for (let i = 0; i < errorCapturedHooks.length; i++) {
					if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) {
						return;
					}
				}
			}
			cur = cur.parent;
		}
		if (errorHandler) {
			pauseTracking();
			callWithErrorHandling(errorHandler, null, 10, [err, exposedInstance, errorInfo]);
			resetTracking();
			return;
		}
	}
	logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
});
/** @line 226 */
(function ln(e, t, n, s = !0, r = !1) {
	let o = t ? t.vnode : null,
		{ errorHandler: i, throwUnhandledErrorInProduction: c } = (t && t.appContext.config) || Z;
	if (t) {
		let l = t.parent,
			u = t.proxy,
			f = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; l;) {
			let a = l.ec;
			if (a && !l.isUnmounted && (!r || l.scope.active)) {
				for (let g = 0; g < a.length; g++) if (a[g](e, u, f) === !1) return;
			}
			l = l.parent;
		}
		if (i) {
			(je(), cn(i, null, 10, [e, u, f]), Be());
			return;
		}
	}
	eu(e, n, o, s, c);
});
/** @line 226 */
(function nc(e, t, n, r = !0, l = !1) {
	let i = t ? t.vnode : null,
		{ errorHandler: o, throwUnhandledErrorInProduction: s } = (t && t.appContext.config) || y;
	if (t) {
		let r = t.parent,
			i = t.proxy,
			s = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t && !r.isUnmounted && (!l || r.scope.active)) {
				for (let n = 0; n < t.length; n++) if (!1 === t[n](e, i, s)) return;
			}
			r = r.parent;
		}
		if (o) {
			(eq(), na(o, null, 10, [e, i, s]), eG());
			return;
		}
	}
	!(function (e, t = !0, n = !1) {
		if (n) throw e;
		console.error(e);
	})(e, r, s);
});
/** @line 259 */
(function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
	if (false) {
		const info = ErrorTypeStrings$1[type];
		if (contextVNode) {
			pushWarningContext(contextVNode);
		}
		warn$1(`Unhandled error${info ? ` during execution of ${info}` : ``}`);
		if (contextVNode) {
			popWarningContext();
		}
		if (throwInDev) {
			throw err;
		} else {
			console.error(err);
		}
	} else if (throwInProd) {
		throw err;
	} else {
		console.error(err);
	}
});
/** @line 293 */
(function findInsertionIndex(id) {
	let start = flushIndex + 1;
	let end = queue.length;
	while (start < end) {
		const middle = (start + end) >>> 1;
		const middleJob = queue[middle];
		const middleJobId = getId(middleJob);
		if (middleJobId < id || (middleJobId === id && middleJob.flags & 2)) {
			start = middle + 1;
		} else {
			end = middle;
		}
	}
	return start;
});
/** @line 293 */
(function tu(e) {
	let t = Qe + 1,
		n = Pe.length;
	for (; t < n;) {
		let s = (t + n) >>> 1,
			r = Pe[s],
			o = qn(r);
		o < e || (o === e && r.flags & 2) ? (t = s + 1) : (n = s);
	}
	return t;
});
/** @line 308 */
(function queueJob(job) {
	if (!(job.flags & 1)) {
		const jobId = getId(job);
		const lastJob = queue[queue.length - 1];
		if (
			!lastJob || // fast path when the job id is larger than the tail
			(!(job.flags & 2) && jobId >= getId(lastJob))
		) {
			queue.push(job);
		} else {
			queue.splice(findInsertionIndex(jobId), 0, job);
		}
		job.flags |= 1;
		queueFlush();
	}
});
/** @line 308 */
(function Qs(e) {
	if (!(e.flags & 1)) {
		let t = qn(e),
			n = Pe[Pe.length - 1];
		(!n || (!(e.flags & 2) && t >= qn(n)) ? Pe.push(e) : Pe.splice(tu(t), 0, e),
			(e.flags |= 1),
			lc());
	}
});
/** @line 308 */
(function ny(e) {
	if (!(1 & e.flags)) {
		let t = nO(e),
			n = nf[nf.length - 1];
		(!n || (!(2 & e.flags) && t >= nO(n))
			? nf.push(e)
			: nf.splice(
					(function (e) {
						let t = nd + 1,
							n = nf.length;
						for (; t < n;) {
							let r = (t + n) >>> 1,
								l = nf[r],
								i = nO(l);
							i < e || (i === e && 2 & l.flags) ? (t = r + 1) : (n = r);
						}
						return t;
					})(t),
					0,
					e,
				),
			(e.flags |= 1),
			nb());
	}
});
/** @line 322 */
(function nb() {
	ng ||
		(ng = nv.then(function e(t) {
			try {
				for (nd = 0; nd < nf.length; nd++) {
					let e = nf[nd];
					e &&
						!(8 & e.flags) &&
						(4 & e.flags && (e.flags &= -2),
						na(e, e.i, e.i ? 15 : 14),
						4 & e.flags || (e.flags &= -2));
				}
			} finally {
				for (; nd < nf.length; nd++) {
					let e = nf[nd];
					e && (e.flags &= -2);
				}
				((nd = -1), (nf.length = 0), nT(t), (ng = null), (nf.length || np.length) && e(t));
			}
		}));
});
/** @line 327 */
(function queuePostFlushCb(cb) {
	if (!isArray(cb)) {
		if (activePostFlushCbs && cb.id === -1) {
			activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
		} else if (!(cb.flags & 1)) {
			pendingPostFlushCbs.push(cb);
			cb.flags |= 1;
		}
	} else {
		for (let i = 0; i < cb.length; i++) {
			pendingPostFlushCbs.push(cb[i]);
		}
	}
	queueFlush();
});
/** @line 327 */
(function lt(e) {
	if (!H(e))
		It && e.id === -1 ? It.splice(yn + 1, 0, e) : e.flags & 1 || (ct.push(e), (e.flags |= 1));
	else for (let t = 0; t < e.length; t++) ct.push(e[t]);
	lc();
});
/** @line 327 */
(function nS(e) {
	if (A(e)) for (let t = 0; t < e.length; t++) np.push(e[t]);
	else nh && -1 === e.id ? nh.splice(n_ + 1, 0, e) : 1 & e.flags || (np.push(e), (e.flags |= 1));
	nb();
});
/** @line 342 */
(function flushPreFlushCbs(instance, minUid, seen, i = flushIndex + 1) {
	if (false) {
		seen = seen || /* @__PURE__ */ new Map();
	}
	for (; i < queue.length; i++) {
		const cb = queue[i];
		if (cb && cb.flags & 2) {
			if ((instance && cb.id !== instance.uid) || (minUid !== void 0 && !(cb.id >= minUid))) {
				continue;
			}
			if (false) {
				continue;
			}
			queue.splice(i, 1);
			i = instance ? i - 1 : flushIndex;
			if (cb.flags & 4) {
				cb.flags &= -2;
			}
			cb();
			if (!(cb.flags & 4)) {
				cb.flags &= -2;
			}
		}
	}
});
/** @line 342 */
(function ac(e, t, n, s = Qe + 1) {
	for (; s < Pe.length; s++) {
		let r = Pe[s];
		if (r && r.flags & 2) {
			if ((e && r.id !== e.uid) || (t !== void 0 && !(r.id >= t))) continue;
			(Pe.splice(s, 1),
				(s = e ? s - 1 : Qe),
				r.flags & 4 && (r.flags &= -2),
				r(),
				r.flags & 4 || (r.flags &= -2));
		}
	}
});
/** @line 342 */
(function nE(e, t, n, r = nd + 1) {
	for (; r < nf.length; r++) {
		let n = nf[r];
		if (n && 2 & n.flags) {
			if ((e && n.id !== e.uid) || (void 0 !== t && !(n.id >= t))) continue;
			(nf.splice(r, 1),
				(r = e ? r - 1 : nd),
				4 & n.flags && (n.flags &= -2),
				n(),
				4 & n.flags || (n.flags &= -2));
		}
	}
});
/** @line 367 */
(function flushPostFlushCbs(seen, skip, minUid = 0) {
	if (pendingPostFlushCbs.length) {
		let cbs = pendingPostFlushCbs;
		let kept = 0;
		if (skip) {
			cbs = [];
			for (let i = 0; i < pendingPostFlushCbs.length; i++) {
				const cb = pendingPostFlushCbs[i];
				if (cb.i !== void 0 ? !cb.i || cb.i.uid < minUid : skip.has(cb)) {
					pendingPostFlushCbs[kept++] = cb;
				} else {
					cbs.push(cb);
				}
			}
		}
		const deduped = [...new Set(cbs)].sort((a, b) => getId(a) - getId(b));
		pendingPostFlushCbs.length = kept;
		if (activePostFlushCbs) {
			for (let i = 0; i < deduped.length; i++) {
				activePostFlushCbs.push(deduped[i]);
			}
			return;
		}
		activePostFlushCbs = deduped;
		if (false) {
			seen = seen || /* @__PURE__ */ new Map();
		}
		for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
			const cb = activePostFlushCbs[postFlushIndex];
			if (false) {
				continue;
			}
			if (cb.flags & 4) {
				cb.flags &= -2;
			}
			if (!(cb.flags & 8)) cb();
			cb.flags &= -2;
		}
		activePostFlushCbs = null;
		postFlushIndex = 0;
	}
});
/** @line 367 */
(function uc(e, t, n = 0) {
	if (ct.length) {
		let s = ct,
			r = 0;
		if (t) {
			s = [];
			for (let i = 0; i < ct.length; i++) {
				let c = ct[i];
				(c.i !== void 0 ? !c.i || c.i.uid < n : t.has(c)) ? (ct[r++] = c) : s.push(c);
			}
		}
		let o = [...new Set(s)].sort((i, c) => qn(i) - qn(c));
		if (((ct.length = r), It)) {
			for (let i = 0; i < o.length; i++) It.push(o[i]);
			return;
		}
		for (It = o, yn = 0; yn < It.length; yn++) {
			let i = It[yn];
			(i.flags & 4 && (i.flags &= -2), i.flags & 8 || i(), (i.flags &= -2));
		}
		((It = null), (yn = 0));
	}
});
/** @line 367 */
(function nT(e, t, n = 0) {
	if (np.length) {
		let e = np,
			r = 0;
		if (t) {
			e = [];
			for (let l = 0; l < np.length; l++) {
				let i = np[l];
				(void 0 !== i.i ? !i.i || i.i.uid < n : t.has(i)) ? (np[r++] = i) : e.push(i);
			}
		}
		let l = [...new Set(e)].sort((e, t) => nO(e) - nO(t));
		if (((np.length = r), nh)) {
			for (let e = 0; e < l.length; e++) nh.push(l[e]);
			return;
		}
		for (nh = l, n_ = 0; n_ < nh.length; n_++) {
			let e = nh[n_];
			(4 & e.flags && (e.flags &= -2), 8 & e.flags || e(), (e.flags &= -2));
		}
		((nh = null), (n_ = 0));
	}
});
/** @line 410 */
(function flushOnAppMount(fn, minUid) {
	if (isFlushing) {
		fn();
		return;
	}
	const queued = minUid === void 0 ? void 0 : new Set(pendingPostFlushCbs);
	fn();
	isFlushing = true;
	try {
		flushPreFlushCbs(void 0, minUid);
		flushPostFlushCbs(void 0, queued, minUid);
	} finally {
		isFlushing = false;
	}
});
/** @line 410 */
(function fc(e, t) {
	if (Gr) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(ct);
	(e(), (Gr = !0));
	try {
		(ac(void 0, t), uc(void 0, n, t));
	} finally {
		Gr = !1;
	}
});
/** @line 410 */
(function nk(e, t) {
	if (nx) return void e();
	let n = void 0 === t ? void 0 : new Set(np);
	(e(), (nx = !0));
	try {
		(nE(void 0, t), nT(void 0, n, t));
	} finally {
		nx = !1;
	}
});
/** @line 426 */
(function flushJobs(seen) {
	if (false) {
		seen = seen || /* @__PURE__ */ new Map();
	}
	const check = false ? (job) => checkRecursiveUpdates(seen, job) : NOOP;
	try {
		for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
			const job = queue[flushIndex];
			if (job && !(job.flags & 8)) {
				if (false) {
					continue;
				}
				if (job.flags & 4) {
					job.flags &= ~1;
				}
				callWithErrorHandling(job, job.i, job.i ? 15 : 14);
				if (!(job.flags & 4)) {
					job.flags &= ~1;
				}
			}
		}
	} finally {
		for (; flushIndex < queue.length; flushIndex++) {
			const job = queue[flushIndex];
			if (job) {
				job.flags &= -2;
			}
		}
		flushIndex = -1;
		queue.length = 0;
		flushPostFlushCbs(seen);
		currentFlushPromise = null;
		if (queue.length || pendingPostFlushCbs.length) {
			flushJobs(seen);
		}
	}
});
/** @line 426 */
(function pc(e) {
	let t = Oe;
	try {
		for (Qe = 0; Qe < Pe.length; Qe++) {
			let n = Pe[Qe];
			n &&
				!(n.flags & 8) &&
				(n.flags & 4 && (n.flags &= -2), cn(n, n.i, n.i ? 15 : 14), n.flags & 4 || (n.flags &= -2));
		}
	} finally {
		for (; Qe < Pe.length; Qe++) {
			let n = Pe[Qe];
			n && (n.flags &= -2);
		}
		((Qe = -1), (Pe.length = 0), uc(e), (Hs = null), (Pe.length || ct.length) && pc(e));
	}
});
/** @line 426 */
(function e(t) {
	try {
		for (nd = 0; nd < nf.length; nd++) {
			let e = nf[nd];
			e &&
				!(8 & e.flags) &&
				(4 & e.flags && (e.flags &= -2), na(e, e.i, e.i ? 15 : 14), 4 & e.flags || (e.flags &= -2));
		}
	} finally {
		for (; nd < nf.length; nd++) {
			let e = nf[nd];
			e && (e.flags &= -2);
		}
		((nd = -1), (nf.length = 0), nT(t), (ng = null), (nf.length || np.length) && e(t));
	}
});
/** @line 636 */
(function emit$1(event, ...args) {
	if (devtools$1) {
		devtools$1.emit(event, ...args);
	} else if (!devtoolsNotInstalled) {
		buffer.push({ event, args });
	}
});
/** @line 643 */
(function setDevtoolsHook$1(hook, target) {
	var _a, _b;
	devtools$1 = hook;
	if (devtools$1) {
		devtools$1.enabled = true;
		buffer.forEach(({ event, args }) => devtools$1.emit(event, ...args));
		buffer = [];
	} else if (
		// handle late devtools injection - only do this if we are in an actual
		// browser environment to avoid the timer handle stalling test runner exit
		// (#4815)
		typeof window !== "undefined" && // some envs mock window but not fully
		window.HTMLElement && // also exclude jsdom
		// eslint-disable-next-line no-restricted-syntax
		!((_b = (_a = window.navigator) == null ? void 0 : _a.userAgent) == null
			? void 0
			: _b.includes("jsdom"))
	) {
		const replay = (target.__VUE_DEVTOOLS_HOOK_REPLAY__ =
			target.__VUE_DEVTOOLS_HOOK_REPLAY__ || []);
		replay.push((newHook) => {
			setDevtoolsHook$1(newHook, target);
		});
		setTimeout(() => {
			if (!devtools$1) {
				target.__VUE_DEVTOOLS_HOOK_REPLAY__ = null;
				devtoolsNotInstalled = true;
				buffer = [];
			}
		}, 3e3);
	} else {
		devtoolsNotInstalled = true;
		buffer = [];
	}
});
/** @line 643 */
(function fo(e, t) {
	var n, s;
	((tt = e),
		tt
			? ((tt.enabled = !0), Bn.forEach(({ event: r, args: o }) => tt.emit(r, ...o)), (Bn = []))
			: typeof window < "u" &&
				  window.HTMLElement &&
				  !(
						(s = (n = window.navigator) == null ? void 0 : n.userAgent) != null &&
						s.includes("jsdom")
				  )
				? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((o) => {
						fo(o, t);
					}),
					setTimeout(() => {
						tt || ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null), (Xr = !0), (Bn = []));
					}, 3e3))
				: ((Xr = !0), (Bn = [])));
});
/** @line 643 */
(function nR(e, t) {
	var n, r;
	(s = e)
		? ((s.enabled = !0), nC.forEach(({ event: e, args: t }) => s.emit(e, ...t)), (nC = []))
		: "u" > typeof window &&
			  window.HTMLElement &&
			  !(null == (r = null == (n = window.navigator) ? void 0 : n.userAgent)
					? void 0
					: r.includes("jsdom"))
			? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
					nR(e, t);
				}),
				setTimeout(() => {
					s || ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null), (nw = !0), (nC = []));
				}, 3e3))
			: ((nw = !0), (nC = []));
});
/** @line 741 */
(function withCtx(fn, ctx = currentRenderingInstance, isNonScopedSlot) {
	if (!ctx) return fn;
	if (fn._n) {
		return fn;
	}
	const renderFnWithContext = (...args) => {
		if (renderFnWithContext._d) {
			setBlockTracking(-1);
		}
		const prevInstance = setCurrentRenderingInstance(ctx);
		const prevStackSize = blockStack.length;
		let res;
		try {
			res = fn(...args);
		} finally {
			for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
			setCurrentRenderingInstance(prevInstance);
			if (renderFnWithContext._d) {
				setBlockTracking(1);
			}
		}
		if (__VUE_PROD_DEVTOOLS__) {
			devtoolsComponentUpdated(ctx);
		}
		return res;
	};
	renderFnWithContext._n = true;
	renderFnWithContext._c = true;
	renderFnWithContext._d = true;
	return renderFnWithContext;
});
/** @line 741 */
(function ho(e, t = Se, n) {
	if (!t || e._n) return e;
	let s = (...r) => {
		s._d && ns(-1);
		let o = Jn(t),
			i = vt.length,
			c;
		try {
			c = e(...r);
		} finally {
			for (let l = vt.length; l > i; l--) fr();
			(Jn(o), s._d && ns(1));
		}
		return (__VUE_PROD_DEVTOOLS__ && dc(t), c);
	};
	return ((s._n = !0), (s._c = !0), (s._d = !0), s);
});
/** @line 741 */
(function nj(e, t = nD, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		let l;
		r._d && iF(-1);
		let i = nL(t),
			o = iV.length;
		try {
			l = e(...n);
		} finally {
			for (let e = iV.length; e > o; e--) iL();
			(nL(i), r._d && iF(1));
		}
		return (__VUE_PROD_DEVTOOLS__ && nN(t), l);
	};
	return ((r._n = !0), (r._c = !0), (r._d = !0), r);
});
/** @line 746 */
(...args) => {
	if (renderFnWithContext._d) {
		setBlockTracking(-1);
	}
	const prevInstance = setCurrentRenderingInstance(ctx);
	const prevStackSize = blockStack.length;
	let res;
	try {
		res = fn(...args);
	} finally {
		for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
		setCurrentRenderingInstance(prevInstance);
		if (renderFnWithContext._d) {
			setBlockTracking(1);
		}
	}
	if (__VUE_PROD_DEVTOOLS__) {
		devtoolsComponentUpdated(ctx);
	}
	return res;
};
/** @line 746 */
(...r) => {
	s._d && ns(-1);
	let o = Jn(t),
		i = vt.length,
		c;
	try {
		c = e(...r);
	} finally {
		for (let l = vt.length; l > i; l--) fr();
		(Jn(o), s._d && ns(1));
	}
	return (__VUE_PROD_DEVTOOLS__ && dc(t), c);
};
/** @line 746 */
(...n) => {
	let l;
	r._d && iF(-1);
	let i = nL(t),
		o = iV.length;
	try {
		l = e(...n);
	} finally {
		for (let e = iV.length; e > o; e--) iL();
		(nL(i), r._d && iF(1));
	}
	return (__VUE_PROD_DEVTOOLS__ && nN(t), l);
};
/** @line 778 */
(function withDirectives(vnode, directives) {
	if (currentRenderingInstance === null) {
		return vnode;
	}
	const instance = getComponentPublicInstance(currentRenderingInstance);
	const bindings = vnode.dirs || (vnode.dirs = []);
	for (let i = 0; i < directives.length; i++) {
		const directive = directives[i];
		let dir = directive[0];
		const value = directive[1];
		const arg = directive[2];
		const modifiers = directive[3] === void 0 ? EMPTY_OBJ : directive[3];
		if (dir) {
			if (isFunction(dir)) {
				dir = {
					mounted: dir,
					updated: dir,
				};
			}
			if (dir.deep) {
				traverse(value);
			}
			bindings.push({
				dir,
				instance,
				value,
				oldValue: void 0,
				arg,
				modifiers,
			});
		}
	}
	return vnode;
});
/** @line 778 */
(function fu(e, t) {
	if (Se === null) return e;
	let n = as(Se),
		s = e.dirs || (e.dirs = []);
	for (let r = 0; r < t.length; r++) {
		let o = t[r],
			i = o[0],
			c = o[1],
			l = o[2],
			u = o[3] === void 0 ? Z : o[3];
		i &&
			(K(i) && (i = { mounted: i, updated: i }),
			i.deep && Xe(c),
			s.push({ dir: i, instance: n, value: c, oldValue: void 0, arg: l, modifiers: u }));
	}
	return e;
});
/** @line 778 */
(function nH(e, t) {
	if (null === nD) return e;
	let n = op(nD),
		r = e.dirs || (e.dirs = []);
	for (let e = 0; e < t.length; e++) {
		let l = t[e],
			i = l[0],
			o = l[1],
			s = l[2],
			a = void 0 === l[3] ? y : l[3];
		i &&
			(I(i) && (i = { mounted: i, updated: i }),
			i.deep && nn(o),
			r.push({ dir: i, instance: n, value: o, oldValue: void 0, arg: s, modifiers: a }));
	}
	return e;
});
/** @line 813 */
(function invokeDirectiveHook(vnode, prevVNode, instance, name) {
	let hookVNode = vnode;
	if (name === "beforeMount") {
		vnode._mount = vnode;
	} else if (name === "beforeUpdate") {
		const mount = prevVNode && prevVNode._mount;
		if (mount) {
			mount._latest = vnode;
			vnode._mount = mount;
		}
	} else if (name === "mounted") {
		const latest = vnode._latest;
		vnode._mount = vnode._latest = void 0;
		if (latest) {
			hookVNode = latest;
			latest._mount = void 0;
		}
	}
	const bindings = hookVNode.dirs;
	const oldBindings = prevVNode && prevVNode.dirs;
	for (let i = 0; i < bindings.length; i++) {
		let binding = bindings[i];
		if (oldBindings) {
			binding.oldValue = oldBindings[i].value;
		} else if (name === "mounted" && binding.oldValue !== void 0) {
			binding = extend({}, binding, { oldValue: void 0 });
		}
		let hook = binding.dir[name];
		if (hook) {
			pauseTracking();
			callWithAsyncErrorHandling(hook, instance, 8, [vnode.el, binding, hookVNode, prevVNode]);
			resetTracking();
		}
	}
});
/** @line 813 */
(function it(e, t, n, s) {
	let r = e;
	if (s === "beforeMount") e._mount = e;
	else if (s === "beforeUpdate") {
		let c = t && t._mount;
		c && ((c._latest = e), (e._mount = c));
	} else if (s === "mounted") {
		let c = e._latest;
		((e._mount = e._latest = void 0), c && ((r = c), (c._mount = void 0)));
	}
	let o = r.dirs,
		i = t && t.dirs;
	for (let c = 0; c < o.length; c++) {
		let l = o[c];
		i
			? (l.oldValue = i[c].value)
			: s === "mounted" && l.oldValue !== void 0 && (l = te({}, l, { oldValue: void 0 }));
		let u = l.dir[s];
		u && (je(), Fe(u, n, 8, [e.el, l, r, t]), Be());
	}
});
/** @line 813 */
(function nB(e, t, n, r) {
	let l = e;
	if ("beforeMount" === r) e._mount = e;
	else if ("beforeUpdate" === r) {
		let n = t && t._mount;
		n && ((n._latest = e), (e._mount = n));
	} else if ("mounted" === r) {
		let t = e._latest;
		((e._mount = e._latest = void 0), t && ((l = t), (t._mount = void 0)));
	}
	let i = l.dirs,
		o = t && t.dirs;
	for (let s = 0; s < i.length; s++) {
		let a = i[s];
		o
			? (a.oldValue = o[s].value)
			: "mounted" === r && void 0 !== a.oldValue && (a = k({}, a, { oldValue: void 0 }));
		let u = a.dir[r];
		u && (eq(), nu(u, n, 8, [e.el, a, l, t]), eG());
	}
});
/** @line 854 */
(function provide(key, value) {
	if (false) {
		if (!currentInstance || currentInstance.isMounted) {
			warn$1(`provide() can only be used inside setup().`);
		}
	}
	if (currentInstance) {
		let provides = currentInstance.provides;
		const parentProvides = currentInstance.parent && currentInstance.parent.provides;
		if (parentProvides === provides) {
			provides = currentInstance.provides = Object.create(parentProvides);
		}
		provides[key] = value;
	}
});
/** @line 854 */
(function hc(e, t) {
	if (Te) {
		let n = Te.provides,
			s = Te.parent && Te.parent.provides;
		(s === n && (n = Te.provides = Object.create(s)), (n[e] = t));
	}
});
/** @line 869 */
(function inject(key, defaultValue, treatDefaultAsFactory = false) {
	const instance = getCurrentInstance();
	if (instance || currentApp) {
		let provides = currentApp
			? currentApp._context.provides
			: instance
				? instance.parent == null || instance.ce
					? instance.vnode.appContext && instance.vnode.appContext.provides
					: instance.parent.provides
				: void 0;
		if (provides && key in provides) {
			return provides[key];
		} else if (arguments.length > 1) {
			return treatDefaultAsFactory && isFunction(defaultValue)
				? defaultValue.call(instance && instance.proxy)
				: defaultValue;
		} else if (false) {
			warn$1(`injection "${String(key)}" not found.`);
		}
	} else if (false) {
		warn$1(`inject() can only be used inside setup() or functional components.`);
	}
});
/** @line 869 */
(function Gn(e, t, n = !1) {
	let s = xe();
	if (s || nn) {
		let r = nn
			? nn._context.provides
			: s
				? s.parent == null || s.ce
					? s.vnode.appContext && s.vnode.appContext.provides
					: s.parent.provides
				: void 0;
		if (r && e in r) return r[e];
		if (arguments.length > 1) return n && K(t) ? t.call(s && s.proxy) : t;
	}
});
/** @line 869 */
(function nz(e, t, n = !1) {
	let r = oe();
	if (r || lK) {
		let l = lK
			? lK._context.provides
			: r
				? null == r.parent || r.ce
					? r.vnode.appContext && r.vnode.appContext.provides
					: r.parent.provides
				: void 0;
		if (l && e in l) return l[e];
		if (arguments.length > 1) return n && I(t) ? t.call(r && r.proxy) : t;
	}
});
/** @line 926 */
(function doWatch(source, cb, options = EMPTY_OBJ) {
	const { immediate, deep, flush, once } = options;
	if (false) {
		if (immediate !== void 0) {
			warn$1(
				`watch() "immediate" option is only respected when using the watch(source, callback, options?) signature.`,
			);
		}
		if (deep !== void 0) {
			warn$1(
				`watch() "deep" option is only respected when using the watch(source, callback, options?) signature.`,
			);
		}
		if (once !== void 0) {
			warn$1(
				`watch() "once" option is only respected when using the watch(source, callback, options?) signature.`,
			);
		}
	}
	const baseWatchOptions = extend({}, options);
	if (false) baseWatchOptions.onWarn = warn$1;
	const runsImmediately = (cb && immediate) || (!cb && flush !== "post");
	let ssrCleanup;
	if (isInSSRComponentSetup) {
		if (flush === "sync") {
			const ctx = useSSRContext();
			ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
		} else if (!runsImmediately) {
			const watchStopHandle = () => {};
			watchStopHandle.stop = NOOP;
			watchStopHandle.resume = NOOP;
			watchStopHandle.pause = NOOP;
			return watchStopHandle;
		}
	}
	let instance = currentInstance;
	let watcherJob;
	if (instance && getCurrentScope() !== instance.scope) {
		if (instance.scope.active) {
			const ownerScope = instance.scope.run(() => new EffectScope());
			ownerScope.run(() =>
				onScopeDispose(() =>
					// deferred: the watchers this unmount stops still report to the owner
					Promise.resolve().then(() => {
						instance = null;
						if (watcherJob) watcherJob.i = null;
					}),
				),
			);
			baseWatchOptions.onStop = () => ownerScope.stop();
		} else {
			instance = null;
		}
	}
	baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
	let isPre = false;
	if (flush === "post") {
		baseWatchOptions.scheduler = (job) => {
			job.i = instance;
			queuePostRenderEffect(job, instance && instance.suspense);
		};
	} else if (flush !== "sync") {
		isPre = true;
		baseWatchOptions.scheduler = (job, isFirstRun) => {
			if (isFirstRun) {
				job();
			} else {
				queueJob(job);
			}
		};
	}
	baseWatchOptions.augmentJob = (job) => {
		watcherJob = job;
		if (cb) {
			job.flags |= 4;
		}
		if (isPre) {
			job.flags |= 2;
			if (instance) {
				job.id = instance.uid;
				job.i = instance;
			}
		}
	};
	const watchHandle = watch(source, cb, baseWatchOptions);
	if (isInSSRComponentSetup) {
		if (ssrCleanup) {
			ssrCleanup.push(watchHandle);
		} else if (runsImmediately) {
			watchHandle();
		}
	}
	return watchHandle;
});
/** @line 926 */
(function os(e, t, n = Z) {
	let { immediate: s, deep: r, flush: o, once: i } = n,
		c = te({}, n),
		l = (t && s) || (!t && o !== "post"),
		u;
	if (on) {
		if (o === "sync") {
			let m = _c();
			u = m.__watcherHandles || (m.__watcherHandles = []);
		} else if (!l) {
			let m = () => {};
			return ((m.stop = Oe), (m.resume = Oe), (m.pause = Oe), m);
		}
	}
	let f = Te,
		a;
	if (f && Fn() !== f.scope)
		if (f.scope.active) {
			let m = f.scope.run(() => new kt());
			(m.run(() =>
				Gt(() =>
					Promise.resolve().then(() => {
						((f = null), a && (a.i = null));
					}),
				),
			),
				(c.onStop = () => m.stop()));
		} else f = null;
	c.call = (m, b, L) => Fe(m, f, b, L);
	let g = !1;
	(o === "post"
		? (c.scheduler = (m) => {
				((m.i = f), ge(m, f && f.suspense));
			})
		: o !== "sync" &&
			((g = !0),
			(c.scheduler = (m, b) => {
				b ? m() : Qs(m);
			})),
		(c.augmentJob = (m) => {
			((a = m), t && (m.flags |= 4), g && ((m.flags |= 2), f && ((m.id = f.uid), (m.i = f))));
		}));
	let y = Bi(e, t, c);
	return (on && (u ? u.push(y) : l && y()), y);
});
/** @line 1000 */
(job) => {
	watcherJob = job;
	if (cb) {
		job.flags |= 4;
	}
	if (isPre) {
		job.flags |= 2;
		if (instance) {
			job.id = instance.uid;
			job.i = instance;
		}
	}
};
/** @line 1000 */
(m) => {
	((a = m), t && (m.flags |= 4), g && ((m.flags |= 2), f && ((m.id = f.uid), (m.i = f))));
};
/** @line 1023 */
(function instanceWatch(source, value, options) {
	const publicThis = this.proxy;
	const getter = isString(source)
		? source.includes(".")
			? createPathGetter(publicThis, source)
			: () => publicThis[source]
		: source.bind(publicThis, publicThis);
	let cb;
	if (isFunction(value)) {
		cb = value;
	} else {
		cb = value.handler;
		options = value;
	}
	const reset = setCurrentInstance(this);
	const res = doWatch(getter, cb.bind(publicThis), options);
	reset();
	return res;
});
/** @line 1023 */
(function gu(e, t, n) {
	let s = this.proxy,
		r = ne(e) ? (e.includes(".") ? Ec(s, e) : () => s[e]) : e.bind(s, s),
		o;
	K(t) ? (o = t) : ((o = t.handler), (n = t));
	let i = Tn(this),
		c = os(r, o.bind(s), n);
	return (i(), c);
});
/** @line 1023 */
(function n0(e, t, n) {
	let r,
		l = this.proxy,
		i = V(e) ? (e.includes(".") ? n1(l, e) : () => l[e]) : e.bind(l, l);
	I(t) ? (r = t) : ((r = t.handler), (n = t));
	let o = ot(this),
		s = nQ(i, r.bind(l), n);
	return (o(), s);
});
/** @line 1038 */
(function createPathGetter(ctx, path) {
	const segments = path.split(".");
	return () => {
		let cur = ctx;
		for (let i = 0; i < segments.length && cur; i++) {
			cur = cur[segments[i]];
		}
		return cur;
	};
});
/** @line 1038 */
(function Ec(e, t) {
	let n = t.split(".");
	return () => {
		let s = e;
		for (let r = 0; r < n.length && s; r++) s = s[n[r]];
		return s;
	};
});
/** @line 1040 */
() => {
	let cur = ctx;
	for (let i = 0; i < segments.length && cur; i++) {
		cur = cur[segments[i]];
	}
	return cur;
};
/** @line 1040 */
() => {
	let s = e;
	for (let r = 0; r < n.length && s; r++) s = s[n[r]];
	return s;
};
/** @line 1056 */
(props, select) => {
	const targetSelector = props && props.to;
	if (isString(targetSelector)) {
		if (!select) {
			return null;
		} else {
			const target = select(targetSelector);
			if (false) {
				warn$1(
					`Failed to locate Teleport target with selector "${targetSelector}". Note the target element must exist before the component is mounted - i.e. the target cannot be rendered by the component itself, and ideally should be outside of the entire Vue component tree.`,
				);
			}
			return target;
		}
	} else {
		if (false) {
			warn$1(`Invalid Teleport target: ${targetSelector}`);
		}
		return targetSelector;
	}
};
/** @line 1083 */
({
	method(
		n1,
		n2,
		container,
		anchor,
		parentComponent,
		parentSuspense,
		namespace,
		slotScopeIds,
		optimized,
		internals,
	) {
		const {
			mc: mountChildren,
			pc: patchChildren,
			pbc: patchBlockChildren,
			o: { insert, querySelector, createText, createComment, parentNode },
		} = internals;
		const disabled = isTeleportDisabled(n2.props);
		let { dynamicChildren } = n2;
		if (false) {
			optimized = false;
			dynamicChildren = null;
		}
		const mount = (vnode, container2, anchor2) => {
			if (vnode.shapeFlag & 16) {
				mountChildren(
					vnode.children,
					container2,
					anchor2,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
			}
		};
		const mountToTarget = (vnode = n2) => {
			const disabled2 = isTeleportDisabled(vnode.props);
			const target = (vnode.target = resolveTarget(vnode.props, querySelector));
			const targetAnchor = prepareAnchor(target, vnode, createText, insert);
			if (target) {
				if (namespace !== "svg" && isTargetSVG(target)) {
					namespace = "svg";
				} else if (namespace !== "mathml" && isTargetMathML(target)) {
					namespace = "mathml";
				}
				if (parentComponent && parentComponent.isCE) {
					(
						parentComponent.ce._teleportTargets ||
						(parentComponent.ce._teleportTargets = /* @__PURE__ */ new Set())
					).add(target);
				}
				if (!disabled2) {
					mount(vnode, target, targetAnchor);
					updateCssVars(vnode, false);
				}
			} else if (false) {
				warn$1("Invalid Teleport target on mount:", target, `(${typeof target})`);
			}
		};
		const queuePendingMount = (vnode) => {
			const mountJob = () => {
				if (pendingMounts.get(vnode) !== mountJob) return;
				pendingMounts.delete(vnode);
				if (isTeleportDisabled(vnode.props)) {
					const mountContainer = parentNode(vnode.el) || container;
					mount(vnode, mountContainer, vnode.anchor);
					updateCssVars(vnode, true);
				}
				mountToTarget(vnode);
			};
			pendingMounts.set(vnode, mountJob);
			queuePostRenderEffect(mountJob, parentSuspense);
		};
		if (n1 == null) {
			const placeholder = (n2.el = false ? createComment("teleport start") : createText(""));
			const mainAnchor = (n2.anchor = false ? createComment("teleport end") : createText(""));
			insert(placeholder, container, anchor);
			insert(mainAnchor, container, anchor);
			if (isTeleportDeferred(n2.props) || (parentSuspense && parentSuspense.pendingBranch)) {
				queuePendingMount(n2);
				return;
			}
			if (disabled) {
				mount(n2, container, mainAnchor);
				updateCssVars(n2, true);
			}
			mountToTarget();
		} else {
			n2.el = n1.el;
			const mainAnchor = (n2.anchor = n1.anchor);
			const pendingMount = pendingMounts.get(n1);
			if (pendingMount) {
				pendingMount.flags |= 8;
				pendingMounts.delete(n1);
				queuePendingMount(n2);
				return;
			}
			n2.targetStart = n1.targetStart;
			const target = (n2.target = n1.target);
			const targetAnchor = (n2.targetAnchor = n1.targetAnchor);
			const wasDisabled = isTeleportDisabled(n1.props);
			const currentContainer = wasDisabled ? container : target;
			const currentAnchor = wasDisabled ? mainAnchor : targetAnchor;
			if (namespace === "svg" || isTargetSVG(target)) {
				namespace = "svg";
			} else if (namespace === "mathml" || isTargetMathML(target)) {
				namespace = "mathml";
			}
			if (dynamicChildren) {
				patchBlockChildren(
					n1.dynamicChildren,
					dynamicChildren,
					currentContainer,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
				);
				traverseStaticChildren(n1, n2, true);
			} else if (!optimized) {
				patchChildren(
					n1,
					n2,
					currentContainer,
					currentAnchor,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					false,
				);
			}
			if (disabled) {
				if (!wasDisabled) {
					moveTeleport(n2, container, mainAnchor, internals, 1);
				} else {
					if (n2.props && n1.props && n2.props.to !== n1.props.to) {
						n2.props.to = n1.props.to;
					}
				}
			} else {
				if ((n2.props && n2.props.to) !== (n1.props && n1.props.to)) {
					const nextTarget = resolveTarget(n2.props, querySelector);
					if (nextTarget) {
						n2.target = nextTarget;
						moveTeleport(n2, nextTarget, null, internals, 0);
					} else if (false) {
						warn$1("Invalid Teleport target on update:", target, `(${typeof target})`);
					}
				} else if (wasDisabled) {
					moveTeleport(n2, target, targetAnchor, internals, 1);
				}
			}
			updateCssVars(n2, disabled);
		}
	},
});
/** @line 1083 */
({
	method(e, t, n, s, r, o, i, c, l, u) {
		let {
				mc: f,
				pc: a,
				pbc: g,
				o: { insert: y, querySelector: m, createText: b, createComment: L, parentNode: U },
			} = u,
			O = Qt(t.props),
			{ dynamicChildren: h } = t,
			E = (N, w, V) => {
				N.shapeFlag & 16 && f(N.children, w, V, r, o, i, c, l);
			},
			_ = (N = t) => {
				let w = Qt(N.props),
					V = (N.target = Qr(N.props, m)),
					I = eo(V, N, b, y);
				V &&
					(i !== "svg" && Ki(V) ? (i = "svg") : i !== "mathml" && Wi(V) && (i = "mathml"),
					r && r.isCE && (r.ce._teleportTargets || (r.ce._teleportTargets = new Set())).add(V),
					w || (E(N, V, I), Kn(N, !1)));
			},
			A = (N) => {
				let w = () => {
					if (Mt.get(N) === w) {
						if ((Mt.delete(N), Qt(N.props))) {
							let V = U(N.el) || n;
							(E(N, V, N.anchor), Kn(N, !0));
						}
						_(N);
					}
				};
				(Mt.set(N, w), ge(w, o));
			};
		if (e == null) {
			let N = (t.el = b("")),
				w = (t.anchor = b(""));
			if ((y(N, n, s), y(w, n, s), _u(t.props) || (o && o.pendingBranch))) {
				A(t);
				return;
			}
			(O && (E(t, n, w), Kn(t, !0)), _());
		} else {
			t.el = e.el;
			let N = (t.anchor = e.anchor),
				w = Mt.get(e);
			if (w) {
				((w.flags |= 8), Mt.delete(e), A(t));
				return;
			}
			t.targetStart = e.targetStart;
			let V = (t.target = e.target),
				I = (t.targetAnchor = e.targetAnchor),
				P = Qt(e.props),
				C = P ? n : V,
				W = P ? N : I;
			if (
				(i === "svg" || Ki(V) ? (i = "svg") : (i === "mathml" || Wi(V)) && (i = "mathml"),
				h
					? (g(e.dynamicChildren, h, C, r, o, i, c), Do(e, t, !0))
					: l || a(e, t, C, W, r, o, i, c, !1),
				O)
			)
				P
					? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to)
					: Rs(t, n, N, u, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let Y = Qr(t.props, m);
				Y && ((t.target = Y), Rs(t, Y, null, u, 0));
			} else P && Rs(t, V, I, u, 1);
			Kn(t, O);
		}
	},
});
/** @line 1110 */
(vnode = n2) => {
	const disabled2 = isTeleportDisabled(vnode.props);
	const target = (vnode.target = resolveTarget(vnode.props, querySelector));
	const targetAnchor = prepareAnchor(target, vnode, createText, insert);
	if (target) {
		if (namespace !== "svg" && isTargetSVG(target)) {
			namespace = "svg";
		} else if (namespace !== "mathml" && isTargetMathML(target)) {
			namespace = "mathml";
		}
		if (parentComponent && parentComponent.isCE) {
			(
				parentComponent.ce._teleportTargets ||
				(parentComponent.ce._teleportTargets = /* @__PURE__ */ new Set())
			).add(target);
		}
		if (!disabled2) {
			mount(vnode, target, targetAnchor);
			updateCssVars(vnode, false);
		}
	} else if (false) {
		warn$1("Invalid Teleport target on mount:", target, `(${typeof target})`);
	}
};
/** @line 1110 */
(N = t) => {
	let w = Qt(N.props),
		V = (N.target = Qr(N.props, m)),
		I = eo(V, N, b, y);
	V &&
		(i !== "svg" && Ki(V) ? (i = "svg") : i !== "mathml" && Wi(V) && (i = "mathml"),
		r && r.isCE && (r.ce._teleportTargets || (r.ce._teleportTargets = new Set())).add(V),
		w || (E(N, V, I), Kn(N, !1)));
};
/** @line 1110 */
(e = t) => {
	let n = n8(e.props),
		r = (e.target = n5(e.props, h)),
		i = rt(r, e, _, p);
	r &&
		("svg" !== o && n3(r) ? (o = "svg") : "mathml" !== o && n4(r) && (o = "mathml"),
		l && l.isCE && (l.ce._teleportTargets || (l.ce._teleportTargets = new Set())).add(r),
		n || (b(e, r, i), re(e, !1)));
};
/** @line 1131 */
(vnode) => {
	const mountJob = () => {
		if (pendingMounts.get(vnode) !== mountJob) return;
		pendingMounts.delete(vnode);
		if (isTeleportDisabled(vnode.props)) {
			const mountContainer = parentNode(vnode.el) || container;
			mount(vnode, mountContainer, vnode.anchor);
			updateCssVars(vnode, true);
		}
		mountToTarget(vnode);
	};
	pendingMounts.set(vnode, mountJob);
	queuePostRenderEffect(mountJob, parentSuspense);
};
/** @line 1131 */
(N) => {
	let w = () => {
		if (Mt.get(N) === w) {
			if ((Mt.delete(N), Qt(N.props))) {
				let V = U(N.el) || n;
				(E(N, V, N.anchor), Kn(N, !0));
			}
			_(N);
		}
	};
	(Mt.set(N, w), ge(w, o));
};
/** @line 1132 */
() => {
	if (pendingMounts.get(vnode) !== mountJob) return;
	pendingMounts.delete(vnode);
	if (isTeleportDisabled(vnode.props)) {
		const mountContainer = parentNode(vnode.el) || container;
		mount(vnode, mountContainer, vnode.anchor);
		updateCssVars(vnode, true);
	}
	mountToTarget(vnode);
};
/** @line 1132 */
() => {
	if (Mt.get(N) === w) {
		if ((Mt.delete(N), Qt(N.props))) {
			let V = U(N.el) || n;
			(E(N, V, N.anchor), Kn(N, !0));
		}
		_(N);
	}
};
/** @line 1250 */
({
	method(
		vnode,
		parentComponent,
		parentSuspense,
		{ um: unmount, o: { remove: hostRemove } },
		doRemove,
	) {
		const { shapeFlag, children, anchor, targetStart, targetAnchor, target, props } = vnode;
		const disabled = isTeleportDisabled(props);
		const shouldRemove = doRemove || !disabled;
		const pendingMount = pendingMounts.get(vnode);
		if (pendingMount) {
			pendingMount.flags |= 8;
			pendingMounts.delete(vnode);
		}
		if (target) {
			hostRemove(targetStart);
			hostRemove(targetAnchor);
		}
		doRemove && hostRemove(anchor);
		if (!pendingMount && (disabled || target) && shapeFlag & 16) {
			for (let i = 0; i < children.length; i++) {
				const child = children[i];
				unmount(child, parentComponent, parentSuspense, shouldRemove, !!child.dynamicChildren);
			}
		}
	},
});
/** @line 1250 */
({
	method(e, t, n, { um: s, o: { remove: r } }, o) {
		let {
				shapeFlag: i,
				children: c,
				anchor: l,
				targetStart: u,
				targetAnchor: f,
				target: a,
				props: g,
			} = e,
			y = Qt(g),
			m = o || !y,
			b = Mt.get(e);
		if (
			(b && ((b.flags |= 8), Mt.delete(e)), a && (r(u), r(f)), o && r(l), !b && (y || a) && i & 16)
		)
			for (let L = 0; L < c.length; L++) {
				let U = c[L];
				s(U, t, n, m, !!U.dynamicChildren);
			}
	},
});
/** @line 1250 */
({
	method(e, t, n, { um: r, o: { remove: l } }, i) {
		let {
				shapeFlag: o,
				children: s,
				anchor: a,
				targetStart: u,
				targetAnchor: c,
				target: f,
				props: d,
			} = e,
			p = n8(d),
			h = i || !p,
			_ = n2.get(e);
		if (
			(_ && ((_.flags |= 8), n2.delete(e)), f && (l(u), l(c)), i && l(a), !_ && (p || f) && 16 & o)
		)
			for (let e = 0; e < s.length; e++) {
				let l = s[e];
				r(l, t, n, h, !!l.dynamicChildren);
			}
	},
});
/** @line 1288 */
(function moveTeleport(vnode, container, parentAnchor, { o: { insert }, m: move }, moveType = 2) {
	if (moveType === 0) {
		if (vnode.targetStart) {
			insert(vnode.targetStart, container, parentAnchor);
		}
		insert(vnode.targetAnchor, container, parentAnchor);
		parentAnchor = vnode.targetAnchor;
	}
	const { el, anchor, shapeFlag, children, props } = vnode;
	const isReorder = moveType === 2;
	if (isReorder) {
		insert(el, container, parentAnchor);
	}
	if (!pendingMounts.has(vnode) && (!isReorder || isTeleportDisabled(props))) {
		if (shapeFlag & 16) {
			for (let i = 0; i < children.length; i++) {
				move(children[i], container, parentAnchor, 2);
			}
		}
	}
	if (isReorder) {
		insert(anchor, container, parentAnchor);
	}
});
/** @line 1288 */
(function Rs(e, t, n, { o: { insert: s }, m: r }, o = 2) {
	o === 0 &&
		(e.targetStart && s(e.targetStart, t, n), s(e.targetAnchor, t, n), (n = e.targetAnchor));
	let { el: i, anchor: c, shapeFlag: l, children: u, props: f } = e,
		a = o === 2;
	if ((a && s(i, t, n), !Mt.has(e) && (!a || Qt(f)) && l & 16))
		for (let g = 0; g < u.length; g++) r(u[g], t, n, 2);
	a && s(c, t, n);
});
/** @line 1288 */
(function n9(e, t, n, { o: { insert: r }, m: l }, i = 2) {
	0 === i &&
		(e.targetStart && r(e.targetStart, t, n), r(e.targetAnchor, t, n), (n = e.targetAnchor));
	let { el: o, anchor: s, shapeFlag: a, children: u, props: c } = e,
		f = 2 === i;
	if ((f && r(o, t, n), !n2.has(e) && (!f || n8(c)) && 16 & a))
		for (let e = 0; e < u.length; e++) l(u[e], t, n, 2);
	f && r(s, t, n);
});
/** @line 1317 */
(function hydrateTeleport(
	node,
	vnode,
	parentComponent,
	parentSuspense,
	slotScopeIds,
	optimized,
	{ o: { nextSibling, parentNode, querySelector, insert, createText } },
	hydrateChildren,
) {
	function hydrateAnchor(target2, targetNode) {
		let targetAnchor = targetNode;
		while (targetAnchor) {
			if (targetAnchor && targetAnchor.nodeType === 8) {
				if (targetAnchor.data === "teleport start anchor") {
					vnode.targetStart = targetAnchor;
				} else if (targetAnchor.data === "teleport anchor") {
					vnode.targetAnchor = targetAnchor;
					target2._lpa = vnode.targetAnchor && nextSibling(vnode.targetAnchor);
					break;
				}
			}
			targetAnchor = nextSibling(targetAnchor);
		}
	}
	function hydrateDisabledTeleport(node2, vnode2) {
		vnode2.anchor = hydrateChildren(
			nextSibling(node2),
			vnode2,
			parentNode(node2),
			parentComponent,
			parentSuspense,
			slotScopeIds,
			optimized,
		);
	}
	const target = (vnode.target = resolveTarget(vnode.props, querySelector));
	const disabled = isTeleportDisabled(vnode.props);
	if (target) {
		const targetNode = target._lpa || target.firstChild;
		if (vnode.shapeFlag & 16) {
			if (disabled) {
				hydrateAnchor(target, targetNode);
				hydrateDisabledTeleport(node, vnode);
				if (!vnode.targetAnchor) {
					prepareAnchor(
						target,
						vnode,
						createText,
						insert,
						// if target is the same as the main view, insert anchors before current node
						// to avoid hydrating mismatch
						parentNode(node) === target ? node : null,
					);
				}
			} else {
				vnode.anchor = nextSibling(node);
				hydrateAnchor(target, targetNode);
				const hasSSRAnchor = !!vnode.targetAnchor;
				if (!hasSSRAnchor) {
					prepareAnchor(target, vnode, createText, insert);
				}
				hydrateChildren(
					// #15937 without SSR anchors, mount instead of hydrating unrelated nodes.
					hasSSRAnchor ? targetNode && nextSibling(targetNode) : null,
					vnode,
					target,
					parentComponent,
					parentSuspense,
					slotScopeIds,
					optimized,
					vnode.targetAnchor,
				);
			}
		}
		updateCssVars(vnode, disabled);
	} else if (disabled) {
		if (vnode.shapeFlag & 16) {
			hydrateDisabledTeleport(node, vnode);
			vnode.targetStart = node;
			vnode.targetAnchor = nextSibling(node);
		}
	}
	return vnode.anchor && nextSibling(vnode.anchor);
});
/** @line 1317 */
(function Eu(
	e,
	t,
	n,
	s,
	r,
	o,
	{ o: { nextSibling: i, parentNode: c, querySelector: l, insert: u, createText: f } },
	a,
) {
	function g(L, U) {
		let O = U;
		for (; O;) {
			if (O && O.nodeType === 8) {
				if (O.data === "teleport start anchor") t.targetStart = O;
				else if (O.data === "teleport anchor") {
					((t.targetAnchor = O), (L._lpa = t.targetAnchor && i(t.targetAnchor)));
					break;
				}
			}
			O = i(O);
		}
	}
	function y(L, U) {
		U.anchor = a(i(L), U, c(L), n, s, r, o);
	}
	let m = (t.target = Qr(t.props, l)),
		b = Qt(t.props);
	if (m) {
		let L = m._lpa || m.firstChild;
		if (t.shapeFlag & 16)
			if (b) (g(m, L), y(e, t), t.targetAnchor || eo(m, t, f, u, c(e) === m ? e : null));
			else {
				((t.anchor = i(e)), g(m, L));
				let U = !!t.targetAnchor;
				(U || eo(m, t, f, u), a(U ? L && i(L) : null, t, m, n, s, r, o, t.targetAnchor));
			}
		Kn(t, b);
	} else b && t.shapeFlag & 16 && (y(e, t), (t.targetStart = e), (t.targetAnchor = i(e)));
	return t.anchor && i(t.anchor);
});
/** @line 1317 */
(function (
	e,
	t,
	n,
	r,
	l,
	i,
	{ o: { nextSibling: o, parentNode: s, querySelector: a, insert: u, createText: c } },
	f,
) {
	function d(e, n) {
		let r = n;
		for (; r;) {
			if (r && 8 === r.nodeType) {
				if ("teleport start anchor" === r.data) t.targetStart = r;
				else if ("teleport anchor" === r.data) {
					((t.targetAnchor = r), (e._lpa = t.targetAnchor && o(t.targetAnchor)));
					break;
				}
			}
			r = o(r);
		}
	}
	function p(e, t) {
		t.anchor = f(o(e), t, s(e), n, r, l, i);
	}
	let h = (t.target = n5(t.props, a)),
		_ = n8(t.props);
	if (h) {
		let a = h._lpa || h.firstChild;
		if (16 & t.shapeFlag)
			if (_) (d(h, a), p(e, t), t.targetAnchor || rt(h, t, c, u, s(e) === h ? e : null));
			else {
				((t.anchor = o(e)), d(h, a));
				let s = !!t.targetAnchor;
				(s || rt(h, t, c, u), f(s ? a && o(a) : null, t, h, n, r, l, i, t.targetAnchor));
			}
		re(t, _);
	} else _ && 16 & t.shapeFlag && (p(e, t), (t.targetStart = e), (t.targetAnchor = o(e)));
	return t.anchor && o(t.anchor);
});
/** @line 1320 */
(function hydrateAnchor(target2, targetNode) {
	let targetAnchor = targetNode;
	while (targetAnchor) {
		if (targetAnchor && targetAnchor.nodeType === 8) {
			if (targetAnchor.data === "teleport start anchor") {
				vnode.targetStart = targetAnchor;
			} else if (targetAnchor.data === "teleport anchor") {
				vnode.targetAnchor = targetAnchor;
				target2._lpa = vnode.targetAnchor && nextSibling(vnode.targetAnchor);
				break;
			}
		}
		targetAnchor = nextSibling(targetAnchor);
	}
});
/** @line 1320 */
(function g(L, U) {
	let O = U;
	for (; O;) {
		if (O && O.nodeType === 8) {
			if (O.data === "teleport start anchor") t.targetStart = O;
			else if (O.data === "teleport anchor") {
				((t.targetAnchor = O), (L._lpa = t.targetAnchor && i(t.targetAnchor)));
				break;
			}
		}
		O = i(O);
	}
});
/** @line 1320 */
(function d(e, n) {
	let r = n;
	for (; r;) {
		if (r && 8 === r.nodeType) {
			if ("teleport start anchor" === r.data) t.targetStart = r;
			else if ("teleport anchor" === r.data) {
				((t.targetAnchor = r), (e._lpa = t.targetAnchor && o(t.targetAnchor)));
				break;
			}
		}
		r = o(r);
	}
});
/** @line 1399 */
(function updateCssVars(vnode, isDisabled) {
	const ctx = vnode.ctx;
	if (ctx && ctx.ut) {
		if (isDisabled) {
			ctx.ut(vnode.el, vnode.anchor);
		} else {
			ctx.ut(vnode.targetStart, vnode.targetAnchor);
		}
	}
});
/** @line 1399 */
(function Kn(e, t) {
	let n = e.ctx;
	n && n.ut && (t ? n.ut(e.el, e.anchor) : n.ut(e.targetStart, e.targetAnchor));
});
/** @line 1409 */
(function prepareAnchor(target, vnode, createText, insert, anchor = null) {
	const targetStart = (vnode.targetStart = createText(""));
	const targetAnchor = (vnode.targetAnchor = createText(""));
	targetStart[TeleportEndKey] = targetAnchor;
	if (target) {
		insert(targetStart, target, anchor);
		insert(targetAnchor, target, anchor);
	}
	return targetAnchor;
});
/** @line 1409 */
(function eo(e, t, n, s, r = null) {
	let o = (t.targetStart = n("")),
		i = (t.targetAnchor = n(""));
	return ((o[yc] = i), e && (s(o, e, r), s(i, e, r)), i);
});
/** @line 1422 */
(function useTransitionState() {
	const state = {
		isMounted: false,
		isLeaving: false,
		isUnmounting: false,
		leavingVNodes: /* @__PURE__ */ new Map(),
	};
	onMounted(() => {
		state.isMounted = true;
	});
	onBeforeUnmount(() => {
		state.isUnmounting = true;
	});
	return state;
});
/** @line 1422 */
(function sr() {
	let e = { isMounted: !1, isLeaving: !1, isUnmounting: !1, leavingVNodes: new Map() };
	return (
		wn(() => {
			e.isMounted = !0;
		}),
		cr(() => {
			e.isUnmounting = !0;
		}),
		e
	);
});
/** @line 1461 */
({
	method(props, { slots }) {
		const instance = getCurrentInstance();
		const state = useTransitionState();
		return () => {
			const children = slots.default && getTransitionRawChildren(slots.default(), true);
			const child =
				children && children.length
					? findNonCommentChild(children)
					: // Keep explicit default-slot conditionals on the same transition path
						// as regular v-if branches, which render a comment placeholder.
						instance.subTree
						? createCommentVNode()
						: void 0;
			if (!child) {
				return;
			}
			const rawProps = toRaw(props);
			const { mode } = rawProps;
			if (false) {
				warn$1(`invalid <transition> mode: ${mode}`);
			}
			if (state.isLeaving) {
				return emptyPlaceholder(child);
			}
			const innerChild = getInnerChild$1(child);
			if (!innerChild) {
				return emptyPlaceholder(child);
			}
			const enterHooks = resolveTransitionHooks(innerChild, rawProps, state, instance);
			if (innerChild.type !== Comment) {
				setTransitionHooks(innerChild, enterHooks);
			}
			let oldInnerChild = instance.subTree && getInnerChild$1(instance.subTree);
			if (
				oldInnerChild &&
				oldInnerChild.type !== Comment &&
				!isSameVNodeType(oldInnerChild, innerChild) &&
				getTransitionRoot(instance.subTree)
			) {
				let leavingHooks = resolveTransitionHooks(oldInnerChild, rawProps, state, instance);
				setTransitionHooks(oldInnerChild, leavingHooks);
				if (mode === "out-in" && innerChild.type !== Comment) {
					state.isLeaving = true;
					leavingHooks.afterLeave = () => {
						state.isLeaving = false;
						if (!(instance.job.flags & 8)) {
							if (instance.effect.flags & 2) {
								const job = () => {
									if (!(instance.job.flags & 8)) {
										instance.update();
									}
								};
								job.i = instance;
								queueJob(job);
							} else {
								instance.update();
							}
						}
						delete leavingHooks.afterLeave;
						oldInnerChild = void 0;
					};
					return emptyPlaceholder(child);
				} else if (mode === "in-out" && innerChild.type !== Comment) {
					leavingHooks.delayLeave = (el, earlyRemove, delayedLeave) => {
						const leavingVNodesCache = getLeavingNodesForType(state, oldInnerChild);
						leavingVNodesCache[String(oldInnerChild.key)] = oldInnerChild;
						el[leaveCbKey] = () => {
							earlyRemove();
							el[leaveCbKey] = void 0;
							delete enterHooks.delayedLeave;
							delete leavingHooks.delayLeave;
							oldInnerChild = void 0;
						};
						enterHooks.delayedLeave = () => {
							delayedLeave();
							delete enterHooks.delayedLeave;
							delete leavingHooks.delayLeave;
							oldInnerChild = void 0;
						};
					};
				} else {
					oldInnerChild = void 0;
				}
			} else if (oldInnerChild) {
				oldInnerChild = void 0;
			}
			return child;
		};
	},
});
/** @line 1461 */
({
	method(e, { slots: t }) {
		let n = xe(),
			s = sr();
		return () => {
			let r = t.default && is(t.default(), !0),
				o = r && r.length ? vc(r) : n.subTree ? nl() : void 0;
			if (!o) return;
			let i = q(e),
				{ mode: c } = i;
			if (s.isLeaving) return zr(o);
			let l = Us(o);
			if (!l) return zr(o);
			let u = sn(l, i, s, n);
			l.type !== he && Je(l, u);
			let f = n.subTree && Us(n.subTree);
			if (f && f.type !== he && !qe(f, l) && Xn(n.subTree)) {
				let a = sn(f, i, s, n);
				if ((Je(f, a), c === "out-in" && l.type !== he))
					return (
						(s.isLeaving = !0),
						(a.afterLeave = () => {
							if (((s.isLeaving = !1), !(n.job.flags & 8)))
								if (n.effect.flags & 2) {
									let g = () => {
										n.job.flags & 8 || n.update();
									};
									((g.i = n), Qs(g));
								} else n.update();
							(delete a.afterLeave, (f = void 0));
						}),
						zr(o)
					);
				c === "in-out" && l.type !== he
					? (a.delayLeave = (g, y, m) => {
							let b = Nc(s, f);
							((b[String(f.key)] = f),
								(g[Ke] = () => {
									(y(), (g[Ke] = void 0), delete u.delayedLeave, delete a.delayLeave, (f = void 0));
								}),
								(u.delayedLeave = () => {
									(m(), delete u.delayedLeave, delete a.delayLeave, (f = void 0));
								}));
						})
					: (f = void 0);
			} else f && (f = void 0);
			return o;
		};
	},
});
/** @line 1461 */
({
	method(e, { slots: t }) {
		let n = oe(),
			r = rl();
		return () => {
			let l = t.default && rh(t.default(), !0),
				i = l && l.length ? rs(l) : n.subTree ? i0() : void 0;
			if (!i) return;
			let o = tU(e),
				{ mode: s } = o;
			if (r.isLeaving) return rf(i);
			let a = rd(i);
			if (!a) return rf(i);
			let u = rc(a, o, r, n);
			a.type !== iN && rp(a, u);
			let c = n.subTree && rd(n.subTree);
			if (c && c.type !== iN && !iW(c, a) && r_(n.subTree)) {
				let e = rc(c, o, r, n);
				if ((rp(c, e), "out-in" === s && a.type !== iN))
					return (
						(r.isLeaving = !0),
						(e.afterLeave = () => {
							if (((r.isLeaving = !1), !(8 & n.job.flags)))
								if (2 & n.effect.flags) {
									let e = () => {
										8 & n.job.flags || n.update();
									};
									((e.i = n), ny(e));
								} else n.update();
							(delete e.afterLeave, (c = void 0));
						}),
						rf(i)
					);
				"in-out" === s && a.type !== iN
					? (e.delayLeave = (t, n, l) => {
							((ru(r, c)[String(c.key)] = c),
								(t[rn] = () => {
									(n(), (t[rn] = void 0), delete u.delayedLeave, delete e.delayLeave, (c = void 0));
								}),
								(u.delayedLeave = () => {
									(l(), delete u.delayedLeave, delete e.delayLeave, (c = void 0));
								}));
						})
					: (c = void 0);
			} else c && (c = void 0);
			return i;
		};
	},
});
/** @line 1464 */
() => {
	const children = slots.default && getTransitionRawChildren(slots.default(), true);
	const child =
		children && children.length
			? findNonCommentChild(children)
			: // Keep explicit default-slot conditionals on the same transition path
				// as regular v-if branches, which render a comment placeholder.
				instance.subTree
				? createCommentVNode()
				: void 0;
	if (!child) {
		return;
	}
	const rawProps = toRaw(props);
	const { mode } = rawProps;
	if (false) {
		warn$1(`invalid <transition> mode: ${mode}`);
	}
	if (state.isLeaving) {
		return emptyPlaceholder(child);
	}
	const innerChild = getInnerChild$1(child);
	if (!innerChild) {
		return emptyPlaceholder(child);
	}
	const enterHooks = resolveTransitionHooks(innerChild, rawProps, state, instance);
	if (innerChild.type !== Comment) {
		setTransitionHooks(innerChild, enterHooks);
	}
	let oldInnerChild = instance.subTree && getInnerChild$1(instance.subTree);
	if (
		oldInnerChild &&
		oldInnerChild.type !== Comment &&
		!isSameVNodeType(oldInnerChild, innerChild) &&
		getTransitionRoot(instance.subTree)
	) {
		let leavingHooks = resolveTransitionHooks(oldInnerChild, rawProps, state, instance);
		setTransitionHooks(oldInnerChild, leavingHooks);
		if (mode === "out-in" && innerChild.type !== Comment) {
			state.isLeaving = true;
			leavingHooks.afterLeave = () => {
				state.isLeaving = false;
				if (!(instance.job.flags & 8)) {
					if (instance.effect.flags & 2) {
						const job = () => {
							if (!(instance.job.flags & 8)) {
								instance.update();
							}
						};
						job.i = instance;
						queueJob(job);
					} else {
						instance.update();
					}
				}
				delete leavingHooks.afterLeave;
				oldInnerChild = void 0;
			};
			return emptyPlaceholder(child);
		} else if (mode === "in-out" && innerChild.type !== Comment) {
			leavingHooks.delayLeave = (el, earlyRemove, delayedLeave) => {
				const leavingVNodesCache = getLeavingNodesForType(state, oldInnerChild);
				leavingVNodesCache[String(oldInnerChild.key)] = oldInnerChild;
				el[leaveCbKey] = () => {
					earlyRemove();
					el[leaveCbKey] = void 0;
					delete enterHooks.delayedLeave;
					delete leavingHooks.delayLeave;
					oldInnerChild = void 0;
				};
				enterHooks.delayedLeave = () => {
					delayedLeave();
					delete enterHooks.delayedLeave;
					delete leavingHooks.delayLeave;
					oldInnerChild = void 0;
				};
			};
		} else {
			oldInnerChild = void 0;
		}
	} else if (oldInnerChild) {
		oldInnerChild = void 0;
	}
	return child;
};
/** @line 1464 */
() => {
	let r = t.default && is(t.default(), !0),
		o = r && r.length ? vc(r) : n.subTree ? nl() : void 0;
	if (!o) return;
	let i = q(e),
		{ mode: c } = i;
	if (s.isLeaving) return zr(o);
	let l = Us(o);
	if (!l) return zr(o);
	let u = sn(l, i, s, n);
	l.type !== he && Je(l, u);
	let f = n.subTree && Us(n.subTree);
	if (f && f.type !== he && !qe(f, l) && Xn(n.subTree)) {
		let a = sn(f, i, s, n);
		if ((Je(f, a), c === "out-in" && l.type !== he))
			return (
				(s.isLeaving = !0),
				(a.afterLeave = () => {
					if (((s.isLeaving = !1), !(n.job.flags & 8)))
						if (n.effect.flags & 2) {
							let g = () => {
								n.job.flags & 8 || n.update();
							};
							((g.i = n), Qs(g));
						} else n.update();
					(delete a.afterLeave, (f = void 0));
				}),
				zr(o)
			);
		c === "in-out" && l.type !== he
			? (a.delayLeave = (g, y, m) => {
					let b = Nc(s, f);
					((b[String(f.key)] = f),
						(g[Ke] = () => {
							(y(), (g[Ke] = void 0), delete u.delayedLeave, delete a.delayLeave, (f = void 0));
						}),
						(u.delayedLeave = () => {
							(m(), delete u.delayedLeave, delete a.delayLeave, (f = void 0));
						}));
				})
			: (f = void 0);
	} else f && (f = void 0);
	return o;
};
/** @line 1464 */
() => {
	let l = t.default && rh(t.default(), !0),
		i = l && l.length ? rs(l) : n.subTree ? i0() : void 0;
	if (!i) return;
	let o = tU(e),
		{ mode: s } = o;
	if (r.isLeaving) return rf(i);
	let a = rd(i);
	if (!a) return rf(i);
	let u = rc(a, o, r, n);
	a.type !== iN && rp(a, u);
	let c = n.subTree && rd(n.subTree);
	if (c && c.type !== iN && !iW(c, a) && r_(n.subTree)) {
		let e = rc(c, o, r, n);
		if ((rp(c, e), "out-in" === s && a.type !== iN))
			return (
				(r.isLeaving = !0),
				(e.afterLeave = () => {
					if (((r.isLeaving = !1), !(8 & n.job.flags)))
						if (2 & n.effect.flags) {
							let e = () => {
								8 & n.job.flags || n.update();
							};
							((e.i = n), ny(e));
						} else n.update();
					(delete e.afterLeave, (c = void 0));
				}),
				rf(i)
			);
		"in-out" === s && a.type !== iN
			? (e.delayLeave = (t, n, l) => {
					((ru(r, c)[String(c.key)] = c),
						(t[rn] = () => {
							(n(), (t[rn] = void 0), delete u.delayedLeave, delete e.delayLeave, (c = void 0));
						}),
						(u.delayedLeave = () => {
							(l(), delete u.delayedLeave, delete e.delayLeave, (c = void 0));
						}));
				})
			: (c = void 0);
	} else c && (c = void 0);
	return i;
};
/** @line 1506 */
() => {
	state.isLeaving = false;
	if (!(instance.job.flags & 8)) {
		if (instance.effect.flags & 2) {
			const job = () => {
				if (!(instance.job.flags & 8)) {
					instance.update();
				}
			};
			job.i = instance;
			queueJob(job);
		} else {
			instance.update();
		}
	}
	delete leavingHooks.afterLeave;
	oldInnerChild = void 0;
};
/** @line 1506 */
() => {
	if (((s.isLeaving = !1), !(n.job.flags & 8)))
		if (n.effect.flags & 2) {
			let g = () => {
				n.job.flags & 8 || n.update();
			};
			((g.i = n), Qs(g));
		} else n.update();
	(delete a.afterLeave, (f = void 0));
};
/** @line 1506 */
() => {
	if (((r.isLeaving = !1), !(8 & n.job.flags)))
		if (2 & n.effect.flags) {
			let e = () => {
				8 & n.job.flags || n.update();
			};
			((e.i = n), ny(e));
		} else n.update();
	(delete e.afterLeave, (c = void 0));
};
/** @line 1526 */
(el, earlyRemove, delayedLeave) => {
	const leavingVNodesCache = getLeavingNodesForType(state, oldInnerChild);
	leavingVNodesCache[String(oldInnerChild.key)] = oldInnerChild;
	el[leaveCbKey] = () => {
		earlyRemove();
		el[leaveCbKey] = void 0;
		delete enterHooks.delayedLeave;
		delete leavingHooks.delayLeave;
		oldInnerChild = void 0;
	};
	enterHooks.delayedLeave = () => {
		delayedLeave();
		delete enterHooks.delayedLeave;
		delete leavingHooks.delayLeave;
		oldInnerChild = void 0;
	};
};
/** @line 1526 */
(g, y, m) => {
	let b = Nc(s, f);
	((b[String(f.key)] = f),
		(g[Ke] = () => {
			(y(), (g[Ke] = void 0), delete u.delayedLeave, delete a.delayLeave, (f = void 0));
		}),
		(u.delayedLeave = () => {
			(m(), delete u.delayedLeave, delete a.delayLeave, (f = void 0));
		}));
};
/** @line 1526 */
(t, n, l) => {
	((ru(r, c)[String(c.key)] = c),
		(t[rn] = () => {
			(n(), (t[rn] = void 0), delete u.delayedLeave, delete e.delayLeave, (c = void 0));
		}),
		(u.delayedLeave = () => {
			(l(), delete u.delayedLeave, delete e.delayLeave, (c = void 0));
		}));
};
/** @line 1532 */
() => {
	earlyRemove();
	el[leaveCbKey] = void 0;
	delete enterHooks.delayedLeave;
	delete leavingHooks.delayLeave;
	oldInnerChild = void 0;
};
/** @line 1556 */
(function findNonCommentChild(children) {
	let child = children[0];
	if (children.length > 1) {
		let hasFound = false;
		for (const c of children) {
			if (c.type !== Comment) {
				if (false) {
					warn$1(
						"<transition> can only be used on a single element or component. Use <transition-group> for lists.",
					);
					break;
				}
				child = c;
				hasFound = true;
				if (true) break;
			}
		}
	}
	return child;
});
/** @line 1556 */
(function vc(e) {
	let t = e[0];
	if (e.length > 1) {
		let n = !1;
		for (let s of e)
			if (s.type !== he) {
				((t = s), (n = !0));
				break;
			}
	}
	return t;
});
/** @line 1556 */
(function rs(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e)
			if (n.type !== iN) {
				t = n;
				break;
			}
	}
	return t;
});
/** @line 1577 */
(function getLeavingNodesForType(state, vnode) {
	const { leavingVNodes } = state;
	let leavingVNodesCache = leavingVNodes.get(vnode.type);
	if (!leavingVNodesCache) {
		leavingVNodesCache = /* @__PURE__ */ Object.create(null);
		leavingVNodes.set(vnode.type, leavingVNodesCache);
	}
	return leavingVNodesCache;
});
/** @line 1577 */
(function Nc(e, t) {
	let { leavingVNodes: n } = e,
		s = n.get(t.type);
	return (s || ((s = Object.create(null)), n.set(t.type, s)), s);
});
/** @line 1586 */
(function resolveTransitionHooks(vnode, props, state, instance) {
	const {
		appear,
		mode,
		persisted = false,
		onBeforeEnter,
		onEnter,
		onAfterEnter,
		onEnterCancelled,
		onBeforeLeave,
		onLeave,
		onAfterLeave,
		onLeaveCancelled,
		onBeforeAppear,
		onAppear,
		onAfterAppear,
		onAppearCancelled,
	} = props;
	const key = String(vnode.key);
	const leavingVNodesCache = getLeavingNodesForType(state, vnode);
	const callHook3 = (hook, args) => {
		hook && callWithAsyncErrorHandling(hook, instance, 9, args);
	};
	const callAsyncHook = (hook, args) => {
		const done = args[1];
		callHook3(hook, args);
		if (isArray(hook)) {
			if (hook.every((hook2) => hook2.length <= 1)) done();
		} else if (hook.length <= 1) {
			done();
		}
	};
	const hooks = {
		mode,
		persisted,
		beforeEnter(el) {
			let hook = onBeforeEnter;
			if (!state.isMounted) {
				if (appear) {
					hook = onBeforeAppear || onBeforeEnter;
				} else {
					return;
				}
			}
			if (el[leaveCbKey]) {
				el[leaveCbKey](
					true,
					/* cancelled */
				);
			}
			const leavingVNode = leavingVNodesCache[key];
			if (leavingVNode && isSameVNodeType(vnode, leavingVNode)) {
				let leavingCb = leavingVNode.el[leaveCbKey];
				if (!leavingCb) {
					const leavingRoot = getTransitionRoot(leavingVNode);
					leavingCb = leavingRoot && leavingRoot.el[leaveCbKey];
				}
				if (leavingCb) {
					leavingCb();
				}
			}
			callHook3(hook, [el]);
		},
		enter(el) {
			if (!isHmrUpdating && el[leaveCbKey]) {
				if (hooks.delayedLeave) hooks.delayedLeave();
				return;
			}
			let hook = onEnter;
			let afterHook = onAfterEnter;
			let cancelHook = onEnterCancelled;
			if (!state.isMounted) {
				if (appear) {
					hook = onAppear || onEnter;
					afterHook = onAfterAppear || onAfterEnter;
					cancelHook = onAppearCancelled || onEnterCancelled;
				} else {
					return;
				}
			}
			let called = false;
			el[enterCbKey] = (cancelled) => {
				if (called) return;
				called = true;
				if (cancelled) {
					callHook3(cancelHook, [el]);
				} else {
					callHook3(afterHook, [el]);
				}
				if (hooks.delayedLeave) {
					hooks.delayedLeave();
				}
				el[enterCbKey] = void 0;
			};
			const done = el[enterCbKey].bind(null, false);
			if (hook) {
				callAsyncHook(hook, [el, done]);
			} else {
				done();
			}
		},
		leave(el, remove2) {
			const key2 = String(vnode.key);
			if (el[enterCbKey]) {
				el[enterCbKey](
					true,
					/* cancelled */
				);
			}
			if (state.isUnmounting) {
				return remove2();
			}
			callHook3(onBeforeLeave, [el]);
			let called = false;
			el[leaveCbKey] = (cancelled) => {
				if (called) return;
				called = true;
				remove2();
				if (cancelled) {
					callHook3(onLeaveCancelled, [el]);
				} else {
					callHook3(onAfterLeave, [el]);
				}
				el[leaveCbKey] = void 0;
				if (leavingVNodesCache[key2] === vnode) {
					delete leavingVNodesCache[key2];
				}
			};
			const done = el[leaveCbKey].bind(null, false);
			leavingVNodesCache[key2] = vnode;
			if (onLeave) {
				callAsyncHook(onLeave, [el, done]);
			} else {
				done();
			}
		},
		clone(vnode2) {
			const cloned = resolveTransitionHooks(vnode2, props, state, instance);
			cloned.afterLeave = () => {
				if (hooks.afterLeave) hooks.afterLeave();
			};
			cloned.delayLeave = (el, earlyRemove, delayedLeave) => {
				if (hooks.delayLeave) {
					hooks.delayLeave(el, earlyRemove, delayedLeave);
				} else {
					delayedLeave();
				}
			};
			cloned.delayedLeave = () => {
				if (hooks.delayedLeave) hooks.delayedLeave();
			};
			return cloned;
		},
	};
	return hooks;
});
/** @line 1586 */
(function sn(e, t, n, s) {
	let {
			appear: r,
			mode: o,
			persisted: i = !1,
			onBeforeEnter: c,
			onEnter: l,
			onAfterEnter: u,
			onEnterCancelled: f,
			onBeforeLeave: a,
			onLeave: g,
			onAfterLeave: y,
			onLeaveCancelled: m,
			onBeforeAppear: b,
			onAppear: L,
			onAfterAppear: U,
			onAppearCancelled: O,
		} = t,
		h = String(e.key),
		E = Nc(n, e),
		_ = (w, V) => {
			w && Fe(w, s, 9, V);
		},
		A = (w, V) => {
			let I = V[1];
			(_(w, V), H(w) ? w.every((P) => P.length <= 1) && I() : w.length <= 1 && I());
		},
		N = {
			mode: o,
			persisted: i,
			beforeEnter(w) {
				let V = c;
				if (!n.isMounted)
					if (r) V = b || c;
					else return;
				w[Ke] && w[Ke](!0);
				let I = E[h];
				if (I && qe(e, I)) {
					let P = I.el[Ke];
					if (!P) {
						let C = Xn(I);
						P = C && C.el[Ke];
					}
					P && P();
				}
				_(V, [w]);
			},
			enter(w) {
				if (!nu && w[Ke]) {
					N.delayedLeave && N.delayedLeave();
					return;
				}
				let V = l,
					I = u,
					P = f;
				if (!n.isMounted)
					if (r) ((V = L || l), (I = U || u), (P = O || f));
					else return;
				let C = !1;
				w[jn] = (Y) => {
					C ||
						((C = !0),
						Y ? _(P, [w]) : _(I, [w]),
						N.delayedLeave && N.delayedLeave(),
						(w[jn] = void 0));
				};
				let W = w[jn].bind(null, !1);
				V ? A(V, [w, W]) : W();
			},
			leave(w, V) {
				let I = String(e.key);
				if ((w[jn] && w[jn](!0), n.isUnmounting)) return V();
				_(a, [w]);
				let P = !1;
				w[Ke] = (W) => {
					P ||
						((P = !0), V(), W ? _(m, [w]) : _(y, [w]), (w[Ke] = void 0), E[I] === e && delete E[I]);
				};
				let C = w[Ke].bind(null, !1);
				((E[I] = e), g ? A(g, [w, C]) : C());
			},
			clone(w) {
				let V = sn(w, t, n, s);
				return (
					(V.afterLeave = () => {
						N.afterLeave && N.afterLeave();
					}),
					(V.delayLeave = (I, P, C) => {
						N.delayLeave ? N.delayLeave(I, P, C) : C();
					}),
					(V.delayedLeave = () => {
						N.delayedLeave && N.delayedLeave();
					}),
					V
				);
			},
		};
	return N;
});
/** @line 1586 */
(function rc(e, t, n, r) {
	let {
			appear: l,
			mode: i,
			persisted: o = !1,
			onBeforeEnter: s,
			onEnter: a,
			onAfterEnter: u,
			onEnterCancelled: c,
			onBeforeLeave: f,
			onLeave: d,
			onAfterLeave: p,
			onLeaveCancelled: h,
			onBeforeAppear: _,
			onAppear: v,
			onAfterAppear: g,
			onAppearCancelled: m,
		} = t,
		y = String(e.key),
		b = ru(n, e),
		S = (e, t) => {
			e && nu(e, r, 9, t);
		},
		E = (e, t) => {
			let n = t[1];
			(S(e, t), A(e) ? e.every((e) => e.length <= 1) && n() : e.length <= 1 && n());
		},
		T = {
			mode: i,
			persisted: o,
			beforeEnter(t) {
				let r = s;
				if (!n.isMounted)
					if (!l) return;
					else r = _ || s;
				t[rn] && t[rn](!0);
				let i = b[y];
				if (i && iW(e, i)) {
					let e = i.el[rn];
					if (!e) {
						let t = r_(i);
						e = t && t.el[rn];
					}
					e && e();
				}
				S(r, [t]);
			},
			enter(e) {
				if (e[rn]) {
					T.delayedLeave && T.delayedLeave();
					return;
				}
				let t = a,
					r = u,
					i = c;
				if (!n.isMounted)
					if (!l) return;
					else ((t = v || a), (r = g || u), (i = m || c));
				let o = !1;
				e[rr] = (t) => {
					o ||
						((o = !0),
						t ? S(i, [e]) : S(r, [e]),
						T.delayedLeave && T.delayedLeave(),
						(e[rr] = void 0));
				};
				let s = e[rr].bind(null, !1);
				t ? E(t, [e, s]) : s();
			},
			leave(t, r) {
				let l = String(e.key);
				if ((t[rr] && t[rr](!0), n.isUnmounting)) return r();
				S(f, [t]);
				let i = !1;
				t[rn] = (n) => {
					i ||
						((i = !0), r(), n ? S(h, [t]) : S(p, [t]), (t[rn] = void 0), b[l] === e && delete b[l]);
				};
				let o = t[rn].bind(null, !1);
				((b[l] = e), d ? E(d, [t, o]) : o());
			},
			clone(e) {
				let l = rc(e, t, n, r);
				return (
					(l.afterLeave = () => {
						T.afterLeave && T.afterLeave();
					}),
					(l.delayLeave = (e, t, n) => {
						T.delayLeave ? T.delayLeave(e, t, n) : n();
					}),
					(l.delayedLeave = () => {
						T.delayedLeave && T.delayedLeave();
					}),
					l
				);
			},
		};
	return T;
});
/** @line 1614 */
(hook, args) => {
	const done = args[1];
	callHook3(hook, args);
	if (isArray(hook)) {
		if (hook.every((hook2) => hook2.length <= 1)) done();
	} else if (hook.length <= 1) {
		done();
	}
};
/** @line 1614 */
(w, V) => {
	let I = V[1];
	(_(w, V), H(w) ? w.every((P) => P.length <= 1) && I() : w.length <= 1 && I());
};
/** @line 1626 */
({
	method(el) {
		let hook = onBeforeEnter;
		if (!state.isMounted) {
			if (appear) {
				hook = onBeforeAppear || onBeforeEnter;
			} else {
				return;
			}
		}
		if (el[leaveCbKey]) {
			el[leaveCbKey](
				true,
				/* cancelled */
			);
		}
		const leavingVNode = leavingVNodesCache[key];
		if (leavingVNode && isSameVNodeType(vnode, leavingVNode)) {
			let leavingCb = leavingVNode.el[leaveCbKey];
			if (!leavingCb) {
				const leavingRoot = getTransitionRoot(leavingVNode);
				leavingCb = leavingRoot && leavingRoot.el[leaveCbKey];
			}
			if (leavingCb) {
				leavingCb();
			}
		}
		callHook3(hook, [el]);
	},
});
/** @line 1626 */
({
	method(w) {
		let V = c;
		if (!n.isMounted)
			if (r) V = b || c;
			else return;
		w[Ke] && w[Ke](!0);
		let I = E[h];
		if (I && qe(e, I)) {
			let P = I.el[Ke];
			if (!P) {
				let C = Xn(I);
				P = C && C.el[Ke];
			}
			P && P();
		}
		_(V, [w]);
	},
});
/** @line 1626 */
({
	method(t) {
		let r = s;
		if (!n.isMounted)
			if (!l) return;
			else r = _ || s;
		t[rn] && t[rn](!0);
		let i = b[y];
		if (i && iW(e, i)) {
			let e = i.el[rn];
			if (!e) {
				let t = r_(i);
				e = t && t.el[rn];
			}
			e && e();
		}
		S(r, [t]);
	},
});
/** @line 1654 */
({
	method(el) {
		if (!isHmrUpdating && el[leaveCbKey]) {
			if (hooks.delayedLeave) hooks.delayedLeave();
			return;
		}
		let hook = onEnter;
		let afterHook = onAfterEnter;
		let cancelHook = onEnterCancelled;
		if (!state.isMounted) {
			if (appear) {
				hook = onAppear || onEnter;
				afterHook = onAfterAppear || onAfterEnter;
				cancelHook = onAppearCancelled || onEnterCancelled;
			} else {
				return;
			}
		}
		let called = false;
		el[enterCbKey] = (cancelled) => {
			if (called) return;
			called = true;
			if (cancelled) {
				callHook3(cancelHook, [el]);
			} else {
				callHook3(afterHook, [el]);
			}
			if (hooks.delayedLeave) {
				hooks.delayedLeave();
			}
			el[enterCbKey] = void 0;
		};
		const done = el[enterCbKey].bind(null, false);
		if (hook) {
			callAsyncHook(hook, [el, done]);
		} else {
			done();
		}
	},
});
/** @line 1654 */
({
	method(w) {
		if (!nu && w[Ke]) {
			N.delayedLeave && N.delayedLeave();
			return;
		}
		let V = l,
			I = u,
			P = f;
		if (!n.isMounted)
			if (r) ((V = L || l), (I = U || u), (P = O || f));
			else return;
		let C = !1;
		w[jn] = (Y) => {
			C ||
				((C = !0), Y ? _(P, [w]) : _(I, [w]), N.delayedLeave && N.delayedLeave(), (w[jn] = void 0));
		};
		let W = w[jn].bind(null, !1);
		V ? A(V, [w, W]) : W();
	},
});
/** @line 1654 */
({
	method(e) {
		if (e[rn]) {
			T.delayedLeave && T.delayedLeave();
			return;
		}
		let t = a,
			r = u,
			i = c;
		if (!n.isMounted)
			if (!l) return;
			else ((t = v || a), (r = g || u), (i = m || c));
		let o = !1;
		e[rr] = (t) => {
			o ||
				((o = !0), t ? S(i, [e]) : S(r, [e]), T.delayedLeave && T.delayedLeave(), (e[rr] = void 0));
		};
		let s = e[rr].bind(null, !1);
		t ? E(t, [e, s]) : s();
	},
});
/** @line 1672 */
(cancelled) => {
	if (called) return;
	called = true;
	if (cancelled) {
		callHook3(cancelHook, [el]);
	} else {
		callHook3(afterHook, [el]);
	}
	if (hooks.delayedLeave) {
		hooks.delayedLeave();
	}
	el[enterCbKey] = void 0;
};
/** @line 1672 */
(Y) => {
	C || ((C = !0), Y ? _(P, [w]) : _(I, [w]), N.delayedLeave && N.delayedLeave(), (w[jn] = void 0));
};
/** @line 1692 */
({
	method(el, remove2) {
		const key2 = String(vnode.key);
		if (el[enterCbKey]) {
			el[enterCbKey](
				true,
				/* cancelled */
			);
		}
		if (state.isUnmounting) {
			return remove2();
		}
		callHook3(onBeforeLeave, [el]);
		let called = false;
		el[leaveCbKey] = (cancelled) => {
			if (called) return;
			called = true;
			remove2();
			if (cancelled) {
				callHook3(onLeaveCancelled, [el]);
			} else {
				callHook3(onAfterLeave, [el]);
			}
			el[leaveCbKey] = void 0;
			if (leavingVNodesCache[key2] === vnode) {
				delete leavingVNodesCache[key2];
			}
		};
		const done = el[leaveCbKey].bind(null, false);
		leavingVNodesCache[key2] = vnode;
		if (onLeave) {
			callAsyncHook(onLeave, [el, done]);
		} else {
			done();
		}
	},
});
/** @line 1692 */
({
	method(w, V) {
		let I = String(e.key);
		if ((w[jn] && w[jn](!0), n.isUnmounting)) return V();
		_(a, [w]);
		let P = !1;
		w[Ke] = (W) => {
			P || ((P = !0), V(), W ? _(m, [w]) : _(y, [w]), (w[Ke] = void 0), E[I] === e && delete E[I]);
		};
		let C = w[Ke].bind(null, !1);
		((E[I] = e), g ? A(g, [w, C]) : C());
	},
});
/** @line 1705 */
(cancelled) => {
	if (called) return;
	called = true;
	remove2();
	if (cancelled) {
		callHook3(onLeaveCancelled, [el]);
	} else {
		callHook3(onAfterLeave, [el]);
	}
	el[leaveCbKey] = void 0;
	if (leavingVNodesCache[key2] === vnode) {
		delete leavingVNodesCache[key2];
	}
};
/** @line 1705 */
(W) => {
	P || ((P = !0), V(), W ? _(m, [w]) : _(y, [w]), (w[Ke] = void 0), E[I] === e && delete E[I]);
};
/** @line 1727 */
({
	method(vnode2) {
		const cloned = resolveTransitionHooks(vnode2, props, state, instance);
		cloned.afterLeave = () => {
			if (hooks.afterLeave) hooks.afterLeave();
		};
		cloned.delayLeave = (el, earlyRemove, delayedLeave) => {
			if (hooks.delayLeave) {
				hooks.delayLeave(el, earlyRemove, delayedLeave);
			} else {
				delayedLeave();
			}
		};
		cloned.delayedLeave = () => {
			if (hooks.delayedLeave) hooks.delayedLeave();
		};
		return cloned;
	},
});
/** @line 1727 */
({
	method(w) {
		let V = sn(w, t, n, s);
		return (
			(V.afterLeave = () => {
				N.afterLeave && N.afterLeave();
			}),
			(V.delayLeave = (I, P, C) => {
				N.delayLeave ? N.delayLeave(I, P, C) : C();
			}),
			(V.delayedLeave = () => {
				N.delayedLeave && N.delayedLeave();
			}),
			V
		);
	},
});
/** @line 1754 */
(function getInnerChild$1(vnode) {
	if (!isKeepAlive(vnode)) {
		if (isTeleport(vnode.type) && vnode.children) {
			return findNonCommentChild(vnode.children);
		}
		return vnode;
	}
	if (vnode.component) {
		return vnode.component.subTree;
	}
	const { shapeFlag, children } = vnode;
	if (children) {
		if (shapeFlag & 16) {
			return children[0];
		}
		if (shapeFlag & 32 && isFunction(children.default)) {
			return children.default();
		}
	}
});
/** @line 1754 */
(function Us(e) {
	if (!cs(e)) return nr(e.type) && e.children ? vc(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && K(n.default)) return n.default();
	}
});
/** @line 1754 */
(function rd(e) {
	if (!rK(e)) return e.type.__isTeleport && e.children ? rs(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (16 & t) return n[0];
		if (32 & t && I(n.default)) return n.default();
	}
});
/** @line 1774 */
(function setTransitionHooks(vnode, hooks) {
	if (vnode.shapeFlag & 6 && vnode.component) {
		vnode.transition = hooks;
		const subTree = vnode.component.subTree;
		setTransitionHooks(
			isTeleport(subTree.type) ? getInnerChild$1(subTree) || subTree : subTree,
			hooks,
		);
	} else if (vnode.shapeFlag & 128) {
		const suspense = vnode.suspense;
		if (suspense) {
			const branch = suspense.isHydrating ? suspense.pendingBranch : suspense.activeBranch;
			if (branch) {
				setTransitionHooks(branch, hooks.clone(branch));
			}
		} else {
			vnode.ssContent.transition = hooks.clone(vnode.ssContent);
			vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
		}
	} else {
		vnode.transition = hooks;
		if (vnode.type === Fragment && isArray(vnode.children)) {
			const child = filterSingleRoot(vnode.children, false);
			if (child) {
				setTransitionHooks(child, hooks);
			}
		}
	}
});
/** @line 1774 */
(function Je(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Je((nr(n.type) && Us(n)) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let s = n.isHydrating ? n.pendingBranch : n.activeBranch;
			s && Je(s, t.clone(s));
		} else
			((e.ssContent.transition = t.clone(e.ssContent)),
				(e.ssFallback.transition = t.clone(e.ssFallback)));
	} else if (((e.transition = t), e.type === de && H(e.children))) {
		let n = bo(e.children, !1);
		n && Je(n, t);
	}
});
/** @line 1774 */
(function rp(e, t) {
	if (6 & e.shapeFlag && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		rp((n.type.__isTeleport && rd(n)) || n, t);
	} else if (128 & e.shapeFlag) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && rp(e, t.clone(e));
		} else
			((e.ssContent.transition = t.clone(e.ssContent)),
				(e.ssFallback.transition = t.clone(e.ssFallback)));
	} else if (((e.transition = t), e.type === iR && A(e.children))) {
		let n = lQ(e.children);
		n && rp(n, t);
	}
});
/** @line 1803 */
(function getTransitionRawChildren(children, keepComment = false, parentKey) {
	let ret = [];
	let keyedFragmentCount = 0;
	for (let i = 0; i < children.length; i++) {
		let child = children[i];
		const key =
			parentKey == null ? child.key : String(parentKey) + String(child.key != null ? child.key : i);
		if (child.type === Fragment) {
			if (child.patchFlag & 128) keyedFragmentCount++;
			ret = ret.concat(getTransitionRawChildren(child.children, keepComment, key));
		} else if (keepComment || child.type !== Comment) {
			ret.push(key != null ? cloneVNode(child, { key }) : child);
		}
	}
	if (keyedFragmentCount > 1) {
		for (let i = 0; i < ret.length; i++) {
			ret[i].patchFlag = -2;
		}
	}
	return ret;
});
/** @line 1803 */
(function is(e, t = !1, n) {
	let s = [],
		r = 0;
	for (let o = 0; o < e.length; o++) {
		let i = e[o],
			c = n == null ? i.key : String(n) + String(i.key != null ? i.key : o);
		i.type === de
			? (i.patchFlag & 128 && r++, (s = s.concat(is(i.children, t, c))))
			: (t || i.type !== he) && s.push(c != null ? at(i, { key: c }) : i);
	}
	if (r > 1) for (let o = 0; o < s.length; o++) s[o].patchFlag = -2;
	return s;
});
/** @line 1803 */
(function rh(e, t = !1, n) {
	let r = [],
		l = 0;
	for (let i = 0; i < e.length; i++) {
		let o = e[i],
			s = null == n ? o.key : String(n) + String(null != o.key ? o.key : i);
		o.type === iR
			? (128 & o.patchFlag && l++, (r = r.concat(rh(o.children, t, s))))
			: (t || o.type !== iN) && r.push(null != s ? iJ(o, { key: s }) : o);
	}
	if (l > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
});
/** @line 1825 */
(function getTransitionRoot(vnode) {
	if (vnode.component) {
		return getTransitionRoot(vnode.component.subTree);
	}
	if (vnode.type === Fragment) {
		const child = isArray(vnode.children) && filterSingleRoot(vnode.children, false);
		return child ? getTransitionRoot(child) : void 0;
	}
	if (vnode.type !== Comment) {
		return vnode;
	}
});
/** @line 1825 */
(function Xn(e) {
	if (e.component) return Xn(e.component.subTree);
	if (e.type === de) {
		let t = H(e.children) && bo(e.children, !1);
		return t ? Xn(t) : void 0;
	}
	if (e.type !== he) return e;
});
/** @line 1825 */
(function r_(e) {
	if (e.component) return r_(e.component.subTree);
	if (e.type === iR) {
		let t = A(e.children) && lQ(e.children);
		return t ? r_(t) : void 0;
	}
	if (e.type !== iN) return e;
});
/** @line 1847 */
(function useId() {
	const i = getCurrentInstance();
	if (i) {
		return (i.appContext.config.idPrefix || "v") + "-" + i.ids[0] + i.ids[1]++;
	} else if (false) {
		warn$1(`useId() is called when there is no active component instance to be associated with.`);
	}
	return "";
});
/** @line 1847 */
(function Nu() {
	let e = xe();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
});
/** @line 1863 */
(function useTemplateRef(key) {
	const i = getCurrentInstance();
	const r = shallowRef(null);
	if (i) {
		const refs = i.refs === EMPTY_OBJ ? (i.refs = {}) : i.refs;
		if (false) {
			warn$1(`useTemplateRef('${key}') already exists.`);
		} else {
			Object.defineProperty(refs, key, {
				enumerable: true,
				get: () => r.value,
				set: (val) => (r.value = val),
			});
		}
	} else if (false) {
		warn$1(
			`useTemplateRef() is called when there is no active component instance to be associated with.`,
		);
	}
	const ret = false ? readonly(r) : r;
	if (false) {
		knownTemplateRefs.add(ret);
	}
	return ret;
});
/** @line 1863 */
(function bu(e) {
	let t = xe(),
		n = xs(null);
	if (t) {
		let r = t.refs === Z ? (t.refs = {}) : t.refs;
		Object.defineProperty(r, e, { enumerable: !0, get: () => n.value, set: (o) => (n.value = o) });
	}
	return n;
});
/** @line 1863 */
(function ry(e) {
	let t = oe(),
		n = tW(null);
	return (
		t &&
			Object.defineProperty(t.refs === y ? (t.refs = {}) : t.refs, e, {
				enumerable: !0,
				get: () => n.value,
				set: (e) => (n.value = e),
			}),
		n
	);
});
/** @line 1894 */
(function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
	if (isArray(rawRef)) {
		rawRef.forEach((r, i) =>
			setRef(
				r,
				oldRawRef && (isArray(oldRawRef) ? oldRawRef[i] : oldRawRef),
				parentSuspense,
				vnode,
				isUnmount,
			),
		);
		return;
	}
	if (isAsyncWrapper(vnode) && !isUnmount) {
		if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) {
			setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
		}
		return;
	}
	const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
	const value = isUnmount ? null : refValue;
	const { i: owner, r: ref2 } = rawRef;
	if (false) {
		warn$1(
			`Missing ref owner context. ref cannot be used on hoisted vnodes. A vnode with ref must be created inside the render function.`,
		);
		return;
	}
	const oldRef = oldRawRef && oldRawRef.r;
	const refs = owner.refs === EMPTY_OBJ ? (owner.refs = {}) : owner.refs;
	const setupState = owner.setupState;
	const rawSetupState = toRaw(setupState);
	const canSetSetupRef =
		setupState === EMPTY_OBJ
			? NO
			: (key) => {
					if (false) {
						if (hasOwn(rawSetupState, key) && !isRef2(rawSetupState[key])) {
							warn$1(
								`Template ref "${key}" used on a non-ref value. It will not work in the production build.`,
							);
						}
						if (knownTemplateRefs.has(rawSetupState[key])) {
							return false;
						}
					}
					if (isTemplateRefKey(refs, key)) {
						return false;
					}
					return hasOwn(rawSetupState, key);
				};
	const canSetRef = (ref22, key) => {
		if (false) {
			return false;
		}
		if (key && isTemplateRefKey(refs, key)) {
			return false;
		}
		return true;
	};
	if (oldRef != null && oldRef !== ref2) {
		invalidatePendingSetRef(oldRawRef);
		if (isString(oldRef)) {
			refs[oldRef] = null;
			if (canSetSetupRef(oldRef)) {
				setupState[oldRef] = null;
			}
		} else if (isRef2(oldRef)) {
			const oldRawRefAtom = oldRawRef;
			if (canSetRef(oldRef, oldRawRefAtom.k)) {
				oldRef.value = null;
			}
			if (oldRawRefAtom.k) refs[oldRawRefAtom.k] = null;
		}
	}
	if (isFunction(ref2)) {
		callWithErrorHandling(ref2, owner, 12, [value, refs]);
	} else {
		const _isString = isString(ref2);
		const _isRef = isRef2(ref2);
		if (_isString || _isRef) {
			const doSet = () => {
				if (rawRef.f) {
					const existing = _isString
						? canSetSetupRef(ref2)
							? setupState[ref2]
							: refs[ref2]
						: canSetRef(ref2) || !rawRef.k
							? ref2.value
							: refs[rawRef.k];
					if (isUnmount) {
						isArray(existing) && remove(existing, refValue);
					} else {
						if (!isArray(existing)) {
							if (_isString) {
								refs[ref2] = [refValue];
								if (canSetSetupRef(ref2)) {
									setupState[ref2] = refs[ref2];
								}
							} else {
								const newVal = [refValue];
								if (canSetRef(ref2, rawRef.k)) {
									ref2.value = newVal;
								}
								if (rawRef.k) refs[rawRef.k] = newVal;
							}
						} else if (!existing.includes(refValue)) {
							existing.push(refValue);
						}
					}
				} else if (_isString) {
					refs[ref2] = value;
					if (canSetSetupRef(ref2)) {
						setupState[ref2] = value;
					}
				} else if (_isRef) {
					if (canSetRef(ref2, rawRef.k)) {
						ref2.value = value;
					}
					if (rawRef.k) refs[rawRef.k] = value;
				} else if (false) {
					warn$1("Invalid template ref type:", ref2, `(${typeof ref2})`);
				}
			};
			if (value) {
				const job = () => {
					doSet();
					pendingSetRefMap.delete(rawRef);
				};
				job.id = -1;
				pendingSetRefMap.set(rawRef, job);
				queuePostRenderEffect(job, parentSuspense);
			} else {
				invalidatePendingSetRef(rawRef);
				doSet();
			}
		} else if (false) {
			warn$1("Invalid template ref type:", ref2, `(${typeof ref2})`);
		}
	}
});
/** @line 1894 */
(function Nn(e, t, n, s, r = !1) {
	if (H(e)) {
		e.forEach((b, L) => Nn(b, t && (H(t) ? t[L] : t), n, s, r));
		return;
	}
	if (Et(s) && !r) {
		s.shapeFlag & 512 &&
			s.type.__asyncResolved &&
			s.component.subTree.component &&
			Nn(e, t, n, s.component.subTree);
		return;
	}
	let o = s.shapeFlag & 4 ? as(s.component) : s.el,
		i = r ? null : o,
		{ i: c, r: l } = e,
		u = t && t.r,
		f = c.refs === Z ? (c.refs = {}) : c.refs,
		a = c.setupState,
		g = q(a),
		y = a === Z ? Tr : (b) => (Yi(f, b) ? !1 : Q(g, b)),
		m = (b, L) => !(L && Yi(f, L));
	if (u != null && u !== l) {
		if ((Gi(t), ne(u))) ((f[u] = null), y(u) && (a[u] = null));
		else if (ue(u)) {
			let b = t;
			(m(u, b.k) && (u.value = null), b.k && (f[b.k] = null));
		}
	}
	if (K(l)) cn(l, c, 12, [i, f]);
	else {
		let b = ne(l),
			L = ue(l);
		if (b || L) {
			let U = () => {
				if (e.f) {
					let O = b ? (y(l) ? a[l] : f[l]) : m(l) || !e.k ? l.value : f[e.k];
					if (r) H(O) && An(O, o);
					else if (H(O)) O.includes(o) || O.push(o);
					else if (b) ((f[l] = [o]), y(l) && (a[l] = f[l]));
					else {
						let h = [o];
						(m(l, e.k) && (l.value = h), e.k && (f[e.k] = h));
					}
				} else
					b
						? ((f[l] = i), y(l) && (a[l] = i))
						: L && (m(l, e.k) && (l.value = i), e.k && (f[e.k] = i));
			};
			if (i) {
				let O = () => {
					(U(), js.delete(e));
				};
				((O.id = -1), js.set(e, O), ge(O, n));
			} else (Gi(e), U());
		}
	}
});
/** @line 1894 */
(function rE(e, t, n, r, l = !1) {
	if (A(e)) return void e.forEach((e, i) => rE(e, t && (A(t) ? t[i] : t), n, r, l));
	if (rB(r) && !l) {
		512 & r.shapeFlag &&
			r.type.__asyncResolved &&
			r.component.subTree.component &&
			rE(e, t, n, r.component.subTree);
		return;
	}
	let i = 4 & r.shapeFlag ? op(r.component) : r.el,
		o = l ? null : i,
		{ i: s, r: a } = e,
		u = t && t.r,
		c = s.refs === y ? (s.refs = {}) : s.refs,
		f = s.setupState,
		d = tU(f),
		p = f === y ? E : (e) => !rb(c, e) && w(d, e),
		h = (e, t) => !(t && rb(c, t));
	if (
		(null != u &&
			u !== a &&
			(rT(t),
			V(u)
				? ((c[u] = null), p(u) && (f[u] = null))
				: tH(u) && (h(u, t.k) && (u.value = null), t.k && (c[t.k] = null))),
		I(a))
	)
		na(a, s, 12, [o, c]);
	else {
		let t = V(a),
			r = tH(a);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? (p(a) ? f[a] : c[a]) : h(a) || !e.k ? a.value : c[e.k];
					if (l) A(n) && O(n, i);
					else if (A(n)) n.includes(i) || n.push(i);
					else if (t) ((c[a] = [i]), p(a) && (f[a] = c[a]));
					else {
						let t = [i];
						(h(a, e.k) && (a.value = t), e.k && (c[e.k] = t));
					}
				} else
					t
						? ((c[a] = o), p(a) && (f[a] = o))
						: r && (h(a, e.k) && (a.value = o), e.k && (c[e.k] = o));
			};
			if (o) {
				let t = () => {
					(s(), rS.delete(e));
				};
				((t.id = -1), rS.set(e, t), ia(t, n));
			} else (rT(e), s());
		}
	}
});
/** @line 1926 */
(key) => {
	if (false) {
		if (hasOwn(rawSetupState, key) && !isRef2(rawSetupState[key])) {
			warn$1(
				`Template ref "${key}" used on a non-ref value. It will not work in the production build.`,
			);
		}
		if (knownTemplateRefs.has(rawSetupState[key])) {
			return false;
		}
	}
	if (isTemplateRefKey(refs, key)) {
		return false;
	}
	return hasOwn(rawSetupState, key);
};
/** @line 1972 */
() => {
	if (rawRef.f) {
		const existing = _isString
			? canSetSetupRef(ref2)
				? setupState[ref2]
				: refs[ref2]
			: canSetRef(ref2) || !rawRef.k
				? ref2.value
				: refs[rawRef.k];
		if (isUnmount) {
			isArray(existing) && remove(existing, refValue);
		} else {
			if (!isArray(existing)) {
				if (_isString) {
					refs[ref2] = [refValue];
					if (canSetSetupRef(ref2)) {
						setupState[ref2] = refs[ref2];
					}
				} else {
					const newVal = [refValue];
					if (canSetRef(ref2, rawRef.k)) {
						ref2.value = newVal;
					}
					if (rawRef.k) refs[rawRef.k] = newVal;
				}
			} else if (!existing.includes(refValue)) {
				existing.push(refValue);
			}
		}
	} else if (_isString) {
		refs[ref2] = value;
		if (canSetSetupRef(ref2)) {
			setupState[ref2] = value;
		}
	} else if (_isRef) {
		if (canSetRef(ref2, rawRef.k)) {
			ref2.value = value;
		}
		if (rawRef.k) refs[rawRef.k] = value;
	} else if (false) {
		warn$1("Invalid template ref type:", ref2, `(${typeof ref2})`);
	}
};
/** @line 1972 */
() => {
	if (e.f) {
		let O = b ? (y(l) ? a[l] : f[l]) : m(l) || !e.k ? l.value : f[e.k];
		if (r) H(O) && An(O, o);
		else if (H(O)) O.includes(o) || O.push(o);
		else if (b) ((f[l] = [o]), y(l) && (a[l] = f[l]));
		else {
			let h = [o];
			(m(l, e.k) && (l.value = h), e.k && (f[e.k] = h));
		}
	} else
		b ? ((f[l] = i), y(l) && (a[l] = i)) : L && (m(l, e.k) && (l.value = i), e.k && (f[e.k] = i));
};
/** @line 2044 */
(container) => {
	if (container.nodeType !== 1) return void 0;
	if (isSVGContainer(container)) return "svg";
	if (isMathMLContainer(container)) return "mathml";
	return void 0;
};
/** @line 2044 */
(e) => {
	if (1 === e.nodeType) {
		if (e.namespaceURI.includes("svg") && "foreignObject" !== e.tagName) return "svg";
		if (e.namespaceURI.includes("MathML")) return "mathml";
	}
};
/** @line 2051 */
(function createHydrationFunctions(rendererInternals) {
	const {
		mt: mountComponent,
		p: patch,
		o: {
			patchProp: patchProp2,
			createText,
			nextSibling,
			parentNode,
			remove: remove2,
			insert,
			createComment,
		},
	} = rendererInternals;
	const hydrate2 = (vnode, container) => {
		const minUid = vnode.component ? vnode.component.uid : getNextUid();
		flushOnAppMount(() => {
			if (!container.hasChildNodes()) {
				__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
					warn$1(
						`Attempting to hydrate existing markup but container is empty. Performing full mount instead.`,
					);
				patch(null, vnode, container);
			} else {
				hydrateNode(container.firstChild, vnode, null, null, null);
			}
			container._vnode = vnode;
		}, minUid);
	};
	const hydrateNode = (
		node,
		vnode,
		parentComponent,
		parentSuspense,
		slotScopeIds,
		optimized = false,
	) => {
		optimized = optimized || !!vnode.dynamicChildren;
		const isFragmentStart = isComment(node) && node.data === "[";
		const onMismatch = () =>
			handleMismatch(node, vnode, parentComponent, parentSuspense, slotScopeIds, isFragmentStart);
		const { type, ref: ref2, shapeFlag, patchFlag } = vnode;
		let domType = node.nodeType;
		vnode.el = node;
		if (__VUE_PROD_DEVTOOLS__) {
			def(node, "__vnode", vnode, true);
			def(node, "__vueParentComponent", parentComponent, true);
		}
		if (patchFlag === -2) {
			optimized = false;
			vnode.dynamicChildren = null;
		}
		let nextNode = null;
		switch (type) {
			case Text:
				if (domType !== 3) {
					if (vnode.children === "") {
						insert((vnode.el = createText("")), parentNode(node), node);
						nextNode = node;
					} else {
						nextNode = onMismatch();
					}
				} else {
					if (node.data !== vnode.children) {
						__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
							warn$1(
								`Hydration text mismatch in`,
								node.parentNode,
								`
  - rendered on server: ${JSON.stringify(node.data)}
  - expected on client: ${JSON.stringify(vnode.children)}`,
							);
						logMismatchError();
						node.data = vnode.children;
					}
					nextNode = nextSibling(node);
				}
				break;
			case Comment:
				if (isTemplateNode(node)) {
					nextNode = nextSibling(node);
					replaceNode((vnode.el = node.content.firstChild), node, parentComponent);
				} else if (domType !== 8 || isFragmentStart) {
					nextNode = onMismatch();
				} else {
					nextNode = nextSibling(node);
				}
				break;
			case Static:
				if (isFragmentStart) {
					node = nextSibling(node);
					domType = node.nodeType;
				}
				if (domType === 1 || domType === 3) {
					nextNode = node;
					const needToAdoptContent = !vnode.children.length;
					for (let i = 0; i < vnode.staticCount; i++) {
						if (needToAdoptContent)
							vnode.children += nextNode.nodeType === 1 ? nextNode.outerHTML : nextNode.data;
						if (i === vnode.staticCount - 1) {
							vnode.anchor = nextNode;
						}
						nextNode = nextSibling(nextNode);
					}
					return isFragmentStart ? nextSibling(nextNode) : nextNode;
				} else {
					nextNode = onMismatch();
				}
				break;
			case Fragment:
				if (!isFragmentStart) {
					nextNode = onMismatch();
				} else {
					nextNode = hydrateFragment(
						node,
						vnode,
						parentComponent,
						parentSuspense,
						slotScopeIds,
						optimized,
					);
				}
				break;
			default:
				if (shapeFlag & 1) {
					if (
						(domType !== 1 || vnode.type.toLowerCase() !== node.tagName.toLowerCase()) &&
						!isTemplateNode(node)
					) {
						nextNode = onMismatch();
					} else {
						nextNode = hydrateElement(
							node,
							vnode,
							parentComponent,
							parentSuspense,
							slotScopeIds,
							optimized,
						);
					}
				} else if (shapeFlag & 6) {
					vnode.slotScopeIds = slotScopeIds;
					const container = parentNode(node);
					if (isFragmentStart) {
						nextNode = locateClosingAnchor(node);
					} else if (isComment(node) && node.data === "teleport start") {
						nextNode = locateClosingAnchor(node, node.data, "teleport end");
					} else {
						nextNode = nextSibling(node);
					}
					mountComponent(
						vnode,
						container,
						null,
						parentComponent,
						parentSuspense,
						getContainerType(container),
						optimized,
					);
					if ((isAsyncWrapper(vnode) || vnode.component.asyncDep) && !vnode.component.subTree) {
						let subTree;
						if (isFragmentStart) {
							subTree = createVNode(Static);
							subTree.anchor = nextNode ? nextNode.previousSibling : container.lastChild;
						} else {
							subTree =
								node.nodeType === 3
									? createTextVNode("")
									: createVNode(node.nodeType === 8 ? Comment : "div");
						}
						subTree.el = node;
						vnode.component.subTree = subTree;
					}
				} else if (shapeFlag & 64) {
					if (domType !== 8) {
						nextNode = onMismatch();
					} else {
						nextNode = vnode.type.hydrate(
							node,
							vnode,
							parentComponent,
							parentSuspense,
							slotScopeIds,
							optimized,
							rendererInternals,
							hydrateChildren,
						);
					}
				} else if (shapeFlag & 128) {
					nextNode = vnode.type.hydrate(
						node,
						vnode,
						parentComponent,
						parentSuspense,
						getContainerType(parentNode(node)),
						slotScopeIds,
						optimized,
						rendererInternals,
						hydrateNode,
					);
				} else if (__VUE_PROD_HYDRATION_MISMATCH_DETAILS__) {
					warn$1("Invalid HostVNode type:", type, `(${typeof type})`);
				}
		}
		if (ref2 != null) {
			setRef(ref2, null, parentSuspense, vnode);
		}
		return nextNode;
	};
	const hydrateElement = (el, vnode, parentComponent, parentSuspense, slotScopeIds, optimized) => {
		optimized = optimized || !!vnode.dynamicChildren;
		const { type, dynamicProps, props, patchFlag, shapeFlag, dirs, transition } = vnode;
		const forcePatch = type === "input" || type === "option";
		const hasDynamicProps = !!dynamicProps;
		if (
			forcePatch ||
			hasDynamicProps ||
			patchFlag !== -1 ||
			(transition && type !== "template" && isTemplateNode(el))
		) {
			if (dirs) {
				invokeDirectiveHook(vnode, null, parentComponent, "created");
			}
			let needCallTransitionHooks = false;
			if (isTemplateNode(el)) {
				needCallTransitionHooks =
					needTransition(
						null,
						// no need check parentSuspense in hydration
						transition,
					) &&
					parentComponent &&
					parentComponent.vnode.props &&
					parentComponent.vnode.props.appear;
				const content = el.content.firstChild;
				if (needCallTransitionHooks) {
					const cls = content.getAttribute("class");
					if (cls) content.$cls = cls;
					transition.beforeEnter(content);
				}
				replaceNode(content, el, parentComponent);
				vnode.el = el = content;
			}
			if (
				shapeFlag & 16 && // skip if element has innerHTML / textContent
				!(props && (props.innerHTML || props.textContent))
			) {
				let next = hydrateChildren(
					el.firstChild,
					vnode,
					el,
					parentComponent,
					parentSuspense,
					slotScopeIds,
					optimized,
				);
				if (
					next &&
					!isMismatchAllowed(
						el,
						1,
						/* CHILDREN */
					)
				) {
					__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
						warn$1(
							`Hydration children mismatch on`,
							el,
							`
Server rendered element contains more child nodes than client vdom.`,
						);
					logMismatchError();
				}
				while (next) {
					const cur = next;
					next = next.nextSibling;
					remove2(cur);
				}
			} else if (shapeFlag & 8) {
				let clientText = vnode.children;
				if (clientText[0] === "\n" && (el.tagName === "PRE" || el.tagName === "TEXTAREA")) {
					clientText = clientText.slice(1);
				}
				const { textContent } = el;
				if (
					textContent !== clientText && // innerHTML normalize \r\n or \r into a single \n in the DOM
					textContent !== clientText.replace(/\r\n|\r/g, "\n")
				) {
					if (
						!isMismatchAllowed(
							el,
							0,
							/* TEXT */
						)
					) {
						__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
							warn$1(
								`Hydration text content mismatch on`,
								el,
								`
  - rendered on server: ${textContent}
  - expected on client: ${clientText}`,
							);
						logMismatchError();
					}
					el.textContent = vnode.children;
				}
			}
			if (props) {
				if (
					__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ ||
					forcePatch ||
					hasDynamicProps ||
					!optimized ||
					patchFlag & (16 | 32)
				) {
					const isCustomElement = el.tagName.includes("-");
					const namespace = el.namespaceURI.includes("svg")
						? "svg"
						: el.namespaceURI.includes("MathML")
							? "mathml"
							: void 0;
					for (const key in props) {
						if (
							__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ && // #11189 skip if this node has directives that have created hooks
							// as it could have mutated the DOM in any possible way
							!(dirs && dirs.some((d) => d.dir.created)) &&
							propHasMismatch(el, key, props[key], vnode, parentComponent)
						) {
							logMismatchError();
						}
						if (
							(forcePatch && (key.endsWith("value") || key === "indeterminate")) ||
							(isOn(key) && !isReservedProp(key)) || // force hydrate v-bind with .prop modifiers
							key[0] === "." ||
							(isCustomElement && !isReservedProp(key)) ||
							(dynamicProps && dynamicProps.includes(key))
						) {
							if (
								isUnchangedResourceProp(el, key, props[key]) ||
								isUnchangedContentProp(el, key, props[key])
							) {
								continue;
							}
							patchProp2(el, key, null, props[key], namespace, parentComponent);
						}
					}
				} else if (props.onClick) {
					patchProp2(el, "onClick", null, props.onClick, void 0, parentComponent);
				} else if (patchFlag & 4 && isReactive(props.style)) {
					for (const key in props.style) props.style[key];
				}
			}
			let vnodeHooks;
			if ((vnodeHooks = props && props.onVnodeBeforeMount)) {
				invokeVNodeHook(vnodeHooks, parentComponent, vnode);
			}
			if (dirs) {
				invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
			}
			if ((vnodeHooks = props && props.onVnodeMounted) || dirs || needCallTransitionHooks) {
				queueEffectWithSuspense(() => {
					vnodeHooks && invokeVNodeHook(vnodeHooks, parentComponent, vnode);
					needCallTransitionHooks && transition.enter(el);
					dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
				}, parentSuspense);
			}
		}
		return el.nextSibling;
	};
	const hydrateChildren = (
		node,
		parentVNode,
		container,
		parentComponent,
		parentSuspense,
		slotScopeIds,
		optimized,
		anchor,
	) => {
		optimized = optimized || !!parentVNode.dynamicChildren;
		const children = parentVNode.children;
		const l = children.length;
		const isFragment = parentVNode.type === Fragment;
		let hasCheckedMismatch = false;
		for (let i = 0; i < l; i++) {
			const vnode = (children[i] = optimized
				? cloneIfMounted(children[i])
				: normalizeVNode(children[i]));
			const isText = vnode.type === Text;
			if (isFragment && node && isComment(node) && node.data === "]") {
				anchor = node;
			}
			if (node && node !== anchor) {
				if (isText && !optimized) {
					if (i + 1 < l && normalizeVNode(children[i + 1]).type === Text) {
						insert(
							createText(node.data.slice(vnode.children.length)),
							container,
							nextSibling(node),
						);
						node.data = vnode.children;
					}
				}
				node = hydrateNode(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized);
			} else if (isText && !vnode.children) {
				insert((vnode.el = createText("")), container, anchor);
			} else {
				if (!hasCheckedMismatch) {
					hasCheckedMismatch = true;
					if (
						!isMismatchAllowed(
							container,
							1,
							/* CHILDREN */
						)
					) {
						__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
							warn$1(
								`Hydration children mismatch on`,
								container,
								`
Server rendered element contains fewer child nodes than client vdom.`,
							);
						logMismatchError();
					}
				}
				patch(
					null,
					vnode,
					container,
					anchor,
					parentComponent,
					parentSuspense,
					getContainerType(container),
					slotScopeIds,
				);
			}
		}
		return node;
	};
	const hydrateFragment = (
		node,
		vnode,
		parentComponent,
		parentSuspense,
		slotScopeIds,
		optimized,
	) => {
		const { slotScopeIds: fragmentSlotScopeIds } = vnode;
		if (fragmentSlotScopeIds) {
			slotScopeIds = slotScopeIds
				? slotScopeIds.concat(fragmentSlotScopeIds)
				: fragmentSlotScopeIds;
		}
		const container = parentNode(node);
		const next = hydrateChildren(
			nextSibling(node),
			vnode,
			container,
			parentComponent,
			parentSuspense,
			slotScopeIds,
			optimized,
		);
		if (next && isComment(next) && next.data === "]") {
			return nextSibling((vnode.anchor = next));
		} else {
			if (
				!isMismatchAllowed(
					container,
					1,
					/* CHILDREN */
				)
			) {
				logMismatchError();
			}
			insert((vnode.anchor = createComment(`]`)), container, next);
			return next;
		}
	};
	const handleMismatch = (
		node,
		vnode,
		parentComponent,
		parentSuspense,
		slotScopeIds,
		isFragment,
	) => {
		if (!isNodeMismatchAllowed(node, vnode)) {
			__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
				warn$1(
					`Hydration node mismatch:
- rendered on server:`,
					node,
					node.nodeType === 3
						? `(text)`
						: isComment(node) && node.data === "["
							? `(start of fragment)`
							: ``,
					`
- expected on client:`,
					vnode.type,
				);
			logMismatchError();
		}
		vnode.el = null;
		if (isFragment) {
			const end = locateClosingAnchor(node);
			while (true) {
				const next2 = nextSibling(node);
				if (next2 && next2 !== end) {
					remove2(next2);
				} else {
					break;
				}
			}
		}
		const next = nextSibling(node);
		const container = parentNode(node);
		remove2(node);
		patch(
			null,
			vnode,
			container,
			next,
			parentComponent,
			parentSuspense,
			getContainerType(container),
			slotScopeIds,
		);
		if (parentComponent && parentComponent.vnode.el === node) {
			parentComponent.vnode.el = vnode.el;
			updateHOCHostEl(parentComponent, vnode.el);
		}
		return next;
	};
	const locateClosingAnchor = (node, open = "[", close = "]") => {
		let match = 0;
		while (node) {
			node = nextSibling(node);
			if (node && isComment(node)) {
				if (node.data === open) match++;
				if (node.data === close) {
					if (match === 0) {
						return nextSibling(node);
					} else {
						match--;
					}
				}
			}
		}
		return node;
	};
	const replaceNode = (newNode, oldNode, parentComponent) => {
		const parentNode2 = oldNode.parentNode;
		if (parentNode2) {
			parentNode2.replaceChild(newNode, oldNode);
		}
		let parent = parentComponent;
		while (parent) {
			if (parent.vnode.el === oldNode) {
				parent.vnode.el = parent.subTree.el = newNode;
			}
			parent = parent.parent;
		}
	};
	const isTemplateNode = (node) => {
		return node.nodeType === 1 && node.tagName === "TEMPLATE";
	};
	return [hydrate2, hydrateNode];
});
/** @line 2051 */
(function Tu(e) {
	let {
			mt: t,
			p: n,
			o: {
				patchProp: s,
				createText: r,
				nextSibling: o,
				parentNode: i,
				remove: c,
				insert: l,
				createComment: u,
			},
		} = e,
		f = (h, E) => {
			let _ = h.component ? h.component.uid : ol();
			fc(() => {
				(E.hasChildNodes()
					? a(E.firstChild, h, null, null, null)
					: (__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
							ot(
								"Attempting to hydrate existing markup but container is empty. Performing full mount instead.",
							),
						n(null, h, E)),
					(E._vnode = h));
			}, _);
		},
		a = (h, E, _, A, N, w = !1) => {
			w = w || !!E.dynamicChildren;
			let V = $t(h) && h.data === "[",
				I = () => b(h, E, _, A, N, V),
				{ type: P, ref: C, shapeFlag: W, patchFlag: Y } = E,
				J = h.nodeType;
			((E.el = h),
				__VUE_PROD_DEVTOOLS__ && (Vt(h, "__vnode", E, !0), Vt(h, "__vueParentComponent", _, !0)),
				Y === -2 && ((w = !1), (E.dynamicChildren = null)));
			let F = null;
			switch (P) {
				case yt:
					J !== 3
						? E.children === ""
							? (l((E.el = r("")), i(h), h), (F = h))
							: (F = I())
						: (h.data !== E.children &&
								(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
									ot(
										"Hydration text mismatch in",
										h.parentNode,
										`
  - rendered on server: ${JSON.stringify(h.data)}
  - expected on client: ${JSON.stringify(E.children)}`,
									),
								Xt(),
								(h.data = E.children)),
							(F = o(h)));
					break;
				case he:
					O(h)
						? ((F = o(h)), U((E.el = h.content.firstChild), h, _))
						: J !== 8 || V
							? (F = I())
							: (F = o(h));
					break;
				case nt:
					if ((V && ((h = o(h)), (J = h.nodeType)), J === 1 || J === 3)) {
						F = h;
						let X = !E.children.length;
						for (let G = 0; G < E.staticCount; G++)
							(X && (E.children += F.nodeType === 1 ? F.outerHTML : F.data),
								G === E.staticCount - 1 && (E.anchor = F),
								(F = o(F)));
						return V ? o(F) : F;
					} else F = I();
					break;
				case de:
					V ? (F = m(h, E, _, A, N, w)) : (F = I());
					break;
				default:
					if (W & 1)
						(J !== 1 || E.type.toLowerCase() !== h.tagName.toLowerCase()) && !O(h)
							? (F = I())
							: (F = g(h, E, _, A, N, w));
					else if (W & 6) {
						E.slotScopeIds = N;
						let X = i(h);
						if (
							(V
								? (F = L(h))
								: $t(h) && h.data === "teleport start"
									? (F = L(h, h.data, "teleport end"))
									: (F = o(h)),
							t(E, X, null, _, A, Ps(X), w),
							(Et(E) || E.component.asyncDep) && !E.component.subTree)
						) {
							let G;
							(V
								? ((G = fe(nt)), (G.anchor = F ? F.previousSibling : X.lastChild))
								: (G = h.nodeType === 3 ? Vo("") : fe(h.nodeType === 8 ? he : "div")),
								(G.el = h),
								(E.component.subTree = G));
						}
					} else
						W & 64
							? J !== 8
								? (F = I())
								: (F = E.type.hydrate(h, E, _, A, N, w, e, y))
							: W & 128
								? (F = E.type.hydrate(h, E, _, A, Ps(i(h)), N, w, e, a))
								: __VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
									ot("Invalid HostVNode type:", P, `(${typeof P})`);
			}
			return (C != null && Nn(C, null, A, E), F);
		},
		g = (h, E, _, A, N, w) => {
			w = w || !!E.dynamicChildren;
			let {
					type: V,
					dynamicProps: I,
					props: P,
					patchFlag: C,
					shapeFlag: W,
					dirs: Y,
					transition: J,
				} = E,
				F = V === "input" || V === "option",
				X = !!I;
			if (F || X || C !== -1 || (J && V !== "template" && O(h))) {
				Y && it(E, null, _, "created");
				let G = !1;
				if (O(h)) {
					G = qc(null, J) && _ && _.vnode.props && _.vnode.props.appear;
					let se = h.content.firstChild;
					if (G) {
						let ve = se.getAttribute("class");
						(ve && (se.$cls = ve), J.beforeEnter(se));
					}
					(U(se, h, _), (E.el = h = se));
				}
				if (W & 16 && !(P && (P.innerHTML || P.textContent))) {
					let se = y(h.firstChild, E, h, _, A, N, w);
					for (
						se &&
						!vn(h, 1) &&
						(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
							ot(
								"Hydration children mismatch on",
								h,
								`
Server rendered element contains more child nodes than client vdom.`,
							),
						Xt());
						se;
					) {
						let ve = se;
						((se = se.nextSibling), c(ve));
					}
				} else if (W & 8) {
					let se = E.children;
					se[0] ===
						`
` &&
						(h.tagName === "PRE" || h.tagName === "TEXTAREA") &&
						(se = se.slice(1));
					let { textContent: ve } = h;
					ve !== se &&
						ve !==
							se.replace(
								/\r\n|\r/g,
								`
`,
							) &&
						(vn(h, 0) ||
							(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
								ot(
									"Hydration text content mismatch on",
									h,
									`
  - rendered on server: ${ve}
  - expected on client: ${se}`,
								),
							Xt()),
						(h.textContent = E.children));
				}
				if (P) {
					if (__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ || F || X || !w || C & 48) {
						let se = h.tagName.includes("-"),
							ve = h.namespaceURI.includes("svg")
								? "svg"
								: h.namespaceURI.includes("MathML")
									? "mathml"
									: void 0;
						for (let ae in P)
							if (
								(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
									!(Y && Y.some((Ae) => Ae.dir.created)) &&
									Vu(h, ae, P[ae], E, _) &&
									Xt(),
								(F && (ae.endsWith("value") || ae === "indeterminate")) ||
									(jt(ae) && !St(ae)) ||
									ae[0] === "." ||
									(se && !St(ae)) ||
									(I && I.includes(ae)))
							) {
								if (Du(h, ae, P[ae]) || Cu(h, ae, P[ae])) continue;
								s(h, ae, null, P[ae], ve, _);
							}
					} else if (P.onClick) s(h, "onClick", null, P.onClick, void 0, _);
					else if (C & 4 && Me(P.style)) for (let se in P.style) P.style[se];
				}
				let ce;
				((ce = P && P.onVnodeBeforeMount) && $e(ce, _, E),
					Y && it(E, null, _, "beforeMount"),
					((ce = P && P.onVnodeMounted) || Y || G) &&
						Gs(() => {
							(ce && $e(ce, _, E), G && J.enter(h), Y && it(E, null, _, "mounted"));
						}, A));
			}
			return h.nextSibling;
		},
		y = (h, E, _, A, N, w, V, I) => {
			V = V || !!E.dynamicChildren;
			let P = E.children,
				C = P.length,
				W = E.type === de,
				Y = !1;
			for (let J = 0; J < C; J++) {
				let F = (P[J] = V ? et(P[J]) : Le(P[J])),
					X = F.type === yt;
				(W && h && $t(h) && h.data === "]" && (I = h),
					h && h !== I
						? (X &&
								!V &&
								J + 1 < C &&
								Le(P[J + 1]).type === yt &&
								(l(r(h.data.slice(F.children.length)), _, o(h)), (h.data = F.children)),
							(h = a(h, F, A, N, w, V)))
						: X && !F.children
							? l((F.el = r("")), _, I)
							: (Y ||
									((Y = !0),
									vn(_, 1) ||
										(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
											ot(
												"Hydration children mismatch on",
												_,
												`
Server rendered element contains fewer child nodes than client vdom.`,
											),
										Xt())),
								n(null, F, _, I, A, N, Ps(_), w)));
			}
			return h;
		},
		m = (h, E, _, A, N, w) => {
			let { slotScopeIds: V } = E;
			V && (N = N ? N.concat(V) : V);
			let I = i(h),
				P = y(o(h), E, I, _, A, N, w);
			return P && $t(P) && P.data === "]"
				? o((E.anchor = P))
				: (vn(I, 1) || Xt(), l((E.anchor = u("]")), I, P), P);
		},
		b = (h, E, _, A, N, w) => {
			if (
				(Ru(h, E) ||
					(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
						ot(
							`Hydration node mismatch:
- rendered on server:`,
							h,
							h.nodeType === 3 ? "(text)" : $t(h) && h.data === "[" ? "(start of fragment)" : "",
							`
- expected on client:`,
							E.type,
						),
					Xt()),
				(E.el = null),
				w)
			) {
				let P = L(h);
				for (;;) {
					let C = o(h);
					if (C && C !== P) c(C);
					else break;
				}
			}
			let V = o(h),
				I = i(h);
			return (
				c(h),
				n(null, E, I, V, _, A, Ps(I), N),
				_ && _.vnode.el === h && ((_.vnode.el = E.el), ur(_, E.el)),
				V
			);
		},
		L = (h, E = "[", _ = "]") => {
			let A = 0;
			for (; h;)
				if (((h = o(h)), h && $t(h) && (h.data === E && A++, h.data === _))) {
					if (A === 0) return o(h);
					A--;
				}
			return h;
		},
		U = (h, E, _) => {
			let A = E.parentNode;
			A && A.replaceChild(h, E);
			let N = _;
			for (; N;) (N.vnode.el === E && (N.vnode.el = N.subTree.el = h), (N = N.parent));
		},
		O = (h) => h.nodeType === 1 && h.tagName === "TEMPLATE";
	return [f, a];
});
/** @line 2065 */
(vnode, container) => {
	const minUid = vnode.component ? vnode.component.uid : getNextUid();
	flushOnAppMount(() => {
		if (!container.hasChildNodes()) {
			__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
				warn$1(
					`Attempting to hydrate existing markup but container is empty. Performing full mount instead.`,
				);
			patch(null, vnode, container);
		} else {
			hydrateNode(container.firstChild, vnode, null, null, null);
		}
		container._vnode = vnode;
	}, minUid);
};
/** @line 2065 */
(h, E) => {
	let _ = h.component ? h.component.uid : ol();
	fc(() => {
		(E.hasChildNodes()
			? a(E.firstChild, h, null, null, null)
			: (__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
					ot(
						"Attempting to hydrate existing markup but container is empty. Performing full mount instead.",
					),
				n(null, h, E)),
			(E._vnode = h));
	}, _);
};
/** @line 2065 */
(e, t) => {
	nk(
		() => {
			(t.hasChildNodes()
				? c(t.firstChild, e, null, null, null)
				: (__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
						ni(
							"Attempting to hydrate existing markup but container is empty. Performing full mount instead.",
						),
					n(null, e, t)),
				(t._vnode = e));
		},
		e.component ? e.component.uid : i5,
	);
};
/** @line 2067 */
() => {
	if (!container.hasChildNodes()) {
		__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
			warn$1(
				`Attempting to hydrate existing markup but container is empty. Performing full mount instead.`,
			);
		patch(null, vnode, container);
	} else {
		hydrateNode(container.firstChild, vnode, null, null, null);
	}
	container._vnode = vnode;
};
/** @line 2067 */
() => {
	(E.hasChildNodes()
		? a(E.firstChild, h, null, null, null)
		: (__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
				ot(
					"Attempting to hydrate existing markup but container is empty. Performing full mount instead.",
				),
			n(null, h, E)),
		(E._vnode = h));
};
/** @line 2079 */
(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized = false) => {
	optimized = optimized || !!vnode.dynamicChildren;
	const isFragmentStart = isComment(node) && node.data === "[";
	const onMismatch = () =>
		handleMismatch(node, vnode, parentComponent, parentSuspense, slotScopeIds, isFragmentStart);
	const { type, ref: ref2, shapeFlag, patchFlag } = vnode;
	let domType = node.nodeType;
	vnode.el = node;
	if (__VUE_PROD_DEVTOOLS__) {
		def(node, "__vnode", vnode, true);
		def(node, "__vueParentComponent", parentComponent, true);
	}
	if (patchFlag === -2) {
		optimized = false;
		vnode.dynamicChildren = null;
	}
	let nextNode = null;
	switch (type) {
		case Text:
			if (domType !== 3) {
				if (vnode.children === "") {
					insert((vnode.el = createText("")), parentNode(node), node);
					nextNode = node;
				} else {
					nextNode = onMismatch();
				}
			} else {
				if (node.data !== vnode.children) {
					__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
						warn$1(
							`Hydration text mismatch in`,
							node.parentNode,
							`
  - rendered on server: ${JSON.stringify(node.data)}
  - expected on client: ${JSON.stringify(vnode.children)}`,
						);
					logMismatchError();
					node.data = vnode.children;
				}
				nextNode = nextSibling(node);
			}
			break;
		case Comment:
			if (isTemplateNode(node)) {
				nextNode = nextSibling(node);
				replaceNode((vnode.el = node.content.firstChild), node, parentComponent);
			} else if (domType !== 8 || isFragmentStart) {
				nextNode = onMismatch();
			} else {
				nextNode = nextSibling(node);
			}
			break;
		case Static:
			if (isFragmentStart) {
				node = nextSibling(node);
				domType = node.nodeType;
			}
			if (domType === 1 || domType === 3) {
				nextNode = node;
				const needToAdoptContent = !vnode.children.length;
				for (let i = 0; i < vnode.staticCount; i++) {
					if (needToAdoptContent)
						vnode.children += nextNode.nodeType === 1 ? nextNode.outerHTML : nextNode.data;
					if (i === vnode.staticCount - 1) {
						vnode.anchor = nextNode;
					}
					nextNode = nextSibling(nextNode);
				}
				return isFragmentStart ? nextSibling(nextNode) : nextNode;
			} else {
				nextNode = onMismatch();
			}
			break;
		case Fragment:
			if (!isFragmentStart) {
				nextNode = onMismatch();
			} else {
				nextNode = hydrateFragment(
					node,
					vnode,
					parentComponent,
					parentSuspense,
					slotScopeIds,
					optimized,
				);
			}
			break;
		default:
			if (shapeFlag & 1) {
				if (
					(domType !== 1 || vnode.type.toLowerCase() !== node.tagName.toLowerCase()) &&
					!isTemplateNode(node)
				) {
					nextNode = onMismatch();
				} else {
					nextNode = hydrateElement(
						node,
						vnode,
						parentComponent,
						parentSuspense,
						slotScopeIds,
						optimized,
					);
				}
			} else if (shapeFlag & 6) {
				vnode.slotScopeIds = slotScopeIds;
				const container = parentNode(node);
				if (isFragmentStart) {
					nextNode = locateClosingAnchor(node);
				} else if (isComment(node) && node.data === "teleport start") {
					nextNode = locateClosingAnchor(node, node.data, "teleport end");
				} else {
					nextNode = nextSibling(node);
				}
				mountComponent(
					vnode,
					container,
					null,
					parentComponent,
					parentSuspense,
					getContainerType(container),
					optimized,
				);
				if ((isAsyncWrapper(vnode) || vnode.component.asyncDep) && !vnode.component.subTree) {
					let subTree;
					if (isFragmentStart) {
						subTree = createVNode(Static);
						subTree.anchor = nextNode ? nextNode.previousSibling : container.lastChild;
					} else {
						subTree =
							node.nodeType === 3
								? createTextVNode("")
								: createVNode(node.nodeType === 8 ? Comment : "div");
					}
					subTree.el = node;
					vnode.component.subTree = subTree;
				}
			} else if (shapeFlag & 64) {
				if (domType !== 8) {
					nextNode = onMismatch();
				} else {
					nextNode = vnode.type.hydrate(
						node,
						vnode,
						parentComponent,
						parentSuspense,
						slotScopeIds,
						optimized,
						rendererInternals,
						hydrateChildren,
					);
				}
			} else if (shapeFlag & 128) {
				nextNode = vnode.type.hydrate(
					node,
					vnode,
					parentComponent,
					parentSuspense,
					getContainerType(parentNode(node)),
					slotScopeIds,
					optimized,
					rendererInternals,
					hydrateNode,
				);
			} else if (__VUE_PROD_HYDRATION_MISMATCH_DETAILS__) {
				warn$1("Invalid HostVNode type:", type, `(${typeof type})`);
			}
	}
	if (ref2 != null) {
		setRef(ref2, null, parentSuspense, vnode);
	}
	return nextNode;
};
/** @line 2079 */
(h, E, _, A, N, w = !1) => {
	w = w || !!E.dynamicChildren;
	let V = $t(h) && h.data === "[",
		I = () => b(h, E, _, A, N, V),
		{ type: P, ref: C, shapeFlag: W, patchFlag: Y } = E,
		J = h.nodeType;
	((E.el = h),
		__VUE_PROD_DEVTOOLS__ && (Vt(h, "__vnode", E, !0), Vt(h, "__vueParentComponent", _, !0)),
		Y === -2 && ((w = !1), (E.dynamicChildren = null)));
	let F = null;
	switch (P) {
		case yt:
			J !== 3
				? E.children === ""
					? (l((E.el = r("")), i(h), h), (F = h))
					: (F = I())
				: (h.data !== E.children &&
						(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
							ot(
								"Hydration text mismatch in",
								h.parentNode,
								`
  - rendered on server: ${JSON.stringify(h.data)}
  - expected on client: ${JSON.stringify(E.children)}`,
							),
						Xt(),
						(h.data = E.children)),
					(F = o(h)));
			break;
		case he:
			O(h)
				? ((F = o(h)), U((E.el = h.content.firstChild), h, _))
				: J !== 8 || V
					? (F = I())
					: (F = o(h));
			break;
		case nt:
			if ((V && ((h = o(h)), (J = h.nodeType)), J === 1 || J === 3)) {
				F = h;
				let X = !E.children.length;
				for (let G = 0; G < E.staticCount; G++)
					(X && (E.children += F.nodeType === 1 ? F.outerHTML : F.data),
						G === E.staticCount - 1 && (E.anchor = F),
						(F = o(F)));
				return V ? o(F) : F;
			} else F = I();
			break;
		case de:
			V ? (F = m(h, E, _, A, N, w)) : (F = I());
			break;
		default:
			if (W & 1)
				(J !== 1 || E.type.toLowerCase() !== h.tagName.toLowerCase()) && !O(h)
					? (F = I())
					: (F = g(h, E, _, A, N, w));
			else if (W & 6) {
				E.slotScopeIds = N;
				let X = i(h);
				if (
					(V
						? (F = L(h))
						: $t(h) && h.data === "teleport start"
							? (F = L(h, h.data, "teleport end"))
							: (F = o(h)),
					t(E, X, null, _, A, Ps(X), w),
					(Et(E) || E.component.asyncDep) && !E.component.subTree)
				) {
					let G;
					(V
						? ((G = fe(nt)), (G.anchor = F ? F.previousSibling : X.lastChild))
						: (G = h.nodeType === 3 ? Vo("") : fe(h.nodeType === 8 ? he : "div")),
						(G.el = h),
						(E.component.subTree = G));
				}
			} else
				W & 64
					? J !== 8
						? (F = I())
						: (F = E.type.hydrate(h, E, _, A, N, w, e, y))
					: W & 128
						? (F = E.type.hydrate(h, E, _, A, Ps(i(h)), N, w, e, a))
						: __VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
							ot("Invalid HostVNode type:", P, `(${typeof P})`);
	}
	return (C != null && Nn(C, null, A, E), F);
};
/** @line 2079 */
(n, r, s, u, m, y = !1) => {
	y = y || !!r.dynamicChildren;
	let b = rC(n) && "[" === n.data,
		S = () => h(n, r, s, u, m, b),
		{ type: E, ref: T, shapeFlag: x, patchFlag: k } = r,
		O = n.nodeType;
	((r.el = n),
		__VUE_PROD_DEVTOOLS__ && (Z(n, "__vnode", r, !0), Z(n, "__vueParentComponent", s, !0)),
		-2 === k && ((y = !1), (r.dynamicChildren = null)));
	let C = null;
	switch (E) {
		case iP:
			3 !== O
				? "" === r.children
					? (a((r.el = l("")), o(n), n), (C = n))
					: (C = S())
				: (n.data !== r.children &&
						(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
							ni(
								"Hydration text mismatch in",
								n.parentNode,
								`
  - rendered on server: ${JSON.stringify(n.data)}
  - expected on client: ${JSON.stringify(r.children)}`,
							),
						rk(),
						(n.data = r.children)),
					(C = i(n)));
			break;
		case iN:
			g(n) ? ((C = i(n)), v((r.el = n.content.firstChild), n, s)) : (C = 8 !== O || b ? S() : i(n));
			break;
		case iI:
			if ((b && (O = (n = i(n)).nodeType), 1 === O || 3 === O)) {
				C = n;
				let e = !r.children.length;
				for (let t = 0; t < r.staticCount; t++)
					(e && (r.children += 1 === C.nodeType ? C.outerHTML : C.data),
						t === r.staticCount - 1 && (r.anchor = C),
						(C = i(C)));
				return b ? i(C) : C;
			}
			C = S();
			break;
		case iR:
			C = b ? p(n, r, s, u, m, y) : S();
			break;
		default:
			if (1 & x)
				C =
					(1 === O && r.type.toLowerCase() === n.tagName.toLowerCase()) || g(n)
						? f(n, r, s, u, m, y)
						: S();
			else if (6 & x) {
				r.slotScopeIds = m;
				let e = o(n);
				if (
					((C = b
						? _(n)
						: rC(n) && "teleport start" === n.data
							? _(n, n.data, "teleport end")
							: i(n)),
					t(r, e, null, s, u, rO(e), y),
					(rB(r) || r.component.asyncDep) && !r.component.subTree)
				) {
					let t;
					(b
						? ((t = iG(iI)).anchor = C ? C.previousSibling : e.lastChild)
						: (t = 3 === n.nodeType ? iZ("") : iG(8 === n.nodeType ? iN : "div")),
						(t.el = n),
						(r.component.subTree = t));
				}
			} else
				64 & x
					? (C = 8 !== O ? S() : r.type.hydrate(n, r, s, u, m, y, e, d))
					: 128 & x
						? (C = r.type.hydrate(n, r, s, u, rO(o(n)), m, y, e, c))
						: __VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
							ni("Invalid HostVNode type:", E, `(${typeof E})`);
	}
	return (null != T && rE(T, null, u, r), C);
};
/** @line 2259 */
(el, vnode, parentComponent, parentSuspense, slotScopeIds, optimized) => {
	optimized = optimized || !!vnode.dynamicChildren;
	const { type, dynamicProps, props, patchFlag, shapeFlag, dirs, transition } = vnode;
	const forcePatch = type === "input" || type === "option";
	const hasDynamicProps = !!dynamicProps;
	if (
		forcePatch ||
		hasDynamicProps ||
		patchFlag !== -1 ||
		(transition && type !== "template" && isTemplateNode(el))
	) {
		if (dirs) {
			invokeDirectiveHook(vnode, null, parentComponent, "created");
		}
		let needCallTransitionHooks = false;
		if (isTemplateNode(el)) {
			needCallTransitionHooks =
				needTransition(
					null,
					// no need check parentSuspense in hydration
					transition,
				) &&
				parentComponent &&
				parentComponent.vnode.props &&
				parentComponent.vnode.props.appear;
			const content = el.content.firstChild;
			if (needCallTransitionHooks) {
				const cls = content.getAttribute("class");
				if (cls) content.$cls = cls;
				transition.beforeEnter(content);
			}
			replaceNode(content, el, parentComponent);
			vnode.el = el = content;
		}
		if (
			shapeFlag & 16 && // skip if element has innerHTML / textContent
			!(props && (props.innerHTML || props.textContent))
		) {
			let next = hydrateChildren(
				el.firstChild,
				vnode,
				el,
				parentComponent,
				parentSuspense,
				slotScopeIds,
				optimized,
			);
			if (
				next &&
				!isMismatchAllowed(
					el,
					1,
					/* CHILDREN */
				)
			) {
				__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
					warn$1(
						`Hydration children mismatch on`,
						el,
						`
Server rendered element contains more child nodes than client vdom.`,
					);
				logMismatchError();
			}
			while (next) {
				const cur = next;
				next = next.nextSibling;
				remove2(cur);
			}
		} else if (shapeFlag & 8) {
			let clientText = vnode.children;
			if (clientText[0] === "\n" && (el.tagName === "PRE" || el.tagName === "TEXTAREA")) {
				clientText = clientText.slice(1);
			}
			const { textContent } = el;
			if (
				textContent !== clientText && // innerHTML normalize \r\n or \r into a single \n in the DOM
				textContent !== clientText.replace(/\r\n|\r/g, "\n")
			) {
				if (
					!isMismatchAllowed(
						el,
						0,
						/* TEXT */
					)
				) {
					__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
						warn$1(
							`Hydration text content mismatch on`,
							el,
							`
  - rendered on server: ${textContent}
  - expected on client: ${clientText}`,
						);
					logMismatchError();
				}
				el.textContent = vnode.children;
			}
		}
		if (props) {
			if (
				__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ ||
				forcePatch ||
				hasDynamicProps ||
				!optimized ||
				patchFlag & (16 | 32)
			) {
				const isCustomElement = el.tagName.includes("-");
				const namespace = el.namespaceURI.includes("svg")
					? "svg"
					: el.namespaceURI.includes("MathML")
						? "mathml"
						: void 0;
				for (const key in props) {
					if (
						__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ && // #11189 skip if this node has directives that have created hooks
						// as it could have mutated the DOM in any possible way
						!(dirs && dirs.some((d) => d.dir.created)) &&
						propHasMismatch(el, key, props[key], vnode, parentComponent)
					) {
						logMismatchError();
					}
					if (
						(forcePatch && (key.endsWith("value") || key === "indeterminate")) ||
						(isOn(key) && !isReservedProp(key)) || // force hydrate v-bind with .prop modifiers
						key[0] === "." ||
						(isCustomElement && !isReservedProp(key)) ||
						(dynamicProps && dynamicProps.includes(key))
					) {
						if (
							isUnchangedResourceProp(el, key, props[key]) ||
							isUnchangedContentProp(el, key, props[key])
						) {
							continue;
						}
						patchProp2(el, key, null, props[key], namespace, parentComponent);
					}
				}
			} else if (props.onClick) {
				patchProp2(el, "onClick", null, props.onClick, void 0, parentComponent);
			} else if (patchFlag & 4 && isReactive(props.style)) {
				for (const key in props.style) props.style[key];
			}
		}
		let vnodeHooks;
		if ((vnodeHooks = props && props.onVnodeBeforeMount)) {
			invokeVNodeHook(vnodeHooks, parentComponent, vnode);
		}
		if (dirs) {
			invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
		}
		if ((vnodeHooks = props && props.onVnodeMounted) || dirs || needCallTransitionHooks) {
			queueEffectWithSuspense(() => {
				vnodeHooks && invokeVNodeHook(vnodeHooks, parentComponent, vnode);
				needCallTransitionHooks && transition.enter(el);
				dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
			}, parentSuspense);
		}
	}
	return el.nextSibling;
};
/** @line 2259 */
(h, E, _, A, N, w) => {
	w = w || !!E.dynamicChildren;
	let {
			type: V,
			dynamicProps: I,
			props: P,
			patchFlag: C,
			shapeFlag: W,
			dirs: Y,
			transition: J,
		} = E,
		F = V === "input" || V === "option",
		X = !!I;
	if (F || X || C !== -1 || (J && V !== "template" && O(h))) {
		Y && it(E, null, _, "created");
		let G = !1;
		if (O(h)) {
			G = qc(null, J) && _ && _.vnode.props && _.vnode.props.appear;
			let se = h.content.firstChild;
			if (G) {
				let ve = se.getAttribute("class");
				(ve && (se.$cls = ve), J.beforeEnter(se));
			}
			(U(se, h, _), (E.el = h = se));
		}
		if (W & 16 && !(P && (P.innerHTML || P.textContent))) {
			let se = y(h.firstChild, E, h, _, A, N, w);
			for (
				se &&
				!vn(h, 1) &&
				(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
					ot(
						"Hydration children mismatch on",
						h,
						`
Server rendered element contains more child nodes than client vdom.`,
					),
				Xt());
				se;
			) {
				let ve = se;
				((se = se.nextSibling), c(ve));
			}
		} else if (W & 8) {
			let se = E.children;
			se[0] ===
				`
` &&
				(h.tagName === "PRE" || h.tagName === "TEXTAREA") &&
				(se = se.slice(1));
			let { textContent: ve } = h;
			ve !== se &&
				ve !==
					se.replace(
						/\r\n|\r/g,
						`
`,
					) &&
				(vn(h, 0) ||
					(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
						ot(
							"Hydration text content mismatch on",
							h,
							`
  - rendered on server: ${ve}
  - expected on client: ${se}`,
						),
					Xt()),
				(h.textContent = E.children));
		}
		if (P) {
			if (__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ || F || X || !w || C & 48) {
				let se = h.tagName.includes("-"),
					ve = h.namespaceURI.includes("svg")
						? "svg"
						: h.namespaceURI.includes("MathML")
							? "mathml"
							: void 0;
				for (let ae in P)
					if (
						(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
							!(Y && Y.some((Ae) => Ae.dir.created)) &&
							Vu(h, ae, P[ae], E, _) &&
							Xt(),
						(F && (ae.endsWith("value") || ae === "indeterminate")) ||
							(jt(ae) && !St(ae)) ||
							ae[0] === "." ||
							(se && !St(ae)) ||
							(I && I.includes(ae)))
					) {
						if (Du(h, ae, P[ae]) || Cu(h, ae, P[ae])) continue;
						s(h, ae, null, P[ae], ve, _);
					}
			} else if (P.onClick) s(h, "onClick", null, P.onClick, void 0, _);
			else if (C & 4 && Me(P.style)) for (let se in P.style) P.style[se];
		}
		let ce;
		((ce = P && P.onVnodeBeforeMount) && $e(ce, _, E),
			Y && it(E, null, _, "beforeMount"),
			((ce = P && P.onVnodeMounted) || Y || G) &&
				Gs(() => {
					(ce && $e(ce, _, E), G && J.enter(h), Y && it(E, null, _, "mounted"));
				}, A));
	}
	return h.nextSibling;
};
/** @line 2377 */
() => {
	vnodeHooks && invokeVNodeHook(vnodeHooks, parentComponent, vnode);
	needCallTransitionHooks && transition.enter(el);
	dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
};
/** @line 2386 */
(
	node,
	parentVNode,
	container,
	parentComponent,
	parentSuspense,
	slotScopeIds,
	optimized,
	anchor,
) => {
	optimized = optimized || !!parentVNode.dynamicChildren;
	const children = parentVNode.children;
	const l = children.length;
	const isFragment = parentVNode.type === Fragment;
	let hasCheckedMismatch = false;
	for (let i = 0; i < l; i++) {
		const vnode = (children[i] = optimized
			? cloneIfMounted(children[i])
			: normalizeVNode(children[i]));
		const isText = vnode.type === Text;
		if (isFragment && node && isComment(node) && node.data === "]") {
			anchor = node;
		}
		if (node && node !== anchor) {
			if (isText && !optimized) {
				if (i + 1 < l && normalizeVNode(children[i + 1]).type === Text) {
					insert(createText(node.data.slice(vnode.children.length)), container, nextSibling(node));
					node.data = vnode.children;
				}
			}
			node = hydrateNode(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized);
		} else if (isText && !vnode.children) {
			insert((vnode.el = createText("")), container, anchor);
		} else {
			if (!hasCheckedMismatch) {
				hasCheckedMismatch = true;
				if (
					!isMismatchAllowed(
						container,
						1,
						/* CHILDREN */
					)
				) {
					__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
						warn$1(
							`Hydration children mismatch on`,
							container,
							`
Server rendered element contains fewer child nodes than client vdom.`,
						);
					logMismatchError();
				}
			}
			patch(
				null,
				vnode,
				container,
				anchor,
				parentComponent,
				parentSuspense,
				getContainerType(container),
				slotScopeIds,
			);
		}
	}
	return node;
};
/** @line 2386 */
(h, E, _, A, N, w, V, I) => {
	V = V || !!E.dynamicChildren;
	let P = E.children,
		C = P.length,
		W = E.type === de,
		Y = !1;
	for (let J = 0; J < C; J++) {
		let F = (P[J] = V ? et(P[J]) : Le(P[J])),
			X = F.type === yt;
		(W && h && $t(h) && h.data === "]" && (I = h),
			h && h !== I
				? (X &&
						!V &&
						J + 1 < C &&
						Le(P[J + 1]).type === yt &&
						(l(r(h.data.slice(F.children.length)), _, o(h)), (h.data = F.children)),
					(h = a(h, F, A, N, w, V)))
				: X && !F.children
					? l((F.el = r("")), _, I)
					: (Y ||
							((Y = !0),
							vn(_, 1) ||
								(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
									ot(
										"Hydration children mismatch on",
										_,
										`
Server rendered element contains fewer child nodes than client vdom.`,
									),
								Xt())),
						n(null, F, _, I, A, N, Ps(_), w)));
	}
	return h;
};
/** @line 2386 */
(e, t, r, o, s, u, f, d) => {
	f = f || !!t.dynamicChildren;
	let p = t.children,
		h = p.length,
		_ = t.type === iR,
		v = !1;
	for (let t = 0; t < h; t++) {
		let g = (p[t] = f ? i2(p[t]) : i1(p[t])),
			m = g.type === iP;
		(_ && e && rC(e) && "]" === e.data && (d = e),
			e && e !== d
				? (m &&
						!f &&
						t + 1 < h &&
						i1(p[t + 1]).type === iP &&
						(a(l(e.data.slice(g.children.length)), r, i(e)), (e.data = g.children)),
					(e = c(e, g, o, s, u, f)))
				: m && !g.children
					? a((g.el = l("")), r, d)
					: (!v &&
							((v = !0),
							rD(r, 1) ||
								(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
									ni(
										"Hydration children mismatch on",
										r,
										`
Server rendered element contains fewer child nodes than client vdom.`,
									),
								rk())),
						n(null, g, r, d, o, s, rO(r), u)));
	}
	return e;
};
/** @line 2448 */
(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized) => {
	const { slotScopeIds: fragmentSlotScopeIds } = vnode;
	if (fragmentSlotScopeIds) {
		slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
	}
	const container = parentNode(node);
	const next = hydrateChildren(
		nextSibling(node),
		vnode,
		container,
		parentComponent,
		parentSuspense,
		slotScopeIds,
		optimized,
	);
	if (next && isComment(next) && next.data === "]") {
		return nextSibling((vnode.anchor = next));
	} else {
		if (
			!isMismatchAllowed(
				container,
				1,
				/* CHILDREN */
			)
		) {
			logMismatchError();
		}
		insert((vnode.anchor = createComment(`]`)), container, next);
		return next;
	}
};
/** @line 2448 */
(h, E, _, A, N, w) => {
	let { slotScopeIds: V } = E;
	V && (N = N ? N.concat(V) : V);
	let I = i(h),
		P = y(o(h), E, I, _, A, N, w);
	return P && $t(P) && P.data === "]"
		? o((E.anchor = P))
		: (vn(I, 1) || Xt(), l((E.anchor = u("]")), I, P), P);
};
/** @line 2448 */
(e, t, n, r, l, s) => {
	let { slotScopeIds: c } = t;
	c && (l = l ? l.concat(c) : c);
	let f = o(e),
		p = d(i(e), t, f, n, r, l, s);
	return p && rC(p) && "]" === p.data
		? i((t.anchor = p))
		: (rD(f, 1) || rk(), a((t.anchor = u("]")), f, p), p);
};
/** @line 2473 */
(node, vnode, parentComponent, parentSuspense, slotScopeIds, isFragment) => {
	if (!isNodeMismatchAllowed(node, vnode)) {
		__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
			warn$1(
				`Hydration node mismatch:
- rendered on server:`,
				node,
				node.nodeType === 3
					? `(text)`
					: isComment(node) && node.data === "["
						? `(start of fragment)`
						: ``,
				`
- expected on client:`,
				vnode.type,
			);
		logMismatchError();
	}
	vnode.el = null;
	if (isFragment) {
		const end = locateClosingAnchor(node);
		while (true) {
			const next2 = nextSibling(node);
			if (next2 && next2 !== end) {
				remove2(next2);
			} else {
				break;
			}
		}
	}
	const next = nextSibling(node);
	const container = parentNode(node);
	remove2(node);
	patch(
		null,
		vnode,
		container,
		next,
		parentComponent,
		parentSuspense,
		getContainerType(container),
		slotScopeIds,
	);
	if (parentComponent && parentComponent.vnode.el === node) {
		parentComponent.vnode.el = vnode.el;
		updateHOCHostEl(parentComponent, vnode.el);
	}
	return next;
};
/** @line 2473 */
(h, E, _, A, N, w) => {
	if (
		(Ru(h, E) ||
			(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
				ot(
					`Hydration node mismatch:
- rendered on server:`,
					h,
					h.nodeType === 3 ? "(text)" : $t(h) && h.data === "[" ? "(start of fragment)" : "",
					`
- expected on client:`,
					E.type,
				),
			Xt()),
		(E.el = null),
		w)
	) {
		let P = L(h);
		for (;;) {
			let C = o(h);
			if (C && C !== P) c(C);
			else break;
		}
	}
	let V = o(h),
		I = i(h);
	return (
		c(h),
		n(null, E, I, V, _, A, Ps(I), N),
		_ && _.vnode.el === h && ((_.vnode.el = E.el), ur(_, E.el)),
		V
	);
};
/** @line 2473 */
(e, t, r, l, a, u) => {
	var c, f, d;
	if (
		((c = e),
		(f = t),
		rD(c.parentElement, 1) ||
			(1 === (d = c).nodeType && rM(d.getAttribute(rI), 1)) ||
			(function ({ props: e }) {
				let t = e && e[rI];
				return "string" == typeof t && rM(t, 1);
			})(f) ||
			(__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
				ni(
					`Hydration node mismatch:
- rendered on server:`,
					e,
					3 === e.nodeType ? "(text)" : rC(e) && "[" === e.data ? "(start of fragment)" : "",
					`
- expected on client:`,
					t.type,
				),
			rk()),
		(t.el = null),
		u)
	) {
		let t = _(e);
		for (;;) {
			let n = i(e);
			if (n && n !== t) s(n);
			else break;
		}
	}
	let p = i(e),
		h = o(e);
	return (
		s(e),
		n(null, t, h, p, r, l, rO(h), a),
		r && r.vnode.el === e && ((r.vnode.el = t.el), l8(r, t.el)),
		p
	);
};
/** @line 2517 */
(node, open = "[", close = "]") => {
	let match = 0;
	while (node) {
		node = nextSibling(node);
		if (node && isComment(node)) {
			if (node.data === open) match++;
			if (node.data === close) {
				if (match === 0) {
					return nextSibling(node);
				} else {
					match--;
				}
			}
		}
	}
	return node;
};
/** @line 2517 */
(h, E = "[", _ = "]") => {
	let A = 0;
	for (; h;)
		if (((h = o(h)), h && $t(h) && (h.data === E && A++, h.data === _))) {
			if (A === 0) return o(h);
			A--;
		}
	return h;
};
/** @line 2517 */
(e, t = "[", n = "]") => {
	let r = 0;
	for (; e;)
		if ((e = i(e)) && rC(e) && (e.data === t && r++, e.data === n))
			if (0 === r) return i(e);
			else r--;
	return e;
};
/** @line 2534 */
(newNode, oldNode, parentComponent) => {
	const parentNode2 = oldNode.parentNode;
	if (parentNode2) {
		parentNode2.replaceChild(newNode, oldNode);
	}
	let parent = parentComponent;
	while (parent) {
		if (parent.vnode.el === oldNode) {
			parent.vnode.el = parent.subTree.el = newNode;
		}
		parent = parent.parent;
	}
};
/** @line 2534 */
(h, E, _) => {
	let A = E.parentNode;
	A && A.replaceChild(h, E);
	let N = _;
	for (; N;) (N.vnode.el === E && (N.vnode.el = N.subTree.el = h), (N = N.parent));
};
/** @line 2553 */
(function isUnchangedResourceProp(el, key, clientValue) {
	if (!resourceProps.has(key)) {
		return false;
	}
	return el.getAttribute(key) === (clientValue == null ? null : `${clientValue}`);
});
/** @line 2562 */
(function propHasMismatch(el, key, clientValue, vnode, instance) {
	let mismatchType;
	let mismatchKey;
	let actual;
	let expected;
	if (key === "class") {
		if (el.$cls) {
			actual = el.$cls;
			delete el.$cls;
		} else {
			actual = el.getAttribute("class");
		}
		expected = normalizeClass(clientValue);
		if (!isSetEqual(toClassSet(actual || ""), toClassSet(expected))) {
			mismatchType = 2;
			mismatchKey = `class`;
		}
	} else if (key === "style") {
		actual = el.getAttribute("style") || "";
		expected = isString(clientValue) ? clientValue : stringifyStyle(normalizeStyle(clientValue));
		const actualMap = toStyleMap(actual);
		const expectedMap = toStyleMap(expected);
		if (vnode.dirs) {
			for (const { dir, value } of vnode.dirs) {
				if (dir.name === "show" && !value) {
					expectedMap.set("display", "none");
				}
			}
		}
		if (instance) {
			resolveCssVars(instance, vnode, expectedMap);
		}
		if (!isMapEqual(actualMap, expectedMap)) {
			mismatchType = 3;
			mismatchKey = "style";
		}
	} else if (
		(el instanceof SVGElement && isKnownSvgAttr(key)) ||
		(el instanceof HTMLElement && (isBooleanAttr(key) || isKnownHtmlAttr(key)))
	) {
		if (key === "hidden") {
			actual = normalizeHiddenValue(el.getAttribute(key));
			expected = normalizeHiddenValue(clientValue);
		} else if (isBooleanAttr(key)) {
			actual = el.hasAttribute(key);
			expected = includeBooleanAttr(clientValue);
		} else if (clientValue == null) {
			actual = el.hasAttribute(key);
			expected = false;
		} else {
			if (el.hasAttribute(key)) {
				actual = el.getAttribute(key);
			} else if (key === "value" && el.tagName === "TEXTAREA") {
				actual = el.value;
			} else {
				actual = false;
			}
			expected = isRenderableAttrValue(clientValue) ? String(clientValue) : false;
		}
		if (actual !== expected) {
			mismatchType = 4;
			mismatchKey = key;
		}
	}
	if (mismatchType != null && !isMismatchAllowed(el, mismatchType)) {
		const format = (v) => (v === false ? `(not rendered)` : `${mismatchKey}="${v}"`);
		const preSegment = `Hydration ${MismatchTypeString[mismatchType]} mismatch on`;
		const postSegment = `
  - rendered on server: ${format(actual)}
  - expected on client: ${format(expected)}
  Note: this mismatch is check-only. The DOM will not be rectified in production due to performance overhead.
  You should fix the source of the mismatch.`;
		{
			warn$1(preSegment, el, postSegment);
		}
		return true;
	}
	return false;
});
/** @line 2562 */
(function Vu(e, t, n, s, r) {
	let o, i, c, l;
	if (t === "class")
		(e.$cls ? ((c = e.$cls), delete e.$cls) : (c = e.getAttribute("class")),
			(l = Rt(n)),
			xu(Ji(c || ""), Ji(l)) || ((o = 2), (i = "class")));
	else if (t === "style") {
		((c = e.getAttribute("style") || ""), (l = ne(n) ? n : ri(At(n))));
		let u = Xi(c),
			f = Xi(l);
		if (s.dirs)
			for (let { dir: a, value: g } of s.dirs) a.name === "show" && !g && f.set("display", "none");
		(r && bc(r, s, f), Au(u, f) || ((o = 3), (i = "style")));
	} else
		((e instanceof SVGElement && ai(t)) || (e instanceof HTMLElement && (Dr(t) || li(t)))) &&
			(t === "hidden"
				? ((c = qi(e.getAttribute(t))), (l = qi(n)))
				: Dr(t)
					? ((c = e.hasAttribute(t)), (l = hn(n)))
					: n == null
						? ((c = e.hasAttribute(t)), (l = !1))
						: (e.hasAttribute(t)
								? (c = e.getAttribute(t))
								: t === "value" && e.tagName === "TEXTAREA"
									? (c = e.value)
									: (c = !1),
							(l = Cr(n) ? String(n) : !1)),
			c !== l && ((o = 4), (i = t)));
	if (o != null && !vn(e, o)) {
		let u = (g) => (g === !1 ? "(not rendered)" : `${i}="${g}"`),
			f = `Hydration ${wc[o]} mismatch on`,
			a = `
  - rendered on server: ${u(c)}
  - expected on client: ${u(l)}
  Note: this mismatch is check-only. The DOM will not be rectified in production due to performance overhead.
  You should fix the source of the mismatch.`;
		return (ot(f, e, a), !0);
	}
	return !1;
});
/** @line 2638 */
(function normalizeHiddenValue(value) {
	if (!isRenderableAttrValue(value)) {
		return false;
	}
	if (isString(value)) {
		return value.toLowerCase() === "until-found" ? "until-found" : "";
	}
	return includeBooleanAttr(value) ? "" : false;
});
/** @line 2638 */
(function qi(e) {
	return Cr(e)
		? ne(e)
			? e.toLowerCase() === "until-found"
				? "until-found"
				: ""
			: hn(e)
				? ""
				: !1
		: !1;
});
/** @line 2638 */
(function rR(e) {
	return (
		!!ev(e) && (V(e) ? ("until-found" === e.toLowerCase() ? "until-found" : "") : !!ep(e) && "")
	);
});
/** @line 2650 */
(function isSetEqual(a, b) {
	if (a.size !== b.size) {
		return false;
	}
	for (const s of a) {
		if (!b.has(s)) {
			return false;
		}
	}
	return true;
});
/** @line 2661 */
(function toStyleMap(str) {
	const styleMap = /* @__PURE__ */ new Map();
	for (const item of str.split(";")) {
		let [key, value] = item.split(":");
		key = key.trim();
		value = value && value.trim();
		if (key && value) {
			styleMap.set(key, value);
		}
	}
	return styleMap;
});
/** @line 2661 */
(function Xi(e) {
	let t = new Map();
	for (let n of e.split(";")) {
		let [s, r] = n.split(":");
		((s = s.trim()), (r = r && r.trim()), s && r && t.set(s, r));
	}
	return t;
});
/** @line 2673 */
(function isMapEqual(a, b) {
	if (a.size !== b.size) {
		return false;
	}
	for (const [key, value] of a) {
		if (value !== b.get(key)) {
			return false;
		}
	}
	return true;
});
/** @line 2684 */
(function resolveCssVars(instance, vnode, expectedMap) {
	const root = instance.subTree;
	if (instance.getCssVars && isCssVarsRoot(root, vnode)) {
		const cssVars = instance.getCssVars();
		for (const key in cssVars) {
			const value = normalizeCssVarValue(cssVars[key]);
			expectedMap.set(`--${getEscapedCssVarName(key, false)}`, value);
		}
	}
	if (vnode === root && instance.parent) {
		resolveCssVars(instance.parent, instance.vnode, expectedMap);
	}
});
/** @line 2684 */
(function bc(e, t, n) {
	let s = e.subTree;
	if (e.getCssVars && Oc(s, t)) {
		let r = e.getCssVars();
		for (let o in r) {
			let i = ms(r[o]);
			n.set(`--${ui(o, !1)}`, i);
		}
	}
	t === s && e.parent && bc(e.parent, e.vnode, n);
});
/** @line 2697 */
(function isCssVarsRoot(root, vnode) {
	return (
		root === vnode ||
		!!(
			root &&
			(root.type === Fragment || root.shapeFlag & 64) &&
			root.children.some((child) => isCssVarsRoot(child, vnode))
		)
	);
});
/** @line 2708 */
(function isMismatchAllowed(el, allowedType) {
	if (el && el.nodeType !== 1) {
		return false;
	}
	if (allowedType === 0 || allowedType === 1) {
		while (el && !el.hasAttribute(allowMismatchAttr)) {
			el = el.parentElement;
		}
	}
	return isMismatchAllowedByAttr(el && el.getAttribute(allowMismatchAttr), allowedType);
});
/** @line 2708 */
(function vn(e, t) {
	if (e && e.nodeType !== 1) return !1;
	if (t === 0 || t === 1) for (; e && !e.hasAttribute(Bs);) e = e.parentElement;
	return mo(e && e.getAttribute(Bs), t);
});
/** @line 2708 */
(function rD(e, t) {
	if (e && 1 !== e.nodeType) return !1;
	if (0 === t || 1 === t) for (; e && !e.hasAttribute(rI);) e = e.parentElement;
	return rM(e && e.getAttribute(rI), t);
});
/** @line 2722 */
(function isMismatchAllowedByAttr(allowedAttr, allowedType) {
	if (allowedAttr == null) {
		return false;
	} else if (allowedAttr === "") {
		return true;
	} else {
		const list = allowedAttr.split(",");
		if (allowedType === 0 && list.includes("children")) {
			return true;
		}
		return list.includes(MismatchTypeString[allowedType]);
	}
});
/** @line 2722 */
(function mo(e, t) {
	if (e == null) return !1;
	if (e === "") return !0;
	{
		let n = e.split(",");
		return t === 0 && n.includes("children") ? !0 : n.includes(wc[t]);
	}
});
/** @line 2722 */
(function rM(e, t) {
	if (null == e) return !1;
	{
		if ("" === e) return !0;
		let n = e.split(",");
		return !!(0 === t && n.includes("children")) || n.includes(rV[t]);
	}
});
/** @line 2755 */
(function elementIsVisibleInViewport(el) {
	const { top, left, bottom, right } = el.getBoundingClientRect();
	const { innerHeight, innerWidth } = window;
	return (
		((top > 0 && top < innerHeight) || (bottom > 0 && bottom < innerHeight)) &&
		((left > 0 && left < innerWidth) || (right > 0 && right < innerWidth))
	);
});
/** @line 2760 */
(opts) => (hydrate2, forEach) => {
	const ob = new IntersectionObserver((entries) => {
		for (const e of entries) {
			if (!e.isIntersecting) continue;
			ob.disconnect();
			hydrate2();
			break;
		}
	}, opts);
	const observe = (el) => {
		if (elementIsVisibleInViewport(el)) {
			hydrate2();
			ob.disconnect();
			return false;
		}
		if (getComputedStyle(el).display === "contents") {
			for (let i = 0; i < el.children.length; i++) {
				if (observe(el.children[i]) === false) return false;
			}
		}
		ob.observe(el);
	};
	forEach((el) => {
		if (!(el instanceof Element)) return;
		return observe(el);
	});
	return () => ob.disconnect();
};
/** @line 2760 */
(e) => (t, n) => {
	let s = new IntersectionObserver((o) => {
			for (let i of o)
				if (i.isIntersecting) {
					(s.disconnect(), t());
					break;
				}
		}, e),
		r = (o) => {
			if (Lu(o)) return (t(), s.disconnect(), !1);
			if (getComputedStyle(o).display === "contents") {
				for (let i = 0; i < o.children.length; i++) if (r(o.children[i]) === !1) return !1;
			}
			s.observe(o);
		};
	return (
		n((o) => {
			if (o instanceof Element) return r(o);
		}),
		() => s.disconnect()
	);
};
/** @line 2760 */
(e) => (t, n) => {
	let r = new IntersectionObserver((e) => {
			for (let n of e)
				if (n.isIntersecting) {
					(r.disconnect(), t());
					break;
				}
		}, e),
		l = (e) => {
			if (
				(function (e) {
					let { top: t, left: n, bottom: r, right: l } = e.getBoundingClientRect(),
						{ innerHeight: i, innerWidth: o } = window;
					return ((t > 0 && t < i) || (r > 0 && r < i)) && ((n > 0 && n < o) || (l > 0 && l < o));
				})(e)
			)
				return (t(), r.disconnect(), !1);
			if ("contents" === getComputedStyle(e).display) {
				for (let t = 0; t < e.children.length; t++) if (!1 === l(e.children[t])) return !1;
			}
			r.observe(e);
		};
	return (
		n((e) => {
			if (e instanceof Element) return l(e);
		}),
		() => r.disconnect()
	);
};
/** @line 2760 */
(hydrate2, forEach) => {
	const ob = new IntersectionObserver((entries) => {
		for (const e of entries) {
			if (!e.isIntersecting) continue;
			ob.disconnect();
			hydrate2();
			break;
		}
	}, opts);
	const observe = (el) => {
		if (elementIsVisibleInViewport(el)) {
			hydrate2();
			ob.disconnect();
			return false;
		}
		if (getComputedStyle(el).display === "contents") {
			for (let i = 0; i < el.children.length; i++) {
				if (observe(el.children[i]) === false) return false;
			}
		}
		ob.observe(el);
	};
	forEach((el) => {
		if (!(el instanceof Element)) return;
		return observe(el);
	});
	return () => ob.disconnect();
};
/** @line 2760 */
(t, n) => {
	let s = new IntersectionObserver((o) => {
			for (let i of o)
				if (i.isIntersecting) {
					(s.disconnect(), t());
					break;
				}
		}, e),
		r = (o) => {
			if (Lu(o)) return (t(), s.disconnect(), !1);
			if (getComputedStyle(o).display === "contents") {
				for (let i = 0; i < o.children.length; i++) if (r(o.children[i]) === !1) return !1;
			}
			s.observe(o);
		};
	return (
		n((o) => {
			if (o instanceof Element) return r(o);
		}),
		() => s.disconnect()
	);
};
/** @line 2760 */
(t, n) => {
	let r = new IntersectionObserver((e) => {
			for (let n of e)
				if (n.isIntersecting) {
					(r.disconnect(), t());
					break;
				}
		}, e),
		l = (e) => {
			if (
				(function (e) {
					let { top: t, left: n, bottom: r, right: l } = e.getBoundingClientRect(),
						{ innerHeight: i, innerWidth: o } = window;
					return ((t > 0 && t < i) || (r > 0 && r < i)) && ((n > 0 && n < o) || (l > 0 && l < o));
				})(e)
			)
				return (t(), r.disconnect(), !1);
			if ("contents" === getComputedStyle(e).display) {
				for (let t = 0; t < e.children.length; t++) if (!1 === l(e.children[t])) return !1;
			}
			r.observe(e);
		};
	return (
		n((e) => {
			if (e instanceof Element) return l(e);
		}),
		() => r.disconnect()
	);
};
/** @line 2769 */
(el) => {
	if (elementIsVisibleInViewport(el)) {
		hydrate2();
		ob.disconnect();
		return false;
	}
	if (getComputedStyle(el).display === "contents") {
		for (let i = 0; i < el.children.length; i++) {
			if (observe(el.children[i]) === false) return false;
		}
	}
	ob.observe(el);
};
/** @line 2769 */
(o) => {
	if (Lu(o)) return (t(), s.disconnect(), !1);
	if (getComputedStyle(o).display === "contents") {
		for (let i = 0; i < o.children.length; i++) if (r(o.children[i]) === !1) return !1;
	}
	s.observe(o);
};
/** @line 2769 */
(e) => {
	if (
		(function (e) {
			let { top: t, left: n, bottom: r, right: l } = e.getBoundingClientRect(),
				{ innerHeight: i, innerWidth: o } = window;
			return ((t > 0 && t < i) || (r > 0 && r < i)) && ((n > 0 && n < o) || (l > 0 && l < o));
		})(e)
	)
		return (t(), r.disconnect(), !1);
	if ("contents" === getComputedStyle(e).display) {
		for (let t = 0; t < e.children.length; t++) if (!1 === l(e.children[t])) return !1;
	}
	r.observe(e);
};
/** @line 2788 */
(query) => (hydrate2) => {
	if (query) {
		const mql = matchMedia(query);
		if (mql.matches) {
			hydrate2();
		} else {
			mql.addEventListener("change", hydrate2, { once: true });
			return () => mql.removeEventListener("change", hydrate2);
		}
	}
};
/** @line 2788 */
(e) => (t) => {
	if (e) {
		let n = matchMedia(e);
		if (n.matches) t();
		else
			return (
				n.addEventListener("change", t, { once: !0 }), () => n.removeEventListener("change", t)
			);
	}
};
/** @line 2788 */
(e) => (t) => {
	if (e) {
		let n = matchMedia(e);
		if (!n.matches)
			return (
				n.addEventListener("change", t, { once: !0 }), () => n.removeEventListener("change", t)
			);
		t();
	}
};
/** @line 2788 */
(hydrate2) => {
	if (query) {
		const mql = matchMedia(query);
		if (mql.matches) {
			hydrate2();
		} else {
			mql.addEventListener("change", hydrate2, { once: true });
			return () => mql.removeEventListener("change", hydrate2);
		}
	}
};
/** @line 2788 */
(t) => {
	if (e) {
		let n = matchMedia(e);
		if (n.matches) t();
		else
			return (
				n.addEventListener("change", t, { once: !0 }), () => n.removeEventListener("change", t)
			);
	}
};
/** @line 2788 */
(t) => {
	if (e) {
		let n = matchMedia(e);
		if (!n.matches)
			return (
				n.addEventListener("change", t, { once: !0 }), () => n.removeEventListener("change", t)
			);
		t();
	}
};
/** @line 2799 */
(interactions = []) =>
	(hydrate2, forEach) => {
		if (isString(interactions)) interactions = [interactions];
		let hasHydrated = false;
		const doHydrate = (e) => {
			if (!hasHydrated) {
				hasHydrated = true;
				teardown();
				hydrate2();
				e.target.dispatchEvent(new e.constructor(e.type, e));
			}
		};
		const teardown = () => {
			forEach((el) => {
				for (const i of interactions) {
					el.removeEventListener(i, doHydrate);
				}
			});
		};
		forEach((el) => {
			for (const i of interactions) {
				el.addEventListener(i, doHydrate, { once: true });
			}
		});
		return teardown;
	};
/** @line 2799 */
(e = []) =>
	(t, n) => {
		ne(e) && (e = [e]);
		let s = !1,
			r = (i) => {
				s || ((s = !0), o(), t(), i.target.dispatchEvent(new i.constructor(i.type, i)));
			},
			o = () => {
				n((i) => {
					for (let c of e) i.removeEventListener(c, r);
				});
			};
		return (
			n((i) => {
				for (let c of e) i.addEventListener(c, r, { once: !0 });
			}),
			o
		);
	};
/** @line 2799 */
(hydrate2, forEach) => {
	if (isString(interactions)) interactions = [interactions];
	let hasHydrated = false;
	const doHydrate = (e) => {
		if (!hasHydrated) {
			hasHydrated = true;
			teardown();
			hydrate2();
			e.target.dispatchEvent(new e.constructor(e.type, e));
		}
	};
	const teardown = () => {
		forEach((el) => {
			for (const i of interactions) {
				el.removeEventListener(i, doHydrate);
			}
		});
	};
	forEach((el) => {
		for (const i of interactions) {
			el.addEventListener(i, doHydrate, { once: true });
		}
	});
	return teardown;
};
/** @line 2799 */
(t, n) => {
	ne(e) && (e = [e]);
	let s = !1,
		r = (i) => {
			s || ((s = !0), o(), t(), i.target.dispatchEvent(new i.constructor(i.type, i)));
		},
		o = () => {
			n((i) => {
				for (let c of e) i.removeEventListener(c, r);
			});
		};
	return (
		n((i) => {
			for (let c of e) i.addEventListener(c, r, { once: !0 });
		}),
		o
	);
};
/** @line 2802 */
(e) => {
	if (!hasHydrated) {
		hasHydrated = true;
		teardown();
		hydrate2();
		e.target.dispatchEvent(new e.constructor(e.type, e));
	}
};
/** @line 2824 */
(function forEachElement(node, cb) {
	if (isComment(node) && node.data === "[") {
		let depth = 1;
		let next = node.nextSibling;
		while (next) {
			if (next.nodeType === 1) {
				const result = cb(next);
				if (result === false) {
					break;
				}
			} else if (isComment(next)) {
				if (next.data === "]") {
					if (--depth === 0) break;
				} else if (next.data === "[") {
					depth++;
				}
			}
			next = next.nextSibling;
		}
	} else {
		cb(node);
	}
});
/** @line 2824 */
(function ju(e, t) {
	if ($t(e) && e.data === "[") {
		let n = 1,
			s = e.nextSibling;
		for (; s;) {
			if (s.nodeType === 1) {
				if (t(s) === !1) break;
			} else if ($t(s))
				if (s.data === "]") {
					if (--n === 0) break;
				} else s.data === "[" && n++;
			s = s.nextSibling;
		}
	} else t(e);
});
/** @line 2824 */
(function (e, t) {
	if (rC(e) && "[" === e.data) {
		let n = 1,
			r = e.nextSibling;
		for (; r;) {
			if (1 === r.nodeType) {
				if (!1 === t(r)) break;
			} else if (rC(r))
				if ("]" === r.data) {
					if (0 == --n) break;
				} else "[" === r.data && n++;
			r = r.nextSibling;
		}
	} else t(e);
});
/** @line 2850 */
(function defineAsyncComponent(source) {
	if (isFunction(source)) {
		source = { loader: source };
	}
	const {
		loader,
		loadingComponent,
		errorComponent,
		delay = 200,
		hydrate: hydrateStrategy,
		timeout,
		// undefined = never times out
		suspensible = true,
		onError: userOnError,
	} = source;
	let pendingRequest = null;
	let resolvedComp;
	let retries = 0;
	const retry = () => {
		retries++;
		pendingRequest = null;
		return load();
	};
	const load = () => {
		let thisRequest;
		return (
			pendingRequest ||
			(thisRequest = pendingRequest =
				loader()
					.catch((err) => {
						err = err instanceof Error ? err : new Error(String(err));
						if (userOnError) {
							return new Promise((resolve2, reject) => {
								const userRetry = () => resolve2(retry());
								const userFail = () => reject(err);
								userOnError(err, userRetry, userFail, retries + 1);
							});
						} else {
							throw err;
						}
					})
					.then((comp) => {
						if (thisRequest !== pendingRequest && pendingRequest) {
							return pendingRequest;
						}
						if (false) {
							warn$1(
								`Async component loader resolved to undefined. If you are using retry(), make sure to return its return value.`,
							);
						}
						if (comp && (comp.__esModule || comp[Symbol.toStringTag] === "Module")) {
							comp = comp.default;
						}
						if (false) {
							throw new Error(`Invalid async component load result: ${comp}`);
						}
						resolvedComp = comp;
						return comp;
					}))
		);
	};
	return /* @__PURE__ */ defineComponent({
		name: "AsyncComponentWrapper",
		__asyncLoader: load,
		__asyncHydrate(el, instance, hydrate2) {
			const wasConnected = el.isConnected;
			let patched = false;
			(instance.bu || (instance.bu = [])).push(() => (patched = true));
			const performHydrate = () => {
				if (patched) {
					if (false) {
						warn$1(
							`Skipping lazy hydration for component '${getComponentName(resolvedComp) || resolvedComp.__file}': it was updated before lazy hydration performed.`,
						);
					}
					return;
				}
				if (!el.parentNode || (wasConnected && !el.isConnected)) return;
				hydrate2();
			};
			const doHydrate = hydrateStrategy
				? () => {
						const teardown = hydrateStrategy(performHydrate, (cb) => forEachElement(el, cb));
						if (teardown) {
							(instance.bum || (instance.bum = [])).push(teardown);
						}
					}
				: performHydrate;
			if (resolvedComp) {
				doHydrate();
			} else {
				load().then(() => !instance.isUnmounted && doHydrate());
			}
		},
		get __asyncResolved() {
			return resolvedComp;
		},
		setup() {
			const instance = currentInstance;
			markAsyncBoundary(instance);
			if (resolvedComp) {
				return () => createInnerComp(resolvedComp, instance);
			}
			const onError = (err) => {
				pendingRequest = null;
				handleError(err, instance, 13, !errorComponent, true);
			};
			if ((suspensible && instance.suspense) || isInSSRComponentSetup) {
				return load()
					.then((comp) => {
						return () => createInnerComp(comp, instance);
					})
					.catch((err) => {
						onError(err);
						return () =>
							errorComponent
								? createVNode(errorComponent, {
										error: err,
									})
								: null;
					});
			}
			const loaded = ref(false);
			const error = ref();
			const delayed = ref(!!delay);
			let timeoutTimer;
			let delayTimer;
			onScopeDispose(() => {
				if (timeoutTimer != null) clearTimeout(timeoutTimer);
				if (delayTimer != null) clearTimeout(delayTimer);
			});
			if (delay) {
				delayTimer = setTimeout(() => {
					if (instance.isUnmounted) return;
					delayed.value = false;
				}, delay);
			}
			if (timeout != null) {
				timeoutTimer = setTimeout(() => {
					if (instance.isUnmounted) return;
					if (!loaded.value && !error.value) {
						const err = new Error(`Async component timed out after ${timeout}ms.`);
						onError(err);
						error.value = err;
					}
				}, timeout);
			}
			load()
				.then(() => {
					if (instance.isUnmounted) return;
					loaded.value = true;
					if (instance.parent && isKeepAlive(instance.parent.vnode)) {
						instance.parent.update();
					}
				})
				.catch((err) => {
					if (instance.isUnmounted) {
						pendingRequest = null;
						return;
					}
					onError(err);
					error.value = err;
				});
			return () => {
				if (loaded.value && resolvedComp) {
					return createInnerComp(resolvedComp, instance);
				} else if (error.value && errorComponent) {
					return createVNode(errorComponent, {
						error: error.value,
					});
				} else if (loadingComponent && !delayed.value) {
					return createInnerComp(loadingComponent, instance);
				}
			};
		},
	});
});
/** @line 2850 */
(function Bu(e) {
	K(e) && (e = { loader: e });
	let {
			loader: t,
			loadingComponent: n,
			errorComponent: s,
			delay: r = 200,
			hydrate: o,
			timeout: i,
			suspensible: c = !0,
			onError: l,
		} = e,
		u = null,
		f,
		a = 0,
		g = () => (a++, (u = null), y()),
		y = () => {
			let m;
			return (
				u ||
				(m = u =
					t()
						.catch((b) => {
							if (((b = b instanceof Error ? b : new Error(String(b))), l))
								return new Promise((L, U) => {
									l(
										b,
										() => L(g()),
										() => U(b),
										a + 1,
									);
								});
							throw b;
						})
						.then((b) =>
							m !== u && u
								? u
								: (b && (b.__esModule || b[Symbol.toStringTag] === "Module") && (b = b.default),
									(f = b),
									b),
						))
			);
		};
	return or({
		name: "AsyncComponentWrapper",
		__asyncLoader: y,
		__asyncHydrate(m, b, L) {
			let U = m.isConnected,
				O = !1;
			(b.bu || (b.bu = [])).push(() => (O = !0));
			let h = () => {
					O || !m.parentNode || (U && !m.isConnected) || L();
				},
				E = o
					? () => {
							let _ = o(h, (A) => ju(m, A));
							_ && (b.bum || (b.bum = [])).push(_);
						}
					: h;
			f ? E() : y().then(() => !b.isUnmounted && E());
		},
		get __asyncResolved() {
			return f;
		},
		setup() {
			let m = Te;
			if ((_o(m), f)) return () => ks(f, m);
			let b = (_) => {
				((u = null), ln(_, m, 13, !s, !0));
			};
			if ((c && m.suspense) || on)
				return y()
					.then((_) => () => ks(_, m))
					.catch((_) => (b(_), () => (s ? fe(s, { error: _ }) : null)));
			let L = qt(!1),
				U = qt(),
				O = qt(!!r),
				h,
				E;
			return (
				Gt(() => {
					(h != null && clearTimeout(h), E != null && clearTimeout(E));
				}),
				r &&
					(E = setTimeout(() => {
						m.isUnmounted || (O.value = !1);
					}, r)),
				i != null &&
					(h = setTimeout(() => {
						if (!m.isUnmounted && !L.value && !U.value) {
							let _ = new Error(`Async component timed out after ${i}ms.`);
							(b(_), (U.value = _));
						}
					}, i)),
				y()
					.then(() => {
						m.isUnmounted || ((L.value = !0), m.parent && cs(m.parent.vnode) && m.parent.update());
					})
					.catch((_) => {
						if (m.isUnmounted) {
							u = null;
							return;
						}
						(b(_), (U.value = _));
					}),
				() => {
					if (L.value && f) return ks(f, m);
					if (U.value && s) return fe(s, { error: U.value });
					if (n && !O.value) return ks(n, m);
				}
			);
		},
	});
});
/** @line 2850 */
(function rW(e) {
	let t;
	I(e) && (e = { loader: e });
	let {
			loader: n,
			loadingComponent: r,
			errorComponent: l,
			delay: i = 200,
			hydrate: o,
			timeout: s,
			suspensible: a = !0,
			onError: u,
		} = e,
		c = null,
		f = 0,
		d = () => {
			let e;
			return (
				c ||
				(e = c =
					n()
						.catch((e) => {
							if (((e = e instanceof Error ? e : Error(String(e))), u))
								return new Promise((t, n) => {
									u(
										e,
										() => t((f++, (c = null), d())),
										() => n(e),
										f + 1,
									);
								});
							throw e;
						})
						.then((n) =>
							e !== c && c
								? c
								: (n && (n.__esModule || "Module" === n[Symbol.toStringTag]) && (n = n.default),
									(t = n),
									n),
						))
			);
		};
	return rv({
		name: "AsyncComponentWrapper",
		__asyncLoader: d,
		__asyncHydrate(e, n, r) {
			let l = e.isConnected,
				i = !1;
			(n.bu || (n.bu = [])).push(() => (i = !0));
			let s = () => {
					!i && e.parentNode && (!l || e.isConnected) && r();
				},
				a = o
					? () => {
							let t = o(s, (t) =>
								(function (e, t) {
									if (rC(e) && "[" === e.data) {
										let n = 1,
											r = e.nextSibling;
										for (; r;) {
											if (1 === r.nodeType) {
												if (!1 === t(r)) break;
											} else if (rC(r))
												if ("]" === r.data) {
													if (0 == --n) break;
												} else "[" === r.data && n++;
											r = r.nextSibling;
										}
									} else t(e);
								})(e, t),
							);
							t && (n.bum || (n.bum = [])).push(t);
						}
					: s;
			t ? a() : d().then(() => !n.isUnmounted && a());
		},
		get __asyncResolved() {
			return t;
		},
		setup() {
			let e,
				n,
				o = i7;
			if ((rm(o), t)) return () => rz(t, o);
			let u = (e) => {
				((c = null), nc(e, o, 13, !l, !0));
			};
			if ((a && o.suspense) || ol)
				return d()
					.then((e) => () => rz(e, o))
					.catch((e) => (u(e), () => (l ? iG(l, { error: e }) : null)));
			let f = tB(!1),
				p = tB(),
				h = tB(!!i);
			return (
				eI(() => {
					(null != e && clearTimeout(e), null != n && clearTimeout(n));
				}),
				i &&
					(n = setTimeout(() => {
						o.isUnmounted || (h.value = !1);
					}, i)),
				null != s &&
					(e = setTimeout(() => {
						if (!o.isUnmounted && !f.value && !p.value) {
							let e = Error(`Async component timed out after ${s}ms.`);
							(u(e), (p.value = e));
						}
					}, s)),
				d()
					.then(() => {
						!o.isUnmounted && ((f.value = !0), o.parent && rK(o.parent.vnode) && o.parent.update());
					})
					.catch((e) => {
						if (o.isUnmounted) {
							c = null;
							return;
						}
						(u(e), (p.value = e));
					}),
				() =>
					f.value && t
						? rz(t, o)
						: p.value && l
							? iG(l, { error: p.value })
							: r && !h.value
								? rz(r, o)
								: void 0
			);
		},
	});
});
/** @line 2873 */
() => {
	let thisRequest;
	return (
		pendingRequest ||
		(thisRequest = pendingRequest =
			loader()
				.catch((err) => {
					err = err instanceof Error ? err : new Error(String(err));
					if (userOnError) {
						return new Promise((resolve2, reject) => {
							const userRetry = () => resolve2(retry());
							const userFail = () => reject(err);
							userOnError(err, userRetry, userFail, retries + 1);
						});
					} else {
						throw err;
					}
				})
				.then((comp) => {
					if (thisRequest !== pendingRequest && pendingRequest) {
						return pendingRequest;
					}
					if (false) {
						warn$1(
							`Async component loader resolved to undefined. If you are using retry(), make sure to return its return value.`,
						);
					}
					if (comp && (comp.__esModule || comp[Symbol.toStringTag] === "Module")) {
						comp = comp.default;
					}
					if (false) {
						throw new Error(`Invalid async component load result: ${comp}`);
					}
					resolvedComp = comp;
					return comp;
				}))
	);
};
/** @line 2873 */
() => {
	let m;
	return (
		u ||
		(m = u =
			t()
				.catch((b) => {
					if (((b = b instanceof Error ? b : new Error(String(b))), l))
						return new Promise((L, U) => {
							l(
								b,
								() => L(g()),
								() => U(b),
								a + 1,
							);
						});
					throw b;
				})
				.then((b) =>
					m !== u && u
						? u
						: (b && (b.__esModule || b[Symbol.toStringTag] === "Module") && (b = b.default),
							(f = b),
							b),
				))
	);
};
/** @line 2873 */
() => {
	let e;
	return (
		c ||
		(e = c =
			n()
				.catch((e) => {
					if (((e = e instanceof Error ? e : Error(String(e))), u))
						return new Promise((t, n) => {
							u(
								e,
								() => t((f++, (c = null), d())),
								() => n(e),
								f + 1,
							);
						});
					throw e;
				})
				.then((n) =>
					e !== c && c
						? c
						: (n && (n.__esModule || "Module" === n[Symbol.toStringTag]) && (n = n.default),
							(t = n),
							n),
				))
	);
};
/** @line 2875 */
(err) => {
	err = err instanceof Error ? err : new Error(String(err));
	if (userOnError) {
		return new Promise((resolve2, reject) => {
			const userRetry = () => resolve2(retry());
			const userFail = () => reject(err);
			userOnError(err, userRetry, userFail, retries + 1);
		});
	} else {
		throw err;
	}
};
/** @line 2875 */
(b) => {
	if (((b = b instanceof Error ? b : new Error(String(b))), l))
		return new Promise((L, U) => {
			l(
				b,
				() => L(g()),
				() => U(b),
				a + 1,
			);
		});
	throw b;
};
/** @line 2875 */
(e) => {
	if (((e = e instanceof Error ? e : Error(String(e))), u))
		return new Promise((t, n) => {
			u(
				e,
				() => t((f++, (c = null), d())),
				() => n(e),
				f + 1,
			);
		});
	throw e;
};
/** @line 2878 */
(resolve2, reject) => {
	const userRetry = () => resolve2(retry());
	const userFail = () => reject(err);
	userOnError(err, userRetry, userFail, retries + 1);
};
/** @line 2886 */
(comp) => {
	if (thisRequest !== pendingRequest && pendingRequest) {
		return pendingRequest;
	}
	if (false) {
		warn$1(
			`Async component loader resolved to undefined. If you are using retry(), make sure to return its return value.`,
		);
	}
	if (comp && (comp.__esModule || comp[Symbol.toStringTag] === "Module")) {
		comp = comp.default;
	}
	if (false) {
		throw new Error(`Invalid async component load result: ${comp}`);
	}
	resolvedComp = comp;
	return comp;
};
/** @line 2886 */
(b) =>
	m !== u && u
		? u
		: (b && (b.__esModule || b[Symbol.toStringTag] === "Module") && (b = b.default), (f = b), b);
/** @line 2886 */
(n) =>
	e !== c && c
		? c
		: (n && (n.__esModule || "Module" === n[Symbol.toStringTag]) && (n = n.default), (t = n), n);
/** @line 2908 */
({
	method(el, instance, hydrate2) {
		const wasConnected = el.isConnected;
		let patched = false;
		(instance.bu || (instance.bu = [])).push(() => (patched = true));
		const performHydrate = () => {
			if (patched) {
				if (false) {
					warn$1(
						`Skipping lazy hydration for component '${getComponentName(resolvedComp) || resolvedComp.__file}': it was updated before lazy hydration performed.`,
					);
				}
				return;
			}
			if (!el.parentNode || (wasConnected && !el.isConnected)) return;
			hydrate2();
		};
		const doHydrate = hydrateStrategy
			? () => {
					const teardown = hydrateStrategy(performHydrate, (cb) => forEachElement(el, cb));
					if (teardown) {
						(instance.bum || (instance.bum = [])).push(teardown);
					}
				}
			: performHydrate;
		if (resolvedComp) {
			doHydrate();
		} else {
			load().then(() => !instance.isUnmounted && doHydrate());
		}
	},
});
/** @line 2908 */
({
	method(m, b, L) {
		let U = m.isConnected,
			O = !1;
		(b.bu || (b.bu = [])).push(() => (O = !0));
		let h = () => {
				O || !m.parentNode || (U && !m.isConnected) || L();
			},
			E = o
				? () => {
						let _ = o(h, (A) => ju(m, A));
						_ && (b.bum || (b.bum = [])).push(_);
					}
				: h;
		f ? E() : y().then(() => !b.isUnmounted && E());
	},
});
/** @line 2912 */
() => {
	if (patched) {
		if (false) {
			warn$1(
				`Skipping lazy hydration for component '${getComponentName(resolvedComp) || resolvedComp.__file}': it was updated before lazy hydration performed.`,
			);
		}
		return;
	}
	if (!el.parentNode || (wasConnected && !el.isConnected)) return;
	hydrate2();
};
/** @line 2924 */
() => {
	const teardown = hydrateStrategy(performHydrate, (cb) => forEachElement(el, cb));
	if (teardown) {
		(instance.bum || (instance.bum = [])).push(teardown);
	}
};
/** @line 2924 */
() => {
	let _ = o(h, (A) => ju(m, A));
	_ && (b.bum || (b.bum = [])).push(_);
};
/** @line 2924 */
() => {
	let t = o(s, (t) =>
		(function (e, t) {
			if (rC(e) && "[" === e.data) {
				let n = 1,
					r = e.nextSibling;
				for (; r;) {
					if (1 === r.nodeType) {
						if (!1 === t(r)) break;
					} else if (rC(r))
						if ("]" === r.data) {
							if (0 == --n) break;
						} else "[" === r.data && n++;
					r = r.nextSibling;
				}
			} else t(e);
		})(e, t),
	);
	t && (n.bum || (n.bum = [])).push(t);
};
/** @line 2942 */
({
	method() {
		const instance = currentInstance;
		markAsyncBoundary(instance);
		if (resolvedComp) {
			return () => createInnerComp(resolvedComp, instance);
		}
		const onError = (err) => {
			pendingRequest = null;
			handleError(err, instance, 13, !errorComponent, true);
		};
		if ((suspensible && instance.suspense) || isInSSRComponentSetup) {
			return load()
				.then((comp) => {
					return () => createInnerComp(comp, instance);
				})
				.catch((err) => {
					onError(err);
					return () =>
						errorComponent
							? createVNode(errorComponent, {
									error: err,
								})
							: null;
				});
		}
		const loaded = ref(false);
		const error = ref();
		const delayed = ref(!!delay);
		let timeoutTimer;
		let delayTimer;
		onScopeDispose(() => {
			if (timeoutTimer != null) clearTimeout(timeoutTimer);
			if (delayTimer != null) clearTimeout(delayTimer);
		});
		if (delay) {
			delayTimer = setTimeout(() => {
				if (instance.isUnmounted) return;
				delayed.value = false;
			}, delay);
		}
		if (timeout != null) {
			timeoutTimer = setTimeout(() => {
				if (instance.isUnmounted) return;
				if (!loaded.value && !error.value) {
					const err = new Error(`Async component timed out after ${timeout}ms.`);
					onError(err);
					error.value = err;
				}
			}, timeout);
		}
		load()
			.then(() => {
				if (instance.isUnmounted) return;
				loaded.value = true;
				if (instance.parent && isKeepAlive(instance.parent.vnode)) {
					instance.parent.update();
				}
			})
			.catch((err) => {
				if (instance.isUnmounted) {
					pendingRequest = null;
					return;
				}
				onError(err);
				error.value = err;
			});
		return () => {
			if (loaded.value && resolvedComp) {
				return createInnerComp(resolvedComp, instance);
			} else if (error.value && errorComponent) {
				return createVNode(errorComponent, {
					error: error.value,
				});
			} else if (loadingComponent && !delayed.value) {
				return createInnerComp(loadingComponent, instance);
			}
		};
	},
});
/** @line 2942 */
({
	method() {
		let m = Te;
		if ((_o(m), f)) return () => ks(f, m);
		let b = (_) => {
			((u = null), ln(_, m, 13, !s, !0));
		};
		if ((c && m.suspense) || on)
			return y()
				.then((_) => () => ks(_, m))
				.catch((_) => (b(_), () => (s ? fe(s, { error: _ }) : null)));
		let L = qt(!1),
			U = qt(),
			O = qt(!!r),
			h,
			E;
		return (
			Gt(() => {
				(h != null && clearTimeout(h), E != null && clearTimeout(E));
			}),
			r &&
				(E = setTimeout(() => {
					m.isUnmounted || (O.value = !1);
				}, r)),
			i != null &&
				(h = setTimeout(() => {
					if (!m.isUnmounted && !L.value && !U.value) {
						let _ = new Error(`Async component timed out after ${i}ms.`);
						(b(_), (U.value = _));
					}
				}, i)),
			y()
				.then(() => {
					m.isUnmounted || ((L.value = !0), m.parent && cs(m.parent.vnode) && m.parent.update());
				})
				.catch((_) => {
					if (m.isUnmounted) {
						u = null;
						return;
					}
					(b(_), (U.value = _));
				}),
			() => {
				if (L.value && f) return ks(f, m);
				if (U.value && s) return fe(s, { error: U.value });
				if (n && !O.value) return ks(n, m);
			}
		);
	},
});
/** @line 2942 */
({
	method() {
		let e,
			n,
			o = i7;
		if ((rm(o), t)) return () => rz(t, o);
		let u = (e) => {
			((c = null), nc(e, o, 13, !l, !0));
		};
		if ((a && o.suspense) || ol)
			return d()
				.then((e) => () => rz(e, o))
				.catch((e) => (u(e), () => (l ? iG(l, { error: e }) : null)));
		let f = tB(!1),
			p = tB(),
			h = tB(!!i);
		return (
			eI(() => {
				(null != e && clearTimeout(e), null != n && clearTimeout(n));
			}),
			i &&
				(n = setTimeout(() => {
					o.isUnmounted || (h.value = !1);
				}, i)),
			null != s &&
				(e = setTimeout(() => {
					if (!o.isUnmounted && !f.value && !p.value) {
						let e = Error(`Async component timed out after ${s}ms.`);
						(u(e), (p.value = e));
					}
				}, s)),
			d()
				.then(() => {
					!o.isUnmounted && ((f.value = !0), o.parent && rK(o.parent.vnode) && o.parent.update());
				})
				.catch((e) => {
					if (o.isUnmounted) {
						c = null;
						return;
					}
					(u(e), (p.value = e));
				}),
			() =>
				f.value && t
					? rz(t, o)
					: p.value && l
						? iG(l, { error: p.value })
						: r && !h.value
							? rz(r, o)
							: void 0
		);
	},
});
/** @line 2984 */
() => {
	if (instance.isUnmounted) return;
	if (!loaded.value && !error.value) {
		const err = new Error(`Async component timed out after ${timeout}ms.`);
		onError(err);
		error.value = err;
	}
};
/** @line 2984 */
() => {
	if (!m.isUnmounted && !L.value && !U.value) {
		let _ = new Error(`Async component timed out after ${i}ms.`);
		(b(_), (U.value = _));
	}
};
/** @line 2984 */
() => {
	if (!o.isUnmounted && !f.value && !p.value) {
		let e = Error(`Async component timed out after ${s}ms.`);
		(u(e), (p.value = e));
	}
};
/** @line 2995 */
() => {
	if (instance.isUnmounted) return;
	loaded.value = true;
	if (instance.parent && isKeepAlive(instance.parent.vnode)) {
		instance.parent.update();
	}
};
/** @line 2995 */
() => {
	m.isUnmounted || ((L.value = !0), m.parent && cs(m.parent.vnode) && m.parent.update());
};
/** @line 2995 */
() => {
	!o.isUnmounted && ((f.value = !0), o.parent && rK(o.parent.vnode) && o.parent.update());
};
/** @line 3009 */
() => {
	if (loaded.value && resolvedComp) {
		return createInnerComp(resolvedComp, instance);
	} else if (error.value && errorComponent) {
		return createVNode(errorComponent, {
			error: error.value,
		});
	} else if (loadingComponent && !delayed.value) {
		return createInnerComp(loadingComponent, instance);
	}
};
/** @line 3009 */
() => {
	if (L.value && f) return ks(f, m);
	if (U.value && s) return fe(s, { error: U.value });
	if (n && !O.value) return ks(n, m);
};
/** @line 3009 */
() =>
	f.value && t
		? rz(t, o)
		: p.value && l
			? iG(l, { error: p.value })
			: r && !h.value
				? rz(r, o)
				: void 0;
/** @line 3026 */
(function createInnerComp(comp, parent) {
	const { ref: ref2, props, children, ce } = parent.vnode;
	const vnode = createVNode(comp, props, children);
	vnode.ref = ref2;
	vnode.ce = ce;
	delete parent.vnode.ce;
	return vnode;
});
/** @line 3026 */
(function ks(e, t) {
	let { ref: n, props: s, children: r, ce: o } = t.vnode,
		i = fe(e, s, r);
	return ((i.ref = n), (i.ce = o), delete t.vnode.ce, i);
});
/** @line 3047 */
({
	method(props, { slots }) {
		const instance = getCurrentInstance();
		const sharedContext = instance.ctx;
		if (!sharedContext.renderer) {
			return () => {
				const children = slots.default && slots.default();
				return children && children.length === 1 ? children[0] : children;
			};
		}
		const cache = /* @__PURE__ */ new Map();
		const keys = /* @__PURE__ */ new Set();
		let current = null;
		if (__VUE_PROD_DEVTOOLS__) {
			instance.__v_cache = cache;
		}
		const parentSuspense = instance.suspense;
		const {
			renderer: {
				p: patch,
				m: move,
				um: _unmount,
				o: { createElement },
			},
		} = sharedContext;
		const storageContainer = createElement("div");
		sharedContext.activate = (vnode, container, anchor, namespace, optimized) => {
			const instance2 = vnode.component;
			move(vnode, container, anchor, 0, parentSuspense);
			patch(
				instance2.vnode,
				vnode,
				container,
				anchor,
				instance2,
				parentSuspense,
				namespace,
				vnode.slotScopeIds,
				optimized,
			);
			queuePostRenderEffect(() => {
				instance2.isDeactivated = false;
				if (instance2.a) {
					invokeArrayFns(instance2.a);
				}
				const vnodeHook = vnode.props && vnode.props.onVnodeMounted;
				if (vnodeHook) {
					invokeVNodeHook(vnodeHook, instance2.parent, vnode);
				}
			}, parentSuspense);
			if (__VUE_PROD_DEVTOOLS__) {
				devtoolsComponentAdded(instance2);
			}
		};
		sharedContext.deactivate = (vnode) => {
			const cached = cache.get(vnode.key == null ? vnode.type : vnode.key);
			if (!cached || cached.component !== vnode.component) {
				return false;
			}
			const instance2 = vnode.component;
			invalidateMount(instance2.m);
			invalidateMount(instance2.a);
			move(vnode, storageContainer, null, 1, parentSuspense);
			queuePostRenderEffect(() => {
				if (instance2.da) {
					invokeArrayFns(instance2.da);
				}
				const vnodeHook = vnode.props && vnode.props.onVnodeUnmounted;
				if (vnodeHook) {
					invokeVNodeHook(vnodeHook, instance2.parent, vnode);
				}
				instance2.isDeactivated = true;
			}, parentSuspense);
			if (__VUE_PROD_DEVTOOLS__) {
				devtoolsComponentAdded(instance2);
			}
			if (false) {
				instance2.__keepAliveStorageContainer = storageContainer;
			}
			return true;
		};
		function unmount(vnode) {
			resetShapeFlag(vnode);
			_unmount(vnode, instance, parentSuspense, true);
		}
		function pruneCache(filter) {
			cache.forEach((vnode, key) => {
				const name = getComponentName(
					isAsyncWrapper(vnode) ? vnode.type.__asyncResolved || {} : vnode.type,
				);
				if (name && !filter(name)) {
					pruneCacheEntry(key);
				}
			});
		}
		function pruneCacheEntry(key) {
			const cached = cache.get(key);
			if (cached && (!current || !isSameVNodeType(cached, current))) {
				unmount(cached);
			} else if (current && (current.key == null ? current.type : current.key) === key) {
				resetShapeFlag(current);
				if (cached) resetShapeFlag(cached);
			}
			cache.delete(key);
			keys.delete(key);
		}
		watch2(
			() => [props.include, props.exclude],
			([include, exclude]) => {
				include && pruneCache((name) => matches(include, name));
				exclude && pruneCache((name) => !matches(exclude, name));
			},
			// prune post-render after `current` has been updated
			{ flush: "post", deep: true },
		);
		let pendingCacheKey = null;
		const cacheSubtree = () => {
			if (pendingCacheKey != null) {
				if (isSuspense(instance.subTree.type)) {
					const cacheInnerChild = () => {
						const vnode = getInnerChild(instance.subTree);
						if (vnode.component) {
							cache.set(pendingCacheKey, vnode);
						}
					};
					if (instance.subTree.suspense.pendingBranch) {
						queuePostRenderEffect(cacheInnerChild, instance.subTree.suspense);
					} else {
						cacheInnerChild();
					}
				} else {
					cache.set(pendingCacheKey, getInnerChild(instance.subTree));
				}
			}
		};
		onMounted(cacheSubtree);
		onUpdated(cacheSubtree);
		onBeforeUnmount(() => {
			cache.forEach((cached) => {
				const { subTree, suspense } = instance;
				const vnode = getInnerChild(subTree);
				if (cached.type === vnode.type && cached.key === vnode.key) {
					resetShapeFlag(vnode);
					const da = vnode.component.da;
					da && queuePostRenderEffect(da, suspense);
					return;
				}
				unmount(cached);
			});
		});
		return () => {
			pendingCacheKey = null;
			if (!slots.default) {
				return (current = null);
			}
			const children = slots.default();
			const rawVNode = children[0];
			if (children.length > 1) {
				if (false) {
					warn$1(`KeepAlive should contain exactly one component child.`);
				}
				current = null;
				return children;
			} else if (!isVNode(rawVNode) || (!(rawVNode.shapeFlag & 4) && !(rawVNode.shapeFlag & 128))) {
				current = null;
				return rawVNode;
			}
			let vnode = getInnerChild(rawVNode);
			if (vnode.type === Comment) {
				current = null;
				return vnode;
			}
			const comp = vnode.type;
			const name = getComponentName(
				isAsyncWrapper(vnode) ? vnode.type.__asyncResolved || {} : comp,
			);
			const { include, exclude, max } = props;
			if (
				(include && (!name || !matches(include, name))) ||
				(exclude && name && matches(exclude, name))
			) {
				vnode.shapeFlag &= -257;
				current = vnode;
				return rawVNode;
			}
			const key = vnode.key == null ? comp : vnode.key;
			const cachedVNode = cache.get(key);
			if (vnode.el) {
				vnode = cloneVNode(vnode);
				if (rawVNode.shapeFlag & 128) {
					rawVNode.ssContent = vnode;
				}
			}
			pendingCacheKey = key;
			if (cachedVNode) {
				vnode.el = cachedVNode.el;
				vnode.component = cachedVNode.component;
				if (vnode.transition) {
					setTransitionHooks(vnode, vnode.transition);
				}
				vnode.shapeFlag |= 512;
				keys.delete(key);
				keys.add(key);
			} else {
				keys.add(key);
				if (max && keys.size > parseInt(max, 10)) {
					pruneCacheEntry(keys.values().next().value);
				}
			}
			vnode.shapeFlag |= 256;
			current = vnode;
			return isSuspense(rawVNode.type) ? rawVNode : vnode;
		};
	},
});
/** @line 3047 */
({
	method(e, { slots: t }) {
		let n = xe(),
			s = n.ctx;
		if (!s.renderer)
			return () => {
				let O = t.default && t.default();
				return O && O.length === 1 ? O[0] : O;
			};
		let r = new Map(),
			o = new Set(),
			i = null;
		__VUE_PROD_DEVTOOLS__ && (n.__v_cache = r);
		let c = n.suspense,
			{
				renderer: {
					p: l,
					m: u,
					um: f,
					o: { createElement: a },
				},
			} = s,
			g = a("div");
		((s.activate = (O, h, E, _, A) => {
			let N = O.component;
			(u(O, h, E, 0, c),
				l(N.vnode, O, h, E, N, c, _, O.slotScopeIds, A),
				ge(() => {
					((N.isDeactivated = !1), N.a && Ct(N.a));
					let w = O.props && O.props.onVnodeMounted;
					w && $e(w, N.parent, O);
				}, c),
				__VUE_PROD_DEVTOOLS__ && Zr(N));
		}),
			(s.deactivate = (O) => {
				let h = r.get(O.key == null ? O.type : O.key);
				if (!h || h.component !== O.component) return !1;
				let E = O.component;
				return (
					Ws(E.m),
					Ws(E.a),
					u(O, g, null, 1, c),
					ge(() => {
						E.da && Ct(E.da);
						let _ = O.props && O.props.onVnodeUnmounted;
						(_ && $e(_, E.parent, O), (E.isDeactivated = !0));
					}, c),
					__VUE_PROD_DEVTOOLS__ && Zr(E),
					!0
				);
			}));
		function y(O) {
			(Ms(O), f(O, n, c, !0));
		}
		function m(O) {
			r.forEach((h, E) => {
				let _ = Zs(Et(h) ? h.type.__asyncResolved || {} : h.type);
				_ && !O(_) && b(E);
			});
		}
		function b(O) {
			let h = r.get(O);
			(h && (!i || !qe(h, i))
				? y(h)
				: i && (i.key == null ? i.type : i.key) === O && (Ms(i), h && Ms(h)),
				r.delete(O),
				o.delete(O));
		}
		tn(
			() => [e.include, e.exclude],
			([O, h]) => {
				(O && m((E) => Wn(O, E)), h && m((E) => !Wn(h, E)));
			},
			{ flush: "post", deep: !0 },
		);
		let L = null,
			U = () => {
				if (L != null)
					if (Ys(n.subTree.type)) {
						let O = () => {
							let h = Is(n.subTree);
							h.component && r.set(L, h);
						};
						n.subTree.suspense.pendingBranch ? ge(O, n.subTree.suspense) : O();
					} else r.set(L, Is(n.subTree));
			};
		return (
			wn(U),
			ls(U),
			cr(() => {
				r.forEach((O) => {
					let { subTree: h, suspense: E } = n,
						_ = Is(h);
					if (O.type === _.type && O.key === _.key) {
						Ms(_);
						let A = _.component.da;
						A && ge(A, E);
						return;
					}
					y(O);
				});
			}),
			() => {
				if (((L = null), !t.default)) return (i = null);
				let O = t.default(),
					h = O[0];
				if (O.length > 1) return ((i = null), O);
				if (!Nt(h) || (!(h.shapeFlag & 4) && !(h.shapeFlag & 128))) return ((i = null), h);
				let E = Is(h);
				if (E.type === he) return ((i = null), E);
				let _ = E.type,
					A = Zs(Et(E) ? E.type.__asyncResolved || {} : _),
					{ include: N, exclude: w, max: V } = e;
				if ((N && (!A || !Wn(N, A))) || (w && A && Wn(w, A)))
					return ((E.shapeFlag &= -257), (i = E), h);
				let I = E.key == null ? _ : E.key,
					P = r.get(I);
				return (
					E.el && ((E = at(E)), h.shapeFlag & 128 && (h.ssContent = E)),
					(L = I),
					P
						? ((E.el = P.el),
							(E.component = P.component),
							E.transition && Je(E, E.transition),
							(E.shapeFlag |= 512),
							o.delete(I),
							o.add(I))
						: (o.add(I), V && o.size > parseInt(V, 10) && b(o.values().next().value)),
					(E.shapeFlag |= 256),
					(i = E),
					Ys(h.type) ? h : E
				);
			}
		);
	},
});
/** @line 3072 */
(vnode, container, anchor, namespace, optimized) => {
	const instance2 = vnode.component;
	move(vnode, container, anchor, 0, parentSuspense);
	patch(
		instance2.vnode,
		vnode,
		container,
		anchor,
		instance2,
		parentSuspense,
		namespace,
		vnode.slotScopeIds,
		optimized,
	);
	queuePostRenderEffect(() => {
		instance2.isDeactivated = false;
		if (instance2.a) {
			invokeArrayFns(instance2.a);
		}
		const vnodeHook = vnode.props && vnode.props.onVnodeMounted;
		if (vnodeHook) {
			invokeVNodeHook(vnodeHook, instance2.parent, vnode);
		}
	}, parentSuspense);
	if (__VUE_PROD_DEVTOOLS__) {
		devtoolsComponentAdded(instance2);
	}
};
/** @line 3072 */
(O, h, E, _, A) => {
	let N = O.component;
	(u(O, h, E, 0, c),
		l(N.vnode, O, h, E, N, c, _, O.slotScopeIds, A),
		ge(() => {
			((N.isDeactivated = !1), N.a && Ct(N.a));
			let w = O.props && O.props.onVnodeMounted;
			w && $e(w, N.parent, O);
		}, c),
		__VUE_PROD_DEVTOOLS__ && Zr(N));
};
/** @line 3086 */
() => {
	instance2.isDeactivated = false;
	if (instance2.a) {
		invokeArrayFns(instance2.a);
	}
	const vnodeHook = vnode.props && vnode.props.onVnodeMounted;
	if (vnodeHook) {
		invokeVNodeHook(vnodeHook, instance2.parent, vnode);
	}
};
/** @line 3086 */
() => {
	((N.isDeactivated = !1), N.a && Ct(N.a));
	let w = O.props && O.props.onVnodeMounted;
	w && $e(w, N.parent, O);
};
/** @line 3100 */
(vnode) => {
	const cached = cache.get(vnode.key == null ? vnode.type : vnode.key);
	if (!cached || cached.component !== vnode.component) {
		return false;
	}
	const instance2 = vnode.component;
	invalidateMount(instance2.m);
	invalidateMount(instance2.a);
	move(vnode, storageContainer, null, 1, parentSuspense);
	queuePostRenderEffect(() => {
		if (instance2.da) {
			invokeArrayFns(instance2.da);
		}
		const vnodeHook = vnode.props && vnode.props.onVnodeUnmounted;
		if (vnodeHook) {
			invokeVNodeHook(vnodeHook, instance2.parent, vnode);
		}
		instance2.isDeactivated = true;
	}, parentSuspense);
	if (__VUE_PROD_DEVTOOLS__) {
		devtoolsComponentAdded(instance2);
	}
	if (false) {
		instance2.__keepAliveStorageContainer = storageContainer;
	}
	return true;
};
/** @line 3100 */
(O) => {
	let h = r.get(O.key == null ? O.type : O.key);
	if (!h || h.component !== O.component) return !1;
	let E = O.component;
	return (
		Ws(E.m),
		Ws(E.a),
		u(O, g, null, 1, c),
		ge(() => {
			E.da && Ct(E.da);
			let _ = O.props && O.props.onVnodeUnmounted;
			(_ && $e(_, E.parent, O), (E.isDeactivated = !0));
		}, c),
		__VUE_PROD_DEVTOOLS__ && Zr(E),
		!0
	);
};
/** @line 3100 */
(e) => {
	let t = l.get(null == e.key ? e.type : e.key);
	if (!t || t.component !== e.component) return !1;
	let n = e.component;
	return (
		ig(n.m),
		ig(n.a),
		u(e, d, null, 1, s),
		ia(() => {
			n.da && J(n.da);
			let t = e.props && e.props.onVnodeUnmounted;
			(t && i3(t, n.parent, e), (n.isDeactivated = !0));
		}, s),
		__VUE_PROD_DEVTOOLS__ && nP(n),
		!0
	);
};
/** @line 3111 */
() => {
	if (instance2.da) {
		invokeArrayFns(instance2.da);
	}
	const vnodeHook = vnode.props && vnode.props.onVnodeUnmounted;
	if (vnodeHook) {
		invokeVNodeHook(vnodeHook, instance2.parent, vnode);
	}
	instance2.isDeactivated = true;
};
/** @line 3111 */
() => {
	E.da && Ct(E.da);
	let _ = O.props && O.props.onVnodeUnmounted;
	(_ && $e(_, E.parent, O), (E.isDeactivated = !0));
};
/** @line 3133 */
(function pruneCache(filter) {
	cache.forEach((vnode, key) => {
		const name = getComponentName(
			isAsyncWrapper(vnode) ? vnode.type.__asyncResolved || {} : vnode.type,
		);
		if (name && !filter(name)) {
			pruneCacheEntry(key);
		}
	});
});
/** @line 3133 */
(function m(O) {
	r.forEach((h, E) => {
		let _ = Zs(Et(h) ? h.type.__asyncResolved || {} : h.type);
		_ && !O(_) && b(E);
	});
});
/** @line 3134 */
(vnode, key) => {
	const name = getComponentName(
		isAsyncWrapper(vnode) ? vnode.type.__asyncResolved || {} : vnode.type,
	);
	if (name && !filter(name)) {
		pruneCacheEntry(key);
	}
};
/** @line 3134 */
(h, E) => {
	let _ = Zs(Et(h) ? h.type.__asyncResolved || {} : h.type);
	_ && !O(_) && b(E);
};
/** @line 3143 */
(function pruneCacheEntry(key) {
	const cached = cache.get(key);
	if (cached && (!current || !isSameVNodeType(cached, current))) {
		unmount(cached);
	} else if (current && (current.key == null ? current.type : current.key) === key) {
		resetShapeFlag(current);
		if (cached) resetShapeFlag(cached);
	}
	cache.delete(key);
	keys.delete(key);
});
/** @line 3143 */
(function b(O) {
	let h = r.get(O);
	(h && (!i || !qe(h, i))
		? y(h)
		: i && (i.key == null ? i.type : i.key) === O && (Ms(i), h && Ms(h)),
		r.delete(O),
		o.delete(O));
});
/** @line 3143 */
(function _(e) {
	let t = l.get(e);
	(!t || (o && iW(t, o))
		? o && (null == o.key ? o.type : o.key) === e && (rZ(o), t && rZ(t))
		: p(t),
		l.delete(e),
		i.delete(e));
});
/** @line 3156 */
([include, exclude]) => {
	include && pruneCache((name) => matches(include, name));
	exclude && pruneCache((name) => !matches(exclude, name));
};
/** @line 3156 */
([O, h]) => {
	(O && m((E) => Wn(O, E)), h && m((E) => !Wn(h, E)));
};
/** @line 3164 */
() => {
	if (pendingCacheKey != null) {
		if (isSuspense(instance.subTree.type)) {
			const cacheInnerChild = () => {
				const vnode = getInnerChild(instance.subTree);
				if (vnode.component) {
					cache.set(pendingCacheKey, vnode);
				}
			};
			if (instance.subTree.suspense.pendingBranch) {
				queuePostRenderEffect(cacheInnerChild, instance.subTree.suspense);
			} else {
				cacheInnerChild();
			}
		} else {
			cache.set(pendingCacheKey, getInnerChild(instance.subTree));
		}
	}
};
/** @line 3164 */
() => {
	if (L != null)
		if (Ys(n.subTree.type)) {
			let O = () => {
				let h = Is(n.subTree);
				h.component && r.set(L, h);
			};
			n.subTree.suspense.pendingBranch ? ge(O, n.subTree.suspense) : O();
		} else r.set(L, Is(n.subTree));
};
/** @line 3164 */
() => {
	if (null != v)
		if (iy(n.subTree.type)) {
			let e = () => {
				let e = rQ(n.subTree);
				e.component && l.set(v, e);
			};
			n.subTree.suspense.pendingBranch ? ia(e, n.subTree.suspense) : e();
		} else l.set(v, rQ(n.subTree));
};
/** @line 3185 */
() => {
	cache.forEach((cached) => {
		const { subTree, suspense } = instance;
		const vnode = getInnerChild(subTree);
		if (cached.type === vnode.type && cached.key === vnode.key) {
			resetShapeFlag(vnode);
			const da = vnode.component.da;
			da && queuePostRenderEffect(da, suspense);
			return;
		}
		unmount(cached);
	});
};
/** @line 3185 */
() => {
	r.forEach((O) => {
		let { subTree: h, suspense: E } = n,
			_ = Is(h);
		if (O.type === _.type && O.key === _.key) {
			Ms(_);
			let A = _.component.da;
			A && ge(A, E);
			return;
		}
		y(O);
	});
};
/** @line 3186 */
(cached) => {
	const { subTree, suspense } = instance;
	const vnode = getInnerChild(subTree);
	if (cached.type === vnode.type && cached.key === vnode.key) {
		resetShapeFlag(vnode);
		const da = vnode.component.da;
		da && queuePostRenderEffect(da, suspense);
		return;
	}
	unmount(cached);
};
/** @line 3186 */
(O) => {
	let { subTree: h, suspense: E } = n,
		_ = Is(h);
	if (O.type === _.type && O.key === _.key) {
		Ms(_);
		let A = _.component.da;
		A && ge(A, E);
		return;
	}
	y(O);
};
/** @line 3198 */
() => {
	pendingCacheKey = null;
	if (!slots.default) {
		return (current = null);
	}
	const children = slots.default();
	const rawVNode = children[0];
	if (children.length > 1) {
		if (false) {
			warn$1(`KeepAlive should contain exactly one component child.`);
		}
		current = null;
		return children;
	} else if (!isVNode(rawVNode) || (!(rawVNode.shapeFlag & 4) && !(rawVNode.shapeFlag & 128))) {
		current = null;
		return rawVNode;
	}
	let vnode = getInnerChild(rawVNode);
	if (vnode.type === Comment) {
		current = null;
		return vnode;
	}
	const comp = vnode.type;
	const name = getComponentName(isAsyncWrapper(vnode) ? vnode.type.__asyncResolved || {} : comp);
	const { include, exclude, max } = props;
	if (
		(include && (!name || !matches(include, name))) ||
		(exclude && name && matches(exclude, name))
	) {
		vnode.shapeFlag &= -257;
		current = vnode;
		return rawVNode;
	}
	const key = vnode.key == null ? comp : vnode.key;
	const cachedVNode = cache.get(key);
	if (vnode.el) {
		vnode = cloneVNode(vnode);
		if (rawVNode.shapeFlag & 128) {
			rawVNode.ssContent = vnode;
		}
	}
	pendingCacheKey = key;
	if (cachedVNode) {
		vnode.el = cachedVNode.el;
		vnode.component = cachedVNode.component;
		if (vnode.transition) {
			setTransitionHooks(vnode, vnode.transition);
		}
		vnode.shapeFlag |= 512;
		keys.delete(key);
		keys.add(key);
	} else {
		keys.add(key);
		if (max && keys.size > parseInt(max, 10)) {
			pruneCacheEntry(keys.values().next().value);
		}
	}
	vnode.shapeFlag |= 256;
	current = vnode;
	return isSuspense(rawVNode.type) ? rawVNode : vnode;
};
/** @line 3198 */
() => {
	if (((L = null), !t.default)) return (i = null);
	let O = t.default(),
		h = O[0];
	if (O.length > 1) return ((i = null), O);
	if (!Nt(h) || (!(h.shapeFlag & 4) && !(h.shapeFlag & 128))) return ((i = null), h);
	let E = Is(h);
	if (E.type === he) return ((i = null), E);
	let _ = E.type,
		A = Zs(Et(E) ? E.type.__asyncResolved || {} : _),
		{ include: N, exclude: w, max: V } = e;
	if ((N && (!A || !Wn(N, A))) || (w && A && Wn(w, A))) return ((E.shapeFlag &= -257), (i = E), h);
	let I = E.key == null ? _ : E.key,
		P = r.get(I);
	return (
		E.el && ((E = at(E)), h.shapeFlag & 128 && (h.ssContent = E)),
		(L = I),
		P
			? ((E.el = P.el),
				(E.component = P.component),
				E.transition && Je(E, E.transition),
				(E.shapeFlag |= 512),
				o.delete(I),
				o.add(I))
			: (o.add(I), V && o.size > parseInt(V, 10) && b(o.values().next().value)),
		(E.shapeFlag |= 256),
		(i = E),
		Ys(h.type) ? h : E
	);
};
/** @line 3198 */
() => {
	if (((v = null), !t.default)) return (o = null);
	let n = t.default(),
		r = n[0];
	if (n.length > 1) return ((o = null), n);
	if (!iB(r) || (!(4 & r.shapeFlag) && !(128 & r.shapeFlag))) return ((o = null), r);
	let s = rQ(r);
	if (s.type === iN) return ((o = null), s);
	let a = s.type,
		u = o_(rB(s) ? s.type.__asyncResolved || {} : a),
		{ include: c, exclude: f, max: d } = e;
	if ((c && (!u || !rq(c, u))) || (f && u && rq(f, u))) return ((s.shapeFlag &= -257), (o = s), r);
	let p = null == s.key ? a : s.key,
		h = l.get(p);
	return (
		s.el && ((s = iJ(s)), 128 & r.shapeFlag && (r.ssContent = s)),
		(v = p),
		h
			? ((s.el = h.el),
				(s.component = h.component),
				s.transition && rp(s, s.transition),
				(s.shapeFlag |= 512),
				i.delete(p),
				i.add(p))
			: (i.add(p), d && i.size > parseInt(d, 10) && _(i.values().next().value)),
		(s.shapeFlag |= 256),
		(o = s),
		iy(r.type) ? r : s
	);
};
/** @line 3261 */
(function matches(pattern, name) {
	if (isArray(pattern)) {
		return pattern.some((p2) => matches(p2, name));
	} else if (isString(pattern)) {
		return pattern.split(",").includes(name);
	} else if (isRegExp(pattern)) {
		pattern.lastIndex = 0;
		return pattern.test(name);
	}
	return false;
});
/** @line 3261 */
(function Wn(e, t) {
	return H(e)
		? e.some((n) => Wn(n, t))
		: ne(e)
			? e.split(",").includes(t)
			: ti(e)
				? ((e.lastIndex = 0), e.test(t))
				: !1;
});
/** @line 3278 */
(function registerKeepAliveHook(hook, type, target = currentInstance) {
	const wrappedHook =
		hook.__wdc ||
		(hook.__wdc = () => {
			let current = target;
			while (current) {
				if (current.isDeactivated) {
					return;
				}
				current = current.parent;
			}
			return hook();
		});
	injectHook(type, wrappedHook, target);
	if (target) {
		let current = target.parent;
		while (current && current.parent) {
			if (isKeepAlive(current.parent.vnode)) {
				injectToKeepAliveRoot(wrappedHook, type, target, current);
			}
			current = current.parent;
		}
	}
});
/** @line 3278 */
(function Dc(e, t, n = Te) {
	let s =
		e.__wdc ||
		(e.__wdc = () => {
			let r = n;
			for (; r;) {
				if (r.isDeactivated) return;
				r = r.parent;
			}
			return e();
		});
	if ((Zn(t, s, n), n)) {
		let r = n.parent;
		for (; r && r.parent;) (cs(r.parent.vnode) && Yu(s, t, n, r), (r = r.parent));
	}
});
/** @line 3278 */
(function rJ(e, t, n = i7) {
	let r =
		e.__wdc ||
		(e.__wdc = () => {
			let t = n;
			for (; t;) {
				if (t.isDeactivated) return;
				t = t.parent;
			}
			return e();
		});
	if ((r0(t, r, n), n)) {
		let e = n.parent;
		for (; e && e.parent;)
			(rK(e.parent.vnode) &&
				(function (e, t, n, r) {
					let l = r0(t, e, r, !0);
					r0("um", () => O(r[t], l), n).flags = 16;
				})(r, t, n, e),
				(e = e.parent));
	}
});
/** @line 3300 */
(function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
	const injected = injectHook(
		type,
		hook,
		keepAliveRoot,
		true,
		/* prepend */
	);
	const removal = injectHook("um", () => remove(keepAliveRoot[type], injected), target);
	removal.flags = 16;
});
/** @line 3300 */
(function Yu(e, t, n, s) {
	let r = Zn(t, e, s, !0),
		o = Zn("um", () => An(s[t], r), n);
	o.flags = 16;
});
/** @line 3323 */
(function injectHook(type, hook, target = currentInstance, prepend = false) {
	if (target) {
		const hooks = target[type] || (target[type] = []);
		const wrappedHook =
			hook.__weh ||
			(hook.__weh = (...args) => {
				pauseTracking();
				const reset = setCurrentInstance(target);
				const res = callWithAsyncErrorHandling(hook, target, type, args);
				reset();
				resetTracking();
				return res;
			});
		if (prepend) {
			hooks.unshift(wrappedHook);
		} else {
			hooks.push(wrappedHook);
		}
		return wrappedHook;
	} else if (false) {
		const apiName = toHandlerKey(ErrorTypeStrings$1[type].replace(/ hook$/, ""));
		warn$1(
			`${apiName} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement.`,
		);
	}
});
/** @line 3323 */
(function Zn(e, t, n = Te, s = !1) {
	if (n) {
		let r = n[e] || (n[e] = []),
			o =
				t.__weh ||
				(t.__weh = (...i) => {
					je();
					let c = Tn(n),
						l = Fe(t, n, e, i);
					return (c(), Be(), l);
				});
		return (s ? r.unshift(o) : r.push(o), o);
	}
});
/** @line 3326 */
(...args) => {
	pauseTracking();
	const reset = setCurrentInstance(target);
	const res = callWithAsyncErrorHandling(hook, target, type, args);
	reset();
	resetTracking();
	return res;
};
/** @line 3326 */
(...i) => {
	je();
	let c = Tn(n),
		l = Fe(t, n, e, i);
	return (c(), Be(), l);
};
/** @line 3347 */
(lifecycle) =>
	(hook, target = currentInstance) => {
		if (!isInSSRComponentSetup || lifecycle === "sp") {
			injectHook(lifecycle, (...args) => hook(...args), target);
		}
	};
/** @line 3347 */
(e) =>
	(t, n = Te) => {
		(!on || e === "sp") && Zn(e, (...s) => t(...s), n);
	};
/** @line 3347 */
(e) =>
	(t, n = i7) => {
		(ol && "sp" !== e) || r0(e, (...e) => t(...e), n);
	};
/** @line 3387 */
(function resolveAsset(type, name, warnMissing = true, maybeSelfReference = false) {
	const instance = currentRenderingInstance || currentInstance;
	if (instance) {
		const Component = instance.type;
		if (type === COMPONENTS) {
			const selfName = getComponentName(Component, false);
			if (
				selfName &&
				(selfName === name ||
					selfName === camelize(name) ||
					selfName === capitalize(camelize(name)))
			) {
				return Component;
			}
		}
		const res =
			// local registration
			// check instance[type] first which is resolved for options API
			resolve(instance[type] || Component[type], name) || // global registration
			resolve(instance.appContext[type], name);
		if (!res && maybeSelfReference) {
			return Component;
		}
		if (false) {
			const extra =
				type === COMPONENTS
					? `
If this is a native custom element, make sure to exclude it from component resolution via compilerOptions.isCustomElement.`
					: ``;
			warn$1(`Failed to resolve ${type.slice(0, -1)}: ${name}${extra}`);
		}
		return res;
	} else if (false) {
		warn$1(`resolve${capitalize(type.slice(0, -1))} can only be used in render() or setup().`);
	}
});
/** @line 3387 */
(function yo(e, t, n = !0, s = !1) {
	let r = Se || Te;
	if (r) {
		let o = r.type;
		if (e === Eo) {
			let c = Zs(o, !1);
			if (c && (c === t || c === pe(t) || c === Dt(pe(t)))) return o;
		}
		let i = Zi(r[e] || o[e], t) || Zi(r.appContext[e], t);
		return !i && s ? o : i;
	}
});
/** @line 3425 */
(function renderList(source, renderItem, cache, index) {
	let ret;
	const cached = cache && cache[index];
	const sourceIsArray = isArray(source);
	if (sourceIsArray || isString(source)) {
		const sourceIsReactiveArray = sourceIsArray && isReactive(source);
		let needsWrap = false;
		let isReadonlySource = false;
		if (sourceIsReactiveArray) {
			needsWrap = !isShallow(source);
			isReadonlySource = isReadonly(source);
			source = shallowReadArray(source);
		}
		ret = new Array(source.length);
		for (let i = 0, l = source.length; i < l; i++) {
			ret[i] = renderItem(
				needsWrap
					? isReadonlySource
						? toReadonly(toReactive(source[i]))
						: toReactive(source[i])
					: source[i],
				i,
				void 0,
				cached && cached[i],
			);
		}
	} else if (typeof source === "number") {
		if (!Number.isInteger(source) || source < 0) {
			if (false) {
				warn$1(`The v-for range expects a positive integer value but got ${source}.`);
			}
			ret = [];
		} else {
			ret = new Array(source);
			for (let i = 0; i < source; i++) {
				ret[i] = renderItem(i + 1, i, void 0, cached && cached[i]);
			}
		}
	} else if (isObject(source)) {
		if (source[Symbol.iterator]) {
			ret = Array.from(source, (item, i) => renderItem(item, i, void 0, cached && cached[i]));
		} else {
			const keys = Object.keys(source);
			ret = new Array(keys.length);
			for (let i = 0, l = keys.length; i < l; i++) {
				const key = keys[i];
				ret[i] = renderItem(source[key], key, i, cached && cached[i]);
			}
		}
	} else {
		ret = [];
	}
	if (cache) {
		cache[index] = ret;
	}
	return ret;
});
/** @line 3425 */
(function Xu(e, t, n, s) {
	let r,
		o = n && n[s],
		i = H(e);
	if (i || ne(e)) {
		let c = i && Me(e),
			l = !1,
			u = !1;
		(c && ((l = !ye(e)), (u = Ce(e)), (e = Hn(e))), (r = new Array(e.length)));
		for (let f = 0, a = e.length; f < a; f++)
			r[f] = t(l ? (u ? mt(Ie(e[f])) : Ie(e[f])) : e[f], f, void 0, o && o[f]);
	} else if (typeof e == "number")
		if (!Number.isInteger(e) || e < 0) r = [];
		else {
			r = new Array(e);
			for (let c = 0; c < e; c++) r[c] = t(c + 1, c, void 0, o && o[c]);
		}
	else if (ee(e))
		if (e[Symbol.iterator]) r = Array.from(e, (c, l) => t(c, l, void 0, o && o[l]));
		else {
			let c = Object.keys(e);
			r = new Array(c.length);
			for (let l = 0, u = c.length; l < u; l++) {
				let f = c[l];
				r[l] = t(e[f], f, l, o && o[l]);
			}
		}
	else r = [];
	return (n && (n[s] = r), r);
});
/** @line 3425 */
(function lu(e, t, n, r) {
	let l,
		i = n && n[r],
		o = A(e);
	if (o || V(e)) {
		let n = o && tV(e),
			r = !1,
			s = !1;
		(n && ((r = !tM(e)), (s = tD(e)), (e = e5(e))), (l = Array(e.length)));
		for (let n = 0, o = e.length; n < o; n++)
			l[n] = t(r ? (s ? tj(t$(e[n])) : t$(e[n])) : e[n], n, void 0, i && i[n]);
	} else if ("number" == typeof e)
		if (!Number.isInteger(e) || e < 0) l = [];
		else {
			l = Array(e);
			for (let n = 0; n < e; n++) l[n] = t(n + 1, n, void 0, i && i[n]);
		}
	else if (M(e))
		if (e[Symbol.iterator]) l = Array.from(e, (e, n) => t(e, n, void 0, i && i[n]));
		else {
			let n = Object.keys(e);
			l = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				l[r] = t(e[o], o, r, i && i[r]);
			}
		}
	else l = [];
	return (n && (n[r] = l), l);
});
/** @line 3484 */
(function createSlots(slots, dynamicSlots) {
	for (let i = 0; i < dynamicSlots.length; i++) {
		const slot = dynamicSlots[i];
		if (isArray(slot)) {
			for (let j = 0; j < slot.length; j++) {
				slots[slot[j].name] = slot[j].fn;
			}
		} else if (slot) {
			slots[slot.name] = slot.key
				? (...args) => {
						const res = slot.fn(...args);
						if (res) res.key = slot.key;
						return res;
					}
				: slot.fn;
		}
	}
	return slots;
});
/** @line 3484 */
(function Zu(e, t) {
	for (let n = 0; n < t.length; n++) {
		let s = t[n];
		if (H(s)) for (let r = 0; r < s.length; r++) e[s[r].name] = s[r].fn;
		else
			s &&
				(e[s.name] = s.key
					? (...r) => {
							let o = s.fn(...r);
							return (o && (o.key = s.key), o);
						}
					: s.fn);
	}
	return e;
});
/** @line 3502 */
(function renderSlot(slots, name, props, fallback, noSlotted, branchKey) {
	if (props == null) props = {};
	if (
		currentRenderingInstance.ce ||
		(currentRenderingInstance.parent &&
			isAsyncWrapper(currentRenderingInstance.parent) &&
			currentRenderingInstance.parent.ce)
	) {
		const slotProps =
			branchKey != null && props.key == null ? extend({}, props, { key: branchKey }) : props;
		const hasProps = Object.keys(slotProps).length > 0;
		if (name !== "default") slotProps.name = name;
		return (
			openBlock(),
			createBlock(
				Fragment,
				null,
				[createVNode("slot", slotProps, fallback && fallback())],
				hasProps ? -2 : 64,
			)
		);
	}
	let slot = slots[name];
	if (false) {
		warn$1(
			`SSR-optimized slot function detected in a non-SSR-optimized render function. You need to mark this component with $dynamic-slots in the parent template.`,
		);
		slot = () => [];
	}
	if (slot && slot._c) {
		slot._d = false;
	}
	const prevStackSize = blockStack.length;
	openBlock();
	let rendered;
	try {
		const validSlotContent = slot && ensureValidVNode(slot(props));
		const slotKey =
			props.key ||
			branchKey || // slot content array of a dynamic conditional slot may have a branch
			// key attached in the `createSlots` helper, respect that
			(validSlotContent && validSlotContent.key);
		rendered = createBlock(
			Fragment,
			{
				key:
					(slotKey && !isSymbol(slotKey) ? slotKey : `_${name}`) + // #7256 force differentiate fallback content from actual content
					(!validSlotContent && fallback ? "_fb" : ""),
			},
			validSlotContent || (fallback ? fallback() : []),
			validSlotContent && slots._ === 1 ? 64 : -2,
		);
	} catch (err) {
		for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
		throw err;
	} finally {
		if (slot && slot._c) {
			slot._d = true;
		}
	}
	if (!noSlotted && rendered.scopeId) {
		rendered.slotScopeIds = [rendered.scopeId + "-s"];
	}
	return rendered;
});
/** @line 3502 */
(function Qu(e, t, n, s, r, o) {
	if ((n == null && (n = {}), Se.ce || (Se.parent && Et(Se.parent) && Se.parent.ce))) {
		let u = o != null && n.key == null ? te({}, n, { key: o }) : n,
			f = Object.keys(u).length > 0;
		return (
			t !== "default" && (u.name = t), ts(), zs(de, null, [fe("slot", u, s && s())], f ? -2 : 64)
		);
	}
	let i = e[t];
	i && i._c && (i._d = !1);
	let c = vt.length;
	ts();
	let l;
	try {
		let u = i && vo(i(n)),
			f = n.key || o || (u && u.key);
		l = zs(
			de,
			{ key: (f && !De(f) ? f : `_${t}`) + (!u && s ? "_fb" : "") },
			u || (s ? s() : []),
			u && e._ === 1 ? 64 : -2,
		);
	} catch (u) {
		for (let f = vt.length; f > c; f--) fr();
		throw u;
	} finally {
		i && i._c && (i._d = !0);
	}
	return (!r && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l);
});
/** @line 3502 */
(function lf(e, t, n, r, l, i) {
	let o;
	if ((null == n && (n = {}), nD.ce || (nD.parent && rB(nD.parent) && nD.parent.ce))) {
		let e = null != i && null == n.key ? k({}, n, { key: i }) : n,
			l = Object.keys(e).length > 0;
		return (
			"default" !== t && (e.name = t), iM(), iH(iR, null, [iG("slot", e, r && r())], l ? -2 : 64)
		);
	}
	let s = e[t];
	s && s._c && (s._d = !1);
	let a = iV.length;
	iM();
	try {
		let l = s && ld(s(n)),
			a = n.key || i || (l && l.key);
		o = iH(
			iR,
			{ key: (a && !D(a) ? a : `_${t}`) + (!l && r ? "_fb" : "") },
			l || (r ? r() : []),
			l && 1 === e._ ? 64 : -2,
		);
	} catch (e) {
		for (let e = iV.length; e > a; e--) iL();
		throw e;
	} finally {
		s && s._c && (s._d = !0);
	}
	return (!l && o.scopeId && (o.slotScopeIds = [o.scopeId + "-s"]), o);
});
/** @line 3555 */
(function ensureValidVNode(vnodes) {
	return vnodes.some((child) => {
		if (!isVNode(child)) return true;
		if (child.type === Comment) return false;
		if (child.type === Fragment && !ensureValidVNode(child.children)) return false;
		return true;
	})
		? vnodes
		: null;
});
/** @line 3555 */
(function vo(e) {
	return e.some((t) => (Nt(t) ? !(t.type === he || (t.type === de && !vo(t.children))) : !0))
		? e
		: null;
});
/** @line 3555 */
(function ld(e) {
	return e.some((e) => !iB(e) || (e.type !== iN && (e.type !== iR || !!ld(e.children)))) ? e : null;
});
/** @line 3556 */
(child) => {
	if (!isVNode(child)) return true;
	if (child.type === Comment) return false;
	if (child.type === Fragment && !ensureValidVNode(child.children)) return false;
	return true;
};
/** @line 3565 */
(function toHandlers(obj, preserveCaseIfNecessary) {
	const ret = {};
	if (false) {
		warn$1(`v-on with no argument expects an object value.`);
		return ret;
	}
	for (const key in obj) {
		ret[preserveCaseIfNecessary && /[A-Z]/.test(key) ? `on:${key}` : toHandlerKey(key)] = obj[key];
	}
	return ret;
});
/** @line 3565 */
(function ef(e, t) {
	let n = {};
	for (let s in e) n[t && /[A-Z]/.test(s) ? `on:${s}` : Kt(s)] = e[s];
	return n;
});
/** @line 3637 */
({
	method({ _: instance }, key) {
		if (key === "__v_skip") {
			return true;
		}
		const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
		if (false) {
			return true;
		}
		if (key[0] !== "$") {
			const n = accessCache[key];
			if (n !== void 0) {
				switch (n) {
					case 1:
						return setupState[key];
					case 2:
						return data[key];
					case 4:
						return ctx[key];
					case 3:
						return props[key];
				}
			} else if (hasSetupBinding(setupState, key)) {
				accessCache[key] = 1;
				return setupState[key];
			} else if (__VUE_OPTIONS_API__ && data !== EMPTY_OBJ && hasOwn(data, key)) {
				accessCache[key] = 2;
				return data[key];
			} else if (hasOwn(props, key)) {
				accessCache[key] = 3;
				return props[key];
			} else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
				accessCache[key] = 4;
				return ctx[key];
			} else if (!__VUE_OPTIONS_API__ || shouldCacheAccess) {
				accessCache[key] = 0;
			}
		}
		const publicGetter = publicPropertiesMap[key];
		let cssModule, globalProperties;
		if (publicGetter) {
			if (key === "$attrs") {
				track(instance.attrs, "get", "");
			} else if (false) {
				track(instance, "get", key);
			}
			return publicGetter(instance);
		} else if (
			// css module (injected by vue-loader)
			(cssModule = type.__cssModules) &&
			(cssModule = cssModule[key])
		) {
			return cssModule;
		} else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
			accessCache[key] = 4;
			return ctx[key];
		} else if (
			// global properties
			((globalProperties = appContext.config.globalProperties), hasOwn(globalProperties, key))
		) {
			{
				return globalProperties[key];
			}
		} else if (false) {
			if (data !== EMPTY_OBJ && isReservedPrefix(key[0]) && hasOwn(data, key)) {
				warn$1(
					`Property ${JSON.stringify(
						key,
					)} must be accessed via $data because it starts with a reserved character ("$" or "_") and is not proxied on the render context.`,
				);
			} else if (instance === currentRenderingInstance) {
				warn$1(
					`Property ${JSON.stringify(key)} was accessed during render but is not defined on instance.`,
				);
			}
		}
	},
});
/** @line 3637 */
({
	method({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: s, data: r, props: o, accessCache: i, type: c, appContext: l } = e;
		if (t[0] !== "$") {
			let g = i[t];
			if (g !== void 0)
				switch (g) {
					case 1:
						return s[t];
					case 2:
						return r[t];
					case 4:
						return n[t];
					case 3:
						return o[t];
				}
			else {
				if (qr(s, t)) return ((i[t] = 1), s[t]);
				if (__VUE_OPTIONS_API__ && r !== Z && Q(r, t)) return ((i[t] = 2), r[t]);
				if (Q(o, t)) return ((i[t] = 3), o[t]);
				if (n !== Z && Q(n, t)) return ((i[t] = 4), n[t]);
				(!__VUE_OPTIONS_API__ || so) && (i[t] = 0);
			}
		}
		let u = zn[t],
			f,
			a;
		if (u) return (t === "$attrs" && be(e.attrs, "get", ""), u(e));
		if ((f = c.__cssModules) && (f = f[t])) return f;
		if (n !== Z && Q(n, t)) return ((i[t] = 4), n[t]);
		if (((a = l.config.globalProperties), Q(a, t))) return a[t];
	},
});
/** @line 3637 */
({
	method({ _: e }, t) {
		let n, r;
		if ("__v_skip" === t) return !0;
		let { ctx: l, setupState: i, data: o, props: s, accessCache: a, type: u, appContext: c } = e;
		if ("$" !== t[0]) {
			let e = a[t];
			if (void 0 !== e)
				switch (e) {
					case 1:
						return i[t];
					case 2:
						return o[t];
					case 4:
						return l[t];
					case 3:
						return s[t];
				}
			else {
				if (lv(i, t)) return ((a[t] = 1), i[t]);
				if (__VUE_OPTIONS_API__ && o !== y && w(o, t)) return ((a[t] = 2), o[t]);
				if (w(s, t)) return ((a[t] = 3), s[t]);
				if (l !== y && w(l, t)) return ((a[t] = 4), l[t]);
				(!__VUE_OPTIONS_API__ || lV) && (a[t] = 0);
			}
		}
		let f = l_[t];
		return f
			? ("$attrs" === t && e8(e.attrs, "get", ""), f(e))
			: (n = u.__cssModules) && (n = n[t])
				? n
				: l !== y && w(l, t)
					? ((a[t] = 4), l[t])
					: w((r = c.config.globalProperties), t)
						? r[t]
						: void 0;
	},
});
/** @line 3715 */
({
	method({ _: instance }, key, value) {
		const { data, setupState, ctx } = instance;
		if (hasSetupBinding(setupState, key)) {
			setupState[key] = value;
			return true;
		} else if (false) {
			warn$1(`Cannot mutate <script setup> binding "${key}" from Options API.`);
			return false;
		} else if (__VUE_OPTIONS_API__ && data !== EMPTY_OBJ && hasOwn(data, key)) {
			data[key] = value;
			return true;
		} else if (hasOwn(instance.props, key)) {
			return false;
		}
		if (key[0] === "$" && key.slice(1) in instance) {
			return false;
		} else {
			if (false) {
				Object.defineProperty(ctx, key, {
					enumerable: true,
					configurable: true,
					value,
				});
			} else {
				ctx[key] = value;
			}
		}
		return true;
	},
});
/** @line 3715 */
({
	method({ _: e }, t, n) {
		let { data: s, setupState: r, ctx: o } = e;
		return qr(r, t)
			? ((r[t] = n), !0)
			: __VUE_OPTIONS_API__ && s !== Z && Q(s, t)
				? ((s[t] = n), !0)
				: Q(e.props, t) || (t[0] === "$" && t.slice(1) in e)
					? !1
					: ((o[t] = n), !0);
	},
});
/** @line 3715 */
({
	method({ _: e }, t, n) {
		let { data: r, setupState: l, ctx: i } = e;
		return lv(l, t)
			? ((l[t] = n), !0)
			: __VUE_OPTIONS_API__ && r !== y && w(r, t)
				? ((r[t] = n), !0)
				: !w(e.props, t) && !("$" === t[0] && t.slice(1) in e) && ((i[t] = n), !0);
	},
});
/** @line 3748 */
({
	method({ _: { data, setupState, accessCache, ctx, appContext, props, type } }, key) {
		let cssModules;
		return !!(
			accessCache[key] ||
			(__VUE_OPTIONS_API__ && data !== EMPTY_OBJ && key[0] !== "$" && hasOwn(data, key)) ||
			hasSetupBinding(setupState, key) ||
			hasOwn(props, key) ||
			hasOwn(ctx, key) ||
			hasOwn(publicPropertiesMap, key) ||
			hasOwn(appContext.config.globalProperties, key) ||
			((cssModules = type.__cssModules) && cssModules[key])
		);
	},
});
/** @line 3748 */
({
	method(
		{ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: l, props: i, type: o } },
		s,
	) {
		let a;
		return !!(
			n[s] ||
			(__VUE_OPTIONS_API__ && e !== y && "$" !== s[0] && w(e, s)) ||
			lv(t, s) ||
			w(i, s) ||
			w(r, s) ||
			w(l_, s) ||
			w(l.config.globalProperties, s) ||
			((a = o.__cssModules) && a[s])
		);
	},
});
/** @line 3754 */
({
	method(target, key, descriptor) {
		if (descriptor.get != null) {
			target._.accessCache[key] = 0;
		} else if (hasOwn(descriptor, "value")) {
			this.set(target, key, descriptor.value, null);
		}
		return Reflect.defineProperty(target, key, descriptor);
	},
});
/** @line 3754 */
({
	method(e, t, n) {
		return (
			n.get != null ? (e._.accessCache[t] = 0) : Q(n, "value") && this.set(e, t, n.value, null),
			Reflect.defineProperty(e, t, n)
		);
	},
});
/** @line 3754 */
({
	method(e, t, n) {
		return (
			null != n.get ? (e._.accessCache[t] = 0) : w(n, "value") && this.set(e, t, n.value, null),
			Reflect.defineProperty(e, t, n)
		);
	},
});
/** @line 3778 */
({
	method(_, key) {
		const has = key[0] !== "_" && !isGloballyAllowed(key);
		if (false) {
			warn$1(
				`Property ${JSON.stringify(
					key,
				)} should not start with _ which is a reserved prefix for Vue internals.`,
			);
		}
		return has;
	},
});
/** @line 3895 */
(function getContext(calledFunctionName) {
	const i = getCurrentInstance();
	if (false) {
		warn$1(`${calledFunctionName}() called without active instance.`);
	}
	return i.setupContext || (i.setupContext = createSetupContext(i));
});
/** @line 3908 */
(function mergeDefaults(raw, defaults) {
	const props = normalizePropsOrEmits(raw);
	for (const key in defaults) {
		if (key.startsWith("__skip")) continue;
		let opt = props[key];
		if (opt) {
			if (isArray(opt) || isFunction(opt)) {
				opt = props[key] = { type: opt, default: defaults[key] };
			} else {
				opt.default = defaults[key];
			}
		} else if (opt === null) {
			opt = props[key] = { default: defaults[key] };
		} else if (false) {
			warn$1(`props default key "${key}" has no corresponding declaration.`);
		}
		if (opt && defaults[`__skip_${key}`]) {
			opt.skipFactory = true;
		}
	}
	return props;
});
/** @line 3908 */
(function pf(e, t) {
	let n = Qn(e);
	for (let s in t) {
		if (s.startsWith("__skip")) continue;
		let r = n[s];
		(r
			? H(r) || K(r)
				? (r = n[s] = { type: r, default: t[s] })
				: (r.default = t[s])
			: r === null && (r = n[s] = { default: t[s] }),
			r && t[`__skip_${s}`] && (r.skipFactory = !0));
	}
	return n;
});
/** @line 3908 */
(function lR(e, t) {
	let n = lA(e);
	for (let e in t) {
		if (e.startsWith("__skip")) continue;
		let r = n[e];
		(r
			? A(r) || I(r)
				? (r = n[e] = { type: r, default: t[e] })
				: (r.default = t[e])
			: null === r && (r = n[e] = { default: t[e] }),
			r && t[`__skip_${e}`] && (r.skipFactory = !0));
	}
	return n;
});
/** @line 3930 */
(function mergeModels(a, b) {
	if (!a || !b) return a || b;
	if (isArray(a) && isArray(b)) return a.concat(b);
	return extend({}, normalizePropsOrEmits(a), normalizePropsOrEmits(b));
});
/** @line 3930 */
(function df(e, t) {
	return !e || !t ? e || t : H(e) && H(t) ? e.concat(t) : te({}, Qn(e), Qn(t));
});
/** @line 3930 */
(function lP(e, t) {
	return e && t ? (A(e) && A(t) ? e.concat(t) : k({}, lA(e), lA(t))) : e || t;
});
/** @line 3935 */
(function createPropsRestProxy(props, excludedKeys) {
	const ret = {};
	for (const key in props) {
		if (!excludedKeys.includes(key)) {
			Object.defineProperty(ret, key, {
				enumerable: true,
				get: () => props[key],
			});
		}
	}
	return ret;
});
/** @line 3935 */
(function hf(e, t) {
	let n = {};
	for (let s in e)
		t.includes(s) || Object.defineProperty(n, s, { enumerable: !0, get: () => e[s] });
	return n;
});
/** @line 3947 */
(function withAsyncContext(getAwaitable) {
	const ctx = getCurrentInstance();
	const inSSRSetup = isInSSRComponentSetup;
	if (false) {
		warn$1(`withAsyncContext called without active current instance. This is likely a bug.`);
	}
	let awaitable = getAwaitable();
	unsetCurrentInstance();
	if (inSSRSetup) {
		setInSSRSetupState(false);
	}
	const restore = () => {
		setCurrentInstance(ctx);
		if (inSSRSetup) {
			setInSSRSetupState(true);
		}
	};
	const cleanup = () => {
		if (getCurrentInstance() !== ctx) ctx.scope.off();
		unsetCurrentInstance();
		if (inSSRSetup) {
			setInSSRSetupState(false);
		}
	};
	if (isPromise(awaitable)) {
		awaitable = awaitable.catch((e) => {
			restore();
			Promise.resolve().then(() => Promise.resolve().then(cleanup));
			throw e;
		});
	}
	return [
		awaitable,
		() => {
			restore();
			Promise.resolve().then(cleanup);
		},
	];
});
/** @line 3947 */
(function gf(e) {
	let t = xe(),
		n = on,
		s = e();
	(ss(), n && Lt(!1));
	let r = () => {
			(Tn(t), n && Lt(!0));
		},
		o = () => {
			(xe() !== t && t.scope.off(), ss(), n && Lt(!1));
		};
	return (
		gs(s) &&
			(s = s.catch((i) => {
				throw (r(), Promise.resolve().then(() => Promise.resolve().then(o)), i);
			})),
		[
			s,
			() => {
				(r(), Promise.resolve().then(o));
			},
		]
	);
});
/** @line 4000 */
(function applyOptions(instance) {
	const options = resolveMergedOptions(instance);
	const publicThis = instance.proxy;
	const ctx = instance.ctx;
	shouldCacheAccess = false;
	if (options.beforeCreate) {
		callHook(options.beforeCreate, instance, "bc");
	}
	const {
		// state
		data: dataOptions,
		computed: computedOptions,
		methods,
		watch: watchOptions,
		provide: provideOptions,
		inject: injectOptions,
		// lifecycle
		created,
		beforeMount,
		mounted,
		beforeUpdate,
		updated,
		activated,
		deactivated,
		beforeDestroy,
		beforeUnmount,
		destroyed,
		unmounted,
		render: render2,
		renderTracked,
		renderTriggered,
		errorCaptured,
		serverPrefetch,
		// public API
		expose,
		inheritAttrs,
		// assets
		components,
		directives,
		filters,
	} = options;
	const checkDuplicateProperties = false ? createDuplicateChecker() : null;
	if (false) {
		const [propsOptions] = instance.propsOptions;
		if (propsOptions) {
			for (const key in propsOptions) {
				checkDuplicateProperties("Props", key);
			}
		}
	}
	if (injectOptions) {
		resolveInjections(injectOptions, ctx, checkDuplicateProperties);
	}
	if (methods) {
		for (const key in methods) {
			const methodHandler = methods[key];
			if (isFunction(methodHandler)) {
				if (false) {
					Object.defineProperty(ctx, key, {
						value: methodHandler.bind(publicThis),
						configurable: true,
						enumerable: true,
						writable: true,
					});
				} else {
					ctx[key] = methodHandler.bind(publicThis);
				}
				if (false) {
					checkDuplicateProperties("Methods", key);
				}
			} else if (false) {
				warn$1(
					`Method "${key}" has type "${typeof methodHandler}" in the component definition. Did you reference the function correctly?`,
				);
			}
		}
	}
	if (dataOptions) {
		if (false) {
			warn$1(`The data option must be a function. Plain object usage is no longer supported.`);
		}
		const data = dataOptions.call(publicThis, publicThis);
		if (false) {
			warn$1(
				`data() returned a Promise - note data() cannot be async; If you intend to perform data fetching before component renders, use async setup() + <Suspense>.`,
			);
		}
		if (!isObject(data)) {
		} else {
			instance.data = reactive(data);
			if (false) {
				for (const key in data) {
					checkDuplicateProperties("Data", key);
					if (!isReservedPrefix(key[0])) {
						Object.defineProperty(ctx, key, {
							configurable: true,
							enumerable: true,
							get: () => data[key],
							set: NOOP,
						});
					}
				}
			}
		}
	}
	shouldCacheAccess = true;
	if (computedOptions) {
		for (const key in computedOptions) {
			const opt = computedOptions[key];
			const get = isFunction(opt)
				? opt.bind(publicThis, publicThis)
				: isFunction(opt.get)
					? opt.get.bind(publicThis, publicThis)
					: NOOP;
			if (false) {
				warn$1(`Computed property "${key}" has no getter.`);
			}
			const set =
				!isFunction(opt) && isFunction(opt.set)
					? opt.set.bind(publicThis)
					: false
						? () => {
								warn$1(`Write operation failed: computed property "${key}" is readonly.`);
							}
						: NOOP;
			const c = computed2({
				get,
				set,
			});
			Object.defineProperty(ctx, key, {
				enumerable: true,
				configurable: true,
				get: () => c.value,
				set: (v) => (c.value = v),
			});
			if (false) {
				checkDuplicateProperties("Computed", key);
			}
		}
	}
	if (watchOptions) {
		for (const key in watchOptions) {
			createWatcher(watchOptions[key], ctx, publicThis, key);
		}
	}
	if (provideOptions) {
		const provides = isFunction(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
		Reflect.ownKeys(provides).forEach((key) => {
			provide(key, provides[key]);
		});
	}
	if (created) {
		callHook(created, instance, "c");
	}
	function registerLifecycleHook(register, hook) {
		if (isArray(hook)) {
			hook.forEach((_hook) => register(_hook.bind(publicThis)));
		} else if (hook) {
			register(hook.bind(publicThis));
		}
	}
	registerLifecycleHook(onBeforeMount, beforeMount);
	registerLifecycleHook(onMounted, mounted);
	registerLifecycleHook(onBeforeUpdate, beforeUpdate);
	registerLifecycleHook(onUpdated, updated);
	registerLifecycleHook(onActivated, activated);
	registerLifecycleHook(onDeactivated, deactivated);
	registerLifecycleHook(onErrorCaptured, errorCaptured);
	registerLifecycleHook(onRenderTracked, renderTracked);
	registerLifecycleHook(onRenderTriggered, renderTriggered);
	registerLifecycleHook(onBeforeUnmount, beforeUnmount);
	registerLifecycleHook(onUnmounted, unmounted);
	registerLifecycleHook(onServerPrefetch, serverPrefetch);
	if (isArray(expose)) {
		if (expose.length) {
			const exposed = instance.exposed || (instance.exposed = {});
			expose.forEach((key) => {
				Object.defineProperty(exposed, key, {
					get: () => publicThis[key],
					set: (val) => (publicThis[key] = val),
					enumerable: true,
				});
			});
		} else if (!instance.exposed) {
			instance.exposed = {};
		}
	}
	if (render2 && instance.render === NOOP) {
		instance.render = render2;
	}
	if (inheritAttrs != null) {
		instance.inheritAttrs = inheritAttrs;
	}
	if (components) instance.components = components;
	if (directives) instance.directives = directives;
	if (serverPrefetch) {
		markAsyncBoundary(instance);
	}
});
/** @line 4000 */
(function _f(e) {
	let t = No(e),
		n = e.proxy,
		s = e.ctx;
	((so = !1), t.beforeCreate && Qi(t.beforeCreate, e, "bc"));
	let {
		data: r,
		computed: o,
		methods: i,
		watch: c,
		provide: l,
		inject: u,
		created: f,
		beforeMount: a,
		mounted: g,
		beforeUpdate: y,
		updated: m,
		activated: b,
		deactivated: L,
		beforeDestroy: U,
		beforeUnmount: O,
		destroyed: h,
		unmounted: E,
		render: _,
		renderTracked: A,
		renderTriggered: N,
		errorCaptured: w,
		serverPrefetch: V,
		expose: I,
		inheritAttrs: P,
		components: C,
		directives: W,
		filters: Y,
	} = t;
	if ((u && mf(u, s, null), i))
		for (let X in i) {
			let G = i[X];
			K(G) && (s[X] = G.bind(n));
		}
	if (r) {
		let X = r.call(n, n);
		ee(X) && (e.data = En(X));
	}
	if (((so = !0), o))
		for (let X in o) {
			let G = o[X],
				ce = K(G) ? G.bind(n, n) : K(G.get) ? G.get.bind(n, n) : Oe,
				se = !K(G) && K(G.set) ? G.set.bind(n) : Oe,
				ve = hl({ get: ce, set: se });
			Object.defineProperty(s, X, {
				enumerable: !0,
				configurable: !0,
				get: () => ve.value,
				set: (ae) => (ve.value = ae),
			});
		}
	if (c) for (let X in c) Mc(c[X], s, n, X);
	if (l) {
		let X = K(l) ? l.call(n) : l;
		Reflect.ownKeys(X).forEach((G) => {
			hc(G, X[G]);
		});
	}
	f && Qi(f, e, "c");
	function F(X, G) {
		H(G) ? G.forEach((ce) => X(ce.bind(n))) : G && X(G.bind(n));
	}
	if (
		(F(Cc, a),
		F(wn, g),
		F(ir, y),
		F(ls, m),
		F(Tc, b),
		F(Sc, L),
		F(Rc, w),
		F(Ac, A),
		F(xc, N),
		F(cr, O),
		F(lr, E),
		F(Vc, V),
		H(I))
	)
		if (I.length) {
			let X = e.exposed || (e.exposed = {});
			I.forEach((G) => {
				Object.defineProperty(X, G, { get: () => n[G], set: (ce) => (n[G] = ce), enumerable: !0 });
			});
		} else e.exposed || (e.exposed = {});
	(_ && e.render === Oe && (e.render = _),
		P != null && (e.inheritAttrs = P),
		C && (e.components = C),
		W && (e.directives = W),
		V && _o(e));
});
/** @line 4150 */
(function registerLifecycleHook(register, hook) {
	if (isArray(hook)) {
		hook.forEach((_hook) => register(_hook.bind(publicThis)));
	} else if (hook) {
		register(hook.bind(publicThis));
	}
});
/** @line 4150 */
(function F(X, G) {
	H(G) ? G.forEach((ce) => X(ce.bind(n))) : G && X(G.bind(n));
});
/** @line 4172 */
(G) => {
	Object.defineProperty(X, G, { get: () => n[G], set: (ce) => (n[G] = ce), enumerable: !0 });
};
/** @line 4195 */
(function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
	if (isArray(injectOptions)) {
		injectOptions = normalizeInject(injectOptions);
	}
	for (const key in injectOptions) {
		const opt = injectOptions[key];
		let injected;
		if (isObject(opt)) {
			if ("default" in opt) {
				injected = inject(opt.from || key, opt.default, true);
			} else {
				injected = inject(opt.from || key);
			}
		} else {
			injected = inject(opt);
		}
		if (isRef2(injected)) {
			Object.defineProperty(ctx, key, {
				enumerable: true,
				configurable: true,
				get: () => injected.value,
				set: (v) => (injected.value = v),
			});
		} else {
			ctx[key] = injected;
		}
		if (false) {
			checkDuplicateProperties("Inject", key);
		}
	}
});
/** @line 4195 */
(function mf(e, t, n = Oe) {
	H(e) && (e = ro(e));
	for (let s in e) {
		let r = e[s],
			o;
		(ee(r)
			? "default" in r
				? (o = Gn(r.from || s, r.default, !0))
				: (o = Gn(r.from || s))
			: (o = Gn(r)),
			ue(o)
				? Object.defineProperty(t, s, {
						enumerable: !0,
						configurable: !0,
						get: () => o.value,
						set: (i) => (o.value = i),
					})
				: (t[s] = o));
	}
});
/** @line 4230 */
(function callHook(hook, instance, type) {
	callWithAsyncErrorHandling(
		isArray(hook) ? hook.map((h2) => h2.bind(instance.proxy)) : hook.bind(instance.proxy),
		instance,
		type,
	);
});
/** @line 4237 */
(function createWatcher(raw, ctx, publicThis, key) {
	let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
	if (isString(raw)) {
		const handler = ctx[raw];
		if (isFunction(handler)) {
			{
				watch2(getter, handler);
			}
		} else if (false) {
			warn$1(`Invalid watch handler specified by key "${raw}"`, handler);
		}
	} else if (isFunction(raw)) {
		{
			watch2(getter, raw.bind(publicThis));
		}
	} else if (isObject(raw)) {
		if (isArray(raw)) {
			raw.forEach((r) => createWatcher(r, ctx, publicThis, key));
		} else {
			const handler = isFunction(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
			if (isFunction(handler)) {
				watch2(getter, handler, raw);
			} else if (false) {
				warn$1(`Invalid watch handler specified by key "${raw.handler}"`, handler);
			}
		}
	} else if (false) {
		warn$1(`Invalid watch option: "${key}"`, raw);
	}
});
/** @line 4237 */
(function Mc(e, t, n, s) {
	let r = s.includes(".") ? Ec(n, s) : () => n[s];
	if (ne(e)) {
		let o = t[e];
		K(o) && tn(r, o);
	} else if (K(e)) tn(r, e.bind(n));
	else if (ee(e))
		if (H(e)) e.forEach((o) => Mc(o, t, n, s));
		else {
			let o = K(e.handler) ? e.handler.bind(n) : t[e.handler];
			K(o) && tn(r, o, e);
		}
});
/** @line 4267 */
(function resolveMergedOptions(instance) {
	const base = instance.type;
	const { mixins, extends: extendsOptions } = base;
	const {
		mixins: globalMixins,
		optionsCache: cache,
		config: { optionMergeStrategies },
	} = instance.appContext;
	const cached = cache.get(base);
	let resolved;
	if (cached) {
		resolved = cached;
	} else if (!globalMixins.length && !mixins && !extendsOptions) {
		resolved = base;
	} else {
		resolved = {};
		if (globalMixins.length) {
			globalMixins.forEach((m) => mergeOptions(resolved, m, optionMergeStrategies, true));
		}
		mergeOptions(resolved, base, optionMergeStrategies);
	}
	if (isObject(base)) {
		cache.set(base, resolved);
	}
	return resolved;
});
/** @line 4267 */
(function No(e) {
	let t = e.type,
		{ mixins: n, extends: s } = t,
		{
			mixins: r,
			optionsCache: o,
			config: { optionMergeStrategies: i },
		} = e.appContext,
		c = o.get(t),
		l;
	return (
		c
			? (l = c)
			: !r.length && !n && !s
				? (l = t)
				: ((l = {}), r.length && r.forEach((u) => Ks(l, u, i, !0)), Ks(l, t, i)),
		ee(t) && o.set(t, l),
		l
	);
});
/** @line 4267 */
(function lM(e) {
	let t,
		n = e.type,
		{ mixins: r, extends: l } = n,
		{
			mixins: i,
			optionsCache: o,
			config: { optionMergeStrategies: s },
		} = e.appContext,
		a = o.get(n);
	return (
		a
			? (t = a)
			: i.length || r || l
				? ((t = {}), i.length && i.forEach((e) => lL(t, e, s, !0)), lL(t, n, s))
				: (t = n),
		M(n) && o.set(n, t),
		t
	);
});
/** @line 4295 */
(function mergeOptions(to, from, strats, asMixin = false) {
	const { mixins, extends: extendsOptions } = from;
	if (extendsOptions) {
		mergeOptions(to, extendsOptions, strats, true);
	}
	if (mixins) {
		mixins.forEach((m) => mergeOptions(to, m, strats, true));
	}
	for (const key in from) {
		if (asMixin && key === "expose") {
		} else {
			const strat = internalOptionMergeStrats[key] || (strats && strats[key]);
			to[key] = strat ? strat(to[key], from[key]) : from[key];
		}
	}
	return to;
});
/** @line 4295 */
(function Ks(e, t, n, s = !1) {
	let { mixins: r, extends: o } = t;
	(o && Ks(e, o, n, !0), r && r.forEach((i) => Ks(e, i, n, !0)));
	for (let i in t)
		if (!(s && i === "expose")) {
			let c = Ef[i] || (n && n[i]);
			e[i] = c ? c(e[i], t[i]) : t[i];
		}
	return e;
});
/** @line 4295 */
(function lL(e, t, n, r = !1) {
	let { mixins: l, extends: i } = t;
	for (let o in (i && lL(e, i, n, !0), l && l.forEach((t) => lL(e, t, n, !0)), t))
		if (r && "expose" === o);
		else {
			let r = lU[o] || (n && n[o]);
			e[o] = r ? r(e[o], t[o]) : t[o];
		}
	return e;
});
/** @line 4348 */
(function mergeDataFn(to, from) {
	if (!from) {
		return to;
	}
	if (!to) {
		return from;
	}
	return function mergedDataFn() {
		return extend(
			isFunction(to) ? to.call(this, this) : to,
			isFunction(from) ? from.call(this, this) : from,
		);
	};
});
/** @line 4348 */
(function ec(e, t) {
	return t
		? e
			? function () {
					return te(K(e) ? e.call(this, this) : e, K(t) ? t.call(this, this) : t);
				}
			: t
		: e;
});
/** @line 4355 */
(function mergedDataFn() {
	return extend(
		isFunction(to) ? to.call(this, this) : to,
		isFunction(from) ? from.call(this, this) : from,
	);
});
/** @line 4365 */
(function normalizeInject(raw) {
	if (isArray(raw)) {
		const res = {};
		for (let i = 0; i < raw.length; i++) {
			res[raw[i]] = raw[i];
		}
		return res;
	}
	return raw;
});
/** @line 4365 */
(function ro(e) {
	if (H(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
});
/** @line 4381 */
(function mergeEmitsOrPropsOptions(to, from) {
	if (to) {
		if (isArray(to) && isArray(from)) {
			return [.../* @__PURE__ */ new Set([...to, ...from])];
		}
		return extend(
			/* @__PURE__ */ Object.create(null),
			normalizePropsOrEmits(to),
			normalizePropsOrEmits(from != null ? from : {}),
		);
	} else {
		return from;
	}
});
/** @line 4381 */
(function tc(e, t) {
	return e
		? H(e) && H(t)
			? [...new Set([...e, ...t])]
			: te(Object.create(null), Qn(e), Qn(t ?? {}))
		: t;
});
/** @line 4381 */
(function lB(e, t) {
	return e
		? A(e) && A(t)
			? [...new Set([...e, ...t])]
			: k(Object.create(null), lA(e), lA(null != t ? t : {}))
		: t;
});
/** @line 4395 */
(function mergeWatchOptions(to, from) {
	if (!to) return from;
	if (!from) return to;
	const merged = extend(/* @__PURE__ */ Object.create(null), to);
	for (const key in from) {
		merged[key] = mergeAsArray(to[key], from[key]);
	}
	return merged;
});
/** @line 4395 */
(function vf(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = te(Object.create(null), e);
	for (let s in t) n[s] = Re(e[s], t[s]);
	return n;
});
/** @line 4405 */
(function createAppContext() {
	return {
		app: null,
		config: {
			isNativeTag: NO,
			performance: false,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {},
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap(),
	};
});
/** @line 4405 */
(function Ic() {
	return {
		app: null,
		config: {
			isNativeTag: Tr,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {},
		},
		mixins: [],
		components: {},
		directives: {},
		provides: Object.create(null),
		optionsCache: new WeakMap(),
		propsCache: new WeakMap(),
		emitsCache: new WeakMap(),
	};
});
/** @line 4427 */
(function createAppAPI(render2, hydrate2) {
	return function createApp2(rootComponent, rootProps = null) {
		if (!isFunction(rootComponent)) {
			rootComponent = extend({}, rootComponent);
		}
		if (rootProps != null && !isObject(rootProps)) {
			rootProps = null;
		}
		const context = createAppContext();
		const installedPlugins = /* @__PURE__ */ new WeakSet();
		const pluginCleanupFns = [];
		let isMounted = false;
		const app = (context.app = {
			_uid: uid$1++,
			_component: rootComponent,
			_props: rootProps,
			_container: null,
			_context: context,
			_instance: null,
			version,
			get config() {
				return context.config;
			},
			set config(v) {
				if (false) {
					warn$1(`app.config cannot be replaced. Modify individual options instead.`);
				}
			},
			use(plugin, ...options) {
				if (installedPlugins.has(plugin)) {
				} else if (plugin && isFunction(plugin.install)) {
					installedPlugins.add(plugin);
					plugin.install(app, ...options);
				} else if (isFunction(plugin)) {
					installedPlugins.add(plugin);
					plugin(app, ...options);
				} else if (false) {
					warn$1(`A plugin must either be a function or an object with an "install" function.`);
				}
				return app;
			},
			mixin(mixin) {
				if (__VUE_OPTIONS_API__) {
					if (!context.mixins.includes(mixin)) {
						context.mixins.push(mixin);
					} else if (false) {
						warn$1(
							"Mixin has already been applied to target app" +
								(mixin.name ? `: ${mixin.name}` : ""),
						);
					}
				} else if (false) {
					warn$1("Mixins are only available in builds supporting Options API");
				}
				return app;
			},
			component(name, component) {
				if (false) {
					validateComponentName(name, context.config);
				}
				if (!component) {
					return context.components[name];
				}
				if (false) {
					warn$1(`Component "${name}" has already been registered in target app.`);
				}
				context.components[name] = component;
				return app;
			},
			directive(name, directive) {
				if (false) {
					validateDirectiveName(name);
				}
				if (!directive) {
					return context.directives[name];
				}
				if (false) {
					warn$1(`Directive "${name}" has already been registered in target app.`);
				}
				context.directives[name] = directive;
				return app;
			},
			mount(rootContainer, isHydrate, namespace) {
				if (!isMounted) {
					if (false) {
						warn$1(
							`There is already an app instance mounted on the host container.
 If you want to mount another app on the same host container, you need to unmount the previous app by calling \`app.unmount()\` first.`,
						);
					}
					const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
					vnode.appContext = context;
					if (namespace === true) {
						namespace = "svg";
					} else if (namespace === false) {
						namespace = void 0;
					}
					if (false) {
						context.reload = () => {
							const cloned = cloneVNode(vnode);
							cloned.el = null;
							render2(cloned, rootContainer, namespace);
						};
					}
					if (isHydrate && hydrate2) {
						hydrate2(vnode, rootContainer);
					} else {
						render2(vnode, rootContainer, namespace);
					}
					isMounted = true;
					app._container = rootContainer;
					rootContainer.__vue_app__ = app;
					if (__VUE_PROD_DEVTOOLS__) {
						app._instance = vnode.component;
						devtoolsInitApp(app, version);
					}
					return getComponentPublicInstance(vnode.component);
				} else if (false) {
					warn$1(
						`App has already been mounted.
If you want to remount the same app, move your app creation logic into a factory function and create fresh app instances for each mount - e.g. \`const createMyApp = () => createApp(App)\``,
					);
				}
			},
			onUnmount(cleanupFn) {
				if (false) {
					warn$1(
						`Expected function as first argument to app.onUnmount(), but got ${typeof cleanupFn}`,
					);
				}
				pluginCleanupFns.push(cleanupFn);
			},
			unmount() {
				if (isMounted) {
					callWithAsyncErrorHandling(pluginCleanupFns, app._instance, 16);
					render2(null, app._container);
					if (__VUE_PROD_DEVTOOLS__) {
						app._instance = null;
						devtoolsUnmountApp(app);
					}
					delete app._container.__vue_app__;
				} else if (false) {
					warn$1(`Cannot unmount an app that is not mounted.`);
				}
			},
			provide(key, value) {
				if (false) {
					if (hasOwn(context.provides, key)) {
						warn$1(
							`App already provides property with key "${String(key)}". It will be overwritten with the new value.`,
						);
					} else {
						warn$1(
							`App already provides property with key "${String(key)}" inherited from its parent element. It will be overwritten with the new value.`,
						);
					}
				}
				context.provides[key] = value;
				return app;
			},
			runWithContext(fn) {
				const lastApp = currentApp;
				currentApp = app;
				try {
					return fn();
				} finally {
					currentApp = lastApp;
				}
			},
		});
		return app;
	};
});
/** @line 4427 */
(function bf(e, t) {
	return function (s, r = null) {
		(K(s) || (s = te({}, s)), r != null && !ee(r) && (r = null));
		let o = Ic(),
			i = new WeakSet(),
			c = [],
			l = !1,
			u = (o.app = {
				_uid: Nf++,
				_component: s,
				_props: r,
				_container: null,
				_context: o,
				_instance: null,
				version: uo,
				get config() {
					return o.config;
				},
				set config(f) {},
				use(f, ...a) {
					return (
						i.has(f) ||
							(f && K(f.install) ? (i.add(f), f.install(u, ...a)) : K(f) && (i.add(f), f(u, ...a))),
						u
					);
				},
				mixin(f) {
					return (__VUE_OPTIONS_API__ && (o.mixins.includes(f) || o.mixins.push(f)), u);
				},
				component(f, a) {
					return a ? ((o.components[f] = a), u) : o.components[f];
				},
				directive(f, a) {
					return a ? ((o.directives[f] = a), u) : o.directives[f];
				},
				mount(f, a, g) {
					if (!l) {
						let y = u._ceVNode || fe(s, r);
						return (
							(y.appContext = o),
							g === !0 ? (g = "svg") : g === !1 && (g = void 0),
							a && t ? t(y, f) : e(y, f, g),
							(l = !0),
							(u._container = f),
							(f.__vue_app__ = u),
							__VUE_PROD_DEVTOOLS__ && ((u._instance = y.component), su(u, uo)),
							as(y.component)
						);
					}
				},
				onUnmount(f) {
					c.push(f);
				},
				unmount() {
					l &&
						(Fe(c, u._instance, 16),
						e(null, u._container),
						__VUE_PROD_DEVTOOLS__ && ((u._instance = null), ru(u)),
						delete u._container.__vue_app__);
				},
				provide(f, a) {
					return ((o.provides[f] = a), u);
				},
				runWithContext(f) {
					let a = nn;
					nn = u;
					try {
						return f();
					} finally {
						nn = a;
					}
				},
			});
		return u;
	};
});
/** @line 4428 */
(function createApp2(rootComponent, rootProps = null) {
	if (!isFunction(rootComponent)) {
		rootComponent = extend({}, rootComponent);
	}
	if (rootProps != null && !isObject(rootProps)) {
		rootProps = null;
	}
	const context = createAppContext();
	const installedPlugins = /* @__PURE__ */ new WeakSet();
	const pluginCleanupFns = [];
	let isMounted = false;
	const app = (context.app = {
		_uid: uid$1++,
		_component: rootComponent,
		_props: rootProps,
		_container: null,
		_context: context,
		_instance: null,
		version,
		get config() {
			return context.config;
		},
		set config(v) {
			if (false) {
				warn$1(`app.config cannot be replaced. Modify individual options instead.`);
			}
		},
		use(plugin, ...options) {
			if (installedPlugins.has(plugin)) {
			} else if (plugin && isFunction(plugin.install)) {
				installedPlugins.add(plugin);
				plugin.install(app, ...options);
			} else if (isFunction(plugin)) {
				installedPlugins.add(plugin);
				plugin(app, ...options);
			} else if (false) {
				warn$1(`A plugin must either be a function or an object with an "install" function.`);
			}
			return app;
		},
		mixin(mixin) {
			if (__VUE_OPTIONS_API__) {
				if (!context.mixins.includes(mixin)) {
					context.mixins.push(mixin);
				} else if (false) {
					warn$1(
						"Mixin has already been applied to target app" + (mixin.name ? `: ${mixin.name}` : ""),
					);
				}
			} else if (false) {
				warn$1("Mixins are only available in builds supporting Options API");
			}
			return app;
		},
		component(name, component) {
			if (false) {
				validateComponentName(name, context.config);
			}
			if (!component) {
				return context.components[name];
			}
			if (false) {
				warn$1(`Component "${name}" has already been registered in target app.`);
			}
			context.components[name] = component;
			return app;
		},
		directive(name, directive) {
			if (false) {
				validateDirectiveName(name);
			}
			if (!directive) {
				return context.directives[name];
			}
			if (false) {
				warn$1(`Directive "${name}" has already been registered in target app.`);
			}
			context.directives[name] = directive;
			return app;
		},
		mount(rootContainer, isHydrate, namespace) {
			if (!isMounted) {
				if (false) {
					warn$1(
						`There is already an app instance mounted on the host container.
 If you want to mount another app on the same host container, you need to unmount the previous app by calling \`app.unmount()\` first.`,
					);
				}
				const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
				vnode.appContext = context;
				if (namespace === true) {
					namespace = "svg";
				} else if (namespace === false) {
					namespace = void 0;
				}
				if (false) {
					context.reload = () => {
						const cloned = cloneVNode(vnode);
						cloned.el = null;
						render2(cloned, rootContainer, namespace);
					};
				}
				if (isHydrate && hydrate2) {
					hydrate2(vnode, rootContainer);
				} else {
					render2(vnode, rootContainer, namespace);
				}
				isMounted = true;
				app._container = rootContainer;
				rootContainer.__vue_app__ = app;
				if (__VUE_PROD_DEVTOOLS__) {
					app._instance = vnode.component;
					devtoolsInitApp(app, version);
				}
				return getComponentPublicInstance(vnode.component);
			} else if (false) {
				warn$1(
					`App has already been mounted.
If you want to remount the same app, move your app creation logic into a factory function and create fresh app instances for each mount - e.g. \`const createMyApp = () => createApp(App)\``,
				);
			}
		},
		onUnmount(cleanupFn) {
			if (false) {
				warn$1(
					`Expected function as first argument to app.onUnmount(), but got ${typeof cleanupFn}`,
				);
			}
			pluginCleanupFns.push(cleanupFn);
		},
		unmount() {
			if (isMounted) {
				callWithAsyncErrorHandling(pluginCleanupFns, app._instance, 16);
				render2(null, app._container);
				if (__VUE_PROD_DEVTOOLS__) {
					app._instance = null;
					devtoolsUnmountApp(app);
				}
				delete app._container.__vue_app__;
			} else if (false) {
				warn$1(`Cannot unmount an app that is not mounted.`);
			}
		},
		provide(key, value) {
			if (false) {
				if (hasOwn(context.provides, key)) {
					warn$1(
						`App already provides property with key "${String(key)}". It will be overwritten with the new value.`,
					);
				} else {
					warn$1(
						`App already provides property with key "${String(key)}" inherited from its parent element. It will be overwritten with the new value.`,
					);
				}
			}
			context.provides[key] = value;
			return app;
		},
		runWithContext(fn) {
			const lastApp = currentApp;
			currentApp = app;
			try {
				return fn();
			} finally {
				currentApp = lastApp;
			}
		},
	});
	return app;
});
/** @line 4428 */
(function (s, r = null) {
	(K(s) || (s = te({}, s)), r != null && !ee(r) && (r = null));
	let o = Ic(),
		i = new WeakSet(),
		c = [],
		l = !1,
		u = (o.app = {
			_uid: Nf++,
			_component: s,
			_props: r,
			_container: null,
			_context: o,
			_instance: null,
			version: uo,
			get config() {
				return o.config;
			},
			set config(f) {},
			use(f, ...a) {
				return (
					i.has(f) ||
						(f && K(f.install) ? (i.add(f), f.install(u, ...a)) : K(f) && (i.add(f), f(u, ...a))),
					u
				);
			},
			mixin(f) {
				return (__VUE_OPTIONS_API__ && (o.mixins.includes(f) || o.mixins.push(f)), u);
			},
			component(f, a) {
				return a ? ((o.components[f] = a), u) : o.components[f];
			},
			directive(f, a) {
				return a ? ((o.directives[f] = a), u) : o.directives[f];
			},
			mount(f, a, g) {
				if (!l) {
					let y = u._ceVNode || fe(s, r);
					return (
						(y.appContext = o),
						g === !0 ? (g = "svg") : g === !1 && (g = void 0),
						a && t ? t(y, f) : e(y, f, g),
						(l = !0),
						(u._container = f),
						(f.__vue_app__ = u),
						__VUE_PROD_DEVTOOLS__ && ((u._instance = y.component), su(u, uo)),
						as(y.component)
					);
				}
			},
			onUnmount(f) {
				c.push(f);
			},
			unmount() {
				l &&
					(Fe(c, u._instance, 16),
					e(null, u._container),
					__VUE_PROD_DEVTOOLS__ && ((u._instance = null), ru(u)),
					delete u._container.__vue_app__);
			},
			provide(f, a) {
				return ((o.provides[f] = a), u);
			},
			runWithContext(f) {
				let a = nn;
				nn = u;
				try {
					return f();
				} finally {
					nn = a;
				}
			},
		});
	return u;
});
/** @line 4428 */
(function (e, t = null) {
	(I(e) || (e = k({}, e)), null == t || M(t) || (t = null));
	let r = lW(),
		l = new WeakSet(),
		i = [],
		o = !1,
		s = (r.app = {
			_uid: lz++,
			_component: e,
			_props: t,
			_container: null,
			_context: r,
			_instance: null,
			version: oE,
			get config() {
				return r.config;
			},
			set config(e) {},
			use: (e, ...t) => (
				l.has(e) ||
					(e && I(e.install) ? (l.add(e), e.install(s, ...t)) : I(e) && (l.add(e), e(s, ...t))),
				s
			),
			mixin: (e) => (__VUE_OPTIONS_API__ && (r.mixins.includes(e) || r.mixins.push(e)), s),
			component: (e, t) => (t ? ((r.components[e] = t), s) : r.components[e]),
			directive: (e, t) => (t ? ((r.directives[e] = t), s) : r.directives[e]),
			mount(l, i, a) {
				if (o);
				else {
					let u = s._ceVNode || iG(e, t);
					return (
						(u.appContext = r),
						!0 === a ? (a = "svg") : !1 === a && (a = void 0),
						i && n ? n(u, l) : eo(u, l, a),
						(o = !0),
						(s._container = l),
						(l.__vue_app__ = s),
						__VUE_PROD_DEVTOOLS__ &&
							((s._instance = u.component),
							nA("app:init", s, oE, { Fragment: iR, Text: iP, Comment: iN, Static: iI })),
						op(u.component)
					);
				}
			},
			onUnmount(e) {
				i.push(e);
			},
			unmount() {
				o &&
					(nu(i, s._instance, 16),
					eo(null, s._container),
					__VUE_PROD_DEVTOOLS__ && ((s._instance = null), nA("app:unmount", s)),
					delete s._container.__vue_app__);
			},
			provide: (e, t) => ((r.provides[e] = t), s),
			runWithContext(e) {
				let t = lK;
				lK = s;
				try {
					return e();
				} finally {
					lK = t;
				}
			},
		});
	return s;
});
/** @line 4458 */
({
	method(plugin, ...options) {
		if (installedPlugins.has(plugin)) {
		} else if (plugin && isFunction(plugin.install)) {
			installedPlugins.add(plugin);
			plugin.install(app, ...options);
		} else if (isFunction(plugin)) {
			installedPlugins.add(plugin);
			plugin(app, ...options);
		} else if (false) {
			warn$1(`A plugin must either be a function or an object with an "install" function.`);
		}
		return app;
	},
});
/** @line 4458 */
({
	method(f, ...a) {
		return (
			i.has(f) ||
				(f && K(f.install) ? (i.add(f), f.install(u, ...a)) : K(f) && (i.add(f), f(u, ...a))),
			u
		);
	},
});
/** @line 4458 */
(e, ...t) => (
	l.has(e) || (e && I(e.install) ? (l.add(e), e.install(s, ...t)) : I(e) && (l.add(e), e(s, ...t))),
	s
);
/** @line 4474 */
({
	method(mixin) {
		if (__VUE_OPTIONS_API__) {
			if (!context.mixins.includes(mixin)) {
				context.mixins.push(mixin);
			} else if (false) {
				warn$1(
					"Mixin has already been applied to target app" + (mixin.name ? `: ${mixin.name}` : ""),
				);
			}
		} else if (false) {
			warn$1("Mixins are only available in builds supporting Options API");
		}
		return app;
	},
});
/** @line 4488 */
({
	method(name, component) {
		if (false) {
			validateComponentName(name, context.config);
		}
		if (!component) {
			return context.components[name];
		}
		if (false) {
			warn$1(`Component "${name}" has already been registered in target app.`);
		}
		context.components[name] = component;
		return app;
	},
});
/** @line 4501 */
({
	method(name, directive) {
		if (false) {
			validateDirectiveName(name);
		}
		if (!directive) {
			return context.directives[name];
		}
		if (false) {
			warn$1(`Directive "${name}" has already been registered in target app.`);
		}
		context.directives[name] = directive;
		return app;
	},
});
/** @line 4514 */
({
	method(rootContainer, isHydrate, namespace) {
		if (!isMounted) {
			if (false) {
				warn$1(
					`There is already an app instance mounted on the host container.
 If you want to mount another app on the same host container, you need to unmount the previous app by calling \`app.unmount()\` first.`,
				);
			}
			const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
			vnode.appContext = context;
			if (namespace === true) {
				namespace = "svg";
			} else if (namespace === false) {
				namespace = void 0;
			}
			if (false) {
				context.reload = () => {
					const cloned = cloneVNode(vnode);
					cloned.el = null;
					render2(cloned, rootContainer, namespace);
				};
			}
			if (isHydrate && hydrate2) {
				hydrate2(vnode, rootContainer);
			} else {
				render2(vnode, rootContainer, namespace);
			}
			isMounted = true;
			app._container = rootContainer;
			rootContainer.__vue_app__ = app;
			if (__VUE_PROD_DEVTOOLS__) {
				app._instance = vnode.component;
				devtoolsInitApp(app, version);
			}
			return getComponentPublicInstance(vnode.component);
		} else if (false) {
			warn$1(
				`App has already been mounted.
If you want to remount the same app, move your app creation logic into a factory function and create fresh app instances for each mount - e.g. \`const createMyApp = () => createApp(App)\``,
			);
		}
	},
});
/** @line 4514 */
({
	method(f, a, g) {
		if (!l) {
			let y = u._ceVNode || fe(s, r);
			return (
				(y.appContext = o),
				g === !0 ? (g = "svg") : g === !1 && (g = void 0),
				a && t ? t(y, f) : e(y, f, g),
				(l = !0),
				(u._container = f),
				(f.__vue_app__ = u),
				__VUE_PROD_DEVTOOLS__ && ((u._instance = y.component), su(u, uo)),
				as(y.component)
			);
		}
	},
});
/** @line 4564 */
({
	method() {
		if (isMounted) {
			callWithAsyncErrorHandling(pluginCleanupFns, app._instance, 16);
			render2(null, app._container);
			if (__VUE_PROD_DEVTOOLS__) {
				app._instance = null;
				devtoolsUnmountApp(app);
			}
			delete app._container.__vue_app__;
		} else if (false) {
			warn$1(`Cannot unmount an app that is not mounted.`);
		}
	},
});
/** @line 4564 */
({
	method() {
		l &&
			(Fe(c, u._instance, 16),
			e(null, u._container),
			__VUE_PROD_DEVTOOLS__ && ((u._instance = null), ru(u)),
			delete u._container.__vue_app__);
	},
});
/** @line 4581 */
({
	method(key, value) {
		if (false) {
			if (hasOwn(context.provides, key)) {
				warn$1(
					`App already provides property with key "${String(key)}". It will be overwritten with the new value.`,
				);
			} else {
				warn$1(
					`App already provides property with key "${String(key)}" inherited from its parent element. It will be overwritten with the new value.`,
				);
			}
		}
		context.provides[key] = value;
		return app;
	},
});
/** @line 4611 */
(function useModel(props, name, options = EMPTY_OBJ) {
	const i = getCurrentInstance();
	if (false) {
		warn$1(`useModel() called without active instance.`);
		return ref();
	}
	const camelizedName = camelize(name);
	if (false) {
		warn$1(`useModel() called with prop "${name}" which is not declared.`);
		return ref();
	}
	const hyphenatedName = hyphenate(name);
	const modifiers = getModelModifiers(props, camelizedName);
	const res = customRef((track2, trigger2) => {
		let localValue;
		let prevSetValue = EMPTY_OBJ;
		let prevEmittedValue;
		watchSyncEffect(() => {
			const propValue = props[camelizedName];
			if (hasChanged(localValue, propValue)) {
				localValue = propValue;
				trigger2();
			}
		});
		return {
			get() {
				track2();
				return options.get ? options.get(localValue) : localValue;
			},
			set(value) {
				const emittedValue = options.set ? options.set(value) : value;
				if (
					!hasChanged(emittedValue, localValue) &&
					!(prevSetValue !== EMPTY_OBJ && hasChanged(value, prevSetValue))
				) {
					return;
				}
				const rawProps = i.vnode.props;
				const hasVModel = !!(
					rawProps && // check if parent has passed v-model
					(name in rawProps || camelizedName in rawProps || hyphenatedName in rawProps) &&
					(`onUpdate:${name}` in rawProps ||
						`onUpdate:${camelizedName}` in rawProps ||
						`onUpdate:${hyphenatedName}` in rawProps)
				);
				if (!hasVModel) {
					localValue = value;
					trigger2();
				}
				i.emit(`update:${name}`, emittedValue);
				if (
					hasChanged(value, prevSetValue) &&
					((hasChanged(value, emittedValue) && !hasChanged(emittedValue, prevEmittedValue)) || // #13524: browsers differ in when they flush microtasks between
						// event listeners. If a v-model listener emits an intermediate value
						// and a following listener restores the model to its previous prop
						// value before parent updates are flushed, the parent render can be
						// deduped as having no prop change. Force a local update so DOM state
						// such as an input's value is synchronized back to the current model.
						(hasVModel && prevSetValue !== EMPTY_OBJ && !hasChanged(emittedValue, localValue)))
				) {
					trigger2();
				}
				prevSetValue = value;
				prevEmittedValue = emittedValue;
			},
		};
	});
	res[Symbol.iterator] = () => {
		let i2 = 0;
		return {
			next() {
				if (i2 < 2) {
					return { value: i2++ ? modifiers || EMPTY_OBJ : res, done: false };
				} else {
					return { done: true };
				}
			},
		};
	};
	return res;
});
/** @line 4611 */
(function Of(e, t, n = Z) {
	let s = xe(),
		r = pe(t),
		o = we(t),
		i = $c(e, r),
		c = As((l, u) => {
			let f,
				a = Z,
				g;
			return (
				mc(() => {
					let y = e[r];
					me(f, y) && ((f = y), u());
				}),
				{
					get() {
						return (l(), n.get ? n.get(f) : f);
					},
					set(y) {
						let m = n.set ? n.set(y) : y;
						if (!me(m, f) && !(a !== Z && me(y, a))) return;
						let b = s.vnode.props,
							L = !!(
								b &&
								(t in b || r in b || o in b) &&
								(`onUpdate:${t}` in b || `onUpdate:${r}` in b || `onUpdate:${o}` in b)
							);
						(L || ((f = y), u()),
							s.emit(`update:${t}`, m),
							me(y, a) && ((me(y, m) && !me(m, g)) || (L && a !== Z && !me(m, f))) && u(),
							(a = y),
							(g = m));
					},
				}
			);
		});
	return (
		(c[Symbol.iterator] = () => {
			let l = 0;
			return {
				next() {
					return l < 2 ? { value: l++ ? i || Z : c, done: !1 } : { done: !0 };
				},
			};
		}),
		c
	);
});
/** @line 4611 */
(function lY(e, t, n = y) {
	let r = oe(),
		l = z(t),
		i = Y(t),
		o = lq(e, l),
		s = tQ((o, s) => {
			let a,
				u,
				c = y;
			return (
				nJ(() => {
					let t = e[l];
					X(a, t) && ((a = t), s());
				}),
				{
					get: () => (o(), n.get ? n.get(a) : a),
					set(e) {
						let o = n.set ? n.set(e) : e;
						if (!X(o, a) && !(c !== y && X(e, c))) return;
						let f = r.vnode.props,
							d = !!(
								f &&
								(t in f || l in f || i in f) &&
								(`onUpdate:${t}` in f || `onUpdate:${l}` in f || `onUpdate:${i}` in f)
							);
						(d || ((a = e), s()),
							r.emit(`update:${t}`, o),
							X(e, c) && ((X(e, o) && !X(o, u)) || (d && c !== y && !X(o, a))) && s(),
							(c = e),
							(u = o));
					},
				}
			);
		});
	return (
		(s[Symbol.iterator] = () => {
			let e = 0;
			return { next: () => (e < 2 ? { value: e++ ? o || y : s, done: !1 } : { done: !0 }) };
		}),
		s
	);
});
/** @line 4624 */
(track2, trigger2) => {
	let localValue;
	let prevSetValue = EMPTY_OBJ;
	let prevEmittedValue;
	watchSyncEffect(() => {
		const propValue = props[camelizedName];
		if (hasChanged(localValue, propValue)) {
			localValue = propValue;
			trigger2();
		}
	});
	return {
		get() {
			track2();
			return options.get ? options.get(localValue) : localValue;
		},
		set(value) {
			const emittedValue = options.set ? options.set(value) : value;
			if (
				!hasChanged(emittedValue, localValue) &&
				!(prevSetValue !== EMPTY_OBJ && hasChanged(value, prevSetValue))
			) {
				return;
			}
			const rawProps = i.vnode.props;
			const hasVModel = !!(
				rawProps && // check if parent has passed v-model
				(name in rawProps || camelizedName in rawProps || hyphenatedName in rawProps) &&
				(`onUpdate:${name}` in rawProps ||
					`onUpdate:${camelizedName}` in rawProps ||
					`onUpdate:${hyphenatedName}` in rawProps)
			);
			if (!hasVModel) {
				localValue = value;
				trigger2();
			}
			i.emit(`update:${name}`, emittedValue);
			if (
				hasChanged(value, prevSetValue) &&
				((hasChanged(value, emittedValue) && !hasChanged(emittedValue, prevEmittedValue)) || // #13524: browsers differ in when they flush microtasks between
					// event listeners. If a v-model listener emits an intermediate value
					// and a following listener restores the model to its previous prop
					// value before parent updates are flushed, the parent render can be
					// deduped as having no prop change. Force a local update so DOM state
					// such as an input's value is synchronized back to the current model.
					(hasVModel && prevSetValue !== EMPTY_OBJ && !hasChanged(emittedValue, localValue)))
			) {
				trigger2();
			}
			prevSetValue = value;
			prevEmittedValue = emittedValue;
		},
	};
};
/** @line 4624 */
(l, u) => {
	let f,
		a = Z,
		g;
	return (
		mc(() => {
			let y = e[r];
			me(f, y) && ((f = y), u());
		}),
		{
			get() {
				return (l(), n.get ? n.get(f) : f);
			},
			set(y) {
				let m = n.set ? n.set(y) : y;
				if (!me(m, f) && !(a !== Z && me(y, a))) return;
				let b = s.vnode.props,
					L = !!(
						b &&
						(t in b || r in b || o in b) &&
						(`onUpdate:${t}` in b || `onUpdate:${r}` in b || `onUpdate:${o}` in b)
					);
				(L || ((f = y), u()),
					s.emit(`update:${t}`, m),
					me(y, a) && ((me(y, m) && !me(m, g)) || (L && a !== Z && !me(m, f))) && u(),
					(a = y),
					(g = m));
			},
		}
	);
};
/** @line 4624 */
(o, s) => {
	let a,
		u,
		c = y;
	return (
		nJ(() => {
			let t = e[l];
			X(a, t) && ((a = t), s());
		}),
		{
			get: () => (o(), n.get ? n.get(a) : a),
			set(e) {
				let o = n.set ? n.set(e) : e;
				if (!X(o, a) && !(c !== y && X(e, c))) return;
				let f = r.vnode.props,
					d = !!(
						f &&
						(t in f || l in f || i in f) &&
						(`onUpdate:${t}` in f || `onUpdate:${l}` in f || `onUpdate:${i}` in f)
					);
				(d || ((a = e), s()),
					r.emit(`update:${t}`, o),
					X(e, c) && ((X(e, o) && !X(o, u)) || (d && c !== y && !X(o, a))) && s(),
					(c = e),
					(u = o));
			},
		}
	);
};
/** @line 4640 */
({
	method(value) {
		const emittedValue = options.set ? options.set(value) : value;
		if (
			!hasChanged(emittedValue, localValue) &&
			!(prevSetValue !== EMPTY_OBJ && hasChanged(value, prevSetValue))
		) {
			return;
		}
		const rawProps = i.vnode.props;
		const hasVModel = !!(
			rawProps && // check if parent has passed v-model
			(name in rawProps || camelizedName in rawProps || hyphenatedName in rawProps) &&
			(`onUpdate:${name}` in rawProps ||
				`onUpdate:${camelizedName}` in rawProps ||
				`onUpdate:${hyphenatedName}` in rawProps)
		);
		if (!hasVModel) {
			localValue = value;
			trigger2();
		}
		i.emit(`update:${name}`, emittedValue);
		if (
			hasChanged(value, prevSetValue) &&
			((hasChanged(value, emittedValue) && !hasChanged(emittedValue, prevEmittedValue)) || // #13524: browsers differ in when they flush microtasks between
				// event listeners. If a v-model listener emits an intermediate value
				// and a following listener restores the model to its previous prop
				// value before parent updates are flushed, the parent render can be
				// deduped as having no prop change. Force a local update so DOM state
				// such as an input's value is synchronized back to the current model.
				(hasVModel && prevSetValue !== EMPTY_OBJ && !hasChanged(emittedValue, localValue)))
		) {
			trigger2();
		}
		prevSetValue = value;
		prevEmittedValue = emittedValue;
	},
});
/** @line 4640 */
({
	method(y) {
		let m = n.set ? n.set(y) : y;
		if (!me(m, f) && !(a !== Z && me(y, a))) return;
		let b = s.vnode.props,
			L = !!(
				b &&
				(t in b || r in b || o in b) &&
				(`onUpdate:${t}` in b || `onUpdate:${r}` in b || `onUpdate:${o}` in b)
			);
		(L || ((f = y), u()),
			s.emit(`update:${t}`, m),
			me(y, a) && ((me(y, m) && !me(m, g)) || (L && a !== Z && !me(m, f))) && u(),
			(a = y),
			(g = m));
	},
});
/** @line 4667 */
() => {
	let i2 = 0;
	return {
		next() {
			if (i2 < 2) {
				return { value: i2++ ? modifiers || EMPTY_OBJ : res, done: false };
			} else {
				return { done: true };
			}
		},
	};
};
/** @line 4667 */
() => {
	let l = 0;
	return {
		next() {
			return l < 2 ? { value: l++ ? i || Z : c, done: !1 } : { done: !0 };
		},
	};
};
/** @line 4667 */
() => {
	let e = 0;
	return { next: () => (e < 2 ? { value: e++ ? o || y : s, done: !1 } : { done: !0 }) };
};
/** @line 4681 */
(props, modelName) => {
	return modelName === "modelValue" || modelName === "model-value"
		? props.modelModifiers
		: props[`${modelName}Modifiers`] ||
				props[`${camelize(modelName)}Modifiers`] ||
				props[`${hyphenate(modelName)}Modifiers`];
};
/** @line 4681 */
(e, t) =>
	t === "modelValue" || t === "model-value"
		? e.modelModifiers
		: e[`${t}Modifiers`] || e[`${pe(t)}Modifiers`] || e[`${we(t)}Modifiers`];
/** @line 4681 */
(e, t) =>
	"modelValue" === t || "model-value" === t
		? e.modelModifiers
		: e[`${t}Modifiers`] || e[`${z(t)}Modifiers`] || e[`${Y(t)}Modifiers`];
/** @line 4685 */
(function emit(instance, event, ...rawArgs) {
	if (instance.isUnmounted) return;
	const props = instance.vnode.props || EMPTY_OBJ;
	if (false) {
		const {
			emitsOptions,
			propsOptions: [propsOptions],
		} = instance;
		if (emitsOptions) {
			if (!(event in emitsOptions) && true) {
				if (!propsOptions || !(toHandlerKey(camelize(event)) in propsOptions)) {
					warn$1(
						`Component emitted event "${event}" but it is neither declared in the emits option nor as an "${toHandlerKey(camelize(event))}" prop.`,
					);
				}
			} else {
				const validator = emitsOptions[event];
				if (isFunction(validator)) {
					const isValid = validator(...rawArgs);
					if (!isValid) {
						warn$1(`Invalid event arguments: event validation failed for event "${event}".`);
					}
				}
			}
		}
	}
	let args = rawArgs;
	const isModelListener2 = event.startsWith("update:");
	const modifiers = isModelListener2 && getModelModifiers(props, event.slice(7));
	if (modifiers) {
		if (modifiers.trim) {
			args = rawArgs.map((a) => (isString(a) ? a.trim() : a));
		}
		if (modifiers.number) {
			args = args.map(looseToNumber);
		}
	}
	if (__VUE_PROD_DEVTOOLS__) {
		devtoolsComponentEmit(instance, event, args);
	}
	if (false) {
		const lowerCaseEvent = event.toLowerCase();
		if (lowerCaseEvent !== event && props[toHandlerKey(lowerCaseEvent)]) {
			warn$1(
				`Event "${lowerCaseEvent}" is emitted in component ${formatComponentName(
					instance,
					instance.type,
				)} but the handler is registered for "${event}". Note that HTML attributes are case-insensitive and you cannot use v-on to listen to camelCase events when using in-DOM templates. You should probably use "${hyphenate(
					event,
				)}" instead of "${event}".`,
			);
		}
	}
	let handlerName;
	let handler =
		props[(handlerName = toHandlerKey(event))] || // also try camelCase event handler (#2249)
		props[(handlerName = toHandlerKey(camelize(event)))];
	if (!handler && isModelListener2) {
		handler = props[(handlerName = toHandlerKey(hyphenate(event)))];
	}
	if (handler) {
		callWithAsyncErrorHandling(handler, instance, 6, args);
	}
	const onceHandler = props[handlerName + `Once`];
	if (onceHandler) {
		if (!instance.emitted) {
			instance.emitted = {};
		} else if (instance.emitted[handlerName]) {
			return;
		}
		instance.emitted[handlerName] = true;
		callWithAsyncErrorHandling(onceHandler, instance, 6, args);
	}
});
/** @line 4685 */
(function wf(e, t, ...n) {
	if (e.isUnmounted) return;
	let s = e.vnode.props || Z,
		r = n,
		o = t.startsWith("update:"),
		i = o && $c(s, t.slice(7));
	(i && (i.trim && (r = n.map((f) => (ne(f) ? f.trim() : f))), i.number && (r = r.map(Wt))),
		__VUE_PROD_DEVTOOLS__ && cu(e, t, r));
	let c,
		l = s[(c = Kt(t))] || s[(c = Kt(pe(t)))];
	(!l && o && (l = s[(c = Kt(we(t)))]), l && Fe(l, e, 6, r));
	let u = s[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		((e.emitted[c] = !0), Fe(u, e, 6, r));
	}
});
/** @line 4685 */
(function lG(e, t, ...n) {
	var r;
	let l;
	if (e.isUnmounted) return;
	let i = e.vnode.props || y,
		o = n,
		s = t.startsWith("update:"),
		a = s && lq(i, t.slice(7));
	(a && (a.trim && (o = n.map((e) => (V(e) ? e.trim() : e))), a.number && (o = o.map(Q))),
		__VUE_PROD_DEVTOOLS__ && ((r = o), nA("component:emit", e.appContext.app, e, t, r)));
	let u = i[(l = G(t))] || i[(l = G(z(t)))];
	(!u && s && (u = i[(l = G(Y(t)))]), u && nu(u, e, 6, o));
	let c = i[l + "Once"];
	if (c) {
		if (e.emitted) {
			if (e.emitted[l]) return;
		} else e.emitted = {};
		((e.emitted[l] = !0), nu(c, e, 6, o));
	}
});
/** @line 4771 */
(function normalizeEmitsOptions(comp, appContext, asMixin = false) {
	const cache = __VUE_OPTIONS_API__ && asMixin ? mixinEmitsCache : appContext.emitsCache;
	const cached = cache.get(comp);
	if (cached !== void 0) {
		return cached;
	}
	const raw = comp.emits;
	let normalized = {};
	let hasExtends = false;
	if (__VUE_OPTIONS_API__ && !isFunction(comp)) {
		const extendEmits = (raw2) => {
			const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
			if (normalizedFromExtend) {
				hasExtends = true;
				extend(normalized, normalizedFromExtend);
			}
		};
		if (!asMixin && appContext.mixins.length) {
			appContext.mixins.forEach(extendEmits);
		}
		if (comp.extends) {
			extendEmits(comp.extends);
		}
		if (comp.mixins) {
			comp.mixins.forEach(extendEmits);
		}
	}
	if (!raw && !hasExtends) {
		if (isObject(comp)) {
			cache.set(comp, null);
		}
		return null;
	}
	if (isArray(raw)) {
		raw.forEach((key) => (normalized[key] = null));
	} else {
		extend(normalized, raw);
	}
	if (isObject(comp)) {
		cache.set(comp, normalized);
	}
	return normalized;
});
/** @line 4771 */
(function Lc(e, t, n = !1) {
	let s = __VUE_OPTIONS_API__ && n ? Tf : t.emitsCache,
		r = s.get(e);
	if (r !== void 0) return r;
	let o = e.emits,
		i = {},
		c = !1;
	if (__VUE_OPTIONS_API__ && !K(e)) {
		let l = (u) => {
			let f = Lc(u, t, !0);
			f && ((c = !0), te(i, f));
		};
		(!n && t.mixins.length && t.mixins.forEach(l),
			e.extends && l(e.extends),
			e.mixins && e.mixins.forEach(l));
	}
	return !o && !c
		? (ee(e) && s.set(e, null), null)
		: (H(o) ? o.forEach((l) => (i[l] = null)) : te(i, o), ee(e) && s.set(e, i), i);
});
/** @line 4814 */
(function isEmitListener(options, key) {
	if (!options || !isOn(key)) {
		return false;
	}
	key = key.slice(2);
	key = key === "Once" ? key : key.replace(/Once$/, "");
	return (
		hasOwn(options, key[0].toLowerCase() + key.slice(1)) ||
		hasOwn(options, hyphenate(key)) ||
		hasOwn(options, key)
	);
});
/** @line 4814 */
(function ar(e, t) {
	return !e || !jt(t)
		? !1
		: ((t = t.slice(2)),
			(t = t === "Once" ? t : t.replace(/Once$/, "")),
			Q(e, t[0].toLowerCase() + t.slice(1)) || Q(e, we(t)) || Q(e, t));
});
/** @line 4814 */
(function lJ(e, t) {
	return (
		!!e &&
		!!T(t) &&
		(w(
			e,
			(t = "Once" === (t = t.slice(2)) ? t : t.replace(/Once$/, ""))[0].toLowerCase() + t.slice(1),
		) ||
			w(e, Y(t)) ||
			w(e, t))
	);
});
/** @line 4827 */
(function renderComponentRoot(instance) {
	const {
		type: Component,
		vnode,
		proxy,
		withProxy,
		propsOptions: [propsOptions],
		slots,
		attrs,
		emit: emit2,
		render: render2,
		renderCache,
		props,
		data,
		setupState,
		ctx,
		inheritAttrs,
	} = instance;
	const prev = setCurrentRenderingInstance(instance);
	let result;
	let fallthroughAttrs;
	if (false) {
		accessedAttrs = false;
	}
	try {
		if (vnode.shapeFlag & 4) {
			const proxyToUse = withProxy || proxy;
			const thisProxy = false
				? new Proxy(proxyToUse, {
						get(target, key, receiver) {
							warn$1(
								`Property '${String(
									key,
								)}' was accessed via 'this'. Avoid using 'this' in templates.`,
							);
							return Reflect.get(target, key, receiver);
						},
					})
				: proxyToUse;
			result = normalizeVNode(
				render2.call(
					thisProxy,
					proxyToUse,
					renderCache,
					false ? shallowReadonly(props) : props,
					setupState,
					data,
					ctx,
				),
			);
			fallthroughAttrs = attrs;
		} else {
			const render22 = Component;
			if (false) {
				markAttrsAccessed();
			}
			result = normalizeVNode(
				render22.length > 1
					? render22(
							false ? shallowReadonly(props) : props,
							false
								? {
										get attrs() {
											markAttrsAccessed();
											return shallowReadonly(attrs);
										},
										slots,
										emit: emit2,
									}
								: { attrs, slots, emit: emit2 },
						)
					: render22(false ? shallowReadonly(props) : props, null),
			);
			fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
		}
	} catch (err) {
		blockStack.length = 0;
		handleError(err, instance, 1);
		result = createVNode(Comment);
	}
	let root = result;
	let setRoot = void 0;
	if (false) {
		[root, setRoot] = getChildRoot(result);
	}
	if (fallthroughAttrs && inheritAttrs !== false) {
		const keys = Object.keys(fallthroughAttrs);
		const { shapeFlag } = root;
		if (keys.length) {
			if (shapeFlag & (1 | 6)) {
				if (propsOptions && keys.some(isModelListener)) {
					fallthroughAttrs = filterModelListeners(fallthroughAttrs, propsOptions);
				}
				root = cloneVNode(root, fallthroughAttrs, false, true);
			} else if (false) {
				const allAttrs = Object.keys(attrs);
				const eventAttrs = [];
				const extraAttrs = [];
				for (let i = 0, l = allAttrs.length; i < l; i++) {
					const key = allAttrs[i];
					if (isOn(key)) {
						if (!isModelListener(key)) {
							eventAttrs.push(key[2].toLowerCase() + key.slice(3));
						}
					} else {
						extraAttrs.push(key);
					}
				}
				if (extraAttrs.length) {
					warn$1(
						`Extraneous non-props attributes (${extraAttrs.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.`,
					);
				}
				if (eventAttrs.length) {
					warn$1(
						`Extraneous non-emits event listeners (${eventAttrs.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text root nodes. If the listener is intended to be a component custom event listener only, declare it using the "emits" option.`,
					);
				}
			}
		}
	}
	if (vnode.dirs) {
		if (false) {
			warn$1(
				`Runtime directive used on component with non-element root node. The directives will not function as intended.`,
			);
		}
		root = cloneVNode(root, null, false, true);
		root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
	}
	if (vnode.transition) {
		const child = isTeleport(root.type) ? getInnerChild$1(root) || root : root;
		if (false) {
			warn$1(
				`Component inside <Transition> renders non-element root node that cannot be animated.`,
			);
		}
		setTransitionHooks(child, vnode.transition);
	}
	if (false) {
		setRoot(root);
	} else {
		result = root;
	}
	setCurrentRenderingInstance(prev);
	return result;
});
/** @line 4827 */
(function $s(e) {
	let {
			type: t,
			vnode: n,
			proxy: s,
			withProxy: r,
			propsOptions: [o],
			slots: i,
			attrs: c,
			emit: l,
			render: u,
			renderCache: f,
			props: a,
			data: g,
			setupState: y,
			ctx: m,
			inheritAttrs: b,
		} = e,
		L = Jn(e),
		U,
		O;
	try {
		if (n.shapeFlag & 4) {
			let _ = r || s,
				A = _;
			((U = Le(u.call(A, _, f, a, y, g, m))), (O = c));
		} else {
			let _ = t;
			((U = Le(_.length > 1 ? _(a, { attrs: c, slots: i, emit: l }) : _(a, null))),
				(O = t.props ? c : Sf(c)));
		}
	} catch (_) {
		((vt.length = 0), ln(_, e, 1), (U = fe(he)));
	}
	let h = U,
		E;
	if (O && b !== !1) {
		let _ = Object.keys(O),
			{ shapeFlag: A } = h;
		_.length && A & 7 && (o && _.some(fn) && (O = Df(O, o)), (h = at(h, O, !1, !0)));
	}
	if (
		(n.dirs && ((h = at(h, null, !1, !0)), (h.dirs = h.dirs ? h.dirs.concat(n.dirs) : n.dirs)),
		n.transition)
	) {
		let _ = (nr(h.type) && Us(h)) || h;
		Je(_, n.transition);
	}
	return ((U = h), Jn(L), U);
});
/** @line 4827 */
(function lZ(e) {
	let t,
		n,
		{
			type: r,
			vnode: l,
			proxy: i,
			withProxy: o,
			propsOptions: [s],
			slots: a,
			attrs: u,
			emit: c,
			render: f,
			renderCache: d,
			props: p,
			data: h,
			setupState: _,
			ctx: v,
			inheritAttrs: g,
		} = e,
		m = nL(e);
	try {
		if (4 & l.shapeFlag) {
			let e = o || i;
			((t = i1(f.call(e, e, d, p, _, h, v))), (n = u));
		} else
			((t = i1(r.length > 1 ? r(p, { attrs: u, slots: a, emit: c }) : r(p, null))),
				(n = r.props ? u : l0(u)));
	} catch (n) {
		((iV.length = 0), nc(n, e, 1), (t = iG(iN)));
	}
	let y = t;
	if (n && !1 !== g) {
		let e = Object.keys(n),
			{ shapeFlag: t } = y;
		if (e.length) {
			if (7 & t) (s && e.some(x) && (n = l1(n, s)), (y = iJ(y, n, !1, !0)));
			else if (0) {
				let e = Object.keys(u),
					t = [],
					n = [];
				for (let r = 0, l = e.length; r < l; r++) {
					let l = e[r];
					T(l) ? x(l) || t.push(l[2].toLowerCase() + l.slice(3)) : n.push(l);
				}
				(n.length &&
					ni(
						`Extraneous non-props attributes (${n.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.`,
					),
					t.length &&
						ni(
							`Extraneous non-emits event listeners (${t.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text root nodes. If the listener is intended to be a component custom event listener only, declare it using the "emits" option.`,
						));
			}
		}
	}
	return (
		l.dirs && ((y = iJ(y, null, !1, !0)).dirs = y.dirs ? y.dirs.concat(l.dirs) : l.dirs),
		l.transition && rp((y.type.__isTeleport && rd(y)) || y, l.transition),
		(t = y),
		nL(m),
		t
	);
});
/** @line 4997 */
(function filterSingleRoot(children, recurse = true) {
	let singleRoot;
	for (let i = 0; i < children.length; i++) {
		const child = children[i];
		if (isVNode(child)) {
			if (child.type !== Comment || child.children === "v-if") {
				if (singleRoot) {
					return;
				} else {
					singleRoot = child;
					if (false) {
						return filterSingleRoot(singleRoot.children);
					}
				}
			}
		} else {
			return;
		}
	}
	return singleRoot;
});
/** @line 4997 */
(function bo(e, t = !0) {
	let n;
	for (let s = 0; s < e.length; s++) {
		let r = e[s];
		if (Nt(r)) {
			if (r.type !== he || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
});
/** @line 4997 */
(function lQ(e) {
	let t;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (!iB(r)) return;
		if (r.type !== iN || "v-if" === r.children)
			if (t) return;
			else t = r;
	}
	return t;
});
/** @line 5018 */
(attrs) => {
	let res;
	for (const key in attrs) {
		if (key === "class" || key === "style" || isOn(key)) {
			(res || (res = {}))[key] = attrs[key];
		}
	}
	return res;
};
/** @line 5018 */
(e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || jt(n)) && ((t || (t = {}))[n] = e[n]);
	return t;
};
/** @line 5018 */
(e) => {
	let t;
	for (let n in e) ("class" === n || "style" === n || T(n)) && ((t || (t = {}))[n] = e[n]);
	return t;
};
/** @line 5027 */
(attrs, props) => {
	const res = {};
	for (const key in attrs) {
		if (!isModelListener(key) || !(key.slice(9) in props)) {
			res[key] = attrs[key];
		}
	}
	return res;
};
/** @line 5027 */
(e, t) => {
	let n = {};
	for (let s in e) (!fn(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
	return n;
};
/** @line 5027 */
(e, t) => {
	let n = {};
	for (let r in e) (x(r) && r.slice(9) in t) || (n[r] = e[r]);
	return n;
};
/** @line 5039 */
(function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
	const { props: prevProps, children: prevChildren, component } = prevVNode;
	const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
	const emits = component.emitsOptions;
	if (false) {
		return true;
	}
	if (nextVNode.dirs || nextVNode.transition) {
		return true;
	}
	if (optimized && patchFlag >= 0) {
		if (patchFlag & 1024) {
			return true;
		}
		if (patchFlag & 16) {
			if (!prevProps) {
				return !!nextProps;
			}
			return hasPropsChanged(prevProps, nextProps, emits);
		} else if (patchFlag & 8) {
			const dynamicProps = nextVNode.dynamicProps;
			for (let i = 0; i < dynamicProps.length; i++) {
				const key = dynamicProps[i];
				if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) {
					return true;
				}
			}
		}
	} else {
		if (prevChildren || nextChildren) {
			if (!nextChildren || !nextChildren.$stable) {
				return true;
			}
		}
		if (prevProps === nextProps) {
			return false;
		}
		if (!prevProps) {
			return !!nextProps;
		}
		if (!nextProps) {
			return true;
		}
		return hasPropsChanged(prevProps, nextProps, emits);
	}
	return false;
});
/** @line 5039 */
(function Cf(e, t, n) {
	let { props: s, children: r, component: o } = e,
		{ props: i, children: c, patchFlag: l } = t,
		u = o.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && l >= 0) {
		if (l & 1024) return !0;
		if (l & 16) return s ? nc(s, i, u) : !!i;
		if (l & 8) {
			let f = t.dynamicProps;
			for (let a = 0; a < f.length; a++) {
				let g = f[a];
				if (Fc(i, s, g) && !ar(u, g)) return !0;
			}
		}
	} else
		return (r || c) && (!c || !c.$stable) ? !0 : s === i ? !1 : s ? (i ? nc(s, i, u) : !0) : !!i;
	return !1;
});
/** @line 5086 */
(function hasPropsChanged(prevProps, nextProps, emitsOptions) {
	const nextKeys = Object.keys(nextProps);
	if (nextKeys.length !== Object.keys(prevProps).length) {
		return true;
	}
	for (let i = 0; i < nextKeys.length; i++) {
		const key = nextKeys[i];
		if (
			!hasOwn(prevProps, key) ||
			(hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key))
		) {
			return true;
		}
	}
	return false;
});
/** @line 5086 */
(function nc(e, t, n) {
	let s = Object.keys(t);
	if (s.length !== Object.keys(e).length) return !0;
	for (let r = 0; r < s.length; r++) {
		let o = s[r];
		if (!Q(e, o) || (Fc(t, e, o) && !ar(n, o))) return !0;
	}
	return !1;
});
/** @line 5099 */
(function hasPropValueChanged(nextProps, prevProps, key) {
	const nextProp = nextProps[key];
	const prevProp = prevProps[key];
	if (key === "style" && isObject(nextProp) && isObject(prevProp)) {
		return !looseEqual(nextProp, prevProp);
	}
	return nextProp !== prevProp;
});
/** @line 5099 */
(function Fc(e, t, n) {
	let s = e[n],
		r = t[n];
	return n === "style" && ee(s) && ee(r) ? !ke(s, r) : s !== r;
});
/** @line 5099 */
(function l6(e, t, n) {
	let r = e[n],
		l = t[n];
	return "style" === n && M(r) && M(l) ? !eE(r, l) : r !== l;
});
/** @line 5107 */
(function updateHOCHostEl({ vnode, parent, suspense }, el) {
	while (parent) {
		const root = parent.subTree;
		if (root.suspense && root.suspense.activeBranch === vnode) {
			root.suspense.vnode.el = root.el = el;
			vnode = root;
		}
		if (root === vnode) {
			(vnode = parent.vnode).el = el;
			parent = parent.parent;
		} else {
			break;
		}
	}
	if (suspense && suspense.activeBranch === vnode) {
		suspense.vnode.el = el;
	}
});
/** @line 5107 */
(function ur({ vnode: e, parent: t, suspense: n }, s) {
	for (; t;) {
		let r = t.subTree;
		if (
			(r.suspense && r.suspense.activeBranch === e && ((r.suspense.vnode.el = r.el = s), (e = r)),
			r === e)
		)
			(((e = t.vnode).el = s), (t = t.parent));
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = s);
});
/** @line 5130 */
(function initProps(instance, rawProps, isStateful, isSSR = false) {
	const props = {};
	const attrs = createInternalObject();
	instance.propsDefaults = /* @__PURE__ */ Object.create(null);
	setFullProps(instance, rawProps, props, attrs);
	for (const key in instance.propsOptions[0]) {
		if (!(key in props)) {
			props[key] = void 0;
		}
	}
	if (false) {
		validateProps(rawProps || {}, props, instance);
	}
	if (isStateful) {
		instance.props = isSSR ? props : shallowReactive(props);
	} else {
		if (!instance.type.props) {
			instance.props = attrs;
		} else {
			instance.props = props;
		}
	}
	instance.attrs = attrs;
});
/** @line 5130 */
(function Vf(e, t, n, s = !1) {
	let r = {},
		o = Uc();
	((e.propsDefaults = Object.create(null)), Bc(e, t, r, o));
	for (let i in e.propsOptions[0]) i in r || (r[i] = void 0);
	(n ? (e.props = s ? r : Ds(r)) : e.type.props ? (e.props = r) : (e.props = o), (e.attrs = o));
});
/** @line 5160 */
(function updateProps(instance, rawProps, rawPrevProps, optimized) {
	const {
		props,
		attrs,
		vnode: { patchFlag },
	} = instance;
	const rawCurrentProps = toRaw(props);
	const [options] = instance.propsOptions;
	let hasAttrsChanged = false;
	if (
		// always force full diff in dev
		// - #1942 if hmr is enabled with sfc component
		// - vite#872 non-sfc component used by sfc component
		(optimized || patchFlag > 0) &&
		!(patchFlag & 16) && // In compat mode, native and ordinary listeners can share an attr key.
		// Use raw prop order when either listener is dynamic.
		true
	) {
		if (patchFlag & 8) {
			const propsToUpdate = instance.vnode.dynamicProps;
			for (let i = 0; i < propsToUpdate.length; i++) {
				let key = propsToUpdate[i];
				if (isEmitListener(instance.emitsOptions, key)) {
					continue;
				}
				const value = rawProps[key];
				if (options) {
					if (hasOwn(attrs, key)) {
						if (value !== attrs[key]) {
							attrs[key] = value;
							hasAttrsChanged = true;
						}
					} else {
						const camelizedKey = camelize(key);
						props[camelizedKey] = resolvePropValue(
							options,
							rawCurrentProps,
							camelizedKey,
							value,
							instance,
							false,
						);
					}
				} else {
					if (value !== attrs[key]) {
						attrs[key] = value;
						hasAttrsChanged = true;
					}
				}
			}
		}
	} else {
		if (setFullProps(instance, rawProps, props, attrs)) {
			hasAttrsChanged = true;
		}
		let kebabKey;
		for (const key in rawCurrentProps) {
			if (
				!rawProps || // for camelCase
				(!hasOwn(rawProps, key) && // it's possible the original props was passed in as kebab-case
					// and converted to camelCase (#955)
					((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey)))
			) {
				if (options) {
					if (
						rawPrevProps && // for camelCase
						(rawPrevProps[key] !== void 0 || // for kebab-case
							rawPrevProps[kebabKey] !== void 0)
					) {
						props[key] = resolvePropValue(options, rawCurrentProps, key, void 0, instance, true);
					}
				} else {
					delete props[key];
				}
			}
		}
		if (attrs !== rawCurrentProps) {
			for (const key in attrs) {
				if (!rawProps || (!hasOwn(rawProps, key) && true)) {
					delete attrs[key];
					hasAttrsChanged = true;
				}
			}
		}
	}
	if (hasAttrsChanged) {
		trigger(instance.attrs, "set", "");
	}
	if (false) {
		validateProps(rawProps || {}, props, instance);
	}
});
/** @line 5160 */
(function xf(e, t, n, s) {
	let {
			props: r,
			attrs: o,
			vnode: { patchFlag: i },
		} = e,
		c = q(r),
		[l] = e.propsOptions,
		u = !1;
	if ((s || i > 0) && !(i & 16)) {
		if (i & 8) {
			let f = e.vnode.dynamicProps;
			for (let a = 0; a < f.length; a++) {
				let g = f[a];
				if (ar(e.emitsOptions, g)) continue;
				let y = t[g];
				if (l)
					if (Q(o, g)) y !== o[g] && ((o[g] = y), (u = !0));
					else {
						let m = pe(g);
						r[m] = oo(l, c, m, y, e, !1);
					}
				else y !== o[g] && ((o[g] = y), (u = !0));
			}
		}
	} else {
		Bc(e, t, r, o) && (u = !0);
		let f;
		for (let a in c)
			(!t || (!Q(t, a) && ((f = we(a)) === a || !Q(t, f)))) &&
				(l
					? n && (n[a] !== void 0 || n[f] !== void 0) && (r[a] = oo(l, c, a, void 0, e, !0))
					: delete r[a]);
		if (o !== c) for (let a in o) (!t || !Q(t, a)) && (delete o[a], (u = !0));
	}
	u && rt(e.attrs, "set", "");
});
/** @line 5254 */
(function setFullProps(instance, rawProps, props, attrs) {
	const [options, needCastKeys] = instance.propsOptions;
	let hasAttrsChanged = false;
	let rawCastValues;
	if (rawProps) {
		for (let key in rawProps) {
			if (isReservedProp(key)) {
				continue;
			}
			const value = rawProps[key];
			let camelKey;
			if (options && hasOwn(options, (camelKey = camelize(key)))) {
				if (!needCastKeys || !needCastKeys.includes(camelKey)) {
					props[camelKey] = value;
				} else {
					(rawCastValues || (rawCastValues = {}))[camelKey] = value;
				}
			} else if (!isEmitListener(instance.emitsOptions, key)) {
				if (!(key in attrs) || value !== attrs[key]) {
					attrs[key] = value;
					hasAttrsChanged = true;
				}
			}
		}
	}
	if (needCastKeys) {
		const rawCurrentProps = toRaw(props);
		const castValues = rawCastValues || EMPTY_OBJ;
		for (let i = 0; i < needCastKeys.length; i++) {
			const key = needCastKeys[i];
			props[key] = resolvePropValue(
				options,
				rawCurrentProps,
				key,
				castValues[key],
				instance,
				!hasOwn(castValues, key),
			);
		}
	}
	return hasAttrsChanged;
});
/** @line 5254 */
(function Bc(e, t, n, s) {
	let [r, o] = e.propsOptions,
		i = !1,
		c;
	if (t)
		for (let l in t) {
			if (St(l)) continue;
			let u = t[l],
				f;
			r && Q(r, (f = pe(l)))
				? !o || !o.includes(f)
					? (n[f] = u)
					: ((c || (c = {}))[f] = u)
				: ar(e.emitsOptions, l) || ((!(l in s) || u !== s[l]) && ((s[l] = u), (i = !0)));
		}
	if (o) {
		let l = q(n),
			u = c || Z;
		for (let f = 0; f < o.length; f++) {
			let a = o[f];
			n[a] = oo(r, l, a, u[a], e, !Q(u, a));
		}
	}
	return i;
});
/** @line 5254 */
(function l5(e, t, n, r) {
	let l,
		[i, o] = e.propsOptions,
		s = !1;
	if (t)
		for (let a in t) {
			let u;
			if (H(a)) continue;
			let c = t[a];
			i && w(i, (u = z(a)))
				? o && o.includes(u)
					? ((l || (l = {}))[u] = c)
					: (n[u] = c)
				: lJ(e.emitsOptions, a) || (a in r && c === r[a]) || ((r[a] = c), (s = !0));
		}
	if (o) {
		let t = tU(n),
			r = l || y;
		for (let l = 0; l < o.length; l++) {
			let s = o[l];
			n[s] = l9(i, t, s, r[s], e, !w(r, s));
		}
	}
	return s;
});
/** @line 5296 */
(function resolvePropValue(options, props, key, value, instance, isAbsent) {
	const opt = options[key];
	if (opt != null) {
		const hasDefault = hasOwn(opt, "default");
		if (hasDefault && value === void 0) {
			const defaultValue = opt.default;
			if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
				const { propsDefaults } = instance;
				if (key in propsDefaults) {
					value = propsDefaults[key];
				} else {
					const reset = setCurrentInstance(instance);
					value = propsDefaults[key] = defaultValue.call(null, props);
					reset();
				}
			} else {
				value = defaultValue;
			}
			if (instance.ce) {
				instance.ce._setProp(key, value);
			}
		}
		if (
			opt[
				0
				/* shouldCast */
			]
		) {
			if (isAbsent && !hasDefault) {
				value = false;
			} else if (
				opt[
					1
					/* shouldCastTrue */
				] &&
				(value === "" || value === hyphenate(key))
			) {
				value = true;
			}
		}
	}
	return value;
});
/** @line 5296 */
(function oo(e, t, n, s, r, o) {
	let i = e[n];
	if (i != null) {
		let c = Q(i, "default");
		if (c && s === void 0) {
			let l = i.default;
			if (i.type !== Function && !i.skipFactory && K(l)) {
				let { propsDefaults: u } = r;
				if (n in u) s = u[n];
				else {
					let f = Tn(r);
					((s = u[n] = l.call(null, t)), f());
				}
			} else s = l;
			r.ce && r.ce._setProp(n, s);
		}
		i[0] && (o && !c ? (s = !1) : i[1] && (s === "" || s === we(n)) && (s = !0));
	}
	return s;
});
/** @line 5296 */
(function l9(e, t, n, r, l, i) {
	let o = e[n];
	if (null != o) {
		let e = w(o, "default");
		if (e && void 0 === r) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && I(e)) {
				let { propsDefaults: i } = l;
				if (n in i) r = i[n];
				else {
					let o = ot(l);
					((r = i[n] = e.call(null, t)), o());
				}
			} else r = e;
			l.ce && l.ce._setProp(n, r);
		}
		o[0] && (i && !e ? (r = !1) : o[1] && ("" === r || r === Y(n)) && (r = !0));
	}
	return r;
});
/** @line 5332 */
(function normalizePropsOptions(comp, appContext, asMixin = false) {
	const cache = __VUE_OPTIONS_API__ && asMixin ? mixinPropsCache : appContext.propsCache;
	const cached = cache.get(comp);
	if (cached) {
		return cached;
	}
	const raw = comp.props;
	const normalized = {};
	const needCastKeys = [];
	let hasExtends = false;
	if (__VUE_OPTIONS_API__ && !isFunction(comp)) {
		const extendProps = (raw2) => {
			hasExtends = true;
			const [props, keys] = normalizePropsOptions(raw2, appContext, true);
			extend(normalized, props);
			if (keys) needCastKeys.push(...keys);
		};
		if (!asMixin && appContext.mixins.length) {
			appContext.mixins.forEach(extendProps);
		}
		if (comp.extends) {
			extendProps(comp.extends);
		}
		if (comp.mixins) {
			comp.mixins.forEach(extendProps);
		}
	}
	if (!raw && !hasExtends) {
		if (isObject(comp)) {
			cache.set(comp, EMPTY_ARR);
		}
		return EMPTY_ARR;
	}
	if (isArray(raw)) {
		for (let i = 0; i < raw.length; i++) {
			if (false) {
				warn$1(`props must be strings when using array syntax.`, raw[i]);
			}
			const normalizedKey = camelize(raw[i]);
			if (validatePropName(normalizedKey)) {
				normalized[normalizedKey] = EMPTY_OBJ;
			}
		}
	} else if (raw) {
		if (false) {
			warn$1(`invalid props options`, raw);
		}
		for (const key in raw) {
			const normalizedKey = camelize(key);
			if (validatePropName(normalizedKey)) {
				const opt = raw[key];
				const prop = (normalized[normalizedKey] =
					isArray(opt) || isFunction(opt) ? { type: opt } : extend({}, opt));
				const propType = prop.type;
				let shouldCast = false;
				let shouldCastTrue = true;
				if (isArray(propType)) {
					for (let index = 0; index < propType.length; ++index) {
						const type = propType[index];
						const typeName = isFunction(type) && type.name;
						if (typeName === "Boolean") {
							shouldCast = true;
							break;
						} else if (typeName === "String") {
							shouldCastTrue = false;
						}
					}
				} else {
					shouldCast = isFunction(propType) && propType.name === "Boolean";
				}
				prop[
					0
					/* shouldCast */
				] = shouldCast;
				prop[
					1
					/* shouldCastTrue */
				] = shouldCastTrue;
				if (shouldCast || hasOwn(prop, "default")) {
					needCastKeys.push(normalizedKey);
				}
			}
		}
	}
	const res = [normalized, needCastKeys];
	if (isObject(comp)) {
		cache.set(comp, res);
	}
	return res;
});
/** @line 5332 */
(function Kc(e, t, n = !1) {
	let s = __VUE_OPTIONS_API__ && n ? Af : t.propsCache,
		r = s.get(e);
	if (r) return r;
	let o = e.props,
		i = {},
		c = [],
		l = !1;
	if (__VUE_OPTIONS_API__ && !K(e)) {
		let f = (a) => {
			l = !0;
			let [g, y] = Kc(a, t, !0);
			(te(i, g), y && c.push(...y));
		};
		(!n && t.mixins.length && t.mixins.forEach(f),
			e.extends && f(e.extends),
			e.mixins && e.mixins.forEach(f));
	}
	if (!o && !l) return (ee(e) && s.set(e, Tt), Tt);
	if (H(o))
		for (let f = 0; f < o.length; f++) {
			let a = pe(o[f]);
			sc(a) && (i[a] = Z);
		}
	else if (o)
		for (let f in o) {
			let a = pe(f);
			if (sc(a)) {
				let g = o[f],
					y = (i[a] = H(g) || K(g) ? { type: g } : te({}, g)),
					m = y.type,
					b = !1,
					L = !0;
				if (H(m))
					for (let U = 0; U < m.length; ++U) {
						let O = m[U],
							h = K(O) && O.name;
						if (h === "Boolean") {
							b = !0;
							break;
						} else h === "String" && (L = !1);
					}
				else b = K(m) && m.name === "Boolean";
				((y[0] = b), (y[1] = L), (b || Q(y, "default")) && c.push(a));
			}
		}
	let u = [i, c];
	return (ee(e) && s.set(e, u), u);
});
/** @line 5343 */
(raw2) => {
	hasExtends = true;
	const [props, keys] = normalizePropsOptions(raw2, appContext, true);
	extend(normalized, props);
	if (keys) needCastKeys.push(...keys);
};
/** @line 5343 */
(a) => {
	l = !0;
	let [g, y] = Kc(a, t, !0);
	(te(i, g), y && c.push(...y));
};
/** @line 5415 */
(function validatePropName(key) {
	if (key[0] !== "$" && !isReservedProp(key)) {
		return true;
	} else if (false) {
		warn$1(`Invalid prop name: "${key}" is a reserved property.`);
	}
	return false;
});
/** @line 5546 */
(key, rawSlot, ctx) => {
	if (rawSlot._n) {
		return rawSlot;
	}
	const normalized = withCtx((...args) => {
		if (false) {
			warn$1(
				`Slot "${key}" invoked outside of the render function: this will not track dependencies used in the slot. Invoke the slot function inside the render function instead.`,
			);
		}
		return normalizeSlotValue(rawSlot(...args));
	}, ctx);
	normalized._c = false;
	return normalized;
};
/** @line 5546 */
(e, t, n) => {
	if (t._n) return t;
	let s = ho((...r) => wo(t(...r)), n);
	return ((s._c = !1), s);
};
/** @line 5561 */
(rawSlots, slots, instance) => {
	const ctx = rawSlots._ctx;
	for (const key in rawSlots) {
		if (isInternalKey(key)) continue;
		const value = rawSlots[key];
		if (isFunction(value)) {
			slots[key] = normalizeSlot(key, value, ctx);
		} else if (value != null) {
			if (false) {
				warn$1(
					`Non-function value encountered for slot "${key}". Prefer function slots for better performance.`,
				);
			}
			const normalized = normalizeSlotValue(value);
			slots[key] = () => normalized;
		}
	}
};
/** @line 5561 */
(e, t, n) => {
	let s = e._ctx;
	for (let r in e) {
		if (Oo(r)) continue;
		let o = e[r];
		if (K(o)) t[r] = Rf(r, o, s);
		else if (o != null) {
			let i = wo(o);
			t[r] = () => i;
		}
	}
};
/** @line 5561 */
(e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (it(n)) continue;
		let l = e[n];
		if (I(l)) t[n] = il(n, l, r);
		else if (null != l) {
			let e = ir(l);
			t[n] = () => e;
		}
	}
};
/** @line 5595 */
(instance, children, optimized) => {
	const slots = (instance.slots = createInternalObject());
	if (instance.vnode.shapeFlag & 32) {
		const type = children._;
		if (type) {
			assignSlots(slots, children, optimized);
			if (optimized) {
				def(slots, "_", type, true);
			}
		} else {
			normalizeObjectSlots(children, slots);
		}
	} else if (children) {
		normalizeVNodeSlots(instance, children);
	}
};
/** @line 5595 */
(e, t, n) => {
	let s = (e.slots = Uc());
	if (e.vnode.shapeFlag & 32) {
		let r = t._;
		r ? (Gc(s, t, n), n && Vt(s, "_", r, !0)) : Wc(t, s);
	} else t && Yc(e, t);
};
/** @line 5611 */
(instance, children, optimized) => {
	const { vnode, slots } = instance;
	let needDeletionCheck = true;
	let deletionComparisonTarget = EMPTY_OBJ;
	if (vnode.shapeFlag & 32) {
		const type = children._;
		if (type) {
			if (false) {
				assignSlots(slots, children, optimized);
				trigger(instance, "set", "$slots");
			} else if (optimized && type === 1) {
				needDeletionCheck = false;
			} else {
				assignSlots(slots, children, optimized);
			}
		} else {
			needDeletionCheck = !children.$stable;
			normalizeObjectSlots(children, slots);
		}
		deletionComparisonTarget = children;
	} else if (children) {
		normalizeVNodeSlots(instance, children);
		deletionComparisonTarget = { default: 1 };
	}
	if (needDeletionCheck) {
		for (const key in slots) {
			if (!isInternalKey(key) && deletionComparisonTarget[key] == null) {
				delete slots[key];
			}
		}
	}
};
/** @line 5611 */
(e, t, n) => {
	let { vnode: s, slots: r } = e,
		o = !0,
		i = Z;
	if (s.shapeFlag & 32) {
		let c = t._;
		(c ? (n && c === 1 ? (o = !1) : Gc(r, t, n)) : ((o = !t.$stable), Wc(t, r)), (i = t));
	} else t && (Yc(e, t), (i = { default: 1 }));
	if (o) for (let c in r) !Oo(c) && i[c] == null && delete r[c];
};
/** @line 5611 */
(e, t, n) => {
	let { vnode: r, slots: l } = e,
		i = !0,
		o = y;
	if (32 & r.shapeFlag) {
		let e = t._;
		(e ? (n && 1 === e ? (i = !1) : is(l, t, n)) : ((i = !t.$stable), ii(t, l)), (o = t));
	} else t && (io(e, t), (o = { default: 1 }));
	if (i) for (let e in l) it(e) || null != o[e] || delete l[e];
};
/** @line 5682 */
(function initFeatureFlags() {
	const needWarn = [];
	if (typeof __VUE_OPTIONS_API__ !== "boolean") {
		getGlobalThis().__VUE_OPTIONS_API__ = true;
	}
	if (typeof __VUE_PROD_DEVTOOLS__ !== "boolean") {
		getGlobalThis().__VUE_PROD_DEVTOOLS__ = false;
	}
	if (typeof __VUE_PROD_HYDRATION_MISMATCH_DETAILS__ !== "boolean") {
		getGlobalThis().__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ = false;
	}
	if (false) {
		const multi = needWarn.length > 1;
		console.warn(
			`Feature flag${multi ? `s` : ``} ${needWarn.join(", ")} ${multi ? `are` : `is`} not explicitly defined. You are running the esm-bundler build of Vue, which expects these compile-time feature flags to be globally injected via the bundler config in order to get better tree-shaking in the production bundle.

For more details, see https://link.vuejs.org/feature-flags.`,
		);
	}
});
/** @line 5682 */
(function Mf() {
	let e = [];
	(typeof __VUE_OPTIONS_API__ != "boolean" && (xt().__VUE_OPTIONS_API__ = !0),
		typeof __VUE_PROD_DEVTOOLS__ != "boolean" && (xt().__VUE_PROD_DEVTOOLS__ = !1),
		typeof __VUE_PROD_HYDRATION_MISMATCH_DETAILS__ != "boolean" &&
			(xt().__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ = !1));
});
/** @line 5713 */
(function baseCreateRenderer(options, createHydrationFns) {
	{
		initFeatureFlags();
	}
	const target = getGlobalThis();
	target.__VUE__ = true;
	if (__VUE_PROD_DEVTOOLS__) {
		setDevtoolsHook$1(target.__VUE_DEVTOOLS_GLOBAL_HOOK__, target);
	}
	const {
		insert: hostInsert,
		remove: hostRemove,
		patchProp: hostPatchProp,
		createElement: hostCreateElement,
		createText: hostCreateText,
		createComment: hostCreateComment,
		setText: hostSetText,
		setElementText: hostSetElementText,
		parentNode: hostParentNode,
		nextSibling: hostNextSibling,
		setScopeId: hostSetScopeId = NOOP,
		insertStaticContent: hostInsertStaticContent,
	} = options;
	const patch = (
		n1,
		n2,
		container,
		anchor = null,
		parentComponent = null,
		parentSuspense = null,
		namespace = void 0,
		slotScopeIds = null,
		optimized = false ? false : !!n2.dynamicChildren,
	) => {
		if (n1 === n2) {
			return;
		}
		if (n1 && !isSameVNodeType(n1, n2)) {
			anchor = getNextHostNode(n1);
			unmount(n1, parentComponent, parentSuspense, true);
			n1 = null;
		}
		if (n2.patchFlag === -2) {
			optimized = false;
			n2.dynamicChildren = null;
		}
		if (n2.dynamicChildren && n1 && n1.dynamicChildren && n1.dynamicChildren.hasOnce) {
			if (n2.dynamicChildren === EMPTY_ARR) {
				n2.dynamicChildren = [];
			}
			n2.dynamicChildren.hasOnce = true;
		}
		const { type, ref: ref2, shapeFlag } = n2;
		switch (type) {
			case Text:
				processText(n1, n2, container, anchor);
				break;
			case Comment:
				processCommentNode(n1, n2, container, anchor);
				break;
			case Static:
				if (n1 == null) {
					mountStaticNode(n2, container, anchor, namespace);
				} else if (false) {
					patchStaticNode(n1, n2, container, namespace);
				}
				break;
			case Fragment:
				processFragment(
					n1,
					n2,
					container,
					anchor,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
				break;
			default:
				if (shapeFlag & 1) {
					processElement(
						n1,
						n2,
						container,
						anchor,
						parentComponent,
						parentSuspense,
						namespace,
						slotScopeIds,
						optimized,
					);
				} else if (shapeFlag & 6) {
					processComponent(
						n1,
						n2,
						container,
						anchor,
						parentComponent,
						parentSuspense,
						namespace,
						slotScopeIds,
						optimized,
					);
				} else if (shapeFlag & 64) {
					type.process(
						n1,
						n2,
						container,
						anchor,
						parentComponent,
						parentSuspense,
						namespace,
						slotScopeIds,
						optimized,
						internals,
					);
				} else if (shapeFlag & 128) {
					type.process(
						n1,
						n2,
						container,
						anchor,
						parentComponent,
						parentSuspense,
						namespace,
						slotScopeIds,
						optimized,
						internals,
					);
				} else if (false) {
					warn$1("Invalid VNode type:", type, `(${typeof type})`);
				}
		}
		if (ref2 != null && parentComponent) {
			setRef(ref2, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
		} else if (ref2 == null && n1 && n1.ref != null) {
			setRef(n1.ref, null, parentSuspense, n1, true);
		}
	};
	const processText = (n1, n2, container, anchor) => {
		if (n1 == null) {
			hostInsert((n2.el = hostCreateText(n2.children)), container, anchor);
		} else {
			const el = (n2.el = n1.el);
			if (n2.children !== n1.children) {
				hostSetText(el, n2.children);
			}
		}
	};
	const processCommentNode = (n1, n2, container, anchor) => {
		if (n1 == null) {
			hostInsert((n2.el = hostCreateComment(n2.children || "")), container, anchor);
		} else {
			n2.el = n1.el;
		}
	};
	const mountStaticNode = (n2, container, anchor, namespace) => {
		[n2.el, n2.anchor] = hostInsertStaticContent(
			n2.children,
			container,
			anchor,
			namespace,
			n2.el,
			n2.anchor,
		);
	};
	const patchStaticNode = (n1, n2, container, namespace) => {
		if (n2.children !== n1.children) {
			const anchor = hostNextSibling(n1.anchor);
			removeStaticNode(n1);
			[n2.el, n2.anchor] = hostInsertStaticContent(n2.children, container, anchor, namespace);
		} else {
			n2.el = n1.el;
			n2.anchor = n1.anchor;
		}
	};
	const moveStaticNode = ({ el, anchor }, container, nextSibling) => {
		let next;
		while (el && el !== anchor) {
			next = hostNextSibling(el);
			hostInsert(el, container, nextSibling);
			el = next;
		}
		hostInsert(anchor, container, nextSibling);
	};
	const removeStaticNode = ({ el, anchor }) => {
		let next;
		while (el && el !== anchor) {
			next = hostNextSibling(el);
			hostRemove(el);
			el = next;
		}
		hostRemove(anchor);
	};
	const processElement = (
		n1,
		n2,
		container,
		anchor,
		parentComponent,
		parentSuspense,
		namespace,
		slotScopeIds,
		optimized,
	) => {
		if (n2.type === "svg") {
			namespace = "svg";
		} else if (n2.type === "math") {
			namespace = "mathml";
		}
		if (n1 == null) {
			mountElement(
				n2,
				container,
				anchor,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
				optimized,
			);
		} else {
			const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
			try {
				if (customElement) {
					customElement._beginPatch();
				}
				patchElement(n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			} finally {
				if (customElement) {
					customElement._endPatch();
				}
			}
		}
	};
	const mountElement = (
		vnode,
		container,
		anchor,
		parentComponent,
		parentSuspense,
		namespace,
		slotScopeIds,
		optimized,
	) => {
		let el;
		let vnodeHook;
		const { props, shapeFlag, transition, dirs } = vnode;
		el = vnode.el = hostCreateElement(vnode.type, namespace, props && props.is, props);
		if (shapeFlag & 8) {
			hostSetElementText(el, vnode.children);
		} else if (shapeFlag & 16) {
			mountChildren(
				vnode.children,
				el,
				null,
				parentComponent,
				parentSuspense,
				resolveChildrenNamespace(vnode, namespace),
				slotScopeIds,
				optimized,
			);
		}
		if (dirs) {
			invokeDirectiveHook(vnode, null, parentComponent, "created");
		}
		setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
		if (props) {
			for (const key in props) {
				if (key !== "value" && !isReservedProp(key)) {
					hostPatchProp(el, key, null, props[key], namespace, parentComponent);
				}
			}
			if ("value" in props) {
				hostPatchProp(el, "value", null, props.value, namespace);
			}
			if ((vnodeHook = props.onVnodeBeforeMount)) {
				invokeVNodeHook(vnodeHook, parentComponent, vnode);
			}
		}
		if (__VUE_PROD_DEVTOOLS__) {
			def(el, "__vnode", vnode, true);
			def(el, "__vueParentComponent", parentComponent, true);
		}
		if (dirs) {
			invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
		}
		const needCallTransitionHooks = needTransition(parentSuspense, transition);
		if (needCallTransitionHooks) {
			transition.beforeEnter(el);
		} else if (transition && !transition.persisted) {
			el[deferredEnterKey] = true;
		}
		hostInsert(el, container, anchor);
		if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) {
			const isHmr = false;
			queuePostRenderEffect(() => {
				let prev;
				if (false) prev = setHmrUpdating(isHmr);
				try {
					vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
					needCallTransitionHooks && transition.enter(el);
					dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
				} finally {
					if (false) setHmrUpdating(prev);
				}
			}, parentSuspense);
		}
	};
	const setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
		if (scopeId) {
			hostSetScopeId(el, scopeId);
		}
		if (slotScopeIds) {
			for (let i = 0; i < slotScopeIds.length; i++) {
				hostSetScopeId(el, slotScopeIds[i]);
			}
		}
		if (parentComponent) {
			let subTree = parentComponent.subTree;
			if (false) {
				subTree = filterSingleRoot(subTree.children) || subTree;
			}
			if (
				vnode === subTree ||
				(isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode))
			) {
				const parentVNode = parentComponent.vnode;
				setScopeId(
					el,
					parentVNode,
					parentVNode.scopeId,
					parentVNode.slotScopeIds,
					parentComponent.parent,
				);
			}
		}
	};
	const mountChildren = (
		children,
		container,
		anchor,
		parentComponent,
		parentSuspense,
		namespace,
		slotScopeIds,
		optimized,
		start = 0,
	) => {
		for (let i = start; i < children.length; i++) {
			const child = (children[i] = optimized
				? cloneIfMounted(children[i])
				: normalizeVNode(children[i]));
			patch(
				null,
				child,
				container,
				anchor,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
				optimized,
			);
		}
	};
	const patchElement = (
		n1,
		n2,
		parentComponent,
		parentSuspense,
		namespace,
		slotScopeIds,
		optimized,
	) => {
		const el = (n2.el = n1.el);
		if (__VUE_PROD_DEVTOOLS__) {
			el.__vnode = n2;
		}
		let { patchFlag, dynamicChildren, dirs } = n2;
		patchFlag |= n1.patchFlag & 16;
		const oldProps = n1.props || EMPTY_OBJ;
		const newProps = n2.props || EMPTY_OBJ;
		let vnodeHook;
		parentComponent && toggleRecurse(parentComponent, false);
		if ((vnodeHook = newProps.onVnodeBeforeUpdate)) {
			invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
		}
		if (dirs) {
			invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
		}
		parentComponent && toggleRecurse(parentComponent, true);
		if (
			// #6385 the old vnode may be a user-wrapped non-isomorphic block
			// Force full diff when block metadata is unstable.
			dynamicChildren &&
			(!n1.dynamicChildren || n1.dynamicChildren.length !== dynamicChildren.length)
		) {
			patchFlag = 0;
			optimized = false;
			dynamicChildren = null;
		}
		if (
			(oldProps.innerHTML && newProps.innerHTML == null) ||
			(oldProps.textContent && newProps.textContent == null)
		) {
			hostSetElementText(el, "");
		}
		if (dynamicChildren) {
			patchBlockChildren(
				n1.dynamicChildren,
				dynamicChildren,
				el,
				parentComponent,
				parentSuspense,
				resolveChildrenNamespace(n2, namespace),
				slotScopeIds,
			);
			if (false) {
				traverseStaticChildren(n1, n2);
			}
		} else if (!optimized) {
			patchChildren(
				n1,
				n2,
				el,
				null,
				parentComponent,
				parentSuspense,
				resolveChildrenNamespace(n2, namespace),
				slotScopeIds,
				false,
			);
		}
		if (patchFlag > 0) {
			if (patchFlag & 16) {
				patchProps(el, oldProps, newProps, parentComponent, namespace);
			} else {
				if (patchFlag & 2) {
					if (oldProps.class !== newProps.class) {
						hostPatchProp(el, "class", null, newProps.class, namespace);
					}
				}
				if (patchFlag & 4) {
					hostPatchProp(el, "style", oldProps.style, newProps.style, namespace);
				}
				if (patchFlag & 8) {
					const propsToUpdate = n2.dynamicProps;
					for (let i = 0; i < propsToUpdate.length; i++) {
						const key = propsToUpdate[i];
						const prev = oldProps[key];
						const next = newProps[key];
						if (next !== prev || key === "value") {
							hostPatchProp(el, key, prev, next, namespace, parentComponent);
						}
					}
				}
			}
			if (patchFlag & 1) {
				if (n1.children !== n2.children) {
					hostSetElementText(el, n2.children);
				}
			}
		} else if (!optimized && dynamicChildren == null) {
			patchProps(el, oldProps, newProps, parentComponent, namespace);
		}
		if ((vnodeHook = newProps.onVnodeUpdated) || dirs) {
			queuePostRenderEffect(() => {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
				dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
			}, parentSuspense);
		}
	};
	const patchBlockChildren = (
		oldChildren,
		newChildren,
		fallbackContainer,
		parentComponent,
		parentSuspense,
		namespace,
		slotScopeIds,
	) => {
		for (let i = 0; i < newChildren.length; i++) {
			const oldVNode = oldChildren[i];
			const newVNode = newChildren[i];
			const oldEl = oldVNode.el || resolveAsyncComponentPlaceholder(oldVNode);
			const container =
				// oldVNode may be an errored async setup() component inside Suspense
				// which will not have a mounted element
				oldEl && // - In the case of a Fragment, we need to provide the actual parent
				// of the Fragment itself so it can move its children.
				(oldVNode.type === Fragment || // - In the case of different nodes, there is going to be a replacement
					// which also requires the correct parent container
					!isSameVNodeType(oldVNode, newVNode) || // - In the case of a component, it could contain anything.
					oldVNode.shapeFlag & (6 | 64 | 128))
					? hostParentNode(oldEl)
					: // In other cases, the parent container is not actually used so we
						// just pass the block element here to avoid a DOM parentNode call.
						fallbackContainer;
			patch(
				oldVNode,
				newVNode,
				container,
				null,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
				true,
			);
		}
	};
	const patchProps = (el, oldProps, newProps, parentComponent, namespace) => {
		if (oldProps !== newProps) {
			if (oldProps !== EMPTY_OBJ) {
				for (const key in oldProps) {
					if (!isReservedProp(key) && !(key in newProps)) {
						hostPatchProp(el, key, oldProps[key], null, namespace, parentComponent);
					}
				}
			}
			for (const key in newProps) {
				if (isReservedProp(key)) continue;
				const next = newProps[key];
				const prev = oldProps[key];
				if (next !== prev && key !== "value") {
					hostPatchProp(el, key, prev, next, namespace, parentComponent);
				}
			}
			if ("value" in newProps) {
				hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
			}
		}
	};
	const processFragment = (
		n1,
		n2,
		container,
		anchor,
		parentComponent,
		parentSuspense,
		namespace,
		slotScopeIds,
		optimized,
	) => {
		const fragmentStartAnchor = (n2.el = n1 ? n1.el : hostCreateText(""));
		const fragmentEndAnchor = (n2.anchor = n1 ? n1.anchor : hostCreateText(""));
		let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
		if (false) {
			patchFlag = 0;
			optimized = false;
			dynamicChildren = null;
		}
		if (fragmentSlotScopeIds) {
			slotScopeIds = slotScopeIds
				? slotScopeIds.concat(fragmentSlotScopeIds)
				: fragmentSlotScopeIds;
		}
		if (n1 == null) {
			hostInsert(fragmentStartAnchor, container, anchor);
			hostInsert(fragmentEndAnchor, container, anchor);
			mountChildren(
				// #10007
				// such fragment like `<></>` will be compiled into
				// a fragment which doesn't have a children.
				// In this case fallback to an empty array
				n2.children || [],
				container,
				fragmentEndAnchor,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
				optimized,
			);
		} else {
			if (
				patchFlag > 0 &&
				patchFlag & 64 &&
				dynamicChildren && // #2715 the previous fragment could've been a BAILed one as a result
				// of renderSlot() with no valid children
				n1.dynamicChildren &&
				n1.dynamicChildren.length === dynamicChildren.length
			) {
				patchBlockChildren(
					n1.dynamicChildren,
					dynamicChildren,
					container,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
				);
				if (false) {
					traverseStaticChildren(n1, n2);
				} else if (
					// #2080 if the stable fragment has a key, it's a <template v-for> that may
					//  get moved around. Make sure all root level vnodes inherit el.
					// #2134 or if it's a component root, it may also get moved around
					// as the component is being moved.
					n2.key != null ||
					(parentComponent && n2 === parentComponent.subTree)
				) {
					traverseStaticChildren(
						n1,
						n2,
						true,
						/* shallow */
					);
				}
			} else {
				patchChildren(
					n1,
					n2,
					container,
					fragmentEndAnchor,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
			}
		}
	};
	const processComponent = (
		n1,
		n2,
		container,
		anchor,
		parentComponent,
		parentSuspense,
		namespace,
		slotScopeIds,
		optimized,
	) => {
		n2.slotScopeIds = slotScopeIds;
		if (n1 == null) {
			if (n2.shapeFlag & 512) {
				parentComponent.ctx.activate(n2, container, anchor, namespace, optimized);
			} else {
				mountComponent(
					n2,
					container,
					anchor,
					parentComponent,
					parentSuspense,
					namespace,
					optimized,
				);
			}
		} else {
			updateComponent(n1, n2, optimized);
		}
	};
	const mountComponent = (
		initialVNode,
		container,
		anchor,
		parentComponent,
		parentSuspense,
		namespace,
		optimized,
	) => {
		const instance = (initialVNode.component = createComponentInstance(
			initialVNode,
			parentComponent,
			parentSuspense,
		));
		if (false) {
			registerHMR(instance);
		}
		if (false) {
			pushWarningContext(initialVNode);
			startMeasure(instance, `mount`);
		}
		if (isKeepAlive(initialVNode)) {
			instance.ctx.renderer = internals;
		}
		{
			if (false) {
				startMeasure(instance, `init`);
			}
			setupComponent(instance, false, optimized);
			if (false) {
				endMeasure(instance, `init`);
			}
		}
		if (false) initialVNode.el = null;
		if (instance.asyncDep) {
			parentSuspense &&
				parentSuspense.registerDep(instance, setupRenderEffect, optimized, namespace);
			if (!initialVNode.el) {
				const placeholder = (instance.subTree = createVNode(Comment));
				processCommentNode(null, placeholder, container, anchor);
				initialVNode.placeholder = placeholder.el;
			}
		} else {
			setupRenderEffect(
				instance,
				initialVNode,
				container,
				anchor,
				parentSuspense,
				namespace,
				optimized,
			);
		}
		if (false) {
			popWarningContext();
			endMeasure(instance, `mount`);
		}
	};
	const updateComponent = (n1, n2, optimized) => {
		const instance = (n2.component = n1.component);
		if (shouldUpdateComponent(n1, n2, optimized)) {
			if (instance.asyncDep && !instance.asyncResolved) {
				if (false) {
					pushWarningContext(n2);
				}
				n2.el = n1.el;
				n2.placeholder = n1.placeholder;
				updateComponentPreRender(instance, n2, optimized);
				if (false) {
					popWarningContext();
				}
				return;
			} else {
				instance.next = n2;
				instance.update();
			}
		} else {
			n2.el = n1.el;
			n2.placeholder = n1.placeholder;
			instance.vnode = n2;
		}
	};
	const setupRenderEffect = (
		instance,
		initialVNode,
		container,
		anchor,
		parentSuspense,
		namespace,
		optimized,
	) => {
		const componentUpdateFn = () => {
			if (!instance.isMounted) {
				let vnodeHook;
				const { el, props } = initialVNode;
				const { bm, m, parent, root, type } = instance;
				const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
				toggleRecurse(instance, false);
				if (bm) {
					invokeArrayFns(bm);
				}
				if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) {
					invokeVNodeHook(vnodeHook, parent, initialVNode);
				}
				toggleRecurse(instance, true);
				if (el && hydrateNode) {
					const hydrateSubTree = () => {
						if (false) {
							startMeasure(instance, `render`);
						}
						instance.subTree = renderComponentRoot(instance);
						if (false) {
							endMeasure(instance, `render`);
						}
						if (false) {
							startMeasure(instance, `hydrate`);
						}
						hydrateNode(el, instance.subTree, instance, parentSuspense, null);
						if (false) {
							endMeasure(instance, `hydrate`);
						}
					};
					if (isAsyncWrapperVNode && type.__asyncHydrate) {
						type.__asyncHydrate(el, instance, hydrateSubTree);
					} else {
						hydrateSubTree();
					}
				} else {
					if (root.ce && root.ce._hasShadowRoot()) {
						root.ce._injectChildStyle(type, instance.parent ? instance.parent.type : void 0);
					}
					if (false) {
						startMeasure(instance, `render`);
					}
					const subTree = (instance.subTree = renderComponentRoot(instance));
					if (false) {
						endMeasure(instance, `render`);
					}
					if (false) {
						startMeasure(instance, `patch`);
					}
					patch(null, subTree, container, anchor, instance, parentSuspense, namespace);
					if (false) {
						endMeasure(instance, `patch`);
					}
					initialVNode.el = subTree.el;
				}
				if (m) {
					queuePostRenderEffect(m, parentSuspense);
				}
				if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
					const scopedInitialVNode = initialVNode;
					queuePostRenderEffect(
						() => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode),
						parentSuspense,
					);
				}
				if (
					initialVNode.shapeFlag & 256 ||
					(parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256)
				) {
					instance.a && queuePostRenderEffect(instance.a, parentSuspense);
				}
				instance.isMounted = true;
				if (__VUE_PROD_DEVTOOLS__) {
					devtoolsComponentAdded(instance);
				}
				initialVNode = container = anchor = null;
			} else {
				let { next, bu, u, parent, vnode } = instance;
				{
					const unresolvedAsyncRoot = locateUnresolvedAsyncRoot(instance);
					if (unresolvedAsyncRoot) {
						if (next) {
							next.el = vnode.el;
							updateComponentPreRender(instance, next, optimized);
						}
						unresolvedAsyncRoot.asyncDep.then(() => {
							const retry = () => {
								if (instance.job.flags & 8) return;
								if (parentSuspense && parentSuspense.pendingBranch) {
									queuePostRenderEffect(retry, parentSuspense);
								} else {
									update();
								}
							};
							retry.flags = 16 | 32;
							queuePostRenderEffect(retry, parentSuspense);
						});
						return;
					}
				}
				let originNext = next;
				let vnodeHook;
				if (false) {
					pushWarningContext(next || instance.vnode);
				}
				toggleRecurse(instance, false);
				if (next) {
					next.el = vnode.el;
					updateComponentPreRender(instance, next, optimized);
				} else {
					next = vnode;
				}
				if (bu) {
					invokeArrayFns(bu);
				}
				if ((vnodeHook = next.props && next.props.onVnodeBeforeUpdate)) {
					invokeVNodeHook(vnodeHook, parent, next, vnode);
				}
				toggleRecurse(instance, true);
				if (false) {
					startMeasure(instance, `render`);
				}
				const nextTree = renderComponentRoot(instance);
				if (false) {
					endMeasure(instance, `render`);
				}
				const prevTree = instance.subTree;
				instance.subTree = nextTree;
				if (false) {
					startMeasure(instance, `patch`);
				}
				patch(
					prevTree,
					nextTree,
					// parent may have changed if it's in a teleport. a root that is a
					// pending async component only has its placeholder comment
					hostParentNode(prevTree.el || resolveAsyncComponentPlaceholder(prevTree)),
					// anchor may have changed if it's in a fragment
					getNextHostNode(prevTree),
					instance,
					parentSuspense,
					namespace,
				);
				if (false) {
					endMeasure(instance, `patch`);
				}
				next.el = nextTree.el;
				if (originNext === null) {
					updateHOCHostEl(instance, nextTree.el);
				}
				if (u) {
					queuePostRenderEffect(u, parentSuspense);
				}
				if ((vnodeHook = next.props && next.props.onVnodeUpdated)) {
					queuePostRenderEffect(
						() => invokeVNodeHook(vnodeHook, parent, next, vnode),
						parentSuspense,
					);
				}
				if (__VUE_PROD_DEVTOOLS__) {
					devtoolsComponentUpdated(instance);
				}
				if (false) {
					popWarningContext();
				}
			}
		};
		instance.scope.on();
		const effect2 = (instance.effect = new ReactiveEffect(componentUpdateFn));
		instance.scope.off();
		const update = (instance.update = effect2.run.bind(effect2));
		const job = (instance.job = effect2.runIfDirty.bind(effect2));
		job.i = instance;
		job.id = instance.uid;
		effect2.scheduler = () => queueJob(job);
		toggleRecurse(instance, true);
		if (false) {
			effect2.onTrack = instance.rtc ? (e) => invokeArrayFns(instance.rtc, e) : void 0;
			effect2.onTrigger = instance.rtg ? (e) => invokeArrayFns(instance.rtg, e) : void 0;
		}
		update();
	};
	const updateComponentPreRender = (instance, nextVNode, optimized) => {
		nextVNode.component = instance;
		const prevProps = instance.vnode.props;
		instance.vnode = nextVNode;
		instance.next = null;
		updateProps(instance, nextVNode.props, prevProps, optimized);
		updateSlots(instance, nextVNode.children, optimized);
		pauseTracking();
		flushPreFlushCbs(instance);
		resetTracking();
	};
	const patchChildren = (
		n1,
		n2,
		container,
		anchor,
		parentComponent,
		parentSuspense,
		namespace,
		slotScopeIds,
		optimized = false,
	) => {
		const c1 = n1 && n1.children;
		const prevShapeFlag = n1 ? n1.shapeFlag : 0;
		const c2 = n2.children;
		const { patchFlag, shapeFlag } = n2;
		if (patchFlag > 0) {
			if (patchFlag & 128) {
				patchKeyedChildren(
					c1,
					c2,
					container,
					anchor,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
				return;
			} else if (patchFlag & 256) {
				patchUnkeyedChildren(
					c1,
					c2,
					container,
					anchor,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
				return;
			}
		}
		if (shapeFlag & 8) {
			if (prevShapeFlag & 16) {
				unmountChildren(c1, parentComponent, parentSuspense);
			}
			if (c2 !== c1) {
				hostSetElementText(container, c2);
			}
		} else {
			if (prevShapeFlag & 16) {
				if (shapeFlag & 16) {
					patchKeyedChildren(
						c1,
						c2,
						container,
						anchor,
						parentComponent,
						parentSuspense,
						namespace,
						slotScopeIds,
						optimized,
					);
				} else {
					unmountChildren(c1, parentComponent, parentSuspense, true);
				}
			} else {
				if (prevShapeFlag & 8) {
					hostSetElementText(container, "");
				}
				if (shapeFlag & 16) {
					mountChildren(
						c2,
						container,
						anchor,
						parentComponent,
						parentSuspense,
						namespace,
						slotScopeIds,
						optimized,
					);
				}
			}
		}
	};
	const patchUnkeyedChildren = (
		c1,
		c2,
		container,
		anchor,
		parentComponent,
		parentSuspense,
		namespace,
		slotScopeIds,
		optimized,
	) => {
		c1 = c1 || EMPTY_ARR;
		c2 = c2 || EMPTY_ARR;
		const oldLength = c1.length;
		const newLength = c2.length;
		const commonLength = Math.min(oldLength, newLength);
		let i;
		for (i = 0; i < commonLength; i++) {
			const nextChild = (c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]));
			patch(
				c1[i],
				nextChild,
				container,
				null,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
				optimized,
			);
		}
		if (oldLength > newLength) {
			unmountChildren(c1, parentComponent, parentSuspense, true, false, commonLength);
		} else {
			mountChildren(
				c2,
				container,
				anchor,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
				optimized,
				commonLength,
			);
		}
	};
	const patchKeyedChildren = (
		c1,
		c2,
		container,
		parentAnchor,
		parentComponent,
		parentSuspense,
		namespace,
		slotScopeIds,
		optimized,
	) => {
		let i = 0;
		const l2 = c2.length;
		let e1 = c1.length - 1;
		let e2 = l2 - 1;
		while (i <= e1 && i <= e2) {
			const n1 = c1[i];
			const n2 = (c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]));
			if (isSameVNodeType(n1, n2)) {
				patch(
					n1,
					n2,
					container,
					null,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
			} else {
				break;
			}
			i++;
		}
		while (i <= e1 && i <= e2) {
			const n1 = c1[e1];
			const n2 = (c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]));
			if (isSameVNodeType(n1, n2)) {
				patch(
					n1,
					n2,
					container,
					null,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
			} else {
				break;
			}
			e1--;
			e2--;
		}
		if (i > e1) {
			if (i <= e2) {
				const nextPos = e2 + 1;
				const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
				while (i <= e2) {
					patch(
						null,
						(c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i])),
						container,
						anchor,
						parentComponent,
						parentSuspense,
						namespace,
						slotScopeIds,
						optimized,
					);
					i++;
				}
			}
		} else if (i > e2) {
			while (i <= e1) {
				unmount(c1[i], parentComponent, parentSuspense, true);
				i++;
			}
		} else {
			const s1 = i;
			const s2 = i;
			const keyToNewIndexMap = /* @__PURE__ */ new Map();
			for (i = s2; i <= e2; i++) {
				const nextChild = (c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]));
				if (nextChild.key != null) {
					if (false) {
						warn$1(
							`Duplicate keys found during update:`,
							JSON.stringify(nextChild.key),
							`Make sure keys are unique.`,
						);
					}
					keyToNewIndexMap.set(nextChild.key, i);
				}
			}
			let j;
			let patched = 0;
			const toBePatched = e2 - s2 + 1;
			let moved = false;
			let maxNewIndexSoFar = 0;
			const newIndexToOldIndexMap = new Array(toBePatched);
			for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
			for (i = s1; i <= e1; i++) {
				const prevChild = c1[i];
				if (patched >= toBePatched) {
					unmount(prevChild, parentComponent, parentSuspense, true);
					continue;
				}
				let newIndex;
				if (prevChild.key != null) {
					newIndex = keyToNewIndexMap.get(prevChild.key);
				} else {
					for (j = s2; j <= e2; j++) {
						if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
							newIndex = j;
							break;
						}
					}
				}
				if (newIndex === void 0) {
					unmount(prevChild, parentComponent, parentSuspense, true);
				} else {
					newIndexToOldIndexMap[newIndex - s2] = i + 1;
					if (newIndex >= maxNewIndexSoFar) {
						maxNewIndexSoFar = newIndex;
					} else {
						moved = true;
					}
					patch(
						prevChild,
						c2[newIndex],
						container,
						null,
						parentComponent,
						parentSuspense,
						namespace,
						slotScopeIds,
						optimized,
					);
					patched++;
				}
			}
			const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
			j = increasingNewIndexSequence.length - 1;
			for (i = toBePatched - 1; i >= 0; i--) {
				const nextIndex = s2 + i;
				const nextChild = c2[nextIndex];
				const anchorVNode = c2[nextIndex + 1];
				const anchor =
					nextIndex + 1 < l2
						? // #13559, #14173 fallback to el placeholder for unresolved async component
							anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode)
						: parentAnchor;
				if (newIndexToOldIndexMap[i] === 0) {
					patch(
						null,
						nextChild,
						container,
						anchor,
						parentComponent,
						parentSuspense,
						namespace,
						slotScopeIds,
						optimized,
					);
				} else if (moved) {
					if (j < 0 || i !== increasingNewIndexSequence[j]) {
						move(nextChild, container, anchor, 2);
					} else {
						j--;
					}
				}
			}
		}
	};
	const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
		const { el, type, transition, children, shapeFlag } = vnode;
		if (shapeFlag & 6) {
			move(vnode.component.subTree, container, anchor, moveType);
			return;
		}
		if (shapeFlag & 128) {
			vnode.suspense.move(container, anchor, moveType);
			return;
		}
		if (shapeFlag & 64) {
			type.move(vnode, container, anchor, internals);
			return;
		}
		if (type === Fragment) {
			hostInsert(el, container, anchor);
			for (let i = 0; i < children.length; i++) {
				move(children[i], container, anchor, moveType);
			}
			hostInsert(vnode.anchor, container, anchor);
			return;
		}
		if (type === Static) {
			moveStaticNode(vnode, container, anchor);
			return;
		}
		const needTransition2 = moveType !== 2 && shapeFlag & 1 && transition;
		if (needTransition2) {
			if (moveType === 0) {
				if (transition.persisted && !el[leaveCbKey]) {
					hostInsert(el, container, anchor);
				} else {
					transition.beforeEnter(el);
					hostInsert(el, container, anchor);
					queuePostRenderEffect(() => transition.enter(el), parentSuspense);
				}
			} else {
				const { leave, delayLeave, afterLeave } = transition;
				const remove22 = () => {
					if (vnode.ctx.isUnmounted) {
						hostRemove(el);
					} else {
						hostInsert(el, container, anchor);
					}
				};
				const performLeave = () => {
					const wasLeaving = el._isLeaving || !!el[leaveCbKey];
					if (el._isLeaving) {
						el[leaveCbKey](
							true,
							/* cancelled */
						);
					}
					if (transition.persisted && !wasLeaving) {
						remove22();
					} else {
						leave(el, () => {
							remove22();
							afterLeave && afterLeave();
						});
					}
				};
				if (delayLeave) {
					delayLeave(el, remove22, performLeave);
				} else {
					performLeave();
				}
			}
		} else {
			hostInsert(el, container, anchor);
		}
	};
	const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
		const {
			type,
			props,
			ref: ref2,
			children,
			dynamicChildren,
			shapeFlag,
			patchFlag,
			dirs,
			cacheIndex,
			memo,
		} = vnode;
		if (patchFlag === -2 || (dynamicChildren && dynamicChildren.hasOnce)) {
			optimized = false;
		}
		if (ref2 != null) {
			pauseTracking();
			setRef(ref2, null, parentSuspense, vnode, true);
			resetTracking();
		}
		if (cacheIndex != null && (!vnode.ctx || vnode.ctx === parentComponent)) {
			parentComponent.renderCache[cacheIndex] = void 0;
		}
		if (shapeFlag & 256 && parentComponent.ctx.deactivate(vnode)) {
			return;
		}
		const shouldInvokeDirs = shapeFlag & 1 && dirs;
		const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
		let vnodeHook;
		if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) {
			invokeVNodeHook(vnodeHook, parentComponent, vnode);
		}
		if (shapeFlag & 6) {
			unmountComponent(vnode.component, parentSuspense, doRemove);
		} else {
			if (shapeFlag & 128) {
				vnode.suspense.unmount(parentSuspense, doRemove);
				return;
			}
			if (shouldInvokeDirs) {
				invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
			}
			if (shapeFlag & 64) {
				vnode.type.remove(vnode, parentComponent, parentSuspense, internals, doRemove);
			} else if (
				dynamicChildren && // #5154
				// when v-once is used inside a block, setBlockTracking(-1) marks the
				// parent block with hasOnce: true
				// so that it doesn't take the fast path during unmount - otherwise
				// components nested in v-once are never unmounted.
				!dynamicChildren.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
				(type !== Fragment || (patchFlag > 0 && patchFlag & 64))
			) {
				unmountChildren(dynamicChildren, parentComponent, parentSuspense, false, true);
			} else if ((type === Fragment && patchFlag & (128 | 256)) || (!optimized && shapeFlag & 16)) {
				unmountChildren(children, parentComponent, parentSuspense);
			}
			if (doRemove) {
				remove2(vnode);
			}
		}
		const shouldInvalidateMemo = memo != null && cacheIndex == null;
		if (
			(shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted)) ||
			shouldInvokeDirs ||
			shouldInvalidateMemo
		) {
			queuePostRenderEffect(() => {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
				shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
				if (shouldInvalidateMemo) {
					vnode.el = null;
				}
			}, parentSuspense);
		}
	};
	const remove2 = (vnode) => {
		const { type, el, anchor, transition } = vnode;
		const isFragment = type === Fragment;
		if (isFragment && !transition) {
			removeFragment(el, anchor);
			return;
		}
		if (type === Static) {
			removeStaticNode(vnode);
			if (transition && !transition.persisted && transition.afterLeave) {
				transition.afterLeave();
			}
			return;
		}
		const leavingNode = isFragment ? getTransitionRoot(vnode) : vnode;
		const performRemove = () => {
			if (isFragment) {
				if (hostParentNode(el)) {
					removeFragment(el, anchor);
				}
			} else {
				hostRemove(el);
			}
			if (transition && !transition.persisted && transition.afterLeave) {
				transition.afterLeave();
			}
		};
		if (leavingNode && leavingNode.shapeFlag & 1 && transition && !transition.persisted) {
			const { leave, delayLeave } = transition;
			const leavingEl = leavingNode.el;
			const performLeave = () => leave(leavingEl, performRemove);
			if (delayLeave) {
				delayLeave(leavingEl, performRemove, performLeave);
			} else {
				performLeave();
			}
		} else {
			performRemove();
		}
	};
	const removeFragment = (cur, end) => {
		let next;
		while (cur !== end) {
			next = hostNextSibling(cur);
			hostRemove(cur);
			cur = next;
		}
		hostRemove(end);
	};
	const unmountComponent = (instance, parentSuspense, doRemove) => {
		if (false) {
			unregisterHMR(instance);
		}
		const { bum, scope, job, subTree, um, m, a } = instance;
		invalidateMount(m);
		invalidateMount(a);
		if (bum) {
			invokeArrayFns(bum);
		}
		scope.stop();
		if (job) {
			job.flags |= 8;
			unmount(subTree, instance, parentSuspense, doRemove);
		} else if (subTree) {
			subTree.transition = instance.vnode.transition;
			unmount(subTree, instance, parentSuspense, doRemove);
		}
		if (um) {
			queuePostRenderEffect(um, parentSuspense);
		}
		const markUnmounted = () => {
			instance.isUnmounted = true;
		};
		markUnmounted.flags = 16;
		queuePostRenderEffect(markUnmounted, parentSuspense);
		if (__VUE_PROD_DEVTOOLS__) {
			devtoolsComponentRemoved(instance);
		}
	};
	const unmountChildren = (
		children,
		parentComponent,
		parentSuspense,
		doRemove = false,
		optimized = false,
		start = 0,
	) => {
		for (let i = start; i < children.length; i++) {
			unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
		}
	};
	const getNextHostNode = (vnode) => {
		if (vnode.shapeFlag & 6) {
			return getNextHostNode(vnode.component.subTree);
		}
		if (vnode.shapeFlag & 128) {
			return vnode.suspense.next();
		}
		const el = hostNextSibling(vnode.anchor || vnode.el);
		const teleportEnd = el && el[TeleportEndKey];
		return teleportEnd ? hostNextSibling(teleportEnd) : el;
	};
	const render2 = (vnode, container, namespace) => {
		const minUid =
			vnode && container._vnode
				? void 0
				: vnode && vnode.component
					? vnode.component.uid
					: getNextUid();
		flushOnAppMount(() => {
			if (vnode == null) {
				if (container._vnode) {
					unmount(container._vnode, null, null, true);
				}
			} else {
				patch(container._vnode || null, vnode, container, null, null, null, namespace);
			}
			container._vnode = vnode;
		}, minUid);
	};
	const internals = {
		p: patch,
		um: unmount,
		m: move,
		r: remove2,
		mt: mountComponent,
		mc: mountChildren,
		pc: patchChildren,
		pbc: patchBlockChildren,
		n: getNextHostNode,
		o: options,
	};
	let hydrate2;
	let hydrateNode;
	if (createHydrationFns) {
		[hydrate2, hydrateNode] = createHydrationFns(internals);
	}
	return {
		render: render2,
		hydrate: hydrate2,
		createApp: createAppAPI(render2, hydrate2),
	};
});
/** @line 5713 */
(function zc(e, t) {
	Mf();
	let n = xt();
	((n.__VUE__ = !0), __VUE_PROD_DEVTOOLS__ && fo(n.__VUE_DEVTOOLS_GLOBAL_HOOK__, n));
	let {
			insert: s,
			remove: r,
			patchProp: o,
			createElement: i,
			createText: c,
			createComment: l,
			setText: u,
			setElementText: f,
			parentNode: a,
			nextSibling: g,
			setScopeId: y = Oe,
			insertStaticContent: m,
		} = e,
		b = (p, d, v, x = null, T = null, D = null, M = void 0, k = null, R = !!d.dynamicChildren) => {
			if (p === d) return;
			(p && !qe(p, d) && ((x = hs(p)), Ae(p, T, D, !0), (p = null)),
				d.patchFlag === -2 && ((R = !1), (d.dynamicChildren = null)),
				d.dynamicChildren &&
					p &&
					p.dynamicChildren &&
					p.dynamicChildren.hasOnce &&
					(d.dynamicChildren === Tt && (d.dynamicChildren = []), (d.dynamicChildren.hasOnce = !0)));
			let { type: S, ref: B, shapeFlag: $ } = d;
			switch (S) {
				case yt:
					L(p, d, v, x);
					break;
				case he:
					U(p, d, v, x);
					break;
				case nt:
					p == null && O(d, v, x, M);
					break;
				case de:
					W(p, d, v, x, T, D, M, k, R);
					break;
				default:
					$ & 1
						? A(p, d, v, x, T, D, M, k, R)
						: $ & 6
							? Y(p, d, v, x, T, D, M, k, R)
							: ($ & 64 || $ & 128) && S.process(p, d, v, x, T, D, M, k, R, un);
			}
			B != null && T
				? Nn(B, p && p.ref, D, d || p, !d)
				: B == null && p && p.ref != null && Nn(p.ref, null, D, p, !0);
		},
		L = (p, d, v, x) => {
			if (p == null) s((d.el = c(d.children)), v, x);
			else {
				let T = (d.el = p.el);
				d.children !== p.children && u(T, d.children);
			}
		},
		U = (p, d, v, x) => {
			p == null ? s((d.el = l(d.children || "")), v, x) : (d.el = p.el);
		},
		O = (p, d, v, x) => {
			[p.el, p.anchor] = m(p.children, d, v, x, p.el, p.anchor);
		},
		h = (p, d, v, x) => {
			if (d.children !== p.children) {
				let T = g(p.anchor);
				(_(p), ([d.el, d.anchor] = m(d.children, v, T, x)));
			} else ((d.el = p.el), (d.anchor = p.anchor));
		},
		E = ({ el: p, anchor: d }, v, x) => {
			let T;
			for (; p && p !== d;) ((T = g(p)), s(p, v, x), (p = T));
			s(d, v, x);
		},
		_ = ({ el: p, anchor: d }) => {
			let v;
			for (; p && p !== d;) ((v = g(p)), r(p), (p = v));
			r(d);
		},
		A = (p, d, v, x, T, D, M, k, R) => {
			if ((d.type === "svg" ? (M = "svg") : d.type === "math" && (M = "mathml"), p == null))
				N(d, v, x, T, D, M, k, R);
			else {
				let S = p.el && p.el._isVueCE ? p.el : null;
				try {
					(S && S._beginPatch(), I(p, d, T, D, M, k, R));
				} finally {
					S && S._endPatch();
				}
			}
		},
		N = (p, d, v, x, T, D, M, k) => {
			let R,
				S,
				{ props: B, shapeFlag: $, transition: j, dirs: z } = p;
			if (
				((R = p.el = i(p.type, D, B && B.is, B)),
				$ & 8 ? f(R, p.children) : $ & 16 && V(p.children, R, null, x, T, Jr(p, D), M, k),
				z && it(p, null, x, "created"),
				w(R, p, p.scopeId, M, x),
				B)
			) {
				for (let ie in B) ie !== "value" && !St(ie) && o(R, ie, null, B[ie], D, x);
				("value" in B && o(R, "value", null, B.value, D),
					(S = B.onVnodeBeforeMount) && $e(S, x, p));
			}
			(__VUE_PROD_DEVTOOLS__ && (Vt(R, "__vnode", p, !0), Vt(R, "__vueParentComponent", x, !0)),
				z && it(p, null, x, "beforeMount"));
			let re = qc(T, j);
			(re ? j.beforeEnter(R) : j && !j.persisted && (R[io] = !0),
				s(R, d, v),
				((S = B && B.onVnodeMounted) || re || z) &&
					ge(() => {
						let oe;
						(S && $e(S, x, p), re && j.enter(R), z && it(p, null, x, "mounted"));
					}, T));
		},
		w = (p, d, v, x, T) => {
			if ((v && y(p, v), x)) for (let D = 0; D < x.length; D++) y(p, x[D]);
			if (T) {
				let D = T.subTree;
				if (d === D || (Ys(D.type) && (D.ssContent === d || D.ssFallback === d))) {
					let M = T.vnode;
					w(p, M, M.scopeId, M.slotScopeIds, T.parent);
				}
			}
		},
		V = (p, d, v, x, T, D, M, k, R = 0) => {
			for (let S = R; S < p.length; S++) {
				let B = (p[S] = k ? et(p[S]) : Le(p[S]));
				b(null, B, d, v, x, T, D, M, k);
			}
		},
		I = (p, d, v, x, T, D, M) => {
			let k = (d.el = p.el);
			__VUE_PROD_DEVTOOLS__ && (k.__vnode = d);
			let { patchFlag: R, dynamicChildren: S, dirs: B } = d;
			R |= p.patchFlag & 16;
			let $ = p.props || Z,
				j = d.props || Z,
				z;
			if (
				(v && Zt(v, !1),
				(z = j.onVnodeBeforeUpdate) && $e(z, v, d, p),
				B && it(d, p, v, "beforeUpdate"),
				v && Zt(v, !0),
				S &&
					(!p.dynamicChildren || p.dynamicChildren.length !== S.length) &&
					((R = 0), (M = !1), (S = null)),
				(($.innerHTML && j.innerHTML == null) || ($.textContent && j.textContent == null)) &&
					f(k, ""),
				S
					? P(p.dynamicChildren, S, k, v, x, Jr(d, T), D)
					: M || ce(p, d, k, null, v, x, Jr(d, T), D, !1),
				R > 0)
			) {
				if (R & 16) C(k, $, j, v, T);
				else if (
					(R & 2 && $.class !== j.class && o(k, "class", null, j.class, T),
					R & 4 && o(k, "style", $.style, j.style, T),
					R & 8)
				) {
					let re = d.dynamicProps;
					for (let ie = 0; ie < re.length; ie++) {
						let oe = re[ie],
							_e = $[oe],
							Ne = j[oe];
						(Ne !== _e || oe === "value") && o(k, oe, _e, Ne, T, v);
					}
				}
				R & 1 && p.children !== d.children && f(k, d.children);
			} else !M && S == null && C(k, $, j, v, T);
			((z = j.onVnodeUpdated) || B) &&
				ge(() => {
					(z && $e(z, v, d, p), B && it(d, p, v, "updated"));
				}, x);
		},
		P = (p, d, v, x, T, D, M) => {
			for (let k = 0; k < d.length; k++) {
				let R = p[k],
					S = d[k],
					B = R.el || bn(R),
					$ = B && (R.type === de || !qe(R, S) || R.shapeFlag & 198) ? a(B) : v;
				b(R, S, $, null, x, T, D, M, !0);
			}
		},
		C = (p, d, v, x, T) => {
			if (d !== v) {
				if (d !== Z) for (let D in d) !St(D) && !(D in v) && o(p, D, d[D], null, T, x);
				for (let D in v) {
					if (St(D)) continue;
					let M = v[D],
						k = d[D];
					M !== k && D !== "value" && o(p, D, k, M, T, x);
				}
				"value" in v && o(p, "value", d.value, v.value, T);
			}
		},
		W = (p, d, v, x, T, D, M, k, R) => {
			let S = (d.el = p ? p.el : c("")),
				B = (d.anchor = p ? p.anchor : c("")),
				{ patchFlag: $, dynamicChildren: j, slotScopeIds: z } = d;
			(z && (k = k ? k.concat(z) : z),
				p == null
					? (s(S, v, x), s(B, v, x), V(d.children || [], v, B, T, D, M, k, R))
					: $ > 0 && $ & 64 && j && p.dynamicChildren && p.dynamicChildren.length === j.length
						? (P(p.dynamicChildren, j, v, T, D, M, k),
							(d.key != null || (T && d === T.subTree)) && Do(p, d, !0))
						: ce(p, d, v, B, T, D, M, k, R));
		},
		Y = (p, d, v, x, T, D, M, k, R) => {
			((d.slotScopeIds = k),
				p == null
					? d.shapeFlag & 512
						? T.ctx.activate(d, v, x, M, R)
						: J(d, v, x, T, D, M, R)
					: F(p, d, R));
		},
		J = (p, d, v, x, T, D, M) => {
			let k = (p.component = il(p, x, T));
			if ((cs(p) && (k.ctx.renderer = un), ll(k, !1, M), k.asyncDep)) {
				if ((T && T.registerDep(k, X, M, D), !p.el)) {
					let R = (k.subTree = fe(he));
					(U(null, R, d, v), (p.placeholder = R.el));
				}
			} else X(k, p, d, v, T, D, M);
		},
		F = (p, d, v) => {
			let x = (d.component = p.component);
			if (Cf(p, d, v))
				if (x.asyncDep && !x.asyncResolved) {
					((d.el = p.el), (d.placeholder = p.placeholder), G(x, d, v));
					return;
				} else ((x.next = d), x.update());
			else ((d.el = p.el), (d.placeholder = p.placeholder), (x.vnode = d));
		},
		X = (p, d, v, x, T, D, M) => {
			let k = () => {
				if (p.isMounted) {
					let { next: $, bu: j, u: z, parent: re, vnode: ie } = p;
					{
						let He = Jc(p);
						if (He) {
							($ && (($.el = ie.el), G(p, $, M)),
								He.asyncDep.then(() => {
									let ft = () => {
										p.job.flags & 8 || (T && T.pendingBranch ? ge(ft, T) : S());
									};
									((ft.flags = 48), ge(ft, T));
								}));
							return;
						}
					}
					let oe = $,
						_e;
					(Zt(p, !1),
						$ ? (($.el = ie.el), G(p, $, M)) : ($ = ie),
						j && Ct(j),
						(_e = $.props && $.props.onVnodeBeforeUpdate) && $e(_e, re, $, ie),
						Zt(p, !0));
					let Ne = $s(p),
						Ye = p.subTree;
					((p.subTree = Ne),
						b(Ye, Ne, a(Ye.el || bn(Ye)), hs(Ye), p, T, D),
						($.el = Ne.el),
						oe === null && ur(p, Ne.el),
						z && ge(z, T),
						(_e = $.props && $.props.onVnodeUpdated) && ge(() => $e(_e, re, $, ie), T),
						__VUE_PROD_DEVTOOLS__ && dc(p));
				} else {
					let $,
						{ el: j, props: z } = d,
						{ bm: re, m: ie, parent: oe, root: _e, type: Ne } = p,
						Ye = Et(d);
					if (
						(Zt(p, !1),
						re && Ct(re),
						!Ye && ($ = z && z.onVnodeBeforeMount) && $e($, oe, d),
						Zt(p, !0),
						j && Or)
					) {
						let He = () => {
							((p.subTree = $s(p)), Or(j, p.subTree, p, T, null));
						};
						Ye && Ne.__asyncHydrate ? Ne.__asyncHydrate(j, p, He) : He();
					} else {
						_e.ce &&
							_e.ce._hasShadowRoot() &&
							_e.ce._injectChildStyle(Ne, p.parent ? p.parent.type : void 0);
						let He = (p.subTree = $s(p));
						(b(null, He, v, x, p, T, D), (d.el = He.el));
					}
					if ((ie && ge(ie, T), !Ye && ($ = z && z.onVnodeMounted))) {
						let He = d;
						ge(() => $e($, oe, He), T);
					}
					((d.shapeFlag & 256 || (oe && Et(oe.vnode) && oe.vnode.shapeFlag & 256)) &&
						p.a &&
						ge(p.a, T),
						(p.isMounted = !0),
						__VUE_PROD_DEVTOOLS__ && Zr(p),
						(d = v = x = null));
				}
			};
			p.scope.on();
			let R = (p.effect = new _t(k));
			p.scope.off();
			let S = (p.update = R.run.bind(R)),
				B = (p.job = R.runIfDirty.bind(R));
			((B.i = p), (B.id = p.uid), (R.scheduler = () => Qs(B)), Zt(p, !0), S());
		},
		G = (p, d, v) => {
			d.component = p;
			let x = p.vnode.props;
			((p.vnode = d),
				(p.next = null),
				xf(p, d.props, x, v),
				kf(p, d.children, v),
				je(),
				ac(p),
				Be());
		},
		ce = (p, d, v, x, T, D, M, k, R = !1) => {
			let S = p && p.children,
				B = p ? p.shapeFlag : 0,
				$ = d.children,
				{ patchFlag: j, shapeFlag: z } = d;
			if (j > 0) {
				if (j & 128) {
					ve(S, $, v, x, T, D, M, k, R);
					return;
				} else if (j & 256) {
					se(S, $, v, x, T, D, M, k, R);
					return;
				}
			}
			z & 8
				? (B & 16 && xn(S, T, D), $ !== S && f(v, $))
				: B & 16
					? z & 16
						? ve(S, $, v, x, T, D, M, k, R)
						: xn(S, T, D, !0)
					: (B & 8 && f(v, ""), z & 16 && V($, v, x, T, D, M, k, R));
		},
		se = (p, d, v, x, T, D, M, k, R) => {
			((p = p || Tt), (d = d || Tt));
			let S = p.length,
				B = d.length,
				$ = Math.min(S, B),
				j;
			for (j = 0; j < $; j++) {
				let z = (d[j] = R ? et(d[j]) : Le(d[j]));
				b(p[j], z, v, null, T, D, M, k, R);
			}
			S > B ? xn(p, T, D, !0, !1, $) : V(d, v, x, T, D, M, k, R, $);
		},
		ve = (p, d, v, x, T, D, M, k, R) => {
			let S = 0,
				B = d.length,
				$ = p.length - 1,
				j = B - 1;
			for (; S <= $ && S <= j;) {
				let z = p[S],
					re = (d[S] = R ? et(d[S]) : Le(d[S]));
				if (qe(z, re)) b(z, re, v, null, T, D, M, k, R);
				else break;
				S++;
			}
			for (; S <= $ && S <= j;) {
				let z = p[$],
					re = (d[j] = R ? et(d[j]) : Le(d[j]));
				if (qe(z, re)) b(z, re, v, null, T, D, M, k, R);
				else break;
				($--, j--);
			}
			if (S > $) {
				if (S <= j) {
					let z = j + 1,
						re = z < B ? d[z].el : x;
					for (; S <= j;) (b(null, (d[S] = R ? et(d[S]) : Le(d[S])), v, re, T, D, M, k, R), S++);
				}
			} else if (S > j) for (; S <= $;) (Ae(p[S], T, D, !0), S++);
			else {
				let z = S,
					re = S,
					ie = new Map();
				for (S = re; S <= j; S++) {
					let Ue = (d[S] = R ? et(d[S]) : Le(d[S]));
					Ue.key != null && ie.set(Ue.key, S);
				}
				let oe,
					_e = 0,
					Ne = j - re + 1,
					Ye = !1,
					He = 0,
					ft = new Array(Ne);
				for (S = 0; S < Ne; S++) ft[S] = 0;
				for (S = z; S <= $; S++) {
					let Ue = p[S];
					if (_e >= Ne) {
						Ae(Ue, T, D, !0);
						continue;
					}
					let st;
					if (Ue.key != null) st = ie.get(Ue.key);
					else
						for (oe = re; oe <= j; oe++)
							if (ft[oe - re] === 0 && qe(Ue, d[oe])) {
								st = oe;
								break;
							}
					st === void 0
						? Ae(Ue, T, D, !0)
						: ((ft[st - re] = S + 1),
							st >= He ? (He = st) : (Ye = !0),
							b(Ue, d[st], v, null, T, D, M, k, R),
							_e++);
				}
				let Go = Ye ? If(ft) : Tt;
				for (oe = Go.length - 1, S = Ne - 1; S >= 0; S--) {
					let Ue = re + S,
						st = d[Ue],
						zo = d[Ue + 1],
						qo = Ue + 1 < B ? zo.el || bn(zo) : x;
					ft[S] === 0
						? b(null, st, v, qo, T, D, M, k, R)
						: Ye && (oe < 0 || S !== Go[oe] ? ae(st, v, qo, 2) : oe--);
				}
			}
		},
		ae = (p, d, v, x, T = null) => {
			let { el: D, type: M, transition: k, children: R, shapeFlag: S } = p;
			if (S & 6) {
				ae(p.component.subTree, d, v, x);
				return;
			}
			if (S & 128) {
				p.suspense.move(d, v, x);
				return;
			}
			if (S & 64) {
				M.move(p, d, v, un);
				return;
			}
			if (M === de) {
				s(D, d, v);
				for (let $ = 0; $ < R.length; $++) ae(R[$], d, v, x);
				s(p.anchor, d, v);
				return;
			}
			if (M === nt) {
				E(p, d, v);
				return;
			}
			if (x !== 2 && S & 1 && k)
				if (x === 0)
					k.persisted && !D[Ke]
						? s(D, d, v)
						: (k.beforeEnter(D), s(D, d, v), ge(() => k.enter(D), T));
				else {
					let { leave: $, delayLeave: j, afterLeave: z } = k,
						re = () => {
							p.ctx.isUnmounted ? r(D) : s(D, d, v);
						},
						ie = () => {
							let oe = D._isLeaving || !!D[Ke];
							(D._isLeaving && D[Ke](!0),
								k.persisted && !oe
									? re()
									: $(D, () => {
											(re(), z && z());
										}));
						};
					j ? j(D, re, ie) : ie();
				}
			else s(D, d, v);
		},
		Ae = (p, d, v, x = !1, T = !1) => {
			let {
				type: D,
				props: M,
				ref: k,
				children: R,
				dynamicChildren: S,
				shapeFlag: B,
				patchFlag: $,
				dirs: j,
				cacheIndex: z,
				memo: re,
			} = p;
			if (
				(($ === -2 || (S && S.hasOnce)) && (T = !1),
				k != null && (je(), Nn(k, null, v, p, !0), Be()),
				z != null && (!p.ctx || p.ctx === d) && (d.renderCache[z] = void 0),
				B & 256 && d.ctx.deactivate(p))
			)
				return;
			let ie = B & 1 && j,
				oe = !Et(p),
				_e;
			if ((oe && (_e = M && M.onVnodeBeforeUnmount) && $e(_e, d, p), B & 6)) ua(p.component, v, x);
			else {
				if (B & 128) {
					p.suspense.unmount(v, x);
					return;
				}
				(ie && it(p, null, d, "beforeUnmount"),
					B & 64
						? p.type.remove(p, d, v, un, x)
						: S && !S.hasOnce && (D !== de || ($ > 0 && $ & 64))
							? xn(S, d, v, !1, !0)
							: ((D === de && $ & 384) || (!T && B & 16)) && xn(R, d, v),
					x && Vn(p));
			}
			let Ne = re != null && z == null;
			((oe && (_e = M && M.onVnodeUnmounted)) || ie || Ne) &&
				ge(() => {
					(_e && $e(_e, d, p), ie && it(p, null, d, "unmounted"), Ne && (p.el = null));
				}, v);
		},
		Vn = (p) => {
			let { type: d, el: v, anchor: x, transition: T } = p,
				D = d === de;
			if (D && !T) {
				Wo(v, x);
				return;
			}
			if (d === nt) {
				(_(p), T && !T.persisted && T.afterLeave && T.afterLeave());
				return;
			}
			let M = D ? Xn(p) : p,
				k = () => {
					(D ? a(v) && Wo(v, x) : r(v), T && !T.persisted && T.afterLeave && T.afterLeave());
				};
			if (M && M.shapeFlag & 1 && T && !T.persisted) {
				let { leave: R, delayLeave: S } = T,
					B = M.el,
					$ = () => R(B, k);
				S ? S(B, k, $) : $();
			} else k();
		},
		Wo = (p, d) => {
			let v;
			for (; p !== d;) ((v = g(p)), r(p), (p = v));
			r(d);
		},
		ua = (p, d, v) => {
			let { bum: x, scope: T, job: D, subTree: M, um: k, m: R, a: S } = p;
			(Ws(R),
				Ws(S),
				x && Ct(x),
				T.stop(),
				D
					? ((D.flags |= 8), Ae(M, p, d, v))
					: M && ((M.transition = p.vnode.transition), Ae(M, p, d, v)),
				k && ge(k, d));
			let B = () => {
				p.isUnmounted = !0;
			};
			((B.flags = 16), ge(B, d), __VUE_PROD_DEVTOOLS__ && iu(p));
		},
		xn = (p, d, v, x = !1, T = !1, D = 0) => {
			for (let M = D; M < p.length; M++) Ae(p[M], d, v, x, T);
		},
		hs = (p) => {
			if (p.shapeFlag & 6) return hs(p.component.subTree);
			if (p.shapeFlag & 128) return p.suspense.next();
			let d = g(p.anchor || p.el),
				v = d && d[yc];
			return v ? g(v) : d;
		},
		Yo = (p, d, v) => {
			let x = p && d._vnode ? void 0 : p && p.component ? p.component.uid : ol();
			fc(() => {
				(p == null
					? d._vnode && Ae(d._vnode, null, null, !0)
					: b(d._vnode || null, p, d, null, null, null, v),
					(d._vnode = p));
			}, x);
		},
		un = { p: b, um: Ae, m: ae, r: Vn, mt: J, mc: V, pc: ce, pbc: P, n: hs, o: e },
		br,
		Or;
	return (t && ([br, Or] = t(un)), { render: Yo, hydrate: br, createApp: bf(Yo, br) });
});
/** @line 5713 */
(function id(e, t) {
	var n;
	let r, l;
	("boolean" != typeof __VUE_OPTIONS_API__ && (et().__VUE_OPTIONS_API__ = !0),
		"boolean" != typeof __VUE_PROD_DEVTOOLS__ && (et().__VUE_PROD_DEVTOOLS__ = !1),
		"boolean" != typeof __VUE_PROD_HYDRATION_MISMATCH_DETAILS__ &&
			(et().__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ = !1));
	let i = et();
	((i.__VUE__ = !0), __VUE_PROD_DEVTOOLS__ && nR(i.__VUE_DEVTOOLS_GLOBAL_HOOK__, i));
	let {
			insert: o,
			remove: a,
			patchProp: u,
			createElement: c,
			createText: f,
			createComment: d,
			setText: p,
			setElementText: h,
			parentNode: _,
			nextSibling: v,
			setScopeId: g = S,
			insertStaticContent: m,
		} = e,
		E = (e, t, n, r = null, l = null, i = null, o, s = null, a = !!t.dynamicChildren) => {
			if (e === t) return;
			(e && !iW(e, t) && ((r = ei(e)), Q(e, l, i, !0), (e = null)),
				-2 === t.patchFlag && ((a = !1), (t.dynamicChildren = null)),
				t.dynamicChildren &&
					e &&
					e.dynamicChildren &&
					e.dynamicChildren.hasOnce &&
					(t.dynamicChildren === b && (t.dynamicChildren = []), (t.dynamicChildren.hasOnce = !0)));
			let { type: u, ref: c, shapeFlag: f } = t;
			switch (u) {
				case iP:
					T(e, t, n, r);
					break;
				case iN:
					x(e, t, n, r);
					break;
				case iI:
					null == e && O(t, n, r, o);
					break;
				case iR:
					U(e, t, n, r, l, i, o, s, a);
					break;
				default:
					1 & f
						? A(e, t, n, r, l, i, o, s, a)
						: 6 & f
							? F(e, t, n, r, l, i, o, s, a)
							: (64 & f || 128 & f) && u.process(e, t, n, r, l, i, o, s, a, es);
			}
			null != c && l
				? rE(c, e && e.ref, i, t || e, !t)
				: null == c && e && null != e.ref && rE(e.ref, null, i, e, !0);
		},
		T = (e, t, n, r) => {
			if (null == e) o((t.el = f(t.children)), n, r);
			else {
				let n = (t.el = e.el);
				t.children !== e.children && p(n, t.children);
			}
		},
		x = (e, t, n, r) => {
			null == e ? o((t.el = d(t.children || "")), n, r) : (t.el = e.el);
		},
		O = (e, t, n, r) => {
			[e.el, e.anchor] = m(e.children, t, n, r, e.el, e.anchor);
		},
		C = ({ el: e, anchor: t }) => {
			let n;
			for (; e && e !== t;) ((n = v(e)), a(e), (e = n));
			a(t);
		},
		A = (e, t, n, r, l, i, o, s, a) => {
			if (("svg" === t.type ? (o = "svg") : "math" === t.type && (o = "mathml"), null == e))
				R(t, n, r, l, i, o, s, a);
			else {
				let n = e.el && e.el._isVueCE ? e.el : null;
				try {
					(n && n._beginPatch(), V(e, t, l, i, o, s, a));
				} finally {
					n && n._endPatch();
				}
			}
		},
		R = (e, t, n, r, l, i, s, a) => {
			let f,
				d,
				{ props: p, shapeFlag: _, transition: v, dirs: g } = e;
			if (
				((f = e.el = c(e.type, i, p && p.is, p)),
				8 & _ ? h(f, e.children) : 16 & _ && N(e.children, f, null, r, l, ip(e, i), s, a),
				g && nB(e, null, r, "created"),
				P(f, e, e.scopeId, s, r),
				p)
			) {
				for (let e in p) "value" === e || H(e) || u(f, e, null, p[e], i, r);
				("value" in p && u(f, "value", null, p.value, i),
					(d = p.onVnodeBeforeMount) && i3(d, r, e));
			}
			(__VUE_PROD_DEVTOOLS__ && (Z(f, "__vnode", e, !0), Z(f, "__vueParentComponent", r, !0)),
				g && nB(e, null, r, "beforeMount"));
			let m = i_(l, v);
			(m ? v.beforeEnter(f) : v && !v.persisted && (f[iS] = !0),
				o(f, t, n),
				((d = p && p.onVnodeMounted) || m || g) &&
					ia(() => {
						(d && i3(d, r, e), m && v.enter(f), g && nB(e, null, r, "mounted"));
					}, l));
		},
		P = (e, t, n, r, l) => {
			if ((n && g(e, n), r)) for (let t = 0; t < r.length; t++) g(e, r[t]);
			if (l) {
				let n = l.subTree;
				if (t === n || (iy(n.type) && (n.ssContent === t || n.ssFallback === t))) {
					let t = l.vnode;
					P(e, t, t.scopeId, t.slotScopeIds, l.parent);
				}
			}
		},
		N = (e, t, n, r, l, i, o, s, a = 0) => {
			for (let u = a; u < e.length; u++)
				E(null, (e[u] = s ? i2(e[u]) : i1(e[u])), t, n, r, l, i, o, s);
		},
		V = (e, t, n, r, l, i, o) => {
			let s,
				a = (t.el = e.el);
			__VUE_PROD_DEVTOOLS__ && (a.__vnode = t);
			let { patchFlag: c, dynamicChildren: f, dirs: d } = t;
			c |= 16 & e.patchFlag;
			let p = e.props || y,
				_ = t.props || y;
			if (
				(n && ih(n, !1),
				(s = _.onVnodeBeforeUpdate) && i3(s, n, t, e),
				d && nB(t, e, n, "beforeUpdate"),
				n && ih(n, !0),
				f &&
					(!e.dynamicChildren || e.dynamicChildren.length !== f.length) &&
					((c = 0), (o = !1), (f = null)),
				((p.innerHTML && null == _.innerHTML) || (p.textContent && null == _.textContent)) &&
					h(a, ""),
				f
					? D(e.dynamicChildren, f, a, n, r, ip(t, l), i)
					: o || K(e, t, a, null, n, r, ip(t, l), i, !1),
				c > 0)
			) {
				if (16 & c) L(a, p, _, n, l);
				else if (
					(2 & c && p.class !== _.class && u(a, "class", null, _.class, l),
					4 & c && u(a, "style", p.style, _.style, l),
					8 & c)
				) {
					let e = t.dynamicProps;
					for (let t = 0; t < e.length; t++) {
						let r = e[t],
							i = p[r],
							o = _[r];
						(o !== i || "value" === r) && u(a, r, i, o, l, n);
					}
				}
				1 & c && e.children !== t.children && h(a, t.children);
			} else o || null != f || L(a, p, _, n, l);
			((s = _.onVnodeUpdated) || d) &&
				ia(() => {
					(s && i3(s, n, t, e), d && nB(t, e, n, "updated"));
				}, r);
		},
		D = (e, t, n, r, l, i, o) => {
			for (let s = 0; s < t.length; s++) {
				let a = e[s],
					u = t[s],
					c = a.el || im(a),
					f = c && (a.type === iR || !iW(a, u) || 198 & a.shapeFlag) ? _(c) : n;
				E(a, u, f, null, r, l, i, o, !0);
			}
		},
		L = (e, t, n, r, l) => {
			if (t !== n) {
				if (t !== y) for (let i in t) H(i) || i in n || u(e, i, t[i], null, l, r);
				for (let i in n) {
					if (H(i)) continue;
					let o = n[i],
						s = t[i];
					o !== s && "value" !== i && u(e, i, s, o, l, r);
				}
				"value" in n && u(e, "value", t.value, n.value, l);
			}
		},
		U = (e, t, n, r, l, i, s, a, u) => {
			let c = (t.el = e ? e.el : f("")),
				d = (t.anchor = e ? e.anchor : f("")),
				{ patchFlag: p, dynamicChildren: h, slotScopeIds: _ } = t;
			(_ && (a = a ? a.concat(_) : _), null == e)
				? (o(c, n, r), o(d, n, r), N(t.children || [], n, d, l, i, s, a, u))
				: p > 0 && 64 & p && h && e.dynamicChildren && e.dynamicChildren.length === h.length
					? (D(e.dynamicChildren, h, n, l, i, s, a),
						(null != t.key || (l && t === l.subTree)) && iv(e, t, !0))
					: K(e, t, n, d, l, i, s, a, u);
		},
		F = (e, t, n, r, l, i, o, s, a) => {
			((t.slotScopeIds = s),
				null == e
					? 512 & t.shapeFlag
						? l.ctx.activate(t, n, r, o, a)
						: $(t, n, r, l, i, o, a)
					: j(e, t, a));
		},
		$ = (e, t, n, r, l, i, o) => {
			let s = (e.component = i9(e, r, l));
			if ((rK(e) && (s.ctx.renderer = es), oi(s, !1, o), s.asyncDep)) {
				if ((l && l.registerDep(s, B, o, i), !e.el)) {
					let r = (s.subTree = iG(iN));
					(x(null, r, t, n), (e.placeholder = r.el));
				}
			} else B(s, e, t, n, l, i, o);
		},
		j = (e, t, n) => {
			let r = (t.component = e.component);
			if (
				(function (e, t, n) {
					let { props: r, children: l, component: i } = e,
						{ props: o, children: s, patchFlag: a } = t,
						u = i.emitsOptions;
					if (t.dirs || t.transition) return !0;
					if (!n || !(a >= 0))
						return (
							((!!l || !!s) && (!s || !s.$stable)) || (r !== o && (r ? !o || l2(r, o, u) : !!o))
						);
					if (1024 & a) return !0;
					if (16 & a) return r ? l2(r, o, u) : !!o;
					if (8 & a) {
						let e = t.dynamicProps;
						for (let t = 0; t < e.length; t++) {
							let n = e[t];
							if (l6(o, r, n) && !lJ(u, n)) return !0;
						}
					}
					return !1;
				})(e, t, n)
			)
				if (r.asyncDep && !r.asyncResolved) {
					((t.el = e.el), (t.placeholder = e.placeholder), W(r, t, n));
					return;
				} else ((r.next = t), r.update());
			else ((t.el = e.el), (t.placeholder = e.placeholder), (r.vnode = t));
		},
		B = (e, t, n, r, i, o, s) => {
			e.scope.on();
			let a = (e.effect = new eD(() => {
				if (e.isMounted) {
					let t,
						{ next: n, bu: r, u: l, parent: a, vnode: c } = e;
					{
						let t = (function e(t) {
							let n = t.subTree.component;
							if (n)
								if (n.asyncDep && !n.asyncResolved) return n;
								else return e(n);
						})(e);
						if (t) {
							(n && ((n.el = c.el), W(e, n, s)),
								t.asyncDep.then(() => {
									let t = () => {
										8 & e.job.flags || (i && i.pendingBranch ? ia(t, i) : u());
									};
									((t.flags = 48), ia(t, i));
								}));
							return;
						}
					}
					let f = n;
					(ih(e, !1),
						n ? ((n.el = c.el), W(e, n, s)) : (n = c),
						r && J(r),
						(t = n.props && n.props.onVnodeBeforeUpdate) && i3(t, a, n, c),
						ih(e, !0));
					let d = lZ(e),
						p = e.subTree;
					((e.subTree = d),
						E(p, d, _(p.el || im(p)), ei(p), e, i, o),
						(n.el = d.el),
						null === f && l8(e, d.el),
						l && ia(l, i),
						(t = n.props && n.props.onVnodeUpdated) && ia(() => i3(t, a, n, c), i),
						__VUE_PROD_DEVTOOLS__ && nN(e));
				} else {
					let s,
						{ el: a, props: u } = t,
						{ bm: c, m: f, parent: d, root: p, type: h } = e,
						_ = rB(t);
					if (
						(ih(e, !1),
						c && J(c),
						!_ && (s = u && u.onVnodeBeforeMount) && i3(s, d, t),
						ih(e, !0),
						a && l)
					) {
						let t = () => {
							((e.subTree = lZ(e)), l(a, e.subTree, e, i, null));
						};
						_ && h.__asyncHydrate ? h.__asyncHydrate(a, e, t) : t();
					} else {
						p.ce &&
							p.ce._hasShadowRoot() &&
							p.ce._injectChildStyle(h, e.parent ? e.parent.type : void 0);
						let l = (e.subTree = lZ(e));
						(E(null, l, n, r, e, i, o), (t.el = l.el));
					}
					if ((f && ia(f, i), !_ && (s = u && u.onVnodeMounted))) {
						let e = t;
						ia(() => i3(s, d, e), i);
					}
					((256 & t.shapeFlag || (d && rB(d.vnode) && 256 & d.vnode.shapeFlag)) &&
						e.a &&
						ia(e.a, i),
						(e.isMounted = !0),
						__VUE_PROD_DEVTOOLS__ && nP(e),
						(t = n = r = null));
				}
			}));
			e.scope.off();
			let u = (e.update = a.run.bind(a)),
				c = (e.job = a.runIfDirty.bind(a));
			((c.i = e), (c.id = e.uid), (a.scheduler = () => ny(c)), ih(e, !0), u());
		},
		W = (e, t, n) => {
			t.component = e;
			let r = e.vnode.props;
			((e.vnode = t),
				(e.next = null),
				(function (e, t, n, r) {
					let {
							props: l,
							attrs: i,
							vnode: { patchFlag: o },
						} = e,
						s = tU(l),
						[a] = e.propsOptions,
						u = !1;
					if ((r || o > 0) && !(16 & o) && 1) {
						if (8 & o) {
							let n = e.vnode.dynamicProps;
							for (let r = 0; r < n.length; r++) {
								let o = n[r];
								if (lJ(e.emitsOptions, o)) continue;
								let c = t[o];
								if (a)
									if (w(i, o)) c !== i[o] && ((i[o] = c), (u = !0));
									else {
										let t = z(o);
										l[t] = l9(a, s, t, c, e, !1);
									}
								else c !== i[o] && ((i[o] = c), (u = !0));
							}
						}
					} else {
						let r;
						for (let o in (l5(e, t, l, i) && (u = !0), s))
							(t && (w(t, o) || ((r = Y(o)) !== o && w(t, r)))) ||
								(a
									? n && (void 0 !== n[o] || void 0 !== n[r]) && (l[o] = l9(a, s, o, void 0, e, !0))
									: delete l[o]);
						if (i !== s) for (let e in i) (t && w(t, e)) || (delete i[e], (u = !0));
					}
					u && e3(e.attrs, "set", "");
				})(e, t.props, r, n),
				((e, t, n) => {
					let { vnode: r, slots: l } = e,
						i = !0,
						o = y;
					if (32 & r.shapeFlag) {
						let e = t._;
						(e ? (n && 1 === e ? (i = !1) : is(l, t, n)) : ((i = !t.$stable), ii(t, l)), (o = t));
					} else t && (io(e, t), (o = { default: 1 }));
					if (i) for (let e in l) it(e) || null != o[e] || delete l[e];
				})(e, t.children, n),
				eq(),
				nE(e),
				eG());
		},
		K = (e, t, n, r, l, i, o, s, a = !1) => {
			let u = e && e.children,
				c = e ? e.shapeFlag : 0,
				f = t.children,
				{ patchFlag: d, shapeFlag: p } = t;
			if (d > 0) {
				if (128 & d) return void G(u, f, n, r, l, i, o, s, a);
				else if (256 & d) return void q(u, f, n, r, l, i, o, s, a);
			}
			8 & p
				? (16 & c && el(u, l, i), f !== u && h(n, f))
				: 16 & c
					? 16 & p
						? G(u, f, n, r, l, i, o, s, a)
						: el(u, l, i, !0)
					: (8 & c && h(n, ""), 16 & p && N(f, n, r, l, i, o, s, a));
		},
		q = (e, t, n, r, l, i, o, s, a) => {
			let u;
			((e = e || b), (t = t || b));
			let c = e.length,
				f = t.length,
				d = Math.min(c, f);
			for (u = 0; u < d; u++) {
				let r = (t[u] = a ? i2(t[u]) : i1(t[u]));
				E(e[u], r, n, null, l, i, o, s, a);
			}
			c > f ? el(e, l, i, !0, !1, d) : N(t, n, r, l, i, o, s, a, d);
		},
		G = (e, t, n, r, l, i, o, s, a) => {
			let u = 0,
				c = t.length,
				f = e.length - 1,
				d = c - 1;
			for (; u <= f && u <= d;) {
				let r = e[u],
					c = (t[u] = a ? i2(t[u]) : i1(t[u]));
				if (iW(r, c)) E(r, c, n, null, l, i, o, s, a);
				else break;
				u++;
			}
			for (; u <= f && u <= d;) {
				let r = e[f],
					u = (t[d] = a ? i2(t[d]) : i1(t[d]));
				if (iW(r, u)) E(r, u, n, null, l, i, o, s, a);
				else break;
				(f--, d--);
			}
			if (u > f) {
				if (u <= d) {
					let e = d + 1,
						f = e < c ? t[e].el : r;
					for (; u <= d;) (E(null, (t[u] = a ? i2(t[u]) : i1(t[u])), n, f, l, i, o, s, a), u++);
				}
			} else if (u > d) for (; u <= f;) (Q(e[u], l, i, !0), u++);
			else {
				let p,
					h = u,
					_ = u,
					v = new Map();
				for (u = _; u <= d; u++) {
					let e = (t[u] = a ? i2(t[u]) : i1(t[u]));
					null != e.key && v.set(e.key, u);
				}
				let g = 0,
					m = d - _ + 1,
					y = !1,
					S = 0,
					T = Array(m);
				for (u = 0; u < m; u++) T[u] = 0;
				for (u = h; u <= f; u++) {
					let r,
						c = e[u];
					if (g >= m) {
						Q(c, l, i, !0);
						continue;
					}
					if (null != c.key) r = v.get(c.key);
					else
						for (p = _; p <= d; p++)
							if (0 === T[p - _] && iW(c, t[p])) {
								r = p;
								break;
							}
					void 0 === r
						? Q(c, l, i, !0)
						: ((T[r - _] = u + 1),
							r >= S ? (S = r) : (y = !0),
							E(c, t[r], n, null, l, i, o, s, a),
							g++);
				}
				let x = y
					? (function (e) {
							let t,
								n,
								r,
								l,
								i,
								o = e.slice(),
								s = [0],
								a = e.length;
							for (t = 0; t < a; t++) {
								let a = e[t];
								if (0 !== a) {
									if (e[(n = s[s.length - 1])] < a) {
										((o[t] = n), s.push(t));
										continue;
									}
									for (r = 0, l = s.length - 1; r < l;)
										e[s[(i = (r + l) >> 1)]] < a ? (r = i + 1) : (l = i);
									a < e[s[r]] && (r > 0 && (o[t] = s[r - 1]), (s[r] = t));
								}
							}
							for (r = s.length, l = s[r - 1]; r-- > 0;) ((s[r] = l), (l = o[l]));
							return s;
						})(T)
					: b;
				for (p = x.length - 1, u = m - 1; u >= 0; u--) {
					let e = _ + u,
						f = t[e],
						d = t[e + 1],
						h = e + 1 < c ? d.el || im(d) : r;
					0 === T[u]
						? E(null, f, n, h, l, i, o, s, a)
						: y && (p < 0 || u !== x[p] ? X(f, n, h, 2) : p--);
				}
			}
		},
		X = (e, t, n, r, l = null) => {
			let { el: i, type: s, transition: u, children: c, shapeFlag: f } = e;
			if (6 & f) return void X(e.component.subTree, t, n, r);
			if (128 & f) return void e.suspense.move(t, n, r);
			if (64 & f) return void s.move(e, t, n, es);
			if (s === iR) {
				o(i, t, n);
				for (let e = 0; e < c.length; e++) X(c[e], t, n, r);
				o(e.anchor, t, n);
				return;
			}
			if (s === iI)
				return void (({ el: e, anchor: t }, n, r) => {
					let l;
					for (; e && e !== t;) ((l = v(e)), o(e, n, r), (e = l));
					o(t, n, r);
				})(e, t, n);
			if (2 !== r && 1 & f && u)
				if (0 === r)
					u.persisted && !i[rn]
						? o(i, t, n)
						: (u.beforeEnter(i), o(i, t, n), ia(() => u.enter(i), l));
				else {
					let { leave: r, delayLeave: l, afterLeave: s } = u,
						c = () => {
							e.ctx.isUnmounted ? a(i) : o(i, t, n);
						},
						f = () => {
							let e = i._isLeaving || !!i[rn];
							(i._isLeaving && i[rn](!0),
								u.persisted && !e
									? c()
									: r(i, () => {
											(c(), s && s());
										}));
						};
					l ? l(i, c, f) : f();
				}
			else o(i, t, n);
		},
		Q = (e, t, n, r = !1, l = !1) => {
			let i,
				{
					type: o,
					props: s,
					ref: a,
					children: u,
					dynamicChildren: c,
					shapeFlag: f,
					patchFlag: d,
					dirs: p,
					cacheIndex: h,
					memo: _,
				} = e;
			if (
				((-2 === d || (c && c.hasOnce)) && (l = !1),
				null != a && (eq(), rE(a, null, n, e, !0), eG()),
				null == h || (e.ctx && e.ctx !== t) || (t.renderCache[h] = void 0),
				256 & f && t.ctx.deactivate(e))
			)
				return;
			let v = 1 & f && p,
				g = !rB(e);
			if ((g && (i = s && s.onVnodeBeforeUnmount) && i3(i, t, e), 6 & f)) er(e.component, n, r);
			else {
				if (128 & f) return void e.suspense.unmount(n, r);
				(v && nB(e, null, t, "beforeUnmount"),
					64 & f
						? e.type.remove(e, t, n, es, r)
						: c && !c.hasOnce && (o !== iR || (d > 0 && 64 & d))
							? el(c, t, n, !1, !0)
							: ((o === iR && 384 & d) || (!l && 16 & f)) && el(u, t, n),
					r && ee(e));
			}
			let m = null != _ && null == h;
			((g && (i = s && s.onVnodeUnmounted)) || v || m) &&
				ia(() => {
					(i && i3(i, t, e), v && nB(e, null, t, "unmounted"), m && (e.el = null));
				}, n);
		},
		ee = (e) => {
			let { type: t, el: n, anchor: r, transition: l } = e,
				i = t === iR;
			if (i && !l) return void en(n, r);
			if (t === iI) {
				(C(e), l && !l.persisted && l.afterLeave && l.afterLeave());
				return;
			}
			let o = i ? r_(e) : e,
				s = () => {
					(i ? _(n) && en(n, r) : a(n), l && !l.persisted && l.afterLeave && l.afterLeave());
				};
			if (o && 1 & o.shapeFlag && l && !l.persisted) {
				let { leave: e, delayLeave: t } = l,
					n = o.el,
					r = () => e(n, s);
				t ? t(n, s, r) : r();
			} else s();
		},
		en = (e, t) => {
			let n;
			for (; e !== t;) ((n = v(e)), a(e), (e = n));
			a(t);
		},
		er = (e, t, n) => {
			let { bum: r, scope: l, job: i, subTree: o, um: a, m: u, a: c } = e;
			(ig(u),
				ig(c),
				r && J(r),
				l.stop(),
				i
					? ((i.flags |= 8), Q(o, e, t, n))
					: o && ((o.transition = e.vnode.transition), Q(o, e, t, n)),
				a && ia(a, t));
			let f = () => {
				e.isUnmounted = !0;
			};
			((f.flags = 16),
				ia(f, t),
				__VUE_PROD_DEVTOOLS__ &&
					s &&
					"function" == typeof s.cleanupBuffer &&
					!s.cleanupBuffer(e) &&
					nI(e));
		},
		el = (e, t, n, r = !1, l = !1, i = 0) => {
			for (let o = i; o < e.length; o++) Q(e[o], t, n, r, l);
		},
		ei = (e) => {
			if (6 & e.shapeFlag) return ei(e.component.subTree);
			if (128 & e.shapeFlag) return e.suspense.next();
			let t = v(e.anchor || e.el),
				n = t && t[n6];
			return n ? v(n) : t;
		},
		eo = (e, t, n) => {
			nk(
				() => {
					(null == e
						? t._vnode && Q(t._vnode, null, null, !0)
						: E(t._vnode || null, e, t, null, null, null, n),
						(t._vnode = e));
				},
				e && t._vnode ? void 0 : e && e.component ? e.component.uid : i5,
			);
		},
		es = { p: E, um: Q, m: X, r: ee, mt: $, mc: N, pc: K, pbc: D, n: ei, o: e };
	return (
		t && ([r, l] = t(es)),
		{
			render: eo,
			hydrate: r,
			createApp:
				((n = r),
				function (e, t = null) {
					(I(e) || (e = k({}, e)), null == t || M(t) || (t = null));
					let r = lW(),
						l = new WeakSet(),
						i = [],
						o = !1,
						s = (r.app = {
							_uid: lz++,
							_component: e,
							_props: t,
							_container: null,
							_context: r,
							_instance: null,
							version: oE,
							get config() {
								return r.config;
							},
							set config(e) {},
							use: (e, ...t) => (
								l.has(e) ||
									(e && I(e.install)
										? (l.add(e), e.install(s, ...t))
										: I(e) && (l.add(e), e(s, ...t))),
								s
							),
							mixin: (e) => (__VUE_OPTIONS_API__ && (r.mixins.includes(e) || r.mixins.push(e)), s),
							component: (e, t) => (t ? ((r.components[e] = t), s) : r.components[e]),
							directive: (e, t) => (t ? ((r.directives[e] = t), s) : r.directives[e]),
							mount(l, i, a) {
								if (o);
								else {
									let u = s._ceVNode || iG(e, t);
									return (
										(u.appContext = r),
										!0 === a ? (a = "svg") : !1 === a && (a = void 0),
										i && n ? n(u, l) : eo(u, l, a),
										(o = !0),
										(s._container = l),
										(l.__vue_app__ = s),
										__VUE_PROD_DEVTOOLS__ &&
											((s._instance = u.component),
											nA("app:init", s, oE, { Fragment: iR, Text: iP, Comment: iN, Static: iI })),
										op(u.component)
									);
								}
							},
							onUnmount(e) {
								i.push(e);
							},
							unmount() {
								o &&
									(nu(i, s._instance, 16),
									eo(null, s._container),
									__VUE_PROD_DEVTOOLS__ && ((s._instance = null), nA("app:unmount", s)),
									delete s._container.__vue_app__);
							},
							provide: (e, t) => ((r.provides[e] = t), s),
							runWithContext(e) {
								let t = lK;
								lK = s;
								try {
									return e();
								} finally {
									lK = t;
								}
							},
						});
					return s;
				}),
		}
	);
});
/** @line 5736 */
(
	n1,
	n2,
	container,
	anchor = null,
	parentComponent = null,
	parentSuspense = null,
	namespace = void 0,
	slotScopeIds = null,
	optimized = false ? false : !!n2.dynamicChildren,
) => {
	if (n1 === n2) {
		return;
	}
	if (n1 && !isSameVNodeType(n1, n2)) {
		anchor = getNextHostNode(n1);
		unmount(n1, parentComponent, parentSuspense, true);
		n1 = null;
	}
	if (n2.patchFlag === -2) {
		optimized = false;
		n2.dynamicChildren = null;
	}
	if (n2.dynamicChildren && n1 && n1.dynamicChildren && n1.dynamicChildren.hasOnce) {
		if (n2.dynamicChildren === EMPTY_ARR) {
			n2.dynamicChildren = [];
		}
		n2.dynamicChildren.hasOnce = true;
	}
	const { type, ref: ref2, shapeFlag } = n2;
	switch (type) {
		case Text:
			processText(n1, n2, container, anchor);
			break;
		case Comment:
			processCommentNode(n1, n2, container, anchor);
			break;
		case Static:
			if (n1 == null) {
				mountStaticNode(n2, container, anchor, namespace);
			} else if (false) {
				patchStaticNode(n1, n2, container, namespace);
			}
			break;
		case Fragment:
			processFragment(
				n1,
				n2,
				container,
				anchor,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
				optimized,
			);
			break;
		default:
			if (shapeFlag & 1) {
				processElement(
					n1,
					n2,
					container,
					anchor,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
			} else if (shapeFlag & 6) {
				processComponent(
					n1,
					n2,
					container,
					anchor,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
			} else if (shapeFlag & 64) {
				type.process(
					n1,
					n2,
					container,
					anchor,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
					internals,
				);
			} else if (shapeFlag & 128) {
				type.process(
					n1,
					n2,
					container,
					anchor,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
					internals,
				);
			} else if (false) {
				warn$1("Invalid VNode type:", type, `(${typeof type})`);
			}
	}
	if (ref2 != null && parentComponent) {
		setRef(ref2, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
	} else if (ref2 == null && n1 && n1.ref != null) {
		setRef(n1.ref, null, parentSuspense, n1, true);
	}
};
/** @line 5736 */
(p, d, v, x = null, T = null, D = null, M = void 0, k = null, R = !!d.dynamicChildren) => {
	if (p === d) return;
	(p && !qe(p, d) && ((x = hs(p)), Ae(p, T, D, !0), (p = null)),
		d.patchFlag === -2 && ((R = !1), (d.dynamicChildren = null)),
		d.dynamicChildren &&
			p &&
			p.dynamicChildren &&
			p.dynamicChildren.hasOnce &&
			(d.dynamicChildren === Tt && (d.dynamicChildren = []), (d.dynamicChildren.hasOnce = !0)));
	let { type: S, ref: B, shapeFlag: $ } = d;
	switch (S) {
		case yt:
			L(p, d, v, x);
			break;
		case he:
			U(p, d, v, x);
			break;
		case nt:
			p == null && O(d, v, x, M);
			break;
		case de:
			W(p, d, v, x, T, D, M, k, R);
			break;
		default:
			$ & 1
				? A(p, d, v, x, T, D, M, k, R)
				: $ & 6
					? Y(p, d, v, x, T, D, M, k, R)
					: ($ & 64 || $ & 128) && S.process(p, d, v, x, T, D, M, k, R, un);
	}
	B != null && T
		? Nn(B, p && p.ref, D, d || p, !d)
		: B == null && p && p.ref != null && Nn(p.ref, null, D, p, !0);
};
/** @line 5736 */
(e, t, n, r = null, l = null, i = null, o, s = null, a = !!t.dynamicChildren) => {
	if (e === t) return;
	(e && !iW(e, t) && ((r = ei(e)), Q(e, l, i, !0), (e = null)),
		-2 === t.patchFlag && ((a = !1), (t.dynamicChildren = null)),
		t.dynamicChildren &&
			e &&
			e.dynamicChildren &&
			e.dynamicChildren.hasOnce &&
			(t.dynamicChildren === b && (t.dynamicChildren = []), (t.dynamicChildren.hasOnce = !0)));
	let { type: u, ref: c, shapeFlag: f } = t;
	switch (u) {
		case iP:
			T(e, t, n, r);
			break;
		case iN:
			x(e, t, n, r);
			break;
		case iI:
			null == e && O(t, n, r, o);
			break;
		case iR:
			U(e, t, n, r, l, i, o, s, a);
			break;
		default:
			1 & f
				? A(e, t, n, r, l, i, o, s, a)
				: 6 & f
					? F(e, t, n, r, l, i, o, s, a)
					: (64 & f || 128 & f) && u.process(e, t, n, r, l, i, o, s, a, es);
	}
	null != c && l
		? rE(c, e && e.ref, i, t || e, !t)
		: null == c && e && null != e.ref && rE(e.ref, null, i, e, !0);
};
/** @line 5844 */
(n1, n2, container, anchor) => {
	if (n1 == null) {
		hostInsert((n2.el = hostCreateText(n2.children)), container, anchor);
	} else {
		const el = (n2.el = n1.el);
		if (n2.children !== n1.children) {
			hostSetText(el, n2.children);
		}
	}
};
/** @line 5844 */
(p, d, v, x) => {
	if (p == null) s((d.el = c(d.children)), v, x);
	else {
		let T = (d.el = p.el);
		d.children !== p.children && u(T, d.children);
	}
};
/** @line 5844 */
(e, t, n, r) => {
	if (null == e) o((t.el = f(t.children)), n, r);
	else {
		let n = (t.el = e.el);
		t.children !== e.children && p(n, t.children);
	}
};
/** @line 5858 */
(n1, n2, container, anchor) => {
	if (n1 == null) {
		hostInsert((n2.el = hostCreateComment(n2.children || "")), container, anchor);
	} else {
		n2.el = n1.el;
	}
};
/** @line 5858 */
(p, d, v, x) => {
	p == null ? s((d.el = l(d.children || "")), v, x) : (d.el = p.el);
};
/** @line 5858 */
(e, t, n, r) => {
	null == e ? o((t.el = d(t.children || "")), n, r) : (t.el = e.el);
};
/** @line 5879 */
(n1, n2, container, namespace) => {
	if (n2.children !== n1.children) {
		const anchor = hostNextSibling(n1.anchor);
		removeStaticNode(n1);
		[n2.el, n2.anchor] = hostInsertStaticContent(n2.children, container, anchor, namespace);
	} else {
		n2.el = n1.el;
		n2.anchor = n1.anchor;
	}
};
/** @line 5879 */
(p, d, v, x) => {
	if (d.children !== p.children) {
		let T = g(p.anchor);
		(_(p), ([d.el, d.anchor] = m(d.children, v, T, x)));
	} else ((d.el = p.el), (d.anchor = p.anchor));
};
/** @line 5894 */
({ el, anchor }, container, nextSibling) => {
	let next;
	while (el && el !== anchor) {
		next = hostNextSibling(el);
		hostInsert(el, container, nextSibling);
		el = next;
	}
	hostInsert(anchor, container, nextSibling);
};
/** @line 5894 */
({ el: p, anchor: d }, v, x) => {
	let T;
	for (; p && p !== d;) ((T = g(p)), s(p, v, x), (p = T));
	s(d, v, x);
};
/** @line 5903 */
({ el, anchor }) => {
	let next;
	while (el && el !== anchor) {
		next = hostNextSibling(el);
		hostRemove(el);
		el = next;
	}
	hostRemove(anchor);
};
/** @line 5903 */
({ el: p, anchor: d }) => {
	let v;
	for (; p && p !== d;) ((v = g(p)), r(p), (p = v));
	r(d);
};
/** @line 5912 */
(
	n1,
	n2,
	container,
	anchor,
	parentComponent,
	parentSuspense,
	namespace,
	slotScopeIds,
	optimized,
) => {
	if (n2.type === "svg") {
		namespace = "svg";
	} else if (n2.type === "math") {
		namespace = "mathml";
	}
	if (n1 == null) {
		mountElement(
			n2,
			container,
			anchor,
			parentComponent,
			parentSuspense,
			namespace,
			slotScopeIds,
			optimized,
		);
	} else {
		const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
		try {
			if (customElement) {
				customElement._beginPatch();
			}
			patchElement(n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		} finally {
			if (customElement) {
				customElement._endPatch();
			}
		}
	}
};
/** @line 5912 */
(p, d, v, x, T, D, M, k, R) => {
	if ((d.type === "svg" ? (M = "svg") : d.type === "math" && (M = "mathml"), p == null))
		N(d, v, x, T, D, M, k, R);
	else {
		let S = p.el && p.el._isVueCE ? p.el : null;
		try {
			(S && S._beginPatch(), I(p, d, T, D, M, k, R));
		} finally {
			S && S._endPatch();
		}
	}
};
/** @line 5912 */
(e, t, n, r, l, i, o, s, a) => {
	if (("svg" === t.type ? (o = "svg") : "math" === t.type && (o = "mathml"), null == e))
		R(t, n, r, l, i, o, s, a);
	else {
		let n = e.el && e.el._isVueCE ? e.el : null;
		try {
			(n && n._beginPatch(), V(e, t, l, i, o, s, a));
		} finally {
			n && n._endPatch();
		}
	}
};
/** @line 5951 */
(vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
	let el;
	let vnodeHook;
	const { props, shapeFlag, transition, dirs } = vnode;
	el = vnode.el = hostCreateElement(vnode.type, namespace, props && props.is, props);
	if (shapeFlag & 8) {
		hostSetElementText(el, vnode.children);
	} else if (shapeFlag & 16) {
		mountChildren(
			vnode.children,
			el,
			null,
			parentComponent,
			parentSuspense,
			resolveChildrenNamespace(vnode, namespace),
			slotScopeIds,
			optimized,
		);
	}
	if (dirs) {
		invokeDirectiveHook(vnode, null, parentComponent, "created");
	}
	setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
	if (props) {
		for (const key in props) {
			if (key !== "value" && !isReservedProp(key)) {
				hostPatchProp(el, key, null, props[key], namespace, parentComponent);
			}
		}
		if ("value" in props) {
			hostPatchProp(el, "value", null, props.value, namespace);
		}
		if ((vnodeHook = props.onVnodeBeforeMount)) {
			invokeVNodeHook(vnodeHook, parentComponent, vnode);
		}
	}
	if (__VUE_PROD_DEVTOOLS__) {
		def(el, "__vnode", vnode, true);
		def(el, "__vueParentComponent", parentComponent, true);
	}
	if (dirs) {
		invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
	}
	const needCallTransitionHooks = needTransition(parentSuspense, transition);
	if (needCallTransitionHooks) {
		transition.beforeEnter(el);
	} else if (transition && !transition.persisted) {
		el[deferredEnterKey] = true;
	}
	hostInsert(el, container, anchor);
	if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) {
		const isHmr = false;
		queuePostRenderEffect(() => {
			let prev;
			if (false) prev = setHmrUpdating(isHmr);
			try {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
				needCallTransitionHooks && transition.enter(el);
				dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
			} finally {
				if (false) setHmrUpdating(prev);
			}
		}, parentSuspense);
	}
};
/** @line 5951 */
(p, d, v, x, T, D, M, k) => {
	let R,
		S,
		{ props: B, shapeFlag: $, transition: j, dirs: z } = p;
	if (
		((R = p.el = i(p.type, D, B && B.is, B)),
		$ & 8 ? f(R, p.children) : $ & 16 && V(p.children, R, null, x, T, Jr(p, D), M, k),
		z && it(p, null, x, "created"),
		w(R, p, p.scopeId, M, x),
		B)
	) {
		for (let ie in B) ie !== "value" && !St(ie) && o(R, ie, null, B[ie], D, x);
		("value" in B && o(R, "value", null, B.value, D), (S = B.onVnodeBeforeMount) && $e(S, x, p));
	}
	(__VUE_PROD_DEVTOOLS__ && (Vt(R, "__vnode", p, !0), Vt(R, "__vueParentComponent", x, !0)),
		z && it(p, null, x, "beforeMount"));
	let re = qc(T, j);
	(re ? j.beforeEnter(R) : j && !j.persisted && (R[io] = !0),
		s(R, d, v),
		((S = B && B.onVnodeMounted) || re || z) &&
			ge(() => {
				let oe;
				(S && $e(S, x, p), re && j.enter(R), z && it(p, null, x, "mounted"));
			}, T));
};
/** @line 5951 */
(e, t, n, r, l, i, s, a) => {
	let f,
		d,
		{ props: p, shapeFlag: _, transition: v, dirs: g } = e;
	if (
		((f = e.el = c(e.type, i, p && p.is, p)),
		8 & _ ? h(f, e.children) : 16 & _ && N(e.children, f, null, r, l, ip(e, i), s, a),
		g && nB(e, null, r, "created"),
		P(f, e, e.scopeId, s, r),
		p)
	) {
		for (let e in p) "value" === e || H(e) || u(f, e, null, p[e], i, r);
		("value" in p && u(f, "value", null, p.value, i), (d = p.onVnodeBeforeMount) && i3(d, r, e));
	}
	(__VUE_PROD_DEVTOOLS__ && (Z(f, "__vnode", e, !0), Z(f, "__vueParentComponent", r, !0)),
		g && nB(e, null, r, "beforeMount"));
	let m = i_(l, v);
	(m ? v.beforeEnter(f) : v && !v.persisted && (f[iS] = !0),
		o(f, t, n),
		((d = p && p.onVnodeMounted) || m || g) &&
			ia(() => {
				(d && i3(d, r, e), m && v.enter(f), g && nB(e, null, r, "mounted"));
			}, l));
};
/** @line 6008 */
() => {
	let prev;
	if (false) prev = setHmrUpdating(isHmr);
	try {
		vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
		needCallTransitionHooks && transition.enter(el);
		dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
	} finally {
		if (false) setHmrUpdating(prev);
	}
};
/** @line 6008 */
() => {
	let oe;
	(S && $e(S, x, p), re && j.enter(R), z && it(p, null, x, "mounted"));
};
/** @line 6021 */
(el, vnode, scopeId, slotScopeIds, parentComponent) => {
	if (scopeId) {
		hostSetScopeId(el, scopeId);
	}
	if (slotScopeIds) {
		for (let i = 0; i < slotScopeIds.length; i++) {
			hostSetScopeId(el, slotScopeIds[i]);
		}
	}
	if (parentComponent) {
		let subTree = parentComponent.subTree;
		if (false) {
			subTree = filterSingleRoot(subTree.children) || subTree;
		}
		if (
			vnode === subTree ||
			(isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode))
		) {
			const parentVNode = parentComponent.vnode;
			setScopeId(
				el,
				parentVNode,
				parentVNode.scopeId,
				parentVNode.slotScopeIds,
				parentComponent.parent,
			);
		}
	}
};
/** @line 6021 */
(p, d, v, x, T) => {
	if ((v && y(p, v), x)) for (let D = 0; D < x.length; D++) y(p, x[D]);
	if (T) {
		let D = T.subTree;
		if (d === D || (Ys(D.type) && (D.ssContent === d || D.ssFallback === d))) {
			let M = T.vnode;
			w(p, M, M.scopeId, M.slotScopeIds, T.parent);
		}
	}
};
/** @line 6047 */
(
	children,
	container,
	anchor,
	parentComponent,
	parentSuspense,
	namespace,
	slotScopeIds,
	optimized,
	start = 0,
) => {
	for (let i = start; i < children.length; i++) {
		const child = (children[i] = optimized
			? cloneIfMounted(children[i])
			: normalizeVNode(children[i]));
		patch(
			null,
			child,
			container,
			anchor,
			parentComponent,
			parentSuspense,
			namespace,
			slotScopeIds,
			optimized,
		);
	}
};
/** @line 6047 */
(e, t, n, r, l, i, o, s, a = 0) => {
	for (let u = a; u < e.length; u++) E(null, (e[u] = s ? i2(e[u]) : i1(e[u])), t, n, r, l, i, o, s);
};
/** @line 6063 */
(n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
	const el = (n2.el = n1.el);
	if (__VUE_PROD_DEVTOOLS__) {
		el.__vnode = n2;
	}
	let { patchFlag, dynamicChildren, dirs } = n2;
	patchFlag |= n1.patchFlag & 16;
	const oldProps = n1.props || EMPTY_OBJ;
	const newProps = n2.props || EMPTY_OBJ;
	let vnodeHook;
	parentComponent && toggleRecurse(parentComponent, false);
	if ((vnodeHook = newProps.onVnodeBeforeUpdate)) {
		invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
	}
	if (dirs) {
		invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
	}
	parentComponent && toggleRecurse(parentComponent, true);
	if (
		// #6385 the old vnode may be a user-wrapped non-isomorphic block
		// Force full diff when block metadata is unstable.
		dynamicChildren &&
		(!n1.dynamicChildren || n1.dynamicChildren.length !== dynamicChildren.length)
	) {
		patchFlag = 0;
		optimized = false;
		dynamicChildren = null;
	}
	if (
		(oldProps.innerHTML && newProps.innerHTML == null) ||
		(oldProps.textContent && newProps.textContent == null)
	) {
		hostSetElementText(el, "");
	}
	if (dynamicChildren) {
		patchBlockChildren(
			n1.dynamicChildren,
			dynamicChildren,
			el,
			parentComponent,
			parentSuspense,
			resolveChildrenNamespace(n2, namespace),
			slotScopeIds,
		);
		if (false) {
			traverseStaticChildren(n1, n2);
		}
	} else if (!optimized) {
		patchChildren(
			n1,
			n2,
			el,
			null,
			parentComponent,
			parentSuspense,
			resolveChildrenNamespace(n2, namespace),
			slotScopeIds,
			false,
		);
	}
	if (patchFlag > 0) {
		if (patchFlag & 16) {
			patchProps(el, oldProps, newProps, parentComponent, namespace);
		} else {
			if (patchFlag & 2) {
				if (oldProps.class !== newProps.class) {
					hostPatchProp(el, "class", null, newProps.class, namespace);
				}
			}
			if (patchFlag & 4) {
				hostPatchProp(el, "style", oldProps.style, newProps.style, namespace);
			}
			if (patchFlag & 8) {
				const propsToUpdate = n2.dynamicProps;
				for (let i = 0; i < propsToUpdate.length; i++) {
					const key = propsToUpdate[i];
					const prev = oldProps[key];
					const next = newProps[key];
					if (next !== prev || key === "value") {
						hostPatchProp(el, key, prev, next, namespace, parentComponent);
					}
				}
			}
		}
		if (patchFlag & 1) {
			if (n1.children !== n2.children) {
				hostSetElementText(el, n2.children);
			}
		}
	} else if (!optimized && dynamicChildren == null) {
		patchProps(el, oldProps, newProps, parentComponent, namespace);
	}
	if ((vnodeHook = newProps.onVnodeUpdated) || dirs) {
		queuePostRenderEffect(() => {
			vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
			dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
		}, parentSuspense);
	}
};
/** @line 6063 */
(p, d, v, x, T, D, M) => {
	let k = (d.el = p.el);
	__VUE_PROD_DEVTOOLS__ && (k.__vnode = d);
	let { patchFlag: R, dynamicChildren: S, dirs: B } = d;
	R |= p.patchFlag & 16;
	let $ = p.props || Z,
		j = d.props || Z,
		z;
	if (
		(v && Zt(v, !1),
		(z = j.onVnodeBeforeUpdate) && $e(z, v, d, p),
		B && it(d, p, v, "beforeUpdate"),
		v && Zt(v, !0),
		S &&
			(!p.dynamicChildren || p.dynamicChildren.length !== S.length) &&
			((R = 0), (M = !1), (S = null)),
		(($.innerHTML && j.innerHTML == null) || ($.textContent && j.textContent == null)) && f(k, ""),
		S
			? P(p.dynamicChildren, S, k, v, x, Jr(d, T), D)
			: M || ce(p, d, k, null, v, x, Jr(d, T), D, !1),
		R > 0)
	) {
		if (R & 16) C(k, $, j, v, T);
		else if (
			(R & 2 && $.class !== j.class && o(k, "class", null, j.class, T),
			R & 4 && o(k, "style", $.style, j.style, T),
			R & 8)
		) {
			let re = d.dynamicProps;
			for (let ie = 0; ie < re.length; ie++) {
				let oe = re[ie],
					_e = $[oe],
					Ne = j[oe];
				(Ne !== _e || oe === "value") && o(k, oe, _e, Ne, T, v);
			}
		}
		R & 1 && p.children !== d.children && f(k, d.children);
	} else !M && S == null && C(k, $, j, v, T);
	((z = j.onVnodeUpdated) || B) &&
		ge(() => {
			(z && $e(z, v, d, p), B && it(d, p, v, "updated"));
		}, x);
};
/** @line 6063 */
(e, t, n, r, l, i, o) => {
	let s,
		a = (t.el = e.el);
	__VUE_PROD_DEVTOOLS__ && (a.__vnode = t);
	let { patchFlag: c, dynamicChildren: f, dirs: d } = t;
	c |= 16 & e.patchFlag;
	let p = e.props || y,
		_ = t.props || y;
	if (
		(n && ih(n, !1),
		(s = _.onVnodeBeforeUpdate) && i3(s, n, t, e),
		d && nB(t, e, n, "beforeUpdate"),
		n && ih(n, !0),
		f &&
			(!e.dynamicChildren || e.dynamicChildren.length !== f.length) &&
			((c = 0), (o = !1), (f = null)),
		((p.innerHTML && null == _.innerHTML) || (p.textContent && null == _.textContent)) && h(a, ""),
		f
			? D(e.dynamicChildren, f, a, n, r, ip(t, l), i)
			: o || K(e, t, a, null, n, r, ip(t, l), i, !1),
		c > 0)
	) {
		if (16 & c) L(a, p, _, n, l);
		else if (
			(2 & c && p.class !== _.class && u(a, "class", null, _.class, l),
			4 & c && u(a, "style", p.style, _.style, l),
			8 & c)
		) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let r = e[t],
					i = p[r],
					o = _[r];
				(o !== i || "value" === r) && u(a, r, i, o, l, n);
			}
		}
		1 & c && e.children !== t.children && h(a, t.children);
	} else o || null != f || L(a, p, _, n, l);
	((s = _.onVnodeUpdated) || d) &&
		ia(() => {
			(s && i3(s, n, t, e), d && nB(t, e, n, "updated"));
		}, r);
};
/** @line 6159 */
(
	oldChildren,
	newChildren,
	fallbackContainer,
	parentComponent,
	parentSuspense,
	namespace,
	slotScopeIds,
) => {
	for (let i = 0; i < newChildren.length; i++) {
		const oldVNode = oldChildren[i];
		const newVNode = newChildren[i];
		const oldEl = oldVNode.el || resolveAsyncComponentPlaceholder(oldVNode);
		const container =
			// oldVNode may be an errored async setup() component inside Suspense
			// which will not have a mounted element
			oldEl && // - In the case of a Fragment, we need to provide the actual parent
			// of the Fragment itself so it can move its children.
			(oldVNode.type === Fragment || // - In the case of different nodes, there is going to be a replacement
				// which also requires the correct parent container
				!isSameVNodeType(oldVNode, newVNode) || // - In the case of a component, it could contain anything.
				oldVNode.shapeFlag & (6 | 64 | 128))
				? hostParentNode(oldEl)
				: // In other cases, the parent container is not actually used so we
					// just pass the block element here to avoid a DOM parentNode call.
					fallbackContainer;
		patch(
			oldVNode,
			newVNode,
			container,
			null,
			parentComponent,
			parentSuspense,
			namespace,
			slotScopeIds,
			true,
		);
	}
};
/** @line 6159 */
(p, d, v, x, T, D, M) => {
	for (let k = 0; k < d.length; k++) {
		let R = p[k],
			S = d[k],
			B = R.el || bn(R),
			$ = B && (R.type === de || !qe(R, S) || R.shapeFlag & 198) ? a(B) : v;
		b(R, S, $, null, x, T, D, M, !0);
	}
};
/** @line 6159 */
(e, t, n, r, l, i, o) => {
	for (let s = 0; s < t.length; s++) {
		let a = e[s],
			u = t[s],
			c = a.el || im(a),
			f = c && (a.type === iR || !iW(a, u) || 198 & a.shapeFlag) ? _(c) : n;
		E(a, u, f, null, r, l, i, o, !0);
	}
};
/** @line 6191 */
(el, oldProps, newProps, parentComponent, namespace) => {
	if (oldProps !== newProps) {
		if (oldProps !== EMPTY_OBJ) {
			for (const key in oldProps) {
				if (!isReservedProp(key) && !(key in newProps)) {
					hostPatchProp(el, key, oldProps[key], null, namespace, parentComponent);
				}
			}
		}
		for (const key in newProps) {
			if (isReservedProp(key)) continue;
			const next = newProps[key];
			const prev = oldProps[key];
			if (next !== prev && key !== "value") {
				hostPatchProp(el, key, prev, next, namespace, parentComponent);
			}
		}
		if ("value" in newProps) {
			hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
		}
	}
};
/** @line 6191 */
(p, d, v, x, T) => {
	if (d !== v) {
		if (d !== Z) for (let D in d) !St(D) && !(D in v) && o(p, D, d[D], null, T, x);
		for (let D in v) {
			if (St(D)) continue;
			let M = v[D],
				k = d[D];
			M !== k && D !== "value" && o(p, D, k, M, T, x);
		}
		"value" in v && o(p, "value", d.value, v.value, T);
	}
};
/** @line 6191 */
(e, t, n, r, l) => {
	if (t !== n) {
		if (t !== y) for (let i in t) H(i) || i in n || u(e, i, t[i], null, l, r);
		for (let i in n) {
			if (H(i)) continue;
			let o = n[i],
				s = t[i];
			o !== s && "value" !== i && u(e, i, s, o, l, r);
		}
		"value" in n && u(e, "value", t.value, n.value, l);
	}
};
/** @line 6220 */
(
	n1,
	n2,
	container,
	anchor,
	parentComponent,
	parentSuspense,
	namespace,
	slotScopeIds,
	optimized,
) => {
	const fragmentStartAnchor = (n2.el = n1 ? n1.el : hostCreateText(""));
	const fragmentEndAnchor = (n2.anchor = n1 ? n1.anchor : hostCreateText(""));
	let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
	if (false) {
		patchFlag = 0;
		optimized = false;
		dynamicChildren = null;
	}
	if (fragmentSlotScopeIds) {
		slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
	}
	if (n1 == null) {
		hostInsert(fragmentStartAnchor, container, anchor);
		hostInsert(fragmentEndAnchor, container, anchor);
		mountChildren(
			// #10007
			// such fragment like `<></>` will be compiled into
			// a fragment which doesn't have a children.
			// In this case fallback to an empty array
			n2.children || [],
			container,
			fragmentEndAnchor,
			parentComponent,
			parentSuspense,
			namespace,
			slotScopeIds,
			optimized,
		);
	} else {
		if (
			patchFlag > 0 &&
			patchFlag & 64 &&
			dynamicChildren && // #2715 the previous fragment could've been a BAILed one as a result
			// of renderSlot() with no valid children
			n1.dynamicChildren &&
			n1.dynamicChildren.length === dynamicChildren.length
		) {
			patchBlockChildren(
				n1.dynamicChildren,
				dynamicChildren,
				container,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
			);
			if (false) {
				traverseStaticChildren(n1, n2);
			} else if (
				// #2080 if the stable fragment has a key, it's a <template v-for> that may
				//  get moved around. Make sure all root level vnodes inherit el.
				// #2134 or if it's a component root, it may also get moved around
				// as the component is being moved.
				n2.key != null ||
				(parentComponent && n2 === parentComponent.subTree)
			) {
				traverseStaticChildren(
					n1,
					n2,
					true,
					/* shallow */
				);
			}
		} else {
			patchChildren(
				n1,
				n2,
				container,
				fragmentEndAnchor,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
				optimized,
			);
		}
	}
};
/** @line 6220 */
(p, d, v, x, T, D, M, k, R) => {
	let S = (d.el = p ? p.el : c("")),
		B = (d.anchor = p ? p.anchor : c("")),
		{ patchFlag: $, dynamicChildren: j, slotScopeIds: z } = d;
	(z && (k = k ? k.concat(z) : z),
		p == null
			? (s(S, v, x), s(B, v, x), V(d.children || [], v, B, T, D, M, k, R))
			: $ > 0 && $ & 64 && j && p.dynamicChildren && p.dynamicChildren.length === j.length
				? (P(p.dynamicChildren, j, v, T, D, M, k),
					(d.key != null || (T && d === T.subTree)) && Do(p, d, !0))
				: ce(p, d, v, B, T, D, M, k, R));
};
/** @line 6220 */
(e, t, n, r, l, i, s, a, u) => {
	let c = (t.el = e ? e.el : f("")),
		d = (t.anchor = e ? e.anchor : f("")),
		{ patchFlag: p, dynamicChildren: h, slotScopeIds: _ } = t;
	(_ && (a = a ? a.concat(_) : _), null == e)
		? (o(c, n, r), o(d, n, r), N(t.children || [], n, d, l, i, s, a, u))
		: p > 0 && 64 & p && h && e.dynamicChildren && e.dynamicChildren.length === h.length
			? (D(e.dynamicChildren, h, n, l, i, s, a),
				(null != t.key || (l && t === l.subTree)) && iv(e, t, !0))
			: K(e, t, n, d, l, i, s, a, u);
};
/** @line 6294 */
(
	n1,
	n2,
	container,
	anchor,
	parentComponent,
	parentSuspense,
	namespace,
	slotScopeIds,
	optimized,
) => {
	n2.slotScopeIds = slotScopeIds;
	if (n1 == null) {
		if (n2.shapeFlag & 512) {
			parentComponent.ctx.activate(n2, container, anchor, namespace, optimized);
		} else {
			mountComponent(n2, container, anchor, parentComponent, parentSuspense, namespace, optimized);
		}
	} else {
		updateComponent(n1, n2, optimized);
	}
};
/** @line 6294 */
(p, d, v, x, T, D, M, k, R) => {
	((d.slotScopeIds = k),
		p == null
			? d.shapeFlag & 512
				? T.ctx.activate(d, v, x, M, R)
				: J(d, v, x, T, D, M, R)
			: F(p, d, R));
};
/** @line 6294 */
(e, t, n, r, l, i, o, s, a) => {
	((t.slotScopeIds = s),
		null == e
			? 512 & t.shapeFlag
				? l.ctx.activate(t, n, r, o, a)
				: $(t, n, r, l, i, o, a)
			: j(e, t, a));
};
/** @line 6320 */
(initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
	const instance = (initialVNode.component = createComponentInstance(
		initialVNode,
		parentComponent,
		parentSuspense,
	));
	if (false) {
		registerHMR(instance);
	}
	if (false) {
		pushWarningContext(initialVNode);
		startMeasure(instance, `mount`);
	}
	if (isKeepAlive(initialVNode)) {
		instance.ctx.renderer = internals;
	}
	{
		if (false) {
			startMeasure(instance, `init`);
		}
		setupComponent(instance, false, optimized);
		if (false) {
			endMeasure(instance, `init`);
		}
	}
	if (false) initialVNode.el = null;
	if (instance.asyncDep) {
		parentSuspense && parentSuspense.registerDep(instance, setupRenderEffect, optimized, namespace);
		if (!initialVNode.el) {
			const placeholder = (instance.subTree = createVNode(Comment));
			processCommentNode(null, placeholder, container, anchor);
			initialVNode.placeholder = placeholder.el;
		}
	} else {
		setupRenderEffect(
			instance,
			initialVNode,
			container,
			anchor,
			parentSuspense,
			namespace,
			optimized,
		);
	}
	if (false) {
		popWarningContext();
		endMeasure(instance, `mount`);
	}
};
/** @line 6320 */
(p, d, v, x, T, D, M) => {
	let k = (p.component = il(p, x, T));
	if ((cs(p) && (k.ctx.renderer = un), ll(k, !1, M), k.asyncDep)) {
		if ((T && T.registerDep(k, X, M, D), !p.el)) {
			let R = (k.subTree = fe(he));
			(U(null, R, d, v), (p.placeholder = R.el));
		}
	} else X(k, p, d, v, T, D, M);
};
/** @line 6374 */
(n1, n2, optimized) => {
	const instance = (n2.component = n1.component);
	if (shouldUpdateComponent(n1, n2, optimized)) {
		if (instance.asyncDep && !instance.asyncResolved) {
			if (false) {
				pushWarningContext(n2);
			}
			n2.el = n1.el;
			n2.placeholder = n1.placeholder;
			updateComponentPreRender(instance, n2, optimized);
			if (false) {
				popWarningContext();
			}
			return;
		} else {
			instance.next = n2;
			instance.update();
		}
	} else {
		n2.el = n1.el;
		n2.placeholder = n1.placeholder;
		instance.vnode = n2;
	}
};
/** @line 6374 */
(p, d, v) => {
	let x = (d.component = p.component);
	if (Cf(p, d, v))
		if (x.asyncDep && !x.asyncResolved) {
			((d.el = p.el), (d.placeholder = p.placeholder), G(x, d, v));
			return;
		} else ((x.next = d), x.update());
	else ((d.el = p.el), (d.placeholder = p.placeholder), (x.vnode = d));
};
/** @line 6374 */
(e, t, n) => {
	let r = (t.component = e.component);
	if (
		(function (e, t, n) {
			let { props: r, children: l, component: i } = e,
				{ props: o, children: s, patchFlag: a } = t,
				u = i.emitsOptions;
			if (t.dirs || t.transition) return !0;
			if (!n || !(a >= 0))
				return ((!!l || !!s) && (!s || !s.$stable)) || (r !== o && (r ? !o || l2(r, o, u) : !!o));
			if (1024 & a) return !0;
			if (16 & a) return r ? l2(r, o, u) : !!o;
			if (8 & a) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					if (l6(o, r, n) && !lJ(u, n)) return !0;
				}
			}
			return !1;
		})(e, t, n)
	)
		if (r.asyncDep && !r.asyncResolved) {
			((t.el = e.el), (t.placeholder = e.placeholder), W(r, t, n));
			return;
		} else ((r.next = t), r.update());
	else ((t.el = e.el), (t.placeholder = e.placeholder), (r.vnode = t));
};
/** @line 6398 */
(instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
	const componentUpdateFn = () => {
		if (!instance.isMounted) {
			let vnodeHook;
			const { el, props } = initialVNode;
			const { bm, m, parent, root, type } = instance;
			const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
			toggleRecurse(instance, false);
			if (bm) {
				invokeArrayFns(bm);
			}
			if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) {
				invokeVNodeHook(vnodeHook, parent, initialVNode);
			}
			toggleRecurse(instance, true);
			if (el && hydrateNode) {
				const hydrateSubTree = () => {
					if (false) {
						startMeasure(instance, `render`);
					}
					instance.subTree = renderComponentRoot(instance);
					if (false) {
						endMeasure(instance, `render`);
					}
					if (false) {
						startMeasure(instance, `hydrate`);
					}
					hydrateNode(el, instance.subTree, instance, parentSuspense, null);
					if (false) {
						endMeasure(instance, `hydrate`);
					}
				};
				if (isAsyncWrapperVNode && type.__asyncHydrate) {
					type.__asyncHydrate(el, instance, hydrateSubTree);
				} else {
					hydrateSubTree();
				}
			} else {
				if (root.ce && root.ce._hasShadowRoot()) {
					root.ce._injectChildStyle(type, instance.parent ? instance.parent.type : void 0);
				}
				if (false) {
					startMeasure(instance, `render`);
				}
				const subTree = (instance.subTree = renderComponentRoot(instance));
				if (false) {
					endMeasure(instance, `render`);
				}
				if (false) {
					startMeasure(instance, `patch`);
				}
				patch(null, subTree, container, anchor, instance, parentSuspense, namespace);
				if (false) {
					endMeasure(instance, `patch`);
				}
				initialVNode.el = subTree.el;
			}
			if (m) {
				queuePostRenderEffect(m, parentSuspense);
			}
			if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
				const scopedInitialVNode = initialVNode;
				queuePostRenderEffect(
					() => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode),
					parentSuspense,
				);
			}
			if (
				initialVNode.shapeFlag & 256 ||
				(parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256)
			) {
				instance.a && queuePostRenderEffect(instance.a, parentSuspense);
			}
			instance.isMounted = true;
			if (__VUE_PROD_DEVTOOLS__) {
				devtoolsComponentAdded(instance);
			}
			initialVNode = container = anchor = null;
		} else {
			let { next, bu, u, parent, vnode } = instance;
			{
				const unresolvedAsyncRoot = locateUnresolvedAsyncRoot(instance);
				if (unresolvedAsyncRoot) {
					if (next) {
						next.el = vnode.el;
						updateComponentPreRender(instance, next, optimized);
					}
					unresolvedAsyncRoot.asyncDep.then(() => {
						const retry = () => {
							if (instance.job.flags & 8) return;
							if (parentSuspense && parentSuspense.pendingBranch) {
								queuePostRenderEffect(retry, parentSuspense);
							} else {
								update();
							}
						};
						retry.flags = 16 | 32;
						queuePostRenderEffect(retry, parentSuspense);
					});
					return;
				}
			}
			let originNext = next;
			let vnodeHook;
			if (false) {
				pushWarningContext(next || instance.vnode);
			}
			toggleRecurse(instance, false);
			if (next) {
				next.el = vnode.el;
				updateComponentPreRender(instance, next, optimized);
			} else {
				next = vnode;
			}
			if (bu) {
				invokeArrayFns(bu);
			}
			if ((vnodeHook = next.props && next.props.onVnodeBeforeUpdate)) {
				invokeVNodeHook(vnodeHook, parent, next, vnode);
			}
			toggleRecurse(instance, true);
			if (false) {
				startMeasure(instance, `render`);
			}
			const nextTree = renderComponentRoot(instance);
			if (false) {
				endMeasure(instance, `render`);
			}
			const prevTree = instance.subTree;
			instance.subTree = nextTree;
			if (false) {
				startMeasure(instance, `patch`);
			}
			patch(
				prevTree,
				nextTree,
				// parent may have changed if it's in a teleport. a root that is a
				// pending async component only has its placeholder comment
				hostParentNode(prevTree.el || resolveAsyncComponentPlaceholder(prevTree)),
				// anchor may have changed if it's in a fragment
				getNextHostNode(prevTree),
				instance,
				parentSuspense,
				namespace,
			);
			if (false) {
				endMeasure(instance, `patch`);
			}
			next.el = nextTree.el;
			if (originNext === null) {
				updateHOCHostEl(instance, nextTree.el);
			}
			if (u) {
				queuePostRenderEffect(u, parentSuspense);
			}
			if ((vnodeHook = next.props && next.props.onVnodeUpdated)) {
				queuePostRenderEffect(
					() => invokeVNodeHook(vnodeHook, parent, next, vnode),
					parentSuspense,
				);
			}
			if (__VUE_PROD_DEVTOOLS__) {
				devtoolsComponentUpdated(instance);
			}
			if (false) {
				popWarningContext();
			}
		}
	};
	instance.scope.on();
	const effect2 = (instance.effect = new ReactiveEffect(componentUpdateFn));
	instance.scope.off();
	const update = (instance.update = effect2.run.bind(effect2));
	const job = (instance.job = effect2.runIfDirty.bind(effect2));
	job.i = instance;
	job.id = instance.uid;
	effect2.scheduler = () => queueJob(job);
	toggleRecurse(instance, true);
	if (false) {
		effect2.onTrack = instance.rtc ? (e) => invokeArrayFns(instance.rtc, e) : void 0;
		effect2.onTrigger = instance.rtg ? (e) => invokeArrayFns(instance.rtg, e) : void 0;
	}
	update();
};
/** @line 6398 */
(p, d, v, x, T, D, M) => {
	let k = () => {
		if (p.isMounted) {
			let { next: $, bu: j, u: z, parent: re, vnode: ie } = p;
			{
				let He = Jc(p);
				if (He) {
					($ && (($.el = ie.el), G(p, $, M)),
						He.asyncDep.then(() => {
							let ft = () => {
								p.job.flags & 8 || (T && T.pendingBranch ? ge(ft, T) : S());
							};
							((ft.flags = 48), ge(ft, T));
						}));
					return;
				}
			}
			let oe = $,
				_e;
			(Zt(p, !1),
				$ ? (($.el = ie.el), G(p, $, M)) : ($ = ie),
				j && Ct(j),
				(_e = $.props && $.props.onVnodeBeforeUpdate) && $e(_e, re, $, ie),
				Zt(p, !0));
			let Ne = $s(p),
				Ye = p.subTree;
			((p.subTree = Ne),
				b(Ye, Ne, a(Ye.el || bn(Ye)), hs(Ye), p, T, D),
				($.el = Ne.el),
				oe === null && ur(p, Ne.el),
				z && ge(z, T),
				(_e = $.props && $.props.onVnodeUpdated) && ge(() => $e(_e, re, $, ie), T),
				__VUE_PROD_DEVTOOLS__ && dc(p));
		} else {
			let $,
				{ el: j, props: z } = d,
				{ bm: re, m: ie, parent: oe, root: _e, type: Ne } = p,
				Ye = Et(d);
			if (
				(Zt(p, !1),
				re && Ct(re),
				!Ye && ($ = z && z.onVnodeBeforeMount) && $e($, oe, d),
				Zt(p, !0),
				j && Or)
			) {
				let He = () => {
					((p.subTree = $s(p)), Or(j, p.subTree, p, T, null));
				};
				Ye && Ne.__asyncHydrate ? Ne.__asyncHydrate(j, p, He) : He();
			} else {
				_e.ce &&
					_e.ce._hasShadowRoot() &&
					_e.ce._injectChildStyle(Ne, p.parent ? p.parent.type : void 0);
				let He = (p.subTree = $s(p));
				(b(null, He, v, x, p, T, D), (d.el = He.el));
			}
			if ((ie && ge(ie, T), !Ye && ($ = z && z.onVnodeMounted))) {
				let He = d;
				ge(() => $e($, oe, He), T);
			}
			((d.shapeFlag & 256 || (oe && Et(oe.vnode) && oe.vnode.shapeFlag & 256)) && p.a && ge(p.a, T),
				(p.isMounted = !0),
				__VUE_PROD_DEVTOOLS__ && Zr(p),
				(d = v = x = null));
		}
	};
	p.scope.on();
	let R = (p.effect = new _t(k));
	p.scope.off();
	let S = (p.update = R.run.bind(R)),
		B = (p.job = R.runIfDirty.bind(R));
	((B.i = p), (B.id = p.uid), (R.scheduler = () => Qs(B)), Zt(p, !0), S());
};
/** @line 6398 */
(e, t, n, r, i, o, s) => {
	e.scope.on();
	let a = (e.effect = new eD(() => {
		if (e.isMounted) {
			let t,
				{ next: n, bu: r, u: l, parent: a, vnode: c } = e;
			{
				let t = (function e(t) {
					let n = t.subTree.component;
					if (n)
						if (n.asyncDep && !n.asyncResolved) return n;
						else return e(n);
				})(e);
				if (t) {
					(n && ((n.el = c.el), W(e, n, s)),
						t.asyncDep.then(() => {
							let t = () => {
								8 & e.job.flags || (i && i.pendingBranch ? ia(t, i) : u());
							};
							((t.flags = 48), ia(t, i));
						}));
					return;
				}
			}
			let f = n;
			(ih(e, !1),
				n ? ((n.el = c.el), W(e, n, s)) : (n = c),
				r && J(r),
				(t = n.props && n.props.onVnodeBeforeUpdate) && i3(t, a, n, c),
				ih(e, !0));
			let d = lZ(e),
				p = e.subTree;
			((e.subTree = d),
				E(p, d, _(p.el || im(p)), ei(p), e, i, o),
				(n.el = d.el),
				null === f && l8(e, d.el),
				l && ia(l, i),
				(t = n.props && n.props.onVnodeUpdated) && ia(() => i3(t, a, n, c), i),
				__VUE_PROD_DEVTOOLS__ && nN(e));
		} else {
			let s,
				{ el: a, props: u } = t,
				{ bm: c, m: f, parent: d, root: p, type: h } = e,
				_ = rB(t);
			if (
				(ih(e, !1),
				c && J(c),
				!_ && (s = u && u.onVnodeBeforeMount) && i3(s, d, t),
				ih(e, !0),
				a && l)
			) {
				let t = () => {
					((e.subTree = lZ(e)), l(a, e.subTree, e, i, null));
				};
				_ && h.__asyncHydrate ? h.__asyncHydrate(a, e, t) : t();
			} else {
				p.ce &&
					p.ce._hasShadowRoot() &&
					p.ce._injectChildStyle(h, e.parent ? e.parent.type : void 0);
				let l = (e.subTree = lZ(e));
				(E(null, l, n, r, e, i, o), (t.el = l.el));
			}
			if ((f && ia(f, i), !_ && (s = u && u.onVnodeMounted))) {
				let e = t;
				ia(() => i3(s, d, e), i);
			}
			((256 & t.shapeFlag || (d && rB(d.vnode) && 256 & d.vnode.shapeFlag)) && e.a && ia(e.a, i),
				(e.isMounted = !0),
				__VUE_PROD_DEVTOOLS__ && nP(e),
				(t = n = r = null));
		}
	}));
	e.scope.off();
	let u = (e.update = a.run.bind(a)),
		c = (e.job = a.runIfDirty.bind(a));
	((c.i = e), (c.id = e.uid), (a.scheduler = () => ny(c)), ih(e, !0), u());
};
/** @line 6399 */
() => {
	if (!instance.isMounted) {
		let vnodeHook;
		const { el, props } = initialVNode;
		const { bm, m, parent, root, type } = instance;
		const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
		toggleRecurse(instance, false);
		if (bm) {
			invokeArrayFns(bm);
		}
		if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) {
			invokeVNodeHook(vnodeHook, parent, initialVNode);
		}
		toggleRecurse(instance, true);
		if (el && hydrateNode) {
			const hydrateSubTree = () => {
				if (false) {
					startMeasure(instance, `render`);
				}
				instance.subTree = renderComponentRoot(instance);
				if (false) {
					endMeasure(instance, `render`);
				}
				if (false) {
					startMeasure(instance, `hydrate`);
				}
				hydrateNode(el, instance.subTree, instance, parentSuspense, null);
				if (false) {
					endMeasure(instance, `hydrate`);
				}
			};
			if (isAsyncWrapperVNode && type.__asyncHydrate) {
				type.__asyncHydrate(el, instance, hydrateSubTree);
			} else {
				hydrateSubTree();
			}
		} else {
			if (root.ce && root.ce._hasShadowRoot()) {
				root.ce._injectChildStyle(type, instance.parent ? instance.parent.type : void 0);
			}
			if (false) {
				startMeasure(instance, `render`);
			}
			const subTree = (instance.subTree = renderComponentRoot(instance));
			if (false) {
				endMeasure(instance, `render`);
			}
			if (false) {
				startMeasure(instance, `patch`);
			}
			patch(null, subTree, container, anchor, instance, parentSuspense, namespace);
			if (false) {
				endMeasure(instance, `patch`);
			}
			initialVNode.el = subTree.el;
		}
		if (m) {
			queuePostRenderEffect(m, parentSuspense);
		}
		if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
			const scopedInitialVNode = initialVNode;
			queuePostRenderEffect(
				() => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode),
				parentSuspense,
			);
		}
		if (
			initialVNode.shapeFlag & 256 ||
			(parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256)
		) {
			instance.a && queuePostRenderEffect(instance.a, parentSuspense);
		}
		instance.isMounted = true;
		if (__VUE_PROD_DEVTOOLS__) {
			devtoolsComponentAdded(instance);
		}
		initialVNode = container = anchor = null;
	} else {
		let { next, bu, u, parent, vnode } = instance;
		{
			const unresolvedAsyncRoot = locateUnresolvedAsyncRoot(instance);
			if (unresolvedAsyncRoot) {
				if (next) {
					next.el = vnode.el;
					updateComponentPreRender(instance, next, optimized);
				}
				unresolvedAsyncRoot.asyncDep.then(() => {
					const retry = () => {
						if (instance.job.flags & 8) return;
						if (parentSuspense && parentSuspense.pendingBranch) {
							queuePostRenderEffect(retry, parentSuspense);
						} else {
							update();
						}
					};
					retry.flags = 16 | 32;
					queuePostRenderEffect(retry, parentSuspense);
				});
				return;
			}
		}
		let originNext = next;
		let vnodeHook;
		if (false) {
			pushWarningContext(next || instance.vnode);
		}
		toggleRecurse(instance, false);
		if (next) {
			next.el = vnode.el;
			updateComponentPreRender(instance, next, optimized);
		} else {
			next = vnode;
		}
		if (bu) {
			invokeArrayFns(bu);
		}
		if ((vnodeHook = next.props && next.props.onVnodeBeforeUpdate)) {
			invokeVNodeHook(vnodeHook, parent, next, vnode);
		}
		toggleRecurse(instance, true);
		if (false) {
			startMeasure(instance, `render`);
		}
		const nextTree = renderComponentRoot(instance);
		if (false) {
			endMeasure(instance, `render`);
		}
		const prevTree = instance.subTree;
		instance.subTree = nextTree;
		if (false) {
			startMeasure(instance, `patch`);
		}
		patch(
			prevTree,
			nextTree,
			// parent may have changed if it's in a teleport. a root that is a
			// pending async component only has its placeholder comment
			hostParentNode(prevTree.el || resolveAsyncComponentPlaceholder(prevTree)),
			// anchor may have changed if it's in a fragment
			getNextHostNode(prevTree),
			instance,
			parentSuspense,
			namespace,
		);
		if (false) {
			endMeasure(instance, `patch`);
		}
		next.el = nextTree.el;
		if (originNext === null) {
			updateHOCHostEl(instance, nextTree.el);
		}
		if (u) {
			queuePostRenderEffect(u, parentSuspense);
		}
		if ((vnodeHook = next.props && next.props.onVnodeUpdated)) {
			queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, next, vnode), parentSuspense);
		}
		if (__VUE_PROD_DEVTOOLS__) {
			devtoolsComponentUpdated(instance);
		}
		if (false) {
			popWarningContext();
		}
	}
};
/** @line 6399 */
() => {
	if (p.isMounted) {
		let { next: $, bu: j, u: z, parent: re, vnode: ie } = p;
		{
			let He = Jc(p);
			if (He) {
				($ && (($.el = ie.el), G(p, $, M)),
					He.asyncDep.then(() => {
						let ft = () => {
							p.job.flags & 8 || (T && T.pendingBranch ? ge(ft, T) : S());
						};
						((ft.flags = 48), ge(ft, T));
					}));
				return;
			}
		}
		let oe = $,
			_e;
		(Zt(p, !1),
			$ ? (($.el = ie.el), G(p, $, M)) : ($ = ie),
			j && Ct(j),
			(_e = $.props && $.props.onVnodeBeforeUpdate) && $e(_e, re, $, ie),
			Zt(p, !0));
		let Ne = $s(p),
			Ye = p.subTree;
		((p.subTree = Ne),
			b(Ye, Ne, a(Ye.el || bn(Ye)), hs(Ye), p, T, D),
			($.el = Ne.el),
			oe === null && ur(p, Ne.el),
			z && ge(z, T),
			(_e = $.props && $.props.onVnodeUpdated) && ge(() => $e(_e, re, $, ie), T),
			__VUE_PROD_DEVTOOLS__ && dc(p));
	} else {
		let $,
			{ el: j, props: z } = d,
			{ bm: re, m: ie, parent: oe, root: _e, type: Ne } = p,
			Ye = Et(d);
		if (
			(Zt(p, !1),
			re && Ct(re),
			!Ye && ($ = z && z.onVnodeBeforeMount) && $e($, oe, d),
			Zt(p, !0),
			j && Or)
		) {
			let He = () => {
				((p.subTree = $s(p)), Or(j, p.subTree, p, T, null));
			};
			Ye && Ne.__asyncHydrate ? Ne.__asyncHydrate(j, p, He) : He();
		} else {
			_e.ce &&
				_e.ce._hasShadowRoot() &&
				_e.ce._injectChildStyle(Ne, p.parent ? p.parent.type : void 0);
			let He = (p.subTree = $s(p));
			(b(null, He, v, x, p, T, D), (d.el = He.el));
		}
		if ((ie && ge(ie, T), !Ye && ($ = z && z.onVnodeMounted))) {
			let He = d;
			ge(() => $e($, oe, He), T);
		}
		((d.shapeFlag & 256 || (oe && Et(oe.vnode) && oe.vnode.shapeFlag & 256)) && p.a && ge(p.a, T),
			(p.isMounted = !0),
			__VUE_PROD_DEVTOOLS__ && Zr(p),
			(d = v = x = null));
	}
};
/** @line 6399 */
() => {
	if (e.isMounted) {
		let t,
			{ next: n, bu: r, u: l, parent: a, vnode: c } = e;
		{
			let t = (function e(t) {
				let n = t.subTree.component;
				if (n)
					if (n.asyncDep && !n.asyncResolved) return n;
					else return e(n);
			})(e);
			if (t) {
				(n && ((n.el = c.el), W(e, n, s)),
					t.asyncDep.then(() => {
						let t = () => {
							8 & e.job.flags || (i && i.pendingBranch ? ia(t, i) : u());
						};
						((t.flags = 48), ia(t, i));
					}));
				return;
			}
		}
		let f = n;
		(ih(e, !1),
			n ? ((n.el = c.el), W(e, n, s)) : (n = c),
			r && J(r),
			(t = n.props && n.props.onVnodeBeforeUpdate) && i3(t, a, n, c),
			ih(e, !0));
		let d = lZ(e),
			p = e.subTree;
		((e.subTree = d),
			E(p, d, _(p.el || im(p)), ei(p), e, i, o),
			(n.el = d.el),
			null === f && l8(e, d.el),
			l && ia(l, i),
			(t = n.props && n.props.onVnodeUpdated) && ia(() => i3(t, a, n, c), i),
			__VUE_PROD_DEVTOOLS__ && nN(e));
	} else {
		let s,
			{ el: a, props: u } = t,
			{ bm: c, m: f, parent: d, root: p, type: h } = e,
			_ = rB(t);
		if (
			(ih(e, !1),
			c && J(c),
			!_ && (s = u && u.onVnodeBeforeMount) && i3(s, d, t),
			ih(e, !0),
			a && l)
		) {
			let t = () => {
				((e.subTree = lZ(e)), l(a, e.subTree, e, i, null));
			};
			_ && h.__asyncHydrate ? h.__asyncHydrate(a, e, t) : t();
		} else {
			p.ce && p.ce._hasShadowRoot() && p.ce._injectChildStyle(h, e.parent ? e.parent.type : void 0);
			let l = (e.subTree = lZ(e));
			(E(null, l, n, r, e, i, o), (t.el = l.el));
		}
		if ((f && ia(f, i), !_ && (s = u && u.onVnodeMounted))) {
			let e = t;
			ia(() => i3(s, d, e), i);
		}
		((256 & t.shapeFlag || (d && rB(d.vnode) && 256 & d.vnode.shapeFlag)) && e.a && ia(e.a, i),
			(e.isMounted = !0),
			__VUE_PROD_DEVTOOLS__ && nP(e),
			(t = n = r = null));
	}
};
/** @line 6414 */
() => {
	if (false) {
		startMeasure(instance, `render`);
	}
	instance.subTree = renderComponentRoot(instance);
	if (false) {
		endMeasure(instance, `render`);
	}
	if (false) {
		startMeasure(instance, `hydrate`);
	}
	hydrateNode(el, instance.subTree, instance, parentSuspense, null);
	if (false) {
		endMeasure(instance, `hydrate`);
	}
};
/** @line 6503 */
() => {
	const retry = () => {
		if (instance.job.flags & 8) return;
		if (parentSuspense && parentSuspense.pendingBranch) {
			queuePostRenderEffect(retry, parentSuspense);
		} else {
			update();
		}
	};
	retry.flags = 16 | 32;
	queuePostRenderEffect(retry, parentSuspense);
};
/** @line 6503 */
() => {
	let ft = () => {
		p.job.flags & 8 || (T && T.pendingBranch ? ge(ft, T) : S());
	};
	((ft.flags = 48), ge(ft, T));
};
/** @line 6503 */
() => {
	let t = () => {
		8 & e.job.flags || (i && i.pendingBranch ? ia(t, i) : u());
	};
	((t.flags = 48), ia(t, i));
};
/** @line 6602 */
(instance, nextVNode, optimized) => {
	nextVNode.component = instance;
	const prevProps = instance.vnode.props;
	instance.vnode = nextVNode;
	instance.next = null;
	updateProps(instance, nextVNode.props, prevProps, optimized);
	updateSlots(instance, nextVNode.children, optimized);
	pauseTracking();
	flushPreFlushCbs(instance);
	resetTracking();
};
/** @line 6602 */
(p, d, v) => {
	d.component = p;
	let x = p.vnode.props;
	((p.vnode = d), (p.next = null), xf(p, d.props, x, v), kf(p, d.children, v), je(), ac(p), Be());
};
/** @line 6602 */
(e, t, n) => {
	t.component = e;
	let r = e.vnode.props;
	((e.vnode = t),
		(e.next = null),
		(function (e, t, n, r) {
			let {
					props: l,
					attrs: i,
					vnode: { patchFlag: o },
				} = e,
				s = tU(l),
				[a] = e.propsOptions,
				u = !1;
			if ((r || o > 0) && !(16 & o) && 1) {
				if (8 & o) {
					let n = e.vnode.dynamicProps;
					for (let r = 0; r < n.length; r++) {
						let o = n[r];
						if (lJ(e.emitsOptions, o)) continue;
						let c = t[o];
						if (a)
							if (w(i, o)) c !== i[o] && ((i[o] = c), (u = !0));
							else {
								let t = z(o);
								l[t] = l9(a, s, t, c, e, !1);
							}
						else c !== i[o] && ((i[o] = c), (u = !0));
					}
				}
			} else {
				let r;
				for (let o in (l5(e, t, l, i) && (u = !0), s))
					(t && (w(t, o) || ((r = Y(o)) !== o && w(t, r)))) ||
						(a
							? n && (void 0 !== n[o] || void 0 !== n[r]) && (l[o] = l9(a, s, o, void 0, e, !0))
							: delete l[o]);
				if (i !== s) for (let e in i) (t && w(t, e)) || (delete i[e], (u = !0));
			}
			u && e3(e.attrs, "set", "");
		})(e, t.props, r, n),
		((e, t, n) => {
			let { vnode: r, slots: l } = e,
				i = !0,
				o = y;
			if (32 & r.shapeFlag) {
				let e = t._;
				(e ? (n && 1 === e ? (i = !1) : is(l, t, n)) : ((i = !t.$stable), ii(t, l)), (o = t));
			} else t && (io(e, t), (o = { default: 1 }));
			if (i) for (let e in l) it(e) || null != o[e] || delete l[e];
		})(e, t.children, n),
		eq(),
		nE(e),
		eG());
};
/** @line 6613 */
(
	n1,
	n2,
	container,
	anchor,
	parentComponent,
	parentSuspense,
	namespace,
	slotScopeIds,
	optimized = false,
) => {
	const c1 = n1 && n1.children;
	const prevShapeFlag = n1 ? n1.shapeFlag : 0;
	const c2 = n2.children;
	const { patchFlag, shapeFlag } = n2;
	if (patchFlag > 0) {
		if (patchFlag & 128) {
			patchKeyedChildren(
				c1,
				c2,
				container,
				anchor,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
				optimized,
			);
			return;
		} else if (patchFlag & 256) {
			patchUnkeyedChildren(
				c1,
				c2,
				container,
				anchor,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
				optimized,
			);
			return;
		}
	}
	if (shapeFlag & 8) {
		if (prevShapeFlag & 16) {
			unmountChildren(c1, parentComponent, parentSuspense);
		}
		if (c2 !== c1) {
			hostSetElementText(container, c2);
		}
	} else {
		if (prevShapeFlag & 16) {
			if (shapeFlag & 16) {
				patchKeyedChildren(
					c1,
					c2,
					container,
					anchor,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
			} else {
				unmountChildren(c1, parentComponent, parentSuspense, true);
			}
		} else {
			if (prevShapeFlag & 8) {
				hostSetElementText(container, "");
			}
			if (shapeFlag & 16) {
				mountChildren(
					c2,
					container,
					anchor,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
			}
		}
	}
};
/** @line 6613 */
(p, d, v, x, T, D, M, k, R = !1) => {
	let S = p && p.children,
		B = p ? p.shapeFlag : 0,
		$ = d.children,
		{ patchFlag: j, shapeFlag: z } = d;
	if (j > 0) {
		if (j & 128) {
			ve(S, $, v, x, T, D, M, k, R);
			return;
		} else if (j & 256) {
			se(S, $, v, x, T, D, M, k, R);
			return;
		}
	}
	z & 8
		? (B & 16 && xn(S, T, D), $ !== S && f(v, $))
		: B & 16
			? z & 16
				? ve(S, $, v, x, T, D, M, k, R)
				: xn(S, T, D, !0)
			: (B & 8 && f(v, ""), z & 16 && V($, v, x, T, D, M, k, R));
};
/** @line 6613 */
(e, t, n, r, l, i, o, s, a = !1) => {
	let u = e && e.children,
		c = e ? e.shapeFlag : 0,
		f = t.children,
		{ patchFlag: d, shapeFlag: p } = t;
	if (d > 0) {
		if (128 & d) return void G(u, f, n, r, l, i, o, s, a);
		else if (256 & d) return void q(u, f, n, r, l, i, o, s, a);
	}
	8 & p
		? (16 & c && el(u, l, i), f !== u && h(n, f))
		: 16 & c
			? 16 & p
				? G(u, f, n, r, l, i, o, s, a)
				: el(u, l, i, !0)
			: (8 & c && h(n, ""), 16 & p && N(f, n, r, l, i, o, s, a));
};
/** @line 6690 */
(
	c1,
	c2,
	container,
	anchor,
	parentComponent,
	parentSuspense,
	namespace,
	slotScopeIds,
	optimized,
) => {
	c1 = c1 || EMPTY_ARR;
	c2 = c2 || EMPTY_ARR;
	const oldLength = c1.length;
	const newLength = c2.length;
	const commonLength = Math.min(oldLength, newLength);
	let i;
	for (i = 0; i < commonLength; i++) {
		const nextChild = (c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]));
		patch(
			c1[i],
			nextChild,
			container,
			null,
			parentComponent,
			parentSuspense,
			namespace,
			slotScopeIds,
			optimized,
		);
	}
	if (oldLength > newLength) {
		unmountChildren(c1, parentComponent, parentSuspense, true, false, commonLength);
	} else {
		mountChildren(
			c2,
			container,
			anchor,
			parentComponent,
			parentSuspense,
			namespace,
			slotScopeIds,
			optimized,
			commonLength,
		);
	}
};
/** @line 6690 */
(p, d, v, x, T, D, M, k, R) => {
	((p = p || Tt), (d = d || Tt));
	let S = p.length,
		B = d.length,
		$ = Math.min(S, B),
		j;
	for (j = 0; j < $; j++) {
		let z = (d[j] = R ? et(d[j]) : Le(d[j]));
		b(p[j], z, v, null, T, D, M, k, R);
	}
	S > B ? xn(p, T, D, !0, !1, $) : V(d, v, x, T, D, M, k, R, $);
};
/** @line 6690 */
(e, t, n, r, l, i, o, s, a) => {
	let u;
	((e = e || b), (t = t || b));
	let c = e.length,
		f = t.length,
		d = Math.min(c, f);
	for (u = 0; u < d; u++) {
		let r = (t[u] = a ? i2(t[u]) : i1(t[u]));
		E(e[u], r, n, null, l, i, o, s, a);
	}
	c > f ? el(e, l, i, !0, !1, d) : N(t, n, r, l, i, o, s, a, d);
};
/** @line 6734 */
(
	c1,
	c2,
	container,
	parentAnchor,
	parentComponent,
	parentSuspense,
	namespace,
	slotScopeIds,
	optimized,
) => {
	let i = 0;
	const l2 = c2.length;
	let e1 = c1.length - 1;
	let e2 = l2 - 1;
	while (i <= e1 && i <= e2) {
		const n1 = c1[i];
		const n2 = (c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]));
		if (isSameVNodeType(n1, n2)) {
			patch(
				n1,
				n2,
				container,
				null,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
				optimized,
			);
		} else {
			break;
		}
		i++;
	}
	while (i <= e1 && i <= e2) {
		const n1 = c1[e1];
		const n2 = (c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]));
		if (isSameVNodeType(n1, n2)) {
			patch(
				n1,
				n2,
				container,
				null,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
				optimized,
			);
		} else {
			break;
		}
		e1--;
		e2--;
	}
	if (i > e1) {
		if (i <= e2) {
			const nextPos = e2 + 1;
			const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
			while (i <= e2) {
				patch(
					null,
					(c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i])),
					container,
					anchor,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
				i++;
			}
		}
	} else if (i > e2) {
		while (i <= e1) {
			unmount(c1[i], parentComponent, parentSuspense, true);
			i++;
		}
	} else {
		const s1 = i;
		const s2 = i;
		const keyToNewIndexMap = /* @__PURE__ */ new Map();
		for (i = s2; i <= e2; i++) {
			const nextChild = (c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]));
			if (nextChild.key != null) {
				if (false) {
					warn$1(
						`Duplicate keys found during update:`,
						JSON.stringify(nextChild.key),
						`Make sure keys are unique.`,
					);
				}
				keyToNewIndexMap.set(nextChild.key, i);
			}
		}
		let j;
		let patched = 0;
		const toBePatched = e2 - s2 + 1;
		let moved = false;
		let maxNewIndexSoFar = 0;
		const newIndexToOldIndexMap = new Array(toBePatched);
		for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
		for (i = s1; i <= e1; i++) {
			const prevChild = c1[i];
			if (patched >= toBePatched) {
				unmount(prevChild, parentComponent, parentSuspense, true);
				continue;
			}
			let newIndex;
			if (prevChild.key != null) {
				newIndex = keyToNewIndexMap.get(prevChild.key);
			} else {
				for (j = s2; j <= e2; j++) {
					if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
						newIndex = j;
						break;
					}
				}
			}
			if (newIndex === void 0) {
				unmount(prevChild, parentComponent, parentSuspense, true);
			} else {
				newIndexToOldIndexMap[newIndex - s2] = i + 1;
				if (newIndex >= maxNewIndexSoFar) {
					maxNewIndexSoFar = newIndex;
				} else {
					moved = true;
				}
				patch(
					prevChild,
					c2[newIndex],
					container,
					null,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
				patched++;
			}
		}
		const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
		j = increasingNewIndexSequence.length - 1;
		for (i = toBePatched - 1; i >= 0; i--) {
			const nextIndex = s2 + i;
			const nextChild = c2[nextIndex];
			const anchorVNode = c2[nextIndex + 1];
			const anchor =
				nextIndex + 1 < l2
					? // #13559, #14173 fallback to el placeholder for unresolved async component
						anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode)
					: parentAnchor;
			if (newIndexToOldIndexMap[i] === 0) {
				patch(
					null,
					nextChild,
					container,
					anchor,
					parentComponent,
					parentSuspense,
					namespace,
					slotScopeIds,
					optimized,
				);
			} else if (moved) {
				if (j < 0 || i !== increasingNewIndexSequence[j]) {
					move(nextChild, container, anchor, 2);
				} else {
					j--;
				}
			}
		}
	}
};
/** @line 6734 */
(p, d, v, x, T, D, M, k, R) => {
	let S = 0,
		B = d.length,
		$ = p.length - 1,
		j = B - 1;
	for (; S <= $ && S <= j;) {
		let z = p[S],
			re = (d[S] = R ? et(d[S]) : Le(d[S]));
		if (qe(z, re)) b(z, re, v, null, T, D, M, k, R);
		else break;
		S++;
	}
	for (; S <= $ && S <= j;) {
		let z = p[$],
			re = (d[j] = R ? et(d[j]) : Le(d[j]));
		if (qe(z, re)) b(z, re, v, null, T, D, M, k, R);
		else break;
		($--, j--);
	}
	if (S > $) {
		if (S <= j) {
			let z = j + 1,
				re = z < B ? d[z].el : x;
			for (; S <= j;) (b(null, (d[S] = R ? et(d[S]) : Le(d[S])), v, re, T, D, M, k, R), S++);
		}
	} else if (S > j) for (; S <= $;) (Ae(p[S], T, D, !0), S++);
	else {
		let z = S,
			re = S,
			ie = new Map();
		for (S = re; S <= j; S++) {
			let Ue = (d[S] = R ? et(d[S]) : Le(d[S]));
			Ue.key != null && ie.set(Ue.key, S);
		}
		let oe,
			_e = 0,
			Ne = j - re + 1,
			Ye = !1,
			He = 0,
			ft = new Array(Ne);
		for (S = 0; S < Ne; S++) ft[S] = 0;
		for (S = z; S <= $; S++) {
			let Ue = p[S];
			if (_e >= Ne) {
				Ae(Ue, T, D, !0);
				continue;
			}
			let st;
			if (Ue.key != null) st = ie.get(Ue.key);
			else
				for (oe = re; oe <= j; oe++)
					if (ft[oe - re] === 0 && qe(Ue, d[oe])) {
						st = oe;
						break;
					}
			st === void 0
				? Ae(Ue, T, D, !0)
				: ((ft[st - re] = S + 1),
					st >= He ? (He = st) : (Ye = !0),
					b(Ue, d[st], v, null, T, D, M, k, R),
					_e++);
		}
		let Go = Ye ? If(ft) : Tt;
		for (oe = Go.length - 1, S = Ne - 1; S >= 0; S--) {
			let Ue = re + S,
				st = d[Ue],
				zo = d[Ue + 1],
				qo = Ue + 1 < B ? zo.el || bn(zo) : x;
			ft[S] === 0
				? b(null, st, v, qo, T, D, M, k, R)
				: Ye && (oe < 0 || S !== Go[oe] ? ae(st, v, qo, 2) : oe--);
		}
	}
};
/** @line 6734 */
(e, t, n, r, l, i, o, s, a) => {
	let u = 0,
		c = t.length,
		f = e.length - 1,
		d = c - 1;
	for (; u <= f && u <= d;) {
		let r = e[u],
			c = (t[u] = a ? i2(t[u]) : i1(t[u]));
		if (iW(r, c)) E(r, c, n, null, l, i, o, s, a);
		else break;
		u++;
	}
	for (; u <= f && u <= d;) {
		let r = e[f],
			u = (t[d] = a ? i2(t[d]) : i1(t[d]));
		if (iW(r, u)) E(r, u, n, null, l, i, o, s, a);
		else break;
		(f--, d--);
	}
	if (u > f) {
		if (u <= d) {
			let e = d + 1,
				f = e < c ? t[e].el : r;
			for (; u <= d;) (E(null, (t[u] = a ? i2(t[u]) : i1(t[u])), n, f, l, i, o, s, a), u++);
		}
	} else if (u > d) for (; u <= f;) (Q(e[u], l, i, !0), u++);
	else {
		let p,
			h = u,
			_ = u,
			v = new Map();
		for (u = _; u <= d; u++) {
			let e = (t[u] = a ? i2(t[u]) : i1(t[u]));
			null != e.key && v.set(e.key, u);
		}
		let g = 0,
			m = d - _ + 1,
			y = !1,
			S = 0,
			T = Array(m);
		for (u = 0; u < m; u++) T[u] = 0;
		for (u = h; u <= f; u++) {
			let r,
				c = e[u];
			if (g >= m) {
				Q(c, l, i, !0);
				continue;
			}
			if (null != c.key) r = v.get(c.key);
			else
				for (p = _; p <= d; p++)
					if (0 === T[p - _] && iW(c, t[p])) {
						r = p;
						break;
					}
			void 0 === r
				? Q(c, l, i, !0)
				: ((T[r - _] = u + 1),
					r >= S ? (S = r) : (y = !0),
					E(c, t[r], n, null, l, i, o, s, a),
					g++);
		}
		let x = y
			? (function (e) {
					let t,
						n,
						r,
						l,
						i,
						o = e.slice(),
						s = [0],
						a = e.length;
					for (t = 0; t < a; t++) {
						let a = e[t];
						if (0 !== a) {
							if (e[(n = s[s.length - 1])] < a) {
								((o[t] = n), s.push(t));
								continue;
							}
							for (r = 0, l = s.length - 1; r < l;)
								e[s[(i = (r + l) >> 1)]] < a ? (r = i + 1) : (l = i);
							a < e[s[r]] && (r > 0 && (o[t] = s[r - 1]), (s[r] = t));
						}
					}
					for (r = s.length, l = s[r - 1]; r-- > 0;) ((s[r] = l), (l = o[l]));
					return s;
				})(T)
			: b;
		for (p = x.length - 1, u = m - 1; u >= 0; u--) {
			let e = _ + u,
				f = t[e],
				d = t[e + 1],
				h = e + 1 < c ? d.el || im(d) : r;
			0 === T[u]
				? E(null, f, n, h, l, i, o, s, a)
				: y && (p < 0 || u !== x[p] ? X(f, n, h, 2) : p--);
		}
	}
};
/** @line 6900 */
(vnode, container, anchor, moveType, parentSuspense = null) => {
	const { el, type, transition, children, shapeFlag } = vnode;
	if (shapeFlag & 6) {
		move(vnode.component.subTree, container, anchor, moveType);
		return;
	}
	if (shapeFlag & 128) {
		vnode.suspense.move(container, anchor, moveType);
		return;
	}
	if (shapeFlag & 64) {
		type.move(vnode, container, anchor, internals);
		return;
	}
	if (type === Fragment) {
		hostInsert(el, container, anchor);
		for (let i = 0; i < children.length; i++) {
			move(children[i], container, anchor, moveType);
		}
		hostInsert(vnode.anchor, container, anchor);
		return;
	}
	if (type === Static) {
		moveStaticNode(vnode, container, anchor);
		return;
	}
	const needTransition2 = moveType !== 2 && shapeFlag & 1 && transition;
	if (needTransition2) {
		if (moveType === 0) {
			if (transition.persisted && !el[leaveCbKey]) {
				hostInsert(el, container, anchor);
			} else {
				transition.beforeEnter(el);
				hostInsert(el, container, anchor);
				queuePostRenderEffect(() => transition.enter(el), parentSuspense);
			}
		} else {
			const { leave, delayLeave, afterLeave } = transition;
			const remove22 = () => {
				if (vnode.ctx.isUnmounted) {
					hostRemove(el);
				} else {
					hostInsert(el, container, anchor);
				}
			};
			const performLeave = () => {
				const wasLeaving = el._isLeaving || !!el[leaveCbKey];
				if (el._isLeaving) {
					el[leaveCbKey](
						true,
						/* cancelled */
					);
				}
				if (transition.persisted && !wasLeaving) {
					remove22();
				} else {
					leave(el, () => {
						remove22();
						afterLeave && afterLeave();
					});
				}
			};
			if (delayLeave) {
				delayLeave(el, remove22, performLeave);
			} else {
				performLeave();
			}
		}
	} else {
		hostInsert(el, container, anchor);
	}
};
/** @line 6900 */
(p, d, v, x, T = null) => {
	let { el: D, type: M, transition: k, children: R, shapeFlag: S } = p;
	if (S & 6) {
		ae(p.component.subTree, d, v, x);
		return;
	}
	if (S & 128) {
		p.suspense.move(d, v, x);
		return;
	}
	if (S & 64) {
		M.move(p, d, v, un);
		return;
	}
	if (M === de) {
		s(D, d, v);
		for (let $ = 0; $ < R.length; $++) ae(R[$], d, v, x);
		s(p.anchor, d, v);
		return;
	}
	if (M === nt) {
		E(p, d, v);
		return;
	}
	if (x !== 2 && S & 1 && k)
		if (x === 0)
			k.persisted && !D[Ke] ? s(D, d, v) : (k.beforeEnter(D), s(D, d, v), ge(() => k.enter(D), T));
		else {
			let { leave: $, delayLeave: j, afterLeave: z } = k,
				re = () => {
					p.ctx.isUnmounted ? r(D) : s(D, d, v);
				},
				ie = () => {
					let oe = D._isLeaving || !!D[Ke];
					(D._isLeaving && D[Ke](!0),
						k.persisted && !oe
							? re()
							: $(D, () => {
									(re(), z && z());
								}));
				};
			j ? j(D, re, ie) : ie();
		}
	else s(D, d, v);
};
/** @line 6900 */
(e, t, n, r, l = null) => {
	let { el: i, type: s, transition: u, children: c, shapeFlag: f } = e;
	if (6 & f) return void X(e.component.subTree, t, n, r);
	if (128 & f) return void e.suspense.move(t, n, r);
	if (64 & f) return void s.move(e, t, n, es);
	if (s === iR) {
		o(i, t, n);
		for (let e = 0; e < c.length; e++) X(c[e], t, n, r);
		o(e.anchor, t, n);
		return;
	}
	if (s === iI)
		return void (({ el: e, anchor: t }, n, r) => {
			let l;
			for (; e && e !== t;) ((l = v(e)), o(e, n, r), (e = l));
			o(t, n, r);
		})(e, t, n);
	if (2 !== r && 1 & f && u)
		if (0 === r)
			u.persisted && !i[rn] ? o(i, t, n) : (u.beforeEnter(i), o(i, t, n), ia(() => u.enter(i), l));
		else {
			let { leave: r, delayLeave: l, afterLeave: s } = u,
				c = () => {
					e.ctx.isUnmounted ? a(i) : o(i, t, n);
				},
				f = () => {
					let e = i._isLeaving || !!i[rn];
					(i._isLeaving && i[rn](!0),
						u.persisted && !e
							? c()
							: r(i, () => {
									(c(), s && s());
								}));
				};
			l ? l(i, c, f) : f();
		}
	else o(i, t, n);
};
/** @line 6945 */
() => {
	const wasLeaving = el._isLeaving || !!el[leaveCbKey];
	if (el._isLeaving) {
		el[leaveCbKey](
			true,
			/* cancelled */
		);
	}
	if (transition.persisted && !wasLeaving) {
		remove22();
	} else {
		leave(el, () => {
			remove22();
			afterLeave && afterLeave();
		});
	}
};
/** @line 6945 */
() => {
	let oe = D._isLeaving || !!D[Ke];
	(D._isLeaving && D[Ke](!0),
		k.persisted && !oe
			? re()
			: $(D, () => {
					(re(), z && z());
				}));
};
/** @line 6972 */
(vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
	const {
		type,
		props,
		ref: ref2,
		children,
		dynamicChildren,
		shapeFlag,
		patchFlag,
		dirs,
		cacheIndex,
		memo,
	} = vnode;
	if (patchFlag === -2 || (dynamicChildren && dynamicChildren.hasOnce)) {
		optimized = false;
	}
	if (ref2 != null) {
		pauseTracking();
		setRef(ref2, null, parentSuspense, vnode, true);
		resetTracking();
	}
	if (cacheIndex != null && (!vnode.ctx || vnode.ctx === parentComponent)) {
		parentComponent.renderCache[cacheIndex] = void 0;
	}
	if (shapeFlag & 256 && parentComponent.ctx.deactivate(vnode)) {
		return;
	}
	const shouldInvokeDirs = shapeFlag & 1 && dirs;
	const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
	let vnodeHook;
	if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) {
		invokeVNodeHook(vnodeHook, parentComponent, vnode);
	}
	if (shapeFlag & 6) {
		unmountComponent(vnode.component, parentSuspense, doRemove);
	} else {
		if (shapeFlag & 128) {
			vnode.suspense.unmount(parentSuspense, doRemove);
			return;
		}
		if (shouldInvokeDirs) {
			invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
		}
		if (shapeFlag & 64) {
			vnode.type.remove(vnode, parentComponent, parentSuspense, internals, doRemove);
		} else if (
			dynamicChildren && // #5154
			// when v-once is used inside a block, setBlockTracking(-1) marks the
			// parent block with hasOnce: true
			// so that it doesn't take the fast path during unmount - otherwise
			// components nested in v-once are never unmounted.
			!dynamicChildren.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
			(type !== Fragment || (patchFlag > 0 && patchFlag & 64))
		) {
			unmountChildren(dynamicChildren, parentComponent, parentSuspense, false, true);
		} else if ((type === Fragment && patchFlag & (128 | 256)) || (!optimized && shapeFlag & 16)) {
			unmountChildren(children, parentComponent, parentSuspense);
		}
		if (doRemove) {
			remove2(vnode);
		}
	}
	const shouldInvalidateMemo = memo != null && cacheIndex == null;
	if (
		(shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted)) ||
		shouldInvokeDirs ||
		shouldInvalidateMemo
	) {
		queuePostRenderEffect(() => {
			vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
			shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
			if (shouldInvalidateMemo) {
				vnode.el = null;
			}
		}, parentSuspense);
	}
};
/** @line 6972 */
(p, d, v, x = !1, T = !1) => {
	let {
		type: D,
		props: M,
		ref: k,
		children: R,
		dynamicChildren: S,
		shapeFlag: B,
		patchFlag: $,
		dirs: j,
		cacheIndex: z,
		memo: re,
	} = p;
	if (
		(($ === -2 || (S && S.hasOnce)) && (T = !1),
		k != null && (je(), Nn(k, null, v, p, !0), Be()),
		z != null && (!p.ctx || p.ctx === d) && (d.renderCache[z] = void 0),
		B & 256 && d.ctx.deactivate(p))
	)
		return;
	let ie = B & 1 && j,
		oe = !Et(p),
		_e;
	if ((oe && (_e = M && M.onVnodeBeforeUnmount) && $e(_e, d, p), B & 6)) ua(p.component, v, x);
	else {
		if (B & 128) {
			p.suspense.unmount(v, x);
			return;
		}
		(ie && it(p, null, d, "beforeUnmount"),
			B & 64
				? p.type.remove(p, d, v, un, x)
				: S && !S.hasOnce && (D !== de || ($ > 0 && $ & 64))
					? xn(S, d, v, !1, !0)
					: ((D === de && $ & 384) || (!T && B & 16)) && xn(R, d, v),
			x && Vn(p));
	}
	let Ne = re != null && z == null;
	((oe && (_e = M && M.onVnodeUnmounted)) || ie || Ne) &&
		ge(() => {
			(_e && $e(_e, d, p), ie && it(p, null, d, "unmounted"), Ne && (p.el = null));
		}, v);
};
/** @line 6972 */
(e, t, n, r = !1, l = !1) => {
	let i,
		{
			type: o,
			props: s,
			ref: a,
			children: u,
			dynamicChildren: c,
			shapeFlag: f,
			patchFlag: d,
			dirs: p,
			cacheIndex: h,
			memo: _,
		} = e;
	if (
		((-2 === d || (c && c.hasOnce)) && (l = !1),
		null != a && (eq(), rE(a, null, n, e, !0), eG()),
		null == h || (e.ctx && e.ctx !== t) || (t.renderCache[h] = void 0),
		256 & f && t.ctx.deactivate(e))
	)
		return;
	let v = 1 & f && p,
		g = !rB(e);
	if ((g && (i = s && s.onVnodeBeforeUnmount) && i3(i, t, e), 6 & f)) er(e.component, n, r);
	else {
		if (128 & f) return void e.suspense.unmount(n, r);
		(v && nB(e, null, t, "beforeUnmount"),
			64 & f
				? e.type.remove(e, t, n, es, r)
				: c && !c.hasOnce && (o !== iR || (d > 0 && 64 & d))
					? el(c, t, n, !1, !0)
					: ((o === iR && 384 & d) || (!l && 16 & f)) && el(u, t, n),
			r && ee(e));
	}
	let m = null != _ && null == h;
	((g && (i = s && s.onVnodeUnmounted)) || v || m) &&
		ia(() => {
			(i && i3(i, t, e), v && nB(e, null, t, "unmounted"), m && (e.el = null));
		}, n);
};
/** @line 7046 */
() => {
	vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
	shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
	if (shouldInvalidateMemo) {
		vnode.el = null;
	}
};
/** @line 7046 */
() => {
	(_e && $e(_e, d, p), ie && it(p, null, d, "unmounted"), Ne && (p.el = null));
};
/** @line 7055 */
(vnode) => {
	const { type, el, anchor, transition } = vnode;
	const isFragment = type === Fragment;
	if (isFragment && !transition) {
		removeFragment(el, anchor);
		return;
	}
	if (type === Static) {
		removeStaticNode(vnode);
		if (transition && !transition.persisted && transition.afterLeave) {
			transition.afterLeave();
		}
		return;
	}
	const leavingNode = isFragment ? getTransitionRoot(vnode) : vnode;
	const performRemove = () => {
		if (isFragment) {
			if (hostParentNode(el)) {
				removeFragment(el, anchor);
			}
		} else {
			hostRemove(el);
		}
		if (transition && !transition.persisted && transition.afterLeave) {
			transition.afterLeave();
		}
	};
	if (leavingNode && leavingNode.shapeFlag & 1 && transition && !transition.persisted) {
		const { leave, delayLeave } = transition;
		const leavingEl = leavingNode.el;
		const performLeave = () => leave(leavingEl, performRemove);
		if (delayLeave) {
			delayLeave(leavingEl, performRemove, performLeave);
		} else {
			performLeave();
		}
	} else {
		performRemove();
	}
};
/** @line 7055 */
(p) => {
	let { type: d, el: v, anchor: x, transition: T } = p,
		D = d === de;
	if (D && !T) {
		Wo(v, x);
		return;
	}
	if (d === nt) {
		(_(p), T && !T.persisted && T.afterLeave && T.afterLeave());
		return;
	}
	let M = D ? Xn(p) : p,
		k = () => {
			(D ? a(v) && Wo(v, x) : r(v), T && !T.persisted && T.afterLeave && T.afterLeave());
		};
	if (M && M.shapeFlag & 1 && T && !T.persisted) {
		let { leave: R, delayLeave: S } = T,
			B = M.el,
			$ = () => R(B, k);
		S ? S(B, k, $) : $();
	} else k();
};
/** @line 7055 */
(e) => {
	let { type: t, el: n, anchor: r, transition: l } = e,
		i = t === iR;
	if (i && !l) return void en(n, r);
	if (t === iI) {
		(C(e), l && !l.persisted && l.afterLeave && l.afterLeave());
		return;
	}
	let o = i ? r_(e) : e,
		s = () => {
			(i ? _(n) && en(n, r) : a(n), l && !l.persisted && l.afterLeave && l.afterLeave());
		};
	if (o && 1 & o.shapeFlag && l && !l.persisted) {
		let { leave: e, delayLeave: t } = l,
			n = o.el,
			r = () => e(n, s);
		t ? t(n, s, r) : r();
	} else s();
};
/** @line 7070 */
() => {
	if (isFragment) {
		if (hostParentNode(el)) {
			removeFragment(el, anchor);
		}
	} else {
		hostRemove(el);
	}
	if (transition && !transition.persisted && transition.afterLeave) {
		transition.afterLeave();
	}
};
/** @line 7070 */
() => {
	(D ? a(v) && Wo(v, x) : r(v), T && !T.persisted && T.afterLeave && T.afterLeave());
};
/** @line 7095 */
(cur, end) => {
	let next;
	while (cur !== end) {
		next = hostNextSibling(cur);
		hostRemove(cur);
		cur = next;
	}
	hostRemove(end);
};
/** @line 7095 */
(p, d) => {
	let v;
	for (; p !== d;) ((v = g(p)), r(p), (p = v));
	r(d);
};
/** @line 7104 */
(instance, parentSuspense, doRemove) => {
	if (false) {
		unregisterHMR(instance);
	}
	const { bum, scope, job, subTree, um, m, a } = instance;
	invalidateMount(m);
	invalidateMount(a);
	if (bum) {
		invokeArrayFns(bum);
	}
	scope.stop();
	if (job) {
		job.flags |= 8;
		unmount(subTree, instance, parentSuspense, doRemove);
	} else if (subTree) {
		subTree.transition = instance.vnode.transition;
		unmount(subTree, instance, parentSuspense, doRemove);
	}
	if (um) {
		queuePostRenderEffect(um, parentSuspense);
	}
	const markUnmounted = () => {
		instance.isUnmounted = true;
	};
	markUnmounted.flags = 16;
	queuePostRenderEffect(markUnmounted, parentSuspense);
	if (__VUE_PROD_DEVTOOLS__) {
		devtoolsComponentRemoved(instance);
	}
};
/** @line 7104 */
(p, d, v) => {
	let { bum: x, scope: T, job: D, subTree: M, um: k, m: R, a: S } = p;
	(Ws(R),
		Ws(S),
		x && Ct(x),
		T.stop(),
		D
			? ((D.flags |= 8), Ae(M, p, d, v))
			: M && ((M.transition = p.vnode.transition), Ae(M, p, d, v)),
		k && ge(k, d));
	let B = () => {
		p.isUnmounted = !0;
	};
	((B.flags = 16), ge(B, d), __VUE_PROD_DEVTOOLS__ && iu(p));
};
/** @line 7104 */
(e, t, n) => {
	let { bum: r, scope: l, job: i, subTree: o, um: a, m: u, a: c } = e;
	(ig(u),
		ig(c),
		r && J(r),
		l.stop(),
		i ? ((i.flags |= 8), Q(o, e, t, n)) : o && ((o.transition = e.vnode.transition), Q(o, e, t, n)),
		a && ia(a, t));
	let f = () => {
		e.isUnmounted = !0;
	};
	((f.flags = 16),
		ia(f, t),
		__VUE_PROD_DEVTOOLS__ &&
			s &&
			"function" == typeof s.cleanupBuffer &&
			!s.cleanupBuffer(e) &&
			nI(e));
};
/** @line 7139 */
(vnode) => {
	if (vnode.shapeFlag & 6) {
		return getNextHostNode(vnode.component.subTree);
	}
	if (vnode.shapeFlag & 128) {
		return vnode.suspense.next();
	}
	const el = hostNextSibling(vnode.anchor || vnode.el);
	const teleportEnd = el && el[TeleportEndKey];
	return teleportEnd ? hostNextSibling(teleportEnd) : el;
};
/** @line 7139 */
(p) => {
	if (p.shapeFlag & 6) return hs(p.component.subTree);
	if (p.shapeFlag & 128) return p.suspense.next();
	let d = g(p.anchor || p.el),
		v = d && d[yc];
	return v ? g(v) : d;
};
/** @line 7139 */
(e) => {
	if (6 & e.shapeFlag) return ei(e.component.subTree);
	if (128 & e.shapeFlag) return e.suspense.next();
	let t = v(e.anchor || e.el),
		n = t && t[n6];
	return n ? v(n) : t;
};
/** @line 7150 */
(vnode, container, namespace) => {
	const minUid =
		vnode && container._vnode
			? void 0
			: vnode && vnode.component
				? vnode.component.uid
				: getNextUid();
	flushOnAppMount(() => {
		if (vnode == null) {
			if (container._vnode) {
				unmount(container._vnode, null, null, true);
			}
		} else {
			patch(container._vnode || null, vnode, container, null, null, null, namespace);
		}
		container._vnode = vnode;
	}, minUid);
};
/** @line 7150 */
(p, d, v) => {
	let x = p && d._vnode ? void 0 : p && p.component ? p.component.uid : ol();
	fc(() => {
		(p == null
			? d._vnode && Ae(d._vnode, null, null, !0)
			: b(d._vnode || null, p, d, null, null, null, v),
			(d._vnode = p));
	}, x);
};
/** @line 7150 */
(e, t, n) => {
	nk(
		() => {
			(null == e
				? t._vnode && Q(t._vnode, null, null, !0)
				: E(t._vnode || null, e, t, null, null, null, n),
				(t._vnode = e));
		},
		e && t._vnode ? void 0 : e && e.component ? e.component.uid : i5,
	);
};
/** @line 7152 */
() => {
	if (vnode == null) {
		if (container._vnode) {
			unmount(container._vnode, null, null, true);
		}
	} else {
		patch(container._vnode || null, vnode, container, null, null, null, namespace);
	}
	container._vnode = vnode;
};
/** @line 7152 */
() => {
	(p == null
		? d._vnode && Ae(d._vnode, null, null, !0)
		: b(d._vnode || null, p, d, null, null, null, v),
		(d._vnode = p));
};
/** @line 7152 */
() => {
	(null == e
		? t._vnode && Q(t._vnode, null, null, !0)
		: E(t._vnode || null, e, t, null, null, null, n),
		(t._vnode = e));
};
/** @line 7196 */
(function resolveChildrenNamespace({ type, props }, currentNamespace) {
	return (currentNamespace === "svg" && type === "foreignObject") ||
		(currentNamespace === "mathml" &&
			type === "annotation-xml" &&
			props &&
			props.encoding &&
			props.encoding.includes("html"))
		? void 0
		: currentNamespace;
});
/** @line 7196 */
(function ip({ type: e, props: t }, n) {
	return ("svg" === n && "foreignObject" === e) ||
		("mathml" === n && "annotation-xml" === e && t && t.encoding && t.encoding.includes("html"))
		? void 0
		: n;
});
/** @line 7199 */
(function toggleRecurse({ effect: effect2, job }, allowed) {
	if (allowed) {
		effect2.flags |= 32;
		job.flags |= 4;
	} else {
		effect2.flags &= -33;
		job.flags &= -5;
	}
});
/** @line 7199 */
(function Zt({ effect: e, job: t }, n) {
	n ? ((e.flags |= 32), (t.flags |= 4)) : ((e.flags &= -33), (t.flags &= -5));
});
/** @line 7211 */
(function traverseStaticChildren(n1, n2, shallow = false) {
	const ch1 = n1.children;
	const ch2 = n2.children;
	if (isArray(ch1) && isArray(ch2)) {
		for (let i = 0; i < ch1.length; i++) {
			const c1 = ch1[i];
			let c2 = ch2[i];
			if (c2.shapeFlag & 1 && !c2.dynamicChildren) {
				if (c2.patchFlag <= 0 || c2.patchFlag === 32) {
					c2 = ch2[i] = cloneIfMounted(ch2[i]);
					c2.el = c1.el;
				}
				if (!shallow && c2.patchFlag !== -2) traverseStaticChildren(c1, c2);
			}
			if (c2.type === Text) {
				if (c2.patchFlag === -1) {
					c2 = ch2[i] = cloneIfMounted(c2);
				}
				c2.el = c1.el;
			}
			if (c2.type === Static) {
				c2 = ch2[i] = cloneIfMounted(c2);
				c2.el = c1.el;
				c2.anchor = c1.anchor;
			}
			if (c2.type === Comment && !c2.el) {
				c2.el = c1.el;
			}
			if (false) {
				c2.el && (c2.el.__vnode = c2);
			}
		}
	}
});
/** @line 7211 */
(function Do(e, t, n = !1) {
	let s = e.children,
		r = t.children;
	if (H(s) && H(r))
		for (let o = 0; o < s.length; o++) {
			let i = s[o],
				c = r[o];
			(c.shapeFlag & 1 &&
				!c.dynamicChildren &&
				((c.patchFlag <= 0 || c.patchFlag === 32) && ((c = r[o] = et(r[o])), (c.el = i.el)),
				!n && c.patchFlag !== -2 && Do(i, c)),
				c.type === yt && (c.patchFlag === -1 && (c = r[o] = et(c)), (c.el = i.el)),
				c.type === nt && ((c = r[o] = et(c)), (c.el = i.el), (c.anchor = i.anchor)),
				c.type === he && !c.el && (c.el = i.el));
		}
});
/** @line 7211 */
(function iv(e, t, n = !1) {
	let r = e.children,
		l = t.children;
	if (A(r) && A(l))
		for (let e = 0; e < r.length; e++) {
			let t = r[e],
				i = l[e];
			(1 & i.shapeFlag &&
				!i.dynamicChildren &&
				((i.patchFlag <= 0 || 32 === i.patchFlag) && ((i = l[e] = i2(l[e])).el = t.el),
				n || -2 === i.patchFlag || iv(t, i)),
				i.type === iP && (-1 === i.patchFlag && (i = l[e] = i2(i)), (i.el = t.el)),
				i.type === iI && (((i = l[e] = i2(i)).el = t.el), (i.anchor = t.anchor)),
				i.type !== iN || i.el || (i.el = t.el));
		}
});
/** @line 7246 */
(function getSequence(arr) {
	const p2 = arr.slice();
	const result = [0];
	let i, j, u, v, c;
	const len = arr.length;
	for (i = 0; i < len; i++) {
		const arrI = arr[i];
		if (arrI !== 0) {
			j = result[result.length - 1];
			if (arr[j] < arrI) {
				p2[i] = j;
				result.push(i);
				continue;
			}
			u = 0;
			v = result.length - 1;
			while (u < v) {
				c = (u + v) >> 1;
				if (arr[result[c]] < arrI) {
					u = c + 1;
				} else {
					v = c;
				}
			}
			if (arrI < arr[result[u]]) {
				if (u > 0) {
					p2[i] = result[u - 1];
				}
				result[u] = i;
			}
		}
	}
	u = result.length;
	v = result[u - 1];
	while (u-- > 0) {
		result[u] = v;
		v = p2[v];
	}
	return result;
});
/** @line 7246 */
(function If(e) {
	let t = e.slice(),
		n = [0],
		s,
		r,
		o,
		i,
		c,
		l = e.length;
	for (s = 0; s < l; s++) {
		let u = e[s];
		if (u !== 0) {
			if (((r = n[n.length - 1]), e[r] < u)) {
				((t[s] = r), n.push(s));
				continue;
			}
			for (o = 0, i = n.length - 1; o < i;)
				((c = (o + i) >> 1), e[n[c]] < u ? (o = c + 1) : (i = c));
			u < e[n[o]] && (o > 0 && (t[s] = n[o - 1]), (n[o] = s));
		}
	}
	for (o = n.length, i = n[o - 1]; o-- > 0;) ((n[o] = i), (i = t[i]));
	return n;
});
/** @line 7286 */
(function locateUnresolvedAsyncRoot(instance) {
	const subComponent = instance.subTree.component;
	if (subComponent) {
		if (subComponent.asyncDep && !subComponent.asyncResolved) {
			return subComponent;
		} else {
			return locateUnresolvedAsyncRoot(subComponent);
		}
	}
});
/** @line 7302 */
(function resolveAsyncComponentPlaceholder(anchorVnode) {
	if (anchorVnode.placeholder) {
		return anchorVnode.placeholder;
	}
	const instance = anchorVnode.component;
	if (instance) {
		return resolveAsyncComponentPlaceholder(instance.subTree);
	}
	const suspense = anchorVnode.suspense;
	if (suspense && suspense.activeBranch) {
		return resolveAsyncComponentPlaceholder(suspense.activeBranch);
	}
	return null;
});
/** @line 7302 */
(function bn(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return bn(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? bn(n.activeBranch) : null;
});
/** @line 7327 */
({
	method(
		n1,
		n2,
		container,
		anchor,
		parentComponent,
		parentSuspense,
		namespace,
		slotScopeIds,
		optimized,
		rendererInternals,
	) {
		if (n1 == null) {
			mountSuspense(
				n2,
				container,
				anchor,
				parentComponent,
				parentSuspense,
				namespace,
				slotScopeIds,
				optimized,
				rendererInternals,
			);
		} else {
			const suspense = n1.suspense;
			if (parentSuspense && parentSuspense.deps > 0 && !parentSuspense.isHydrating) {
				const owner = suspense.parentComponent;
				const retained =
					!!owner &&
					owner.suspense === parentSuspense &&
					owner.suspenseId !== parentSuspense.pendingId;
				if (
					retained
						? // deps can outlive the pending branch: skip only while it exists
							parentSuspense.pendingBranch &&
							!isSameVNodeType(n2.ssContent, suspense.pendingBranch || suspense.activeBranch)
						: !suspense.isInFallback
				) {
					n2.suspense = suspense;
					suspense.vnode = n2;
					n2.el = n1.el;
					return;
				}
			}
			patchSuspense(
				n1,
				n2,
				container,
				anchor,
				parentComponent,
				namespace,
				slotScopeIds,
				optimized,
				rendererInternals,
			);
		}
	},
});
/** @line 7327 */
({
	method(e, t, n, s, r, o, i, c, l, u) {
		if (e == null) Ff(t, n, s, r, o, i, c, l, u);
		else {
			let f = e.suspense;
			if (o && o.deps > 0 && !o.isHydrating) {
				let a = f.parentComponent;
				if (
					!!a && a.suspense === o && a.suspenseId !== o.pendingId
						? o.pendingBranch && !qe(t.ssContent, f.pendingBranch || f.activeBranch)
						: !f.isInFallback
				) {
					((t.suspense = f), (f.vnode = t), (t.el = e.el));
					return;
				}
			}
			Hf(e, t, n, s, r, i, c, l, u);
		}
	},
});
/** @line 7381 */
(function ix(e) {
	let t = [];
	((function e(t, n, r) {
		let { el: l, transition: i, children: o, shapeFlag: s } = t;
		if (6 & s) return void e(t.component.subTree, n, r);
		if (
			!(192 & s) &&
			(1 & s &&
				(!r &&
					l &&
					l[iS] &&
					((l[iS] = void 0), i && !i.persisted && (i.beforeEnter(l), n.push(() => i.enter(l)))),
				(r = !1)),
			16 & s)
		)
			for (let t = 0; t < o.length; t++) e(o[t], n, r);
	})(e, t, !0),
		t.length && nS(t));
});
/** @line 7388 */
(function collectDeferredEnters(vnode, enters, isRoot) {
	const { el, transition, children, shapeFlag } = vnode;
	if (shapeFlag & 6) {
		collectDeferredEnters(vnode.component.subTree, enters, isRoot);
		return;
	}
	if (shapeFlag & (128 | 64)) {
		return;
	}
	if (shapeFlag & 1) {
		if (!isRoot && el && el[deferredEnterKey]) {
			el[deferredEnterKey] = void 0;
			if (transition && !transition.persisted) {
				transition.beforeEnter(el);
				enters.push(() => transition.enter(el));
			}
		}
		isRoot = false;
	}
	if (shapeFlag & 16) {
		for (let i = 0; i < children.length; i++) {
			collectDeferredEnters(children[i], enters, isRoot);
		}
	}
});
/** @line 7388 */
(function co(e, t, n) {
	let { el: s, transition: r, children: o, shapeFlag: i } = e;
	if (i & 6) {
		co(e.component.subTree, t, n);
		return;
	}
	if (
		!(i & 192) &&
		(i & 1 &&
			(!n &&
				s &&
				s[io] &&
				((s[io] = void 0), r && !r.persisted && (r.beforeEnter(s), t.push(() => r.enter(s)))),
			(n = !1)),
		i & 16)
	)
		for (let c = 0; c < o.length; c++) co(o[c], t, n);
});
/** @line 7388 */
(function e(t, n, r) {
	let { el: l, transition: i, children: o, shapeFlag: s } = t;
	if (6 & s) return void e(t.component.subTree, n, r);
	if (
		!(192 & s) &&
		(1 & s &&
			(!r &&
				l &&
				l[iS] &&
				((l[iS] = void 0), i && !i.persisted && (i.beforeEnter(l), n.push(() => i.enter(l)))),
			(r = !1)),
		16 & s)
	)
		for (let t = 0; t < o.length; t++) e(o[t], n, r);
});
/** @line 7413 */
(function mountSuspense(
	vnode,
	container,
	anchor,
	parentComponent,
	parentSuspense,
	namespace,
	slotScopeIds,
	optimized,
	rendererInternals,
) {
	const {
		p: patch,
		o: { createElement },
	} = rendererInternals;
	const hiddenContainer = createElement("div");
	const suspense = (vnode.suspense = createSuspenseBoundary(
		vnode,
		parentSuspense,
		parentComponent,
		container,
		hiddenContainer,
		anchor,
		namespace,
		slotScopeIds,
		optimized,
		rendererInternals,
	));
	patch(
		null,
		(suspense.pendingBranch = vnode.ssContent),
		hiddenContainer,
		null,
		parentComponent,
		suspense,
		namespace,
		slotScopeIds,
	);
	if (suspense.deps > 0) {
		triggerEvent(vnode, "onPending");
		triggerEvent(vnode, "onFallback");
		patch(
			null,
			vnode.ssFallback,
			container,
			anchor,
			parentComponent,
			null,
			// fallback tree will not have suspense context
			namespace,
			slotScopeIds,
		);
		setActiveBranch(suspense, vnode.ssFallback);
	} else {
		suspense.resolve(false, true);
	}
});
/** @line 7460 */
(function patchSuspense(
	n1,
	n2,
	container,
	anchor,
	parentComponent,
	namespace,
	slotScopeIds,
	optimized,
	{ p: patch, um: unmount, o: { createElement } },
) {
	const suspense = (n2.suspense = n1.suspense);
	suspense.vnode = n2;
	n2.el = n1.el;
	const newBranch = n2.ssContent;
	const newFallback = n2.ssFallback;
	const { activeBranch, pendingBranch, isInFallback, isHydrating } = suspense;
	if (pendingBranch) {
		suspense.pendingBranch = newBranch;
		if (isSameVNodeType(pendingBranch, newBranch)) {
			suspense.deps++;
			patch(
				pendingBranch,
				newBranch,
				// a hydrating pending branch is adopted SSR DOM, already in place
				isHydrating ? container : suspense.hiddenContainer,
				null,
				parentComponent,
				suspense,
				namespace,
				slotScopeIds,
				optimized,
			);
			suspense.deps--;
			if (suspense.deps <= 0) {
				suspense.resolve();
			} else if (isInFallback) {
				if (!isHydrating && !suspense.isFallbackMountPending) {
					patch(
						activeBranch,
						newFallback,
						container,
						anchor,
						parentComponent,
						null,
						// fallback tree will not have suspense context
						namespace,
						slotScopeIds,
						optimized,
					);
					setActiveBranch(suspense, newFallback);
				}
			}
		} else {
			suspense.pendingId = suspenseId++;
			if (isHydrating) {
				suspense.isHydrating = false;
				suspense.activeBranch = pendingBranch;
			} else {
				unmount(pendingBranch, parentComponent, suspense);
			}
			suspense.deps = 0;
			discardEffects(suspense);
			suspense.hiddenContainer = createElement("div");
			if (isInFallback) {
				patch(
					null,
					newBranch,
					suspense.hiddenContainer,
					null,
					parentComponent,
					suspense,
					namespace,
					slotScopeIds,
					optimized,
				);
				if (suspense.deps <= 0) {
					suspense.resolve();
				} else if (!suspense.isFallbackMountPending) {
					patch(
						activeBranch,
						newFallback,
						container,
						anchor,
						parentComponent,
						null,
						// fallback tree will not have suspense context
						namespace,
						slotScopeIds,
						optimized,
					);
					setActiveBranch(suspense, newFallback);
				}
			} else if (activeBranch && isSameVNodeType(activeBranch, newBranch)) {
				patch(
					activeBranch,
					newBranch,
					container,
					anchor,
					parentComponent,
					suspense,
					namespace,
					slotScopeIds,
					optimized,
				);
				suspense.resolve(true);
				suspense.pendingId = suspenseId++;
				suspense.deps = 0;
			} else {
				patch(
					null,
					newBranch,
					suspense.hiddenContainer,
					null,
					parentComponent,
					suspense,
					namespace,
					slotScopeIds,
					optimized,
				);
				if (suspense.deps <= 0) {
					suspense.resolve();
				}
			}
		}
	} else {
		if (activeBranch && isSameVNodeType(activeBranch, newBranch)) {
			patch(
				activeBranch,
				newBranch,
				container,
				anchor,
				parentComponent,
				suspense,
				namespace,
				slotScopeIds,
				optimized,
			);
			setActiveBranch(suspense, newBranch);
		} else {
			triggerEvent(n2, "onPending");
			suspense.pendingBranch = newBranch;
			suspense.pendingId = suspenseId++;
			patch(
				null,
				newBranch,
				suspense.hiddenContainer,
				null,
				parentComponent,
				suspense,
				namespace,
				slotScopeIds,
				optimized,
			);
			if (suspense.deps <= 0) {
				suspense.resolve();
			} else {
				const { timeout } = suspense;
				if (timeout > 0) {
					suspense.timeoutTimer = setTimeout(() => {
						suspense.timeoutTimer = void 0;
						suspense.fallback(suspense.vnode.ssFallback);
					}, timeout);
				} else if (timeout === 0) {
					suspense.fallback(newFallback);
				}
			}
		}
	}
});
/** @line 7460 */
(function Hf(e, t, n, s, r, o, i, c, { p: l, um: u, o: { createElement: f } }) {
	let a = (t.suspense = e.suspense);
	((a.vnode = t), (t.el = e.el));
	let g = t.ssContent,
		y = t.ssFallback,
		{ activeBranch: m, pendingBranch: b, isInFallback: L, isHydrating: U } = a;
	if (b)
		((a.pendingBranch = g),
			qe(b, g)
				? (a.deps++,
					l(b, g, U ? n : a.hiddenContainer, null, r, a, o, i, c),
					a.deps--,
					a.deps <= 0
						? a.resolve()
						: L && !U && !a.isFallbackMountPending && (l(m, y, n, s, r, null, o, i, c), On(a, y)))
				: ((a.pendingId = Ls++),
					U ? ((a.isHydrating = !1), (a.activeBranch = b)) : u(b, r, a),
					(a.deps = 0),
					Zc(a),
					(a.hiddenContainer = f("div")),
					L
						? (l(null, g, a.hiddenContainer, null, r, a, o, i, c),
							a.deps <= 0
								? a.resolve()
								: a.isFallbackMountPending || (l(m, y, n, s, r, null, o, i, c), On(a, y)))
						: m && qe(m, g)
							? (l(m, g, n, s, r, a, o, i, c), a.resolve(!0), (a.pendingId = Ls++), (a.deps = 0))
							: (l(null, g, a.hiddenContainer, null, r, a, o, i, c), a.deps <= 0 && a.resolve())));
	else if (m && qe(m, g)) (l(m, g, n, s, r, a, o, i, c), On(a, g));
	else if (
		(es(t, "onPending"),
		(a.pendingBranch = g),
		(a.pendingId = Ls++),
		l(null, g, a.hiddenContainer, null, r, a, o, i, c),
		a.deps <= 0)
	)
		a.resolve();
	else {
		let { timeout: O } = a;
		O > 0
			? (a.timeoutTimer = setTimeout(() => {
					((a.timeoutTimer = void 0), a.fallback(a.vnode.ssFallback));
				}, O))
			: O === 0 && a.fallback(y);
	}
});
/** @line 7621 */
(function createSuspenseBoundary(
	vnode,
	parentSuspense,
	parentComponent,
	container,
	hiddenContainer,
	anchor,
	namespace,
	slotScopeIds,
	optimized,
	rendererInternals,
	isHydrating = false,
) {
	if (false) {
		hasWarned = true;
		console[console.info ? "info" : "log"](
			`<Suspense> is an experimental feature and its API will likely change.`,
		);
	}
	const {
		p: patch,
		m: move,
		um: unmount,
		n: next,
		o: { parentNode, remove: remove2 },
	} = rendererInternals;
	let parentSuspenseId;
	const isSuspensible = isVNodeSuspensible(vnode);
	if (isSuspensible) {
		if (parentSuspense && parentSuspense.pendingBranch) {
			parentSuspenseId = parentSuspense.pendingId;
			parentSuspense.deps++;
		}
	}
	const timeout = vnode.props ? toNumber(vnode.props.timeout) : void 0;
	if (false) {
		assertNumber(timeout, `Suspense timeout`);
	}
	const initialAnchor = anchor;
	const suspense = {
		vnode,
		parent: parentSuspense,
		parentComponent,
		namespace,
		container,
		hiddenContainer,
		deps: 0,
		pendingId: suspenseId++,
		timeout: typeof timeout === "number" ? timeout : -1,
		timeoutTimer: void 0,
		activeBranch: null,
		isFallbackMountPending: false,
		pendingBranch: null,
		isInFallback: !isHydrating,
		isHydrating,
		isUnmounted: false,
		effects: [],
		resolve(resume = false, sync = false) {
			if (false) {
				if (!resume && !suspense.pendingBranch) {
					throw new Error(`suspense.resolve() is called without a pending branch.`);
				}
				if (suspense.isUnmounted) {
					throw new Error(
						`suspense.resolve() is called on an already unmounted suspense boundary.`,
					);
				}
			}
			const {
				vnode: vnode2,
				activeBranch,
				pendingBranch,
				pendingId,
				effects,
				parentComponent: parentComponent2,
				container: container2,
				isInFallback,
			} = suspense;
			let pendingAncestor = suspense.parent;
			while (pendingAncestor && !pendingAncestor.pendingBranch) {
				pendingAncestor = pendingAncestor.parent;
			}
			let delayEnter = false;
			if (suspense.isHydrating) {
				suspense.isHydrating = false;
			} else if (!resume) {
				delayEnter =
					activeBranch && pendingBranch.transition && pendingBranch.transition.mode === "out-in";
				let hasUpdatedAnchor = false;
				if (delayEnter) {
					const leavingHooks = activeBranch.transition;
					const afterLeave = () => {
						if (leavingHooks.afterLeave === afterLeave) {
							delete leavingHooks.afterLeave;
						}
						if (pendingId === suspense.pendingId && !suspense.isUnmounted) {
							enterDeferred(pendingBranch);
							move(
								pendingBranch,
								container2,
								anchor === initialAnchor && !hasUpdatedAnchor ? next(activeBranch) : anchor,
								0,
							);
							let hidden = false;
							if (pendingAncestor) {
								let top = container2;
								let parent;
								while ((parent = parentNode(top))) top = parent;
								hidden = top === pendingAncestor.hiddenContainer;
							}
							if (!hidden) {
								queuePostFlushCb(effects);
							}
							if (isInFallback && vnode2.ssFallback) {
								vnode2.ssFallback.el = null;
							}
						}
					};
					leavingHooks.afterLeave = afterLeave;
				}
				if (activeBranch && !suspense.isFallbackMountPending) {
					if (
						parentNode(activeBranch.el || resolveAsyncComponentPlaceholder(activeBranch)) ===
						container2
					) {
						anchor = next(activeBranch);
						hasUpdatedAnchor = true;
					}
					unmount(activeBranch, parentComponent2, suspense, true);
					if (!delayEnter && isInFallback && vnode2.ssFallback) {
						queuePostRenderEffect(() => (vnode2.ssFallback.el = null), suspense);
					}
				}
				if (!delayEnter) {
					enterDeferred(pendingBranch);
					move(pendingBranch, container2, anchor, 0);
				}
			}
			clearTimeout(suspense.timeoutTimer);
			suspense.timeoutTimer = void 0;
			suspense.isFallbackMountPending = false;
			setActiveBranch(suspense, pendingBranch);
			suspense.pendingBranch = null;
			suspense.isInFallback = false;
			let kept = 0;
			for (let i = 0; i < effects.length; i++) {
				const effect2 = effects[i];
				if (effect2.flags & 32) {
					queuePostFlushCb(effect2);
				} else {
					effects[kept++] = effect2;
				}
			}
			effects.length = kept;
			if (pendingAncestor) {
				for (let i = 0; i < effects.length; i++) {
					pendingAncestor.effects.push(effects[i]);
				}
			} else if (!delayEnter) {
				queuePostFlushCb(effects);
			}
			suspense.effects = [];
			if (isSuspensible) {
				if (
					parentSuspense &&
					parentSuspense.pendingBranch &&
					parentSuspenseId === parentSuspense.pendingId
				) {
					parentSuspenseId = void 0;
					parentSuspense.deps--;
					if (parentSuspense.deps === 0 && !sync) {
						parentSuspense.resolve();
					}
				}
			}
			triggerEvent(vnode2, "onResolve");
		},
		fallback(fallbackVNode) {
			if (suspense.isUnmounted || !suspense.pendingBranch) {
				return;
			}
			const {
				vnode: vnode2,
				activeBranch,
				parentComponent: parentComponent2,
				container: container2,
				namespace: namespace2,
			} = suspense;
			triggerEvent(vnode2, "onFallback");
			const anchor2 = next(activeBranch);
			const mountFallback = () => {
				suspense.isFallbackMountPending = false;
				if (suspense.isUnmounted || !suspense.isInFallback) {
					return;
				}
				const latestFallback = suspense.vnode.ssFallback;
				patch(
					null,
					latestFallback,
					container2,
					anchor2,
					parentComponent2,
					null,
					// fallback tree will not have suspense context
					namespace2,
					slotScopeIds,
					optimized,
				);
				setActiveBranch(suspense, latestFallback);
			};
			const delayEnter = fallbackVNode.transition && fallbackVNode.transition.mode === "out-in";
			if (delayEnter) {
				suspense.isFallbackMountPending = true;
				activeBranch.transition.afterLeave = mountFallback;
			}
			suspense.isInFallback = true;
			unmount(
				activeBranch,
				parentComponent2,
				null,
				// no suspense so unmount hooks fire now
				true,
				// shouldRemove
			);
			if (!delayEnter) {
				mountFallback();
			}
		},
		move(container2, anchor2, type) {
			suspense.activeBranch && move(suspense.activeBranch, container2, anchor2, type);
			suspense.container = container2;
		},
		next() {
			return suspense.activeBranch && next(suspense.activeBranch);
		},
		// `namespace` intentionally shadows the boundary's own: the dep must be
		// mounted with the namespace of the position it was rendered at, which can
		// differ from the boundary's (e.g. a component nested inside an <svg>).
		registerDep(instance, setupRenderEffect, optimized2, namespace2) {
			const isInPendingSuspense = !!suspense.pendingBranch;
			if (isInPendingSuspense) {
				suspense.deps++;
			}
			const hydratedEl = instance.vnode.el;
			const render2 = (asyncSetupResult) => {
				instance.asyncResolved = true;
				const { vnode: vnode2 } = instance;
				if (false) {
					pushWarningContext(vnode2);
				}
				handleSetupResult(instance, asyncSetupResult, false);
				if (hydratedEl) {
					vnode2.el = hydratedEl;
				}
				const placeholder = !hydratedEl && instance.subTree.el;
				setupRenderEffect(
					instance,
					vnode2,
					// component may have been moved before resolve.
					// if this is not a hydration, instance.subTree will be the comment
					// placeholder.
					parentNode(hydratedEl || instance.subTree.el),
					// anchor will not be used if this is hydration, so only need to
					// consider the comment placeholder case.
					hydratedEl ? null : next(instance.subTree),
					suspense,
					namespace2,
					optimized2,
				);
				if (placeholder) {
					vnode2.placeholder = null;
					remove2(placeholder);
				}
				updateHOCHostEl(instance, vnode2.el);
				if (false) {
					popWarningContext();
				}
			};
			instance.asyncDep
				.catch((err) => {
					if (instance.scope.active) {
						handleError(err, instance, 0, false, true);
					}
					return () => null;
				})
				.then((asyncSetupResult) => {
					const isPendingDep = isInPendingSuspense && suspense.pendingId === instance.suspenseId;
					if (
						suspense.isUnmounted ||
						(instance.isUnmounted && !(isPendingDep && suspense.pendingBranch))
					) {
						return;
					}
					unsetCurrentInstance();
					if (!instance.scope.active) {
						if (isPendingDep && --suspense.deps === 0) {
							suspense.resolve();
						}
						return;
					}
					if (!isPendingDep && suspense.pendingBranch) {
						const job = () => {
							if (instance.isUnmounted || suspense.isUnmounted || !instance.scope.active) {
								return;
							}
							if (suspense.pendingBranch) {
								queueEffectWithSuspense(job, suspense);
							} else {
								render2(asyncSetupResult);
							}
						};
						job.flags = 16 | 32;
						queueEffectWithSuspense(job, suspense);
						return;
					}
					render2(asyncSetupResult);
					if (isPendingDep && --suspense.deps === 0) {
						suspense.resolve();
					}
				});
		},
		unmount(parentSuspense2, doRemove) {
			suspense.isUnmounted = true;
			clearTimeout(suspense.timeoutTimer);
			suspense.timeoutTimer = void 0;
			if (parentSuspenseId !== void 0) {
				const parent = suspense.parent;
				const pendingId = parentSuspenseId;
				parentSuspenseId = void 0;
				queuePostFlushCb(() => {
					if (parent.pendingId === pendingId && !parent.isUnmounted && --parent.deps === 0) {
						parent.resolve();
					}
				});
			}
			if (suspense.activeBranch) {
				unmount(suspense.activeBranch, parentComponent, parentSuspense2, doRemove);
			}
			if (suspense.pendingBranch) {
				unmount(suspense.pendingBranch, parentComponent, suspense, doRemove);
				discardEffects(suspense);
			}
		},
	};
	return suspense;
});
/** @line 7621 */
(function Xc(e, t, n, s, r, o, i, c, l, u, f = !1) {
	let {
			p: a,
			m: g,
			um: y,
			n: m,
			o: { parentNode: b, remove: L },
		} = u,
		U,
		O = Bf(e);
	O && t && t.pendingBranch && ((U = t.pendingId), t.deps++);
	let h = e.props ? dn(e.props.timeout) : void 0,
		E = o,
		_ = {
			vnode: e,
			parent: t,
			parentComponent: n,
			namespace: i,
			container: s,
			hiddenContainer: r,
			deps: 0,
			pendingId: Ls++,
			timeout: typeof h == "number" ? h : -1,
			timeoutTimer: void 0,
			activeBranch: null,
			isFallbackMountPending: !1,
			pendingBranch: null,
			isInFallback: !f,
			isHydrating: f,
			isUnmounted: !1,
			effects: [],
			resolve(A = !1, N = !1) {
				let {
						vnode: w,
						activeBranch: V,
						pendingBranch: I,
						pendingId: P,
						effects: C,
						parentComponent: W,
						container: Y,
						isInFallback: J,
					} = _,
					F = _.parent;
				for (; F && !F.pendingBranch;) F = F.parent;
				let X = !1;
				if (_.isHydrating) _.isHydrating = !1;
				else if (!A) {
					X = V && I.transition && I.transition.mode === "out-in";
					let ce = !1;
					if (X) {
						let se = V.transition,
							ve = () => {
								if (
									(se.afterLeave === ve && delete se.afterLeave,
									P === _.pendingId && !_.isUnmounted)
								) {
									(rc(I), g(I, Y, o === E && !ce ? m(V) : o, 0));
									let ae = !1;
									if (F) {
										let Ae = Y,
											Vn;
										for (; (Vn = b(Ae));) Ae = Vn;
										ae = Ae === F.hiddenContainer;
									}
									(ae || lt(C), J && w.ssFallback && (w.ssFallback.el = null));
								}
							};
						se.afterLeave = ve;
					}
					(V &&
						!_.isFallbackMountPending &&
						(b(V.el || bn(V)) === Y && ((o = m(V)), (ce = !0)),
						y(V, W, _, !0),
						!X && J && w.ssFallback && ge(() => (w.ssFallback.el = null), _)),
						X || (rc(I), g(I, Y, o, 0)));
				}
				(clearTimeout(_.timeoutTimer),
					(_.timeoutTimer = void 0),
					(_.isFallbackMountPending = !1),
					On(_, I),
					(_.pendingBranch = null),
					(_.isInFallback = !1));
				let G = 0;
				for (let ce = 0; ce < C.length; ce++) {
					let se = C[ce];
					se.flags & 32 ? lt(se) : (C[G++] = se);
				}
				if (((C.length = G), F)) for (let ce = 0; ce < C.length; ce++) F.effects.push(C[ce]);
				else X || lt(C);
				((_.effects = []),
					O &&
						t &&
						t.pendingBranch &&
						U === t.pendingId &&
						((U = void 0), t.deps--, t.deps === 0 && !N && t.resolve()),
					es(w, "onResolve"));
			},
			fallback(A) {
				if (_.isUnmounted || !_.pendingBranch) return;
				let { vnode: N, activeBranch: w, parentComponent: V, container: I, namespace: P } = _;
				es(N, "onFallback");
				let C = m(w),
					W = () => {
						if (((_.isFallbackMountPending = !1), _.isUnmounted || !_.isInFallback)) return;
						let J = _.vnode.ssFallback;
						(a(null, J, I, C, V, null, P, c, l), On(_, J));
					},
					Y = A.transition && A.transition.mode === "out-in";
				(Y && ((_.isFallbackMountPending = !0), (w.transition.afterLeave = W)),
					(_.isInFallback = !0),
					y(w, V, null, !0),
					Y || W());
			},
			move(A, N, w) {
				(_.activeBranch && g(_.activeBranch, A, N, w), (_.container = A));
			},
			next() {
				return _.activeBranch && m(_.activeBranch);
			},
			registerDep(A, N, w, V) {
				let I = !!_.pendingBranch;
				I && _.deps++;
				let P = A.vnode.el,
					C = (W) => {
						A.asyncResolved = !0;
						let { vnode: Y } = A;
						(lo(A, W, !1), P && (Y.el = P));
						let J = !P && A.subTree.el;
						(N(A, Y, b(P || A.subTree.el), P ? null : m(A.subTree), _, V, w),
							J && ((Y.placeholder = null), L(J)),
							ur(A, Y.el));
					};
				A.asyncDep
					.catch((W) => (A.scope.active && ln(W, A, 0, !1, !0), () => null))
					.then((W) => {
						let Y = I && _.pendingId === A.suspenseId;
						if (!(_.isUnmounted || (A.isUnmounted && !(Y && _.pendingBranch)))) {
							if ((ss(), !A.scope.active)) {
								Y && --_.deps === 0 && _.resolve();
								return;
							}
							if (!Y && _.pendingBranch) {
								let J = () => {
									A.isUnmounted ||
										_.isUnmounted ||
										!A.scope.active ||
										(_.pendingBranch ? Gs(J, _) : C(W));
								};
								((J.flags = 48), Gs(J, _));
								return;
							}
							(C(W), Y && --_.deps === 0 && _.resolve());
						}
					});
			},
			unmount(A, N) {
				if (
					((_.isUnmounted = !0),
					clearTimeout(_.timeoutTimer),
					(_.timeoutTimer = void 0),
					U !== void 0)
				) {
					let w = _.parent,
						V = U;
					((U = void 0),
						lt(() => {
							w.pendingId === V && !w.isUnmounted && --w.deps === 0 && w.resolve();
						}));
				}
				(_.activeBranch && y(_.activeBranch, n, A, N),
					_.pendingBranch && (y(_.pendingBranch, n, _, N), Zc(_)));
			},
		};
	return _;
});
/** @line 7621 */
(function ik(e, t, n, r, l, i, o, s, a, u, c = !1) {
	var f;
	let d,
		p,
		{
			p: h,
			m: _,
			um: v,
			n: g,
			o: { parentNode: m, remove: y },
		} = u,
		b = null != (d = (f = e).props && f.props.suspensible) && !1 !== d;
	b && t && t.pendingBranch && ((p = t.pendingId), t.deps++);
	let S = e.props ? ee(e.props.timeout) : void 0,
		E = i,
		T = {
			vnode: e,
			parent: t,
			parentComponent: n,
			namespace: o,
			container: r,
			hiddenContainer: l,
			deps: 0,
			pendingId: ib++,
			timeout: "number" == typeof S ? S : -1,
			timeoutTimer: void 0,
			activeBranch: null,
			isFallbackMountPending: !1,
			pendingBranch: null,
			isInFallback: !c,
			isHydrating: c,
			isUnmounted: !1,
			effects: [],
			resolve(e = !1, n = !1) {
				let {
						vnode: r,
						activeBranch: l,
						pendingBranch: o,
						pendingId: s,
						effects: a,
						parentComponent: u,
						container: c,
						isInFallback: f,
					} = T,
					d = T.parent;
				for (; d && !d.pendingBranch;) d = d.parent;
				let h = !1;
				if (T.isHydrating) T.isHydrating = !1;
				else if (!e) {
					h = l && o.transition && "out-in" === o.transition.mode;
					let e = !1;
					if (h) {
						let t = l.transition,
							n = () => {
								if (
									(t.afterLeave === n && delete t.afterLeave, s === T.pendingId && !T.isUnmounted)
								) {
									(ix(o), _(o, c, i !== E || e ? i : g(l), 0));
									let t = !1;
									if (d) {
										let e,
											n = c;
										for (; (e = m(n));) n = e;
										t = n === d.hiddenContainer;
									}
									(t || nS(a), f && r.ssFallback && (r.ssFallback.el = null));
								}
							};
						t.afterLeave = n;
					}
					(l &&
						!T.isFallbackMountPending &&
						(m(l.el || im(l)) === c && ((i = g(l)), (e = !0)),
						v(l, u, T, !0),
						!h && f && r.ssFallback && ia(() => (r.ssFallback.el = null), T)),
						h || (ix(o), _(o, c, i, 0)));
				}
				(clearTimeout(T.timeoutTimer),
					(T.timeoutTimer = void 0),
					(T.isFallbackMountPending = !1),
					iA(T, o),
					(T.pendingBranch = null),
					(T.isInFallback = !1));
				let y = 0;
				for (let e = 0; e < a.length; e++) {
					let t = a[e];
					32 & t.flags ? nS(t) : (a[y++] = t);
				}
				if (((a.length = y), d)) for (let e = 0; e < a.length; e++) d.effects.push(a[e]);
				else h || nS(a);
				((T.effects = []),
					b &&
						t &&
						t.pendingBranch &&
						p === t.pendingId &&
						((p = void 0), t.deps--, 0 !== t.deps || n || t.resolve()),
					iT(r, "onResolve"));
			},
			fallback(e) {
				if (T.isUnmounted || !T.pendingBranch) return;
				let { vnode: t, activeBranch: n, parentComponent: r, container: l, namespace: i } = T;
				iT(t, "onFallback");
				let o = g(n),
					u = () => {
						if (((T.isFallbackMountPending = !1), T.isUnmounted || !T.isInFallback)) return;
						let e = T.vnode.ssFallback;
						(h(null, e, l, o, r, null, i, s, a), iA(T, e));
					},
					c = e.transition && "out-in" === e.transition.mode;
				(c && ((T.isFallbackMountPending = !0), (n.transition.afterLeave = u)),
					(T.isInFallback = !0),
					v(n, r, null, !0),
					c || u());
			},
			move(e, t, n) {
				(T.activeBranch && _(T.activeBranch, e, t, n), (T.container = e));
			},
			next: () => T.activeBranch && g(T.activeBranch),
			registerDep(e, t, n, r) {
				let l = !!T.pendingBranch;
				l && T.deps++;
				let i = e.vnode.el,
					o = (l) => {
						e.asyncResolved = !0;
						let { vnode: o } = e;
						(oo(e, l, !1), i && (o.el = i));
						let s = !i && e.subTree.el;
						(t(e, o, m(i || e.subTree.el), i ? null : g(e.subTree), T, r, n),
							s && ((o.placeholder = null), y(s)),
							l8(e, o.el));
					};
				e.asyncDep
					.catch((t) => (e.scope.active && nc(t, e, 0, !1, !0), () => null))
					.then((t) => {
						let n = l && T.pendingId === e.suspenseId;
						if (!T.isUnmounted && (!e.isUnmounted || (n && T.pendingBranch))) {
							if ((on(), !e.scope.active)) {
								n && 0 == --T.deps && T.resolve();
								return;
							}
							if (!n && T.pendingBranch) {
								let n = () => {
									e.isUnmounted ||
										T.isUnmounted ||
										!e.scope.active ||
										(T.pendingBranch ? iw(n, T) : o(t));
								};
								((n.flags = 48), iw(n, T));
								return;
							}
							(o(t), n && 0 == --T.deps && T.resolve());
						}
					});
			},
			unmount(e, t) {
				if (
					((T.isUnmounted = !0),
					clearTimeout(T.timeoutTimer),
					(T.timeoutTimer = void 0),
					void 0 !== p)
				) {
					let e = T.parent,
						t = p;
					((p = void 0),
						nS(() => {
							e.pendingId !== t || e.isUnmounted || 0 != --e.deps || e.resolve();
						}));
				}
				(T.activeBranch && v(T.activeBranch, n, e, t),
					T.pendingBranch && (v(T.pendingBranch, n, T, t), iC(T)));
			},
		};
	return T;
});
/** @line 7666 */
({
	method(resume = false, sync = false) {
		if (false) {
			if (!resume && !suspense.pendingBranch) {
				throw new Error(`suspense.resolve() is called without a pending branch.`);
			}
			if (suspense.isUnmounted) {
				throw new Error(`suspense.resolve() is called on an already unmounted suspense boundary.`);
			}
		}
		const {
			vnode: vnode2,
			activeBranch,
			pendingBranch,
			pendingId,
			effects,
			parentComponent: parentComponent2,
			container: container2,
			isInFallback,
		} = suspense;
		let pendingAncestor = suspense.parent;
		while (pendingAncestor && !pendingAncestor.pendingBranch) {
			pendingAncestor = pendingAncestor.parent;
		}
		let delayEnter = false;
		if (suspense.isHydrating) {
			suspense.isHydrating = false;
		} else if (!resume) {
			delayEnter =
				activeBranch && pendingBranch.transition && pendingBranch.transition.mode === "out-in";
			let hasUpdatedAnchor = false;
			if (delayEnter) {
				const leavingHooks = activeBranch.transition;
				const afterLeave = () => {
					if (leavingHooks.afterLeave === afterLeave) {
						delete leavingHooks.afterLeave;
					}
					if (pendingId === suspense.pendingId && !suspense.isUnmounted) {
						enterDeferred(pendingBranch);
						move(
							pendingBranch,
							container2,
							anchor === initialAnchor && !hasUpdatedAnchor ? next(activeBranch) : anchor,
							0,
						);
						let hidden = false;
						if (pendingAncestor) {
							let top = container2;
							let parent;
							while ((parent = parentNode(top))) top = parent;
							hidden = top === pendingAncestor.hiddenContainer;
						}
						if (!hidden) {
							queuePostFlushCb(effects);
						}
						if (isInFallback && vnode2.ssFallback) {
							vnode2.ssFallback.el = null;
						}
					}
				};
				leavingHooks.afterLeave = afterLeave;
			}
			if (activeBranch && !suspense.isFallbackMountPending) {
				if (
					parentNode(activeBranch.el || resolveAsyncComponentPlaceholder(activeBranch)) ===
					container2
				) {
					anchor = next(activeBranch);
					hasUpdatedAnchor = true;
				}
				unmount(activeBranch, parentComponent2, suspense, true);
				if (!delayEnter && isInFallback && vnode2.ssFallback) {
					queuePostRenderEffect(() => (vnode2.ssFallback.el = null), suspense);
				}
			}
			if (!delayEnter) {
				enterDeferred(pendingBranch);
				move(pendingBranch, container2, anchor, 0);
			}
		}
		clearTimeout(suspense.timeoutTimer);
		suspense.timeoutTimer = void 0;
		suspense.isFallbackMountPending = false;
		setActiveBranch(suspense, pendingBranch);
		suspense.pendingBranch = null;
		suspense.isInFallback = false;
		let kept = 0;
		for (let i = 0; i < effects.length; i++) {
			const effect2 = effects[i];
			if (effect2.flags & 32) {
				queuePostFlushCb(effect2);
			} else {
				effects[kept++] = effect2;
			}
		}
		effects.length = kept;
		if (pendingAncestor) {
			for (let i = 0; i < effects.length; i++) {
				pendingAncestor.effects.push(effects[i]);
			}
		} else if (!delayEnter) {
			queuePostFlushCb(effects);
		}
		suspense.effects = [];
		if (isSuspensible) {
			if (
				parentSuspense &&
				parentSuspense.pendingBranch &&
				parentSuspenseId === parentSuspense.pendingId
			) {
				parentSuspenseId = void 0;
				parentSuspense.deps--;
				if (parentSuspense.deps === 0 && !sync) {
					parentSuspense.resolve();
				}
			}
		}
		triggerEvent(vnode2, "onResolve");
	},
});
/** @line 7666 */
({
	method(A = !1, N = !1) {
		let {
				vnode: w,
				activeBranch: V,
				pendingBranch: I,
				pendingId: P,
				effects: C,
				parentComponent: W,
				container: Y,
				isInFallback: J,
			} = _,
			F = _.parent;
		for (; F && !F.pendingBranch;) F = F.parent;
		let X = !1;
		if (_.isHydrating) _.isHydrating = !1;
		else if (!A) {
			X = V && I.transition && I.transition.mode === "out-in";
			let ce = !1;
			if (X) {
				let se = V.transition,
					ve = () => {
						if (
							(se.afterLeave === ve && delete se.afterLeave, P === _.pendingId && !_.isUnmounted)
						) {
							(rc(I), g(I, Y, o === E && !ce ? m(V) : o, 0));
							let ae = !1;
							if (F) {
								let Ae = Y,
									Vn;
								for (; (Vn = b(Ae));) Ae = Vn;
								ae = Ae === F.hiddenContainer;
							}
							(ae || lt(C), J && w.ssFallback && (w.ssFallback.el = null));
						}
					};
				se.afterLeave = ve;
			}
			(V &&
				!_.isFallbackMountPending &&
				(b(V.el || bn(V)) === Y && ((o = m(V)), (ce = !0)),
				y(V, W, _, !0),
				!X && J && w.ssFallback && ge(() => (w.ssFallback.el = null), _)),
				X || (rc(I), g(I, Y, o, 0)));
		}
		(clearTimeout(_.timeoutTimer),
			(_.timeoutTimer = void 0),
			(_.isFallbackMountPending = !1),
			On(_, I),
			(_.pendingBranch = null),
			(_.isInFallback = !1));
		let G = 0;
		for (let ce = 0; ce < C.length; ce++) {
			let se = C[ce];
			se.flags & 32 ? lt(se) : (C[G++] = se);
		}
		if (((C.length = G), F)) for (let ce = 0; ce < C.length; ce++) F.effects.push(C[ce]);
		else X || lt(C);
		((_.effects = []),
			O &&
				t &&
				t.pendingBranch &&
				U === t.pendingId &&
				((U = void 0), t.deps--, t.deps === 0 && !N && t.resolve()),
			es(w, "onResolve"));
	},
});
/** @line 7666 */
({
	method(e = !1, n = !1) {
		let {
				vnode: r,
				activeBranch: l,
				pendingBranch: o,
				pendingId: s,
				effects: a,
				parentComponent: u,
				container: c,
				isInFallback: f,
			} = T,
			d = T.parent;
		for (; d && !d.pendingBranch;) d = d.parent;
		let h = !1;
		if (T.isHydrating) T.isHydrating = !1;
		else if (!e) {
			h = l && o.transition && "out-in" === o.transition.mode;
			let e = !1;
			if (h) {
				let t = l.transition,
					n = () => {
						if ((t.afterLeave === n && delete t.afterLeave, s === T.pendingId && !T.isUnmounted)) {
							(ix(o), _(o, c, i !== E || e ? i : g(l), 0));
							let t = !1;
							if (d) {
								let e,
									n = c;
								for (; (e = m(n));) n = e;
								t = n === d.hiddenContainer;
							}
							(t || nS(a), f && r.ssFallback && (r.ssFallback.el = null));
						}
					};
				t.afterLeave = n;
			}
			(l &&
				!T.isFallbackMountPending &&
				(m(l.el || im(l)) === c && ((i = g(l)), (e = !0)),
				v(l, u, T, !0),
				!h && f && r.ssFallback && ia(() => (r.ssFallback.el = null), T)),
				h || (ix(o), _(o, c, i, 0)));
		}
		(clearTimeout(T.timeoutTimer),
			(T.timeoutTimer = void 0),
			(T.isFallbackMountPending = !1),
			iA(T, o),
			(T.pendingBranch = null),
			(T.isInFallback = !1));
		let y = 0;
		for (let e = 0; e < a.length; e++) {
			let t = a[e];
			32 & t.flags ? nS(t) : (a[y++] = t);
		}
		if (((a.length = y), d)) for (let e = 0; e < a.length; e++) d.effects.push(a[e]);
		else h || nS(a);
		((T.effects = []),
			b &&
				t &&
				t.pendingBranch &&
				p === t.pendingId &&
				((p = void 0), t.deps--, 0 !== t.deps || n || t.resolve()),
			iT(r, "onResolve"));
	},
});
/** @line 7701 */
() => {
	if (leavingHooks.afterLeave === afterLeave) {
		delete leavingHooks.afterLeave;
	}
	if (pendingId === suspense.pendingId && !suspense.isUnmounted) {
		enterDeferred(pendingBranch);
		move(
			pendingBranch,
			container2,
			anchor === initialAnchor && !hasUpdatedAnchor ? next(activeBranch) : anchor,
			0,
		);
		let hidden = false;
		if (pendingAncestor) {
			let top = container2;
			let parent;
			while ((parent = parentNode(top))) top = parent;
			hidden = top === pendingAncestor.hiddenContainer;
		}
		if (!hidden) {
			queuePostFlushCb(effects);
		}
		if (isInFallback && vnode2.ssFallback) {
			vnode2.ssFallback.el = null;
		}
	}
};
/** @line 7701 */
() => {
	if ((se.afterLeave === ve && delete se.afterLeave, P === _.pendingId && !_.isUnmounted)) {
		(rc(I), g(I, Y, o === E && !ce ? m(V) : o, 0));
		let ae = !1;
		if (F) {
			let Ae = Y,
				Vn;
			for (; (Vn = b(Ae));) Ae = Vn;
			ae = Ae === F.hiddenContainer;
		}
		(ae || lt(C), J && w.ssFallback && (w.ssFallback.el = null));
	}
};
/** @line 7701 */
() => {
	if ((t.afterLeave === n && delete t.afterLeave, s === T.pendingId && !T.isUnmounted)) {
		(ix(o), _(o, c, i !== E || e ? i : g(l), 0));
		let t = !1;
		if (d) {
			let e,
				n = c;
			for (; (e = m(n));) n = e;
			t = n === d.hiddenContainer;
		}
		(t || nS(a), f && r.ssFallback && (r.ssFallback.el = null));
	}
};
/** @line 7782 */
({
	method(fallbackVNode) {
		if (suspense.isUnmounted || !suspense.pendingBranch) {
			return;
		}
		const {
			vnode: vnode2,
			activeBranch,
			parentComponent: parentComponent2,
			container: container2,
			namespace: namespace2,
		} = suspense;
		triggerEvent(vnode2, "onFallback");
		const anchor2 = next(activeBranch);
		const mountFallback = () => {
			suspense.isFallbackMountPending = false;
			if (suspense.isUnmounted || !suspense.isInFallback) {
				return;
			}
			const latestFallback = suspense.vnode.ssFallback;
			patch(
				null,
				latestFallback,
				container2,
				anchor2,
				parentComponent2,
				null,
				// fallback tree will not have suspense context
				namespace2,
				slotScopeIds,
				optimized,
			);
			setActiveBranch(suspense, latestFallback);
		};
		const delayEnter = fallbackVNode.transition && fallbackVNode.transition.mode === "out-in";
		if (delayEnter) {
			suspense.isFallbackMountPending = true;
			activeBranch.transition.afterLeave = mountFallback;
		}
		suspense.isInFallback = true;
		unmount(
			activeBranch,
			parentComponent2,
			null,
			// no suspense so unmount hooks fire now
			true,
			// shouldRemove
		);
		if (!delayEnter) {
			mountFallback();
		}
	},
});
/** @line 7782 */
({
	method(A) {
		if (_.isUnmounted || !_.pendingBranch) return;
		let { vnode: N, activeBranch: w, parentComponent: V, container: I, namespace: P } = _;
		es(N, "onFallback");
		let C = m(w),
			W = () => {
				if (((_.isFallbackMountPending = !1), _.isUnmounted || !_.isInFallback)) return;
				let J = _.vnode.ssFallback;
				(a(null, J, I, C, V, null, P, c, l), On(_, J));
			},
			Y = A.transition && A.transition.mode === "out-in";
		(Y && ((_.isFallbackMountPending = !0), (w.transition.afterLeave = W)),
			(_.isInFallback = !0),
			y(w, V, null, !0),
			Y || W());
	},
});
/** @line 7782 */
({
	method(e) {
		if (T.isUnmounted || !T.pendingBranch) return;
		let { vnode: t, activeBranch: n, parentComponent: r, container: l, namespace: i } = T;
		iT(t, "onFallback");
		let o = g(n),
			u = () => {
				if (((T.isFallbackMountPending = !1), T.isUnmounted || !T.isInFallback)) return;
				let e = T.vnode.ssFallback;
				(h(null, e, l, o, r, null, i, s, a), iA(T, e));
			},
			c = e.transition && "out-in" === e.transition.mode;
		(c && ((T.isFallbackMountPending = !0), (n.transition.afterLeave = u)),
			(T.isInFallback = !0),
			v(n, r, null, !0),
			c || u());
	},
});
/** @line 7789 */
() => {
	suspense.isFallbackMountPending = false;
	if (suspense.isUnmounted || !suspense.isInFallback) {
		return;
	}
	const latestFallback = suspense.vnode.ssFallback;
	patch(
		null,
		latestFallback,
		container2,
		anchor2,
		parentComponent2,
		null,
		// fallback tree will not have suspense context
		namespace2,
		slotScopeIds,
		optimized,
	);
	setActiveBranch(suspense, latestFallback);
};
/** @line 7789 */
() => {
	if (((_.isFallbackMountPending = !1), _.isUnmounted || !_.isInFallback)) return;
	let J = _.vnode.ssFallback;
	(a(null, J, I, C, V, null, P, c, l), On(_, J));
};
/** @line 7837 */
({
	method(instance, setupRenderEffect, optimized2, namespace2) {
		const isInPendingSuspense = !!suspense.pendingBranch;
		if (isInPendingSuspense) {
			suspense.deps++;
		}
		const hydratedEl = instance.vnode.el;
		const render2 = (asyncSetupResult) => {
			instance.asyncResolved = true;
			const { vnode: vnode2 } = instance;
			if (false) {
				pushWarningContext(vnode2);
			}
			handleSetupResult(instance, asyncSetupResult, false);
			if (hydratedEl) {
				vnode2.el = hydratedEl;
			}
			const placeholder = !hydratedEl && instance.subTree.el;
			setupRenderEffect(
				instance,
				vnode2,
				// component may have been moved before resolve.
				// if this is not a hydration, instance.subTree will be the comment
				// placeholder.
				parentNode(hydratedEl || instance.subTree.el),
				// anchor will not be used if this is hydration, so only need to
				// consider the comment placeholder case.
				hydratedEl ? null : next(instance.subTree),
				suspense,
				namespace2,
				optimized2,
			);
			if (placeholder) {
				vnode2.placeholder = null;
				remove2(placeholder);
			}
			updateHOCHostEl(instance, vnode2.el);
			if (false) {
				popWarningContext();
			}
		};
		instance.asyncDep
			.catch((err) => {
				if (instance.scope.active) {
					handleError(err, instance, 0, false, true);
				}
				return () => null;
			})
			.then((asyncSetupResult) => {
				const isPendingDep = isInPendingSuspense && suspense.pendingId === instance.suspenseId;
				if (
					suspense.isUnmounted ||
					(instance.isUnmounted && !(isPendingDep && suspense.pendingBranch))
				) {
					return;
				}
				unsetCurrentInstance();
				if (!instance.scope.active) {
					if (isPendingDep && --suspense.deps === 0) {
						suspense.resolve();
					}
					return;
				}
				if (!isPendingDep && suspense.pendingBranch) {
					const job = () => {
						if (instance.isUnmounted || suspense.isUnmounted || !instance.scope.active) {
							return;
						}
						if (suspense.pendingBranch) {
							queueEffectWithSuspense(job, suspense);
						} else {
							render2(asyncSetupResult);
						}
					};
					job.flags = 16 | 32;
					queueEffectWithSuspense(job, suspense);
					return;
				}
				render2(asyncSetupResult);
				if (isPendingDep && --suspense.deps === 0) {
					suspense.resolve();
				}
			});
	},
});
/** @line 7837 */
({
	method(A, N, w, V) {
		let I = !!_.pendingBranch;
		I && _.deps++;
		let P = A.vnode.el,
			C = (W) => {
				A.asyncResolved = !0;
				let { vnode: Y } = A;
				(lo(A, W, !1), P && (Y.el = P));
				let J = !P && A.subTree.el;
				(N(A, Y, b(P || A.subTree.el), P ? null : m(A.subTree), _, V, w),
					J && ((Y.placeholder = null), L(J)),
					ur(A, Y.el));
			};
		A.asyncDep
			.catch((W) => (A.scope.active && ln(W, A, 0, !1, !0), () => null))
			.then((W) => {
				let Y = I && _.pendingId === A.suspenseId;
				if (!(_.isUnmounted || (A.isUnmounted && !(Y && _.pendingBranch)))) {
					if ((ss(), !A.scope.active)) {
						Y && --_.deps === 0 && _.resolve();
						return;
					}
					if (!Y && _.pendingBranch) {
						let J = () => {
							A.isUnmounted ||
								_.isUnmounted ||
								!A.scope.active ||
								(_.pendingBranch ? Gs(J, _) : C(W));
						};
						((J.flags = 48), Gs(J, _));
						return;
					}
					(C(W), Y && --_.deps === 0 && _.resolve());
				}
			});
	},
});
/** @line 7837 */
({
	method(e, t, n, r) {
		let l = !!T.pendingBranch;
		l && T.deps++;
		let i = e.vnode.el,
			o = (l) => {
				e.asyncResolved = !0;
				let { vnode: o } = e;
				(oo(e, l, !1), i && (o.el = i));
				let s = !i && e.subTree.el;
				(t(e, o, m(i || e.subTree.el), i ? null : g(e.subTree), T, r, n),
					s && ((o.placeholder = null), y(s)),
					l8(e, o.el));
			};
		e.asyncDep
			.catch((t) => (e.scope.active && nc(t, e, 0, !1, !0), () => null))
			.then((t) => {
				let n = l && T.pendingId === e.suspenseId;
				if (!T.isUnmounted && (!e.isUnmounted || (n && T.pendingBranch))) {
					if ((on(), !e.scope.active)) {
						n && 0 == --T.deps && T.resolve();
						return;
					}
					if (!n && T.pendingBranch) {
						let n = () => {
							e.isUnmounted ||
								T.isUnmounted ||
								!e.scope.active ||
								(T.pendingBranch ? iw(n, T) : o(t));
						};
						((n.flags = 48), iw(n, T));
						return;
					}
					(o(t), n && 0 == --T.deps && T.resolve());
				}
			});
	},
});
/** @line 7843 */
(asyncSetupResult) => {
	instance.asyncResolved = true;
	const { vnode: vnode2 } = instance;
	if (false) {
		pushWarningContext(vnode2);
	}
	handleSetupResult(instance, asyncSetupResult, false);
	if (hydratedEl) {
		vnode2.el = hydratedEl;
	}
	const placeholder = !hydratedEl && instance.subTree.el;
	setupRenderEffect(
		instance,
		vnode2,
		// component may have been moved before resolve.
		// if this is not a hydration, instance.subTree will be the comment
		// placeholder.
		parentNode(hydratedEl || instance.subTree.el),
		// anchor will not be used if this is hydration, so only need to
		// consider the comment placeholder case.
		hydratedEl ? null : next(instance.subTree),
		suspense,
		namespace2,
		optimized2,
	);
	if (placeholder) {
		vnode2.placeholder = null;
		remove2(placeholder);
	}
	updateHOCHostEl(instance, vnode2.el);
	if (false) {
		popWarningContext();
	}
};
/** @line 7843 */
(W) => {
	A.asyncResolved = !0;
	let { vnode: Y } = A;
	(lo(A, W, !1), P && (Y.el = P));
	let J = !P && A.subTree.el;
	(N(A, Y, b(P || A.subTree.el), P ? null : m(A.subTree), _, V, w),
		J && ((Y.placeholder = null), L(J)),
		ur(A, Y.el));
};
/** @line 7882 */
(asyncSetupResult) => {
	const isPendingDep = isInPendingSuspense && suspense.pendingId === instance.suspenseId;
	if (suspense.isUnmounted || (instance.isUnmounted && !(isPendingDep && suspense.pendingBranch))) {
		return;
	}
	unsetCurrentInstance();
	if (!instance.scope.active) {
		if (isPendingDep && --suspense.deps === 0) {
			suspense.resolve();
		}
		return;
	}
	if (!isPendingDep && suspense.pendingBranch) {
		const job = () => {
			if (instance.isUnmounted || suspense.isUnmounted || !instance.scope.active) {
				return;
			}
			if (suspense.pendingBranch) {
				queueEffectWithSuspense(job, suspense);
			} else {
				render2(asyncSetupResult);
			}
		};
		job.flags = 16 | 32;
		queueEffectWithSuspense(job, suspense);
		return;
	}
	render2(asyncSetupResult);
	if (isPendingDep && --suspense.deps === 0) {
		suspense.resolve();
	}
};
/** @line 7882 */
(W) => {
	let Y = I && _.pendingId === A.suspenseId;
	if (!(_.isUnmounted || (A.isUnmounted && !(Y && _.pendingBranch)))) {
		if ((ss(), !A.scope.active)) {
			Y && --_.deps === 0 && _.resolve();
			return;
		}
		if (!Y && _.pendingBranch) {
			let J = () => {
				A.isUnmounted || _.isUnmounted || !A.scope.active || (_.pendingBranch ? Gs(J, _) : C(W));
			};
			((J.flags = 48), Gs(J, _));
			return;
		}
		(C(W), Y && --_.deps === 0 && _.resolve());
	}
};
/** @line 7882 */
(t) => {
	let n = l && T.pendingId === e.suspenseId;
	if (!T.isUnmounted && (!e.isUnmounted || (n && T.pendingBranch))) {
		if ((on(), !e.scope.active)) {
			n && 0 == --T.deps && T.resolve();
			return;
		}
		if (!n && T.pendingBranch) {
			let n = () => {
				e.isUnmounted || T.isUnmounted || !e.scope.active || (T.pendingBranch ? iw(n, T) : o(t));
			};
			((n.flags = 48), iw(n, T));
			return;
		}
		(o(t), n && 0 == --T.deps && T.resolve());
	}
};
/** @line 7895 */
() => {
	if (instance.isUnmounted || suspense.isUnmounted || !instance.scope.active) {
		return;
	}
	if (suspense.pendingBranch) {
		queueEffectWithSuspense(job, suspense);
	} else {
		render2(asyncSetupResult);
	}
};
/** @line 7915 */
({
	method(parentSuspense2, doRemove) {
		suspense.isUnmounted = true;
		clearTimeout(suspense.timeoutTimer);
		suspense.timeoutTimer = void 0;
		if (parentSuspenseId !== void 0) {
			const parent = suspense.parent;
			const pendingId = parentSuspenseId;
			parentSuspenseId = void 0;
			queuePostFlushCb(() => {
				if (parent.pendingId === pendingId && !parent.isUnmounted && --parent.deps === 0) {
					parent.resolve();
				}
			});
		}
		if (suspense.activeBranch) {
			unmount(suspense.activeBranch, parentComponent, parentSuspense2, doRemove);
		}
		if (suspense.pendingBranch) {
			unmount(suspense.pendingBranch, parentComponent, suspense, doRemove);
			discardEffects(suspense);
		}
	},
});
/** @line 7915 */
({
	method(A, N) {
		if (
			((_.isUnmounted = !0), clearTimeout(_.timeoutTimer), (_.timeoutTimer = void 0), U !== void 0)
		) {
			let w = _.parent,
				V = U;
			((U = void 0),
				lt(() => {
					w.pendingId === V && !w.isUnmounted && --w.deps === 0 && w.resolve();
				}));
		}
		(_.activeBranch && y(_.activeBranch, n, A, N),
			_.pendingBranch && (y(_.pendingBranch, n, _, N), Zc(_)));
	},
});
/** @line 7915 */
({
	method(e, t) {
		if (
			((T.isUnmounted = !0), clearTimeout(T.timeoutTimer), (T.timeoutTimer = void 0), void 0 !== p)
		) {
			let e = T.parent,
				t = p;
			((p = void 0),
				nS(() => {
					e.pendingId !== t || e.isUnmounted || 0 != --e.deps || e.resolve();
				}));
		}
		(T.activeBranch && v(T.activeBranch, n, e, t),
			T.pendingBranch && (v(T.pendingBranch, n, T, t), iC(T)));
	},
});
/** @line 7945 */
(function hydrateSuspense(
	node,
	vnode,
	parentComponent,
	parentSuspense,
	namespace,
	slotScopeIds,
	optimized,
	rendererInternals,
	hydrateNode,
) {
	const suspense = (vnode.suspense = createSuspenseBoundary(
		vnode,
		parentSuspense,
		parentComponent,
		node.parentNode,
		// eslint-disable-next-line no-restricted-globals
		document.createElement("div"),
		null,
		namespace,
		slotScopeIds,
		optimized,
		rendererInternals,
		true,
	));
	const result = hydrateNode(
		node,
		(suspense.pendingBranch = vnode.ssContent),
		parentComponent,
		suspense,
		slotScopeIds,
		optimized,
	);
	if (suspense.deps === 0) {
		suspense.resolve(false, true);
	}
	return result;
});
/** @line 7945 */
(function Uf(e, t, n, s, r, o, i, c, l) {
	let u = (t.suspense = Xc(
			t,
			s,
			n,
			e.parentNode,
			document.createElement("div"),
			null,
			r,
			o,
			i,
			c,
			!0,
		)),
		f = l(e, (u.pendingBranch = t.ssContent), n, u, o, i);
	return (u.deps === 0 && u.resolve(!1, !0), f);
});
/** @line 7945 */
(function (e, t, n, r, l, i, o, s, a) {
	let u = (t.suspense = ik(
			t,
			r,
			n,
			e.parentNode,
			document.createElement("div"),
			null,
			l,
			i,
			o,
			s,
			!0,
		)),
		c = a(e, (u.pendingBranch = t.ssContent), n, u, i, o);
	return (0 === u.deps && u.resolve(!1, !0), c);
});
/** @line 7973 */
(function normalizeSuspenseChildren(vnode) {
	const { shapeFlag, children } = vnode;
	const isSlotChildren = shapeFlag & 32;
	vnode.ssContent = normalizeSuspenseSlot(isSlotChildren ? children.default : children);
	vnode.ssFallback = isSlotChildren
		? normalizeSuspenseSlot(children.fallback)
		: createVNode(Comment);
});
/** @line 7973 */
(function jf(e) {
	let { shapeFlag: t, children: n } = e,
		s = t & 32;
	((e.ssContent = oc(s ? n.default : n)), (e.ssFallback = s ? oc(n.fallback) : fe(he)));
});
/** @line 7973 */
(function (e) {
	let { shapeFlag: t, children: n } = e,
		r = 32 & t;
	((e.ssContent = iO(r ? n.default : n)), (e.ssFallback = r ? iO(n.fallback) : iG(iN)));
});
/** @line 7981 */
(function normalizeSuspenseSlot(s) {
	let block;
	if (isFunction(s)) {
		const trackBlock = isBlockTreeEnabled && s._c;
		if (trackBlock) {
			s._d = false;
			openBlock();
		}
		s = s();
		if (trackBlock) {
			s._d = true;
			block = currentBlock;
			closeBlock();
		}
	}
	if (isArray(s)) {
		const singleChild = filterSingleRoot(s);
		if (false) {
			warn$1(`<Suspense> slots expect a single root node.`);
		}
		s = singleChild;
	}
	s = normalizeVNode(s);
	if (block && !s.dynamicChildren) {
		s.dynamicChildren = block.filter((c) => c !== s);
	}
	return s;
});
/** @line 7981 */
(function oc(e) {
	let t;
	if (K(e)) {
		let n = rn && e._c;
		(n && ((e._d = !1), ts()), (e = e()), n && ((e._d = !0), (t = Ve), fr()));
	}
	return (
		H(e) && (e = bo(e)),
		(e = Le(e)),
		t && !e.dynamicChildren && (e.dynamicChildren = t.filter((n) => n !== e)),
		e
	);
});
/** @line 8012 */
(function discardEffects(suspense) {
	const { effects } = suspense;
	for (let i = 0; i < effects.length; i++) {
		const effect2 = effects[i];
		if (effect2.flags & 16) {
			queuePostFlushCb(effect2);
		}
	}
	effects.length = 0;
});
/** @line 8012 */
(function Zc(e) {
	let { effects: t } = e;
	for (let n = 0; n < t.length; n++) {
		let s = t[n];
		s.flags & 16 && lt(s);
	}
	t.length = 0;
});
/** @line 8012 */
(function iC(e) {
	let { effects: t } = e;
	for (let e = 0; e < t.length; e++) {
		let n = t[e];
		16 & n.flags && nS(n);
	}
	t.length = 0;
});
/** @line 8022 */
(function queueEffectWithSuspense(fn, suspense) {
	if (suspense && suspense.pendingBranch) {
		if (isArray(fn)) {
			suspense.effects.push(...fn);
		} else {
			suspense.effects.push(fn);
		}
	} else {
		queuePostFlushCb(fn);
	}
});
/** @line 8022 */
(function Gs(e, t) {
	t && t.pendingBranch ? (H(e) ? t.effects.push(...e) : t.effects.push(e)) : lt(e);
});
/** @line 8033 */
(function setActiveBranch(suspense, branch) {
	suspense.activeBranch = branch;
	const { vnode, parentComponent } = suspense;
	let el = branch.el;
	while (!el && branch.component) {
		branch = branch.component.subTree;
		el = branch.el;
	}
	vnode.el = el;
	if (parentComponent && parentComponent.subTree === vnode) {
		parentComponent.vnode.el = el;
		updateHOCHostEl(parentComponent, el);
	}
});
/** @line 8033 */
(function On(e, t) {
	e.activeBranch = t;
	let { vnode: n, parentComponent: s } = e,
		r = t.el;
	for (; !r && t.component;) ((t = t.component.subTree), (r = t.el));
	((n.el = r), s && s.subTree === n && ((s.vnode.el = r), ur(s, r)));
});
/** @line 8033 */
(function iA(e, t) {
	e.activeBranch = t;
	let { vnode: n, parentComponent: r } = e,
		l = t.el;
	for (; !l && t.component;) l = (t = t.component.subTree).el;
	((n.el = l), r && r.subTree === n && ((r.vnode.el = l), l8(r, l)));
});
/** @line 8072 */
(function setupBlock(vnode) {
	vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
	closeBlock();
	if (isBlockTreeEnabled > 0 && currentBlock) {
		currentBlock.push(vnode);
	}
	return vnode;
});
/** @line 8072 */
(function Qc(e) {
	return ((e.dynamicChildren = rn > 0 ? Ve || Tt : null), fr(), rn > 0 && Ve && Ve.push(e), e);
});
/** @line 8108 */
(function isSameVNodeType(n1, n2) {
	if (false) {
		const dirtyInstances = hmrDirtyComponents.get(n2.type);
		if (dirtyInstances && dirtyInstances.has(n1.component)) {
			n1.shapeFlag &= -257;
			n2.shapeFlag &= -513;
			return false;
		}
	}
	return n1.type === n2.type && n1.key === n2.key;
});
/** @line 8129 */
({ ref: ref2, ref_key, ref_for }) => {
	if (typeof ref2 === "number") {
		ref2 = "" + ref2;
	}
	return ref2 != null
		? isString(ref2) || isRef2(ref2) || isFunction(ref2)
			? { i: currentRenderingInstance, r: ref2, k: ref_key, f: !!ref_for }
			: ref2
		: null;
};
/** @line 8129 */
({ ref: e, ref_key: t, ref_for: n }) => (
	typeof e == "number" && (e = "" + e),
	e != null ? (ne(e) || ue(e) || K(e) ? { i: Se, r: e, k: t, f: !!n } : e) : null
);
/** @line 8129 */
({ ref: e, ref_key: t, ref_for: n }) => (
	"number" == typeof e && (e = "" + e),
	null != e ? (V(e) || tH(e) || I(e) ? { i: nD, r: e, k: t, f: !!n } : e) : null
);
/** @line 8139 */
(function createBaseVNode(
	type,
	props = null,
	children = null,
	patchFlag = 0,
	dynamicProps = null,
	shapeFlag = type === Fragment ? 0 : 1,
	isBlockNode = false,
	needFullChildrenNormalization = false,
) {
	const vnode = {
		__v_isVNode: true,
		__v_skip: true,
		type,
		props,
		key: props && normalizeKey(props),
		ref: props && normalizeRef(props),
		scopeId: currentScopeId,
		slotScopeIds: null,
		children,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag,
		patchFlag,
		dynamicProps,
		dynamicChildren: null,
		appContext: null,
		ctx: currentRenderingInstance,
	};
	if (needFullChildrenNormalization) {
		normalizeChildren(vnode, children);
		if (shapeFlag & 128) {
			type.normalize(vnode);
		}
	} else if (children) {
		vnode.shapeFlag |= isString(children) ? 8 : 16;
	}
	if (false) {
		warn$1(`VNode created with invalid key (NaN). VNode type:`, vnode.type);
	}
	if (false) {
		const overwritingProp =
			props.innerHTML != null ? "innerHTML" : props.textContent != null ? "textContent" : null;
		if (overwritingProp && hasContentChildren(vnode.children)) {
			warn$1(
				`The \`${overwritingProp}\` prop on <${vnode.type}> will override its children. Remove either the \`${overwritingProp}\` prop or the children.`,
			);
		}
	}
	if (
		isBlockTreeEnabled > 0 && // avoid a block node from tracking itself
		!isBlockNode && // has current parent block
		currentBlock && // presence of a patch flag indicates this node needs patching on updates.
		// component nodes also should always be patched, because even if the
		// component doesn't need to update, it needs to persist the instance on to
		// the next vnode so that it can be properly unmounted later.
		(vnode.patchFlag > 0 || shapeFlag & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
		// vnode should not be considered dynamic due to handler caching.
		vnode.patchFlag !== 32
	) {
		currentBlock.push(vnode);
	}
	return vnode;
});
/** @line 8139 */
(function Co(e, t = null, n = null, s = 0, r = null, o = e === de ? 0 : 1, i = !1, c = !1) {
	let l = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && el(t),
		ref: t && Fs(t),
		scopeId: tr,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: o,
		patchFlag: s,
		dynamicProps: r,
		dynamicChildren: null,
		appContext: null,
		ctx: Se,
	};
	return (
		c ? (qs(l, n), o & 128 && e.normalize(l)) : n && (l.shapeFlag |= ne(n) ? 8 : 16),
		rn > 0 && !i && Ve && (l.patchFlag > 0 || o & 6) && l.patchFlag !== 32 && Ve.push(l),
		l
	);
});
/** @line 8139 */
(function iq(e, t = null, n = null, r = 0, l = null, i = +(e !== iR), o = !1, s = !1) {
	let a = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && iK(t),
		ref: t && iY(t),
		scopeId: nM,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: i,
		patchFlag: r,
		dynamicProps: l,
		dynamicChildren: null,
		appContext: null,
		ctx: nD,
	};
	return (
		s ? (i6(a, n), 128 & i && e.normalize(a)) : n && (a.shapeFlag |= V(n) ? 8 : 16),
		iU > 0 && !o && iD && (a.patchFlag > 0 || 6 & i) && 32 !== a.patchFlag && iD.push(a),
		a
	);
});
/** @line 8207 */
(function _createVNode(
	type,
	props = null,
	children = null,
	patchFlag = 0,
	dynamicProps = null,
	isBlockNode = false,
) {
	if (!type || type === NULL_DYNAMIC_COMPONENT) {
		if (false) {
			warn$1(`Invalid vnode type when creating vnode: ${type}.`);
		}
		type = Comment;
	}
	if (isVNode(type)) {
		const cloned = cloneVNode(
			type,
			props,
			true,
			/* mergeRef: true */
		);
		if (children) {
			normalizeChildren(cloned, children);
		}
		if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
			const index = cloned.shapeFlag & 6 ? currentBlock.indexOf(type) : -1;
			if (index > -1) {
				currentBlock[index] = cloned;
			} else {
				currentBlock.push(cloned);
			}
		}
		cloned.patchFlag = -2;
		return cloned;
	}
	if (isClassComponent(type)) {
		type = type.__vccOpts;
	}
	if (props) {
		props = guardReactiveProps(props);
		let { class: klass, style } = props;
		if (klass && !isString(klass)) {
			props.class = normalizeClass(klass);
		}
		if (isObject(style)) {
			if (isProxy(style) && !isArray(style)) {
				style = extend({}, style);
			}
			props.style = normalizeStyle(style);
		}
	}
	const shapeFlag = isString(type)
		? 1
		: isSuspense(type)
			? 128
			: isTeleport(type)
				? 64
				: isObject(type)
					? 4
					: isFunction(type)
						? 2
						: 0;
	if (false) {
		type = toRaw(type);
		warn$1(
			`Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with \`markRaw\` or using \`shallowRef\` instead of \`ref\`.`,
			`
Component that was made reactive: `,
			type,
		);
	}
	return createBaseVNode(
		type,
		props,
		children,
		patchFlag,
		dynamicProps,
		shapeFlag,
		isBlockNode,
		true,
	);
});
/** @line 8207 */
(function Gf(e, t = null, n = null, s = 0, r = null, o = !1) {
	if (((!e || e === Pc) && (e = he), Nt(e))) {
		let c = at(e, t, !0);
		if ((n && qs(c, n), rn > 0 && !o && Ve)) {
			let l = c.shapeFlag & 6 ? Ve.indexOf(e) : -1;
			l > -1 ? (Ve[l] = c) : Ve.push(c);
		}
		return ((c.patchFlag = -2), c);
	}
	if ((tp(e) && (e = e.__vccOpts), t)) {
		t = tl(t);
		let { class: c, style: l } = t;
		(c && !ne(c) && (t.class = Rt(c)),
			ee(l) && (zt(l) && !H(l) && (l = te({}, l)), (t.style = At(l))));
	}
	let i = ne(e) ? 1 : Ys(e) ? 128 : nr(e) ? 64 : ee(e) ? 4 : K(e) ? 2 : 0;
	return Co(e, t, n, s, r, i, o, !0);
});
/** @line 8207 */
(function (e, t = null, n = null, r = 0, l = null, i = !1) {
	var o;
	if (((e && e !== ll) || (e = iN), iB(e))) {
		let r = iJ(e, t, !0);
		if ((n && i6(r, n), iU > 0 && !i && iD)) {
			let t = 6 & r.shapeFlag ? iD.indexOf(e) : -1;
			t > -1 ? (iD[t] = r) : iD.push(r);
		}
		return ((r.patchFlag = -2), r);
	}
	if ((I((o = e)) && "__vccOpts" in o && (e = e.__vccOpts), t)) {
		let { class: e, style: n } = (t = iX(t));
		(e && !V(e) && (t.class = ea(e)),
			M(n) && (tL(n) && !A(n) && (n = k({}, n)), (t.style = er(n))));
	}
	let s = V(e) ? 1 : iy(e) ? 128 : e.__isTeleport ? 64 : M(e) ? 4 : 2 * !!I(e);
	return iq(e, t, n, r, l, s, i, !0);
});
/** @line 8272 */
(function guardReactiveProps(props) {
	if (!props) return null;
	if (isProxy(props)) return extend({}, props);
	return isInternalObject(props) ? extend({}, props[rawAttrsKey] || props) : props;
});
/** @line 8272 */
(function tl(e) {
	return e ? (zt(e) ? te({}, e) : jc(e) ? te({}, e[fl] || e) : e) : null;
});
/** @line 8277 */
(function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
	const { props, ref: ref2, patchFlag, children, transition } = vnode;
	const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
	const cloned = {
		__v_isVNode: true,
		__v_skip: true,
		type: vnode.type,
		props: mergedProps,
		key: mergedProps && normalizeKey(mergedProps),
		ref:
			extraProps && extraProps.ref
				? // #2078 in the case of <component :is="vnode" ref="extra"/>
					// if the vnode itself already has a ref, cloneVNode will need to merge
					// the refs so the single vnode can be set on multiple refs
					mergeRef && ref2
					? isArray(ref2)
						? ref2.concat(normalizeRef(extraProps))
						: [ref2, normalizeRef(extraProps)]
					: normalizeRef(extraProps)
				: ref2,
		scopeId: vnode.scopeId,
		slotScopeIds: vnode.slotScopeIds,
		children: false ? children.map(deepCloneVNode) : children,
		target: vnode.target,
		targetStart: vnode.targetStart,
		targetAnchor: vnode.targetAnchor,
		staticCount: vnode.staticCount,
		shapeFlag: vnode.shapeFlag,
		// if the vnode is cloned with extra props, we can no longer assume its
		// existing patch flag to be reliable and need to add the FULL_PROPS flag.
		// note: preserve flag for fragments since they use the flag for children
		// fast paths only.
		patchFlag:
			extraProps && vnode.type !== Fragment ? (patchFlag === -1 ? 16 : patchFlag | 16) : patchFlag,
		dynamicProps: vnode.dynamicProps,
		dynamicChildren: vnode.dynamicChildren,
		appContext: vnode.appContext,
		dirs: vnode.dirs,
		transition,
		// These should technically only be non-null on mounted VNodes. However,
		// they *should* be copied for kept-alive vnodes. So we just always copy
		// them since them being non-null during a mount doesn't affect the logic as
		// they will simply be overwritten.
		component: vnode.component,
		suspense: vnode.suspense,
		ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
		ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
		placeholder: vnode.placeholder,
		el: vnode.el,
		anchor: vnode.anchor,
		ctx: vnode.ctx,
		ce: vnode.ce,
		cacheIndex: vnode.cacheIndex,
	};
	if (transition && cloneTransition) {
		setTransitionHooks(cloned, transition.clone(cloned));
	}
	return cloned;
});
/** @line 8277 */
(function at(e, t, n = !1, s = !1) {
	let { props: r, ref: o, patchFlag: i, children: c, transition: l } = e,
		u = t ? sl(r || {}, t) : r,
		f = {
			__v_isVNode: !0,
			__v_skip: !0,
			type: e.type,
			props: u,
			key: u && el(u),
			ref: t && t.ref ? (n && o ? (H(o) ? o.concat(Fs(t)) : [o, Fs(t)]) : Fs(t)) : o,
			scopeId: e.scopeId,
			slotScopeIds: e.slotScopeIds,
			children: c,
			target: e.target,
			targetStart: e.targetStart,
			targetAnchor: e.targetAnchor,
			staticCount: e.staticCount,
			shapeFlag: e.shapeFlag,
			patchFlag: t && e.type !== de ? (i === -1 ? 16 : i | 16) : i,
			dynamicProps: e.dynamicProps,
			dynamicChildren: e.dynamicChildren,
			appContext: e.appContext,
			dirs: e.dirs,
			transition: l,
			component: e.component,
			suspense: e.suspense,
			ssContent: e.ssContent && at(e.ssContent),
			ssFallback: e.ssFallback && at(e.ssFallback),
			placeholder: e.placeholder,
			el: e.el,
			anchor: e.anchor,
			ctx: e.ctx,
			ce: e.ce,
			cacheIndex: e.cacheIndex,
		};
	return (l && s && Je(f, l.clone(f)), f);
});
/** @line 8277 */
(function iJ(e, t, n = !1, r = !1) {
	let { props: l, ref: i, patchFlag: o, children: s, transition: a } = e,
		u = t ? i8(l || {}, t) : l,
		c = {
			__v_isVNode: !0,
			__v_skip: !0,
			type: e.type,
			props: u,
			key: u && iK(u),
			ref: t && t.ref ? (n && i ? (A(i) ? i.concat(iY(t)) : [i, iY(t)]) : iY(t)) : i,
			scopeId: e.scopeId,
			slotScopeIds: e.slotScopeIds,
			children: s,
			target: e.target,
			targetStart: e.targetStart,
			targetAnchor: e.targetAnchor,
			staticCount: e.staticCount,
			shapeFlag: e.shapeFlag,
			patchFlag: t && e.type !== iR ? (-1 === o ? 16 : 16 | o) : o,
			dynamicProps: e.dynamicProps,
			dynamicChildren: e.dynamicChildren,
			appContext: e.appContext,
			dirs: e.dirs,
			transition: a,
			component: e.component,
			suspense: e.suspense,
			ssContent: e.ssContent && iJ(e.ssContent),
			ssFallback: e.ssFallback && iJ(e.ssFallback),
			placeholder: e.placeholder,
			el: e.el,
			anchor: e.anchor,
			ctx: e.ctx,
			ce: e.ce,
			cacheIndex: e.cacheIndex,
		};
	return (a && r && rp(c, a.clone(c)), c);
});
/** @line 8351 */
(function normalizeVNode(child) {
	if (child == null || typeof child === "boolean") {
		return createVNode(Comment);
	} else if (isArray(child)) {
		return createVNode(
			Fragment,
			null,
			// #3666, avoid reference pollution when reusing vnode
			child.slice(),
		);
	} else if (isVNode(child)) {
		return cloneIfMounted(child);
	} else {
		return createVNode(Text, null, String(child));
	}
});
/** @line 8351 */
(function Le(e) {
	return e == null || typeof e == "boolean"
		? fe(he)
		: H(e)
			? fe(de, null, e.slice())
			: Nt(e)
				? et(e)
				: fe(yt, null, String(e));
});
/** @line 8351 */
(function i1(e) {
	return null == e || "boolean" == typeof e
		? iG(iN)
		: A(e)
			? iG(iR, null, e.slice())
			: iB(e)
				? i2(e)
				: iG(iP, null, String(e));
});
/** @line 8370 */
(function normalizeChildren(vnode, children) {
	let type = 0;
	const { shapeFlag } = vnode;
	if (children == null) {
		children = null;
	} else if (isArray(children)) {
		type = 16;
	} else if (typeof children === "object") {
		if (shapeFlag & (1 | 64)) {
			const slot = children.default;
			if (slot) {
				slot._c && (slot._d = false);
				normalizeChildren(vnode, slot());
				slot._c && (slot._d = true);
			}
			return;
		} else {
			type = 32;
			const slotFlag = children._;
			if (!slotFlag && !isInternalObject(children)) {
				children._ctx = currentRenderingInstance;
			} else if (slotFlag === 3 && currentRenderingInstance) {
				if (currentRenderingInstance.slots._ === 1) {
					children._ = 1;
				} else {
					children._ = 2;
					vnode.patchFlag |= 1024;
				}
			}
		}
	} else if (isFunction(children)) {
		if (shapeFlag & (1 | 64)) {
			normalizeChildren(vnode, { default: children });
			return;
		}
		children = { default: children, _ctx: currentRenderingInstance };
		type = 32;
	} else {
		children = String(children);
		if (shapeFlag & 64) {
			type = 16;
			children = [createTextVNode(children)];
		} else {
			type = 8;
		}
	}
	vnode.children = children;
	vnode.shapeFlag |= type;
});
/** @line 8370 */
(function qs(e, t) {
	let n = 0,
		{ shapeFlag: s } = e;
	if (t == null) t = null;
	else if (H(t)) n = 16;
	else if (typeof t == "object")
		if (s & 65) {
			let r = t.default;
			r && (r._c && (r._d = !1), qs(e, r()), r._c && (r._d = !0));
			return;
		} else {
			n = 32;
			let r = t._;
			!r && !jc(t)
				? (t._ctx = Se)
				: r === 3 && Se && (Se.slots._ === 1 ? (t._ = 1) : ((t._ = 2), (e.patchFlag |= 1024)));
		}
	else if (K(t)) {
		if (s & 65) {
			qs(e, { default: t });
			return;
		}
		((t = { default: t, _ctx: Se }), (n = 32));
	} else ((t = String(t)), s & 64 ? ((n = 16), (t = [Vo(t)])) : (n = 8));
	((e.children = t), (e.shapeFlag |= n));
});
/** @line 8370 */
(function i6(e, t) {
	let n = 0,
		{ shapeFlag: r } = e;
	if (null == t) t = null;
	else if (A(t)) n = 16;
	else if ("object" == typeof t)
		if (65 & r) {
			let n = t.default;
			n && (n._c && (n._d = !1), i6(e, n()), n._c && (n._d = !0));
			return;
		} else {
			n = 32;
			let r = t._;
			r || l4(t)
				? 3 === r && nD && (1 === nD.slots._ ? (t._ = 1) : ((t._ = 2), (e.patchFlag |= 1024)))
				: (t._ctx = nD);
		}
	else if (I(t)) {
		if (65 & r) return void i6(e, { default: t });
		((t = { default: t, _ctx: nD }), (n = 32));
	} else ((t = String(t)), 64 & r ? ((n = 16), (t = [iZ(t)])) : (n = 8));
	((e.children = t), (e.shapeFlag |= n));
});
/** @line 8419 */
(function mergeProps(...args) {
	const ret = {};
	for (let i = 0; i < args.length; i++) {
		const toMerge = args[i];
		for (const key in toMerge) {
			if (key === "class") {
				if (ret.class !== toMerge.class) {
					ret.class = normalizeClass([ret.class, toMerge.class]);
				}
			} else if (key === "style") {
				ret.style = normalizeStyle([ret.style, toMerge.style]);
			} else if (isOn(key)) {
				const existing = ret[key];
				const incoming = toMerge[key];
				if (
					incoming &&
					existing !== incoming &&
					!(isArray(existing) && existing.includes(incoming))
				) {
					ret[key] = existing ? [].concat(existing, incoming) : incoming;
				} else if (
					incoming == null &&
					existing == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
					// the model listener.
					!isModelListener(key)
				) {
					ret[key] = incoming;
				}
			} else if (key !== "") {
				ret[key] = toMerge[key];
			}
		}
	}
	return ret;
});
/** @line 8419 */
(function sl(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let s = e[n];
		for (let r in s)
			if (r === "class") t.class !== s.class && (t.class = Rt([t.class, s.class]));
			else if (r === "style") t.style = At([t.style, s.style]);
			else if (jt(r)) {
				let o = t[r],
					i = s[r];
				i && o !== i && !(H(o) && o.includes(i))
					? (t[r] = o ? [].concat(o, i) : i)
					: i == null && o == null && !fn(r) && (t[r] = i);
			} else r !== "" && (t[r] = s[r]);
	}
	return t;
});
/** @line 8419 */
(function i8(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r)
			if ("class" === e) t.class !== r.class && (t.class = ea([t.class, r.class]));
			else if ("style" === e) t.style = er([t.style, r.style]);
			else if (T(e)) {
				let n = t[e],
					l = r[e];
				l && n !== l && !(A(n) && n.includes(l))
					? (t[e] = n ? [].concat(n, l) : l)
					: null != l || null != n || x(e) || (t[e] = l);
			} else "" !== e && (t[e] = r[e]);
	}
	return t;
});
/** @line 8459 */
(function createComponentInstance(vnode, parent, suspense) {
	const type = vnode.type;
	const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
	const instance = {
		uid: uid++,
		vnode,
		type,
		parent,
		appContext,
		root: null,
		// to be immediately set
		next: null,
		subTree: null,
		// will be set synchronously right after creation
		effect: null,
		update: null,
		// will be set synchronously right after creation
		job: null,
		scope: new EffectScope(
			true,
			/* detached */
		),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: parent ? parent.provides : Object.create(appContext.provides),
		ids: parent ? parent.ids : ["", 0, 0],
		accessCache: null,
		renderCache: [],
		// local resolved assets
		components: null,
		directives: null,
		// resolved props and emits options
		propsOptions: normalizePropsOptions(type, appContext),
		emitsOptions: normalizeEmitsOptions(type, appContext),
		// emit
		emit: null,
		// to be set immediately
		emitted: null,
		// props default value
		propsDefaults: EMPTY_OBJ,
		// inheritAttrs
		inheritAttrs: type.inheritAttrs,
		// state
		ctx: EMPTY_OBJ,
		data: EMPTY_OBJ,
		props: EMPTY_OBJ,
		attrs: EMPTY_OBJ,
		slots: EMPTY_OBJ,
		refs: EMPTY_OBJ,
		setupState: EMPTY_OBJ,
		setupContext: null,
		// suspense related
		suspense,
		suspenseId: suspense ? suspense.pendingId : 0,
		asyncDep: null,
		asyncResolved: false,
		// lifecycle hooks
		// not using enums here because it results in computed properties
		isMounted: false,
		isUnmounted: false,
		isDeactivated: false,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null,
	};
	if (false) {
		instance.ctx = createDevRenderContext(instance);
	} else {
		instance.ctx = { _: instance };
	}
	instance.root = parent ? parent.root : instance;
	instance.emit = emit.bind(null, instance);
	if (vnode.ce) {
		vnode.ce(instance);
	}
	return instance;
});
/** @line 8459 */
(function il(e, t, n) {
	let s = e.type,
		r = (t ? t.appContext : e.appContext) || qf,
		o = {
			uid: rl++,
			vnode: e,
			type: s,
			parent: t,
			appContext: r,
			root: null,
			next: null,
			subTree: null,
			effect: null,
			update: null,
			job: null,
			scope: new kt(!0),
			render: null,
			proxy: null,
			exposed: null,
			exposeProxy: null,
			withProxy: null,
			provides: t ? t.provides : Object.create(r.provides),
			ids: t ? t.ids : ["", 0, 0],
			accessCache: null,
			renderCache: [],
			components: null,
			directives: null,
			propsOptions: Kc(s, r),
			emitsOptions: Lc(s, r),
			emit: null,
			emitted: null,
			propsDefaults: Z,
			inheritAttrs: s.inheritAttrs,
			ctx: Z,
			data: Z,
			props: Z,
			attrs: Z,
			slots: Z,
			refs: Z,
			setupState: Z,
			setupContext: null,
			suspense: n,
			suspenseId: n ? n.pendingId : 0,
			asyncDep: null,
			asyncResolved: !1,
			isMounted: !1,
			isUnmounted: !1,
			isDeactivated: !1,
			bc: null,
			c: null,
			bm: null,
			m: null,
			bu: null,
			u: null,
			um: null,
			bum: null,
			da: null,
			a: null,
			rtg: null,
			rtc: null,
			ec: null,
			sp: null,
		};
	return (
		(o.ctx = { _: o }), (o.root = t ? t.root : o), (o.emit = wf.bind(null, o)), e.ce && e.ce(o), o
	);
});
/** @line 8459 */
(function i9(e, t, n) {
	let r = e.type,
		l = (t ? t.appContext : e.appContext) || i4,
		i = {
			uid: i5++,
			vnode: e,
			type: r,
			parent: t,
			appContext: l,
			root: null,
			next: null,
			subTree: null,
			effect: null,
			update: null,
			job: null,
			scope: new eR(!0),
			render: null,
			proxy: null,
			exposed: null,
			exposeProxy: null,
			withProxy: null,
			provides: t ? t.provides : Object.create(l.provides),
			ids: t ? t.ids : ["", 0, 0],
			accessCache: null,
			renderCache: [],
			components: null,
			directives: null,
			propsOptions: (function e(t, n, r = !1) {
				let l = __VUE_OPTIONS_API__ && r ? l7 : n.propsCache,
					i = l.get(t);
				if (i) return i;
				let o = t.props,
					s = {},
					a = [],
					u = !1;
				if (__VUE_OPTIONS_API__ && !I(t)) {
					let l = (t) => {
						u = !0;
						let [r, l] = e(t, n, !0);
						(k(s, r), l && a.push(...l));
					};
					(!r && n.mixins.length && n.mixins.forEach(l),
						t.extends && l(t.extends),
						t.mixins && t.mixins.forEach(l));
				}
				if (!o && !u) return (M(t) && l.set(t, b), b);
				if (A(o))
					for (let e = 0; e < o.length; e++) {
						let t = z(o[e]);
						ie(t) && (s[t] = y);
					}
				else if (o)
					for (let e in o) {
						let t = z(e);
						if (ie(t)) {
							let n = o[e],
								r = (s[t] = A(n) || I(n) ? { type: n } : k({}, n)),
								l = r.type,
								i = !1,
								u = !0;
							if (A(l))
								for (let e = 0; e < l.length; ++e) {
									let t = l[e],
										n = I(t) && t.name;
									if ("Boolean" === n) {
										i = !0;
										break;
									}
									"String" === n && (u = !1);
								}
							else i = I(l) && "Boolean" === l.name;
							((r[0] = i), (r[1] = u), (i || w(r, "default")) && a.push(t));
						}
					}
				let c = [s, a];
				return (M(t) && l.set(t, c), c);
			})(r, l),
			emitsOptions: (function e(t, n, r = !1) {
				let l = __VUE_OPTIONS_API__ && r ? lX : n.emitsCache,
					i = l.get(t);
				if (void 0 !== i) return i;
				let o = t.emits,
					s = {},
					a = !1;
				if (__VUE_OPTIONS_API__ && !I(t)) {
					let l = (t) => {
						let r = e(t, n, !0);
						r && ((a = !0), k(s, r));
					};
					(!r && n.mixins.length && n.mixins.forEach(l),
						t.extends && l(t.extends),
						t.mixins && t.mixins.forEach(l));
				}
				return o || a
					? (A(o) ? o.forEach((e) => (s[e] = null)) : k(s, o), M(t) && l.set(t, s), s)
					: (M(t) && l.set(t, null), null);
			})(r, l),
			emit: null,
			emitted: null,
			propsDefaults: y,
			inheritAttrs: r.inheritAttrs,
			ctx: y,
			data: y,
			props: y,
			attrs: y,
			slots: y,
			refs: y,
			setupState: y,
			setupContext: null,
			suspense: n,
			suspenseId: n ? n.pendingId : 0,
			asyncDep: null,
			asyncResolved: !1,
			isMounted: !1,
			isUnmounted: !1,
			isDeactivated: !1,
			bc: null,
			c: null,
			bm: null,
			m: null,
			bu: null,
			u: null,
			um: null,
			bum: null,
			da: null,
			a: null,
			rtg: null,
			rtc: null,
			ec: null,
			sp: null,
		};
	return (
		(i.ctx = { _: i }), (i.root = t ? t.root : i), (i.emit = lG.bind(null, i)), e.ce && e.ce(i), i
	);
});
/** @line 8556 */
(key, setter) => {
	let setters;
	if (!(setters = g[key])) setters = g[key] = [];
	setters.push(setter);
	return (v) => {
		if (setters.length > 1) setters.forEach((set) => set(v));
		else setters[0](v);
	};
};
/** @line 8556 */
(n, s) => {
	let r;
	return (
		(r = e[n]) || (r = e[n] = []),
		r.push(s),
		(o) => {
			r.length > 1 ? r.forEach((i) => i(o)) : r[0](o);
		}
	);
};
/** @line 8574 */
(instance) => {
	const prev = currentInstance;
	internalSetCurrentInstance(instance);
	instance.scope.on();
	return () => {
		instance.scope.off();
		internalSetCurrentInstance(prev);
	};
};
/** @line 8574 */
(e) => {
	let t = Te;
	return (
		Js(e),
		e.scope.on(),
		() => {
			(e.scope.off(), Js(t));
		}
	);
};
/** @line 8599 */
(function setupComponent(instance, isSSR = false, optimized = false) {
	isSSR && setInSSRSetupState(isSSR);
	const { props, children } = instance.vnode;
	const isStateful = isStatefulComponent(instance);
	initProps(instance, props, isStateful, isSSR);
	initSlots(instance, children, optimized || isSSR);
	const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
	isSSR && setInSSRSetupState(false);
	return setupResult;
});
/** @line 8599 */
(function ll(e, t = !1, n = !1) {
	t && Lt(t);
	let { props: s, children: r } = e.vnode,
		o = cl(e);
	(Vf(e, s, o, t), Pf(e, r, n || t));
	let i = o ? Jf(e, t) : void 0;
	return (t && Lt(!1), i);
});
/** @line 8599 */
(function oi(e, t = !1, n = !1) {
	t && u(t);
	let { props: r, children: l } = e.vnode,
		i = or(e);
	!(function (e, t, n, r = !1) {
		let l = {},
			i = Object.create(l3);
		for (let n in ((e.propsDefaults = Object.create(null)), l5(e, t, l, i), e.propsOptions[0]))
			n in l || (l[n] = void 0);
		(n ? (e.props = r ? l : tR(l)) : e.type.props ? (e.props = l) : (e.props = i), (e.attrs = i));
	})(e, r, i, t);
	var o = n || t;
	let s = (e.slots = Object.create(l3));
	if (32 & e.vnode.shapeFlag) {
		let e = l._;
		e ? (is(s, l, o), o && Z(s, "_", e, !0)) : ii(l, s);
	} else l && io(e, l);
	let a = i
		? (function (e, t) {
				let n = e.type;
				((e.accessCache = Object.create(null)), (e.proxy = new Proxy(e.ctx, lg)));
				let { setup: r } = n;
				if (r) {
					eq();
					let n = (e.setupContext = r.length > 1 ? od(e) : null),
						l = ot(e),
						i = na(r, e, 0, [e.props, n]),
						o = L(i);
					if ((eG(), l(), (o || e.sp) && !rB(e) && rm(e), o)) {
						if ((i.then(on, on), t))
							return i
								.then((n) => {
									u(!0);
									try {
										oo(e, n, t);
									} finally {
										u(!1);
									}
								})
								.catch((t) => {
									(nc(t, e, 0, void 0, !0), (e.ssrRender = (e, t) => t("\x3c!----\x3e")));
								});
						e.asyncDep = i;
					} else oo(e, i, t);
				} else ou(e, t);
			})(e, t)
		: void 0;
	return (t && u(!1), a);
});
/** @line 8609 */
(function setupStatefulComponent(instance, isSSR) {
	const Component = instance.type;
	if (false) {
		if (Component.name) {
			validateComponentName(Component.name, instance.appContext.config);
		}
		if (Component.components) {
			const names = Object.keys(Component.components);
			for (let i = 0; i < names.length; i++) {
				validateComponentName(names[i], instance.appContext.config);
			}
		}
		if (Component.directives) {
			const names = Object.keys(Component.directives);
			for (let i = 0; i < names.length; i++) {
				validateDirectiveName(names[i]);
			}
		}
		if (Component.compilerOptions && isRuntimeOnly()) {
			warn$1(
				`"compilerOptions" is only supported when using a build of Vue that includes the runtime compiler. Since you are using a runtime-only build, the options should be passed via your build tool config instead.`,
			);
		}
	}
	instance.accessCache = /* @__PURE__ */ Object.create(null);
	instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
	if (false) {
		exposePropsOnRenderContext(instance);
	}
	const { setup } = Component;
	if (setup) {
		pauseTracking();
		const setupContext = (instance.setupContext =
			setup.length > 1 ? createSetupContext(instance) : null);
		const reset = setCurrentInstance(instance);
		const setupResult = callWithErrorHandling(setup, instance, 0, [
			false ? shallowReadonly(instance.props) : instance.props,
			setupContext,
		]);
		const isAsyncSetup = isPromise(setupResult);
		resetTracking();
		reset();
		if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) {
			markAsyncBoundary(instance);
		}
		if (isAsyncSetup) {
			setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
			if (isSSR) {
				return setupResult
					.then((resolvedResult) => {
						setInSSRSetupState(true);
						try {
							handleSetupResult(instance, resolvedResult, isSSR);
						} finally {
							setInSSRSetupState(false);
						}
					})
					.catch((e) => {
						handleError(e, instance, 0, void 0, true);
						instance.ssrRender = (_, push) => push("<!---->");
					});
			} else {
				instance.asyncDep = setupResult;
				if (false) {
					const name = formatComponentName(instance, Component);
					warn$1(
						`Component <${name}>: setup function returned a promise, but no <Suspense> boundary was found in the parent component tree. A component with async setup() must be nested in a <Suspense> in order to be rendered.`,
					);
				}
			}
		} else {
			handleSetupResult(instance, setupResult, isSSR);
		}
	} else {
		finishComponentSetup(instance, isSSR);
	}
});
/** @line 8688 */
(function handleSetupResult(instance, setupResult, isSSR) {
	if (isFunction(setupResult)) {
		if (instance.type.__ssrInlineRender) {
			instance.ssrRender = setupResult;
		} else {
			instance.render = setupResult;
		}
	} else if (isObject(setupResult)) {
		if (false) {
			warn$1(`setup() should not return VNodes directly - return a render function instead.`);
		}
		if (__VUE_PROD_DEVTOOLS__) {
			instance.devtoolsRawSetupState = setupResult;
		}
		instance.setupState = proxyRefs(setupResult);
		if (false) {
			exposeSetupStateOnRenderContext(instance);
		}
	} else if (false) {
		warn$1(
			`setup() should return an object. Received: ${setupResult === null ? "null" : typeof setupResult}`,
		);
	}
	finishComponentSetup(instance, isSSR);
});
/** @line 8688 */
(function lo(e, t, n) {
	(K(t)
		? e.type.__ssrInlineRender
			? (e.ssrRender = t)
			: (e.render = t)
		: ee(t) && (__VUE_PROD_DEVTOOLS__ && (e.devtoolsRawSetupState = t), (e.setupState = Un(t))),
		ul(e, n));
});
/** @line 8717 */
(function registerRuntimeCompiler(_compile) {
	compile = _compile;
	installWithProxy = (i) => {
		if (i.render._rc) {
			i.withProxy = new Proxy(i.ctx, RuntimeCompiledPublicInstanceProxyHandlers);
		}
	};
});
/** @line 8717 */
(function Xf(e) {
	((Xs = e),
		(ao = (t) => {
			t.render._rc && (t.withProxy = new Proxy(t.ctx, tf));
		}));
});
/** @line 8726 */
(function finishComponentSetup(instance, isSSR, skipOptions) {
	const Component = instance.type;
	if (!instance.render) {
		if (!isSSR && compile && !Component.render) {
			const template =
				Component.template || (__VUE_OPTIONS_API__ && resolveMergedOptions(instance).template);
			if (template) {
				if (false) {
					startMeasure(instance, `compile`);
				}
				const { isCustomElement, compilerOptions } = instance.appContext.config;
				const { delimiters, compilerOptions: componentCompilerOptions } = Component;
				const finalCompilerOptions = extend(
					extend(
						{
							isCustomElement,
							delimiters,
						},
						compilerOptions,
					),
					componentCompilerOptions,
				);
				Component.render = compile(template, finalCompilerOptions);
				if (false) {
					endMeasure(instance, `compile`);
				}
			}
		}
		instance.render = Component.render || NOOP;
		if (installWithProxy) {
			installWithProxy(instance);
		}
	}
	if (__VUE_OPTIONS_API__ && true) {
		const reset = setCurrentInstance(instance);
		pauseTracking();
		try {
			applyOptions(instance);
		} finally {
			resetTracking();
			reset();
		}
	}
	if (false) {
		if (!compile && Component.template) {
			warn$1(
				`Component provided template option but runtime compilation is not supported in this build of Vue. Configure your bundler to alias "vue" to "vue/dist/vue.esm-bundler.js".`,
			);
		} else {
			warn$1(`Component is missing template or render function: `, Component);
		}
	}
});
/** @line 8726 */
(function ul(e, t, n) {
	let s = e.type;
	if (!e.render) {
		if (!t && Xs && !s.render) {
			let r = s.template || (__VUE_OPTIONS_API__ && No(e).template);
			if (r) {
				let { isCustomElement: o, compilerOptions: i } = e.appContext.config,
					{ delimiters: c, compilerOptions: l } = s,
					u = te(te({ isCustomElement: o, delimiters: c }, i), l);
				s.render = Xs(r, u);
			}
		}
		((e.render = s.render || Oe), ao && ao(e));
	}
	if (__VUE_OPTIONS_API__) {
		let r = Tn(e);
		je();
		try {
			_f(e);
		} finally {
			(Be(), r());
		}
	}
});
/** @line 8726 */
(function ou(e, t, n) {
	let r = e.type;
	if (!e.render) {
		if (!t && c && !r.render) {
			let t = r.template || (__VUE_OPTIONS_API__ && lM(e).template);
			if (t) {
				let { isCustomElement: n, compilerOptions: l } = e.appContext.config,
					{ delimiters: i, compilerOptions: o } = r,
					s = k(k({ isCustomElement: n, delimiters: i }, l), o);
				r.render = c(t, s);
			}
		}
		((e.render = r.render || S), f && f(e));
	}
	if (__VUE_OPTIONS_API__ && 1) {
		let t = ot(e);
		eq();
		try {
			!(function (e) {
				let t = lM(e),
					n = e.proxy,
					r = e.ctx;
				((lV = !1), t.beforeCreate && lD(t.beforeCreate, e, "bc"));
				let {
					data: l,
					computed: i,
					methods: o,
					watch: s,
					provide: a,
					inject: u,
					created: c,
					beforeMount: f,
					mounted: d,
					beforeUpdate: p,
					updated: h,
					activated: _,
					deactivated: v,
					beforeDestroy: g,
					beforeUnmount: m,
					destroyed: y,
					unmounted: b,
					render: E,
					renderTracked: T,
					renderTriggered: x,
					errorCaptured: k,
					serverPrefetch: O,
					expose: C,
					inheritAttrs: w,
					components: R,
					directives: P,
					filters: N,
				} = t;
				if (
					(u &&
						(function (e, t) {
							for (let n in (A(e) && (e = l$(e)), e)) {
								let r,
									l = e[n];
								tH(
									(r = M(l)
										? "default" in l
											? nz(l.from || n, l.default, !0)
											: nz(l.from || n)
										: nz(l)),
								)
									? Object.defineProperty(t, n, {
											enumerable: !0,
											configurable: !0,
											get: () => r.value,
											set: (e) => (r.value = e),
										})
									: (t[n] = r);
							}
						})(u, r),
					o)
				)
					for (let e in o) {
						let t = o[e];
						I(t) && (r[e] = t.bind(n));
					}
				if (l) {
					let t = l.call(n, n);
					M(t) && (e.data = tA(t));
				}
				if (((lV = !0), i))
					for (let e in i) {
						let t = i[e],
							l = I(t) ? t.bind(n, n) : I(t.get) ? t.get.bind(n, n) : S,
							o = og({ get: l, set: !I(t) && I(t.set) ? t.set.bind(n) : S });
						Object.defineProperty(r, e, {
							enumerable: !0,
							configurable: !0,
							get: () => o.value,
							set: (e) => (o.value = e),
						});
					}
				if (s)
					for (let e in s)
						!(function e(t, n, r, l) {
							let i = l.includes(".") ? n1(r, l) : () => r[l];
							if (V(t)) {
								let e = n[t];
								I(e) && nQ(i, e, void 0);
							} else if (I(t)) {
								var o;
								((o = t.bind(r)), nQ(i, o, void 0));
							} else if (M(t))
								if (A(t)) t.forEach((t) => e(t, n, r, l));
								else {
									let e = I(t.handler) ? t.handler.bind(r) : n[t.handler];
									I(e) && nQ(i, e, t);
								}
						})(s[e], r, n, e);
				if (a) {
					let e = I(a) ? a.call(n) : a;
					Reflect.ownKeys(e).forEach((t) => {
						nW(t, e[t]);
					});
				}
				function D(e, t) {
					A(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
				}
				if (
					(c && lD(c, e, "c"),
					D(r2, f),
					D(r6, d),
					D(r8, p),
					D(r3, h),
					D(rG, _),
					D(rX, v),
					D(lt, k),
					D(le, T),
					D(r7, x),
					D(r4, m),
					D(r5, b),
					D(r9, O),
					A(C))
				)
					if (C.length) {
						let t = e.exposed || (e.exposed = {});
						C.forEach((e) => {
							Object.defineProperty(t, e, {
								get: () => n[e],
								set: (t) => (n[e] = t),
								enumerable: !0,
							});
						});
					} else e.exposed || (e.exposed = {});
				(E && e.render === S && (e.render = E),
					null != w && (e.inheritAttrs = w),
					R && (e.components = R),
					P && (e.directives = P),
					O && rm(e));
			})(e);
		} finally {
			(eG(), t());
		}
	}
});
/** @line 8807 */
(function createSetupContext(instance) {
	const expose = (exposed) => {
		if (false) {
			if (instance.exposed) {
				warn$1(`expose() should be called only once per setup().`);
			}
			if (exposed != null) {
				let exposedType = typeof exposed;
				if (exposedType === "object") {
					if (isArray(exposed)) {
						exposedType = "array";
					} else if (isRef2(exposed)) {
						exposedType = "ref";
					}
				}
				if (exposedType !== "object") {
					warn$1(`expose() should be passed a plain object, received ${exposedType}.`);
				}
			}
		}
		instance.exposed = exposed || {};
	};
	if (false) {
		let attrsProxy;
		let slotsProxy;
		return Object.freeze({
			get attrs() {
				return attrsProxy || (attrsProxy = new Proxy(instance.attrs, attrsProxyHandlers));
			},
			get slots() {
				return slotsProxy || (slotsProxy = getSlotsProxy(instance));
			},
			get emit() {
				return (event, ...args) => instance.emit(event, ...args);
			},
			expose,
		});
	} else {
		return {
			attrs: new Proxy(instance.attrs, attrsProxyHandlers),
			slots: instance.slots,
			emit: instance.emit,
			expose,
		};
	}
});
/** @line 8807 */
(function pl(e) {
	let t = (n) => {
		e.exposed = n || {};
	};
	return { attrs: new Proxy(e.attrs, Zf), slots: e.slots, emit: e.emit, expose: t };
});
/** @line 8807 */
(function od(e) {
	return {
		attrs: new Proxy(e.attrs, of),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		},
	};
});
/** @line 8808 */
(exposed) => {
	if (false) {
		if (instance.exposed) {
			warn$1(`expose() should be called only once per setup().`);
		}
		if (exposed != null) {
			let exposedType = typeof exposed;
			if (exposedType === "object") {
				if (isArray(exposed)) {
					exposedType = "array";
				} else if (isRef2(exposed)) {
					exposedType = "ref";
				}
			}
			if (exposedType !== "object") {
				warn$1(`expose() should be passed a plain object, received ${exposedType}.`);
			}
		}
	}
	instance.exposed = exposed || {};
};
/** @line 8855 */
(function getComponentPublicInstance(instance) {
	if (instance.exposed) {
		return (
			instance.exposeProxy ||
			(instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
				get(target, key) {
					if (key in target) {
						return target[key];
					} else if (key in publicPropertiesMap) {
						return publicPropertiesMap[key](instance);
					}
				},
				has(target, key) {
					return key in target || key in publicPropertiesMap;
				},
			}))
		);
	} else {
		return instance.proxy;
	}
});
/** @line 8855 */
(function as(e) {
	return e.exposed
		? e.exposeProxy ||
				(e.exposeProxy = new Proxy(Un(Vs(e.exposed)), {
					get(t, n) {
						if (n in t) return t[n];
						if (n in zn) return zn[n](e);
					},
					has(t, n) {
						return n in t || n in zn;
					},
				}))
		: e.proxy;
});
/** @line 8855 */
(function op(e) {
	return e.exposed
		? e.exposeProxy ||
				(e.exposeProxy = new Proxy(tJ(tF(e.exposed)), {
					get: (t, n) => (n in t ? t[n] : n in l_ ? l_[n](e) : void 0),
					has: (e, t) => t in e || t in l_,
				}))
		: e.proxy;
});
/** @line 8878 */
(function formatComponentName(instance, Component, isRoot = false) {
	let name = getComponentName(Component);
	if (!name && Component.__file) {
		const match = Component.__file.match(/([^/\\]+)\.\w+$/);
		if (match) {
			name = match[1];
		}
	}
	if (!name && instance) {
		const inferFromRegistry = (registry) => {
			for (const key in registry) {
				if (registry[key] === Component) {
					return key;
				}
			}
		};
		name =
			inferFromRegistry(instance.components) ||
			(instance.parent && inferFromRegistry(instance.parent.type.components)) ||
			inferFromRegistry(instance.appContext.components);
	}
	return name ? classify(name) : isRoot ? `App` : `Anonymous`;
});
/** @line 8878 */
(function dl(e, t, n = !1) {
	let s = Zs(t);
	if (!s && t.__file) {
		let r = t.__file.match(/([^/\\]+)\.\w+$/);
		r && (s = r[1]);
	}
	if (!s && e) {
		let r = (o) => {
			for (let i in o) if (o[i] === t) return i;
		};
		s = r(e.components) || (e.parent && r(e.parent.type.components)) || r(e.appContext.components);
	}
	return s ? ep(s) : n ? "App" : "Anonymous";
});
/** @line 8878 */
(function ov(e, t, n = !1) {
	let r = o_(t);
	if (!r && t.__file) {
		let e = t.__file.match(/([^/\\]+)\.\w+$/);
		e && (r = e[1]);
	}
	if (!r && e) {
		let n = (e) => {
			for (let n in e) if (e[n] === t) return n;
		};
		r = n(e.components) || (e.parent && n(e.parent.type.components)) || n(e.appContext.components);
	}
	return r ? r.replace(oh, (e) => e.toUpperCase()).replace(/[-_]/g, "") : n ? "App" : "Anonymous";
});
/** @line 8904 */
(getterOrOptions, debugOptions) => {
	const c = computed(getterOrOptions, debugOptions, isInSSRComponentSetup);
	if (false) {
		const i = getCurrentInstance();
		if (i && i.appContext.config.warnRecursiveComputed) {
			c._warnRecursive = true;
		}
	}
	return c;
};
/** @line 8915 */
(function h(type, propsOrChildren, children) {
	try {
		setBlockTracking(-1);
		const l = arguments.length;
		if (l === 2) {
			if (isObject(propsOrChildren) && !isArray(propsOrChildren)) {
				if (isVNode(propsOrChildren)) {
					return createVNode(type, null, [propsOrChildren]);
				}
				return createVNode(type, propsOrChildren);
			} else {
				return createVNode(type, null, propsOrChildren);
			}
		} else {
			if (l > 3) {
				children = Array.prototype.slice.call(arguments, 2);
			} else if (l === 3 && isVNode(children)) {
				children = [children];
			}
			return createVNode(type, propsOrChildren, children);
		}
	} finally {
		setBlockTracking(1);
	}
});
/** @line 8915 */
(function xo(e, t, n) {
	try {
		ns(-1);
		let s = arguments.length;
		return s === 2
			? ee(t) && !H(t)
				? Nt(t)
					? fe(e, null, [t])
					: fe(e, t)
				: fe(e, null, t)
			: (s > 3 ? (n = Array.prototype.slice.call(arguments, 2)) : s === 3 && Nt(n) && (n = [n]),
				fe(e, t, n));
	} finally {
		ns(1);
	}
});
/** @line 8915 */
(function om(e, t, n) {
	try {
		iF(-1);
		let r = arguments.length;
		if (2 !== r)
			return (
				r > 3 ? (n = Array.prototype.slice.call(arguments, 2)) : 3 === r && iB(n) && (n = [n]),
				iG(e, t, n)
			);
		if (!M(t) || A(t)) return iG(e, null, t);
		if (iB(t)) return iG(e, null, [t]);
		return iG(e, t);
	} finally {
		iF(1);
	}
});
/** @line 8941 */
(function initCustomFormatter() {
	if (true) {
		return;
	}
	const vueStyle = { style: "color:#3ba776" };
	const numberStyle = { style: "color:#1677ff" };
	const stringStyle = { style: "color:#f5222d" };
	const keywordStyle = { style: "color:#eb2f96" };
	const formatter = {
		__vue_custom_formatter: true,
		header(obj) {
			if (!isObject(obj)) {
				return null;
			}
			if (obj.__isVue) {
				return ["div", vueStyle, `VueInstance`];
			} else if (isRef2(obj)) {
				pauseTracking();
				const value = obj.value;
				resetTracking();
				return ["div", {}, ["span", vueStyle, genRefFlag(obj)], "<", formatValue(value), `>`];
			} else if (isReactive(obj)) {
				return [
					"div",
					{},
					["span", vueStyle, isShallow(obj) ? "ShallowReactive" : "Reactive"],
					"<",
					formatValue(obj),
					`>${isReadonly(obj) ? ` (readonly)` : ``}`,
				];
			} else if (isReadonly(obj)) {
				return [
					"div",
					{},
					["span", vueStyle, isShallow(obj) ? "ShallowReadonly" : "Readonly"],
					"<",
					formatValue(obj),
					">",
				];
			}
			return null;
		},
		hasBody(obj) {
			return obj && obj.__isVue;
		},
		body(obj) {
			if (obj && obj.__isVue) {
				return ["div", {}, ...formatInstance(obj.$)];
			}
		},
	};
	function formatInstance(instance) {
		const blocks = [];
		if (instance.type.props && instance.props) {
			blocks.push(createInstanceBlock("props", toRaw(instance.props)));
		}
		if (instance.setupState !== EMPTY_OBJ) {
			blocks.push(createInstanceBlock("setup", instance.setupState));
		}
		if (instance.data !== EMPTY_OBJ) {
			blocks.push(createInstanceBlock("data", toRaw(instance.data)));
		}
		const computed3 = extractKeys(instance, "computed");
		if (computed3) {
			blocks.push(createInstanceBlock("computed", computed3));
		}
		const injected = extractKeys(instance, "inject");
		if (injected) {
			blocks.push(createInstanceBlock("injected", injected));
		}
		blocks.push([
			"div",
			{},
			[
				"span",
				{
					style: keywordStyle.style + ";opacity:0.66",
				},
				"$ (internal): ",
			],
			["object", { object: instance }],
		]);
		return blocks;
	}
	function createInstanceBlock(type, target) {
		target = extend({}, target);
		if (!Object.keys(target).length) {
			return ["span", {}];
		}
		return [
			"div",
			{ style: "line-height:1.25em;margin-bottom:0.6em" },
			[
				"div",
				{
					style: "color:#476582",
				},
				type,
			],
			[
				"div",
				{
					style: "padding-left:1.25em",
				},
				...Object.keys(target).map((key) => {
					return ["div", {}, ["span", keywordStyle, key + ": "], formatValue(target[key], false)];
				}),
			],
		];
	}
	function formatValue(v, asRaw = true) {
		if (typeof v === "number") {
			return ["span", numberStyle, v];
		} else if (typeof v === "string") {
			return ["span", stringStyle, JSON.stringify(v)];
		} else if (typeof v === "boolean") {
			return ["span", keywordStyle, v];
		} else if (isObject(v)) {
			return ["object", { object: asRaw ? toRaw(v) : v }];
		} else {
			return ["span", stringStyle, String(v)];
		}
	}
	function extractKeys(instance, type) {
		const Comp = instance.type;
		if (isFunction(Comp)) {
			return;
		}
		const extracted = {};
		for (const key in instance.ctx) {
			if (isKeyOfType(Comp, key, type)) {
				extracted[key] = instance.ctx[key];
			}
		}
		return extracted;
	}
	function isKeyOfType(Comp, key, type) {
		const opts = Comp[type];
		if ((isArray(opts) && opts.includes(key)) || (isObject(opts) && key in opts)) {
			return true;
		}
		if (Comp.extends && isKeyOfType(Comp.extends, key, type)) {
			return true;
		}
		if (Comp.mixins && Comp.mixins.some((m) => isKeyOfType(m, key, type))) {
			return true;
		}
	}
	function genRefFlag(v) {
		if (isShallow(v)) {
			return `ShallowRef`;
		}
		if (v.effect) {
			return `ComputedRef`;
		}
		return `Ref`;
	}
	if (window.devtoolsFormatters) {
		window.devtoolsFormatters.push(formatter);
	} else {
		window.devtoolsFormatters = [formatter];
	}
});
/** @line 8941 */
(function np() {
	return;
	function o(a) {
		let g = [];
		(a.type.props && a.props && g.push(i("props", q(a.props))),
			a.setupState !== Z && g.push(i("setup", a.setupState)),
			a.data !== Z && g.push(i("data", q(a.data))));
		let y = l(a, "computed");
		y && g.push(i("computed", y));
		let m = l(a, "inject");
		return (
			m && g.push(i("injected", m)),
			g.push([
				"div",
				{},
				["span", { style: s.style + ";opacity:0.66" }, "$ (internal): "],
				["object", { object: a }],
			]),
			g
		);
	}
	function i(a, g) {
		return (
			(g = te({}, g)),
			Object.keys(g).length
				? [
						"div",
						{ style: "line-height:1.25em;margin-bottom:0.6em" },
						["div", { style: "color:#476582" }, a],
						[
							"div",
							{ style: "padding-left:1.25em" },
							...Object.keys(g).map((y) => ["div", {}, ["span", s, y + ": "], c(g[y], !1)]),
						],
					]
				: ["span", {}]
		);
	}
	function c(a, g = !0) {
		return typeof a == "number"
			? ["span", t, a]
			: typeof a == "string"
				? ["span", n, JSON.stringify(a)]
				: typeof a == "boolean"
					? ["span", s, a]
					: ee(a)
						? ["object", { object: g ? q(a) : a }]
						: ["span", n, String(a)];
	}
	function l(a, g) {
		let y = a.type;
		if (K(y)) return;
		let m = {};
		for (let b in a.ctx) u(y, b, g) && (m[b] = a.ctx[b]);
		return m;
	}
	function u(a, g, y) {
		let m = a[y];
		if (
			(H(m) && m.includes(g)) ||
			(ee(m) && g in m) ||
			(a.extends && u(a.extends, g, y)) ||
			(a.mixins && a.mixins.some((b) => u(b, g, y)))
		)
			return !0;
	}
	function f(a) {
		return ye(a) ? "ShallowRef" : a.effect ? "ComputedRef" : "Ref";
	}
});
/** @line 8951 */
({
	method(obj) {
		if (!isObject(obj)) {
			return null;
		}
		if (obj.__isVue) {
			return ["div", vueStyle, `VueInstance`];
		} else if (isRef2(obj)) {
			pauseTracking();
			const value = obj.value;
			resetTracking();
			return ["div", {}, ["span", vueStyle, genRefFlag(obj)], "<", formatValue(value), `>`];
		} else if (isReactive(obj)) {
			return [
				"div",
				{},
				["span", vueStyle, isShallow(obj) ? "ShallowReactive" : "Reactive"],
				"<",
				formatValue(obj),
				`>${isReadonly(obj) ? ` (readonly)` : ``}`,
			];
		} else if (isReadonly(obj)) {
			return [
				"div",
				{},
				["span", vueStyle, isShallow(obj) ? "ShallowReadonly" : "Readonly"],
				"<",
				formatValue(obj),
				">",
			];
		}
		return null;
	},
});
/** @line 9003 */
(function formatInstance(instance) {
	const blocks = [];
	if (instance.type.props && instance.props) {
		blocks.push(createInstanceBlock("props", toRaw(instance.props)));
	}
	if (instance.setupState !== EMPTY_OBJ) {
		blocks.push(createInstanceBlock("setup", instance.setupState));
	}
	if (instance.data !== EMPTY_OBJ) {
		blocks.push(createInstanceBlock("data", toRaw(instance.data)));
	}
	const computed3 = extractKeys(instance, "computed");
	if (computed3) {
		blocks.push(createInstanceBlock("computed", computed3));
	}
	const injected = extractKeys(instance, "inject");
	if (injected) {
		blocks.push(createInstanceBlock("injected", injected));
	}
	blocks.push([
		"div",
		{},
		[
			"span",
			{
				style: keywordStyle.style + ";opacity:0.66",
			},
			"$ (internal): ",
		],
		["object", { object: instance }],
	]);
	return blocks;
});
/** @line 9003 */
(function o(a) {
	let g = [];
	(a.type.props && a.props && g.push(i("props", q(a.props))),
		a.setupState !== Z && g.push(i("setup", a.setupState)),
		a.data !== Z && g.push(i("data", q(a.data))));
	let y = l(a, "computed");
	y && g.push(i("computed", y));
	let m = l(a, "inject");
	return (
		m && g.push(i("injected", m)),
		g.push([
			"div",
			{},
			["span", { style: s.style + ";opacity:0.66" }, "$ (internal): "],
			["object", { object: a }],
		]),
		g
	);
});
/** @line 9036 */
(function createInstanceBlock(type, target) {
	target = extend({}, target);
	if (!Object.keys(target).length) {
		return ["span", {}];
	}
	return [
		"div",
		{ style: "line-height:1.25em;margin-bottom:0.6em" },
		[
			"div",
			{
				style: "color:#476582",
			},
			type,
		],
		[
			"div",
			{
				style: "padding-left:1.25em",
			},
			...Object.keys(target).map((key) => {
				return ["div", {}, ["span", keywordStyle, key + ": "], formatValue(target[key], false)];
			}),
		],
	];
});
/** @line 9036 */
(function i(a, g) {
	return (
		(g = te({}, g)),
		Object.keys(g).length
			? [
					"div",
					{ style: "line-height:1.25em;margin-bottom:0.6em" },
					["div", { style: "color:#476582" }, a],
					[
						"div",
						{ style: "padding-left:1.25em" },
						...Object.keys(g).map((y) => ["div", {}, ["span", s, y + ": "], c(g[y], !1)]),
					],
				]
			: ["span", {}]
	);
});
/** @line 9067 */
(function formatValue(v, asRaw = true) {
	if (typeof v === "number") {
		return ["span", numberStyle, v];
	} else if (typeof v === "string") {
		return ["span", stringStyle, JSON.stringify(v)];
	} else if (typeof v === "boolean") {
		return ["span", keywordStyle, v];
	} else if (isObject(v)) {
		return ["object", { object: asRaw ? toRaw(v) : v }];
	} else {
		return ["span", stringStyle, String(v)];
	}
});
/** @line 9067 */
(function c(a, g = !0) {
	return typeof a == "number"
		? ["span", t, a]
		: typeof a == "string"
			? ["span", n, JSON.stringify(a)]
			: typeof a == "boolean"
				? ["span", s, a]
				: ee(a)
					? ["object", { object: g ? q(a) : a }]
					: ["span", n, String(a)];
});
/** @line 9080 */
(function extractKeys(instance, type) {
	const Comp = instance.type;
	if (isFunction(Comp)) {
		return;
	}
	const extracted = {};
	for (const key in instance.ctx) {
		if (isKeyOfType(Comp, key, type)) {
			extracted[key] = instance.ctx[key];
		}
	}
	return extracted;
});
/** @line 9080 */
(function l(a, g) {
	let y = a.type;
	if (K(y)) return;
	let m = {};
	for (let b in a.ctx) u(y, b, g) && (m[b] = a.ctx[b]);
	return m;
});
/** @line 9093 */
(function isKeyOfType(Comp, key, type) {
	const opts = Comp[type];
	if ((isArray(opts) && opts.includes(key)) || (isObject(opts) && key in opts)) {
		return true;
	}
	if (Comp.extends && isKeyOfType(Comp.extends, key, type)) {
		return true;
	}
	if (Comp.mixins && Comp.mixins.some((m) => isKeyOfType(m, key, type))) {
		return true;
	}
});
/** @line 9093 */
(function u(a, g, y) {
	let m = a[y];
	if (
		(H(m) && m.includes(g)) ||
		(ee(m) && g in m) ||
		(a.extends && u(a.extends, g, y)) ||
		(a.mixins && a.mixins.some((b) => u(b, g, y)))
	)
		return !0;
});
/** @line 9121 */
(function withMemo(memo, render2, cache, index) {
	const cached = cache[index];
	if (cached && isMemoSame(cached, memo)) {
		return cached;
	}
	const ret = render2();
	ret.memo = memo.slice();
	ret.cacheIndex = index;
	return (cache[index] = ret);
});
/** @line 9121 */
(function sp(e, t, n, s) {
	let r = n[s];
	if (r && gl(r, e)) return r;
	let o = t();
	return ((o.memo = e.slice()), (o.cacheIndex = s), (n[s] = o));
});
/** @line 9131 */
(function isMemoSame(cached, memo) {
	const prev = cached.memo;
	if (prev.length != memo.length) {
		return false;
	}
	for (let i = 0; i < prev.length; i++) {
		if (hasChanged(prev[i], memo[i])) {
			return false;
		}
	}
	if (isBlockTreeEnabled > 0 && currentBlock) {
		currentBlock.push(cached);
	}
	return true;
});
/** @line 9131 */
(function gl(e, t) {
	let n = e.memo;
	if (n.length != t.length) return !1;
	for (let s = 0; s < n.length; s++) if (me(n[s], t[s])) return !1;
	return (rn > 0 && Ve && Ve.push(e), !0);
});
/**
 * @package @vue/runtime-dom
 * @version 3.5.48
 * @source https://unpkg.com/@vue/runtime-dom@3.5.48/dist/runtime-dom.esm-bundler.js
 * @license MIT
 */
/** @line 36 */
(tag, namespace, is, props) => {
	const el =
		namespace === "svg"
			? doc.createElementNS(svgNS, tag)
			: namespace === "mathml"
				? doc.createElementNS(mathmlNS, tag)
				: is
					? doc.createElement(tag, { is })
					: doc.createElement(tag);
	if (tag === "select" && props && props.multiple != null) {
		el.setAttribute("multiple", props.multiple);
	}
	return el;
};
/** @line 36 */
(e, t, n, s) => {
	let r =
		t === "svg"
			? Ot.createElementNS(pp, e)
			: t === "mathml"
				? Ot.createElementNS(dp, e)
				: n
					? Ot.createElement(e, { is: n })
					: Ot.createElement(e);
	return (e === "select" && s && s.multiple != null && r.setAttribute("multiple", s.multiple), r);
};
/** @line 36 */
(e, t, n, r) => {
	let l =
		"svg" === t
			? oV.createElementNS("http://www.w3.org/2000/svg", e)
			: "mathml" === t
				? oV.createElementNS("http://www.w3.org/1998/Math/MathML", e)
				: n
					? oV.createElement(e, { is: n })
					: oV.createElement(e);
	return ("select" === e && r && null != r.multiple && l.setAttribute("multiple", r.multiple), l);
};
/** @line 61 */
({
	method(content, parent, anchor, namespace, start, end) {
		const before = anchor ? anchor.previousSibling : parent.lastChild;
		if (start && (start === end || start.nextSibling)) {
			while (true) {
				parent.insertBefore(start.cloneNode(true), anchor);
				if (start === end || !(start = start.nextSibling)) break;
			}
		} else {
			templateContainer.innerHTML = unsafeToTrustedHTML(
				namespace === "svg"
					? `<svg>${content}</svg>`
					: namespace === "mathml"
						? `<math>${content}</math>`
						: content,
			);
			const template = templateContainer.content;
			if (namespace === "svg" || namespace === "mathml") {
				const wrapper = template.firstChild;
				while (wrapper.firstChild) {
					template.appendChild(wrapper.firstChild);
				}
				template.removeChild(wrapper);
			}
			parent.insertBefore(template, anchor);
		}
		return [
			// first
			before ? before.nextSibling : parent.firstChild,
			// last
			anchor ? anchor.previousSibling : parent.lastChild,
		];
	},
});
/** @line 61 */
({
	method(e, t, n, s, r, o) {
		let i = n ? n.previousSibling : t.lastChild;
		if (r && (r === o || r.nextSibling))
			for (; t.insertBefore(r.cloneNode(!0), n), !(r === o || !(r = r.nextSibling)););
		else {
			El.innerHTML = Ll(s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e);
			let c = El.content;
			if (s === "svg" || s === "mathml") {
				let l = c.firstChild;
				for (; l.firstChild;) c.appendChild(l.firstChild);
				c.removeChild(l);
			}
			t.insertBefore(c, n);
		}
		return [i ? i.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	},
});
/** @line 61 */
({
	method(e, t, n, r, l, i) {
		let o = n ? n.previousSibling : t.lastChild;
		if (l && (l === i || l.nextSibling))
			for (; t.insertBefore(l.cloneNode(!0), n), l !== i && (l = l.nextSibling););
		else {
			oD.innerHTML = oI("svg" === r ? `<svg>${e}</svg>` : "mathml" === r ? `<math>${e}</math>` : e);
			let l = oD.content;
			if ("svg" === r || "mathml" === r) {
				let e = l.firstChild;
				for (; e.firstChild;) l.appendChild(e.firstChild);
				l.removeChild(e);
			}
			t.insertBefore(l, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	},
});
/** @line 125 */
(hook, args = []) => {
	if (isArray(hook)) {
		hook.forEach((h2) => h2(...args));
	} else if (hook) {
		hook(...args);
	}
};
/** @line 135 */
(function resolveTransitionProps(rawProps) {
	const baseProps = {};
	for (const key in rawProps) {
		if (!(key in DOMTransitionPropsValidators)) {
			baseProps[key] = rawProps[key];
		}
	}
	if (rawProps.css === false) {
		return baseProps;
	}
	const {
		name = "v",
		type,
		duration,
		enterFromClass = `${name}-enter-from`,
		enterActiveClass = `${name}-enter-active`,
		enterToClass = `${name}-enter-to`,
		appearFromClass = enterFromClass,
		appearActiveClass = enterActiveClass,
		appearToClass = enterToClass,
		leaveFromClass = `${name}-leave-from`,
		leaveActiveClass = `${name}-leave-active`,
		leaveToClass = `${name}-leave-to`,
	} = rawProps;
	const durations = normalizeDuration(duration);
	const enterDuration = durations && durations[0];
	const leaveDuration = durations && durations[1];
	const {
		onBeforeEnter,
		onEnter,
		onEnterCancelled,
		onLeave,
		onLeaveCancelled,
		onBeforeAppear = onBeforeEnter,
		onAppear = onEnter,
		onAppearCancelled = onEnterCancelled,
	} = baseProps;
	const finishEnter = (el, isAppear, done, isCancelled) => {
		el._enterResolve = void 0;
		el._enterCancelled = isCancelled;
		removeTransitionClass(el, isAppear ? appearToClass : enterToClass);
		removeTransitionClass(el, isAppear ? appearActiveClass : enterActiveClass);
		done && done();
	};
	const finishLeave = (el, done) => {
		el._leaveResolve = void 0;
		el._isLeaving = false;
		removeTransitionClass(el, leaveFromClass);
		removeTransitionClass(el, leaveToClass);
		removeTransitionClass(el, leaveActiveClass);
		done && done();
	};
	const makeEnterHook = (isAppear) => {
		return (el, done) => {
			const hook = isAppear ? onAppear : onEnter;
			const resolve2 = () => {
				if (el._enterResolve === resolve2) {
					finishEnter(el, isAppear, done);
				}
			};
			el._enterResolve = resolve2;
			callHook2(hook, [el, resolve2]);
			nextFrame(() => {
				removeTransitionClass(el, isAppear ? appearFromClass : enterFromClass);
				if (el._enterResolve !== resolve2) {
					return;
				}
				addTransitionClass(el, isAppear ? appearToClass : enterToClass);
				if (!hasExplicitCallback(hook)) {
					whenTransitionEnds(el, type, enterDuration, resolve2);
				}
			});
		};
	};
	return extend(baseProps, {
		onBeforeEnter(el) {
			callHook2(onBeforeEnter, [el]);
			addTransitionClass(el, enterFromClass);
			addTransitionClass(el, enterActiveClass);
		},
		onBeforeAppear(el) {
			callHook2(onBeforeAppear, [el]);
			addTransitionClass(el, appearFromClass);
			addTransitionClass(el, appearActiveClass);
		},
		onEnter: makeEnterHook(false),
		onAppear: makeEnterHook(true),
		onLeave(el, done) {
			el._isLeaving = true;
			const resolve2 = () => {
				if (el._leaveResolve === resolve2) {
					finishLeave(el, done);
				}
			};
			el._leaveResolve = resolve2;
			addTransitionClass(el, leaveFromClass);
			if (!el._enterCancelled) {
				forceReflow(el);
				addTransitionClass(el, leaveActiveClass);
			} else {
				addTransitionClass(el, leaveActiveClass);
				forceReflow(el);
			}
			nextFrame(() => {
				if (el._leaveResolve !== resolve2) {
					return;
				}
				removeTransitionClass(el, leaveFromClass);
				addTransitionClass(el, leaveToClass);
				if (!hasExplicitCallback(onLeave)) {
					whenTransitionEnds(el, type, leaveDuration, resolve2);
				}
			});
			callHook2(onLeave, [el, resolve2]);
		},
		onEnterCancelled(el) {
			finishEnter(el, false, void 0, true);
			callHook2(onEnterCancelled, [el]);
		},
		onAppearCancelled(el) {
			finishEnter(el, true, void 0, true);
			callHook2(onAppearCancelled, [el]);
		},
		onLeaveCancelled(el) {
			finishLeave(el);
			callHook2(onLeaveCancelled, [el]);
		},
	});
});
/** @line 135 */
(function jl(e) {
	let t = {};
	for (let C in e) C in Hl || (t[C] = e[C]);
	if (e.css === !1) return t;
	let {
			name: n = "v",
			type: s,
			duration: r,
			enterFromClass: o = `${n}-enter-from`,
			enterActiveClass: i = `${n}-enter-active`,
			enterToClass: c = `${n}-enter-to`,
			appearFromClass: l = o,
			appearActiveClass: u = i,
			appearToClass: f = c,
			leaveFromClass: a = `${n}-leave-from`,
			leaveActiveClass: g = `${n}-leave-active`,
			leaveToClass: y = `${n}-leave-to`,
		} = e,
		m = _p(r),
		b = m && m[0],
		L = m && m[1],
		{
			onBeforeEnter: U,
			onEnter: O,
			onEnterCancelled: h,
			onLeave: E,
			onLeaveCancelled: _,
			onBeforeAppear: A = U,
			onAppear: N = O,
			onAppearCancelled: w = h,
		} = t,
		V = (C, W, Y, J) => {
			((C._enterResolve = void 0),
				(C._enterCancelled = J),
				Ht(C, W ? f : c),
				Ht(C, W ? u : i),
				Y && Y());
		},
		I = (C, W) => {
			((C._leaveResolve = void 0), (C._isLeaving = !1), Ht(C, a), Ht(C, y), Ht(C, g), W && W());
		},
		P = (C) => (W, Y) => {
			let J = C ? N : O,
				F = () => {
					W._enterResolve === F && V(W, C, Y);
				};
			((W._enterResolve = F),
				an(J, [W, F]),
				vl(() => {
					(Ht(W, C ? l : o), W._enterResolve === F && (ut(W, C ? f : c), yl(J) || Nl(W, s, b, F)));
				}));
		};
	return te(t, {
		onBeforeEnter(C) {
			(an(U, [C]), ut(C, o), ut(C, i));
		},
		onBeforeAppear(C) {
			(an(A, [C]), ut(C, l), ut(C, u));
		},
		onEnter: P(!1),
		onAppear: P(!0),
		onLeave(C, W) {
			C._isLeaving = !0;
			let Y = () => {
				C._leaveResolve === Y && I(C, W);
			};
			((C._leaveResolve = Y),
				ut(C, a),
				C._enterCancelled ? (ut(C, g), Io(C)) : (Io(C), ut(C, g)),
				vl(() => {
					C._leaveResolve === Y && (Ht(C, a), ut(C, y), yl(E) || Nl(C, s, L, Y));
				}),
				an(E, [C, Y]));
		},
		onEnterCancelled(C) {
			(V(C, !1, void 0, !0), an(h, [C]));
		},
		onAppearCancelled(C) {
			(V(C, !0, void 0, !0), an(w, [C]));
		},
		onLeaveCancelled(C) {
			(I(C), an(_, [C]));
		},
	});
});
/** @line 135 */
(function oz(e) {
	let t = {};
	for (let n in e) n in o$ || (t[n] = e[n]);
	if (!1 === e.css) return t;
	let {
			name: n = "v",
			type: r,
			duration: l,
			enterFromClass: i = `${n}-enter-from`,
			enterActiveClass: o = `${n}-enter-active`,
			enterToClass: s = `${n}-enter-to`,
			appearFromClass: a = i,
			appearActiveClass: u = o,
			appearToClass: c = s,
			leaveFromClass: f = `${n}-leave-from`,
			leaveActiveClass: d = `${n}-leave-active`,
			leaveToClass: p = `${n}-leave-to`,
		} = e,
		h = (function (e) {
			if (null == e) return null;
			{
				if (M(e))
					return [
						(function (e) {
							return ee(e);
						})(e.enter),
						(function (e) {
							return ee(e);
						})(e.leave),
					];
				let t = (function (e) {
					return ee(e);
				})(e);
				return [t, t];
			}
		})(l),
		_ = h && h[0],
		v = h && h[1],
		{
			onBeforeEnter: g,
			onEnter: m,
			onEnterCancelled: y,
			onLeave: b,
			onLeaveCancelled: S,
			onBeforeAppear: E = g,
			onAppear: T = m,
			onAppearCancelled: x = y,
		} = t,
		O = (e, t, n, r) => {
			((e._enterResolve = void 0),
				(e._enterCancelled = r),
				oY(e, t ? c : s),
				oY(e, t ? u : o),
				n && n());
		},
		C = (e, t) => {
			((e._leaveResolve = void 0), (e._isLeaving = !1), oY(e, f), oY(e, p), oY(e, d), t && t());
		},
		w = (e) => (t, n) => {
			let l = e ? T : m,
				o = () => {
					t._enterResolve === o && O(t, e, n);
				};
			((t._enterResolve = o),
				oB(l, [t, o]),
				oq(() => {
					(oY(t, e ? a : i), t._enterResolve === o && (oK(t, e ? c : s), oW(l) || oX(t, r, _, o)));
				}));
		};
	return k(t, {
		onBeforeEnter(e) {
			(oB(g, [e]), oK(e, i), oK(e, o));
		},
		onBeforeAppear(e) {
			(oB(E, [e]), oK(e, a), oK(e, u));
		},
		onEnter: w(!1),
		onAppear: w(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && C(e, t);
			};
			((e._leaveResolve = n),
				oK(e, f),
				e._enterCancelled ? (oK(e, d), o0(e)) : (o0(e), oK(e, d)),
				oq(() => {
					e._leaveResolve === n && (oY(e, f), oK(e, p), oW(b) || oX(e, r, v, n));
				}),
				oB(b, [e, n]));
		},
		onEnterCancelled(e) {
			(O(e, !1, void 0, !0), oB(y, [e]));
		},
		onAppearCancelled(e) {
			(O(e, !0, void 0, !0), oB(x, [e]));
		},
		onLeaveCancelled(e) {
			(C(e), oB(S, [e]));
		},
	});
});
/** @line 172 */
(el, isAppear, done, isCancelled) => {
	el._enterResolve = void 0;
	el._enterCancelled = isCancelled;
	removeTransitionClass(el, isAppear ? appearToClass : enterToClass);
	removeTransitionClass(el, isAppear ? appearActiveClass : enterActiveClass);
	done && done();
};
/** @line 172 */
(C, W, Y, J) => {
	((C._enterResolve = void 0),
		(C._enterCancelled = J),
		Ht(C, W ? f : c),
		Ht(C, W ? u : i),
		Y && Y());
};
/** @line 179 */
(el, done) => {
	el._leaveResolve = void 0;
	el._isLeaving = false;
	removeTransitionClass(el, leaveFromClass);
	removeTransitionClass(el, leaveToClass);
	removeTransitionClass(el, leaveActiveClass);
	done && done();
};
/** @line 179 */
(C, W) => {
	((C._leaveResolve = void 0), (C._isLeaving = !1), Ht(C, a), Ht(C, y), Ht(C, g), W && W());
};
/** @line 187 */
(isAppear) => {
	return (el, done) => {
		const hook = isAppear ? onAppear : onEnter;
		const resolve2 = () => {
			if (el._enterResolve === resolve2) {
				finishEnter(el, isAppear, done);
			}
		};
		el._enterResolve = resolve2;
		callHook2(hook, [el, resolve2]);
		nextFrame(() => {
			removeTransitionClass(el, isAppear ? appearFromClass : enterFromClass);
			if (el._enterResolve !== resolve2) {
				return;
			}
			addTransitionClass(el, isAppear ? appearToClass : enterToClass);
			if (!hasExplicitCallback(hook)) {
				whenTransitionEnds(el, type, enterDuration, resolve2);
			}
		});
	};
};
/** @line 187 */
(C) => (W, Y) => {
	let J = C ? N : O,
		F = () => {
			W._enterResolve === F && V(W, C, Y);
		};
	((W._enterResolve = F),
		an(J, [W, F]),
		vl(() => {
			(Ht(W, C ? l : o), W._enterResolve === F && (ut(W, C ? f : c), yl(J) || Nl(W, s, b, F)));
		}));
};
/** @line 188 */
(el, done) => {
	const hook = isAppear ? onAppear : onEnter;
	const resolve2 = () => {
		if (el._enterResolve === resolve2) {
			finishEnter(el, isAppear, done);
		}
	};
	el._enterResolve = resolve2;
	callHook2(hook, [el, resolve2]);
	nextFrame(() => {
		removeTransitionClass(el, isAppear ? appearFromClass : enterFromClass);
		if (el._enterResolve !== resolve2) {
			return;
		}
		addTransitionClass(el, isAppear ? appearToClass : enterToClass);
		if (!hasExplicitCallback(hook)) {
			whenTransitionEnds(el, type, enterDuration, resolve2);
		}
	});
};
/** @line 188 */
(W, Y) => {
	let J = C ? N : O,
		F = () => {
			W._enterResolve === F && V(W, C, Y);
		};
	((W._enterResolve = F),
		an(J, [W, F]),
		vl(() => {
			(Ht(W, C ? l : o), W._enterResolve === F && (ut(W, C ? f : c), yl(J) || Nl(W, s, b, F)));
		}));
};
/** @line 197 */
() => {
	removeTransitionClass(el, isAppear ? appearFromClass : enterFromClass);
	if (el._enterResolve !== resolve2) {
		return;
	}
	addTransitionClass(el, isAppear ? appearToClass : enterToClass);
	if (!hasExplicitCallback(hook)) {
		whenTransitionEnds(el, type, enterDuration, resolve2);
	}
};
/** @line 197 */
() => {
	(Ht(W, C ? l : o), W._enterResolve === F && (ut(W, C ? f : c), yl(J) || Nl(W, s, b, F)));
};
/** @line 222 */
({
	method(el, done) {
		el._isLeaving = true;
		const resolve2 = () => {
			if (el._leaveResolve === resolve2) {
				finishLeave(el, done);
			}
		};
		el._leaveResolve = resolve2;
		addTransitionClass(el, leaveFromClass);
		if (!el._enterCancelled) {
			forceReflow(el);
			addTransitionClass(el, leaveActiveClass);
		} else {
			addTransitionClass(el, leaveActiveClass);
			forceReflow(el);
		}
		nextFrame(() => {
			if (el._leaveResolve !== resolve2) {
				return;
			}
			removeTransitionClass(el, leaveFromClass);
			addTransitionClass(el, leaveToClass);
			if (!hasExplicitCallback(onLeave)) {
				whenTransitionEnds(el, type, leaveDuration, resolve2);
			}
		});
		callHook2(onLeave, [el, resolve2]);
	},
});
/** @line 222 */
({
	method(C, W) {
		C._isLeaving = !0;
		let Y = () => {
			C._leaveResolve === Y && I(C, W);
		};
		((C._leaveResolve = Y),
			ut(C, a),
			C._enterCancelled ? (ut(C, g), Io(C)) : (Io(C), ut(C, g)),
			vl(() => {
				C._leaveResolve === Y && (Ht(C, a), ut(C, y), yl(E) || Nl(C, s, L, Y));
			}),
			an(E, [C, Y]));
	},
});
/** @line 238 */
() => {
	if (el._leaveResolve !== resolve2) {
		return;
	}
	removeTransitionClass(el, leaveFromClass);
	addTransitionClass(el, leaveToClass);
	if (!hasExplicitCallback(onLeave)) {
		whenTransitionEnds(el, type, leaveDuration, resolve2);
	}
};
/** @line 238 */
() => {
	C._leaveResolve === Y && (Ht(C, a), ut(C, y), yl(E) || Nl(C, s, L, Y));
};
/** @line 264 */
(function normalizeDuration(duration) {
	if (duration == null) {
		return null;
	} else if (isObject(duration)) {
		return [NumberOf(duration.enter), NumberOf(duration.leave)];
	} else {
		const n = NumberOf(duration);
		return [n, n];
	}
});
/** @line 264 */
(function _p(e) {
	if (e == null) return null;
	if (ee(e)) return [Ao(e.enter), Ao(e.leave)];
	{
		let t = Ao(e);
		return [t, t];
	}
});
/** @line 281 */
(function addTransitionClass(el, cls) {
	cls.split(/\s+/).forEach((c) => c && el.classList.add(c));
	(el[vtcKey] || (el[vtcKey] = /* @__PURE__ */ new Set())).add(cls);
});
/** @line 281 */
(function ut(e, t) {
	(t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Sn] || (e[Sn] = new Set())).add(t));
});
/** @line 285 */
(function removeTransitionClass(el, cls) {
	cls.split(/\s+/).forEach((c) => c && el.classList.remove(c));
	const _vtc = el[vtcKey];
	if (_vtc) {
		_vtc.delete(cls);
		if (!_vtc.size) {
			el[vtcKey] = void 0;
		}
	}
});
/** @line 285 */
(function Ht(e, t) {
	t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
	let n = e[Sn];
	n && (n.delete(t), n.size || (e[Sn] = void 0));
});
/** @line 301 */
(function whenTransitionEnds(el, expectedType, explicitTimeout, resolve2) {
	const id = (el._endId = ++endId);
	const resolveIfNotStale = () => {
		if (id === el._endId) {
			resolve2();
		}
	};
	if (explicitTimeout != null) {
		return setTimeout(resolveIfNotStale, explicitTimeout);
	}
	const { type, timeout, propCount } = getTransitionInfo(el, expectedType);
	if (!type) {
		return resolve2();
	}
	const endEvent = type + "end";
	let ended = 0;
	const end = () => {
		el.removeEventListener(endEvent, onEnd);
		resolveIfNotStale();
	};
	const onEnd = (e) => {
		if (e.target === el && ++ended >= propCount) {
			end();
		}
	};
	setTimeout(() => {
		if (ended < propCount) {
			end();
		}
	}, timeout + 1);
	el.addEventListener(endEvent, onEnd);
});
/** @line 301 */
(function Nl(e, t, n, s) {
	let r = (e._endId = ++mp),
		o = () => {
			r === e._endId && s();
		};
	if (n != null) return setTimeout(o, n);
	let { type: i, timeout: c, propCount: l } = Bl(e, t);
	if (!i) return s();
	let u = i + "end",
		f = 0,
		a = () => {
			(e.removeEventListener(u, g), o());
		},
		g = (y) => {
			y.target === e && ++f >= l && a();
		};
	(setTimeout(() => {
		f < l && a();
	}, c + 1),
		e.addEventListener(u, g));
});
/** @line 301 */
(function oX(e, t, n, r) {
	let l = (e._endId = ++oG),
		i = () => {
			l === e._endId && r();
		};
	if (null != n) return setTimeout(i, n);
	let { type: o, timeout: s, propCount: a } = oJ(e, t);
	if (!o) return r();
	let u = o + "end",
		c = 0,
		f = () => {
			(e.removeEventListener(u, d), i());
		},
		d = (t) => {
			t.target === e && ++c >= a && f();
		};
	(setTimeout(() => {
		c < a && f();
	}, s + 1),
		e.addEventListener(u, d));
});
/** @line 333 */
(function getTransitionInfo(el, expectedType) {
	const styles = window.getComputedStyle(el);
	const getStyleProperties = (key) => (styles[key] || "").split(", ");
	const transitionDelays = getStyleProperties(`${TRANSITION}Delay`);
	const transitionDurations = getStyleProperties(`${TRANSITION}Duration`);
	const transitionTimeout = getTimeout(transitionDelays, transitionDurations);
	const animationDelays = getStyleProperties(`${ANIMATION}Delay`);
	const animationDurations = getStyleProperties(`${ANIMATION}Duration`);
	const animationTimeout = getTimeout(animationDelays, animationDurations);
	let type = null;
	let timeout = 0;
	let propCount = 0;
	if (expectedType === TRANSITION) {
		if (transitionTimeout > 0) {
			type = TRANSITION;
			timeout = transitionTimeout;
			propCount = transitionDurations.length;
		}
	} else if (expectedType === ANIMATION) {
		if (animationTimeout > 0) {
			type = ANIMATION;
			timeout = animationTimeout;
			propCount = animationDurations.length;
		}
	} else {
		timeout = Math.max(transitionTimeout, animationTimeout);
		type = timeout > 0 ? (transitionTimeout > animationTimeout ? TRANSITION : ANIMATION) : null;
		propCount = type
			? type === TRANSITION
				? transitionDurations.length
				: animationDurations.length
			: 0;
	}
	const hasTransform =
		type === TRANSITION &&
		/\b(?:transform|all)(?:,|$)/.test(getStyleProperties(`${TRANSITION}Property`).toString());
	return {
		type,
		timeout,
		propCount,
		hasTransform,
	};
});
/** @line 333 */
(function Bl(e, t) {
	let n = window.getComputedStyle(e),
		s = (m) => (n[m] || "").split(", "),
		r = s(`${Ft}Delay`),
		o = s(`${Ft}Duration`),
		i = bl(r, o),
		c = s(`${us}Delay`),
		l = s(`${us}Duration`),
		u = bl(c, l),
		f = null,
		a = 0,
		g = 0;
	t === Ft
		? i > 0 && ((f = Ft), (a = i), (g = o.length))
		: t === us
			? u > 0 && ((f = us), (a = u), (g = l.length))
			: ((a = Math.max(i, u)),
				(f = a > 0 ? (i > u ? Ft : us) : null),
				(g = f ? (f === Ft ? o.length : l.length) : 0));
	let y = f === Ft && /\b(?:transform|all)(?:,|$)/.test(s(`${Ft}Property`).toString());
	return { type: f, timeout: a, propCount: g, hasTransform: y };
});
/** @line 333 */
(function oJ(e, t) {
	let n = window.getComputedStyle(e),
		r = (e) => (n[e] || "").split(", "),
		l = r(`${oL}Delay`),
		i = r(`${oL}Duration`),
		o = oZ(l, i),
		s = r(`${oU}Delay`),
		a = r(`${oU}Duration`),
		u = oZ(s, a),
		c = null,
		f = 0,
		d = 0;
	t === oL
		? o > 0 && ((c = oL), (f = o), (d = i.length))
		: t === oU
			? u > 0 && ((c = oU), (f = u), (d = a.length))
			: (d = (c = (f = Math.max(o, u)) > 0 ? (o > u ? oL : oU) : null)
					? c === oL
						? i.length
						: a.length
					: 0);
	let p = c === oL && /\b(?:transform|all)(?:,|$)/.test(r(`${oL}Property`).toString());
	return { type: c, timeout: f, propCount: d, hasTransform: p };
});
/** @line 372 */
(function getTimeout(delays, durations) {
	while (delays.length < durations.length) {
		delays = delays.concat(delays);
	}
	return Math.max(...durations.map((d, i) => toMs(d) + toMs(delays[i])));
});
/** @line 372 */
(function bl(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((n, s) => Ol(n) + Ol(e[s])));
});
/** @line 387 */
(function patchClass(el, value, isSVG) {
	const transitionClasses = el[vtcKey];
	if (transitionClasses) {
		value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
	}
	if (value == null) {
		el.removeAttribute("class");
	} else if (isSVG) {
		el.setAttribute("class", value);
	} else {
		el.className = value;
	}
});
/** @line 387 */
(function Ep(e, t, n) {
	let s = e[Sn];
	(s && (t = (t ? [t, ...s] : [...s]).join(" ")),
		t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : (e.className = t));
});
/** @line 406 */
({
	method(el, { value }, vnode) {
		el[vShowOriginalDisplay] = resolveOriginalDisplay(el, vnode);
		const { transition } = vnode;
		if (transition && value) {
			transition.beforeEnter(el);
		} else {
			setDisplay(el, value);
		}
	},
});
/** @line 406 */
({
	method(e, { value: t }, n) {
		e[_r] = yp(e, n);
		let { transition: s } = n;
		s && t ? s.beforeEnter(e) : fs(e, t);
	},
});
/** @line 420 */
({
	method(el, { value, oldValue }, { transition }) {
		if (!value === !oldValue) return;
		if (transition) {
			if (value) {
				transition.beforeEnter(el);
				setDisplay(el, true);
				transition.enter(el);
			} else {
				transition.leave(el, () => {
					setDisplay(el, false);
				});
			}
		} else {
			setDisplay(el, value);
		}
	},
});
/** @line 420 */
({
	method(e, { value: t, oldValue: n }, { transition: s }) {
		!t != !n &&
			(s
				? t
					? (s.beforeEnter(e), fs(e, !0), s.enter(e))
					: s.leave(e, () => {
							fs(e, !1);
						})
				: fs(e, t));
	},
});
/** @line 445 */
(function resolveOriginalDisplay(el, { props }) {
	let display = el.style.display;
	const style = props && props.style;
	if (display === "none" && style) {
		patchStyle(scratch || (scratch = document.createElement("div")), null, style);
		display = scratch.style.display;
		scratch.style.cssText = "";
	}
	return display === "none" ? "" : display;
});
/** @line 445 */
(function yp(e, { props: t }) {
	let n = e.style.display,
		s = t && t.style;
	return (
		n === "none" &&
			s &&
			(Gl(pr || (pr = document.createElement("div")), null, s),
			(n = pr.style.display),
			(pr.style.cssText = "")),
		n === "none" ? "" : n
	);
});
/** @line 464 */
(function useCssVars(getter) {
	const instance = getCurrentInstance();
	if (!instance) {
		return;
	}
	const updateTeleports = (vars = getter(instance.proxy)) => {
		Array.from(document.querySelectorAll(`[data-v-owner="${instance.uid}"]`)).forEach((node) =>
			setVarsOnNode(node, vars),
		);
	};
	const owner = {
		uid: String(instance.uid),
		update: updateTeleports,
	};
	onScopeDispose(() => (owner.update = void 0));
	instance.ut = (start, end) => {
		if (start) {
			start[TELEPORT_KEY] = [end, owner];
			observeTeleport(start);
			markTeleport(start);
		}
		updateTeleports();
	};
	if (false) {
		instance.getCssVars = () => getter(instance.proxy);
	}
	const setVars = () => {
		const vars = getter(instance.proxy);
		if (instance.ce) {
			setVarsOnNode(instance.ce, vars);
		} else {
			setVarsOnVNode(instance.subTree, vars);
		}
		updateTeleports(vars);
	};
	onBeforeUpdate(() => {
		queuePostFlushCb(setVars);
	});
	onMounted(() => {
		watch2(setVars, NOOP, { flush: "post" });
		const ob = new MutationObserver(setVars);
		ob.observe(instance.subTree.el.parentNode, { childList: true });
		onUnmounted(() => ob.disconnect());
	});
});
/** @line 464 */
(function Np(e) {
	let t = xe();
	if (!t) return;
	let n = (o = e(t.proxy)) => {
			Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach((i) => mr(i, o));
		},
		s = { uid: String(t.uid), update: n };
	(Gt(() => (s.update = void 0)),
		(t.ut = (o, i) => {
			(o && ((o[Dn] = [i, s]), Yl(o), $o(o)), n());
		}));
	let r = () => {
		let o = e(t.proxy);
		(t.ce ? mr(t.ce, o) : Lo(t.subTree, o), n(o));
	};
	(ir(() => {
		lt(r);
	}),
		wn(() => {
			tn(r, Oe, { flush: "post" });
			let o = new MutationObserver(r);
			(o.observe(t.subTree.el.parentNode, { childList: !0 }), lr(() => o.disconnect()));
		}));
});
/** @line 491 */
() => {
	const vars = getter(instance.proxy);
	if (instance.ce) {
		setVarsOnNode(instance.ce, vars);
	} else {
		setVarsOnVNode(instance.subTree, vars);
	}
	updateTeleports(vars);
};
/** @line 491 */
() => {
	let o = e(t.proxy);
	(t.ce ? mr(t.ce, o) : Lo(t.subTree, o), n(o));
};
/** @line 491 */
() => {
	let r = e(t.proxy);
	(t.ce
		? st(t.ce, r)
		: (function e(t, n) {
				if (128 & t.shapeFlag) {
					let r = t.suspense;
					((t = r.activeBranch),
						r.pendingBranch &&
							!r.isHydrating &&
							r.effects.push(() => {
								e(r.activeBranch, n);
							}));
				}
				for (; t.component;) t = t.component.subTree;
				if (1 & t.shapeFlag && t.el) st(t.el, n);
				else if (t.type === iR) t.children.forEach((t) => e(t, n));
				else if (t.type === iI) {
					let { el: e, anchor: r } = t;
					for (; e && (st(e, n), e !== r);) e = e.nextSibling;
				}
			})(t.subTree, r),
		n(r));
};
/** @line 503 */
() => {
	watch2(setVars, NOOP, { flush: "post" });
	const ob = new MutationObserver(setVars);
	ob.observe(instance.subTree.el.parentNode, { childList: true });
	onUnmounted(() => ob.disconnect());
};
/** @line 511 */
(function markTeleport(start, added) {
	const [end, owner] = start[TELEPORT_KEY];
	let update;
	if (owner.update) {
		for (let node = start; node && node !== end; node = node.nextSibling) {
			if (
				node.nodeType === 1 &&
				(!added ||
					((added === true || added.has(node)) &&
						(node.getAttribute("data-v-owner") || owner.uid) === owner.uid))
			) {
				node.setAttribute("data-v-owner", owner.uid);
				update = owner.update;
			}
		}
	}
	return update;
});
/** @line 511 */
(function $o(e, t) {
	let [n, s] = e[Dn],
		r;
	if (s.update)
		for (let o = e; o && o !== n; o = o.nextSibling)
			o.nodeType === 1 &&
				(!t || ((t === !0 || t.has(o)) && (o.getAttribute("data-v-owner") || s.uid) === s.uid)) &&
				(o.setAttribute("data-v-owner", s.uid), (r = s.update));
	return r;
});
/** @line 511 */
(function o9(e, t) {
	let n,
		[r, l] = e[o5];
	if (l.update)
		for (let i = e; i && i !== r; i = i.nextSibling)
			1 === i.nodeType &&
				(!t || ((!0 === t || t.has(i)) && (i.getAttribute("data-v-owner") || l.uid) === l.uid)) &&
				(i.setAttribute("data-v-owner", l.uid), (n = l.update));
	return n;
});
/** @line 524 */
(function observeTeleport(start) {
	const container = start.parentNode;
	if (container) {
		let starts = container[TELEPORT_KEY];
		if (!starts) {
			starts = container[TELEPORT_KEY] = /* @__PURE__ */ new Set();
			new MutationObserver(onTeleportMutations).observe(container, {
				childList: true,
			});
		}
		starts.add(start);
	}
});
/** @line 524 */
(function Yl(e) {
	let t = e.parentNode;
	if (t) {
		let n = t[Dn];
		(n || ((n = t[Dn] = new Set()), new MutationObserver(bp).observe(t, { childList: !0 })),
			n.add(e));
	}
});
/** @line 537 */
(function onTeleportMutations(records, ob) {
	const container = records[0].target;
	const starts = container[TELEPORT_KEY];
	const added = /* @__PURE__ */ new Set();
	for (const { addedNodes } of records) {
		addedNodes.forEach((node) => added.add(node));
	}
	const updates = /* @__PURE__ */ new Set();
	starts.forEach((start) => {
		if (start.parentNode !== container) {
			starts.delete(start);
			observeTeleport(start);
			updates.add(markTeleport(start, true));
		} else if (added.size) {
			updates.add(markTeleport(start, added));
		}
	});
	updates.forEach((update) => update && update());
	if (!starts.size) {
		ob.disconnect();
		container[TELEPORT_KEY] = void 0;
	}
});
/** @line 537 */
(function bp(e, t) {
	let n = e[0].target,
		s = n[Dn],
		r = new Set();
	for (let { addedNodes: i } of e) i.forEach((c) => r.add(c));
	let o = new Set();
	(s.forEach((i) => {
		i.parentNode !== n ? (s.delete(i), Yl(i), o.add($o(i, !0))) : r.size && o.add($o(i, r));
	}),
		o.forEach((i) => i && i()),
		s.size || (t.disconnect(), (n[Dn] = void 0)));
});
/** @line 545 */
(start) => {
	if (start.parentNode !== container) {
		starts.delete(start);
		observeTeleport(start);
		updates.add(markTeleport(start, true));
	} else if (added.size) {
		updates.add(markTeleport(start, added));
	}
};
/** @line 545 */
(i) => {
	i.parentNode !== n ? (s.delete(i), Yl(i), o.add($o(i, !0))) : r.size && o.add($o(i, r));
};
/** @line 560 */
(function setVarsOnVNode(vnode, vars) {
	if (vnode.shapeFlag & 128) {
		const suspense = vnode.suspense;
		vnode = suspense.activeBranch;
		if (suspense.pendingBranch && !suspense.isHydrating) {
			suspense.effects.push(() => {
				setVarsOnVNode(suspense.activeBranch, vars);
			});
		}
	}
	while (vnode.component) {
		vnode = vnode.component.subTree;
	}
	if (vnode.shapeFlag & 1 && vnode.el) {
		setVarsOnNode(vnode.el, vars);
	} else if (vnode.type === Fragment) {
		vnode.children.forEach((c) => setVarsOnVNode(c, vars));
	} else if (vnode.type === Static) {
		let { el, anchor } = vnode;
		while (el) {
			setVarsOnNode(el, vars);
			if (el === anchor) break;
			el = el.nextSibling;
		}
	}
});
/** @line 560 */
(function Lo(e, t) {
	if (e.shapeFlag & 128) {
		let n = e.suspense;
		((e = n.activeBranch),
			n.pendingBranch &&
				!n.isHydrating &&
				n.effects.push(() => {
					Lo(n.activeBranch, t);
				}));
	}
	for (; e.component;) e = e.component.subTree;
	if (e.shapeFlag & 1 && e.el) mr(e.el, t);
	else if (e.type === de) e.children.forEach((n) => Lo(n, t));
	else if (e.type === nt) {
		let { el: n, anchor: s } = e;
		for (; n && (mr(n, t), n !== s);) n = n.nextSibling;
	}
});
/** @line 586 */
(function setVarsOnNode(el, vars) {
	if (el.nodeType === 1) {
		const style = el.style;
		let cssText = "";
		for (const key in vars) {
			const value = normalizeCssVarValue(vars[key]);
			style.setProperty(`--${key}`, value);
			cssText += `--${key}: ${value};`;
		}
		style[CSS_VAR_TEXT] = cssText;
	}
});
/** @line 586 */
(function mr(e, t) {
	if (e.nodeType === 1) {
		let n = e.style,
			s = "";
		for (let r in t) {
			let o = ms(t[r]);
			(n.setProperty(`--${r}`, o), (s += `--${r}: ${o};`));
		}
		n[Wl] = s;
	}
});
/** @line 586 */
(function st(e, t) {
	if (1 === e.nodeType) {
		let n = e.style,
			r = "";
		for (let e in t) {
			let l = eA(t[e]);
			(n.setProperty(`--${e}`, l), (r += `--${e}: ${l};`));
		}
		n[o3] = r;
	}
});
/** @line 600 */
(function patchStyle(el, prev, next) {
	const style = el.style;
	const isCssString = isString(next);
	let hasControlledDisplay = false;
	if (next && !isCssString) {
		if (prev) {
			if (!isString(prev)) {
				for (const key in prev) {
					if (next[key] == null) {
						setStyle(style, key, "");
					}
				}
			} else {
				for (const prevStyle of prev.split(";")) {
					const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
					if (next[key] == null) {
						setStyle(style, key, "");
					}
				}
			}
		}
		for (const key in next) {
			if (key === "display") {
				hasControlledDisplay = true;
			}
			const value = next[key];
			if (value != null) {
				if (
					!shouldPreserveTextareaResizeStyle(
						el,
						key,
						!isString(prev) && prev ? prev[key] : void 0,
						value,
					)
				) {
					setStyle(style, key, value);
				}
			} else {
				setStyle(style, key, "");
			}
		}
	} else {
		if (isCssString) {
			if (prev !== next) {
				const cssVarText = style[CSS_VAR_TEXT];
				if (cssVarText) {
					next += ";" + cssVarText;
				}
				style.cssText = next;
				hasControlledDisplay = displayRE.test(next);
			}
		} else if (prev) {
			el.removeAttribute("style");
		}
	}
	if (vShowOriginalDisplay in el) {
		if (!isCssString || prev !== next) {
			el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
		}
		if (el[vShowHidden]) {
			style.display = "none";
		}
	}
});
/** @line 600 */
(function Gl(e, t, n) {
	let s = e.style,
		r = ne(n),
		o = !1;
	if (n && !r) {
		if (t)
			if (ne(t))
				for (let i of t.split(";")) {
					let c = i.slice(0, i.indexOf(":")).trim();
					n[c] == null && ps(s, c, "");
				}
			else for (let i in t) n[i] == null && ps(s, i, "");
		for (let i in n) {
			i === "display" && (o = !0);
			let c = n[i];
			c != null ? Tp(e, i, !ne(t) && t ? t[i] : void 0, c) || ps(s, i, c) : ps(s, i, "");
		}
	} else if (r) {
		if (t !== n) {
			let i = s[Wl];
			(i && (n += ";" + i), (s.cssText = n), (o = Op.test(n)));
		}
	} else t && e.removeAttribute("style");
	_r in e && ((!r || t !== n) && (e[_r] = o ? s.display : ""), e[Uo] && (s.display = "none"));
});
/** @line 600 */
(function sr(e, t, n) {
	let r = e.style,
		l = V(n),
		i = !1;
	if (n && !l) {
		if (t)
			if (V(t))
				for (let e of t.split(";")) {
					let t = e.slice(0, e.indexOf(":")).trim();
					null == n[t] && si(r, t, "");
				}
			else for (let e in t) null == n[e] && si(r, e, "");
		for (let l in n) {
			var o, s, a, u;
			"display" === l && (i = !0);
			let c = n[l];
			null != c
				? ((o = e),
					(s = l),
					(a = !V(t) && t ? t[l] : void 0),
					(u = c),
					("TEXTAREA" === o.tagName && ("width" === s || "height" === s) && V(u) && a === u) ||
						si(r, l, c))
				: si(r, l, "");
		}
	} else if (l) {
		if (t !== n) {
			let e = r[o3];
			(e && (n += ";" + e), (r.cssText = n), (i = sn.test(n)));
		}
	} else t && e.removeAttribute("style");
	o1 in e && ((l && t === n) || (e[o1] = i ? r.display : ""), e[o2] && (r.display = "none"));
});
/** @line 664 */
(function setStyle(style, name, val) {
	if (isArray(val)) {
		val.forEach((v) => setStyle(style, name, v));
	} else {
		if (val == null) val = "";
		if (false) {
			if (semicolonRE.test(val)) {
				warn2(`Unexpected semicolon at the end of '${name}' style value: '${val}'`);
			}
		}
		if (name.startsWith("--")) {
			if (importantRE.test(val)) {
				style.setProperty(name, val.replace(importantRE, ""), "important");
			} else {
				style.setProperty(name, val);
			}
		} else {
			const prefixed = autoPrefix(style, name);
			if (importantRE.test(val)) {
				style.setProperty(hyphenate(prefixed), val.replace(importantRE, ""), "important");
			} else {
				style[prefixed] = val;
			}
		}
	}
});
/** @line 664 */
(function ps(e, t, n) {
	if (H(n)) n.forEach((s) => ps(e, t, s));
	else if ((n == null && (n = ""), t.startsWith("--")))
		dr.test(n) ? e.setProperty(t, n.replace(dr, ""), "important") : e.setProperty(t, n);
	else {
		let s = wp(e, t);
		dr.test(n) ? e.setProperty(we(s), n.replace(dr, ""), "important") : (e[s] = n);
	}
});
/** @line 664 */
(function si(e, t, n) {
	if (A(n)) n.forEach((n) => si(e, t, n));
	else if ((null == n && (n = ""), t.startsWith("--")))
		sl.test(n) ? e.setProperty(t, n.replace(sl, ""), "important") : e.setProperty(t, n);
	else {
		let r = (function (e, t) {
			let n = ss[t];
			if (n) return n;
			let r = z(t);
			if ("filter" !== r && r in e) return (ss[t] = r);
			r = q(r);
			for (let n = 0; n < so.length; n++) {
				let l = so[n] + r;
				if (l in e) return (ss[t] = l);
			}
			return t;
		})(e, t);
		sl.test(n) ? e.setProperty(Y(r), n.replace(sl, ""), "important") : (e[r] = n);
	}
});
/** @line 698 */
(function autoPrefix(style, rawName) {
	const cached = prefixCache[rawName];
	if (cached) {
		return cached;
	}
	let name = camelize(rawName);
	if (name !== "filter" && name in style) {
		return (prefixCache[rawName] = name);
	}
	name = capitalize(name);
	for (let i = 0; i < prefixes.length; i++) {
		const prefixed = prefixes[i] + name;
		if (prefixed in style) {
			return (prefixCache[rawName] = prefixed);
		}
	}
	return rawName;
});
/** @line 698 */
(function wp(e, t) {
	let n = Ro[t];
	if (n) return n;
	let s = pe(t);
	if (s !== "filter" && s in e) return (Ro[t] = s);
	s = Dt(s);
	for (let r = 0; r < wl.length; r++) {
		let o = wl[r] + s;
		if (o in e) return (Ro[t] = o);
	}
	return t;
});
/** @line 721 */
(function patchAttr(el, key, value, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
	if (isSVG && key.startsWith("xlink:")) {
		if (value == null) {
			el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
		} else {
			el.setAttributeNS(xlinkNS, key, value);
		}
	} else {
		if (value == null || (isBoolean && !includeBooleanAttr(value))) {
			el.removeAttribute(key);
		} else {
			el.setAttribute(key, isBoolean ? "" : isSymbol(value) ? String(value) : value);
		}
	}
});
/** @line 721 */
(function Sl(e, t, n, s, r, o = ci(t)) {
	s && t.startsWith("xlink:")
		? n == null
			? e.removeAttributeNS(Tl, t.slice(6, t.length))
			: e.setAttributeNS(Tl, t, n)
		: n == null || (o && !hn(n))
			? e.removeAttribute(t)
			: e.setAttribute(t, o ? "" : De(n) ? String(n) : n);
});
/** @line 721 */
(function su(e, t, n, r, l, i = ef(t)) {
	r && t.startsWith("xlink:")
		? null == n
			? e.removeAttributeNS(sa, t.slice(6, t.length))
			: e.setAttributeNS(sa, t, n)
		: null == n || (i && !ep(n))
			? e.removeAttribute(t)
			: e.setAttribute(t, i ? "" : D(n) ? String(n) : n);
});
/** @line 740 */
(function patchDOMProp(el, key, value, parentComponent, attrName) {
	if (key === "innerHTML" || key === "textContent") {
		if (value != null) {
			el[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value;
		}
		return;
	}
	const tag = el.tagName;
	if (
		key === "value" &&
		tag !== "PROGRESS" && // custom elements may use _value internally
		!tag.includes("-")
	) {
		const oldValue = tag === "OPTION" ? el.getAttribute("value") || "" : el.value;
		const newValue =
			value == null
				? // #11647: value should be set as empty string for null and undefined,
					// but <input type="checkbox"> should be set as 'on'.
					el.type === "checkbox"
					? "on"
					: ""
				: String(value);
		if (oldValue !== newValue || !("_value" in el)) {
			el.value = newValue;
		}
		if (value == null) {
			el.removeAttribute(key);
		}
		el._value = value;
		return;
	}
	let needRemove = false;
	if (value === "" || value == null) {
		const type = typeof el[key];
		if (type === "boolean") {
			value = includeBooleanAttr(value);
		} else if (value == null && type === "string") {
			value = "";
			needRemove = true;
		} else if (type === "number") {
			value = 0;
			needRemove = true;
		}
	}
	try {
		el[key] = value;
	} catch (e) {
		if (false) {
			warn2(
				`Failed setting prop "${key}" on <${tag.toLowerCase()}>: value ${value} is invalid.`,
				e,
			);
		}
	}
	needRemove && el.removeAttribute(attrName || key);
});
/** @line 740 */
(function Dl(e, t, n, s, r) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Ll(n) : n);
		return;
	}
	let o = e.tagName;
	if (t === "value" && o !== "PROGRESS" && !o.includes("-")) {
		let c = o === "OPTION" ? e.getAttribute("value") || "" : e.value,
			l = n == null ? (e.type === "checkbox" ? "on" : "") : String(n);
		((c !== l || !("_value" in e)) && (e.value = l),
			n == null && e.removeAttribute(t),
			(e._value = n));
		return;
	}
	let i = !1;
	if (n === "" || n == null) {
		let c = typeof e[t];
		c === "boolean"
			? (n = hn(n))
			: n == null && c === "string"
				? ((n = ""), (i = !0))
				: c === "number" && ((n = 0), (i = !0));
	}
	try {
		e[t] = n;
	} catch {}
	i && e.removeAttribute(r || t);
});
/** @line 740 */
(function sc(e, t, n, r, l) {
	if ("innerHTML" === t || "textContent" === t) {
		null != n && (e[t] = "innerHTML" === t ? oI(n) : n);
		return;
	}
	let i = e.tagName;
	if ("value" === t && "PROGRESS" !== i && !i.includes("-")) {
		let r = "OPTION" === i ? e.getAttribute("value") || "" : e.value,
			l = null == n ? ("checkbox" === e.type ? "on" : "") : String(n);
		((r === l && "_value" in e) || (e.value = l),
			null == n && e.removeAttribute(t),
			(e._value = n));
		return;
	}
	let o = !1;
	if ("" === n || null == n) {
		let r = typeof e[t];
		"boolean" === r
			? (n = ep(n))
			: null == n && "string" === r
				? ((n = ""), (o = !0))
				: "number" === r && ((n = 0), (o = !0));
	}
	try {
		e[t] = n;
	} catch (e) {}
	o && e.removeAttribute(l || t);
});
/** @line 798 */
(function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
	const invokers = el[veiKey] || (el[veiKey] = {});
	const existingInvoker = invokers[rawName];
	if (nextValue && existingInvoker) {
		existingInvoker.value = false ? sanitizeEventValue(nextValue, rawName) : nextValue;
	} else {
		const [name, options] = parseName(rawName);
		if (nextValue) {
			const invoker = (invokers[rawName] = createInvoker(
				false ? sanitizeEventValue(nextValue, rawName) : nextValue,
				instance,
			));
			addEventListener(el, name, invoker, options);
		} else if (existingInvoker) {
			removeEventListener(el, name, existingInvoker, options);
			invokers[rawName] = void 0;
		}
	}
});
/** @line 798 */
(function Dp(e, t, n, s, r = null) {
	let o = e[Cl] || (e[Cl] = {}),
		i = o[t];
	if (s && i) i.value = s;
	else {
		let [c, l] = xp(t);
		if (s) {
			let u = (o[t] = Pp(s, r));
			wt(e, c, u, l);
		} else i && (Sp(e, c, i, l), (o[t] = void 0));
	}
});
/** @line 819 */
(function parseName(name) {
	let options;
	let m;
	while ((m = name.match(optionsModifierRE)) && !optionsModifierEventRE.test(name)) {
		if (!options) options = {};
		name = name.slice(0, name.length - m[1].length);
		options[m[1].toLowerCase()] = true;
	}
	const event = name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2));
	return [event, options];
});
/** @line 819 */
(function xp(e) {
	let t, n;
	for (; (n = e.match(Cp)) && !Vp.test(e);)
		(t || (t = {}), (e = e.slice(0, e.length - n[1].length)), (t[n[1].toLowerCase()] = !0));
	return [e[2] === ":" ? e.slice(3) : we(e.slice(2)), t];
});
/** @line 833 */
(function createInvoker(initialValue, instance) {
	const invoker = (e) => {
		if (!e._vts) {
			e._vts = Date.now();
		} else if (e._vts <= invoker.attached) {
			return;
		}
		const value = invoker.value;
		if (isArray(value)) {
			const originalStop = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				originalStop.call(e);
				e._stopped = true;
			};
			const handlers = value.slice();
			const args = [e];
			for (let i = 0; i < handlers.length; i++) {
				if (e._stopped) {
					break;
				}
				const handler = handlers[i];
				if (handler) {
					callWithAsyncErrorHandling(handler, instance, 5, args);
				}
			}
		} else {
			callWithAsyncErrorHandling(value, instance, 5, [e]);
		}
	};
	invoker.value = initialValue;
	invoker.attached = getNow();
	return invoker;
});
/** @line 833 */
(function Pp(e, t) {
	let n = (s) => {
		if (!s._vts) s._vts = Date.now();
		else if (s._vts <= n.attached) return;
		let r = n.value;
		if (H(r)) {
			let o = s.stopImmediatePropagation;
			s.stopImmediatePropagation = () => {
				(o.call(s), (s._stopped = !0));
			};
			let i = r.slice(),
				c = [s];
			for (let l = 0; l < i.length && !s._stopped; l++) {
				let u = i[l];
				u && Fe(u, t, 5, c);
			}
		} else Fe(r, t, 5, [s]);
	};
	return ((n.value = e), (n.attached = Rp()), n);
});
/** @line 834 */
(e) => {
	if (!e._vts) {
		e._vts = Date.now();
	} else if (e._vts <= invoker.attached) {
		return;
	}
	const value = invoker.value;
	if (isArray(value)) {
		const originalStop = e.stopImmediatePropagation;
		e.stopImmediatePropagation = () => {
			originalStop.call(e);
			e._stopped = true;
		};
		const handlers = value.slice();
		const args = [e];
		for (let i = 0; i < handlers.length; i++) {
			if (e._stopped) {
				break;
			}
			const handler = handlers[i];
			if (handler) {
				callWithAsyncErrorHandling(handler, instance, 5, args);
			}
		}
	} else {
		callWithAsyncErrorHandling(value, instance, 5, [e]);
	}
};
/** @line 834 */
(s) => {
	if (!s._vts) s._vts = Date.now();
	else if (s._vts <= n.attached) return;
	let r = n.value;
	if (H(r)) {
		let o = s.stopImmediatePropagation;
		s.stopImmediatePropagation = () => {
			(o.call(s), (s._stopped = !0));
		};
		let i = r.slice(),
			c = [s];
		for (let l = 0; l < i.length && !s._stopped; l++) {
			let u = i[l];
			u && Fe(u, t, 5, c);
		}
	} else Fe(r, t, 5, [s]);
};
/** @line 834 */
(e) => {
	if (e._vts) {
		if (e._vts <= i.attached) return;
	} else e._vts = Date.now();
	let t = i.value;
	if (A(t)) {
		let n = e.stopImmediatePropagation;
		e.stopImmediatePropagation = () => {
			(n.call(e), (e._stopped = !0));
		};
		let r = t.slice(),
			l = [e];
		for (let t = 0; t < r.length && !e._stopped; t++) {
			let e = r[t];
			e && nu(e, s, 5, l);
		}
	} else nu(t, s, 5, [e]);
};
/** @line 887 */
(key) =>
	key.charCodeAt(0) === 111 &&
	key.charCodeAt(1) === 110 && // lowercase letter
	key.charCodeAt(2) > 96 &&
	key.charCodeAt(2) < 123;
/** @line 887 */
(e) =>
	111 === e.charCodeAt(0) &&
	110 === e.charCodeAt(1) &&
	e.charCodeAt(2) > 96 &&
	123 > e.charCodeAt(2);
/** @line 889 */
(el, key, prevValue, nextValue, namespace, parentComponent) => {
	const isSVG = namespace === "svg";
	if (key === "class") {
		patchClass(el, nextValue, isSVG);
	} else if (key === "style") {
		patchStyle(el, prevValue, nextValue);
	} else if (isOn(key)) {
		if (!isModelListener(key)) {
			patchEvent(el, key, prevValue, nextValue, parentComponent);
		}
	} else if (
		key[0] === "."
			? ((key = key.slice(1)), true)
			: key[0] === "^"
				? ((key = key.slice(1)), false)
				: shouldSetAsProp(el, key, nextValue, isSVG)
	) {
		patchDOMProp(el, key, nextValue);
		if (!el.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) {
			patchAttr(el, key, nextValue, isSVG, parentComponent, key !== "value");
		}
	} else if (
		// #11081 force set props for possible async custom element
		el._isVueCE && // #12408 check if it's declared prop or it's async custom element
		(shouldSetAsPropForVueCE(el, key) || // @ts-expect-error _def is private
			(el._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(nextValue))))
	) {
		patchDOMProp(el, camelize(key), nextValue, parentComponent, key);
	} else {
		if (key === "true-value") {
			el._trueValue = nextValue;
		} else if (key === "false-value") {
			el._falseValue = nextValue;
		}
		patchAttr(el, key, nextValue, isSVG);
	}
};
/** @line 889 */
(e, t, n, s, r, o) => {
	let i = r === "svg";
	t === "class"
		? Ep(e, s, i)
		: t === "style"
			? Gl(e, n, s)
			: jt(t)
				? fn(t) || Dp(e, t, n, s, o)
				: (
							t[0] === "."
								? ((t = t.slice(1)), !0)
								: t[0] === "^"
									? ((t = t.slice(1)), !1)
									: kp(e, t, s, i)
					  )
					? (Dl(e, t, s),
						!e.tagName.includes("-") &&
							(t === "value" || t === "checked" || t === "selected") &&
							Sl(e, t, s, i, o, t !== "value"))
					: e._isVueCE && (Mp(e, t) || (e._def.__asyncLoader && (/[A-Z]/.test(t) || !ne(s))))
						? Dl(e, pe(t), s, o, t)
						: (t === "true-value" ? (e._trueValue = s) : t === "false-value" && (e._falseValue = s),
							Sl(e, t, s, i));
};
/** @line 889 */
(e, t, n, r, l, i) => {
	let o = "svg" === l;
	if ("class" === t) {
		var s;
		let t;
		((s = r),
			(t = e[oF]) && (s = (s ? [s, ...t] : [...t]).join(" ")),
			null == s ? e.removeAttribute("class") : o ? e.setAttribute("class", s) : (e.className = s));
	} else
		"style" === t
			? sr(e, n, r)
			: T(t)
				? x(t) ||
					(function (e, t, n, r = null) {
						let l = e[sd] || (e[sd] = {}),
							i = l[t];
						if (n && i) i.value = n;
						else {
							let [a, u] = (function (e) {
								let t, n;
								for (; (n = e.match(sp)) && !sh.test(e);)
									(t || (t = {}),
										(e = e.slice(0, e.length - n[1].length)),
										(t[n[1].toLowerCase()] = !0));
								return [":" === e[2] ? e.slice(3) : Y(e.slice(2)), t];
							})(t);
							if (n) {
								var o, s;
								let i;
								sf(
									e,
									a,
									(l[t] =
										((o = n),
										(s = r),
										((i = (e) => {
											if (e._vts) {
												if (e._vts <= i.attached) return;
											} else e._vts = Date.now();
											let t = i.value;
											if (A(t)) {
												let n = e.stopImmediatePropagation;
												e.stopImmediatePropagation = () => {
													(n.call(e), (e._stopped = !0));
												};
												let r = t.slice(),
													l = [e];
												for (let t = 0; t < r.length && !e._stopped; t++) {
													let e = r[t];
													e && nu(e, s, 5, l);
												}
											} else nu(t, s, 5, [e]);
										}).value = o),
										(i.attached = s_ || (sv.then(() => (s_ = 0)), (s_ = Date.now()))),
										i)),
									u,
								);
							} else i && (e.removeEventListener(a, i, u), (l[t] = void 0));
						}
					})(e, t, r, i)
				: (
							"." === t[0]
								? ((t = t.slice(1)), 0)
								: "^" === t[0]
									? ((t = t.slice(1)), 1)
									: !(function (e, t, n, r) {
											if (r)
												return !!(
													"innerHTML" === t ||
													"textContent" === t ||
													(t in e && sg(t) && I(n))
												);
											if (
												"spellcheck" === t ||
												"draggable" === t ||
												"translate" === t ||
												"autocorrect" === t ||
												("sandbox" === t && "IFRAME" === e.tagName) ||
												"form" === t ||
												("list" === t && "INPUT" === e.tagName) ||
												("type" === t && "TEXTAREA" === e.tagName)
											)
												return !1;
											if ("width" === t || "height" === t) {
												let t = e.tagName;
												if ("IMG" === t || "VIDEO" === t || "CANVAS" === t || "SOURCE" === t)
													return !1;
											}
											return !(sg(t) && V(n)) && t in e;
										})(e, t, r, o)
					  )
					? e._isVueCE &&
						((function (e, t) {
							let n = e._def.props;
							if (!n) return !1;
							let r = z(t);
							return Array.isArray(n)
								? n.some((e) => z(e) === r)
								: Object.keys(n).some((e) => z(e) === r);
						})(e, t) ||
							(e._def.__asyncLoader && (/[A-Z]/.test(t) || !V(r))))
						? sc(e, z(t), r, i, t)
						: ("true-value" === t ? (e._trueValue = r) : "false-value" === t && (e._falseValue = r),
							su(e, t, r, o))
					: (sc(e, t, r),
						e.tagName.includes("-") ||
							("value" !== t && "checked" !== t && "selected" !== t) ||
							su(e, t, r, o, i, "value" !== t));
};
/** @line 920 */
(function shouldSetAsProp(el, key, value, isSVG) {
	if (isSVG) {
		if (key === "innerHTML" || key === "textContent") {
			return true;
		}
		if (key in el && isNativeOn(key) && isFunction(value)) {
			return true;
		}
		return false;
	}
	if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect") {
		return false;
	}
	if (key === "sandbox" && el.tagName === "IFRAME") {
		return false;
	}
	if (key === "form") {
		return false;
	}
	if (key === "list" && el.tagName === "INPUT") {
		return false;
	}
	if (key === "type" && el.tagName === "TEXTAREA") {
		return false;
	}
	if (key === "width" || key === "height") {
		const tag = el.tagName;
		if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") {
			return false;
		}
	}
	if (isNativeOn(key) && isString(value)) {
		return false;
	}
	return key in el;
});
/** @line 920 */
(function kp(e, t, n, s) {
	if (s) return !!(t === "innerHTML" || t === "textContent" || (t in e && Vl(t) && K(n)));
	if (
		t === "spellcheck" ||
		t === "draggable" ||
		t === "translate" ||
		t === "autocorrect" ||
		(t === "sandbox" && e.tagName === "IFRAME") ||
		t === "form" ||
		(t === "list" && e.tagName === "INPUT") ||
		(t === "type" && e.tagName === "TEXTAREA")
	)
		return !1;
	if (t === "width" || t === "height") {
		let r = e.tagName;
		if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE") return !1;
	}
	return Vl(t) && ne(n) ? !1 : t in e;
});
/** @line 956 */
(function shouldSetAsPropForVueCE(el, key) {
	const props =
		// @ts-expect-error _def is private
		el._def.props;
	if (!props) {
		return false;
	}
	const camelKey = camelize(key);
	return Array.isArray(props)
		? props.some((prop) => camelize(prop) === camelKey)
		: Object.keys(props).some((prop) => camelize(prop) === camelKey);
});
/** @line 970 */
(function defineCustomElement(options, extraOptions, _createApp) {
	let Comp = defineComponent(options, extraOptions);
	if (isPlainObject(Comp)) Comp = extend({}, Comp, extraOptions);
	class VueCustomElement extends VueElement {
		constructor(initialProps) {
			super(Comp, initialProps, _createApp);
		}
	}
	VueCustomElement.def = Comp;
	return VueCustomElement;
});
/** @line 970 */
(function ql(e, t, n) {
	let s = or(e, t);
	pn(s) && (s = te({}, s, t));
	class r extends Er {
		constructor(i) {
			super(s, i, n);
		}
	}
	return ((r.def = s), r);
});
/** @line 987 */
(class extends Object {
	constructor(_def, _props = {}, _createApp = createApp) {
		super();
		this._def = _def;
		this._props = _props;
		this._createApp = _createApp;
		this._isVueCE = true;
		this._instance = null;
		this._app = null;
		this._nonce = this._def.nonce;
		this._connected = false;
		this._resolved = false;
		this._patching = false;
		this._dirty = false;
		this._numberProps = null;
		this._styleChildren = /* @__PURE__ */ new WeakSet();
		this._styleAnchors = /* @__PURE__ */ new WeakMap();
		this._ob = null;
		if (this.shadowRoot && _createApp !== createApp) {
			this._root = this.shadowRoot;
		} else {
			if (false) {
				warn2(
					`Custom element has pre-rendered declarative shadow root but is not defined as hydratable. Use \`defineSSRCustomElement\`.`,
				);
			}
			if (_def.shadowRoot !== false) {
				this.attachShadow(
					extend({}, _def.shadowRootOptions, {
						mode: "open",
					}),
				);
				this._root = this.shadowRoot;
			} else {
				this._root = this;
			}
		}
	}
});
/** @line 987 */
(class extends Object {
	constructor(t, n = {}, s = Ho) {
		(super(),
			(this._def = t),
			(this._props = n),
			(this._createApp = s),
			(this._isVueCE = !0),
			(this._instance = null),
			(this._app = null),
			(this._nonce = this._def.nonce),
			(this._connected = !1),
			(this._resolved = !1),
			(this._patching = !1),
			(this._dirty = !1),
			(this._numberProps = null),
			(this._styleChildren = new WeakSet()),
			(this._styleAnchors = new WeakMap()),
			(this._ob = null),
			this.shadowRoot && s !== Ho
				? (this._root = this.shadowRoot)
				: t.shadowRoot !== !1
					? (this.attachShadow(te({}, t.shadowRootOptions, { mode: "open" })),
						(this._root = this.shadowRoot))
					: (this._root = this));
	}
});
/** @line 987 */
(class extends Object {
	constructor(e, t = {}, n = ae) {
		(super(),
			(this._def = e),
			(this._props = t),
			(this._createApp = n),
			(this._isVueCE = !0),
			(this._instance = null),
			(this._app = null),
			(this._nonce = this._def.nonce),
			(this._connected = !1),
			(this._resolved = !1),
			(this._patching = !1),
			(this._dirty = !1),
			(this._numberProps = null),
			(this._styleChildren = new WeakSet()),
			(this._styleAnchors = new WeakMap()),
			(this._ob = null),
			this.shadowRoot && n !== ae
				? (this._root = this.shadowRoot)
				: !1 !== e.shadowRoot
					? (this.attachShadow(k({}, e.shadowRootOptions, { mode: "open" })),
						(this._root = this.shadowRoot))
					: (this._root = this));
	}
});
/** @line 1033 */
({
	method() {
		if (!this.isConnected) return;
		if (!this.shadowRoot && !this._resolved) {
			this._parseSlots();
		}
		this._connected = true;
		let parent = this;
		while (
			(parent =
				parent && // #12479 should check assignedSlot first to get correct parent
				(parent.assignedSlot || parent.parentNode || parent.host))
		) {
			if (parent instanceof _VueElement) {
				this._parent = parent;
				break;
			}
		}
		if (!this._instance) {
			if (this._resolved) {
				this._mount(this._def);
			} else {
				if (parent && parent._pendingResolve) {
					this._pendingResolve = parent._pendingResolve.then(() => {
						this._pendingResolve = void 0;
						if (this.isConnected) {
							return this._resolveDef();
						}
					});
				} else {
					this._resolveDef();
				}
			}
		}
	},
});
/** @line 1033 */
({
	method() {
		if (!this.isConnected) return;
		(!this.shadowRoot && !this._resolved && this._parseSlots(), (this._connected = !0));
		let t = this;
		for (; (t = t && (t.assignedSlot || t.parentNode || t.host));)
			if (t instanceof e) {
				this._parent = t;
				break;
			}
		this._instance ||
			(this._resolved
				? this._mount(this._def)
				: t && t._pendingResolve
					? (this._pendingResolve = t._pendingResolve.then(() => {
							if (((this._pendingResolve = void 0), this.isConnected)) return this._resolveDef();
						}))
					: this._resolveDef());
	},
});
/** @line 1033 */
({
	method() {
		if (!this.isConnected) return;
		(this.shadowRoot || this._resolved || this._parseSlots(), (this._connected = !0));
		let t = this;
		for (; (t = t && (t.assignedSlot || t.parentNode || t.host));)
			if (t instanceof e) {
				this._parent = t;
				break;
			}
		this._instance ||
			(this._resolved
				? this._mount(this._def)
				: t && t._pendingResolve
					? (this._pendingResolve = t._pendingResolve.then(() => {
							if (((this._pendingResolve = void 0), this.isConnected)) return this._resolveDef();
						}))
					: this._resolveDef());
	},
});
/** @line 1078 */
({
	method() {
		this._connected = false;
		nextTick(() => {
			if (!this._connected) {
				if (this._ob) {
					this._ob.disconnect();
					this._ob = null;
				}
				this._app && this._app.unmount();
				if (this._instance) this._instance.ce = void 0;
				this._app = this._instance = null;
				if (this._teleportTargets) {
					this._teleportTargets.clear();
					this._teleportTargets = void 0;
				}
			}
		});
	},
});
/** @line 1078 */
({
	method() {
		((this._connected = !1),
			rs(() => {
				this._connected ||
					(this._ob && (this._ob.disconnect(), (this._ob = null)),
					this._app && this._app.unmount(),
					this._instance && (this._instance.ce = void 0),
					(this._app = this._instance = null),
					this._teleportTargets &&
						(this._teleportTargets.clear(), (this._teleportTargets = void 0)));
			}));
	},
});
/** @line 1078 */
({
	method() {
		((this._connected = !1),
			nm(() => {
				!this._connected &&
					(this._ob && (this._ob.disconnect(), (this._ob = null)),
					this._app && this._app.unmount(),
					this._instance && (this._instance.ce = void 0),
					(this._app = this._instance = null),
					this._teleportTargets &&
						(this._teleportTargets.clear(), (this._teleportTargets = void 0)));
			}));
	},
});
/** @line 1080 */
() => {
	if (!this._connected) {
		if (this._ob) {
			this._ob.disconnect();
			this._ob = null;
		}
		this._app && this._app.unmount();
		if (this._instance) this._instance.ce = void 0;
		this._app = this._instance = null;
		if (this._teleportTargets) {
			this._teleportTargets.clear();
			this._teleportTargets = void 0;
		}
	}
};
/** @line 1080 */
() => {
	this._connected ||
		(this._ob && (this._ob.disconnect(), (this._ob = null)),
		this._app && this._app.unmount(),
		this._instance && (this._instance.ce = void 0),
		(this._app = this._instance = null),
		this._teleportTargets && (this._teleportTargets.clear(), (this._teleportTargets = void 0)));
};
/** @line 1080 */
() => {
	!this._connected &&
		(this._ob && (this._ob.disconnect(), (this._ob = null)),
		this._app && this._app.unmount(),
		this._instance && (this._instance.ce = void 0),
		(this._app = this._instance = null),
		this._teleportTargets && (this._teleportTargets.clear(), (this._teleportTargets = void 0)));
};
/** @line 1104 */
({
	method() {
		if (this._pendingResolve) {
			return this._pendingResolve;
		}
		for (let i = 0; i < this.attributes.length; i++) {
			this._setAttr(this.attributes[i].name);
		}
		this._ob = new MutationObserver(this._processMutations.bind(this));
		this._ob.observe(this, { attributes: true });
		const resolve2 = (def2, isAsync = false) => {
			this._resolved = true;
			this._pendingResolve = void 0;
			const { props, styles } = def2;
			let numberProps;
			if (props && !isArray(props)) {
				for (const key in props) {
					const opt = props[key];
					if (opt === Number || (opt && opt.type === Number)) {
						if (key in this._props) {
							this._props[key] = toNumber(this._props[key]);
						}
						(numberProps || (numberProps = /* @__PURE__ */ Object.create(null)))[camelize(key)] =
							true;
					}
				}
			}
			this._numberProps = numberProps;
			this._resolveProps(def2);
			if (this.shadowRoot) {
				this._applyStyles(styles);
			} else if (false) {
				warn2("Custom element style injection is not supported when using shadowRoot: false");
			}
			if (this._connected) {
				this._mount(def2);
			}
		};
		const asyncDef = this._def.__asyncLoader;
		if (asyncDef) {
			this._pendingResolve = asyncDef().then((def2) => {
				def2.configureApp = this._def.configureApp;
				resolve2((this._def = def2), true);
			});
			return this._pendingResolve;
		} else {
			resolve2(this._def);
		}
	},
});
/** @line 1104 */
({
	method() {
		if (this._pendingResolve) return this._pendingResolve;
		for (let s = 0; s < this.attributes.length; s++) this._setAttr(this.attributes[s].name);
		((this._ob = new MutationObserver(this._processMutations.bind(this))),
			this._ob.observe(this, { attributes: !0 }));
		let t = (s, r = !1) => {
				((this._resolved = !0), (this._pendingResolve = void 0));
				let { props: o, styles: i } = s,
					c;
				if (o && !H(o))
					for (let l in o) {
						let u = o[l];
						(u === Number || (u && u.type === Number)) &&
							(l in this._props && (this._props[l] = dn(this._props[l])),
							((c || (c = Object.create(null)))[pe(l)] = !0));
					}
				((this._numberProps = c),
					this._resolveProps(s),
					this.shadowRoot && this._applyStyles(i),
					this._connected && this._mount(s));
			},
			n = this._def.__asyncLoader;
		if (n)
			return (
				(this._pendingResolve = n().then((s) => {
					((s.configureApp = this._def.configureApp), t((this._def = s), !0));
				})),
				this._pendingResolve
			);
		t(this._def);
	},
});
/** @line 1104 */
({
	method() {
		if (this._pendingResolve) return this._pendingResolve;
		for (let e = 0; e < this.attributes.length; e++) this._setAttr(this.attributes[e].name);
		((this._ob = new MutationObserver(this._processMutations.bind(this))),
			this._ob.observe(this, { attributes: !0 }));
		let e = (e) => {
				let t;
				((this._resolved = !0), (this._pendingResolve = void 0));
				let { props: n, styles: r } = e;
				if (n && !A(n))
					for (let e in n) {
						let r = n[e];
						(r === Number || (r && r.type === Number)) &&
							(e in this._props && (this._props[e] = ee(this._props[e])),
							((t || (t = Object.create(null)))[z(e)] = !0));
					}
				((this._numberProps = t),
					this._resolveProps(e),
					this.shadowRoot && this._applyStyles(r),
					this._connected && this._mount(e));
			},
			t = this._def.__asyncLoader;
		if (t)
			return (
				(this._pendingResolve = t().then((t) => {
					((t.configureApp = this._def.configureApp), e((this._def = t)));
				})),
				this._pendingResolve
			);
		e(this._def);
	},
});
/** @line 1113 */
(def2, isAsync = false) => {
	this._resolved = true;
	this._pendingResolve = void 0;
	const { props, styles } = def2;
	let numberProps;
	if (props && !isArray(props)) {
		for (const key in props) {
			const opt = props[key];
			if (opt === Number || (opt && opt.type === Number)) {
				if (key in this._props) {
					this._props[key] = toNumber(this._props[key]);
				}
				(numberProps || (numberProps = /* @__PURE__ */ Object.create(null)))[camelize(key)] = true;
			}
		}
	}
	this._numberProps = numberProps;
	this._resolveProps(def2);
	if (this.shadowRoot) {
		this._applyStyles(styles);
	} else if (false) {
		warn2("Custom element style injection is not supported when using shadowRoot: false");
	}
	if (this._connected) {
		this._mount(def2);
	}
};
/** @line 1113 */
(s, r = !1) => {
	((this._resolved = !0), (this._pendingResolve = void 0));
	let { props: o, styles: i } = s,
		c;
	if (o && !H(o))
		for (let l in o) {
			let u = o[l];
			(u === Number || (u && u.type === Number)) &&
				(l in this._props && (this._props[l] = dn(this._props[l])),
				((c || (c = Object.create(null)))[pe(l)] = !0));
		}
	((this._numberProps = c),
		this._resolveProps(s),
		this.shadowRoot && this._applyStyles(i),
		this._connected && this._mount(s));
};
/** @line 1113 */
(e) => {
	let t;
	((this._resolved = !0), (this._pendingResolve = void 0));
	let { props: n, styles: r } = e;
	if (n && !A(n))
		for (let e in n) {
			let r = n[e];
			(r === Number || (r && r.type === Number)) &&
				(e in this._props && (this._props[e] = ee(this._props[e])),
				((t || (t = Object.create(null)))[z(e)] = !0));
		}
	((this._numberProps = t),
		this._resolveProps(e),
		this.shadowRoot && this._applyStyles(r),
		this._connected && this._mount(e));
};
/** @line 1153 */
({
	method(def2) {
		if (__VUE_PROD_DEVTOOLS__ && !def2.name) {
			def2.name = "VueElement";
		}
		this._app = this._createApp(def2);
		this._inheritParentContext();
		if (def2.configureApp) {
			def2.configureApp(this._app);
		}
		this._app._ceVNode = this._createVNode();
		this._app.mount(this._root);
		const exposed = this._instance && this._instance.exposed;
		if (!exposed) return;
		for (const key in exposed) {
			if (!hasOwn(this, key)) {
				Object.defineProperty(this, key, {
					// unwrap ref to be consistent with public instance behavior
					get: () => unref(exposed[key]),
				});
			} else if (false) {
				warn2(`Exposed property "${key}" already exists on custom element.`);
			}
		}
	},
});
/** @line 1153 */
({
	method(t) {
		(__VUE_PROD_DEVTOOLS__ && !t.name && (t.name = "VueElement"),
			(this._app = this._createApp(t)),
			this._inheritParentContext(),
			t.configureApp && t.configureApp(this._app),
			(this._app._ceVNode = this._createVNode()),
			this._app.mount(this._root));
		let n = this._instance && this._instance.exposed;
		if (n) for (let s in n) Q(this, s) || Object.defineProperty(this, s, { get: () => Jt(n[s]) });
	},
});
/** @line 1177 */
({
	method(def2) {
		const { props } = def2;
		const declaredPropKeys = isArray(props) ? props : Object.keys(props || {});
		for (const key of Object.keys(this)) {
			if (key[0] !== "_" && declaredPropKeys.includes(key)) {
				this._setProp(key, this[key]);
			}
		}
		for (const key of declaredPropKeys.map(camelize)) {
			if (false) {
				warn2(
					`Custom element prop "${key}" conflicts with an existing property on the element and will overwrite it.`,
				);
			}
			Object.defineProperty(this, key, {
				get() {
					return this._getProp(key);
				},
				set(val) {
					this._setProp(key, val, true, !this._patching);
				},
			});
		}
	},
});
/** @line 1177 */
({
	method(t) {
		let { props: n } = t,
			s = H(n) ? n : Object.keys(n || {});
		for (let r of Object.keys(this)) r[0] !== "_" && s.includes(r) && this._setProp(r, this[r]);
		for (let r of s.map(pe))
			Object.defineProperty(this, r, {
				get() {
					return this._getProp(r);
				},
				set(o) {
					this._setProp(r, o, !0, !this._patching);
				},
			});
	},
});
/** @line 1177 */
({
	method(e) {
		let { props: t } = e,
			n = A(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) "_" !== e[0] && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(z))
			Object.defineProperty(this, e, {
				get() {
					return this._getProp(e);
				},
				set(t) {
					this._setProp(e, t, !0, !this._patching);
				},
			});
	},
});
/** @line 1201 */
({
	method(key) {
		if (key.startsWith("data-v-")) return;
		const has = this.hasAttribute(key);
		let value = has ? this.getAttribute(key) : REMOVAL;
		const camelKey = camelize(key);
		if (has && this._numberProps && this._numberProps[camelKey]) {
			value = toNumber(value);
		}
		this._setProp(camelKey, value, false, true);
	},
});
/** @line 1201 */
({
	method(t) {
		if (t.startsWith("data-v-")) return;
		let n = this.hasAttribute(t),
			s = n ? this.getAttribute(t) : xl,
			r = pe(t);
		(n && this._numberProps && this._numberProps[r] && (s = dn(s)), this._setProp(r, s, !1, !0));
	},
});
/** @line 1220 */
({
	method(key, val, shouldReflect = true, shouldUpdate = false) {
		if (val !== this._props[key]) {
			this._dirty = true;
			if (val === REMOVAL) {
				delete this._props[key];
			} else {
				this._props[key] = val;
				if (key === "key" && this._app) {
					this._app._ceVNode.key = val;
				}
			}
			if (shouldUpdate && this._instance) {
				this._update();
			}
			if (shouldReflect) {
				const ob = this._ob;
				if (ob) {
					this._processMutations(ob.takeRecords());
					ob.disconnect();
				}
				if (val === true) {
					this.setAttribute(hyphenate(key), "");
				} else if (typeof val === "string" || typeof val === "number") {
					this.setAttribute(hyphenate(key), val + "");
				} else if (!val) {
					this.removeAttribute(hyphenate(key));
				}
				ob && ob.observe(this, { attributes: true });
			}
		}
	},
});
/** @line 1220 */
({
	method(t, n, s = !0, r = !1) {
		if (
			n !== this._props[t] &&
			((this._dirty = !0),
			n === xl
				? delete this._props[t]
				: ((this._props[t] = n), t === "key" && this._app && (this._app._ceVNode.key = n)),
			r && this._instance && this._update(),
			s)
		) {
			let o = this._ob;
			(o && (this._processMutations(o.takeRecords()), o.disconnect()),
				n === !0
					? this.setAttribute(we(t), "")
					: typeof n == "string" || typeof n == "number"
						? this.setAttribute(we(t), n + "")
						: n || this.removeAttribute(we(t)),
				o && o.observe(this, { attributes: !0 }));
		}
	},
});
/** @line 1220 */
({
	method(e, t, n = !0, r = !1) {
		if (
			t !== this._props[e] &&
			((this._dirty = !0),
			t === sy
				? delete this._props[e]
				: ((this._props[e] = t), "key" === e && this._app && (this._app._ceVNode.key = t)),
			r && this._instance && this._update(),
			n)
		) {
			let n = this._ob;
			(n && (this._processMutations(n.takeRecords()), n.disconnect()),
				!0 === t
					? this.setAttribute(Y(e), "")
					: "string" == typeof t || "number" == typeof t
						? this.setAttribute(Y(e), t + "")
						: t || this.removeAttribute(Y(e)),
				n && n.observe(this, { attributes: !0 }));
		}
	},
});
/** @line 1256 */
({
	method() {
		const baseProps = {};
		if (!this.shadowRoot) {
			baseProps.onVnodeMounted = baseProps.onVnodeUpdated = this._renderSlots.bind(this);
		}
		const vnode = createVNode(this._def, extend(baseProps, this._props));
		if (!this._instance) {
			vnode.ce = (instance) => {
				this._instance = instance;
				instance.ce = this;
				instance.isCE = true;
				if (false) {
					instance.ceReload = (newStyles) => {
						if (this._styles) {
							this._styles.forEach((s) => this._root.removeChild(s));
							this._styles.length = 0;
						}
						this._styleAnchors.delete(this._def);
						this._applyStyles(newStyles);
						this._instance = null;
						this._update();
					};
				}
				const dispatch = (event, args) => {
					this.dispatchEvent(
						new CustomEvent(
							event,
							isPlainObject(args[0]) ? extend({ detail: args }, args[0]) : { detail: args },
						),
					);
				};
				instance.emit = (event, ...args) => {
					dispatch(event, args);
					if (hyphenate(event) !== event) {
						dispatch(hyphenate(event), args);
					}
				};
				this._setParent();
			};
		}
		return vnode;
	},
});
/** @line 1256 */
({
	method() {
		let t = {};
		this.shadowRoot || (t.onVnodeMounted = t.onVnodeUpdated = this._renderSlots.bind(this));
		let n = fe(this._def, te(t, this._props));
		return (
			this._instance ||
				(n.ce = (s) => {
					((this._instance = s), (s.ce = this), (s.isCE = !0));
					let r = (o, i) => {
						this.dispatchEvent(
							new CustomEvent(o, pn(i[0]) ? te({ detail: i }, i[0]) : { detail: i }),
						);
					};
					((s.emit = (o, ...i) => {
						(r(o, i), we(o) !== o && r(we(o), i));
					}),
						this._setParent());
				}),
			n
		);
	},
});
/** @line 1263 */
(instance) => {
	this._instance = instance;
	instance.ce = this;
	instance.isCE = true;
	if (false) {
		instance.ceReload = (newStyles) => {
			if (this._styles) {
				this._styles.forEach((s) => this._root.removeChild(s));
				this._styles.length = 0;
			}
			this._styleAnchors.delete(this._def);
			this._applyStyles(newStyles);
			this._instance = null;
			this._update();
		};
	}
	const dispatch = (event, args) => {
		this.dispatchEvent(
			new CustomEvent(
				event,
				isPlainObject(args[0]) ? extend({ detail: args }, args[0]) : { detail: args },
			),
		);
	};
	instance.emit = (event, ...args) => {
		dispatch(event, args);
		if (hyphenate(event) !== event) {
			dispatch(hyphenate(event), args);
		}
	};
	this._setParent();
};
/** @line 1263 */
(s) => {
	((this._instance = s), (s.ce = this), (s.isCE = !0));
	let r = (o, i) => {
		this.dispatchEvent(new CustomEvent(o, pn(i[0]) ? te({ detail: i }, i[0]) : { detail: i }));
	};
	((s.emit = (o, ...i) => {
		(r(o, i), we(o) !== o && r(we(o), i));
	}),
		this._setParent());
};
/** @line 1268 */
(newStyles) => {
	if (this._styles) {
		this._styles.forEach((s) => this._root.removeChild(s));
		this._styles.length = 0;
	}
	this._styleAnchors.delete(this._def);
	this._applyStyles(newStyles);
	this._instance = null;
	this._update();
};
/** @line 1279 */
(event, args) => {
	this.dispatchEvent(
		new CustomEvent(
			event,
			isPlainObject(args[0]) ? extend({ detail: args }, args[0]) : { detail: args },
		),
	);
};
/** @line 1298 */
({
	method(styles, owner, parentComp) {
		if (!styles) return;
		if (owner) {
			if (owner === this._def || this._styleChildren.has(owner)) {
				return;
			}
			this._styleChildren.add(owner);
		}
		const nonce = this._nonce;
		const root = this.shadowRoot;
		const insertionAnchor = parentComp
			? this._getStyleAnchor(parentComp) || this._getStyleAnchor(this._def)
			: this._getRootStyleInsertionAnchor(root);
		let last = null;
		for (let i = styles.length - 1; i >= 0; i--) {
			const s = document.createElement("style");
			if (nonce) s.setAttribute("nonce", nonce);
			s.textContent = styles[i];
			root.insertBefore(s, last || insertionAnchor);
			last = s;
			if (i === 0) {
				if (!parentComp) this._styleAnchors.set(this._def, s);
				if (owner) this._styleAnchors.set(owner, s);
			}
			if (false) {
				if (owner) {
					if (owner.__hmrId) {
						if (!this._childStyles) this._childStyles = /* @__PURE__ */ new Map();
						let entry = this._childStyles.get(owner.__hmrId);
						if (!entry) {
							this._childStyles.set(owner.__hmrId, (entry = []));
						}
						entry.push(s);
					}
				} else {
					(this._styles || (this._styles = [])).push(s);
				}
			}
		}
	},
});
/** @line 1298 */
({
	method(t, n, s) {
		if (!t) return;
		if (n) {
			if (n === this._def || this._styleChildren.has(n)) return;
			this._styleChildren.add(n);
		}
		let r = this._nonce,
			o = this.shadowRoot,
			i = s
				? this._getStyleAnchor(s) || this._getStyleAnchor(this._def)
				: this._getRootStyleInsertionAnchor(o),
			c = null;
		for (let l = t.length - 1; l >= 0; l--) {
			let u = document.createElement("style");
			(r && u.setAttribute("nonce", r),
				(u.textContent = t[l]),
				o.insertBefore(u, c || i),
				(c = u),
				l === 0 && (s || this._styleAnchors.set(this._def, u), n && this._styleAnchors.set(n, u)));
		}
	},
});
/** @line 1298 */
({
	method(e, t, n) {
		if (!e) return;
		if (t) {
			if (t === this._def || this._styleChildren.has(t)) return;
			this._styleChildren.add(t);
		}
		let r = this._nonce,
			l = this.shadowRoot,
			i = n
				? this._getStyleAnchor(n) || this._getStyleAnchor(this._def)
				: this._getRootStyleInsertionAnchor(l),
			o = null;
		for (let s = e.length - 1; s >= 0; s--) {
			let a = document.createElement("style");
			(r && a.setAttribute("nonce", r),
				(a.textContent = e[s]),
				l.insertBefore(a, o || i),
				(o = a),
				0 === s && (n || this._styleAnchors.set(this._def, a), t && this._styleAnchors.set(t, a)));
		}
	},
});
/** @line 1336 */
({
	method(comp) {
		if (!comp) {
			return null;
		}
		const anchor = this._styleAnchors.get(comp);
		if (anchor && anchor.parentNode === this.shadowRoot) {
			return anchor;
		}
		if (anchor) {
			this._styleAnchors.delete(comp);
		}
		return null;
	},
});
/** @line 1336 */
({
	method(t) {
		if (!t) return null;
		let n = this._styleAnchors.get(t);
		return n && n.parentNode === this.shadowRoot ? n : (n && this._styleAnchors.delete(t), null);
	},
});
/** @line 1349 */
({
	method(root) {
		for (let i = 0; i < root.childNodes.length; i++) {
			const node = root.childNodes[i];
			if (!(node instanceof HTMLStyleElement)) {
				return node;
			}
		}
		return null;
	},
});
/** @line 1349 */
({
	method(t) {
		for (let n = 0; n < t.childNodes.length; n++) {
			let s = t.childNodes[n];
			if (!(s instanceof HTMLStyleElement)) return s;
		}
		return null;
	},
});
/** @line 1361 */
({
	method() {
		const slots = (this._slots = {});
		let n;
		while ((n = this.firstChild)) {
			const slotName = (n.nodeType === 1 && n.getAttribute("slot")) || "default";
			(slots[slotName] || (slots[slotName] = [])).push(n);
			this.removeChild(n);
		}
	},
});
/** @line 1361 */
({
	method() {
		let t = (this._slots = {}),
			n;
		for (; (n = this.firstChild);) {
			let s = (n.nodeType === 1 && n.getAttribute("slot")) || "default";
			((t[s] || (t[s] = [])).push(n), this.removeChild(n));
		}
	},
});
/** @line 1361 */
({
	method() {
		let e,
			t = (this._slots = {});
		for (; (e = this.firstChild);) {
			let n = (1 === e.nodeType && e.getAttribute("slot")) || "default";
			((t[n] || (t[n] = [])).push(e), this.removeChild(e));
		}
	},
});
/** @line 1373 */
({
	method() {
		const outlets = this._getSlots();
		const scopeId = this._instance.type.__scopeId;
		for (let i = 0; i < outlets.length; i++) {
			const o = outlets[i];
			const slotName = o.getAttribute("name") || "default";
			const content = this._slots[slotName];
			const parent = o.parentNode;
			if (content) {
				for (const n of content) {
					if (scopeId && n.nodeType === 1) {
						const id = scopeId + "-s";
						const walker = document.createTreeWalker(n, 1);
						n.setAttribute(id, "");
						let child;
						while ((child = walker.nextNode())) {
							child.setAttribute(id, "");
						}
					}
					parent.insertBefore(n, o);
				}
			} else {
				while (o.firstChild) parent.insertBefore(o.firstChild, o);
			}
			parent.removeChild(o);
		}
	},
});
/** @line 1373 */
({
	method() {
		let t = this._getSlots(),
			n = this._instance.type.__scopeId;
		for (let s = 0; s < t.length; s++) {
			let r = t[s],
				o = r.getAttribute("name") || "default",
				i = this._slots[o],
				c = r.parentNode;
			if (i)
				for (let l of i) {
					if (n && l.nodeType === 1) {
						let u = n + "-s",
							f = document.createTreeWalker(l, 1);
						l.setAttribute(u, "");
						let a;
						for (; (a = f.nextNode());) a.setAttribute(u, "");
					}
					c.insertBefore(l, r);
				}
			else for (; r.firstChild;) c.insertBefore(r.firstChild, r);
			c.removeChild(r);
		}
	},
});
/** @line 1373 */
({
	method() {
		let e = this._getSlots(),
			t = this._instance.type.__scopeId;
		for (let n = 0; n < e.length; n++) {
			let r = e[n],
				l = r.getAttribute("name") || "default",
				i = this._slots[l],
				o = r.parentNode;
			if (i)
				for (let e of i) {
					if (t && 1 === e.nodeType) {
						let n,
							r = t + "-s",
							l = document.createTreeWalker(e, 1);
						for (e.setAttribute(r, ""); (n = l.nextNode());) n.setAttribute(r, "");
					}
					o.insertBefore(e, r);
				}
			else for (; r.firstChild;) o.insertBefore(r.firstChild, r);
			o.removeChild(r);
		}
	},
});
/** @line 1403 */
({
	method() {
		const roots = [this];
		if (this._teleportTargets) {
			roots.push(...this._teleportTargets);
		}
		const slots = /* @__PURE__ */ new Set();
		for (const root of roots) {
			const found = root.querySelectorAll("slot");
			for (let i = 0; i < found.length; i++) {
				slots.add(found[i]);
			}
		}
		return Array.from(slots);
	},
});
/** @line 1403 */
({
	method() {
		let t = [this];
		this._teleportTargets && t.push(...this._teleportTargets);
		let n = new Set();
		for (let s of t) {
			let r = s.querySelectorAll("slot");
			for (let o = 0; o < r.length; o++) n.add(r[o]);
		}
		return Array.from(n);
	},
});
/** @line 1448 */
({
	method(comp) {
		if (false) {
			this._styleChildren.delete(comp);
			this._styleAnchors.delete(comp);
			if (this._childStyles && comp.__hmrId) {
				const oldStyles = this._childStyles.get(comp.__hmrId);
				if (oldStyles) {
					oldStyles.forEach((s) => this._root.removeChild(s));
					oldStyles.length = 0;
				}
			}
		}
	},
});
/** @line 1462 */
(function useHost(caller) {
	const instance = getCurrentInstance();
	const el = instance && instance.ce;
	if (el) {
		return el;
	} else if (false) {
		if (!instance) {
			warn2(`${caller || "useHost"} called without an active component instance.`);
		} else {
			warn2(
				`${caller || "useHost"} can only be used in components defined via defineCustomElement.`,
			);
		}
	}
	return null;
});
/** @line 1485 */
(function useCssModule(name = "$style") {
	{
		const instance = getCurrentInstance();
		if (!instance) {
			return EMPTY_OBJ;
		}
		const modules = instance.type.__cssModules;
		if (!modules) {
			return EMPTY_OBJ;
		}
		const mod = modules[name];
		if (!mod) {
			return EMPTY_OBJ;
		}
		return mod;
	}
});
/** @line 1485 */
(function Fp(e = "$style") {
	{
		let t = xe();
		if (!t) return Z;
		let n = t.type.__cssModules;
		if (!n) return Z;
		let s = n[e];
		return s || Z;
	}
});
/** @line 1521 */
({
	method(props, { slots }) {
		const instance = getCurrentInstance();
		const state = useTransitionState();
		let prevChildren;
		let children;
		let origins;
		let moves;
		const willMove = () => {
			if (moves === void 0) {
				moves =
					prevChildren.length > 0 &&
					hasCSSTransform(prevChildren[0].el, instance.vnode.el, resolveMoveClass(props));
			}
			return moves;
		};
		onUpdated(() => {
			pendingGroups.delete(instance);
			if (!willMove()) {
				prevChildren = [];
				origins = void 0;
				return;
			}
			const moveClass = resolveMoveClass(props);
			prevChildren.forEach(callPendingCbs);
			const shift = origins && getOriginShift(origins, instance.vnode.el);
			origins = void 0;
			prevChildren.forEach((c) => recordPosition(c, shift));
			const movedChildren = prevChildren.filter(applyTranslation);
			forceReflow(instance.vnode.el);
			movedChildren.forEach((c) => {
				const el = c.el;
				const style = el.style;
				addTransitionClass(el, moveClass);
				style.transform = style.webkitTransform = style.transitionDuration = "";
				const cb = (el[moveCbKey] = (e) => {
					if (e && e.target !== el) {
						return;
					}
					if (!e || e.propertyName.endsWith("transform")) {
						el.removeEventListener("transitionend", cb);
						el[moveCbKey] = null;
						removeTransitionClass(el, moveClass);
					}
				});
				el.addEventListener("transitionend", cb);
			});
			prevChildren = [];
		});
		return () => {
			const rawProps = toRaw(props);
			const cssTransitionProps = resolveTransitionProps(rawProps);
			let tag = rawProps.tag || Fragment;
			prevChildren = [];
			moves = void 0;
			if (children) {
				for (let i = 0; i < children.length; i++) {
					const child = children[i];
					if (
						child.el &&
						child.el instanceof Element && // Hidden v-show nodes have no previous layout box to animate from.
						!child.el[vShowHidden]
					) {
						prevChildren.push(child);
						setTransitionHooks(
							child,
							resolveTransitionHooks(child, cssTransitionProps, state, instance),
						);
						positionMap.set(child, getPosition(child.el));
					}
				}
			}
			children = slots.default ? getTransitionRawChildren(slots.default()) : [];
			for (let i = 0; i < children.length; i++) {
				const child = children[i];
				if (child.key != null) {
					setTransitionHooks(
						child,
						resolveTransitionHooks(child, cssTransitionProps, state, instance),
					);
				} else if (false) {
					warn2(`<TransitionGroup> children must be keyed.`);
				}
			}
			if (prevChildren.length) {
				origins = getOrigins(instance);
				pendingGroups.set(instance, willMove);
			}
			return createVNode(tag, null, children);
		};
	},
});
/** @line 1521 */
({
	method(e, { slots: t }) {
		let n = xe(),
			s = sr(),
			r,
			o,
			i,
			c,
			l = () => (c === void 0 && (c = r.length > 0 && qp(r[0].el, n.vnode.el, Rl(e))), c);
		return (
			ls(() => {
				if ((Fo.delete(n), !l())) {
					((r = []), (i = void 0));
					return;
				}
				let u = Rl(e);
				r.forEach(Bp);
				let f = i && zp(i, n.vnode.el);
				((i = void 0), r.forEach((g) => Kp(g, f)));
				let a = r.filter(Wp);
				(Io(n.vnode.el),
					a.forEach((g) => {
						let y = g.el,
							m = y.style;
						(ut(y, u), (m.transform = m.webkitTransform = m.transitionDuration = ""));
						let b = (y[yr] = (L) => {
							(L && L.target !== y) ||
								((!L || L.propertyName.endsWith("transform")) &&
									(y.removeEventListener("transitionend", b), (y[yr] = null), Ht(y, u)));
						});
						y.addEventListener("transitionend", b);
					}),
					(r = []));
			}),
			() => {
				let u = q(e),
					f = jl(u),
					a = u.tag || de;
				if (((r = []), (c = void 0), o))
					for (let g = 0; g < o.length; g++) {
						let y = o[g];
						y.el &&
							y.el instanceof Element &&
							!y.el[Uo] &&
							(r.push(y), Je(y, sn(y, f, s, n)), Xl.set(y, Nr(y.el)));
					}
				o = t.default ? is(t.default()) : [];
				for (let g = 0; g < o.length; g++) {
					let y = o[g];
					y.key != null && Je(y, sn(y, f, s, n));
				}
				return (r.length && ((i = Yp(n)), Fo.set(n, l)), fe(a, null, o));
			}
		);
	},
});
/** @line 1528 */
() => {
	if (moves === void 0) {
		moves =
			prevChildren.length > 0 &&
			hasCSSTransform(prevChildren[0].el, instance.vnode.el, resolveMoveClass(props));
	}
	return moves;
};
/** @line 1528 */
() => (c === void 0 && (c = r.length > 0 && qp(r[0].el, n.vnode.el, Rl(e))), c);
/** @line 1538 */
() => {
	pendingGroups.delete(instance);
	if (!willMove()) {
		prevChildren = [];
		origins = void 0;
		return;
	}
	const moveClass = resolveMoveClass(props);
	prevChildren.forEach(callPendingCbs);
	const shift = origins && getOriginShift(origins, instance.vnode.el);
	origins = void 0;
	prevChildren.forEach((c) => recordPosition(c, shift));
	const movedChildren = prevChildren.filter(applyTranslation);
	forceReflow(instance.vnode.el);
	movedChildren.forEach((c) => {
		const el = c.el;
		const style = el.style;
		addTransitionClass(el, moveClass);
		style.transform = style.webkitTransform = style.transitionDuration = "";
		const cb = (el[moveCbKey] = (e) => {
			if (e && e.target !== el) {
				return;
			}
			if (!e || e.propertyName.endsWith("transform")) {
				el.removeEventListener("transitionend", cb);
				el[moveCbKey] = null;
				removeTransitionClass(el, moveClass);
			}
		});
		el.addEventListener("transitionend", cb);
	});
	prevChildren = [];
};
/** @line 1538 */
() => {
	if ((Fo.delete(n), !l())) {
		((r = []), (i = void 0));
		return;
	}
	let u = Rl(e);
	r.forEach(Bp);
	let f = i && zp(i, n.vnode.el);
	((i = void 0), r.forEach((g) => Kp(g, f)));
	let a = r.filter(Wp);
	(Io(n.vnode.el),
		a.forEach((g) => {
			let y = g.el,
				m = y.style;
			(ut(y, u), (m.transform = m.webkitTransform = m.transitionDuration = ""));
			let b = (y[yr] = (L) => {
				(L && L.target !== y) ||
					((!L || L.propertyName.endsWith("transform")) &&
						(y.removeEventListener("transitionend", b), (y[yr] = null), Ht(y, u)));
			});
			y.addEventListener("transitionend", b);
		}),
		(r = []));
};
/** @line 1538 */
() => {
	var t, r;
	let i;
	if ((sP.delete(o), !a())) {
		((n = []), (l = void 0));
		return;
	}
	let s = sV(e);
	n.forEach(sI);
	let u =
		l &&
		((t = l),
		(r = o.vnode.el),
		(i = t.find((e) => e.willMove() && e.item.contains(r))) && sM(i.item, i));
	((l = void 0),
		n.forEach((e) => {
			var t, n;
			((t = e), (n = u), void sw.set(t, sM(t.el, n)));
		}));
	let c = n.filter(sD);
	(o0(o.vnode.el),
		c.forEach((e) => {
			let t = e.el,
				n = t.style;
			(oK(t, s), (n.transform = n.webkitTransform = n.transitionDuration = ""));
			let r = (t[sA] = (e) => {
				(!e || e.target === t) &&
					(!e || e.propertyName.endsWith("transform")) &&
					(t.removeEventListener("transitionend", r), (t[sA] = null), oY(t, s));
			});
			t.addEventListener("transitionend", r);
		}),
		(n = []));
};
/** @line 1552 */
(c) => {
	const el = c.el;
	const style = el.style;
	addTransitionClass(el, moveClass);
	style.transform = style.webkitTransform = style.transitionDuration = "";
	const cb = (el[moveCbKey] = (e) => {
		if (e && e.target !== el) {
			return;
		}
		if (!e || e.propertyName.endsWith("transform")) {
			el.removeEventListener("transitionend", cb);
			el[moveCbKey] = null;
			removeTransitionClass(el, moveClass);
		}
	});
	el.addEventListener("transitionend", cb);
};
/** @line 1552 */
(g) => {
	let y = g.el,
		m = y.style;
	(ut(y, u), (m.transform = m.webkitTransform = m.transitionDuration = ""));
	let b = (y[yr] = (L) => {
		(L && L.target !== y) ||
			((!L || L.propertyName.endsWith("transform")) &&
				(y.removeEventListener("transitionend", b), (y[yr] = null), Ht(y, u)));
	});
	y.addEventListener("transitionend", b);
};
/** @line 1552 */
(e) => {
	let t = e.el,
		n = t.style;
	(oK(t, s), (n.transform = n.webkitTransform = n.transitionDuration = ""));
	let r = (t[sA] = (e) => {
		(!e || e.target === t) &&
			(!e || e.propertyName.endsWith("transform")) &&
			(t.removeEventListener("transitionend", r), (t[sA] = null), oY(t, s));
	});
	t.addEventListener("transitionend", r);
};
/** @line 1557 */
(e) => {
	if (e && e.target !== el) {
		return;
	}
	if (!e || e.propertyName.endsWith("transform")) {
		el.removeEventListener("transitionend", cb);
		el[moveCbKey] = null;
		removeTransitionClass(el, moveClass);
	}
};
/** @line 1557 */
(L) => {
	(L && L.target !== y) ||
		((!L || L.propertyName.endsWith("transform")) &&
			(y.removeEventListener("transitionend", b), (y[yr] = null), Ht(y, u)));
};
/** @line 1557 */
(e) => {
	(!e || e.target === t) &&
		(!e || e.propertyName.endsWith("transform")) &&
		(t.removeEventListener("transitionend", r), (t[sA] = null), oY(t, s));
};
/** @line 1571 */
() => {
	const rawProps = toRaw(props);
	const cssTransitionProps = resolveTransitionProps(rawProps);
	let tag = rawProps.tag || Fragment;
	prevChildren = [];
	moves = void 0;
	if (children) {
		for (let i = 0; i < children.length; i++) {
			const child = children[i];
			if (
				child.el &&
				child.el instanceof Element && // Hidden v-show nodes have no previous layout box to animate from.
				!child.el[vShowHidden]
			) {
				prevChildren.push(child);
				setTransitionHooks(
					child,
					resolveTransitionHooks(child, cssTransitionProps, state, instance),
				);
				positionMap.set(child, getPosition(child.el));
			}
		}
	}
	children = slots.default ? getTransitionRawChildren(slots.default()) : [];
	for (let i = 0; i < children.length; i++) {
		const child = children[i];
		if (child.key != null) {
			setTransitionHooks(child, resolveTransitionHooks(child, cssTransitionProps, state, instance));
		} else if (false) {
			warn2(`<TransitionGroup> children must be keyed.`);
		}
	}
	if (prevChildren.length) {
		origins = getOrigins(instance);
		pendingGroups.set(instance, willMove);
	}
	return createVNode(tag, null, children);
};
/** @line 1571 */
() => {
	let u = q(e),
		f = jl(u),
		a = u.tag || de;
	if (((r = []), (c = void 0), o))
		for (let g = 0; g < o.length; g++) {
			let y = o[g];
			y.el &&
				y.el instanceof Element &&
				!y.el[Uo] &&
				(r.push(y), Je(y, sn(y, f, s, n)), Xl.set(y, Nr(y.el)));
		}
	o = t.default ? is(t.default()) : [];
	for (let g = 0; g < o.length; g++) {
		let y = o[g];
		y.key != null && Je(y, sn(y, f, s, n));
	}
	return (r.length && ((i = Yp(n)), Fo.set(n, l)), fe(a, null, o));
};
/** @line 1571 */
() => {
	let u = tU(e),
		c = oz(u),
		f = u.tag || iR;
	if (((n = []), (i = void 0), r))
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			t.el &&
				t.el instanceof Element &&
				!t.el[o2] &&
				(n.push(t), rp(t, rc(t, c, s, o)), sC.set(t, sM(t.el)));
		}
	r = t.default ? rh(t.default()) : [];
	for (let e = 0; e < r.length; e++) {
		let t = r[e];
		null != t.key && rp(t, rc(t, c, s, o));
	}
	return (
		n.length &&
			((l = (function (e) {
				let t;
				for (let n = e.parent; n; n = n.parent) {
					let r = sP.get(n);
					if (r) {
						let l = (function (e, t) {
							let n = 1 === e.nodeType ? e : e.parentNode;
							for (; t && t.parentNode !== n;) t = t.parentNode;
							if (t && 1 === t.nodeType) return t;
						})(n.vnode.el, e.vnode.el);
						l && (t || (t = [])).push(k(sM(l), { item: l, willMove: r }));
					}
				}
				return t;
			})(o)),
			sP.set(o, a)),
		iG(f, null, r)
	);
};
/** @line 1617 */
(function callPendingCbs(c) {
	const el = c.el;
	if (el[moveCbKey]) {
		el[moveCbKey]();
	}
	if (el[enterCbKey2]) {
		el[enterCbKey2]();
	}
});
/** @line 1617 */
(function Bp(e) {
	let t = e.el;
	(t[yr] && t[yr](), t[Al] && t[Al]());
});
/** @line 1632 */
(function applyTranslation(c) {
	const oldPos = positionMap.get(c);
	const newPos = newPositionMap.get(c);
	const dx = oldPos.left - newPos.left;
	const dy = oldPos.top - newPos.top;
	if (dx || dy) {
		const el = c.el;
		const s = el.style;
		const rect = el.getBoundingClientRect();
		let scaleX = 1;
		let scaleY = 1;
		if (el.offsetWidth) scaleX = rect.width / el.offsetWidth;
		if (el.offsetHeight) scaleY = rect.height / el.offsetHeight;
		if (!Number.isFinite(scaleX) || scaleX === 0) scaleX = 1;
		if (!Number.isFinite(scaleY) || scaleY === 0) scaleY = 1;
		if (Math.abs(scaleX - 1) < 0.01) scaleX = 1;
		if (Math.abs(scaleY - 1) < 0.01) scaleY = 1;
		s.transform = s.webkitTransform = `translate(${dx / scaleX}px,${dy / scaleY}px)`;
		s.transitionDuration = "0s";
		return c;
	}
});
/** @line 1632 */
(function Wp(e) {
	let t = Xl.get(e),
		n = Zl.get(e),
		s = t.left - n.left,
		r = t.top - n.top;
	if (s || r) {
		let o = e.el,
			i = o.style,
			c = o.getBoundingClientRect(),
			l = 1,
			u = 1;
		return (
			o.offsetWidth && (l = c.width / o.offsetWidth),
			o.offsetHeight && (u = c.height / o.offsetHeight),
			(!Number.isFinite(l) || l === 0) && (l = 1),
			(!Number.isFinite(u) || u === 0) && (u = 1),
			Math.abs(l - 1) < 0.01 && (l = 1),
			Math.abs(u - 1) < 0.01 && (u = 1),
			(i.transform = i.webkitTransform = `translate(${s / l}px,${r / u}px)`),
			(i.transitionDuration = "0s"),
			e
		);
	}
});
/** @line 1632 */
(function sD(e) {
	let t = sC.get(e),
		n = sw.get(e),
		r = t.left - n.left,
		l = t.top - n.top;
	if (r || l) {
		let t = e.el,
			n = t.style,
			i = t.getBoundingClientRect(),
			o = 1,
			s = 1;
		return (
			t.offsetWidth && (o = i.width / t.offsetWidth),
			t.offsetHeight && (s = i.height / t.offsetHeight),
			(Number.isFinite(o) && 0 !== o) || (o = 1),
			(Number.isFinite(s) && 0 !== s) || (s = 1),
			0.01 > Math.abs(o - 1) && (o = 1),
			0.01 > Math.abs(s - 1) && (s = 1),
			(n.transform = n.webkitTransform = `translate(${r / o}px,${l / s}px)`),
			(n.transitionDuration = "0s"),
			e
		);
	}
});
/** @line 1654 */
(function getPosition(el, shift) {
	const rect = el.getBoundingClientRect();
	return {
		left: rect.left - (shift ? shift.left : 0),
		top: rect.top - (shift ? shift.top : 0),
	};
});
/** @line 1661 */
(function getOrigins(instance) {
	let origins;
	for (let group = instance.parent; group; group = group.parent) {
		const willMove = pendingGroups.get(group);
		if (willMove) {
			const item = findItem(group.vnode.el, instance.vnode.el);
			if (item) {
				(origins || (origins = [])).push(extend(getPosition(item), { item, willMove }));
			}
		}
	}
	return origins;
});
/** @line 1661 */
(function Yp(e) {
	let t;
	for (let n = e.parent; n; n = n.parent) {
		let s = Fo.get(n);
		if (s) {
			let r = Gp(n.vnode.el, e.vnode.el);
			r && (t || (t = [])).push(te(Nr(r), { item: r, willMove: s }));
		}
	}
	return t;
});
/** @line 1676 */
(function findItem(root, node) {
	const container = root.nodeType === 1 ? root : root.parentNode;
	while (node && node.parentNode !== container) {
		node = node.parentNode;
	}
	if (node && node.nodeType === 1) {
		return node;
	}
});
/** @line 1676 */
(function Gp(e, t) {
	let n = e.nodeType === 1 ? e : e.parentNode;
	for (; t && t.parentNode !== n;) t = t.parentNode;
	if (t && t.nodeType === 1) return t;
});
/** @line 1685 */
(function getOriginShift(origins, root) {
	const origin = origins.find((o) => o.willMove() && o.item.contains(root));
	return origin && getPosition(origin.item, origin);
});
/** @line 1689 */
(function hasCSSTransform(el, root, moveClass) {
	const clone = el.cloneNode();
	const _vtc = el[vtcKey];
	if (_vtc) {
		_vtc.forEach((cls) => {
			cls.split(/\s+/).forEach((c) => c && clone.classList.remove(c));
		});
	}
	moveClass.split(/\s+/).forEach((c) => c && clone.classList.add(c));
	clone.style.display = "none";
	const container = root.nodeType === 1 ? root : root.parentNode;
	container.appendChild(clone);
	const { hasTransform } = getTransitionInfo(clone);
	container.removeChild(clone);
	return hasTransform;
});
/** @line 1689 */
(function qp(e, t, n) {
	let s = e.cloneNode(),
		r = e[Sn];
	(r &&
		r.forEach((c) => {
			c.split(/\s+/).forEach((l) => l && s.classList.remove(l));
		}),
		n.split(/\s+/).forEach((c) => c && s.classList.add(c)),
		(s.style.display = "none"));
	let o = t.nodeType === 1 ? t : t.parentNode;
	o.appendChild(s);
	let { hasTransform: i } = Bl(s);
	return (o.removeChild(s), i);
});
/** @line 1728 */
({
	method(el, { modifiers: { lazy, trim, number } }, vnode) {
		if (el.parentNode) {
			if (el.type === "text") {
				el[initialValueKey] = el.defaultValue.replace(/[\r\n]/g, "");
			} else if (el.type === "textarea") {
				el[initialValueKey] = el.defaultValue.replace(/\r\n?/g, "\n");
			}
		}
		el[assignKey] = getModelAssigner(vnode);
		const castToNumber = number || (vnode.props && vnode.props.type === "number");
		addEventListener(el, lazy ? "change" : "input", (e) => {
			if (e.target.composing) return;
			el[assignKey](castValue(el.value, trim, castToNumber));
		});
		if (trim || castToNumber) {
			addEventListener(el, "change", () => {
				el.value = castValue(el.value, trim, castToNumber);
			});
		}
		if (!lazy) {
			addEventListener(el, "compositionstart", onCompositionStart);
			addEventListener(el, "compositionend", onCompositionEnd);
			addEventListener(el, "change", onCompositionEnd);
		}
	},
});
/** @line 1728 */
({
	method(e, { modifiers: { lazy: t, trim: n, number: s } }, r) {
		(e.parentNode &&
			(e.type === "text"
				? (e[hr] = e.defaultValue.replace(/[\r\n]/g, ""))
				: e.type === "textarea" &&
					(e[hr] = e.defaultValue.replace(
						/\r\n?/g,
						`
`,
					))),
			(e[We] = Ut(r)));
		let o = s || (r.props && r.props.type === "number");
		(wt(e, t ? "change" : "input", (i) => {
			i.target.composing || e[We](ko(e.value, n, o));
		}),
			(n || o) &&
				wt(e, "change", () => {
					e.value = ko(e.value, n, o);
				}),
			t || (wt(e, "compositionstart", Jp), wt(e, "compositionend", Pl), wt(e, "change", Pl)));
	},
});
/** @line 1728 */
({
	method(e, { modifiers: { lazy: t, trim: n, number: r } }, l) {
		(e.parentNode &&
			("text" === e.type
				? (e[sj] = e.defaultValue.replace(/[\r\n]/g, ""))
				: "textarea" === e.type && (e[sj] = e.defaultValue.replace(/\r\n?/g, "\n"))),
			(e[s$] = sL(l)));
		let i = r || (l.props && "number" === l.props.type);
		(sf(e, t ? "change" : "input", (t) => {
			t.target.composing || e[s$](sH(e.value, n, i));
		}),
			(n || i) &&
				sf(e, "change", () => {
					e.value = sH(e.value, n, i);
				}),
			t || (sf(e, "compositionstart", sU), sf(e, "compositionend", sF), sf(e, "change", sF)));
	},
});
/** @line 1754 */
({
	method(el, { value, modifiers: { trim, number } }) {
		const newValue = value == null ? "" : value;
		const initialValue = el[initialValueKey];
		delete el[initialValueKey];
		if (
			initialValue !== void 0 &&
			(el.type === "text" || el.type === "textarea") &&
			el.value !== initialValue
		) {
			el[assignKey](castValue(el.value, trim, number));
		} else {
			el.value = newValue;
		}
	},
});
/** @line 1754 */
({
	method(e, { value: t, modifiers: { trim: n, number: s } }) {
		let r = t ?? "",
			o = e[hr];
		(delete e[hr],
			o !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== o
				? e[We](ko(e.value, n, s))
				: (e.value = r));
	},
});
/** @line 1754 */
({
	method(e, { value: t, modifiers: { trim: n, number: r } }) {
		let l = e[sj];
		(delete e[sj],
			void 0 !== l && ("text" === e.type || "textarea" === e.type) && e.value !== l
				? e[s$](sH(e.value, n, r))
				: (e.value = null == t ? "" : t));
	},
});
/** @line 1764 */
({
	method(el, { value, oldValue, modifiers: { lazy, trim, number } }, vnode) {
		el[assignKey] = getModelAssigner(vnode);
		if (el.composing) return;
		const elValue =
			(number || el.type === "number") && !/^0\d/.test(el.value)
				? looseToNumber(el.value)
				: el.value;
		const newValue = value == null ? "" : value;
		if (elValue === newValue) {
			return;
		}
		const rootNode = el.getRootNode();
		if (
			(rootNode instanceof Document || rootNode instanceof ShadowRoot) &&
			rootNode.activeElement === el &&
			el.type !== "range"
		) {
			if (lazy && value === oldValue) {
				return;
			}
			if (trim && el.value.trim() === newValue) {
				return;
			}
		}
		el.value = newValue;
	},
});
/** @line 1764 */
({
	method(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: r, number: o } }, i) {
		if (((e[We] = Ut(i)), e.composing)) return;
		let c = (o || e.type === "number") && !/^0\d/.test(e.value) ? Wt(e.value) : e.value,
			l = t ?? "";
		if (c === l) return;
		let u = e.getRootNode();
		((u instanceof Document || u instanceof ShadowRoot) &&
			u.activeElement === e &&
			e.type !== "range" &&
			((s && t === n) || (r && e.value.trim() === l))) ||
			(e.value = l);
	},
});
/** @line 1764 */
({
	method(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: l, number: i } }, o) {
		if (((e[s$] = sL(o)), e.composing)) return;
		let s = (i || "number" === e.type) && !/^0\d/.test(e.value) ? Q(e.value) : e.value,
			a = null == t ? "" : t;
		if (s === a) return;
		let u = e.getRootNode();
		((u instanceof Document || u instanceof ShadowRoot) &&
			u.activeElement === e &&
			"range" !== e.type &&
			((r && t === n) || (l && e.value.trim() === a))) ||
			(e.value = a);
	},
});
/** @line 1787 */
({
	method(el, _, vnode) {
		el[assignKey] = getModelAssigner(vnode);
		addEventListener(el, "change", () => {
			const modelValue = el._modelValue;
			const elementValue = getValue(el);
			const checked = el.checked;
			const assign = el[assignKey];
			if (isArray(modelValue)) {
				const index = looseIndexOf(modelValue, elementValue);
				const found = index !== -1;
				if (checked && !found) {
					assign(modelValue.concat(elementValue));
				} else if (!checked && found) {
					const filtered = [...modelValue];
					filtered.splice(index, 1);
					assign(filtered);
				}
			} else if (isSet(modelValue)) {
				const cloned = new Set(modelValue);
				if (checked) {
					cloned.add(elementValue);
				} else {
					cloned.delete(elementValue);
				}
				assign(cloned);
			} else {
				assign(getCheckboxValue(el, checked));
			}
		});
	},
});
/** @line 1787 */
({
	method(e, t, n) {
		((e[We] = Ut(n)),
			wt(e, "change", () => {
				let s = e._modelValue,
					r = Cn(e),
					o = e.checked,
					i = e[We];
				if (H(s)) {
					let c = Pn(s, r),
						l = c !== -1;
					if (o && !l) i(s.concat(r));
					else if (!o && l) {
						let u = [...s];
						(u.splice(c, 1), i(u));
					}
				} else if (Ge(s)) {
					let c = new Set(s);
					(o ? c.add(r) : c.delete(r), i(c));
				} else i(ea(e, o));
			}));
	},
});
/** @line 1787 */
({
	method(e, t, n) {
		((e[s$] = sL(n)),
			sf(e, "change", () => {
				let t = e._modelValue,
					n = sG(e),
					r = e.checked,
					l = e[s$];
				if (A(t)) {
					let e = eT(t, n),
						i = -1 !== e;
					if (r && !i) l(t.concat(n));
					else if (!r && i) {
						let n = [...t];
						(n.splice(e, 1), l(n));
					}
				} else if (P(t)) {
					let e = new Set(t);
					(r ? e.add(n) : e.delete(n), l(e));
				} else l(sX(e, r));
			}));
	},
});
/** @line 1789 */
() => {
	const modelValue = el._modelValue;
	const elementValue = getValue(el);
	const checked = el.checked;
	const assign = el[assignKey];
	if (isArray(modelValue)) {
		const index = looseIndexOf(modelValue, elementValue);
		const found = index !== -1;
		if (checked && !found) {
			assign(modelValue.concat(elementValue));
		} else if (!checked && found) {
			const filtered = [...modelValue];
			filtered.splice(index, 1);
			assign(filtered);
		}
	} else if (isSet(modelValue)) {
		const cloned = new Set(modelValue);
		if (checked) {
			cloned.add(elementValue);
		} else {
			cloned.delete(elementValue);
		}
		assign(cloned);
	} else {
		assign(getCheckboxValue(el, checked));
	}
};
/** @line 1789 */
() => {
	let s = e._modelValue,
		r = Cn(e),
		o = e.checked,
		i = e[We];
	if (H(s)) {
		let c = Pn(s, r),
			l = c !== -1;
		if (o && !l) i(s.concat(r));
		else if (!o && l) {
			let u = [...s];
			(u.splice(c, 1), i(u));
		}
	} else if (Ge(s)) {
		let c = new Set(s);
		(o ? c.add(r) : c.delete(r), i(c));
	} else i(ea(e, o));
};
/** @line 1789 */
() => {
	let t = e._modelValue,
		n = sG(e),
		r = e.checked,
		l = e[s$];
	if (A(t)) {
		let e = eT(t, n),
			i = -1 !== e;
		if (r && !i) l(t.concat(n));
		else if (!r && i) {
			let n = [...t];
			(n.splice(e, 1), l(n));
		}
	} else if (P(t)) {
		let e = new Set(t);
		(r ? e.add(n) : e.delete(n), l(e));
	} else l(sX(e, r));
};
/** @line 1824 */
(function setChecked(el, { value, oldValue }, vnode) {
	el._modelValue = value;
	let checked;
	if (isArray(value)) {
		checked = looseIndexOf(value, vnode.props.value) > -1;
	} else if (isSet(value)) {
		checked = value.has(vnode.props.value);
	} else {
		if (value === oldValue) return;
		checked = looseEqual(value, getCheckboxValue(el, true));
	}
	if (el.checked !== checked) {
		el.checked = checked;
	}
});
/** @line 1824 */
(function kl(e, { value: t, oldValue: n }, s) {
	e._modelValue = t;
	let r;
	if (H(t)) r = Pn(t, s.props.value) > -1;
	else if (Ge(t)) r = t.has(s.props.value);
	else {
		if (t === n) return;
		r = ke(t, ea(e, !0));
	}
	e.checked !== r && (e.checked = r);
});
/** @line 1824 */
(function sz(e, { value: t, oldValue: n }, r) {
	let l;
	if (((e._modelValue = t), A(t))) l = eT(t, r.props.value) > -1;
	else if (P(t)) l = t.has(r.props.value);
	else {
		if (t === n) return;
		l = eE(t, sX(e, !0));
	}
	e.checked !== l && (e.checked = l);
});
/** @line 1840 */
({
	method(el, { value }, vnode) {
		el.checked = looseEqual(value, vnode.props.value);
		el[assignKey] = getModelAssigner(vnode);
		addEventListener(el, "change", () => {
			el[assignKey](getValue(el));
		});
	},
});
/** @line 1840 */
({
	method(e, { value: t }, n) {
		((e.checked = ke(t, n.props.value)),
			(e[We] = Ut(n)),
			wt(e, "change", () => {
				e[We](Cn(e));
			}));
	},
});
/** @line 1847 */
({
	method(el, { value, oldValue }, vnode) {
		el[assignKey] = getModelAssigner(vnode);
		if (value !== oldValue) {
			el.checked = looseEqual(value, vnode.props.value);
		}
	},
});
/** @line 1857 */
({
	method(el, { value, modifiers: { number } }, vnode) {
		el._modelValue = value;
		addEventListener(el, "change", () => {
			const selectedVal = Array.prototype.filter
				.call(el.options, (o) => o.selected)
				.map((o) => (number ? looseToNumber(getValue(o)) : getValue(o)));
			const multiple = el.multiple;
			const assignedValue = multiple
				? isSet(el._modelValue)
					? new Set(selectedVal)
					: selectedVal
				: selectedVal[0];
			const pending = (el._pendingValue = [
				multiple,
				multiple ? (isArray(assignedValue) ? selectedVal.slice() : selectedVal) : assignedValue,
			]);
			try {
				el[assignKey](assignedValue);
			} finally {
				nextTick(() => {
					if (el._pendingValue === pending) {
						el._pendingValue = void 0;
					}
				});
			}
		});
		el[assignKey] = getModelAssigner(vnode);
	},
});
/** @line 1857 */
({
	method(e, { value: t, modifiers: { number: n } }, s) {
		((e._modelValue = t),
			wt(e, "change", () => {
				let r = Array.prototype.filter
						.call(e.options, (l) => l.selected)
						.map((l) => (n ? Wt(Cn(l)) : Cn(l))),
					o = e.multiple,
					i = o ? (Ge(e._modelValue) ? new Set(r) : r) : r[0],
					c = (e._pendingValue = [o, o ? (H(i) ? r.slice() : r) : i]);
				try {
					e[We](i);
				} finally {
					rs(() => {
						e._pendingValue === c && (e._pendingValue = void 0);
					});
				}
			}),
			(e[We] = Ut(s)));
	},
});
/** @line 1859 */
() => {
	const selectedVal = Array.prototype.filter
		.call(el.options, (o) => o.selected)
		.map((o) => (number ? looseToNumber(getValue(o)) : getValue(o)));
	const multiple = el.multiple;
	const assignedValue = multiple
		? isSet(el._modelValue)
			? new Set(selectedVal)
			: selectedVal
		: selectedVal[0];
	const pending = (el._pendingValue = [
		multiple,
		multiple ? (isArray(assignedValue) ? selectedVal.slice() : selectedVal) : assignedValue,
	]);
	try {
		el[assignKey](assignedValue);
	} finally {
		nextTick(() => {
			if (el._pendingValue === pending) {
				el._pendingValue = void 0;
			}
		});
	}
};
/** @line 1859 */
() => {
	let r = Array.prototype.filter
			.call(e.options, (l) => l.selected)
			.map((l) => (n ? Wt(Cn(l)) : Cn(l))),
		o = e.multiple,
		i = o ? (Ge(e._modelValue) ? new Set(r) : r) : r[0],
		c = (e._pendingValue = [o, o ? (H(i) ? r.slice() : r) : i]);
	try {
		e[We](i);
	} finally {
		rs(() => {
			e._pendingValue === c && (e._pendingValue = void 0);
		});
	}
};
/** @line 1890 */
({
	method(el, { value, modifiers: { number } }) {
		const pending = el._pendingValue;
		el._pendingValue = void 0;
		if (
			!pending ||
			pending[0] !== el.multiple ||
			!isSameSelectValue(value, pending[1], pending[0])
		) {
			setSelected(el, value, number);
		}
	},
});
/** @line 1890 */
({
	method(e, { value: t, modifiers: { number: n } }) {
		let s = e._pendingValue;
		((e._pendingValue = void 0), (!s || s[0] !== e.multiple || !Xp(t, s[1], s[0])) && Ml(e, t, n));
	},
});
/** @line 1898 */
(function isSameSelectValue(value, assignedValue, multiple) {
	if (!multiple) return looseEqual(value, assignedValue);
	if (isArray(value)) return looseEqual(value, assignedValue);
	if (isSet(value)) {
		if (value.size !== assignedValue.length) return false;
		for (const item of assignedValue) {
			if (!value.has(item)) return false;
		}
		return true;
	}
	return false;
});
/** @line 1898 */
(function Xp(e, t, n) {
	if (!n) return ke(e, t);
	if (H(e)) return ke(e, t);
	if (Ge(e)) {
		if (e.size !== t.length) return !1;
		for (let s of t) if (!e.has(s)) return !1;
		return !0;
	}
	return !1;
});
/** @line 1910 */
(function setSelected(el, value, number = false) {
	const isMultiple = el.multiple;
	const isArrayValue = isArray(value);
	if (isMultiple && !isArrayValue && !isSet(value)) {
		return;
	}
	for (let i = 0, l = el.options.length; i < l; i++) {
		const option = el.options[i];
		const optionValue = getValue(option);
		if (isMultiple) {
			if (isArrayValue) {
				const optionType = typeof optionValue;
				if (optionType === "string" || optionType === "number") {
					option.selected = value.some((v) => String(v) === String(optionValue));
				} else {
					option.selected = looseIndexOf(value, optionValue) > -1;
				}
			} else {
				option.selected =
					value.has(optionValue) ||
					(number && typeof optionValue === "string" && value.has(looseToNumber(optionValue)));
			}
		} else if (looseEqual(getValue(option), value)) {
			if (el.selectedIndex !== i) el.selectedIndex = i;
			return;
		}
	}
	if (!isMultiple && el.selectedIndex !== -1) {
		el.selectedIndex = -1;
	}
});
/** @line 1910 */
(function Ml(e, t, n = !1) {
	let s = e.multiple,
		r = H(t);
	if (!(s && !r && !Ge(t))) {
		for (let o = 0, i = e.options.length; o < i; o++) {
			let c = e.options[o],
				l = Cn(c);
			if (s)
				if (r) {
					let u = typeof l;
					u === "string" || u === "number"
						? (c.selected = t.some((f) => String(f) === String(l)))
						: (c.selected = Pn(t, l) > -1);
				} else c.selected = t.has(l) || (n && typeof l == "string" && t.has(Wt(l)));
			else if (ke(Cn(c), t)) {
				e.selectedIndex !== o && (e.selectedIndex = o);
				return;
			}
		}
		!s && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
});
/** @line 1910 */
(function sq(e, t, n = !1) {
	let r = e.multiple,
		l = A(t);
	if (!r || l || P(t)) {
		for (let i = 0, o = e.options.length; i < o; i++) {
			let o = e.options[i],
				s = sG(o);
			if (r)
				if (l) {
					let e = typeof s;
					"string" === e || "number" === e
						? (o.selected = t.some((e) => String(e) === String(s)))
						: (o.selected = eT(t, s) > -1);
				} else o.selected = t.has(s) || (n && "string" == typeof s && t.has(Q(s)));
			else if (eE(sG(o), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		r || -1 === e.selectedIndex || (e.selectedIndex = -1);
	}
});
/** @line 1963 */
(function resolveDynamicModel(tagName, type) {
	switch (tagName) {
		case "SELECT":
			return vModelSelect;
		case "TEXTAREA":
			return vModelText;
		default:
			switch (type) {
				case "checkbox":
					return vModelCheckbox;
				case "radio":
					return vModelRadio;
				default:
					return vModelText;
			}
	}
});
/** @line 1980 */
(function callModelHook(el, binding, vnode, prevVNode, hook) {
	const modelToUse = resolveDynamicModel(el.tagName, vnode.props && vnode.props.type);
	const fn = modelToUse[hook];
	fn && fn(el, binding, vnode, prevVNode);
});
/** @line 1980 */
(function gr(e, t, n, s, r) {
	let i = na(e.tagName, n.props && n.props.type)[r];
	i && i(e, t, n, s);
});
/** @line 1988 */
(function initVModelForSSR() {
	vModelText.getSSRProps = ({ value }) => ({ value });
	vModelRadio.getSSRProps = ({ value }, vnode) => {
		if (vnode.props && looseEqual(vnode.props.value, value)) {
			return { checked: true };
		}
	};
	vModelCheckbox.getSSRProps = ({ value }, vnode) => {
		if (isArray(value)) {
			if (vnode.props && looseIndexOf(value, vnode.props.value) > -1) {
				return { checked: true };
			}
		} else if (isSet(value)) {
			if (vnode.props && value.has(vnode.props.value)) {
				return { checked: true };
			}
		} else if (value) {
			return { checked: true };
		}
	};
	vModelDynamic.getSSRProps = (binding, vnode) => {
		if (typeof vnode.type !== "string") {
			return;
		}
		const modelToUse = resolveDynamicModel(
			// resolveDynamicModel expects an uppercase tag name, but vnode.type is lowercase
			vnode.type.toUpperCase(),
			vnode.props && vnode.props.type,
		);
		if (modelToUse.getSSRProps) {
			return modelToUse.getSSRProps(binding, vnode);
		}
	};
});
/** @line 1988 */
(function Zp() {
	((vr.getSSRProps = ({ value: e }) => ({ value: e })),
		(Bo.getSSRProps = ({ value: e }, t) => {
			if (t.props && ke(t.props.value, e)) return { checked: !0 };
		}),
		(jo.getSSRProps = ({ value: e }, t) => {
			if (H(e)) {
				if (t.props && Pn(e, t.props.value) > -1) return { checked: !0 };
			} else if (Ge(e)) {
				if (t.props && e.has(t.props.value)) return { checked: !0 };
			} else if (e) return { checked: !0 };
		}),
		(ta.getSSRProps = (e, t) => {
			if (typeof t.type != "string") return;
			let n = na(t.type.toUpperCase(), t.props && t.props.type);
			if (n.getSSRProps) return n.getSSRProps(e, t);
		}));
});
/** @line 1995 */
({ value }, vnode) => {
	if (isArray(value)) {
		if (vnode.props && looseIndexOf(value, vnode.props.value) > -1) {
			return { checked: true };
		}
	} else if (isSet(value)) {
		if (vnode.props && value.has(vnode.props.value)) {
			return { checked: true };
		}
	} else if (value) {
		return { checked: true };
	}
};
/** @line 1995 */
({ value: e }, t) => {
	if (H(e)) {
		if (t.props && Pn(e, t.props.value) > -1) return { checked: !0 };
	} else if (Ge(e)) {
		if (t.props && e.has(t.props.value)) return { checked: !0 };
	} else if (e) return { checked: !0 };
};
/** @line 2008 */
(binding, vnode) => {
	if (typeof vnode.type !== "string") {
		return;
	}
	const modelToUse = resolveDynamicModel(
		// resolveDynamicModel expects an uppercase tag name, but vnode.type is lowercase
		vnode.type.toUpperCase(),
		vnode.props && vnode.props.type,
	);
	if (modelToUse.getSSRProps) {
		return modelToUse.getSSRProps(binding, vnode);
	}
};
/** @line 2008 */
(e, t) => {
	if (typeof t.type != "string") return;
	let n = na(t.type.toUpperCase(), t.props && t.props.type);
	if (n.getSSRProps) return n.getSSRProps(e, t);
};
/** @line 2008 */
(e, t) => {
	if ("string" != typeof t.type) return;
	let n = sZ(t.type.toUpperCase(), t.props && t.props.type);
	if (n.getSSRProps) return n.getSSRProps(e, t);
};
/** @line 2037 */
(fn, modifiers) => {
	if (!fn) return fn;
	const cache = fn._withMods || (fn._withMods = {});
	const cacheKey = modifiers.join(".");
	return (
		cache[cacheKey] ||
		(cache[cacheKey] = (event, ...args) => {
			for (let i = 0; i < modifiers.length; i++) {
				const guard = modifierGuards[modifiers[i]];
				if (guard && guard(event, modifiers)) return;
			}
			return fn(event, ...args);
		})
	);
};
/** @line 2037 */
(e, t) => {
	if (!e) return e;
	let n = e._withMods || (e._withMods = {}),
		s = t.join(".");
	return (
		n[s] ||
		(n[s] = (r, ...o) => {
			for (let i = 0; i < t.length; i++) {
				let c = ed[t[i]];
				if (c && c(r, t)) return;
			}
			return e(r, ...o);
		})
	);
};
/** @line 2041 */
(event, ...args) => {
	for (let i = 0; i < modifiers.length; i++) {
		const guard = modifierGuards[modifiers[i]];
		if (guard && guard(event, modifiers)) return;
	}
	return fn(event, ...args);
};
/** @line 2058 */
(fn, modifiers) => {
	const cache = fn._withKeys || (fn._withKeys = {});
	const cacheKey = modifiers.join(".");
	const cached = cache[cacheKey];
	if (cached) return cached;
	const hasButtonModifier = modifiers.some((m) => m === "left" || m === "right");
	return (cache[cacheKey] = (event) => {
		if (!("key" in event)) {
			if (hasButtonModifier) {
				return fn(event);
			}
			return;
		}
		const eventKey = hyphenate(event.key);
		if (modifiers.some((k) => k === eventKey || keyNames[k] === eventKey)) {
			return fn(event);
		}
	});
};
/** @line 2058 */
(e, t) => {
	let n = e._withKeys || (e._withKeys = {}),
		s = t.join("."),
		r = n[s];
	if (r) return r;
	let o = t.some((i) => i === "left" || i === "right");
	return (n[s] = (i) => {
		if (!("key" in i)) return o ? e(i) : void 0;
		let c = we(i.key);
		if (t.some((l) => l === c || nd[l] === c)) return e(i);
	});
};
/** @line 2058 */
(e, t) => {
	let n = e._withKeys || (e._withKeys = {}),
		r = t.join("."),
		l = n[r];
	if (l) return l;
	let i = t.some((e) => "left" === e || "right" === e);
	return (n[r] = (n) => {
		if (!("key" in n)) return i ? e(n) : void 0;
		let r = Y(n.key);
		if (t.some((e) => e === r || s6[e] === r)) return e(n);
	});
};
/** @line 2064 */
(event) => {
	if (!("key" in event)) {
		if (hasButtonModifier) {
			return fn(event);
		}
		return;
	}
	const eventKey = hyphenate(event.key);
	if (modifiers.some((k) => k === eventKey || keyNames[k] === eventKey)) {
		return fn(event);
	}
};
/** @line 2064 */
(i) => {
	if (!("key" in i)) return o ? e(i) : void 0;
	let c = we(i.key);
	if (t.some((l) => l === c || nd[l] === c)) return e(i);
};
/** @line 2097 */
(...args) => {
	const app = ensureRenderer().createApp(...args);
	if (false) {
		injectNativeTagCheck(app);
		injectCompilerOptionsCheck(app);
	}
	const { mount } = app;
	app.mount = (containerOrSelector) => {
		const container = normalizeContainer(containerOrSelector);
		if (!container) return;
		const component = app._component;
		if (!isFunction(component) && !component.render && !component.template) {
			component.template = container.innerHTML;
		}
		if (container.nodeType === 1) {
			container.textContent = "";
		}
		const proxy = mount(container, false, resolveRootNamespace(container));
		if (container instanceof Element) {
			container.removeAttribute("v-cloak");
			container.setAttribute("data-v-app", "");
		}
		return proxy;
	};
	return app;
};
/** @line 2097 */
(...e) => {
	let t = ra().createApp(...e),
		{ mount: n } = t;
	return (
		(t.mount = (s) => {
			let r = aa(s);
			if (!r) return;
			let o = t._component;
			(!K(o) && !o.render && !o.template && (o.template = r.innerHTML),
				r.nodeType === 1 && (r.textContent = ""));
			let i = n(r, !1, la(r));
			return (
				r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), i
			);
		}),
		t
	);
};
/** @line 2104 */
(containerOrSelector) => {
	const container = normalizeContainer(containerOrSelector);
	if (!container) return;
	const component = app._component;
	if (!isFunction(component) && !component.render && !component.template) {
		component.template = container.innerHTML;
	}
	if (container.nodeType === 1) {
		container.textContent = "";
	}
	const proxy = mount(container, false, resolveRootNamespace(container));
	if (container instanceof Element) {
		container.removeAttribute("v-cloak");
		container.setAttribute("data-v-app", "");
	}
	return proxy;
};
/** @line 2104 */
(s) => {
	let r = aa(s);
	if (!r) return;
	let o = t._component;
	(!K(o) && !o.render && !o.template && (o.template = r.innerHTML),
		r.nodeType === 1 && (r.textContent = ""));
	let i = n(r, !1, la(r));
	return (
		r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), i
	);
};
/** @line 2104 */
(e) => {
	let r = ar(e);
	if (!r) return;
	let l = t._component;
	(I(l) || l.render || l.template || (l.template = r.innerHTML),
		1 === r.nodeType && (r.textContent = ""));
	let i = n(r, !1, an(r));
	return (
		r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), i
	);
};
/** @line 2123 */
(...args) => {
	const app = ensureHydrationRenderer().createApp(...args);
	if (false) {
		injectNativeTagCheck(app);
		injectCompilerOptionsCheck(app);
	}
	const { mount } = app;
	app.mount = (containerOrSelector) => {
		const container = normalizeContainer(containerOrSelector);
		if (container) {
			return mount(container, true, resolveRootNamespace(container));
		}
	};
	return app;
};
/** @line 2123 */
(...e) => {
	let t = oa().createApp(...e),
		{ mount: n } = t;
	return (
		(t.mount = (s) => {
			let r = aa(s);
			if (r) return n(r, !0, la(r));
		}),
		t
	);
};
/** @line 2181 */
(function normalizeContainer(container) {
	if (isString(container)) {
		const res = document.querySelector(container);
		if (false) {
			warn2(`Failed to mount app: mount target selector "${container}" returned null.`);
		}
		return res;
	}
	if (false) {
		warn2(`mounting on a ShadowRoot with \`{mode: "closed"}\` may lead to unpredictable bugs`);
	}
	return container;
});
/** @line 2199 */
() => {
	al ||
		((al = !0),
		(sB.getSSRProps = ({ value: e }) => ({ value: e })),
		(sK.getSSRProps = ({ value: e }, t) => {
			if (t.props && eE(t.props.value, e)) return { checked: !0 };
		}),
		(sW.getSSRProps = ({ value: e }, t) => {
			if (A(e)) {
				if (t.props && eT(e, t.props.value) > -1) return { checked: !0 };
			} else if (P(e)) {
				if (t.props && e.has(t.props.value)) return { checked: !0 };
			} else if (e) return { checked: !0 };
		}),
		(sJ.getSSRProps = (e, t) => {
			if ("string" != typeof t.type) return;
			let n = sZ(t.type.toUpperCase(), t.props && t.props.type);
			if (n.getSSRProps) return n.getSSRProps(e, t);
		}),
		(o6.getSSRProps = ({ value: e }) => {
			if (!e) return { style: { display: "none" } };
		}));
};
