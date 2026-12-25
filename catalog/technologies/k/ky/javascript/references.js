// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/core/Ky.js
 * @license MIT
 */
/** @line 24 */
async (promise, milliseconds, sourceSignal) => {
	const signal = sourceSignal ? AbortSignal.any([sourceSignal]) : void 0;
	let timeoutId;
	let abortListener;
	try {
		const abortPromise = new Promise((_resolve, reject) => {
			signal?.throwIfAborted();
			if (!signal) {
				return;
			}
			abortListener = () => {
				reject(signal.reason);
			};
			signal.addEventListener("abort", abortListener, { once: true });
		});
		const promises = [promise, abortPromise];
		if (milliseconds !== Number.POSITIVE_INFINITY) {
			promises.push(
				new Promise((resolve) => {
					timeoutId = setTimeout(() => {
						resolve(timedOut);
					}, milliseconds);
				}),
			);
		}
		return await Promise.race(promises);
	} finally {
		clearTimeout(timeoutId);
		if (abortListener) {
			signal?.removeEventListener("abort", abortListener);
		}
		signal?.throwIfAborted();
	}
};
/** @line 24 */
async (t, e, r) => {
	let o = r ? AbortSignal.any([r]) : void 0,
		n,
		s;
	try {
		let i = new Promise((c, f) => {
				(o?.throwIfAborted(),
					o &&
						((s = () => {
							f(o.reason);
						}),
						o.addEventListener("abort", s, { once: !0 })));
			}),
			a = [t, i];
		return (
			e !== Number.POSITIVE_INFINITY &&
				a.push(
					new Promise((c) => {
						n = setTimeout(() => {
							c(p);
						}, e);
					}),
				),
			await Promise.race(a)
		);
	} finally {
		(clearTimeout(n), s && o?.removeEventListener("abort", s), o?.throwIfAborted());
	}
};
/** @line 24 */
async (e, t, r) => {
	let o,
		s,
		i = r ? AbortSignal.any([r]) : void 0;
	try {
		let r = new Promise((e, t) => {
				(i?.throwIfAborted(),
					i &&
						((s = () => {
							t(i.reason);
						}),
						i.addEventListener("abort", s, { once: !0 })));
			}),
			n = [e, r];
		return (
			1 / 0 !== t &&
				n.push(
					new Promise((e) => {
						o = setTimeout(() => {
							e(eM);
						}, t);
					}),
				),
			await Promise.race(n)
		);
	} finally {
		(clearTimeout(o), s && i?.removeEventListener("abort", s), i?.throwIfAborted());
	}
};
/** @line 30 */
(_resolve, reject) => {
	signal?.throwIfAborted();
	if (!signal) {
		return;
	}
	abortListener = () => {
		reject(signal.reason);
	};
	signal.addEventListener("abort", abortListener, { once: true });
};
/** @line 30 */
(c, f) => {
	(o?.throwIfAborted(),
		o &&
			((s = () => {
				f(o.reason);
			}),
			o.addEventListener("abort", s, { once: !0 })));
};
/** @line 72 */
(contentType) => {
	const match = /;\s*charset\s*=\s*(?:"([^"]+)"|([^;,\s]+))/i.exec(contentType);
	const charset = match?.[1] ?? match?.[2];
	if (charset) {
		try {
			return new TextDecoder(charset);
		} catch {}
	}
	return new TextDecoder();
};
/** @line 72 */
(t) => {
	let e = /;\s*charset\s*=\s*(?:"([^"]+)"|([^;,\s]+))/i.exec(t),
		r = e?.[1] ?? e?.[2];
	if (r)
		try {
			return new TextDecoder(r);
		} catch {}
	return new TextDecoder();
};
/** @line 83 */
(contentType) => {
	const mimeType = (contentType.split(";", 1)[0] ?? "").trim().toLowerCase();
	if (!mimeType.endsWith("json")) {
		return false;
	}
	const separator = mimeType.at(-5);
	if (separator === "/") {
		return true;
	}
	if (separator !== "." && separator !== "+" && separator !== "-") {
		return false;
	}
	return mimeType.includes("/");
};
/** @line 83 */
(t) => {
	let e = (t.split(";", 1)[0] ?? "").trim().toLowerCase();
	if (!e.endsWith("json")) return !1;
	let r = e.at(-5);
	return r === "/" ? !0 : r !== "." && r !== "+" && r !== "-" ? !1 : e.includes("/");
};
/** @line 83 */
(e) => {
	let t = (e.split(";", 1)[0] ?? "").trim().toLowerCase();
	if (!t.endsWith("json")) return !1;
	let r = t.at(-5);
	return "/" === r || (("." === r || "+" === r || "-" === r) && t.includes("/"));
};
/** @line 101 */
async (response, milliseconds, signal) => {
	const { body } = response;
	if (!body) {
		try {
			return await raceWithTimeout(response.text(), milliseconds, signal);
		} catch {
			signal?.throwIfAborted();
			return void 0;
		}
	}
	let reader;
	try {
		reader = body.getReader();
	} catch {
		return void 0;
	}
	const contentType = response.headers.get("content-type") ?? "";
	const decoder = isJsonContentType(contentType)
		? new TextDecoder()
		: createTextDecoder(contentType);
	const chunks = [];
	let totalBytes = 0;
	const readAll = (async () => {
		try {
			for (;;) {
				const { done, value } = await reader.read();
				if (done) {
					break;
				}
				totalBytes += value.byteLength;
				if (totalBytes > maxErrorResponseBodySize) {
					return void 0;
				}
				chunks.push(decoder.decode(value, { stream: true }));
			}
		} catch (error) {
			if (isResponseSizeError(error)) {
				throw error;
			}
			return void 0;
		}
		chunks.push(decoder.decode());
		return chunks.join("");
	})();
	try {
		return await raceWithTimeout(readAll, milliseconds, signal);
	} finally {
		void reader.cancel().catch(() => void 0);
	}
};
/** @line 101 */
async (t, e, r) => {
	let { body: o } = t;
	if (!o)
		try {
			return await se(t.text(), e, r);
		} catch {
			r?.throwIfAborted();
			return;
		}
	let n;
	try {
		n = o.getReader();
	} catch {
		return;
	}
	let s = t.headers.get("content-type") ?? "",
		i = et(s) ? new TextDecoder() : Pt(s),
		a = [],
		c = 0,
		f = (async () => {
			try {
				for (;;) {
					let { done: u, value: y } = await n.read();
					if (u) break;
					if (((c += y.byteLength), c > kt)) return;
					a.push(i.decode(y, { stream: !0 }));
				}
			} catch (u) {
				if (ne(u)) throw u;
				return;
			}
			return (a.push(i.decode()), a.join(""));
		})();
	try {
		return await se(f, e, r);
	} finally {
		n.cancel().catch(() => {});
	}
};
/** @line 101 */
async (e, t, r) => {
	let o,
		{ body: s } = e;
	if (!s)
		try {
			return await eD(e.text(), t, r);
		} catch {
			r?.throwIfAborted();
			return;
		}
	try {
		o = s.getReader();
	} catch {
		return;
	}
	let i = e.headers.get("content-type") ?? "",
		n = eB(i)
			? new TextDecoder()
			: ((e) => {
					let t = /;\s*charset\s*=\s*(?:"([^"]+)"|([^;,\s]+))/i.exec(e),
						r = t?.[1] ?? t?.[2];
					if (r)
						try {
							return new TextDecoder(r);
						} catch {}
					return new TextDecoder();
				})(i),
		a = [],
		l = 0,
		u = (async () => {
			try {
				for (;;) {
					let { done: e, value: t } = await o.read();
					if (e) break;
					if ((l += t.byteLength) > 0xa00000) return;
					a.push(n.decode(t, { stream: !0 }));
				}
			} catch (e) {
				if (eA(e)) throw e;
				return;
			}
			return (a.push(n.decode()), a.join(""));
		})();
	try {
		return await eD(u, t, r);
	} finally {
		o.cancel().catch(() => void 0);
	}
};
/** @line 125 */
async () => {
	try {
		for (;;) {
			const { done, value } = await reader.read();
			if (done) {
				break;
			}
			totalBytes += value.byteLength;
			if (totalBytes > maxErrorResponseBodySize) {
				return void 0;
			}
			chunks.push(decoder.decode(value, { stream: true }));
		}
	} catch (error) {
		if (isResponseSizeError(error)) {
			throw error;
		}
		return void 0;
	}
	chunks.push(decoder.decode());
	return chunks.join("");
};
/** @line 125 */
async () => {
	try {
		for (;;) {
			let { done: u, value: y } = await n.read();
			if (u) break;
			if (((c += y.byteLength), c > kt)) return;
			a.push(i.decode(y, { stream: !0 }));
		}
	} catch (u) {
		if (ne(u)) throw u;
		return;
	}
	return (a.push(i.decode()), a.join(""));
};
/** @line 125 */
async () => {
	try {
		for (;;) {
			let { done: e, value: t } = await o.read();
			if (e) break;
			if ((l += t.byteLength) > 0xa00000) return;
			a.push(n.decode(t, { stream: !0 }));
		}
	} catch (e) {
		if (eA(e)) throw e;
		return;
	}
	return (a.push(n.decode()), a.join(""));
};
/** @line 161 */
(value, name) => {
	if (value === false) {
		return;
	}
	if (!isNonNegativeNumber(value)) {
		throw new TypeError(`The \`${name}\` option must be a non-negative number or \`false\``);
	}
	if (value > maxSafeTimeout) {
		throw new RangeError(`The \`${name}\` option cannot be greater than ${maxSafeTimeout}`);
	}
};
/** @line 161 */
(t, e) => {
	if (t !== !1) {
		if (!P(t))
			throw new TypeError(`The \`${e}\` option must be a non-negative number or \`false\``);
		if (t > K) throw new RangeError(`The \`${e}\` option cannot be greater than ${K}`);
	}
};
/** @line 176 */
(options) => {
	for (const key of [
		"parseJson",
		"stringifyJson",
		"fetch",
		"onDownloadProgress",
		"onUploadProgress",
	]) {
		if (options[key] !== void 0 && typeof options[key] !== "function") {
			throw new TypeError(`The \`${key}\` option must be a function`);
		}
	}
	const { throwHttpErrors } = options;
	if (typeof throwHttpErrors !== "boolean" && typeof throwHttpErrors !== "function") {
		throw new TypeError("The `throwHttpErrors` option must be a boolean or a function");
	}
};
/** @line 176 */
(t) => {
	for (let r of ["parseJson", "stringifyJson", "fetch", "onDownloadProgress", "onUploadProgress"])
		if (t[r] !== void 0 && typeof t[r] != "function")
			throw new TypeError(`The \`${r}\` option must be a function`);
	let { throwHttpErrors: e } = t;
	if (typeof e != "boolean" && typeof e != "function")
		throw new TypeError("The `throwHttpErrors` option must be a boolean or a function");
};
/** @line 176 */
(e) => {
	for (let t of ["parseJson", "stringifyJson", "fetch", "onDownloadProgress", "onUploadProgress"])
		if (void 0 !== e[t] && "function" != typeof e[t])
			throw TypeError(`The \`${t}\` option must be a function`);
	let { throwHttpErrors: t } = e;
	if ("boolean" != typeof t && "function" != typeof t)
		throw TypeError("The `throwHttpErrors` option must be a boolean or a function");
};
/** @line 194 */
(input, prefix, baseUrl) => {
	if (typeof input !== "string") {
		return input;
	}
	if (prefix) {
		const normalizedPrefix = prefix.replace(/\/+$/, "");
		const normalizedInput = input.replace(/^\/+/, "");
		input = `${normalizedPrefix}/${normalizedInput}`;
	}
	if (baseUrl) {
		const normalizedInput = normalizeInputForProtocolCheck(input);
		if (malformedHttpProtocolPattern.test(normalizedInput)) {
			throw new TypeError("`input` url protocol must be followed by `//` when using `baseUrl`");
		}
		if (!isAbsoluteInput(normalizedInput)) {
			return new URL(input, new Request(baseUrl).url);
		}
	}
	return input;
};
/** @line 194 */
(t, e, r) => {
	if (typeof t != "string") return t;
	if (e) {
		let o = e.replace(/\/+$/, ""),
			n = t.replace(/^\/+/, "");
		t = `${o}/${n}`;
	}
	if (r) {
		let o = Ut(t);
		if (Mt.test(o))
			throw new TypeError("`input` url protocol must be followed by `//` when using `baseUrl`");
		if (!Dt(o)) return new URL(t, new Request(r).url);
	}
	return t;
};
/** @line 194 */
(e, t, r) => {
	if ("string" != typeof e) return e;
	if (t) {
		let r = t.replace(/\/+$/, ""),
			o = e.replace(/^\/+/, "");
		e = `${r}/${o}`;
	}
	if (r) {
		let t = e.replaceAll(ez, "").replaceAll(eW, "");
		if (eK.test(t))
			throw TypeError("`input` url protocol must be followed by `//` when using `baseUrl`");
		if (!eH.test(t)) return new URL(e, new Request(r).url);
	}
	return e;
};
/** @line 221 */
(url, searchParameters) => {
	const deleted = searchParameters?.[deletedParametersSymbol];
	if (deleted) {
		for (const key of deleted) {
			deleteSearchParameter(url, key);
		}
	}
	if (typeof searchParameters === "string") {
		const stringSearchParameters = searchParameters.replace(/^\?/, "");
		if (stringSearchParameters !== "") {
			url.search = url.search
				? `${url.search}&${stringSearchParameters}`
				: `?${stringSearchParameters}`;
		}
	} else if (isNonArrayObject(searchParameters) && !(searchParameters instanceof URLSearchParams)) {
		for (const [key, value] of Object.entries(searchParameters)) {
			if (value === void 0) {
				deleteSearchParameter(url, key);
			} else {
				url.searchParams.append(key, value);
			}
		}
	} else {
		for (const [key, value] of new URLSearchParams(searchParameters)) {
			url.searchParams.append(key, value);
		}
	}
};
/** @line 221 */
(t, e) => {
	let r = e?.[O];
	if (r) for (let o of r) Qe(t, o);
	if (typeof e == "string") {
		let o = e.replace(/^\?/, "");
		o !== "" && (t.search = t.search ? `${t.search}&${o}` : `?${o}`);
	} else if (g(e) && !(e instanceof URLSearchParams))
		for (let [o, n] of Object.entries(e)) n === void 0 ? Qe(t, o) : t.searchParams.append(o, n);
	else for (let [o, n] of new URLSearchParams(e)) t.searchParams.append(o, n);
};
/** @line 221 */
(e, t) => {
	let r = t?.[en];
	if (r) for (let t of r) e_(e, t);
	if ("string" == typeof t) {
		let r = t.replace(/^\?/, "");
		"" !== r && (e.search = e.search ? `${e.search}&${r}` : `?${r}`);
	} else if (!l(t) || t instanceof URLSearchParams)
		for (let [r, o] of new URLSearchParams(t)) e.searchParams.append(r, o);
	else for (let [r, o] of Object.entries(t)) void 0 === o ? e_(e, r) : e.searchParams.append(r, o);
};
/** @line 253 */
(function cloneInitHookOptions(options) {
	const clonedOptions = {
		...options,
		// `headers` starts as a plain object with lowercase names in `init` hooks, so hooks can add headers in place even when none were provided.
		headers: mergeHeaderContainers({}, options.headers ?? {}),
		// `context` starts as an object in `init` hooks, the same as in every other hook. The copy is shallow like the per-request copy, so nested values stay shared, for example a cache kept in `context`.
		context: { ...options.context },
		// Deep-clone so init-hook mutations to nested values do not leak across requests, matching the nested `retry` cloning below.
		json: cloneDeep(options.json),
		searchParams: cloneSearchParameters(options.searchParams),
		// Clone nested arrays too so init hooks can mutate retry config without leaking state across requests.
		retry: cloneDeep(options.retry),
	};
	return clonedOptions;
});
/** @line 253 */
(function Ft(t) {
	return {
		...t,
		headers: me({}, t.headers ?? {}),
		context: { ...t.context },
		json: I(t.json),
		searchParams: le(t.searchParams),
		retry: I(t.retry),
	};
});
/** @line 268 */
async (jsonValue, schema) => {
	const standardSchema =
		isObject(schema) || typeof schema === "function" ? schema["~standard"] : void 0;
	if (!isObject(standardSchema) || typeof standardSchema.validate !== "function") {
		throw new TypeError(invalidSchemaMessage);
	}
	const validationResult = await standardSchema.validate(jsonValue);
	if (validationResult.issues) {
		throw new SchemaValidationError(validationResult.issues);
	}
	return validationResult.value;
};
/** @line 268 */
async (t, e) => {
	let r = w(e) || typeof e == "function" ? e["~standard"] : void 0;
	if (!w(r) || typeof r.validate != "function") throw new TypeError(Nt);
	let o = await r.validate(t);
	if (o.issues) throw new M(o.issues);
	return o.value;
};
/** @line 268 */
async (e, t) => {
	let r = a(t) || "function" == typeof t ? t["~standard"] : void 0;
	if (!a(r) || "function" != typeof r.validate)
		throw TypeError("The `schema` argument must follow the Standard Schema specification");
	let o = await r.validate(e);
	if (o.issues) throw new b(o.issues);
	return o.value;
};
/** @line 281 */
(class {
	#run;
	#throwProcessedError;
	#originalRequest;
	#raceBodyRead;
	#getResponseRequest;
	#raceWithTimeout;
	#options;
	#parseJson;
	#userProvidedAbortSignal;
	static {
		({
			method(input, options) {
				const initHooks = options.hooks?.init ?? [];
				const initHookOptions = initHooks.length > 0 ? cloneInitHookOptions(options) : options;
				for (const hook of initHooks) {
					hook(initHookOptions);
				}
				const ky2 = new _Ky(input, initHookOptions);
				const result = (async () => {
					let response;
					try {
						response = await ky2.#run();
						return response;
					} catch (error) {
						return await ky2.#throwProcessedError(error);
					} finally {
						const originalRequest = ky2.#originalRequest;
						cancelBody(originalRequest, response);
						if (originalRequest && ky2.request !== originalRequest) {
							cancelBody(ky2.request, response);
						}
					}
				})();
				for (const type of getSupportedResponseTypes()) {
					const mimeType = responseTypes[type];
					result[type] = async (schema) => {
						if (ky2.request !== ky2.#originalRequest) {
							ky2.request.headers.set("accept", ky2.request.headers.get("accept") || mimeType);
						}
						const response = await result;
						if (response === void 0) {
							throw new TypeError(missingResponseMessage);
						}
						if (type !== "json") {
							return ky2.#raceBodyRead(async () => response[type](), response);
						}
						const text = await ky2.#raceBodyRead(async () => response.text(), response);
						const request = ky2.#getResponseRequest(response);
						let parsedResult;
						try {
							parsedResult = await ky2.#raceWithTimeout(async () => {
								const jsonValue =
									text === "" && schema !== void 0 && !ky2.#options.parseJson
										? void 0
										: await ky2.#parseJson(text, request, response);
								if (schema === void 0) {
									return jsonValue;
								}
								return await validateJsonWithSchema(jsonValue, schema);
							});
						} catch (error) {
							if (ky2.#userProvidedAbortSignal?.aborted) {
								await ky2.#throwProcessedError(ky2.#userProvidedAbortSignal.reason, request);
							}
							throw error;
						}
						if (parsedResult === timedOut) {
							await ky2.#throwProcessedError(new TimeoutError(request), request);
						}
						return parsedResult;
					};
				}
				return result;
			},
		});
	}
});
/** @line 281 */
(class {
	#M;
	#a;
	#d;
	#I;
	#s;
	#u;
	#e;
	#R;
	#t;
	static {
		({
			method(e, r) {
				let o = r.hooks?.init ?? [],
					n = o.length > 0 ? Ft(r) : r;
				for (let a of o) a(n);
				let s = new t(e, n),
					i = (async () => {
						let a;
						try {
							return ((a = await s.#M()), a);
						} catch (c) {
							return await s.#a(c);
						} finally {
							let c = s.#d;
							(l(c, a), c && s.request !== c && l(s.request, a));
						}
					})();
				for (let a of Y()) {
					let c = F[a];
					i[a] = async (f) => {
						s.request !== s.#d &&
							s.request.headers.set("accept", s.request.headers.get("accept") || c);
						let u = await i;
						if (u === void 0) throw new TypeError(It);
						if (a !== "json") return s.#I(async () => u[a](), u);
						let y = await s.#I(async () => u.text(), u),
							d = s.#s(u),
							T;
						try {
							T = await s.#u(async () => {
								let j = y === "" && f !== void 0 && !s.#e.parseJson ? void 0 : await s.#R(y, d, u);
								return f === void 0 ? j : await Ht(j, f);
							});
						} catch (j) {
							throw (s.#t?.aborted && (await s.#a(s.#t.reason, d)), j);
						}
						return (T === p && (await s.#a(new h(d), d)), T);
					};
				}
				return i;
			},
		});
	}
});
/** @line 288 */
(class {
	#run;
	#throwProcessedError;
	#originalRequest;
	static {
		async () => {
			let response;
			try {
				response = await ky2.#run();
				return response;
			} catch (error) {
				return await ky2.#throwProcessedError(error);
			} finally {
				const originalRequest = ky2.#originalRequest;
				cancelBody(originalRequest, response);
				if (originalRequest && ky2.request !== originalRequest) {
					cancelBody(ky2.request, response);
				}
			}
		};
	}
});
/** @line 288 */
(class {
	#M;
	#a;
	#d;
	static {
		async () => {
			let a;
			try {
				return ((a = await s.#M()), a);
			} catch (c) {
				return await s.#a(c);
			} finally {
				let c = s.#d;
				(l(c, a), c && s.request !== c && l(s.request, a));
			}
		};
	}
});
/** @line 288 */
(class {
	#e;
	#t;
	#r;
	static {
		async () => {
			let e;
			try {
				return (e = await i.#e());
			} catch (e) {
				return await i.#t(e);
			} finally {
				let t = i.#r;
				($(t, e), t && i.request !== t && $(i.request, e));
			}
		};
	}
});
/** @line 311 */
(class {
	#originalRequest;
	#raceBodyRead;
	#getResponseRequest;
	#raceWithTimeout;
	#options;
	#parseJson;
	#userProvidedAbortSignal;
	#throwProcessedError;
	static {
		async (schema) => {
			if (ky2.request !== ky2.#originalRequest) {
				ky2.request.headers.set("accept", ky2.request.headers.get("accept") || mimeType);
			}
			const response = await result;
			if (response === void 0) {
				throw new TypeError(missingResponseMessage);
			}
			if (type !== "json") {
				return ky2.#raceBodyRead(async () => response[type](), response);
			}
			const text = await ky2.#raceBodyRead(async () => response.text(), response);
			const request = ky2.#getResponseRequest(response);
			let parsedResult;
			try {
				parsedResult = await ky2.#raceWithTimeout(async () => {
					const jsonValue =
						text === "" && schema !== void 0 && !ky2.#options.parseJson
							? void 0
							: await ky2.#parseJson(text, request, response);
					if (schema === void 0) {
						return jsonValue;
					}
					return await validateJsonWithSchema(jsonValue, schema);
				});
			} catch (error) {
				if (ky2.#userProvidedAbortSignal?.aborted) {
					await ky2.#throwProcessedError(ky2.#userProvidedAbortSignal.reason, request);
				}
				throw error;
			}
			if (parsedResult === timedOut) {
				await ky2.#throwProcessedError(new TimeoutError(request), request);
			}
			return parsedResult;
		};
	}
});
/** @line 311 */
(class {
	#d;
	#I;
	#s;
	#u;
	#e;
	#R;
	#t;
	#a;
	static {
		async (f) => {
			s.request !== s.#d && s.request.headers.set("accept", s.request.headers.get("accept") || c);
			let u = await i;
			if (u === void 0) throw new TypeError(It);
			if (a !== "json") return s.#I(async () => u[a](), u);
			let y = await s.#I(async () => u.text(), u),
				d = s.#s(u),
				T;
			try {
				T = await s.#u(async () => {
					let j = y === "" && f !== void 0 && !s.#e.parseJson ? void 0 : await s.#R(y, d, u);
					return f === void 0 ? j : await Ht(j, f);
				});
			} catch (j) {
				throw (s.#t?.aborted && (await s.#a(s.#t.reason, d)), j);
			}
			return (T === p && (await s.#a(new h(d), d)), T);
		};
	}
});
/** @line 311 */
(class {
	#r;
	#o;
	#s;
	#i;
	#n;
	#a;
	#l;
	#t;
	static {
		async (r) => {
			let o;
			i.request !== i.#r && i.request.headers.set("accept", i.request.headers.get("accept") || t);
			let s = await n;
			if (void 0 === s)
				throw TypeError(
					"The request resolved without a response, so there is no body to read. This happens when a `beforeRetry` hook returns `ky.stop`. Throw from the hook instead of returning `ky.stop`.",
				);
			if ("json" !== e) return i.#o(async () => s[e](), s);
			let a = await i.#o(async () => s.text(), s),
				l = i.#s(s);
			try {
				o = await i.#i(async () => {
					let e = "" !== a || void 0 === r || i.#n.parseJson ? await i.#a(a, l, s) : void 0;
					return void 0 === r ? e : await eY(e, r);
				});
			} catch (e) {
				throw (i.#l?.aborted && (await i.#t(i.#l.reason, l)), e);
			}
			return (o === eM && (await i.#t(new w(l), l)), o);
		};
	}
});
/** @line 330 */
(class {
	#options;
	#parseJson;
	static {
		async () => {
			const jsonValue =
				text === "" && schema !== void 0 && !ky2.#options.parseJson
					? void 0
					: await ky2.#parseJson(text, request, response);
			if (schema === void 0) {
				return jsonValue;
			}
			return await validateJsonWithSchema(jsonValue, schema);
		};
	}
});
/** @line 330 */
(class {
	#e;
	#R;
	static {
		async () => {
			let j = y === "" && f !== void 0 && !s.#e.parseJson ? void 0 : await s.#R(y, d, u);
			return f === void 0 ? j : await Ht(j, f);
		};
	}
});
/** @line 330 */
(class {
	#n;
	#a;
	static {
		async () => {
			let e = "" !== a || void 0 === r || i.#n.parseJson ? await i.#a(a, l, s) : void 0;
			return void 0 === r ? e : await eY(e, r);
		};
	}
});
/** @line 375 */
(class {
	#options;
	#retryLimit;
	#requestInput;
	#userProvidedAbortSignal;
	#abortController;
	#createManagedSignal;
	#requestBodyCanBeCancelled;
	#deadline;
	static {
		({
			method(input, options = {}) {
				if (typeof input !== "string" && !(input instanceof URL || isRequestInstance(input))) {
					throw new TypeError("`input` must be a string, URL, or Request");
				}
				const { maxResponseSize = Number.POSITIVE_INFINITY, totalTimeout = false } = options;
				if (Object.hasOwn(options, "prefixUrl")) {
					throw new Error(prefixUrlRenamedErrorMessage);
				}
				for (const key of [
					"headers",
					"method",
					"prefix",
					"baseUrl",
					"referrer",
					"referrerPolicy",
				]) {
					if (options[key] === null) {
						throw new TypeError(
							`The \`${key}\` option must not be \`null\`. Use \`undefined\` to clear it.`,
						);
					}
				}
				if (options.context !== void 0 && !isNonArrayObject(options.context)) {
					throw new TypeError("The `context` option must be an object");
				}
				this.#options = {
					...options,
					headers: mergeHeaders(input.headers, options.headers),
					hooks: mergeHooks({}, options.hooks),
					method: normalizeRequestMethod(options.method ?? input.method ?? "GET"),
					referrer: options.referrer ?? input.referrer,
					referrerPolicy: options.referrerPolicy ?? input.referrerPolicy,
					// eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
					prefix: String(options.prefix || ""),
					retry: normalizeRetryOptions(options.retry),
					...withAttemptDefaults(options),
					totalTimeout,
					maxResponseSize,
					context: options.context ?? {},
				};
				validateCallbackOptions(this.#options);
				validateTimeoutOption(this.#options.timeout, "timeout");
				validateTimeoutOption(totalTimeout, "totalTimeout");
				this.#retryLimit = this.#options.retry.limit;
				if (
					maxResponseSize !== Number.POSITIVE_INFINITY &&
					(!Number.isSafeInteger(maxResponseSize) || maxResponseSize < 0)
				) {
					throw new TypeError(
						"The `maxResponseSize` option must be a non-negative safe integer or Infinity",
					);
				}
				this.#requestInput = isRequestInstance(input) ? input : void 0;
				input = resolveInput(input, this.#options.prefix, this.#options.baseUrl);
				if (supportsAbortController && supportsAbortSignal) {
					this.#userProvidedAbortSignal = this.#options.signal ?? this.#requestInput?.signal;
					this.#abortController = new globalThis.AbortController();
					this.#options.signal = this.#createManagedSignal();
				}
				if (supportsRequestStreams) {
					this.#options.duplex = "half";
				}
				const userProvidedContentType =
					options.headers !== void 0 && mergeHeaders({}, options.headers).has("content-type");
				if (this.#options.json !== void 0) {
					this.#options.body =
						this.#options.stringifyJson?.(this.#options.json) ?? JSON.stringify(this.#options.json);
					if (!userProvidedContentType) {
						this.#options.headers.set("content-type", "application/json");
					}
				}
				if (
					isRequestInstance(input) &&
					((supportsFormData && this.#options.body instanceof globalThis.FormData) ||
						this.#options.body instanceof URLSearchParams) &&
					!userProvidedContentType
				) {
					this.#options.headers.delete("content-type");
				}
				this.request = new globalThis.Request(input, this.#options);
				this.#requestBodyCanBeCancelled =
					typeof globalThis.ReadableStream === "function" &&
					this.#options.body instanceof globalThis.ReadableStream;
				const { searchParams } = this.#options;
				if (hasSearchParameters(searchParams)) {
					const url = new URL(this.request.url);
					applySearchParameters(url, searchParams);
					if (url.href !== this.request.url) {
						const {
							body: inheritedBody,
							cache,
							credentials,
							integrity,
							keepalive,
							mode,
							redirect,
							referrer,
							referrerPolicy,
						} = this.request;
						const canUseInheritedBody = supportsRequestStreams && !keepalive && mode !== "no-cors";
						this.request = new globalThis.Request(url, {
							...this.#options,
							cache,
							credentials,
							integrity,
							keepalive,
							mode,
							redirect,
							referrer,
							referrerPolicy,
							body: this.#options.body ?? (canUseInheritedBody ? inheritedBody : void 0),
						});
					}
				}
				this.#deadline =
					typeof totalTimeout === "number"
						? getCurrentTime() + totalTimeout
						: Number.POSITIVE_INFINITY;
			},
		});
	}
});
/** @line 375 */
(class {
	#e;
	#h;
	#S;
	#t;
	#r;
	#j;
	#l;
	#k;
	static {
		({
			method(e, r = {}) {
				if (typeof e != "string" && !(e instanceof URL || A(e)))
					throw new TypeError("`input` must be a string, URL, or Request");
				let { maxResponseSize: o = Number.POSITIVE_INFINITY, totalTimeout: n = !1 } = r;
				if (Object.hasOwn(r, "prefixUrl")) throw new Error(Ot);
				for (let a of ["headers", "method", "prefix", "baseUrl", "referrer", "referrerPolicy"])
					if (r[a] === null)
						throw new TypeError(
							`The \`${a}\` option must not be \`null\`. Use \`undefined\` to clear it.`,
						);
				if (r.context !== void 0 && !g(r.context))
					throw new TypeError("The `context` option must be an object");
				if (
					((this.#e = {
						...r,
						headers: de(e.headers, r.headers),
						hooks: ye({}, r.hooks),
						method: ve(r.method ?? e.method ?? "GET"),
						referrer: r.referrer ?? e.referrer,
						referrerPolicy: r.referrerPolicy ?? e.referrerPolicy,
						prefix: String(r.prefix || ""),
						retry: v(r.retry),
						...Ge(r),
						totalTimeout: n,
						maxResponseSize: o,
						context: r.context ?? {},
					}),
					Xe(this.#e),
					Te(this.#e.timeout, "timeout"),
					Te(n, "totalTimeout"),
					(this.#h = this.#e.retry.limit),
					o !== Number.POSITIVE_INFINITY && (!Number.isSafeInteger(o) || o < 0))
				)
					throw new TypeError(
						"The `maxResponseSize` option must be a non-negative safe integer or Infinity",
					);
				((this.#S = A(e) ? e : void 0),
					(e = Lt(e, this.#e.prefix, this.#e.baseUrl)),
					Se &&
						V &&
						((this.#t = this.#e.signal ?? this.#S?.signal),
						(this.#r = new globalThis.AbortController()),
						(this.#e.signal = this.#j())),
					W && (this.#e.duplex = "half"));
				let s = r.headers !== void 0 && de({}, r.headers).has("content-type");
				(this.#e.json !== void 0 &&
					((this.#e.body = this.#e.stringifyJson?.(this.#e.json) ?? JSON.stringify(this.#e.json)),
					s || this.#e.headers.set("content-type", "application/json")),
					A(e) &&
						((ke && this.#e.body instanceof globalThis.FormData) ||
							this.#e.body instanceof URLSearchParams) &&
						!s &&
						this.#e.headers.delete("content-type"),
					(this.request = new globalThis.Request(e, this.#e)),
					(this.#l =
						typeof globalThis.ReadableStream == "function" &&
						this.#e.body instanceof globalThis.ReadableStream));
				let { searchParams: i } = this.#e;
				if (_e(i)) {
					let a = new URL(this.request.url);
					if ((zt(a, i), a.href !== this.request.url)) {
						let {
								body: c,
								cache: f,
								credentials: u,
								integrity: y,
								keepalive: d,
								mode: T,
								redirect: j,
								referrer: rt,
								referrerPolicy: ot,
							} = this.request,
							nt = W && !d && T !== "no-cors";
						this.request = new globalThis.Request(a, {
							...this.#e,
							cache: f,
							credentials: u,
							integrity: y,
							keepalive: d,
							mode: T,
							redirect: j,
							referrer: rt,
							referrerPolicy: ot,
							body: this.#e.body ?? (nt ? c : void 0),
						});
					}
				}
				this.#k = typeof n == "number" ? Ye() + n : Number.POSITIVE_INFINITY;
			},
		});
	}
});
/** @line 474 */
(class {
	#runBeforeRequestHooks;
	#retryLimit;
	#options;
	#retry;
	#hookResponses;
	#runAfterResponseHooks;
	#retryFromError;
	#shouldThrowHttpErrors;
	#getResponseRequest;
	#getNormalizedOptions;
	#getResponseData;
	#throwIfAbortedByUser;
	#throwIfTotalTimeoutExhausted;
	#decorateResponse;
	#setResponseRequest;
	static {
		({
			async method() {
				await Promise.resolve();
				const beforeRequestResponse = await this.#runBeforeRequestHooks();
				if (beforeRequestResponse !== void 0) {
					this.#retryLimit = normalizeRetryOptions(this.#options.retry).limit;
				}
				let response = beforeRequestResponse ?? (await this.#retry());
				for (;;) {
					if (response === void 0) {
						return void 0;
					}
					const responseFromHook = this.#hookResponses.has(response);
					try {
						response = await this.#runAfterResponseHooks(response);
					} catch (error) {
						if (!isForceRetryError(error)) {
							throw error;
						}
						response = await this.#retryFromError(error);
						continue;
					}
					if (response.ok || response.type === "opaque" || !this.#shouldThrowHttpErrors(response)) {
						break;
					}
					const httpError = new HTTPError(
						response,
						this.#getResponseRequest(response),
						this.#getNormalizedOptions(),
					);
					httpError.data = await this.#getResponseData(response);
					this.#throwIfAbortedByUser();
					this.#throwIfTotalTimeoutExhausted();
					if (responseFromHook) {
						throw httpError;
					}
					response = await this.#retryFromError(httpError);
				}
				this.#decorateResponse(response);
				if (this.#options.onDownloadProgress) {
					if (!supportsResponseStreams) {
						throw new Error(
							"Streams are not supported in your environment. `ReadableStream` is missing.",
						);
					}
					const progressResponse = streamResponse(response, this.#options.onDownloadProgress);
					this.#setResponseRequest(progressResponse, this.#getResponseRequest(response));
					return this.#decorateResponse(progressResponse);
				}
				return response;
			},
		});
	}
});
/** @line 474 */
(class {
	#z;
	#h;
	#e;
	#q;
	#g;
	#F;
	#x;
	#L;
	#s;
	#y;
	#U;
	#c;
	#m;
	#b;
	#f;
	static {
		({
			async method() {
				await Promise.resolve();
				let e = await this.#z();
				e !== void 0 && (this.#h = v(this.#e.retry).limit);
				let r = e ?? (await this.#q());
				for (;;) {
					if (r === void 0) return;
					let o = this.#g.has(r);
					try {
						r = await this.#F(r);
					} catch (s) {
						if (!L(s)) throw s;
						r = await this.#x(s);
						continue;
					}
					if (r.ok || r.type === "opaque" || !this.#L(r)) break;
					let n = new x(r, this.#s(r), this.#y());
					if (((n.data = await this.#U(r)), this.#c(), this.#m(), o)) throw n;
					r = await this.#x(n);
				}
				if ((this.#b(r), this.#e.onDownloadProgress)) {
					if (!Ee)
						throw new Error(
							"Streams are not supported in your environment. `ReadableStream` is missing.",
						);
					let o = Le(r, this.#e.onDownloadProgress);
					return (this.#f(o, this.#s(r)), this.#b(o));
				}
				return r;
			},
		});
	}
});
/** @line 531 */
(class {
	#retryCount;
	static {
		({
			method(retry2, error) {
				const retryDelay = retry2.delay(this.#retryCount + 1);
				if (!isNonNegativeNumber(retryDelay)) {
					throw new TypeError("`retry.delay` must return a non-negative number or `Infinity`", {
						cause: error,
					});
				}
				let jitteredDelay = retryDelay;
				if (retry2.jitter === true) {
					jitteredDelay = Math.random() * retryDelay;
				} else if (typeof retry2.jitter === "function") {
					jitteredDelay = retry2.jitter(retryDelay);
					if (!Number.isFinite(jitteredDelay) || jitteredDelay < 0) {
						jitteredDelay = retryDelay;
					}
				}
				return Math.min(retry2.backoffLimit, jitteredDelay);
			},
		});
	}
});
/** @line 531 */
(class {
	#i;
	static {
		({
			method(e, r) {
				let o = e.delay(this.#i + 1);
				if (!P(o))
					throw new TypeError("`retry.delay` must return a non-negative number or `Infinity`", {
						cause: r,
					});
				let n = o;
				return (
					e.jitter === !0
						? (n = Math.random() * o)
						: typeof e.jitter == "function" &&
							((n = e.jitter(o)), (!Number.isFinite(n) || n < 0) && (n = o)),
					Math.min(e.backoffLimit, n)
				);
			},
		});
	}
});
/** @line 550 */
(class {
	#options;
	#retryCount;
	#retryLimit;
	#calculateDelay;
	#raceWithTimeout;
	#throwIfAbortedByUser;
	#sentRequest;
	static {
		({
			async method(error) {
				const retry2 = normalizeRetryOptions(this.#options.retry);
				if (this.#retryCount >= Math.min(retry2.limit, this.#retryLimit)) {
					throw error;
				}
				const errorObject = NonError.wrap(error);
				if (isForceRetryError(errorObject)) {
					return errorObject.customDelay ?? this.#calculateDelay(retry2, error);
				}
				if (!retry2.methods.includes(normalizeRetryMethod(this.request.method))) {
					throw error;
				}
				let shouldRetryOverride = false;
				const { shouldRetry } = retry2;
				if (shouldRetry !== void 0) {
					const result = await this.#raceWithTimeout(async () =>
						shouldRetry({ error: errorObject, retryCount: this.#retryCount + 1 }),
					);
					this.#throwIfAbortedByUser();
					if (result === timedOut) {
						throw new TimeoutError(this.#sentRequest);
					}
					if (result === false) {
						throw error;
					}
					shouldRetryOverride = result === true;
				}
				if (isTimeoutError(error)) {
					if (!shouldRetryOverride && !retry2.retryOnTimeout) {
						throw error;
					}
				} else if (isHTTPError(error)) {
					if (!shouldRetryOverride && !retry2.statusCodes.includes(error.response.status)) {
						throw error;
					}
					const retryTimingHeader = getRetryTimingHeader(error.response.headers);
					if (retryTimingHeader && retry2.afterStatusCodes.includes(error.response.status)) {
						const after = calculateRetryTimingDelay(retryTimingHeader);
						if (after === void 0) {
							return this.#calculateDelay(retry2, error);
						}
						return Math.min(retry2.maxRetryAfter, after);
					}
					if (!shouldRetryOverride && error.response.status === 413) {
						throw error;
					}
				} else if (!shouldRetryOverride && !isNetworkError(error)) {
					throw error;
				}
				return this.#calculateDelay(retry2, error);
			},
		});
	}
});
/** @line 550 */
(class {
	#e;
	#i;
	#h;
	#T;
	#u;
	#c;
	#n;
	static {
		({
			async method(e) {
				let r = v(this.#e.retry);
				if (this.#i >= Math.min(r.limit, this.#h)) throw e;
				let o = N.wrap(e);
				if (L(o)) return o.customDelay ?? this.#T(r, e);
				if (!r.methods.includes(pe(this.request.method))) throw e;
				let n = !1,
					{ shouldRetry: s } = r;
				if (s !== void 0) {
					let i = await this.#u(async () => s({ error: o, retryCount: this.#i + 1 }));
					if ((this.#c(), i === p)) throw new h(this.#n);
					if (i === !1) throw e;
					n = i === !0;
				}
				if (oe(e)) {
					if (!n && !r.retryOnTimeout) throw e;
				} else if (te(e)) {
					if (!n && !r.statusCodes.includes(e.response.status)) throw e;
					let i = We(e.response.headers);
					if (i && r.afterStatusCodes.includes(e.response.status)) {
						let a = Ve(i);
						return a === void 0 ? this.#T(r, e) : Math.min(r.maxRetryAfter, a);
					}
					if (!n && e.response.status === 413) throw e;
				} else if (!n && !re(e)) throw e;
				return this.#T(r, e);
			},
		});
	}
});
/** @line 609 */
(class {
	#options;
	#decoratedResponses;
	#getResponseRequest;
	#parseJson;
	#decorateResponse;
	#setResponseRequest;
	static {
		({
			method(response) {
				if (!this.#options.parseJson || this.#decoratedResponses.has(response)) {
					return response;
				}
				this.#decoratedResponses.add(response);
				const request = this.#getResponseRequest(response);
				response.json = async () => this.#parseJson(await response.text(), request, response);
				const nativeClone = response.clone.bind(response);
				response.clone = () =>
					this.#decorateResponse(this.#setResponseRequest(nativeClone(), request));
				return response;
			},
		});
	}
});
/** @line 609 */
(class {
	#e;
	#P;
	#s;
	#R;
	#b;
	#f;
	static {
		({
			method(e) {
				if (!this.#e.parseJson || this.#P.has(e)) return e;
				this.#P.add(e);
				let r = this.#s(e);
				e.json = async () => this.#R(await e.text(), r, e);
				let o = e.clone.bind(e);
				return ((e.clone = () => this.#b(this.#f(o(), r))), e);
			},
		});
	}
});
/** @line 622 */
(class {
	#sentRequest;
	#beforeRetryHookError;
	#options;
	#getNormalizedOptions;
	#retryCount;
	static {
		({
			async method(error, request = this.#sentRequest) {
				if (!isError(error)) {
					throw error;
				}
				if (this.#beforeRetryHookError === error) {
					throw error;
				}
				let processedError = error;
				for (const hook of this.#options.hooks.beforeError) {
					const hookResult = await hook({
						request,
						options: this.#getNormalizedOptions(),
						error: processedError,
						retryCount: this.#retryCount,
					});
					if (isError(hookResult)) {
						processedError = hookResult;
					}
				}
				throw processedError;
			},
		});
	}
});
/** @line 622 */
(class {
	#n;
	#E;
	#e;
	#y;
	#i;
	static {
		({
			async method(e, r = this.#n) {
				if (!S(e) || this.#E === e) throw e;
				let o = e;
				for (let n of this.#e.hooks.beforeError) {
					let s = await n({ request: r, options: this.#y(), error: o, retryCount: this.#i });
					S(s) && (o = s);
				}
				throw o;
			},
		});
	}
});
/** @line 648 */
(class {
	#getResponseRequest;
	#throwIfTotalTimeoutExhausted;
	#getErrorDataTimeout;
	#userProvidedAbortSignal;
	#parseJson;
	#throwIfAbortedByUser;
	static {
		({
			async method(response) {
				const request = this.#getResponseRequest(response);
				const throwIfTotalTimeoutReached = ({ fromTotalTimeout }) => {
					if (fromTotalTimeout) {
						throw new TimeoutError(request);
					}
					this.#throwIfTotalTimeoutExhausted(request);
				};
				const readTimeout = this.#getErrorDataTimeout(request);
				const text = await readResponseText(
					response,
					readTimeout.milliseconds,
					this.#userProvidedAbortSignal,
				);
				if (text === timedOut) {
					throwIfTotalTimeoutReached(readTimeout);
					return void 0;
				}
				if (!text) {
					return void 0;
				}
				if (!isJsonContentType(response.headers.get("content-type") ?? "")) {
					return text;
				}
				const parseTimeout = this.#getErrorDataTimeout(request);
				const data = await raceWithTimeout(
					Promise.resolve().then(() => this.#parseJson(text, request, response)),
					parseTimeout.milliseconds,
					this.#userProvidedAbortSignal,
				).catch(() => {
					this.#throwIfAbortedByUser();
					return void 0;
				});
				if (data === timedOut) {
					throwIfTotalTimeoutReached(parseTimeout);
					return void 0;
				}
				return data;
			},
		});
	}
});
/** @line 648 */
(class {
	#s;
	#m;
	#A;
	#t;
	#R;
	#c;
	static {
		({
			async method(e) {
				let r = this.#s(e),
					o = ({ fromTotalTimeout: c }) => {
						if (c) throw new h(r);
						this.#m(r);
					},
					n = this.#A(r),
					s = await At(e, n.milliseconds, this.#t);
				if (s === p) {
					o(n);
					return;
				}
				if (!s) return;
				if (!et(e.headers.get("content-type") ?? "")) return s;
				let i = this.#A(r),
					a = await se(
						Promise.resolve().then(() => this.#R(s, r, e)),
						i.milliseconds,
						this.#t,
					).catch(() => {
						this.#c();
					});
				if (a === p) {
					o(i);
					return;
				}
				return a;
			},
		});
	}
});
/** @line 684 */
(class {
	#options;
	#getRemainingTotalTimeout;
	static {
		({
			method(request) {
				const errorDataTimeout = this.#options.timeout === false ? 1e4 : this.#options.timeout;
				const remainingTotal = this.#getRemainingTotalTimeout();
				if (remainingTotal === 0) {
					throw new TimeoutError(request);
				}
				return {
					milliseconds: Math.min(errorDataTimeout, remainingTotal),
					fromTotalTimeout: remainingTotal <= errorDataTimeout,
				};
			},
		});
	}
});
/** @line 684 */
(class {
	#e;
	#o;
	static {
		({
			method(e) {
				let r = this.#e.timeout === !1 ? 1e4 : this.#e.timeout,
					o = this.#o();
				if (o === 0) throw new h(e);
				return { milliseconds: Math.min(r, o), fromTotalTimeout: o <= r };
			},
		});
	}
});
/** @line 696 */
(class {
	#getRemainingTotalTimeout;
	#sentRequest;
	#options;
	static {
		({
			method() {
				const remainingTotal = this.#getRemainingTotalTimeout();
				if (remainingTotal === 0) {
					throw new TimeoutError(this.#sentRequest);
				}
				const effectiveTimeout = Math.min(
					this.#options.timeout === false ? Number.POSITIVE_INFINITY : this.#options.timeout,
					remainingTotal,
				);
				return effectiveTimeout === Number.POSITIVE_INFINITY ? void 0 : effectiveTimeout;
			},
		});
	}
});
/** @line 696 */
(class {
	#o;
	#n;
	#e;
	static {
		({
			method() {
				let e = this.#o();
				if (e === 0) throw new h(this.#n);
				let r = Math.min(this.#e.timeout === !1 ? Number.POSITIVE_INFINITY : this.#e.timeout, e);
				return r === Number.POSITIVE_INFINITY ? void 0 : r;
			},
		});
	}
});
/** @line 706 */
(class {
	#getResponseRequest;
	#getEffectiveTimeout;
	#throwProcessedError;
	#raceWithTimeout;
	#userProvidedAbortSignal;
	#getRemainingTotalTimeout;
	#abortController;
	static {
		({
			async method(createBodyPromise, response) {
				const failedRequest = this.#getResponseRequest(response);
				let timeoutMilliseconds;
				try {
					timeoutMilliseconds = this.#getEffectiveTimeout();
				} catch (error) {
					await this.#throwProcessedError(error, failedRequest);
				}
				let result;
				try {
					result = await this.#raceWithTimeout(createBodyPromise, timeoutMilliseconds);
				} catch (error) {
					if (this.#userProvidedAbortSignal?.aborted) {
						await this.#throwProcessedError(this.#userProvidedAbortSignal.reason, failedRequest);
					}
					if (this.#getRemainingTotalTimeout() !== 0) {
						const bodyError = isRawNetworkError(error)
							? new NetworkError(failedRequest, { cause: error })
							: error;
						await this.#throwProcessedError(bodyError, failedRequest);
					}
					result = timedOut;
				}
				if (this.#userProvidedAbortSignal?.aborted) {
					await this.#throwProcessedError(this.#userProvidedAbortSignal.reason, failedRequest);
				}
				if (result === timedOut || this.#getRemainingTotalTimeout() === 0) {
					this.#abortController?.abort();
					await this.#throwProcessedError(new TimeoutError(failedRequest), failedRequest);
				}
				return result;
			},
		});
	}
});
/** @line 706 */
(class {
	#s;
	#N;
	#a;
	#u;
	#t;
	#o;
	#r;
	static {
		({
			async method(e, r) {
				let o = this.#s(r),
					n;
				try {
					n = this.#N();
				} catch (i) {
					await this.#a(i, o);
				}
				let s;
				try {
					s = await this.#u(e, n);
				} catch (i) {
					if ((this.#t?.aborted && (await this.#a(this.#t.reason, o)), this.#o() !== 0)) {
						let a = ee(i) ? new R(o, { cause: i }) : i;
						await this.#a(a, o);
					}
					s = p;
				}
				return (
					this.#t?.aborted && (await this.#a(this.#t.reason, o)),
					(s === p || this.#o() === 0) && (this.#r?.abort(), await this.#a(new h(o), o)),
					s
				);
			},
		});
	}
});
/** @line 745 */
(class {
	#getRemainingTotalTimeout;
	#userProvidedAbortSignal;
	#abortController;
	static {
		({
			async method(operation, milliseconds = this.#getRemainingTotalTimeout()) {
				const abortSignal = this.#userProvidedAbortSignal;
				abortSignal?.throwIfAborted();
				if (this.#getRemainingTotalTimeout() === 0) {
					this.#abortController?.abort();
					return timedOut;
				}
				let operationPromise;
				try {
					operationPromise = operation();
					const result = await raceWithTimeout(operationPromise, milliseconds, abortSignal);
					if (result === timedOut || this.#getRemainingTotalTimeout() === 0) {
						this.#abortController?.abort();
						if (result === timedOut) {
							releaseWhenSettled(operationPromise);
						} else {
							cancelReturnedBody(result);
						}
						return timedOut;
					}
					return result;
				} catch (error) {
					if (abortSignal?.aborted) {
						if (operationPromise) {
							releaseWhenSettled(operationPromise);
						}
						abortSignal.throwIfAborted();
					}
					if (this.#getRemainingTotalTimeout() === 0) {
						this.#abortController?.abort();
						return timedOut;
					}
					throw error;
				}
			},
		});
	}
});
/** @line 745 */
(class {
	#o;
	#t;
	#r;
	static {
		({
			async method(e, r = this.#o()) {
				let o = this.#t;
				if ((o?.throwIfAborted(), this.#o() === 0)) return (this.#r?.abort(), p);
				let n;
				try {
					n = e();
					let s = await se(n, r, o);
					return s === p || this.#o() === 0 ? (this.#r?.abort(), s === p ? Ke(n) : Ze(s), p) : s;
				} catch (s) {
					if ((o?.aborted && (n && Ke(n), o.throwIfAborted()), this.#o() === 0))
						return (this.#r?.abort(), p);
					throw s;
				}
			},
		});
	}
});
/** @line 794 */
(class {
	#options;
	#throwIfAbortedByUser;
	#throwIfTotalTimeoutExhausted;
	#getResponseRequest;
	static {
		({
			method(response) {
				const { throwHttpErrors } = this.#options;
				try {
					const shouldThrow =
						typeof throwHttpErrors === "function"
							? throwHttpErrors(response.status)
							: throwHttpErrors;
					this.#throwIfAbortedByUser();
					this.#throwIfTotalTimeoutExhausted(this.#getResponseRequest(response));
					return shouldThrow;
				} catch (error) {
					cancelBody(response);
					throw error;
				}
			},
		});
	}
});
/** @line 794 */
(class {
	#e;
	#c;
	#m;
	#s;
	static {
		({
			method(e) {
				let { throwHttpErrors: r } = this.#e;
				try {
					let o = typeof r == "function" ? r(e.status) : r;
					return (this.#c(), this.#m(this.#s(e)), o);
				} catch (o) {
					throw (l(e), o);
				}
			},
		});
	}
});
/** @line 816 */
(class {
	#options;
	#raceWithTimeout;
	#getNormalizedOptions;
	#sentRequest;
	#assignRequest;
	#withManagedSignal;
	#hookResponses;
	static {
		({
			async method() {
				for (const hook of this.#options.hooks.beforeRequest) {
					const result = await this.#raceWithTimeout(async () =>
						hook({
							request: this.request,
							options: this.#getNormalizedOptions(),
							retryCount: 0,
						}),
					);
					if (result === timedOut) {
						throw new TimeoutError(this.#sentRequest);
					}
					if (isRequest(result)) {
						this.#assignRequest(this.#withManagedSignal(result));
					} else if (isResponse(result)) {
						this.#hookResponses.add(result);
						return result;
					}
				}
				return void 0;
			},
		});
	}
});
/** @line 816 */
(class {
	#e;
	#u;
	#y;
	#n;
	#w;
	#p;
	#g;
	static {
		({
			async method() {
				for (let e of this.#e.hooks.beforeRequest) {
					let r = await this.#u(async () =>
						e({ request: this.request, options: this.#y(), retryCount: 0 }),
					);
					if (r === p) throw new h(this.#n);
					if (q(r)) this.#w(this.#p(r));
					else if (C(r)) return (this.#g.add(r), r);
				}
			},
		});
	}
});
/** @line 837 */
(class {
	#getResponseRequest;
	#limitResponseSize;
	#options;
	#setResponseRequest;
	#decorateResponse;
	#raceWithTimeout;
	#fetch;
	#getNormalizedOptions;
	#retryCount;
	#sentRequest;
	static {
		({
			async method(response) {
				const responseRequest = this.#getResponseRequest(response);
				response = this.#limitResponseSize(response);
				for (const hook of this.#options.hooks.afterResponse) {
					const hookResponse = this.#setResponseRequest(response.clone(), responseRequest);
					this.#decorateResponse(hookResponse);
					let modifiedResponse;
					try {
						modifiedResponse = await this.#raceWithTimeout(async () =>
							hook({
								// Deliberately `this.request`, which `#fetch()` has already replaced with the clone prepared for a retry, so its body is still unread. A hook that forces a retry with `ky.retry({request: new Request(request)})` depends on being able to copy an unconsumed request from here.
								request: this.request,
								options: this.#getNormalizedOptions(),
								response: hookResponse,
								retryCount: this.#retryCount,
							}),
						);
						if (modifiedResponse === timedOut) {
							throw new TimeoutError(this.#sentRequest);
						}
						if (isRetryMarker(modifiedResponse)) {
							throw new ForceRetryError(modifiedResponse.options);
						}
					} catch (error) {
						cancelBody(hookResponse);
						cancelBody(response);
						throw error;
					}
					const nextResponse = isResponse(modifiedResponse)
						? this.#setResponseRequest(modifiedResponse, responseRequest)
						: response;
					cancelBody(hookResponse, nextResponse);
					cancelBody(response, nextResponse);
					if (nextResponse !== response) {
						response = this.#limitResponseSize(nextResponse);
					}
				}
				return response;
			},
		});
	}
});
/** @line 837 */
(class {
	#s;
	#C;
	#e;
	#f;
	#b;
	#u;
	#y;
	#i;
	#n;
	static {
		({
			async method(e) {
				let r = this.#s(e);
				e = this.#C(e);
				for (let o of this.#e.hooks.afterResponse) {
					let n = this.#f(e.clone(), r);
					this.#b(n);
					let s;
					try {
						if (
							((s = await this.#u(async () =>
								o({ request: this.request, options: this.#y(), response: n, retryCount: this.#i }),
							)),
							s === p)
						)
							throw new h(this.#n);
						if (Oe(s)) throw new E(s.options);
					} catch (a) {
						throw (l(n), l(e), a);
					}
					let i = C(s) ? this.#f(s, r) : e;
					(l(n, i), l(e, i), i !== e && (e = this.#C(i)));
				}
				return e;
			},
		});
	}
});
/** @line 889 */
(class {
	#throwIfAbortedByUser;
	#calculateRetryDelay;
	#userProvidedAbortSignal;
	#getRemainingTotalTimeout;
	#sentRequest;
	#throwIfTotalTimeoutExhausted;
	#abortController;
	#options;
	#createManagedSignal;
	#assignRequest;
	#withManagedSignal;
	#requestBodyCanBeCancelled;
	#raceWithTimeout;
	#getNormalizedOptions;
	#retryCount;
	#beforeRetryHookError;
	#hookResponses;
	#applyBeforeRetryOptions;
	#retry;
	static {
		({
			async method(error) {
				this.#throwIfAbortedByUser();
				const retryDelay = Math.min(await this.#calculateRetryDelay(error), maxSafeTimeout);
				const delayOptions = { signal: this.#userProvidedAbortSignal };
				const remainingTimeout = this.#getRemainingTotalTimeout();
				if (remainingTimeout === 0) {
					throw new TimeoutError(this.#sentRequest);
				}
				if (retryDelay >= remainingTimeout) {
					await delay(remainingTimeout, delayOptions);
					throw new TimeoutError(this.#sentRequest);
				}
				await delay(retryDelay, delayOptions);
				this.#throwIfTotalTimeoutExhausted();
				if (this.#abortController?.signal.aborted) {
					this.#abortController = new globalThis.AbortController();
					this.#options.signal = this.#createManagedSignal();
					this.#assignRequest(
						this.#withManagedSignal(this.request),
						this.#requestBodyCanBeCancelled,
					);
				}
				if (isForceRetryError(error) && error.customRequest) {
					this.#assignRequest(this.#withManagedSignal(error.customRequest));
				}
				for (const hook of this.#options.hooks.beforeRetry) {
					let hookResult;
					try {
						hookResult = await this.#raceWithTimeout(async () =>
							hook({
								request: this.request,
								options: this.#getNormalizedOptions(),
								error: NonError.wrap(error),
								retryCount: this.#retryCount + 1,
							}),
						);
					} catch (hookError) {
						this.#throwIfAbortedByUser();
						if (isError(hookError) && hookError !== error) {
							this.#beforeRetryHookError = hookError;
						}
						throw hookError;
					}
					if (hookResult === timedOut) {
						throw new TimeoutError(this.#sentRequest);
					}
					if (isRequest(hookResult)) {
						this.#assignRequest(this.#withManagedSignal(hookResult));
						break;
					}
					if (isResponse(hookResult)) {
						this.#hookResponses.add(hookResult);
						this.#retryCount++;
						return hookResult;
					}
					if (hookResult === stop) {
						return;
					}
					if (isNonArrayObject(hookResult)) {
						this.#applyBeforeRetryOptions(hookResult.options);
					}
				}
				this.#throwIfTotalTimeoutExhausted();
				this.#retryCount++;
				return this.#retry();
			},
		});
	}
});
/** @line 889 */
(class {
	#c;
	#D;
	#t;
	#o;
	#n;
	#m;
	#r;
	#e;
	#j;
	#w;
	#p;
	#l;
	#u;
	#y;
	#i;
	#E;
	#g;
	#$;
	#q;
	static {
		({
			async method(e) {
				this.#c();
				let r = Math.min(await this.#D(e), K),
					o = { signal: this.#t },
					n = this.#o();
				if (n === 0) throw new h(this.#n);
				if (r >= n) throw (await Z(n, o), new h(this.#n));
				(await Z(r, o),
					this.#m(),
					this.#r?.signal.aborted &&
						((this.#r = new globalThis.AbortController()),
						(this.#e.signal = this.#j()),
						this.#w(this.#p(this.request), this.#l)),
					L(e) && e.customRequest && this.#w(this.#p(e.customRequest)));
				for (let s of this.#e.hooks.beforeRetry) {
					let i;
					try {
						i = await this.#u(async () =>
							s({
								request: this.request,
								options: this.#y(),
								error: N.wrap(e),
								retryCount: this.#i + 1,
							}),
						);
					} catch (a) {
						throw (this.#c(), S(a) && a !== e && (this.#E = a), a);
					}
					if (i === p) throw new h(this.#n);
					if (q(i)) {
						this.#w(this.#p(i));
						break;
					}
					if (C(i)) return (this.#g.add(i), this.#i++, i);
					if (i === G) return;
					g(i) && this.#$(i.options);
				}
				return (this.#m(), this.#i++, this.#q());
			},
		});
	}
});
/** @line 965 */
(class {
	#originalRequest;
	#options;
	#retryLimit;
	#withManagedSignal;
	#wrapRequestWithUploadProgress;
	#getEffectiveTimeout;
	#requestBodyCanBeCancelled;
	#abortController;
	#getRemainingTotalTimeout;
	#setResponseRequest;
	#throwIfAbortedByUser;
	#sentRequest;
	static {
		({
			async method() {
				cancelBody(this.#originalRequest, this.request);
				const nonRequestOptions = findUnknownOptions(this.#options);
				this.#retryLimit = normalizeRetryOptions(this.#options.retry).limit;
				const retryRequest =
					this.#retryLimit > 0 ? this.#withManagedSignal(this.request.clone()) : void 0;
				const request = this.#wrapRequestWithUploadProgress(this.request);
				try {
					const effectiveTimeout = this.#getEffectiveTimeout();
					this.#originalRequest = request;
					if (retryRequest) {
						this.request = retryRequest;
						this.#requestBodyCanBeCancelled = true;
					}
					const { fetch } = this.#options;
					const response =
						effectiveTimeout === void 0
							? await fetch(request, nonRequestOptions)
							: await timeout(request, nonRequestOptions, this.#abortController, {
									timeout: effectiveTimeout,
									fetch,
								});
					if (!isResponse(response)) {
						throw new TypeError("The `fetch` option must resolve with a `Response`");
					}
					if (this.#getRemainingTotalTimeout() === 0) {
						this.#abortController?.abort();
						cancelBody(response);
						throw new TimeoutError(request);
					}
					return this.#setResponseRequest(response, request);
				} catch (error) {
					cancelBody(retryRequest, this.request);
					cancelBody(request, this.request);
					this.#throwIfAbortedByUser();
					if (this.#getRemainingTotalTimeout() === 0) {
						this.#abortController?.abort();
						throw new TimeoutError(this.#sentRequest);
					}
					if (isRawNetworkError(error)) {
						throw new NetworkError(request, { cause: error });
					}
					throw error;
				}
			},
		});
	}
});
/** @line 965 */
(class {
	#d;
	#e;
	#h;
	#p;
	#B;
	#N;
	#l;
	#r;
	#o;
	#f;
	#c;
	#n;
	static {
		({
			async method() {
				l(this.#d, this.request);
				let e = Je(this.#e);
				this.#h = v(this.#e.retry).limit;
				let r = this.#h > 0 ? this.#p(this.request.clone()) : void 0,
					o = this.#B(this.request);
				try {
					let n = this.#N();
					((this.#d = o), r && ((this.request = r), (this.#l = !0)));
					let { fetch: s } = this.#e,
						i = n === void 0 ? await s(o, e) : await be(o, e, this.#r, { timeout: n, fetch: s });
					if (!C(i)) throw new TypeError("The `fetch` option must resolve with a `Response`");
					if (this.#o() === 0) throw (this.#r?.abort(), l(i), new h(o));
					return this.#f(i, o);
				} catch (n) {
					throw (
						l(r, this.request),
						l(o, this.request),
						this.#c(),
						this.#o() === 0
							? (this.#r?.abort(), new h(this.#n))
							: ee(n)
								? new R(o, { cause: n })
								: n
					);
				}
			},
		});
	}
});
/** @line 1026 */
(class {
	#options;
	static {
		({
			method(options) {
				if (!isNonArrayObject(options)) {
					throw new TypeError("The `options` returned from a `beforeRetry` hook must be an object");
				}
				for (const key of Object.keys(options)) {
					if (!beforeRetryOptionKeys.includes(key)) {
						throw new TypeError(
							`The \`${key}\` option cannot be changed from a \`beforeRetry\` hook`,
						);
					}
				}
				const mergedOptions = { ...this.#options, ...options };
				const updatedOptions = { ...mergedOptions, ...withAttemptDefaults(mergedOptions) };
				validateCallbackOptions(updatedOptions);
				validateTimeoutOption(updatedOptions.timeout, "timeout");
				Object.assign(this.#options, updatedOptions);
			},
		});
	}
});
/** @line 1026 */
(class {
	#e;
	static {
		({
			method(e) {
				if (!g(e))
					throw new TypeError("The `options` returned from a `beforeRetry` hook must be an object");
				for (let n of Object.keys(e))
					if (!Ae.includes(n))
						throw new TypeError(
							`The \`${n}\` option cannot be changed from a \`beforeRetry\` hook`,
						);
				let r = { ...this.#e, ...e },
					o = { ...r, ...Ge(r) };
				(Xe(o), Te(o.timeout, "timeout"), Object.assign(this.#e, o));
			},
		});
	}
});
/** @line 1055 */
(class {
	#options;
	static {
		({
			method(request) {
				if (!this.#options.signal || !isRequestInstance(request)) {
					return request;
				}
				return new globalThis.Request(request, {
					signal: this.#options.signal,
					referrer: request.referrer,
					referrerPolicy: request.referrerPolicy,
				});
			},
		});
	}
});
/** @line 1055 */
(class {
	#e;
	static {
		({
			method(e) {
				return !this.#e.signal || !A(e)
					? e
					: new globalThis.Request(e, {
							signal: this.#e.signal,
							referrer: e.referrer,
							referrerPolicy: e.referrerPolicy,
						});
			},
		});
	}
});
/** @line 1077 */
(class {
	#options;
	static {
		({
			method(request) {
				if (!this.#options.onUploadProgress || !supportsRequestStreams || !request.body) {
					return request;
				}
				return streamRequest(request, this.#options.onUploadProgress, this.#options.body);
			},
		});
	}
});
/** @line 1077 */
(class {
	#e;
	static {
		({
			method(e) {
				return !this.#e.onUploadProgress || !W || !e.body
					? e
					: ze(e, this.#e.onUploadProgress, this.#e.body);
			},
		});
	}
});
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/core/constants.js
 * @license MIT
 */
/** @line 1 */
() => {
	if (typeof globalThis.ReadableStream !== "function" || typeof globalThis.Request !== "function") {
		return false;
	}
	let duplexAccessed = false;
	try {
		const hasContentType = new globalThis.Request("https://empty.invalid", {
			body: new globalThis.ReadableStream(),
			method: "POST",
			// @ts-expect-error - Types are outdated.
			get duplex() {
				duplexAccessed = true;
				return "half";
			},
		}).headers.has("Content-Type");
		const isBunOrDeno = "Bun" in globalThis || "Deno" in globalThis;
		return (duplexAccessed || isBunOrDeno) && !hasContentType;
	} catch {
		return false;
	}
};
/** @line 1 */
() => {
	if (typeof globalThis.ReadableStream != "function" || typeof globalThis.Request != "function")
		return !1;
	let t = !1;
	try {
		let e = new globalThis.Request("https://empty.invalid", {
				body: new globalThis.ReadableStream(),
				method: "POST",
				get duplex() {
					return ((t = !0), "half");
				},
			}).headers.has("Content-Type"),
			r = "Bun" in globalThis || "Deno" in globalThis;
		return (t || r) && !e;
	} catch {
		return !1;
	}
};
/** @line 1 */
() => {
	if ("function" != typeof globalThis.ReadableStream || "function" != typeof globalThis.Request)
		return !1;
	let e = !1;
	try {
		let t = new globalThis.Request("https://empty.invalid", {
				body: new globalThis.ReadableStream(),
				method: "POST",
				get duplex() {
					return ((e = !0), "half");
				},
			}).headers.has("Content-Type"),
			r = "Bun" in globalThis || "Deno" in globalThis;
		return (e || r) && !t;
	} catch {
		return !1;
	}
};
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/core/retry-timing.js
 * @license MIT
 */
/** @line 9 */
(headers) => {
	for (const [name, allowTimestamp] of [
		["Retry-After", false],
		["RateLimit-Reset", true],
		["X-RateLimit-Retry-After", false],
		// Symfony-based services
		["X-RateLimit-Reset", true],
		// GitHub
		["X-Rate-Limit-Reset", true],
		// Twitter
	]) {
		const value = headers.get(name);
		if (value !== null) {
			return { value, allowTimestamp };
		}
	}
	return void 0;
};
/** @line 9 */
(t) => {
	for (let [e, r] of [
		["Retry-After", !1],
		["RateLimit-Reset", !0],
		["X-RateLimit-Retry-After", !1],
		["X-RateLimit-Reset", !0],
		["X-Rate-Limit-Reset", !0],
	]) {
		let o = t.get(e);
		if (o !== null) return { value: o, allowTimestamp: r };
	}
};
/** @line 9 */
(e) => {
	for (let [t, r] of [
		["Retry-After", !1],
		["RateLimit-Reset", !0],
		["X-RateLimit-Retry-After", !1],
		["X-RateLimit-Reset", !0],
		["X-Rate-Limit-Reset", !0],
	]) {
		let o = e.get(t);
		if (null !== o) return { value: o, allowTimestamp: r };
	}
};
/** @line 25 */
({ year, month, day, hours, minutes, seconds }) => {
	const monthIndex = months.indexOf(month);
	const dayNumber = Number(day);
	const hoursNumber = Number(hours);
	const minutesNumber = Number(minutes);
	const secondsNumber = Number(seconds);
	if (monthIndex === -1 || hoursNumber > 23 || minutesNumber > 59 || secondsNumber > 60) {
		return void 0;
	}
	const normalizedSeconds = Math.min(secondsNumber, 59);
	const date = new Date(
		Date.UTC(year, monthIndex, dayNumber, hoursNumber, minutesNumber, normalizedSeconds),
	);
	date.setUTCFullYear(year);
	const timestamp = date.getTime();
	if (
		date.getUTCFullYear() !== year ||
		date.getUTCMonth() !== monthIndex ||
		date.getUTCDate() !== dayNumber ||
		date.getUTCHours() !== hoursNumber ||
		date.getUTCMinutes() !== minutesNumber ||
		date.getUTCSeconds() !== normalizedSeconds
	) {
		return void 0;
	}
	return secondsNumber === 60 ? timestamp + 1e3 : timestamp;
};
/** @line 25 */
({ year: t, month: e, day: r, hours: o, minutes: n, seconds: s }) => {
	let i = Tt.indexOf(e),
		a = Number(r),
		c = Number(o),
		f = Number(n),
		u = Number(s);
	if (i === -1 || c > 23 || f > 59 || u > 60) return;
	let y = Math.min(u, 59),
		d = new Date(Date.UTC(t, i, a, c, f, y));
	d.setUTCFullYear(t);
	let T = d.getTime();
	if (!(
		d.getUTCFullYear() !== t ||
		d.getUTCMonth() !== i ||
		d.getUTCDate() !== a ||
		d.getUTCHours() !== c ||
		d.getUTCMinutes() !== f ||
		d.getUTCSeconds() !== y
	))
		return u === 60 ? T + 1e3 : T;
};
/** @line 25 */
({ year: e, month: t, day: r, hours: o, minutes: s, seconds: i }) => {
	let n = eC.indexOf(t),
		a = Number(r),
		l = Number(o),
		u = Number(s),
		h = Number(i);
	if (-1 === n || l > 23 || u > 59 || h > 60) return;
	let f = Math.min(h, 59),
		c = new Date(Date.UTC(e, n, a, l, u, f));
	c.setUTCFullYear(e);
	let d = c.getTime();
	if (
		c.getUTCFullYear() === e &&
		c.getUTCMonth() === n &&
		c.getUTCDate() === a &&
		c.getUTCHours() === l &&
		c.getUTCMinutes() === u &&
		c.getUTCSeconds() === f
	)
		return 60 === h ? d + 1e3 : d;
};
/** @line 53 */
(value) => {
	const imfDate = imfDatePattern.exec(value);
	if (imfDate) {
		return createTimestamp({
			year: Number(getCapture(imfDate, 3)),
			month: getCapture(imfDate, 2),
			day: getCapture(imfDate, 1),
			hours: getCapture(imfDate, 4),
			minutes: getCapture(imfDate, 5),
			seconds: getCapture(imfDate, 6),
		});
	}
	const rfc850Date = rfc850DatePattern.exec(value);
	if (rfc850Date) {
		const now = /* @__PURE__ */ new Date();
		const twoDigitYear = Number(getCapture(rfc850Date, 3));
		const currentCenturyYear = Math.floor(now.getUTCFullYear() / 100) * 100 + twoDigitYear;
		const fiftyYearsFromNow = Date.UTC(
			now.getUTCFullYear() + 50,
			now.getUTCMonth(),
			now.getUTCDate(),
			now.getUTCHours(),
			now.getUTCMinutes(),
			now.getUTCSeconds(),
			now.getUTCMilliseconds(),
		);
		let timestamp;
		for (const year of [currentCenturyYear - 100, currentCenturyYear, currentCenturyYear + 100]) {
			const candidateTimestamp = createTimestamp({
				year,
				month: getCapture(rfc850Date, 2),
				day: getCapture(rfc850Date, 1),
				hours: getCapture(rfc850Date, 4),
				minutes: getCapture(rfc850Date, 5),
				seconds: getCapture(rfc850Date, 6),
			});
			if (candidateTimestamp !== void 0 && candidateTimestamp <= fiftyYearsFromNow) {
				timestamp = candidateTimestamp;
			}
		}
		return timestamp;
	}
	const asctimeDate = asctimeDatePattern.exec(value);
	if (asctimeDate) {
		const time = getCapture(asctimeDate, 4);
		const [hours, minutes, seconds] = time.split(":");
		return createTimestamp({
			year: Number(getCapture(asctimeDate, 5)),
			month: getCapture(asctimeDate, 2),
			day: getCapture(asctimeDate, 3).trim(),
			hours,
			minutes,
			seconds,
		});
	}
	return void 0;
};
/** @line 53 */
(t) => {
	let e = Rt.exec(t);
	if (e)
		return ge({
			year: Number(m(e, 3)),
			month: m(e, 2),
			day: m(e, 1),
			hours: m(e, 4),
			minutes: m(e, 5),
			seconds: m(e, 6),
		});
	let r = xt.exec(t);
	if (r) {
		let n = new Date(),
			s = Number(m(r, 3)),
			i = Math.floor(n.getUTCFullYear() / 100) * 100 + s,
			a = Date.UTC(
				n.getUTCFullYear() + 50,
				n.getUTCMonth(),
				n.getUTCDate(),
				n.getUTCHours(),
				n.getUTCMinutes(),
				n.getUTCSeconds(),
				n.getUTCMilliseconds(),
			),
			c;
		for (let f of [i - 100, i, i + 100]) {
			let u = ge({
				year: f,
				month: m(r, 2),
				day: m(r, 1),
				hours: m(r, 4),
				minutes: m(r, 5),
				seconds: m(r, 6),
			});
			u !== void 0 && u <= a && (c = u);
		}
		return c;
	}
	let o = St.exec(t);
	if (o) {
		let n = m(o, 4),
			[s, i, a] = n.split(":");
		return ge({
			year: Number(m(o, 5)),
			month: m(o, 2),
			day: m(o, 3).trim(),
			hours: s,
			minutes: i,
			seconds: a,
		});
	}
};
/** @line 53 */
(e) => {
	let t = ej.exec(e);
	if (t)
		return eO({
			year: Number(eU(t, 3)),
			month: eU(t, 2),
			day: eU(t, 1),
			hours: eU(t, 4),
			minutes: eU(t, 5),
			seconds: eU(t, 6),
		});
	let r = ek.exec(e);
	if (r) {
		let e,
			t = new Date(),
			o = Number(eU(r, 3)),
			s = 100 * Math.floor(t.getUTCFullYear() / 100) + o,
			i = Date.UTC(
				t.getUTCFullYear() + 50,
				t.getUTCMonth(),
				t.getUTCDate(),
				t.getUTCHours(),
				t.getUTCMinutes(),
				t.getUTCSeconds(),
				t.getUTCMilliseconds(),
			);
		for (let t of [s - 100, s, s + 100]) {
			let o = eO({
				year: t,
				month: eU(r, 2),
				day: eU(r, 1),
				hours: eU(r, 4),
				minutes: eU(r, 5),
				seconds: eU(r, 6),
			});
			void 0 !== o && o <= i && (e = o);
		}
		return e;
	}
	let o = ex.exec(e);
	if (o) {
		let [e, t, r] = eU(o, 4).split(":");
		return eO({
			year: Number(eU(o, 5)),
			month: eU(o, 2),
			day: eU(o, 3).trim(),
			hours: e,
			minutes: t,
			seconds: r,
		});
	}
};
/** @line 108 */
({ value, allowTimestamp }) => {
	if (delayPattern.test(value)) {
		let delay2 = Number(value) * 1e3;
		if (allowTimestamp && Number(value) >= timestampThresholdSeconds) {
			delay2 -= Date.now();
		}
		return Math.max(0, delay2);
	}
	const timestamp = parseDate(value);
	if (timestamp === void 0) {
		return void 0;
	}
	return Math.max(0, timestamp - Date.now());
};
/** @line 108 */
({ value: t, allowTimestamp: e }) => {
	if (gt.test(t)) {
		let o = Number(t) * 1e3;
		return (e && Number(t) >= 1e9 && (o -= Date.now()), Math.max(0, o));
	}
	let r = Et(t);
	if (r !== void 0) return Math.max(0, r - Date.now());
};
/** @line 108 */
({ value: e, allowTimestamp: t }) => {
	if (eP.test(e)) {
		let r = 1e3 * Number(e);
		return (t && Number(e) >= 1e9 && (r -= Date.now()), Math.max(0, r));
	}
	let r = ((e) => {
		let t = ej.exec(e);
		if (t)
			return eO({
				year: Number(eU(t, 3)),
				month: eU(t, 2),
				day: eU(t, 1),
				hours: eU(t, 4),
				minutes: eU(t, 5),
				seconds: eU(t, 6),
			});
		let r = ek.exec(e);
		if (r) {
			let e,
				t = new Date(),
				o = Number(eU(r, 3)),
				s = 100 * Math.floor(t.getUTCFullYear() / 100) + o,
				i = Date.UTC(
					t.getUTCFullYear() + 50,
					t.getUTCMonth(),
					t.getUTCDate(),
					t.getUTCHours(),
					t.getUTCMinutes(),
					t.getUTCSeconds(),
					t.getUTCMilliseconds(),
				);
			for (let t of [s - 100, s, s + 100]) {
				let o = eO({
					year: t,
					month: eU(r, 2),
					day: eU(r, 1),
					hours: eU(r, 4),
					minutes: eU(r, 5),
					seconds: eU(r, 6),
				});
				void 0 !== o && o <= i && (e = o);
			}
			return e;
		}
		let o = ex.exec(e);
		if (o) {
			let [e, t, r] = eU(o, 4).split(":");
			return eO({
				year: Number(eU(o, 5)),
				month: eU(o, 2),
				day: eU(o, 3).trim(),
				hours: e,
				minutes: t,
				seconds: r,
			});
		}
	})(e);
	if (void 0 !== r) return Math.max(0, r - Date.now());
};
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/errors/ForceRetryError.js
 * @license MIT
 */
/** @line 14 */
(class extends Object {
	constructor(options) {
		if (options === null) {
			throw new TypeError("The `ky.retry()` options must be an object");
		}
		const delay2 = options?.delay;
		if (delay2 !== void 0 && !isNonNegativeNumber(delay2)) {
			throw new TypeError(
				"The `ky.retry()` `delay` option must be a non-negative number or `Infinity`",
			);
		}
		if (options?.code !== void 0 && typeof options.code !== "string") {
			throw new TypeError("The `ky.retry()` `code` option must be a string");
		}
		if (options?.request !== void 0 && !isRequest(options.request)) {
			throw new TypeError("The `ky.retry()` `request` option must be a `Request`");
		}
		const cause = options?.cause === void 0 ? void 0 : NonError.wrap(options.cause);
		super(
			// `code` is documented as always reaching the message, so only an absent code falls back.
			options?.code === void 0 ? "Forced retry" : `Forced retry: ${options.code}`,
			cause ? { cause } : void 0,
		);
		this.customDelay = options?.delay;
		this.code = options?.code;
		this.customRequest = options?.request;
	}
});
/** @line 14 */
(class extends Object {
	constructor(e) {
		if (e === null) throw new TypeError("The `ky.retry()` options must be an object");
		let r = e?.delay;
		if (r !== void 0 && !P(r))
			throw new TypeError(
				"The `ky.retry()` `delay` option must be a non-negative number or `Infinity`",
			);
		if (e?.code !== void 0 && typeof e.code != "string")
			throw new TypeError("The `ky.retry()` `code` option must be a string");
		if (e?.request !== void 0 && !q(e.request))
			throw new TypeError("The `ky.retry()` `request` option must be a `Request`");
		let o = e?.cause === void 0 ? void 0 : N.wrap(e.cause);
		(super(
			e?.code === void 0 ? "Forced retry" : `Forced retry: ${e.code}`,
			o ? { cause: o } : void 0,
		),
			(this.customDelay = e?.delay),
			(this.code = e?.code),
			(this.customRequest = e?.request));
	}
});
/** @line 14 */
(class extends Object {
	constructor(e) {
		if (null === e) throw TypeError("The `ky.retry()` options must be an object");
		let t = e?.delay;
		if (void 0 !== t && !u(t))
			throw TypeError(
				"The `ky.retry()` `delay` option must be a non-negative number or `Infinity`",
			);
		if (e?.code !== void 0 && "string" != typeof e.code)
			throw TypeError("The `ky.retry()` `code` option must be a string");
		if (e?.request !== void 0 && !c(e.request))
			throw TypeError("The `ky.retry()` `request` option must be a `Request`");
		let r = e?.cause === void 0 ? void 0 : p.wrap(e.cause);
		(super(
			e?.code === void 0 ? "Forced retry" : `Forced retry: ${e.code}`,
			r ? { cause: r } : void 0,
		),
			(this.customDelay = e?.delay),
			(this.code = e?.code),
			(this.customRequest = e?.request));
	}
});
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/errors/HTTPError.js
 * @license MIT
 */
/** @line 17 */
(class extends Object {
	constructor(response, request, options) {
		const code = response.status || response.status === 0 ? response.status : "";
		const title = response.statusText ?? "";
		const status = `${code} ${title}`.trim();
		const reason = status ? `status code ${status}` : "an unknown error";
		super(`Request failed with ${reason}: ${request.method} ${request.url}`);
		this.response = response;
		this.request = request;
		this.options = options;
	}
});
/** @line 17 */
(class extends Object {
	constructor(e, r, o) {
		let n = e.status || e.status === 0 ? e.status : "",
			s = e.statusText ?? "",
			i = `${n} ${s}`.trim(),
			a = i ? `status code ${i}` : "an unknown error";
		(super(`Request failed with ${a}: ${r.method} ${r.url}`),
			(this.response = e),
			(this.request = r),
			(this.options = o));
	}
});
/** @line 17 */
(class extends Object {
	constructor(e, t, r) {
		let o = e.status || 0 === e.status ? e.status : "",
			s = e.statusText ?? "",
			i = `${o} ${s}`.trim(),
			n = i ? `status code ${i}` : "an unknown error";
		(super(`Request failed with ${n}: ${t.method} ${t.url}`),
			(this.response = e),
			(this.request = t),
			(this.options = r));
	}
});
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/errors/NonError.js
 * @license MIT
 */
/** @line 16 */
(class extends Object {
	constructor(value) {
		let message = "Non-error value was thrown";
		try {
			if (typeof value === "string") {
				message = value;
			} else if (isObject(value) && "message" in value && typeof value.message === "string") {
				message = value.message;
			}
		} catch {}
		super(message);
		this.value = value;
	}
});
/** @line 16 */
(class extends Object {
	constructor(e) {
		let r = "Non-error value was thrown";
		try {
			typeof e == "string"
				? (r = e)
				: w(e) && "message" in e && typeof e.message == "string" && (r = e.message);
		} catch {}
		(super(r), (this.value = e));
	}
});
/** @line 16 */
(class extends Object {
	constructor(e) {
		let t = "Non-error value was thrown";
		try {
			"string" == typeof e
				? (t = e)
				: a(e) && "message" in e && "string" == typeof e.message && (t = e.message);
		} catch {}
		(super(t), (this.value = e));
	}
});
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/errors/ResponseSizeError.js
 * @license MIT
 */
/** @line 22 */
(class extends Object {
	constructor(request, maxResponseSize) {
		super(`Response body exceeded ${maxResponseSize} bytes: ${request.method} ${request.url}`);
		this.request = request;
		this.maxResponseSize = maxResponseSize;
	}
});
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/index.js
 * @license MIT
 */
/** @line 6 */
(input, getOptions) => {
	try {
		return Ky.create(input, getOptions());
	} catch (error) {
		const result = Promise.reject(error);
		for (const type of getSupportedResponseTypes()) {
			result[type] = async () => result;
		}
		return result;
	}
};
/** @line 6 */
(t, e) => {
	try {
		return ie.create(t, e());
	} catch (r) {
		let o = Promise.reject(r);
		for (let n of Y()) o[n] = async () => o;
		return o;
	}
};
/** @line 21 */
(defaults) => {
	const ky2 = (input, options) => createRequest(input, () => validateAndMerge(defaults, options));
	for (const method of requestMethods) {
		ky2[method] = (input, options) =>
			createRequest(input, () => validateAndMerge(defaults, options, { method }));
	}
	ky2.create = (newDefaults) => createInstance(validateAndMerge(newDefaults));
	ky2.extend = (newDefaults) => {
		if (typeof newDefaults === "function") {
			newDefaults = newDefaults(validateAndMerge(cloneDeep(defaults)));
		}
		return createInstance(validateAndMerge(defaults, newDefaults));
	};
	ky2.stop = stop;
	ky2.retry = retry;
	return ky2;
};
/** @line 21 */
(t) => {
	let e = (r, o) => tt(r, () => U(t, o));
	for (let r of z) e[r] = (o, n) => tt(o, () => U(t, n, { method: r }));
	return (
		(e.create = (r) => Re(U(r))),
		(e.extend = (r) => (typeof r == "function" && (r = r(U(I(t)))), Re(U(t, r)))),
		(e.stop = G),
		(e.retry = Pe),
		e
	);
};
/** @line 21 */
(e) => {
	let t = (t, r) => eV(t, () => G(e, r));
	for (let r of E) t[r] = (t, o) => eV(t, () => G(e, o, { method: r }));
	return (
		(t.create = (e) => eX(G(e))),
		(t.extend = (t) => ("function" == typeof t && (t = t(G(et(e)))), eX(G(e, t)))),
		(t.stop = P),
		(t.retry = k),
		t
	);
};
/** @line 29 */
(newDefaults) => {
	if (typeof newDefaults === "function") {
		newDefaults = newDefaults(validateAndMerge(cloneDeep(defaults)));
	}
	return createInstance(validateAndMerge(defaults, newDefaults));
};
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/utils/body.js
 * @license MIT
 */
/** @line 13 */
(value, keep) => {
	const body = value?.body;
	if (body && body !== keep?.body) {
		void body.cancel().catch(() => void 0);
	}
};
/** @line 13 */
(e, t) => {
	let r = e?.body;
	r && r !== t?.body && r.cancel().catch(() => void 0);
};
/** @line 25 */
(body) => {
	if (!body) {
		return 0;
	}
	if (body instanceof FormData) {
		let size = 0;
		for (const [key, value] of body) {
			size += usualFormBoundarySize + 4;
			size += getStringByteLength(
				`Content-Disposition: form-data; name="${escapeFormDataName(normalizeLineBreaks(key))}"`,
			);
			if (value instanceof Blob) {
				size += getStringByteLength(`; filename="${escapeFormDataName(value.name ?? "")}"`);
				size += getStringByteLength(`\r
Content-Type: ${value.type || "application/octet-stream"}`);
			}
			size += 4;
			size +=
				typeof value === "string" ? getStringByteLength(normalizeLineBreaks(value)) : value.size;
			size += 2;
		}
		return size === 0 ? 0 : size + usualFormBoundarySize + 6;
	}
	if (body instanceof Blob) {
		return body.size;
	}
	if (body instanceof ArrayBuffer || ArrayBuffer.isView(body)) {
		return body.byteLength;
	}
	if (typeof body === "string") {
		return getStringByteLength(body);
	}
	if (body instanceof URLSearchParams) {
		return getStringByteLength(body.toString());
	}
	return 0;
};
/** @line 25 */
(t) => {
	if (!t) return 0;
	if (t instanceof FormData) {
		let e = 0;
		for (let [r, o] of t)
			((e += ce + 4),
				(e += D(`Content-Disposition: form-data; name="${qe(je(r))}"`)),
				o instanceof Blob &&
					((e += D(`; filename="${qe(o.name ?? "")}"`)),
					(e += D(`\r
Content-Type: ${o.type || "application/octet-stream"}`))),
				(e += 4),
				(e += typeof o == "string" ? D(je(o)) : o.size),
				(e += 2));
		return e === 0 ? 0 : e + ce + 6;
	}
	return t instanceof Blob
		? t.size
		: t instanceof ArrayBuffer || ArrayBuffer.isView(t)
			? t.byteLength
			: typeof t == "string"
				? D(t)
				: t instanceof URLSearchParams
					? D(t.toString())
					: 0;
};
/** @line 63 */
(stream, totalBytes, onProgress) => {
	let previousChunk;
	let transferredBytes = 0;
	return stream.pipeThrough(
		new TransformStream({
			transform(currentChunk, controller) {
				controller.enqueue(currentChunk);
				if (previousChunk) {
					transferredBytes += previousChunk.byteLength;
					let percent = totalBytes === 0 ? 0 : transferredBytes / totalBytes;
					if (percent >= 1) {
						percent = 1 - Number.EPSILON;
					}
					const reportedTotalBytes = totalBytes === 0 ? 0 : Math.max(totalBytes, transferredBytes);
					onProgress?.(
						{ percent, totalBytes: reportedTotalBytes, transferredBytes },
						previousChunk,
					);
				}
				previousChunk = currentChunk;
			},
			flush() {
				const finalChunk = previousChunk ?? new Uint8Array();
				transferredBytes += finalChunk.byteLength;
				onProgress?.({ percent: 1, totalBytes: transferredBytes, transferredBytes }, finalChunk);
			},
		}),
	);
};
/** @line 63 */
(t, e, r) => {
	let o,
		n = 0;
	return t.pipeThrough(
		new TransformStream({
			transform(s, i) {
				if ((i.enqueue(s), o)) {
					n += o.byteLength;
					let a = e === 0 ? 0 : n / e;
					a >= 1 && (a = 1 - Number.EPSILON);
					let c = e === 0 ? 0 : Math.max(e, n);
					r?.({ percent: a, totalBytes: c, transferredBytes: n }, o);
				}
				o = s;
			},
			flush() {
				let s = o ?? new Uint8Array();
				((n += s.byteLength), r?.({ percent: 1, totalBytes: n, transferredBytes: n }, s));
			},
		}),
	);
};
/** @line 63 */
(e, t, r) => {
	let o,
		s = 0;
	return e.pipeThrough(
		new TransformStream({
			transform(e, i) {
				if ((i.enqueue(e), o)) {
					s += o.byteLength;
					let e = 0 === t ? 0 : s / t;
					e >= 1 && (e = 1 - Number.EPSILON);
					let i = 0 === t ? 0 : Math.max(t, s);
					r?.({ percent: e, totalBytes: i, transferredBytes: s }, o);
				}
				o = e;
			},
			flush() {
				let e = o ?? new Uint8Array();
				((s += e.byteLength), r?.({ percent: 1, totalBytes: s, transferredBytes: s }, e));
			},
		}),
	);
};
/** @line 67 */
({
	method(currentChunk, controller) {
		controller.enqueue(currentChunk);
		if (previousChunk) {
			transferredBytes += previousChunk.byteLength;
			let percent = totalBytes === 0 ? 0 : transferredBytes / totalBytes;
			if (percent >= 1) {
				percent = 1 - Number.EPSILON;
			}
			const reportedTotalBytes = totalBytes === 0 ? 0 : Math.max(totalBytes, transferredBytes);
			onProgress?.({ percent, totalBytes: reportedTotalBytes, transferredBytes }, previousChunk);
		}
		previousChunk = currentChunk;
	},
});
/** @line 67 */
({
	method(s, i) {
		if ((i.enqueue(s), o)) {
			n += o.byteLength;
			let a = e === 0 ? 0 : n / e;
			a >= 1 && (a = 1 - Number.EPSILON);
			let c = e === 0 ? 0 : Math.max(e, n);
			r?.({ percent: a, totalBytes: c, transferredBytes: n }, o);
		}
		o = s;
	},
});
/** @line 67 */
({
	method(e, i) {
		if ((i.enqueue(e), o)) {
			s += o.byteLength;
			let e = 0 === t ? 0 : s / t;
			e >= 1 && (e = 1 - Number.EPSILON);
			let i = 0 === t ? 0 : Math.max(t, s);
			r?.({ percent: e, totalBytes: i, transferredBytes: s }, o);
		}
		o = e;
	},
});
/** @line 84 */
({
	method() {
		const finalChunk = previousChunk ?? new Uint8Array();
		transferredBytes += finalChunk.byteLength;
		onProgress?.({ percent: 1, totalBytes: transferredBytes, transferredBytes }, finalChunk);
	},
});
/** @line 84 */
({
	method() {
		let s = o ?? new Uint8Array();
		((n += s.byteLength), r?.({ percent: 1, totalBytes: n, transferredBytes: n }, s));
	},
});
/** @line 91 */
(
	response,
	originalResponse,
	getError = originalResponse.body ? responseSizeErrors.get(originalResponse.body) : void 0,
) => {
	const nativeClone = response.clone.bind(response);
	if (response.body && getError) {
		responseSizeErrors.set(response.body, getError);
		for (const type of Object.keys(responseTypes)) {
			if (typeof response[type] !== "function") {
				continue;
			}
			const nativeMethod = response[type].bind(response);
			Object.defineProperty(response, type, {
				async value() {
					try {
						return await nativeMethod();
					} catch (error) {
						throw getError() ?? error;
					}
				},
				writable: true,
				configurable: true,
			});
		}
	}
	Object.defineProperties(response, {
		// The `Response` constructor cannot set these, so copy them over from the original response.
		url: { value: originalResponse.url },
		redirected: { value: originalResponse.redirected },
		type: { value: originalResponse.type },
		// The constructor also rebuilds the header list under the mutable "response" guard, so a network response that arrived immutable would silently become mutable. Reusing the original's headers keeps the guard; a clone shares that same object, which the spec would have copied, but copying it would drop the guard again.
		headers: { value: originalResponse.headers },
		// Native `clone()` creates a new `Response`, which would drop them again.
		// Keep the shim replaceable like `Response.prototype.clone` for instrumentation and mocks.
		clone: {
			value() {
				const clone = nativeClone();
				if (response.body && getError) {
					responseSizeErrors.set(response.body, getError);
				}
				return copyResponseMetadata(clone, response);
			},
			writable: true,
			configurable: true,
		},
	});
	return response;
};
/** @line 91 */
(t, e, r = e.body ? X.get(e.body) : void 0) => {
	let o = t.clone.bind(t);
	if (t.body && r) {
		X.set(t.body, r);
		for (let n of Object.keys(F)) {
			if (typeof t[n] != "function") continue;
			let s = t[n].bind(t);
			Object.defineProperty(t, n, {
				async value() {
					try {
						return await s();
					} catch (i) {
						throw r() ?? i;
					}
				},
				writable: !0,
				configurable: !0,
			});
		}
	}
	return (
		Object.defineProperties(t, {
			url: { value: e.url },
			redirected: { value: e.redirected },
			type: { value: e.type },
			headers: { value: e.headers },
			clone: {
				value() {
					let n = o();
					return (t.body && r && X.set(t.body, r), ue(n, t));
				},
				writable: !0,
				configurable: !0,
			},
		}),
		t
	);
};
/** @line 91 */
(e, t, r = t.body ? D.get(t.body) : void 0) => {
	let o = e.clone.bind(e);
	if (e.body && r)
		for (let t of (D.set(e.body, r), Object.keys(S))) {
			if ("function" != typeof e[t]) continue;
			let o = e[t].bind(e);
			Object.defineProperty(e, t, {
				async value() {
					try {
						return await o();
					} catch (e) {
						throw r() ?? e;
					}
				},
				writable: !0,
				configurable: !0,
			});
		}
	return (
		Object.defineProperties(e, {
			url: { value: t.url },
			redirected: { value: t.redirected },
			type: { value: t.type },
			headers: { value: t.headers },
			clone: {
				value() {
					let t = o();
					return (e.body && r && D.set(e.body, r), W(t, e));
				},
				writable: !0,
				configurable: !0,
			},
		}),
		e
	);
};
/** @line 126 */
({
	method() {
		const clone = nativeClone();
		if (response.body && getError) {
			responseSizeErrors.set(response.body, getError);
		}
		return copyResponseMetadata(clone, response);
	},
});
/** @line 141 */
(response) => {
	const { body } = response;
	if (!body || response.bodyUsed || body.locked || nullBodyStatuses.has(response.status)) {
		return void 0;
	}
	return body;
};
/** @line 141 */
(t) => {
	let { body: e } = t;
	if (!(!e || t.bodyUsed || e.locked || ut.has(t.status))) return e;
};
/** @line 148 */
(response, request, maxResponseSize) => {
	const originalBody = wrappableBody(response);
	if (!originalBody || maxResponseSize === Number.POSITIVE_INFINITY) {
		return response;
	}
	let transferredBytes = 0;
	let sizeError;
	const getOriginalSizeError = responseSizeErrors.get(originalBody);
	const body = originalBody.pipeThrough(
		new TransformStream({
			transform(chunk, controller) {
				transferredBytes += chunk.byteLength;
				if (transferredBytes > maxResponseSize) {
					sizeError = new ResponseSizeError(request, maxResponseSize);
					throw sizeError;
				}
				controller.enqueue(chunk);
			},
		}),
	);
	return copyResponseMetadata(
		new Response(body, response),
		response,
		() => sizeError ?? getOriginalSizeError?.(),
	);
};
/** @line 148 */
(t, e, r) => {
	let o = De(t);
	if (!o || r === Number.POSITIVE_INFINITY) return t;
	let n = 0,
		s,
		i = X.get(o),
		a = o.pipeThrough(
			new TransformStream({
				transform(c, f) {
					if (((n += c.byteLength), n > r)) throw ((s = new k(e, r)), s);
					f.enqueue(c);
				},
			}),
		);
	return ue(new Response(a, t), t, () => s ?? i?.());
};
/** @line 148 */
(e, t, r) => {
	let o,
		s = H(e);
	if (!s || 1 / 0 === r) return e;
	let i = 0,
		n = D.get(s);
	return W(
		new Response(
			s.pipeThrough(
				new TransformStream({
					transform(e, s) {
						if ((i += e.byteLength) > r) throw (o = new M(t, r));
						s.enqueue(e);
					},
				}),
			),
			e,
		),
		e,
		() => o ?? n?.(),
	);
};
/** @line 157 */
({
	method(chunk, controller) {
		transferredBytes += chunk.byteLength;
		if (transferredBytes > maxResponseSize) {
			sizeError = new ResponseSizeError(request, maxResponseSize);
			throw sizeError;
		}
		controller.enqueue(chunk);
	},
});
/** @line 157 */
({
	method(c, f) {
		if (((n += c.byteLength), n > r)) throw ((s = new k(e, r)), s);
		f.enqueue(c);
	},
});
/** @line 168 */
(response, onDownloadProgress) => {
	const originalBody = wrappableBody(response);
	if (!originalBody) {
		return response;
	}
	const contentEncoding = response.headers.get("content-encoding")?.toLowerCase();
	const isContentCoded = Boolean(contentEncoding) && contentEncoding !== "identity";
	const totalBytes = isContentCoded ? 0 : getContentLength(response.headers);
	const body = withProgress(originalBody, totalBytes, onDownloadProgress);
	return copyResponseMetadata(new Response(body, response), response);
};
/** @line 168 */
(t, e) => {
	let r = De(t);
	if (!r) return t;
	let o = t.headers.get("content-encoding")?.toLowerCase(),
		s = !!o && o !== "identity" ? 0 : Ce(t.headers),
		i = Me(r, s, e);
	return ue(new Response(i, t), t);
};
/** @line 168 */
(e, t) => {
	let r = H(e);
	if (!r) return e;
	let o = e.headers.get("content-encoding")?.toLowerCase();
	return W(new Response(z(r, o && "identity" !== o ? 0 : B(e.headers), t), e), e);
};
/** @line 182 */
(request, onUploadProgress, originalBody) => {
	if (
		!request.body ||
		request.bodyUsed ||
		request.body.locked ||
		request.keepalive ||
		request.mode === "no-cors" ||
		!isRequestInstance(request)
	) {
		return request;
	}
	const totalBytes = getBodySize(originalBody ?? request.body) || getContentLength(request.headers);
	return new Request(request, {
		// @ts-expect-error - Types are outdated.
		duplex: "half",
		body: withProgress(request.body, totalBytes, onUploadProgress),
		// Bun drops the content type derived from a `FormData` body when the body is replaced, unless the headers are passed explicitly.
		headers: request.headers,
		referrer: request.referrer,
		referrerPolicy: request.referrerPolicy,
	});
};
/** @line 182 */
(t, e, r) => {
	if (!t.body || t.bodyUsed || t.body.locked || t.keepalive || t.mode === "no-cors" || !A(t))
		return t;
	let o = ft(r ?? t.body) || Ce(t.headers);
	return new Request(t, {
		duplex: "half",
		body: Me(t.body, o, e),
		headers: t.headers,
		referrer: t.referrer,
		referrerPolicy: t.referrerPolicy,
	});
};
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/utils/delay.js
 * @license MIT
 */
/** @line 3 */
(resolve, reject) => {
	if (signal) {
		signal.throwIfAborted();
		signal.addEventListener("abort", abortHandler, { once: true });
	}
	function abortHandler() {
		clearTimeout(timeoutId);
		reject(signal.reason);
	}
	const timeoutId = setTimeout(() => {
		signal?.removeEventListener("abort", abortHandler);
		resolve();
	}, ms);
};
/** @line 3 */
(r, o) => {
	e && (e.throwIfAborted(), e.addEventListener("abort", n, { once: !0 }));
	function n() {
		(clearTimeout(s), o(e.reason));
	}
	let s = setTimeout(() => {
		(e?.removeEventListener("abort", n), r());
	}, t);
};
/** @line 3 */
(r, o) => {
	function s() {
		(clearTimeout(i), o(t.reason));
	}
	t && (t.throwIfAborted(), t.addEventListener("abort", s, { once: !0 }));
	let i = setTimeout(() => {
		(t?.removeEventListener("abort", s), r());
	}, e);
};
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/utils/is-network-error.js
 * @license MIT
 */
/** @line 13 */
(function ee(t) {
	if (!t || !S(t) || t.name !== "TypeError" || typeof t.message != "string") return !1;
	let { message: e, stack: r } = t;
	return e === "Load failed" || (e.startsWith("Load failed (") && e.endsWith(")"))
		? r === void 0 || "__sentry_captured__" in t
		: e.startsWith("error sending request for url") ||
			  e === "Failed to fetch" ||
			  (e.startsWith("Failed to fetch (") && e.endsWith(")"))
			? !0
			: wt.has(e);
});
/** @line 13 */
(function eg(e) {
	if (!e || !f(e) || "TypeError" !== e.name || "string" != typeof e.message) return !1;
	let { message: t, stack: r } = e;
	return "Load failed" === t || (t.startsWith("Load failed (") && t.endsWith(")"))
		? void 0 === r || "__sentry_captured__" in e
		: !!(
				t.startsWith("error sending request for url") ||
				"Failed to fetch" === t ||
				(t.startsWith("Failed to fetch (") && t.endsWith(")"))
			) || ew.has(t);
});
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/utils/is.js
 * @license MIT
 */
/** @line 13 */
(value) => {
	const globalRequest = globalThis.Request;
	if (value instanceof globalRequest) {
		return true;
	}
	if (!isObject(value)) {
		return false;
	}
	const requestPrototype = globalRequest.prototype;
	let prototype = Reflect.getPrototypeOf(value);
	while (prototype) {
		if (
			Object.prototype.isPrototypeOf.call(prototype, requestPrototype) &&
			Object.getOwnPropertyDescriptor(prototype, Symbol.toStringTag)?.value === "Request"
		) {
			return true;
		}
		prototype = Reflect.getPrototypeOf(prototype);
	}
	return false;
};
/** @line 13 */
(t) => {
	let e = globalThis.Request;
	if (t instanceof e) return !0;
	if (!w(t)) return !1;
	let r = e.prototype,
		o = Reflect.getPrototypeOf(t);
	for (; o;) {
		if (
			Object.prototype.isPrototypeOf.call(o, r) &&
			Object.getOwnPropertyDescriptor(o, Symbol.toStringTag)?.value === "Request"
		)
			return !0;
		o = Reflect.getPrototypeOf(o);
	}
	return !1;
};
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/utils/merge.js
 * @license MIT
 */
/** @line 5 */
(t) => (w(t) && t[He] === !0 ? { isReplace: !0, value: t.value } : { isReplace: !1, value: t });
/** @line 5 */
(e) => (a(e) && !0 === e[K] ? { isReplace: !0, value: e.value } : { isReplace: !1, value: e });
/** @line 45 */
(...sources) => {
	for (const source of sources) {
		if (source !== void 0 && !isNonArrayObject(source)) {
			throw new TypeError("The `options` argument must be an object");
		}
	}
	return deepMerge({}, ...sources);
};
/** @line 45 */
(...t) => {
	for (let e of t)
		if (e !== void 0 && !g(e)) throw new TypeError("The `options` argument must be an object");
	return yt({}, ...t);
};
/** @line 45 */
(...e) => {
	for (let t of e)
		if (void 0 !== t && !l(t)) throw TypeError("The `options` argument must be an object");
	return ec({}, ...e);
};
/** @line 53 */
(source1 = {}, source2 = {}) => {
	const result = new globalThis.Headers(source1);
	for (const [key, value] of Object.entries(toHeaderObject(source2))) {
		if (value === void 0) {
			result.delete(key);
		} else {
			result.set(key, value);
		}
	}
	return result;
};
/** @line 53 */
(t = {}, e = {}) => {
	let r = new globalThis.Headers(t);
	for (let [o, n] of Object.entries(fe(e))) n === void 0 ? r.delete(o) : r.set(o, n);
	return r;
};
/** @line 53 */
(e = {}, t = {}) => {
	let r = new globalThis.Headers(e);
	for (let [e, o] of Object.entries(er(t))) void 0 === o ? r.delete(e) : r.set(e, o);
	return r;
};
/** @line 66 */
(value) => {
	if (!isNonArrayObject(value)) {
		return false;
	}
	const prototype = Object.getPrototypeOf(value);
	return prototype === Object.prototype || prototype === null;
};
/** @line 66 */
(t) => {
	if (!g(t)) return !1;
	let e = Object.getPrototypeOf(t);
	return e === Object.prototype || e === null;
};
/** @line 66 */
(e) => {
	if (!l(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || null === t;
};
/** @line 75 */
(value) => {
	if (value instanceof URLSearchParams) {
		const copy = new URLSearchParams(value);
		const deleted = value[deletedParametersSymbol];
		if (deleted) {
			copy[deletedParametersSymbol] = new Set(deleted);
		}
		return copy;
	}
	if (Array.isArray(value)) {
		return [...value];
	}
	if (isPlainObject(value)) {
		const copy = { ...value };
		return copy;
	}
	return value;
};
/** @line 75 */
(t) => {
	if (t instanceof URLSearchParams) {
		let e = new URLSearchParams(t),
			r = t[O];
		return (r && (e[O] = new Set(r)), e);
	}
	return Array.isArray(t) ? [...t] : Q(t) ? { ...t } : t;
};
/** @line 97 */
(value, seen = /* @__PURE__ */ new WeakMap()) => {
	if (!isMergeable(value)) {
		return value;
	}
	const existingCopy = seen.get(value);
	if (existingCopy) {
		return existingCopy;
	}
	if (Array.isArray(value)) {
		const copy2 = [];
		seen.set(value, copy2);
		for (const item of value) {
			copy2.push(cloneDeep(item, seen));
		}
		return copy2;
	}
	const copy = Object.getPrototypeOf(value) === null ? /* @__PURE__ */ Object.create(null) : {};
	seen.set(value, copy);
	for (const key of Reflect.ownKeys(value)) {
		if (!Object.prototype.propertyIsEnumerable.call(value, key)) {
			continue;
		}
		Object.defineProperty(copy, key, {
			value: cloneDeep(value[key], seen),
			writable: true,
			enumerable: true,
			configurable: true,
		});
	}
	return copy;
};
/** @line 97 */
(t, e = new WeakMap()) => {
	if (!$(t)) return t;
	let r = e.get(t);
	if (r) return r;
	if (Array.isArray(t)) {
		let n = [];
		e.set(t, n);
		for (let s of t) n.push(I(s, e));
		return n;
	}
	let o = Object.getPrototypeOf(t) === null ? Object.create(null) : {};
	e.set(t, o);
	for (let n of Reflect.ownKeys(t))
		Object.prototype.propertyIsEnumerable.call(t, n) &&
			Object.defineProperty(o, n, {
				value: I(t[n], e),
				writable: !0,
				enumerable: !0,
				configurable: !0,
			});
	return o;
};
/** @line 97 */
(e, t = new WeakMap()) => {
	if (!Q(e)) return e;
	let r = t.get(e);
	if (r) return r;
	if (Array.isArray(e)) {
		let r = [];
		for (let o of (t.set(e, r), e)) r.push(et(o, t));
		return r;
	}
	let o = null === Object.getPrototypeOf(e) ? Object.create(null) : {};
	for (let r of (t.set(e, o), Reflect.ownKeys(e)))
		Object.prototype.propertyIsEnumerable.call(e, r) &&
			Object.defineProperty(o, r, {
				value: et(e[r], t),
				writable: !0,
				enumerable: !0,
				configurable: !0,
			});
	return o;
};
/** @line 131 */
(source) => {
	if (isPlainObject(source)) {
		return source;
	}
	const isHeadersInstance = source instanceof globalThis.Headers;
	const result = {};
	for (const [key, value] of new globalThis.Headers(source).entries()) {
		result[key] = isHeadersInstance && value === "undefined" ? void 0 : value;
	}
	return result;
};
/** @line 131 */
(t) => {
	if (Q(t)) return t;
	let e = t instanceof globalThis.Headers,
		r = {};
	for (let [o, n] of new globalThis.Headers(t).entries())
		r[o] = e && n === "undefined" ? void 0 : n;
	return r;
};
/** @line 131 */
(e) => {
	if (X(e)) return e;
	let t = e instanceof globalThis.Headers,
		r = {};
	for (let [o, s] of new globalThis.Headers(e).entries())
		r[o] = t && "undefined" === s ? void 0 : s;
	return r;
};
/** @line 145 */
(source1, source2) => {
	const result = /* @__PURE__ */ new Map();
	for (const [key, value] of [
		...Object.entries(toHeaderObject(source1)),
		...Object.entries(toHeaderObject(source2)),
	]) {
		result.set(key.toLowerCase(), value);
	}
	return Object.fromEntries(result);
};
/** @line 145 */
(t, e) => {
	let r = new Map();
	for (let [o, n] of [...Object.entries(fe(t)), ...Object.entries(fe(e))])
		r.set(o.toLowerCase(), n);
	return Object.fromEntries(r);
};
/** @line 152 */
(function newHookValue(original, incoming, property) {
	if (Object.hasOwn(incoming, property) && incoming[property] === void 0) {
		return [];
	}
	const { isReplace, value } = getReplaceState(incoming[property]);
	if (
		value !== void 0 &&
		(!Array.isArray(value) || !value.every((hook) => typeof hook === "function"))
	) {
		throw new TypeError(`\`hooks.${property}\` must be an array of functions`);
	}
	const originalHooks = isReplace ? [] : (original[property] ?? []);
	return [...originalHooks, ...(value ?? [])];
});
/** @line 152 */
(function H(t, e, r) {
	if (Object.hasOwn(e, r) && e[r] === void 0) return [];
	let { isReplace: o, value: n } = B(e[r]);
	if (n !== void 0 && (!Array.isArray(n) || !n.every((i) => typeof i == "function")))
		throw new TypeError(`\`hooks.${r}\` must be an array of functions`);
	return [...(o ? [] : (t[r] ?? [])), ...(n ?? [])];
});
/** @line 152 */
(function es(e, t, r) {
	if (Object.hasOwn(t, r) && void 0 === t[r]) return [];
	let { isReplace: o, value: s } = _(t[r]);
	if (void 0 !== s && (!Array.isArray(s) || !s.every((e) => "function" == typeof e)))
		throw TypeError(`\`hooks.${r}\` must be an array of functions`);
	return [...(o ? [] : (e[r] ?? [])), ...(s ?? [])];
});
/** @line 166 */
(original = {}, incoming = {}) => {
	if (!isNonArrayObject(incoming)) {
		throw new TypeError("The `hooks` option must be an object");
	}
	return {
		init: newHookValue(original, incoming, "init"),
		beforeRequest: newHookValue(original, incoming, "beforeRequest"),
		beforeRetry: newHookValue(original, incoming, "beforeRetry"),
		beforeError: newHookValue(original, incoming, "beforeError"),
		afterResponse: newHookValue(original, incoming, "afterResponse"),
	};
};
/** @line 166 */
(t = {}, e = {}) => {
	if (!g(e)) throw new TypeError("The `hooks` option must be an object");
	return {
		init: H(t, e, "init"),
		beforeRequest: H(t, e, "beforeRequest"),
		beforeRetry: H(t, e, "beforeRetry"),
		beforeError: H(t, e, "beforeError"),
		afterResponse: H(t, e, "afterResponse"),
	};
};
/** @line 166 */
(e = {}, t = {}) => {
	if (!l(t)) throw TypeError("The `hooks` option must be an object");
	return {
		init: es(e, t, "init"),
		beforeRequest: es(e, t, "beforeRequest"),
		beforeRetry: es(e, t, "beforeRetry"),
		beforeError: es(e, t, "beforeError"),
		afterResponse: es(e, t, "afterResponse"),
	};
};
/** @line 181 */
(value, resolveItem) => {
	let resolved;
	for (const [key, item] of Object.entries(value)) {
		const replacement = resolveItem(item);
		if (replacement !== item) {
			resolved ??= Array.isArray(value) ? [...value] : { ...value };
			resolved[key] = replacement;
		}
	}
	return resolved ?? value;
};
/** @line 181 */
(t, e) => {
	let r;
	for (let [o, n] of Object.entries(t)) {
		let s = e(n);
		s !== n && ((r ??= Array.isArray(t) ? [...t] : { ...t }), (r[o] = s));
	}
	return r ?? t;
};
/** @line 181 */
(e, t) => {
	let r;
	for (let [o, s] of Object.entries(e)) {
		let i = t(s);
		i !== s && ((r ??= Array.isArray(e) ? [...e] : { ...e })[o] = i);
	}
	return r ?? e;
};
/** @line 196 */
(value, resolved) => {
	if (!isMergeable(value)) {
		return value;
	}
	if (resolved.has(value)) {
		return resolved.get(value);
	}
	resolved.set(value, value);
	const resolveItem = (item) => resolveReplaceMarkers(getReplaceState(item).value, resolved);
	const result = resolveItemMarkers(value, resolveItem);
	resolved.set(value, result);
	return result;
};
/** @line 196 */
(t, e) => {
	if (!$(t)) return t;
	if (e.has(t)) return e.get(t);
	e.set(t, t);
	let o = ht(t, (n) => Be(B(n).value, e));
	return (e.set(t, o), o);
};
/** @line 196 */
(e, t) => {
	if (!Q(e)) return e;
	if (t.has(e)) return t.get(e);
	t.set(e, e);
	let r = ((e, t) => {
		let r;
		for (let [o, s] of Object.entries(e)) {
			let i = t(s);
			i !== s && ((r ??= Array.isArray(e) ? [...e] : { ...e })[o] = i);
		}
		return r ?? e;
	})(e, (e) => el(_(e).value, t));
	return (t.set(e, r), r);
};
/** @line 209 */
(target, source) => {
	const result = new URLSearchParams();
	const deleted = /* @__PURE__ */ new Set();
	for (const input of [target, source]) {
		if (input instanceof URLSearchParams) {
			const inputDeleted = input[deletedParametersSymbol];
			if (inputDeleted) {
				for (const key of inputDeleted) {
					result.delete(key);
					deleted.add(key);
				}
			}
			for (const [key, value] of input.entries()) {
				result.append(key, value);
			}
		} else if (Array.isArray(input)) {
			for (const pair of input) {
				if (!Array.isArray(pair) || pair.length !== 2) {
					throw new TypeError(
						"Array search parameters must be provided in [[key, value], ...] format",
					);
				}
				const key = String(pair[0]);
				const { isReplace, value } = getReplaceState(pair[1]);
				if (isReplace) {
					result.delete(key);
				}
				result.append(key, String(value));
			}
		} else if (isObject(input)) {
			for (const [key, value] of Object.entries(input)) {
				const { isReplace, value: entry } = getReplaceState(value);
				if (entry === void 0 || isReplace) {
					result.delete(key);
				}
				if (entry === void 0) {
					deleted.add(key);
				} else {
					result.append(key, String(entry));
				}
			}
		} else {
			const parameters = new URLSearchParams(input);
			for (const [key, value] of parameters.entries()) {
				result.append(key, value);
			}
		}
	}
	if (deleted.size > 0) {
		result[deletedParametersSymbol] = deleted;
	}
	return result;
};
/** @line 209 */
(t, e) => {
	let r = new URLSearchParams(),
		o = new Set();
	for (let n of [t, e])
		if (n instanceof URLSearchParams) {
			let s = n[O];
			if (s) for (let i of s) (r.delete(i), o.add(i));
			for (let [i, a] of n.entries()) r.append(i, a);
		} else if (Array.isArray(n))
			for (let s of n) {
				if (!Array.isArray(s) || s.length !== 2)
					throw new TypeError(
						"Array search parameters must be provided in [[key, value], ...] format",
					);
				let i = String(s[0]),
					{ isReplace: a, value: c } = B(s[1]);
				(a && r.delete(i), r.append(i, String(c)));
			}
		else if (w(n))
			for (let [s, i] of Object.entries(n)) {
				let { isReplace: a, value: c } = B(i);
				((c === void 0 || a) && r.delete(s), c === void 0 ? o.add(s) : r.append(s, String(c)));
			}
		else {
			let s = new URLSearchParams(n);
			for (let [i, a] of s.entries()) r.append(i, a);
		}
	return (o.size > 0 && (r[O] = o), r);
};
/** @line 209 */
(e, t) => {
	let r = new URLSearchParams(),
		o = new Set();
	for (let s of [e, t])
		if (s instanceof URLSearchParams) {
			let e = s[en];
			if (e) for (let t of e) (r.delete(t), o.add(t));
			for (let [e, t] of s.entries()) r.append(e, t);
		} else if (Array.isArray(s))
			for (let e of s) {
				if (!Array.isArray(e) || 2 !== e.length)
					throw TypeError("Array search parameters must be provided in [[key, value], ...] format");
				let t = String(e[0]),
					{ isReplace: o, value: s } = _(e[1]);
				(o && r.delete(t), r.append(t, String(s)));
			}
		else if (a(s))
			for (let [e, t] of Object.entries(s)) {
				let { isReplace: s, value: i } = _(t);
				((void 0 === i || s) && r.delete(e), void 0 === i ? o.add(e) : r.append(e, String(i)));
			}
		else for (let [e, t] of new URLSearchParams(s).entries()) r.append(e, t);
	return (o.size > 0 && (r[en] = o), r);
};
/** @line 270 */
(options) => {
	const entries = Object.entries(options);
	for (const key of ["headers", "hooks"]) {
		if (!entries.some(([option]) => option === key) && Object.hasOwn(options, key)) {
			entries.push([key, options[key]]);
		}
	}
	return entries;
};
/** @line 270 */
(t) => {
	let e = Object.entries(t);
	for (let r of ["headers", "hooks"])
		!e.some(([o]) => o === r) && Object.hasOwn(t, r) && e.push([r, t[r]]);
	return e;
};
/** @line 281 */
(isRoot, ...sources) => {
	let returnValue = {};
	let searchParameters;
	const signals = [];
	for (const source of sources) {
		if (Array.isArray(source)) {
			if (!Array.isArray(returnValue)) {
				returnValue = [];
			}
			returnValue = [...returnValue, ...source];
		} else if (isObject(source)) {
			const entries = isRoot ? getRootOptionEntries(source) : Object.entries(source);
			for (let [key, value] of entries) {
				const replaceState = getReplaceState(value);
				const { isReplace } = replaceState;
				value = replaceState.value;
				const isRootSignal = isRoot && key === "signal";
				if (isRootSignal && (isReplace || value === void 0)) {
					signals.length = 0;
				}
				if (isRootSignal && value instanceof globalThis.AbortSignal) {
					signals.push(value);
					continue;
				}
				if (isRoot && key === "headers" && value === null) {
					throw new TypeError(
						"The `headers` option must not be `null`. Use `undefined` to clear it.",
					);
				}
				if (isRoot && key === "hooks" && (isReplace || value !== void 0)) {
					returnValue.hooks = mergeHooks(isReplace ? {} : returnValue.hooks, value);
					continue;
				}
				if (isRoot && key === "headers" && (isReplace || isObject(value))) {
					returnValue.headers = mergeHeaderContainers(
						isReplace ? {} : (returnValue.headers ?? {}),
						value,
					);
					continue;
				}
				if (isRoot && key === "context") {
					if (value !== void 0 && !isNonArrayObject(value)) {
						throw new TypeError("The `context` option must be an object");
					}
					const inheritedContext = value === void 0 || isReplace ? void 0 : returnValue.context;
					returnValue = {
						...returnValue,
						context: { ...inheritedContext, ...value },
					};
					continue;
				}
				if (isRoot && key === "searchParams") {
					if (value === null) {
						throw new TypeError(
							"The `searchParams` option must not be `null`. Use `undefined` to clear it.",
						);
					}
					if (value === void 0) {
						searchParameters = void 0;
					} else if (isReplace || searchParameters === void 0) {
						searchParameters = cloneSearchParameters(value);
					} else {
						searchParameters = appendSearchParameters(searchParameters, value);
					}
					continue;
				}
				if (
					isRoot &&
					key === "retry" &&
					value !== void 0 &&
					typeof value !== "number" &&
					!isNonArrayObject(value)
				) {
					throw new TypeError("`retry` must be a number or an object");
				}
				if (isRoot && key === "retry" && !isReplace) {
					if (isObject(value) && typeof returnValue[key] === "number") {
						returnValue = { ...returnValue, [key]: { limit: returnValue[key] } };
					} else if (typeof value === "number" && isObject(returnValue[key])) {
						value = { limit: value };
					}
				}
				if (
					isRoot &&
					key === "retry" &&
					isPlainObject(value) &&
					(isReplace || !isMergeable(returnValue[key]))
				) {
					value = deepMergeInternal(false, {}, value);
				} else if (
					!isReplace &&
					isMergeable(returnValue[key]) &&
					isMergeable(value) &&
					Array.isArray(returnValue[key]) === Array.isArray(value)
				) {
					value = deepMergeInternal(false, returnValue[key], value);
				}
				returnValue = { ...returnValue, [key]: value };
			}
		}
	}
	if (searchParameters !== void 0) {
		returnValue.searchParams = searchParameters;
	}
	if (signals.length > 0) {
		if (signals.length === 1) {
			returnValue.signal = signals[0];
		} else if (supportsAbortSignal) {
			returnValue.signal = AbortSignal.any(signals);
		} else {
			returnValue.signal = signals.at(-1);
		}
	}
	if (isRoot) {
		for (const [key, value] of Object.entries(returnValue)) {
			if (!userDataOptions.has(key)) {
				returnValue[key] = resolveReplaceMarkers(value, /* @__PURE__ */ new Map());
			}
		}
	}
	return returnValue;
};
/** @line 281 */
(t, ...e) => {
	let r = {},
		o,
		n = [];
	for (let s of e)
		if (Array.isArray(s)) (Array.isArray(r) || (r = []), (r = [...r, ...s]));
		else if (w(s)) {
			let i = t ? mt(s) : Object.entries(s);
			for (let [a, c] of i) {
				let f = B(c),
					{ isReplace: u } = f;
				c = f.value;
				let y = t && a === "signal";
				if (
					(y && (u || c === void 0) && (n.length = 0), y && c instanceof globalThis.AbortSignal)
				) {
					n.push(c);
					continue;
				}
				if (t && a === "headers" && c === null)
					throw new TypeError(
						"The `headers` option must not be `null`. Use `undefined` to clear it.",
					);
				if (t && a === "hooks" && (u || c !== void 0)) {
					r.hooks = ye(u ? {} : r.hooks, c);
					continue;
				}
				if (t && a === "headers" && (u || w(c))) {
					r.headers = me(u ? {} : (r.headers ?? {}), c);
					continue;
				}
				if (t && a === "context") {
					if (c !== void 0 && !g(c)) throw new TypeError("The `context` option must be an object");
					let d = c === void 0 || u ? void 0 : r.context;
					r = { ...r, context: { ...d, ...c } };
					continue;
				}
				if (t && a === "searchParams") {
					if (c === null)
						throw new TypeError(
							"The `searchParams` option must not be `null`. Use `undefined` to clear it.",
						);
					c === void 0 ? (o = void 0) : u || o === void 0 ? (o = le(c)) : (o = lt(o, c));
					continue;
				}
				if (t && a === "retry" && c !== void 0 && typeof c != "number" && !g(c))
					throw new TypeError("`retry` must be a number or an object");
				(t &&
					a === "retry" &&
					!u &&
					(w(c) && typeof r[a] == "number"
						? (r = { ...r, [a]: { limit: r[a] } })
						: typeof c == "number" && w(r[a]) && (c = { limit: c })),
					t && a === "retry" && Q(c) && (u || !$(r[a]))
						? (c = he(!1, {}, c))
						: !u &&
							$(r[a]) &&
							$(c) &&
							Array.isArray(r[a]) === Array.isArray(c) &&
							(c = he(!1, r[a], c)),
					(r = { ...r, [a]: c }));
			}
		}
	if (
		(o !== void 0 && (r.searchParams = o),
		n.length > 0 &&
			(n.length === 1
				? (r.signal = n[0])
				: V
					? (r.signal = AbortSignal.any(n))
					: (r.signal = n.at(-1))),
		t)
	)
		for (let [s, i] of Object.entries(r)) dt.has(s) || (r[s] = Be(i, new Map()));
	return r;
};
/** @line 281 */
(e, ...t) => {
	let r,
		o = {},
		s = [];
	for (let i of t)
		if (Array.isArray(i)) (Array.isArray(o) || (o = []), (o = [...o, ...i]));
		else if (a(i))
			for (let [t, n] of e ? eh(i) : Object.entries(i)) {
				let i = _(n),
					{ isReplace: u } = i;
				n = i.value;
				let h = e && "signal" === t;
				if (
					(h && (u || void 0 === n) && (s.length = 0), h && n instanceof globalThis.AbortSignal)
				) {
					s.push(n);
					continue;
				}
				if (e && "headers" === t && null === n)
					throw TypeError("The `headers` option must not be `null`. Use `undefined` to clear it.");
				if (e && "hooks" === t && (u || void 0 !== n)) {
					o.hooks = ei(u ? {} : o.hooks, n);
					continue;
				}
				if (e && "headers" === t && (u || a(n))) {
					o.headers = eo(u ? {} : (o.headers ?? {}), n);
					continue;
				}
				if (e && "context" === t) {
					if (void 0 !== n && !l(n)) throw TypeError("The `context` option must be an object");
					let e = void 0 === n || u ? void 0 : o.context;
					o = { ...o, context: { ...e, ...n } };
					continue;
				}
				if (e && "searchParams" === t) {
					if (null === n)
						throw TypeError(
							"The `searchParams` option must not be `null`. Use `undefined` to clear it.",
						);
					r = void 0 === n ? void 0 : u || void 0 === r ? ee(n) : eu(r, n);
					continue;
				}
				if (e && "retry" === t && void 0 !== n && "number" != typeof n && !l(n))
					throw TypeError("`retry` must be a number or an object");
				(e &&
					"retry" === t &&
					!u &&
					(a(n) && "number" == typeof o[t]
						? (o = { ...o, [t]: { limit: o[t] } })
						: "number" == typeof n && a(o[t]) && (n = { limit: n })),
					e && "retry" === t && X(n) && (u || !Q(o[t]))
						? (n = ef(!1, {}, n))
						: !u &&
							Q(o[t]) &&
							Q(n) &&
							Array.isArray(o[t]) === Array.isArray(n) &&
							(n = ef(!1, o[t], n)),
					(o = { ...o, [t]: n }));
			}
	if (
		(void 0 !== r && (o.searchParams = r),
		s.length > 0 &&
			(1 === s.length
				? (o.signal = s[0])
				: R
					? (o.signal = AbortSignal.any(s))
					: (o.signal = s.at(-1))),
		e)
	)
		for (let [e, t] of Object.entries(o)) ea.has(e) || (o[e] = el(t, new Map()));
	return o;
};
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/utils/normalize.js
 * @license MIT
 */
/** @line 20 */
(retry2 = {}) => {
	if (typeof retry2 === "number") {
		retry2 = { limit: retry2 };
	}
	if (!isNonArrayObject(retry2)) {
		throw new TypeError("`retry` must be a number or an object");
	}
	const normalizedRetry = {
		...defaultRetryOptions,
		...Object.fromEntries(Object.entries(retry2).filter(([, value]) => value !== void 0)),
	};
	if (!Number.isInteger(normalizedRetry.limit) || normalizedRetry.limit < 0) {
		throw new TypeError("`retry.limit` must be a finite, non-negative integer");
	}
	for (const key of ["methods", "statusCodes", "afterStatusCodes"]) {
		if (!Array.isArray(normalizedRetry[key])) {
			throw new Error(`retry.${key} must be an array`);
		}
	}
	for (const [key, isValid] of [
		["methods", (value) => typeof value === "string"],
		["statusCodes", Number.isInteger],
		["afterStatusCodes", Number.isInteger],
	]) {
		if (normalizedRetry[key].some((value) => !isValid(value))) {
			throw new TypeError(
				`\`retry.${key}\` must only contain ${key === "methods" ? "strings" : "numbers"}`,
			);
		}
	}
	for (const key of ["maxRetryAfter", "backoffLimit"]) {
		if (!isNonNegativeNumber(normalizedRetry[key])) {
			throw new TypeError(`\`retry.${key}\` must be a non-negative number or \`Infinity\``);
		}
	}
	for (const key of ["delay", "shouldRetry"]) {
		if (normalizedRetry[key] !== void 0 && typeof normalizedRetry[key] !== "function") {
			throw new TypeError(`\`retry.${key}\` must be a function`);
		}
	}
	if (
		normalizedRetry.jitter !== void 0 &&
		typeof normalizedRetry.jitter !== "boolean" &&
		typeof normalizedRetry.jitter !== "function"
	) {
		throw new TypeError("`retry.jitter` must be a boolean or a function");
	}
	if (typeof normalizedRetry.retryOnTimeout !== "boolean") {
		throw new TypeError("`retry.retryOnTimeout` must be a boolean");
	}
	normalizedRetry.methods = normalizedRetry.methods.map((method) => normalizeRetryMethod(method));
	normalizedRetry.statusCodes = [...normalizedRetry.statusCodes];
	normalizedRetry.afterStatusCodes = [...normalizedRetry.afterStatusCodes];
	return normalizedRetry;
};
/** @line 20 */
(t = {}) => {
	if ((typeof t == "number" && (t = { limit: t }), !g(t)))
		throw new TypeError("`retry` must be a number or an object");
	let e = { ...bt, ...Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0)) };
	if (!Number.isInteger(e.limit) || e.limit < 0)
		throw new TypeError("`retry.limit` must be a finite, non-negative integer");
	for (let r of ["methods", "statusCodes", "afterStatusCodes"])
		if (!Array.isArray(e[r])) throw new Error(`retry.${r} must be an array`);
	for (let [r, o] of [
		["methods", (n) => typeof n == "string"],
		["statusCodes", Number.isInteger],
		["afterStatusCodes", Number.isInteger],
	])
		if (e[r].some((n) => !o(n)))
			throw new TypeError(
				`\`retry.${r}\` must only contain ${r === "methods" ? "strings" : "numbers"}`,
			);
	for (let r of ["maxRetryAfter", "backoffLimit"])
		if (!P(e[r]))
			throw new TypeError(`\`retry.${r}\` must be a non-negative number or \`Infinity\``);
	for (let r of ["delay", "shouldRetry"])
		if (e[r] !== void 0 && typeof e[r] != "function")
			throw new TypeError(`\`retry.${r}\` must be a function`);
	if (e.jitter !== void 0 && typeof e.jitter != "boolean" && typeof e.jitter != "function")
		throw new TypeError("`retry.jitter` must be a boolean or a function");
	if (typeof e.retryOnTimeout != "boolean")
		throw new TypeError("`retry.retryOnTimeout` must be a boolean");
	return (
		(e.methods = e.methods.map((r) => pe(r))),
		(e.statusCodes = [...e.statusCodes]),
		(e.afterStatusCodes = [...e.afterStatusCodes]),
		e
	);
};
/** @line 20 */
(e = {}) => {
	if (("number" == typeof e && (e = { limit: e }), !l(e)))
		throw TypeError("`retry` must be a number or an object");
	let t = { ...ep, ...Object.fromEntries(Object.entries(e).filter(([, e]) => void 0 !== e)) };
	if (!Number.isInteger(t.limit) || t.limit < 0)
		throw TypeError("`retry.limit` must be a finite, non-negative integer");
	for (let e of ["methods", "statusCodes", "afterStatusCodes"])
		if (!Array.isArray(t[e])) throw Error(`retry.${e} must be an array`);
	for (let [e, r] of [
		["methods", (e) => "string" == typeof e],
		["statusCodes", Number.isInteger],
		["afterStatusCodes", Number.isInteger],
	])
		if (t[e].some((e) => !r(e)))
			throw TypeError(
				`\`retry.${e}\` must only contain ${"methods" === e ? "strings" : "numbers"}`,
			);
	for (let e of ["maxRetryAfter", "backoffLimit"])
		if (!u(t[e])) throw TypeError(`\`retry.${e}\` must be a non-negative number or \`Infinity\``);
	for (let e of ["delay", "shouldRetry"])
		if (void 0 !== t[e] && "function" != typeof t[e])
			throw TypeError(`\`retry.${e}\` must be a function`);
	if (void 0 !== t.jitter && "boolean" != typeof t.jitter && "function" != typeof t.jitter)
		throw TypeError("`retry.jitter` must be a boolean or a function");
	if ("boolean" != typeof t.retryOnTimeout)
		throw TypeError("`retry.retryOnTimeout` must be a boolean");
	return (
		(t.methods = t.methods.map((e) => ey(e))),
		(t.statusCodes = [...t.statusCodes]),
		(t.afterStatusCodes = [...t.afterStatusCodes]),
		t
	);
};
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/utils/options.js
 * @license MIT
 */
/** @line 3 */
(options) => {
	const unknownOptions = {};
	for (const key of Object.keys(options)) {
		if (!Object.hasOwn(requestOptionsRegistry, key) && !Object.hasOwn(kyOptionKeys, key)) {
			Object.defineProperty(unknownOptions, key, {
				value: options[key],
				writable: true,
				enumerable: true,
				configurable: true,
			});
		}
	}
	return unknownOptions;
};
/** @line 3 */
(t) => {
	let e = {};
	for (let r of Object.keys(t))
		!Object.hasOwn(Ie, r) &&
			!Object.hasOwn(Ne, r) &&
			Object.defineProperty(e, r, { value: t[r], writable: !0, enumerable: !0, configurable: !0 });
	return e;
};
/** @line 3 */
(e) => {
	let t = {};
	for (let r of Object.keys(e))
		Object.hasOwn(U, r) ||
			Object.hasOwn(O, r) ||
			Object.defineProperty(t, r, { value: e[r], writable: !0, enumerable: !0, configurable: !0 });
	return t;
};
/** @line 25 */
(search) => {
	if (search === void 0) {
		return false;
	}
	if (search === null) {
		throw new TypeError(
			"The `searchParams` option must not be `null`. Use `undefined` to clear it.",
		);
	}
	if (Array.isArray(search)) {
		return search.length > 0;
	}
	if (search instanceof URLSearchParams) {
		return search.size > 0 || Boolean(search[deletedParametersSymbol]?.size);
	}
	if (typeof search === "object") {
		return Object.keys(search).length > 0;
	}
	if (typeof search === "string") {
		return search.trim().length > 0;
	}
	return Boolean(search);
};
/** @line 25 */
(t) => {
	if (t === void 0) return !1;
	if (t === null)
		throw new TypeError(
			"The `searchParams` option must not be `null`. Use `undefined` to clear it.",
		);
	return Array.isArray(t)
		? t.length > 0
		: t instanceof URLSearchParams
			? t.size > 0 || !!t[O]?.size
			: typeof t == "object"
				? Object.keys(t).length > 0
				: typeof t == "string"
					? t.trim().length > 0
					: !!t;
};
/** @line 25 */
(e) => {
	if (void 0 === e) return !1;
	if (null === e)
		throw TypeError("The `searchParams` option must not be `null`. Use `undefined` to clear it.");
	return Array.isArray(e)
		? e.length > 0
		: e instanceof URLSearchParams
			? e.size > 0 || !!e[en]?.size
			: "object" == typeof e
				? Object.keys(e).length > 0
				: "string" == typeof e
					? e.trim().length > 0
					: !!e;
};
/**
 * @package ky
 * @version 2.3.0
 * @source https://unpkg.com/ky@2.3.0/distribution/utils/timeout.js
 * @license MIT
 */
/** @line 8 */
(resolve, reject) => {
	timeoutId = setTimeout(() => {
		timedOut2 = true;
		abortController?.abort();
		reject(new TimeoutError(request));
	}, options.timeout);
	const { fetch } = options;
	fetch(request, init)
		.then((response) => {
			if (timedOut2) {
				cancelBody(response);
				return;
			}
			resolve(response);
		})
		.catch(reject);
};
/** @line 8 */
(i, a) => {
	n = setTimeout(() => {
		((s = !0), r?.abort(), a(new h(t)));
	}, o.timeout);
	let { fetch: c } = o;
	c(t, e)
		.then((f) => {
			if (s) {
				l(f);
				return;
			}
			i(f);
		})
		.catch(a);
};
/** @line 8 */
(n, a) => {
	s = setTimeout(() => {
		((i = !0), r?.abort(), a(new w(e)));
	}, o.timeout);
	let { fetch: l } = o;
	l(e, t)
		.then((e) => {
			i ? $(e) : n(e);
		})
		.catch(a);
};
