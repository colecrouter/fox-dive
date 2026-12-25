// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/adapters/adapters.js
 * @license MIT
 */
/** @line 25 */
(fn, value) => {
	if (fn) {
		try {
			Object.defineProperty(fn, "name", { __proto__: null, value });
		} catch (e) {}
		Object.defineProperty(fn, "adapterName", { __proto__: null, value });
	}
};
/** @line 25 */
(e, t) => {
	if (e) {
		try {
			Object.defineProperty(e, "name", { __proto__: null, value: t });
		} catch {}
		Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
	}
};
/** @line 65 */
(function getAdapter(adapters, config) {
	adapters = utils_default.isArray(adapters) ? adapters : [adapters];
	const { length } = adapters;
	let nameOrAdapter;
	let adapter2;
	const rejectedReasons = {};
	for (let i = 0; i < length; i++) {
		nameOrAdapter = adapters[i];
		let id;
		adapter2 = nameOrAdapter;
		if (!isResolvedHandle(nameOrAdapter)) {
			adapter2 = knownAdapters[(id = String(nameOrAdapter)).toLowerCase()];
			if (adapter2 === void 0) {
				throw new AxiosError_default(`Unknown adapter '${id}'`);
			}
		}
		if (adapter2 && (utils_default.isFunction(adapter2) || (adapter2 = adapter2.get(config)))) {
			break;
		}
		rejectedReasons[id || "#" + i] = adapter2;
	}
	if (!adapter2) {
		const reasons = Object.entries(rejectedReasons).map(
			([id, state]) =>
				`adapter ${id} ` +
				(state === false ? "is not supported by the environment" : "is not available in the build"),
		);
		let s = length
			? reasons.length > 1
				? "since :\n" + reasons.map(renderReason).join("\n")
				: " " + renderReason(reasons[0])
			: "as no adapter specified";
		throw new AxiosError_default(
			`There is no suitable adapter to dispatch the request ` + s,
			AxiosError_default.ERR_NOT_SUPPORT,
		);
	}
	return adapter2;
});
/** @line 65 */
(function Os(e, t) {
	e = s.isArray(e) ? e : [e];
	let { length: r } = e,
		n,
		o,
		i = {};
	for (let a = 0; a < r; a++) {
		n = e[a];
		let c;
		if (((o = n), !Es(n) && ((o = We[(c = String(n)).toLowerCase()]), o === void 0)))
			throw new p(`Unknown adapter '${c}'`);
		if (o && (s.isFunction(o) || (o = o.get(t)))) break;
		i[c || "#" + a] = o;
	}
	if (!o) {
		let a = Object.entries(i).map(
				([l, u]) =>
					`adapter ${l} ` +
					(u === !1 ? "is not supported by the environment" : "is not available in the build"),
			),
			c = r
				? a.length > 1
					? `since :
` +
						a.map(sn).join(`
`)
					: " " + sn(a[0])
				: "as no adapter specified";
		throw new p("There is no suitable adapter to dispatch the request " + c, p.ERR_NOT_SUPPORT);
	}
	return o;
});
/** @line 65 */
(function (e, t) {
	let r,
		n,
		{ length: o } = (e = et.isArray(e) ? e : [e]),
		i = {};
	for (let a = 0; a < o; a++) {
		let o;
		if (((n = r = e[a]), !tK(r) && void 0 === (n = tJ[(o = String(r)).toLowerCase()])))
			throw new ew(`Unknown adapter '${o}'`);
		if (n && (et.isFunction(n) || (n = n.get(t)))) break;
		i[o || "#" + a] = n;
	}
	if (!n) {
		let e = Object.entries(i).map(
			([e, t]) =>
				`adapter ${e} ` +
				(!1 === t ? "is not supported by the environment" : "is not available in the build"),
		);
		throw new ew(
			"There is no suitable adapter to dispatch the request " +
				(o
					? e.length > 1
						? "since :\n" + e.map(tV).join("\n")
						: " " + tV(e[0])
					: "as no adapter specified"),
			ew.ERR_NOT_SUPPORT,
		);
	}
	return n;
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/adapters/fetch.js
 * @license MIT
 */
/** @line 76 */
(result) => {
	try {
		if (result !== null && (typeof result === "object" || typeof result === "function")) {
			const then = result.then;
			if (isFunction2(then)) {
				then.call(result, void 0, utils_default.noop);
			}
		}
	} catch (e) {}
};
/** @line 76 */
(e) => {
	try {
		if (e !== null && (typeof e == "object" || typeof e == "function")) {
			let t = e.then;
			Se(t) && t.call(e, void 0, s.noop);
		}
	} catch {}
};
/** @line 76 */
(e) => {
	try {
		if (null !== e && ("object" == typeof e || "function" == typeof e)) {
			let t = e.then;
			tk(t) && t.call(e, void 0, et.noop);
		}
	} catch (e) {}
};
/** @line 95 */
(body) => {
	if (body == null) {
		return;
	}
	try {
		const cancel = body.cancel;
		if (isFunction2(cancel)) {
			ignoreRejection(cancel.call(body));
		}
	} catch (e) {}
};
/** @line 95 */
(e) => {
	if (e != null)
		try {
			let t = e.cancel;
			Se(t) && rn(t.call(e));
		} catch {}
};
/** @line 111 */
(url) => {
	const protocolIndex = url.indexOf("://");
	let urlToCheck = url;
	if (protocolIndex !== -1) {
		urlToCheck = urlToCheck.slice(protocolIndex + 3);
	}
	return urlToCheck.includes("@") || urlToCheck.includes(":");
};
/** @line 111 */
(e) => {
	let t = e.indexOf("://"),
		r = e;
	return (t !== -1 && (r = r.slice(t + 3)), r.includes("@") || r.includes(":"));
};
/** @line 120 */
(env) => {
	const globalObject =
		utils_default.global !== void 0 && utils_default.global !== null
			? utils_default.global
			: globalThis;
	const { ReadableStream: ReadableStream2, TextEncoder } = globalObject;
	env = utils_default.merge.call(
		{
			skipUndefined: true,
		},
		{
			Request: globalObject.Request,
			Response: globalObject.Response,
			Blob: globalObject.Blob,
		},
		env,
	);
	const envFetch = utils_default.hasOwnProp(env, "fetch") ? env.fetch : void 0;
	const { Request, Response, Blob: Blob2 } = env;
	const isFetchSupported = envFetch ? isFunction2(envFetch) : typeof fetch === "function";
	const isRequestSupported = isFunction2(Request);
	const isResponseSupported = isFunction2(Response);
	if (!isFetchSupported) {
		return false;
	}
	const isReadableStreamSupported = isFetchSupported && isFunction2(ReadableStream2);
	const encodeText =
		isFetchSupported &&
		(typeof TextEncoder === "function"
			? /* @__PURE__ */ (
					(encoder) => (str) =>
						encoder.encode(str)
				)(new TextEncoder())
			: async (str) => new Uint8Array(await new Request(str).arrayBuffer()));
	const supportsRequestStream =
		isRequestSupported &&
		isReadableStreamSupported &&
		test(() => {
			let duplexAccessed = false;
			const request = new Request(platform_default.origin, {
				body: new ReadableStream2(),
				method: "POST",
				get duplex() {
					duplexAccessed = true;
					return "half";
				},
			});
			const hasContentType = request.headers.has("Content-Type");
			if (request.body != null) {
				ignoreRejection(request.body.cancel());
			}
			return duplexAccessed && !hasContentType;
		});
	const supportsResponseStream =
		isResponseSupported &&
		isReadableStreamSupported &&
		test(() => {
			const probeBody = new Response("").body;
			try {
				return utils_default.isReadableStream(probeBody);
			} finally {
				cancelProbeBody(probeBody);
			}
		});
	const requestDefaults = Object.assign(
		/* @__PURE__ */ Object.create(null),
		DEFAULT_REQUEST_OPTIONS,
	);
	if (isRequestSupported && !test(() => new Request(platform_default.origin, requestDefaults))) {
		delete requestDefaults.cache;
		if (!test(() => new Request(platform_default.origin, requestDefaults))) {
			requestDefaults.cache = DEFAULT_REQUEST_OPTIONS.cache;
		}
	}
	const resolvers = {
		stream: supportsResponseStream && ((res) => res.body),
	};
	isFetchSupported &&
		(() => {
			["text", "arrayBuffer", "blob", "formData", "stream"].forEach((type) => {
				!resolvers[type] &&
					(resolvers[type] = (res, config) => {
						let method = res && res[type];
						if (method) {
							return method.call(res);
						}
						throw new AxiosError_default(
							`Response type '${type}' is not supported`,
							AxiosError_default.ERR_NOT_SUPPORT,
							config,
						);
					});
			});
		})();
	const getBodyLength = async (body) => {
		if (body == null) {
			return 0;
		}
		if (utils_default.isBlob(body)) {
			return body.size;
		}
		if (utils_default.isArrayBufferView(body) || utils_default.isArrayBuffer(body)) {
			return body.byteLength;
		}
		if (utils_default.isURLSearchParams(body)) {
			body = body + "";
		}
		if (utils_default.isString(body)) {
			return (await encodeText(body)).byteLength;
		}
	};
	const resolveBodyLength = async (headers, body) => {
		const length = utils_default.toFiniteNumber(headers.getContentLength());
		return length == null ? getBodyLength(body) : length;
	};
	return async (config) => {
		let {
			url,
			method,
			data,
			signal,
			cancelToken,
			timeout,
			onDownloadProgress,
			onUploadProgress,
			responseType,
			headers,
			withCredentials = "same-origin",
			fetchOptions,
			maxContentLength,
			maxBodyLength,
			maxRedirects,
		} = resolveConfig_default(config);
		const hasMaxContentLength = utils_default.isNumber(maxContentLength) && maxContentLength > -1;
		const hasMaxBodyLength = utils_default.isNumber(maxBodyLength) && maxBodyLength > -1;
		const own2 = (key) => (utils_default.hasOwnProp(config, key) ? config[key] : void 0);
		let _fetch = envFetch || fetch;
		responseType = responseType ? (responseType + "").toLowerCase() : "text";
		let composedSignal = composeSignals_default(
			[signal, cancelToken && cancelToken.toAbortSignal()],
			timeout,
		);
		let request = null;
		const unsubscribe =
			composedSignal &&
			composedSignal.unsubscribe &&
			(() => {
				composedSignal.unsubscribe();
			});
		let requestContentLength;
		let pendingBodyError = null;
		let pendingResponseError = null;
		const maxBodyLengthError = () =>
			new AxiosError_default(
				"Request body larger than maxBodyLength limit",
				AxiosError_default.ERR_BAD_REQUEST,
				config,
				request,
			);
		try {
			let auth = void 0;
			const configAuth = own2("auth");
			if (configAuth) {
				const username = utils_default.getSafeProp(configAuth, "username") || "";
				const password = utils_default.getSafeProp(configAuth, "password") || "";
				auth = {
					username,
					password,
				};
			}
			let parsedURL;
			if (maybeWithAuthCredentials(url)) {
				parsedURL = new URL(url, platform_default.origin);
				if (!auth && (parsedURL.username || parsedURL.password)) {
					const urlUsername = decodeURIComponentSafe(parsedURL.username);
					const urlPassword = decodeURIComponentSafe(parsedURL.password);
					auth = {
						username: urlUsername,
						password: urlPassword,
					};
				}
				if (parsedURL.username || parsedURL.password) {
					parsedURL.username = "";
					parsedURL.password = "";
					url = parsedURL.href;
				}
			}
			if (auth) {
				headers.delete("authorization");
				headers.set(
					"Authorization",
					"Basic " + btoa(encodeUTF82((auth.username || "") + ":" + (auth.password || ""))),
				);
			}
			if (hasMaxContentLength && parsedURL && parsedURL.protocol === "data:") {
				const estimated = estimateDataURLDecodedBytes(parsedURL.href);
				if (estimated > maxContentLength) {
					throw new AxiosError_default(
						"maxContentLength size of " + maxContentLength + " exceeded",
						AxiosError_default.ERR_BAD_RESPONSE,
						config,
						request,
					);
				}
			}
			const formContentType =
				utils_default.isSpecCompliantForm(data) &&
				AxiosHeaders_default.from(own2("headers")).getContentType();
			let formBoundary;
			if (
				utils_default.isString(formContentType) &&
				/^multipart\/form-data(?:\s*;|$)/i.test(formContentType.trim())
			) {
				const parameters = AxiosHeaders_default.parseParameters(formContentType);
				if (utils_default.hasOwnProp(parameters, "boundary")) formBoundary = parameters.boundary;
			}
			if (
				utils_default.isSpecCompliantForm(data) &&
				method !== "get" &&
				method !== "head" &&
				(hasMaxBodyLength || (onUploadProgress && supportsRequestStream) || formBoundary !== void 0)
			) {
				data = createMultipartBody(
					data,
					Blob2,
					hasMaxBodyLength ? maxBodyLength : Infinity,
					maxBodyLengthError,
					formBoundary,
				);
				headers.setContentType(formBoundary === void 0 ? data.type : formContentType);
				requestContentLength = data.size;
			}
			if (hasMaxBodyLength && method !== "get" && method !== "head") {
				const outboundLength = await getBodyLength(data);
				if (typeof outboundLength === "number" && isFinite(outboundLength)) {
					requestContentLength = outboundLength;
					if (outboundLength > maxBodyLength) {
						throw maxBodyLengthError();
					}
				}
			}
			const mustEnforceStreamBody =
				hasMaxBodyLength && (utils_default.isReadableStream(data) || utils_default.isStream(data));
			const trackRequestStream = (stream, onProgress, flush) =>
				trackStream(
					stream,
					DEFAULT_CHUNK_SIZE,
					(loadedBytes) => {
						if (hasMaxBodyLength && loadedBytes > maxBodyLength) {
							throw (pendingBodyError = maxBodyLengthError());
						}
						onProgress && onProgress(loadedBytes);
					},
					flush,
				);
			if (
				supportsRequestStream &&
				method !== "get" &&
				method !== "head" &&
				(onUploadProgress || mustEnforceStreamBody)
			) {
				requestContentLength =
					requestContentLength == null
						? await resolveBodyLength(headers, data)
						: requestContentLength;
				if (requestContentLength !== 0 || mustEnforceStreamBody) {
					let _request = new Request(url, {
						method: "POST",
						body: data,
						duplex: "half",
					});
					let contentTypeHeader;
					if (
						utils_default.isFormData(data) &&
						(contentTypeHeader = _request.headers.get("content-type"))
					) {
						headers.setContentType(contentTypeHeader);
					}
					if (_request.body) {
						const [onProgress, flush] =
							(onUploadProgress &&
								progressEventDecorator(
									requestContentLength,
									progressEventReducer(asyncDecorator(onUploadProgress)),
								)) ||
							[];
						data = trackRequestStream(_request.body, onProgress, flush);
					}
				}
			} else if (
				mustEnforceStreamBody &&
				!isRequestSupported &&
				isReadableStreamSupported &&
				method !== "get" &&
				method !== "head"
			) {
				data = trackRequestStream(data);
			} else if (
				mustEnforceStreamBody &&
				isRequestSupported &&
				!supportsRequestStream &&
				method !== "get" &&
				method !== "head"
			) {
				throw new AxiosError_default(
					"Stream request bodies are not supported by the current fetch implementation",
					AxiosError_default.ERR_NOT_SUPPORT,
					config,
					request,
				);
			}
			if (!utils_default.isString(withCredentials)) {
				withCredentials = withCredentials ? "include" : "omit";
			}
			const isCredentialsSupported = isRequestSupported && "credentials" in Request.prototype;
			if (utils_default.isFormData(data)) {
				const contentType = headers.getContentType();
				if (
					contentType &&
					/^multipart\/form-data/i.test(contentType) &&
					!/boundary=/i.test(contentType)
				) {
					headers.delete("content-type");
				}
			}
			headers.set("User-Agent", "axios/" + VERSION, false);
			const safeFetchOptions =
				fetchOptions == null
					? fetchOptions
					: Object.assign(/* @__PURE__ */ Object.create(null), fetchOptions);
			if (safeFetchOptions) {
				delete safeFetchOptions.body;
				delete safeFetchOptions.headers;
				delete safeFetchOptions.method;
				delete safeFetchOptions.signal;
				delete safeFetchOptions.duplex;
				delete safeFetchOptions.credentials;
			}
			const resolvedOptions = Object.assign(/* @__PURE__ */ Object.create(null), safeFetchOptions, {
				signal: composedSignal,
				method: method.toUpperCase(),
				headers: toByteStringHeaderObject(headers.normalize()),
				body: data,
				duplex: "half",
				credentials: isCredentialsSupported ? withCredentials : void 0,
			});
			if (isRequestSupported) {
				utils_default.forEach(requestDefaults, (value, key) => {
					if (resolvedOptions[key] === void 0) {
						resolvedOptions[key] = value;
					}
				});
				if (resolvedOptions.signal === void 0) {
					resolvedOptions.signal = null;
				}
				if (resolvedOptions.body === void 0) {
					resolvedOptions.body = null;
				}
			}
			if (maxRedirects === 0) {
				resolvedOptions.redirect = "manual";
				if (safeFetchOptions) {
					safeFetchOptions.redirect = "manual";
				}
			}
			request = isRequestSupported && new Request(url, resolvedOptions);
			let response = await (isRequestSupported
				? _fetch(request, safeFetchOptions)
				: _fetch(url, resolvedOptions));
			const responseHeaders = AxiosHeaders_default.from(response.headers);
			if (hasMaxContentLength) {
				const declaredLength = utils_default.toFiniteNumber(responseHeaders.getContentLength());
				if (declaredLength != null && declaredLength > maxContentLength) {
					throw new AxiosError_default(
						"maxContentLength size of " + maxContentLength + " exceeded",
						AxiosError_default.ERR_BAD_RESPONSE,
						config,
						request,
					);
				}
			}
			const isStreamResponse =
				supportsResponseStream && (responseType === "stream" || responseType === "response");
			if (
				supportsResponseStream &&
				response.body &&
				(onDownloadProgress || hasMaxContentLength || (isStreamResponse && unsubscribe))
			) {
				const options = {};
				["status", "statusText", "headers"].forEach((prop) => {
					options[prop] = response[prop];
				});
				const responseContentLength = utils_default.toFiniteNumber(
					responseHeaders.getContentLength(),
				);
				const [onProgress, flush] =
					(onDownloadProgress &&
						progressEventDecorator(
							responseContentLength,
							progressEventReducer(asyncDecorator(onDownloadProgress), true),
						)) ||
					[];
				let bytesRead = 0;
				const onChunkProgress = (loadedBytes) => {
					if (hasMaxContentLength) {
						bytesRead = loadedBytes;
						if (bytesRead > maxContentLength) {
							throw (pendingResponseError = new AxiosError_default(
								"maxContentLength size of " + maxContentLength + " exceeded",
								AxiosError_default.ERR_BAD_RESPONSE,
								config,
								request,
							));
						}
					}
					onProgress && onProgress(loadedBytes);
				};
				response = new Response(
					trackStream(response.body, DEFAULT_CHUNK_SIZE, onChunkProgress, () => {
						flush && flush();
						unsubscribe && unsubscribe();
					}),
					options,
				);
			}
			responseType = responseType || "text";
			let responseData = await resolvers[utils_default.findKey(resolvers, responseType) || "text"](
				response,
				config,
			);
			if (hasMaxContentLength && !supportsResponseStream && !isStreamResponse) {
				let materializedSize;
				if (responseData != null) {
					if (typeof responseData.byteLength === "number") {
						materializedSize = responseData.byteLength;
					} else if (typeof responseData.size === "number") {
						materializedSize = responseData.size;
					} else if (typeof responseData === "string") {
						materializedSize =
							typeof TextEncoder === "function"
								? new TextEncoder().encode(responseData).byteLength
								: responseData.length;
					}
				}
				if (typeof materializedSize === "number" && materializedSize > maxContentLength) {
					throw new AxiosError_default(
						"maxContentLength size of " + maxContentLength + " exceeded",
						AxiosError_default.ERR_BAD_RESPONSE,
						config,
						request,
					);
				}
			}
			!isStreamResponse && unsubscribe && unsubscribe();
			return await new Promise((resolve, reject) => {
				settle(resolve, reject, {
					data: responseData,
					headers: AxiosHeaders_default.from(response.headers),
					status: response.status,
					statusText: response.statusText,
					config,
					request,
				});
			});
		} catch (err) {
			unsubscribe && unsubscribe();
			if (
				composedSignal &&
				composedSignal.aborted &&
				composedSignal.reason instanceof AxiosError_default
			) {
				const canceledError = composedSignal.reason;
				canceledError.config = config;
				request && (canceledError.request = request);
				if (err !== canceledError) {
					Object.defineProperty(canceledError, "cause", {
						__proto__: null,
						value: err,
						writable: true,
						enumerable: false,
						configurable: true,
					});
				}
				throw canceledError;
			}
			if (pendingBodyError) {
				request && !pendingBodyError.request && (pendingBodyError.request = request);
				throw pendingBodyError;
			}
			if (pendingResponseError) {
				throw pendingResponseError;
			}
			if (err instanceof AxiosError_default) {
				request && !err.request && (err.request = request);
				throw err;
			}
			if (err && err.name === "TypeError" && /Load failed|fetch/i.test(err.message)) {
				const networkError = new AxiosError_default(
					"Network Error",
					AxiosError_default.ERR_NETWORK,
					config,
					request,
					err && err.response,
				);
				Object.defineProperty(networkError, "cause", {
					__proto__: null,
					value: err.cause || err,
					writable: true,
					enumerable: false,
					configurable: true,
				});
				throw networkError;
			}
			throw AxiosError_default.from(err, err && err.code, config, request, err && err.response);
		}
	};
};
/** @line 120 */
(e) => {
	let t = s.global !== void 0 && s.global !== null ? s.global : globalThis,
		{ ReadableStream: r, TextEncoder: n } = t;
	e = s.merge.call(
		{ skipUndefined: !0 },
		{ Request: t.Request, Response: t.Response, Blob: t.Blob },
		e,
	);
	let o = s.hasOwnProp(e, "fetch") ? e.fetch : void 0,
		{ Request: i, Response: a, Blob: c } = e,
		l = o ? Se(o) : typeof fetch == "function",
		u = Se(i),
		d = Se(a);
	if (!l) return !1;
	let m = l && Se(r),
		y =
			l &&
			(typeof n == "function"
				? (
						(h) => (f) =>
							h.encode(f)
					)(new n())
				: async (h) => new Uint8Array(await new i(h).arrayBuffer())),
		w =
			u &&
			m &&
			ut(() => {
				let h = !1,
					f = new i(_.origin, {
						body: new r(),
						method: "POST",
						get duplex() {
							return ((h = !0), "half");
						},
					}),
					T = f.headers.has("Content-Type");
				return (f.body != null && rn(f.body.cancel()), h && !T);
			}),
		O =
			d &&
			m &&
			ut(() => {
				let h = new a("").body;
				try {
					return s.isReadableStream(h);
				} finally {
					ms(h);
				}
			}),
		x = Object.assign(Object.create(null), en);
	u &&
		!ut(() => new i(_.origin, x)) &&
		(delete x.cache, ut(() => new i(_.origin, x)) || (x.cache = en.cache));
	let E = { stream: O && ((h) => h.body) };
	l &&
		["text", "arrayBuffer", "blob", "formData", "stream"].forEach((h) => {
			!E[h] &&
				(E[h] = (f, T) => {
					let R = f && f[h];
					if (R) return R.call(f);
					throw new p(`Response type '${h}' is not supported`, p.ERR_NOT_SUPPORT, T);
				});
		});
	let P = async (h) => {
			if (h == null) return 0;
			if (s.isBlob(h)) return h.size;
			if (s.isArrayBufferView(h) || s.isArrayBuffer(h)) return h.byteLength;
			if ((s.isURLSearchParams(h) && (h = h + ""), s.isString(h))) return (await y(h)).byteLength;
		},
		b = async (h, f) => {
			let T = s.toFiniteNumber(h.getContentLength());
			return T ?? P(f);
		};
	return async (h) => {
		let {
				url: f,
				method: T,
				data: R,
				signal: F,
				cancelToken: S,
				timeout: N,
				onDownloadProgress: M,
				onUploadProgress: U,
				responseType: j,
				headers: z,
				withCredentials: Ge = "same-origin",
				fetchOptions: pt,
				maxContentLength: K,
				maxBodyLength: Ae,
				maxRedirects: dn,
			} = lt(h),
			_e = s.isNumber(K) && K > -1,
			Pe = s.isNumber(Ae) && Ae > -1,
			rr = (A) => (s.hasOwnProp(h, A) ? h[A] : void 0),
			nr = o || fetch;
		j = j ? (j + "").toLowerCase() : "text";
		let re = Jr([F, S && S.toAbortSignal()], N),
			k = null,
			ce =
				re &&
				re.unsubscribe &&
				(() => {
					re.unsubscribe();
				}),
			le,
			Te = null,
			mt = null,
			ht = () => new p("Request body larger than maxBodyLength limit", p.ERR_BAD_REQUEST, h, k);
		try {
			let A,
				v = rr("auth");
			if (v) {
				let g = s.getSafeProp(v, "username") || "",
					H = s.getSafeProp(v, "password") || "";
				A = { username: g, password: H };
			}
			let V;
			if (hs(f)) {
				if (((V = new URL(f, _.origin)), !A && (V.username || V.password))) {
					let g = tn(V.username),
						H = tn(V.password);
					A = { username: g, password: H };
				}
				(V.username || V.password) && ((V.username = ""), (V.password = ""), (f = V.href));
			}
			if (
				(A &&
					(z.delete("authorization"),
					z.set(
						"Authorization",
						"Basic " + btoa(ps((A.username || "") + ":" + (A.password || ""))),
					)),
				_e && V && V.protocol === "data:" && Jt(V.href) > K)
			)
				throw new p("maxContentLength size of " + K + " exceeded", p.ERR_BAD_RESPONSE, h, k);
			let Qe = s.isSpecCompliantForm(R) && C.from(rr("headers")).getContentType(),
				Ze;
			if (s.isString(Qe) && /^multipart\/form-data(?:\s*;|$)/i.test(Qe.trim())) {
				let g = C.parseParameters(Qe);
				s.hasOwnProp(g, "boundary") && (Ze = g.boundary);
			}
			if (
				(s.isSpecCompliantForm(R) &&
					T !== "get" &&
					T !== "head" &&
					(Pe || (U && w) || Ze !== void 0) &&
					((R = $t(R, c, Pe ? Ae : 1 / 0, ht, Ze)),
					z.setContentType(Ze === void 0 ? R.type : Qe),
					(le = R.size)),
				Pe && T !== "get" && T !== "head")
			) {
				let g = await P(R);
				if (typeof g == "number" && isFinite(g) && ((le = g), g > Ae)) throw ht();
			}
			let Ye = Pe && (s.isReadableStream(R) || s.isStream(R)),
				or = (g, H, he) =>
					vt(
						g,
						Yr,
						(ue) => {
							if (Pe && ue > Ae) throw (Te = ht());
							H && H(ue);
						},
						he,
					);
			if (w && T !== "get" && T !== "head" && (U || Ye)) {
				if (((le = le ?? (await b(z, R))), le !== 0 || Ye)) {
					let g = new i(f, { method: "POST", body: R, duplex: "half" }),
						H;
					if (
						(s.isFormData(R) && (H = g.headers.get("content-type")) && z.setContentType(H), g.body)
					) {
						let [he, ue] = (U && Bt(le, Oe(jt(U)))) || [];
						R = or(g.body, he, ue);
					}
				}
			} else if (Ye && !u && m && T !== "get" && T !== "head") R = or(R);
			else if (Ye && u && !w && T !== "get" && T !== "head")
				throw new p(
					"Stream request bodies are not supported by the current fetch implementation",
					p.ERR_NOT_SUPPORT,
					h,
					k,
				);
			s.isString(Ge) || (Ge = Ge ? "include" : "omit");
			let pn = u && "credentials" in i.prototype;
			if (s.isFormData(R)) {
				let g = z.getContentType();
				g && /^multipart\/form-data/i.test(g) && !/boundary=/i.test(g) && z.delete("content-type");
			}
			z.set("User-Agent", "axios/" + Re, !1);
			let $ = pt == null ? pt : Object.assign(Object.create(null), pt);
			$ &&
				(delete $.body,
				delete $.headers,
				delete $.method,
				delete $.signal,
				delete $.duplex,
				delete $.credentials);
			let G = Object.assign(Object.create(null), $, {
				signal: re,
				method: T.toUpperCase(),
				headers: nt(z.normalize()),
				body: R,
				duplex: "half",
				credentials: pn ? Ge : void 0,
			});
			(u &&
				(s.forEach(x, (g, H) => {
					G[H] === void 0 && (G[H] = g);
				}),
				G.signal === void 0 && (G.signal = null),
				G.body === void 0 && (G.body = null)),
				dn === 0 && ((G.redirect = "manual"), $ && ($.redirect = "manual")),
				(k = u && new i(f, G)));
			let Q = await (u ? nr(k, $) : nr(f, G)),
				sr = C.from(Q.headers);
			if (_e) {
				let g = s.toFiniteNumber(sr.getContentLength());
				if (g != null && g > K)
					throw new p("maxContentLength size of " + K + " exceeded", p.ERR_BAD_RESPONSE, h, k);
			}
			let yt = O && (j === "stream" || j === "response");
			if (O && Q.body && (M || _e || (yt && ce))) {
				let g = {};
				["status", "statusText", "headers"].forEach((Ce) => {
					g[Ce] = Q[Ce];
				});
				let H = s.toFiniteNumber(sr.getContentLength()),
					[he, ue] = (M && Bt(H, Oe(jt(M), !0))) || [],
					ir = 0,
					mn = (Ce) => {
						if (_e && ((ir = Ce), ir > K))
							throw (mt = new p(
								"maxContentLength size of " + K + " exceeded",
								p.ERR_BAD_RESPONSE,
								h,
								k,
							));
						he && he(Ce);
					};
				Q = new a(
					vt(Q.body, Yr, mn, () => {
						(ue && ue(), ce && ce());
					}),
					g,
				);
			}
			j = j || "text";
			let Z = await E[s.findKey(E, j) || "text"](Q, h);
			if (_e && !O && !yt) {
				let g;
				if (
					(Z != null &&
						(typeof Z.byteLength == "number"
							? (g = Z.byteLength)
							: typeof Z.size == "number"
								? (g = Z.size)
								: typeof Z == "string" &&
									(g = typeof n == "function" ? new n().encode(Z).byteLength : Z.length)),
					typeof g == "number" && g > K)
				)
					throw new p("maxContentLength size of " + K + " exceeded", p.ERR_BAD_RESPONSE, h, k);
			}
			return (
				!yt && ce && ce(),
				await new Promise((g, H) => {
					qe(g, H, {
						data: Z,
						headers: C.from(Q.headers),
						status: Q.status,
						statusText: Q.statusText,
						config: h,
						request: k,
					});
				})
			);
		} catch (A) {
			if ((ce && ce(), re && re.aborted && re.reason instanceof p)) {
				let v = re.reason;
				throw (
					(v.config = h),
					k && (v.request = k),
					A !== v &&
						Object.defineProperty(v, "cause", {
							__proto__: null,
							value: A,
							writable: !0,
							enumerable: !1,
							configurable: !0,
						}),
					v
				);
			}
			if (Te) throw (k && !Te.request && (Te.request = k), Te);
			if (mt) throw mt;
			if (A instanceof p) throw (k && !A.request && (A.request = k), A);
			if (A && A.name === "TypeError" && /Load failed|fetch/i.test(A.message)) {
				let v = new p("Network Error", p.ERR_NETWORK, h, k, A && A.response);
				throw (
					Object.defineProperty(v, "cause", {
						__proto__: null,
						value: A.cause || A,
						writable: !0,
						enumerable: !1,
						configurable: !0,
					}),
					v
				);
			}
			throw p.from(A, A && A.code, h, k, A && A.response);
		}
	};
};
/** @line 161 */
() => {
	let duplexAccessed = false;
	const request = new Request(platform_default.origin, {
		body: new ReadableStream2(),
		method: "POST",
		get duplex() {
			duplexAccessed = true;
			return "half";
		},
	});
	const hasContentType = request.headers.has("Content-Type");
	if (request.body != null) {
		ignoreRejection(request.body.cancel());
	}
	return duplexAccessed && !hasContentType;
};
/** @line 161 */
() => {
	let h = !1,
		f = new i(_.origin, {
			body: new r(),
			method: "POST",
			get duplex() {
				return ((h = !0), "half");
			},
		}),
		T = f.headers.has("Content-Type");
	return (f.body != null && rn(f.body.cancel()), h && !T);
};
/** @line 161 */
() => {
	let e = !1,
		t = new a(eW.origin, {
			body: new n(),
			method: "POST",
			get duplex() {
				return ((e = !0), "half");
			},
		}),
		r = t.headers.has("Content-Type");
	return (null != t.body && tM(t.body.cancel()), e && !r);
};
/** @line 185 */
() => {
	let e = new s("").body;
	try {
		return et.isReadableStream(e);
	} finally {
		if (null != e)
			try {
				let t = e.cancel;
				tk(t) && tM(t.call(e));
			} catch (e) {}
	}
};
/** @line 214 */
() => {
	["text", "arrayBuffer", "blob", "formData", "stream"].forEach((type) => {
		!resolvers[type] &&
			(resolvers[type] = (res, config) => {
				let method = res && res[type];
				if (method) {
					return method.call(res);
				}
				throw new AxiosError_default(
					`Response type '${type}' is not supported`,
					AxiosError_default.ERR_NOT_SUPPORT,
					config,
				);
			});
	});
};
/** @line 215 */
(type) => {
	!resolvers[type] &&
		(resolvers[type] = (res, config) => {
			let method = res && res[type];
			if (method) {
				return method.call(res);
			}
			throw new AxiosError_default(
				`Response type '${type}' is not supported`,
				AxiosError_default.ERR_NOT_SUPPORT,
				config,
			);
		});
};
/** @line 215 */
(h) => {
	!E[h] &&
		(E[h] = (f, T) => {
			let R = f && f[h];
			if (R) return R.call(f);
			throw new p(`Response type '${h}' is not supported`, p.ERR_NOT_SUPPORT, T);
		});
};
/** @line 215 */
(e) => {
	g[e] ||
		(g[e] = (t, r) => {
			let n = t && t[e];
			if (n) return n.call(t);
			throw new ew(`Response type '${e}' is not supported`, ew.ERR_NOT_SUPPORT, r);
		});
};
/** @line 217 */
(res, config) => {
	let method = res && res[type];
	if (method) {
		return method.call(res);
	}
	throw new AxiosError_default(
		`Response type '${type}' is not supported`,
		AxiosError_default.ERR_NOT_SUPPORT,
		config,
	);
};
/** @line 217 */
(f, T) => {
	let R = f && f[h];
	if (R) return R.call(f);
	throw new p(`Response type '${h}' is not supported`, p.ERR_NOT_SUPPORT, T);
};
/** @line 233 */
async (body) => {
	if (body == null) {
		return 0;
	}
	if (utils_default.isBlob(body)) {
		return body.size;
	}
	if (utils_default.isArrayBufferView(body) || utils_default.isArrayBuffer(body)) {
		return body.byteLength;
	}
	if (utils_default.isURLSearchParams(body)) {
		body = body + "";
	}
	if (utils_default.isString(body)) {
		return (await encodeText(body)).byteLength;
	}
};
/** @line 233 */
async (h) => {
	if (h == null) return 0;
	if (s.isBlob(h)) return h.size;
	if (s.isArrayBufferView(h) || s.isArrayBuffer(h)) return h.byteLength;
	if ((s.isURLSearchParams(h) && (h = h + ""), s.isString(h))) return (await y(h)).byteLength;
};
/** @line 233 */
async (e) =>
	null == e
		? 0
		: et.isBlob(e)
			? e.size
			: et.isArrayBufferView(e) || et.isArrayBuffer(e)
				? e.byteLength
				: (et.isURLSearchParams(e) && (e += ""), et.isString(e))
					? (await h(e)).byteLength
					: void 0;
/** @line 261 */
async (config) => {
	let {
		url,
		method,
		data,
		signal,
		cancelToken,
		timeout,
		onDownloadProgress,
		onUploadProgress,
		responseType,
		headers,
		withCredentials = "same-origin",
		fetchOptions,
		maxContentLength,
		maxBodyLength,
		maxRedirects,
	} = resolveConfig_default(config);
	const hasMaxContentLength = utils_default.isNumber(maxContentLength) && maxContentLength > -1;
	const hasMaxBodyLength = utils_default.isNumber(maxBodyLength) && maxBodyLength > -1;
	const own2 = (key) => (utils_default.hasOwnProp(config, key) ? config[key] : void 0);
	let _fetch = envFetch || fetch;
	responseType = responseType ? (responseType + "").toLowerCase() : "text";
	let composedSignal = composeSignals_default(
		[signal, cancelToken && cancelToken.toAbortSignal()],
		timeout,
	);
	let request = null;
	const unsubscribe =
		composedSignal &&
		composedSignal.unsubscribe &&
		(() => {
			composedSignal.unsubscribe();
		});
	let requestContentLength;
	let pendingBodyError = null;
	let pendingResponseError = null;
	const maxBodyLengthError = () =>
		new AxiosError_default(
			"Request body larger than maxBodyLength limit",
			AxiosError_default.ERR_BAD_REQUEST,
			config,
			request,
		);
	try {
		let auth = void 0;
		const configAuth = own2("auth");
		if (configAuth) {
			const username = utils_default.getSafeProp(configAuth, "username") || "";
			const password = utils_default.getSafeProp(configAuth, "password") || "";
			auth = {
				username,
				password,
			};
		}
		let parsedURL;
		if (maybeWithAuthCredentials(url)) {
			parsedURL = new URL(url, platform_default.origin);
			if (!auth && (parsedURL.username || parsedURL.password)) {
				const urlUsername = decodeURIComponentSafe(parsedURL.username);
				const urlPassword = decodeURIComponentSafe(parsedURL.password);
				auth = {
					username: urlUsername,
					password: urlPassword,
				};
			}
			if (parsedURL.username || parsedURL.password) {
				parsedURL.username = "";
				parsedURL.password = "";
				url = parsedURL.href;
			}
		}
		if (auth) {
			headers.delete("authorization");
			headers.set(
				"Authorization",
				"Basic " + btoa(encodeUTF82((auth.username || "") + ":" + (auth.password || ""))),
			);
		}
		if (hasMaxContentLength && parsedURL && parsedURL.protocol === "data:") {
			const estimated = estimateDataURLDecodedBytes(parsedURL.href);
			if (estimated > maxContentLength) {
				throw new AxiosError_default(
					"maxContentLength size of " + maxContentLength + " exceeded",
					AxiosError_default.ERR_BAD_RESPONSE,
					config,
					request,
				);
			}
		}
		const formContentType =
			utils_default.isSpecCompliantForm(data) &&
			AxiosHeaders_default.from(own2("headers")).getContentType();
		let formBoundary;
		if (
			utils_default.isString(formContentType) &&
			/^multipart\/form-data(?:\s*;|$)/i.test(formContentType.trim())
		) {
			const parameters = AxiosHeaders_default.parseParameters(formContentType);
			if (utils_default.hasOwnProp(parameters, "boundary")) formBoundary = parameters.boundary;
		}
		if (
			utils_default.isSpecCompliantForm(data) &&
			method !== "get" &&
			method !== "head" &&
			(hasMaxBodyLength || (onUploadProgress && supportsRequestStream) || formBoundary !== void 0)
		) {
			data = createMultipartBody(
				data,
				Blob2,
				hasMaxBodyLength ? maxBodyLength : Infinity,
				maxBodyLengthError,
				formBoundary,
			);
			headers.setContentType(formBoundary === void 0 ? data.type : formContentType);
			requestContentLength = data.size;
		}
		if (hasMaxBodyLength && method !== "get" && method !== "head") {
			const outboundLength = await getBodyLength(data);
			if (typeof outboundLength === "number" && isFinite(outboundLength)) {
				requestContentLength = outboundLength;
				if (outboundLength > maxBodyLength) {
					throw maxBodyLengthError();
				}
			}
		}
		const mustEnforceStreamBody =
			hasMaxBodyLength && (utils_default.isReadableStream(data) || utils_default.isStream(data));
		const trackRequestStream = (stream, onProgress, flush) =>
			trackStream(
				stream,
				DEFAULT_CHUNK_SIZE,
				(loadedBytes) => {
					if (hasMaxBodyLength && loadedBytes > maxBodyLength) {
						throw (pendingBodyError = maxBodyLengthError());
					}
					onProgress && onProgress(loadedBytes);
				},
				flush,
			);
		if (
			supportsRequestStream &&
			method !== "get" &&
			method !== "head" &&
			(onUploadProgress || mustEnforceStreamBody)
		) {
			requestContentLength =
				requestContentLength == null
					? await resolveBodyLength(headers, data)
					: requestContentLength;
			if (requestContentLength !== 0 || mustEnforceStreamBody) {
				let _request = new Request(url, {
					method: "POST",
					body: data,
					duplex: "half",
				});
				let contentTypeHeader;
				if (
					utils_default.isFormData(data) &&
					(contentTypeHeader = _request.headers.get("content-type"))
				) {
					headers.setContentType(contentTypeHeader);
				}
				if (_request.body) {
					const [onProgress, flush] =
						(onUploadProgress &&
							progressEventDecorator(
								requestContentLength,
								progressEventReducer(asyncDecorator(onUploadProgress)),
							)) ||
						[];
					data = trackRequestStream(_request.body, onProgress, flush);
				}
			}
		} else if (
			mustEnforceStreamBody &&
			!isRequestSupported &&
			isReadableStreamSupported &&
			method !== "get" &&
			method !== "head"
		) {
			data = trackRequestStream(data);
		} else if (
			mustEnforceStreamBody &&
			isRequestSupported &&
			!supportsRequestStream &&
			method !== "get" &&
			method !== "head"
		) {
			throw new AxiosError_default(
				"Stream request bodies are not supported by the current fetch implementation",
				AxiosError_default.ERR_NOT_SUPPORT,
				config,
				request,
			);
		}
		if (!utils_default.isString(withCredentials)) {
			withCredentials = withCredentials ? "include" : "omit";
		}
		const isCredentialsSupported = isRequestSupported && "credentials" in Request.prototype;
		if (utils_default.isFormData(data)) {
			const contentType = headers.getContentType();
			if (
				contentType &&
				/^multipart\/form-data/i.test(contentType) &&
				!/boundary=/i.test(contentType)
			) {
				headers.delete("content-type");
			}
		}
		headers.set("User-Agent", "axios/" + VERSION, false);
		const safeFetchOptions =
			fetchOptions == null
				? fetchOptions
				: Object.assign(/* @__PURE__ */ Object.create(null), fetchOptions);
		if (safeFetchOptions) {
			delete safeFetchOptions.body;
			delete safeFetchOptions.headers;
			delete safeFetchOptions.method;
			delete safeFetchOptions.signal;
			delete safeFetchOptions.duplex;
			delete safeFetchOptions.credentials;
		}
		const resolvedOptions = Object.assign(/* @__PURE__ */ Object.create(null), safeFetchOptions, {
			signal: composedSignal,
			method: method.toUpperCase(),
			headers: toByteStringHeaderObject(headers.normalize()),
			body: data,
			duplex: "half",
			credentials: isCredentialsSupported ? withCredentials : void 0,
		});
		if (isRequestSupported) {
			utils_default.forEach(requestDefaults, (value, key) => {
				if (resolvedOptions[key] === void 0) {
					resolvedOptions[key] = value;
				}
			});
			if (resolvedOptions.signal === void 0) {
				resolvedOptions.signal = null;
			}
			if (resolvedOptions.body === void 0) {
				resolvedOptions.body = null;
			}
		}
		if (maxRedirects === 0) {
			resolvedOptions.redirect = "manual";
			if (safeFetchOptions) {
				safeFetchOptions.redirect = "manual";
			}
		}
		request = isRequestSupported && new Request(url, resolvedOptions);
		let response = await (isRequestSupported
			? _fetch(request, safeFetchOptions)
			: _fetch(url, resolvedOptions));
		const responseHeaders = AxiosHeaders_default.from(response.headers);
		if (hasMaxContentLength) {
			const declaredLength = utils_default.toFiniteNumber(responseHeaders.getContentLength());
			if (declaredLength != null && declaredLength > maxContentLength) {
				throw new AxiosError_default(
					"maxContentLength size of " + maxContentLength + " exceeded",
					AxiosError_default.ERR_BAD_RESPONSE,
					config,
					request,
				);
			}
		}
		const isStreamResponse =
			supportsResponseStream && (responseType === "stream" || responseType === "response");
		if (
			supportsResponseStream &&
			response.body &&
			(onDownloadProgress || hasMaxContentLength || (isStreamResponse && unsubscribe))
		) {
			const options = {};
			["status", "statusText", "headers"].forEach((prop) => {
				options[prop] = response[prop];
			});
			const responseContentLength = utils_default.toFiniteNumber(
				responseHeaders.getContentLength(),
			);
			const [onProgress, flush] =
				(onDownloadProgress &&
					progressEventDecorator(
						responseContentLength,
						progressEventReducer(asyncDecorator(onDownloadProgress), true),
					)) ||
				[];
			let bytesRead = 0;
			const onChunkProgress = (loadedBytes) => {
				if (hasMaxContentLength) {
					bytesRead = loadedBytes;
					if (bytesRead > maxContentLength) {
						throw (pendingResponseError = new AxiosError_default(
							"maxContentLength size of " + maxContentLength + " exceeded",
							AxiosError_default.ERR_BAD_RESPONSE,
							config,
							request,
						));
					}
				}
				onProgress && onProgress(loadedBytes);
			};
			response = new Response(
				trackStream(response.body, DEFAULT_CHUNK_SIZE, onChunkProgress, () => {
					flush && flush();
					unsubscribe && unsubscribe();
				}),
				options,
			);
		}
		responseType = responseType || "text";
		let responseData = await resolvers[utils_default.findKey(resolvers, responseType) || "text"](
			response,
			config,
		);
		if (hasMaxContentLength && !supportsResponseStream && !isStreamResponse) {
			let materializedSize;
			if (responseData != null) {
				if (typeof responseData.byteLength === "number") {
					materializedSize = responseData.byteLength;
				} else if (typeof responseData.size === "number") {
					materializedSize = responseData.size;
				} else if (typeof responseData === "string") {
					materializedSize =
						typeof TextEncoder === "function"
							? new TextEncoder().encode(responseData).byteLength
							: responseData.length;
				}
			}
			if (typeof materializedSize === "number" && materializedSize > maxContentLength) {
				throw new AxiosError_default(
					"maxContentLength size of " + maxContentLength + " exceeded",
					AxiosError_default.ERR_BAD_RESPONSE,
					config,
					request,
				);
			}
		}
		!isStreamResponse && unsubscribe && unsubscribe();
		return await new Promise((resolve, reject) => {
			settle(resolve, reject, {
				data: responseData,
				headers: AxiosHeaders_default.from(response.headers),
				status: response.status,
				statusText: response.statusText,
				config,
				request,
			});
		});
	} catch (err) {
		unsubscribe && unsubscribe();
		if (
			composedSignal &&
			composedSignal.aborted &&
			composedSignal.reason instanceof AxiosError_default
		) {
			const canceledError = composedSignal.reason;
			canceledError.config = config;
			request && (canceledError.request = request);
			if (err !== canceledError) {
				Object.defineProperty(canceledError, "cause", {
					__proto__: null,
					value: err,
					writable: true,
					enumerable: false,
					configurable: true,
				});
			}
			throw canceledError;
		}
		if (pendingBodyError) {
			request && !pendingBodyError.request && (pendingBodyError.request = request);
			throw pendingBodyError;
		}
		if (pendingResponseError) {
			throw pendingResponseError;
		}
		if (err instanceof AxiosError_default) {
			request && !err.request && (err.request = request);
			throw err;
		}
		if (err && err.name === "TypeError" && /Load failed|fetch/i.test(err.message)) {
			const networkError = new AxiosError_default(
				"Network Error",
				AxiosError_default.ERR_NETWORK,
				config,
				request,
				err && err.response,
			);
			Object.defineProperty(networkError, "cause", {
				__proto__: null,
				value: err.cause || err,
				writable: true,
				enumerable: false,
				configurable: true,
			});
			throw networkError;
		}
		throw AxiosError_default.from(err, err && err.code, config, request, err && err.response);
	}
};
/** @line 261 */
async (h) => {
	let {
			url: f,
			method: T,
			data: R,
			signal: F,
			cancelToken: S,
			timeout: N,
			onDownloadProgress: M,
			onUploadProgress: U,
			responseType: j,
			headers: z,
			withCredentials: Ge = "same-origin",
			fetchOptions: pt,
			maxContentLength: K,
			maxBodyLength: Ae,
			maxRedirects: dn,
		} = lt(h),
		_e = s.isNumber(K) && K > -1,
		Pe = s.isNumber(Ae) && Ae > -1,
		rr = (A) => (s.hasOwnProp(h, A) ? h[A] : void 0),
		nr = o || fetch;
	j = j ? (j + "").toLowerCase() : "text";
	let re = Jr([F, S && S.toAbortSignal()], N),
		k = null,
		ce =
			re &&
			re.unsubscribe &&
			(() => {
				re.unsubscribe();
			}),
		le,
		Te = null,
		mt = null,
		ht = () => new p("Request body larger than maxBodyLength limit", p.ERR_BAD_REQUEST, h, k);
	try {
		let A,
			v = rr("auth");
		if (v) {
			let g = s.getSafeProp(v, "username") || "",
				H = s.getSafeProp(v, "password") || "";
			A = { username: g, password: H };
		}
		let V;
		if (hs(f)) {
			if (((V = new URL(f, _.origin)), !A && (V.username || V.password))) {
				let g = tn(V.username),
					H = tn(V.password);
				A = { username: g, password: H };
			}
			(V.username || V.password) && ((V.username = ""), (V.password = ""), (f = V.href));
		}
		if (
			(A &&
				(z.delete("authorization"),
				z.set("Authorization", "Basic " + btoa(ps((A.username || "") + ":" + (A.password || ""))))),
			_e && V && V.protocol === "data:" && Jt(V.href) > K)
		)
			throw new p("maxContentLength size of " + K + " exceeded", p.ERR_BAD_RESPONSE, h, k);
		let Qe = s.isSpecCompliantForm(R) && C.from(rr("headers")).getContentType(),
			Ze;
		if (s.isString(Qe) && /^multipart\/form-data(?:\s*;|$)/i.test(Qe.trim())) {
			let g = C.parseParameters(Qe);
			s.hasOwnProp(g, "boundary") && (Ze = g.boundary);
		}
		if (
			(s.isSpecCompliantForm(R) &&
				T !== "get" &&
				T !== "head" &&
				(Pe || (U && w) || Ze !== void 0) &&
				((R = $t(R, c, Pe ? Ae : 1 / 0, ht, Ze)),
				z.setContentType(Ze === void 0 ? R.type : Qe),
				(le = R.size)),
			Pe && T !== "get" && T !== "head")
		) {
			let g = await P(R);
			if (typeof g == "number" && isFinite(g) && ((le = g), g > Ae)) throw ht();
		}
		let Ye = Pe && (s.isReadableStream(R) || s.isStream(R)),
			or = (g, H, he) =>
				vt(
					g,
					Yr,
					(ue) => {
						if (Pe && ue > Ae) throw (Te = ht());
						H && H(ue);
					},
					he,
				);
		if (w && T !== "get" && T !== "head" && (U || Ye)) {
			if (((le = le ?? (await b(z, R))), le !== 0 || Ye)) {
				let g = new i(f, { method: "POST", body: R, duplex: "half" }),
					H;
				if (
					(s.isFormData(R) && (H = g.headers.get("content-type")) && z.setContentType(H), g.body)
				) {
					let [he, ue] = (U && Bt(le, Oe(jt(U)))) || [];
					R = or(g.body, he, ue);
				}
			}
		} else if (Ye && !u && m && T !== "get" && T !== "head") R = or(R);
		else if (Ye && u && !w && T !== "get" && T !== "head")
			throw new p(
				"Stream request bodies are not supported by the current fetch implementation",
				p.ERR_NOT_SUPPORT,
				h,
				k,
			);
		s.isString(Ge) || (Ge = Ge ? "include" : "omit");
		let pn = u && "credentials" in i.prototype;
		if (s.isFormData(R)) {
			let g = z.getContentType();
			g && /^multipart\/form-data/i.test(g) && !/boundary=/i.test(g) && z.delete("content-type");
		}
		z.set("User-Agent", "axios/" + Re, !1);
		let $ = pt == null ? pt : Object.assign(Object.create(null), pt);
		$ &&
			(delete $.body,
			delete $.headers,
			delete $.method,
			delete $.signal,
			delete $.duplex,
			delete $.credentials);
		let G = Object.assign(Object.create(null), $, {
			signal: re,
			method: T.toUpperCase(),
			headers: nt(z.normalize()),
			body: R,
			duplex: "half",
			credentials: pn ? Ge : void 0,
		});
		(u &&
			(s.forEach(x, (g, H) => {
				G[H] === void 0 && (G[H] = g);
			}),
			G.signal === void 0 && (G.signal = null),
			G.body === void 0 && (G.body = null)),
			dn === 0 && ((G.redirect = "manual"), $ && ($.redirect = "manual")),
			(k = u && new i(f, G)));
		let Q = await (u ? nr(k, $) : nr(f, G)),
			sr = C.from(Q.headers);
		if (_e) {
			let g = s.toFiniteNumber(sr.getContentLength());
			if (g != null && g > K)
				throw new p("maxContentLength size of " + K + " exceeded", p.ERR_BAD_RESPONSE, h, k);
		}
		let yt = O && (j === "stream" || j === "response");
		if (O && Q.body && (M || _e || (yt && ce))) {
			let g = {};
			["status", "statusText", "headers"].forEach((Ce) => {
				g[Ce] = Q[Ce];
			});
			let H = s.toFiniteNumber(sr.getContentLength()),
				[he, ue] = (M && Bt(H, Oe(jt(M), !0))) || [],
				ir = 0,
				mn = (Ce) => {
					if (_e && ((ir = Ce), ir > K))
						throw (mt = new p(
							"maxContentLength size of " + K + " exceeded",
							p.ERR_BAD_RESPONSE,
							h,
							k,
						));
					he && he(Ce);
				};
			Q = new a(
				vt(Q.body, Yr, mn, () => {
					(ue && ue(), ce && ce());
				}),
				g,
			);
		}
		j = j || "text";
		let Z = await E[s.findKey(E, j) || "text"](Q, h);
		if (_e && !O && !yt) {
			let g;
			if (
				(Z != null &&
					(typeof Z.byteLength == "number"
						? (g = Z.byteLength)
						: typeof Z.size == "number"
							? (g = Z.size)
							: typeof Z == "string" &&
								(g = typeof n == "function" ? new n().encode(Z).byteLength : Z.length)),
				typeof g == "number" && g > K)
			)
				throw new p("maxContentLength size of " + K + " exceeded", p.ERR_BAD_RESPONSE, h, k);
		}
		return (
			!yt && ce && ce(),
			await new Promise((g, H) => {
				qe(g, H, {
					data: Z,
					headers: C.from(Q.headers),
					status: Q.status,
					statusText: Q.statusText,
					config: h,
					request: k,
				});
			})
		);
	} catch (A) {
		if ((ce && ce(), re && re.aborted && re.reason instanceof p)) {
			let v = re.reason;
			throw (
				(v.config = h),
				k && (v.request = k),
				A !== v &&
					Object.defineProperty(v, "cause", {
						__proto__: null,
						value: A,
						writable: !0,
						enumerable: !1,
						configurable: !0,
					}),
				v
			);
		}
		if (Te) throw (k && !Te.request && (Te.request = k), Te);
		if (mt) throw mt;
		if (A instanceof p) throw (k && !A.request && (A.request = k), A);
		if (A && A.name === "TypeError" && /Load failed|fetch/i.test(A.message)) {
			let v = new p("Network Error", p.ERR_NETWORK, h, k, A && A.response);
			throw (
				Object.defineProperty(v, "cause", {
					__proto__: null,
					value: A.cause || A,
					writable: !0,
					enumerable: !1,
					configurable: !0,
				}),
				v
			);
		}
		throw p.from(A, A && A.code, h, k, A && A.response);
	}
};
/** @line 428 */
(stream, onProgress, flush) =>
	trackStream(
		stream,
		DEFAULT_CHUNK_SIZE,
		(loadedBytes) => {
			if (hasMaxBodyLength && loadedBytes > maxBodyLength) {
				throw (pendingBodyError = maxBodyLengthError());
			}
			onProgress && onProgress(loadedBytes);
		},
		flush,
	);
/** @line 428 */
(g, H, he) =>
	vt(
		g,
		Yr,
		(ue) => {
			if (Pe && ue > Ae) throw (Te = ht());
			H && H(ue);
		},
		he,
	);
/** @line 623 */
(loadedBytes) => {
	if (hasMaxContentLength) {
		bytesRead = loadedBytes;
		if (bytesRead > maxContentLength) {
			throw (pendingResponseError = new AxiosError_default(
				"maxContentLength size of " + maxContentLength + " exceeded",
				AxiosError_default.ERR_BAD_RESPONSE,
				config,
				request,
			));
		}
	}
	onProgress && onProgress(loadedBytes);
};
/** @line 623 */
(Ce) => {
	if (_e && ((ir = Ce), ir > K))
		throw (mt = new p("maxContentLength size of " + K + " exceeded", p.ERR_BAD_RESPONSE, h, k));
	he && he(Ce);
};
/** @line 623 */
(t) => {
	if (j && t > A)
		throw (B = new ew("maxContentLength size of " + A + " exceeded", ew.ERR_BAD_RESPONSE, e, D));
	n && n(t);
};
/** @line 787 */
(config) => {
	const env = /* @__PURE__ */ Object.create(null);
	const configuredEnv = config && utils_default.hasOwnProp(config, "env") && config.env;
	["fetch", "Request", "Response", "Blob"].forEach((key) => {
		if (configuredEnv && utils_default.hasOwnProp(configuredEnv, key)) {
			env[key] = configuredEnv[key];
		}
	});
	const { fetch: fetch2, Request, Response, Blob: Blob2 } = env;
	const seeds = [Request, Response, fetch2, Blob2];
	let len = seeds.length,
		i = len,
		seed,
		target,
		map = seedCache;
	while (i--) {
		seed = seeds[i];
		target = map.get(seed);
		target === void 0 &&
			map.set(seed, (target = i ? /* @__PURE__ */ new Map() : createAdapter(env)));
		map = target;
	}
	return target;
};
/** @line 787 */
(e) => {
	let t = Object.create(null),
		r = e && s.hasOwnProp(e, "env") && e.env;
	["fetch", "Request", "Response", "Blob"].forEach((w) => {
		r && s.hasOwnProp(r, w) && (t[w] = r[w]);
	});
	let { fetch: n, Request: o, Response: i, Blob: a } = t,
		c = [o, i, n, a],
		l = c.length,
		u = l,
		d,
		m,
		y = ws;
	for (; u--;)
		((d = c[u]), (m = y.get(d)), m === void 0 && y.set(d, (m = u ? new Map() : bs(t))), (y = m));
	return m;
};
/** @line 787 */
(e) => {
	let t = Object.create(null),
		r = e && et.hasOwnProp(e, "env") && e.env;
	["fetch", "Request", "Response", "Blob"].forEach((e) => {
		r && et.hasOwnProp(r, e) && (t[e] = r[e]);
	});
	let { fetch: n, Request: o, Response: i, Blob: a } = t,
		s = [o, i, n, a],
		l = s.length,
		u,
		c,
		f = tz;
	for (; l--;)
		((u = s[l]), void 0 === (c = f.get(u)) && f.set(u, (c = l ? new Map() : tH(t))), (f = c));
	return c;
};
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/adapters/xhr.js
 * @license MIT
 */
/** @line 18 */
(function (config) {
	return new Promise(function dispatchXhrRequest(resolve, reject) {
		let useAsyncXsrf;
		try {
			const store =
				platform_default.hasStandardBrowserEnv &&
				typeof window !== "undefined" &&
				window.cookieStore;
			useAsyncXsrf = store && utils_default.isFunction(store.get);
		} catch (e) {}
		let xsrfCookieName;
		const _config = resolveConfig_default(
			config,
			useAsyncXsrf
				? (name) => {
						xsrfCookieName = name;
						return null;
					}
				: void 0,
		);
		let requestData = _config.data;
		const requestHeaders = AxiosHeaders_default.from(_config.headers).normalize();
		let { responseType, onUploadProgress, onDownloadProgress } = _config;
		let onCanceled;
		let timeoutId;
		let uploadThrottled, downloadThrottled;
		let flushUpload, flushDownload, flushDownloadWithEvent;
		function done() {
			clearTimeout(timeoutId);
			try {
				flushUpload && flushUpload();
			} catch (err) {
				setTimeout(() => {
					throw err;
				});
			}
			try {
				flushDownload && flushDownload();
			} catch (err) {
				setTimeout(() => {
					throw err;
				});
			}
			if (request) {
				downloadThrottled && request.removeEventListener("progress", downloadThrottled);
				if (request.upload) {
					uploadThrottled && request.upload.removeEventListener("progress", uploadThrottled);
					flushUpload && request.upload.removeEventListener("loadend", flushUpload);
				}
			}
			_config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);
			_config.signal && _config.signal.removeEventListener("abort", onCanceled);
		}
		let request = new XMLHttpRequest();
		request.open(_config.method.toUpperCase(), _config.url, true);
		request.timeout = _config.timeout;
		function onloadend(event) {
			if (!request) {
				return;
			}
			if (
				request.status === 0 &&
				(parseProtocol(normalizeURLForProtocolCheck(_config.url)) ||
					parseProtocol(platform_default.origin)) !== "file" &&
				!(request.responseURL && request.responseURL.startsWith("file:"))
			) {
				reject(
					new AxiosError_default(
						"Request aborted",
						AxiosError_default.ECONNABORTED,
						config,
						request,
					),
				);
				done();
				request = null;
				return;
			}
			try {
				if (event) {
					flushDownloadWithEvent && flushDownloadWithEvent(event);
				} else {
					flushDownload && flushDownload();
				}
			} catch (err) {
				setTimeout(() => {
					throw err;
				});
			}
			if (!request) {
				return;
			}
			const responseHeaders = AxiosHeaders_default.from(
				"getAllResponseHeaders" in request && request.getAllResponseHeaders(),
			);
			const responseData =
				!responseType || responseType === "text" || responseType === "json"
					? request.responseText
					: request.response;
			const response = {
				data: responseData,
				status: request.status,
				statusText: request.statusText,
				headers: responseHeaders,
				config,
				request,
			};
			settle(
				function _resolve(value) {
					resolve(value);
					done();
				},
				function _reject(err) {
					reject(err);
					done();
				},
				response,
			);
			request = null;
		}
		if ("onloadend" in request) {
			request.onloadend = onloadend;
		} else {
			request.onreadystatechange = function handleLoad() {
				if (!request || request.readyState !== 4) {
					return;
				}
				if (
					request.status === 0 &&
					!(request.responseURL && request.responseURL.startsWith("file:"))
				) {
					return;
				}
				setTimeout(onloadend);
			};
		}
		request.onabort = function handleAbort() {
			if (!request) {
				return;
			}
			reject(
				new AxiosError_default("Request aborted", AxiosError_default.ECONNABORTED, config, request),
			);
			done();
			request = null;
		};
		request.onerror = function handleError(event) {
			const msg = event && event.message ? event.message : "Network Error";
			const err = new AxiosError_default(msg, AxiosError_default.ERR_NETWORK, config, request);
			err.event = event || null;
			reject(err);
			done();
			request = null;
		};
		request.ontimeout = function handleTimeout() {
			if (!request) return;
			let timeoutErrorMessage = _config.timeout
				? "timeout of " + _config.timeout + "ms exceeded"
				: "timeout exceeded";
			const transitional2 = _config.transitional || transitional_default;
			if (_config.timeoutErrorMessage) {
				timeoutErrorMessage = _config.timeoutErrorMessage;
			}
			reject(
				new AxiosError_default(
					timeoutErrorMessage,
					transitional2.clarifyTimeoutError
						? AxiosError_default.ETIMEDOUT
						: AxiosError_default.ECONNABORTED,
					config,
					request,
				),
			);
			done();
			request = null;
		};
		requestData === void 0 && requestHeaders.setContentType(null);
		if (!utils_default.isUndefined(_config.withCredentials)) {
			request.withCredentials = !!_config.withCredentials;
		}
		if (responseType && responseType !== "json") {
			request.responseType = _config.responseType;
		}
		if (onDownloadProgress) {
			[downloadThrottled, flushDownload, flushDownloadWithEvent] = progressEventReducer(
				onDownloadProgress,
				true,
			);
			request.addEventListener("progress", downloadThrottled);
		}
		if (onUploadProgress && request.upload) {
			[uploadThrottled, flushUpload] = progressEventReducer(onUploadProgress);
			request.upload.addEventListener("progress", uploadThrottled);
			request.upload.addEventListener("loadend", flushUpload);
		}
		if (_config.cancelToken || _config.signal) {
			onCanceled = (cancel) => {
				if (!request) {
					return;
				}
				reject(!cancel || cancel.type ? new CanceledError_default(null, config, request) : cancel);
				const xhr = request;
				done();
				request = null;
				xhr.abort();
			};
			_config.cancelToken && _config.cancelToken.subscribe(onCanceled);
			if (!request) return;
			if (_config.signal) {
				_config.signal.aborted
					? onCanceled()
					: _config.signal.addEventListener("abort", onCanceled);
			}
		}
		if (!request) return;
		const protocol = parseProtocol(_config.url);
		if (protocol && !platform_default.protocols.includes(protocol)) {
			reject(
				new AxiosError_default(
					"Unsupported protocol " + protocol + ":",
					AxiosError_default.ERR_BAD_REQUEST,
					config,
				),
			);
			done();
			return;
		}
		const sendRequest = () => {
			if (!request) return;
			if ("setRequestHeader" in request) {
				utils_default.forEach(
					toByteStringHeaderObject(requestHeaders),
					function setRequestHeader(val, key) {
						request.setRequestHeader(key, val);
					},
				);
			}
			request.send(requestData || null);
		};
		if (xsrfCookieName) {
			const now =
				typeof performance !== "undefined" && utils_default.isFunction(performance.now)
					? () => performance.now()
					: Date.now;
			const deadline = request.timeout > 0 ? now() + Number(request.timeout) : void 0;
			const abortOnTimeout = () => {
				if (!request) return;
				const xhr = request;
				xhr.ontimeout();
				xhr.abort();
			};
			if (deadline !== void 0) {
				const scheduleTimeout = () => {
					const remaining = deadline - now();
					if (remaining > 0) {
						timeoutId = setTimeout(scheduleTimeout, Math.min(remaining, 2147483647));
					} else {
						abortOnTimeout();
					}
				};
				scheduleTimeout();
			}
			cookies_default
				.readAsync(xsrfCookieName)
				.then((value) => {
					if (!request) return;
					if (deadline !== void 0 && now() >= deadline) {
						abortOnTimeout();
						return;
					}
					if (value) {
						const headerName =
							utils_default.hasOwnProp(_config, "xsrfHeaderName") && _config.xsrfHeaderName;
						requestHeaders.set(headerName, value);
					}
					sendRequest();
				})
				.catch((error) => {
					if (!request) return;
					reject(AxiosError_default.from(error, null, config, request));
					done();
					request = null;
				});
		} else {
			sendRequest();
		}
	});
});
/** @line 18 */
(function (e) {
	return new Promise(function (r, n) {
		let o;
		try {
			let S = _.hasStandardBrowserEnv && typeof window < "u" && window.cookieStore;
			o = S && s.isFunction(S.get);
		} catch {}
		let i,
			a = lt(e, o ? (S) => ((i = S), null) : void 0),
			c = a.data,
			l = C.from(a.headers).normalize(),
			{ responseType: u, onUploadProgress: d, onDownloadProgress: m } = a,
			y,
			w,
			O,
			x,
			E,
			P,
			b;
		function h() {
			clearTimeout(w);
			try {
				E && E();
			} catch (S) {
				setTimeout(() => {
					throw S;
				});
			}
			try {
				P && P();
			} catch (S) {
				setTimeout(() => {
					throw S;
				});
			}
			(f &&
				(x && f.removeEventListener("progress", x),
				f.upload &&
					(O && f.upload.removeEventListener("progress", O),
					E && f.upload.removeEventListener("loadend", E))),
				a.cancelToken && a.cancelToken.unsubscribe(y),
				a.signal && a.signal.removeEventListener("abort", y));
		}
		let f = new XMLHttpRequest();
		(f.open(a.method.toUpperCase(), a.url, !0), (f.timeout = a.timeout));
		function T(S) {
			if (!f) return;
			if (
				f.status === 0 &&
				(ze(Me(a.url)) || ze(_.origin)) !== "file" &&
				!(f.responseURL && f.responseURL.startsWith("file:"))
			) {
				(n(new p("Request aborted", p.ECONNABORTED, e, f)), h(), (f = null));
				return;
			}
			try {
				S ? b && b(S) : P && P();
			} catch (j) {
				setTimeout(() => {
					throw j;
				});
			}
			if (!f) return;
			let N = C.from("getAllResponseHeaders" in f && f.getAllResponseHeaders()),
				U = {
					data: !u || u === "text" || u === "json" ? f.responseText : f.response,
					status: f.status,
					statusText: f.statusText,
					headers: N,
					config: e,
					request: f,
				};
			(qe(
				function (z) {
					(r(z), h());
				},
				function (z) {
					(n(z), h());
				},
				U,
			),
				(f = null));
		}
		if (
			("onloadend" in f
				? (f.onloadend = T)
				: (f.onreadystatechange = function () {
						!f ||
							f.readyState !== 4 ||
							(f.status === 0 && !(f.responseURL && f.responseURL.startsWith("file:"))) ||
							setTimeout(T);
					}),
			(f.onabort = function () {
				f && (n(new p("Request aborted", p.ECONNABORTED, e, f)), h(), (f = null));
			}),
			(f.onerror = function (N) {
				let M = N && N.message ? N.message : "Network Error",
					U = new p(M, p.ERR_NETWORK, e, f);
				((U.event = N || null), n(U), h(), (f = null));
			}),
			(f.ontimeout = function () {
				if (!f) return;
				let N = a.timeout ? "timeout of " + a.timeout + "ms exceeded" : "timeout exceeded",
					M = a.transitional || ge;
				(a.timeoutErrorMessage && (N = a.timeoutErrorMessage),
					n(new p(N, M.clarifyTimeoutError ? p.ETIMEDOUT : p.ECONNABORTED, e, f)),
					h(),
					(f = null));
			}),
			c === void 0 && l.setContentType(null),
			s.isUndefined(a.withCredentials) || (f.withCredentials = !!a.withCredentials),
			u && u !== "json" && (f.responseType = a.responseType),
			m && (([x, P, b] = Oe(m, !0)), f.addEventListener("progress", x)),
			d &&
				f.upload &&
				(([O, E] = Oe(d)),
				f.upload.addEventListener("progress", O),
				f.upload.addEventListener("loadend", E)),
			a.cancelToken || a.signal)
		) {
			if (
				((y = (S) => {
					if (!f) return;
					n(!S || S.type ? new X(null, e, f) : S);
					let N = f;
					(h(), (f = null), N.abort());
				}),
				a.cancelToken && a.cancelToken.subscribe(y),
				!f)
			)
				return;
			a.signal && (a.signal.aborted ? y() : a.signal.addEventListener("abort", y));
		}
		if (!f) return;
		let R = ze(a.url);
		if (R && !_.protocols.includes(R)) {
			(n(new p("Unsupported protocol " + R + ":", p.ERR_BAD_REQUEST, e)), h());
			return;
		}
		let F = () => {
			f &&
				("setRequestHeader" in f &&
					s.forEach(nt(l), function (N, M) {
						f.setRequestHeader(M, N);
					}),
				f.send(c || null));
		};
		if (i) {
			let S =
					typeof performance < "u" && s.isFunction(performance.now)
						? () => performance.now()
						: Date.now,
				N = f.timeout > 0 ? S() + Number(f.timeout) : void 0,
				M = () => {
					if (!f) return;
					let U = f;
					(U.ontimeout(), U.abort());
				};
			if (N !== void 0) {
				let U = () => {
					let j = N - S();
					j > 0 ? (w = setTimeout(U, Math.min(j, 2147483647))) : M();
				};
				U();
			}
			ct.readAsync(i)
				.then((U) => {
					if (f) {
						if (N !== void 0 && S() >= N) {
							M();
							return;
						}
						if (U) {
							let j = s.hasOwnProp(a, "xsrfHeaderName") && a.xsrfHeaderName;
							l.set(j, U);
						}
						F();
					}
				})
				.catch((U) => {
					f && (n(p.from(U, null, e, f)), h(), (f = null));
				});
		} else F();
	});
});
/** @line 19 */
(function dispatchXhrRequest(resolve, reject) {
	let useAsyncXsrf;
	try {
		const store =
			platform_default.hasStandardBrowserEnv && typeof window !== "undefined" && window.cookieStore;
		useAsyncXsrf = store && utils_default.isFunction(store.get);
	} catch (e) {}
	let xsrfCookieName;
	const _config = resolveConfig_default(
		config,
		useAsyncXsrf
			? (name) => {
					xsrfCookieName = name;
					return null;
				}
			: void 0,
	);
	let requestData = _config.data;
	const requestHeaders = AxiosHeaders_default.from(_config.headers).normalize();
	let { responseType, onUploadProgress, onDownloadProgress } = _config;
	let onCanceled;
	let timeoutId;
	let uploadThrottled, downloadThrottled;
	let flushUpload, flushDownload, flushDownloadWithEvent;
	function done() {
		clearTimeout(timeoutId);
		try {
			flushUpload && flushUpload();
		} catch (err) {
			setTimeout(() => {
				throw err;
			});
		}
		try {
			flushDownload && flushDownload();
		} catch (err) {
			setTimeout(() => {
				throw err;
			});
		}
		if (request) {
			downloadThrottled && request.removeEventListener("progress", downloadThrottled);
			if (request.upload) {
				uploadThrottled && request.upload.removeEventListener("progress", uploadThrottled);
				flushUpload && request.upload.removeEventListener("loadend", flushUpload);
			}
		}
		_config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);
		_config.signal && _config.signal.removeEventListener("abort", onCanceled);
	}
	let request = new XMLHttpRequest();
	request.open(_config.method.toUpperCase(), _config.url, true);
	request.timeout = _config.timeout;
	function onloadend(event) {
		if (!request) {
			return;
		}
		if (
			request.status === 0 &&
			(parseProtocol(normalizeURLForProtocolCheck(_config.url)) ||
				parseProtocol(platform_default.origin)) !== "file" &&
			!(request.responseURL && request.responseURL.startsWith("file:"))
		) {
			reject(
				new AxiosError_default("Request aborted", AxiosError_default.ECONNABORTED, config, request),
			);
			done();
			request = null;
			return;
		}
		try {
			if (event) {
				flushDownloadWithEvent && flushDownloadWithEvent(event);
			} else {
				flushDownload && flushDownload();
			}
		} catch (err) {
			setTimeout(() => {
				throw err;
			});
		}
		if (!request) {
			return;
		}
		const responseHeaders = AxiosHeaders_default.from(
			"getAllResponseHeaders" in request && request.getAllResponseHeaders(),
		);
		const responseData =
			!responseType || responseType === "text" || responseType === "json"
				? request.responseText
				: request.response;
		const response = {
			data: responseData,
			status: request.status,
			statusText: request.statusText,
			headers: responseHeaders,
			config,
			request,
		};
		settle(
			function _resolve(value) {
				resolve(value);
				done();
			},
			function _reject(err) {
				reject(err);
				done();
			},
			response,
		);
		request = null;
	}
	if ("onloadend" in request) {
		request.onloadend = onloadend;
	} else {
		request.onreadystatechange = function handleLoad() {
			if (!request || request.readyState !== 4) {
				return;
			}
			if (
				request.status === 0 &&
				!(request.responseURL && request.responseURL.startsWith("file:"))
			) {
				return;
			}
			setTimeout(onloadend);
		};
	}
	request.onabort = function handleAbort() {
		if (!request) {
			return;
		}
		reject(
			new AxiosError_default("Request aborted", AxiosError_default.ECONNABORTED, config, request),
		);
		done();
		request = null;
	};
	request.onerror = function handleError(event) {
		const msg = event && event.message ? event.message : "Network Error";
		const err = new AxiosError_default(msg, AxiosError_default.ERR_NETWORK, config, request);
		err.event = event || null;
		reject(err);
		done();
		request = null;
	};
	request.ontimeout = function handleTimeout() {
		if (!request) return;
		let timeoutErrorMessage = _config.timeout
			? "timeout of " + _config.timeout + "ms exceeded"
			: "timeout exceeded";
		const transitional2 = _config.transitional || transitional_default;
		if (_config.timeoutErrorMessage) {
			timeoutErrorMessage = _config.timeoutErrorMessage;
		}
		reject(
			new AxiosError_default(
				timeoutErrorMessage,
				transitional2.clarifyTimeoutError
					? AxiosError_default.ETIMEDOUT
					: AxiosError_default.ECONNABORTED,
				config,
				request,
			),
		);
		done();
		request = null;
	};
	requestData === void 0 && requestHeaders.setContentType(null);
	if (!utils_default.isUndefined(_config.withCredentials)) {
		request.withCredentials = !!_config.withCredentials;
	}
	if (responseType && responseType !== "json") {
		request.responseType = _config.responseType;
	}
	if (onDownloadProgress) {
		[downloadThrottled, flushDownload, flushDownloadWithEvent] = progressEventReducer(
			onDownloadProgress,
			true,
		);
		request.addEventListener("progress", downloadThrottled);
	}
	if (onUploadProgress && request.upload) {
		[uploadThrottled, flushUpload] = progressEventReducer(onUploadProgress);
		request.upload.addEventListener("progress", uploadThrottled);
		request.upload.addEventListener("loadend", flushUpload);
	}
	if (_config.cancelToken || _config.signal) {
		onCanceled = (cancel) => {
			if (!request) {
				return;
			}
			reject(!cancel || cancel.type ? new CanceledError_default(null, config, request) : cancel);
			const xhr = request;
			done();
			request = null;
			xhr.abort();
		};
		_config.cancelToken && _config.cancelToken.subscribe(onCanceled);
		if (!request) return;
		if (_config.signal) {
			_config.signal.aborted ? onCanceled() : _config.signal.addEventListener("abort", onCanceled);
		}
	}
	if (!request) return;
	const protocol = parseProtocol(_config.url);
	if (protocol && !platform_default.protocols.includes(protocol)) {
		reject(
			new AxiosError_default(
				"Unsupported protocol " + protocol + ":",
				AxiosError_default.ERR_BAD_REQUEST,
				config,
			),
		);
		done();
		return;
	}
	const sendRequest = () => {
		if (!request) return;
		if ("setRequestHeader" in request) {
			utils_default.forEach(
				toByteStringHeaderObject(requestHeaders),
				function setRequestHeader(val, key) {
					request.setRequestHeader(key, val);
				},
			);
		}
		request.send(requestData || null);
	};
	if (xsrfCookieName) {
		const now =
			typeof performance !== "undefined" && utils_default.isFunction(performance.now)
				? () => performance.now()
				: Date.now;
		const deadline = request.timeout > 0 ? now() + Number(request.timeout) : void 0;
		const abortOnTimeout = () => {
			if (!request) return;
			const xhr = request;
			xhr.ontimeout();
			xhr.abort();
		};
		if (deadline !== void 0) {
			const scheduleTimeout = () => {
				const remaining = deadline - now();
				if (remaining > 0) {
					timeoutId = setTimeout(scheduleTimeout, Math.min(remaining, 2147483647));
				} else {
					abortOnTimeout();
				}
			};
			scheduleTimeout();
		}
		cookies_default
			.readAsync(xsrfCookieName)
			.then((value) => {
				if (!request) return;
				if (deadline !== void 0 && now() >= deadline) {
					abortOnTimeout();
					return;
				}
				if (value) {
					const headerName =
						utils_default.hasOwnProp(_config, "xsrfHeaderName") && _config.xsrfHeaderName;
					requestHeaders.set(headerName, value);
				}
				sendRequest();
			})
			.catch((error) => {
				if (!request) return;
				reject(AxiosError_default.from(error, null, config, request));
				done();
				request = null;
			});
	} else {
		sendRequest();
	}
});
/** @line 19 */
(function (r, n) {
	let o;
	try {
		let S = _.hasStandardBrowserEnv && typeof window < "u" && window.cookieStore;
		o = S && s.isFunction(S.get);
	} catch {}
	let i,
		a = lt(e, o ? (S) => ((i = S), null) : void 0),
		c = a.data,
		l = C.from(a.headers).normalize(),
		{ responseType: u, onUploadProgress: d, onDownloadProgress: m } = a,
		y,
		w,
		O,
		x,
		E,
		P,
		b;
	function h() {
		clearTimeout(w);
		try {
			E && E();
		} catch (S) {
			setTimeout(() => {
				throw S;
			});
		}
		try {
			P && P();
		} catch (S) {
			setTimeout(() => {
				throw S;
			});
		}
		(f &&
			(x && f.removeEventListener("progress", x),
			f.upload &&
				(O && f.upload.removeEventListener("progress", O),
				E && f.upload.removeEventListener("loadend", E))),
			a.cancelToken && a.cancelToken.unsubscribe(y),
			a.signal && a.signal.removeEventListener("abort", y));
	}
	let f = new XMLHttpRequest();
	(f.open(a.method.toUpperCase(), a.url, !0), (f.timeout = a.timeout));
	function T(S) {
		if (!f) return;
		if (
			f.status === 0 &&
			(ze(Me(a.url)) || ze(_.origin)) !== "file" &&
			!(f.responseURL && f.responseURL.startsWith("file:"))
		) {
			(n(new p("Request aborted", p.ECONNABORTED, e, f)), h(), (f = null));
			return;
		}
		try {
			S ? b && b(S) : P && P();
		} catch (j) {
			setTimeout(() => {
				throw j;
			});
		}
		if (!f) return;
		let N = C.from("getAllResponseHeaders" in f && f.getAllResponseHeaders()),
			U = {
				data: !u || u === "text" || u === "json" ? f.responseText : f.response,
				status: f.status,
				statusText: f.statusText,
				headers: N,
				config: e,
				request: f,
			};
		(qe(
			function (z) {
				(r(z), h());
			},
			function (z) {
				(n(z), h());
			},
			U,
		),
			(f = null));
	}
	if (
		("onloadend" in f
			? (f.onloadend = T)
			: (f.onreadystatechange = function () {
					!f ||
						f.readyState !== 4 ||
						(f.status === 0 && !(f.responseURL && f.responseURL.startsWith("file:"))) ||
						setTimeout(T);
				}),
		(f.onabort = function () {
			f && (n(new p("Request aborted", p.ECONNABORTED, e, f)), h(), (f = null));
		}),
		(f.onerror = function (N) {
			let M = N && N.message ? N.message : "Network Error",
				U = new p(M, p.ERR_NETWORK, e, f);
			((U.event = N || null), n(U), h(), (f = null));
		}),
		(f.ontimeout = function () {
			if (!f) return;
			let N = a.timeout ? "timeout of " + a.timeout + "ms exceeded" : "timeout exceeded",
				M = a.transitional || ge;
			(a.timeoutErrorMessage && (N = a.timeoutErrorMessage),
				n(new p(N, M.clarifyTimeoutError ? p.ETIMEDOUT : p.ECONNABORTED, e, f)),
				h(),
				(f = null));
		}),
		c === void 0 && l.setContentType(null),
		s.isUndefined(a.withCredentials) || (f.withCredentials = !!a.withCredentials),
		u && u !== "json" && (f.responseType = a.responseType),
		m && (([x, P, b] = Oe(m, !0)), f.addEventListener("progress", x)),
		d &&
			f.upload &&
			(([O, E] = Oe(d)),
			f.upload.addEventListener("progress", O),
			f.upload.addEventListener("loadend", E)),
		a.cancelToken || a.signal)
	) {
		if (
			((y = (S) => {
				if (!f) return;
				n(!S || S.type ? new X(null, e, f) : S);
				let N = f;
				(h(), (f = null), N.abort());
			}),
			a.cancelToken && a.cancelToken.subscribe(y),
			!f)
		)
			return;
		a.signal && (a.signal.aborted ? y() : a.signal.addEventListener("abort", y));
	}
	if (!f) return;
	let R = ze(a.url);
	if (R && !_.protocols.includes(R)) {
		(n(new p("Unsupported protocol " + R + ":", p.ERR_BAD_REQUEST, e)), h());
		return;
	}
	let F = () => {
		f &&
			("setRequestHeader" in f &&
				s.forEach(nt(l), function (N, M) {
					f.setRequestHeader(M, N);
				}),
			f.send(c || null));
	};
	if (i) {
		let S =
				typeof performance < "u" && s.isFunction(performance.now)
					? () => performance.now()
					: Date.now,
			N = f.timeout > 0 ? S() + Number(f.timeout) : void 0,
			M = () => {
				if (!f) return;
				let U = f;
				(U.ontimeout(), U.abort());
			};
		if (N !== void 0) {
			let U = () => {
				let j = N - S();
				j > 0 ? (w = setTimeout(U, Math.min(j, 2147483647))) : M();
			};
			U();
		}
		ct.readAsync(i)
			.then((U) => {
				if (f) {
					if (N !== void 0 && S() >= N) {
						M();
						return;
					}
					if (U) {
						let j = s.hasOwnProp(a, "xsrfHeaderName") && a.xsrfHeaderName;
						l.set(j, U);
					}
					F();
				}
			})
			.catch((U) => {
				f && (n(p.from(U, null, e, f)), h(), (f = null));
			});
	} else F();
});
/** @line 46 */
(function done() {
	clearTimeout(timeoutId);
	try {
		flushUpload && flushUpload();
	} catch (err) {
		setTimeout(() => {
			throw err;
		});
	}
	try {
		flushDownload && flushDownload();
	} catch (err) {
		setTimeout(() => {
			throw err;
		});
	}
	if (request) {
		downloadThrottled && request.removeEventListener("progress", downloadThrottled);
		if (request.upload) {
			uploadThrottled && request.upload.removeEventListener("progress", uploadThrottled);
			flushUpload && request.upload.removeEventListener("loadend", flushUpload);
		}
	}
	_config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);
	_config.signal && _config.signal.removeEventListener("abort", onCanceled);
});
/** @line 46 */
(function h() {
	clearTimeout(w);
	try {
		E && E();
	} catch (S) {
		setTimeout(() => {
			throw S;
		});
	}
	try {
		P && P();
	} catch (S) {
		setTimeout(() => {
			throw S;
		});
	}
	(f &&
		(x && f.removeEventListener("progress", x),
		f.upload &&
			(O && f.upload.removeEventListener("progress", O),
			E && f.upload.removeEventListener("loadend", E))),
		a.cancelToken && a.cancelToken.unsubscribe(y),
		a.signal && a.signal.removeEventListener("abort", y));
});
/** @line 87 */
(function onloadend(event) {
	if (!request) {
		return;
	}
	if (
		request.status === 0 &&
		(parseProtocol(normalizeURLForProtocolCheck(_config.url)) ||
			parseProtocol(platform_default.origin)) !== "file" &&
		!(request.responseURL && request.responseURL.startsWith("file:"))
	) {
		reject(
			new AxiosError_default("Request aborted", AxiosError_default.ECONNABORTED, config, request),
		);
		done();
		request = null;
		return;
	}
	try {
		if (event) {
			flushDownloadWithEvent && flushDownloadWithEvent(event);
		} else {
			flushDownload && flushDownload();
		}
	} catch (err) {
		setTimeout(() => {
			throw err;
		});
	}
	if (!request) {
		return;
	}
	const responseHeaders = AxiosHeaders_default.from(
		"getAllResponseHeaders" in request && request.getAllResponseHeaders(),
	);
	const responseData =
		!responseType || responseType === "text" || responseType === "json"
			? request.responseText
			: request.response;
	const response = {
		data: responseData,
		status: request.status,
		statusText: request.statusText,
		headers: responseHeaders,
		config,
		request,
	};
	settle(
		function _resolve(value) {
			resolve(value);
			done();
		},
		function _reject(err) {
			reject(err);
			done();
		},
		response,
	);
	request = null;
});
/** @line 87 */
(function T(S) {
	if (!f) return;
	if (
		f.status === 0 &&
		(ze(Me(a.url)) || ze(_.origin)) !== "file" &&
		!(f.responseURL && f.responseURL.startsWith("file:"))
	) {
		(n(new p("Request aborted", p.ECONNABORTED, e, f)), h(), (f = null));
		return;
	}
	try {
		S ? b && b(S) : P && P();
	} catch (j) {
		setTimeout(() => {
			throw j;
		});
	}
	if (!f) return;
	let N = C.from("getAllResponseHeaders" in f && f.getAllResponseHeaders()),
		U = {
			data: !u || u === "text" || u === "json" ? f.responseText : f.response,
			status: f.status,
			statusText: f.statusText,
			headers: N,
			config: e,
			request: f,
		};
	(qe(
		function (z) {
			(r(z), h());
		},
		function (z) {
			(n(z), h());
		},
		U,
	),
		(f = null));
});
/** @line 174 */
(function handleLoad() {
	if (!request || request.readyState !== 4) {
		return;
	}
	if (request.status === 0 && !(request.responseURL && request.responseURL.startsWith("file:"))) {
		return;
	}
	setTimeout(onloadend);
});
/** @line 174 */
(function () {
	!f ||
		f.readyState !== 4 ||
		(f.status === 0 && !(f.responseURL && f.responseURL.startsWith("file:"))) ||
		setTimeout(T);
});
/** @line 174 */
(function () {
	!w ||
		4 !== w.readyState ||
		((0 !== w.status || (w.responseURL && w.responseURL.startsWith("file:"))) && setTimeout(O));
});
/** @line 209 */
(function handleError(event) {
	const msg = event && event.message ? event.message : "Network Error";
	const err = new AxiosError_default(msg, AxiosError_default.ERR_NETWORK, config, request);
	err.event = event || null;
	reject(err);
	done();
	request = null;
});
/** @line 209 */
(function (N) {
	let M = N && N.message ? N.message : "Network Error",
		U = new p(M, p.ERR_NETWORK, e, f);
	((U.event = N || null), n(U), h(), (f = null));
});
/** @line 209 */
(function (t) {
	let n = new ew(t && t.message ? t.message : "Network Error", ew.ERR_NETWORK, e, w);
	((n.event = t || null), r(n), y(), (w = null));
});
/** @line 223 */
(function handleTimeout() {
	if (!request) return;
	let timeoutErrorMessage = _config.timeout
		? "timeout of " + _config.timeout + "ms exceeded"
		: "timeout exceeded";
	const transitional2 = _config.transitional || transitional_default;
	if (_config.timeoutErrorMessage) {
		timeoutErrorMessage = _config.timeoutErrorMessage;
	}
	reject(
		new AxiosError_default(
			timeoutErrorMessage,
			transitional2.clarifyTimeoutError
				? AxiosError_default.ETIMEDOUT
				: AxiosError_default.ECONNABORTED,
			config,
			request,
		),
	);
	done();
	request = null;
});
/** @line 223 */
(function () {
	if (!f) return;
	let N = a.timeout ? "timeout of " + a.timeout + "ms exceeded" : "timeout exceeded",
		M = a.transitional || ge;
	(a.timeoutErrorMessage && (N = a.timeoutErrorMessage),
		n(new p(N, M.clarifyTimeoutError ? p.ETIMEDOUT : p.ECONNABORTED, e, f)),
		h(),
		(f = null));
});
/** @line 280 */
(cancel) => {
	if (!request) {
		return;
	}
	reject(!cancel || cancel.type ? new CanceledError_default(null, config, request) : cancel);
	const xhr = request;
	done();
	request = null;
	xhr.abort();
};
/** @line 316 */
() => {
	if (!request) return;
	if ("setRequestHeader" in request) {
		utils_default.forEach(
			toByteStringHeaderObject(requestHeaders),
			function setRequestHeader(val, key) {
				request.setRequestHeader(key, val);
			},
		);
	}
	request.send(requestData || null);
};
/** @line 316 */
() => {
	f &&
		("setRequestHeader" in f &&
			s.forEach(nt(l), function (N, M) {
				f.setRequestHeader(M, N);
			}),
		f.send(c || null));
};
/** @line 346 */
() => {
	const remaining = deadline - now();
	if (remaining > 0) {
		timeoutId = setTimeout(scheduleTimeout, Math.min(remaining, 2147483647));
	} else {
		abortOnTimeout();
	}
};
/** @line 346 */
() => {
	let j = N - S();
	j > 0 ? (w = setTimeout(U, Math.min(j, 2147483647))) : M();
};
/** @line 360 */
(value) => {
	if (!request) return;
	if (deadline !== void 0 && now() >= deadline) {
		abortOnTimeout();
		return;
	}
	if (value) {
		const headerName =
			utils_default.hasOwnProp(_config, "xsrfHeaderName") && _config.xsrfHeaderName;
		requestHeaders.set(headerName, value);
	}
	sendRequest();
};
/** @line 360 */
(U) => {
	if (f) {
		if (N !== void 0 && S() >= N) {
			M();
			return;
		}
		if (U) {
			let j = s.hasOwnProp(a, "xsrfHeaderName") && a.xsrfHeaderName;
			l.set(j, U);
		}
		F();
	}
};
/** @line 360 */
(e) => {
	if (w) {
		if (void 0 !== n && t() >= n) return void i();
		if (e) {
			let t = et.hasOwnProp(d, "xsrfHeaderName") && d.xsrfHeaderName;
			p.set(t, e);
		}
		R();
	}
};
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/axios.js
 * @license MIT
 */
/** @line 28 */
(function createInstance(defaultConfig) {
	const context = new Axios_default(defaultConfig);
	const instance = bind(Axios_default.prototype.request, context);
	utils_default.extend(instance, Axios_default.prototype, context, { allOwnKeys: true });
	utils_default.extend(instance, context, null, { allOwnKeys: true });
	instance.create = function create2(instanceConfig) {
		return createInstance(mergeConfig(defaultConfig, instanceConfig));
	};
	return instance;
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/cancel/CancelToken.js
 * @license MIT
 */
/** @line 13 */
({
	method(executor) {
		if (typeof executor !== "function") {
			throw new TypeError("executor must be a function.");
		}
		let resolvePromise;
		this.promise = new Promise(function promiseExecutor(resolve) {
			resolvePromise = resolve;
		});
		const token = this;
		this.promise.then((cancel) => {
			if (!token._listeners) return;
			let i = token._listeners.length;
			while (i-- > 0) {
				token._listeners[i](cancel);
			}
			token._listeners = null;
		});
		this.promise.then = (onfulfilled) => {
			let _resolve;
			const promise = new Promise((resolve) => {
				token.subscribe(resolve);
				_resolve = resolve;
			}).then(onfulfilled);
			promise.cancel = function reject() {
				token.unsubscribe(_resolve);
			};
			return promise;
		};
		executor(function cancel(message, config, request) {
			if (token.reason) {
				return;
			}
			token.reason = new CanceledError_default(message, config, request);
			resolvePromise(token.reason);
		});
	},
});
/** @line 13 */
({
	method(t) {
		if (typeof t != "function") throw new TypeError("executor must be a function.");
		let r;
		this.promise = new Promise(function (i) {
			r = i;
		});
		let n = this;
		(this.promise.then((o) => {
			if (!n._listeners) return;
			let i = n._listeners.length;
			for (; i-- > 0;) n._listeners[i](o);
			n._listeners = null;
		}),
			(this.promise.then = (o) => {
				let i,
					a = new Promise((c) => {
						(n.subscribe(c), (i = c));
					}).then(o);
				return (
					(a.cancel = function () {
						n.unsubscribe(i);
					}),
					a
				);
			}),
			t(function (i, a, c) {
				n.reason || ((n.reason = new X(i, a, c)), r(n.reason));
			}));
	},
});
/** @line 27 */
(cancel) => {
	if (!token._listeners) return;
	let i = token._listeners.length;
	while (i-- > 0) {
		token._listeners[i](cancel);
	}
	token._listeners = null;
};
/** @line 27 */
(o) => {
	if (!n._listeners) return;
	let i = n._listeners.length;
	for (; i-- > 0;) n._listeners[i](o);
	n._listeners = null;
};
/** @line 39 */
(onfulfilled) => {
	let _resolve;
	const promise = new Promise((resolve) => {
		token.subscribe(resolve);
		_resolve = resolve;
	}).then(onfulfilled);
	promise.cancel = function reject() {
		token.unsubscribe(_resolve);
	};
	return promise;
};
/** @line 39 */
(o) => {
	let i,
		a = new Promise((c) => {
			(n.subscribe(c), (i = c));
		}).then(o);
	return (
		(a.cancel = function () {
			n.unsubscribe(i);
		}),
		a
	);
};
/** @line 78 */
({
	method(listener) {
		if (this.reason) {
			listener(this.reason);
			return;
		}
		if (this._listeners) {
			this._listeners.push(listener);
		} else {
			this._listeners = [listener];
		}
	},
});
/** @line 78 */
({
	method(t) {
		if (this.reason) {
			t(this.reason);
			return;
		}
		this._listeners ? this._listeners.push(t) : (this._listeners = [t]);
	},
});
/** @line 95 */
({
	method(listener) {
		if (!this._listeners) {
			return;
		}
		const index = this._listeners.indexOf(listener);
		if (index !== -1) {
			this._listeners.splice(index, 1);
		}
	},
});
/** @line 95 */
({
	method(t) {
		if (!this._listeners) return;
		let r = this._listeners.indexOf(t);
		r !== -1 && this._listeners.splice(r, 1);
	},
});
/** @line 95 */
({
	method(e) {
		if (!this._listeners) return;
		let t = this._listeners.indexOf(e);
		-1 !== t && this._listeners.splice(t, 1);
	},
});
/** @line 105 */
({
	method() {
		const controller = new AbortController();
		const abort = (err) => {
			controller.abort(err);
		};
		this.subscribe(abort);
		controller.signal.unsubscribe = () => this.unsubscribe(abort);
		return controller.signal;
	},
});
/** @line 105 */
({
	method() {
		let t = new AbortController(),
			r = (n) => {
				t.abort(n);
			};
		return (this.subscribe(r), (t.signal.unsubscribe = () => this.unsubscribe(r)), t.signal);
	},
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/cancel/CanceledError.js
 * @license MIT
 */
/** @line 15 */
(class extends Object {
	constructor(message, config, request) {
		super(message == null ? "canceled" : message, AxiosError_default.ERR_CANCELED, config, request);
		this.name = "CanceledError";
		this.__CANCEL__ = true;
	}
});
/** @line 15 */
(class extends Object {
	constructor(e, t, r) {
		(super(null == e ? "canceled" : e, ew.ERR_CANCELED, t, r),
			(this.name = "CanceledError"),
			(this.__CANCEL__ = !0));
	}
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/core/Axios.js
 * @license MIT
 */
/** @line 23 */
(value) => {
	if (
		value == null ||
		utils_default.isPlainObject(value) ||
		value instanceof AxiosHeaders_default
	) {
		return true;
	}
	try {
		return (
			utils_default.isObject(value) &&
			utils_default.getSafeProp(value, Symbol.toStringTag) === "AxiosHeaders" &&
			[
				"toJSON",
				"set",
				"get",
				"has",
				"delete",
				"clear",
				"normalize",
				"concat",
				"toString",
				Symbol.iterator,
			].every((method) => utils_default.isFunction(utils_default.getSafeProp(value, method)))
		);
	} catch (e) {
		return false;
	}
};
/** @line 23 */
(e) => {
	if (e == null || s.isPlainObject(e) || e instanceof C) return !0;
	try {
		return (
			s.isObject(e) &&
			s.getSafeProp(e, Symbol.toStringTag) === "AxiosHeaders" &&
			[
				"toJSON",
				"set",
				"get",
				"has",
				"delete",
				"clear",
				"normalize",
				"concat",
				"toString",
				Symbol.iterator,
			].every((t) => s.isFunction(s.getSafeProp(e, t)))
		);
	} catch {
		return !1;
	}
};
/** @line 75 */
({
	async method(configOrUrl, config) {
		try {
			return await this._request(configOrUrl, config);
		} catch (err) {
			if (err instanceof Error) {
				try {
					let dummy = {};
					Error.captureStackTrace ? Error.captureStackTrace(dummy) : (dummy = new Error());
					const dummyStack = dummy.stack;
					let stack = "";
					if (typeof dummyStack === "string") {
						const firstNewlineIndex = dummyStack.indexOf("\n");
						stack = firstNewlineIndex === -1 ? "" : dummyStack.slice(firstNewlineIndex + 1);
					}
					if (!err.stack) {
						err.stack = stack;
					} else if (stack) {
						const firstNewlineIndex = stack.indexOf("\n");
						const secondNewlineIndex =
							firstNewlineIndex === -1 ? -1 : stack.indexOf("\n", firstNewlineIndex + 1);
						const duplicateCheckSuffix =
							secondNewlineIndex === -1 ? stack : stack.slice(secondNewlineIndex + 1);
						const currentStack = String(err.stack);
						const causeIndex = getCauseStackIndex(err, currentStack);
						const stackHead = causeIndex === -1 ? currentStack : currentStack.slice(0, causeIndex);
						const causeSection = causeIndex === -1 ? "" : currentStack.slice(causeIndex);
						if (!stackHead.endsWith(duplicateCheckSuffix)) {
							err.stack = stackHead + "\n" + stack + causeSection;
						}
					}
				} catch (e) {}
			}
			throw err;
		}
	},
});
/** @line 75 */
({
	async method(t, r) {
		try {
			return await this._request(t, r);
		} catch (n) {
			if (n instanceof Error)
				try {
					let o = {};
					Error.captureStackTrace ? Error.captureStackTrace(o) : (o = new Error());
					let i = o.stack,
						a = "";
					if (typeof i == "string") {
						let c = i.indexOf(`
`);
						a = c === -1 ? "" : i.slice(c + 1);
					}
					if (!n.stack) n.stack = a;
					else if (a) {
						let c = a.indexOf(`
`),
							l =
								c === -1
									? -1
									: a.indexOf(
											`
`,
											c + 1,
										),
							u = l === -1 ? a : a.slice(l + 1),
							d = String(n.stack),
							m = Rr(n, d),
							y = m === -1 ? d : d.slice(0, m),
							w = m === -1 ? "" : d.slice(m);
						y.endsWith(u) ||
							(n.stack =
								y +
								`
` +
								a +
								w);
					}
				} catch {}
			throw n;
		}
	},
});
/** @line 128 */
({
	method(configOrUrl, config) {
		if (typeof configOrUrl === "string") {
			config = config || {};
			config.url = configOrUrl;
		} else {
			config = configOrUrl || {};
		}
		config = mergeConfig(this.defaults, config);
		const { transitional: transitional2, paramsSerializer, headers } = config;
		if (transitional2 !== void 0) {
			validator_default.assertOptions(
				transitional2,
				{
					silentJSONParsing: validators2.transitional(validators2.boolean),
					forcedJSONParsing: validators2.transitional(validators2.boolean),
					clarifyTimeoutError: validators2.transitional(validators2.boolean),
					legacyInterceptorReqResOrdering: validators2.transitional(validators2.boolean),
					advertiseZstdAcceptEncoding: validators2.transitional(validators2.boolean),
					validateStatusUndefinedResolves: validators2.transitional(validators2.boolean),
					encodeBasicAuthUsername: validators2.transitional(validators2.boolean),
				},
				false,
			);
		}
		if (paramsSerializer != null) {
			if (utils_default.isFunction(paramsSerializer)) {
				config.paramsSerializer = {
					serialize: paramsSerializer,
				};
			} else {
				validator_default.assertOptions(
					paramsSerializer,
					{
						encode: validators2.function,
						serialize: validators2.function,
					},
					true,
				);
			}
		}
		if (config.allowAbsoluteUrls !== void 0) {
		} else if (
			utils_default.hasOwnProp(this.defaults, "allowAbsoluteUrls") &&
			this.defaults.allowAbsoluteUrls !== void 0
		) {
			config.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
		} else {
			config.allowAbsoluteUrls = true;
		}
		validator_default.assertOptions(
			config,
			{
				baseUrl: validators2.spelling("baseURL"),
				withXsrfToken: validators2.spelling("withXSRFToken"),
			},
			true,
		);
		config.method = (
			utils_default.getSafeProp(config, "method") ||
			utils_default.getSafeProp(this.defaults, "method") ||
			"get"
		).toLowerCase();
		const commonHeaders = utils_default.getSafeProp(headers, "common");
		const methodHeaders = utils_default.getSafeProp(headers, config.method);
		const contextHeaders =
			headers &&
			utils_default.merge(
				isHeadersBucket(commonHeaders) ? commonHeaders : void 0,
				isHeadersBucket(methodHeaders) ? methodHeaders : void 0,
			);
		headers &&
			utils_default.forEach(methodList_default.concat("common"), (method) => {
				if (isHeadersBucket(utils_default.getSafeProp(headers, method))) {
					delete headers[method];
				}
			});
		config.headers = AxiosHeaders_default.concat(contextHeaders, headers);
		const requestInterceptorChain = [];
		let synchronousRequestInterceptors = true;
		this.interceptors.request.forEach(function unshiftRequestInterceptors(interceptor) {
			if (typeof interceptor.runWhen === "function" && interceptor.runWhen(config) === false) {
				return;
			}
			synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
			const transitional3 = config.transitional || transitional_default;
			const legacyInterceptorReqResOrdering =
				transitional3 && transitional3.legacyInterceptorReqResOrdering;
			if (legacyInterceptorReqResOrdering) {
				requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
			} else {
				requestInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
			}
		});
		const responseInterceptorChain = [];
		this.interceptors.response.forEach(function pushResponseInterceptors(interceptor) {
			responseInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
		});
		let promise;
		let i = 0;
		let len;
		if (!synchronousRequestInterceptors) {
			const chain = [dispatchRequest.bind(this), void 0];
			chain.unshift(...requestInterceptorChain);
			chain.push(...responseInterceptorChain);
			len = chain.length;
			promise = Promise.resolve(config);
			while (i < len) {
				promise = promise.then(chain[i++], chain[i++]);
			}
			return promise;
		}
		len = requestInterceptorChain.length;
		let newConfig = config;
		while (i < len) {
			const onFulfilled = requestInterceptorChain[i++];
			const onRejected = requestInterceptorChain[i++];
			try {
				newConfig = onFulfilled ? onFulfilled(newConfig) : newConfig;
			} catch (error) {
				if (!onRejected) {
					promise = Promise.reject(error);
					break;
				}
				try {
					const rejectedResult = onRejected.call(this, error);
					if (utils_default.isThenable(rejectedResult)) {
						promise = Promise.resolve(rejectedResult).then(() =>
							dispatchRequest.call(this, newConfig),
						);
					}
				} catch (rejectedError) {
					promise = Promise.reject(rejectedError);
				}
				break;
			}
		}
		if (!promise) {
			try {
				promise = dispatchRequest.call(this, newConfig);
			} catch (error) {
				promise = Promise.reject(error);
			}
		}
		i = 0;
		len = responseInterceptorChain.length;
		while (i < len) {
			promise = promise.then(responseInterceptorChain[i++], responseInterceptorChain[i++]);
		}
		return promise;
	},
});
/** @line 128 */
({
	method(t, r) {
		(typeof t == "string" ? ((r = r || {}), (r.url = t)) : (r = t || {}),
			(r = J(this.defaults, r)));
		let { transitional: n, paramsSerializer: o, headers: i } = r;
		(n !== void 0 &&
			Ke.assertOptions(
				n,
				{
					silentJSONParsing: B.transitional(B.boolean),
					forcedJSONParsing: B.transitional(B.boolean),
					clarifyTimeoutError: B.transitional(B.boolean),
					legacyInterceptorReqResOrdering: B.transitional(B.boolean),
					advertiseZstdAcceptEncoding: B.transitional(B.boolean),
					validateStatusUndefinedResolves: B.transitional(B.boolean),
					encodeBasicAuthUsername: B.transitional(B.boolean),
				},
				!1,
			),
			o != null &&
				(s.isFunction(o)
					? (r.paramsSerializer = { serialize: o })
					: Ke.assertOptions(o, { encode: B.function, serialize: B.function }, !0)),
			r.allowAbsoluteUrls !== void 0 ||
				(s.hasOwnProp(this.defaults, "allowAbsoluteUrls") &&
				this.defaults.allowAbsoluteUrls !== void 0
					? (r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls)
					: (r.allowAbsoluteUrls = !0)),
			Ke.assertOptions(
				r,
				{ baseUrl: B.spelling("baseURL"), withXsrfToken: B.spelling("withXSRFToken") },
				!0,
			),
			(r.method = (
				s.getSafeProp(r, "method") ||
				s.getSafeProp(this.defaults, "method") ||
				"get"
			).toLowerCase()));
		let a = s.getSafeProp(i, "common"),
			c = s.getSafeProp(i, r.method),
			l = i && s.merge(Gt(a) ? a : void 0, Gt(c) ? c : void 0);
		(i &&
			s.forEach(at.concat("common"), (E) => {
				Gt(s.getSafeProp(i, E)) && delete i[E];
			}),
			(r.headers = C.concat(l, i)));
		let u = [],
			d = !0;
		this.interceptors.request.forEach(function (P) {
			if (typeof P.runWhen == "function" && P.runWhen(r) === !1) return;
			d = d && P.synchronous;
			let b = r.transitional || ge;
			b && b.legacyInterceptorReqResOrdering
				? u.unshift(P.fulfilled, P.rejected)
				: u.push(P.fulfilled, P.rejected);
		});
		let m = [];
		this.interceptors.response.forEach(function (P) {
			m.push(P.fulfilled, P.rejected);
		});
		let y,
			w = 0,
			O;
		if (!d) {
			let E = [Je.bind(this), void 0];
			for (E.unshift(...u), E.push(...m), O = E.length, y = Promise.resolve(r); w < O;)
				y = y.then(E[w++], E[w++]);
			return y;
		}
		O = u.length;
		let x = r;
		for (; w < O;) {
			let E = u[w++],
				P = u[w++];
			try {
				x = E ? E(x) : x;
			} catch (b) {
				if (!P) {
					y = Promise.reject(b);
					break;
				}
				try {
					let h = P.call(this, b);
					s.isThenable(h) && (y = Promise.resolve(h).then(() => Je.call(this, x)));
				} catch (h) {
					y = Promise.reject(h);
				}
				break;
			}
		}
		if (!y)
			try {
				y = Je.call(this, x);
			} catch (E) {
				y = Promise.reject(E);
			}
		for (w = 0, O = m.length; w < O;) y = y.then(m[w++], m[w++]);
		return y;
	},
});
/** @line 225 */
(function unshiftRequestInterceptors(interceptor) {
	if (typeof interceptor.runWhen === "function" && interceptor.runWhen(config) === false) {
		return;
	}
	synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
	const transitional3 = config.transitional || transitional_default;
	const legacyInterceptorReqResOrdering =
		transitional3 && transitional3.legacyInterceptorReqResOrdering;
	if (legacyInterceptorReqResOrdering) {
		requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
	} else {
		requestInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
	}
});
/** @line 225 */
(function (P) {
	if (typeof P.runWhen == "function" && P.runWhen(r) === !1) return;
	d = d && P.synchronous;
	let b = r.transitional || ge;
	b && b.legacyInterceptorReqResOrdering
		? u.unshift(P.fulfilled, P.rejected)
		: u.push(P.fulfilled, P.rejected);
});
/** @line 225 */
(function (e) {
	if ("function" == typeof e.runWhen && !1 === e.runWhen(t)) return;
	f = f && e.synchronous;
	let r = t.transitional || eL;
	r && r.legacyInterceptorReqResOrdering
		? c.unshift(e.fulfilled, e.rejected)
		: c.push(e.fulfilled, e.rejected);
});
/** @line 316 */
({
	method(config) {
		config = mergeConfig(this.defaults, config);
		assertValidRequestUrl(config, () =>
			adapters_default.getAdapter(config.adapter || defaults_default.adapter, config),
		);
		const fullPath = buildFullPath(config.baseURL, config.url, config.allowAbsoluteUrls, config);
		return buildURL(fullPath, config.params, config.paramsSerializer);
	},
});
/** @line 316 */
({
	method(t) {
		((t = J(this.defaults, t)), $e(t, () => te.getAdapter(t.adapter || se.adapter, t)));
		let r = Ve(t.baseURL, t.url, t.allowAbsoluteUrls, t);
		return Be(r, t.params, t.paramsSerializer);
	},
});
/** @line 327 */
(function forEachMethodNoData(method) {
	Axios.prototype[method] = async function (url, config) {
		return this.request(
			mergeConfig(config || {}, {
				method,
				url,
				data: config && utils_default.hasOwnProp(config, "data") ? config.data : void 0,
			}),
		);
	};
});
/** @line 329 */
(async function (url, config) {
	return this.request(
		mergeConfig(config || {}, {
			method,
			url,
			data: config && utils_default.hasOwnProp(config, "data") ? config.data : void 0,
		}),
	);
});
/** @line 340 */
(function forEachMethodWithData(method) {
	function generateHTTPMethod(isForm) {
		return async function httpMethod(url, data, config) {
			return this.request(
				mergeConfig(config || {}, {
					method,
					headers: isForm
						? {
								"Content-Type": "multipart/form-data",
							}
						: {},
					url,
					data,
				}),
			);
		};
	}
	Axios.prototype[method] = generateHTTPMethod();
	if (method !== "query") {
		Axios.prototype[method + "Form"] = generateHTTPMethod(true);
	}
});
/** @line 340 */
(function (t) {
	function r(n) {
		return async function (i, a, c) {
			return this.request(
				J(c || {}, {
					method: t,
					headers: n ? { "Content-Type": "multipart/form-data" } : {},
					url: i,
					data: a,
				}),
			);
		};
	}
	((xe.prototype[t] = r()), t !== "query" && (xe.prototype[t + "Form"] = r(!0)));
});
/** @line 340 */
(function (e) {
	function t(t) {
		return async function (r, n, o) {
			return this.request(
				tb(o || {}, {
					method: e,
					headers: t ? { "Content-Type": "multipart/form-data" } : {},
					url: r,
					data: n,
				}),
			);
		};
	}
	((t3.prototype[e] = t()), "query" !== e && (t3.prototype[e + "Form"] = t(!0)));
});
/** @line 341 */
(function generateHTTPMethod(isForm) {
	return async function httpMethod(url, data, config) {
		return this.request(
			mergeConfig(config || {}, {
				method,
				headers: isForm
					? {
							"Content-Type": "multipart/form-data",
						}
					: {},
				url,
				data,
			}),
		);
	};
});
/** @line 341 */
(function r(n) {
	return async function (i, a, c) {
		return this.request(
			J(c || {}, {
				method: t,
				headers: n ? { "Content-Type": "multipart/form-data" } : {},
				url: i,
				data: a,
			}),
		);
	};
});
/** @line 342 */
(async function httpMethod(url, data, config) {
	return this.request(
		mergeConfig(config || {}, {
			method,
			headers: isForm
				? {
						"Content-Type": "multipart/form-data",
					}
				: {},
			url,
			data,
		}),
	);
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/core/AxiosError.js
 * @license MIT
 */
/** @line 8 */
(function hasOwnOrPrototypeToJSON(source) {
	if (utils_default.hasOwnProp(source, "toJSON")) {
		return true;
	}
	let prototype2 = Object.getPrototypeOf(source);
	while (prototype2 && prototype2 !== Object.prototype) {
		if (utils_default.hasOwnProp(prototype2, "toJSON")) {
			return true;
		}
		prototype2 = Object.getPrototypeOf(prototype2);
	}
	return false;
});
/** @line 29 */
(function redactConfig(config, redactKeys) {
	const lowerKeys = new Set(redactKeys.map((k) => String(k).toLowerCase()));
	const seen = [];
	const visit = (source) => {
		if (source === null || typeof source !== "object") return source;
		if (utils_default.isBuffer(source)) return source;
		if (seen.indexOf(source) !== -1) return void 0;
		if (source instanceof AxiosHeaders_default) {
			source = source.toJSON();
		}
		seen.push(source);
		let result;
		if (utils_default.isArray(source)) {
			result = [];
			source.forEach((v, i) => {
				const reducedValue = visit(v);
				if (!utils_default.isUndefined(reducedValue)) {
					result[i] = reducedValue;
				}
			});
		} else {
			if (!utils_default.isPlainObject(source) && hasOwnOrPrototypeToJSON(source)) {
				seen.pop();
				return source;
			}
			result = /* @__PURE__ */ Object.create(null);
			for (const [key, value] of Object.entries(source)) {
				const reducedValue = lowerKeys.has(key.toLowerCase()) ? REDACTED : visit(value);
				if (!utils_default.isUndefined(reducedValue)) {
					result[key] = reducedValue;
				}
			}
		}
		seen.pop();
		return result;
	};
	return visit(config);
});
/** @line 29 */
(function _o(e, t) {
	let r = new Set(t.map((i) => String(i).toLowerCase())),
		n = [],
		o = (i) => {
			if (i === null || typeof i != "object" || s.isBuffer(i)) return i;
			if (n.indexOf(i) !== -1) return;
			(i instanceof C && (i = i.toJSON()), n.push(i));
			let a;
			if (s.isArray(i))
				((a = []),
					i.forEach((c, l) => {
						let u = o(c);
						s.isUndefined(u) || (a[l] = u);
					}));
			else {
				if (!s.isPlainObject(i) && Ao(i)) return (n.pop(), i);
				a = Object.create(null);
				for (let [c, l] of Object.entries(i)) {
					let u = r.has(c.toLowerCase()) ? Fe : o(l);
					s.isUndefined(u) || (a[c] = u);
				}
			}
			return (n.pop(), a);
		};
	return o(e);
});
/** @line 33 */
(source) => {
	if (source === null || typeof source !== "object") return source;
	if (utils_default.isBuffer(source)) return source;
	if (seen.indexOf(source) !== -1) return void 0;
	if (source instanceof AxiosHeaders_default) {
		source = source.toJSON();
	}
	seen.push(source);
	let result;
	if (utils_default.isArray(source)) {
		result = [];
		source.forEach((v, i) => {
			const reducedValue = visit(v);
			if (!utils_default.isUndefined(reducedValue)) {
				result[i] = reducedValue;
			}
		});
	} else {
		if (!utils_default.isPlainObject(source) && hasOwnOrPrototypeToJSON(source)) {
			seen.pop();
			return source;
		}
		result = /* @__PURE__ */ Object.create(null);
		for (const [key, value] of Object.entries(source)) {
			const reducedValue = lowerKeys.has(key.toLowerCase()) ? REDACTED : visit(value);
			if (!utils_default.isUndefined(reducedValue)) {
				result[key] = reducedValue;
			}
		}
	}
	seen.pop();
	return result;
};
/** @line 33 */
(i) => {
	if (i === null || typeof i != "object" || s.isBuffer(i)) return i;
	if (n.indexOf(i) !== -1) return;
	(i instanceof C && (i = i.toJSON()), n.push(i));
	let a;
	if (s.isArray(i))
		((a = []),
			i.forEach((c, l) => {
				let u = o(c);
				s.isUndefined(u) || (a[l] = u);
			}));
	else {
		if (!s.isPlainObject(i) && Ao(i)) return (n.pop(), i);
		a = Object.create(null);
		for (let [c, l] of Object.entries(i)) {
			let u = r.has(c.toLowerCase()) ? Fe : o(l);
			s.isUndefined(u) || (a[c] = u);
		}
	}
	return (n.pop(), a);
};
/** @line 83 */
(function aggregateErrorMessage(error) {
	const message = error.errors
		.map((entry) => {
			try {
				return entry && entry.message ? stringifySafely(entry.message) : stringifySafely(entry);
			} catch (err) {
				return "";
			}
		})
		.filter(Boolean)
		.join("; ");
	return message || error.name || "AggregateError";
});
/** @line 83 */
(function Po(e) {
	return (
		e.errors
			.map((r) => {
				try {
					return r && r.message ? Or(r.message) : Or(r);
				} catch {
					return "";
				}
			})
			.filter(Boolean)
			.join("; ") ||
		e.name ||
		"AggregateError"
	);
});
/** @line 105 */
(function getCauseStackIndex(error, stack) {
	const causeStack = utils_default.hasOwnProp(error, $causeStack) && error[$causeStack];
	return causeStack && stack.endsWith(causeStack) ? stack.length - causeStack.length : -1;
});
/** @line 129 */
(function appendCauseStack(target, source) {
	try {
		const sourceStack = source && source.stack;
		if (typeof sourceStack !== "string" || !sourceStack) {
			return;
		}
		const targetStack = target.stack;
		if (typeof targetStack !== "string" || !targetStack) {
			return;
		}
		const causeStack = CAUSED_BY_SEPARATOR + sourceStack;
		target.stack = targetStack + causeStack;
		Object.defineProperty(target, $causeStack, { __proto__: null, value: causeStack });
	} catch (e) {}
});
/** @line 129 */
(function Co(e, t) {
	try {
		let r = t && t.stack;
		if (typeof r != "string" || !r) return;
		let n = e.stack;
		if (typeof n != "string" || !n) return;
		let o = To + r;
		((e.stack = n + o), Object.defineProperty(e, St, { __proto__: null, value: o }));
	} catch {}
});
/** @line 154 */
({
	method(error, code, config, request, response, customProps) {
		let message = error.message;
		if (!message && utils_default.isArray(error.errors) && error.errors.length) {
			message = aggregateErrorMessage(error);
		}
		const axiosError = new _AxiosError(message, code || error.code, config, request, response);
		Object.defineProperty(axiosError, "cause", {
			__proto__: null,
			value: error,
			writable: true,
			enumerable: false,
			configurable: true,
		});
		axiosError.name = error.name;
		appendCauseStack(axiosError, error);
		if (error.status != null && axiosError.status == null) {
			axiosError.status = error.status;
		}
		customProps && Object.assign(axiosError, customProps);
		return axiosError;
	},
});
/** @line 154 */
({
	method(t, r, n, o, i, a) {
		let c = t.message;
		!c && s.isArray(t.errors) && t.errors.length && (c = Po(t));
		let l = new e(c, r || t.code, n, o, i);
		return (
			Object.defineProperty(l, "cause", {
				__proto__: null,
				value: t,
				writable: !0,
				enumerable: !1,
				configurable: !0,
			}),
			(l.name = t.name),
			Co(l, t),
			t.status != null && l.status == null && (l.status = t.status),
			a && Object.assign(l, a),
			l
		);
	},
});
/** @line 203 */
(class extends Object {
	constructor(message, code, config, request, response) {
		super(message);
		Object.defineProperty(this, "message", {
			// Null-proto descriptor so a polluted Object.prototype.get cannot turn
			// this data descriptor into an accessor descriptor on the way in.
			__proto__: null,
			value: message,
			enumerable: true,
			writable: true,
			configurable: true,
		});
		this.name = "AxiosError";
		this.isAxiosError = true;
		code && (this.code = code);
		config && (this.config = config);
		request && (this.request = request);
		if (response) {
			this.response = response;
			this.status = response.status;
		}
	}
});
/** @line 203 */
(class extends Object {
	constructor(t, r, n, o, i) {
		(super(t),
			Object.defineProperty(this, "message", {
				__proto__: null,
				value: t,
				enumerable: !0,
				writable: !0,
				configurable: !0,
			}),
			(this.name = "AxiosError"),
			(this.isAxiosError = !0),
			r && (this.code = r),
			n && (this.config = n),
			o && (this.request = o),
			i && ((this.response = i), (this.status = i.status)));
	}
});
/** @line 230 */
({
	method() {
		const config = this.config;
		const redactKeys =
			config && utils_default.hasOwnProp(config, "redact") ? config.redact : void 0;
		const serializedConfig =
			utils_default.isArray(redactKeys) && redactKeys.length > 0
				? redactConfig(config, redactKeys)
				: utils_default.toJSONObject(config);
		return {
			// Standard
			message: this.message,
			name: this.name,
			// Microsoft
			description: this.description,
			number: this.number,
			// Mozilla
			fileName: this.fileName,
			lineNumber: this.lineNumber,
			columnNumber: this.columnNumber,
			stack: this.stack,
			// Axios
			config: serializedConfig,
			code: this.code,
			status: this.status,
		};
	},
});
/** @line 230 */
({
	method() {
		let t = this.config,
			r = t && s.hasOwnProp(t, "redact") ? t.redact : void 0,
			n = s.isArray(r) && r.length > 0 ? _o(t, r) : s.toJSONObject(t);
		return {
			message: this.message,
			name: this.name,
			description: this.description,
			number: this.number,
			fileName: this.fileName,
			lineNumber: this.lineNumber,
			columnNumber: this.columnNumber,
			stack: this.stack,
			config: n,
			code: this.code,
			status: this.status,
		};
	},
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/core/AxiosHeaders.js
 * @license MIT
 */
/** @line 13 */
(function normalizeValue(value) {
	if (value === false || value == null) {
		return value;
	}
	return utils_default.isArray(value)
		? value.map(normalizeValue)
		: sanitizeHeaderValue(String(value));
});
/** @line 13 */
(function ot(e) {
	return e === !1 || e == null ? e : s.isArray(e) ? e.map(ot) : br(String(e));
});
/** @line 21 */
(function parseTokens(str) {
	const tokens = /* @__PURE__ */ Object.create(null);
	const tokensRE = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
	let match;
	while ((match = tokensRE.exec(str))) {
		tokens[match[1]] = match[2];
	}
	return tokens;
});
/** @line 21 */
(function wo(e) {
	let t = Object.create(null),
		r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g,
		n;
	for (; (n = r.exec(e));) t[n[1]] = n[2];
	return t;
});
/** @line 62 */
(function decodeQuotedString(value) {
	const last = value.length - 1;
	if (last < 1 || value.charCodeAt(0) !== 34 || value.charCodeAt(last) !== 34) {
		return value;
	}
	let decoded = "";
	for (let i = 1; i < last; i++) {
		const code = value.charCodeAt(i);
		if (code === 34) {
			return value;
		}
		if (code === 92) {
			i += 1;
			if (i >= last) {
				return value;
			}
		}
		decoded += value[i];
	}
	return decoded;
});
/** @line 62 */
(function go(e) {
	let t = e.length - 1;
	if (t < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(t) !== 34) return e;
	let r = "";
	for (let n = 1; n < t; n++) {
		let o = e.charCodeAt(n);
		if (o === 34 || (o === 92 && ((n += 1), n >= t))) return e;
		r += e[n];
	}
	return r;
});
/** @line 92 */
(function parseParameters(value) {
	const parameters = /* @__PURE__ */ Object.create(null);
	const str = String(value);
	let start = 0;
	let quoted = false;
	let escaped = false;
	function parseParameter(end) {
		const part = trimOWS(str.slice(start, end));
		const equals = part.indexOf("=");
		if (equals < 1) {
			return;
		}
		const name = trimOWS(part.slice(0, equals));
		if (!parameterNameRE.test(name)) {
			return;
		}
		const normalizedName = name.toLowerCase();
		if (
			normalizedName === "__proto__" ||
			normalizedName === "constructor" ||
			normalizedName === "prototype"
		) {
			return;
		}
		const parameterValue = trimOWS(part.slice(equals + 1));
		parameters[normalizedName] = decodeQuotedString(parameterValue);
	}
	for (let i = 0; i < str.length; i++) {
		const code = str.charCodeAt(i);
		if (quoted) {
			if (escaped) {
				escaped = false;
			} else if (code === 92) {
				escaped = true;
			} else if (code === 34) {
				quoted = false;
			}
		} else if (code === 34) {
			quoted = true;
		} else if (code === 44 || code === 59) {
			parseParameter(i);
			start = i + 1;
		}
	}
	parseParameter(str.length);
	return parameters;
});
/** @line 92 */
(function Eo(e) {
	let t = Object.create(null),
		r = String(e),
		n = 0,
		o = !1,
		i = !1;
	function a(c) {
		let l = Ot(r.slice(n, c)),
			u = l.indexOf("=");
		if (u < 1) return;
		let d = Ot(l.slice(0, u));
		if (!bo.test(d)) return;
		let m = d.toLowerCase();
		if (m === "__proto__" || m === "constructor" || m === "prototype") return;
		let y = Ot(l.slice(u + 1));
		t[m] = go(y);
	}
	for (let c = 0; c < r.length; c++) {
		let l = r.charCodeAt(c);
		o
			? i
				? (i = !1)
				: l === 92
					? (i = !0)
					: l === 34 && (o = !1)
			: l === 34
				? (o = !0)
				: (l === 44 || l === 59) && (a(c), (n = c + 1));
	}
	return (a(r.length), t);
});
/** @line 99 */
(function parseParameter(end) {
	const part = trimOWS(str.slice(start, end));
	const equals = part.indexOf("=");
	if (equals < 1) {
		return;
	}
	const name = trimOWS(part.slice(0, equals));
	if (!parameterNameRE.test(name)) {
		return;
	}
	const normalizedName = name.toLowerCase();
	if (
		normalizedName === "__proto__" ||
		normalizedName === "constructor" ||
		normalizedName === "prototype"
	) {
		return;
	}
	const parameterValue = trimOWS(part.slice(equals + 1));
	parameters[normalizedName] = decodeQuotedString(parameterValue);
});
/** @line 99 */
(function a(c) {
	let l = Ot(r.slice(n, c)),
		u = l.indexOf("=");
	if (u < 1) return;
	let d = Ot(l.slice(0, u));
	if (!bo.test(d)) return;
	let m = d.toLowerCase();
	if (m === "__proto__" || m === "constructor" || m === "prototype") return;
	let y = Ot(l.slice(u + 1));
	t[m] = go(y);
});
/** @line 99 */
(function a(e) {
	let o = ef(r.slice(n, e)),
		i = o.indexOf("=");
	if (i < 1) return;
	let a = ef(o.slice(0, i));
	if (!ec.test(a)) return;
	let s = a.toLowerCase();
	if ("__proto__" === s || "constructor" === s || "prototype" === s) return;
	let l = ef(o.slice(i + 1));
	t[s] = (function (e) {
		let t = e.length - 1;
		if (t < 1 || 34 !== e.charCodeAt(0) || 34 !== e.charCodeAt(t)) return e;
		let r = "";
		for (let n = 1; n < t; n++) {
			let o = e.charCodeAt(n);
			if (34 === o || (92 === o && (n += 1) >= t)) return e;
			r += e[n];
		}
		return r;
	})(l);
});
/** @line 166 */
(function matchHeaderValue(context, value, header, filter2, isHeaderNameFilter) {
	if (utils_default.isFunction(filter2)) {
		return filter2.call(context, value, header);
	}
	if (isHeaderNameFilter) {
		value = header;
	}
	if (!utils_default.isString(value)) return;
	if (utils_default.isString(filter2)) {
		return value.indexOf(filter2) !== -1;
	}
	if (utils_default.isRegExp(filter2)) {
		return filter2.test(value);
	}
});
/** @line 166 */
(function Rt(e, t, r, n, o) {
	if (s.isFunction(n)) return n.call(e, t, r);
	if ((o && (t = r), !!s.isString(t))) {
		if (s.isString(n)) return t.indexOf(n) !== -1;
		if (s.isRegExp(n)) return n.test(t);
	}
});
/** @line 166 */
(function eh(e, t, r, n, o) {
	if (et.isFunction(n)) return n.call(e, t, r);
	if ((o && (t = r), et.isString(t))) {
		if (et.isString(n)) return -1 !== t.indexOf(n);
		if (et.isRegExp(n)) return n.test(t);
	}
});
/** @line 195 */
(function buildAccessors(obj, header) {
	const accessorName = utils_default.toCamelCase(" " + header);
	["get", "set", "has"].forEach((methodName) => {
		Object.defineProperty(obj, methodName + accessorName, {
			// Null-proto descriptor so a polluted Object.prototype.get cannot turn
			// this data descriptor into an accessor descriptor on the way in.
			__proto__: null,
			value: function (arg1, arg2, arg3) {
				return this[methodName].call(this, header, arg1, arg2, arg3);
			},
			configurable: true,
		});
	});
});
/** @line 195 */
(function xo(e, t) {
	let r = s.toCamelCase(" " + t);
	["get", "set", "has"].forEach((n) => {
		Object.defineProperty(e, n + r, {
			__proto__: null,
			value: function (o, i, a) {
				return this[n].call(this, t, o, i, a);
			},
			configurable: !0,
		});
	});
});
/** @line 198 */
(methodName) => {
	Object.defineProperty(obj, methodName + accessorName, {
		// Null-proto descriptor so a polluted Object.prototype.get cannot turn
		// this data descriptor into an accessor descriptor on the way in.
		__proto__: null,
		value: function (arg1, arg2, arg3) {
			return this[methodName].call(this, header, arg1, arg2, arg3);
		},
		configurable: true,
	});
};
/** @line 198 */
(n) => {
	Object.defineProperty(e, n + r, {
		__proto__: null,
		value: function (o, i, a) {
			return this[n].call(this, t, o, i, a);
		},
		configurable: !0,
	});
};
/** @line 216 */
({
	method(header, valueOrRewrite, rewrite) {
		const self2 = this;
		function setHeader(_value, _header, _rewrite) {
			const lHeader = normalizeHeader(_header);
			if (!lHeader) {
				return;
			}
			const key = utils_default.findKey(self2, lHeader);
			if (
				!key ||
				self2[key] === void 0 ||
				_rewrite === true ||
				(_rewrite === void 0 && self2[key] !== false)
			) {
				self2[headerSlot(key || _header)] = normalizeValue(_value);
			}
		}
		const setHeaders = (headers, _rewrite) =>
			utils_default.forEach(headers, (_value, _header) => setHeader(_value, _header, _rewrite));
		if (utils_default.isPlainObject(header) || header instanceof this.constructor) {
			setHeaders(header, valueOrRewrite);
		} else if (
			utils_default.isString(header) &&
			(header = header.trim()) &&
			!isValidHeaderName(header)
		) {
			setHeaders(parseHeaders_default(header), valueOrRewrite);
		} else if (utils_default.isObject(header) && utils_default.isSafeIterable(header)) {
			let obj = /* @__PURE__ */ Object.create(null),
				dest,
				key;
			for (const entry of header) {
				if (!utils_default.isArray(entry)) {
					throw new TypeError("Object iterator must return a key-value pair");
				}
				key = entry[0];
				if (utils_default.hasOwnProp(obj, key)) {
					dest = obj[key];
					obj[key] = utils_default.isArray(dest) ? [...dest, entry[1]] : [dest, entry[1]];
				} else {
					obj[key] = entry[1];
				}
			}
			setHeaders(obj, valueOrRewrite);
		} else {
			header != null && setHeader(valueOrRewrite, header, rewrite);
		}
		return this;
	},
});
/** @line 216 */
({
	method(t, r, n) {
		let o = this;
		function i(c, l, u) {
			let d = Le(l);
			if (!d) return;
			let m = s.findKey(o, d);
			(!m || o[m] === void 0 || u === !0 || (u === void 0 && o[m] !== !1)) &&
				(o[Er(m || l)] = ot(c));
		}
		let a = (c, l) => s.forEach(c, (u, d) => i(u, d, l));
		if (s.isPlainObject(t) || t instanceof this.constructor) a(t, r);
		else if (s.isString(t) && (t = t.trim()) && !Oo(t)) a(wr(t), r);
		else if (s.isObject(t) && s.isSafeIterable(t)) {
			let c = Object.create(null),
				l,
				u;
			for (let d of t) {
				if (!s.isArray(d)) throw new TypeError("Object iterator must return a key-value pair");
				((u = d[0]),
					s.hasOwnProp(c, u)
						? ((l = c[u]), (c[u] = s.isArray(l) ? [...l, d[1]] : [l, d[1]]))
						: (c[u] = d[1]));
			}
			a(c, r);
		} else t != null && i(r, t, n);
		return this;
	},
});
/** @line 219 */
(function setHeader(_value, _header, _rewrite) {
	const lHeader = normalizeHeader(_header);
	if (!lHeader) {
		return;
	}
	const key = utils_default.findKey(self2, lHeader);
	if (
		!key ||
		self2[key] === void 0 ||
		_rewrite === true ||
		(_rewrite === void 0 && self2[key] !== false)
	) {
		self2[headerSlot(key || _header)] = normalizeValue(_value);
	}
});
/** @line 219 */
(function i(c, l, u) {
	let d = Le(l);
	if (!d) return;
	let m = s.findKey(o, d);
	(!m || o[m] === void 0 || u === !0 || (u === void 0 && o[m] !== !1)) && (o[Er(m || l)] = ot(c));
});
/** @line 219 */
(function o(e, t, r) {
	let o = el(t);
	if (!o) return;
	let i = et.findKey(n, o);
	(i && void 0 !== n[i] && !0 !== r && (void 0 !== r || !1 === n[i])) || (n[ed(i || t)] = eu(e));
});
/** @line 272 */
({
	method(header, parser) {
		header = normalizeHeader(header);
		if (header) {
			const key = utils_default.findKey(this, header);
			if (key) {
				const value = this[key];
				if (!parser) {
					return value;
				}
				if (parser === true) {
					return parseTokens(value);
				}
				if (utils_default.isFunction(parser)) {
					return parser.call(this, value, key);
				}
				if (utils_default.isRegExp(parser)) {
					return parser.exec(value);
				}
				throw new TypeError("parser must be boolean|regexp|function");
			}
		}
	},
});
/** @line 272 */
({
	method(t, r) {
		if (((t = Le(t)), t)) {
			let n = s.findKey(this, t);
			if (n) {
				let o = this[n];
				if (!r) return o;
				if (r === !0) return wo(o);
				if (s.isFunction(r)) return r.call(this, o, n);
				if (s.isRegExp(r)) return r.exec(o);
				throw new TypeError("parser must be boolean|regexp|function");
			}
		}
	},
});
/** @line 302 */
({
	method(header, matcher) {
		header = normalizeHeader(header);
		if (header) {
			const key = utils_default.findKey(this, header);
			return !!(
				key &&
				this[key] !== void 0 &&
				(!matcher || matchHeaderValue(this, this[key], key, matcher))
			);
		}
		return false;
	},
});
/** @line 302 */
({
	method(t, r) {
		if (((t = Le(t)), t)) {
			let n = s.findKey(this, t);
			return !!(n && this[n] !== void 0 && (!r || Rt(this, this[n], n, r)));
		}
		return !1;
	},
});
/** @line 302 */
({
	method(e, t) {
		if ((e = el(e))) {
			let r = et.findKey(this, e);
			return !!(r && void 0 !== this[r] && (!t || eh(this, this[r], r, t)));
		}
		return !1;
	},
});
/** @line 318 */
({
	method(header, matcher) {
		const self2 = this;
		let deleted = false;
		function deleteHeader(_header) {
			_header = normalizeHeader(_header);
			if (_header) {
				const key = utils_default.findKey(self2, _header);
				if (key && (!matcher || matchHeaderValue(self2, self2[key], key, matcher))) {
					delete self2[key];
					deleted = true;
				}
			}
		}
		if (utils_default.isArray(header)) {
			header.forEach(deleteHeader);
		} else {
			deleteHeader(header);
		}
		return deleted;
	},
});
/** @line 318 */
({
	method(t, r) {
		let n = this,
			o = !1;
		function i(a) {
			if (((a = Le(a)), a)) {
				let c = s.findKey(n, a);
				c && (!r || Rt(n, n[c], c, r)) && (delete n[c], (o = !0));
			}
		}
		return (s.isArray(t) ? t.forEach(i) : i(t), o);
	},
});
/** @line 318 */
({
	method(e, t) {
		let r = this,
			n = !1;
		function o(e) {
			if ((e = el(e))) {
				let o = et.findKey(r, e);
				o && (!t || eh(r, r[o], o, t)) && (delete r[o], (n = !0));
			}
		}
		return (et.isArray(e) ? e.forEach(o) : o(e), n);
	},
});
/** @line 322 */
(function deleteHeader(_header) {
	_header = normalizeHeader(_header);
	if (_header) {
		const key = utils_default.findKey(self2, _header);
		if (key && (!matcher || matchHeaderValue(self2, self2[key], key, matcher))) {
			delete self2[key];
			deleted = true;
		}
	}
});
/** @line 322 */
(function i(a) {
	if (((a = Le(a)), a)) {
		let c = s.findKey(n, a);
		c && (!r || Rt(n, n[c], c, r)) && (delete n[c], (o = !0));
	}
});
/** @line 322 */
(function o(e) {
	if ((e = el(e))) {
		let o = et.findKey(r, e);
		o && (!t || eh(r, r[o], o, t)) && (delete r[o], (n = !0));
	}
});
/** @line 345 */
({
	method(matcher) {
		const keys = Object.keys(this);
		let i = keys.length;
		let deleted = false;
		while (i--) {
			const key = keys[i];
			if (!matcher || matchHeaderValue(this, this[key], key, matcher, true)) {
				delete this[key];
				deleted = true;
			}
		}
		return deleted;
	},
});
/** @line 345 */
({
	method(t) {
		let r = Object.keys(this),
			n = r.length,
			o = !1;
		for (; n--;) {
			let i = r[n];
			(!t || Rt(this, this[i], i, t, !0)) && (delete this[i], (o = !0));
		}
		return o;
	},
});
/** @line 361 */
({
	method(format) {
		const self2 = this;
		const headers = /* @__PURE__ */ Object.create(null);
		utils_default.forEach(this, (value, header) => {
			const key = utils_default.findKey(headers, header);
			if (key) {
				self2[key] = normalizeValue(value);
				delete self2[header];
				return;
			}
			const normalized = headerSlot(format ? formatHeader(header) : String(header).trim());
			if (normalized !== header) {
				delete self2[header];
			}
			self2[normalized] = normalizeValue(value);
			headers[normalized] = true;
		});
		return this;
	},
});
/** @line 361 */
({
	method(t) {
		let r = this,
			n = Object.create(null);
		return (
			s.forEach(this, (o, i) => {
				let a = s.findKey(n, i);
				if (a) {
					((r[a] = ot(o)), delete r[i]);
					return;
				}
				let c = Er(t ? So(i) : String(i).trim());
				(c !== i && delete r[i], (r[c] = ot(o)), (n[c] = !0));
			}),
			this
		);
	},
});
/** @line 365 */
(value, header) => {
	const key = utils_default.findKey(headers, header);
	if (key) {
		self2[key] = normalizeValue(value);
		delete self2[header];
		return;
	}
	const normalized = headerSlot(format ? formatHeader(header) : String(header).trim());
	if (normalized !== header) {
		delete self2[header];
	}
	self2[normalized] = normalizeValue(value);
	headers[normalized] = true;
};
/** @line 365 */
(o, i) => {
	let a = s.findKey(n, i);
	if (a) {
		((r[a] = ot(o)), delete r[i]);
		return;
	}
	let c = Er(t ? So(i) : String(i).trim());
	(c !== i && delete r[i], (r[c] = ot(o)), (n[c] = !0));
};
/** @line 365 */
(n, o) => {
	let i = et.findKey(r, o);
	if (i) {
		((t[i] = eu(n)), delete t[o]);
		return;
	}
	let a = ed(
		e
			? o
					.trim()
					.toLowerCase()
					.replace(/([a-z\d])(\w*)/g, (e, t, r) => t.toUpperCase() + r)
			: String(o).trim(),
	);
	(a !== o && delete t[o], (t[a] = eu(n)), (r[a] = !0));
};
/** @line 392 */
({
	method(asStrings) {
		const obj = /* @__PURE__ */ Object.create(null);
		utils_default.forEach(this, (value, header) => {
			value != null &&
				value !== false &&
				(obj[header] = asStrings && utils_default.isArray(value) ? value.join(", ") : value);
		});
		return obj;
	},
});
/** @line 392 */
({
	method(t) {
		let r = Object.create(null);
		return (
			s.forEach(this, (n, o) => {
				n != null && n !== !1 && (r[o] = t && s.isArray(n) ? n.join(", ") : n);
			}),
			r
		);
	},
});
/** @line 392 */
({
	method(e) {
		let t = Object.create(null);
		return (
			et.forEach(this, (r, n) => {
				null != r && !1 !== r && (t[n] = e && et.isArray(r) ? r.join(", ") : r);
			}),
			t
		);
	},
});
/** @line 395 */
(value, header) => {
	value != null &&
		value !== false &&
		(obj[header] = asStrings && utils_default.isArray(value) ? value.join(", ") : value);
};
/** @line 395 */
(n, o) => {
	n != null && n !== !1 && (r[o] = t && s.isArray(n) ? n.join(", ") : n);
};
/** @line 395 */
(r, n) => {
	null != r && !1 !== r && (t[n] = e && et.isArray(r) ? r.join(", ") : r);
};
/** @line 414 */
({
	method() {
		const value = this.get("set-cookie");
		return utils_default.isArray(value) ? value : value == null || value === false ? [] : [value];
	},
});
/** @line 414 */
({
	method() {
		let t = this.get("set-cookie");
		return s.isArray(t) ? t : t == null || t === !1 ? [] : [t];
	},
});
/** @line 414 */
({
	method() {
		let e = this.get("set-cookie");
		return et.isArray(e) ? e : null == e || !1 === e ? [] : [e];
	},
});
/** @line 439 */
({
	method(header) {
		const internals =
			(this[$internals] =
			this[$internals] =
				{
					accessors: {},
				});
		const accessors = internals.accessors;
		const prototype2 = this.prototype;
		function defineAccessor(_header) {
			const lHeader = normalizeHeader(_header);
			if (!accessors[lHeader]) {
				buildAccessors(prototype2, _header);
				accessors[lHeader] = true;
			}
		}
		utils_default.isArray(header) ? header.forEach(defineAccessor) : defineAccessor(header);
		return this;
	},
});
/** @line 439 */
({
	method(t) {
		let n = (this[gr] = this[gr] = { accessors: {} }).accessors,
			o = this.prototype;
		function i(a) {
			let c = Le(a);
			n[c] || (xo(o, a), (n[c] = !0));
		}
		return (s.isArray(t) ? t.forEach(i) : i(t), this);
	},
});
/** @line 450 */
(function defineAccessor(_header) {
	const lHeader = normalizeHeader(_header);
	if (!accessors[lHeader]) {
		buildAccessors(prototype2, _header);
		accessors[lHeader] = true;
	}
});
/** @line 450 */
(function n(e) {
	let n = el(e);
	if (!t[n]) {
		let o;
		((o = et.toCamelCase(" " + e)),
			["get", "set", "has"].forEach((t) => {
				Object.defineProperty(r, t + o, {
					__proto__: null,
					value: function (r, n, o) {
						return this[t].call(this, e, r, n, o);
					},
					configurable: !0,
				});
			}),
			(t[n] = !0));
	}
});
/** @line 476 */
({ value }, key) => {
	let mapped = key[0].toUpperCase() + key.slice(1);
	return {
		get: () => value,
		set(headerValue) {
			this[mapped] = headerValue;
		},
	};
};
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/core/InterceptorManager.js
 * @license MIT
 */
/** @line 26 */
(function normalizeHandlerId(id) {
	if (typeof id === "string" && id !== "" && String(Number(id)) === id) {
		return Number(id);
	}
	return id;
});
/** @line 34 */
(function syncHandlerEntries(manager, internals) {
	const handlers = manager.handlers;
	const length = countHandlers(handlers);
	if (handlers !== internals.handlersRef) {
		internals.handlersRef = handlers;
		internals.handlerEntries.clear();
	} else if (length !== internals.handlersLength) {
		if (!length) {
			internals.handlerEntries.clear();
		} else {
			internals.handlerEntries.forEach(function removeStaleEntry(entry, id) {
				if (handlers[entry.index] !== entry.handler) {
					internals.handlerEntries.delete(id);
				}
			});
		}
	}
	internals.handlersLength = length;
});
/** @line 34 */
(function ke(e, t) {
	let r = e.handlers,
		n = Tr(r);
	(r !== t.handlersRef
		? ((t.handlersRef = r), t.handlerEntries.clear())
		: n !== t.handlersLength &&
			(n
				? t.handlerEntries.forEach(function (i, a) {
						r[i.index] !== i.handler && t.handlerEntries.delete(a);
					})
				: t.handlerEntries.clear()),
		(t.handlersLength = n));
});
/** @line 57 */
({
	method() {
		this.handlers = [];
		this[$internals2] = {
			handlersRef: this.handlers,
			handlersLength: this.handlers.length,
			handlerEntries: /* @__PURE__ */ new Map(),
			iterationDepth: 0,
			nextId: 0,
		};
	},
});
/** @line 57 */
({
	method() {
		((this.handlers = []),
			(this[je] = {
				handlersRef: this.handlers,
				handlersLength: this.handlers.length,
				handlerEntries: new Map(),
				iterationDepth: 0,
				nextId: 0,
			}));
	},
});
/** @line 77 */
({
	method(fulfilled, rejected, options) {
		const handler = {
			fulfilled,
			rejected,
			// Options from a class or template object are read as usual; a value
			// only inherited from Object.prototype is ignored.
			synchronous:
				options && utils_default.hasOwnInPrototypeChain(options, "synchronous")
					? options.synchronous
					: false,
			runWhen:
				options && utils_default.hasOwnInPrototypeChain(options, "runWhen")
					? options.runWhen
					: null,
		};
		const internals = this[$internals2];
		if (this.handlers == null) {
			this.handlers = [];
		}
		syncHandlerEntries(this, internals);
		const id = internals.nextId++;
		this.handlers.push(handler);
		internals.handlerEntries.set(id, {
			handler,
			index: this.handlers.length - 1,
		});
		internals.handlersLength = this.handlers.length;
		return id;
	},
});
/** @line 77 */
({
	method(t, r, n) {
		let o = {
				fulfilled: t,
				rejected: r,
				synchronous: n && s.hasOwnInPrototypeChain(n, "synchronous") ? n.synchronous : !1,
				runWhen: n && s.hasOwnInPrototypeChain(n, "runWhen") ? n.runWhen : null,
			},
			i = this[je];
		(this.handlers == null && (this.handlers = []), ke(this, i));
		let a = i.nextId++;
		return (
			this.handlers.push(o),
			i.handlerEntries.set(a, { handler: o, index: this.handlers.length - 1 }),
			(i.handlersLength = this.handlers.length),
			a
		);
	},
});
/** @line 77 */
({
	method(e, t, r) {
		let n = {
				fulfilled: e,
				rejected: t,
				synchronous: !!(r && et.hasOwnInPrototypeChain(r, "synchronous")) && r.synchronous,
				runWhen: r && et.hasOwnInPrototypeChain(r, "runWhen") ? r.runWhen : null,
			},
			o = this[eT];
		(null == this.handlers && (this.handlers = []), eU(this, o));
		let i = o.nextId++;
		return (
			this.handlers.push(n),
			o.handlerEntries.set(i, { handler: n, index: this.handlers.length - 1 }),
			(o.handlersLength = this.handlers.length),
			i
		);
	},
});
/** @line 116 */
({
	method(id) {
		const internals = this[$internals2];
		syncHandlerEntries(this, internals);
		const handlerId = normalizeHandlerId(id);
		const entry = internals.handlerEntries.get(handlerId);
		if (entry) {
			internals.handlerEntries.delete(handlerId);
			if (this.handlers[entry.index] !== entry.handler) {
				return;
			}
			this.handlers[entry.index] = null;
			if (!internals.iterationDepth) {
				trimHandlers(this.handlers);
				internals.handlersLength = this.handlers.length;
			}
		}
	},
});
/** @line 116 */
({
	method(t) {
		let r = this[je];
		ke(this, r);
		let n = Fo(t),
			o = r.handlerEntries.get(n);
		if (o) {
			if ((r.handlerEntries.delete(n), this.handlers[o.index] !== o.handler)) return;
			((this.handlers[o.index] = null),
				r.iterationDepth || (Pr(this.handlers), (r.handlersLength = this.handlers.length)));
		}
	},
});
/** @line 164 */
({
	method(fn) {
		const internals = this[$internals2];
		syncHandlerEntries(this, internals);
		internals.iterationDepth++;
		try {
			utils_default.forEach(this.handlers, function forEachHandler(h) {
				if (h !== null) {
					fn(h);
				}
			});
		} finally {
			if (!--internals.iterationDepth) {
				syncHandlerEntries(this, internals);
				trimHandlers(this.handlers);
				internals.handlersLength = countHandlers(this.handlers);
			}
		}
	},
});
/** @line 164 */
({
	method(t) {
		let r = this[je];
		(ke(this, r), r.iterationDepth++);
		try {
			s.forEach(this.handlers, function (o) {
				o !== null && t(o);
			});
		} finally {
			--r.iterationDepth ||
				(ke(this, r), Pr(this.handlers), (r.handlersLength = Tr(this.handlers)));
		}
	},
});
/** @line 164 */
({
	method(e) {
		let t = this[eT];
		(eU(this, t), t.iterationDepth++);
		try {
			et.forEach(this.handlers, function (t) {
				null !== t && e(t);
			});
		} finally {
			--t.iterationDepth ||
				(eU(this, t), ex(this.handlers), (t.handlersLength = eN(this.handlers)));
		}
	},
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/core/assertParamsAcyclic.js
 * @license MIT
 */
/** @line 6 */
(function Ht(e) {
	let t = [{ value: e }],
		r = new WeakSet(),
		n = new WeakSet();
	for (; t.length;) {
		let { value: o, done: i } = t.pop();
		if (!s.isPlainObject(o) && !s.isArray(o)) continue;
		if (i) {
			r.delete(o);
			continue;
		}
		if (r.has(o)) throw new p("Circular reference detected in params", p.ERR_BAD_OPTION_VALUE);
		if (n.has(o)) continue;
		(n.add(o), r.add(o), t.push({ value: o, done: !0 }));
		let a = Object.keys(o);
		(Object.getOwnPropertySymbols &&
			Object.getOwnPropertyDescriptor &&
			Object.getOwnPropertySymbols(o).forEach((c) => {
				let l = Object.getOwnPropertyDescriptor(o, c);
				l && l.enumerable && a.push(c);
			}),
			a.forEach((c) => {
				if (c === "__proto__" || c === "constructor" || c === "prototype") {
					let l = Object.getOwnPropertyDescriptor(o, c);
					l && s.hasOwnProp(l, "value") && t.push({ value: l.value });
				} else t.push({ value: o[c] });
			}));
	}
});
/** @line 38 */
(key) => {
	if (key === "__proto__" || key === "constructor" || key === "prototype") {
		const descriptor = Object.getOwnPropertyDescriptor(value, key);
		if (descriptor && utils_default.hasOwnProp(descriptor, "value")) {
			pending.push({ value: descriptor.value });
		}
	} else {
		pending.push({ value: value[key] });
	}
};
/** @line 38 */
(c) => {
	if (c === "__proto__" || c === "constructor" || c === "prototype") {
		let l = Object.getOwnPropertyDescriptor(o, c);
		l && s.hasOwnProp(l, "value") && t.push({ value: l.value });
	} else t.push({ value: o[c] });
};
/** @line 38 */
(r) => {
	if ("__proto__" === r || "constructor" === r || "prototype" === r) {
		let n = Object.getOwnPropertyDescriptor(e, r);
		n && et.hasOwnProp(n, "value") && t.push({ value: n.value });
	} else t.push({ value: e[r] });
};
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/core/assertValidRequestUrl.js
 * @license MIT
 */
/** @line 33 */
(function $e(e, t) {
	let r = s.getSafeProp(e, "url");
	if (r != null || s.getSafeProp(e, "baseURL")) return;
	let n = t(),
		o = te.adapters.http;
	if (!(o && n === o && s.getSafeProp(e, "socketPath")) && te.isBuiltinAdapter(n))
		throw new p(
			`Invalid URL: url cannot be ${r === null ? "null" : "undefined"} when baseURL is not set`,
			p.ERR_INVALID_URL,
			e,
		);
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/core/buildFullPath.js
 * @license MIT
 */
/** @line 18 */
(function redactFragment(fragment) {
	if (!fragment) {
		return fragment;
	}
	return fragment.replace(/(^|&)([^=&]*=)?[^&]+/g, (match, separator, parameterName = "") => {
		return `${separator}${parameterName}${REDACTED}`;
	});
});
/** @line 28 */
(function redactSensitiveURLParts(url) {
	const redactedURL = url.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${REDACTED}@`);
	const fragmentIndex = redactedURL.indexOf("#");
	const urlWithoutFragment =
		fragmentIndex === -1 ? redactedURL : redactedURL.slice(0, fragmentIndex);
	const redactedURLWithoutFragment = urlWithoutFragment.replace(
		/([?&][^=&#]*=)[^&#]*/g,
		`$1${REDACTED}`,
	);
	if (fragmentIndex === -1) {
		return redactedURLWithoutFragment;
	}
	return `${redactedURLWithoutFragment}#${redactFragment(redactedURL.slice(fragmentIndex + 1))}`;
});
/** @line 28 */
(function Ko(e) {
	let t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${Fe}@`),
		r = t.indexOf("#"),
		o = (r === -1 ? t : t.slice(0, r)).replace(/([?&][^=&#]*=)[^&#]*/g, `$1${Fe}`);
	return r === -1 ? o : `${o}#${Jo(t.slice(r + 1))}`;
});
/** @line 45 */
(function assertValidHttpProtocolURL(url, config) {
	if (typeof url === "string") {
		const normalizedURL = normalizeURLForProtocolCheck(url);
		if (malformedHttpProtocol.test(normalizedURL)) {
			throw new AxiosError_default(
				`Invalid URL ${JSON.stringify(redactSensitiveURLParts(normalizedURL))}: missing "//" after protocol`,
				AxiosError_default.ERR_INVALID_URL,
				config,
			);
		}
	}
});
/** @line 45 */
(function Mr(e, t) {
	if (typeof e == "string") {
		let r = Me(e);
		if ($o.test(r))
			throw new p(
				`Invalid URL ${JSON.stringify(Ko(r))}: missing "//" after protocol`,
				p.ERR_INVALID_URL,
				t,
			);
	}
});
/** @line 45 */
(function ti(e, t) {
	if ("string" == typeof e) {
		let n = e3(e);
		if (to.test(n)) {
			var r;
			let e, o, i;
			throw new ew(
				`Invalid URL ${JSON.stringify(((i = (-1 === (o = (e = n.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${em}@`)).indexOf("#")) ? e : e.slice(0, o)).replace(/([?&][^=&#]*=)[^&#]*/g, `$1${em}`)), -1 === o ? i : `${i}#${!(r = e.slice(o + 1)) ? r : r.replace(/(^|&)([^=&]*=)?[^&]+/g, (e, t, r = "") => `${t}${r}${em}`)}`))}: missing "//" after protocol`,
				ew.ERR_INVALID_URL,
				t,
			);
		}
	}
});
/** @line 68 */
(function Ve(e, t, r, n) {
	Mr(t, n);
	let o = !kt(t);
	return e && (o || r === !1) ? (Mr(e, n), It(e, t)) : t;
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/core/createMultipartBody.js
 * @license MIT
 */
/** @line 6 */
(function $t(e, t, r, n, o) {
	if (!s.isFunction(t)) throw new p("Blob is not supported", p.ERR_NOT_SUPPORT);
	if (o === void 0)
		if (s.isFunction(_.generateString)) o = "axios-" + _.generateString(36, "0123456789abcdef");
		else {
			let i = s.global.crypto;
			if (!i || !s.isFunction(i.getRandomValues))
				throw new p("Random byte generation is not supported", p.ERR_NOT_SUPPORT);
			let a = new Uint8Array(18);
			(i.getRandomValues(a),
				(o = "axios-" + Array.from(a, (c) => ("0" + c.toString(16)).slice(-2)).join("")));
		}
	try {
		return Wt(e, t, r, n, o);
	} catch (i) {
		if (i instanceof me) {
			let a = i.reason === "boundary" ? p.ERR_BAD_OPTION_VALUE : p.ERR_BAD_REQUEST;
			throw new p(i.message, a);
		}
		throw i;
	}
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/core/dispatchRequest.js
 * @license MIT
 */
/** @line 67 */
(function Je(e) {
	let t = s.toSafeFlatObject(e);
	(Xt(t),
		(t.headers = C.from(s.getSafeProp(t, "headers"))),
		(t.data = Ie.call(t, t.transformRequest)),
		["post", "put", "patch"].indexOf(t.method) !== -1 &&
			t.headers.setContentType("application/x-www-form-urlencoded", !1));
	let r = te.getAdapter(t.adapter || se.adapter, t);
	$e(t, () => r);
	let n = Ss(),
		o = n();
	return r(t).then(
		function (a) {
			(Xt(t), (a.duration = an(n, o)), (t.response = a));
			try {
				a.data = Ie.call(t, t.transformResponse, a);
			} finally {
				delete t.response;
			}
			return ((a.headers = C.from(a.headers)), a);
		},
		function (a) {
			if (!He(a) && (Xt(t), a && a.response)) {
				((a.response.duration = an(n, o)), (t.response = a.response));
				try {
					a.response.data = Ie.call(t, t.transformResponse, a.response);
				} finally {
					delete t.response;
				}
				a.response.headers = C.from(a.response.headers);
			}
			return Promise.reject(a);
		},
	);
});
/** @line 93 */
(function onAdapterResolution(response) {
	throwIfCancellationRequested(config);
	response.duration = elapsedSince(now, start);
	config.response = response;
	try {
		response.data = transformData.call(config, config.transformResponse, response);
	} finally {
		delete config.response;
	}
	response.headers = AxiosHeaders_default.from(response.headers);
	return response;
});
/** @line 112 */
(function onAdapterRejection(reason) {
	if (!isCancel(reason)) {
		throwIfCancellationRequested(config);
		if (reason && reason.response) {
			reason.response.duration = elapsedSince(now, start);
			config.response = reason.response;
			try {
				reason.response.data = transformData.call(
					config,
					config.transformResponse,
					reason.response,
				);
			} finally {
				delete config.response;
			}
			reason.response.headers = AxiosHeaders_default.from(reason.response.headers);
		}
	}
	return Promise.reject(reason);
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/core/mergeConfig.js
 * @license MIT
 */
/** @line 9 */
(thing) => {
	if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) {
		return Object.keys(thing).concat(
			Object.getOwnPropertySymbols(thing).filter((symbol) => {
				const descriptor = Object.getOwnPropertyDescriptor(thing, symbol);
				return descriptor && descriptor.enumerable;
			}),
		);
	}
	return Object.keys(thing);
};
/** @line 9 */
(e) =>
	Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor
		? Object.keys(e).concat(
				Object.getOwnPropertySymbols(e).filter((t) => {
					let r = Object.getOwnPropertyDescriptor(e, t);
					return r && r.enumerable;
				}),
			)
		: Object.keys(e);
/** @line 23 */
(function mergeParams(a, b) {
	const pending = [];
	const copies = /* @__PURE__ */ new WeakMap();
	const empty = {};
	function copy(target, source) {
		if (!utils_default.isPlainObject(source)) {
			return utils_default.isArray(source) ? source.slice() : source;
		}
		const base = utils_default.isPlainObject(target) ? target : empty;
		let bases = copies.get(source);
		if (!bases) {
			bases = /* @__PURE__ */ new WeakMap();
			copies.set(source, bases);
		}
		if (bases.has(base)) return bases.get(base);
		const result2 = {};
		bases.set(base, result2);
		pending.push({ base, source, result: result2 });
		return result2;
	}
	const result = utils_default.isUndefined(b) ? copy(void 0, a) : copy(a, b);
	while (pending.length) {
		const { base, source, result: target } = pending.pop();
		const baseKeys = new Set(ownEnumerableKeys(base));
		const sourceKeys = new Set(ownEnumerableKeys(source));
		const keys = /* @__PURE__ */ new Set([...baseKeys, ...sourceKeys]);
		keys.forEach((key) => {
			if (key === "__proto__" || key === "constructor" || key === "prototype") return;
			const hasSource = sourceKeys.has(key);
			const value = hasSource ? source[key] : void 0;
			const previous =
				(!hasSource || utils_default.isPlainObject(value)) && baseKeys.has(key)
					? base[key]
					: void 0;
			target[key] = hasSource ? copy(previous, value) : copy(void 0, previous);
		});
	}
	assertParamsAcyclic(result);
	return result;
});
/** @line 23 */
(function Xo(e, t) {
	let r = [],
		n = new WeakMap(),
		o = {};
	function i(c, l) {
		if (!s.isPlainObject(l)) return s.isArray(l) ? l.slice() : l;
		let u = s.isPlainObject(c) ? c : o,
			d = n.get(l);
		if ((d || ((d = new WeakMap()), n.set(l, d)), d.has(u))) return d.get(u);
		let m = {};
		return (d.set(u, m), r.push({ base: u, source: l, result: m }), m);
	}
	let a = s.isUndefined(t) ? i(void 0, e) : i(e, t);
	for (; r.length;) {
		let { base: c, source: l, result: u } = r.pop(),
			d = new Set(Mt(c)),
			m = new Set(Mt(l));
		new Set([...d, ...m]).forEach((w) => {
			if (w === "__proto__" || w === "constructor" || w === "prototype") return;
			let O = m.has(w),
				x = O ? l[w] : void 0,
				E = (!O || s.isPlainObject(x)) && d.has(w) ? c[w] : void 0;
			u[w] = O ? i(E, x) : i(void 0, E);
		});
	}
	return (Ht(a), a);
});
/** @line 28 */
(function copy(target, source) {
	if (!utils_default.isPlainObject(source)) {
		return utils_default.isArray(source) ? source.slice() : source;
	}
	const base = utils_default.isPlainObject(target) ? target : empty;
	let bases = copies.get(source);
	if (!bases) {
		bases = /* @__PURE__ */ new WeakMap();
		copies.set(source, bases);
	}
	if (bases.has(base)) return bases.get(base);
	const result2 = {};
	bases.set(base, result2);
	pending.push({ base, source, result: result2 });
	return result2;
});
/** @line 28 */
(function i(c, l) {
	if (!s.isPlainObject(l)) return s.isArray(l) ? l.slice() : l;
	let u = s.isPlainObject(c) ? c : o,
		d = n.get(l);
	if ((d || ((d = new WeakMap()), n.set(l, d)), d.has(u))) return d.get(u);
	let m = {};
	return (d.set(u, m), r.push({ base: u, source: l, result: m }), m);
});
/** @line 54 */
(key) => {
	if (key === "__proto__" || key === "constructor" || key === "prototype") return;
	const hasSource = sourceKeys.has(key);
	const value = hasSource ? source[key] : void 0;
	const previous =
		(!hasSource || utils_default.isPlainObject(value)) && baseKeys.has(key) ? base[key] : void 0;
	target[key] = hasSource ? copy(previous, value) : copy(void 0, previous);
};
/** @line 54 */
(w) => {
	if (w === "__proto__" || w === "constructor" || w === "prototype") return;
	let O = m.has(w),
		x = O ? l[w] : void 0,
		E = (!O || s.isPlainObject(x)) && d.has(w) ? c[w] : void 0;
	u[w] = O ? i(E, x) : i(void 0, E);
};
/** @line 54 */
(r) => {
	if ("__proto__" === r || "constructor" === r || "prototype" === r) return;
	let s = a.has(r),
		l = s ? t[r] : void 0,
		u = (!s || et.isPlainObject(l)) && o.has(r) ? e[r] : void 0;
	n[r] = s ? i(u, l) : i(void 0, u);
};
/** @line 68 */
(function getMergedValue(target, source, prop, caseless) {
	if (utils_default.isPlainObject(target) && utils_default.isPlainObject(source)) {
		return utils_default.merge.call({ caseless }, target, source);
	} else if (utils_default.isPlainObject(source)) {
		return utils_default.merge({}, source);
	} else if (utils_default.isArray(source)) {
		return source.slice();
	}
	return source;
});
/** @line 68 */
(function ie(e, t, r, n) {
	return s.isPlainObject(e) && s.isPlainObject(t)
		? s.merge.call({ caseless: n }, e, t)
		: s.isPlainObject(t)
			? s.merge({}, t)
			: s.isArray(t)
				? t.slice()
				: t;
});
/** @line 79 */
(function mergeDeepProperties(a, b, prop, caseless) {
	if (!utils_default.isUndefined(b)) {
		return getMergedValue(a, b, prop, caseless);
	} else if (!utils_default.isUndefined(a)) {
		return getMergedValue(void 0, a, prop, caseless);
	}
});
/** @line 79 */
(function vr(e, t, r, n) {
	if (s.isUndefined(t)) {
		if (!s.isUndefined(e)) return ie(void 0, e, r, n);
	} else return ie(e, t, r, n);
});
/** @line 79 */
(function tc(e, t, r, n) {
	return et.isUndefined(t) ? (et.isUndefined(e) ? void 0 : tu(void 0, e, r, n)) : tu(e, t, r, n);
});
/** @line 95 */
(function defaultToConfig2(a, b) {
	if (!utils_default.isUndefined(b)) {
		return getMergedValue(void 0, b);
	} else if (!utils_default.isUndefined(a)) {
		return getMergedValue(void 0, a);
	}
});
/** @line 95 */
(function D(e, t) {
	if (s.isUndefined(t)) {
		if (!s.isUndefined(e)) return ie(void 0, e);
	} else return ie(void 0, t);
});
/** @line 95 */
(function td(e, t) {
	return et.isUndefined(t) ? (et.isUndefined(e) ? void 0 : tu(void 0, e)) : tu(void 0, t);
});
/** @line 103 */
(function getMergedTransitionalOption(config1, config2, prop) {
	const transitional2 = utils_default.hasOwnProp(config2, "transitional")
		? config2.transitional
		: void 0;
	if (!utils_default.isUndefined(transitional2)) {
		if (utils_default.isPlainObject(transitional2)) {
			if (utils_default.hasOwnProp(transitional2, prop)) {
				return transitional2[prop];
			}
		} else {
			return void 0;
		}
	}
	const transitional1 = utils_default.hasOwnProp(config1, "transitional")
		? config1.transitional
		: void 0;
	if (utils_default.isPlainObject(transitional1) && utils_default.hasOwnProp(transitional1, prop)) {
		return transitional1[prop];
	}
	return void 0;
});
/** @line 103 */
(function Go(e, t, r) {
	let n = s.hasOwnProp(t, "transitional") ? t.transitional : void 0;
	if (!s.isUndefined(n))
		if (s.isPlainObject(n)) {
			if (s.hasOwnProp(n, r)) return n[r];
		} else return;
	let o = s.hasOwnProp(e, "transitional") ? e.transitional : void 0;
	if (s.isPlainObject(o) && s.hasOwnProp(o, r)) return o[r];
});
/** @line 130 */
(function mergeDirectKeys(a, b, prop, config1, config2) {
	if (utils_default.hasOwnProp(config2, prop)) {
		return getMergedValue(a, b);
	} else if (utils_default.hasOwnProp(config1, prop)) {
		return getMergedValue(void 0, a);
	}
});
/** @line 130 */
(function zt(e, t, r, n, o) {
	if (s.hasOwnProp(o, r)) return ie(e, t);
	if (s.hasOwnProp(n, r)) return ie(void 0, e);
});
/** @line 130 */
(function th(e, t, r, n, o) {
	return et.hasOwnProp(o, r) ? tu(e, t) : et.hasOwnProp(n, r) ? tu(void 0, e) : void 0;
});
/** @line 199 */
(function J(e, t) {
	((e = e || {}), (t = t || {}));
	let r = Object.create(null);
	Object.defineProperty(r, "hasOwnProperty", Zo);
	let n = Mt({ ...e, ...t });
	for (let o = 0, i = n.length; o < i; o++) {
		let a = n[o];
		if (a === "__proto__" || a === "constructor" || a === "prototype") continue;
		let c = s.hasOwnProp(Vr, a) ? Vr[a] : vr,
			l = s.hasOwnProp(e, a) ? e[a] : void 0,
			u = s.hasOwnProp(t, a) ? t[a] : void 0,
			d = c === zt ? c(l, u, a, e, t) : c(l, u, a);
		(s.isUndefined(d) && c !== zt) || (r[a] = d);
	}
	return (
		s.hasOwnProp(t, "validateStatus") &&
			s.isUndefined(t.validateStatus) &&
			Go(e, t, "validateStatusUndefinedResolves") === !1 &&
			(s.hasOwnProp(e, "validateStatus")
				? (r.validateStatus = ie(void 0, e.validateStatus))
				: delete r.validateStatus),
		r
	);
});
/** @line 199 */
(function tb(e, t) {
	((e = e || {}), (t = t || {}));
	let r = Object.create(null);
	Object.defineProperty(r, "hasOwnProperty", tp);
	let n = tl({ ...e, ...t });
	for (let o = 0, i = n.length; o < i; o++) {
		let i = n[o];
		if ("__proto__" === i || "constructor" === i || "prototype" === i) continue;
		let a = et.hasOwnProp(tm, i) ? tm[i] : tc,
			s = et.hasOwnProp(e, i) ? e[i] : void 0,
			l = et.hasOwnProp(t, i) ? t[i] : void 0,
			u = a === th ? a(s, l, i, e, t) : a(s, l, i);
		(et.isUndefined(u) && a !== th) || (r[i] = u);
	}
	return (
		et.hasOwnProp(t, "validateStatus") &&
			et.isUndefined(t.validateStatus) &&
			!1 ===
				(function (e, t, r) {
					let n = et.hasOwnProp(t, "transitional") ? t.transitional : void 0;
					if (!et.isUndefined(n)) {
						if (!et.isPlainObject(n)) return;
						else if (et.hasOwnProp(n, r)) return n[r];
					}
					let o = et.hasOwnProp(e, "transitional") ? e.transitional : void 0;
					if (et.isPlainObject(o) && et.hasOwnProp(o, r)) return o[r];
				})(e, t, "validateStatusUndefinedResolves") &&
			(et.hasOwnProp(e, "validateStatus")
				? (r.validateStatus = tu(void 0, e.validateStatus))
				: delete r.validateStatus),
		r
	);
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/core/setFormDataHeaders.js
 * @license MIT
 */
/** @line 16 */
(function Vt(e, t, r) {
	if (r !== "content-only") {
		e.set(t);
		return;
	}
	Object.entries(t || {}).forEach(([n, o]) => {
		Yo.includes(n.toLowerCase()) && e.set(n, o);
	});
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/core/settle.js
 * @license MIT
 */
/** @line 14 */
(function qe(e, t, r) {
	let n = r.config.validateStatus;
	!r.status || !n || n(r.status)
		? e(r)
		: t(
				new p(
					"Request failed with status code " + r.status,
					r.status >= 400 && r.status < 500 ? p.ERR_BAD_REQUEST : p.ERR_BAD_RESPONSE,
					r.config,
					r.request,
					r,
				),
			);
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/defaults/index.js
 * @license MIT
 */
/** @line 24 */
(function stringifySafely2(rawValue, parser, encoder) {
	if (utils_default.isString(rawValue)) {
		try {
			(parser || JSON.parse)(rawValue);
			return utils_default.trim(rawValue);
		} catch (e) {
			if (e.name !== "SyntaxError") {
				throw e;
			}
		}
	}
	return (encoder || JSON.stringify)(rawValue);
});
/** @line 24 */
(function zo(e, t, r) {
	if (s.isString(e))
		try {
			return ((t || JSON.parse)(e), s.trim(e));
		} catch (n) {
			if (n.name !== "SyntaxError") throw n;
		}
	return (r || JSON.stringify)(e);
});
/** @line 45 */
(function transformRequest(data, headers) {
	const contentType = headers.getContentType() || "";
	const hasJSONContentType = contentType.indexOf("application/json") > -1;
	const isObjectPayload = utils_default.isObject(data);
	if (isObjectPayload && utils_default.isHTMLForm(data)) {
		data = new FormData(data);
	}
	const isFormData2 = utils_default.isFormData(data);
	if (isFormData2) {
		return hasJSONContentType ? JSON.stringify(formDataToJSON_default(data)) : data;
	}
	if (
		utils_default.isArrayBuffer(data) ||
		utils_default.isBuffer(data) ||
		utils_default.isStream(data) ||
		utils_default.isFile(data) ||
		utils_default.isBlob(data) ||
		utils_default.isReadableStream(data)
	) {
		return data;
	}
	if (utils_default.isArrayBufferView(data)) {
		return data.buffer;
	}
	if (utils_default.isURLSearchParams(data)) {
		headers.setContentType("application/x-www-form-urlencoded;charset=utf-8", false);
		return data.toString();
	}
	let isFileList2;
	if (isObjectPayload) {
		const formSerializer = own(this, "formSerializer");
		if (contentType.indexOf("application/x-www-form-urlencoded") > -1) {
			return toURLEncodedForm(data, formSerializer).toString();
		}
		if (
			(isFileList2 = utils_default.isFileList(data)) ||
			contentType.indexOf("multipart/form-data") > -1
		) {
			const env = own(this, "env");
			const _FormData = env && env.FormData;
			return toFormData_default(
				isFileList2 ? { "files[]": data } : data,
				_FormData && new _FormData(),
				formSerializer,
			);
		}
	}
	if (isObjectPayload || hasJSONContentType) {
		headers.setContentType("application/json", false);
		return stringifySafely2(data);
	}
	return data;
});
/** @line 45 */
(function (t, r) {
	let n = r.getContentType() || "",
		o = n.indexOf("application/json") > -1,
		i = s.isObject(t);
	if ((i && s.isHTMLForm(t) && (t = new FormData(t)), s.isFormData(t)))
		return o ? JSON.stringify(it(t)) : t;
	if (
		s.isArrayBuffer(t) ||
		s.isBuffer(t) ||
		s.isStream(t) ||
		s.isFile(t) ||
		s.isBlob(t) ||
		s.isReadableStream(t)
	)
		return t;
	if (s.isArrayBufferView(t)) return t.buffer;
	if (s.isURLSearchParams(t))
		return (r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString());
	let c;
	if (i) {
		let l = Ee(this, "formSerializer");
		if (n.indexOf("application/x-www-form-urlencoded") > -1) return Ut(t, l).toString();
		if ((c = s.isFileList(t)) || n.indexOf("multipart/form-data") > -1) {
			let u = Ee(this, "env"),
				d = u && u.FormData;
			return oe(c ? { "files[]": t } : t, d && new d(), l);
		}
	}
	return i || o ? (r.setContentType("application/json", !1), zo(t)) : t;
});
/** @line 111 */
(function transformResponse(data) {
	const transitional2 = own(this, "transitional") || defaults.transitional;
	const forcedJSONParsing = transitional2 && transitional2.forcedJSONParsing;
	const responseType = own(this, "responseType");
	const JSONRequested = responseType === "json";
	if (utils_default.isResponse(data) || utils_default.isReadableStream(data)) {
		return data;
	}
	if (
		data &&
		utils_default.isString(data) &&
		((forcedJSONParsing && !responseType) || JSONRequested)
	) {
		const silentJSONParsing = transitional2 && transitional2.silentJSONParsing;
		const strictJSONParsing = !silentJSONParsing && JSONRequested;
		try {
			return JSON.parse(data, own(this, "parseReviver"));
		} catch (e) {
			if (strictJSONParsing) {
				if (e.name === "SyntaxError") {
					throw AxiosError_default.from(
						e,
						AxiosError_default.ERR_BAD_RESPONSE,
						this,
						null,
						own(this, "response"),
					);
				}
				throw e;
			}
		}
	}
	return data;
});
/** @line 111 */
(function (t) {
	let r = Ee(this, "transitional") || Lt.transitional,
		n = r && r.forcedJSONParsing,
		o = Ee(this, "responseType"),
		i = o === "json";
	if (s.isResponse(t) || s.isReadableStream(t)) return t;
	if (t && s.isString(t) && ((n && !o) || i)) {
		let c = !(r && r.silentJSONParsing) && i;
		try {
			return JSON.parse(t, Ee(this, "parseReviver"));
		} catch (l) {
			if (c)
				throw l.name === "SyntaxError"
					? p.from(l, p.ERR_BAD_RESPONSE, this, null, Ee(this, "response"))
					: l;
		}
	}
	return t;
});
/** @line 111 */
(function (e) {
	let t = eZ(this, "transitional") || eG.transitional,
		r = t && t.forcedJSONParsing,
		n = eZ(this, "responseType"),
		o = "json" === n;
	if (et.isResponse(e) || et.isReadableStream(e)) return e;
	if (e && et.isString(e) && ((r && !n) || o)) {
		let r = t && t.silentJSONParsing;
		try {
			return JSON.parse(e, eZ(this, "parseReviver"));
		} catch (e) {
			if (!r && o) {
				if ("SyntaxError" === e.name)
					throw ew.from(e, ew.ERR_BAD_RESPONSE, this, null, eZ(this, "response"));
				throw e;
			}
		}
	}
	return e;
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/AxiosURLSearchParams.js
 * @license MIT
 */
/** @line 13 */
(function encode(str) {
	const charMap = {
		"!": "%21",
		"'": "%27",
		"(": "%28",
		")": "%29",
		"~": "%7E",
		"%20": "+",
	};
	return encodeURIComponent(str).replace(/[!'()~]|%20/g, function replacer(match) {
		return charMap[match];
	});
});
/** @line 13 */
(function xr(e) {
	let t = { "!": "%21", "'": "%27", "(": "%28", ")": "%29", "~": "%7E", "%20": "+" };
	return encodeURIComponent(e).replace(/[!'()~]|%20/g, function (n) {
		return t[n];
	});
});
/** @line 47 */
(function toString2(encoder) {
	const _encode = encoder ? (value) => encoder.call(this, value, encode) : encode;
	return this._pairs
		.map(function each(pair) {
			return _encode(pair[0]) + "=" + _encode(pair[1]);
		}, "")
		.join("&");
});
/** @line 47 */
(function (t) {
	let r = t ? (n) => t.call(this, n, xr) : xr;
	return this._pairs
		.map(function (o) {
			return r(o[0]) + "=" + r(o[1]);
		}, "")
		.join("&");
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/buildURL.js
 * @license MIT
 */
/** @line 31 */
(function Be(e, t, r) {
	if (!t) return e;
	e = e || "";
	let n = s.isFunction(r) ? { serialize: r } : r,
		o = s.getSafeProp(n, "encode") || Lo,
		i = s.getSafeProp(n, "serialize"),
		a;
	if (
		(i ? (a = i(t, n)) : (a = s.isURLSearchParams(t) ? t.toString() : new st(t, n).toString(o)), a)
	) {
		let c = e.indexOf("#");
		(c !== -1 && (e = e.slice(0, c)), (e += (e.indexOf("?") === -1 ? "?" : "&") + a));
	}
	return e;
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/combineURLs.js
 * @license MIT
 */
/** @line 11 */
(function It(e, t) {
	if (!t) return e;
	let r = e.length;
	for (; r > 0 && e.charCodeAt(r - 1) === 47;) r--;
	return r === 0
		? "/" + t.replace(/^[/\\\t\n\r]+/, "")
		: e.slice(0, r) + "/" + t.replace(/^\/+/, "");
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/composeSignals.js
 * @license MIT
 */
/** @line 5 */
(signals, timeout) => {
	signals = signals ? signals.filter(Boolean) : [];
	if (!timeout && !signals.length) {
		return;
	}
	const controller = new AbortController();
	let aborted = false;
	const onabort = function (reason) {
		if (!aborted) {
			aborted = true;
			unsubscribe();
			const err = reason instanceof Error ? reason : this.reason;
			controller.abort(
				err instanceof AxiosError_default
					? err
					: new CanceledError_default(err instanceof Error ? err.message : err),
			);
		}
	};
	let timer =
		timeout &&
		setTimeout(() => {
			timer = null;
			onabort(
				new AxiosError_default(`timeout of ${timeout}ms exceeded`, AxiosError_default.ETIMEDOUT),
			);
		}, timeout);
	const unsubscribe = () => {
		if (!signals) {
			return;
		}
		timer && clearTimeout(timer);
		timer = null;
		signals.forEach((signal2) => {
			const unsubscribeSignal = utils_default.getSafeProp(signal2, "unsubscribe");
			utils_default.isFunction(unsubscribeSignal)
				? unsubscribeSignal.call(signal2, onabort)
				: signal2.removeEventListener("abort", onabort);
		});
		signals = null;
	};
	signals.forEach((signal2) => {
		if (aborted) {
			return;
		}
		if (signal2.aborted) {
			onabort.call(signal2);
			return;
		}
		signal2.addEventListener("abort", onabort, { once: true });
	});
	const { signal } = controller;
	signal.unsubscribe = () => utils_default.asap(unsubscribe);
	return signal;
};
/** @line 5 */
(e, t) => {
	if (((e = e ? e.filter(Boolean) : []), !t && !e.length)) return;
	let r = new AbortController(),
		n = !1,
		o = function (l) {
			if (!n) {
				((n = !0), a());
				let u = l instanceof Error ? l : this.reason;
				r.abort(u instanceof p ? u : new X(u instanceof Error ? u.message : u));
			}
		},
		i =
			t &&
			setTimeout(() => {
				((i = null), o(new p(`timeout of ${t}ms exceeded`, p.ETIMEDOUT)));
			}, t),
		a = () => {
			e &&
				(i && clearTimeout(i),
				(i = null),
				e.forEach((l) => {
					let u = s.getSafeProp(l, "unsubscribe");
					s.isFunction(u) ? u.call(l, o) : l.removeEventListener("abort", o);
				}),
				(e = null));
		};
	e.forEach((l) => {
		if (!n) {
			if (l.aborted) {
				o.call(l);
				return;
			}
			l.addEventListener("abort", o, { once: !0 });
		}
	});
	let { signal: c } = r;
	return ((c.unsubscribe = () => s.asap(a)), c);
};
/** @line 16 */
(function (reason) {
	if (!aborted) {
		aborted = true;
		unsubscribe();
		const err = reason instanceof Error ? reason : this.reason;
		controller.abort(
			err instanceof AxiosError_default
				? err
				: new CanceledError_default(err instanceof Error ? err.message : err),
		);
	}
});
/** @line 36 */
() => {
	if (!signals) {
		return;
	}
	timer && clearTimeout(timer);
	timer = null;
	signals.forEach((signal2) => {
		const unsubscribeSignal = utils_default.getSafeProp(signal2, "unsubscribe");
		utils_default.isFunction(unsubscribeSignal)
			? unsubscribeSignal.call(signal2, onabort)
			: signal2.removeEventListener("abort", onabort);
	});
	signals = null;
};
/** @line 36 */
() => {
	e &&
		(i && clearTimeout(i),
		(i = null),
		e.forEach((l) => {
			let u = s.getSafeProp(l, "unsubscribe");
			s.isFunction(u) ? u.call(l, o) : l.removeEventListener("abort", o);
		}),
		(e = null));
};
/** @line 42 */
(signal2) => {
	const unsubscribeSignal = utils_default.getSafeProp(signal2, "unsubscribe");
	utils_default.isFunction(unsubscribeSignal)
		? unsubscribeSignal.call(signal2, onabort)
		: signal2.removeEventListener("abort", onabort);
};
/** @line 51 */
(signal2) => {
	if (aborted) {
		return;
	}
	if (signal2.aborted) {
		onabort.call(signal2);
		return;
	}
	signal2.addEventListener("abort", onabort, { once: true });
};
/** @line 51 */
(l) => {
	if (!n) {
		if (l.aborted) {
			o.call(l);
			return;
		}
		l.addEventListener("abort", o, { once: !0 });
	}
};
/** @line 51 */
(e) => {
	if (!n) {
		if (e.aborted) return void o.call(e);
		e.addEventListener("abort", o, { once: !0 });
	}
};
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/cookies.js
 * @license MIT
 */
/** @line 15 */
({
	method(name, value, expires, path, domain, secure, sameSite) {
		if (typeof document === "undefined") return;
		const cookie = [`${name}=${encodeURIComponent(value)}`];
		if (utils_default.isNumber(expires)) {
			cookie.push(`expires=${new Date(expires).toUTCString()}`);
		}
		if (utils_default.isString(path)) {
			cookie.push(`path=${path}`);
		}
		if (utils_default.isString(domain)) {
			cookie.push(`domain=${domain}`);
		}
		if (secure === true) {
			cookie.push("secure");
		}
		if (utils_default.isString(sameSite)) {
			cookie.push(`SameSite=${sameSite}`);
		}
		document.cookie = cookie.join("; ");
	},
});
/** @line 15 */
({
	method(e, t, r, n, o, i, a) {
		if (typeof document > "u") return;
		let c = [`${e}=${encodeURIComponent(t)}`];
		(s.isNumber(r) && c.push(`expires=${new Date(r).toUTCString()}`),
			s.isString(n) && c.push(`path=${n}`),
			s.isString(o) && c.push(`domain=${o}`),
			i === !0 && c.push("secure"),
			s.isString(a) && c.push(`SameSite=${a}`),
			(document.cookie = c.join("; ")));
	},
});
/** @line 15 */
({
	method(e, t, r, n, o, i, a) {
		if ("u" < typeof document) return;
		let s = [`${e}=${encodeURIComponent(t)}`];
		(et.isNumber(r) && s.push(`expires=${new Date(r).toUTCString()}`),
			et.isString(n) && s.push(`path=${n}`),
			et.isString(o) && s.push(`domain=${o}`),
			!0 === i && s.push("secure"),
			et.isString(a) && s.push(`SameSite=${a}`),
			(document.cookie = s.join("; ")));
	},
});
/** @line 39 */
({
	method(name) {
		if (typeof document === "undefined") return null;
		const cookieString = document.cookie;
		if (!cookieString) return null;
		const cookies = cookieString.split(";");
		for (let i = 0; i < cookies.length; i++) {
			const cookie = cookies[i].replace(/^\s+/, "");
			const eq = cookie.indexOf("=");
			if (eq !== -1 && cookie.slice(0, eq) === name) {
				return decodeCookieValue(cookie.slice(eq + 1));
			}
		}
		return null;
	},
});
/** @line 39 */
({
	method(e) {
		if (typeof document > "u") return null;
		let t = document.cookie;
		if (!t) return null;
		let r = t.split(";");
		for (let n = 0; n < r.length; n++) {
			let o = r[n].replace(/^\s+/, ""),
				i = o.indexOf("=");
			if (i !== -1 && o.slice(0, i) === e) return kr(o.slice(i + 1));
		}
		return null;
	},
});
/** @line 39 */
({
	method(e) {
		if ("u" < typeof document) return null;
		let t = document.cookie;
		if (!t) return null;
		let r = t.split(";");
		for (let t = 0; t < r.length; t++) {
			let n = r[t].replace(/^\s+/, ""),
				o = n.indexOf("=");
			if (-1 !== o && n.slice(0, o) === e) return e6(n.slice(o + 1));
		}
		return null;
	},
});
/** @line 59 */
({
	async method(name) {
		try {
			const store = typeof window !== "undefined" && window.cookieStore;
			if (store && utils_default.isFunction(store.get)) {
				const cookie = await store.get(name);
				return cookie ? decodeCookieValue(cookie.value) : null;
			}
		} catch (e) {}
		return this.read(name);
	},
});
/** @line 59 */
({
	async method(e) {
		try {
			let t = typeof window < "u" && window.cookieStore;
			if (t && s.isFunction(t.get)) {
				let r = await t.get(e);
				return r ? kr(r.value) : null;
			}
		} catch {}
		return this.read(e);
	},
});
/** @line 59 */
({
	async method(e) {
		try {
			let t = "u" > typeof window && window.cookieStore;
			if (t && et.isFunction(t.get)) {
				let r = await t.get(e);
				return r ? e6(r.value) : null;
			}
		} catch (e) {}
		return this.read(e);
	},
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/estimateDataURLDecodedBytes.js
 * @license MIT
 */
/** @line 18 */
(charCode) =>
	(charCode >= 65 && charCode <= 90) || // A-Z
	(charCode >= 97 && charCode <= 122) || // a-z
	(charCode >= 48 && charCode <= 57) || // 0-9
	charCode === 43 || // +
	charCode === 47 || // /
	charCode === 45 || // - (base64url)
	charCode === 95;
/** @line 18 */
(e) =>
	(e >= 65 && e <= 90) ||
	(e >= 97 && e <= 122) ||
	(e >= 48 && e <= 57) ||
	43 === e ||
	47 === e ||
	45 === e ||
	95 === e;
/** @line 30 */
(significant) => {
	const groups = Math.floor(significant / 4);
	const remainder = significant % 4;
	return groups * 3 + (remainder === 2 ? 1 : remainder === 3 ? 2 : 0);
};
/** @line 30 */
(e) => {
	let t = Math.floor(e / 4),
		r = e % 4;
	return t * 3 + (r === 2 ? 1 : r === 3 ? 2 : 0);
};
/** @line 38 */
(body) => {
	const len = body.length;
	let padding = 0;
	if (len > 0 && body.charCodeAt(len - 1) === 61) {
		padding++;
		if (len > 1 && body.charCodeAt(len - 2) === 61) {
			padding++;
		}
	}
	return Math.floor(((len - padding) * 3) / 4);
};
/** @line 38 */
(e) => {
	let t = e.length,
		r = 0;
	return (
		t > 0 && e.charCodeAt(t - 1) === 61 && (r++, t > 1 && e.charCodeAt(t - 2) === 61 && r++),
		Math.floor(((t - r) * 3) / 4)
	);
};
/** @line 78 */
(body) => {
	const len = body.length;
	let significant = 0;
	let padding = 0;
	let invalid = false;
	for (let i = 0; i < len; i++) {
		let code = body.charCodeAt(i);
		if (code === 37 && isPercentEncodedByte(body, i, len)) {
			code = hexValue(body.charCodeAt(i + 1)) * 16 + hexValue(body.charCodeAt(i + 2));
			i += 2;
		}
		if (isBase64Whitespace(code)) {
			continue;
		}
		if (code === 61) {
			padding++;
			continue;
		}
		if (!isBase64Char(code) || padding > 0) {
			invalid = true;
			continue;
		}
		significant++;
	}
	if (
		invalid ||
		padding > 2 ||
		(padding > 0 && (significant + padding) % 4 !== 0) ||
		significant % 4 === 1
	) {
		return estimateBase64BufferAllocation(body);
	}
	return base64Bytes(significant);
};
/** @line 78 */
(e) => {
	let t = e.length,
		r = 0,
		n = 0,
		o = !1;
	for (let i = 0; i < t; i++) {
		let a = e.charCodeAt(i);
		if (
			(a === 37 &&
				Zr(e, i, t) &&
				((a = Qr(e.charCodeAt(i + 1)) * 16 + Qr(e.charCodeAt(i + 2))), (i += 2)),
			!cs(a))
		) {
			if (a === 61) {
				n++;
				continue;
			}
			if (!as(a) || n > 0) {
				o = !0;
				continue;
			}
			r++;
		}
	}
	return o || n > 2 || (n > 0 && (r + n) % 4 !== 0) || r % 4 === 1 ? us(e) : ls(r);
};
/** @line 78 */
(e) => {
	var t;
	let r,
		n,
		o = e.length,
		i = 0,
		a = 0,
		s = !1;
	for (let t = 0; t < o; t++) {
		let r = e.charCodeAt(t);
		if (
			(37 === r &&
				tN(e, t, o) &&
				((r = 16 * tx(e.charCodeAt(t + 1)) + tx(e.charCodeAt(t + 2))), (t += 2)),
			!tD(r))
		) {
			if (61 === r) {
				a++;
				continue;
			}
			if (!tU(r) || a > 0) {
				s = !0;
				continue;
			}
			i++;
		}
	}
	if (s || a > 2 || (a > 0 && (i + a) % 4 != 0) || i % 4 == 1) {
		let t, r;
		return (
			(t = e.length),
			(r = 0),
			t > 0 && 61 === e.charCodeAt(t - 1) && (r++, t > 1 && 61 === e.charCodeAt(t - 2) && r++),
			Math.floor(((t - r) * 3) / 4)
		);
	}
	return ((r = Math.floor((t = i) / 4)), 3 * r + (2 == (n = t % 4) ? 1 : 2 * (3 === n)));
};
/** @line 123 */
(url, estimateBase64, base64Pattern) => {
	if (!url || typeof url !== "string") return 0;
	if (!/^data:/i.test(url)) return 0;
	const comma = url.indexOf(",");
	if (comma < 0) return 0;
	const meta = url.slice(5, comma);
	const body = url.slice(comma + 1);
	const isBase64 = base64Pattern.test(meta);
	if (isBase64) {
		return estimateBase64(body);
	}
	let bytes = 0;
	for (let i = 0, len = body.length; i < len; i++) {
		const c = body.charCodeAt(i);
		if (c === 37 && isPercentEncodedByte(body, i, len)) {
			bytes += 1;
			i += 2;
		} else if (c < 128) {
			bytes += 1;
		} else if (c < 2048) {
			bytes += 2;
		} else if (c >= 55296 && c <= 56319 && i + 1 < len) {
			const next = body.charCodeAt(i + 1);
			if (next >= 56320 && next <= 57343) {
				bytes += 4;
				i++;
			} else {
				bytes += 3;
			}
		} else {
			bytes += 3;
		}
	}
	return bytes;
};
/** @line 123 */
(e, t, r) => {
	if (!e || typeof e != "string" || !/^data:/i.test(e)) return 0;
	let n = e.indexOf(",");
	if (n < 0) return 0;
	let o = e.slice(5, n),
		i = e.slice(n + 1);
	if (r.test(o)) return t(i);
	let c = 0;
	for (let l = 0, u = i.length; l < u; l++) {
		let d = i.charCodeAt(l);
		if (d === 37 && Zr(i, l, u)) ((c += 1), (l += 2));
		else if (d < 128) c += 1;
		else if (d < 2048) c += 2;
		else if (d >= 55296 && d <= 56319 && l + 1 < u) {
			let m = i.charCodeAt(l + 1);
			m >= 56320 && m <= 57343 ? ((c += 4), l++) : (c += 3);
		} else c += 3;
	}
	return c;
};
/** @line 123 */
(e, t, r) => {
	if (!e || "string" != typeof e || !/^data:/i.test(e)) return 0;
	let n = e.indexOf(",");
	if (n < 0) return 0;
	let o = e.slice(5, n),
		i = e.slice(n + 1);
	if (r.test(o)) return t(i);
	let a = 0;
	for (let e = 0, t = i.length; e < t; e++) {
		let r = i.charCodeAt(e);
		if (37 === r && tN(i, e, t)) ((a += 1), (e += 2));
		else if (r < 128) a += 1;
		else if (r < 2048) a += 2;
		else if (r >= 55296 && r <= 56319 && e + 1 < t) {
			let t = i.charCodeAt(e + 1);
			t >= 56320 && t <= 57343 ? ((a += 4), e++) : (a += 3);
		} else a += 3;
	}
	return a;
};
/** @line 173 */
(function Jt(e) {
	let t = typeof e == "string" ? e.indexOf("#") : -1;
	return ds(t === -1 ? e : e.slice(0, t), fs, /; *base64[\t\n\f\r ]*$/i);
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/formDataToBlob.js
 * @license MIT
 */
/** @line 12 */
(value, normalize) => {
	let length = 0;
	for (let i = 0; i < value.length; i++) {
		const code = value.charCodeAt(i);
		if (normalize && (code === 13 || code === 10)) {
			if (code === 13 && value.charCodeAt(i + 1) === 10) i++;
			length += 2;
		} else if (code < 128) {
			length++;
		} else if (code < 2048) {
			length += 2;
		} else if (
			code >= 55296 &&
			code <= 56319 &&
			value.charCodeAt(i + 1) >= 56320 &&
			value.charCodeAt(i + 1) <= 57343
		) {
			length += 4;
			i++;
		} else {
			length += 3;
		}
	}
	return length;
};
/** @line 12 */
(e, t) => {
	let r = 0;
	for (let n = 0; n < e.length; n++) {
		let o = e.charCodeAt(n);
		t && (o === 13 || o === 10)
			? (o === 13 && e.charCodeAt(n + 1) === 10 && n++, (r += 2))
			: o < 128
				? r++
				: o < 2048
					? (r += 2)
					: o >= 55296 && o <= 56319 && e.charCodeAt(n + 1) >= 56320 && e.charCodeAt(n + 1) <= 57343
						? ((r += 4), n++)
						: (r += 3);
	}
	return r;
};
/** @line 12 */
(e, t) => {
	let r = 0;
	for (let n = 0; n < e.length; n++) {
		let o = e.charCodeAt(n);
		t && (13 === o || 10 === o)
			? (13 === o && 10 === e.charCodeAt(n + 1) && n++, (r += 2))
			: o < 128
				? r++
				: o < 2048
					? (r += 2)
					: o >= 55296 && o <= 56319 && e.charCodeAt(n + 1) >= 56320 && 57343 >= e.charCodeAt(n + 1)
						? ((r += 4), n++)
						: (r += 3);
	}
	return r;
};
/** @line 48 */
(function Wt(e, t, r, n, o) {
	if (!s.isFunction(t)) throw new me("Blob is not supported", "blob");
	if (!s.isString(o) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(o) || / $/.test(o))
		throw new me("Invalid multipart boundary", "boundary");
	let i = "--" + o + "--" + ae,
		a = i.length,
		c = [],
		l = (d) => {
			if (a + d > r) throw n();
		};
	l(0);
	for (let [d, m] of e) {
		let y = s.isString(m),
			w = y ? ve(m, !0) : m.size;
		if (!Number.isFinite(w) || w < 0) throw new me("Unsupported FormData part size", "part");
		l(w + ve(d, !0) + (!y && m.name ? ve(m.name, !1) : 0) + (!y && m.type ? ve(m.type, !1) : 0));
		let O = "--" + o + ae + 'Content-Disposition: form-data; name="' + Xr(Kr(d)) + '"';
		(y ||
			(O +=
				'; filename="' +
				Xr(s.isString(m.name) ? m.name : "blob") +
				'"' +
				ae +
				"Content-Type: " +
				String(m.type || "application/octet-stream").replace(/[\r\n]/g, "")),
			(O += ae + ae));
		let x = ve(O, !1) + w + ae.length;
		(l(x), (a += x), c.push({ header: O, value: m, isString: y }));
	}
	let u = [];
	for (let d of c) u.push(d.header, d.isString ? Kr(d.value) : d.value, ae);
	return (u.push(i), new t(u, { type: "multipart/form-data; boundary=" + o }));
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/formDataToJSON.js
 * @license MIT
 */
/** @line 25 */
(function parsePropPath(name) {
	const path = [];
	const pattern = /[^.[\]]+|\[([^.[\]]*)]/g;
	let match;
	while ((match = pattern.exec(name)) !== null) {
		throwIfDepthExceeded(path.length);
		path.push(match[0] === "[]" ? "" : match[1] || match[0]);
	}
	return path;
});
/** @line 25 */
(function Io(e) {
	let t = [],
		r = /[^.[\]]+|\[([^.[\]]*)]/g,
		n;
	for (; (n = r.exec(e)) !== null;) (Fr(t.length), t.push(n[0] === "[]" ? "" : n[1] || n[0]));
	return t;
});
/** @line 55 */
(function arrayToObject(arr) {
	const obj = {};
	const keys = Object.keys(arr);
	let i;
	const len = keys.length;
	let key;
	for (i = 0; i < len; i++) {
		key = keys[i];
		obj[key] = arr[key];
	}
	return obj;
});
/** @line 55 */
(function Br(e) {
	let t = {},
		r = Object.keys(e),
		n,
		o = r.length,
		i;
	for (n = 0; n < o; n++) ((i = r[n]), (t[i] = e[i]));
	return t;
});
/** @line 55 */
(function eV(e) {
	let t,
		r,
		n = {},
		o = Object.keys(e),
		i = o.length;
	for (t = 0; t < i; t++) n[(r = o[t])] = e[r];
	return n;
});
/** @line 68 */
(function normalizeArray(value) {
	if (!utils_default.isArray(value)) return value;
	const keys = Object.keys(value);
	return keys.length !== value.length || keys.some((key, index) => key !== String(index))
		? arrayToObject(value)
		: value;
});
/** @line 77 */
(function normalizeArrays(obj) {
	const pending = [obj];
	while (pending.length) {
		const target = pending.pop();
		Object.keys(target).forEach((key) => {
			const value = (target[key] = normalizeArray(target[key]));
			if (utils_default.isArray(value) || utils_default.isPlainObject(value)) {
				pending.push(value);
			}
		});
	}
	return obj;
});
/** @line 77 */
(function Ho(e) {
	let t = [e];
	for (; t.length;) {
		let r = t.pop();
		Object.keys(r).forEach((n) => {
			let o = (r[n] = jr(r[n]));
			(s.isArray(o) || s.isPlainObject(o)) && t.push(o);
		});
	}
	return e;
});
/** @line 81 */
(key) => {
	const value = (target[key] = normalizeArray(target[key]));
	if (utils_default.isArray(value) || utils_default.isPlainObject(value)) {
		pending.push(value);
	}
};
/** @line 81 */
(n) => {
	let o = (r[n] = jr(r[n]));
	(s.isArray(o) || s.isPlainObject(o)) && t.push(o);
};
/** @line 98 */
(function formDataToJSON(formData) {
	function buildPath(path, value, target, index) {
		throwIfDepthExceeded(index);
		let name = path[index++];
		if (name === "__proto__") return true;
		const isNumericKey = Number.isFinite(+name);
		const isLast = index >= path.length;
		name = !name && utils_default.isArray(target) ? target.length : name;
		if (isLast) {
			if (utils_default.hasOwnProp(target, name)) {
				target[name] = normalizeArray(target[name]);
				target[name] = utils_default.isArray(target[name])
					? target[name].concat(value)
					: [target[name], value];
			} else {
				target[name] = value;
			}
			return !isNumericKey;
		}
		if (!utils_default.hasOwnProp(target, name) || !utils_default.isObject(target[name])) {
			target[name] = [];
		}
		const result = buildPath(path, value, target[name], index);
		if (result && utils_default.isArray(target[name])) {
			target[name] = arrayToObject(target[name]);
		}
		return !isNumericKey;
	}
	if (utils_default.isFormData(formData) && utils_default.isFunction(formData.entries)) {
		const obj = {};
		utils_default.forEachEntry(formData, (name, value) => {
			buildPath(parsePropPath(name), value, obj, 0);
		});
		return normalizeArrays(obj);
	}
	return null;
});
/** @line 98 */
(function qo(e) {
	function t(r, n, o, i) {
		Fr(i);
		let a = r[i++];
		if (a === "__proto__") return !0;
		let c = Number.isFinite(+a),
			l = i >= r.length;
		return (
			(a = !a && s.isArray(o) ? o.length : a),
			l
				? (s.hasOwnProp(o, a)
						? ((o[a] = jr(o[a])), (o[a] = s.isArray(o[a]) ? o[a].concat(n) : [o[a], n]))
						: (o[a] = n),
					!c)
				: ((!s.hasOwnProp(o, a) || !s.isObject(o[a])) && (o[a] = []),
					t(r, n, o[a], i) && s.isArray(o[a]) && (o[a] = Br(o[a])),
					!c)
		);
	}
	if (s.isFormData(e) && s.isFunction(e.entries)) {
		let r = {};
		return (
			s.forEachEntry(e, (n, o) => {
				t(Io(n), o, r, 0);
			}),
			Ho(r)
		);
	}
	return null;
});
/** @line 98 */
(function (e) {
	if (et.isFormData(e) && et.isFunction(e.entries)) {
		let t = {};
		et.forEachEntry(e, (e, r) => {
			!(function e(t, r, n, o) {
				eJ(o);
				let i = t[o++];
				if ("__proto__" === i) return !0;
				let a = Number.isFinite(+i),
					s = o >= t.length;
				return (
					((i = !i && et.isArray(n) ? n.length : i), s)
						? et.hasOwnProp(n, i)
							? ((n[i] = eK(n[i])), (n[i] = et.isArray(n[i]) ? n[i].concat(r) : [n[i], r]))
							: (n[i] = r)
						: ((et.hasOwnProp(n, i) && et.isObject(n[i])) || (n[i] = []),
							e(t, r, n[i], o) && et.isArray(n[i]) && (n[i] = eV(n[i]))),
					!a
				);
			})(
				(function (e) {
					let t,
						r = [],
						n = /[^.[\]]+|\[([^.[\]]*)]/g;
					for (; null !== (t = n.exec(e));)
						(eJ(r.length), r.push("[]" === t[0] ? "" : t[1] || t[0]));
					return r;
				})(e),
				r,
				t,
				0,
			);
		});
		let r = [t];
		for (; r.length;) {
			let e = r.pop();
			Object.keys(e).forEach((t) => {
				let n = (e[t] = eK(e[t]));
				(et.isArray(n) || et.isPlainObject(n)) && r.push(n);
			});
		}
		return t;
	}
	return null;
});
/** @line 98 */
(function e(t, r, n, o) {
	eJ(o);
	let i = t[o++];
	if ("__proto__" === i) return !0;
	let a = Number.isFinite(+i),
		s = o >= t.length;
	return (
		((i = !i && et.isArray(n) ? n.length : i), s)
			? et.hasOwnProp(n, i)
				? ((n[i] = eK(n[i])), (n[i] = et.isArray(n[i]) ? n[i].concat(r) : [n[i], r]))
				: (n[i] = r)
			: ((et.hasOwnProp(n, i) && et.isObject(n[i])) || (n[i] = []),
				e(t, r, n[i], o) && et.isArray(n[i]) && (n[i] = eV(n[i]))),
		!a
	);
});
/** @line 99 */
(function buildPath(path, value, target, index) {
	throwIfDepthExceeded(index);
	let name = path[index++];
	if (name === "__proto__") return true;
	const isNumericKey = Number.isFinite(+name);
	const isLast = index >= path.length;
	name = !name && utils_default.isArray(target) ? target.length : name;
	if (isLast) {
		if (utils_default.hasOwnProp(target, name)) {
			target[name] = normalizeArray(target[name]);
			target[name] = utils_default.isArray(target[name])
				? target[name].concat(value)
				: [target[name], value];
		} else {
			target[name] = value;
		}
		return !isNumericKey;
	}
	if (!utils_default.hasOwnProp(target, name) || !utils_default.isObject(target[name])) {
		target[name] = [];
	}
	const result = buildPath(path, value, target[name], index);
	if (result && utils_default.isArray(target[name])) {
		target[name] = arrayToObject(target[name]);
	}
	return !isNumericKey;
});
/** @line 99 */
(function t(r, n, o, i) {
	Fr(i);
	let a = r[i++];
	if (a === "__proto__") return !0;
	let c = Number.isFinite(+a),
		l = i >= r.length;
	return (
		(a = !a && s.isArray(o) ? o.length : a),
		l
			? (s.hasOwnProp(o, a)
					? ((o[a] = jr(o[a])), (o[a] = s.isArray(o[a]) ? o[a].concat(n) : [o[a], n]))
					: (o[a] = n),
				!c)
			: ((!s.hasOwnProp(o, a) || !s.isObject(o[a])) && (o[a] = []),
				t(r, n, o[a], i) && s.isArray(o[a]) && (o[a] = Br(o[a])),
				!c)
	);
});
/** @line 139 */
(e, r) => {
	!(function e(t, r, n, o) {
		eJ(o);
		let i = t[o++];
		if ("__proto__" === i) return !0;
		let a = Number.isFinite(+i),
			s = o >= t.length;
		return (
			((i = !i && et.isArray(n) ? n.length : i), s)
				? et.hasOwnProp(n, i)
					? ((n[i] = eK(n[i])), (n[i] = et.isArray(n[i]) ? n[i].concat(r) : [n[i], r]))
					: (n[i] = r)
				: ((et.hasOwnProp(n, i) && et.isObject(n[i])) || (n[i] = []),
					e(t, r, n[i], o) && et.isArray(n[i]) && (n[i] = eV(n[i]))),
			!a
		);
	})(
		(function (e) {
			let t,
				r = [],
				n = /[^.[\]]+|\[([^.[\]]*)]/g;
			for (; null !== (t = n.exec(e));) (eJ(r.length), r.push("[]" === t[0] ? "" : t[1] || t[0]));
			return r;
		})(e),
		r,
		t,
		0,
	);
};
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/isURLSameOrigin.js
 * @license MIT
 */
/** @line 4 */
(origin2) => (url) => {
	url = new URL(url, document.baseURI || platform_default.origin);
	return (
		origin2.protocol === url.protocol && origin2.host === url.host && origin2.port === url.port
	);
};
/** @line 4 */
(e) => (t) => (
	(t = new URL(t, document.baseURI || _.origin)),
	e.protocol === t.protocol && e.host === t.host && e.port === t.port
);
/** @line 4 */
(url) => {
	url = new URL(url, document.baseURI || platform_default.origin);
	return (
		origin2.protocol === url.protocol && origin2.host === url.host && origin2.port === url.port
	);
};
/** @line 4 */
(t) => (
	(t = new URL(t, document.baseURI || _.origin)),
	e.protocol === t.protocol && e.host === t.host && e.port === t.port
);
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/normalizeURLForProtocolCheck.js
 * @license MIT
 */
/** @line 12 */
(function Me(e) {
	if (typeof e != "string") return e;
	let t = 0;
	for (; t < e.length && e.charCodeAt(t) <= 32;) t++;
	return e.slice(t).replace(Vo, "");
});
/** @line 12 */
(function e3(e) {
	if ("string" != typeof e) return e;
	let t = 0;
	for (; t < e.length && 32 >= e.charCodeAt(t);) t++;
	return e.slice(t).replace(e4, "");
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/parseHeaders.js
 * @license MIT
 */
/** @line 41 */
(rawHeaders) => {
	const parsed = /* @__PURE__ */ Object.create(null);
	let key;
	let val;
	let i;
	rawHeaders &&
		rawHeaders.split("\n").forEach(function parser(line) {
			i = line.indexOf(":");
			key = line.substring(0, i).trim().toLowerCase();
			val = line.substring(i + 1).trim();
			const hasKey = utils_default.hasOwnProp(parsed, key);
			if (!key || (hasKey && utils_default.hasOwnProp(ignoreDuplicateOf, key))) {
				return;
			}
			if (key === "set-cookie") {
				if (hasKey) {
					parsed[key].push(val);
				} else {
					parsed[key] = [val];
				}
			} else {
				parsed[key] = hasKey ? parsed[key] + ", " + val : val;
			}
		});
	return parsed;
};
/** @line 41 */
(e) => {
	let t = Object.create(null),
		r,
		n,
		o;
	return (
		e &&
			e
				.split(`
`)
				.forEach(function (a) {
					((o = a.indexOf(":")),
						(r = a.substring(0, o).trim().toLowerCase()),
						(n = a.substring(o + 1).trim()));
					let c = s.hasOwnProp(t, r);
					!r ||
						(c && s.hasOwnProp(fo, r)) ||
						(r === "set-cookie"
							? c
								? t[r].push(n)
								: (t[r] = [n])
							: (t[r] = c ? t[r] + ", " + n : n));
				}),
		t
	);
};
/** @line 49 */
(function parser(line) {
	i = line.indexOf(":");
	key = line.substring(0, i).trim().toLowerCase();
	val = line.substring(i + 1).trim();
	const hasKey = utils_default.hasOwnProp(parsed, key);
	if (!key || (hasKey && utils_default.hasOwnProp(ignoreDuplicateOf, key))) {
		return;
	}
	if (key === "set-cookie") {
		if (hasKey) {
			parsed[key].push(val);
		} else {
			parsed[key] = [val];
		}
	} else {
		parsed[key] = hasKey ? parsed[key] + ", " + val : val;
	}
});
/** @line 49 */
(function (a) {
	((o = a.indexOf(":")),
		(r = a.substring(0, o).trim().toLowerCase()),
		(n = a.substring(o + 1).trim()));
	let c = s.hasOwnProp(t, r);
	!r ||
		(c && s.hasOwnProp(fo, r)) ||
		(r === "set-cookie" ? (c ? t[r].push(n) : (t[r] = [n])) : (t[r] = c ? t[r] + ", " + n : n));
});
/** @line 49 */
(function (e) {
	((o = e.indexOf(":")),
		(r = e.substring(0, o).trim().toLowerCase()),
		(n = e.substring(o + 1).trim()));
	let t = et.hasOwnProp(s, r);
	!r ||
		(t && et.hasOwnProp(er, r)) ||
		("set-cookie" === r ? (t ? s[r].push(n) : (s[r] = [n])) : (s[r] = t ? s[r] + ", " + n : n));
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/progressEventReducer.js
 * @license MIT
 */
/** @line 5 */
(listener, isDownloadStream, freq = 3) => {
	let bytesNotified = 0;
	const _speedometer = speedometer_default(50, 250);
	return throttle_default((e) => {
		if (!e || !utils_default.isNumber(e.loaded)) {
			return;
		}
		const rawLoaded = e.loaded;
		const total = e.lengthComputable ? e.total : void 0;
		const loaded = Math.max(0, total != null ? Math.min(rawLoaded, total) : rawLoaded);
		const progressBytes = Math.max(0, loaded - bytesNotified);
		const rate = _speedometer(progressBytes);
		bytesNotified = Math.max(bytesNotified, loaded);
		const data = {
			loaded,
			total,
			progress: total ? loaded / total : void 0,
			bytes: progressBytes,
			rate: rate ? rate : void 0,
			estimated: rate && total ? (total - loaded) / rate : void 0,
			event: e,
			lengthComputable: total != null,
			[isDownloadStream ? "download" : "upload"]: true,
		};
		listener(data);
	}, freq);
};
/** @line 5 */
(e, t, r = 3) => {
	let n = 0,
		o = Ir(50, 250);
	return Hr((i) => {
		if (!i || !s.isNumber(i.loaded)) return;
		let a = i.loaded,
			c = i.lengthComputable ? i.total : void 0,
			l = Math.max(0, c != null ? Math.min(a, c) : a),
			u = Math.max(0, l - n),
			d = o(u);
		n = Math.max(n, l);
		let m = {
			loaded: l,
			total: c,
			progress: c ? l / c : void 0,
			bytes: u,
			rate: d || void 0,
			estimated: d && c ? (c - l) / d : void 0,
			event: i,
			lengthComputable: c != null,
			[t ? "download" : "upload"]: !0,
		};
		e(m);
	}, r);
};
/** @line 5 */
(e, t, r = 3) => {
	let n = 0,
		o = e8(50, 250);
	return e7((r) => {
		if (!r || !et.isNumber(r.loaded)) return;
		let i = r.loaded,
			a = r.lengthComputable ? r.total : void 0,
			s = Math.max(0, null != a ? Math.min(i, a) : i),
			l = Math.max(0, s - n),
			u = o(l);
		((n = Math.max(n, s)),
			e({
				loaded: s,
				total: a,
				progress: a ? s / a : void 0,
				bytes: l,
				rate: u || void 0,
				estimated: u && a ? (a - s) / u : void 0,
				event: r,
				lengthComputable: null != a,
				[t ? "download" : "upload"]: !0,
			}));
	}, r);
};
/** @line 9 */
(e) => {
	if (!e || !utils_default.isNumber(e.loaded)) {
		return;
	}
	const rawLoaded = e.loaded;
	const total = e.lengthComputable ? e.total : void 0;
	const loaded = Math.max(0, total != null ? Math.min(rawLoaded, total) : rawLoaded);
	const progressBytes = Math.max(0, loaded - bytesNotified);
	const rate = _speedometer(progressBytes);
	bytesNotified = Math.max(bytesNotified, loaded);
	const data = {
		loaded,
		total,
		progress: total ? loaded / total : void 0,
		bytes: progressBytes,
		rate: rate ? rate : void 0,
		estimated: rate && total ? (total - loaded) / rate : void 0,
		event: e,
		lengthComputable: total != null,
		[isDownloadStream ? "download" : "upload"]: true,
	};
	listener(data);
};
/** @line 9 */
(i) => {
	if (!i || !s.isNumber(i.loaded)) return;
	let a = i.loaded,
		c = i.lengthComputable ? i.total : void 0,
		l = Math.max(0, c != null ? Math.min(a, c) : a),
		u = Math.max(0, l - n),
		d = o(u);
	n = Math.max(n, l);
	let m = {
		loaded: l,
		total: c,
		progress: c ? l / c : void 0,
		bytes: u,
		rate: d || void 0,
		estimated: d && c ? (c - l) / d : void 0,
		event: i,
		lengthComputable: c != null,
		[t ? "download" : "upload"]: !0,
	};
	e(m);
};
/** @line 9 */
(r) => {
	if (!r || !et.isNumber(r.loaded)) return;
	let i = r.loaded,
		a = r.lengthComputable ? r.total : void 0,
		s = Math.max(0, null != a ? Math.min(i, a) : i),
		l = Math.max(0, s - n),
		u = o(l);
	((n = Math.max(n, s)),
		e({
			loaded: s,
			total: a,
			progress: a ? s / a : void 0,
			bytes: l,
			rate: u || void 0,
			estimated: u && a ? (a - s) / u : void 0,
			event: r,
			lengthComputable: null != a,
			[t ? "download" : "upload"]: !0,
		}));
};
/** @line 37 */
(total, throttled) => {
	const lengthComputable = total != null;
	return [
		(loaded) =>
			throttled[0]({
				lengthComputable,
				total,
				loaded,
			}),
		throttled[1],
	];
};
/** @line 37 */
(e, t) => {
	let r = null != e;
	return [(n) => t[0]({ lengthComputable: r, total: e, loaded: n }), t[1]];
};
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/resolveConfig.js
 * @license MIT
 */
/** @line 27 */
(function resolveConfig(config, readXsrfCookie = readCookie) {
	const newConfig = mergeConfig({}, config);
	const own2 = (key) => (utils_default.hasOwnProp(newConfig, key) ? newConfig[key] : void 0);
	const data = own2("data");
	let withXSRFToken = own2("withXSRFToken");
	const xsrfHeaderName = own2("xsrfHeaderName");
	const xsrfCookieName = own2("xsrfCookieName");
	let headers = own2("headers");
	const auth = own2("auth");
	const baseURL = own2("baseURL");
	const allowAbsoluteUrls = own2("allowAbsoluteUrls");
	const url = own2("url");
	newConfig.headers = headers = AxiosHeaders_default.from(headers);
	newConfig.url = buildURL(
		buildFullPath(baseURL, url, allowAbsoluteUrls, newConfig),
		own2("params"),
		own2("paramsSerializer"),
	);
	if (auth) {
		const username = utils_default.getSafeProp(auth, "username") || "";
		const password = utils_default.getSafeProp(auth, "password") || "";
		const transitional2 = own2("transitional");
		const encodeUsername =
			transitional2 &&
			utils_default.hasOwnProp(transitional2, "encodeBasicAuthUsername") &&
			transitional2.encodeBasicAuthUsername === true;
		try {
			headers.set(
				"Authorization",
				// Preserve legacy username bytes unless the caller opts in to UTF-8.
				"Basic " +
					btoa(
						(encodeUsername ? encodeUTF8(username) : username) +
							":" +
							(password ? encodeUTF8(password) : ""),
					),
			);
		} catch (e) {
			throw AxiosError_default.from(e, AxiosError_default.ERR_BAD_OPTION_VALUE, config);
		}
	}
	if (utils_default.isFormData(data)) {
		const getHeaders = utils_default.getSafeProp(data, "getHeaders");
		if (
			platform_default.hasStandardBrowserEnv ||
			platform_default.hasStandardBrowserWebWorkerEnv ||
			utils_default.isReactNative(data)
		) {
			headers.setContentType(void 0);
		} else if (utils_default.isFunction(getHeaders)) {
			setFormDataHeaders(headers, getHeaders.call(data), own2("formDataHeaderPolicy"));
		}
	}
	if (platform_default.hasStandardBrowserEnv) {
		if (utils_default.isFunction(withXSRFToken)) {
			withXSRFToken = withXSRFToken(newConfig);
		}
		const shouldSendXSRF =
			withXSRFToken === true || (withXSRFToken == null && isURLSameOrigin_default(newConfig.url));
		if (shouldSendXSRF) {
			const xsrfValue = xsrfHeaderName && xsrfCookieName && readXsrfCookie(xsrfCookieName);
			if (xsrfValue) {
				headers.set(xsrfHeaderName, xsrfValue);
			}
		}
	}
	return newConfig;
});
/** @line 27 */
(function ts(e, t = es) {
	let r = J({}, e),
		n = (w) => (s.hasOwnProp(r, w) ? r[w] : void 0),
		o = n("data"),
		i = n("withXSRFToken"),
		a = n("xsrfHeaderName"),
		c = n("xsrfCookieName"),
		l = n("headers"),
		u = n("auth"),
		d = n("baseURL"),
		m = n("allowAbsoluteUrls"),
		y = n("url");
	if (
		((r.headers = l = C.from(l)),
		(r.url = Be(Ve(d, y, m, r), n("params"), n("paramsSerializer"))),
		u)
	) {
		let w = s.getSafeProp(u, "username") || "",
			O = s.getSafeProp(u, "password") || "",
			x = n("transitional"),
			E = x && s.hasOwnProp(x, "encodeBasicAuthUsername") && x.encodeBasicAuthUsername === !0;
		try {
			l.set("Authorization", "Basic " + btoa((E ? Wr(w) : w) + ":" + (O ? Wr(O) : "")));
		} catch (P) {
			throw p.from(P, p.ERR_BAD_OPTION_VALUE, e);
		}
	}
	if (s.isFormData(o)) {
		let w = s.getSafeProp(o, "getHeaders");
		_.hasStandardBrowserEnv || _.hasStandardBrowserWebWorkerEnv || s.isReactNative(o)
			? l.setContentType(void 0)
			: s.isFunction(w) && Vt(l, w.call(o), n("formDataHeaderPolicy"));
	}
	if (
		_.hasStandardBrowserEnv &&
		(s.isFunction(i) && (i = i(r)), i === !0 || (i == null && qr(r.url)))
	) {
		let O = a && c && t(c);
		O && l.set(a, O);
	}
	return r;
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/sanitizeHeaderValue.js
 * @license MIT
 */
/** @line 38 */
(function sanitizeValue(value, invalidChars) {
	if (utils_default.isArray(value)) {
		return value.map((item) => sanitizeValue(item, invalidChars));
	}
	return trimSPorHTAB(String(value).replace(invalidChars, ""));
});
/** @line 38 */
(function Et(e, t) {
	return s.isArray(e) ? e.map((r) => Et(r, t)) : po(String(e).replace(t, ""));
});
/** @line 38 */
(function ei(e, t) {
	return et.isArray(e)
		? e.map((e) => ei(e, t))
		: (function (e) {
				let t = 0,
					r = e.length;
				for (; t < r;) {
					let r = e.charCodeAt(t);
					if (9 !== r && 32 !== r) break;
					t += 1;
				}
				for (; r > t;) {
					let t = e.charCodeAt(r - 1);
					if (9 !== t && 32 !== t) break;
					r -= 1;
				}
				return 0 === t && r === e.length ? e : e.slice(t, r);
			})(String(e).replace(t, ""));
});
/** @line 52 */
(function toByteStringHeaderObject(headers) {
	const byteStringHeaders = /* @__PURE__ */ Object.create(null);
	utils_default.forEach(headers.toJSON(), (value, header) => {
		byteStringHeaders[header] = sanitizeByteStringHeaderValue(value);
	});
	return byteStringHeaders;
});
/** @line 52 */
(function nt(e) {
	let t = Object.create(null);
	return (
		s.forEach(e.toJSON(), (r, n) => {
			t[n] = yo(r);
		}),
		t
	);
});
/** @line 52 */
(function ea(e) {
	let t = Object.create(null);
	return (
		et.forEach(e.toJSON(), (e, r) => {
			t[r] = ei(e, eo);
		}),
		t
	);
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/speedometer.js
 * @license MIT
 */
/** @line 9 */
(function speedometer(samplesCount, min) {
	samplesCount = samplesCount || 10;
	const bytes = new Array(samplesCount);
	const timestamps = new Array(samplesCount);
	let head = 0;
	let tail = 0;
	let firstSampleTS;
	min = min !== void 0 ? min : 1e3;
	return function push(chunkLength) {
		const now = Date.now();
		const startedAt = timestamps[tail];
		if (!firstSampleTS) {
			firstSampleTS = now;
		}
		bytes[head] = chunkLength;
		timestamps[head] = now;
		let i = tail;
		let bytesCount = 0;
		while (i !== head) {
			bytesCount += bytes[i++];
			i = i % samplesCount;
		}
		head = (head + 1) % samplesCount;
		if (head === tail) {
			tail = (tail + 1) % samplesCount;
		}
		if (now - firstSampleTS < min) {
			return;
		}
		const passed = startedAt && now - startedAt;
		return passed ? Math.round((bytesCount * 1e3) / passed) : void 0;
	};
});
/** @line 9 */
(function vo(e, t) {
	e = e || 10;
	let r = new Array(e),
		n = new Array(e),
		o = 0,
		i = 0,
		a;
	return (
		(t = t !== void 0 ? t : 1e3),
		function (l) {
			let u = Date.now(),
				d = n[i];
			(a || (a = u), (r[o] = l), (n[o] = u));
			let m = i,
				y = 0;
			for (; m !== o;) ((y += r[m++]), (m = m % e));
			if (((o = (o + 1) % e), o === i && (i = (i + 1) % e), u - a < t)) return;
			let w = d && u - d;
			return w ? Math.round((y * 1e3) / w) : void 0;
		}
	);
});
/** @line 9 */
(function (e, t) {
	let r,
		n = Array((e = e || 10)),
		o = Array(e),
		i = 0,
		a = 0;
	return (
		(t = void 0 !== t ? t : 1e3),
		function (s) {
			let l = Date.now(),
				u = o[a];
			(r || (r = l), (n[i] = s), (o[i] = l));
			let c = a,
				f = 0;
			for (; c !== i;) ((f += n[c++]), (c %= e));
			if (((i = (i + 1) % e) === a && (a = (a + 1) % e), l - r < t)) return;
			let d = u && l - u;
			return d ? Math.round((1e3 * f) / d) : void 0;
		}
	);
});
/** @line 19 */
(function push(chunkLength) {
	const now = Date.now();
	const startedAt = timestamps[tail];
	if (!firstSampleTS) {
		firstSampleTS = now;
	}
	bytes[head] = chunkLength;
	timestamps[head] = now;
	let i = tail;
	let bytesCount = 0;
	while (i !== head) {
		bytesCount += bytes[i++];
		i = i % samplesCount;
	}
	head = (head + 1) % samplesCount;
	if (head === tail) {
		tail = (tail + 1) % samplesCount;
	}
	if (now - firstSampleTS < min) {
		return;
	}
	const passed = startedAt && now - startedAt;
	return passed ? Math.round((bytesCount * 1e3) / passed) : void 0;
});
/** @line 19 */
(function (l) {
	let u = Date.now(),
		d = n[i];
	(a || (a = u), (r[o] = l), (n[o] = u));
	let m = i,
		y = 0;
	for (; m !== o;) ((y += r[m++]), (m = m % e));
	if (((o = (o + 1) % e), o === i && (i = (i + 1) % e), u - a < t)) return;
	let w = d && u - d;
	return w ? Math.round((y * 1e3) / w) : void 0;
});
/** @line 19 */
(function (s) {
	let l = Date.now(),
		u = o[a];
	(r || (r = l), (n[i] = s), (o[i] = l));
	let c = a,
		f = 0;
	for (; c !== i;) ((f += n[c++]), (c %= e));
	if (((i = (i + 1) % e) === a && (a = (a + 1) % e), l - r < t)) return;
	let d = u && l - u;
	return d ? Math.round((1e3 * f) / d) : void 0;
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/throttle.js
 * @license MIT
 */
/** @line 7 */
(function throttle(fn, freq) {
	let timestamp = 0;
	let threshold = 1e3 / freq;
	let lastArgs;
	let timer;
	const invoke = (args, now = Date.now()) => {
		timestamp = now;
		lastArgs = null;
		if (timer) {
			clearTimeout(timer);
			timer = null;
		}
		fn(...args);
	};
	const throttled = (...args) => {
		const now = Date.now();
		const passed = now - timestamp;
		if (passed >= threshold) {
			invoke(args, now);
		} else {
			lastArgs = args;
			if (!timer) {
				timer = setTimeout(() => {
					timer = null;
					invoke(lastArgs);
				}, threshold - passed);
			}
		}
	};
	const flush = () => lastArgs && invoke(lastArgs);
	const flushWith = (...args) => invoke(args);
	return [throttled, flush, flushWith];
});
/** @line 7 */
(function Wo(e, t) {
	let r = 0,
		n = 1e3 / t,
		o,
		i,
		a = (d, m = Date.now()) => {
			((r = m), (o = null), i && (clearTimeout(i), (i = null)), e(...d));
		};
	return [
		(...d) => {
			let m = Date.now(),
				y = m - r;
			y >= n
				? a(d, m)
				: ((o = d),
					i ||
						(i = setTimeout(() => {
							((i = null), a(o));
						}, n - y)));
		},
		() => o && a(o),
		(...d) => a(d),
	];
});
/** @line 7 */
(function (e, t) {
	let r,
		n,
		o = 0,
		i = 1e3 / t,
		a = (t, i = Date.now()) => {
			((o = i), (r = null), n && (clearTimeout(n), (n = null)), e(...t));
		};
	return [
		(...e) => {
			let t = Date.now(),
				s = t - o;
			s >= i
				? a(e, t)
				: ((r = e),
					n ||
						(n = setTimeout(() => {
							((n = null), a(r));
						}, i - s)));
		},
		() => r && a(r),
		(...e) => a(e),
	];
});
/** @line 13 */
(args, now = Date.now()) => {
	timestamp = now;
	lastArgs = null;
	if (timer) {
		clearTimeout(timer);
		timer = null;
	}
	fn(...args);
};
/** @line 23 */
(...args) => {
	const now = Date.now();
	const passed = now - timestamp;
	if (passed >= threshold) {
		invoke(args, now);
	} else {
		lastArgs = args;
		if (!timer) {
			timer = setTimeout(() => {
				timer = null;
				invoke(lastArgs);
			}, threshold - passed);
		}
	}
};
/** @line 23 */
(...d) => {
	let m = Date.now(),
		y = m - r;
	y >= n
		? a(d, m)
		: ((o = d),
			i ||
				(i = setTimeout(() => {
					((i = null), a(o));
				}, n - y)));
};
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/toFormData.js
 * @license MIT
 */
/** @line 44 */
(function renderKey(path, key, dots) {
	if (!path) return key;
	return path
		.concat(key)
		.map(function each(token, i) {
			token = removeBrackets(token);
			return !dots && i ? "[" + token + "]" : token;
		})
		.join(dots ? "." : "");
});
/** @line 44 */
(function xt(e, t, r) {
	return e
		? e
				.concat(t)
				.map(function (o, i) {
					return ((o = Sr(o)), !r && i ? "[" + o + "]" : o);
				})
				.join(r ? "." : "")
		: t;
});
/** @line 94 */
(function toFormData(obj, formData, options) {
	if (!utils_default.isObject(obj)) {
		throw new TypeError("target must be an object");
	}
	formData = formData || new (null_default || FormData)();
	const option = (name, fallback) => {
		const value = utils_default.getSafeProp(options, name);
		return utils_default.isUndefined(value) ? fallback : value;
	};
	const metaTokens = option("metaTokens", true);
	const visitor = option("visitor") || defaultVisitor;
	const dots = option("dots", false);
	const indexes = option("indexes", false);
	const _Blob = option("Blob") || (typeof Blob !== "undefined" && Blob);
	const maxDepth = option("maxDepth", DEFAULT_FORM_DATA_MAX_DEPTH);
	const useBlob = _Blob && utils_default.isSpecCompliantForm(formData);
	const stack = [];
	if (!utils_default.isFunction(visitor)) {
		throw new TypeError("visitor must be a function");
	}
	function convertValue(value) {
		if (value === null) return "";
		if (utils_default.isDate(value)) {
			return value.toISOString();
		}
		if (utils_default.isBoolean(value)) {
			return value.toString();
		}
		if (!useBlob && utils_default.isBlob(value)) {
			throw new AxiosError_default("Blob is not supported. Use a Buffer instead.");
		}
		if (utils_default.isArrayBuffer(value) || utils_default.isTypedArray(value)) {
			if (useBlob && typeof _Blob === "function") {
				return new _Blob([value]);
			}
			if (null_default && null_default.isBufferAvailable()) {
				return null_default.from(value);
			}
			throw new AxiosError_default(
				"Blob is not supported. Use a Buffer instead.",
				AxiosError_default.ERR_NOT_SUPPORT,
			);
		}
		return value;
	}
	function throwIfMaxDepthExceeded(depth) {
		if (depth > maxDepth) {
			throw new AxiosError_default(
				"Object is too deeply nested (" + depth + " levels). Max depth: " + maxDepth,
				AxiosError_default.ERR_FORM_DATA_DEPTH_EXCEEDED,
			);
		}
	}
	function stringifyWithDepthLimit(value, depth) {
		if (maxDepth === Infinity) {
			return JSON.stringify(value);
		}
		const ancestors = [];
		return JSON.stringify(value, function limitDepth(_key, currentValue) {
			if (!utils_default.isObject(currentValue)) {
				return currentValue;
			}
			while (ancestors.length && ancestors[ancestors.length - 1] !== this) {
				ancestors.pop();
			}
			ancestors.push(currentValue);
			throwIfMaxDepthExceeded(depth + ancestors.length - 1);
			return currentValue;
		});
	}
	function defaultVisitor(value, key, path) {
		let arr = value;
		if (utils_default.isReactNative(formData) && utils_default.isReactNativeBlob(value)) {
			formData.append(renderKey(path, key, dots), convertValue(value));
			return false;
		}
		if (value && !path && typeof value === "object") {
			if (utils_default.endsWith(key, "{}")) {
				key = metaTokens ? key : key.slice(0, -2);
				value = stringifyWithDepthLimit(value, 1);
			} else if (
				(utils_default.isArray(value) && isFlatArray(value)) ||
				((utils_default.isFileList(value) || utils_default.endsWith(key, "[]")) &&
					(arr = utils_default.toArray(value)))
			) {
				key = removeBrackets(key);
				arr.forEach(function each(el, index) {
					!(utils_default.isUndefined(el) || el === null) &&
						formData.append(
							// eslint-disable-next-line no-nested-ternary
							indexes === true
								? renderKey([key], index, dots)
								: indexes === null
									? key
									: key + "[]",
							convertValue(el),
						);
				});
				return false;
			}
		}
		if (isVisitable(value)) {
			return true;
		}
		formData.append(renderKey(path, key, dots), convertValue(value));
		return false;
	}
	const exposedHelpers = Object.assign(predicates, {
		defaultVisitor,
		convertValue,
		isVisitable,
	});
	function build(value, path, depth = 0) {
		if (utils_default.isUndefined(value)) return;
		throwIfMaxDepthExceeded(depth);
		if (stack.indexOf(value) !== -1) {
			throw new Error("Circular reference detected in " + path.join("."));
		}
		stack.push(value);
		utils_default.forEach(value, function each(el, key) {
			const result =
				!(utils_default.isUndefined(el) || el === null) &&
				visitor.call(
					formData,
					el,
					utils_default.isString(key) ? key.trim() : key,
					path,
					exposedHelpers,
				);
			if (result === true) {
				build(el, path ? path.concat(key) : [key], depth + 1);
			}
		});
		stack.pop();
	}
	if (!utils_default.isObject(obj)) {
		throw new TypeError("data must be an object");
	}
	build(obj);
	return formData;
});
/** @line 94 */
(function Uo(e, t, r) {
	if (!s.isObject(e)) throw new TypeError("target must be an object");
	t = t || new (ne || FormData)();
	let n = (b, h) => {
			let f = s.getSafeProp(r, b);
			return s.isUndefined(f) ? h : f;
		},
		o = n("metaTokens", !0),
		i = n("visitor") || x,
		a = n("dots", !1),
		c = n("indexes", !1),
		l = n("Blob") || (typeof Blob < "u" && Blob),
		u = n("maxDepth", _t),
		d = l && s.isSpecCompliantForm(t),
		m = [];
	if (!s.isFunction(i)) throw new TypeError("visitor must be a function");
	function y(b) {
		if (b === null) return "";
		if (s.isDate(b)) return b.toISOString();
		if (s.isBoolean(b)) return b.toString();
		if (!d && s.isBlob(b)) throw new p("Blob is not supported. Use a Buffer instead.");
		if (s.isArrayBuffer(b) || s.isTypedArray(b)) {
			if (d && typeof l == "function") return new l([b]);
			if (ne && ne.isBufferAvailable()) return ne.from(b);
			throw new p("Blob is not supported. Use a Buffer instead.", p.ERR_NOT_SUPPORT);
		}
		return b;
	}
	function w(b) {
		if (b > u)
			throw new p(
				"Object is too deeply nested (" + b + " levels). Max depth: " + u,
				p.ERR_FORM_DATA_DEPTH_EXCEEDED,
			);
	}
	function O(b, h) {
		if (u === 1 / 0) return JSON.stringify(b);
		let f = [];
		return JSON.stringify(b, function (R, F) {
			if (!s.isObject(F)) return F;
			for (; f.length && f[f.length - 1] !== this;) f.pop();
			return (f.push(F), w(h + f.length - 1), F);
		});
	}
	function x(b, h, f) {
		let T = b;
		if (s.isReactNative(t) && s.isReactNativeBlob(b)) return (t.append(xt(f, h, a), y(b)), !1);
		if (b && !f && typeof b == "object") {
			if (s.endsWith(h, "{}")) ((h = o ? h : h.slice(0, -2)), (b = O(b, 1)));
			else if (
				(s.isArray(b) && Do(b)) ||
				((s.isFileList(b) || s.endsWith(h, "[]")) && (T = s.toArray(b)))
			)
				return (
					(h = Sr(h)),
					T.forEach(function (F, S) {
						!(s.isUndefined(F) || F === null) &&
							t.append(c === !0 ? xt([h], S, a) : c === null ? h : h + "[]", y(F));
					}),
					!1
				);
		}
		return At(b) ? !0 : (t.append(xt(f, h, a), y(b)), !1);
	}
	let E = Object.assign(No, { defaultVisitor: x, convertValue: y, isVisitable: At });
	function P(b, h, f = 0) {
		if (!s.isUndefined(b)) {
			if ((w(f), m.indexOf(b) !== -1))
				throw new Error("Circular reference detected in " + h.join("."));
			(m.push(b),
				s.forEach(b, function (R, F) {
					(!(s.isUndefined(R) || R === null) &&
						i.call(t, R, s.isString(F) ? F.trim() : F, h, E)) === !0 &&
						P(R, h ? h.concat(F) : [F], f + 1);
				}),
				m.pop());
		}
	}
	if (!s.isObject(e)) throw new TypeError("data must be an object");
	return (P(e), t);
});
/** @line 94 */
(function (e, t, r) {
	if (!et.isObject(e)) throw TypeError("target must be an object");
	t = t || new FormData();
	let n = (e, t) => {
			let n = et.getSafeProp(r, e);
			return et.isUndefined(n) ? t : n;
		},
		o = n("metaTokens", !0),
		i = n("visitor") || p,
		a = n("dots", !1),
		s = n("indexes", !1),
		l = n("Blob") || ("u" > typeof Blob && Blob),
		u = n("maxDepth", 100),
		c = l && et.isSpecCompliantForm(t),
		f = [];
	if (!et.isFunction(i)) throw TypeError("visitor must be a function");
	function d(e) {
		if (null === e) return "";
		if (et.isDate(e)) return e.toISOString();
		if (et.isBoolean(e)) return e.toString();
		if (!c && et.isBlob(e)) throw new ew("Blob is not supported. Use a Buffer instead.");
		if (et.isArrayBuffer(e) || et.isTypedArray(e)) {
			if (c && "function" == typeof l) return new l([e]);
			throw new ew("Blob is not supported. Use a Buffer instead.", ew.ERR_NOT_SUPPORT);
		}
		return e;
	}
	function h(e) {
		if (e > u)
			throw new ew(
				"Object is too deeply nested (" + e + " levels). Max depth: " + u,
				ew.ERR_FORM_DATA_DEPTH_EXCEEDED,
			);
	}
	function p(e, r, n) {
		let i = e;
		if (et.isReactNative(t) && et.isReactNativeBlob(e)) return (t.append(eR(n, r, a), d(e)), !1);
		if (e && !n && "object" == typeof e)
			if (et.endsWith(r, "{}"))
				((r = o ? r : r.slice(0, -2)),
					(e = (function (e) {
						if (1 / 0 === u) return JSON.stringify(e);
						let t = [];
						return JSON.stringify(e, function (e, r) {
							if (!et.isObject(r)) return r;
							for (; t.length && t[t.length - 1] !== this;) t.pop();
							return (t.push(r), h(1 + t.length - 1), r);
						});
					})(e)));
			else {
				var l;
				if (
					(et.isArray(e) && ((l = e), et.isArray(l) && !l.some(eO))) ||
					((et.isFileList(e) || et.endsWith(r, "[]")) && (i = et.toArray(e)))
				)
					return (
						(r = eE(r)),
						i.forEach(function (e, n) {
							et.isUndefined(e) ||
								null === e ||
								t.append(!0 === s ? eR([r], n, a) : null === s ? r : r + "[]", d(e));
						}),
						!1
					);
			}
		return !!eO(e) || (t.append(eR(n, r, a), d(e)), !1);
	}
	let m = Object.assign(eS, { defaultVisitor: p, convertValue: d, isVisitable: eO });
	if (!et.isObject(e)) throw TypeError("data must be an object");
	return (
		!(function e(r, n, o = 0) {
			if (!et.isUndefined(r)) {
				if ((h(o), -1 !== f.indexOf(r)))
					throw Error("Circular reference detected in " + n.join("."));
				(f.push(r),
					et.forEach(r, function (r, a) {
						!0 ===
							(!(et.isUndefined(r) || null === r) &&
								i.call(t, r, et.isString(a) ? a.trim() : a, n, m)) &&
							e(r, n ? n.concat(a) : [a], o + 1);
					}),
					f.pop());
			}
		})(e),
		t
	);
});
/** @line 94 */
(function (e) {
	if (1 / 0 === u) return JSON.stringify(e);
	let t = [];
	return JSON.stringify(e, function (e, r) {
		if (!et.isObject(r)) return r;
		for (; t.length && t[t.length - 1] !== this;) t.pop();
		return (t.push(r), h(1 + t.length - 1), r);
	});
});
/** @line 94 */
(function e(r, n, o = 0) {
	if (!et.isUndefined(r)) {
		if ((h(o), -1 !== f.indexOf(r))) throw Error("Circular reference detected in " + n.join("."));
		(f.push(r),
			et.forEach(r, function (r, a) {
				!0 ===
					(!(et.isUndefined(r) || null === r) &&
						i.call(t, r, et.isString(a) ? a.trim() : a, n, m)) &&
					e(r, n ? n.concat(a) : [a], o + 1);
			}),
			f.pop());
	}
});
/** @line 121 */
(function convertValue(value) {
	if (value === null) return "";
	if (utils_default.isDate(value)) {
		return value.toISOString();
	}
	if (utils_default.isBoolean(value)) {
		return value.toString();
	}
	if (!useBlob && utils_default.isBlob(value)) {
		throw new AxiosError_default("Blob is not supported. Use a Buffer instead.");
	}
	if (utils_default.isArrayBuffer(value) || utils_default.isTypedArray(value)) {
		if (useBlob && typeof _Blob === "function") {
			return new _Blob([value]);
		}
		if (null_default && null_default.isBufferAvailable()) {
			return null_default.from(value);
		}
		throw new AxiosError_default(
			"Blob is not supported. Use a Buffer instead.",
			AxiosError_default.ERR_NOT_SUPPORT,
		);
	}
	return value;
});
/** @line 121 */
(function y(b) {
	if (b === null) return "";
	if (s.isDate(b)) return b.toISOString();
	if (s.isBoolean(b)) return b.toString();
	if (!d && s.isBlob(b)) throw new p("Blob is not supported. Use a Buffer instead.");
	if (s.isArrayBuffer(b) || s.isTypedArray(b)) {
		if (d && typeof l == "function") return new l([b]);
		if (ne && ne.isBufferAvailable()) return ne.from(b);
		throw new p("Blob is not supported. Use a Buffer instead.", p.ERR_NOT_SUPPORT);
	}
	return b;
});
/** @line 121 */
(function d(e) {
	if (null === e) return "";
	if (et.isDate(e)) return e.toISOString();
	if (et.isBoolean(e)) return e.toString();
	if (!c && et.isBlob(e)) throw new ew("Blob is not supported. Use a Buffer instead.");
	if (et.isArrayBuffer(e) || et.isTypedArray(e)) {
		if (c && "function" == typeof l) return new l([e]);
		throw new ew("Blob is not supported. Use a Buffer instead.", ew.ERR_NOT_SUPPORT);
	}
	return e;
});
/** @line 161 */
(function stringifyWithDepthLimit(value, depth) {
	if (maxDepth === Infinity) {
		return JSON.stringify(value);
	}
	const ancestors = [];
	return JSON.stringify(value, function limitDepth(_key, currentValue) {
		if (!utils_default.isObject(currentValue)) {
			return currentValue;
		}
		while (ancestors.length && ancestors[ancestors.length - 1] !== this) {
			ancestors.pop();
		}
		ancestors.push(currentValue);
		throwIfMaxDepthExceeded(depth + ancestors.length - 1);
		return currentValue;
	});
});
/** @line 161 */
(function O(b, h) {
	if (u === 1 / 0) return JSON.stringify(b);
	let f = [];
	return JSON.stringify(b, function (R, F) {
		if (!s.isObject(F)) return F;
		for (; f.length && f[f.length - 1] !== this;) f.pop();
		return (f.push(F), w(h + f.length - 1), F);
	});
});
/** @line 168 */
(function limitDepth(_key, currentValue) {
	if (!utils_default.isObject(currentValue)) {
		return currentValue;
	}
	while (ancestors.length && ancestors[ancestors.length - 1] !== this) {
		ancestors.pop();
	}
	ancestors.push(currentValue);
	throwIfMaxDepthExceeded(depth + ancestors.length - 1);
	return currentValue;
});
/** @line 168 */
(function (R, F) {
	if (!s.isObject(F)) return F;
	for (; f.length && f[f.length - 1] !== this;) f.pop();
	return (f.push(F), w(h + f.length - 1), F);
});
/** @line 168 */
(function (e, r) {
	if (!et.isObject(r)) return r;
	for (; t.length && t[t.length - 1] !== this;) t.pop();
	return (t.push(r), h(1 + t.length - 1), r);
});
/** @line 194 */
(function defaultVisitor(value, key, path) {
	let arr = value;
	if (utils_default.isReactNative(formData) && utils_default.isReactNativeBlob(value)) {
		formData.append(renderKey(path, key, dots), convertValue(value));
		return false;
	}
	if (value && !path && typeof value === "object") {
		if (utils_default.endsWith(key, "{}")) {
			key = metaTokens ? key : key.slice(0, -2);
			value = stringifyWithDepthLimit(value, 1);
		} else if (
			(utils_default.isArray(value) && isFlatArray(value)) ||
			((utils_default.isFileList(value) || utils_default.endsWith(key, "[]")) &&
				(arr = utils_default.toArray(value)))
		) {
			key = removeBrackets(key);
			arr.forEach(function each(el, index) {
				!(utils_default.isUndefined(el) || el === null) &&
					formData.append(
						// eslint-disable-next-line no-nested-ternary
						indexes === true ? renderKey([key], index, dots) : indexes === null ? key : key + "[]",
						convertValue(el),
					);
			});
			return false;
		}
	}
	if (isVisitable(value)) {
		return true;
	}
	formData.append(renderKey(path, key, dots), convertValue(value));
	return false;
});
/** @line 194 */
(function x(b, h, f) {
	let T = b;
	if (s.isReactNative(t) && s.isReactNativeBlob(b)) return (t.append(xt(f, h, a), y(b)), !1);
	if (b && !f && typeof b == "object") {
		if (s.endsWith(h, "{}")) ((h = o ? h : h.slice(0, -2)), (b = O(b, 1)));
		else if (
			(s.isArray(b) && Do(b)) ||
			((s.isFileList(b) || s.endsWith(h, "[]")) && (T = s.toArray(b)))
		)
			return (
				(h = Sr(h)),
				T.forEach(function (F, S) {
					!(s.isUndefined(F) || F === null) &&
						t.append(c === !0 ? xt([h], S, a) : c === null ? h : h + "[]", y(F));
				}),
				!1
			);
	}
	return At(b) ? !0 : (t.append(xt(f, h, a), y(b)), !1);
});
/** @line 194 */
(function p(e, r, n) {
	let i = e;
	if (et.isReactNative(t) && et.isReactNativeBlob(e)) return (t.append(eR(n, r, a), d(e)), !1);
	if (e && !n && "object" == typeof e)
		if (et.endsWith(r, "{}"))
			((r = o ? r : r.slice(0, -2)),
				(e = (function (e) {
					if (1 / 0 === u) return JSON.stringify(e);
					let t = [];
					return JSON.stringify(e, function (e, r) {
						if (!et.isObject(r)) return r;
						for (; t.length && t[t.length - 1] !== this;) t.pop();
						return (t.push(r), h(1 + t.length - 1), r);
					});
				})(e)));
		else {
			var l;
			if (
				(et.isArray(e) && ((l = e), et.isArray(l) && !l.some(eO))) ||
				((et.isFileList(e) || et.endsWith(r, "[]")) && (i = et.toArray(e)))
			)
				return (
					(r = eE(r)),
					i.forEach(function (e, n) {
						et.isUndefined(e) ||
							null === e ||
							t.append(!0 === s ? eR([r], n, a) : null === s ? r : r + "[]", d(e));
					}),
					!1
				);
		}
	return !!eO(e) || (t.append(eR(n, r, a), d(e)), !1);
});
/** @line 215 */
(function each(el, index) {
	!(utils_default.isUndefined(el) || el === null) &&
		formData.append(
			// eslint-disable-next-line no-nested-ternary
			indexes === true ? renderKey([key], index, dots) : indexes === null ? key : key + "[]",
			convertValue(el),
		);
});
/** @line 215 */
(function (F, S) {
	!(s.isUndefined(F) || F === null) &&
		t.append(c === !0 ? xt([h], S, a) : c === null ? h : h + "[]", y(F));
});
/** @line 215 */
(function (e, n) {
	et.isUndefined(e) ||
		null === e ||
		t.append(!0 === s ? eR([r], n, a) : null === s ? r : r + "[]", d(e));
});
/** @line 246 */
(function build(value, path, depth = 0) {
	if (utils_default.isUndefined(value)) return;
	throwIfMaxDepthExceeded(depth);
	if (stack.indexOf(value) !== -1) {
		throw new Error("Circular reference detected in " + path.join("."));
	}
	stack.push(value);
	utils_default.forEach(value, function each(el, key) {
		const result =
			!(utils_default.isUndefined(el) || el === null) &&
			visitor.call(
				formData,
				el,
				utils_default.isString(key) ? key.trim() : key,
				path,
				exposedHelpers,
			);
		if (result === true) {
			build(el, path ? path.concat(key) : [key], depth + 1);
		}
	});
	stack.pop();
});
/** @line 246 */
(function P(b, h, f = 0) {
	if (!s.isUndefined(b)) {
		if ((w(f), m.indexOf(b) !== -1))
			throw new Error("Circular reference detected in " + h.join("."));
		(m.push(b),
			s.forEach(b, function (R, F) {
				(!(s.isUndefined(R) || R === null) && i.call(t, R, s.isString(F) ? F.trim() : F, h, E)) ===
					!0 && P(R, h ? h.concat(F) : [F], f + 1);
			}),
			m.pop());
	}
});
/** @line 257 */
(function each(el, key) {
	const result =
		!(utils_default.isUndefined(el) || el === null) &&
		visitor.call(
			formData,
			el,
			utils_default.isString(key) ? key.trim() : key,
			path,
			exposedHelpers,
		);
	if (result === true) {
		build(el, path ? path.concat(key) : [key], depth + 1);
	}
});
/** @line 257 */
(function (R, F) {
	(!(s.isUndefined(R) || R === null) && i.call(t, R, s.isString(F) ? F.trim() : F, h, E)) === !0 &&
		P(R, h ? h.concat(F) : [F], f + 1);
});
/** @line 257 */
(function (r, a) {
	!0 ===
		(!(et.isUndefined(r) || null === r) && i.call(t, r, et.isString(a) ? a.trim() : a, n, m)) &&
		e(r, n ? n.concat(a) : [a], o + 1);
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/toURLEncodedForm.js
 * @license MIT
 */
/** @line 7 */
(function Ut(e, t) {
	return oe(e, new _.classes.URLSearchParams(), {
		visitor: function (r, n, o, i) {
			return _.isNode && s.isBuffer(r)
				? (this.append(n, r.toString("base64")), !1)
				: i.defaultVisitor.apply(this, arguments);
		},
		...t,
	});
});
/** @line 9 */
(function (value, key, path, helpers) {
	if (platform_default.isNode && utils_default.isBuffer(value)) {
		this.append(key, value.toString("base64"));
		return false;
	}
	return helpers.defaultVisitor.apply(this, arguments);
});
/** @line 9 */
(function (r, n, o, i) {
	return _.isNode && s.isBuffer(r)
		? (this.append(n, r.toString("base64")), !1)
		: i.defaultVisitor.apply(this, arguments);
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/trackStream.js
 * @license MIT
 */
/** @line 1 */
(function* (chunk, chunkSize) {
	let len = chunk.byteLength;
	if (!chunkSize || len < chunkSize) {
		yield chunk;
		return;
	}
	let pos = 0;
	let end;
	while (pos < len) {
		end = pos + chunkSize;
		yield chunk.slice(pos, end);
		pos = end;
	}
});
/** @line 1 */
(function* (e, t) {
	let r = e.byteLength;
	if (!t || r < t) {
		yield e;
		return;
	}
	let n = 0,
		o;
	for (; n < r;) ((o = n + t), yield e.slice(n, o), (n = o));
});
/** @line 1 */
(function* (e, t) {
	let r,
		n = e.byteLength;
	if (!t || n < t) return void (yield e);
	let o = 0;
	for (; o < n;) ((r = o + t), yield e.slice(o, r), (o = r));
});
/** @line 25 */
(async function* (stream) {
	if (stream[Symbol.asyncIterator]) {
		yield* stream;
		return;
	}
	const reader = stream.getReader();
	try {
		for (;;) {
			const { done, value } = await reader.read();
			if (done) {
				break;
			}
			yield value;
		}
	} finally {
		await reader.cancel();
	}
});
/** @line 25 */
(async function* (e) {
	if (e[Symbol.asyncIterator]) {
		yield* e;
		return;
	}
	let t = e.getReader();
	try {
		for (;;) {
			let { done: r, value: n } = await t.read();
			if (r) break;
			yield n;
		}
	} finally {
		await t.cancel();
	}
});
/** @line 25 */
(async function* (e) {
	if (e[Symbol.asyncIterator]) return void (yield* e);
	let t = e.getReader();
	try {
		for (;;) {
			let { done: e, value: r } = await t.read();
			if (e) break;
			yield r;
		}
	} finally {
		await t.cancel();
	}
});
/** @line 45 */
(stream, chunkSize, onProgress, onFinish) => {
	const iterator2 = readBytes(stream, chunkSize);
	let bytes = 0;
	let done;
	let _onFinish = (e) => {
		if (!done) {
			done = true;
			onFinish && onFinish(e);
		}
	};
	return new ReadableStream(
		{
			async pull(controller) {
				try {
					const { done: done2, value } = await iterator2.next();
					if (done2) {
						_onFinish();
						controller.close();
						return;
					}
					let len = value.byteLength;
					if (onProgress) {
						let loadedBytes = (bytes += len);
						onProgress(loadedBytes);
					}
					controller.enqueue(new Uint8Array(value));
				} catch (err) {
					iterator2.return().catch(() => {});
					_onFinish(err);
					throw err;
				}
			},
			cancel(reason) {
				_onFinish(reason);
				return iterator2.return();
			},
		},
		{
			highWaterMark: 2,
		},
	);
};
/** @line 45 */
(e, t, r, n) => {
	let o = ss(e, t),
		i = 0,
		a,
		c = (l) => {
			a || ((a = !0), n && n(l));
		};
	return new ReadableStream(
		{
			async pull(l) {
				try {
					let { done: u, value: d } = await o.next();
					if (u) {
						(c(), l.close());
						return;
					}
					let m = d.byteLength;
					if (r) {
						let y = (i += m);
						r(y);
					}
					l.enqueue(new Uint8Array(d));
				} catch (u) {
					throw (o.return().catch(() => {}), c(u), u);
				}
			},
			cancel(l) {
				return (c(l), o.return());
			},
		},
		{ highWaterMark: 2 },
	);
};
/** @line 45 */
(e, t, r, n) => {
	let o,
		i = tS(e, t),
		a = 0,
		s = (e) => {
			!o && ((o = !0), n && n(e));
		};
	return new ReadableStream(
		{
			async pull(e) {
				try {
					let { done: t, value: n } = await i.next();
					if (t) {
						(s(), e.close());
						return;
					}
					let o = n.byteLength;
					if (r) {
						let e = (a += o);
						r(e);
					}
					e.enqueue(new Uint8Array(n));
				} catch (e) {
					throw (i.return().catch(() => {}), s(e), e);
				}
			},
			cancel: (e) => (s(e), i.return()),
		},
		{ highWaterMark: 2 },
	);
};
/** @line 59 */
({
	async method(controller) {
		try {
			const { done: done2, value } = await iterator2.next();
			if (done2) {
				_onFinish();
				controller.close();
				return;
			}
			let len = value.byteLength;
			if (onProgress) {
				let loadedBytes = (bytes += len);
				onProgress(loadedBytes);
			}
			controller.enqueue(new Uint8Array(value));
		} catch (err) {
			iterator2.return().catch(() => {});
			_onFinish(err);
			throw err;
		}
	},
});
/** @line 59 */
({
	async method(l) {
		try {
			let { done: u, value: d } = await o.next();
			if (u) {
				(c(), l.close());
				return;
			}
			let m = d.byteLength;
			if (r) {
				let y = (i += m);
				r(y);
			}
			l.enqueue(new Uint8Array(d));
		} catch (u) {
			throw (o.return().catch(() => {}), c(u), u);
		}
	},
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/helpers/validator.js
 * @license MIT
 */
/** @line 9 */
(type, i) => {
	validators[type] = function validator(thing) {
		return typeof thing === type || "a" + (i < 1 ? "n " : " ") + type;
	};
};
/** @line 9 */
(e, t) => {
	ft[e] = function (n) {
		return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
	};
};
/** @line 26 */
(function transitional(validator, version, message) {
	function formatMessage(opt, desc) {
		return (
			"[Axios v" +
			VERSION +
			"] Transitional option '" +
			opt +
			"'" +
			desc +
			(message ? ". " + message : "")
		);
	}
	return (value, opt, opts) => {
		if (validator === false) {
			throw new AxiosError_default(
				formatMessage(opt, " has been removed" + (version ? " in " + version : "")),
				AxiosError_default.ERR_DEPRECATED,
			);
		}
		if (version && !deprecatedWarnings[opt]) {
			deprecatedWarnings[opt] = true;
			console.warn(
				formatMessage(
					opt,
					" has been deprecated since v" + version + " and will be removed in the near future",
				),
			);
		}
		return validator ? validator(value, opt, opts) : true;
	};
});
/** @line 26 */
(function (t, r, n) {
	function o(i, a) {
		return "[Axios v" + Re + "] Transitional option '" + i + "'" + a + (n ? ". " + n : "");
	}
	return (i, a, c) => {
		if (t === !1) throw new p(o(a, " has been removed" + (r ? " in " + r : "")), p.ERR_DEPRECATED);
		return (
			r &&
				!cn[a] &&
				((cn[a] = !0),
				console.warn(
					o(a, " has been deprecated since v" + r + " and will be removed in the near future"),
				)),
			t ? t(i, a, c) : !0
		);
	};
});
/** @line 26 */
(function (e, t, r) {
	function n(e, t) {
		return "[Axios v" + tF + "] Transitional option '" + e + "'" + t + (r ? ". " + r : "");
	}
	return (r, o, i) => {
		if (!1 === e)
			throw new ew(n(o, " has been removed" + (t ? " in " + t : "")), ew.ERR_DEPRECATED);
		return (
			t &&
				!t1[o] &&
				((t1[o] = !0),
				console.warn(
					n(o, " has been deprecated since v" + t + " and will be removed in the near future"),
				)),
			!e || e(r, o, i)
		);
	};
});
/** @line 40 */
(value, opt, opts) => {
	if (validator === false) {
		throw new AxiosError_default(
			formatMessage(opt, " has been removed" + (version ? " in " + version : "")),
			AxiosError_default.ERR_DEPRECATED,
		);
	}
	if (version && !deprecatedWarnings[opt]) {
		deprecatedWarnings[opt] = true;
		console.warn(
			formatMessage(
				opt,
				" has been deprecated since v" + version + " and will be removed in the near future",
			),
		);
	}
	return validator ? validator(value, opt, opts) : true;
};
/** @line 40 */
(i, a, c) => {
	if (t === !1) throw new p(o(a, " has been removed" + (r ? " in " + r : "")), p.ERR_DEPRECATED);
	return (
		r &&
			!cn[a] &&
			((cn[a] = !0),
			console.warn(
				o(a, " has been deprecated since v" + r + " and will be removed in the near future"),
			)),
		t ? t(i, a, c) : !0
	);
};
/** @line 40 */
(r, o, i) => {
	if (!1 === e) throw new ew(n(o, " has been removed" + (t ? " in " + t : "")), ew.ERR_DEPRECATED);
	return (
		t &&
			!t1[o] &&
			((t1[o] = !0),
			console.warn(
				n(o, " has been deprecated since v" + t + " and will be removed in the near future"),
			)),
		!e || e(r, o, i)
	);
};
/** @line 81 */
(function assertOptions(options, schema, allowUnknown) {
	if (typeof options !== "object" || options === null) {
		throw new AxiosError_default(
			"options must be an object",
			AxiosError_default.ERR_BAD_OPTION_VALUE,
		);
	}
	const keys = Object.keys(options);
	let i = keys.length;
	while (i-- > 0) {
		const opt = keys[i];
		const validator = Object.prototype.hasOwnProperty.call(schema, opt) ? schema[opt] : void 0;
		if (validator) {
			const value = options[opt];
			const result = value === void 0 || validator(value, opt, options);
			if (result !== true) {
				throw new AxiosError_default(
					"option " + opt + " must be " + result,
					AxiosError_default.ERR_BAD_OPTION_VALUE,
				);
			}
			continue;
		}
		if (allowUnknown !== true) {
			throw new AxiosError_default("Unknown option " + opt, AxiosError_default.ERR_BAD_OPTION);
		}
	}
});
/** @line 81 */
(function xs(e, t, r) {
	if (typeof e != "object" || e === null)
		throw new p("options must be an object", p.ERR_BAD_OPTION_VALUE);
	let n = Object.keys(e),
		o = n.length;
	for (; o-- > 0;) {
		let i = n[o],
			a = Object.prototype.hasOwnProperty.call(t, i) ? t[i] : void 0;
		if (a) {
			let c = e[i],
				l = c === void 0 || a(c, i, e);
			if (l !== !0) throw new p("option " + i + " must be " + l, p.ERR_BAD_OPTION_VALUE);
			continue;
		}
		if (r !== !0) throw new p("Unknown option " + i, p.ERR_BAD_OPTION);
	}
});
/** @line 81 */
(function (e, t, r) {
	if ("object" != typeof e || null === e)
		throw new ew("options must be an object", ew.ERR_BAD_OPTION_VALUE);
	let n = Object.keys(e),
		o = n.length;
	for (; o-- > 0;) {
		let i = n[o],
			a = Object.prototype.hasOwnProperty.call(t, i) ? t[i] : void 0;
		if (a) {
			let t = e[i],
				r = void 0 === t || a(t, i, e);
			if (!0 !== r) throw new ew("option " + i + " must be " + r, ew.ERR_BAD_OPTION_VALUE);
			continue;
		}
		if (!0 !== r) throw new ew("Unknown option " + i, ew.ERR_BAD_OPTION);
	}
});
/**
 * @package axios
 * @version 1.22.0
 * @source https://unpkg.com/axios@1.22.0/lib/utils.js
 * @license MIT
 */
/** @line 49 */
(obj) => {
	if (!Object.isExtensible(obj)) {
		return false;
	}
	const props = Object.getOwnPropertyNames(obj);
	if (Object.getOwnPropertySymbols) {
		props.push(...Object.getOwnPropertySymbols(obj));
	}
	return props.every((prop) => {
		if (isUnsafeObjectKey(prop)) {
			return false;
		}
		const descriptor = Object.getOwnPropertyDescriptor(obj, prop);
		return !!descriptor && descriptor.configurable && descriptor.writable === true;
	});
};
/** @line 49 */
(e) => {
	if (!Object.isExtensible(e)) return !1;
	let t = Object.getOwnPropertyNames(e);
	return (
		Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)),
		t.every((r) => {
			if (fr(r)) return !1;
			let n = Object.getOwnPropertyDescriptor(e, r);
			return !!n && n.configurable && n.writable === !0;
		})
	);
};
/** @line 49 */
(e) => {
	if (!Object.isExtensible(e)) return !1;
	let t = Object.getOwnPropertyNames(e);
	return (
		Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)),
		t.every((t) => {
			if (b(t)) return !1;
			let r = Object.getOwnPropertyDescriptor(e, t);
			return !!r && r.configurable && !0 === r.writable;
		})
	);
};
/** @line 60 */
(prop) => {
	if (isUnsafeObjectKey(prop)) {
		return false;
	}
	const descriptor = Object.getOwnPropertyDescriptor(obj, prop);
	return !!descriptor && descriptor.configurable && descriptor.writable === true;
};
/** @line 60 */
(r) => {
	if (fr(r)) return !1;
	let n = Object.getOwnPropertyDescriptor(e, r);
	return !!n && n.configurable && n.writable === !0;
};
/** @line 60 */
(t) => {
	if (b(t)) return !1;
	let r = Object.getOwnPropertyDescriptor(e, t);
	return !!r && r.configurable && !0 === r.writable;
};
/** @line 83 */
(thing, prop) => {
	let obj = thing;
	const seen = [];
	while (obj != null) {
		if (seen.indexOf(obj) !== -1) {
			return false;
		}
		seen.push(obj);
		const prototype2 = getPrototypeOf(obj);
		if (isPrototypeBoundary(obj, prototype2, obj === thing)) {
			return false;
		}
		if (hasOwnProperty(obj, prop)) {
			return true;
		}
		obj = prototype2;
	}
	return false;
};
/** @line 83 */
(e, t) => {
	let r = e,
		n = [];
	for (; r != null;) {
		if (n.indexOf(r) !== -1) return !1;
		n.push(r);
		let o = Y(r);
		if (tt(r, o, r === e)) return !1;
		if (ee(r, t)) return !0;
		r = o;
	}
	return !1;
};
/** @line 83 */
(e, t) => {
	let r = e,
		n = [];
	for (; null != r && -1 === n.indexOf(r);) {
		n.push(r);
		let o = d(r);
		if (g(r, o, r === e)) break;
		if (m(r, t)) return !0;
		r = o;
	}
	return !1;
};
/** @line 132 */
(thing) => {
	if (thing == null || (typeof thing !== "object" && typeof thing !== "function")) {
		return thing;
	}
	const sourcePrototype = getPrototypeOf(thing);
	if (sourcePrototype === null && isSafeAndFullyMutable(thing)) {
		return thing;
	}
	const result = /* @__PURE__ */ Object.create(null);
	const merged = /* @__PURE__ */ Object.create(null);
	const seen = [];
	let current = thing;
	while (current != null) {
		if (seen.indexOf(current) !== -1) {
			break;
		}
		seen.push(current);
		const prototype2 = current === thing ? sourcePrototype : getPrototypeOf(current);
		if (isPrototypeBoundary(current, prototype2, current === thing)) {
			break;
		}
		const props = Object.getOwnPropertyNames(current);
		if (Object.getOwnPropertySymbols) {
			props.push(...Object.getOwnPropertySymbols(current));
		}
		for (const prop of props) {
			if (isUnsafeObjectKey(prop)) {
				continue;
			}
			if (!hasOwnProperty(merged, prop)) {
				result[prop] = thing[prop];
				merged[prop] = true;
			}
		}
		current = prototype2;
	}
	return result;
};
/** @line 132 */
(e) => {
	if (e == null || (typeof e != "object" && typeof e != "function")) return e;
	let t = Y(e);
	if (t === null && wn(e)) return e;
	let r = Object.create(null),
		n = Object.create(null),
		o = [],
		i = e;
	for (; i != null && o.indexOf(i) === -1;) {
		o.push(i);
		let a = i === e ? t : Y(i);
		if (tt(i, a, i === e)) break;
		let c = Object.getOwnPropertyNames(i);
		Object.getOwnPropertySymbols && c.push(...Object.getOwnPropertySymbols(i));
		for (let l of c) fr(l) || ee(n, l) || ((r[l] = e[l]), (n[l] = !0));
		i = a;
	}
	return r;
};
/** @line 132 */
(e) => {
	if (null == e || ("object" != typeof e && "function" != typeof e)) return e;
	let t = d(e);
	if (
		null === t &&
		((e) => {
			if (!Object.isExtensible(e)) return !1;
			let t = Object.getOwnPropertyNames(e);
			return (
				Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)),
				t.every((t) => {
					if (b(t)) return !1;
					let r = Object.getOwnPropertyDescriptor(e, t);
					return !!r && r.configurable && !0 === r.writable;
				})
			);
		})(e)
	)
		return e;
	let r = Object.create(null),
		n = Object.create(null),
		o = [],
		i = e;
	for (; null != i && -1 === o.indexOf(i);) {
		o.push(i);
		let a = i === e ? t : d(i);
		if (g(i, a, i === e)) break;
		let s = Object.getOwnPropertyNames(i);
		for (let t of (Object.getOwnPropertySymbols && s.push(...Object.getOwnPropertySymbols(i)), s))
			!b(t) && (m(n, t) || ((r[t] = e[t]), (n[t] = !0)));
		i = a;
	}
	return r;
};
/** @line 184 */
(cache) => (thing) => {
	const str = toString.call(thing);
	return cache[str] || (cache[str] = str.slice(8, -1).toLowerCase());
};
/** @line 184 */
(thing) => {
	const str = toString.call(thing);
	return cache[str] || (cache[str] = str.slice(8, -1).toLowerCase());
};
/** @line 221 */
(function isBuffer(val) {
	return (
		val !== null &&
		!isUndefined(val) &&
		val.constructor !== null &&
		!isUndefined(val.constructor) &&
		isFunction(val.constructor.isBuffer) &&
		val.constructor.isBuffer(val)
	);
});
/** @line 221 */
(function _(e) {
	return (
		null !== e &&
		!S(e) &&
		null !== e.constructor &&
		!S(e.constructor) &&
		P(e.constructor.isBuffer) &&
		e.constructor.isBuffer(e)
	);
});
/** @line 248 */
(function isArrayBufferView(val) {
	let result;
	if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) {
		result = ArrayBuffer.isView(val);
	} else {
		result = val && val.buffer && isArrayBuffer(val.buffer);
	}
	return result;
});
/** @line 248 */
(function En(e) {
	let t;
	return (
		typeof ArrayBuffer < "u" && ArrayBuffer.isView
			? (t = ArrayBuffer.isView(e))
			: (t = e && e.buffer && dr(e.buffer)),
		t
	);
});
/** @line 308 */
(val) => {
	if (!isObject(val)) {
		return false;
	}
	const prototype2 = getPrototypeOf(val);
	return (
		(prototype2 === null ||
			prototype2 === Object.prototype ||
			getPrototypeOf(prototype2) === null) && // Treat own Symbol.toStringTag or Symbol.iterator members as evidence the
		// value is tagged/iterable, ignoring members reachable only through shared
		// or terminal prototype boundaries. This is exactly what
		// hasOwnInPrototypeChain(val, prop) computes here: every prototype admitted
		// above (null, Object.prototype, or a terminal null-prototype template) is
		// a boundary, so the walk never inspects anything but `val`'s own members,
		// and stops before even those when `val` is itself the boundary
		// Object.prototype. Checking that inline avoids allocating the walker's
		// `seen` list twice per call on the mergeConfig / merge hot path.
		(isPrototypeBoundary(val, prototype2, true) ||
			(!hasOwnProperty(val, toStringTag) && !hasOwnProperty(val, iterator)))
	);
};
/** @line 308 */
(e) => {
	if (!we(e)) return !1;
	let t = Y(e);
	return (
		(t === null || t === Object.prototype || Y(t) === null) &&
		(tt(e, t, !0) || (!ee(e, ur) && !ee(e, Ne)))
	);
};
/** @line 308 */
(e) => {
	if (!j(e)) return !1;
	let t = d(e);
	return (
		(null === t || t === Object.prototype || null === d(t)) &&
		(g(e, t, !0) || (!m(e, p) && !m(e, h)))
	);
};
/** @line 337 */
(val) => {
	if (!isObject(val) || isBuffer(val)) {
		return false;
	}
	try {
		return Object.keys(val).length === 0 && Object.getPrototypeOf(val) === Object.prototype;
	} catch (e) {
		return false;
	}
};
/** @line 337 */
(e) => {
	if (!we(e) || ye(e)) return !1;
	try {
		return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
	} catch {
		return !1;
	}
};
/** @line 337 */
(e) => {
	if (!j(e) || _(e)) return !1;
	try {
		return 0 === Object.keys(e).length && Object.getPrototypeOf(e) === Object.prototype;
	} catch (e) {
		return !1;
	}
};
/** @line 429 */
(function getGlobal() {
	if (typeof globalThis !== "undefined") return globalThis;
	if (typeof self !== "undefined") return self;
	if (typeof window !== "undefined") return window;
	if (typeof global !== "undefined") return global;
	return {};
});
/** @line 429 */
(function Ln() {
	return typeof globalThis < "u"
		? globalThis
		: typeof self < "u"
			? self
			: typeof window < "u"
				? window
				: typeof global < "u"
					? global
					: {};
});
/** @line 440 */
(thing) => {
	if (!thing) return false;
	if (FormDataCtor && thing instanceof FormDataCtor) return true;
	const proto = getPrototypeOf(thing);
	if (!proto || proto === Object.prototype) return false;
	if (!isFunction(thing.append)) return false;
	const kind = kindOf(thing);
	return (
		kind === "formdata" || // detect form-data instance
		(kind === "object" && isFunction(thing.toString) && thing.toString() === "[object FormData]")
	);
};
/** @line 440 */
(e) => {
	if (!e) return !1;
	if (lr && e instanceof lr) return !0;
	let t = Y(e);
	if (!t || t === Object.prototype || !q(e.append)) return !1;
	let r = gt(e);
	return (
		r === "formdata" || (r === "object" && q(e.toString) && e.toString() === "[object FormData]")
	);
};
/** @line 440 */
(e) => {
	if (!e) return !1;
	if (B && e instanceof B) return !0;
	let t = d(e);
	if (!t || t === Object.prototype || !P(e.append)) return !1;
	let r = w(e);
	return (
		"formdata" === r || ("object" === r && P(e.toString) && "[object FormData]" === e.toString())
	);
};
/** @line 497 */
(function forEach(obj, fn, { allOwnKeys = false } = {}) {
	if (obj === null || typeof obj === "undefined") {
		return;
	}
	let i;
	let l;
	if (typeof obj !== "object") {
		obj = [obj];
	}
	if (isArray(obj)) {
		for (i = 0, l = obj.length; i < l; i++) {
			fn.call(null, obj[i], i, obj);
		}
	} else {
		if (isBuffer(obj)) {
			return;
		}
		const keys = allOwnKeys ? Object.getOwnPropertyNames(obj) : Object.keys(obj);
		const len = keys.length;
		let key;
		for (i = 0; i < len; i++) {
			key = keys[i];
			fn.call(null, obj[key], key, obj);
		}
	}
});
/** @line 497 */
(function Ue(e, t, { allOwnKeys: r = !1 } = {}) {
	if (e === null || typeof e > "u") return;
	let n, o;
	if ((typeof e != "object" && (e = [e]), de(e)))
		for (n = 0, o = e.length; n < o; n++) t.call(null, e[n], n, e);
	else {
		if (ye(e)) return;
		let i = r ? Object.getOwnPropertyNames(e) : Object.keys(e),
			a = i.length,
			c;
		for (n = 0; n < a; n++) ((c = i[n]), t.call(null, e[c], c, e));
	}
});
/** @line 497 */
(function $(e, t, { allOwnKeys: r = !1 } = {}) {
	let n, o;
	if (null != e)
		if (("object" != typeof e && (e = [e]), R(e)))
			for (n = 0, o = e.length; n < o; n++) t.call(null, e[n], n, e);
		else {
			let o;
			if (_(e)) return;
			let i = r ? Object.getOwnPropertyNames(e) : Object.keys(e),
				a = i.length;
			for (n = 0; n < a; n++) ((o = i[n]), t.call(null, e[o], o, e));
		}
});
/** @line 543 */
(function findKey(obj, key) {
	if (isBuffer(obj)) {
		return null;
	}
	key = key.toLowerCase();
	const keys = Object.keys(obj);
	let i = keys.length;
	let _key;
	while (i-- > 0) {
		_key = keys[i];
		if (key === _key.toLowerCase()) {
			return _key;
		}
	}
	return null;
});
/** @line 543 */
(function Mn(e, t) {
	if (ye(e)) return null;
	t = t.toLowerCase();
	let r = Object.keys(e),
		n = r.length,
		o;
	for (; n-- > 0;) if (((o = r[n]), t === o.toLowerCase())) return o;
	return null;
});
/** @line 543 */
(function (e, t) {
	let r;
	if (_(e)) return null;
	t = t.toLowerCase();
	let n = Object.keys(e),
		o = n.length;
	for (; o-- > 0;) if (t === (r = n[o]).toLowerCase()) return r;
	return null;
});
/** @line 587 */
(function merge(...objs) {
	const { caseless, skipUndefined } = (isContextDefined(this) && this) || {};
	const result = {};
	const lowerCaseKeys = caseless ? /* @__PURE__ */ Object.create(null) : null;
	const assignValue = (val, key) => {
		if (key === "__proto__" || key === "constructor" || key === "prototype") {
			return;
		}
		let targetKey = key;
		if (lowerCaseKeys && typeof key === "string") {
			const lowerKey = key.toLowerCase();
			const knownKey = lowerCaseKeys[lowerKey];
			if (knownKey !== void 0 && hasOwnProperty(result, knownKey)) {
				targetKey = knownKey;
			} else {
				lowerCaseKeys[lowerKey] = key;
			}
		}
		const existing = hasOwnProperty(result, targetKey) ? result[targetKey] : void 0;
		if (isPlainObject(existing) && isPlainObject(val)) {
			result[targetKey] = merge(existing, val);
		} else if (isPlainObject(val)) {
			result[targetKey] = merge({}, val);
		} else if (isArray(val)) {
			result[targetKey] = val.slice();
		} else if (!skipUndefined || !isUndefined(val)) {
			result[targetKey] = val;
		}
	};
	for (let i = 0, l = objs.length; i < l; i++) {
		const source = objs[i];
		if (!source || isBuffer(source)) {
			continue;
		}
		forEach(source, assignValue);
		if (typeof source !== "object" || isArray(source) || !Object.getOwnPropertySymbols) {
			continue;
		}
		const symbols = Object.getOwnPropertySymbols(source);
		for (let j = 0; j < symbols.length; j++) {
			const symbol = symbols[j];
			if (propertyIsEnumerable.call(source, symbol)) {
				assignValue(source[symbol], symbol);
			}
		}
	}
	return result;
});
/** @line 587 */
(function wt(...e) {
	let { caseless: t, skipUndefined: r } = (pr(this) && this) || {},
		n = {},
		o = t ? Object.create(null) : null,
		i = (a, c) => {
			if (c === "__proto__" || c === "constructor" || c === "prototype") return;
			let l = c;
			if (o && typeof c == "string") {
				let d = c.toLowerCase(),
					m = o[d];
				m !== void 0 && ee(n, m) ? (l = m) : (o[d] = c);
			}
			let u = ee(n, l) ? n[l] : void 0;
			et(u) && et(a)
				? (n[l] = wt(u, a))
				: et(a)
					? (n[l] = wt({}, a))
					: de(a)
						? (n[l] = a.slice())
						: (!r || !pe(a)) && (n[l] = a);
		};
	for (let a = 0, c = e.length; a < c; a++) {
		let l = e[a];
		if (!l || ye(l) || (Ue(l, i), typeof l != "object" || de(l) || !Object.getOwnPropertySymbols))
			continue;
		let u = Object.getOwnPropertySymbols(l);
		for (let d = 0; d < u.length; d++) {
			let m = u[d];
			Yn.call(l, m) && i(l[m], m);
		}
	}
	return n;
});
/** @line 587 */
(function e(...t) {
	let { caseless: r, skipUndefined: n } = (W(this) && this) || {},
		o = {},
		i = r ? Object.create(null) : null,
		a = (t, r) => {
			if ("__proto__" === r || "constructor" === r || "prototype" === r) return;
			let a = r;
			if (i && "string" == typeof r) {
				let e = r.toLowerCase(),
					t = i[e];
				void 0 !== t && m(o, t) ? (a = t) : (i[e] = r);
			}
			let s = m(o, a) ? o[a] : void 0;
			T(s) && T(t)
				? (o[a] = e(s, t))
				: T(t)
					? (o[a] = e({}, t))
					: R(t)
						? (o[a] = t.slice())
						: (n && S(t)) || (o[a] = t);
		};
	for (let e = 0, r = t.length; e < r; e++) {
		let r = t[e];
		if (!r || _(r) || ($(r, a), "object" != typeof r || R(r) || !Object.getOwnPropertySymbols))
			continue;
		let n = Object.getOwnPropertySymbols(r);
		for (let e = 0; e < n.length; e++) {
			let t = n[e];
			K.call(r, t) && a(r[t], t);
		}
	}
	return o;
});
/** @line 596 */
(val, key) => {
	if (key === "__proto__" || key === "constructor" || key === "prototype") {
		return;
	}
	let targetKey = key;
	if (lowerCaseKeys && typeof key === "string") {
		const lowerKey = key.toLowerCase();
		const knownKey = lowerCaseKeys[lowerKey];
		if (knownKey !== void 0 && hasOwnProperty(result, knownKey)) {
			targetKey = knownKey;
		} else {
			lowerCaseKeys[lowerKey] = key;
		}
	}
	const existing = hasOwnProperty(result, targetKey) ? result[targetKey] : void 0;
	if (isPlainObject(existing) && isPlainObject(val)) {
		result[targetKey] = merge(existing, val);
	} else if (isPlainObject(val)) {
		result[targetKey] = merge({}, val);
	} else if (isArray(val)) {
		result[targetKey] = val.slice();
	} else if (!skipUndefined || !isUndefined(val)) {
		result[targetKey] = val;
	}
};
/** @line 596 */
(a, c) => {
	if (c === "__proto__" || c === "constructor" || c === "prototype") return;
	let l = c;
	if (o && typeof c == "string") {
		let d = c.toLowerCase(),
			m = o[d];
		m !== void 0 && ee(n, m) ? (l = m) : (o[d] = c);
	}
	let u = ee(n, l) ? n[l] : void 0;
	et(u) && et(a)
		? (n[l] = wt(u, a))
		: et(a)
			? (n[l] = wt({}, a))
			: de(a)
				? (n[l] = a.slice())
				: (!r || !pe(a)) && (n[l] = a);
};
/** @line 596 */
(t, r) => {
	if ("__proto__" === r || "constructor" === r || "prototype" === r) return;
	let a = r;
	if (i && "string" == typeof r) {
		let e = r.toLowerCase(),
			t = i[e];
		void 0 !== t && m(o, t) ? (a = t) : (i[e] = r);
	}
	let s = m(o, a) ? o[a] : void 0;
	T(s) && T(t)
		? (o[a] = e(s, t))
		: T(t)
			? (o[a] = e({}, t))
			: R(t)
				? (o[a] = t.slice())
				: (n && S(t)) || (o[a] = t);
};
/** @line 663 */
(a, b, thisArg, { allOwnKeys } = {}) => {
	forEach(
		b,
		(val, key) => {
			if (thisArg && isFunction(val)) {
				Object.defineProperty(a, key, {
					// Null-proto descriptor so a polluted Object.prototype.get cannot
					// hijack defineProperty's accessor-vs-data resolution.
					__proto__: null,
					value: bind(val, thisArg),
					writable: true,
					enumerable: true,
					configurable: true,
				});
			} else {
				Object.defineProperty(a, key, {
					__proto__: null,
					value: val,
					writable: true,
					enumerable: true,
					configurable: true,
				});
			}
		},
		{ allOwnKeys },
	);
	return a;
};
/** @line 663 */
(e, t, r, { allOwnKeys: n } = {}) => (
	Ue(
		t,
		(o, i) => {
			r && q(o)
				? Object.defineProperty(e, i, {
						__proto__: null,
						value: De(o, r),
						writable: !0,
						enumerable: !0,
						configurable: !0,
					})
				: Object.defineProperty(e, i, {
						__proto__: null,
						value: o,
						writable: !0,
						enumerable: !0,
						configurable: !0,
					});
		},
		{ allOwnKeys: n },
	),
	e
);
/** @line 666 */
(val, key) => {
	if (thisArg && isFunction(val)) {
		Object.defineProperty(a, key, {
			// Null-proto descriptor so a polluted Object.prototype.get cannot
			// hijack defineProperty's accessor-vs-data resolution.
			__proto__: null,
			value: bind(val, thisArg),
			writable: true,
			enumerable: true,
			configurable: true,
		});
	} else {
		Object.defineProperty(a, key, {
			__proto__: null,
			value: val,
			writable: true,
			enumerable: true,
			configurable: true,
		});
	}
};
/** @line 666 */
(o, i) => {
	r && q(o)
		? Object.defineProperty(e, i, {
				__proto__: null,
				value: De(o, r),
				writable: !0,
				enumerable: !0,
				configurable: !0,
			})
		: Object.defineProperty(e, i, {
				__proto__: null,
				value: o,
				writable: !0,
				enumerable: !0,
				configurable: !0,
			});
};
/** @line 715 */
(constructor, superConstructor, props, descriptors) => {
	constructor.prototype = Object.create(superConstructor.prototype, descriptors);
	Object.defineProperty(constructor.prototype, "constructor", {
		__proto__: null,
		value: constructor,
		writable: true,
		enumerable: false,
		configurable: true,
	});
	Object.defineProperty(constructor, "super", {
		__proto__: null,
		value: superConstructor.prototype,
	});
	props && Object.assign(constructor.prototype, props);
};
/** @line 715 */
(e, t, r, n) => {
	((e.prototype = Object.create(t.prototype, n)),
		Object.defineProperty(e.prototype, "constructor", {
			__proto__: null,
			value: e,
			writable: !0,
			enumerable: !1,
			configurable: !0,
		}),
		Object.defineProperty(e, "super", { __proto__: null, value: t.prototype }),
		r && Object.assign(e.prototype, r));
};
/** @line 740 */
(sourceObj, destObj, filter2, propFilter) => {
	let props;
	let i;
	let prop;
	const merged = {};
	destObj = destObj || {};
	if (sourceObj == null) return destObj;
	do {
		props = Object.getOwnPropertyNames(sourceObj);
		i = props.length;
		while (i-- > 0) {
			prop = props[i];
			if ((!propFilter || propFilter(prop, sourceObj, destObj)) && !merged[prop]) {
				destObj[prop] = sourceObj[prop];
				merged[prop] = true;
			}
		}
		sourceObj = filter2 !== false && getPrototypeOf(sourceObj);
	} while (
		sourceObj &&
		(!filter2 || filter2(sourceObj, destObj)) &&
		sourceObj !== Object.prototype
	);
	return destObj;
};
/** @line 740 */
(e, t, r, n) => {
	let o,
		i,
		a,
		c = {};
	if (((t = t || {}), e == null)) return t;
	do {
		for (o = Object.getOwnPropertyNames(e), i = o.length; i-- > 0;)
			((a = o[i]), (!n || n(a, e, t)) && !c[a] && ((t[a] = e[a]), (c[a] = !0)));
		e = r !== !1 && Y(e);
	} while (e && (!r || r(e, t)) && e !== Object.prototype);
	return t;
};
/** @line 740 */
(e, t, r, n) => {
	let o,
		i,
		a,
		s = {};
	if (((t = t || {}), null == e)) return t;
	do {
		for (i = (o = Object.getOwnPropertyNames(e)).length; i-- > 0;)
			((a = o[i]), (!n || n(a, e, t)) && !s[a] && ((t[a] = e[a]), (s[a] = !0)));
		e = !1 !== r && d(e);
	} while (e && (!r || r(e, t)) && e !== Object.prototype);
	return t;
};
/** @line 775 */
(str, searchString, position) => {
	str = String(str);
	if (position === void 0 || position > str.length) {
		position = str.length;
	}
	position -= searchString.length;
	const lastIndex = str.indexOf(searchString, position);
	return lastIndex !== -1 && lastIndex === position;
};
/** @line 775 */
(e, t, r) => {
	((e = String(e)), (r === void 0 || r > e.length) && (r = e.length), (r -= t.length));
	let n = e.indexOf(t, r);
	return n !== -1 && n === r;
};
/** @line 775 */
(e, t, r) => {
	((e = String(e)), (void 0 === r || r > e.length) && (r = e.length), (r -= t.length));
	let n = e.indexOf(t, r);
	return -1 !== n && n === r;
};
/** @line 792 */
(thing) => {
	if (!thing) return null;
	if (isArray(thing)) return thing;
	let i = thing.length;
	if (!Number.isSafeInteger(i) || i < 0 || i > 4294967295) return null;
	const indexes = /* @__PURE__ */ new Set();
	const seen = /* @__PURE__ */ new Set();
	let source = thing;
	while (source != null && indexes.size < i) {
		if (seen.has(source)) return null;
		seen.add(source);
		const prototype2 = getPrototypeOf(source);
		if (isPrototypeBoundary(source, prototype2, source === thing)) break;
		Object.getOwnPropertyNames(source).forEach((key) => {
			const index = +key;
			if (
				Number.isInteger(index) &&
				index >= 0 &&
				index < i &&
				String(index) === key &&
				hasOwnProperty(source, key)
			) {
				indexes.add(index);
			}
		});
		source = prototype2;
	}
	if (indexes.size !== i) return null;
	const arr = new Array(i);
	while (i-- > 0) {
		arr[i] = thing[i];
	}
	return arr;
};
/** @line 792 */
(e) => {
	if (!e) return null;
	if (de(e)) return e;
	let t = e.length;
	if (!Number.isSafeInteger(t) || t < 0 || t > 4294967295) return null;
	let r = new Set(),
		n = new Set(),
		o = e;
	for (; o != null && r.size < t;) {
		if (n.has(o)) return null;
		n.add(o);
		let a = Y(o);
		if (tt(o, a, o === e)) break;
		(Object.getOwnPropertyNames(o).forEach((c) => {
			let l = +c;
			Number.isInteger(l) && l >= 0 && l < t && String(l) === c && ee(o, c) && r.add(l);
		}),
			(o = a));
	}
	if (r.size !== t) return null;
	let i = new Array(t);
	for (; t-- > 0;) i[t] = e[t];
	return i;
};
/** @line 792 */
(e) => {
	if (!e) return null;
	if (R(e)) return e;
	let t = e.length;
	if (!Number.isSafeInteger(t) || t < 0 || t > 0xffffffff) return null;
	let r = new Set(),
		n = new Set(),
		o = e;
	for (; null != o && r.size < t;) {
		if (n.has(o)) return null;
		n.add(o);
		let i = d(o);
		if (g(o, i, o === e)) break;
		(Object.getOwnPropertyNames(o).forEach((e) => {
			let n = +e;
			Number.isInteger(n) && n >= 0 && n < t && String(n) === e && m(o, e) && r.add(n);
		}),
			(o = i));
	}
	if (r.size !== t) return null;
	let i = Array(t);
	for (; t-- > 0;) i[t] = e[t];
	return i;
};
/** @line 811 */
(key) => {
	const index = +key;
	if (
		Number.isInteger(index) &&
		index >= 0 &&
		index < i &&
		String(index) === key &&
		hasOwnProperty(source, key)
	) {
		indexes.add(index);
	}
};
/** @line 811 */
(c) => {
	let l = +c;
	Number.isInteger(l) && l >= 0 && l < t && String(l) === c && ee(o, c) && r.add(l);
};
/** @line 858 */
(obj, fn) => {
	const generator = obj && obj[iterator];
	const _iterator = generator.call(obj);
	let result;
	while ((result = _iterator.next()) && !result.done) {
		const pair = result.value;
		fn.call(obj, pair[0], pair[1]);
	}
};
/** @line 858 */
(e, t) => {
	let n = (e && e[Ne]).call(e),
		o;
	for (; (o = n.next()) && !o.done;) {
		let i = o.value;
		t.call(e, i[0], i[1]);
	}
};
/** @line 858 */
(e, t) => {
	let r,
		n = (e && e[h]).call(e);
	for (; (r = n.next()) && !r.done;) {
		let n = r.value;
		t.call(e, n[0], n[1]);
	}
};
/** @line 879 */
(regExp, str) => {
	let matches;
	const arr = [];
	while ((matches = regExp.exec(str)) !== null) {
		arr.push(matches);
	}
	return arr;
};
/** @line 910 */
(obj, reducer) => {
	const descriptors = Object.getOwnPropertyDescriptors(obj);
	const reducedDescriptors = {};
	forEach(descriptors, (descriptor, name) => {
		let ret;
		if ((ret = reducer(descriptor, name, obj)) !== false) {
			reducedDescriptors[name] = ret || descriptor;
		}
	});
	Object.defineProperties(obj, reducedDescriptors);
};
/** @line 910 */
(e, t) => {
	let r = Object.getOwnPropertyDescriptors(e),
		n = {};
	(Ue(r, (o, i) => {
		let a;
		(a = t(o, i, e)) !== !1 && (n[i] = a || o);
	}),
		Object.defineProperties(e, n));
};
/** @line 910 */
(e, t) => {
	let r = Object.getOwnPropertyDescriptors(e),
		n = {};
	($(r, (r, o) => {
		let i;
		!1 !== (i = t(r, o, e)) && (n[o] = i || r);
	}),
		Object.defineProperties(e, n));
};
/** @line 929 */
(obj) => {
	reduceDescriptors(obj, (descriptor, name) => {
		if (isFunction(obj) && ["arguments", "caller", "callee"].includes(name)) {
			return false;
		}
		const value = obj[name];
		if (!isFunction(value)) return;
		descriptor.enumerable = false;
		if ("writable" in descriptor) {
			descriptor.writable = false;
			return;
		}
		if (!descriptor.set) {
			descriptor.set = () => {
				throw Error("Can not rewrite read-only method '" + name + "'");
			};
		}
	});
};
/** @line 929 */
(e) => {
	mr(e, (t, r) => {
		if (q(e) && ["arguments", "caller", "callee"].includes(r)) return !1;
		let n = e[r];
		if (q(n)) {
			if (((t.enumerable = !1), "writable" in t)) {
				t.writable = !1;
				return;
			}
			t.set ||
				(t.set = () => {
					throw Error("Can not rewrite read-only method '" + r + "'");
				});
		}
	});
};
/** @line 929 */
(e) => {
	Q(e, (t, r) => {
		if (P(e) && ["arguments", "caller", "callee"].includes(r)) return !1;
		if (P(e[r])) {
			if (((t.enumerable = !1), "writable" in t)) {
				t.writable = !1;
				return;
			}
			t.set ||
				(t.set = () => {
					throw Error("Can not rewrite read-only method '" + r + "'");
				});
		}
	});
};
/** @line 930 */
(descriptor, name) => {
	if (isFunction(obj) && ["arguments", "caller", "callee"].includes(name)) {
		return false;
	}
	const value = obj[name];
	if (!isFunction(value)) return;
	descriptor.enumerable = false;
	if ("writable" in descriptor) {
		descriptor.writable = false;
		return;
	}
	if (!descriptor.set) {
		descriptor.set = () => {
			throw Error("Can not rewrite read-only method '" + name + "'");
		};
	}
};
/** @line 930 */
(t, r) => {
	if (q(e) && ["arguments", "caller", "callee"].includes(r)) return !1;
	let n = e[r];
	if (q(n)) {
		if (((t.enumerable = !1), "writable" in t)) {
			t.writable = !1;
			return;
		}
		t.set ||
			(t.set = () => {
				throw Error("Can not rewrite read-only method '" + r + "'");
			});
	}
};
/** @line 930 */
(t, r) => {
	if (P(e) && ["arguments", "caller", "callee"].includes(r)) return !1;
	if (P(e[r])) {
		if (((t.enumerable = !1), "writable" in t)) {
			t.writable = !1;
			return;
		}
		t.set ||
			(t.set = () => {
				throw Error("Can not rewrite read-only method '" + r + "'");
			});
	}
};
/** @line 963 */
(arrayOrString, delimiter) => {
	const obj = {};
	const define = (arr) => {
		arr.forEach((value) => {
			obj[value] = true;
		});
	};
	isArray(arrayOrString) ? define(arrayOrString) : define(String(arrayOrString).split(delimiter));
	return obj;
};
/** @line 963 */
(e, t) => {
	let r = {},
		n = (o) => {
			o.forEach((i) => {
				r[i] = !0;
			});
		};
	return (de(e) ? n(e) : n(String(e).split(t)), r);
};
/** @line 963 */
(e, t) => {
	let r = {};
	return (
		(R(e) ? e : String(e).split(t)).forEach((e) => {
			r[e] = !0;
		}),
		r
	);
};
/** @line 1005 */
(obj) => {
	const visited = /* @__PURE__ */ new WeakSet();
	const visit = (source) => {
		if (isObject(source)) {
			if (visited.has(source)) {
				return;
			}
			if (isBuffer(source)) {
				return source;
			}
			if (!("toJSON" in source)) {
				visited.add(source);
				let target;
				if (isSet(source)) {
					target = [];
					for (const value of source) {
						const reducedValue = visit(value);
						!isUndefined(reducedValue) && target.push(reducedValue);
					}
				} else {
					target = isArray(source) ? [] : {};
					forEach(source, (value, key) => {
						const reducedValue = visit(value);
						!isUndefined(reducedValue) && (target[key] = reducedValue);
					});
				}
				visited.delete(source);
				return target;
			}
		}
		return source;
	};
	return visit(obj);
};
/** @line 1005 */
(e) => {
	let t = new WeakSet(),
		r = (n) => {
			if (we(n)) {
				if (t.has(n)) return;
				if (ye(n)) return n;
				if (!("toJSON" in n)) {
					t.add(n);
					let o;
					if (Nn(n)) {
						o = [];
						for (let i of n) {
							let a = r(i);
							!pe(a) && o.push(a);
						}
					} else
						((o = de(n) ? [] : {}),
							Ue(n, (i, a) => {
								let c = r(i);
								!pe(c) && (o[a] = c);
							}));
					return (t.delete(n), o);
				}
			}
			return n;
		};
	return r(e);
};
/** @line 1005 */
(e) => {
	let t = new WeakSet(),
		r = (e) => {
			if (j(e)) {
				if (t.has(e)) return;
				if (_(e)) return e;
				if (!("toJSON" in e)) {
					let n;
					if ((t.add(e), L(e)))
						for (let t of ((n = []), e)) {
							let e = r(t);
							S(e) || n.push(e);
						}
					else
						((n = R(e) ? [] : {}),
							$(e, (e, t) => {
								let o = r(e);
								S(o) || (n[t] = o);
							}));
					return (t.delete(e), n);
				}
			}
			return e;
		};
	return r(e);
};
/** @line 1008 */
(source) => {
	if (isObject(source)) {
		if (visited.has(source)) {
			return;
		}
		if (isBuffer(source)) {
			return source;
		}
		if (!("toJSON" in source)) {
			visited.add(source);
			let target;
			if (isSet(source)) {
				target = [];
				for (const value of source) {
					const reducedValue = visit(value);
					!isUndefined(reducedValue) && target.push(reducedValue);
				}
			} else {
				target = isArray(source) ? [] : {};
				forEach(source, (value, key) => {
					const reducedValue = visit(value);
					!isUndefined(reducedValue) && (target[key] = reducedValue);
				});
			}
			visited.delete(source);
			return target;
		}
	}
	return source;
};
/** @line 1008 */
(n) => {
	if (we(n)) {
		if (t.has(n)) return;
		if (ye(n)) return n;
		if (!("toJSON" in n)) {
			t.add(n);
			let o;
			if (Nn(n)) {
				o = [];
				for (let i of n) {
					let a = r(i);
					!pe(a) && o.push(a);
				}
			} else
				((o = de(n) ? [] : {}),
					Ue(n, (i, a) => {
						let c = r(i);
						!pe(c) && (o[a] = c);
					}));
			return (t.delete(n), o);
		}
	}
	return n;
};
/** @line 1008 */
(e) => {
	if (j(e)) {
		if (t.has(e)) return;
		if (_(e)) return e;
		if (!("toJSON" in e)) {
			let n;
			if ((t.add(e), L(e)))
				for (let t of ((n = []), e)) {
					let e = r(t);
					S(e) || n.push(e);
				}
			else
				((n = R(e) ? [] : {}),
					$(e, (e, t) => {
						let o = r(e);
						S(o) || (n[t] = o);
					}));
			return (t.delete(e), n);
		}
	}
	return e;
};
/** @line 1083 */
(setImmediateSupported, postMessageSupported) => {
	if (setImmediateSupported) {
		return setImmediate;
	}
	return postMessageSupported
		? ((token, callbacks) => {
				_global.addEventListener(
					"message",
					({ source, data }) => {
						if (source === _global && data === token) {
							callbacks.length && callbacks.shift()();
						}
					},
					false,
				);
				return (cb) => {
					callbacks.push(cb);
					_global.postMessage(token, "*");
				};
			})(`axios@${Math.random()}`, [])
		: (cb) => setTimeout(cb);
};
/** @line 1083 */
(e, t) =>
	e
		? setImmediate
		: t
			? ((r, n) => (
					fe.addEventListener(
						"message",
						({ source: o, data: i }) => {
							o === fe && i === r && n.length && n.shift()();
						},
						!1,
					),
					(o) => {
						(n.push(o), fe.postMessage(r, "*"));
					}
				))(`axios@${Math.random()}`, [])
			: (r) => setTimeout(r);
/** @line 1089 */
(token, callbacks) => {
	_global.addEventListener(
		"message",
		({ source, data }) => {
			if (source === _global && data === token) {
				callbacks.length && callbacks.shift()();
			}
		},
		false,
	);
	return (cb) => {
		callbacks.push(cb);
		_global.postMessage(token, "*");
	};
};
/** @line 1089 */
(r, n) => (
	fe.addEventListener(
		"message",
		({ source: o, data: i }) => {
			o === fe && i === r && n.length && n.shift()();
		},
		!1,
	),
	(o) => {
		(n.push(o), fe.postMessage(r, "*"));
	}
);
