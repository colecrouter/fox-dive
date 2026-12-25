// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/client.js
 * @license MIT
 */
/** @line 19 */
(class extends Object {
	constructor(options) {
		const opts = applyDefaultOptions({
			...options,
			...resolveBrowserTunnelOption(options),
		});
		const sdkSource = WINDOW3.SENTRY_SDK_SOURCE || getSDKSource();
		applySdkMetadata(opts, "browser", ["browser"], sdkSource);
		super(opts);
		if (opts.routeProvider) setRouteProvider(opts.routeProvider, this);
		this._unhandledSessionStatus = "unhandled";
		const { userInfo } = this.getDataCollectionOptions();
		if (opts._metadata?.sdk)
			opts._metadata.sdk.settings = {
				infer_ip: userInfo ? "auto" : "never",
				...opts._metadata.sdk.settings,
			};
		const { sendClientReports } = this._options;
		const checkDrift = () => {
			timestampInSeconds();
		};
		const listeners = [
			[
				WINDOW3.document,
				"visibilitychange",
				() => {
					checkDrift();
					if (WINDOW3.document.visibilityState === "hidden") {
						if (sendClientReports) this._flushOutcomes();
						queueMicrotask(() => {
							this.flush();
						});
					}
				},
			],
			[WINDOW3.document, "freeze", checkDrift],
			[WINDOW3.document, "resume", checkDrift],
			[WINDOW3, "pagehide", checkDrift],
			[WINDOW3, "pageshow", checkDrift],
		];
		listeners.forEach(([target, name, listener]) => target?.addEventListener?.(name, listener));
		this.on("close", () =>
			listeners.forEach(([target, name, listener]) =>
				target?.removeEventListener?.(name, listener),
			),
		);
		if (userInfo) this.on("beforeSendSession", addAutoIpAddressToSession);
	}
});
/** @line 19 */
(class extends Object {
	constructor(e) {
		let t = GL({ ...e, ...Wc(e) }),
			n = T.SENTRY_SDK_SOURCE || bu();
		(ey(t, "browser", ["browser"], n),
			super(t),
			t.routeProvider && la(t.routeProvider, this),
			(this._unhandledSessionStatus = "unhandled"));
		let { userInfo: r } = this.getDataCollectionOptions();
		t._metadata?.sdk &&
			(t._metadata.sdk.settings = { infer_ip: r ? "auto" : "never", ...t._metadata.sdk.settings });
		let { sendClientReports: i } = this._options,
			s = () => {
				pe();
			},
			a = [
				[
					T.document,
					"visibilitychange",
					() => {
						(s(),
							T.document.visibilityState === "hidden" &&
								(i && this._flushOutcomes(),
								queueMicrotask(() => {
									this.flush();
								})));
					},
				],
				[T.document, "freeze", s],
				[T.document, "resume", s],
				[T, "pagehide", s],
				[T, "pageshow", s],
			];
		(a.forEach(([o, l, c]) => o?.addEventListener?.(l, c)),
			this.on("close", () => a.forEach(([o, l, c]) => o?.removeEventListener?.(l, c))),
			r && this.on("beforeSendSession", Jb));
	}
});
/** @line 42 */
() => {
	checkDrift();
	if (WINDOW3.document.visibilityState === "hidden") {
		if (sendClientReports) this._flushOutcomes();
		queueMicrotask(() => {
			this.flush();
		});
	}
};
/** @line 42 */
() => {
	(s(),
		T.document.visibilityState === "hidden" &&
			(i && this._flushOutcomes(),
			queueMicrotask(() => {
				this.flush();
			})));
};
/** @line 42 */
() => {
	(a(),
		"hidden" === c$.document.visibilityState &&
			(i && this._flushOutcomes(),
			queueMicrotask(() => {
				this.flush();
			})));
};
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/diagnose-sdk.js
 * @license MIT
 */
/** @line 12 */
(async function diagnoseSdkConnectivity() {
	const client = getClient();
	if (!client) return "no-client-active";
	if (!client.getDsn()) return "no-dsn-configured";
	const url =
		client.getOptions().tunnel ||
		"https://o447951.ingest.sentry.io/api/4509632503087104/envelope/?sentry_version=7&sentry_key=c1dfb07d783ad5325c245c1fd3725390&sentry_client=sentry.javascript.browser%2F1.33.7";
	try {
		await suppressTracing(() =>
			fetch(url, {
				body: "{}",
				method: "POST",
				mode: "cors",
				credentials: "omit",
			}),
		);
	} catch {
		return "sentry-unreachable";
	}
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/eventbuilder.js
 * @license MIT
 */
/** @line 6 */
(function exceptionFromError2(stackParser, ex) {
	const frames = parseStackFrames2(stackParser, ex);
	const exception = {
		type: extractType(ex),
		value: extractMessage(ex),
	};
	if (frames.length) exception.stacktrace = { frames };
	if (exception.type === void 0 && exception.value === "")
		exception.value = "Unrecoverable error caught";
	return exception;
});
/** @line 6 */
(function Wi(e, t) {
	let n = Bc(e, t),
		r = { type: ig(t), value: sg(t) };
	return (
		n.length && (r.stacktrace = { frames: n }),
		r.type === void 0 && r.value === "" && (r.value = "Unrecoverable error caught"),
		r
	);
});
/** @line 6 */
(function mY(e, t) {
	let r = mX(e, t),
		n = { type: m0(t), value: m1(t) };
	return (
		r.length && (n.stacktrace = { frames: r }),
		void 0 === n.type && "" === n.value && (n.value = "Unrecoverable error caught"),
		n
	);
});
/** @line 16 */
(function eventFromPlainObject(stackParser, exception, syntheticException, isUnhandledRejection) {
	const normalizeDepth = getClient()?.getOptions().normalizeDepth;
	const errorFromProp = getErrorPropertyFromObject(exception);
	const extra = { __serialized__: normalizeToSize(exception, normalizeDepth) };
	if (errorFromProp)
		return {
			exception: { values: [exceptionFromError2(stackParser, errorFromProp)] },
			extra,
		};
	const event = {
		exception: {
			values: [
				{
					type: isEvent(exception)
						? exception.constructor.name
						: isUnhandledRejection
							? "UnhandledRejection"
							: "Error",
					value: getNonErrorObjectExceptionValue(exception, { isUnhandledRejection }),
				},
			],
		},
		extra,
	};
	if (syntheticException) {
		const frames = parseStackFrames2(stackParser, syntheticException);
		if (frames.length) event.exception.values[0].stacktrace = { frames };
	}
	return event;
});
/** @line 16 */
(function ML(e, t, n, r) {
	let i = v()?.getOptions().normalizeDepth,
		s = BL(t),
		a = { __serialized__: fs(t, i) };
	if (s) return { exception: { values: [Wi(e, s)] }, extra: a };
	let o = {
		exception: {
			values: [
				{
					type: Vr(t) ? t.constructor.name : r ? "UnhandledRejection" : "Error",
					value: FL(t, { isUnhandledRejection: r }),
				},
			],
		},
		extra: a,
	};
	if (n) {
		let l = Bc(e, n);
		l.length && (o.exception.values[0].stacktrace = { frames: l });
	}
	return o;
});
/** @line 41 */
(function parseStackFrames2(stackParser, ex) {
	const stacktrace = ex.stacktrace || ex.stack || "";
	const fetchStack = stacktrace ? void 0 : getFetchErrorStack(ex);
	const skipLines = getSkipFirstStackStringLines(ex);
	const framesToPop = fetchStack ? 1 : getPopFirstTopFrames(ex);
	try {
		return stackParser(fetchStack || stacktrace, skipLines, framesToPop);
	} catch {}
	return [];
});
/** @line 41 */
(function Bc(e, t) {
	let n = t.stacktrace || t.stack || "",
		r = n ? void 0 : Hs(t),
		i = DL(t),
		s = r ? 1 : UL(t);
	try {
		return e(r || n, i, s);
	} catch {}
	return [];
});
/** @line 41 */
(function mX(e, t) {
	var r, n;
	let i = t.stacktrace || t.stack || "",
		a = i ? void 0 : oA(t),
		o = (r = t) && mZ.test(r.message) ? 1 : 0,
		s = a ? 1 : "number" == typeof (n = t).framesToPop ? n.framesToPop : 0;
	try {
		return e(a || i, o, s);
	} catch {}
	return [];
});
/** @line 82 */
(function extractType(ex) {
	const name = ex?.name;
	if (!name && isWebAssemblyException(ex))
		return ex.message && Array.isArray(ex.message) && ex.message.length == 2
			? ex.message[0]
			: "WebAssembly.Exception";
	return name;
});
/** @line 82 */
(function ig(e) {
	let t = e?.name;
	return !t && N0(e)
		? e.message && Array.isArray(e.message) && e.message.length == 2
			? e.message[0]
			: "WebAssembly.Exception"
		: t;
});
/** @line 82 */
(function m0(e) {
	let t = e?.name;
	return !t && mQ(e)
		? e.message && Array.isArray(e.message) && 2 == e.message.length
			? e.message[0]
			: "WebAssembly.Exception"
		: t;
});
/** @line 92 */
(function extractMessage(ex) {
	const message = ex?.message;
	if (isWebAssemblyException(ex)) {
		if (Array.isArray(ex.message) && ex.message.length == 2) return ex.message[1];
		return "wasm exception";
	}
	if (!message) return "No error message";
	if (message.error && typeof message.error.message === "string")
		return _enhanceErrorWithSentryInfo(message.error);
	return _enhanceErrorWithSentryInfo(ex);
});
/** @line 92 */
(function sg(e) {
	let t = e?.message;
	return N0(e)
		? Array.isArray(e.message) && e.message.length == 2
			? e.message[1]
			: "wasm exception"
		: t
			? t.error && typeof t.error.message == "string"
				? fl(t.error)
				: fl(e)
			: "No error message";
});
/** @line 92 */
(function m1(e) {
	let t = e?.message;
	return mQ(e)
		? Array.isArray(e.message) && 2 == e.message.length
			? e.message[1]
			: "wasm exception"
		: t
			? t.error && "string" == typeof t.error.message
				? oL(t.error)
				: oL(e)
			: "No error message";
});
/** @line 106 */
(function eventFromException(stackParser, exception, hint, attachStacktrace) {
	const event = eventFromUnknownInput2(
		stackParser,
		exception,
		hint?.syntheticException || void 0,
		attachStacktrace,
	);
	addExceptionMechanism(event);
	event.level = "error";
	if (hint?.event_id) event.event_id = hint.event_id;
	return resolvedSyncPromise(event);
});
/** @line 106 */
(function Hc(e, t, n, r) {
	let i = zi(e, t, n?.syntheticException || void 0, r);
	return (ot(i), (i.level = "error"), n?.event_id && (i.event_id = n.event_id), gn(i));
});
/** @line 117 */
(function eventFromMessage2(stackParser, message, level = "info", hint, attachStacktrace) {
	const event = eventFromString(
		stackParser,
		message,
		hint?.syntheticException || void 0,
		attachStacktrace,
	);
	event.level = level;
	if (hint?.event_id) event.event_id = hint.event_id;
	return resolvedSyncPromise(event);
});
/** @line 117 */
(function Gc(e, t, n = "info", r, i) {
	let s = rg(e, t, r?.syntheticException || void 0, i);
	return ((s.level = n), r?.event_id && (s.event_id = r.event_id), gn(s));
});
/** @line 126 */
(function eventFromUnknownInput2(
	stackParser,
	exception,
	syntheticException,
	attachStacktrace,
	isUnhandledRejection,
) {
	let event;
	if (isErrorEvent(exception) && exception.error)
		return eventFromError(stackParser, exception.error);
	if (isDOMError(exception) || isDOMException(exception)) {
		const domException = exception;
		if ("stack" in exception) {
			event = eventFromError(stackParser, exception);
			const firstException = event.exception?.values?.[0];
			if (attachStacktrace && syntheticException && firstException && !firstException.stacktrace) {
				const frames = parseStackFrames2(stackParser, syntheticException);
				if (frames.length) {
					firstException.stacktrace = { frames };
					addExceptionMechanism(event, { synthetic: true });
				}
			}
		} else {
			const name = domException.name || (isDOMError(domException) ? "DOMError" : "DOMException");
			const message = domException.message ? `${name}: ${domException.message}` : name;
			event = eventFromString(stackParser, message, syntheticException, attachStacktrace);
			addExceptionTypeValue(event, message);
		}
		return event;
	}
	if (isError(exception)) return eventFromError(stackParser, exception);
	if (isPlainObject(exception) || isEvent(exception)) {
		event = eventFromPlainObject(stackParser, exception, syntheticException, isUnhandledRejection);
		addExceptionMechanism(event, { synthetic: true });
		return event;
	}
	const stringifiedException = String(exception);
	event = eventFromString(stackParser, stringifiedException, syntheticException, attachStacktrace);
	addExceptionTypeValue(event, stringifiedException, void 0);
	addExceptionMechanism(event, { synthetic: true });
	return event;
});
/** @line 126 */
(function zi(e, t, n, r, i) {
	let s;
	if (ir(t) && t.error) return ng(e, t.error);
	if (Ka(t) || qp(t)) {
		let o = t;
		if ("stack" in t) {
			s = ng(e, t);
			let l = s.exception?.values?.[0];
			if (r && n && l && !l.stacktrace) {
				let c = Bc(e, n);
				c.length && ((l.stacktrace = { frames: c }), ot(s, { synthetic: !0 }));
			}
		} else {
			let l = o.name || (Ka(o) ? "DOMError" : "DOMException"),
				c = o.message ? `${l}: ${o.message}` : l;
			((s = rg(e, c, n, r)), ar(s, c));
		}
		return s;
	}
	if (he(t)) return ng(e, t);
	if (Ee(t) || Vr(t)) return ((s = ML(e, t, n, i)), ot(s, { synthetic: !0 }), s);
	let a = String(t);
	return ((s = rg(e, a, n, r)), ar(s, a, void 0), ot(s, { synthetic: !0 }), s);
});
/** @line 161 */
(function eventFromString(stackParser, message, syntheticException, attachStacktrace) {
	const event = {};
	if (attachStacktrace && syntheticException) {
		const frames = parseStackFrames2(stackParser, syntheticException);
		if (frames.length)
			event.exception = {
				values: [
					{
						value: message,
						stacktrace: { frames },
					},
				],
			};
		addExceptionMechanism(event, { synthetic: true });
	}
	if (isParameterizedString(message)) {
		const { __sentry_template_string__, __sentry_template_values__ } = message;
		event.logentry = {
			message: __sentry_template_string__,
			params: __sentry_template_values__,
		};
		return event;
	}
	event.message = message;
	return event;
});
/** @line 161 */
(function rg(e, t, n, r) {
	let i = {};
	if (r && n) {
		let s = Bc(e, n);
		(s.length && (i.exception = { values: [{ value: t, stacktrace: { frames: s } }] }),
			ot(i, { synthetic: !0 }));
	}
	if (sr(t)) {
		let { __sentry_template_string__: s, __sentry_template_values__: a } = t;
		return ((i.logentry = { message: s, params: a }), i);
	}
	return ((i.message = t), i);
});
/** @line 182 */
(function getNonErrorObjectExceptionValue(exception, { isUnhandledRejection }) {
	const keys2 = extractExceptionKeysForMessage(exception);
	const captureType = isUnhandledRejection ? "promise rejection" : "exception";
	if (isErrorEvent(exception))
		return `Event \`ErrorEvent\` captured as ${captureType} with message \`${exception.message}\``;
	if (isEvent(exception))
		return `Event \`${getObjectClassName(exception)}\` (type=${exception.type}) captured as ${captureType}`;
	return `Object captured as ${captureType} with keys: ${keys2}`;
});
/** @line 182 */
(function FL(e, { isUnhandledRejection: t }) {
	let n = Ja(e),
		r = t ? "promise rejection" : "exception";
	return ir(e)
		? `Event \`ErrorEvent\` captured as ${r} with message \`${e.message}\``
		: Vr(e)
			? `Event \`${qL(e)}\` (type=${e.type}) captured as ${r}`
			: `Object captured as ${r} with keys: ${n}`;
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/helpers.js
 * @license MIT
 */
/** @line 10 */
(function shouldIgnoreOnError(data) {
	if (ignoreOnError > 0) return true;
	const index = data
		? ignoredErrorReports.findIndex((report) => isSameErrorReport(report, data))
		: -1;
	if (index === -1) return false;
	ignoredErrorReports.splice(index, 1);
	return true;
});
/** @line 10 */
(function tm(e) {
	if (em > 0) return !0;
	let t = e ? ma.findIndex((n) => VO(n, e)) : -1;
	return t === -1 ? !1 : (ma.splice(t, 1), !0);
});
/** @line 10 */
(function cj(e) {
	if (cF > 0) return !0;
	let t = e
		? cU.findIndex((t) => {
				var r, n;
				return (
					(r = t),
					(n = e),
					r.msg === n.msg && r.url === n.url && r.line === n.line && r.column === n.column
				);
			})
		: -1;
	return -1 !== t && (cU.splice(t, 1), !0);
});
/** @line 23 */
(function ignoreNextOnErrorMatching(report) {
	ignoredErrorReports.push(report);
	setTimeout(() => {
		const index = ignoredErrorReports.indexOf(report);
		if (index !== -1) ignoredErrorReports.splice(index, 1);
	});
});
/** @line 23 */
(function Uv(e) {
	(ma.push(e),
		setTimeout(() => {
			let t = ma.indexOf(e);
			t !== -1 && ma.splice(t, 1);
		}));
});
/** @line 30 */
(function isSameErrorReport(a4, b5) {
	return a4.msg === b5.msg && a4.url === b5.url && a4.line === b5.line && a4.column === b5.column;
});
/** @line 51 */
(function wrap(fn, options = {}) {
	function isFunction(fn2) {
		return typeof fn2 === "function";
	}
	if (!isFunction(fn)) return fn;
	try {
		if (Object.prototype.hasOwnProperty.call(fn, "__sentry_wrapped__")) {
			const wrapper = fn.__sentry_wrapped__;
			if (typeof wrapper === "function") return wrapper;
			else return fn;
		}
		if (getOriginalFunction(fn)) return fn;
	} catch {
		return fn;
	}
	const sentryWrapped = function (...args) {
		try {
			const wrappedArguments = args.map((arg) => wrap(arg, options));
			return fn.apply(this, wrappedArguments);
		} catch (ex) {
			const catchSite = /* @__PURE__ */ new Error();
			ignoreNextOnError();
			withScope((scope) => {
				scope.addEventProcessor((event) => {
					if (options.mechanism) {
						addExceptionTypeValue(event, void 0, void 0);
						addExceptionMechanism(event, options.mechanism);
					}
					event.extra = {
						...event.extra,
						arguments: args,
					};
					return event;
				});
				captureException(ex, { sentryWrappedCatchSite: catchSite });
			});
			throw ex;
		}
	};
	try {
		for (const property in fn)
			if (Object.prototype.hasOwnProperty.call(fn, property))
				sentryWrapped[property] = fn[property];
	} catch {}
	markFunctionWrapped(sentryWrapped, fn);
	addNonEnumerableProperty(fn, "__sentry_wrapped__", sentryWrapped);
	try {
		if (Object.getOwnPropertyDescriptor(sentryWrapped, "name").configurable)
			Object.defineProperty(sentryWrapped, "name", {
				get() {
					return fn.name;
				},
			});
	} catch {}
	return sentryWrapped;
});
/** @line 51 */
(function Ir(e, t = {}) {
	function n(i) {
		return typeof i == "function";
	}
	if (!n(e)) return e;
	try {
		if (Object.prototype.hasOwnProperty.call(e, "__sentry_wrapped__")) {
			let i = e.__sentry_wrapped__;
			return typeof i == "function" ? i : e;
		}
		if ($r(e)) return e;
	} catch {
		return e;
	}
	let r = function (...i) {
		try {
			let s = i.map((a) => Ir(a, t));
			return e.apply(this, s);
		} catch (s) {
			let a = new Error();
			throw (
				KO(),
				De((o) => {
					(o.addEventProcessor(
						(l) => (
							t.mechanism && (ar(l, void 0, void 0), ot(l, t.mechanism)),
							(l.extra = { ...l.extra, arguments: i }),
							l
						),
					),
						At(s, { sentryWrappedCatchSite: a }));
				}),
				s
			);
		}
	};
	try {
		for (let i in e) Object.prototype.hasOwnProperty.call(e, i) && (r[i] = e[i]);
	} catch {}
	(Xa(r, e), ye(e, "__sentry_wrapped__", r));
	try {
		Object.getOwnPropertyDescriptor(r, "name").configurable &&
			Object.defineProperty(r, "name", {
				get() {
					return e.name;
				},
			});
	} catch {}
	return r;
});
/** @line 51 */
(function cB(e, t = {}) {
	if ("function" != typeof e) return e;
	try {
		if (Object.prototype.hasOwnProperty.call(e, "__sentry_wrapped__")) {
			let t = e.__sentry_wrapped__;
			if ("function" == typeof t) return t;
			return e;
		}
		if (tD(e)) return e;
	} catch {
		return e;
	}
	let r = function (...r) {
		try {
			let n = r.map((e) => cB(e, t));
			return e.apply(this, n);
		} catch (n) {
			let e = Error();
			throw (
				cF++,
				setTimeout(() => {
					cF--;
				}),
				rx((i) => {
					(i.addEventProcessor(
						(e) => (
							t.mechanism && (tQ(e, void 0, void 0), t0(e, t.mechanism)),
							(e.extra = { ...e.extra, arguments: r }),
							e
						),
					),
						i9(n, { sentryWrappedCatchSite: e }));
				}),
				n
			);
		}
	};
	try {
		for (let t in e) Object.prototype.hasOwnProperty.call(e, t) && (r[t] = e[t]);
	} catch {}
	(tP(r, e), tA(e, "__sentry_wrapped__", r));
	try {
		Object.getOwnPropertyDescriptor(r, "name").configurable &&
			Object.defineProperty(r, "name", { get: () => e.name });
	} catch {}
	return r;
});
/** @line 66 */
(function (...args) {
	try {
		const wrappedArguments = args.map((arg) => wrap(arg, options));
		return fn.apply(this, wrappedArguments);
	} catch (ex) {
		const catchSite = /* @__PURE__ */ new Error();
		ignoreNextOnError();
		withScope((scope) => {
			scope.addEventProcessor((event) => {
				if (options.mechanism) {
					addExceptionTypeValue(event, void 0, void 0);
					addExceptionMechanism(event, options.mechanism);
				}
				event.extra = {
					...event.extra,
					arguments: args,
				};
				return event;
			});
			captureException(ex, { sentryWrappedCatchSite: catchSite });
		});
		throw ex;
	}
});
/** @line 66 */
(function (...i) {
	try {
		let s = i.map((a) => Ir(a, t));
		return e.apply(this, s);
	} catch (s) {
		let a = new Error();
		throw (
			KO(),
			De((o) => {
				(o.addEventProcessor(
					(l) => (
						t.mechanism && (ar(l, void 0, void 0), ot(l, t.mechanism)),
						(l.extra = { ...l.extra, arguments: i }),
						l
					),
				),
					At(s, { sentryWrappedCatchSite: a }));
			}),
			s
		);
	}
});
/** @line 66 */
(function (...r) {
	try {
		let n = r.map((e) => cB(e, t));
		return e.apply(this, n);
	} catch (n) {
		let e = Error();
		throw (
			cF++,
			setTimeout(() => {
				cF--;
			}),
			rx((i) => {
				(i.addEventProcessor(
					(e) => (
						t.mechanism && (tQ(e, void 0, void 0), t0(e, t.mechanism)),
						(e.extra = { ...e.extra, arguments: r }),
						e
					),
				),
					i9(n, { sentryWrappedCatchSite: e }));
			}),
			n
		);
	}
});
/** @line 73 */
(scope) => {
	scope.addEventProcessor((event) => {
		if (options.mechanism) {
			addExceptionTypeValue(event, void 0, void 0);
			addExceptionMechanism(event, options.mechanism);
		}
		event.extra = {
			...event.extra,
			arguments: args,
		};
		return event;
	});
	captureException(ex, { sentryWrappedCatchSite: catchSite });
};
/** @line 73 */
(o) => {
	(o.addEventProcessor(
		(l) => (
			t.mechanism && (ar(l, void 0, void 0), ot(l, t.mechanism)),
			(l.extra = { ...l.extra, arguments: i }),
			l
		),
	),
		At(s, { sentryWrappedCatchSite: a }));
};
/** @line 74 */
(event) => {
	if (options.mechanism) {
		addExceptionTypeValue(event, void 0, void 0);
		addExceptionMechanism(event, options.mechanism);
	}
	event.extra = {
		...event.extra,
		arguments: args,
	};
	return event;
};
/** @line 74 */
(l) => (
	t.mechanism && (ar(l, void 0, void 0), ot(l, t.mechanism)),
	(l.extra = { ...l.extra, arguments: i }),
	l
);
/** @line 108 */
(function getHttpRequestData(client) {
	const url = getLocationHref();
	const { referrer } = WINDOW3.document || {};
	const { userAgent } = WINDOW3.navigator || {};
	return {
		url,
		headers: {
			...(referrer && { Referer: filterCollectedUrl(referrer, client) }),
			...(userAgent && { "User-Agent": userAgent }),
		},
	};
});
/** @line 108 */
(function Ei(e) {
	let t = Ye(),
		{ referrer: n } = T.document || {},
		{ userAgent: r } = T.navigator || {};
	return { url: t, headers: { ...(n && { Referer: oe(n, e) }), ...(r && { "User-Agent": r }) } };
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/instrument/globalHandlers.js
 * @license MIT
 */
/** @line 28 */
(function gD(e) {
	tm(
		"error",
		(function (e) {
			if (tv(e)) {
				let { message: t, filename: r, lineno: n, colno: i, error: a } = e;
				return { msg: t, url: r, line: n, column: i, error: a };
			}
			return { msg: e };
		})(e),
	);
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/bfcacheMetrics.js
 * @license MIT
 */
/** @line 13 */
(options = {}) => {
	const maxReasons = _resolveMaxReasons(options.maxReasons);
	return {
		name: INTEGRATION_NAME20,
		setupOnce() {
			if (!WINDOW3.addEventListener || !WINDOW3.performance?.getEntriesByType) {
				DEBUG_BUILD5 &&
					debug.log(`[${INTEGRATION_NAME20}] Browser APIs unavailable, skipping instrumentation.`);
				return;
			}
			function onPageShow(event) {
				const routeName = _getSegmentName();
				if (event.persisted) {
					_captureBFCacheNavigation("hit", 0, routeName);
					return;
				}
				const navigationEntry = WINDOW3.performance.getEntriesByType("navigation")[0];
				if (navigationEntry?.type !== "back_forward") return;
				const reasons = _collectNotRestoredReasons(navigationEntry.notRestoredReasons, maxReasons);
				_captureBFCacheNavigation("miss", reasons.length, routeName);
				if (typeof navigationEntry.duration === "number" && navigationEntry.duration > 0)
					metrics.distribution(E3, navigationEntry.duration, {
						unit: "millisecond",
						attributes: _withOriginAttr({ [ug]: routeName }),
					});
				reasons.forEach((r5) => _captureBFCacheReason(r5, routeName));
			}
			WINDOW3.addEventListener("pageshow", onPageShow, true);
		},
	};
};
/** @line 13 */
(e = {}) => {
	let t = WP(e.maxReasons);
	return {
		name: Eg,
		setupOnce() {
			if (!T.addEventListener || !T.performance?.getEntriesByType) {
				O && f.log(`[${Eg}] Browser APIs unavailable, skipping instrumentation.`);
				return;
			}
			function n(r) {
				let i = GP();
				if (r.persisted) {
					xT("hit", 0, i);
					return;
				}
				let s = T.performance.getEntriesByType("navigation")[0];
				if (s?.type !== "back_forward") return;
				let a = zP(s.notRestoredReasons, t);
				(xT("miss", a.length, i),
					typeof s.duration == "number" &&
						s.duration > 0 &&
						_n.distribution(Tv, s.duration, { unit: "millisecond", attributes: Tg({ [St]: i }) }),
					a.forEach((o) => HP(o, i)));
			}
			T.addEventListener("pageshow", n, !0);
		},
	};
};
/** @line 17 */
({
	method() {
		if (!WINDOW3.addEventListener || !WINDOW3.performance?.getEntriesByType) {
			DEBUG_BUILD5 &&
				debug.log(`[${INTEGRATION_NAME20}] Browser APIs unavailable, skipping instrumentation.`);
			return;
		}
		function onPageShow(event) {
			const routeName = _getSegmentName();
			if (event.persisted) {
				_captureBFCacheNavigation("hit", 0, routeName);
				return;
			}
			const navigationEntry = WINDOW3.performance.getEntriesByType("navigation")[0];
			if (navigationEntry?.type !== "back_forward") return;
			const reasons = _collectNotRestoredReasons(navigationEntry.notRestoredReasons, maxReasons);
			_captureBFCacheNavigation("miss", reasons.length, routeName);
			if (typeof navigationEntry.duration === "number" && navigationEntry.duration > 0)
				metrics.distribution(E3, navigationEntry.duration, {
					unit: "millisecond",
					attributes: _withOriginAttr({ [ug]: routeName }),
				});
			reasons.forEach((r5) => _captureBFCacheReason(r5, routeName));
		}
		WINDOW3.addEventListener("pageshow", onPageShow, true);
	},
});
/** @line 17 */
({
	method() {
		if (!T.addEventListener || !T.performance?.getEntriesByType) {
			O && f.log(`[${Eg}] Browser APIs unavailable, skipping instrumentation.`);
			return;
		}
		function n(r) {
			let i = GP();
			if (r.persisted) {
				xT("hit", 0, i);
				return;
			}
			let s = T.performance.getEntriesByType("navigation")[0];
			if (s?.type !== "back_forward") return;
			let a = zP(s.notRestoredReasons, t);
			(xT("miss", a.length, i),
				typeof s.duration == "number" &&
					s.duration > 0 &&
					_n.distribution(Tv, s.duration, { unit: "millisecond", attributes: Tg({ [St]: i }) }),
				a.forEach((o) => HP(o, i)));
		}
		T.addEventListener("pageshow", n, !0);
	},
});
/** @line 22 */
(function onPageShow(event) {
	const routeName = _getSegmentName();
	if (event.persisted) {
		_captureBFCacheNavigation("hit", 0, routeName);
		return;
	}
	const navigationEntry = WINDOW3.performance.getEntriesByType("navigation")[0];
	if (navigationEntry?.type !== "back_forward") return;
	const reasons = _collectNotRestoredReasons(navigationEntry.notRestoredReasons, maxReasons);
	_captureBFCacheNavigation("miss", reasons.length, routeName);
	if (typeof navigationEntry.duration === "number" && navigationEntry.duration > 0)
		metrics.distribution(E3, navigationEntry.duration, {
			unit: "millisecond",
			attributes: _withOriginAttr({ [ug]: routeName }),
		});
	reasons.forEach((r5) => _captureBFCacheReason(r5, routeName));
});
/** @line 22 */
(function n(r) {
	let i = GP();
	if (r.persisted) {
		xT("hit", 0, i);
		return;
	}
	let s = T.performance.getEntriesByType("navigation")[0];
	if (s?.type !== "back_forward") return;
	let a = zP(s.notRestoredReasons, t);
	(xT("miss", a.length, i),
		typeof s.duration == "number" &&
			s.duration > 0 &&
			_n.distribution(Tv, s.duration, { unit: "millisecond", attributes: Tg({ [St]: i }) }),
		a.forEach((o) => HP(o, i)));
});
/** @line 45 */
(function _captureBFCacheNavigation(outcome, reasonCount, routeName) {
	metrics.count(_3, 1, {
		attributes: _withOriginAttr({
			[Qt]: outcome,
			[Ht]: reasonCount || void 0,
			[ug]: routeName,
		}),
	});
});
/** @line 84 */
(function _resolveMaxReasons(maxReasons) {
	if (maxReasons == null) return Infinity;
	if (maxReasons < 1) {
		DEBUG_BUILD5 &&
			debug.warn(
				`[${INTEGRATION_NAME20}] \`maxReasons\` must be at least 1, got ${maxReasons}. Using 1 instead.`,
			);
		return 1;
	}
	return maxReasons;
});
/** @line 84 */
(function WP(e) {
	return e == null
		? 1 / 0
		: e < 1
			? (O && f.warn(`[${Eg}] \`maxReasons\` must be at least 1, got ${e}. Using 1 instead.`), 1)
			: e;
});
/** @line 103 */
(function _collectReasonsFromFrame(frame, frameType, collectedReasons, maxReasons) {
	if (collectedReasons.length >= maxReasons) return;
	frame.reasons?.forEach((reason) => {
		if (collectedReasons.length >= maxReasons) return;
		const reasonValue = typeof reason === "string" ? reason : reason.reason;
		if (!reasonValue) return;
		collectedReasons.push({
			reason: reasonValue,
			frame: frameType,
		});
	});
	frame.children?.forEach((child) => {
		_collectReasonsFromFrame(child, "child", collectedReasons, maxReasons);
	});
});
/** @line 103 */
(function LT(e, t, n, r) {
	n.length >= r ||
		(e.reasons?.forEach((i) => {
			if (n.length >= r) return;
			let s = typeof i == "string" ? i : i.reason;
			s && n.push({ reason: s, frame: t });
		}),
		e.children?.forEach((i) => {
			LT(i, "child", n, r);
		}));
});
/** @line 105 */
(reason) => {
	if (collectedReasons.length >= maxReasons) return;
	const reasonValue = typeof reason === "string" ? reason : reason.reason;
	if (!reasonValue) return;
	collectedReasons.push({
		reason: reasonValue,
		frame: frameType,
	});
};
/** @line 105 */
(i) => {
	if (n.length >= r) return;
	let s = typeof i == "string" ? i : i.reason;
	s && n.push({ reason: s, frame: t });
};
/** @line 105 */
(e) => {
	if (n.length >= i) return;
	let t = "string" == typeof e ? e : e.reason;
	t && n.push({ reason: t, frame: r });
};
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/breadcrumbs.js
 * @license MIT
 */
/** @line 9 */
(options = {}) => {
	const _options = {
		dom: true,
		fetch: true,
		history: true,
		sentry: true,
		xhr: true,
		...options,
	};
	return {
		name: INTEGRATION_NAME9,
		setup(client) {
			if (_options.dom)
				addClickKeypressInstrumentationHandler(_getDomBreadcrumbHandler(client, _options.dom));
			if (_options.xhr) addXhrInstrumentationHandler(_getXhrBreadcrumbHandler(client));
			if (_options.fetch) addFetchInstrumentationHandler(_getFetchBreadcrumbHandler(client));
			if (_options.history) addHistoryInstrumentationHandler(_getHistoryBreadcrumbHandler(client));
			if (_options.sentry) client.on("beforeSendEvent", _getSentryBreadcrumbHandler(client));
		},
	};
};
/** @line 9 */
(e = {}) => {
	let t = { dom: !0, fetch: !0, history: !0, sentry: !0, xhr: !0, ...e };
	return {
		name: gM,
		setup(n) {
			(t.dom && pa(_M(n, t.dom)),
				t.xhr && Tr(bM(n)),
				t.fetch && fn(yM(n)),
				t.history && yn(vM(n)),
				t.sentry && n.on("beforeSendEvent", hM(n)));
		},
	};
};
/** @line 9 */
(e = {}) => {
	let t = { dom: !0, fetch: !0, history: !0, sentry: !0, xhr: !0, ...e };
	return {
		name: "Breadcrumbs",
		setup(e) {
			var r, n, i, a, o, s;
			(t.dom &&
				cb(
					((r = e),
					(n = t.dom),
					function (e) {
						let t, i;
						if (rI() !== r) return;
						let a = "object" == typeof n ? n.serializeAttribute : void 0,
							o = "object" == typeof n ? n.maskAttribute : void 0,
							s =
								"object" == typeof n && "number" == typeof n.maxStringLength
									? n.maxStringLength
									: void 0;
						(s &&
							s > 1024 &&
							(m6 &&
								tn.warn(
									`\`dom.maxStringLength\` cannot exceed 1024, but a value of ${s} was configured. Sentry will use 1024 instead.`,
								),
							(s = 1024)),
							"string" == typeof a && (a = [a]));
						try {
							var l;
							let r = e.event,
								n = (l = r) && l.target ? r.target : r;
							((t = uL(n, { keyAttrs: a, maxStringLength: s, maskAttributeFn: o })), (i = u0(n)));
						} catch {
							t = "<unknown>";
						}
						if (0 === t.length) return;
						let u = { category: `ui.${e.name}`, message: t };
						(i && (u.data = { "ui.component_name": i }),
							oM(u, { event: e.event, name: e.name, global: e.global }));
					}),
				),
				t.xhr &&
					cR(
						((i = e),
						function (e) {
							if (rI() !== i) return;
							let { startTimestamp: t, endTimestamp: r } = e,
								n = e.xhr[cC];
							if (!t || !r || !n) return;
							let { method: a, url: o, status_code: s, body: l } = n,
								u = { method: a, url: gk(o, i), status_code: s },
								c = { xhr: e.xhr, input: l, startTimestamp: t, endTimestamp: r },
								d = { category: "xhr", data: u, type: "http", level: oq(s) };
							(i.emit("beforeOutgoingRequestBreadcrumb", d, c), oM(d, c));
						}),
					),
				t.fetch &&
					oj(
						((a = e),
						function (e) {
							if (rI() !== a) return;
							let { startTimestamp: t, endTimestamp: r } = e;
							if (r && (!e.fetchData.url.match(/sentry_key/) || "POST" !== e.fetchData.method))
								if (e.error) {
									let n = { data: e.error, input: e.args, startTimestamp: t, endTimestamp: r },
										i = {
											category: "fetch",
											data: { ...e.fetchData, url: gk(e.fetchData.url, a) },
											level: "error",
											type: "http",
										};
									(a.emit("beforeOutgoingRequestBreadcrumb", i, n), oM(i, n));
								} else {
									let n = e.response,
										i = { ...e.fetchData, url: gk(e.fetchData.url, a), status_code: n?.status },
										o = { input: e.args, response: n, startTimestamp: t, endTimestamp: r },
										s = { category: "fetch", data: i, type: "http", level: oq(i.status_code) };
									(a.emit("beforeOutgoingRequestBreadcrumb", s, o), oM(s, o));
								}
						}),
					),
				t.history &&
					ck(
						((o = e),
						function (e) {
							if (rI() !== o) return;
							let t = oy(c$.location.href),
								r = (e.from && oy(e.from)) || t,
								n = gw(oy(e.to), t) ?? e.to;
							oM({ category: "navigation", data: { from: of(gw(r, t) ?? e.from), to: of(n) } });
						}),
					),
				t.sentry &&
					e.on(
						"beforeSendEvent",
						((s = e),
						function (e) {
							rI() === s &&
								oM(
									{
										category: `sentry.${"transaction" === e.type ? "transaction" : "event"}`,
										event_id: e.event_id,
										level: e.level,
										message: tZ(e),
									},
									{ event: e },
								);
						}),
					));
		},
	};
};
/** @line 20 */
({
	method(client) {
		if (_options.dom)
			addClickKeypressInstrumentationHandler(_getDomBreadcrumbHandler(client, _options.dom));
		if (_options.xhr) addXhrInstrumentationHandler(_getXhrBreadcrumbHandler(client));
		if (_options.fetch) addFetchInstrumentationHandler(_getFetchBreadcrumbHandler(client));
		if (_options.history) addHistoryInstrumentationHandler(_getHistoryBreadcrumbHandler(client));
		if (_options.sentry) client.on("beforeSendEvent", _getSentryBreadcrumbHandler(client));
	},
});
/** @line 20 */
({
	method(n) {
		(t.dom && pa(_M(n, t.dom)),
			t.xhr && Tr(bM(n)),
			t.fetch && fn(yM(n)),
			t.history && yn(vM(n)),
			t.sentry && n.on("beforeSendEvent", hM(n)));
	},
});
/** @line 40 */
(function _getSentryBreadcrumbHandler(client) {
	return function addSentryBreadcrumb(event) {
		if (getClient() !== client) return;
		addBreadcrumb(
			{
				category: `sentry.${event.type === "transaction" ? "transaction" : "event"}`,
				event_id: event.event_id,
				level: event.level,
				message: getEventDescription(event),
			},
			{ event },
		);
	};
});
/** @line 40 */
(function hM(e) {
	return function (n) {
		v() === e &&
			et(
				{
					category: `sentry.${n.type === "transaction" ? "transaction" : "event"}`,
					event_id: n.event_id,
					level: n.level,
					message: pn(n),
				},
				{ event: n },
			);
	};
});
/** @line 41 */
(function addSentryBreadcrumb(event) {
	if (getClient() !== client) return;
	addBreadcrumb(
		{
			category: `sentry.${event.type === "transaction" ? "transaction" : "event"}`,
			event_id: event.event_id,
			level: event.level,
			message: getEventDescription(event),
		},
		{ event },
	);
});
/** @line 41 */
(function (n) {
	v() === e &&
		et(
			{
				category: `sentry.${n.type === "transaction" ? "transaction" : "event"}`,
				event_id: n.event_id,
				level: n.level,
				message: pn(n),
			},
			{ event: n },
		);
});
/** @line 41 */
(function (e) {
	rI() === s &&
		oM(
			{
				category: `sentry.${"transaction" === e.type ? "transaction" : "event"}`,
				event_id: e.event_id,
				level: e.level,
				message: tZ(e),
			},
			{ event: e },
		);
});
/** @line 55 */
(function _getDomBreadcrumbHandler(client, dom) {
	return function _innerDomBreadcrumb(handlerData) {
		if (getClient() !== client) return;
		let target;
		let componentName;
		let keyAttrs = typeof dom === "object" ? dom.serializeAttribute : void 0;
		const maskAttributeFn = typeof dom === "object" ? dom.maskAttribute : void 0;
		let maxStringLength =
			typeof dom === "object" && typeof dom.maxStringLength === "number"
				? dom.maxStringLength
				: void 0;
		if (maxStringLength && maxStringLength > MAX_ALLOWED_STRING_LENGTH) {
			DEBUG_BUILD5 &&
				debug.warn(
					`\`dom.maxStringLength\` cannot exceed ${MAX_ALLOWED_STRING_LENGTH}, but a value of ${maxStringLength} was configured. Sentry will use ${MAX_ALLOWED_STRING_LENGTH} instead.`,
				);
			maxStringLength = MAX_ALLOWED_STRING_LENGTH;
		}
		if (typeof keyAttrs === "string") keyAttrs = [keyAttrs];
		try {
			const event = handlerData.event;
			const element = _isEvent(event) ? event.target : event;
			target = htmlTreeAsString(element, {
				keyAttrs,
				maxStringLength,
				maskAttributeFn,
			});
			componentName = getComponentName(element);
		} catch {
			target = "<unknown>";
		}
		if (target.length === 0) return;
		const breadcrumb = {
			category: `ui.${handlerData.name}`,
			message: target,
		};
		if (componentName) breadcrumb.data = { "ui.component_name": componentName };
		addBreadcrumb(breadcrumb, {
			event: handlerData.event,
			name: handlerData.name,
			global: handlerData.global,
		});
	};
});
/** @line 55 */
(function _M(e, t) {
	return function (r) {
		if (v() !== e) return;
		let i,
			s,
			a = typeof t == "object" ? t.serializeAttribute : void 0,
			o = typeof t == "object" ? t.maskAttribute : void 0,
			l = typeof t == "object" && typeof t.maxStringLength == "number" ? t.maxStringLength : void 0;
		(l &&
			l > jc &&
			(O &&
				f.warn(
					`\`dom.maxStringLength\` cannot exceed ${jc}, but a value of ${l} was configured. Sentry will use ${jc} instead.`,
				),
			(l = jc)),
			typeof a == "string" && (a = [a]));
		try {
			let p = r.event,
				u = SM(p) ? p.target : p;
			((i = xe(u, { keyAttrs: a, maxStringLength: l, maskAttributeFn: o })), (s = Bt(u)));
		} catch {
			i = "<unknown>";
		}
		if (i.length === 0) return;
		let c = { category: `ui.${r.name}`, message: i };
		(s && (c.data = { "ui.component_name": s }),
			et(c, { event: r.event, name: r.name, global: r.global }));
	};
});
/** @line 56 */
(function _innerDomBreadcrumb(handlerData) {
	if (getClient() !== client) return;
	let target;
	let componentName;
	let keyAttrs = typeof dom === "object" ? dom.serializeAttribute : void 0;
	const maskAttributeFn = typeof dom === "object" ? dom.maskAttribute : void 0;
	let maxStringLength =
		typeof dom === "object" && typeof dom.maxStringLength === "number"
			? dom.maxStringLength
			: void 0;
	if (maxStringLength && maxStringLength > MAX_ALLOWED_STRING_LENGTH) {
		DEBUG_BUILD5 &&
			debug.warn(
				`\`dom.maxStringLength\` cannot exceed ${MAX_ALLOWED_STRING_LENGTH}, but a value of ${maxStringLength} was configured. Sentry will use ${MAX_ALLOWED_STRING_LENGTH} instead.`,
			);
		maxStringLength = MAX_ALLOWED_STRING_LENGTH;
	}
	if (typeof keyAttrs === "string") keyAttrs = [keyAttrs];
	try {
		const event = handlerData.event;
		const element = _isEvent(event) ? event.target : event;
		target = htmlTreeAsString(element, {
			keyAttrs,
			maxStringLength,
			maskAttributeFn,
		});
		componentName = getComponentName(element);
	} catch {
		target = "<unknown>";
	}
	if (target.length === 0) return;
	const breadcrumb = {
		category: `ui.${handlerData.name}`,
		message: target,
	};
	if (componentName) breadcrumb.data = { "ui.component_name": componentName };
	addBreadcrumb(breadcrumb, {
		event: handlerData.event,
		name: handlerData.name,
		global: handlerData.global,
	});
});
/** @line 56 */
(function (r) {
	if (v() !== e) return;
	let i,
		s,
		a = typeof t == "object" ? t.serializeAttribute : void 0,
		o = typeof t == "object" ? t.maskAttribute : void 0,
		l = typeof t == "object" && typeof t.maxStringLength == "number" ? t.maxStringLength : void 0;
	(l &&
		l > jc &&
		(O &&
			f.warn(
				`\`dom.maxStringLength\` cannot exceed ${jc}, but a value of ${l} was configured. Sentry will use ${jc} instead.`,
			),
		(l = jc)),
		typeof a == "string" && (a = [a]));
	try {
		let p = r.event,
			u = SM(p) ? p.target : p;
		((i = xe(u, { keyAttrs: a, maxStringLength: l, maskAttributeFn: o })), (s = Bt(u)));
	} catch {
		i = "<unknown>";
	}
	if (i.length === 0) return;
	let c = { category: `ui.${r.name}`, message: i };
	(s && (c.data = { "ui.component_name": s }),
		et(c, { event: r.event, name: r.name, global: r.global }));
});
/** @line 56 */
(function (e) {
	let t, i;
	if (rI() !== r) return;
	let a = "object" == typeof n ? n.serializeAttribute : void 0,
		o = "object" == typeof n ? n.maskAttribute : void 0,
		s = "object" == typeof n && "number" == typeof n.maxStringLength ? n.maxStringLength : void 0;
	(s &&
		s > 1024 &&
		(m6 &&
			tn.warn(
				`\`dom.maxStringLength\` cannot exceed 1024, but a value of ${s} was configured. Sentry will use 1024 instead.`,
			),
		(s = 1024)),
		"string" == typeof a && (a = [a]));
	try {
		var l;
		let r = e.event,
			n = (l = r) && l.target ? r.target : r;
		((t = uL(n, { keyAttrs: a, maxStringLength: s, maskAttributeFn: o })), (i = u0(n)));
	} catch {
		t = "<unknown>";
	}
	if (0 === t.length) return;
	let u = { category: `ui.${e.name}`, message: t };
	(i && (u.data = { "ui.component_name": i }),
		oM(u, { event: e.event, name: e.name, global: e.global }));
});
/** @line 96 */
(function _getXhrBreadcrumbHandler(client) {
	return function _xhrBreadcrumb(handlerData) {
		if (getClient() !== client) return;
		const { startTimestamp, endTimestamp } = handlerData;
		const sentryXhrData = handlerData.xhr[SENTRY_XHR_DATA_KEY];
		if (!startTimestamp || !endTimestamp || !sentryXhrData) return;
		const { method, url, status_code, body } = sentryXhrData;
		const data = {
			method,
			url: getBreadcrumbUrl(url, client),
			status_code,
		};
		const hint = {
			xhr: handlerData.xhr,
			input: body,
			startTimestamp,
			endTimestamp,
		};
		const breadcrumb = {
			category: "xhr",
			data,
			type: "http",
			level: getBreadcrumbLogLevelFromHttpStatusCode(status_code),
		};
		client.emit("beforeOutgoingRequestBreadcrumb", breadcrumb, hint);
		addBreadcrumb(breadcrumb, hint);
	};
});
/** @line 96 */
(function bM(e) {
	return function (n) {
		if (v() !== e) return;
		let { startTimestamp: r, endTimestamp: i } = n,
			s = n.xhr[nt];
		if (!r || !i || !s) return;
		let { method: a, url: o, status_code: l, body: c } = s,
			p = { method: a, url: cg(o, e), status_code: l },
			u = { xhr: n.xhr, input: c, startTimestamp: r, endTimestamp: i },
			d = { category: "xhr", data: p, type: "http", level: hl(l) };
		(e.emit("beforeOutgoingRequestBreadcrumb", d, u), et(d, u));
	};
});
/** @line 97 */
(function _xhrBreadcrumb(handlerData) {
	if (getClient() !== client) return;
	const { startTimestamp, endTimestamp } = handlerData;
	const sentryXhrData = handlerData.xhr[SENTRY_XHR_DATA_KEY];
	if (!startTimestamp || !endTimestamp || !sentryXhrData) return;
	const { method, url, status_code, body } = sentryXhrData;
	const data = {
		method,
		url: getBreadcrumbUrl(url, client),
		status_code,
	};
	const hint = {
		xhr: handlerData.xhr,
		input: body,
		startTimestamp,
		endTimestamp,
	};
	const breadcrumb = {
		category: "xhr",
		data,
		type: "http",
		level: getBreadcrumbLogLevelFromHttpStatusCode(status_code),
	};
	client.emit("beforeOutgoingRequestBreadcrumb", breadcrumb, hint);
	addBreadcrumb(breadcrumb, hint);
});
/** @line 97 */
(function (n) {
	if (v() !== e) return;
	let { startTimestamp: r, endTimestamp: i } = n,
		s = n.xhr[nt];
	if (!r || !i || !s) return;
	let { method: a, url: o, status_code: l, body: c } = s,
		p = { method: a, url: cg(o, e), status_code: l },
		u = { xhr: n.xhr, input: c, startTimestamp: r, endTimestamp: i },
		d = { category: "xhr", data: p, type: "http", level: hl(l) };
	(e.emit("beforeOutgoingRequestBreadcrumb", d, u), et(d, u));
});
/** @line 127 */
(function _getFetchBreadcrumbHandler(client) {
	return function _fetchBreadcrumb(handlerData) {
		if (getClient() !== client) return;
		const { startTimestamp, endTimestamp } = handlerData;
		if (!endTimestamp) return;
		if (handlerData.fetchData.url.match(/sentry_key/) && handlerData.fetchData.method === "POST")
			return;
		if (handlerData.error) {
			const hint = {
				data: handlerData.error,
				input: handlerData.args,
				startTimestamp,
				endTimestamp,
			};
			const breadcrumb = {
				category: "fetch",
				data: {
					...handlerData.fetchData,
					url: getBreadcrumbUrl(handlerData.fetchData.url, client),
				},
				level: "error",
				type: "http",
			};
			client.emit("beforeOutgoingRequestBreadcrumb", breadcrumb, hint);
			addBreadcrumb(breadcrumb, hint);
		} else {
			const response = handlerData.response;
			const data = {
				...handlerData.fetchData,
				url: getBreadcrumbUrl(handlerData.fetchData.url, client),
				status_code: response?.status,
			};
			const hint = {
				input: handlerData.args,
				response,
				startTimestamp,
				endTimestamp,
			};
			const breadcrumb = {
				category: "fetch",
				data,
				type: "http",
				level: getBreadcrumbLogLevelFromHttpStatusCode(data.status_code),
			};
			client.emit("beforeOutgoingRequestBreadcrumb", breadcrumb, hint);
			addBreadcrumb(breadcrumb, hint);
		}
	};
});
/** @line 127 */
(function yM(e) {
	return function (n) {
		if (v() !== e) return;
		let { startTimestamp: r, endTimestamp: i } = n;
		if (i && !(n.fetchData.url.match(/sentry_key/) && n.fetchData.method === "POST"))
			if (n.error) {
				let s = { data: n.error, input: n.args, startTimestamp: r, endTimestamp: i },
					a = {
						category: "fetch",
						data: { ...n.fetchData, url: cg(n.fetchData.url, e) },
						level: "error",
						type: "http",
					};
				(e.emit("beforeOutgoingRequestBreadcrumb", a, s), et(a, s));
			} else {
				let s = n.response,
					a = { ...n.fetchData, url: cg(n.fetchData.url, e), status_code: s?.status },
					o = { input: n.args, response: s, startTimestamp: r, endTimestamp: i },
					l = { category: "fetch", data: a, type: "http", level: hl(a.status_code) };
				(e.emit("beforeOutgoingRequestBreadcrumb", l, o), et(l, o));
			}
	};
});
/** @line 128 */
(function _fetchBreadcrumb(handlerData) {
	if (getClient() !== client) return;
	const { startTimestamp, endTimestamp } = handlerData;
	if (!endTimestamp) return;
	if (handlerData.fetchData.url.match(/sentry_key/) && handlerData.fetchData.method === "POST")
		return;
	if (handlerData.error) {
		const hint = {
			data: handlerData.error,
			input: handlerData.args,
			startTimestamp,
			endTimestamp,
		};
		const breadcrumb = {
			category: "fetch",
			data: {
				...handlerData.fetchData,
				url: getBreadcrumbUrl(handlerData.fetchData.url, client),
			},
			level: "error",
			type: "http",
		};
		client.emit("beforeOutgoingRequestBreadcrumb", breadcrumb, hint);
		addBreadcrumb(breadcrumb, hint);
	} else {
		const response = handlerData.response;
		const data = {
			...handlerData.fetchData,
			url: getBreadcrumbUrl(handlerData.fetchData.url, client),
			status_code: response?.status,
		};
		const hint = {
			input: handlerData.args,
			response,
			startTimestamp,
			endTimestamp,
		};
		const breadcrumb = {
			category: "fetch",
			data,
			type: "http",
			level: getBreadcrumbLogLevelFromHttpStatusCode(data.status_code),
		};
		client.emit("beforeOutgoingRequestBreadcrumb", breadcrumb, hint);
		addBreadcrumb(breadcrumb, hint);
	}
});
/** @line 128 */
(function (n) {
	if (v() !== e) return;
	let { startTimestamp: r, endTimestamp: i } = n;
	if (i && !(n.fetchData.url.match(/sentry_key/) && n.fetchData.method === "POST"))
		if (n.error) {
			let s = { data: n.error, input: n.args, startTimestamp: r, endTimestamp: i },
				a = {
					category: "fetch",
					data: { ...n.fetchData, url: cg(n.fetchData.url, e) },
					level: "error",
					type: "http",
				};
			(e.emit("beforeOutgoingRequestBreadcrumb", a, s), et(a, s));
		} else {
			let s = n.response,
				a = { ...n.fetchData, url: cg(n.fetchData.url, e), status_code: s?.status },
				o = { input: n.args, response: s, startTimestamp: r, endTimestamp: i },
				l = { category: "fetch", data: a, type: "http", level: hl(a.status_code) };
			(e.emit("beforeOutgoingRequestBreadcrumb", l, o), et(l, o));
		}
});
/** @line 128 */
(function (e) {
	if (rI() !== a) return;
	let { startTimestamp: t, endTimestamp: r } = e;
	if (r && (!e.fetchData.url.match(/sentry_key/) || "POST" !== e.fetchData.method))
		if (e.error) {
			let n = { data: e.error, input: e.args, startTimestamp: t, endTimestamp: r },
				i = {
					category: "fetch",
					data: { ...e.fetchData, url: gk(e.fetchData.url, a) },
					level: "error",
					type: "http",
				};
			(a.emit("beforeOutgoingRequestBreadcrumb", i, n), oM(i, n));
		} else {
			let n = e.response,
				i = { ...e.fetchData, url: gk(e.fetchData.url, a), status_code: n?.status },
				o = { input: e.args, response: n, startTimestamp: t, endTimestamp: r },
				s = { category: "fetch", data: i, type: "http", level: oq(i.status_code) };
			(a.emit("beforeOutgoingRequestBreadcrumb", s, o), oM(s, o));
		}
});
/** @line 175 */
(function _getPathIfSameOrigin(url, location) {
	if (
		url &&
		location &&
		!isURLObjectRelative(url) &&
		!isURLObjectRelative(location) &&
		url.origin === location.origin
	)
		return `${url.pathname}${url.search}${url.hash}`;
});
/** @line 181 */
(function _getHistoryBreadcrumbHandler(client) {
	return function _historyBreadcrumb(handlerData) {
		if (getClient() !== client) return;
		const parsedTo = parseStringToURLObject(WINDOW3.location.href);
		const parsedFrom = (handlerData.from && parseStringToURLObject(handlerData.from)) || parsedTo;
		const to =
			_getPathIfSameOrigin(parseStringToURLObject(handlerData.to), parsedTo) ?? handlerData.to;
		const from = _getPathIfSameOrigin(parsedFrom, parsedTo) ?? handlerData.from;
		addBreadcrumb({
			category: "navigation",
			data: {
				from: filterCollectedUrl(from),
				to: filterCollectedUrl(to),
			},
		});
	};
});
/** @line 181 */
(function vM(e) {
	return function (n) {
		if (v() !== e) return;
		let r = Le(T.location.href),
			i = (n.from && Le(n.from)) || r,
			s = F0(Le(n.to), r) ?? n.to,
			a = F0(i, r) ?? n.from;
		et({ category: "navigation", data: { from: oe(a), to: oe(s) } });
	};
});
/** @line 182 */
(function _historyBreadcrumb(handlerData) {
	if (getClient() !== client) return;
	const parsedTo = parseStringToURLObject(WINDOW3.location.href);
	const parsedFrom = (handlerData.from && parseStringToURLObject(handlerData.from)) || parsedTo;
	const to =
		_getPathIfSameOrigin(parseStringToURLObject(handlerData.to), parsedTo) ?? handlerData.to;
	const from = _getPathIfSameOrigin(parsedFrom, parsedTo) ?? handlerData.from;
	addBreadcrumb({
		category: "navigation",
		data: {
			from: filterCollectedUrl(from),
			to: filterCollectedUrl(to),
		},
	});
});
/** @line 182 */
(function (n) {
	if (v() !== e) return;
	let r = Le(T.location.href),
		i = (n.from && Le(n.from)) || r,
		s = F0(Le(n.to), r) ?? n.to,
		a = F0(i, r) ?? n.from;
	et({ category: "navigation", data: { from: oe(a), to: oe(s) } });
});
/** @line 182 */
(function (e) {
	if (rI() !== o) return;
	let t = oy(c$.location.href),
		r = (e.from && oy(e.from)) || t,
		n = gw(oy(e.to), t) ?? e.to;
	oM({ category: "navigation", data: { from: of(gw(r, t) ?? e.from), to: of(n) } });
});
/** @line 197 */
(function getBreadcrumbUrl(url, client) {
	const pageUrl = url === "" ? WINDOW3.location?.href : void 0;
	return filterCollectedUrl(pageUrl ? (pageUrl.split("#")[0] ?? "") : url, client);
});
/** @line 197 */
(function gk(e, t) {
	let r = "" === e ? c$.location?.href : void 0;
	return of(r ? (r.split("#")[0] ?? "") : e, t);
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/browserapierrors.js
 * @license MIT
 */
/** @line 6 */
(options = {}) => {
	const _options = {
		XMLHttpRequest: true,
		eventTarget: true,
		requestAnimationFrame: true,
		setInterval: true,
		setTimeout: true,
		unregisterOriginalCallbacks: false,
		...options,
	};
	return {
		name: INTEGRATION_NAME10,
		setupOnce() {
			if (_options.setTimeout) fill(WINDOW3, "setTimeout", _wrapTimeFunction);
			if (_options.setInterval) fill(WINDOW3, "setInterval", _wrapTimeFunction);
			if (_options.requestAnimationFrame) fill(WINDOW3, "requestAnimationFrame", _wrapRAF);
			if (_options.XMLHttpRequest && "XMLHttpRequest" in WINDOW3)
				fill(XMLHttpRequest.prototype, "send", _wrapXHR);
			const eventTargetOption = _options.eventTarget;
			if (eventTargetOption)
				(Array.isArray(eventTargetOption) ? eventTargetOption : DEFAULT_EVENT_TARGET).forEach(
					(target) => _wrapEventTarget(target, _options),
				);
		},
	};
};
/** @line 6 */
(e = {}) => {
	let t = {
		XMLHttpRequest: !0,
		eventTarget: !0,
		requestAnimationFrame: !0,
		setInterval: !0,
		setTimeout: !0,
		unregisterOriginalCallbacks: !1,
		...e,
	};
	return {
		name: TM,
		setupOnce() {
			(t.setTimeout && Ae(T, "setTimeout", q0),
				t.setInterval && Ae(T, "setInterval", q0),
				t.requestAnimationFrame && Ae(T, "requestAnimationFrame", IM),
				t.XMLHttpRequest && "XMLHttpRequest" in T && Ae(XMLHttpRequest.prototype, "send", AM));
			let n = t.eventTarget;
			n && (Array.isArray(n) ? n : EM).forEach((r) => RM(r, t));
		},
	};
};
/** @line 6 */
(e = {}) => {
	let t = {
		XMLHttpRequest: !0,
		eventTarget: !0,
		requestAnimationFrame: !0,
		setInterval: !0,
		setTimeout: !0,
		unregisterOriginalCallbacks: !1,
		...e,
	};
	return {
		name: "BrowserApiErrors",
		setupOnce() {
			(t.setTimeout && tO(c$, "setTimeout", gT),
				t.setInterval && tO(c$, "setInterval", gT),
				t.requestAnimationFrame && tO(c$, "requestAnimationFrame", gI),
				t.XMLHttpRequest && "XMLHttpRequest" in c$ && tO(XMLHttpRequest.prototype, "send", gC));
			let e = t.eventTarget;
			e &&
				(Array.isArray(e) ? e : gE).forEach((e) => {
					var r, n;
					let i;
					((r = e),
						(n = t),
						(i = c$[r]?.prototype),
						void (
							i?.hasOwnProperty?.("addEventListener") &&
							(tO(i, "addEventListener", function (e) {
								return function (t, i, a) {
									var o, s, l, u;
									try {
										((o = i),
											"function" == typeof o.handleEvent &&
												(i.handleEvent = cB(i.handleEvent, {
													mechanism: {
														data: { handler: tu(i), target: r },
														handled: !1,
														type: "auto.browser.browserapierrors.handleEvent",
													},
												})));
									} catch {}
									return (
										n.unregisterOriginalCallbacks &&
											((s = this),
											(l = t),
											(u = i),
											s &&
												"object" == typeof s &&
												"removeEventListener" in s &&
												"function" == typeof s.removeEventListener &&
												s.removeEventListener(l, u)),
										e.apply(this, [
											t,
											cB(i, {
												mechanism: {
													data: { handler: tu(i), target: r },
													handled: !1,
													type: "auto.browser.browserapierrors.addEventListener",
												},
											}),
											a,
										])
									);
								};
							}),
							tO(i, "removeEventListener", function (e) {
								return function (t, r, n) {
									try {
										if (Object.prototype.hasOwnProperty.call(r, "__sentry_wrapped__")) {
											let i = r.__sentry_wrapped__;
											i && e.call(this, t, i, n);
										}
									} catch {}
									return e.call(this, t, r, n);
								};
							}))
						));
				});
		},
	};
};
/** @line 18 */
({
	method() {
		if (_options.setTimeout) fill(WINDOW3, "setTimeout", _wrapTimeFunction);
		if (_options.setInterval) fill(WINDOW3, "setInterval", _wrapTimeFunction);
		if (_options.requestAnimationFrame) fill(WINDOW3, "requestAnimationFrame", _wrapRAF);
		if (_options.XMLHttpRequest && "XMLHttpRequest" in WINDOW3)
			fill(XMLHttpRequest.prototype, "send", _wrapXHR);
		const eventTargetOption = _options.eventTarget;
		if (eventTargetOption)
			(Array.isArray(eventTargetOption) ? eventTargetOption : DEFAULT_EVENT_TARGET).forEach(
				(target) => _wrapEventTarget(target, _options),
			);
	},
});
/** @line 18 */
({
	method() {
		(t.setTimeout && Ae(T, "setTimeout", q0),
			t.setInterval && Ae(T, "setInterval", q0),
			t.requestAnimationFrame && Ae(T, "requestAnimationFrame", IM),
			t.XMLHttpRequest && "XMLHttpRequest" in T && Ae(XMLHttpRequest.prototype, "send", AM));
		let n = t.eventTarget;
		n && (Array.isArray(n) ? n : EM).forEach((r) => RM(r, t));
	},
});
/** @line 36 */
(function _wrapTimeFunction(original) {
	return function (...args) {
		const originalCallback = args[0];
		args[0] = wrap(originalCallback, {
			mechanism: {
				handled: false,
				type: `auto.browser.browserapierrors.${getFunctionName(original)}`,
			},
		});
		return original.apply(this, args);
	};
});
/** @line 36 */
(function q0(e) {
	return function (...t) {
		let n = t[0];
		return (
			(t[0] = Ir(n, {
				mechanism: { handled: !1, type: `auto.browser.browserapierrors.${It(e)}` },
			})),
			e.apply(this, t)
		);
	};
});
/** @line 37 */
(function (...args) {
	const originalCallback = args[0];
	args[0] = wrap(originalCallback, {
		mechanism: {
			handled: false,
			type: `auto.browser.browserapierrors.${getFunctionName(original)}`,
		},
	});
	return original.apply(this, args);
});
/** @line 37 */
(function (...t) {
	let n = t[0];
	return (
		(t[0] = Ir(n, { mechanism: { handled: !1, type: `auto.browser.browserapierrors.${It(e)}` } })),
		e.apply(this, t)
	);
});
/** @line 46 */
(function _wrapRAF(original) {
	return function (callback) {
		return original.apply(this, [
			wrap(callback, {
				mechanism: {
					data: { handler: getFunctionName(original) },
					handled: false,
					type: "auto.browser.browserapierrors.requestAnimationFrame",
				},
			}),
		]);
	};
});
/** @line 46 */
(function IM(e) {
	return function (t) {
		return e.apply(this, [
			Ir(t, {
				mechanism: {
					data: { handler: It(e) },
					handled: !1,
					type: "auto.browser.browserapierrors.requestAnimationFrame",
				},
			}),
		]);
	};
});
/** @line 47 */
(function (t) {
	return e.apply(this, [
		Ir(t, {
			mechanism: {
				data: { handler: It(e) },
				handled: !1,
				type: "auto.browser.browserapierrors.requestAnimationFrame",
			},
		}),
	]);
});
/** @line 55 */
(function _wrapXHR(originalSend) {
	return function (...args) {
		const xhr = this;
		["onload", "onerror", "onprogress", "onreadystatechange"].forEach((prop) => {
			if (prop in xhr && typeof xhr[prop] === "function")
				fill(xhr, prop, function (original) {
					const wrapOptions = {
						mechanism: {
							data: { handler: getFunctionName(original) },
							handled: false,
							type: `auto.browser.browserapierrors.xhr.${prop}`,
						},
					};
					const originalFunction = getOriginalFunction(original);
					if (originalFunction)
						wrapOptions.mechanism.data.handler = getFunctionName(originalFunction);
					return wrap(original, wrapOptions);
				});
		});
		return originalSend.apply(this, args);
	};
});
/** @line 55 */
(function AM(e) {
	return function (...t) {
		let n = this;
		return (
			["onload", "onerror", "onprogress", "onreadystatechange"].forEach((r) => {
				r in n &&
					typeof n[r] == "function" &&
					Ae(n, r, function (i) {
						let s = {
								mechanism: {
									data: { handler: It(i) },
									handled: !1,
									type: `auto.browser.browserapierrors.xhr.${r}`,
								},
							},
							a = $r(i);
						return (a && (s.mechanism.data.handler = It(a)), Ir(i, s));
					});
			}),
			e.apply(this, t)
		);
	};
});
/** @line 55 */
(function gC(e) {
	return function (...t) {
		let r = this;
		return (
			["onload", "onerror", "onprogress", "onreadystatechange"].forEach((e) => {
				e in r &&
					"function" == typeof r[e] &&
					tO(r, e, function (t) {
						let r = {
								mechanism: {
									data: { handler: tu(t) },
									handled: !1,
									type: `auto.browser.browserapierrors.xhr.${e}`,
								},
							},
							n = tD(t);
						return (n && (r.mechanism.data.handler = tu(n)), cB(t, r));
					});
			}),
			e.apply(this, t)
		);
	};
});
/** @line 56 */
(function (...args) {
	const xhr = this;
	["onload", "onerror", "onprogress", "onreadystatechange"].forEach((prop) => {
		if (prop in xhr && typeof xhr[prop] === "function")
			fill(xhr, prop, function (original) {
				const wrapOptions = {
					mechanism: {
						data: { handler: getFunctionName(original) },
						handled: false,
						type: `auto.browser.browserapierrors.xhr.${prop}`,
					},
				};
				const originalFunction = getOriginalFunction(original);
				if (originalFunction)
					wrapOptions.mechanism.data.handler = getFunctionName(originalFunction);
				return wrap(original, wrapOptions);
			});
	});
	return originalSend.apply(this, args);
});
/** @line 56 */
(function (...t) {
	let n = this;
	return (
		["onload", "onerror", "onprogress", "onreadystatechange"].forEach((r) => {
			r in n &&
				typeof n[r] == "function" &&
				Ae(n, r, function (i) {
					let s = {
							mechanism: {
								data: { handler: It(i) },
								handled: !1,
								type: `auto.browser.browserapierrors.xhr.${r}`,
							},
						},
						a = $r(i);
					return (a && (s.mechanism.data.handler = It(a)), Ir(i, s));
				});
		}),
		e.apply(this, t)
	);
});
/** @line 56 */
(function (...t) {
	let r = this;
	return (
		["onload", "onerror", "onprogress", "onreadystatechange"].forEach((e) => {
			e in r &&
				"function" == typeof r[e] &&
				tO(r, e, function (t) {
					let r = {
							mechanism: {
								data: { handler: tu(t) },
								handled: !1,
								type: `auto.browser.browserapierrors.xhr.${e}`,
							},
						},
						n = tD(t);
					return (n && (r.mechanism.data.handler = tu(n)), cB(t, r));
				});
		}),
		e.apply(this, t)
	);
});
/** @line 63 */
(prop) => {
	if (prop in xhr && typeof xhr[prop] === "function")
		fill(xhr, prop, function (original) {
			const wrapOptions = {
				mechanism: {
					data: { handler: getFunctionName(original) },
					handled: false,
					type: `auto.browser.browserapierrors.xhr.${prop}`,
				},
			};
			const originalFunction = getOriginalFunction(original);
			if (originalFunction) wrapOptions.mechanism.data.handler = getFunctionName(originalFunction);
			return wrap(original, wrapOptions);
		});
};
/** @line 63 */
(r) => {
	r in n &&
		typeof n[r] == "function" &&
		Ae(n, r, function (i) {
			let s = {
					mechanism: {
						data: { handler: It(i) },
						handled: !1,
						type: `auto.browser.browserapierrors.xhr.${r}`,
					},
				},
				a = $r(i);
			return (a && (s.mechanism.data.handler = It(a)), Ir(i, s));
		});
};
/** @line 63 */
(e) => {
	e in r &&
		"function" == typeof r[e] &&
		tO(r, e, function (t) {
			let r = {
					mechanism: {
						data: { handler: tu(t) },
						handled: !1,
						type: `auto.browser.browserapierrors.xhr.${e}`,
					},
				},
				n = tD(t);
			return (n && (r.mechanism.data.handler = tu(n)), cB(t, r));
		});
};
/** @line 64 */
(function (original) {
	const wrapOptions = {
		mechanism: {
			data: { handler: getFunctionName(original) },
			handled: false,
			type: `auto.browser.browserapierrors.xhr.${prop}`,
		},
	};
	const originalFunction = getOriginalFunction(original);
	if (originalFunction) wrapOptions.mechanism.data.handler = getFunctionName(originalFunction);
	return wrap(original, wrapOptions);
});
/** @line 64 */
(function (i) {
	let s = {
			mechanism: {
				data: { handler: It(i) },
				handled: !1,
				type: `auto.browser.browserapierrors.xhr.${r}`,
			},
		},
		a = $r(i);
	return (a && (s.mechanism.data.handler = It(a)), Ir(i, s));
});
/** @line 78 */
(function _wrapEventTarget(target, integrationOptions) {
	const proto = WINDOW3[target]?.prototype;
	if (!proto?.hasOwnProperty?.("addEventListener")) return;
	fill(proto, "addEventListener", function (original) {
		return function (eventName, fn, options) {
			try {
				if (isEventListenerObject(fn))
					fn.handleEvent = wrap(fn.handleEvent, {
						mechanism: {
							data: {
								handler: getFunctionName(fn),
								target,
							},
							handled: false,
							type: "auto.browser.browserapierrors.handleEvent",
						},
					});
			} catch {}
			if (integrationOptions.unregisterOriginalCallbacks)
				unregisterOriginalCallback(this, eventName, fn);
			return original.apply(this, [
				eventName,
				wrap(fn, {
					mechanism: {
						data: {
							handler: getFunctionName(fn),
							target,
						},
						handled: false,
						type: "auto.browser.browserapierrors.addEventListener",
					},
				}),
				options,
			]);
		};
	});
	fill(proto, "removeEventListener", function (originalRemoveEventListener) {
		return function (eventName, fn, options) {
			try {
				if (Object.prototype.hasOwnProperty.call(fn, "__sentry_wrapped__")) {
					const originalEventHandler = fn.__sentry_wrapped__;
					if (originalEventHandler)
						originalRemoveEventListener.call(this, eventName, originalEventHandler, options);
				}
			} catch {}
			return originalRemoveEventListener.call(this, eventName, fn, options);
		};
	});
});
/** @line 78 */
(function RM(e, t) {
	let n = T[e]?.prototype;
	n?.hasOwnProperty?.("addEventListener") &&
		(Ae(n, "addEventListener", function (r) {
			return function (i, s, a) {
				try {
					wM(s) &&
						(s.handleEvent = Ir(s.handleEvent, {
							mechanism: {
								data: { handler: It(s), target: e },
								handled: !1,
								type: "auto.browser.browserapierrors.handleEvent",
							},
						}));
				} catch {}
				return (
					t.unregisterOriginalCallbacks && OM(this, i, s),
					r.apply(this, [
						i,
						Ir(s, {
							mechanism: {
								data: { handler: It(s), target: e },
								handled: !1,
								type: "auto.browser.browserapierrors.addEventListener",
							},
						}),
						a,
					])
				);
			};
		}),
		Ae(n, "removeEventListener", function (r) {
			return function (i, s, a) {
				try {
					if (Object.prototype.hasOwnProperty.call(s, "__sentry_wrapped__")) {
						let o = s.__sentry_wrapped__;
						o && r.call(this, i, o, a);
					}
				} catch {}
				return r.call(this, i, s, a);
			};
		}));
});
/** @line 81 */
(function (original) {
	return function (eventName, fn, options) {
		try {
			if (isEventListenerObject(fn))
				fn.handleEvent = wrap(fn.handleEvent, {
					mechanism: {
						data: {
							handler: getFunctionName(fn),
							target,
						},
						handled: false,
						type: "auto.browser.browserapierrors.handleEvent",
					},
				});
		} catch {}
		if (integrationOptions.unregisterOriginalCallbacks)
			unregisterOriginalCallback(this, eventName, fn);
		return original.apply(this, [
			eventName,
			wrap(fn, {
				mechanism: {
					data: {
						handler: getFunctionName(fn),
						target,
					},
					handled: false,
					type: "auto.browser.browserapierrors.addEventListener",
				},
			}),
			options,
		]);
	};
});
/** @line 81 */
(function (r) {
	return function (i, s, a) {
		try {
			wM(s) &&
				(s.handleEvent = Ir(s.handleEvent, {
					mechanism: {
						data: { handler: It(s), target: e },
						handled: !1,
						type: "auto.browser.browserapierrors.handleEvent",
					},
				}));
		} catch {}
		return (
			t.unregisterOriginalCallbacks && OM(this, i, s),
			r.apply(this, [
				i,
				Ir(s, {
					mechanism: {
						data: { handler: It(s), target: e },
						handled: !1,
						type: "auto.browser.browserapierrors.addEventListener",
					},
				}),
				a,
			])
		);
	};
});
/** @line 81 */
(function (e) {
	return function (t, i, a) {
		var o, s, l, u;
		try {
			((o = i),
				"function" == typeof o.handleEvent &&
					(i.handleEvent = cB(i.handleEvent, {
						mechanism: {
							data: { handler: tu(i), target: r },
							handled: !1,
							type: "auto.browser.browserapierrors.handleEvent",
						},
					})));
		} catch {}
		return (
			n.unregisterOriginalCallbacks &&
				((s = this),
				(l = t),
				(u = i),
				s &&
					"object" == typeof s &&
					"removeEventListener" in s &&
					"function" == typeof s.removeEventListener &&
					s.removeEventListener(l, u)),
			e.apply(this, [
				t,
				cB(i, {
					mechanism: {
						data: { handler: tu(i), target: r },
						handled: !1,
						type: "auto.browser.browserapierrors.addEventListener",
					},
				}),
				a,
			])
		);
	};
});
/** @line 82 */
(function (eventName, fn, options) {
	try {
		if (isEventListenerObject(fn))
			fn.handleEvent = wrap(fn.handleEvent, {
				mechanism: {
					data: {
						handler: getFunctionName(fn),
						target,
					},
					handled: false,
					type: "auto.browser.browserapierrors.handleEvent",
				},
			});
	} catch {}
	if (integrationOptions.unregisterOriginalCallbacks)
		unregisterOriginalCallback(this, eventName, fn);
	return original.apply(this, [
		eventName,
		wrap(fn, {
			mechanism: {
				data: {
					handler: getFunctionName(fn),
					target,
				},
				handled: false,
				type: "auto.browser.browserapierrors.addEventListener",
			},
		}),
		options,
	]);
});
/** @line 82 */
(function (i, s, a) {
	try {
		wM(s) &&
			(s.handleEvent = Ir(s.handleEvent, {
				mechanism: {
					data: { handler: It(s), target: e },
					handled: !1,
					type: "auto.browser.browserapierrors.handleEvent",
				},
			}));
	} catch {}
	return (
		t.unregisterOriginalCallbacks && OM(this, i, s),
		r.apply(this, [
			i,
			Ir(s, {
				mechanism: {
					data: { handler: It(s), target: e },
					handled: !1,
					type: "auto.browser.browserapierrors.addEventListener",
				},
			}),
			a,
		])
	);
});
/** @line 82 */
(function (t, i, a) {
	var o, s, l, u;
	try {
		((o = i),
			"function" == typeof o.handleEvent &&
				(i.handleEvent = cB(i.handleEvent, {
					mechanism: {
						data: { handler: tu(i), target: r },
						handled: !1,
						type: "auto.browser.browserapierrors.handleEvent",
					},
				})));
	} catch {}
	return (
		n.unregisterOriginalCallbacks &&
			((s = this),
			(l = t),
			(u = i),
			s &&
				"object" == typeof s &&
				"removeEventListener" in s &&
				"function" == typeof s.removeEventListener &&
				s.removeEventListener(l, u)),
		e.apply(this, [
			t,
			cB(i, {
				mechanism: {
					data: { handler: tu(i), target: r },
					handled: !1,
					type: "auto.browser.browserapierrors.addEventListener",
				},
			}),
			a,
		])
	);
});
/** @line 108 */
(function (originalRemoveEventListener) {
	return function (eventName, fn, options) {
		try {
			if (Object.prototype.hasOwnProperty.call(fn, "__sentry_wrapped__")) {
				const originalEventHandler = fn.__sentry_wrapped__;
				if (originalEventHandler)
					originalRemoveEventListener.call(this, eventName, originalEventHandler, options);
			}
		} catch {}
		return originalRemoveEventListener.call(this, eventName, fn, options);
	};
});
/** @line 108 */
(function (r) {
	return function (i, s, a) {
		try {
			if (Object.prototype.hasOwnProperty.call(s, "__sentry_wrapped__")) {
				let o = s.__sentry_wrapped__;
				o && r.call(this, i, o, a);
			}
		} catch {}
		return r.call(this, i, s, a);
	};
});
/** @line 109 */
(function (eventName, fn, options) {
	try {
		if (Object.prototype.hasOwnProperty.call(fn, "__sentry_wrapped__")) {
			const originalEventHandler = fn.__sentry_wrapped__;
			if (originalEventHandler)
				originalRemoveEventListener.call(this, eventName, originalEventHandler, options);
		}
	} catch {}
	return originalRemoveEventListener.call(this, eventName, fn, options);
});
/** @line 109 */
(function (i, s, a) {
	try {
		if (Object.prototype.hasOwnProperty.call(s, "__sentry_wrapped__")) {
			let o = s.__sentry_wrapped__;
			o && r.call(this, i, o, a);
		}
	} catch {}
	return r.call(this, i, s, a);
});
/** @line 140 */
(function unregisterOriginalCallback(target, eventName, fn) {
	if (
		target &&
		typeof target === "object" &&
		"removeEventListener" in target &&
		typeof target.removeEventListener === "function"
	)
		target.removeEventListener(eventName, fn);
});
/** @line 140 */
(function OM(e, t, n) {
	e &&
		typeof e == "object" &&
		"removeEventListener" in e &&
		typeof e.removeEventListener == "function" &&
		e.removeEventListener(t, n);
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/browsersession.js
 * @license MIT
 */
/** @line 12 */
(options = {}) => {
	const lifecycle = options.lifecycle ?? "page";
	return {
		name: "BrowserSession",
		setupOnce() {
			if (typeof WINDOW3.document === "undefined") {
				DEBUG_BUILD5 &&
					debug.warn(
						"Using the `browserSessionIntegration` in non-browser environments is not supported.",
					);
				return;
			}
			startSession({ ignoreDuration: true });
			let initialSessionSent = false;
			whenIdleOrHidden(() => {
				if (!initialSessionSent) {
					captureSession();
					initialSessionSent = true;
				}
			});
			const isolationScope = getIsolationScope();
			let previousUser = isolationScope.getUser();
			isolationScope.addScopeListener((scope) => {
				const maybeNewUser = scope.getUser();
				if (
					previousUser?.id !== maybeNewUser?.id ||
					previousUser?.ip_address !== maybeNewUser?.ip_address
				) {
					previousUser = maybeNewUser;
					if (initialSessionSent) captureSession();
				}
			});
			if (lifecycle === "route")
				addHistoryInstrumentationHandler(({ from, to }) => {
					if (from !== to) {
						startSession({ ignoreDuration: true });
						captureSession();
						initialSessionSent = true;
					}
				});
		},
	};
};
/** @line 12 */
(e = {}) => {
	let t = e.lifecycle ?? "page";
	return {
		name: "BrowserSession",
		setupOnce() {
			if (typeof T.document > "u") {
				O &&
					f.warn(
						"Using the `browserSessionIntegration` in non-browser environments is not supported.",
					);
				return;
			}
			fr({ ignoreDuration: !0 });
			let n = !1;
			Dd(() => {
				n || (Dn(), (n = !0));
			});
			let r = ie(),
				i = r.getUser();
			(r.addScopeListener((s) => {
				let a = s.getUser();
				(i?.id !== a?.id || i?.ip_address !== a?.ip_address) && ((i = a), n && Dn());
			}),
				t === "route" &&
					yn(({ from: s, to: a }) => {
						s !== a && (fr({ ignoreDuration: !0 }), Dn(), (n = !0));
					}));
		},
	};
};
/** @line 16 */
({
	method() {
		if (typeof WINDOW3.document === "undefined") {
			DEBUG_BUILD5 &&
				debug.warn(
					"Using the `browserSessionIntegration` in non-browser environments is not supported.",
				);
			return;
		}
		startSession({ ignoreDuration: true });
		let initialSessionSent = false;
		whenIdleOrHidden(() => {
			if (!initialSessionSent) {
				captureSession();
				initialSessionSent = true;
			}
		});
		const isolationScope = getIsolationScope();
		let previousUser = isolationScope.getUser();
		isolationScope.addScopeListener((scope) => {
			const maybeNewUser = scope.getUser();
			if (
				previousUser?.id !== maybeNewUser?.id ||
				previousUser?.ip_address !== maybeNewUser?.ip_address
			) {
				previousUser = maybeNewUser;
				if (initialSessionSent) captureSession();
			}
		});
		if (lifecycle === "route")
			addHistoryInstrumentationHandler(({ from, to }) => {
				if (from !== to) {
					startSession({ ignoreDuration: true });
					captureSession();
					initialSessionSent = true;
				}
			});
	},
});
/** @line 16 */
({
	method() {
		if (typeof T.document > "u") {
			O &&
				f.warn(
					"Using the `browserSessionIntegration` in non-browser environments is not supported.",
				);
			return;
		}
		fr({ ignoreDuration: !0 });
		let n = !1;
		Dd(() => {
			n || (Dn(), (n = !0));
		});
		let r = ie(),
			i = r.getUser();
		(r.addScopeListener((s) => {
			let a = s.getUser();
			(i?.id !== a?.id || i?.ip_address !== a?.ip_address) && ((i = a), n && Dn());
		}),
			t === "route" &&
				yn(({ from: s, to: a }) => {
					s !== a && (fr({ ignoreDuration: !0 }), Dn(), (n = !0));
				}));
	},
});
/** @line 31 */
(scope) => {
	const maybeNewUser = scope.getUser();
	if (
		previousUser?.id !== maybeNewUser?.id ||
		previousUser?.ip_address !== maybeNewUser?.ip_address
	) {
		previousUser = maybeNewUser;
		if (initialSessionSent) captureSession();
	}
};
/** @line 31 */
(s) => {
	let a = s.getUser();
	(i?.id !== a?.id || i?.ip_address !== a?.ip_address) && ((i = a), n && Dn());
};
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/contextlines.js
 * @license MIT
 */
/** @line 6 */
(options = {}) => {
	return {
		name: INTEGRATION_NAME16,
		processEvent(event, _hint, client) {
			return addSourceContext(
				event,
				options.frameContextLines ??
					client?.getDataCollectionOptions().frameContextLines ??
					DEFAULT_LINES_OF_CONTEXT,
			);
		},
	};
};
/** @line 29 */
(function addSourceContext(event, contextLines) {
	const doc = WINDOW7.document;
	const htmlFilename = WINDOW7.location && stripUrlQueryAndFragment(WINDOW7.location.href);
	if (!doc || !htmlFilename) return event;
	const exceptions = event.exception?.values;
	if (!exceptions?.length) return event;
	const html = doc.documentElement.innerHTML;
	if (!html) return event;
	const htmlLines = ["<!DOCTYPE html>", "<html>", ...html.split("\n"), "</html>"];
	exceptions.forEach((exception) => {
		const stacktrace = exception.stacktrace;
		if (stacktrace?.frames)
			stacktrace.frames = stacktrace.frames.map((frame) =>
				applySourceContextToFrame(frame, htmlLines, htmlFilename, contextLines),
			);
	});
	return event;
});
/** @line 29 */
(function pP(e, t) {
	let n = gg.document,
		r = gg.location && Fs(gg.location.href);
	if (!n || !r) return e;
	let i = e.exception?.values;
	if (!i?.length) return e;
	let s = n.documentElement.innerHTML;
	if (!s) return e;
	let a = [
		"<!DOCTYPE html>",
		"<html>",
		...s.split(`
`),
		"</html>",
	];
	return (
		i.forEach((o) => {
			let l = o.stacktrace;
			l?.frames && (l.frames = l.frames.map((c) => uP(c, a, r, t)));
		}),
		e
	);
});
/** @line 43 */
(exception) => {
	const stacktrace = exception.stacktrace;
	if (stacktrace?.frames)
		stacktrace.frames = stacktrace.frames.map((frame) =>
			applySourceContextToFrame(frame, htmlLines, htmlFilename, contextLines),
		);
};
/** @line 43 */
(o) => {
	let l = o.stacktrace;
	l?.frames && (l.frames = l.frames.map((c) => uP(c, a, r, t)));
};
/** @line 52 */
(function applySourceContextToFrame(frame, htmlLines, htmlFilename, linesOfContext) {
	if (frame.filename !== htmlFilename || !frame.lineno || !htmlLines.length) return frame;
	addContextToFrame(htmlLines, frame, linesOfContext);
	return frame;
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/culturecontext.js
 * @license MIT
 */
/** @line 6 */
() => {
	return {
		name: INTEGRATION_NAME11,
		preprocessEvent(event) {
			const culture = getCultureContext();
			if (culture)
				event.contexts = {
					...event.contexts,
					culture: {
						...culture,
						...event.contexts?.culture,
					},
				};
		},
		processSegmentSpan(span) {
			const culture = getCultureContext();
			if (culture)
				safeSetSpanJSONAttributes(span, {
					[Ca]: culture.locale,
					[qa]: culture.timezone,
					[xa]: culture.calendar,
				});
		},
	};
};
/** @line 6 */
() => ({
	name: NM,
	preprocessEvent(e) {
		let t = B0();
		t && (e.contexts = { ...e.contexts, culture: { ...t, ...e.contexts?.culture } });
	},
	processSegmentSpan(e) {
		let t = B0();
		t && Pt(e, { [Pa]: t.locale, [Da]: t.timezone, [rf]: t.calendar });
	},
});
/** @line 9 */
({
	method(event) {
		const culture = getCultureContext();
		if (culture)
			event.contexts = {
				...event.contexts,
				culture: {
					...culture,
					...event.contexts?.culture,
				},
			};
	},
});
/** @line 9 */
({
	method(e) {
		let t = B0();
		t && (e.contexts = { ...e.contexts, culture: { ...t, ...e.contexts?.culture } });
	},
});
/** @line 19 */
({
	method(span) {
		const culture = getCultureContext();
		if (culture)
			safeSetSpanJSONAttributes(span, {
				[Ca]: culture.locale,
				[qa]: culture.timezone,
				[xa]: culture.calendar,
			});
	},
});
/** @line 19 */
({
	method(e) {
		let t = B0();
		t && Pt(e, { [Pa]: t.locale, [Da]: t.timezone, [rf]: t.calendar });
	},
});
/** @line 45 */
(function getCultureContext() {
	try {
		const intl = WINDOW3.Intl;
		if (!intl) return;
		const options = intl.DateTimeFormat().resolvedOptions();
		return {
			locale: options.locale,
			timezone: options.timeZone,
			calendar: options.calendar,
		};
	} catch {
		return;
	}
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/featureFlags/launchdarkly/integration.js
 * @license MIT
 */
/** @line 32 */
(function buildLaunchDarklyFlagUsedHandler() {
	return {
		name: "sentry-flag-auditor",
		type: "flag-used",
		synchronous: true,
		/**
		 * Handle a flag evaluation by storing its name and value on the current scope.
		 */
		method: (flagKey, flagDetail, _context) => {
			_INTERNAL_insertFlagToScope(flagKey, flagDetail.value);
			_INTERNAL_addFeatureFlagToActiveSpan(flagKey, flagDetail.value);
		},
	};
});
/** @line 32 */
(function YT() {
	return {
		name: "sentry-flag-auditor",
		type: "flag-used",
		synchronous: !0,
		method: (e, t, n) => {
			(Ut(e, t.value), Ft(e, t.value));
		},
	};
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/featureFlags/statsig/integration.js
 * @license MIT
 */
/** @line 26 */
({ featureFlagClient: statsigClient }) => {
	return {
		name: "Statsig",
		setup(_client) {
			statsigClient.on("gate_evaluation", (event) => {
				_INTERNAL_insertFlagToScope(event.gate.name, event.gate.value);
				_INTERNAL_addFeatureFlagToActiveSpan(event.gate.name, event.gate.value);
			});
		},
		processEvent(event, _hint, _client) {
			return _INTERNAL_copyFlagsFromScopeToEvent(event);
		},
	};
};
/** @line 26 */
({ featureFlagClient: e }) => ({
	name: "Statsig",
	setup(t) {
		e.on("gate_evaluation", (n) => {
			(Ut(n.gate.name, n.gate.value), Ft(n.gate.name, n.gate.value));
		});
	},
	processEvent(t, n, r) {
		return rn(t);
	},
});
/** @line 26 */
({ featureFlagClient: e }) => ({
	name: "Statsig",
	setup(t) {
		e.on("gate_evaluation", (e) => {
			(s7(e.gate.name, e.gate.value), s9(e.gate.name, e.gate.value));
		});
	},
	processEvent: (e, t, r) => s8(e),
});
/** @line 29 */
({
	method(_client) {
		statsigClient.on("gate_evaluation", (event) => {
			_INTERNAL_insertFlagToScope(event.gate.name, event.gate.value);
			_INTERNAL_addFeatureFlagToActiveSpan(event.gate.name, event.gate.value);
		});
	},
});
/** @line 29 */
({
	method(t) {
		e.on("gate_evaluation", (n) => {
			(Ut(n.gate.name, n.gate.value), Ft(n.gate.name, n.gate.value));
		});
	},
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/featureFlags/unleash/integration.js
 * @license MIT
 */
/** @line 26 */
({ featureFlagClientClass: unleashClientClass }) => {
	return {
		name: "Unleash",
		setupOnce() {
			const unleashClientPrototype = unleashClientClass.prototype;
			fill(unleashClientPrototype, "isEnabled", _wrappedIsEnabled);
		},
		processEvent(event, _hint, _client) {
			return _INTERNAL_copyFlagsFromScopeToEvent(event);
		},
	};
};
/** @line 26 */
({ featureFlagClientClass: e }) => ({
	name: "Unleash",
	setupOnce() {
		let t = e.prototype;
		Ae(t, "isEnabled", uD);
	},
	processEvent(t, n, r) {
		return rn(t);
	},
});
/** @line 47 */
(function _wrappedIsEnabled(original) {
	return function (...args) {
		const toggleName = args[0];
		const result = original.apply(this, args);
		if (typeof toggleName === "string" && typeof result === "boolean") {
			_INTERNAL_insertFlagToScope(toggleName, result);
			_INTERNAL_addFeatureFlagToActiveSpan(toggleName, result);
		} else if (DEBUG_BUILD5)
			debug.error(
				`[Feature Flags] UnleashClient.isEnabled does not match expected signature. arg0: ${toggleName} (${typeof toggleName}), result: ${result} (${typeof result})`,
			);
		return result;
	};
});
/** @line 47 */
(function uD(e) {
	return function (...t) {
		let n = t[0],
			r = e.apply(this, t);
		return (
			typeof n == "string" && typeof r == "boolean"
				? (Ut(n, r), Ft(n, r))
				: O &&
					f.error(
						`[Feature Flags] UnleashClient.isEnabled does not match expected signature. arg0: ${n} (${typeof n}), result: ${r} (${typeof r})`,
					),
			r
		);
	};
});
/** @line 47 */
(function y3(e) {
	return function (...t) {
		let r = t[0],
			n = e.apply(this, t);
		return (
			"string" == typeof r && "boolean" == typeof n
				? (s7(r, n), s9(r, n))
				: m6 &&
					tn.error(
						`[Feature Flags] UnleashClient.isEnabled does not match expected signature. arg0: ${r} (${typeof r}), result: ${n} (${typeof n})`,
					),
			n
		);
	};
});
/** @line 48 */
(function (...args) {
	const toggleName = args[0];
	const result = original.apply(this, args);
	if (typeof toggleName === "string" && typeof result === "boolean") {
		_INTERNAL_insertFlagToScope(toggleName, result);
		_INTERNAL_addFeatureFlagToActiveSpan(toggleName, result);
	} else if (DEBUG_BUILD5)
		debug.error(
			`[Feature Flags] UnleashClient.isEnabled does not match expected signature. arg0: ${toggleName} (${typeof toggleName}), result: ${result} (${typeof result})`,
		);
	return result;
});
/** @line 48 */
(function (...t) {
	let n = t[0],
		r = e.apply(this, t);
	return (
		typeof n == "string" && typeof r == "boolean"
			? (Ut(n, r), Ft(n, r))
			: O &&
				f.error(
					`[Feature Flags] UnleashClient.isEnabled does not match expected signature. arg0: ${n} (${typeof n}), result: ${r} (${typeof r})`,
				),
		r
	);
});
/** @line 48 */
(function (...t) {
	let r = t[0],
		n = e.apply(this, t);
	return (
		"string" == typeof r && "boolean" == typeof n
			? (s7(r, n), s9(r, n))
			: m6 &&
				tn.error(
					`[Feature Flags] UnleashClient.isEnabled does not match expected signature. arg0: ${r} (${typeof r}), result: ${n} (${typeof n})`,
				),
		n
	);
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/fetchStreamPerformance.js
 * @license MIT
 */
/** @line 19 */
() => {
	return {
		name: "FetchStreamPerformance",
		setup(client) {
			addFetchEndInstrumentationHandler((handlerData) => {
				if (handlerData.response) {
					const streamSpan = responseToStreamSpan.get(handlerData.response);
					if (streamSpan && handlerData.endTimestamp) {
						streamSpan.end(handlerData.endTimestamp);
						const fallbackTimeout = responseToFallbackTimeout.get(handlerData.response);
						if (fallbackTimeout) clearTimeout(fallbackTimeout);
					}
				}
			});
			addFetchInstrumentationHandler((handlerData) => {
				if (handlerData.endTimestamp && handlerData.response) {
					const contentType = handlerData.response.headers?.get("content-type") || "";
					if (
						handlerData.response.headers?.get("content-length") ||
						!STREAMING_CONTENT_TYPES.some((t6) => contentType.startsWith(t6))
					)
						return;
					const url = handlerData.fetchData?.url || "";
					const method = handlerData.fetchData?.method || "GET";
					const parsedUrl = parseStringToURLObject(url);
					const sanitizedUrl = url.startsWith("data:")
						? stripDataUrlContent(url)
						: parsedUrl
							? getSanitizedUrlStringFromUrlObject(parsedUrl)
							: url;
					const domain = getUrlDomain(url, WINDOW3.location?.href);
					const streamedName = domain ? `${method} ${domain}` : method;
					const streamSpan = startInactiveSpan({
						name: hasSpanStreamingEnabled(client) ? streamedName : `${method} ${sanitizedUrl}`,
						startTime: handlerData.endTimestamp,
						attributes: {
							[Fy]: filterCollectedUrl(stripDataUrlContent(url)),
							[Wy]: domain,
							[gl]: method,
							type: "fetch",
							[Vb]: nE,
							[Wb]: "auto.http.browser.stream",
						},
					});
					responseToStreamSpan.set(handlerData.response, streamSpan);
					const fallbackTimeout = setTimeout(() => {
						if (streamSpan.isRecording()) streamSpan.end();
					}, STREAM_RESOLVE_FALLBACK_MS);
					responseToFallbackTimeout.set(handlerData.response, fallbackTimeout);
				}
			});
		},
	};
};
/** @line 19 */
() => ({
	name: "FetchStreamPerformance",
	setup(e) {
		(Qu((t) => {
			if (t.response) {
				let n = wT.get(t.response);
				if (n && t.endTimestamp) {
					n.end(t.endTimestamp);
					let r = OT.get(t.response);
					r && clearTimeout(r);
				}
			}
		}),
			fn((t) => {
				if (t.endTimestamp && t.response) {
					let n = t.response.headers?.get("content-type") || "";
					if (t.response.headers?.get("content-length") || !BP.some((u) => n.startsWith(u))) return;
					let r = t.fetchData?.url || "",
						i = t.fetchData?.method || "GET",
						s = Le(r),
						a = r.startsWith("data:") ? bt(r) : s ? ll(s) : r,
						o = oi(r, T.location?.href),
						l = o ? `${i} ${o}` : i,
						c = _t({
							name: ne(e) ? l : `${i} ${a}`,
							startTime: t.endTimestamp,
							attributes: {
								[ke]: oe(bt(r)),
								[On]: o,
								[sn]: i,
								type: "fetch",
								[G]: tb,
								[Z]: "auto.http.browser.stream",
							},
						});
					wT.set(t.response, c);
					let p = setTimeout(() => {
						c.isRecording() && c.end();
					}, qP);
					OT.set(t.response, p);
				}
			}));
	},
});
/** @line 22 */
({
	method(client) {
		addFetchEndInstrumentationHandler((handlerData) => {
			if (handlerData.response) {
				const streamSpan = responseToStreamSpan.get(handlerData.response);
				if (streamSpan && handlerData.endTimestamp) {
					streamSpan.end(handlerData.endTimestamp);
					const fallbackTimeout = responseToFallbackTimeout.get(handlerData.response);
					if (fallbackTimeout) clearTimeout(fallbackTimeout);
				}
			}
		});
		addFetchInstrumentationHandler((handlerData) => {
			if (handlerData.endTimestamp && handlerData.response) {
				const contentType = handlerData.response.headers?.get("content-type") || "";
				if (
					handlerData.response.headers?.get("content-length") ||
					!STREAMING_CONTENT_TYPES.some((t6) => contentType.startsWith(t6))
				)
					return;
				const url = handlerData.fetchData?.url || "";
				const method = handlerData.fetchData?.method || "GET";
				const parsedUrl = parseStringToURLObject(url);
				const sanitizedUrl = url.startsWith("data:")
					? stripDataUrlContent(url)
					: parsedUrl
						? getSanitizedUrlStringFromUrlObject(parsedUrl)
						: url;
				const domain = getUrlDomain(url, WINDOW3.location?.href);
				const streamedName = domain ? `${method} ${domain}` : method;
				const streamSpan = startInactiveSpan({
					name: hasSpanStreamingEnabled(client) ? streamedName : `${method} ${sanitizedUrl}`,
					startTime: handlerData.endTimestamp,
					attributes: {
						[Fy]: filterCollectedUrl(stripDataUrlContent(url)),
						[Wy]: domain,
						[gl]: method,
						type: "fetch",
						[Vb]: nE,
						[Wb]: "auto.http.browser.stream",
					},
				});
				responseToStreamSpan.set(handlerData.response, streamSpan);
				const fallbackTimeout = setTimeout(() => {
					if (streamSpan.isRecording()) streamSpan.end();
				}, STREAM_RESOLVE_FALLBACK_MS);
				responseToFallbackTimeout.set(handlerData.response, fallbackTimeout);
			}
		});
	},
});
/** @line 22 */
({
	method(e) {
		(Qu((t) => {
			if (t.response) {
				let n = wT.get(t.response);
				if (n && t.endTimestamp) {
					n.end(t.endTimestamp);
					let r = OT.get(t.response);
					r && clearTimeout(r);
				}
			}
		}),
			fn((t) => {
				if (t.endTimestamp && t.response) {
					let n = t.response.headers?.get("content-type") || "";
					if (t.response.headers?.get("content-length") || !BP.some((u) => n.startsWith(u))) return;
					let r = t.fetchData?.url || "",
						i = t.fetchData?.method || "GET",
						s = Le(r),
						a = r.startsWith("data:") ? bt(r) : s ? ll(s) : r,
						o = oi(r, T.location?.href),
						l = o ? `${i} ${o}` : i,
						c = _t({
							name: ne(e) ? l : `${i} ${a}`,
							startTime: t.endTimestamp,
							attributes: {
								[ke]: oe(bt(r)),
								[On]: o,
								[sn]: i,
								type: "fetch",
								[G]: tb,
								[Z]: "auto.http.browser.stream",
							},
						});
					wT.set(t.response, c);
					let p = setTimeout(() => {
						c.isRecording() && c.end();
					}, qP);
					OT.set(t.response, p);
				}
			}));
	},
});
/** @line 23 */
(handlerData) => {
	if (handlerData.response) {
		const streamSpan = responseToStreamSpan.get(handlerData.response);
		if (streamSpan && handlerData.endTimestamp) {
			streamSpan.end(handlerData.endTimestamp);
			const fallbackTimeout = responseToFallbackTimeout.get(handlerData.response);
			if (fallbackTimeout) clearTimeout(fallbackTimeout);
		}
	}
};
/** @line 23 */
(t) => {
	if (t.response) {
		let n = wT.get(t.response);
		if (n && t.endTimestamp) {
			n.end(t.endTimestamp);
			let r = OT.get(t.response);
			r && clearTimeout(r);
		}
	}
};
/** @line 33 */
(handlerData) => {
	if (handlerData.endTimestamp && handlerData.response) {
		const contentType = handlerData.response.headers?.get("content-type") || "";
		if (
			handlerData.response.headers?.get("content-length") ||
			!STREAMING_CONTENT_TYPES.some((t6) => contentType.startsWith(t6))
		)
			return;
		const url = handlerData.fetchData?.url || "";
		const method = handlerData.fetchData?.method || "GET";
		const parsedUrl = parseStringToURLObject(url);
		const sanitizedUrl = url.startsWith("data:")
			? stripDataUrlContent(url)
			: parsedUrl
				? getSanitizedUrlStringFromUrlObject(parsedUrl)
				: url;
		const domain = getUrlDomain(url, WINDOW3.location?.href);
		const streamedName = domain ? `${method} ${domain}` : method;
		const streamSpan = startInactiveSpan({
			name: hasSpanStreamingEnabled(client) ? streamedName : `${method} ${sanitizedUrl}`,
			startTime: handlerData.endTimestamp,
			attributes: {
				[Fy]: filterCollectedUrl(stripDataUrlContent(url)),
				[Wy]: domain,
				[gl]: method,
				type: "fetch",
				[Vb]: nE,
				[Wb]: "auto.http.browser.stream",
			},
		});
		responseToStreamSpan.set(handlerData.response, streamSpan);
		const fallbackTimeout = setTimeout(() => {
			if (streamSpan.isRecording()) streamSpan.end();
		}, STREAM_RESOLVE_FALLBACK_MS);
		responseToFallbackTimeout.set(handlerData.response, fallbackTimeout);
	}
};
/** @line 33 */
(t) => {
	if (t.endTimestamp && t.response) {
		let n = t.response.headers?.get("content-type") || "";
		if (t.response.headers?.get("content-length") || !BP.some((u) => n.startsWith(u))) return;
		let r = t.fetchData?.url || "",
			i = t.fetchData?.method || "GET",
			s = Le(r),
			a = r.startsWith("data:") ? bt(r) : s ? ll(s) : r,
			o = oi(r, T.location?.href),
			l = o ? `${i} ${o}` : i,
			c = _t({
				name: ne(e) ? l : `${i} ${a}`,
				startTime: t.endTimestamp,
				attributes: {
					[ke]: oe(bt(r)),
					[On]: o,
					[sn]: i,
					type: "fetch",
					[G]: tb,
					[Z]: "auto.http.browser.stream",
				},
			});
		wT.set(t.response, c);
		let p = setTimeout(() => {
			c.isRecording() && c.end();
		}, qP);
		OT.set(t.response, p);
	}
};
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/globalhandlers.js
 * @license MIT
 */
/** @line 9 */
(options = {}) => {
	const _options = {
		onerror: true,
		onunhandledrejection: true,
		...options,
	};
	return {
		name: INTEGRATION_NAME12,
		setupOnce() {
			Error.stackTraceLimit = 50;
		},
		setup(client) {
			if (_options.onerror) {
				_installGlobalOnErrorHandler(client);
				globalHandlerLog("onerror");
			}
			if (_options.onunhandledrejection) {
				_installGlobalOnUnhandledRejectionHandler(client);
				globalHandlerLog("onunhandledrejection");
			}
		},
	};
};
/** @line 9 */
(e = {}) => {
	let t = { onerror: !0, onunhandledrejection: !0, ...e };
	return {
		name: PM,
		setupOnce() {
			Error.stackTraceLimit = 50;
		},
		setup(n) {
			(t.onerror && (UM(n), H0("onerror")),
				t.onunhandledrejection && (FM(n), H0("onunhandledrejection")));
		},
	};
};
/** @line 9 */
(e = {}) => {
	let t = { onerror: !0, onunhandledrejection: !0, ...e };
	return {
		name: "GlobalHandlers",
		setupOnce() {
			Error.stackTraceLimit = 50;
		},
		setup(e) {
			(t.onerror &&
				(gA((t) => {
					let { stackParser: r, attachStacktrace: n } = gB();
					if (rI() !== e || cj(t)) return;
					let { msg: i, url: a, line: o, column: s, error: l } = t,
						u = gU(m5(r, l || i, void 0, n, !1), a, o, s);
					((u.level = "error"),
						at(u, {
							originalException: l,
							mechanism: { handled: !1, type: "auto.browser.global_handlers.onerror" },
						}));
				}),
				gj("onerror")),
				t.onunhandledrejection &&
					(gP((t) => {
						let { stackParser: r, attachStacktrace: n } = gB();
						if (rI() !== e || cj()) return;
						let i = g$(t),
							a = tk(i) ? gF(i) : m5(r, i, void 0, n, !0);
						((a.level = "error"),
							at(a, {
								originalException: i,
								mechanism: {
									handled: !1,
									type: "auto.browser.global_handlers.onunhandledrejection",
								},
							}));
					}),
					gj("onunhandledrejection")));
		},
	};
};
/** @line 20 */
({
	method(client) {
		if (_options.onerror) {
			_installGlobalOnErrorHandler(client);
			globalHandlerLog("onerror");
		}
		if (_options.onunhandledrejection) {
			_installGlobalOnUnhandledRejectionHandler(client);
			globalHandlerLog("onunhandledrejection");
		}
	},
});
/** @line 40 */
(function _installGlobalOnErrorHandler(client) {
	addGlobalErrorHandler((data) => {
		const { stackParser, attachStacktrace } = getOptions();
		if (getClient() !== client || shouldIgnoreOnError(data)) return;
		const { msg, url, line, column, error: error3 } = data;
		const event = _enhanceEventWithInitialFrame(
			eventFromUnknownInput2(stackParser, error3 || msg, void 0, attachStacktrace, false),
			url,
			line,
			column,
		);
		event.level = "error";
		captureEvent(event, {
			originalException: error3,
			mechanism: {
				handled: false,
				type: "auto.browser.global_handlers.onerror",
			},
		});
	});
});
/** @line 40 */
(function UM(e) {
	Xc((t) => {
		let { stackParser: n, attachStacktrace: r } = G0();
		if (v() !== e || tm(t)) return;
		let { msg: i, url: s, line: a, column: o, error: l } = t,
			c = dg(zi(n, l || i, void 0, r, !1), s, a, o);
		((c.level = "error"),
			Rt(c, {
				originalException: l,
				mechanism: { handled: !1, type: "auto.browser.global_handlers.onerror" },
			}));
	});
});
/** @line 41 */
(data) => {
	const { stackParser, attachStacktrace } = getOptions();
	if (getClient() !== client || shouldIgnoreOnError(data)) return;
	const { msg, url, line, column, error: error3 } = data;
	const event = _enhanceEventWithInitialFrame(
		eventFromUnknownInput2(stackParser, error3 || msg, void 0, attachStacktrace, false),
		url,
		line,
		column,
	);
	event.level = "error";
	captureEvent(event, {
		originalException: error3,
		mechanism: {
			handled: false,
			type: "auto.browser.global_handlers.onerror",
		},
	});
};
/** @line 41 */
(t) => {
	let { stackParser: n, attachStacktrace: r } = G0();
	if (v() !== e || tm(t)) return;
	let { msg: i, url: s, line: a, column: o, error: l } = t,
		c = dg(zi(n, l || i, void 0, r, !1), s, a, o);
	((c.level = "error"),
		Rt(c, {
			originalException: l,
			mechanism: { handled: !1, type: "auto.browser.global_handlers.onerror" },
		}));
};
/** @line 56 */
(function _installGlobalOnUnhandledRejectionHandler(client) {
	addGlobalUnhandledRejectionHandler((e6) => {
		const { stackParser, attachStacktrace } = getOptions();
		if (getClient() !== client || shouldIgnoreOnError()) return;
		const error3 = _getUnhandledRejectionError(e6);
		const event = isPrimitive(error3)
			? _eventFromRejectionWithPrimitive(error3)
			: eventFromUnknownInput2(stackParser, error3, void 0, attachStacktrace, true);
		event.level = "error";
		captureEvent(event, {
			originalException: error3,
			mechanism: {
				handled: false,
				type: "auto.browser.global_handlers.onunhandledrejection",
			},
		});
	});
});
/** @line 56 */
(function FM(e) {
	Jc((t) => {
		let { stackParser: n, attachStacktrace: r } = G0();
		if (v() !== e || tm()) return;
		let i = pg(t),
			s = Ge(i) ? ug(i) : zi(n, i, void 0, r, !0);
		((s.level = "error"),
			Rt(s, {
				originalException: i,
				mechanism: { handled: !1, type: "auto.browser.global_handlers.onunhandledrejection" },
			}));
	});
});
/** @line 57 */
(e6) => {
	const { stackParser, attachStacktrace } = getOptions();
	if (getClient() !== client || shouldIgnoreOnError()) return;
	const error3 = _getUnhandledRejectionError(e6);
	const event = isPrimitive(error3)
		? _eventFromRejectionWithPrimitive(error3)
		: eventFromUnknownInput2(stackParser, error3, void 0, attachStacktrace, true);
	event.level = "error";
	captureEvent(event, {
		originalException: error3,
		mechanism: {
			handled: false,
			type: "auto.browser.global_handlers.onunhandledrejection",
		},
	});
};
/** @line 57 */
(t) => {
	let { stackParser: n, attachStacktrace: r } = G0();
	if (v() !== e || tm()) return;
	let i = pg(t),
		s = Ge(i) ? ug(i) : zi(n, i, void 0, r, !0);
	((s.level = "error"),
		Rt(s, {
			originalException: i,
			mechanism: { handled: !1, type: "auto.browser.global_handlers.onunhandledrejection" },
		}));
};
/** @line 75 */
(function _getUnhandledRejectionError(error3) {
	if (isPrimitive(error3)) return error3;
	try {
		if ("reason" in error3) return error3.reason;
		if ("detail" in error3 && "reason" in error3.detail) return error3.detail.reason;
	} catch {}
	return error3;
});
/** @line 98 */
(function _enhanceEventWithInitialFrame(event, url, lineno, colno) {
	const e6 = (event.exception = event.exception || {});
	const ev = (e6.values = e6.values || []);
	const ev0 = (ev[0] = ev[0] || {});
	const ev0s = (ev0.stacktrace = ev0.stacktrace || {});
	const ev0sf = (ev0s.frames = ev0s.frames || []);
	if (ev0sf.length === 0)
		ev0sf.push({
			colno,
			lineno,
			filename: getFilenameFromUrl(url) ?? getLocationHref(),
			function: UNKNOWN_FUNCTION,
			in_app: true,
		});
	return event;
});
/** @line 98 */
(function dg(e, t, n, r) {
	let i = (e.exception = e.exception || {}),
		s = (i.values = i.values || []),
		a = (s[0] = s[0] || {}),
		o = (a.stacktrace = a.stacktrace || {}),
		l = (o.frames = o.frames || []);
	return (
		l.length === 0 &&
			l.push({ colno: r, lineno: n, filename: qM(t) ?? Ye(), function: kt, in_app: !0 }),
		e
	);
});
/** @line 122 */
(function getFilenameFromUrl(url) {
	if (!isString(url) || url.length === 0) return;
	if (url.startsWith("data:")) return `<${stripDataUrlContent(url, false)}>`;
	return url;
});
/** @line 122 */
(function qM(e) {
	if (!(!Ue(e) || e.length === 0)) return e.startsWith("data:") ? `<${bt(e, !1)}>` : e;
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/graphqlClient.js
 * @license MIT
 */
/** @line 15 */
(function _updateSpanWithGraphQLData(client, options) {
	client.on("beforeOutgoingRequestSpan", (span, hint) => {
		const spanAttributes = spanToJSON(span).attributes;
		if (!(spanAttributes[Vb] === "http.client")) return;
		const httpUrl = spanAttributes[Fy];
		const httpMethod = spanAttributes[gl] || spanAttributes[el];
		if (!isString(httpUrl) || !isString(httpMethod)) return;
		const { endpoints } = options;
		const isTracedGraphqlEndpoint = stringMatchesSomePattern(httpUrl, endpoints);
		const payload = getRequestPayloadXhrOrFetch(hint);
		if (isTracedGraphqlEndpoint && payload) {
			const graphqlBody = getGraphQLRequestPayload(payload);
			if (graphqlBody) {
				if (!hasSpanStreamingEnabled(client))
					span.updateName(`${httpMethod} ${httpUrl} (${_getGraphQLOperation(graphqlBody)})`);
				const { operationName, operationType } = _getGraphQLOperationDetails(graphqlBody);
				span.setAttribute(vo, operationName);
				span.setAttribute(fo, operationType);
				if (
					isStandardRequest(graphqlBody) &&
					client.getDataCollectionOptions().graphQL.document === true
				)
					span.setAttribute(ho, graphqlBody.query);
				if (isPersistedRequest(graphqlBody)) {
					span.setAttribute(
						"graphql.persisted_query.hash.sha256",
						graphqlBody.extensions.persistedQuery.sha256Hash,
					);
					span.setAttribute(
						"graphql.persisted_query.version",
						graphqlBody.extensions.persistedQuery.version,
					);
				}
			}
		}
	});
});
/** @line 15 */
(function gP(e, t) {
	e.on("beforeOutgoingRequestSpan", (n, r) => {
		let i = V(n).attributes;
		if (i[G] !== "http.client") return;
		let s = i[ke],
			a = i[sn] || i[gf];
		if (!Ue(s) || !Ue(a)) return;
		let { endpoints: o } = t,
			l = ft(s, o),
			c = sT(r);
		if (l && c) {
			let p = aT(c);
			if (p) {
				ne(e) || n.updateName(`${a} ${s} (${iT(p)})`);
				let { operationName: u, operationType: d } = rT(p);
				(n.setAttribute(uf, u),
					n.setAttribute(df, d),
					xa(p) &&
						e.getDataCollectionOptions().graphQL.document === !0 &&
						n.setAttribute(up, p.query),
					Ca(p) &&
						(n.setAttribute(
							"graphql.persisted_query.hash.sha256",
							p.extensions.persistedQuery.sha256Hash,
						),
						n.setAttribute(
							"graphql.persisted_query.version",
							p.extensions.persistedQuery.version,
						)));
			}
		}
	});
});
/** @line 16 */
(span, hint) => {
	const spanAttributes = spanToJSON(span).attributes;
	if (!(spanAttributes[Vb] === "http.client")) return;
	const httpUrl = spanAttributes[Fy];
	const httpMethod = spanAttributes[gl] || spanAttributes[el];
	if (!isString(httpUrl) || !isString(httpMethod)) return;
	const { endpoints } = options;
	const isTracedGraphqlEndpoint = stringMatchesSomePattern(httpUrl, endpoints);
	const payload = getRequestPayloadXhrOrFetch(hint);
	if (isTracedGraphqlEndpoint && payload) {
		const graphqlBody = getGraphQLRequestPayload(payload);
		if (graphqlBody) {
			if (!hasSpanStreamingEnabled(client))
				span.updateName(`${httpMethod} ${httpUrl} (${_getGraphQLOperation(graphqlBody)})`);
			const { operationName, operationType } = _getGraphQLOperationDetails(graphqlBody);
			span.setAttribute(vo, operationName);
			span.setAttribute(fo, operationType);
			if (
				isStandardRequest(graphqlBody) &&
				client.getDataCollectionOptions().graphQL.document === true
			)
				span.setAttribute(ho, graphqlBody.query);
			if (isPersistedRequest(graphqlBody)) {
				span.setAttribute(
					"graphql.persisted_query.hash.sha256",
					graphqlBody.extensions.persistedQuery.sha256Hash,
				);
				span.setAttribute(
					"graphql.persisted_query.version",
					graphqlBody.extensions.persistedQuery.version,
				);
			}
		}
	}
};
/** @line 16 */
(n, r) => {
	let i = V(n).attributes;
	if (i[G] !== "http.client") return;
	let s = i[ke],
		a = i[sn] || i[gf];
	if (!Ue(s) || !Ue(a)) return;
	let { endpoints: o } = t,
		l = ft(s, o),
		c = sT(r);
	if (l && c) {
		let p = aT(c);
		if (p) {
			ne(e) || n.updateName(`${a} ${s} (${iT(p)})`);
			let { operationName: u, operationType: d } = rT(p);
			(n.setAttribute(uf, u),
				n.setAttribute(df, d),
				xa(p) &&
					e.getDataCollectionOptions().graphQL.document === !0 &&
					n.setAttribute(up, p.query),
				Ca(p) &&
					(n.setAttribute(
						"graphql.persisted_query.hash.sha256",
						p.extensions.persistedQuery.sha256Hash,
					),
					n.setAttribute("graphql.persisted_query.version", p.extensions.persistedQuery.version)));
		}
	}
};
/** @line 41 */
(function _updateBreadcrumbWithGraphQLData(client, options) {
	client.on("beforeOutgoingRequestBreadcrumb", (breadcrumb, handlerData) => {
		const { category, type, data } = breadcrumb;
		if (type === "http" && (category === "fetch" || category === "xhr")) {
			const httpUrl = data?.url;
			const { endpoints } = options;
			const isTracedGraphqlEndpoint = stringMatchesSomePattern(httpUrl, endpoints);
			const payload = getRequestPayloadXhrOrFetch(handlerData);
			if (isTracedGraphqlEndpoint && data && payload) {
				const graphqlBody = getGraphQLRequestPayload(payload);
				if (!data.graphql && graphqlBody) {
					data["graphql.operation"] = _getGraphQLOperation(graphqlBody);
					if (
						isStandardRequest(graphqlBody) &&
						client.getDataCollectionOptions().graphQL.document === true
					)
						data[ho] = graphqlBody.query;
					if (isPersistedRequest(graphqlBody)) {
						data["graphql.persisted_query.hash.sha256"] =
							graphqlBody.extensions.persistedQuery.sha256Hash;
						data["graphql.persisted_query.version"] = graphqlBody.extensions.persistedQuery.version;
					}
				}
			}
		}
	});
});
/** @line 41 */
(function fP(e, t) {
	e.on("beforeOutgoingRequestBreadcrumb", (n, r) => {
		let { category: i, type: s, data: a } = n;
		if (s === "http" && (i === "fetch" || i === "xhr")) {
			let o = a?.url,
				{ endpoints: l } = t,
				c = ft(o, l),
				p = sT(r);
			if (c && a && p) {
				let u = aT(p);
				!a.graphql &&
					u &&
					((a["graphql.operation"] = iT(u)),
					xa(u) && e.getDataCollectionOptions().graphQL.document === !0 && (a[up] = u.query),
					Ca(u) &&
						((a["graphql.persisted_query.hash.sha256"] = u.extensions.persistedQuery.sha256Hash),
						(a["graphql.persisted_query.version"] = u.extensions.persistedQuery.version)));
			}
		}
	});
});
/** @line 42 */
(breadcrumb, handlerData) => {
	const { category, type, data } = breadcrumb;
	if (type === "http" && (category === "fetch" || category === "xhr")) {
		const httpUrl = data?.url;
		const { endpoints } = options;
		const isTracedGraphqlEndpoint = stringMatchesSomePattern(httpUrl, endpoints);
		const payload = getRequestPayloadXhrOrFetch(handlerData);
		if (isTracedGraphqlEndpoint && data && payload) {
			const graphqlBody = getGraphQLRequestPayload(payload);
			if (!data.graphql && graphqlBody) {
				data["graphql.operation"] = _getGraphQLOperation(graphqlBody);
				if (
					isStandardRequest(graphqlBody) &&
					client.getDataCollectionOptions().graphQL.document === true
				)
					data[ho] = graphqlBody.query;
				if (isPersistedRequest(graphqlBody)) {
					data["graphql.persisted_query.hash.sha256"] =
						graphqlBody.extensions.persistedQuery.sha256Hash;
					data["graphql.persisted_query.version"] = graphqlBody.extensions.persistedQuery.version;
				}
			}
		}
	}
};
/** @line 42 */
(n, r) => {
	let { category: i, type: s, data: a } = n;
	if (s === "http" && (i === "fetch" || i === "xhr")) {
		let o = a?.url,
			{ endpoints: l } = t,
			c = ft(o, l),
			p = sT(r);
		if (c && a && p) {
			let u = aT(p);
			!a.graphql &&
				u &&
				((a["graphql.operation"] = iT(u)),
				xa(u) && e.getDataCollectionOptions().graphQL.document === !0 && (a[up] = u.query),
				Ca(u) &&
					((a["graphql.persisted_query.hash.sha256"] = u.extensions.persistedQuery.sha256Hash),
					(a["graphql.persisted_query.version"] = u.extensions.persistedQuery.version)));
		}
	}
};
/** @line 42 */
(r, n) => {
	let { category: i, type: a, data: o } = r;
	if ("http" === a && ("fetch" === i || "xhr" === i)) {
		let r = o?.url,
			{ endpoints: i } = e,
			a = tY(r, i),
			s = g8(n);
		if (a && o && s) {
			let e = ye(s);
			!o.graphql &&
				e &&
				((o["graphql.operation"] = g6(e)),
				g7(e) && !0 === t.getDataCollectionOptions().graphQL.document && (o[ew] = e.query),
				g9(e) &&
					((o["graphql.persisted_query.hash.sha256"] = e.extensions.persistedQuery.sha256Hash),
					(o["graphql.persisted_query.version"] = e.extensions.persistedQuery.version)));
		}
	}
};
/** @line 67 */
(function _getGraphQLOperationDetails(requestBody) {
	if (isPersistedRequest(requestBody))
		return {
			operationName: requestBody.operationName,
			operationType: void 0,
		};
	if (isStandardRequest(requestBody)) {
		const { query: graphqlQuery, operationName: graphqlOperationName } = requestBody;
		const { operationName = graphqlOperationName, operationType } = parseGraphQLQuery(graphqlQuery);
		return {
			operationName,
			operationType,
		};
	}
	return {
		operationName: void 0,
		operationType: void 0,
	};
});
/** @line 67 */
(function rT(e) {
	if (Ca(e)) return { operationName: e.operationName, operationType: void 0 };
	if (xa(e)) {
		let { query: t, operationName: n } = e,
			{ operationName: r = n, operationType: i } = hP(t);
		return { operationName: r, operationType: i };
	}
	return { operationName: void 0, operationType: void 0 };
});
/** @line 67 */
(function g4(e) {
	if (g9(e)) return { operationName: e.operationName, operationType: void 0 };
	if (g7(e)) {
		let { query: t, operationName: r } = e,
			{ operationName: n = r, operationType: i } = (function (e) {
				let t = e.match(/^(?:\s*)(query|mutation|subscription)(?:\s*)(\w+)(?:\s*)[{(]/);
				if (t) return { operationType: t[1], operationName: t[2] };
				let r = e.match(/^(?:\s*)(query|mutation|subscription)(?:\s*)[{(]/);
				return r
					? { operationType: r[1], operationName: void 0 }
					: { operationType: void 0, operationName: void 0 };
			})(t);
		return { operationName: n, operationType: i };
	}
	return { operationName: void 0, operationType: void 0 };
});
/** @line 89 */
(function _getGraphQLOperation(requestBody) {
	if (isPersistedRequest(requestBody)) return `persisted ${requestBody.operationName}`;
	if (isStandardRequest(requestBody)) {
		const { operationName, operationType } = _getGraphQLOperationDetails(requestBody);
		return operationName ? `${operationType} ${operationName}` : `${operationType}`;
	}
	return "unknown";
});
/** @line 102 */
(function getRequestPayloadXhrOrFetch(hint) {
	const isXhr = "xhr" in hint;
	let body;
	if (isXhr) {
		const sentryXhrData = hint.xhr[SENTRY_XHR_DATA_KEY];
		body = sentryXhrData && getBodyString(sentryXhrData.body)[0];
	} else {
		const sentryFetchData = getFetchRequestArgBody(hint.input);
		body = getBodyString(sentryFetchData)[0];
	}
	return body;
});
/** @line 102 */
(function sT(e) {
	let t = "xhr" in e,
		n;
	if (t) {
		let r = e.xhr[nt];
		n = r && kr(r.body)[0];
	} else {
		let r = Si(e.input);
		n = kr(r)[0];
	}
	return n;
});
/** @line 102 */
(function g8(e) {
	let t;
	if ("xhr" in e) {
		let r = e.xhr[cC];
		t = r && cP(r.body)[0];
	} else t = cP(cD(e.input))[0];
	return t;
});
/** @line 119 */
(function parseGraphQLQuery(query) {
	const namedQueryRe = /^(?:\s*)(query|mutation|subscription)(?:\s*)(\w+)(?:\s*)[{(]/;
	const unnamedQueryRe = /^(?:\s*)(query|mutation|subscription)(?:\s*)[{(]/;
	const namedMatch = query.match(namedQueryRe);
	if (namedMatch)
		return {
			operationType: namedMatch[1],
			operationName: namedMatch[2],
		};
	const unnamedMatch = query.match(unnamedQueryRe);
	if (unnamedMatch)
		return {
			operationType: unnamedMatch[1],
			operationName: void 0,
		};
	return {
		operationType: void 0,
		operationName: void 0,
	};
});
/** @line 119 */
(function hP(e) {
	let t = /^(?:\s*)(query|mutation|subscription)(?:\s*)(\w+)(?:\s*)[{(]/,
		n = /^(?:\s*)(query|mutation|subscription)(?:\s*)[{(]/,
		r = e.match(t);
	if (r) return { operationType: r[1], operationName: r[2] };
	let i = e.match(n);
	return i
		? { operationType: i[1], operationName: void 0 }
		: { operationType: void 0, operationName: void 0 };
});
/** @line 149 */
(function isPersistedRequest(payload) {
	return (
		isObjectLike(payload) &&
		typeof payload.operationName === "string" &&
		isObjectLike(payload.extensions) &&
		isObjectLike(payload.extensions.persistedQuery) &&
		typeof payload.extensions.persistedQuery.sha256Hash === "string" &&
		typeof payload.extensions.persistedQuery.version === "number"
	);
});
/** @line 149 */
(function Ca(e) {
	return (
		Qe(e) &&
		typeof e.operationName == "string" &&
		Qe(e.extensions) &&
		Qe(e.extensions.persistedQuery) &&
		typeof e.extensions.persistedQuery.sha256Hash == "string" &&
		typeof e.extensions.persistedQuery.version == "number"
	);
});
/** @line 149 */
(function g9(e) {
	return (
		tx(e) &&
		"string" == typeof e.operationName &&
		tx(e.extensions) &&
		tx(e.extensions.persistedQuery) &&
		"string" == typeof e.extensions.persistedQuery.sha256Hash &&
		"number" == typeof e.extensions.persistedQuery.version
	);
});
/** @line 158 */
(function getGraphQLRequestPayload(payload) {
	try {
		const requestBody = JSON.parse(payload);
		if (isStandardRequest(requestBody) || isPersistedRequest(requestBody)) return requestBody;
		return;
	} catch {
		return;
	}
});
/** @line 158 */
(function aT(e) {
	try {
		let t = JSON.parse(e);
		return xa(t) || Ca(t) ? t : void 0;
	} catch {
		return;
	}
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/httpclient.js
 * @license MIT
 */
/** @line 6 */
(options = {}) => {
	const _options = {
		failedRequestStatusCodes: [[500, 599]],
		failedRequestTargets: [/.*/],
		...options,
	};
	return {
		name: INTEGRATION_NAME15,
		setup(client) {
			_wrapFetch(client, _options);
			_wrapXHR2(client, _options);
		},
	};
};
/** @line 6 */
(e = {}) => {
	let t = { failedRequestStatusCodes: [[500, 599]], failedRequestTargets: [/.*/], ...e };
	return {
		name: QM,
		setup(n) {
			(iP(n, t), sP(n, t));
		},
	};
};
/** @line 6 */
(e = {}) => {
	let t = { failedRequestStatusCodes: [[500, 599]], failedRequestTargets: [/.*/], ...e };
	return {
		name: "HttpClient",
		setup(e) {
			(oj((r) => {
				if (rI() !== e) return;
				let { response: n, args: i, error: a, virtualError: o } = r,
					[s, l] = i;
				n &&
					(function (e, t, r, n, i) {
						if (g1(e, r.status, r.url)) {
							var a, o;
							let e,
								s,
								l,
								u,
								c =
									((a = t),
									(!(o = n) && a instanceof Request) || (a instanceof Request && a.bodyUsed)
										? a
										: new Request(a, o)),
								d = g3();
							if (
								(!1 !== d.requestHeaders && (e = i0(g0(c.headers), d.requestHeaders)),
								!1 !== d.responseHeaders && (s = i0(g0(r.headers), d.responseHeaders)),
								!1 !== d.cookies)
							) {
								let e = c.headers.get("Cookie") || void 0;
								e && (l = oX(e, d.cookies, "cookie"));
								let t = r.headers.get("Set-Cookie") || void 0;
								t && (u = oX(t, d.cookies, "set-cookie"));
							}
							at(
								g2({
									url: c.url,
									method: c.method,
									status: r.status,
									requestHeaders: e,
									responseHeaders: s,
									requestCookies: l,
									responseCookies: u,
									error: i,
									type: "fetch",
								}),
							);
						}
					})(t, s, n, l, a || o);
			}),
				"XMLHttpRequest" in e2 &&
					cR((r) => {
						if (rI() !== e) return;
						let { error: n, virtualError: i } = r,
							a = r.xhr,
							o = a[cC];
						if (!o) return;
						let { method: s, request_headers: l } = o;
						try {
							!(function (e, t, r, n, i) {
								if (g1(e, t.status, t.responseURL)) {
									let e,
										a,
										o,
										s = g3();
									if (!1 !== s.cookies)
										try {
											let e =
												t.getResponseHeader("Set-Cookie") ||
												t.getResponseHeader("set-cookie") ||
												void 0;
											e && (a = oX(e, s.cookies, "set-cookie"));
										} catch {}
									if (!1 !== s.responseHeaders)
										try {
											let e;
											o = i0(
												(e = t.getAllResponseHeaders())
													? e.split("\r\n").reduce((e, t) => {
															let [r, n] = t.split(": ");
															return (r && n && (e[r] = n), e);
														}, {})
													: {},
												s.responseHeaders,
											);
										} catch {}
									(!1 !== s.requestHeaders && (e = i0(n, s.requestHeaders)),
										at(
											g2({
												url: t.responseURL,
												method: r,
												status: t.status,
												requestHeaders: e,
												responseHeaders: o,
												responseCookies: a,
												error: i,
												type: "xhr",
											}),
										));
								}
							})(t, a, s, l, n || i);
						} catch (e) {
							m6 && tn.warn("Error while extracting response event form XHR response", e);
						}
					}));
		},
	};
};
/** @line 31 */
(function _fetchResponseHandler(options, requestInfo, response, requestInit, error3) {
	if (_shouldCaptureResponse(options, response.status, response.url)) {
		const request = _getRequest(requestInfo, requestInit);
		let requestHeaders, responseHeaders, requestCookies, responseCookies;
		const dc = _getDataCollectionSettings();
		if (dc.requestHeaders !== false)
			requestHeaders = filterKeyValueData(_extractFetchHeaders(request.headers), dc.requestHeaders);
		if (dc.responseHeaders !== false)
			responseHeaders = filterKeyValueData(
				_extractFetchHeaders(response.headers),
				dc.responseHeaders,
			);
		if (dc.cookies !== false) {
			const reqCookieStr = request.headers.get("Cookie") || void 0;
			if (reqCookieStr) requestCookies = filterCookies(reqCookieStr, dc.cookies, "cookie");
			const resCookieStr = response.headers.get("Set-Cookie") || void 0;
			if (resCookieStr) responseCookies = filterCookies(resCookieStr, dc.cookies, "set-cookie");
		}
		const event = _createEvent({
			url: request.url,
			method: request.method,
			status: response.status,
			requestHeaders,
			responseHeaders,
			requestCookies,
			responseCookies,
			error: error3,
			type: "fetch",
		});
		captureEvent(event);
	}
});
/** @line 31 */
(function JM(e, t, n, r, i) {
	if (Z0(e, n.status, n.url)) {
		let s = aP(t, r),
			a,
			o,
			l,
			c,
			p = tT();
		if (
			(p.requestHeaders !== !1 && (a = Dt(X0(s.headers), p.requestHeaders)),
			p.responseHeaders !== !1 && (o = Dt(X0(n.headers), p.responseHeaders)),
			p.cookies !== !1)
		) {
			let d = s.headers.get("Cookie") || void 0;
			d && (l = kl(d, p.cookies, "cookie"));
			let m = n.headers.get("Set-Cookie") || void 0;
			m && (c = kl(m, p.cookies, "set-cookie"));
		}
		let u = eT({
			url: s.url,
			method: s.method,
			status: n.status,
			requestHeaders: a,
			responseHeaders: o,
			requestCookies: l,
			responseCookies: c,
			error: i,
			type: "fetch",
		});
		Rt(u);
	}
});
/** @line 65 */
(function _xhrResponseHandler(options, xhr, method, headers, error3) {
	if (_shouldCaptureResponse(options, xhr.status, xhr.responseURL)) {
		let requestHeaders, responseCookies, responseHeaders;
		const dc = _getDataCollectionSettings();
		if (dc.cookies !== false)
			try {
				const cookieString =
					xhr.getResponseHeader("Set-Cookie") || xhr.getResponseHeader("set-cookie") || void 0;
				if (cookieString) responseCookies = filterCookies(cookieString, dc.cookies, "set-cookie");
			} catch {}
		if (dc.responseHeaders !== false)
			try {
				responseHeaders = filterKeyValueData(_getXHRResponseHeaders(xhr), dc.responseHeaders);
			} catch {}
		if (dc.requestHeaders !== false)
			requestHeaders = filterKeyValueData(headers, dc.requestHeaders);
		const event = _createEvent({
			url: xhr.responseURL,
			method,
			status: xhr.status,
			requestHeaders,
			responseHeaders,
			responseCookies,
			error: error3,
			type: "xhr",
		});
		captureEvent(event);
	}
});
/** @line 65 */
(function ZM(e, t, n, r, i) {
	if (Z0(e, t.status, t.responseURL)) {
		let s,
			a,
			o,
			l = tT();
		if (l.cookies !== !1)
			try {
				let p = t.getResponseHeader("Set-Cookie") || t.getResponseHeader("set-cookie") || void 0;
				p && (a = kl(p, l.cookies, "set-cookie"));
			} catch {}
		if (l.responseHeaders !== !1)
			try {
				o = Dt(tP(t), l.responseHeaders);
			} catch {}
		l.requestHeaders !== !1 && (s = Dt(r, l.requestHeaders));
		let c = eT({
			url: t.responseURL,
			method: n,
			status: t.status,
			requestHeaders: s,
			responseHeaders: o,
			responseCookies: a,
			error: i,
			type: "xhr",
		});
		Rt(c);
	}
});
/** @line 121 */
(function _getXHRResponseHeaders(xhr) {
	const headers = xhr.getAllResponseHeaders();
	if (!headers) return {};
	return headers.split("\r\n").reduce((acc, line) => {
		const [key, value] = line.split(": ");
		if (key && value) acc[key] = value;
		return acc;
	}, {});
});
/** @line 121 */
(function tP(e) {
	let t = e.getAllResponseHeaders();
	return t
		? t
				.split(`\r
`)
				.reduce((n, r) => {
					let [i, s] = r.split(": ");
					return (i && s && (n[i] = s), n);
				}, {})
		: {};
});
/** @line 148 */
(function _isInGivenStatusRanges(failedRequestStatusCodes, status) {
	return failedRequestStatusCodes.some((range) => {
		if (typeof range === "number") return range === status;
		return status >= range[0] && status <= range[1];
	});
});
/** @line 148 */
(function rP(e, t) {
	return e.some((n) => (typeof n == "number" ? n === t : t >= n[0] && t <= n[1]));
});
/** @line 157 */
(function _wrapFetch(client, options) {
	addFetchInstrumentationHandler((handlerData) => {
		if (getClient() !== client) return;
		const { response, args, error: error3, virtualError } = handlerData;
		const [requestInfo, requestInit] = args;
		if (!response) return;
		_fetchResponseHandler(options, requestInfo, response, requestInit, error3 || virtualError);
	});
});
/** @line 157 */
(function iP(e, t) {
	fn((n) => {
		if (v() !== e) return;
		let { response: r, args: i, error: s, virtualError: a } = n,
			[o, l] = i;
		r && JM(t, o, r, l, s || a);
	});
});
/** @line 158 */
(handlerData) => {
	if (getClient() !== client) return;
	const { response, args, error: error3, virtualError } = handlerData;
	const [requestInfo, requestInit] = args;
	if (!response) return;
	_fetchResponseHandler(options, requestInfo, response, requestInit, error3 || virtualError);
};
/** @line 158 */
(n) => {
	if (v() !== e) return;
	let { response: r, args: i, error: s, virtualError: a } = n,
		[o, l] = i;
	r && JM(t, o, r, l, s || a);
};
/** @line 158 */
(r) => {
	if (rI() !== e) return;
	let { response: n, args: i, error: a, virtualError: o } = r,
		[s, l] = i;
	n &&
		(function (e, t, r, n, i) {
			if (g1(e, r.status, r.url)) {
				var a, o;
				let e,
					s,
					l,
					u,
					c =
						((a = t),
						(!(o = n) && a instanceof Request) || (a instanceof Request && a.bodyUsed)
							? a
							: new Request(a, o)),
					d = g3();
				if (
					(!1 !== d.requestHeaders && (e = i0(g0(c.headers), d.requestHeaders)),
					!1 !== d.responseHeaders && (s = i0(g0(r.headers), d.responseHeaders)),
					!1 !== d.cookies)
				) {
					let e = c.headers.get("Cookie") || void 0;
					e && (l = oX(e, d.cookies, "cookie"));
					let t = r.headers.get("Set-Cookie") || void 0;
					t && (u = oX(t, d.cookies, "set-cookie"));
				}
				at(
					g2({
						url: c.url,
						method: c.method,
						status: r.status,
						requestHeaders: e,
						responseHeaders: s,
						requestCookies: l,
						responseCookies: u,
						error: i,
						type: "fetch",
					}),
				);
			}
		})(t, s, n, l, a || o);
};
/** @line 169 */
(function _wrapXHR2(client, options) {
	if (!("XMLHttpRequest" in GLOBAL_OBJ)) return;
	addXhrInstrumentationHandler((handlerData) => {
		if (getClient() !== client) return;
		const { error: error3, virtualError } = handlerData;
		const xhr = handlerData.xhr;
		const sentryXhrData = xhr[SENTRY_XHR_DATA_KEY];
		if (!sentryXhrData) return;
		const { method, request_headers: headers } = sentryXhrData;
		try {
			_xhrResponseHandler(options, xhr, method, headers, error3 || virtualError);
		} catch (e6) {
			DEBUG_BUILD5 && debug.warn("Error while extracting response event form XHR response", e6);
		}
	});
});
/** @line 169 */
(function sP(e, t) {
	"XMLHttpRequest" in P &&
		Tr((n) => {
			if (v() !== e) return;
			let { error: r, virtualError: i } = n,
				s = n.xhr,
				a = s[nt];
			if (!a) return;
			let { method: o, request_headers: l } = a;
			try {
				ZM(t, s, o, l, r || i);
			} catch (c) {
				O && f.warn("Error while extracting response event form XHR response", c);
			}
		});
});
/** @line 171 */
(handlerData) => {
	if (getClient() !== client) return;
	const { error: error3, virtualError } = handlerData;
	const xhr = handlerData.xhr;
	const sentryXhrData = xhr[SENTRY_XHR_DATA_KEY];
	if (!sentryXhrData) return;
	const { method, request_headers: headers } = sentryXhrData;
	try {
		_xhrResponseHandler(options, xhr, method, headers, error3 || virtualError);
	} catch (e6) {
		DEBUG_BUILD5 && debug.warn("Error while extracting response event form XHR response", e6);
	}
};
/** @line 171 */
(n) => {
	if (v() !== e) return;
	let { error: r, virtualError: i } = n,
		s = n.xhr,
		a = s[nt];
	if (!a) return;
	let { method: o, request_headers: l } = a;
	try {
		ZM(t, s, o, l, r || i);
	} catch (c) {
		O && f.warn("Error while extracting response event form XHR response", c);
	}
};
/** @line 171 */
(r) => {
	if (rI() !== e) return;
	let { error: n, virtualError: i } = r,
		a = r.xhr,
		o = a[cC];
	if (!o) return;
	let { method: s, request_headers: l } = o;
	try {
		!(function (e, t, r, n, i) {
			if (g1(e, t.status, t.responseURL)) {
				let e,
					a,
					o,
					s = g3();
				if (!1 !== s.cookies)
					try {
						let e =
							t.getResponseHeader("Set-Cookie") || t.getResponseHeader("set-cookie") || void 0;
						e && (a = oX(e, s.cookies, "set-cookie"));
					} catch {}
				if (!1 !== s.responseHeaders)
					try {
						let e;
						o = i0(
							(e = t.getAllResponseHeaders())
								? e.split("\r\n").reduce((e, t) => {
										let [r, n] = t.split(": ");
										return (r && n && (e[r] = n), e);
									}, {})
								: {},
							s.responseHeaders,
						);
					} catch {}
				(!1 !== s.requestHeaders && (e = i0(n, s.requestHeaders)),
					at(
						g2({
							url: t.responseURL,
							method: r,
							status: t.status,
							requestHeaders: e,
							responseHeaders: o,
							responseCookies: a,
							error: i,
							type: "xhr",
						}),
					));
			}
		})(t, a, s, l, n || i);
	} catch (e) {
		m6 && tn.warn("Error while extracting response event form XHR response", e);
	}
};
/** @line 191 */
(function g1(e, t, r) {
	var n, i;
	return (
		(n = e.failedRequestStatusCodes),
		n.some((e) => ("number" == typeof e ? e === t : t >= e[0] && t <= e[1])) &&
			((i = e.failedRequestTargets),
			i.some((e) => ("string" == typeof e ? r.includes(e) : e.test(r)))) &&
			!oE(r, rI())
	);
});
/** @line 200 */
(function _createEvent(data) {
	const client = getClient();
	const virtualStackTrace =
		client && data.error && data.error instanceof Error ? data.error.stack : void 0;
	const stack =
		virtualStackTrace && client ? client.getOptions().stackParser(virtualStackTrace, 0, 1) : void 0;
	const message = `HTTP Client Error with status code: ${data.status}`;
	const event = {
		message,
		exception: {
			values: [
				{
					type: "Error",
					value: message,
					stacktrace: stack ? { frames: stack } : void 0,
				},
			],
		},
		request: {
			url: data.url,
			method: data.method,
			headers: data.requestHeaders,
			cookies: data.requestCookies,
		},
		contexts: {
			response: {
				status_code: data.status,
				headers: data.responseHeaders,
				cookies: data.responseCookies,
				body_size: _getResponseSizeFromHeaders(data.responseHeaders),
			},
		},
	};
	addExceptionMechanism(event, {
		type: `auto.http.client.${data.type}`,
		handled: false,
	});
	return event;
});
/** @line 200 */
(function eT(e) {
	let t = v(),
		n = t && e.error && e.error instanceof Error ? e.error.stack : void 0,
		r = n && t ? t.getOptions().stackParser(n, 0, 1) : void 0,
		i = `HTTP Client Error with status code: ${e.status}`,
		s = {
			message: i,
			exception: { values: [{ type: "Error", value: i, stacktrace: r ? { frames: r } : void 0 }] },
			request: {
				url: e.url,
				method: e.method,
				headers: e.requestHeaders,
				cookies: e.requestCookies,
			},
			contexts: {
				response: {
					status_code: e.status,
					headers: e.responseHeaders,
					cookies: e.responseCookies,
					body_size: eP(e.responseHeaders),
				},
			},
		};
	return (ot(s, { type: `auto.http.client.${e.type}`, handled: !1 }), s);
});
/** @line 200 */
(function g2(e) {
	let t = rI(),
		r = t && e.error && e.error instanceof Error ? e.error.stack : void 0,
		n = r && t ? t.getOptions().stackParser(r, 0, 1) : void 0,
		i = `HTTP Client Error with status code: ${e.status}`,
		a = {
			message: i,
			exception: { values: [{ type: "Error", value: i, stacktrace: n ? { frames: n } : void 0 }] },
			request: {
				url: e.url,
				method: e.method,
				headers: e.requestHeaders,
				cookies: e.requestCookies,
			},
			contexts: {
				response: {
					status_code: e.status,
					headers: e.responseHeaders,
					cookies: e.responseCookies,
					body_size: (function (e) {
						if (e) {
							let t = e["Content-Length"] || e["content-length"];
							if (t) return parseInt(t, 10);
						}
					})(e.responseHeaders),
				},
			},
		};
	return (t0(a, { type: `auto.http.client.${e.type}`, handled: !1 }), a);
});
/** @line 231 */
(function _getRequest(requestInfo, requestInit) {
	if (!requestInit && requestInfo instanceof Request) return requestInfo;
	if (requestInfo instanceof Request && requestInfo.bodyUsed) return requestInfo;
	return new Request(requestInfo, requestInit);
});
/** @line 236 */
(function _getDataCollectionSettings() {
	const client = getClient();
	if (!client)
		return {
			cookies: false,
			requestHeaders: false,
			responseHeaders: false,
		};
	const { cookies, httpHeaders } = client.getDataCollectionOptions();
	return {
		cookies,
		requestHeaders: httpHeaders.request,
		responseHeaders: httpHeaders.response,
	};
});
/** @line 236 */
(function tT() {
	let e = v();
	if (!e) return { cookies: !1, requestHeaders: !1, responseHeaders: !1 };
	let { cookies: t, httpHeaders: n } = e.getDataCollectionOptions();
	return { cookies: t, requestHeaders: n.request, responseHeaders: n.response };
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/httpcontext.js
 * @license MIT
 */
/** @line 8 */
() => {
	return {
		name: "HttpContext",
		preprocessEvent(event, _hint, client) {
			if (!WINDOW3.navigator && !WINDOW3.location && !WINDOW3.document) return;
			const { url, headers: collectedHeaders } = getHttpRequestData(client);
			const behavior = client.getDataCollectionOptions().httpHeaders.request;
			const userHeaders = Object.entries(event.request?.headers ?? {}).filter(
				([key]) => !(key in collectedHeaders),
			);
			const headers = {
				...filterKeyValueData(collectedHeaders, behavior),
				...Object.fromEntries(userHeaders),
			};
			event.request = {
				url: filterCollectedUrl(url, client),
				...event.request,
				...(Object.keys(headers).length > 0 ? { headers } : { headers: void 0 }),
			};
		},
		processSpan(span, client) {
			if (!WINDOW3.navigator && !WINDOW3.location && !WINDOW3.document) return;
			const reqData = getHttpRequestData(client);
			const headers = filterKeyValueData(
				reqData.headers,
				client.getDataCollectionOptions().httpHeaders.request,
			);
			const referer = headers["Referer"];
			const { hostname, protocol } = WINDOW3.location || {};
			safeSetSpanJSONAttributes(span, {
				[s_]: headers["User-Agent"],
				[Ib]:
					protocol === "file:" ||
					hostname === "localhost" ||
					hostname === "127.0.0.1" ||
					hostname === "[::1]" ||
					!!hostname?.endsWith(".localhost"),
				...(span.is_segment && {
					[Fy]: span.attributes?.[Vb] !== "http.client" ? filterCollectedUrl(reqData.url) : void 0,
					[`${bl}.referer`]: referer ? [referer] : void 0,
				}),
			});
		},
	};
};
/** @line 8 */
() => ({
	name: "HttpContext",
	preprocessEvent(e, t, n) {
		if (!T.navigator && !T.location && !T.document) return;
		let { url: r, headers: i } = Ei(n),
			s = n.getDataCollectionOptions().httpHeaders.request,
			a = Object.entries(e.request?.headers ?? {}).filter(([l]) => !(l in i)),
			o = { ...Dt(i, s), ...Object.fromEntries(a) };
		e.request = {
			url: oe(r, n),
			...e.request,
			...(Object.keys(o).length > 0 ? { headers: o } : { headers: void 0 }),
		};
	},
	processSpan(e, t) {
		if (!T.navigator && !T.location && !T.document) return;
		let n = Ei(t),
			r = Dt(n.headers, t.getDataCollectionOptions().httpHeaders.request),
			i = r.Referer,
			{ hostname: s, protocol: a } = T.location || {};
		Pt(e, {
			[Ha]: r["User-Agent"],
			[mp]:
				a === "file:" ||
				s === "localhost" ||
				s === "127.0.0.1" ||
				s === "[::1]" ||
				!!s?.endsWith(".localhost"),
			...(e.is_segment && {
				[ke]: e.attributes?.[G] !== "http.client" ? oe(n.url) : void 0,
				[`${vf}.referer`]: i ? [i] : void 0,
			}),
		});
	},
});
/** @line 11 */
({
	method(event, _hint, client) {
		if (!WINDOW3.navigator && !WINDOW3.location && !WINDOW3.document) return;
		const { url, headers: collectedHeaders } = getHttpRequestData(client);
		const behavior = client.getDataCollectionOptions().httpHeaders.request;
		const userHeaders = Object.entries(event.request?.headers ?? {}).filter(
			([key]) => !(key in collectedHeaders),
		);
		const headers = {
			...filterKeyValueData(collectedHeaders, behavior),
			...Object.fromEntries(userHeaders),
		};
		event.request = {
			url: filterCollectedUrl(url, client),
			...event.request,
			...(Object.keys(headers).length > 0 ? { headers } : { headers: void 0 }),
		};
	},
});
/** @line 11 */
({
	method(e, t, n) {
		if (!T.navigator && !T.location && !T.document) return;
		let { url: r, headers: i } = Ei(n),
			s = n.getDataCollectionOptions().httpHeaders.request,
			a = Object.entries(e.request?.headers ?? {}).filter(([l]) => !(l in i)),
			o = { ...Dt(i, s), ...Object.fromEntries(a) };
		e.request = {
			url: oe(r, n),
			...e.request,
			...(Object.keys(o).length > 0 ? { headers: o } : { headers: void 0 }),
		};
	},
});
/** @line 26 */
({
	method(span, client) {
		if (!WINDOW3.navigator && !WINDOW3.location && !WINDOW3.document) return;
		const reqData = getHttpRequestData(client);
		const headers = filterKeyValueData(
			reqData.headers,
			client.getDataCollectionOptions().httpHeaders.request,
		);
		const referer = headers["Referer"];
		const { hostname, protocol } = WINDOW3.location || {};
		safeSetSpanJSONAttributes(span, {
			[s_]: headers["User-Agent"],
			[Ib]:
				protocol === "file:" ||
				hostname === "localhost" ||
				hostname === "127.0.0.1" ||
				hostname === "[::1]" ||
				!!hostname?.endsWith(".localhost"),
			...(span.is_segment && {
				[Fy]: span.attributes?.[Vb] !== "http.client" ? filterCollectedUrl(reqData.url) : void 0,
				[`${bl}.referer`]: referer ? [referer] : void 0,
			}),
		});
	},
});
/** @line 26 */
({
	method(e, t) {
		if (!T.navigator && !T.location && !T.document) return;
		let n = Ei(t),
			r = Dt(n.headers, t.getDataCollectionOptions().httpHeaders.request),
			i = r.Referer,
			{ hostname: s, protocol: a } = T.location || {};
		Pt(e, {
			[Ha]: r["User-Agent"],
			[mp]:
				a === "file:" ||
				s === "localhost" ||
				s === "127.0.0.1" ||
				s === "[::1]" ||
				!!s?.endsWith(".localhost"),
			...(e.is_segment && {
				[ke]: e.attributes?.[G] !== "http.client" ? oe(n.url) : void 0,
				[`${vf}.referer`]: i ? [i] : void 0,
			}),
		});
	},
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/linkedTraces.js
 * @license MIT
 */
/** @line 5 */
(options = {}) => {
	const { storage = "in-memory", consistentTraceSampling = false } = options;
	return {
		name: "LinkedTraces",
		setup(client) {
			if (isBotUserAgent()) return;
			linkTraces(client, {
				linkPreviousTrace: storage,
				consistentTraceSampling,
			});
		},
	};
};
/** @line 5 */
(e = {}) => {
	let { storage: t = "in-memory", consistentTraceSampling: n = !1 } = e;
	return {
		name: "LinkedTraces",
		setup(r) {
			ze() || _T(r, { linkPreviousTrace: t, consistentTraceSampling: n });
		},
	};
};
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/linkederrors.js
 * @license MIT
 */
/** @line 7 */
(options = {}) => {
	const limit = options.limit || DEFAULT_LIMIT2;
	const key = options.key || DEFAULT_KEY;
	return {
		name: INTEGRATION_NAME13,
		preprocessEvent(event, hint, client) {
			const options2 = client.getOptions();
			applyAggregateErrorsToEvent(
				exceptionFromError2,
				options2.stackParser,
				key,
				limit,
				event,
				hint,
			);
		},
	};
};
/** @line 7 */
(e = {}) => {
	let t = e.limit || HM,
		n = e.key || BM;
	return {
		name: GM,
		preprocessEvent(r, i, s) {
			let a = s.getOptions();
			ty(Wi, a.stackParser, n, t, r, i);
		},
	};
};
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/reportingobserver.js
 * @license MIT
 */
/** @line 15 */
(options = {}) => {
	const types = options.types || ["crash", "deprecation", "intervention"];
	function handler(reports) {
		if (!SETUP_CLIENTS2.has(getClient())) return;
		for (const report of reports)
			withScope((scope) => {
				scope.setExtra("url", report.url);
				const label = `ReportingObserver [${report.type}]`;
				let details = "No details available";
				if (report.body) {
					const plainBody = {};
					for (const prop in report.body) plainBody[prop] = report.body[prop];
					scope.setExtra("body", plainBody);
					if (report.type === "crash") {
						const body = report.body;
						details = [body.crashId || "", body.reason || ""].join(" ").trim() || details;
					} else details = report.body.message || details;
				}
				captureMessage(`${label}: ${details}`);
			});
	}
	return {
		name: INTEGRATION_NAME14,
		setupOnce() {
			if (!supportsReportingObserver()) return;
			new WINDOW6.ReportingObserver(handler, {
				buffered: true,
				types,
			}).observe();
		},
		setup(client) {
			SETUP_CLIENTS2.set(client, true);
		},
	};
};
/** @line 15 */
(e = {}) => {
	let t = e.types || ["crash", "deprecation", "intervention"];
	function n(r) {
		if (K0.has(v()))
			for (let i of r)
				De((s) => {
					s.setExtra("url", i.url);
					let a = `ReportingObserver [${i.type}]`,
						o = "No details available";
					if (i.body) {
						let l = {};
						for (let c in i.body) l[c] = i.body[c];
						if ((s.setExtra("body", l), i.type === "crash")) {
							let c = i.body;
							o = [c.crashId || "", c.reason || ""].join(" ").trim() || o;
						} else o = i.body.message || o;
					}
					Zr(`${a}: ${o}`);
				});
	}
	return {
		name: KM,
		setupOnce() {
			VM() && new $0.ReportingObserver(n, { buffered: !0, types: t }).observe();
		},
		setup(r) {
			K0.set(r, !0);
		},
	};
};
/** @line 15 */
(e = {}) => {
	let t = e.types || ["crash", "deprecation", "intervention"];
	function r(e) {
		if (gX.has(rI()))
			for (let t of e)
				rx((e) => {
					e.setExtra("url", t.url);
					let r = `ReportingObserver [${t.type}]`,
						n = "No details available";
					if (t.body) {
						let r = {};
						for (let e in t.body) r[e] = t.body[e];
						if ((e.setExtra("body", r), "crash" === t.type)) {
							let e = t.body;
							n = [e.crashId || "", e.reason || ""].join(" ").trim() || n;
						} else n = t.body.message || n;
					}
					ae(`${r}: ${n}`);
				});
	}
	return {
		name: "ReportingObserver",
		setupOnce() {
			"ReportingObserver" in e2 &&
				new e2.ReportingObserver(r, { buffered: !0, types: t }).observe();
		},
		setup(e) {
			gX.set(e, !0);
		},
	};
};
/** @line 22 */
(function handler(reports) {
	if (!SETUP_CLIENTS2.has(getClient())) return;
	for (const report of reports)
		withScope((scope) => {
			scope.setExtra("url", report.url);
			const label = `ReportingObserver [${report.type}]`;
			let details = "No details available";
			if (report.body) {
				const plainBody = {};
				for (const prop in report.body) plainBody[prop] = report.body[prop];
				scope.setExtra("body", plainBody);
				if (report.type === "crash") {
					const body = report.body;
					details = [body.crashId || "", body.reason || ""].join(" ").trim() || details;
				} else details = report.body.message || details;
			}
			captureMessage(`${label}: ${details}`);
		});
});
/** @line 22 */
(function n(r) {
	if (K0.has(v()))
		for (let i of r)
			De((s) => {
				s.setExtra("url", i.url);
				let a = `ReportingObserver [${i.type}]`,
					o = "No details available";
				if (i.body) {
					let l = {};
					for (let c in i.body) l[c] = i.body[c];
					if ((s.setExtra("body", l), i.type === "crash")) {
						let c = i.body;
						o = [c.crashId || "", c.reason || ""].join(" ").trim() || o;
					} else o = i.body.message || o;
				}
				Zr(`${a}: ${o}`);
			});
});
/** @line 22 */
(function r(e) {
	if (gX.has(rI()))
		for (let t of e)
			rx((e) => {
				e.setExtra("url", t.url);
				let r = `ReportingObserver [${t.type}]`,
					n = "No details available";
				if (t.body) {
					let r = {};
					for (let e in t.body) r[e] = t.body[e];
					if ((e.setExtra("body", r), "crash" === t.type)) {
						let e = t.body;
						n = [e.crashId || "", e.reason || ""].join(" ").trim() || n;
					} else n = t.body.message || n;
				}
				ae(`${r}: ${n}`);
			});
});
/** @line 24 */
(scope) => {
	scope.setExtra("url", report.url);
	const label = `ReportingObserver [${report.type}]`;
	let details = "No details available";
	if (report.body) {
		const plainBody = {};
		for (const prop in report.body) plainBody[prop] = report.body[prop];
		scope.setExtra("body", plainBody);
		if (report.type === "crash") {
			const body = report.body;
			details = [body.crashId || "", body.reason || ""].join(" ").trim() || details;
		} else details = report.body.message || details;
	}
	captureMessage(`${label}: ${details}`);
};
/** @line 24 */
(s) => {
	s.setExtra("url", i.url);
	let a = `ReportingObserver [${i.type}]`,
		o = "No details available";
	if (i.body) {
		let l = {};
		for (let c in i.body) l[c] = i.body[c];
		if ((s.setExtra("body", l), i.type === "crash")) {
			let c = i.body;
			o = [c.crashId || "", c.reason || ""].join(" ").trim() || o;
		} else o = i.body.message || o;
	}
	Zr(`${a}: ${o}`);
};
/** @line 24 */
(e) => {
	e.setExtra("url", t.url);
	let r = `ReportingObserver [${t.type}]`,
		n = "No details available";
	if (t.body) {
		let r = {};
		for (let e in t.body) r[e] = t.body[e];
		if ((e.setExtra("body", r), "crash" === t.type)) {
			let e = t.body;
			n = [e.crashId || "", e.reason || ""].join(" ").trim() || n;
		} else n = t.body.message || n;
	}
	ae(`${r}: ${n}`);
};
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/spotlight.js
 * @license MIT
 */
/** @line 15 */
(options = {}) => {
	const sidecarUrl = options.sidecarUrl || "http://localhost:8969/stream";
	return {
		name: INTEGRATION_NAME22,
		setup: () => {
			DEBUG_BUILD5 && debug.log("Using Sidecar URL", sidecarUrl);
		},
		beforeSetup(client) {
			const opts = client.getOptions();
			opts.ignoreSpans = [...(opts.ignoreSpans || []), ...SPOTLIGHT_IGNORE_SPANS];
		},
		afterAllSetup: (client) => {
			setupSidecarForwarding(client, sidecarUrl);
		},
	};
};
/** @line 15 */
(e = {}) => {
	let t = e.sidecarUrl || "http://localhost:8969/stream";
	return {
		name: "SpotlightBrowser",
		setup: () => {
			m6 && tn.log("Using Sidecar URL", t);
		},
		beforeSetup(e) {
			let t = e.getOptions();
			t.ignoreSpans = [...(t.ignoreSpans || []), ...yK];
		},
		afterAllSetup: (e) => {
			let r, n;
			((r = cT("fetch")),
				(n = 0),
				e.on("beforeEnvelope", (e) => {
					if (n > 3) {
						m6 &&
							tn.warn(
								"[Spotlight] Disabled Sentry -> Spotlight integration due to too many failed requests:",
								n,
							);
						return;
					}
					r(t, {
						method: "POST",
						body: n7(e),
						headers: { "Content-Type": "application/x-sentry-envelope" },
						mode: "cors",
					}).then(
						(e) => {
							e.status >= 200 && e.status < 400 && (n = 0);
						},
						(e) => {
							(n++,
								m6 &&
									tn.error(
										"Sentry SDK can't connect to Sidecar is it running? See: https://spotlightjs.com/sidecar/npx/",
										e,
									));
						},
					);
				}));
		},
	};
};
/** @line 26 */
(e) => {
	let r, n;
	((r = cT("fetch")),
		(n = 0),
		e.on("beforeEnvelope", (e) => {
			if (n > 3) {
				m6 &&
					tn.warn(
						"[Spotlight] Disabled Sentry -> Spotlight integration due to too many failed requests:",
						n,
					);
				return;
			}
			r(t, {
				method: "POST",
				body: n7(e),
				headers: { "Content-Type": "application/x-sentry-envelope" },
				mode: "cors",
			}).then(
				(e) => {
					e.status >= 200 && e.status < 400 && (n = 0);
				},
				(e) => {
					(n++,
						m6 &&
							tn.error(
								"Sentry SDK can't connect to Sidecar is it running? See: https://spotlightjs.com/sidecar/npx/",
								e,
							));
				},
			);
		}));
};
/** @line 31 */
(function setupSidecarForwarding(client, sidecarUrl) {
	const makeFetch = getNativeImplementation("fetch");
	let failCount = 0;
	client.on("beforeEnvelope", (envelope) => {
		if (failCount > 3) {
			DEBUG_BUILD5 &&
				debug.warn(
					"[Spotlight] Disabled Sentry -> Spotlight integration due to too many failed requests:",
					failCount,
				);
			return;
		}
		makeFetch(sidecarUrl, {
			method: "POST",
			body: serializeEnvelope(envelope),
			headers: { "Content-Type": "application/x-sentry-envelope" },
			mode: "cors",
		}).then(
			(res) => {
				if (res.status >= 200 && res.status < 400) failCount = 0;
			},
			(err) => {
				failCount++;
				DEBUG_BUILD5 &&
					debug.error(
						"Sentry SDK can't connect to Sidecar is it running? See: https://spotlightjs.com/sidecar/npx/",
						err,
					);
			},
		);
	});
});
/** @line 31 */
(function pD(e, t) {
	let n = vi("fetch"),
		r = 0;
	e.on("beforeEnvelope", (i) => {
		if (r > 3) {
			O &&
				f.warn(
					"[Spotlight] Disabled Sentry -> Spotlight integration due to too many failed requests:",
					r,
				);
			return;
		}
		n(t, {
			method: "POST",
			body: Pn(i),
			headers: { "Content-Type": "application/x-sentry-envelope" },
			mode: "cors",
		}).then(
			(s) => {
				s.status >= 200 && s.status < 400 && (r = 0);
			},
			(s) => {
				(r++,
					O &&
						f.error(
							"Sentry SDK can't connect to Sidecar is it running? See: https://spotlightjs.com/sidecar/npx/",
							s,
						));
			},
		);
	});
});
/** @line 34 */
(envelope) => {
	if (failCount > 3) {
		DEBUG_BUILD5 &&
			debug.warn(
				"[Spotlight] Disabled Sentry -> Spotlight integration due to too many failed requests:",
				failCount,
			);
		return;
	}
	makeFetch(sidecarUrl, {
		method: "POST",
		body: serializeEnvelope(envelope),
		headers: { "Content-Type": "application/x-sentry-envelope" },
		mode: "cors",
	}).then(
		(res) => {
			if (res.status >= 200 && res.status < 400) failCount = 0;
		},
		(err) => {
			failCount++;
			DEBUG_BUILD5 &&
				debug.error(
					"Sentry SDK can't connect to Sidecar is it running? See: https://spotlightjs.com/sidecar/npx/",
					err,
				);
		},
	);
};
/** @line 34 */
(i) => {
	if (r > 3) {
		O &&
			f.warn(
				"[Spotlight] Disabled Sentry -> Spotlight integration due to too many failed requests:",
				r,
			);
		return;
	}
	n(t, {
		method: "POST",
		body: Pn(i),
		headers: { "Content-Type": "application/x-sentry-envelope" },
		mode: "cors",
	}).then(
		(s) => {
			s.status >= 200 && s.status < 400 && (r = 0);
		},
		(s) => {
			(r++,
				O &&
					f.error(
						"Sentry SDK can't connect to Sidecar is it running? See: https://spotlightjs.com/sidecar/npx/",
						s,
					));
		},
	);
};
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/view-hierarchy.js
 * @license MIT
 */
/** @line 8 */
(options = {}) => {
	const skipHtmlTags = ["script"];
	function walk(element, windows, depth = 0) {
		if (!element) return;
		const children =
			"shadowRoot" in element && element.shadowRoot
				? element.shadowRoot.children
				: element.children;
		for (const child of children) {
			if (!(child instanceof HTMLElement)) continue;
			const componentName = getComponentName(child, 1) || void 0;
			const tagName = child.tagName.toLowerCase();
			if (skipHtmlTags.includes(tagName)) continue;
			const result =
				options.onElement?.({
					element: child,
					componentName,
					tagName,
					depth,
				}) || {};
			if (result === "skip") continue;
			if (result === "children") {
				walk(child, windows, depth + 1);
				continue;
			}
			const { x: x4, y: y3, width, height } = child.getBoundingClientRect();
			const window2 = {
				identifier: child.id || void 0,
				type: componentName || tagName,
				visible: true,
				alpha: 1,
				height,
				width,
				x: x4,
				y: y3,
				...result,
			};
			window2.children = [];
			walk(child, window2.children, depth + 1);
			windows.push(window2);
		}
	}
	return {
		name: "ViewHierarchy",
		processEvent: (event, hint) => {
			if (event.type !== void 0 || options.shouldAttach?.(event, hint) === false) return event;
			const root = {
				rendering_system: "DOM",
				positioning: "absolute",
				windows: [],
			};
			walk(options.rootElement?.() || WINDOW3.document.body, root.windows);
			const attachment = {
				filename: "view-hierarchy.json",
				attachmentType: "event.view_hierarchy",
				contentType: "application/json",
				data: JSON.stringify(root),
			};
			hint.attachments = hint.attachments || [];
			hint.attachments.push(attachment);
			return event;
		},
	};
};
/** @line 8 */
(e = {}) => {
	let t = ["script"];
	function n(r, i, s = 0) {
		if (!r) return;
		let a = "shadowRoot" in r && r.shadowRoot ? r.shadowRoot.children : r.children;
		for (let o of a) {
			if (!(o instanceof HTMLElement)) continue;
			let l = Bt(o, 1) || void 0,
				c = o.tagName.toLowerCase();
			if (t.includes(c)) continue;
			let p = e.onElement?.({ element: o, componentName: l, tagName: c, depth: s }) || {};
			if (p === "skip") continue;
			if (p === "children") {
				n(o, i, s + 1);
				continue;
			}
			let { x: u, y: d, width: m, height: g } = o.getBoundingClientRect(),
				_ = {
					identifier: o.id || void 0,
					type: l || c,
					visible: !0,
					alpha: 1,
					height: g,
					width: m,
					x: u,
					y: d,
					...p,
				};
			((_.children = []), n(o, _.children, s + 1), i.push(_));
		}
	}
	return {
		name: "ViewHierarchy",
		processEvent: (r, i) => {
			if (r.type !== void 0 || e.shouldAttach?.(r, i) === !1) return r;
			let s = { rendering_system: "DOM", positioning: "absolute", windows: [] };
			n(e.rootElement?.() || T.document.body, s.windows);
			let a = {
				filename: "view-hierarchy.json",
				attachmentType: "event.view_hierarchy",
				contentType: "application/json",
				data: JSON.stringify(s),
			};
			return ((i.attachments = i.attachments || []), i.attachments.push(a), r);
		},
	};
};
/** @line 8 */
(e = {}) => {
	let t = ["script"];
	return {
		name: "ViewHierarchy",
		processEvent: (r, n) => {
			if (void 0 !== r.type || e.shouldAttach?.(r, n) === !1) return r;
			let i = { rendering_system: "DOM", positioning: "absolute", windows: [] };
			!(function r(n, i, a = 0) {
				if (n)
					for (let o of "shadowRoot" in n && n.shadowRoot ? n.shadowRoot.children : n.children) {
						if (!(o instanceof HTMLElement)) continue;
						let n = u0(o, 1) || void 0,
							s = o.tagName.toLowerCase();
						if (t.includes(s)) continue;
						let l = e.onElement?.({ element: o, componentName: n, tagName: s, depth: a }) || {};
						if ("skip" === l) continue;
						if ("children" === l) {
							r(o, i, a + 1);
							continue;
						}
						let { x: u, y: c, width: d, height: p } = o.getBoundingClientRect(),
							f = {
								identifier: o.id || void 0,
								type: n || s,
								visible: !0,
								alpha: 1,
								height: p,
								width: d,
								x: u,
								y: c,
								...l,
							};
						((f.children = []), r(o, f.children, a + 1), i.push(f));
					}
			})(e.rootElement?.() || c$.document.body, i.windows);
			let a = {
				filename: "view-hierarchy.json",
				attachmentType: "event.view_hierarchy",
				contentType: "application/json",
				data: JSON.stringify(i),
			};
			return ((n.attachments = n.attachments || []), n.attachments.push(a), r);
		},
	};
};
/** @line 8 */
(function r(n, i, a = 0) {
	if (n)
		for (let o of "shadowRoot" in n && n.shadowRoot ? n.shadowRoot.children : n.children) {
			if (!(o instanceof HTMLElement)) continue;
			let n = u0(o, 1) || void 0,
				s = o.tagName.toLowerCase();
			if (t.includes(s)) continue;
			let l = e.onElement?.({ element: o, componentName: n, tagName: s, depth: a }) || {};
			if ("skip" === l) continue;
			if ("children" === l) {
				r(o, i, a + 1);
				continue;
			}
			let { x: u, y: c, width: d, height: p } = o.getBoundingClientRect(),
				f = {
					identifier: o.id || void 0,
					type: n || s,
					visible: !0,
					alpha: 1,
					height: p,
					width: d,
					x: u,
					y: c,
					...l,
				};
			((f.children = []), r(o, f.children, a + 1), i.push(f));
		}
});
/** @line 11 */
(function walk(element, windows, depth = 0) {
	if (!element) return;
	const children =
		"shadowRoot" in element && element.shadowRoot ? element.shadowRoot.children : element.children;
	for (const child of children) {
		if (!(child instanceof HTMLElement)) continue;
		const componentName = getComponentName(child, 1) || void 0;
		const tagName = child.tagName.toLowerCase();
		if (skipHtmlTags.includes(tagName)) continue;
		const result =
			options.onElement?.({
				element: child,
				componentName,
				tagName,
				depth,
			}) || {};
		if (result === "skip") continue;
		if (result === "children") {
			walk(child, windows, depth + 1);
			continue;
		}
		const { x: x4, y: y3, width, height } = child.getBoundingClientRect();
		const window2 = {
			identifier: child.id || void 0,
			type: componentName || tagName,
			visible: true,
			alpha: 1,
			height,
			width,
			x: x4,
			y: y3,
			...result,
		};
		window2.children = [];
		walk(child, window2.children, depth + 1);
		windows.push(window2);
	}
});
/** @line 11 */
(function n(r, i, s = 0) {
	if (!r) return;
	let a = "shadowRoot" in r && r.shadowRoot ? r.shadowRoot.children : r.children;
	for (let o of a) {
		if (!(o instanceof HTMLElement)) continue;
		let l = Bt(o, 1) || void 0,
			c = o.tagName.toLowerCase();
		if (t.includes(c)) continue;
		let p = e.onElement?.({ element: o, componentName: l, tagName: c, depth: s }) || {};
		if (p === "skip") continue;
		if (p === "children") {
			n(o, i, s + 1);
			continue;
		}
		let { x: u, y: d, width: m, height: g } = o.getBoundingClientRect(),
			_ = {
				identifier: o.id || void 0,
				type: l || c,
				visible: !0,
				alpha: 1,
				height: g,
				width: m,
				x: u,
				y: d,
				...p,
			};
		((_.children = []), n(o, _.children, s + 1), i.push(_));
	}
});
/** @line 49 */
(event, hint) => {
	if (event.type !== void 0 || options.shouldAttach?.(event, hint) === false) return event;
	const root = {
		rendering_system: "DOM",
		positioning: "absolute",
		windows: [],
	};
	walk(options.rootElement?.() || WINDOW3.document.body, root.windows);
	const attachment = {
		filename: "view-hierarchy.json",
		attachmentType: "event.view_hierarchy",
		contentType: "application/json",
		data: JSON.stringify(root),
	};
	hint.attachments = hint.attachments || [];
	hint.attachments.push(attachment);
	return event;
};
/** @line 49 */
(r, i) => {
	if (r.type !== void 0 || e.shouldAttach?.(r, i) === !1) return r;
	let s = { rendering_system: "DOM", positioning: "absolute", windows: [] };
	n(e.rootElement?.() || T.document.body, s.windows);
	let a = {
		filename: "view-hierarchy.json",
		attachmentType: "event.view_hierarchy",
		contentType: "application/json",
		data: JSON.stringify(s),
	};
	return ((i.attachments = i.attachments || []), i.attachments.push(a), r);
};
/** @line 49 */
(r, n) => {
	if (void 0 !== r.type || e.shouldAttach?.(r, n) === !1) return r;
	let i = { rendering_system: "DOM", positioning: "absolute", windows: [] };
	!(function r(n, i, a = 0) {
		if (n)
			for (let o of "shadowRoot" in n && n.shadowRoot ? n.shadowRoot.children : n.children) {
				if (!(o instanceof HTMLElement)) continue;
				let n = u0(o, 1) || void 0,
					s = o.tagName.toLowerCase();
				if (t.includes(s)) continue;
				let l = e.onElement?.({ element: o, componentName: n, tagName: s, depth: a }) || {};
				if ("skip" === l) continue;
				if ("children" === l) {
					r(o, i, a + 1);
					continue;
				}
				let { x: u, y: c, width: d, height: p } = o.getBoundingClientRect(),
					f = {
						identifier: o.id || void 0,
						type: n || s,
						visible: !0,
						alpha: 1,
						height: p,
						width: d,
						x: u,
						y: c,
						...l,
					};
				((f.children = []), r(o, f.children, a + 1), i.push(f));
			}
	})(e.rootElement?.() || c$.document.body, i.windows);
	let a = {
		filename: "view-hierarchy.json",
		attachmentType: "event.view_hierarchy",
		contentType: "application/json",
		data: JSON.stringify(i),
	};
	return ((n.attachments = n.attachments || []), n.attachments.push(a), r);
};
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/webVitals.js
 * @license MIT
 */
/** @line 12 */
(options = {}) => {
	const { ignore = [], softNavigations = true, bfcacheNavigations = true } = options;
	const ignored = new Set(ignore);
	return {
		name: WEB_VITALS_INTEGRATION_NAME,
		setup(client) {
			const spanStreamingEnabled = hasSpanStreamingEnabled(client);
			const reportSoftNavs = softNavigations && spanStreamingEnabled && supportsSoftNavigations();
			const reportBfcache = bfcacheNavigations && spanStreamingEnabled;
			const perNavigation = reportSoftNavs || reportBfcache;
			if (reportSoftNavs) {
				enableSoftNavigationReporting();
				startSoftNavigationCorrelation(client);
			}
			if (reportBfcache) enableBfcacheReporting();
			const trackClsOnPageloadSpan = !spanStreamingEnabled && !ignored.has("cls");
			const trackLcpOnPageloadSpan = !spanStreamingEnabled && !ignored.has("lcp");
			const finalizeWebVitals = startTrackingWebVitals({
				trackCls: trackClsOnPageloadSpan,
				trackLcp: trackLcpOnPageloadSpan,
				client,
			});
			const pageloadSpans = /* @__PURE__ */ new WeakSet();
			client.on("afterStartPageLoadSpan", (span) => {
				pageloadSpans.add(span);
			});
			client.on("spanEnd", (span) => {
				if (!pageloadSpans.delete(span)) return;
				finalizeWebVitals();
				addWebVitalsToSpan(span, {
					recordClsOnPageloadSpan: trackClsOnPageloadSpan,
					recordLcpOnPageloadSpan: trackLcpOnPageloadSpan,
					spanStreamingEnabled,
				});
			});
			if (spanStreamingEnabled) {
				if (!ignored.has("lcp")) trackLcpAsSpan(client, perNavigation);
				if (!ignored.has("cls")) trackClsAsSpan(client, perNavigation);
			}
			if (!ignored.has("inp")) trackInpAsSpan(client, perNavigation);
		},
		afterAllSetup() {
			if (!ignored.has("inp")) registerInpInteractionListener();
		},
	};
};
/** @line 12 */
(e = {}) => {
	let { ignore: t = [], softNavigations: n = !0, bfcacheNavigations: r = !0 } = e,
		i = new Set(t);
	return {
		name: TP,
		setup(s) {
			let a = ne(s),
				o = n && a && Dl(),
				l = r && a,
				c = o || l;
			(o && (Ad(), Nd(s)), l && Rd());
			let p = !a && !i.has("cls"),
				u = !a && !i.has("lcp"),
				d = qd({ trackCls: p, trackLcp: u, client: s }),
				m = new WeakSet();
			(s.on("afterStartPageLoadSpan", (g) => {
				m.add(g);
			}),
				s.on("spanEnd", (g) => {
					m.delete(g) &&
						(d(),
						Bd(g, {
							recordClsOnPageloadSpan: p,
							recordLcpOnPageloadSpan: u,
							spanStreamingEnabled: a,
						}));
				}),
				a && (i.has("lcp") || jd(s, c), i.has("cls") || Vd(s, c)),
				i.has("inp") || Kd(s, c));
		},
		afterAllSetup() {
			i.has("inp") || Fd();
		},
	};
};
/** @line 17 */
({
	method(client) {
		const spanStreamingEnabled = hasSpanStreamingEnabled(client);
		const reportSoftNavs = softNavigations && spanStreamingEnabled && supportsSoftNavigations();
		const reportBfcache = bfcacheNavigations && spanStreamingEnabled;
		const perNavigation = reportSoftNavs || reportBfcache;
		if (reportSoftNavs) {
			enableSoftNavigationReporting();
			startSoftNavigationCorrelation(client);
		}
		if (reportBfcache) enableBfcacheReporting();
		const trackClsOnPageloadSpan = !spanStreamingEnabled && !ignored.has("cls");
		const trackLcpOnPageloadSpan = !spanStreamingEnabled && !ignored.has("lcp");
		const finalizeWebVitals = startTrackingWebVitals({
			trackCls: trackClsOnPageloadSpan,
			trackLcp: trackLcpOnPageloadSpan,
			client,
		});
		const pageloadSpans = /* @__PURE__ */ new WeakSet();
		client.on("afterStartPageLoadSpan", (span) => {
			pageloadSpans.add(span);
		});
		client.on("spanEnd", (span) => {
			if (!pageloadSpans.delete(span)) return;
			finalizeWebVitals();
			addWebVitalsToSpan(span, {
				recordClsOnPageloadSpan: trackClsOnPageloadSpan,
				recordLcpOnPageloadSpan: trackLcpOnPageloadSpan,
				spanStreamingEnabled,
			});
		});
		if (spanStreamingEnabled) {
			if (!ignored.has("lcp")) trackLcpAsSpan(client, perNavigation);
			if (!ignored.has("cls")) trackClsAsSpan(client, perNavigation);
		}
		if (!ignored.has("inp")) trackInpAsSpan(client, perNavigation);
	},
});
/** @line 17 */
({
	method(s) {
		let a = ne(s),
			o = n && a && Dl(),
			l = r && a,
			c = o || l;
		(o && (Ad(), Nd(s)), l && Rd());
		let p = !a && !i.has("cls"),
			u = !a && !i.has("lcp"),
			d = qd({ trackCls: p, trackLcp: u, client: s }),
			m = new WeakSet();
		(s.on("afterStartPageLoadSpan", (g) => {
			m.add(g);
		}),
			s.on("spanEnd", (g) => {
				m.delete(g) &&
					(d(),
					Bd(g, {
						recordClsOnPageloadSpan: p,
						recordLcpOnPageloadSpan: u,
						spanStreamingEnabled: a,
					}));
			}),
			a && (i.has("lcp") || jd(s, c), i.has("cls") || Vd(s, c)),
			i.has("inp") || Kd(s, c));
	},
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/integrations/webWorker.js
 * @license MIT
 */
/** @line 82 */
({ worker }) => ({
	name: INTEGRATION_NAME23,
	setupOnce: () => {
		(Array.isArray(worker) ? worker : [worker]).forEach((w4) => listenForSentryMessages(w4));
	},
	addWorker: (worker2) => listenForSentryMessages(worker2),
});
/** @line 89 */
(function listenForSentryMessages(worker) {
	const forwardedErrors = [];
	worker.addEventListener("error", ({ message, filename, lineno, colno }) => {
		const index = forwardedErrors.findIndex(
			(e6) =>
				e6.message === message && e6.url === filename && e6.lineno === lineno && e6.colno === colno,
		);
		if (index !== -1) {
			forwardedErrors.splice(0, index + 1);
			ignoreNextOnErrorMatching({
				msg: message,
				url: filename,
				line: lineno,
				column: colno,
			});
		}
	});
	worker.addEventListener("message", (event) => {
		if (isSentryMessage(event.data)) {
			event.stopImmediatePropagation();
			if (event.data._sentryDebugIds) {
				DEBUG_BUILD5 && debug.log("Sentry debugId web worker message received", event.data);
				WINDOW3._sentryDebugIds = {
					...event.data._sentryDebugIds,
					...WINDOW3._sentryDebugIds,
				};
			}
			if (event.data._sentryModuleMetadata) {
				DEBUG_BUILD5 && debug.log("Sentry module metadata web worker message received", event.data);
				WINDOW3._sentryModuleMetadata = {
					...event.data._sentryModuleMetadata,
					...WINDOW3._sentryModuleMetadata,
				};
			}
			if (event.data._sentryWasmImages) {
				DEBUG_BUILD5 && debug.log("Sentry WASM images web worker message received", event.data);
				const existingImages = WINDOW3._sentryWasmImages || [];
				const newImages = event.data._sentryWasmImages.filter(
					(newImg) =>
						isPlainObject(newImg) &&
						typeof newImg.code_file === "string" &&
						!existingImages.some((existing) => existing.code_file === newImg.code_file),
				);
				WINDOW3._sentryWasmImages = [...existingImages, ...newImages];
			}
			if (event.data._sentryWorkerError) {
				DEBUG_BUILD5 &&
					debug.log("Sentry worker error message received", event.data._sentryWorkerError);
				const { kind, message, url, lineno, colno } = event.data._sentryWorkerError;
				if (kind === "error") {
					if (
						forwardedErrors.push({
							message,
							url,
							lineno,
							colno,
						}) > MAX_FORWARDED_ERRORS
					)
						forwardedErrors.shift();
				}
				handleForwardedWorkerError(event.data._sentryWorkerError);
			}
		}
	});
});
/** @line 89 */
(function JT(e) {
	let t = [];
	(e.addEventListener("error", ({ message: n, filename: r, lineno: i, colno: s }) => {
		let a = t.findIndex((o) => o.message === n && o.url === r && o.lineno === i && o.colno === s);
		a !== -1 && (t.splice(0, a + 1), Uv({ msg: n, url: r, line: i, column: s }));
	}),
		e.addEventListener("message", (n) => {
			if (_D(n.data)) {
				if (
					(n.stopImmediatePropagation(),
					n.data._sentryDebugIds &&
						(O && f.log("Sentry debugId web worker message received", n.data),
						(T._sentryDebugIds = { ...n.data._sentryDebugIds, ...T._sentryDebugIds })),
					n.data._sentryModuleMetadata &&
						(O && f.log("Sentry module metadata web worker message received", n.data),
						(T._sentryModuleMetadata = {
							...n.data._sentryModuleMetadata,
							...T._sentryModuleMetadata,
						})),
					n.data._sentryWasmImages)
				) {
					O && f.log("Sentry WASM images web worker message received", n.data);
					let r = T._sentryWasmImages || [],
						i = n.data._sentryWasmImages.filter(
							(s) =>
								Ee(s) &&
								typeof s.code_file == "string" &&
								!r.some((a) => a.code_file === s.code_file),
						);
					T._sentryWasmImages = [...r, ...i];
				}
				if (n.data._sentryWorkerError) {
					O && f.log("Sentry worker error message received", n.data._sentryWorkerError);
					let { kind: r, message: i, url: s, lineno: a, colno: o } = n.data._sentryWorkerError;
					(r === "error" && t.push({ message: i, url: s, lineno: a, colno: o }) > mD && t.shift(),
						gD(n.data._sentryWorkerError));
				}
			}
		}));
});
/** @line 91 */
({ message, filename, lineno, colno }) => {
	const index = forwardedErrors.findIndex(
		(e6) =>
			e6.message === message && e6.url === filename && e6.lineno === lineno && e6.colno === colno,
	);
	if (index !== -1) {
		forwardedErrors.splice(0, index + 1);
		ignoreNextOnErrorMatching({
			msg: message,
			url: filename,
			line: lineno,
			column: colno,
		});
	}
};
/** @line 91 */
({ message: n, filename: r, lineno: i, colno: s }) => {
	let a = t.findIndex((o) => o.message === n && o.url === r && o.lineno === i && o.colno === s);
	a !== -1 && (t.splice(0, a + 1), Uv({ msg: n, url: r, line: i, column: s }));
};
/** @line 103 */
(event) => {
	if (isSentryMessage(event.data)) {
		event.stopImmediatePropagation();
		if (event.data._sentryDebugIds) {
			DEBUG_BUILD5 && debug.log("Sentry debugId web worker message received", event.data);
			WINDOW3._sentryDebugIds = {
				...event.data._sentryDebugIds,
				...WINDOW3._sentryDebugIds,
			};
		}
		if (event.data._sentryModuleMetadata) {
			DEBUG_BUILD5 && debug.log("Sentry module metadata web worker message received", event.data);
			WINDOW3._sentryModuleMetadata = {
				...event.data._sentryModuleMetadata,
				...WINDOW3._sentryModuleMetadata,
			};
		}
		if (event.data._sentryWasmImages) {
			DEBUG_BUILD5 && debug.log("Sentry WASM images web worker message received", event.data);
			const existingImages = WINDOW3._sentryWasmImages || [];
			const newImages = event.data._sentryWasmImages.filter(
				(newImg) =>
					isPlainObject(newImg) &&
					typeof newImg.code_file === "string" &&
					!existingImages.some((existing) => existing.code_file === newImg.code_file),
			);
			WINDOW3._sentryWasmImages = [...existingImages, ...newImages];
		}
		if (event.data._sentryWorkerError) {
			DEBUG_BUILD5 &&
				debug.log("Sentry worker error message received", event.data._sentryWorkerError);
			const { kind, message, url, lineno, colno } = event.data._sentryWorkerError;
			if (kind === "error") {
				if (
					forwardedErrors.push({
						message,
						url,
						lineno,
						colno,
					}) > MAX_FORWARDED_ERRORS
				)
					forwardedErrors.shift();
			}
			handleForwardedWorkerError(event.data._sentryWorkerError);
		}
	}
};
/** @line 103 */
(n) => {
	if (_D(n.data)) {
		if (
			(n.stopImmediatePropagation(),
			n.data._sentryDebugIds &&
				(O && f.log("Sentry debugId web worker message received", n.data),
				(T._sentryDebugIds = { ...n.data._sentryDebugIds, ...T._sentryDebugIds })),
			n.data._sentryModuleMetadata &&
				(O && f.log("Sentry module metadata web worker message received", n.data),
				(T._sentryModuleMetadata = {
					...n.data._sentryModuleMetadata,
					...T._sentryModuleMetadata,
				})),
			n.data._sentryWasmImages)
		) {
			O && f.log("Sentry WASM images web worker message received", n.data);
			let r = T._sentryWasmImages || [],
				i = n.data._sentryWasmImages.filter(
					(s) =>
						Ee(s) && typeof s.code_file == "string" && !r.some((a) => a.code_file === s.code_file),
				);
			T._sentryWasmImages = [...r, ...i];
		}
		if (n.data._sentryWorkerError) {
			O && f.log("Sentry worker error message received", n.data._sentryWorkerError);
			let { kind: r, message: i, url: s, lineno: a, colno: o } = n.data._sentryWorkerError;
			(r === "error" && t.push({ message: i, url: s, lineno: a, colno: o }) > mD && t.shift(),
				gD(n.data._sentryWorkerError));
		}
	}
};
/** @line 142 */
(function handleForwardedWorkerError(workerError) {
	const { reason, kind, name, filename, url, lineno, colno, plainError, fetchStack, fetchUrlHost } =
		workerError;
	const isUnhandledRejection = kind !== "error";
	const error3 = plainError && isPlainObject(reason) ? errorFromPlain(reason) : reason;
	if (name && isError(error3) && error3.name !== name)
		addNonEnumerableProperty(error3, "name", name);
	if (fetchStack && isError(error3)) setFetchErrorStack(error3, fetchStack);
	if (fetchUrlHost && !plainError && isError(error3)) setFetchErrorUrlHost(error3, fetchUrlHost);
	const client = getClient();
	if (!client) return;
	const { stackParser, attachStacktrace } = client.getOptions();
	const event =
		isUnhandledRejection && isPrimitive(error3)
			? _eventFromRejectionWithPrimitive(error3)
			: eventFromUnknownInput2(stackParser, error3, void 0, attachStacktrace, isUnhandledRejection);
	if (!isUnhandledRejection) _enhanceEventWithInitialFrame(event, url || filename, lineno, colno);
	event.level = "error";
	if (filename)
		event.contexts = {
			...event.contexts,
			worker: { filename },
		};
	captureEvent(event, {
		originalException: error3,
		mechanism: {
			handled: false,
			type: isUnhandledRejection
				? "auto.browser.web_worker.onunhandledrejection"
				: "auto.browser.web_worker.onerror",
		},
	});
	DEBUG_BUILD5 &&
		debug.log(`Captured worker ${isUnhandledRejection ? "unhandled rejection" : "error"}`, error3);
});
/** @line 142 */
(function gD(e) {
	let {
			reason: t,
			kind: n,
			name: r,
			filename: i,
			url: s,
			lineno: a,
			colno: o,
			plainError: l,
			fetchStack: c,
			fetchUrlHost: p,
		} = e,
		u = n !== "error",
		d = l && Ee(t) ? hD(t) : t;
	(r && he(d) && d.name !== r && ye(d, "name", r),
		c && he(d) && dl(d, c),
		p && !l && he(d) && ml(d, p));
	let m = v();
	if (!m) return;
	let { stackParser: g, attachStacktrace: _ } = m.getOptions(),
		b = u && Ge(d) ? ug(d) : zi(g, d, void 0, _, u);
	(u || dg(b, s || i, a, o),
		(b.level = "error"),
		i && (b.contexts = { ...b.contexts, worker: { filename: i } }),
		Rt(b, {
			originalException: d,
			mechanism: {
				handled: !1,
				type: u
					? "auto.browser.web_worker.onunhandledrejection"
					: "auto.browser.web_worker.onerror",
			},
		}),
		O && f.log(`Captured worker ${u ? "unhandled rejection" : "error"}`, d));
});
/** @line 194 */
(function registerWebWorker({ self }) {
	Error.stackTraceLimit = 50;
	self.postMessage({
		_sentryMessage: true,
		_sentryDebugIds: self._sentryDebugIds ?? void 0,
		_sentryModuleMetadata: self._sentryModuleMetadata ?? void 0,
	});
	const forward = (serializedError) => {
		const { reason } = serializedError;
		DEBUG_BUILD5 &&
			debug.log(`[Sentry Worker] Forwarding ${serializedError.kind} to parent`, serializedError);
		postSerializedWorkerError(self, {
			...serializedError,
			filename: self.location?.href,
			name: isError(reason) ? extractType(reason) : void 0,
			fetchStack: isError(reason) ? getFetchErrorStack(reason) : void 0,
			fetchUrlHost: getFetchErrorUrlHost(reason),
		});
	};
	self.addEventListener("error", (event) => {
		const { error: error3, message, filename, lineno, colno } = event;
		forward({
			kind: "error",
			reason: error3 ?? message,
			message,
			url: filename,
			lineno,
			colno,
		});
	});
	self.addEventListener("unhandledrejection", (event) => {
		forward({
			kind: "unhandledrejection",
			reason: _getUnhandledRejectionError(event),
		});
	});
	DEBUG_BUILD5 &&
		debug.log("[Sentry Worker] Registered worker with error and unhandled rejection handling");
});
/** @line 194 */
(function ek({ self: e }) {
	((Error.stackTraceLimit = 50),
		e.postMessage({
			_sentryMessage: !0,
			_sentryDebugIds: e._sentryDebugIds ?? void 0,
			_sentryModuleMetadata: e._sentryModuleMetadata ?? void 0,
		}));
	let t = (n) => {
		let { reason: r } = n;
		(O && f.log(`[Sentry Worker] Forwarding ${n.kind} to parent`, n),
			fD(e, {
				...n,
				filename: e.location?.href,
				name: he(r) ? ig(r) : void 0,
				fetchStack: he(r) ? Hs(r) : void 0,
				fetchUrlHost: gl(r),
			}));
	};
	(e.addEventListener("error", (n) => {
		let { error: r, message: i, filename: s, lineno: a, colno: o } = n;
		t({ kind: "error", reason: r ?? i, message: i, url: s, lineno: a, colno: o });
	}),
		e.addEventListener("unhandledrejection", (n) => {
			t({ kind: "unhandledrejection", reason: pg(n) });
		}),
		O && f.log("[Sentry Worker] Registered worker with error and unhandled rejection handling"));
});
/** @line 194 */
(function y9({ self: e }) {
	((Error.stackTraceLimit = 50),
		e.postMessage({
			_sentryMessage: !0,
			_sentryDebugIds: e._sentryDebugIds ?? void 0,
			_sentryModuleMetadata: e._sentryModuleMetadata ?? void 0,
		}));
	let t = (t) => {
		let { reason: r } = t;
		(m6 && tn.log(`[Sentry Worker] Forwarding ${t.kind} to parent`, t),
			(function (e, t) {
				try {
					e.postMessage({ _sentryMessage: !0, _sentryWorkerError: t });
					return;
				} catch {}
				let { reason: r } = t,
					n = ty(r),
					i = n ? { message: m1(r), stack: r.stack } : tW(r);
				try {
					e.postMessage({
						_sentryMessage: !0,
						_sentryWorkerError: { ...t, reason: i, plainError: n },
					});
				} catch {}
			})(e, {
				...t,
				filename: e.location?.href,
				name: ty(r) ? m0(r) : void 0,
				fetchStack: ty(r) ? oA(r) : void 0,
				fetchUrlHost: oD(r),
			}));
	};
	(e.addEventListener("error", (e) => {
		let { error: r, message: n, filename: i, lineno: a, colno: o } = e;
		t({ kind: "error", reason: r ?? n, message: n, url: i, lineno: a, colno: o });
	}),
		e.addEventListener("unhandledrejection", (e) => {
			t({ kind: "unhandledrejection", reason: g$(e) });
		}),
		m6 && tn.log("[Sentry Worker] Registered worker with error and unhandled rejection handling"));
});
/** @line 201 */
(serializedError) => {
	const { reason } = serializedError;
	DEBUG_BUILD5 &&
		debug.log(`[Sentry Worker] Forwarding ${serializedError.kind} to parent`, serializedError);
	postSerializedWorkerError(self, {
		...serializedError,
		filename: self.location?.href,
		name: isError(reason) ? extractType(reason) : void 0,
		fetchStack: isError(reason) ? getFetchErrorStack(reason) : void 0,
		fetchUrlHost: getFetchErrorUrlHost(reason),
	});
};
/** @line 201 */
(n) => {
	let { reason: r } = n;
	(O && f.log(`[Sentry Worker] Forwarding ${n.kind} to parent`, n),
		fD(e, {
			...n,
			filename: e.location?.href,
			name: he(r) ? ig(r) : void 0,
			fetchStack: he(r) ? Hs(r) : void 0,
			fetchUrlHost: gl(r),
		}));
};
/** @line 201 */
(t) => {
	let { reason: r } = t;
	(m6 && tn.log(`[Sentry Worker] Forwarding ${t.kind} to parent`, t),
		(function (e, t) {
			try {
				e.postMessage({ _sentryMessage: !0, _sentryWorkerError: t });
				return;
			} catch {}
			let { reason: r } = t,
				n = ty(r),
				i = n ? { message: m1(r), stack: r.stack } : tW(r);
			try {
				e.postMessage({
					_sentryMessage: !0,
					_sentryWorkerError: { ...t, reason: i, plainError: n },
				});
			} catch {}
		})(e, {
			...t,
			filename: e.location?.href,
			name: ty(r) ? m0(r) : void 0,
			fetchStack: ty(r) ? oA(r) : void 0,
			fetchUrlHost: oD(r),
		}));
};
/** @line 212 */
(event) => {
	const { error: error3, message, filename, lineno, colno } = event;
	forward({
		kind: "error",
		reason: error3 ?? message,
		message,
		url: filename,
		lineno,
		colno,
	});
};
/** @line 237 */
(function postSerializedWorkerError(self, serializedError) {
	try {
		self.postMessage({
			_sentryMessage: true,
			_sentryWorkerError: serializedError,
		});
		return;
	} catch {}
	const { reason } = serializedError;
	const plainError = isError(reason);
	const plainReason = plainError
		? {
				message: extractMessage(reason),
				stack: reason.stack,
			}
		: normalize(reason);
	try {
		self.postMessage({
			_sentryMessage: true,
			_sentryWorkerError: {
				...serializedError,
				reason: plainReason,
				plainError,
			},
		});
	} catch {}
});
/** @line 262 */
(function errorFromPlain(plain) {
	const error3 = new Error(String(plain.message));
	error3.stack = typeof plain.stack === "string" ? plain.stack : void 0;
	return error3;
});
/** @line 262 */
(function hD(e) {
	let t = new Error(String(e.message));
	return ((t.stack = typeof e.stack == "string" ? e.stack : void 0), t);
});
/** @line 267 */
(function isSentryMessage(eventData) {
	if (!isPlainObject(eventData) || eventData._sentryMessage !== true) return false;
	const hasDebugIds = "_sentryDebugIds" in eventData;
	const hasModuleMetadata = "_sentryModuleMetadata" in eventData;
	const hasWorkerError = "_sentryWorkerError" in eventData;
	const hasWasmImages = "_sentryWasmImages" in eventData;
	if (!hasDebugIds && !hasModuleMetadata && !hasWorkerError && !hasWasmImages) return false;
	if (
		hasDebugIds &&
		!(isPlainObject(eventData._sentryDebugIds) || eventData._sentryDebugIds === void 0)
	)
		return false;
	if (
		hasModuleMetadata &&
		!(isPlainObject(eventData._sentryModuleMetadata) || eventData._sentryModuleMetadata === void 0)
	)
		return false;
	if (hasWorkerError && !isPlainObject(eventData._sentryWorkerError)) return false;
	if (
		hasWasmImages &&
		(!Array.isArray(eventData._sentryWasmImages) ||
			!eventData._sentryWasmImages.every(
				(img) => isPlainObject(img) && typeof img.code_file === "string",
			))
	)
		return false;
	return true;
});
/** @line 267 */
(function _D(e) {
	if (!Ee(e) || e._sentryMessage !== !0) return !1;
	let t = "_sentryDebugIds" in e,
		n = "_sentryModuleMetadata" in e,
		r = "_sentryWorkerError" in e,
		i = "_sentryWasmImages" in e;
	return !(
		(!t && !n && !r && !i) ||
		(t && !(Ee(e._sentryDebugIds) || e._sentryDebugIds === void 0)) ||
		(n && !(Ee(e._sentryModuleMetadata) || e._sentryModuleMetadata === void 0)) ||
		(r && !Ee(e._sentryWorkerError)) ||
		(i &&
			(!Array.isArray(e._sentryWasmImages) ||
				!e._sentryWasmImages.every((s) => Ee(s) && typeof s.code_file == "string")))
	);
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/normalizeStringifyValue.js
 * @license MIT
 */
/** @line 17 */
(function normalizeStringifyValue(value) {
	if (typeof window !== "undefined" && value === window) return "[Window]";
	if (typeof document !== "undefined" && value === document) return "[Document]";
	if (isElement2(value)) {
		const objName = getConstructorName2(value);
		if (HTML_ELEMENT_CONSTRUCTOR_NAME_REGEX.test(objName))
			return `[HTMLElement: ${htmlTreeAsString(value)}]`;
	}
});
/** @line 17 */
(function np(e) {
	if (typeof window < "u" && e === window) return "[Window]";
	if (typeof document < "u" && e === document) return "[Document]";
	if (Jd(e)) {
		let t = YM(e);
		if (zM.test(t)) return `[HTMLElement: ${xe(e)}]`;
	}
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/profiling/UIProfiler.js
 * @license MIT
 */
/** @line 18 */
({
	method() {
		this._client = void 0;
		this._profiler = void 0;
		this._chunkTimer = void 0;
		this._profilerId = void 0;
		this._isRunning = false;
		this._sessionSampled = false;
		this._lifecycleMode = void 0;
		this._activeRootSpanIds = /* @__PURE__ */ new Set();
		this._rootSpanTimeouts = /* @__PURE__ */ new Map();
	},
});
/** @line 18 */
({
	method() {
		((this._client = void 0),
			(this._profiler = void 0),
			(this._chunkTimer = void 0),
			(this._profilerId = void 0),
			(this._isRunning = !1),
			(this._sessionSampled = !1),
			(this._lifecycleMode = void 0),
			(this._activeRootSpanIds = new Set()),
			(this._rootSpanTimeouts = new Map()));
	},
});
/** @line 32 */
({
	method(client) {
		const lifecycleMode = client.getOptions().profileLifecycle;
		const sessionSampled = shouldProfileSession(client.getOptions());
		DEBUG_BUILD5 && debug.log(`[Profiling] Initializing profiler (lifecycle='${lifecycleMode}').`);
		if (!sessionSampled)
			DEBUG_BUILD5 &&
				debug.log("[Profiling] Session not sampled. Skipping lifecycle profiler initialization.");
		this._profilerId = uuid4();
		this._client = client;
		this._sessionSampled = sessionSampled;
		this._lifecycleMode = lifecycleMode;
		if (lifecycleMode === "trace") this._setupTraceLifecycleListeners(client);
		client.on("spanStart", (span) => {
			if (this._isRunning) setThreadAttributes(span);
		});
	},
});
/** @line 32 */
({
	method(e) {
		let t = e.getOptions().profileLifecycle,
			n = BT(e.getOptions());
		(O && f.log(`[Profiling] Initializing profiler (lifecycle='${t}').`),
			n ||
				(O &&
					f.log("[Profiling] Session not sampled. Skipping lifecycle profiler initialization.")),
			(this._profilerId = we()),
			(this._client = e),
			(this._sessionSampled = n),
			(this._lifecycleMode = t),
			t === "trace" && this._setupTraceLifecycleListeners(e),
			e.on("spanStart", (r) => {
				this._isRunning && Ag(r);
			}));
	},
});
/** @line 47 */
({
	method() {
		if (this._lifecycleMode === "trace") {
			DEBUG_BUILD5 &&
				debug.warn(
					'[Profiling] `profileLifecycle` is set to "trace". Calls to `uiProfiler.start()` are ignored in trace mode.',
				);
			return;
		}
		if (this._isRunning) {
			DEBUG_BUILD5 &&
				debug.warn(
					"[Profiling] Profile session is already running, `uiProfiler.start()` is a no-op.",
				);
			return;
		}
		if (!this._sessionSampled) {
			DEBUG_BUILD5 &&
				debug.warn("[Profiling] Session is not sampled, `uiProfiler.start()` is a no-op.");
			return;
		}
		this._beginProfiling();
	},
});
/** @line 47 */
({
	method() {
		if ("trace" === this._lifecycleMode) {
			m6 &&
				tn.warn(
					'[Profiling] `profileLifecycle` is set to "trace". Calls to `uiProfiler.start()` are ignored in trace mode.',
				);
			return;
		}
		if (this._isRunning) {
			m6 &&
				tn.warn("[Profiling] Profile session is already running, `uiProfiler.start()` is a no-op.");
			return;
		}
		if (!this._sessionSampled) {
			m6 && tn.warn("[Profiling] Session is not sampled, `uiProfiler.start()` is a no-op.");
			return;
		}
		this._beginProfiling();
	},
});
/** @line 63 */
({
	method() {
		if (this._lifecycleMode === "trace") {
			DEBUG_BUILD5 &&
				debug.warn(
					'[Profiling] `profileLifecycle` is set to "trace". Calls to `uiProfiler.stop()` are ignored in trace mode.',
				);
			return;
		}
		if (!this._isRunning) {
			DEBUG_BUILD5 &&
				debug.warn("[Profiling] Profiler is not running, `uiProfiler.stop()` is a no-op.");
			return;
		}
		this._endProfiling();
	},
});
/** @line 63 */
({
	method() {
		if ("trace" === this._lifecycleMode) {
			m6 &&
				tn.warn(
					'[Profiling] `profileLifecycle` is set to "trace". Calls to `uiProfiler.stop()` are ignored in trace mode.',
				);
			return;
		}
		if (!this._isRunning) {
			m6 && tn.warn("[Profiling] Profiler is not running, `uiProfiler.stop()` is a no-op.");
			return;
		}
		this._endProfiling();
	},
});
/** @line 75 */
({
	method(rootSpan) {
		if (this._lifecycleMode !== "trace" || !this._sessionSampled || !rootSpan.isRecording()) return;
		const spanId = rootSpan.spanContext().spanId;
		if (!spanId || this._activeRootSpanIds.has(spanId)) return;
		this._registerTraceRootSpan(spanId);
		const rootSpanCount = this._activeRootSpanIds.size;
		if (rootSpanCount === 1) {
			DEBUG_BUILD5 &&
				debug.log(
					"[Profiling] Detected already active root span during setup. Active root spans now:",
					rootSpanCount,
				);
			this._beginProfiling();
		}
		if (this._isRunning) setThreadAttributes(rootSpan);
	},
});
/** @line 75 */
({
	method(e) {
		if (this._lifecycleMode !== "trace" || !this._sessionSampled || !e.isRecording()) return;
		let t = e.spanContext().spanId;
		if (!t || this._activeRootSpanIds.has(t)) return;
		this._registerTraceRootSpan(t);
		let n = this._activeRootSpanIds.size;
		(n === 1 &&
			(O &&
				f.log(
					"[Profiling] Detected already active root span during setup. Active root spans now:",
					n,
				),
			this._beginProfiling()),
			this._isRunning && Ag(e));
	},
});
/** @line 75 */
({
	method(e) {
		if ("trace" !== this._lifecycleMode || !this._sessionSampled || !e.isRecording()) return;
		let t = e.spanContext().spanId;
		if (!t || this._activeRootSpanIds.has(t)) return;
		this._registerTraceRootSpan(t);
		let r = this._activeRootSpanIds.size;
		(1 === r &&
			(m6 &&
				tn.log(
					"[Profiling] Detected already active root span during setup. Active root spans now:",
					r,
				),
			this._beginProfiling()),
			this._isRunning && yV(e));
	},
});
/** @line 90 */
({
	method() {
		if (this._isRunning) return;
		this._isRunning = true;
		DEBUG_BUILD5 && debug.log("[Profiling] Started profiling with profiler ID:", this._profilerId);
		getGlobalScope().setContext("profile", { profiler_id: this._profilerId });
		this._startProfilerInstance();
		if (!this._profiler) {
			DEBUG_BUILD5 && debug.log("[Profiling] Failed to start JS Profiler; stopping.");
			this._resetProfilerInfo();
			return;
		}
		this._startPeriodicChunking();
	},
});
/** @line 90 */
({
	method() {
		if (!this._isRunning) {
			if (
				((this._isRunning = !0),
				O && f.log("[Profiling] Started profiling with profiler ID:", this._profilerId),
				Mt().setContext("profile", { profiler_id: this._profilerId }),
				this._startProfilerInstance(),
				!this._profiler)
			) {
				(O && f.log("[Profiling] Failed to start JS Profiler; stopping."),
					this._resetProfilerInfo());
				return;
			}
			this._startPeriodicChunking();
		}
	},
});
/** @line 104 */
({
	method() {
		if (!this._isRunning) return;
		this._isRunning = false;
		if (this._chunkTimer) {
			clearTimeout(this._chunkTimer);
			this._chunkTimer = void 0;
		}
		this._clearAllRootSpanTimeouts();
		this._collectCurrentChunk().catch((e6) => {
			DEBUG_BUILD5 &&
				debug.error("[Profiling] Failed to collect current profile chunk on `stop()`:", e6);
		});
		if (this._lifecycleMode === "manual") getGlobalScope().setContext("profile", {});
	},
});
/** @line 104 */
({
	method() {
		this._isRunning &&
			((this._isRunning = !1),
			this._chunkTimer && (clearTimeout(this._chunkTimer), (this._chunkTimer = void 0)),
			this._clearAllRootSpanTimeouts(),
			this._collectCurrentChunk().catch((e) => {
				O && f.error("[Profiling] Failed to collect current profile chunk on `stop()`:", e);
			}),
			this._lifecycleMode === "manual" && Mt().setContext("profile", {}));
	},
});
/** @line 104 */
({
	method() {
		this._isRunning &&
			((this._isRunning = !1),
			this._chunkTimer && (clearTimeout(this._chunkTimer), (this._chunkTimer = void 0)),
			this._clearAllRootSpanTimeouts(),
			this._collectCurrentChunk().catch((e) => {
				m6 && tn.error("[Profiling] Failed to collect current profile chunk on `stop()`:", e);
			}),
			"manual" === this._lifecycleMode && rE().setContext("profile", {}));
	},
});
/** @line 118 */
({
	method(client) {
		client.on("spanStart", (span) => {
			if (!this._sessionSampled) {
				DEBUG_BUILD5 &&
					debug.log(
						"[Profiling] Span not profiled because of negative sampling decision for user session.",
					);
				return;
			}
			if (span !== getRootSpan(span)) return;
			if (!span.isRecording()) {
				DEBUG_BUILD5 &&
					debug.log("[Profiling] Discarding profile because root span was not sampled.");
				return;
			}
			const spanId = span.spanContext().spanId;
			if (!spanId || this._activeRootSpanIds.has(spanId)) return;
			this._registerTraceRootSpan(spanId);
			const rootSpanCount = this._activeRootSpanIds.size;
			if (rootSpanCount === 1) {
				DEBUG_BUILD5 &&
					debug.log(
						`[Profiling] Root span ${spanId} started. Profiling active while there are active root spans (count=${rootSpanCount}).`,
					);
				this._beginProfiling();
			}
		});
		client.on("spanEnd", (span) => {
			if (!this._sessionSampled) return;
			const spanId = span.spanContext().spanId;
			if (!spanId || !this._activeRootSpanIds.has(spanId)) return;
			this._activeRootSpanIds.delete(spanId);
			const rootSpanCount = this._activeRootSpanIds.size;
			DEBUG_BUILD5 &&
				debug.log(
					`[Profiling] Root span with ID ${spanId} ended. Will continue profiling for as long as there are active root spans (currently: ${rootSpanCount}).`,
				);
			if (rootSpanCount === 0) {
				this._collectCurrentChunk().catch((e6) => {
					DEBUG_BUILD5 &&
						debug.error(
							"[Profiling] Failed to collect current profile chunk on last `spanEnd`:",
							e6,
						);
				});
				this._endProfiling();
			}
		});
	},
});
/** @line 118 */
({
	method(e) {
		(e.on("spanStart", (t) => {
			if (!this._sessionSampled) {
				O &&
					f.log(
						"[Profiling] Span not profiled because of negative sampling decision for user session.",
					);
				return;
			}
			if (t !== ce(t)) return;
			if (!t.isRecording()) {
				O && f.log("[Profiling] Discarding profile because root span was not sampled.");
				return;
			}
			let n = t.spanContext().spanId;
			if (!n || this._activeRootSpanIds.has(n)) return;
			this._registerTraceRootSpan(n);
			let r = this._activeRootSpanIds.size;
			r === 1 &&
				(O &&
					f.log(
						`[Profiling] Root span ${n} started. Profiling active while there are active root spans (count=${r}).`,
					),
				this._beginProfiling());
		}),
			e.on("spanEnd", (t) => {
				if (!this._sessionSampled) return;
				let n = t.spanContext().spanId;
				if (!n || !this._activeRootSpanIds.has(n)) return;
				this._activeRootSpanIds.delete(n);
				let r = this._activeRootSpanIds.size;
				(O &&
					f.log(
						`[Profiling] Root span with ID ${n} ended. Will continue profiling for as long as there are active root spans (currently: ${r}).`,
					),
					r === 0 &&
						(this._collectCurrentChunk().catch((i) => {
							O &&
								f.error(
									"[Profiling] Failed to collect current profile chunk on last `spanEnd`:",
									i,
								);
						}),
						this._endProfiling()));
			}));
	},
});
/** @line 118 */
({
	method(e) {
		(e.on("spanStart", (e) => {
			if (!this._sessionSampled) {
				m6 &&
					tn.log(
						"[Profiling] Span not profiled because of negative sampling decision for user session.",
					);
				return;
			}
			if (e !== nv(e)) return;
			if (!e.isRecording()) {
				m6 && tn.log("[Profiling] Discarding profile because root span was not sampled.");
				return;
			}
			let t = e.spanContext().spanId;
			if (!t || this._activeRootSpanIds.has(t)) return;
			this._registerTraceRootSpan(t);
			let r = this._activeRootSpanIds.size;
			1 === r &&
				(m6 &&
					tn.log(
						`[Profiling] Root span ${t} started. Profiling active while there are active root spans (count=${r}).`,
					),
				this._beginProfiling());
		}),
			e.on("spanEnd", (e) => {
				if (!this._sessionSampled) return;
				let t = e.spanContext().spanId;
				if (!t || !this._activeRootSpanIds.has(t)) return;
				this._activeRootSpanIds.delete(t);
				let r = this._activeRootSpanIds.size;
				(m6 &&
					tn.log(
						`[Profiling] Root span with ID ${t} ended. Will continue profiling for as long as there are active root spans (currently: ${r}).`,
					),
					0 === r &&
						(this._collectCurrentChunk().catch((e) => {
							m6 &&
								tn.error(
									"[Profiling] Failed to collect current profile chunk on last `spanEnd`:",
									e,
								);
						}),
						this._endProfiling()));
			}));
	},
});
/** @line 119 */
(span) => {
	if (!this._sessionSampled) {
		DEBUG_BUILD5 &&
			debug.log(
				"[Profiling] Span not profiled because of negative sampling decision for user session.",
			);
		return;
	}
	if (span !== getRootSpan(span)) return;
	if (!span.isRecording()) {
		DEBUG_BUILD5 && debug.log("[Profiling] Discarding profile because root span was not sampled.");
		return;
	}
	const spanId = span.spanContext().spanId;
	if (!spanId || this._activeRootSpanIds.has(spanId)) return;
	this._registerTraceRootSpan(spanId);
	const rootSpanCount = this._activeRootSpanIds.size;
	if (rootSpanCount === 1) {
		DEBUG_BUILD5 &&
			debug.log(
				`[Profiling] Root span ${spanId} started. Profiling active while there are active root spans (count=${rootSpanCount}).`,
			);
		this._beginProfiling();
	}
};
/** @line 119 */
(t) => {
	if (!this._sessionSampled) {
		O &&
			f.log(
				"[Profiling] Span not profiled because of negative sampling decision for user session.",
			);
		return;
	}
	if (t !== ce(t)) return;
	if (!t.isRecording()) {
		O && f.log("[Profiling] Discarding profile because root span was not sampled.");
		return;
	}
	let n = t.spanContext().spanId;
	if (!n || this._activeRootSpanIds.has(n)) return;
	this._registerTraceRootSpan(n);
	let r = this._activeRootSpanIds.size;
	r === 1 &&
		(O &&
			f.log(
				`[Profiling] Root span ${n} started. Profiling active while there are active root spans (count=${r}).`,
			),
		this._beginProfiling());
};
/** @line 119 */
(e) => {
	if (!this._sessionSampled) {
		m6 &&
			tn.log(
				"[Profiling] Span not profiled because of negative sampling decision for user session.",
			);
		return;
	}
	if (e !== nv(e)) return;
	if (!e.isRecording()) {
		m6 && tn.log("[Profiling] Discarding profile because root span was not sampled.");
		return;
	}
	let t = e.spanContext().spanId;
	if (!t || this._activeRootSpanIds.has(t)) return;
	this._registerTraceRootSpan(t);
	let r = this._activeRootSpanIds.size;
	1 === r &&
		(m6 &&
			tn.log(
				`[Profiling] Root span ${t} started. Profiling active while there are active root spans (count=${r}).`,
			),
		this._beginProfiling());
};
/** @line 138 */
(span) => {
	if (!this._sessionSampled) return;
	const spanId = span.spanContext().spanId;
	if (!spanId || !this._activeRootSpanIds.has(spanId)) return;
	this._activeRootSpanIds.delete(spanId);
	const rootSpanCount = this._activeRootSpanIds.size;
	DEBUG_BUILD5 &&
		debug.log(
			`[Profiling] Root span with ID ${spanId} ended. Will continue profiling for as long as there are active root spans (currently: ${rootSpanCount}).`,
		);
	if (rootSpanCount === 0) {
		this._collectCurrentChunk().catch((e6) => {
			DEBUG_BUILD5 &&
				debug.error("[Profiling] Failed to collect current profile chunk on last `spanEnd`:", e6);
		});
		this._endProfiling();
	}
};
/** @line 138 */
(t) => {
	if (!this._sessionSampled) return;
	let n = t.spanContext().spanId;
	if (!n || !this._activeRootSpanIds.has(n)) return;
	this._activeRootSpanIds.delete(n);
	let r = this._activeRootSpanIds.size;
	(O &&
		f.log(
			`[Profiling] Root span with ID ${n} ended. Will continue profiling for as long as there are active root spans (currently: ${r}).`,
		),
		r === 0 &&
			(this._collectCurrentChunk().catch((i) => {
				O && f.error("[Profiling] Failed to collect current profile chunk on last `spanEnd`:", i);
			}),
			this._endProfiling()));
};
/** @line 138 */
(e) => {
	if (!this._sessionSampled) return;
	let t = e.spanContext().spanId;
	if (!t || !this._activeRootSpanIds.has(t)) return;
	this._activeRootSpanIds.delete(t);
	let r = this._activeRootSpanIds.size;
	(m6 &&
		tn.log(
			`[Profiling] Root span with ID ${t} ended. Will continue profiling for as long as there are active root spans (currently: ${r}).`,
		),
		0 === r &&
			(this._collectCurrentChunk().catch((e) => {
				m6 && tn.error("[Profiling] Failed to collect current profile chunk on last `spanEnd`:", e);
			}),
			this._endProfiling()));
};
/** @line 168 */
({
	method(spanId) {
		this._activeRootSpanIds.add(spanId);
		const timeout = setTimeout(() => this._onRootSpanTimeout(spanId), MAX_ROOT_SPAN_PROFILE_MS);
		this._rootSpanTimeouts.set(spanId, timeout);
	},
});
/** @line 176 */
({
	method() {
		if (this._profiler?.stopped === false) return;
		const profiler = startJSSelfProfile();
		if (!profiler) {
			DEBUG_BUILD5 && debug.log("[Profiling] Failed to start JS Profiler.");
			return;
		}
		this._profiler = profiler;
	},
});
/** @line 176 */
({
	method() {
		if (this._profiler?.stopped === !1) return;
		let e = qT();
		if (!e) {
			O && f.log("[Profiling] Failed to start JS Profiler.");
			return;
		}
		this._profiler = e;
	},
});
/** @line 190 */
({
	method() {
		if (!this._isRunning) return;
		this._chunkTimer = setTimeout(() => {
			this._collectCurrentChunk().catch((e6) => {
				DEBUG_BUILD5 &&
					debug.error(
						"[Profiling] Failed to collect current profile chunk during periodic chunking:",
						e6,
					);
			});
			if (this._isRunning) {
				this._startProfilerInstance();
				if (!this._profiler) {
					this._resetProfilerInfo();
					return;
				}
				this._startPeriodicChunking();
			}
		}, CHUNK_INTERVAL_MS);
	},
});
/** @line 190 */
({
	method() {
		this._isRunning &&
			(this._chunkTimer = setTimeout(() => {
				if (
					(this._collectCurrentChunk().catch((e) => {
						O &&
							f.error(
								"[Profiling] Failed to collect current profile chunk during periodic chunking:",
								e,
							);
					}),
					this._isRunning)
				) {
					if ((this._startProfilerInstance(), !this._profiler)) {
						this._resetProfilerInfo();
						return;
					}
					this._startPeriodicChunking();
				}
			}, rD));
	},
});
/** @line 192 */
() => {
	this._collectCurrentChunk().catch((e6) => {
		DEBUG_BUILD5 &&
			debug.error(
				"[Profiling] Failed to collect current profile chunk during periodic chunking:",
				e6,
			);
	});
	if (this._isRunning) {
		this._startProfilerInstance();
		if (!this._profiler) {
			this._resetProfilerInfo();
			return;
		}
		this._startPeriodicChunking();
	}
};
/** @line 192 */
() => {
	if (
		(this._collectCurrentChunk().catch((e) => {
			O &&
				f.error("[Profiling] Failed to collect current profile chunk during periodic chunking:", e);
		}),
		this._isRunning)
	) {
		if ((this._startProfilerInstance(), !this._profiler)) {
			this._resetProfilerInfo();
			return;
		}
		this._startPeriodicChunking();
	}
};
/** @line 192 */
() => {
	if (
		(this._collectCurrentChunk().catch((e) => {
			m6 &&
				tn.error(
					"[Profiling] Failed to collect current profile chunk during periodic chunking:",
					e,
				);
		}),
		this._isRunning)
	) {
		if ((this._startProfilerInstance(), !this._profiler)) return void this._resetProfilerInfo();
		this._startPeriodicChunking();
	}
};
/** @line 210 */
({
	method(rootSpanId) {
		if (!this._rootSpanTimeouts.has(rootSpanId)) return;
		this._rootSpanTimeouts.delete(rootSpanId);
		if (!this._activeRootSpanIds.has(rootSpanId)) return;
		DEBUG_BUILD5 &&
			debug.log(
				`[Profiling] Reached 5-minute timeout for root span ${rootSpanId}. You likely started a manual root span that never called \`.end()\`.`,
			);
		this._activeRootSpanIds.delete(rootSpanId);
		if (this._activeRootSpanIds.size === 0) this._endProfiling();
	},
});
/** @line 210 */
({
	method(e) {
		this._rootSpanTimeouts.has(e) &&
			(this._rootSpanTimeouts.delete(e),
			this._activeRootSpanIds.has(e) &&
				(O &&
					f.log(
						`[Profiling] Reached 5-minute timeout for root span ${e}. You likely started a manual root span that never called \`.end()\`.`,
					),
				this._activeRootSpanIds.delete(e),
				this._activeRootSpanIds.size === 0 && this._endProfiling()));
	},
});
/** @line 210 */
({
	method(e) {
		!this._rootSpanTimeouts.has(e) ||
			(this._rootSpanTimeouts.delete(e),
			this._activeRootSpanIds.has(e) &&
				(m6 &&
					tn.log(
						`[Profiling] Reached 5-minute timeout for root span ${e}. You likely started a manual root span that never called \`.end()\`.`,
					),
				this._activeRootSpanIds.delete(e),
				0 === this._activeRootSpanIds.size && this._endProfiling()));
	},
});
/** @line 221 */
({
	async method() {
		const prevProfiler = this._profiler;
		this._profiler = void 0;
		if (!prevProfiler) return;
		try {
			const profile = await prevProfiler.stop();
			const chunk = createProfileChunkPayload(profile, this._client, this._profilerId);
			const validationReturn = validateProfileChunk(chunk);
			if ("reason" in validationReturn) {
				DEBUG_BUILD5 &&
					debug.log(
						"[Profiling] Discarding invalid profile chunk (this is probably a bug in the SDK):",
						validationReturn.reason,
					);
				return;
			}
			this._sendProfileChunk(chunk);
			DEBUG_BUILD5 && debug.log("[Profiling] Collected browser profile chunk.");
		} catch (e6) {
			DEBUG_BUILD5 && debug.log("[Profiling] Error while stopping JS Profiler for chunk:", e6);
		}
	},
});
/** @line 221 */
({
	async method() {
		let e = this._profiler;
		if (((this._profiler = void 0), !!e))
			try {
				let t = await e.stop(),
					n = DT(t, this._client, this._profilerId),
					r = UT(n);
				if ("reason" in r) {
					O &&
						f.log(
							"[Profiling] Discarding invalid profile chunk (this is probably a bug in the SDK):",
							r.reason,
						);
					return;
				}
				(this._sendProfileChunk(n), O && f.log("[Profiling] Collected browser profile chunk."));
			} catch (t) {
				O && f.log("[Profiling] Error while stopping JS Profiler for chunk:", t);
			}
	},
});
/** @line 242 */
({
	method(chunk) {
		const client = this._client;
		const sdkInfo = getSdkMetadataForEnvelopeHeader(client.getSdkMetadata?.());
		const dsn = client.getDsn();
		const tunnel = client.getOptions().tunnel;
		const envelope = createEnvelope(
			{
				event_id: uuid4(),
				sent_at: /* @__PURE__ */ new Date().toISOString(),
				...(sdkInfo && { sdk: sdkInfo }),
				...(!!tunnel && dsn && { dsn: dsnToString(dsn) }),
			},
			[
				[
					{
						type: "profile_chunk",
						platform: "javascript",
					},
					chunk,
				],
			],
		);
		client.sendEnvelope(envelope).then(null, (reason) => {
			DEBUG_BUILD5 && debug.error("Error while sending profile chunk envelope:", reason);
		});
	},
});
/** @line 242 */
({
	method(e) {
		let t = this._client,
			n = mn(t.getSdkMetadata?.()),
			r = t.getDsn(),
			i = t.getOptions().tunnel,
			s = Xe(
				{
					event_id: we(),
					sent_at: new Date().toISOString(),
					...(n && { sdk: n }),
					...(!!i && r && { dsn: lt(r) }),
				},
				[[{ type: "profile_chunk", platform: "javascript" }, e]],
			);
		t.sendEnvelope(s).then(null, (a) => {
			O && f.error("Error while sending profile chunk envelope:", a);
		});
	},
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/profiling/index.js
 * @license MIT
 */
/** @line 10 */
(function startProfiler() {
	const client = getClient();
	if (!client) {
		DEBUG_BUILD5 && debug.warn("No Sentry client available, profiling is not started");
		return;
	}
	if (!client.getIntegrationByName("BrowserProfiling")) {
		DEBUG_BUILD5 && debug.warn("BrowserProfiling integration is not available");
		return;
	}
	client.emit("startUIProfiler");
});
/** @line 27 */
(function stopProfiler() {
	const client = getClient();
	if (!client) {
		DEBUG_BUILD5 && debug.warn("No Sentry client available, profiling is not started");
		return;
	}
	if (!client.getIntegrationByName("BrowserProfiling")) {
		DEBUG_BUILD5 && debug.warn("ProfilingIntegration is not available");
		return;
	}
	client.emit("stopUIProfiler");
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/profiling/integration.js
 * @license MIT
 */
/** @line 7 */
() => {
	return {
		name: INTEGRATION_NAME21,
		setup(client) {
			const options = client.getOptions();
			const profiler = new UIProfiler();
			if (!options.profileLifecycle) options.profileLifecycle = "manual";
			const activeSpan = getActiveSpan();
			const rootSpan = activeSpan && getRootSpan(activeSpan);
			const lifecycleMode = options.profileLifecycle;
			client.on("startUIProfiler", () => profiler.start());
			client.on("stopUIProfiler", () => profiler.stop());
			if (lifecycleMode === "manual") profiler.initialize(client);
			else if (lifecycleMode === "trace") {
				if (!hasSpansEnabled(options)) {
					DEBUG_BUILD5 &&
						debug.warn(
							"[Profiling] `profileLifecycle` is 'trace' but tracing is disabled. Set a `tracesSampleRate` or `tracesSampler` to enable span tracing.",
						);
					return;
				}
				profiler.initialize(client);
				if (rootSpan) profiler.notifyRootSpanActive(rootSpan);
				WINDOW3.setTimeout(() => {
					const laterActiveSpan = getActiveSpan();
					const laterRootSpan = laterActiveSpan && getRootSpan(laterActiveSpan);
					if (laterRootSpan) profiler.notifyRootSpanActive(laterRootSpan);
				}, 0);
			}
		},
	};
};
/** @line 7 */
() => ({
	name: sD,
	setup(e) {
		let t = e.getOptions(),
			n = new HT();
		t.profileLifecycle || (t.profileLifecycle = "manual");
		let r = ee(),
			i = r && ce(r),
			s = t.profileLifecycle;
		if (
			(e.on("startUIProfiler", () => n.start()),
			e.on("stopUIProfiler", () => n.stop()),
			s === "manual")
		)
			n.initialize(e);
		else if (s === "trace") {
			if (!Fe(t)) {
				O &&
					f.warn(
						"[Profiling] `profileLifecycle` is 'trace' but tracing is disabled. Set a `tracesSampleRate` or `tracesSampler` to enable span tracing.",
					);
				return;
			}
			(n.initialize(e),
				i && n.notifyRootSpanActive(i),
				T.setTimeout(() => {
					let a = ee(),
						o = a && ce(a);
					o && n.notifyRootSpanActive(o);
				}, 0));
		}
	},
});
/** @line 10 */
({
	method(client) {
		const options = client.getOptions();
		const profiler = new UIProfiler();
		if (!options.profileLifecycle) options.profileLifecycle = "manual";
		const activeSpan = getActiveSpan();
		const rootSpan = activeSpan && getRootSpan(activeSpan);
		const lifecycleMode = options.profileLifecycle;
		client.on("startUIProfiler", () => profiler.start());
		client.on("stopUIProfiler", () => profiler.stop());
		if (lifecycleMode === "manual") profiler.initialize(client);
		else if (lifecycleMode === "trace") {
			if (!hasSpansEnabled(options)) {
				DEBUG_BUILD5 &&
					debug.warn(
						"[Profiling] `profileLifecycle` is 'trace' but tracing is disabled. Set a `tracesSampleRate` or `tracesSampler` to enable span tracing.",
					);
				return;
			}
			profiler.initialize(client);
			if (rootSpan) profiler.notifyRootSpanActive(rootSpan);
			WINDOW3.setTimeout(() => {
				const laterActiveSpan = getActiveSpan();
				const laterRootSpan = laterActiveSpan && getRootSpan(laterActiveSpan);
				if (laterRootSpan) profiler.notifyRootSpanActive(laterRootSpan);
			}, 0);
		}
	},
});
/** @line 10 */
({
	method(e) {
		let t = e.getOptions(),
			n = new HT();
		t.profileLifecycle || (t.profileLifecycle = "manual");
		let r = ee(),
			i = r && ce(r),
			s = t.profileLifecycle;
		if (
			(e.on("startUIProfiler", () => n.start()),
			e.on("stopUIProfiler", () => n.stop()),
			s === "manual")
		)
			n.initialize(e);
		else if (s === "trace") {
			if (!Fe(t)) {
				O &&
					f.warn(
						"[Profiling] `profileLifecycle` is 'trace' but tracing is disabled. Set a `tracesSampleRate` or `tracesSampler` to enable span tracing.",
					);
				return;
			}
			(n.initialize(e),
				i && n.notifyRootSpanActive(i),
				T.setTimeout(() => {
					let a = ee(),
						o = a && ce(a);
					o && n.notifyRootSpanActive(o);
				}, 0));
		}
	},
});
/** @line 10 */
({
	method(e) {
		let t = e.getOptions(),
			r = new yJ();
		t.profileLifecycle || (t.profileLifecycle = "manual");
		let n = nw(),
			i = n && nv(n),
			a = t.profileLifecycle;
		if (
			(e.on("startUIProfiler", () => r.start()),
			e.on("stopUIProfiler", () => r.stop()),
			"manual" === a)
		)
			r.initialize(e);
		else if ("trace" === a) {
			if (!nx(t)) {
				m6 &&
					tn.warn(
						"[Profiling] `profileLifecycle` is 'trace' but tracing is disabled. Set a `tracesSampleRate` or `tracesSampler` to enable span tracing.",
					);
				return;
			}
			(r.initialize(e),
				i && r.notifyRootSpanActive(i),
				c$.setTimeout(() => {
					let e = nw(),
						t = e && nv(e);
					t && r.notifyRootSpanActive(t);
				}, 0));
		}
	},
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/profiling/utils.js
 * @license MIT
 */
/** @line 12 */
(function createProfileChunkPayload(jsSelfProfile, client, profilerId) {
	if (jsSelfProfile == null)
		throw new TypeError(
			`Cannot construct profiling event envelope without a valid profile. Got ${jsSelfProfile} instead.`,
		);
	const continuousProfile = convertToContinuousProfile(jsSelfProfile);
	const options = client.getOptions();
	const sdk = client.getSdkMetadata?.()?.sdk;
	return {
		chunk_id: uuid4(),
		client_sdk: {
			name: sdk?.name ?? "sentry.javascript.browser",
			version: sdk?.version ?? "0.0.0",
		},
		profiler_id: profilerId || uuid4(),
		platform: "javascript",
		version: "2",
		release: options.release ?? "",
		environment: options.environment ?? "production",
		debug_meta: { images: applyDebugMetadata(jsSelfProfile.resources) },
		profile: continuousProfile,
	};
});
/** @line 12 */
(function DT(e, t, n) {
	if (e == null)
		throw new TypeError(
			`Cannot construct profiling event envelope without a valid profile. Got ${e} instead.`,
		);
	let r = JP(e),
		i = t.getOptions(),
		s = t.getSdkMetadata?.()?.sdk;
	return {
		chunk_id: we(),
		client_sdk: { name: s?.name ?? "sentry.javascript.browser", version: s?.version ?? "0.0.0" },
		profiler_id: n || we(),
		platform: "javascript",
		version: "2",
		release: i.release ?? "",
		environment: i.environment ?? "production",
		debug_meta: { images: ZP(e.resources) },
		profile: r,
	};
});
/** @line 38 */
(function validateProfileChunk(chunk) {
	try {
		if (!chunk || typeof chunk !== "object") return { reason: "chunk is not an object" };
		const isHex32 = (val) => typeof val === "string" && /^[a-f0-9]{32}$/.test(val);
		if (!isHex32(chunk.profiler_id)) return { reason: "missing or invalid profiler_id" };
		if (!isHex32(chunk.chunk_id)) return { reason: "missing or invalid chunk_id" };
		if (!chunk.client_sdk) return { reason: "missing client_sdk metadata" };
		const profile = chunk.profile;
		if (!profile) return { reason: "missing profile data" };
		if (!Array.isArray(profile.frames) || !profile.frames.length)
			return { reason: "profile has no frames" };
		if (!Array.isArray(profile.stacks) || !profile.stacks.length)
			return { reason: "profile has no stacks" };
		if (!Array.isArray(profile.samples) || !profile.samples.length)
			return { reason: "profile has no samples" };
		return { valid: true };
	} catch (e6) {
		return { reason: `unknown validation error: ${e6}` };
	}
});
/** @line 38 */
(function UT(e) {
	try {
		if (!e || typeof e != "object") return { reason: "chunk is not an object" };
		let t = (r) => typeof r == "string" && /^[a-f0-9]{32}$/.test(r);
		if (!t(e.profiler_id)) return { reason: "missing or invalid profiler_id" };
		if (!t(e.chunk_id)) return { reason: "missing or invalid chunk_id" };
		if (!e.client_sdk) return { reason: "missing client_sdk metadata" };
		let n = e.profile;
		return n
			? !Array.isArray(n.frames) || !n.frames.length
				? { reason: "profile has no frames" }
				: !Array.isArray(n.stacks) || !n.stacks.length
					? { reason: "profile has no stacks" }
					: !Array.isArray(n.samples) || !n.samples.length
						? { reason: "profile has no samples" }
						: { valid: !0 }
			: { reason: "missing profile data" };
	} catch (t) {
		return { reason: `unknown validation error: ${t}` };
	}
});
/** @line 58 */
(function convertToContinuousProfile(input) {
	const frames = [];
	for (let i6 = 0; i6 < input.frames.length; i6++) {
		const frame = input.frames[i6];
		if (!frame) continue;
		frames[i6] = {
			function: frame.name,
			abs_path: typeof frame.resourceId === "number" ? input.resources[frame.resourceId] : void 0,
			lineno: frame.line,
			colno: frame.column,
		};
	}
	const stacks = [];
	for (let i6 = 0; i6 < input.stacks.length; i6++) {
		const stackHead = input.stacks[i6];
		if (!stackHead) continue;
		const list = [];
		let current = stackHead;
		while (current) {
			list.push(current.frameId);
			current = current.parentId === void 0 ? void 0 : input.stacks[current.parentId];
		}
		stacks[i6] = list;
	}
	const emptyStackId = input.stacks.length;
	const samples = [];
	for (let i6 = 0; i6 < input.samples.length; i6++) {
		const sample = input.samples[i6];
		if (!sample) continue;
		const stackId = sample.stackId ?? emptyStackId;
		if (stackId === emptyStackId) stacks[emptyStackId] ?? (stacks[emptyStackId] = []);
		const timestampSeconds = performanceTimeToSeconds(sample.timestamp);
		samples[i6] = {
			stack_id: stackId,
			thread_id: PROFILER_THREAD_ID_STRING,
			timestamp: timestampSeconds,
		};
	}
	return {
		frames,
		stacks,
		samples,
		thread_metadata: { [PROFILER_THREAD_ID_STRING]: { name: PROFILER_THREAD_NAME } },
	};
});
/** @line 58 */
(function JP(e) {
	let t = [];
	for (let s = 0; s < e.frames.length; s++) {
		let a = e.frames[s];
		a &&
			(t[s] = {
				function: a.name,
				abs_path: typeof a.resourceId == "number" ? e.resources[a.resourceId] : void 0,
				lineno: a.line,
				colno: a.column,
			});
	}
	let n = [];
	for (let s = 0; s < e.stacks.length; s++) {
		let a = e.stacks[s];
		if (!a) continue;
		let o = [],
			l = a;
		for (; l;) (o.push(l.frameId), (l = l.parentId === void 0 ? void 0 : e.stacks[l.parentId]));
		n[s] = o;
	}
	let r = e.stacks.length,
		i = [];
	for (let s = 0; s < e.samples.length; s++) {
		let a = e.samples[s];
		if (!a) continue;
		let o = a.stackId ?? r;
		o === r && (n[r] ?? (n[r] = []));
		let l = Te(a.timestamp);
		i[s] = { stack_id: o, thread_id: Ig, timestamp: l };
	}
	return { frames: t, stacks: n, samples: i, thread_metadata: { [Ig]: { name: PT } } };
});
/** @line 114 */
(function isValidSampleRate(rate) {
	if (
		(typeof rate !== "number" && typeof rate !== "boolean") ||
		(typeof rate === "number" && isNaN(rate))
	) {
		DEBUG_BUILD5 &&
			debug.warn(
				`[Profiling] Invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(rate)} of type ${JSON.stringify(typeof rate)}.`,
			);
		return false;
	}
	if (rate === true || rate === false) return true;
	if (rate < 0 || rate > 1) {
		DEBUG_BUILD5 &&
			debug.warn(
				`[Profiling] Invalid sample rate. Sample rate must be between 0 and 1. Got ${rate}.`,
			);
		return false;
	}
	return true;
});
/** @line 114 */
(function eD(e) {
	return (typeof e != "number" && typeof e != "boolean") || (typeof e == "number" && isNaN(e))
		? (O &&
				f.warn(
					`[Profiling] Invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(e)} of type ${JSON.stringify(typeof e)}.`,
				),
			!1)
		: e === !0 || e === !1
			? !0
			: e < 0 || e > 1
				? (O &&
						f.warn(
							`[Profiling] Invalid sample rate. Sample rate must be between 0 and 1. Got ${e}.`,
						),
					!1)
				: !0;
});
/** @line 138 */
(function startJSSelfProfile() {
	const JSProfilerConstructor = WINDOW3.Profiler;
	if (!isJSProfilerSupported(JSProfilerConstructor)) {
		if (DEBUG_BUILD5)
			debug.log(
				"[Profiling] Profiling is not supported by this browser, Profiler interface missing on window object.",
			);
		return;
	}
	const samplingIntervalMS = 10;
	const maxSamples = Math.floor(MAX_PROFILE_DURATION_MS / samplingIntervalMS);
	try {
		return new JSProfilerConstructor({
			sampleInterval: samplingIntervalMS,
			maxBufferSize: maxSamples,
		});
	} catch {
		if (DEBUG_BUILD5) {
			debug.log(
				"[Profiling] Failed to initialize the Profiling constructor, this is likely due to a missing 'Document-Policy': 'js-profiling' header.",
			);
			debug.log("[Profiling] Disabling profiling for current user session.");
		}
		PROFILING_CONSTRUCTOR_FAILED = true;
	}
});
/** @line 138 */
(function qT() {
	let e = T.Profiler;
	if (!nD(e)) {
		O &&
			f.log(
				"[Profiling] Profiling is not supported by this browser, Profiler interface missing on window object.",
			);
		return;
	}
	let t = 10,
		n = Math.floor(tD / t);
	try {
		return new e({ sampleInterval: t, maxBufferSize: n });
	} catch {
		(O &&
			(f.log(
				"[Profiling] Failed to initialize the Profiling constructor, this is likely due to a missing 'Document-Policy': 'js-profiling' header.",
			),
			f.log("[Profiling] Disabling profiling for current user session.")),
			(FT = !0));
	}
});
/** @line 162 */
(function shouldProfileSession(options) {
	if (PROFILING_CONSTRUCTOR_FAILED) {
		if (DEBUG_BUILD5)
			debug.log(
				"[Profiling] Profiling has been disabled for the duration of the current user session as the JS Profiler could not be started.",
			);
		return false;
	}
	if (options.profileLifecycle !== "trace" && options.profileLifecycle !== "manual") {
		DEBUG_BUILD5 &&
			debug.warn("[Profiling] Session not sampled. Invalid `profileLifecycle` option.");
		return false;
	}
	const profileSessionSampleRate = options.profileSessionSampleRate;
	if (!isValidSampleRate(profileSessionSampleRate)) {
		DEBUG_BUILD5 &&
			debug.warn("[Profiling] Discarding profile because of invalid profileSessionSampleRate.");
		return false;
	}
	if (!profileSessionSampleRate) {
		DEBUG_BUILD5 &&
			debug.log(
				"[Profiling] Discarding profile because profileSessionSampleRate is not defined or set to 0",
			);
		return false;
	}
	return Math.random() <= profileSessionSampleRate;
});
/** @line 162 */
(function BT(e) {
	if (FT)
		return (
			O &&
				f.log(
					"[Profiling] Profiling has been disabled for the duration of the current user session as the JS Profiler could not be started.",
				),
			!1
		);
	if (e.profileLifecycle !== "trace" && e.profileLifecycle !== "manual")
		return (O && f.warn("[Profiling] Session not sampled. Invalid `profileLifecycle` option."), !1);
	let t = e.profileSessionSampleRate;
	return eD(t)
		? t
			? Math.random() <= t
			: (O &&
					f.log(
						"[Profiling] Discarding profile because profileSessionSampleRate is not defined or set to 0",
					),
				!1)
		: (O && f.warn("[Profiling] Discarding profile because of invalid profileSessionSampleRate."),
			!1);
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/report-dialog.js
 * @license MIT
 */
/** @line 11 */
(function showReportDialog(options = {}) {
	const optionalDocument = WINDOW3.document;
	const injectionPoint = optionalDocument?.head || optionalDocument?.body;
	if (!injectionPoint) {
		DEBUG_BUILD5 && debug.error("[showReportDialog] Global document not defined");
		return;
	}
	const scope = getCurrentScope();
	const dsn = getClient()?.getDsn();
	if (!dsn) {
		DEBUG_BUILD5 && debug.error("[showReportDialog] DSN not configured");
		return;
	}
	const mergedOptions = {
		...options,
		user: {
			...scope.getUser(),
			...options.user,
		},
		eventId: options.eventId || lastEventId(),
	};
	const { onLoad: onLoad2, onClose, onError } = mergedOptions;
	if (!mergedOptions.eventId) {
		DEBUG_BUILD5 && debug.error("[showReportDialog] No event ID");
		onError?.(/* @__PURE__ */ new Error("No event ID to show the report dialog for"));
		return;
	}
	const script = WINDOW3.document.createElement("script");
	script.async = true;
	script.crossOrigin = "anonymous";
	try {
		script.src = getTrustedScriptURL(getReportDialogEndpoint(dsn, mergedOptions));
	} catch (error3) {
		DEBUG_BUILD5 && debug.error("[showReportDialog] Script URL was blocked", error3);
		onError?.(/* @__PURE__ */ new Error("Failed to load the report dialog script"));
		return;
	}
	if (onLoad2) script.onload = onLoad2;
	if (onError)
		script.onerror = () => {
			onError(/* @__PURE__ */ new Error("Failed to load the report dialog script"));
		};
	if (onClose) {
		const reportDialogClosedMessageHandler = (event) => {
			if (event.data === "__sentry_reportdialog_closed__")
				try {
					onClose();
				} finally {
					WINDOW3.removeEventListener("message", reportDialogClosedMessageHandler);
				}
		};
		WINDOW3.addEventListener("message", reportDialogClosedMessageHandler);
		script.addEventListener("error", () => {
			WINDOW3.removeEventListener("message", reportDialogClosedMessageHandler);
		});
	}
	injectionPoint.appendChild(script);
});
/** @line 11 */
(function V0(e = {}) {
	let t = T.document,
		n = t?.head || t?.body;
	if (!n) {
		O && f.error("[showReportDialog] Global document not defined");
		return;
	}
	let r = F(),
		i = v()?.getDsn();
	if (!i) {
		O && f.error("[showReportDialog] DSN not configured");
		return;
	}
	let s = { ...e, user: { ...r.getUser(), ...e.user }, eventId: e.eventId || ti() },
		{ onLoad: a, onClose: o, onError: l } = s;
	if (!s.eventId) {
		(O && f.error("[showReportDialog] No event ID"),
			l?.(new Error("No event ID to show the report dialog for")));
		return;
	}
	let c = T.document.createElement("script");
	((c.async = !0), (c.crossOrigin = "anonymous"));
	try {
		c.src = bn(Ds(i, s));
	} catch (p) {
		(O && f.error("[showReportDialog] Script URL was blocked", p),
			l?.(new Error("Failed to load the report dialog script")));
		return;
	}
	if (
		(a && (c.onload = a),
		l &&
			(c.onerror = () => {
				l(new Error("Failed to load the report dialog script"));
			}),
		o)
	) {
		let p = (u) => {
			if (u.data === "__sentry_reportdialog_closed__")
				try {
					o();
				} finally {
					T.removeEventListener("message", p);
				}
		};
		(T.addEventListener("message", p),
			c.addEventListener("error", () => {
				T.removeEventListener("message", p);
			}));
	}
	n.appendChild(c);
});
/** @line 11 */
(function gK(e = {}) {
	let t = c$.document,
		r = t?.head || t?.body;
	if (!r) {
		m6 && tn.error("[showReportDialog] Global document not defined");
		return;
	}
	let n = rw(),
		i = rI()?.getDsn();
	if (!i) {
		m6 && tn.error("[showReportDialog] DSN not configured");
		return;
	}
	let a = { ...e, user: { ...n.getUser(), ...e.user }, eventId: e.eventId || ad() },
		{ onLoad: o, onClose: s, onError: l } = a;
	if (!a.eventId) {
		(m6 && tn.error("[showReportDialog] No event ID"),
			l?.(Error("No event ID to show the report dialog for")));
		return;
	}
	let u = c$.document.createElement("script");
	((u.async = !0), (u.crossOrigin = "anonymous"));
	try {
		u.src = u9(aG(i, a));
	} catch (e) {
		(m6 && tn.error("[showReportDialog] Script URL was blocked", e),
			l?.(Error("Failed to load the report dialog script")));
		return;
	}
	if (
		(o && (u.onload = o),
		l &&
			(u.onerror = () => {
				l(Error("Failed to load the report dialog script"));
			}),
		s)
	) {
		let e = (t) => {
			if ("__sentry_reportdialog_closed__" === t.data)
				try {
					s();
				} finally {
					c$.removeEventListener("message", e);
				}
		};
		(c$.addEventListener("message", e),
			u.addEventListener("error", () => {
				c$.removeEventListener("message", e);
			}));
	}
	r.appendChild(u);
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/sdk.js
 * @license MIT
 */
/** @line 17 */
(function getDefaultIntegrations(_options) {
	return [
		eventFiltersIntegration(),
		functionToStringIntegration(),
		conversationIdIntegration(),
		browserApiErrorsIntegration(),
		breadcrumbsIntegration(),
		consoleIntegration(),
		globalHandlersIntegration(),
		linkedErrorsIntegration(),
		dedupeIntegration(),
		httpContextIntegration(),
		cultureContextIntegration(),
		browserSessionIntegration(),
	];
});
/** @line 83 */
(function init(userOptions = {}) {
	const options = captureOptionsSetByUser(userOptions);
	const shouldDisableBecauseIsBrowserExtenstion =
		!options.skipBrowserExtensionCheck && checkAndWarnIfIsEmbeddedBrowserExtension();
	let defaultIntegrations =
		options.defaultIntegrations == null
			? getDefaultIntegrations(options)
			: options.defaultIntegrations;
	const integrations = getIntegrationsToSetup({
		integrations: options.integrations,
		defaultIntegrations,
	});
	const clientOptions = {
		...options,
		...resolveBrowserTunnelOption(options),
		enabled: shouldDisableBecauseIsBrowserExtenstion ? false : options.enabled,
		stackParser: stackParserFromStackParserOptions(options.stackParser || defaultStackParser),
		integrations,
		transport: options.transport || makeFetchTransport,
	};
	setNormalizeStringifier(normalizeStringifyValue);
	return initAndBind(BrowserClient, clientOptions);
});
/** @line 83 */
(function z0(e = {}) {
	let t = Zb(e),
		n = !t.skipBrowserExtensionCheck && W0(),
		r = t.defaultIntegrations == null ? mg(t) : t.defaultIntegrations,
		i = cu({ integrations: t.integrations, defaultIntegrations: r }),
		s = {
			...t,
			...Wc(t),
			enabled: n ? !1 : t.enabled,
			stackParser: Up(t.stackParser || Yc),
			integrations: i,
			transport: t.transport || Yi,
		};
	return (Hp(np), Vb(zc, s));
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/stack-parsers.js
 * @license MIT
 */
/** @line 8 */
(function createFrame(filename, func, lineno, colno) {
	const frame = {
		filename,
		function: func === "<anonymous>" ? UNKNOWN_FUNCTION : func,
		in_app: true,
	};
	if (lineno !== void 0) frame.lineno = lineno;
	if (colno !== void 0) frame.colno = colno;
	return frame;
});
/** @line 8 */
(function ji(e, t, n, r) {
	let i = { filename: e, function: t === "<anonymous>" ? kt : t, in_app: !0 };
	return (n !== void 0 && (i.lineno = n), r !== void 0 && (i.colno = r), i);
});
/** @line 22 */
(line) => {
	const dataUriMatch = line.match(chromeDataUriRegex);
	if (dataUriMatch)
		return {
			filename: `<data:${dataUriMatch[2]}>`,
			function: dataUriMatch[1],
		};
	const noFnParts = chromeRegexNoFnName.exec(line);
	if (noFnParts) {
		const [, filename, line2, col] = noFnParts;
		return createFrame(filename, UNKNOWN_FUNCTION, +line2, +col);
	}
	const parts = chromeRegex.exec(line);
	if (parts) {
		if (parts[2]?.indexOf("eval") === 0) {
			const subMatch = chromeEvalRegex.exec(parts[2]);
			if (subMatch) {
				parts[2] = subMatch[1];
				parts[3] = subMatch[2];
				parts[4] = subMatch[3];
			}
		}
		const [func, filename] = extractSafariExtensionDetails(parts[1] || UNKNOWN_FUNCTION, parts[2]);
		return createFrame(
			filename,
			func,
			parts[3] ? +parts[3] : void 0,
			parts[4] ? +parts[4] : void 0,
		);
	}
};
/** @line 22 */
(e) => {
	let t = e.match(nM);
	if (t) return { filename: `<data:${t[2]}>`, function: t[1] };
	let n = ZL.exec(e);
	if (n) {
		let [, i, s, a] = n;
		return ji(i, kt, +s, +a);
	}
	let r = eM.exec(e);
	if (r) {
		if (r[2]?.indexOf("eval") === 0) {
			let a = tM.exec(r[2]);
			a && ((r[2] = a[1]), (r[3] = a[2]), (r[4] = a[3]));
		}
		let [i, s] = D0(r[1] || kt, r[2]);
		return ji(s, i, r[3] ? +r[3] : void 0, r[4] ? +r[4] : void 0);
	}
};
/** @line 50 */
(line) => {
	const parts = geckoREgex.exec(line);
	if (parts) {
		if (parts[3] && parts[3].indexOf(" > eval") > -1) {
			const subMatch = geckoEvalRegex.exec(parts[3]);
			if (subMatch) {
				parts[1] = parts[1] || "eval";
				parts[3] = subMatch[1];
				parts[4] = subMatch[2];
				parts[5] = "";
			}
		}
		let filename = parts[3];
		let func = parts[1] || UNKNOWN_FUNCTION;
		[func, filename] = extractSafariExtensionDetails(func, filename);
		return createFrame(
			filename,
			func,
			parts[4] ? +parts[4] : void 0,
			parts[5] ? +parts[5] : void 0,
		);
	}
};
/** @line 50 */
(e) => {
	let t = iM.exec(e);
	if (t) {
		if (t[3] && t[3].indexOf(" > eval") > -1) {
			let i = sM.exec(t[3]);
			i && ((t[1] = t[1] || "eval"), (t[3] = i[1]), (t[4] = i[2]), (t[5] = ""));
		}
		let n = t[3],
			r = t[1] || kt;
		return (([r, n] = D0(r, n)), ji(n, r, t[4] ? +t[4] : void 0, t[5] ? +t[5] : void 0));
	}
};
/** @line 70 */
(line) => {
	const parts = winjsRegex.exec(line);
	return parts
		? createFrame(parts[2], parts[1] || UNKNOWN_FUNCTION, +parts[3], parts[4] ? +parts[4] : void 0)
		: void 0;
};
/** @line 76 */
(line) => {
	const parts = opera10Regex.exec(line);
	return parts ? createFrame(parts[2], parts[3] || UNKNOWN_FUNCTION, +parts[1]) : void 0;
};
/** @line 82 */
(line) => {
	const parts = opera11Regex.exec(line);
	return parts
		? createFrame(parts[5], parts[3] || parts[4] || UNKNOWN_FUNCTION, +parts[1], +parts[2])
		: void 0;
};
/** @line 109 */
(func, filename) => {
	const isSafariExtension = func.indexOf("safari-extension") !== -1;
	const isSafariWebExtension = func.indexOf("safari-web-extension") !== -1;
	return isSafariExtension || isSafariWebExtension
		? [
				func.indexOf("@") !== -1 ? func.split("@")[0] : UNKNOWN_FUNCTION,
				isSafariExtension ? `safari-extension:${filename}` : `safari-web-extension:${filename}`,
			]
		: [func, filename];
};
/** @line 109 */
(e, t) => {
	let n = e.indexOf("safari-extension") !== -1,
		r = e.indexOf("safari-web-extension") !== -1;
	return n || r
		? [
				e.indexOf("@") !== -1 ? e.split("@")[0] : kt,
				n ? `safari-extension:${t}` : `safari-web-extension:${t}`,
			]
		: [e, t];
};
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/tracing/backgroundtab.js
 * @license MIT
 */
/** @line 10 */
(function registerBackgroundTabDetection() {
	if (WINDOW3.document)
		WINDOW3.document.addEventListener("visibilitychange", () => {
			const activeSpan = getActiveSpan();
			if (!activeSpan) return;
			const rootSpan = getRootSpan(activeSpan);
			if (WINDOW3.document.hidden && rootSpan) {
				const cancelledStatus = "cancelled";
				const {
					attributes: { [Vb]: op },
					status,
				} = spanToJSON(rootSpan);
				if (DEBUG_BUILD5)
					debug.log(
						`[Tracing] Transaction: ${cancelledStatus} -> since tab moved to the background, op: ${op}`,
					);
				if (status === "ok")
					rootSpan.setStatus({
						code: SPAN_STATUS_ERROR,
						message: cancelledStatus,
					});
				rootSpan.setAttribute(Lm, "document.hidden");
				rootSpan.end();
			}
		});
	else
		DEBUG_BUILD5 &&
			debug.warn(
				"[Tracing] Could not set up background tab detection due to lack of global document",
			);
});
/** @line 10 */
(function gT() {
	T.document
		? T.document.addEventListener("visibilitychange", () => {
				let e = ee();
				if (!e) return;
				let t = ce(e);
				if (T.document.hidden && t) {
					let n = "cancelled",
						{
							attributes: { [G]: r },
							status: i,
						} = V(t);
					(O && f.log(`[Tracing] Transaction: ${n} -> since tab moved to the background, op: ${r}`),
						i === "ok" && t.setStatus({ code: _s, message: n }),
						t.setAttribute(Kf, "document.hidden"),
						t.end());
				}
			})
		: O &&
			f.warn("[Tracing] Could not set up background tab detection due to lack of global document");
});
/** @line 11 */
() => {
	const activeSpan = getActiveSpan();
	if (!activeSpan) return;
	const rootSpan = getRootSpan(activeSpan);
	if (WINDOW3.document.hidden && rootSpan) {
		const cancelledStatus = "cancelled";
		const {
			attributes: { [Vb]: op },
			status,
		} = spanToJSON(rootSpan);
		if (DEBUG_BUILD5)
			debug.log(
				`[Tracing] Transaction: ${cancelledStatus} -> since tab moved to the background, op: ${op}`,
			);
		if (status === "ok")
			rootSpan.setStatus({
				code: SPAN_STATUS_ERROR,
				message: cancelledStatus,
			});
		rootSpan.setAttribute(Lm, "document.hidden");
		rootSpan.end();
	}
};
/** @line 11 */
() => {
	let e = ee();
	if (!e) return;
	let t = ce(e);
	if (T.document.hidden && t) {
		let n = "cancelled",
			{
				attributes: { [G]: r },
				status: i,
			} = V(t);
		(O && f.log(`[Tracing] Transaction: ${n} -> since tab moved to the background, op: ${r}`),
			i === "ok" && t.setStatus({ code: _s, message: n }),
			t.setAttribute(Kf, "document.hidden"),
			t.end());
	}
};
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/tracing/browserTracingIntegration.js
 * @license MIT
 */
/** @line 37 */
(options = {}) => {
	if ("enableElementTiming" in options)
		consoleSandbox(() => {
			console.warn(
				"[Sentry] `enableElementTiming` is deprecated and no longer has any effect. Use the standalone `elementTimingIntegration` instead.",
			);
		});
	const {
		enableInp,
		webVitals,
		enableLongTask,
		enableLongAnimationFrame,
		ignoreResourceSpans,
		traceFetch,
		traceXHR,
		shouldCreateSpanForRequest,
		enableHTTPTimings,
		onRequestSpanStart,
		onRequestSpanEnd,
		linkPreviousTrace,
		consistentTraceSampling,
	} = {
		...DEFAULT_FORWARDED_OPTIONS,
		...options,
	};
	return _browserTracingIntegration(options, (client) => {
		if (!client.addIntegration) return;
		const ignore = webVitals?.ignore ?? [];
		client.addIntegration(
			webVitalsIntegration({
				...webVitals,
				ignore: enableInp || ignore.includes("inp") ? ignore : [...ignore, "inp"],
			}),
		);
		if (enableLongTask || enableLongAnimationFrame)
			client.addIntegration(
				longTasksIntegration({
					enableLongTask,
					enableLongAnimationFrame,
				}),
			);
		client.addIntegration(resourcesIntegration({ ignoreResourceSpans }));
		const requestOptions = {
			shouldCreateSpanForRequest,
			enableHTTPTimings,
			onRequestSpanStart,
			onRequestSpanEnd,
		};
		if (traceFetch) client.addIntegration(fetchTracingIntegration(requestOptions));
		if (traceXHR) client.addIntegration(xhrTracingIntegration(requestOptions));
		if (linkPreviousTrace !== "off")
			client.addIntegration(
				linkedTracesIntegration({
					storage: linkPreviousTrace,
					consistentTraceSampling,
				}),
			);
	});
};
/** @line 37 */
(e = {}) => {
	"enableElementTiming" in e &&
		$e(() => {
			console.warn(
				"[Sentry] `enableElementTiming` is deprecated and no longer has any effect. Use the standalone `elementTimingIntegration` instead.",
			);
		});
	let {
		enableInp: t,
		webVitals: n,
		enableLongTask: r,
		enableLongAnimationFrame: i,
		ignoreResourceSpans: s,
		traceFetch: a,
		traceXHR: o,
		shouldCreateSpanForRequest: l,
		enableHTTPTimings: c,
		onRequestSpanStart: p,
		onRequestSpanEnd: u,
		linkPreviousTrace: d,
		consistentTraceSampling: m,
	} = { ...PP, ...e };
	return kT(e, (g) => {
		if (!g.addIntegration) return;
		let _ = n?.ignore ?? [];
		(g.addIntegration(rp({ ...n, ignore: t || _.includes("inp") ? _ : [..._, "inp"] })),
			(r || i) && g.addIntegration(_i({ enableLongTask: r, enableLongAnimationFrame: i })),
			g.addIntegration(bi({ ignoreResourceSpans: s })));
		let b = {
			shouldCreateSpanForRequest: l,
			enableHTTPTimings: c,
			onRequestSpanStart: p,
			onRequestSpanEnd: u,
		};
		(a && g.addIntegration(ap(b)),
			o && g.addIntegration(op(b)),
			d !== "off" && g.addIntegration(sp({ storage: d, consistentTraceSampling: m })));
	});
};
/** @line 37 */
(e = {}) => {
	"enableElementTiming" in e &&
		e9(() => {
			console.warn(
				"[Sentry] `enableElementTiming` is deprecated and no longer has any effect. Use the standalone `elementTimingIntegration` instead.",
			);
		});
	let {
		enableInp: t,
		webVitals: r,
		enableLongTask: n,
		enableLongAnimationFrame: i,
		ignoreResourceSpans: a,
		traceFetch: o,
		traceXHR: s,
		shouldCreateSpanForRequest: l,
		enableHTTPTimings: u,
		onRequestSpanStart: c,
		onRequestSpanEnd: d,
		linkPreviousTrace: p,
		consistentTraceSampling: f,
	} = { ...yb, ...e };
	return yk(e, (e) => {
		if (!e.addIntegration) return;
		let h = r?.ignore ?? [];
		(e.addIntegration(yd({ ...r, ignore: t || h.includes("inp") ? h : [...h, "inp"] })),
			(n || i) && e.addIntegration(u2({ enableLongTask: n, enableLongAnimationFrame: i })),
			e.addIntegration(u3({ ignoreResourceSpans: a })));
		let m = {
			shouldCreateSpanForRequest: l,
			enableHTTPTimings: u,
			onRequestSpanStart: c,
			onRequestSpanEnd: d,
		};
		(o && e.addIntegration(yy(m)),
			s && e.addIntegration(y_(m)),
			"off" !== p && e.addIntegration(yg({ storage: p, consistentTraceSampling: f })));
	});
};
/** @line 45 */
(client) => {
	if (!client.addIntegration) return;
	const ignore = webVitals?.ignore ?? [];
	client.addIntegration(
		webVitalsIntegration({
			...webVitals,
			ignore: enableInp || ignore.includes("inp") ? ignore : [...ignore, "inp"],
		}),
	);
	if (enableLongTask || enableLongAnimationFrame)
		client.addIntegration(
			longTasksIntegration({
				enableLongTask,
				enableLongAnimationFrame,
			}),
		);
	client.addIntegration(resourcesIntegration({ ignoreResourceSpans }));
	const requestOptions = {
		shouldCreateSpanForRequest,
		enableHTTPTimings,
		onRequestSpanStart,
		onRequestSpanEnd,
	};
	if (traceFetch) client.addIntegration(fetchTracingIntegration(requestOptions));
	if (traceXHR) client.addIntegration(xhrTracingIntegration(requestOptions));
	if (linkPreviousTrace !== "off")
		client.addIntegration(
			linkedTracesIntegration({
				storage: linkPreviousTrace,
				consistentTraceSampling,
			}),
		);
};
/** @line 45 */
(g) => {
	if (!g.addIntegration) return;
	let _ = n?.ignore ?? [];
	(g.addIntegration(rp({ ...n, ignore: t || _.includes("inp") ? _ : [..._, "inp"] })),
		(r || i) && g.addIntegration(_i({ enableLongTask: r, enableLongAnimationFrame: i })),
		g.addIntegration(bi({ ignoreResourceSpans: s })));
	let b = {
		shouldCreateSpanForRequest: l,
		enableHTTPTimings: c,
		onRequestSpanStart: p,
		onRequestSpanEnd: u,
	};
	(a && g.addIntegration(ap(b)),
		o && g.addIntegration(op(b)),
		d !== "off" && g.addIntegration(sp({ storage: d, consistentTraceSampling: m })));
};
/** @line 45 */
(e) => {
	if (!e.addIntegration) return;
	let h = r?.ignore ?? [];
	(e.addIntegration(yd({ ...r, ignore: t || h.includes("inp") ? h : [...h, "inp"] })),
		(n || i) && e.addIntegration(u2({ enableLongTask: n, enableLongAnimationFrame: i })),
		e.addIntegration(u3({ ignoreResourceSpans: a })));
	let m = {
		shouldCreateSpanForRequest: l,
		enableHTTPTimings: u,
		onRequestSpanStart: c,
		onRequestSpanEnd: d,
	};
	(o && e.addIntegration(yy(m)),
		s && e.addIntegration(y_(m)),
		"off" !== p && e.addIntegration(yg({ storage: p, consistentTraceSampling: f })));
};
/** @line 85 */
(function _browserTracingIntegration(options, addDefaultIntegrations) {
	const optionalWindowDocument = WINDOW3.document;
	const {
		beforeStartSpan,
		idleTimeout,
		finalTimeout,
		childSpanTimeout,
		markBackgroundSpan,
		instrumentPageLoad,
		instrumentNavigation,
		instrumentBfcacheRestore,
		detectRedirects,
		enableReportPageLoaded,
	} = {
		...DEFAULT_BROWSER_TRACING_OPTIONS,
		...options,
	};
	const _isBot = isBotUserAgent();
	let lastInteractionTimestamp;
	let _pageloadSpan;
	function _createRouteSpan(client, startSpanOptions, makeActive = true, url) {
		const isPageloadSpan = startSpanOptions.op === "pageload";
		const initialSpanName = startSpanOptions.name;
		const finalStartSpanOptions = beforeStartSpan
			? beforeStartSpan(startSpanOptions)
			: startSpanOptions;
		const urlObject = parseStringToURLObject(url || getLocationHref());
		const attributes = {
			[Hy]: urlObject?.pathname,
			...(urlObject &&
				!isURLObjectRelative(urlObject) && { [Fy]: filterCollectedUrl(urlObject.href) }),
			...finalStartSpanOptions.attributes,
		};
		if (initialSpanName !== finalStartSpanOptions.name) attributes[mg] = "custom";
		finalStartSpanOptions.attributes = attributes;
		if (!makeActive) {
			const now = dateTimestampInSeconds();
			startInactiveSpan({
				...finalStartSpanOptions,
				startTime: now,
			}).end(now);
			return;
		}
		const idleSpan = startIdleSpan(finalStartSpanOptions, {
			idleTimeout,
			finalTimeout,
			childSpanTimeout,
			disableAutoFinish: isPageloadSpan,
			trimIdleSpanEndTimestamp: !enableReportPageLoaded,
		});
		if (isPageloadSpan && enableReportPageLoaded) _pageloadSpan = idleSpan;
		setActiveIdleSpan(client, idleSpan);
		function emitFinish() {
			if (
				optionalWindowDocument &&
				["interactive", "complete"].includes(optionalWindowDocument.readyState)
			) {
				client.emit("idleSpanEnableAutoFinish", idleSpan);
				optionalWindowDocument.removeEventListener("readystatechange", emitFinish);
			}
		}
		if (isPageloadSpan && !enableReportPageLoaded && optionalWindowDocument) {
			optionalWindowDocument.addEventListener("readystatechange", emitFinish);
			emitFinish();
		}
	}
	return {
		name: BROWSER_TRACING_INTEGRATION_ID,
		setup(client) {
			if (_isBot) {
				DEBUG_BUILD5 &&
					debug.log("[Tracing] Skipping browserTracingIntegration setup for bot user agent.");
				return;
			}
			registerSpanErrorInstrumentation2();
			if (detectRedirects && optionalWindowDocument) {
				const interactionHandler = () => {
					lastInteractionTimestamp = timestampInSeconds();
				};
				addEventListener("click", interactionHandler, { capture: true });
				addEventListener("keydown", interactionHandler, {
					capture: true,
					passive: true,
				});
			}
			function maybeEndActiveSpan() {
				const activeSpan = getActiveIdleSpan(client);
				if (activeSpan && !spanToJSON(activeSpan).end_timestamp) {
					DEBUG_BUILD5 &&
						debug.log(
							`[Tracing] Finishing current active span with op: ${spanToJSON(activeSpan).attributes[Vb]}`,
						);
					activeSpan.setAttribute(Eb, "cancelled");
					activeSpan.end();
				}
			}
			client.on("beforeIdleSpanEnd", (span) => {
				if (getActiveIdleSpan(client) !== span) return;
				addPerformanceEntries(span, { spanStreamingEnabled: hasSpanStreamingEnabled(client) });
				setActiveIdleSpan(client, void 0);
				const scope = getCurrentScope();
				const oldPropagationContext = scope.getPropagationContext();
				scope.setPropagationContext({
					...oldPropagationContext,
					traceId: span.spanContext().traceId,
					sampled: spanIsSampled(span),
					dsc: getDynamicSamplingContextFromSpan(span),
				});
				if (_pageloadSpan === span) _pageloadSpan = void 0;
			});
			client.on("startNavigationSpan", (startSpanOptions, navigationOptions) => {
				if (getClient() !== client) return;
				if (navigationOptions?.isRedirect) {
					DEBUG_BUILD5 &&
						debug.warn(
							"[Tracing] Detected redirect, navigation span will not be the root span, but a child span.",
						);
					_createRouteSpan(
						client,
						{
							op: _,
							...startSpanOptions,
						},
						false,
						navigationOptions.url,
					);
					return;
				}
				lastInteractionTimestamp = void 0;
				maybeEndActiveSpan();
				const scope = getCurrentScope();
				scope.setPropagationContext({
					traceId: generateTraceId(),
					sampleRand: Math.random(),
					propagationSpanId: hasSpansEnabled() ? void 0 : generateSpanId(),
				});
				scope.setSDKProcessingMetadata({ normalizedRequest: void 0 });
				_createRouteSpan(
					client,
					{
						op: E,
						...startSpanOptions,
						parentSpan: null,
					},
					true,
					navigationOptions?.url,
				);
			});
			client.on("startPageLoadSpan", (startSpanOptions, traceOptions = {}) => {
				if (getClient() !== client) return;
				maybeEndActiveSpan();
				const sentryTrace =
					traceOptions.sentryTrace ||
					getMetaContent("sentry-trace") ||
					getServerTiming("sentry-trace");
				const baggage =
					traceOptions.baggage || getMetaContent("baggage") || getServerTiming("baggage");
				const propagationContext = propagationContextFromHeaders(sentryTrace, baggage);
				const scope = getCurrentScope();
				scope.setPropagationContext(propagationContext);
				if (!hasSpansEnabled()) scope.getPropagationContext().propagationSpanId = generateSpanId();
				const requestData = getHttpRequestData(client);
				scope.setSDKProcessingMetadata({
					normalizedRequest: {
						...requestData,
						url: filterCollectedUrl(requestData.url, client),
					},
				});
				_createRouteSpan(client, {
					op: e,
					...startSpanOptions,
				});
			});
			client.on("endPageloadSpan", () => {
				if (enableReportPageLoaded && _pageloadSpan) {
					_pageloadSpan.setAttribute(Eb, "reportPageLoaded");
					_pageloadSpan.end();
				}
			});
			WINDOW3.addEventListener?.("pagehide", () => {
				const activeSpan = getActiveIdleSpan(client);
				if (activeSpan && !spanToJSON(activeSpan).end_timestamp) {
					activeSpan.setAttribute(Eb, "documentHidden");
					activeSpan.end();
				}
				client.flush();
			});
		},
		afterAllSetup(client) {
			if (_isBot) return;
			_INTERNAL_ensureBrowserSpanStreaming(client);
			addDefaultIntegrations?.(client);
			let startingUrl = getLocationHref();
			if (WINDOW3.location) {
				if (instrumentPageLoad)
					startBrowserTracingPageLoadSpan(client, {
						name: hasSpanStreamingEnabled(client)
							? PAGELOAD_SPAN_NAME_FALLBACK
							: WINDOW3.location.pathname,
						attributes: {
							[mg]: "url",
							[Wb]: "auto.pageload.browser",
						},
					});
				if (instrumentNavigation)
					addHistoryInstrumentationHandler(({ to, from }) => {
						if (from === void 0 && startingUrl !== void 0 && startingUrl.indexOf(to) !== -1) {
							startingUrl = void 0;
							return;
						}
						startingUrl = void 0;
						const parsed = parseStringToURLObject(to);
						const activeSpan = getActiveIdleSpan(client);
						const navigationIsRedirect =
							activeSpan && detectRedirects && isRedirect(activeSpan, lastInteractionTimestamp);
						startBrowserTracingNavigationSpan(
							client,
							{
								name: hasSpanStreamingEnabled(client)
									? NAVIGATION_SPAN_NAME_FALLBACK
									: parsed?.pathname || WINDOW3.location.pathname,
								attributes: {
									[mg]: "url",
									[Wb]: "auto.navigation.browser",
								},
							},
							{
								url: to,
								isRedirect: navigationIsRedirect,
							},
						);
					});
				if (instrumentBfcacheRestore)
					WINDOW3.addEventListener?.("pageshow", (event) => {
						if (!event.persisted) return;
						startingUrl = void 0;
						startBrowserTracingNavigationSpan(
							client,
							{
								name: hasSpanStreamingEnabled(client)
									? NAVIGATION_SPAN_NAME_FALLBACK
									: WINDOW3.location?.pathname || "/",
								attributes: {
									[mg]: "url",
									[Wb]: "auto.navigation.browser.bfcache",
									[$t]: "back-forward-cache",
								},
							},
							{ url: WINDOW3.location?.href },
						);
					});
			}
			if (markBackgroundSpan) registerBackgroundTabDetection();
		},
	};
});
/** @line 85 */
(function kT(e, t) {
	let n = T.document,
		{
			beforeStartSpan: r,
			idleTimeout: i,
			finalTimeout: s,
			childSpanTimeout: a,
			markBackgroundSpan: o,
			instrumentPageLoad: l,
			instrumentNavigation: c,
			instrumentBfcacheRestore: p,
			detectRedirects: u,
			enableReportPageLoaded: d,
		} = { ...MP, ...e },
		m = ze(),
		g,
		_;
	function b(h, y, S = !0, w) {
		let L = y.op === "pageload",
			E = y.name,
			k = r ? r(y) : y,
			U = Le(w || Ye()),
			N = { [jt]: U?.pathname, ...(U && !pt(U) && { [ke]: oe(U.href) }), ...k.attributes };
		if ((E !== k.name && (N[Ke] = "custom"), (k.attributes = N), !S)) {
			let x = Jt();
			_t({ ...k, startTime: x }).end(x);
			return;
		}
		let I = ws(k, {
			idleTimeout: i,
			finalTimeout: s,
			childSpanTimeout: a,
			disableAutoFinish: L,
			trimIdleSpanEndTimestamp: !d,
		});
		(L && d && (_ = I), vT(h, I));
		function C() {
			n &&
				["interactive", "complete"].includes(n.readyState) &&
				(h.emit("idleSpanEnableAutoFinish", I), n.removeEventListener("readystatechange", C));
		}
		L && !d && n && (n.addEventListener("readystatechange", C), C());
	}
	return {
		name: LP,
		setup(h) {
			if (m) {
				O && f.log("[Tracing] Skipping browserTracingIntegration setup for bot user agent.");
				return;
			}
			if ((ip(), u && n)) {
				let S = () => {
					g = pe();
				};
				(addEventListener("click", S, { capture: !0 }),
					addEventListener("keydown", S, { capture: !0, passive: !0 }));
			}
			function y() {
				let S = Vi(h);
				S &&
					!V(S).end_timestamp &&
					(O && f.log(`[Tracing] Finishing current active span with op: ${V(S).attributes[G]}`),
					S.setAttribute(on, "cancelled"),
					S.end());
			}
			(h.on("beforeIdleSpanEnd", (S) => {
				if (Vi(h) !== S) return;
				(Md(S, { spanStreamingEnabled: ne(h) }), vT(h, void 0));
				let w = F(),
					L = w.getPropagationContext();
				(w.setPropagationContext({
					...L,
					traceId: S.spanContext().traceId,
					sampled: ht(S),
					dsc: He(S),
				}),
					_ === S && (_ = void 0));
			}),
				h.on("startNavigationSpan", (S, w) => {
					if (v() !== h) return;
					if (w?.isRedirect) {
						(O &&
							f.warn(
								"[Tracing] Detected redirect, navigation span will not be the root span, but a child span.",
							),
							b(h, { op: G_, ...S }, !1, w.url));
						return;
					}
					((g = void 0), y());
					let L = F();
					(L.setPropagationContext({
						traceId: Zt(),
						sampleRand: Math.random(),
						propagationSpanId: Fe() ? void 0 : en(),
					}),
						L.setSDKProcessingMetadata({ normalizedRequest: void 0 }),
						b(h, { op: ii, ...S, parentSpan: null }, !0, w?.url));
				}),
				h.on("startPageLoadSpan", (S, w = {}) => {
					if (v() !== h) return;
					y();
					let L = w.sentryTrace || bT("sentry-trace") || yT("sentry-trace"),
						E = w.baggage || bT("baggage") || yT("baggage"),
						k = lo(L, E),
						U = F();
					(U.setPropagationContext(k),
						Fe() || (U.getPropagationContext().propagationSpanId = en()));
					let N = Ei(h);
					(U.setSDKProcessingMetadata({ normalizedRequest: { ...N, url: oe(N.url, h) } }),
						b(h, { op: qo, ...S }));
				}),
				h.on("endPageloadSpan", () => {
					d && _ && (_.setAttribute(on, "reportPageLoaded"), _.end());
				}),
				T.addEventListener?.("pagehide", () => {
					let S = Vi(h);
					(S && !V(S).end_timestamp && (S.setAttribute(on, "documentHidden"), S.end()), h.flush());
				}));
		},
		afterAllSetup(h) {
			if (m) return;
			(gr(h), t?.(h));
			let y = Ye();
			(T.location &&
				(l &&
					Sg(h, {
						name: ne(h) ? Zo : T.location.pathname,
						attributes: { [Ke]: "url", [Z]: "auto.pageload.browser" },
					}),
				c &&
					yn(({ to: S, from: w }) => {
						if (w === void 0 && y !== void 0 && y.indexOf(S) !== -1) {
							y = void 0;
							return;
						}
						y = void 0;
						let L = Le(S),
							E = Vi(h),
							k = E && u && FP(E, g);
						lp(
							h,
							{
								name: ne(h) ? Ls : L?.pathname || T.location.pathname,
								attributes: { [Ke]: "url", [Z]: "auto.navigation.browser" },
							},
							{ url: S, isRedirect: k },
						);
					}),
				p &&
					T.addEventListener?.("pageshow", (S) => {
						S.persisted &&
							((y = void 0),
							lp(
								h,
								{
									name: ne(h) ? Ls : T.location?.pathname || "/",
									attributes: {
										[Ke]: "url",
										[Z]: "auto.navigation.browser.bfcache",
										[wn]: "back-forward-cache",
									},
								},
								{ url: T.location?.href },
							));
					})),
				o && gT());
		},
	};
});
/** @line 99 */
(function _createRouteSpan(client, startSpanOptions, makeActive = true, url) {
	const isPageloadSpan = startSpanOptions.op === "pageload";
	const initialSpanName = startSpanOptions.name;
	const finalStartSpanOptions = beforeStartSpan
		? beforeStartSpan(startSpanOptions)
		: startSpanOptions;
	const urlObject = parseStringToURLObject(url || getLocationHref());
	const attributes = {
		[Hy]: urlObject?.pathname,
		...(urlObject &&
			!isURLObjectRelative(urlObject) && { [Fy]: filterCollectedUrl(urlObject.href) }),
		...finalStartSpanOptions.attributes,
	};
	if (initialSpanName !== finalStartSpanOptions.name) attributes[mg] = "custom";
	finalStartSpanOptions.attributes = attributes;
	if (!makeActive) {
		const now = dateTimestampInSeconds();
		startInactiveSpan({
			...finalStartSpanOptions,
			startTime: now,
		}).end(now);
		return;
	}
	const idleSpan = startIdleSpan(finalStartSpanOptions, {
		idleTimeout,
		finalTimeout,
		childSpanTimeout,
		disableAutoFinish: isPageloadSpan,
		trimIdleSpanEndTimestamp: !enableReportPageLoaded,
	});
	if (isPageloadSpan && enableReportPageLoaded) _pageloadSpan = idleSpan;
	setActiveIdleSpan(client, idleSpan);
	function emitFinish() {
		if (
			optionalWindowDocument &&
			["interactive", "complete"].includes(optionalWindowDocument.readyState)
		) {
			client.emit("idleSpanEnableAutoFinish", idleSpan);
			optionalWindowDocument.removeEventListener("readystatechange", emitFinish);
		}
	}
	if (isPageloadSpan && !enableReportPageLoaded && optionalWindowDocument) {
		optionalWindowDocument.addEventListener("readystatechange", emitFinish);
		emitFinish();
	}
});
/** @line 99 */
(function b(h, y, S = !0, w) {
	let L = y.op === "pageload",
		E = y.name,
		k = r ? r(y) : y,
		U = Le(w || Ye()),
		N = { [jt]: U?.pathname, ...(U && !pt(U) && { [ke]: oe(U.href) }), ...k.attributes };
	if ((E !== k.name && (N[Ke] = "custom"), (k.attributes = N), !S)) {
		let x = Jt();
		_t({ ...k, startTime: x }).end(x);
		return;
	}
	let I = ws(k, {
		idleTimeout: i,
		finalTimeout: s,
		childSpanTimeout: a,
		disableAutoFinish: L,
		trimIdleSpanEndTimestamp: !d,
	});
	(L && d && (_ = I), vT(h, I));
	function C() {
		n &&
			["interactive", "complete"].includes(n.readyState) &&
			(h.emit("idleSpanEnableAutoFinish", I), n.removeEventListener("readystatechange", C));
	}
	L && !d && n && (n.addEventListener("readystatechange", C), C());
});
/** @line 99 */
(function g(e, t, r = !0, u) {
	let c = "pageload" === t.op,
		d = t.name,
		p = a ? a(t) : t,
		f = oy(u || u5()),
		m = { [eV]: f?.pathname, ...(f && !og(f) && { [eG]: of(f.href) }), ...p.attributes };
	if ((d !== p.name && (m[eB] = "custom"), (p.attributes = m), !r)) {
		let e = t3();
		iB({ ...p, startTime: e }).end(e);
		return;
	}
	let y = iz(p, {
		idleTimeout: o,
		finalTimeout: s,
		childSpanTimeout: l,
		disableAutoFinish: c,
		trimIdleSpanEndTimestamp: !h,
	});
	function _() {
		i &&
			["interactive", "complete"].includes(i.readyState) &&
			(e.emit("idleSpanEnableAutoFinish", y), i.removeEventListener("readystatechange", _));
	}
	(c && h && (n = y),
		tA(e, yC, y),
		c && !h && i && (i.addEventListener("readystatechange", _), _()));
});
/** @line 128 */
(function emitFinish() {
	if (
		optionalWindowDocument &&
		["interactive", "complete"].includes(optionalWindowDocument.readyState)
	) {
		client.emit("idleSpanEnableAutoFinish", idleSpan);
		optionalWindowDocument.removeEventListener("readystatechange", emitFinish);
	}
});
/** @line 141 */
({
	method(client) {
		if (_isBot) {
			DEBUG_BUILD5 &&
				debug.log("[Tracing] Skipping browserTracingIntegration setup for bot user agent.");
			return;
		}
		registerSpanErrorInstrumentation2();
		if (detectRedirects && optionalWindowDocument) {
			const interactionHandler = () => {
				lastInteractionTimestamp = timestampInSeconds();
			};
			addEventListener("click", interactionHandler, { capture: true });
			addEventListener("keydown", interactionHandler, {
				capture: true,
				passive: true,
			});
		}
		function maybeEndActiveSpan() {
			const activeSpan = getActiveIdleSpan(client);
			if (activeSpan && !spanToJSON(activeSpan).end_timestamp) {
				DEBUG_BUILD5 &&
					debug.log(
						`[Tracing] Finishing current active span with op: ${spanToJSON(activeSpan).attributes[Vb]}`,
					);
				activeSpan.setAttribute(Eb, "cancelled");
				activeSpan.end();
			}
		}
		client.on("beforeIdleSpanEnd", (span) => {
			if (getActiveIdleSpan(client) !== span) return;
			addPerformanceEntries(span, { spanStreamingEnabled: hasSpanStreamingEnabled(client) });
			setActiveIdleSpan(client, void 0);
			const scope = getCurrentScope();
			const oldPropagationContext = scope.getPropagationContext();
			scope.setPropagationContext({
				...oldPropagationContext,
				traceId: span.spanContext().traceId,
				sampled: spanIsSampled(span),
				dsc: getDynamicSamplingContextFromSpan(span),
			});
			if (_pageloadSpan === span) _pageloadSpan = void 0;
		});
		client.on("startNavigationSpan", (startSpanOptions, navigationOptions) => {
			if (getClient() !== client) return;
			if (navigationOptions?.isRedirect) {
				DEBUG_BUILD5 &&
					debug.warn(
						"[Tracing] Detected redirect, navigation span will not be the root span, but a child span.",
					);
				_createRouteSpan(
					client,
					{
						op: _,
						...startSpanOptions,
					},
					false,
					navigationOptions.url,
				);
				return;
			}
			lastInteractionTimestamp = void 0;
			maybeEndActiveSpan();
			const scope = getCurrentScope();
			scope.setPropagationContext({
				traceId: generateTraceId(),
				sampleRand: Math.random(),
				propagationSpanId: hasSpansEnabled() ? void 0 : generateSpanId(),
			});
			scope.setSDKProcessingMetadata({ normalizedRequest: void 0 });
			_createRouteSpan(
				client,
				{
					op: E,
					...startSpanOptions,
					parentSpan: null,
				},
				true,
				navigationOptions?.url,
			);
		});
		client.on("startPageLoadSpan", (startSpanOptions, traceOptions = {}) => {
			if (getClient() !== client) return;
			maybeEndActiveSpan();
			const sentryTrace =
				traceOptions.sentryTrace ||
				getMetaContent("sentry-trace") ||
				getServerTiming("sentry-trace");
			const baggage =
				traceOptions.baggage || getMetaContent("baggage") || getServerTiming("baggage");
			const propagationContext = propagationContextFromHeaders(sentryTrace, baggage);
			const scope = getCurrentScope();
			scope.setPropagationContext(propagationContext);
			if (!hasSpansEnabled()) scope.getPropagationContext().propagationSpanId = generateSpanId();
			const requestData = getHttpRequestData(client);
			scope.setSDKProcessingMetadata({
				normalizedRequest: {
					...requestData,
					url: filterCollectedUrl(requestData.url, client),
				},
			});
			_createRouteSpan(client, {
				op: e,
				...startSpanOptions,
			});
		});
		client.on("endPageloadSpan", () => {
			if (enableReportPageLoaded && _pageloadSpan) {
				_pageloadSpan.setAttribute(Eb, "reportPageLoaded");
				_pageloadSpan.end();
			}
		});
		WINDOW3.addEventListener?.("pagehide", () => {
			const activeSpan = getActiveIdleSpan(client);
			if (activeSpan && !spanToJSON(activeSpan).end_timestamp) {
				activeSpan.setAttribute(Eb, "documentHidden");
				activeSpan.end();
			}
			client.flush();
		});
	},
});
/** @line 141 */
({
	method(h) {
		if (m) {
			O && f.log("[Tracing] Skipping browserTracingIntegration setup for bot user agent.");
			return;
		}
		if ((ip(), u && n)) {
			let S = () => {
				g = pe();
			};
			(addEventListener("click", S, { capture: !0 }),
				addEventListener("keydown", S, { capture: !0, passive: !0 }));
		}
		function y() {
			let S = Vi(h);
			S &&
				!V(S).end_timestamp &&
				(O && f.log(`[Tracing] Finishing current active span with op: ${V(S).attributes[G]}`),
				S.setAttribute(on, "cancelled"),
				S.end());
		}
		(h.on("beforeIdleSpanEnd", (S) => {
			if (Vi(h) !== S) return;
			(Md(S, { spanStreamingEnabled: ne(h) }), vT(h, void 0));
			let w = F(),
				L = w.getPropagationContext();
			(w.setPropagationContext({
				...L,
				traceId: S.spanContext().traceId,
				sampled: ht(S),
				dsc: He(S),
			}),
				_ === S && (_ = void 0));
		}),
			h.on("startNavigationSpan", (S, w) => {
				if (v() !== h) return;
				if (w?.isRedirect) {
					(O &&
						f.warn(
							"[Tracing] Detected redirect, navigation span will not be the root span, but a child span.",
						),
						b(h, { op: G_, ...S }, !1, w.url));
					return;
				}
				((g = void 0), y());
				let L = F();
				(L.setPropagationContext({
					traceId: Zt(),
					sampleRand: Math.random(),
					propagationSpanId: Fe() ? void 0 : en(),
				}),
					L.setSDKProcessingMetadata({ normalizedRequest: void 0 }),
					b(h, { op: ii, ...S, parentSpan: null }, !0, w?.url));
			}),
			h.on("startPageLoadSpan", (S, w = {}) => {
				if (v() !== h) return;
				y();
				let L = w.sentryTrace || bT("sentry-trace") || yT("sentry-trace"),
					E = w.baggage || bT("baggage") || yT("baggage"),
					k = lo(L, E),
					U = F();
				(U.setPropagationContext(k), Fe() || (U.getPropagationContext().propagationSpanId = en()));
				let N = Ei(h);
				(U.setSDKProcessingMetadata({ normalizedRequest: { ...N, url: oe(N.url, h) } }),
					b(h, { op: qo, ...S }));
			}),
			h.on("endPageloadSpan", () => {
				d && _ && (_.setAttribute(on, "reportPageLoaded"), _.end());
			}),
			T.addEventListener?.("pagehide", () => {
				let S = Vi(h);
				(S && !V(S).end_timestamp && (S.setAttribute(on, "documentHidden"), S.end()), h.flush());
			}));
	},
});
/** @line 157 */
(function maybeEndActiveSpan() {
	const activeSpan = getActiveIdleSpan(client);
	if (activeSpan && !spanToJSON(activeSpan).end_timestamp) {
		DEBUG_BUILD5 &&
			debug.log(
				`[Tracing] Finishing current active span with op: ${spanToJSON(activeSpan).attributes[Vb]}`,
			);
		activeSpan.setAttribute(Eb, "cancelled");
		activeSpan.end();
	}
});
/** @line 157 */
(function y() {
	let S = Vi(h);
	S &&
		!V(S).end_timestamp &&
		(O && f.log(`[Tracing] Finishing current active span with op: ${V(S).attributes[G]}`),
		S.setAttribute(on, "cancelled"),
		S.end());
});
/** @line 157 */
(function t() {
	let t = e[yC];
	t &&
		!no(t).end_timestamp &&
		(m6 && tn.log(`[Tracing] Finishing current active span with op: ${no(t).attributes[eP]}`),
		t.setAttribute(eM, "cancelled"),
		t.end());
});
/** @line 165 */
(span) => {
	if (getActiveIdleSpan(client) !== span) return;
	addPerformanceEntries(span, { spanStreamingEnabled: hasSpanStreamingEnabled(client) });
	setActiveIdleSpan(client, void 0);
	const scope = getCurrentScope();
	const oldPropagationContext = scope.getPropagationContext();
	scope.setPropagationContext({
		...oldPropagationContext,
		traceId: span.spanContext().traceId,
		sampled: spanIsSampled(span),
		dsc: getDynamicSamplingContextFromSpan(span),
	});
	if (_pageloadSpan === span) _pageloadSpan = void 0;
};
/** @line 165 */
(S) => {
	if (Vi(h) !== S) return;
	(Md(S, { spanStreamingEnabled: ne(h) }), vT(h, void 0));
	let w = F(),
		L = w.getPropagationContext();
	(w.setPropagationContext({ ...L, traceId: S.spanContext().traceId, sampled: ht(S), dsc: He(S) }),
		_ === S && (_ = void 0));
};
/** @line 179 */
(startSpanOptions, navigationOptions) => {
	if (getClient() !== client) return;
	if (navigationOptions?.isRedirect) {
		DEBUG_BUILD5 &&
			debug.warn(
				"[Tracing] Detected redirect, navigation span will not be the root span, but a child span.",
			);
		_createRouteSpan(
			client,
			{
				op: _,
				...startSpanOptions,
			},
			false,
			navigationOptions.url,
		);
		return;
	}
	lastInteractionTimestamp = void 0;
	maybeEndActiveSpan();
	const scope = getCurrentScope();
	scope.setPropagationContext({
		traceId: generateTraceId(),
		sampleRand: Math.random(),
		propagationSpanId: hasSpansEnabled() ? void 0 : generateSpanId(),
	});
	scope.setSDKProcessingMetadata({ normalizedRequest: void 0 });
	_createRouteSpan(
		client,
		{
			op: E,
			...startSpanOptions,
			parentSpan: null,
		},
		true,
		navigationOptions?.url,
	);
};
/** @line 179 */
(S, w) => {
	if (v() !== h) return;
	if (w?.isRedirect) {
		(O &&
			f.warn(
				"[Tracing] Detected redirect, navigation span will not be the root span, but a child span.",
			),
			b(h, { op: G_, ...S }, !1, w.url));
		return;
	}
	((g = void 0), y());
	let L = F();
	(L.setPropagationContext({
		traceId: Zt(),
		sampleRand: Math.random(),
		propagationSpanId: Fe() ? void 0 : en(),
	}),
		L.setSDKProcessingMetadata({ normalizedRequest: void 0 }),
		b(h, { op: ii, ...S, parentSpan: null }, !0, w?.url));
};
/** @line 204 */
(startSpanOptions, traceOptions = {}) => {
	if (getClient() !== client) return;
	maybeEndActiveSpan();
	const sentryTrace =
		traceOptions.sentryTrace || getMetaContent("sentry-trace") || getServerTiming("sentry-trace");
	const baggage = traceOptions.baggage || getMetaContent("baggage") || getServerTiming("baggage");
	const propagationContext = propagationContextFromHeaders(sentryTrace, baggage);
	const scope = getCurrentScope();
	scope.setPropagationContext(propagationContext);
	if (!hasSpansEnabled()) scope.getPropagationContext().propagationSpanId = generateSpanId();
	const requestData = getHttpRequestData(client);
	scope.setSDKProcessingMetadata({
		normalizedRequest: {
			...requestData,
			url: filterCollectedUrl(requestData.url, client),
		},
	});
	_createRouteSpan(client, {
		op: e,
		...startSpanOptions,
	});
};
/** @line 204 */
(S, w = {}) => {
	if (v() !== h) return;
	y();
	let L = w.sentryTrace || bT("sentry-trace") || yT("sentry-trace"),
		E = w.baggage || bT("baggage") || yT("baggage"),
		k = lo(L, E),
		U = F();
	(U.setPropagationContext(k), Fe() || (U.getPropagationContext().propagationSpanId = en()));
	let N = Ei(h);
	(U.setSDKProcessingMetadata({ normalizedRequest: { ...N, url: oe(N.url, h) } }),
		b(h, { op: qo, ...S }));
};
/** @line 204 */
(r, n = {}) => {
	if (rI() !== e) return;
	t();
	let i = r5(
			n.sentryTrace || yT("sentry-trace") || yI("sentry-trace"),
			n.baggage || yT("baggage") || yI("baggage"),
		),
		a = rw();
	(a.setPropagationContext(i), nx() || (a.getPropagationContext().propagationSpanId = rr()));
	let o = cW(e);
	(a.setSDKProcessingMetadata({ normalizedRequest: { ...o, url: of(o.url, e) } }),
		g(e, { op: aw, ...r }));
};
/** @line 229 */
() => {
	const activeSpan = getActiveIdleSpan(client);
	if (activeSpan && !spanToJSON(activeSpan).end_timestamp) {
		activeSpan.setAttribute(Eb, "documentHidden");
		activeSpan.end();
	}
	client.flush();
};
/** @line 229 */
() => {
	let S = Vi(h);
	(S && !V(S).end_timestamp && (S.setAttribute(on, "documentHidden"), S.end()), h.flush());
};
/** @line 229 */
() => {
	let t = e[yC];
	(t && !no(t).end_timestamp && (t.setAttribute(eM, "documentHidden"), t.end()), e.flush());
};
/** @line 238 */
({
	method(client) {
		if (_isBot) return;
		_INTERNAL_ensureBrowserSpanStreaming(client);
		addDefaultIntegrations?.(client);
		let startingUrl = getLocationHref();
		if (WINDOW3.location) {
			if (instrumentPageLoad)
				startBrowserTracingPageLoadSpan(client, {
					name: hasSpanStreamingEnabled(client)
						? PAGELOAD_SPAN_NAME_FALLBACK
						: WINDOW3.location.pathname,
					attributes: {
						[mg]: "url",
						[Wb]: "auto.pageload.browser",
					},
				});
			if (instrumentNavigation)
				addHistoryInstrumentationHandler(({ to, from }) => {
					if (from === void 0 && startingUrl !== void 0 && startingUrl.indexOf(to) !== -1) {
						startingUrl = void 0;
						return;
					}
					startingUrl = void 0;
					const parsed = parseStringToURLObject(to);
					const activeSpan = getActiveIdleSpan(client);
					const navigationIsRedirect =
						activeSpan && detectRedirects && isRedirect(activeSpan, lastInteractionTimestamp);
					startBrowserTracingNavigationSpan(
						client,
						{
							name: hasSpanStreamingEnabled(client)
								? NAVIGATION_SPAN_NAME_FALLBACK
								: parsed?.pathname || WINDOW3.location.pathname,
							attributes: {
								[mg]: "url",
								[Wb]: "auto.navigation.browser",
							},
						},
						{
							url: to,
							isRedirect: navigationIsRedirect,
						},
					);
				});
			if (instrumentBfcacheRestore)
				WINDOW3.addEventListener?.("pageshow", (event) => {
					if (!event.persisted) return;
					startingUrl = void 0;
					startBrowserTracingNavigationSpan(
						client,
						{
							name: hasSpanStreamingEnabled(client)
								? NAVIGATION_SPAN_NAME_FALLBACK
								: WINDOW3.location?.pathname || "/",
							attributes: {
								[mg]: "url",
								[Wb]: "auto.navigation.browser.bfcache",
								[$t]: "back-forward-cache",
							},
						},
						{ url: WINDOW3.location?.href },
					);
				});
		}
		if (markBackgroundSpan) registerBackgroundTabDetection();
	},
});
/** @line 238 */
({
	method(h) {
		if (m) return;
		(gr(h), t?.(h));
		let y = Ye();
		(T.location &&
			(l &&
				Sg(h, {
					name: ne(h) ? Zo : T.location.pathname,
					attributes: { [Ke]: "url", [Z]: "auto.pageload.browser" },
				}),
			c &&
				yn(({ to: S, from: w }) => {
					if (w === void 0 && y !== void 0 && y.indexOf(S) !== -1) {
						y = void 0;
						return;
					}
					y = void 0;
					let L = Le(S),
						E = Vi(h),
						k = E && u && FP(E, g);
					lp(
						h,
						{
							name: ne(h) ? Ls : L?.pathname || T.location.pathname,
							attributes: { [Ke]: "url", [Z]: "auto.navigation.browser" },
						},
						{ url: S, isRedirect: k },
					);
				}),
			p &&
				T.addEventListener?.("pageshow", (S) => {
					S.persisted &&
						((y = void 0),
						lp(
							h,
							{
								name: ne(h) ? Ls : T.location?.pathname || "/",
								attributes: {
									[Ke]: "url",
									[Z]: "auto.navigation.browser.bfcache",
									[wn]: "back-forward-cache",
								},
							},
							{ url: T.location?.href },
						));
				})),
			o && gT());
	},
});
/** @line 251 */
({ to, from }) => {
	if (from === void 0 && startingUrl !== void 0 && startingUrl.indexOf(to) !== -1) {
		startingUrl = void 0;
		return;
	}
	startingUrl = void 0;
	const parsed = parseStringToURLObject(to);
	const activeSpan = getActiveIdleSpan(client);
	const navigationIsRedirect =
		activeSpan && detectRedirects && isRedirect(activeSpan, lastInteractionTimestamp);
	startBrowserTracingNavigationSpan(
		client,
		{
			name: hasSpanStreamingEnabled(client)
				? NAVIGATION_SPAN_NAME_FALLBACK
				: parsed?.pathname || WINDOW3.location.pathname,
			attributes: {
				[mg]: "url",
				[Wb]: "auto.navigation.browser",
			},
		},
		{
			url: to,
			isRedirect: navigationIsRedirect,
		},
	);
};
/** @line 251 */
({ to: S, from: w }) => {
	if (w === void 0 && y !== void 0 && y.indexOf(S) !== -1) {
		y = void 0;
		return;
	}
	y = void 0;
	let L = Le(S),
		E = Vi(h),
		k = E && u && FP(E, g);
	lp(
		h,
		{
			name: ne(h) ? Ls : L?.pathname || T.location.pathname,
			attributes: { [Ke]: "url", [Z]: "auto.navigation.browser" },
		},
		{ url: S, isRedirect: k },
	);
};
/** @line 251 */
({ to: t, from: i }) => {
	var a, o;
	let s, l;
	if (void 0 === i && void 0 !== n && -1 !== n.indexOf(t)) {
		n = void 0;
		return;
	}
	n = void 0;
	let u = oy(t),
		c = e[yC],
		d =
			c &&
			f &&
			((a = c),
			(o = r),
			(s = no(a)),
			!((l = t3()) - s.start_timestamp > 1.5) && (!o || !(l - o <= 1.5)));
	yx(
		e,
		{
			name: n1(e) ? aF : u?.pathname || c$.location.pathname,
			attributes: { [eB]: "url", [eD]: "auto.navigation.browser" },
		},
		{ url: t, isRedirect: d },
	);
};
/** @line 280 */
(event) => {
	if (!event.persisted) return;
	startingUrl = void 0;
	startBrowserTracingNavigationSpan(
		client,
		{
			name: hasSpanStreamingEnabled(client)
				? NAVIGATION_SPAN_NAME_FALLBACK
				: WINDOW3.location?.pathname || "/",
			attributes: {
				[mg]: "url",
				[Wb]: "auto.navigation.browser.bfcache",
				[$t]: "back-forward-cache",
			},
		},
		{ url: WINDOW3.location?.href },
	);
};
/** @line 280 */
(S) => {
	S.persisted &&
		((y = void 0),
		lp(
			h,
			{
				name: ne(h) ? Ls : T.location?.pathname || "/",
				attributes: {
					[Ke]: "url",
					[Z]: "auto.navigation.browser.bfcache",
					[wn]: "back-forward-cache",
				},
			},
			{ url: T.location?.href },
		));
};
/** @line 304 */
(function startBrowserTracingPageLoadSpan(client, spanOptions, traceOptions) {
	const isFallbackSpanName = spanOptions.name === PAGELOAD_SPAN_NAME_FALLBACK;
	getCurrentScope().setTransactionName(
		isFallbackSpanName ? WINDOW3.location?.pathname : spanOptions.name,
	);
	const timeOrigin = browserPerformanceTimeOrigin();
	const pageloadSpanOptions = {
		...spanOptions,
		startTime: spanOptions.startTime ?? (timeOrigin ? timeOrigin / 1e3 : void 0),
	};
	client.emit("startPageLoadSpan", pageloadSpanOptions, traceOptions);
	const pageloadSpan = getActiveIdleSpan(client);
	if (pageloadSpan) client.emit("afterStartPageLoadSpan", pageloadSpan);
	return pageloadSpan;
});
/** @line 304 */
(function Sg(e, t, n) {
	let r = t.name === Zo;
	F().setTransactionName(r ? T.location?.pathname : t.name);
	let i = Lt(),
		s = { ...t, startTime: t.startTime ?? (i ? i / 1e3 : void 0) };
	e.emit("startPageLoadSpan", s, n);
	let a = Vi(e);
	return (a && e.emit("afterStartPageLoadSpan", a), a);
});
/** @line 304 */
(function yE(e, t, r) {
	let n = t.name === a$;
	rw().setTransactionName(n ? c$.location?.pathname : t.name);
	let i = t9(),
		a = { ...t, startTime: t.startTime ?? (i ? i / 1e3 : void 0) };
	e.emit("startPageLoadSpan", a, r);
	let o = e[yC];
	return (o && e.emit("afterStartPageLoadSpan", o), o);
});
/** @line 321 */
(function startBrowserTracingNavigationSpan(client, spanOptions, options) {
	const { url, isRedirect: isRedirect2 } = options || {};
	client.emit("beforeStartNavigationSpan", spanOptions, {
		isRedirect: isRedirect2,
		url,
	});
	client.emit("startNavigationSpan", spanOptions, {
		isRedirect: isRedirect2,
		url,
	});
	const scope = getCurrentScope();
	const isFallbackSpanName = spanOptions.name === NAVIGATION_SPAN_NAME_FALLBACK;
	scope.setTransactionName(
		isFallbackSpanName
			? (url && parseStringToURLObject(url)?.pathname) || WINDOW3.location?.pathname
			: spanOptions.name,
	);
	if (url && !isRedirect2)
		scope.setSDKProcessingMetadata({
			normalizedRequest: {
				...getHttpRequestData(client),
				url: filterCollectedUrl(url, client),
			},
		});
	return getActiveIdleSpan(client);
});
/** @line 321 */
(function lp(e, t, n) {
	let { url: r, isRedirect: i } = n || {};
	(e.emit("beforeStartNavigationSpan", t, { isRedirect: i, url: r }),
		e.emit("startNavigationSpan", t, { isRedirect: i, url: r }));
	let s = F(),
		a = t.name === Ls;
	return (
		s.setTransactionName(a ? (r && Le(r)?.pathname) || T.location?.pathname : t.name),
		r && !i && s.setSDKProcessingMetadata({ normalizedRequest: { ...Ei(e), url: oe(r, e) } }),
		Vi(e)
	);
});
/** @line 321 */
(function yx(e, t, r) {
	let { url: n, isRedirect: i } = r || {};
	(e.emit("beforeStartNavigationSpan", t, { isRedirect: i, url: n }),
		e.emit("startNavigationSpan", t, { isRedirect: i, url: n }));
	let a = rw(),
		o = t.name === aF;
	return (
		a.setTransactionName(o ? (n && oy(n)?.pathname) || c$.location?.pathname : t.name),
		n && !i && a.setSDKProcessingMetadata({ normalizedRequest: { ...cW(e), url: of(n, e) } }),
		e[yC]
	);
});
/** @line 356 */
(function isRedirect(activeSpan, lastInteractionTimestamp) {
	const spanData = spanToJSON(activeSpan);
	const now = dateTimestampInSeconds();
	if (now - spanData.start_timestamp > REDIRECT_THRESHOLD) return false;
	if (lastInteractionTimestamp && now - lastInteractionTimestamp <= REDIRECT_THRESHOLD)
		return false;
	return true;
});
/** @line 356 */
(function FP(e, t) {
	let n = V(e),
		r = Jt();
	return !(r - n.start_timestamp > ST || (t && r - t <= ST));
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/tracing/linkedTraces.js
 * @license MIT
 */
/** @line 15 */
(function linkTraces(client, { linkPreviousTrace, consistentTraceSampling }) {
	const useSessionStorage = linkPreviousTrace === "session-storage";
	let inMemoryPreviousTraceInfo = useSessionStorage ? getPreviousTraceFromSessionStorage() : void 0;
	client.on("spanStart", (span) => {
		if (getRootSpan(span) !== span) return;
		const oldPropagationContext = getCurrentScope().getPropagationContext();
		inMemoryPreviousTraceInfo = addPreviousTraceSpanLink(
			inMemoryPreviousTraceInfo,
			span,
			oldPropagationContext,
		);
		if (useSessionStorage) storePreviousTraceInSessionStorage(inMemoryPreviousTraceInfo);
	});
	let isFirstTraceOnPageload = true;
	if (consistentTraceSampling)
		client.on("beforeSampling", (mutableSamplingContextData) => {
			if (!inMemoryPreviousTraceInfo) return;
			const scope = getCurrentScope();
			const currentPropagationContext = scope.getPropagationContext();
			if (isFirstTraceOnPageload && currentPropagationContext.parentSpanId) {
				isFirstTraceOnPageload = false;
				return;
			}
			scope.setPropagationContext({
				...currentPropagationContext,
				dsc: {
					...currentPropagationContext.dsc,
					sample_rate: String(inMemoryPreviousTraceInfo.sampleRate),
					sampled: String(spanContextSampled(inMemoryPreviousTraceInfo.spanContext)),
				},
				sampleRand: inMemoryPreviousTraceInfo.sampleRand,
			});
			mutableSamplingContextData.parentSampled = spanContextSampled(
				inMemoryPreviousTraceInfo.spanContext,
			);
			mutableSamplingContextData.parentSampleRate = inMemoryPreviousTraceInfo.sampleRate;
			mutableSamplingContextData.spanAttributes = {
				...mutableSamplingContextData.spanAttributes,
				[SEMANTIC_ATTRIBUTE_SENTRY_PREVIOUS_TRACE_SAMPLE_RATE]:
					inMemoryPreviousTraceInfo.sampleRate,
			};
		});
});
/** @line 15 */
(function _T(e, { linkPreviousTrace: t, consistentTraceSampling: n }) {
	let r = t === "session-storage",
		i = r ? RP() : void 0;
	e.on("spanStart", (a) => {
		if (ce(a) !== a) return;
		let o = F().getPropagationContext();
		((i = IP(i, a, o)), r && AP(i));
	});
	let s = !0;
	n &&
		e.on("beforeSampling", (a) => {
			if (!i) return;
			let o = F(),
				l = o.getPropagationContext();
			if (s && l.parentSpanId) {
				s = !1;
				return;
			}
			(o.setPropagationContext({
				...l,
				dsc: { ...l.dsc, sample_rate: String(i.sampleRate), sampled: String(vg(i.spanContext)) },
				sampleRand: i.sampleRand,
			}),
				(a.parentSampled = vg(i.spanContext)),
				(a.parentSampleRate = i.sampleRate),
				(a.spanAttributes = { ...a.spanAttributes, [Vp]: i.sampleRate }));
		});
});
/** @line 18 */
(span) => {
	if (getRootSpan(span) !== span) return;
	const oldPropagationContext = getCurrentScope().getPropagationContext();
	inMemoryPreviousTraceInfo = addPreviousTraceSpanLink(
		inMemoryPreviousTraceInfo,
		span,
		oldPropagationContext,
	);
	if (useSessionStorage) storePreviousTraceInSessionStorage(inMemoryPreviousTraceInfo);
};
/** @line 18 */
(a) => {
	if (ce(a) !== a) return;
	let o = F().getPropagationContext();
	((i = IP(i, a, o)), r && AP(i));
};
/** @line 25 */
(mutableSamplingContextData) => {
	if (!inMemoryPreviousTraceInfo) return;
	const scope = getCurrentScope();
	const currentPropagationContext = scope.getPropagationContext();
	if (isFirstTraceOnPageload && currentPropagationContext.parentSpanId) {
		isFirstTraceOnPageload = false;
		return;
	}
	scope.setPropagationContext({
		...currentPropagationContext,
		dsc: {
			...currentPropagationContext.dsc,
			sample_rate: String(inMemoryPreviousTraceInfo.sampleRate),
			sampled: String(spanContextSampled(inMemoryPreviousTraceInfo.spanContext)),
		},
		sampleRand: inMemoryPreviousTraceInfo.sampleRand,
	});
	mutableSamplingContextData.parentSampled = spanContextSampled(
		inMemoryPreviousTraceInfo.spanContext,
	);
	mutableSamplingContextData.parentSampleRate = inMemoryPreviousTraceInfo.sampleRate;
	mutableSamplingContextData.spanAttributes = {
		...mutableSamplingContextData.spanAttributes,
		[SEMANTIC_ATTRIBUTE_SENTRY_PREVIOUS_TRACE_SAMPLE_RATE]: inMemoryPreviousTraceInfo.sampleRate,
	};
};
/** @line 25 */
(a) => {
	if (!i) return;
	let o = F(),
		l = o.getPropagationContext();
	if (s && l.parentSpanId) {
		s = !1;
		return;
	}
	(o.setPropagationContext({
		...l,
		dsc: { ...l.dsc, sample_rate: String(i.sampleRate), sampled: String(vg(i.spanContext)) },
		sampleRand: i.sampleRand,
	}),
		(a.parentSampled = vg(i.spanContext)),
		(a.parentSampleRate = i.sampleRate),
		(a.spanAttributes = { ...a.spanAttributes, [Vp]: i.sampleRate }));
};
/** @line 57 */
(function addPreviousTraceSpanLink(previousTraceInfo, span, oldPropagationContext) {
	const spanJson = spanToJSON(span);
	function getSampleRate() {
		try {
			const oldSampleRate = Number(
				spanJson.attributes[SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE] ??
					oldPropagationContext.dsc?.sample_rate,
			);
			return Number.isNaN(oldSampleRate) ? 0 : oldSampleRate;
		} catch {
			return 0;
		}
	}
	const updatedPreviousTraceInfo = {
		spanContext: span.spanContext(),
		startTimestamp: spanJson.start_timestamp,
		sampleRate: getSampleRate(),
		sampleRand: oldPropagationContext.sampleRand,
	};
	if (!previousTraceInfo) return updatedPreviousTraceInfo;
	const previousTraceSpanCtx = previousTraceInfo.spanContext;
	if (previousTraceSpanCtx.traceId === spanJson.trace_id) return previousTraceInfo;
	if (Date.now() / 1e3 - previousTraceInfo.startTimestamp <= 3600) {
		if (DEBUG_BUILD5)
			debug.log(
				`Adding previous_trace \`${JSON.stringify(previousTraceSpanCtx)}\` link to span \`${JSON.stringify(
					{
						op: spanJson.attributes[Vb],
						...span.spanContext(),
					},
				)}\``,
			);
		span.addLink({
			context: previousTraceSpanCtx,
			attributes: { [wb]: "previous_trace" },
		});
		span.setAttribute(
			PREVIOUS_TRACE_TMP_SPAN_ATTRIBUTE,
			`${previousTraceSpanCtx.traceId}-${previousTraceSpanCtx.spanId}-${spanContextSampled(previousTraceSpanCtx) ? 1 : 0}`,
		);
	}
	return updatedPreviousTraceInfo;
});
/** @line 57 */
(function IP(e, t, n) {
	let r = V(t);
	function i() {
		try {
			let o = Number(r.attributes[or] ?? n.dsc?.sample_rate);
			return Number.isNaN(o) ? 0 : o;
		} catch {
			return 0;
		}
	}
	let s = {
		spanContext: t.spanContext(),
		startTimestamp: r.start_timestamp,
		sampleRate: i(),
		sampleRand: n.sampleRand,
	};
	if (!e) return s;
	let a = e.spanContext;
	return a.traceId === r.trace_id
		? e
		: (Date.now() / 1e3 - e.startTimestamp <= 3600 &&
				(O &&
					f.log(
						`Adding previous_trace \`${JSON.stringify(a)}\` link to span \`${JSON.stringify({ op: r.attributes[G], ...t.spanContext() })}\``,
					),
				t.addLink({ context: a, attributes: { [gp]: "previous_trace" } }),
				t.setAttribute(kP, `${a.traceId}-${a.spanId}-${vg(a) ? 1 : 0}`)),
			s);
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/tracing/request.js
 * @license MIT
 */
/** @line 15 */
(function instrumentOutgoingRequests(client, _options) {
	const options = {
		...defaultRequestInstrumentationOptions,
		..._options,
	};
	if (options.traceFetch) instrumentFetchRequests(client, options);
	if (options.traceXHR) instrumentXhrRequests(client, options);
});
/** @line 15 */
(function uT(e, t) {
	let n = { ..._g, ...t };
	(n.traceFetch && bg(e, n), n.traceXHR && yg(e, n));
});
/** @line 26 */
(function instrumentFetchRequests(client, options) {
	const { enableHTTPTimings = true, onRequestSpanStart, onRequestSpanEnd } = options;
	const { shouldCreateSpan, shouldAttachHeadersWithTargets, spans, propagateTraceparent } =
		getRequestSpanContext(client, options);
	addFetchInstrumentationHandler((handlerData) => {
		const createdSpan = instrumentFetchRequest(
			handlerData,
			shouldCreateSpan,
			shouldAttachHeadersWithTargets,
			spans,
			{
				propagateTraceparent,
				onRequestSpanEnd,
				urlBase: WINDOW3.location?.href,
			},
		);
		if (createdSpan) {
			const fullUrl = getFullURL(handlerData.fetchData.url);
			const host = getAbsoluteUrlObject(fullUrl)?.host || void 0;
			const sanitizedFullUrl = fullUrl ? stripDataUrlContent(fullUrl) : void 0;
			createdSpan.setAttributes({
				[Fy]: filterCollectedUrl(sanitizedFullUrl),
				[zg]: host,
			});
			if (enableHTTPTimings) addHTTPTimings(createdSpan, client);
			onRequestSpanStart?.(createdSpan, { headers: handlerData.headers });
		}
	});
});
/** @line 26 */
(function bg(e, t) {
	let { enableHTTPTimings: n = !0, onRequestSpanStart: r, onRequestSpanEnd: i } = t,
		{
			shouldCreateSpan: s,
			shouldAttachHeadersWithTargets: a,
			spans: o,
			propagateTraceparent: l,
		} = dT(e, t);
	fn((c) => {
		let p = $u(c, s, a, o, {
			propagateTraceparent: l,
			onRequestSpanEnd: i,
			urlBase: T.location?.href,
		});
		if (p) {
			let u = fg(c.fetchData.url),
				d = EP(u)?.host || void 0,
				m = u ? bt(u) : void 0;
			(p.setAttributes({ [ke]: oe(m), [Qn]: d }), n && mT(p, e), r?.(p, { headers: c.headers }));
		}
	});
});
/** @line 29 */
(handlerData) => {
	const createdSpan = instrumentFetchRequest(
		handlerData,
		shouldCreateSpan,
		shouldAttachHeadersWithTargets,
		spans,
		{
			propagateTraceparent,
			onRequestSpanEnd,
			urlBase: WINDOW3.location?.href,
		},
	);
	if (createdSpan) {
		const fullUrl = getFullURL(handlerData.fetchData.url);
		const host = getAbsoluteUrlObject(fullUrl)?.host || void 0;
		const sanitizedFullUrl = fullUrl ? stripDataUrlContent(fullUrl) : void 0;
		createdSpan.setAttributes({
			[Fy]: filterCollectedUrl(sanitizedFullUrl),
			[zg]: host,
		});
		if (enableHTTPTimings) addHTTPTimings(createdSpan, client);
		onRequestSpanStart?.(createdSpan, { headers: handlerData.headers });
	}
};
/** @line 29 */
(c) => {
	let p = $u(c, s, a, o, {
		propagateTraceparent: l,
		onRequestSpanEnd: i,
		urlBase: T.location?.href,
	});
	if (p) {
		let u = fg(c.fetchData.url),
			d = EP(u)?.host || void 0,
			m = u ? bt(u) : void 0;
		(p.setAttributes({ [ke]: oe(m), [Qn]: d }), n && mT(p, e), r?.(p, { headers: c.headers }));
	}
};
/** @line 51 */
(function instrumentXhrRequests(client, options) {
	const { enableHTTPTimings = true, onRequestSpanStart, onRequestSpanEnd } = options;
	const { shouldCreateSpan, shouldAttachHeadersWithTargets, spans, propagateTraceparent } =
		getRequestSpanContext(client, options);
	addXhrInstrumentationHandler((handlerData) => {
		const createdSpan = xhrCallback(
			handlerData,
			shouldCreateSpan,
			shouldAttachHeadersWithTargets,
			spans,
			propagateTraceparent,
			onRequestSpanEnd,
		);
		if (createdSpan) {
			if (enableHTTPTimings) addHTTPTimings(createdSpan, client);
			onRequestSpanStart?.(createdSpan, {
				headers: createHeadersSafely(handlerData.xhr.__sentry_xhr_v3__?.request_headers),
			});
		}
	});
});
/** @line 51 */
(function yg(e, t) {
	let { enableHTTPTimings: n = !0, onRequestSpanStart: r, onRequestSpanEnd: i } = t,
		{
			shouldCreateSpan: s,
			shouldAttachHeadersWithTargets: a,
			spans: o,
			propagateTraceparent: l,
		} = dT(e, t);
	Tr((c) => {
		let p = yP(c, s, a, o, l, i);
		p && (n && mT(p, e), r?.(p, { headers: hg(c.xhr.__sentry_xhr_v3__?.request_headers) }));
	});
});
/** @line 54 */
(handlerData) => {
	const createdSpan = xhrCallback(
		handlerData,
		shouldCreateSpan,
		shouldAttachHeadersWithTargets,
		spans,
		propagateTraceparent,
		onRequestSpanEnd,
	);
	if (createdSpan) {
		if (enableHTTPTimings) addHTTPTimings(createdSpan, client);
		onRequestSpanStart?.(createdSpan, {
			headers: createHeadersSafely(handlerData.xhr.__sentry_xhr_v3__?.request_headers),
		});
	}
};
/** @line 54 */
(c) => {
	let p = yP(c, s, a, o, l, i);
	p && (n && mT(p, e), r?.(p, { headers: hg(c.xhr.__sentry_xhr_v3__?.request_headers) }));
};
/** @line 62 */
(function getRequestSpanContext(client, { shouldCreateSpanForRequest, tracePropagationTargets }) {
	return {
		shouldCreateSpan:
			typeof shouldCreateSpanForRequest === "function" ? shouldCreateSpanForRequest : () => true,
		shouldAttachHeadersWithTargets: (url) => shouldAttachHeaders(url, tracePropagationTargets),
		spans: {},
		propagateTraceparent: client.getOptions().propagateTraceparent,
	};
});
/** @line 62 */
(function dT(e, { shouldCreateSpanForRequest: t, tracePropagationTargets: n }) {
	return {
		shouldCreateSpan: typeof t == "function" ? t : () => !0,
		shouldAttachHeadersWithTargets: (r) => bP(r, n),
		spans: {},
		propagateTraceparent: e.getOptions().propagateTraceparent,
	};
});
/** @line 62 */
(function yu(e, { shouldCreateSpanForRequest: t, tracePropagationTargets: r }) {
	return {
		shouldCreateSpan: "function" == typeof t ? t : () => !0,
		shouldAttachHeadersWithTargets: (e) =>
			(function (e, t) {
				let r = u5();
				if (r) {
					let n, i;
					try {
						((n = new URL(e, r)), (i = new URL(r).origin));
					} catch {
						return !1;
					}
					let a = n.origin === i;
					return t ? oR(n.toString(), t) || (a && oR(n.pathname, t)) : a;
				}
				{
					let r = !!e.match(/^\/(?!\/)/);
					return t ? oR(e, t) : r;
				}
			})(e, r),
		spans: {},
		propagateTraceparent: e.getOptions().propagateTraceparent,
	};
});
/** @line 82 */
(function addHTTPTimings(span, client) {
	const url = spanToJSON(span).attributes[Fy];
	if (!url || typeof url !== "string") return;
	let onEntryFound = () => void setTimeout(unsubscribePerformanceObsever);
	if (hasSpanStreamingEnabled(client)) {
		const originalEnd = span.end.bind(span);
		span.end = (endTimestamp) => {
			const capturedEndTimestamp = endTimestamp ?? timestampInSeconds();
			let isEnded = false;
			const endSpanAndCleanup = () => {
				if (isEnded) return;
				isEnded = true;
				setTimeout(unsubscribePerformanceObsever);
				originalEnd(capturedEndTimestamp);
				clearTimeout(fallbackTimeout);
			};
			onEntryFound = endSpanAndCleanup;
			const fallbackTimeout = setTimeout(endSpanAndCleanup, HTTP_TIMING_WAIT_MS);
		};
	}
	const unsubscribePerformanceObsever = addPerformanceInstrumentationHandler(
		"resource",
		({ entries }) => {
			entries.forEach((entry) => {
				if (isPerformanceResourceTiming(entry) && entry.name.endsWith(url)) {
					span.setAttributes(resourceTimingToSpanAttributes(entry));
					onEntryFound();
				}
			});
		},
	);
});
/** @line 82 */
(function mT(e, t) {
	let n = V(e).attributes[ke];
	if (!n || typeof n != "string") return;
	let r = () => {
		setTimeout(i);
	};
	if (ne(t)) {
		let s = e.end.bind(e);
		e.end = (a) => {
			let o = a ?? pe(),
				l = !1,
				c = () => {
					l || ((l = !0), setTimeout(i), s(o), clearTimeout(p));
				};
			r = c;
			let p = setTimeout(c, _P);
		};
	}
	let i = Me("resource", ({ entries: s }) => {
		s.forEach((a) => {
			pT(a) && a.name.endsWith(n) && (e.setAttributes(ia(a)), r());
		});
	});
});
/** @line 88 */
(endTimestamp) => {
	const capturedEndTimestamp = endTimestamp ?? timestampInSeconds();
	let isEnded = false;
	const endSpanAndCleanup = () => {
		if (isEnded) return;
		isEnded = true;
		setTimeout(unsubscribePerformanceObsever);
		originalEnd(capturedEndTimestamp);
		clearTimeout(fallbackTimeout);
	};
	onEntryFound = endSpanAndCleanup;
	const fallbackTimeout = setTimeout(endSpanAndCleanup, HTTP_TIMING_WAIT_MS);
};
/** @line 88 */
(a) => {
	let o = a ?? pe(),
		l = !1,
		c = () => {
			l || ((l = !0), setTimeout(i), s(o), clearTimeout(p));
		};
	r = c;
	let p = setTimeout(c, _P);
};
/** @line 88 */
(e) => {
	let r = e ?? t7(),
		a = !1,
		o = () => {
			a || ((a = !0), setTimeout(i), t(r), clearTimeout(s));
		};
	n = o;
	let s = setTimeout(o, 300);
};
/** @line 102 */
({ entries }) => {
	entries.forEach((entry) => {
		if (isPerformanceResourceTiming(entry) && entry.name.endsWith(url)) {
			span.setAttributes(resourceTimingToSpanAttributes(entry));
			onEntryFound();
		}
	});
};
/** @line 102 */
({ entries: s }) => {
	s.forEach((a) => {
		pT(a) && a.name.endsWith(n) && (e.setAttributes(ia(a)), r());
	});
};
/** @line 115 */
(function shouldAttachHeaders(targetUrl, tracePropagationTargets) {
	const href = getLocationHref();
	if (!href) {
		const isRelativeSameOriginRequest = !!targetUrl.match(/^\/(?!\/)/);
		if (!tracePropagationTargets) return isRelativeSameOriginRequest;
		else return matchesTracePropagationTargets(targetUrl, tracePropagationTargets);
	} else {
		let resolvedUrl;
		let currentOrigin;
		try {
			resolvedUrl = new URL(targetUrl, href);
			currentOrigin = new URL(href).origin;
		} catch {
			return false;
		}
		const isSameOriginRequest = resolvedUrl.origin === currentOrigin;
		if (!tracePropagationTargets) return isSameOriginRequest;
		else
			return (
				matchesTracePropagationTargets(resolvedUrl.toString(), tracePropagationTargets) ||
				(isSameOriginRequest &&
					matchesTracePropagationTargets(resolvedUrl.pathname, tracePropagationTargets))
			);
	}
});
/** @line 115 */
(function bP(e, t) {
	let n = Ye();
	if (n) {
		let r, i;
		try {
			((r = new URL(e, n)), (i = new URL(n).origin));
		} catch {
			return !1;
		}
		let s = r.origin === i;
		return t ? Bs(r.toString(), t) || (s && Bs(r.pathname, t)) : s;
	} else {
		let r = !!e.match(/^\/(?!\/)/);
		return t ? Bs(e, t) : r;
	}
});
/** @line 115 */
(function (e, t) {
	let r = u5();
	if (r) {
		let n, i;
		try {
			((n = new URL(e, r)), (i = new URL(r).origin));
		} catch {
			return !1;
		}
		let a = n.origin === i;
		return t ? oR(n.toString(), t) || (a && oR(n.pathname, t)) : a;
	}
	{
		let r = !!e.match(/^\/(?!\/)/);
		return t ? oR(e, t) : r;
	}
});
/** @line 140 */
(function xhrCallback(
	handlerData,
	shouldCreateSpan,
	shouldAttachHeaders2,
	spans,
	propagateTraceparent,
	onRequestSpanEnd,
) {
	const xhr = handlerData.xhr;
	const sentryXhrData = xhr?.[SENTRY_XHR_DATA_KEY];
	if (!xhr || xhr.__sentry_own_request__ || !sentryXhrData) return;
	const { url, method } = sentryXhrData;
	const shouldCreateSpanResult = hasSpansEnabled() && shouldCreateSpan(url);
	if (handlerData.endTimestamp) {
		const spanId = xhr.__sentry_xhr_span_id__;
		if (!spanId) return;
		const span2 = spans[spanId];
		if (span2) {
			if (shouldCreateSpanResult && sentryXhrData.status_code !== void 0) {
				setHttpStatus(span2, sentryXhrData.status_code);
				span2.end();
				onRequestSpanEnd?.(span2, {
					headers: createHeadersSafely(parseXhrResponseHeaders(xhr)),
					error: handlerData.error,
				});
			}
			delete spans[spanId];
		}
		return;
	}
	const fullUrl = getFullURL(url);
	const parsedUrl = parseStringToURLObject(fullUrl || url);
	const absoluteUrl = parsedUrl && !isURLObjectRelative(parsedUrl) ? parsedUrl : void 0;
	const sanitizedFullUrl = fullUrl ? stripDataUrlContent(fullUrl) : void 0;
	const urlForSpanName = stripDataUrlContent(stripUrlQueryAndFragment(url));
	const client = getClient();
	const hasParent = !!getActiveSpan();
	const shouldEmitSpan = hasParent || (!!client && hasSpanStreamingEnabled(client));
	const host = absoluteUrl?.host || void 0;
	const domain = getUrlDomain(fullUrl || url);
	const streamedName = domain ? `${method} ${domain}` : method;
	const span =
		shouldCreateSpanResult && shouldEmitSpan
			? startInactiveSpan({
					name:
						!!client && hasSpanStreamingEnabled(client)
							? streamedName
							: `${method} ${urlForSpanName}`,
					attributes: {
						type: "xhr",
						[gl]: method,
						[Fy]: filterCollectedUrl(sanitizedFullUrl),
						[zg]: host,
						[Wy]: domain,
						[Wb]: "auto.http.browser",
						[Vb]: CE,
						[Ab]: "client",
						[Hy]: host ? absoluteUrl?.pathname : void 0,
						[i_]: host ? absoluteUrl?.protocol.replace(/:$/, "") : void 0,
						[e_]: filterCollectedUrlQuery(getUrlQuery(parsedUrl?.search)),
						[jy]: filterCollectedUrlFragment(getUrlFragment(parsedUrl?.hash)),
					},
				})
			: new SentryNonRecordingSpan();
	const spanForTraceHeaders = spanIsIgnored(span) && hasParent ? void 0 : span;
	if (shouldCreateSpanResult && !shouldEmitSpan)
		client?.recordDroppedEvent("no_parent_span", "span");
	xhr.__sentry_xhr_span_id__ = span.spanContext().spanId;
	spans[xhr.__sentry_xhr_span_id__] = span;
	if (shouldAttachHeaders2(url))
		addTracingHeadersToXhrRequest(
			xhr,
			hasSpansEnabled() && shouldEmitSpan ? spanForTraceHeaders : void 0,
			propagateTraceparent,
		);
	if (client) client.emit("beforeOutgoingRequestSpan", span, handlerData);
	return span;
});
/** @line 140 */
(function yP(e, t, n, r, i, s) {
	let a = e.xhr,
		o = a?.[nt];
	if (!a || a.__sentry_own_request__ || !o) return;
	let { url: l, method: c } = o,
		p = Fe() && t(l);
	if (e.endTimestamp) {
		let U = a.__sentry_xhr_span_id__;
		if (!U) return;
		let N = r[U];
		N &&
			(p &&
				o.status_code !== void 0 &&
				(dn(N, o.status_code), N.end(), s?.(N, { headers: hg(da(a)), error: e.error })),
			delete r[U]);
		return;
	}
	let u = fg(l),
		d = Le(u || l),
		m = d && !pt(d) ? d : void 0,
		g = u ? bt(u) : void 0,
		_ = bt(Fs(l)),
		b = v(),
		h = !!ee(),
		y = h || (!!b && ne(b)),
		S = m?.host || void 0,
		w = oi(u || l),
		L = w ? `${c} ${w}` : c,
		E =
			p && y
				? _t({
						name: b && ne(b) ? L : `${c} ${_}`,
						attributes: {
							type: "xhr",
							[sn]: c,
							[ke]: oe(g),
							[Qn]: S,
							[On]: w,
							[Z]: "auto.http.browser",
							[G]: $o,
							[Fa]: "client",
							[jt]: S ? m?.pathname : void 0,
							[Xn]: S ? m?.protocol.replace(/:$/, "") : void 0,
							[rs]: al(cl(d?.search)),
							[qa]: ol(pl(d?.hash)),
						},
					})
				: new Qt(),
		k = mr(E) && h ? void 0 : E;
	return (
		p && !y && b?.recordDroppedEvent("no_parent_span", "span"),
		(a.__sentry_xhr_span_id__ = E.spanContext().spanId),
		(r[a.__sentry_xhr_span_id__] = E),
		n(l) && vP(a, Fe() && y ? k : void 0, i),
		b && b.emit("beforeOutgoingRequestSpan", E, e),
		E
	);
});
/** @line 206 */
(function setHeaderOnXhr(xhr, sentryTraceHeader, sentryBaggageHeader, traceparentHeader) {
	const originalHeaders = xhr.__sentry_xhr_v3__?.request_headers;
	if (originalHeaders?.["sentry-trace"] || !xhr.setRequestHeader) return;
	try {
		xhr.setRequestHeader("sentry-trace", sentryTraceHeader);
		if (traceparentHeader && !originalHeaders?.["traceparent"])
			xhr.setRequestHeader("traceparent", traceparentHeader);
		if (sentryBaggageHeader) {
			const originalBaggageHeader = originalHeaders?.["baggage"];
			if (!originalBaggageHeader || !baggageHeaderHasSentryValues(originalBaggageHeader))
				xhr.setRequestHeader("baggage", sentryBaggageHeader);
		}
	} catch {}
});
/** @line 206 */
(function SP(e, t, n, r) {
	let i = e.__sentry_xhr_v3__?.request_headers;
	if (!(i?.["sentry-trace"] || !e.setRequestHeader))
		try {
			if (
				(e.setRequestHeader("sentry-trace", t),
				r && !i?.traceparent && e.setRequestHeader("traceparent", r),
				n)
			) {
				let s = i?.baggage;
				(!s || !cT(s)) && e.setRequestHeader("baggage", n);
			}
		} catch {}
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/tracing/setActiveSpan.js
 * @license MIT
 */
/** @line 39 */
(function setActiveSpanInBrowser(span) {
	const maybePreviousActiveSpan = getActiveSpan();
	if (maybePreviousActiveSpan === span) return;
	const scope = getCurrentScope();
	span.end = new Proxy(span.end, {
		apply(target, thisArg, args) {
			_setSpanForScope(scope, maybePreviousActiveSpan);
			return Reflect.apply(target, thisArg, args);
		},
	});
	_setSpanForScope(scope, span);
});
/** @line 39 */
(function RT(e) {
	let t = ee();
	if (t === e) return;
	let n = F();
	((e.end = new Proxy(e.end, {
		apply(r, i, s) {
			return (rr(n, t), Reflect.apply(r, i, s));
		},
	})),
		rr(n, e));
});
/** @line 39 */
(function yM(e) {
	let t = nw();
	if (t === e) return;
	let r = rw();
	((e.end = new Proxy(e.end, { apply: (e, n, i) => (r7(r, t), Reflect.apply(e, n, i)) })),
		r7(r, e));
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/tracing/spanErrorInstrumentation.js
 * @license MIT
 */
/** @line 12 */
(function setActiveRootSpanErrorStatus() {
	const activeSpan = getActiveSpan();
	const rootSpan = activeSpan && getRootSpan(activeSpan);
	if (rootSpan) {
		const message = "internal_error";
		DEBUG_BUILD5 && debug.log(`[Tracing] Root span: ${message} -> Global error occurred`);
		rootSpan.setStatus({
			code: SPAN_STATUS_ERROR,
			message,
		});
	}
});
/** @line 12 */
(function fT() {
	let e = ee(),
		t = e && ce(e);
	if (t) {
		let n = "internal_error";
		(O && f.log(`[Tracing] Root span: ${n} -> Global error occurred`),
			t.setStatus({ code: _s, message: n }));
	}
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/tracing/utils.js
 * @license MIT
 */
/** @line 22 */
(function isPerformanceResourceTiming(entry) {
	return (
		entry.entryType === "resource" &&
		"initiatorType" in entry &&
		typeof entry.nextHopProtocol === "string" &&
		(entry.initiatorType === "fetch" || entry.initiatorType === "xmlhttprequest")
	);
});
/** @line 22 */
(function pT(e) {
	return (
		e.entryType === "resource" &&
		"initiatorType" in e &&
		typeof e.nextHopProtocol == "string" &&
		(e.initiatorType === "fetch" || e.initiatorType === "xmlhttprequest")
	);
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/transports/fetch.js
 * @license MIT
 */
/** @line 8 */
(function makeFetchTransport(options, nativeFetch = getNativeImplementation("fetch")) {
	let pendingBodySize = 0;
	let pendingCount = 0;
	async function makeRequest(request) {
		const requestSize = request.body.length;
		pendingBodySize += requestSize;
		pendingCount++;
		const requestOptions = {
			body: request.body,
			method: "POST",
			referrerPolicy: "strict-origin",
			headers: options.headers,
			keepalive: pendingBodySize <= 6e4 && pendingCount < 15,
			...options.fetchOptions,
		};
		try {
			const response = await nativeFetch(options.url, requestOptions);
			return {
				statusCode: response.status,
				headers: {
					"x-sentry-rate-limits": response.headers.get("X-Sentry-Rate-Limits"),
					"retry-after": response.headers.get("Retry-After"),
				},
			};
		} catch (e6) {
			clearCachedImplementation("fetch");
			throw e6;
		} finally {
			pendingBodySize -= requestSize;
			pendingCount--;
		}
	}
	return createTransport(
		options,
		makeRequest,
		makePromiseBuffer(options.bufferSize || DEFAULT_BROWSER_TRANSPORT_BUFFER_SIZE),
	);
});
/** @line 8 */
(function Yi(e, t = vi("fetch")) {
	let n = 0,
		r = 0;
	async function i(s) {
		let a = s.body.length;
		((n += a), r++);
		let o = {
			body: s.body,
			method: "POST",
			referrerPolicy: "strict-origin",
			headers: e.headers,
			keepalive: n <= 6e4 && r < 15,
			...e.fetchOptions,
		};
		try {
			let l = await t(e.url, o);
			return {
				statusCode: l.status,
				headers: {
					"x-sentry-rate-limits": l.headers.get("X-Sentry-Rate-Limits"),
					"retry-after": l.headers.get("Retry-After"),
				},
			};
		} catch (l) {
			throw (Xd("fetch"), l);
		} finally {
			((n -= a), r--);
		}
	}
	return ai(e, i, Us(e.bufferSize || YL));
});
/** @line 11 */
(async function makeRequest(request) {
	const requestSize = request.body.length;
	pendingBodySize += requestSize;
	pendingCount++;
	const requestOptions = {
		body: request.body,
		method: "POST",
		referrerPolicy: "strict-origin",
		headers: options.headers,
		keepalive: pendingBodySize <= 6e4 && pendingCount < 15,
		...options.fetchOptions,
	};
	try {
		const response = await nativeFetch(options.url, requestOptions);
		return {
			statusCode: response.status,
			headers: {
				"x-sentry-rate-limits": response.headers.get("X-Sentry-Rate-Limits"),
				"retry-after": response.headers.get("Retry-After"),
			},
		};
	} catch (e6) {
		clearCachedImplementation("fetch");
		throw e6;
	} finally {
		pendingBodySize -= requestSize;
		pendingCount--;
	}
});
/** @line 11 */
(async function i(s) {
	let a = s.body.length;
	((n += a), r++);
	let o = {
		body: s.body,
		method: "POST",
		referrerPolicy: "strict-origin",
		headers: e.headers,
		keepalive: n <= 6e4 && r < 15,
		...e.fetchOptions,
	};
	try {
		let l = await t(e.url, o);
		return {
			statusCode: l.status,
			headers: {
				"x-sentry-rate-limits": l.headers.get("X-Sentry-Rate-Limits"),
				"retry-after": l.headers.get("Retry-After"),
			},
		};
	} catch (l) {
		throw (Xd("fetch"), l);
	} finally {
		((n -= a), r--);
	}
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/transports/offline.js
 * @license MIT
 */
/** @line 12 */
(function createStore(dbName, storeName) {
	const request = indexedDB.open(dbName);
	request.onupgradeneeded = () => request.result.createObjectStore(storeName);
	const dbp = promisifyRequest(request);
	return (callback) =>
		dbp.then((db) => callback(db.transaction(storeName, "readwrite").objectStore(storeName)));
});
/** @line 22 */
(function push(store, value, maxQueueSize) {
	return store((store2) => {
		return keys(store2).then((keys2) => {
			if (keys2.length >= maxQueueSize) return;
			store2.put(value, Math.max(...keys2, 0) + 1);
			return promisifyRequest(store2.transaction);
		});
	});
});
/** @line 22 */
(function jP(e, t, n) {
	return e((r) =>
		kg(r).then((i) => {
			if (!(i.length >= n)) return (r.put(t, Math.max(...i, 0) + 1), Ki(r.transaction));
		}),
	);
});
/** @line 23 */
(store2) => {
	return keys(store2).then((keys2) => {
		if (keys2.length >= maxQueueSize) return;
		store2.put(value, Math.max(...keys2, 0) + 1);
		return promisifyRequest(store2.transaction);
	});
};
/** @line 24 */
(keys2) => {
	if (keys2.length >= maxQueueSize) return;
	store2.put(value, Math.max(...keys2, 0) + 1);
	return promisifyRequest(store2.transaction);
};
/** @line 24 */
(i) => {
	if (!(i.length >= n)) return (r.put(t, Math.max(...i, 0) + 1), Ki(r.transaction));
};
/** @line 32 */
(function unshift(store, value, maxQueueSize) {
	return store((store2) => {
		return keys(store2).then((keys2) => {
			if (keys2.length >= maxQueueSize) return;
			store2.put(value, Math.min(...keys2, 0) - 1);
			return promisifyRequest(store2.transaction);
		});
	});
});
/** @line 32 */
(function VP(e, t, n) {
	return e((r) =>
		kg(r).then((i) => {
			if (!(i.length >= n)) return (r.put(t, Math.min(...i, 0) - 1), Ki(r.transaction));
		}),
	);
});
/** @line 33 */
(store2) => {
	return keys(store2).then((keys2) => {
		if (keys2.length >= maxQueueSize) return;
		store2.put(value, Math.min(...keys2, 0) - 1);
		return promisifyRequest(store2.transaction);
	});
};
/** @line 34 */
(keys2) => {
	if (keys2.length >= maxQueueSize) return;
	store2.put(value, Math.min(...keys2, 0) - 1);
	return promisifyRequest(store2.transaction);
};
/** @line 34 */
(i) => {
	if (!(i.length >= n)) return (r.put(t, Math.min(...i, 0) - 1), Ki(r.transaction));
};
/** @line 42 */
(function shift(store) {
	return store((store2) => {
		return keys(store2).then((keys2) => {
			const firstKey = keys2[0];
			if (firstKey == null) return;
			return promisifyRequest(store2.get(firstKey)).then((value) => {
				store2.delete(firstKey);
				return promisifyRequest(store2.transaction).then(() => value);
			});
		});
	});
});
/** @line 42 */
(function KP(e) {
	return e((t) =>
		kg(t).then((n) => {
			let r = n[0];
			if (r != null)
				return Ki(t.get(r)).then((i) => (t.delete(r), Ki(t.transaction).then(() => i)));
		}),
	);
});
/** @line 43 */
(store2) => {
	return keys(store2).then((keys2) => {
		const firstKey = keys2[0];
		if (firstKey == null) return;
		return promisifyRequest(store2.get(firstKey)).then((value) => {
			store2.delete(firstKey);
			return promisifyRequest(store2.transaction).then(() => value);
		});
	});
};
/** @line 43 */
(t) =>
	kg(t).then((n) => {
		let r = n[0];
		if (r != null) return Ki(t.get(r)).then((i) => (t.delete(r), Ki(t.transaction).then(() => i)));
	});
/** @line 43 */
(e) =>
	yj(e).then((t) => {
		let r = t[0];
		if (null != r) return yU(e.get(r)).then((t) => (e.delete(r), yU(e.transaction).then(() => t)));
	});
/** @line 44 */
(keys2) => {
	const firstKey = keys2[0];
	if (firstKey == null) return;
	return promisifyRequest(store2.get(firstKey)).then((value) => {
		store2.delete(firstKey);
		return promisifyRequest(store2.transaction).then(() => value);
	});
};
/** @line 44 */
(n) => {
	let r = n[0];
	if (r != null) return Ki(t.get(r)).then((i) => (t.delete(r), Ki(t.transaction).then(() => i)));
};
/** @line 44 */
(t) => {
	let r = t[0];
	if (null != r) return yU(e.get(r)).then((t) => (e.delete(r), yU(e.transaction).then(() => t)));
};
/** @line 54 */
(function createIndexedDbStore(options) {
	let store;
	function getStore() {
		if (store == void 0)
			store = createStore(options.dbName || "sentry-offline", options.storeName || "queue");
		return store;
	}
	return {
		push: async (env) => {
			try {
				const serialized = serializeEnvelope(env);
				await push(getStore(), serialized, options.maxQueueSize || 30);
			} catch {}
		},
		unshift: async (env) => {
			try {
				const serialized = serializeEnvelope(env);
				await unshift(getStore(), serialized, options.maxQueueSize || 30);
			} catch {}
		},
		shift: async () => {
			try {
				const deserialized = await shift(getStore());
				if (deserialized) return parseEnvelope(deserialized);
			} catch {}
		},
	};
});
/** @line 54 */
(function $P(e) {
	let t;
	function n() {
		return (t == null && (t = YP(e.dbName || "sentry-offline", e.storeName || "queue")), t);
	}
	return {
		push: async (r) => {
			try {
				let i = Pn(r);
				await jP(n(), i, e.maxQueueSize || 30);
			} catch {}
		},
		unshift: async (r) => {
			try {
				let i = Pn(r);
				await VP(n(), i, e.maxQueueSize || 30);
			} catch {}
		},
		shift: async () => {
			try {
				let r = await KP(n());
				if (r) return hu(r);
			} catch {}
		},
	};
});
/** @line 56 */
(function r() {
	var r, n;
	let i, a;
	return (
		void 0 == t &&
			((r = e.dbName || "sentry-offline"),
			(n = e.storeName || "queue"),
			((i = indexedDB.open(r)).onupgradeneeded = () => i.result.createObjectStore(n)),
			(a = yU(i)),
			(t = (e) => a.then((t) => e(t.transaction(n, "readwrite").objectStore(n))))),
		t
	);
});
/** @line 61 */
async (t) => {
	try {
		var n, i;
		let a = n7(t);
		await ((n = r()),
		(i = e.maxQueueSize || 30),
		n((e) =>
			yj(e).then((t) => {
				if (!(t.length >= i)) return (e.put(a, Math.max(...t, 0) + 1), yU(e.transaction));
			}),
		));
	} catch {}
};
/** @line 67 */
async (t) => {
	try {
		var n, i;
		let a = n7(t);
		await ((n = r()),
		(i = e.maxQueueSize || 30),
		n((e) =>
			yj(e).then((t) => {
				if (!(t.length >= i)) return (e.put(a, Math.min(...t, 0) - 1), yU(e.transaction));
			}),
		));
	} catch {}
};
/** @line 81 */
(function makeIndexedDbOfflineTransport(createTransport2) {
	return (options) => {
		const transport = createTransport2({
			...options,
			createStore: createIndexedDbStore,
		});
		WINDOW3.addEventListener("online", async (_6) => {
			await transport.flush();
		});
		return transport;
	};
});
/** @line 81 */
(function QP(e) {
	return (t) => {
		let n = e({ ...t, createStore: $P });
		return (
			T.addEventListener("online", async (r) => {
				await n.flush();
			}),
			n
		);
	};
});
/** @line 82 */
(options) => {
	const transport = createTransport2({
		...options,
		createStore: createIndexedDbStore,
	});
	WINDOW3.addEventListener("online", async (_6) => {
		await transport.flush();
	});
	return transport;
};
/** @line 82 */
(t) => {
	let n = e({ ...t, createStore: $P });
	return (
		T.addEventListener("online", async (r) => {
			await n.flush();
		}),
		n
	);
};
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/userfeedback.js
 * @license MIT
 */
/** @line 6 */
(function createUserFeedbackEnvelope(feedback, { metadata, tunnel, dsn }) {
	const headers = {
		event_id: feedback.event_id,
		sent_at: /* @__PURE__ */ new Date().toISOString(),
		...(metadata?.sdk && {
			sdk: {
				name: metadata.sdk.name,
				version: metadata.sdk.version,
			},
		}),
		...(!!tunnel && !!dsn && { dsn: dsnToString(dsn) }),
	};
	const item = createUserFeedbackEnvelopeItem(feedback);
	return createEnvelope(headers, [item]);
});
/** @line 6 */
(function U0(e, { metadata: t, tunnel: n, dsn: r }) {
	let i = {
			event_id: e.event_id,
			sent_at: new Date().toISOString(),
			...(t?.sdk && { sdk: { name: t.sdk.name, version: t.sdk.version } }),
			...(!!n && !!r && { dsn: lt(r) }),
		},
		s = mM(e);
	return Xe(i, [s]);
});
/** @line 6 */
(function gb(e, { metadata: t, tunnel: r, dsn: n }) {
	return n5(
		{
			event_id: e.event_id,
			sent_at: new Date().toISOString(),
			...(t?.sdk && { sdk: { name: t.sdk.name, version: t.sdk.version } }),
			...(!!r && !!n && { dsn: rX(n) }),
		},
		[[{ type: "user_report" }, e]],
	);
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/utils/detectBrowserExtension.js
 * @license MIT
 */
/** @line 19 */
(function _isEmbeddedBrowserExtension() {
	if (typeof WINDOW3.window === "undefined") return false;
	const _window = WINDOW3;
	if (_window.nw) return false;
	if (!(_window["chrome"] || _window["browser"])?.runtime?.id) return false;
	const href = getLocationHref();
	return !(
		WINDOW3 === WINDOW3.top &&
		/^(?:chrome-extension|moz-extension|ms-browser-extension|safari-web-extension):\/\//.test(href)
	);
});
/** @line 19 */
(function jM() {
	if (typeof T.window > "u") return !1;
	let e = T;
	if (e.nw || !(e.chrome || e.browser)?.runtime?.id) return !1;
	let t = Ye();
	return !(
		T === T.top &&
		/^(?:chrome-extension|moz-extension|ms-browser-extension|safari-web-extension):\/\//.test(t)
	);
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/utils/lazyLoadIntegration.js
 * @license MIT
 */
/** @line 39 */
(async function lazyLoadIntegration(name, scriptNonce) {
	const bundle = LAZY_LOADABLE_NAMES.includes(name) ? getBundleName(name) : void 0;
	const sentryOnWindow = (WindowWithMaybeIntegration.Sentry =
		WindowWithMaybeIntegration.Sentry || {});
	if (!bundle) throw new Error(`Cannot lazy load integration: ${name}`);
	const existing = sentryOnWindow[name];
	if (typeof existing === "function" && !("_isShim" in existing)) return existing;
	const url = getScriptURL(bundle);
	const script = WINDOW3.document.createElement("script");
	script.src = getTrustedScriptURL(url);
	script.crossOrigin = "anonymous";
	script.referrerPolicy = "strict-origin";
	if (scriptNonce) script.setAttribute("nonce", scriptNonce);
	const waitForLoad = new Promise((resolve2, reject) => {
		script.addEventListener("load", () => resolve2());
		script.addEventListener("error", reject);
	});
	const currentScript = WINDOW3.document.currentScript;
	const parent = WINDOW3.document.body || WINDOW3.document.head || currentScript?.parentElement;
	if (parent) parent.appendChild(script);
	else throw new Error(`Could not find parent element to insert lazy-loaded ${name} script`);
	try {
		await waitForLoad;
	} catch {
		throw new Error(`Error when loading integration: ${name}`);
	}
	const integrationFn = sentryOnWindow[name];
	if (typeof integrationFn !== "function") throw new Error(`Could not load integration: ${name}`);
	return integrationFn;
});
/** @line 39 */
(async function $l(e, t) {
	let n = $O.includes(e) ? XO(e) : void 0,
		r = (Fv.Sentry = Fv.Sentry || {});
	if (!n) throw new Error(`Cannot lazy load integration: ${e}`);
	let i = r[e];
	if (typeof i == "function" && !("_isShim" in i)) return i;
	let s = JO(n),
		a = T.document.createElement("script");
	((a.src = bn(s)),
		(a.crossOrigin = "anonymous"),
		(a.referrerPolicy = "strict-origin"),
		t && a.setAttribute("nonce", t));
	let o = new Promise((u, d) => {
			(a.addEventListener("load", () => u()), a.addEventListener("error", d));
		}),
		l = T.document.currentScript,
		c = T.document.body || T.document.head || l?.parentElement;
	if (c) c.appendChild(a);
	else throw new Error(`Could not find parent element to insert lazy-loaded ${e} script`);
	try {
		await o;
	} catch {
		throw new Error(`Error when loading integration: ${e}`);
	}
	let p = r[e];
	if (typeof p != "function") throw new Error(`Could not load integration: ${e}`);
	return p;
});
/** @line 39 */
(async function cq(e, t) {
	var r;
	let n = cz.includes(e) ? cH[e] || e.replace("Integration", "").toLowerCase() : void 0,
		i = (c$.Sentry = c$.Sentry || {});
	if (!n) throw Error(`Cannot lazy load integration: ${e}`);
	let a = i[e];
	if ("function" == typeof a && !("_isShim" in a)) return a;
	let o = ((r = n), new URL(`/${e3}/${r}.min.js`, u6()).toString()),
		s = c$.document.createElement("script");
	((s.src = u9(o)),
		(s.crossOrigin = "anonymous"),
		(s.referrerPolicy = "strict-origin"),
		t && s.setAttribute("nonce", t));
	let l = new Promise((e, t) => {
			(s.addEventListener("load", () => e()), s.addEventListener("error", t));
		}),
		u = c$.document.currentScript,
		c = c$.document.body || c$.document.head || u?.parentElement;
	if (c) c.appendChild(s);
	else throw Error(`Could not find parent element to insert lazy-loaded ${e} script`);
	try {
		await l;
	} catch {
		throw Error(`Error when loading integration: ${e}`);
	}
	let d = i[e];
	if ("function" != typeof d) throw Error(`Could not load integration: ${e}`);
	return d;
});
/**
 * @package @sentry/browser
 * @version 11.28.0
 * @source https://unpkg.com/@sentry/browser@11.28.0/build/npm/esm/prod/utils/managedTunnel.js
 * @license MIT
 */
/** @line 9 */
(function resolveBrowserTunnelOption(options) {
	const { tunnel, dsn, transportOptions } = options;
	if (!tunnel)
		return {
			tunnel,
			transportOptions,
		};
	if (typeof tunnel === "string")
		return {
			tunnel,
			transportOptions: isSameOrigin(tunnel)
				? withEnvelopeContentType(transportOptions)
				: transportOptions,
		};
	const tunnelOptions = tunnel === true ? {} : tunnel;
	const dsnComponents = dsn && makeDsn(dsn);
	const tunnelPath =
		normalizeTunnelBasePath(tunnelOptions.path) || (dsnComponents && getTunnelPath(dsnComponents));
	if (!tunnelPath)
		return {
			tunnel: void 0,
			transportOptions,
		};
	const resolvedTunnel = `${normalizeTunnelBasePath(tunnelOptions.basePath)}${tunnelPath}${tunnelOptions.trailingSlash ? "/" : ""}`;
	DEBUG_BUILD5 && debug.log(`Tunneling events to "${resolvedTunnel}"`);
	return {
		tunnel: resolvedTunnel,
		transportOptions: withEnvelopeContentType(transportOptions),
	};
});
/** @line 9 */
(function Wc(e) {
	let { tunnel: t, dsn: n, transportOptions: r } = e;
	if (!t) return { tunnel: t, transportOptions: r };
	if (typeof t == "string") return { tunnel: t, transportOptions: HL(t) ? x0(r) : r };
	let i = t === !0 ? {} : t,
		s = n && lr(n),
		a = ul(i.path) || (s && ju(s));
	if (!a) return { tunnel: void 0, transportOptions: r };
	let o = `${ul(i.basePath)}${a}${i.trailingSlash ? "/" : ""}`;
	return (O && f.log(`Tunneling events to "${o}"`), { tunnel: o, transportOptions: x0(r) });
});
/** @line 50 */
(function isSameOrigin(url) {
	const urlObject = parseStringToURLObject(url, WINDOW3.location?.href);
	if (!urlObject) return false;
	return isURLObjectRelative(urlObject) || urlObject.origin === WINDOW3.location?.origin;
});
/** @line 50 */
(function HL(e) {
	let t = Le(e, T.location?.href);
	return t ? pt(t) || t.origin === T.location?.origin : !1;
});
