// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package zustand
 * @version 5.1.0
 * @source https://unpkg.com/zustand@5.1.0/esm/middleware.mjs
 * @license MIT
 */
/** @line 1 */
(reducer, initial) => (set, _get, api) => {
	api.dispatch = (action) => {
		set((state) => reducer(state, action), false, action);
		return action;
	};
	api.dispatchFromDevtools = true;
	return { dispatch: (...args) => api.dispatch(...args), ...initial };
};
/** @line 1 */
(n, o) => (r, s, t) => (
	(t.dispatch = (e) => (r((l) => n(l, e), !1, e), e)),
	(t.dispatchFromDevtools = !0),
	{ dispatch: (...e) => t.dispatch(...e), ...o }
);
/** @line 1 */
(set, _get, api) => {
	api.dispatch = (action) => {
		set((state) => reducer(state, action), false, action);
		return action;
	};
	api.dispatchFromDevtools = true;
	return { dispatch: (...args) => api.dispatch(...args), ...initial };
};
/** @line 1 */
(r, s, t) => (
	(t.dispatch = (e) => (r((l) => n(l, e), !1, e), e)),
	(t.dispatchFromDevtools = !0),
	{ dispatch: (...e) => t.dispatch(...e), ...o }
);
/** @line 13 */
(name) => {
	const api = trackedConnections.get(name);
	if (!api) return {};
	return Object.fromEntries(
		Object.entries(api.stores).map(([key, api2]) => [key, api2.getState()]),
	);
};
/** @line 13 */
(n) => {
	let o = C.get(n);
	return o ? Object.fromEntries(Object.entries(o.stores).map(([r, s]) => [r, s.getState()])) : {};
};
/** @line 20 */
(store, extensionConnector, options) => {
	if (store === void 0) {
		return {
			type: "untracked",
			connection: extensionConnector.connect(options),
		};
	}
	const existingConnection = trackedConnections.get(options.name);
	if (existingConnection) {
		return { type: "tracked", store, ...existingConnection };
	}
	const newConnection = {
		connection: extensionConnector.connect(options),
		stores: {},
	};
	trackedConnections.set(options.name, newConnection);
	return { type: "tracked", store, ...newConnection };
};
/** @line 20 */
(n, o, r) => {
	if (n === void 0) return { type: "untracked", connection: o.connect(r) };
	let s = C.get(r.name);
	if (s) return { type: "tracked", store: n, ...s };
	let t = { connection: o.connect(r), stores: {} };
	return (C.set(r.name, t), { type: "tracked", store: n, ...t });
};
/** @line 20 */
(e, t, r) => {
	if (void 0 === e) return { type: "untracked", connection: t.connect(r) };
	let n = s.get(r.name);
	if (n) return { type: "tracked", store: e, ...n };
	let o = { connection: t.connect(r), stores: {} };
	return (s.set(r.name, o), { type: "tracked", store: e, ...o });
};
/** @line 38 */
(name, store, api) => {
	if (store === void 0) return;
	const connectionInfo = trackedConnections.get(name);
	if ((connectionInfo == null ? void 0 : connectionInfo.stores[store]) !== api) return;
	delete connectionInfo.stores[store];
	if (Object.keys(connectionInfo.stores).length === 0) {
		trackedConnections.delete(name);
	}
};
/** @line 38 */
(n, o, r) => {
	if (o === void 0) return;
	let s = C.get(n);
	s?.stores[o] === r && (delete s.stores[o], Object.keys(s.stores).length === 0 && C.delete(n));
};
/** @line 38 */
(e, t, r) => {
	if (void 0 === t) return;
	let n = s.get(e);
	(null == n ? void 0 : n.stores[t]) === r &&
		(delete n.stores[t], 0 === Object.keys(n.stores).length && s.delete(e));
};
/** @line 49 */
(function findCallerName(stack) {
	var _a, _b, _c;
	if (!stack) return void 0;
	const traceLines = stack.split("\n");
	const apiSetStateLineIndex = traceLines.findIndex((traceLine) =>
		traceLine.includes("api.setState"),
	);
	if (apiSetStateLineIndex < 0) return void 0;
	const callerLine =
		((_a = traceLines[apiSetStateLineIndex + 1]) == null ? void 0 : _a.trim()) || "";
	return (
		((_b = v8StackLineRe.exec(callerLine)) == null ? void 0 : _b[1]) ||
		((_c = geckoStackLineRe.exec(callerLine)) == null ? void 0 : _c[1])
	);
});
/** @line 49 */
(function X(n) {
	var o, r, s;
	if (!n) return;
	let t = n.split(`
`),
		e = t.findIndex((i) => i.includes("api.setState"));
	if (e < 0) return;
	let l = ((o = t[e + 1]) == null ? void 0 : o.trim()) || "";
	return ((r = U.exec(l)) == null ? void 0 : r[1]) || ((s = q.exec(l)) == null ? void 0 : s[1]);
});
/** @line 60 */
(fn, devtoolsOptions = {}) =>
	(set, get, api) => {
		const { enabled, anonymousActionType, store, actionCreators, ...options } = devtoolsOptions;
		let extensionConnector;
		try {
			extensionConnector =
				(enabled != null
					? enabled
					: (import_meta.env ? import_meta.env.MODE : void 0) !== "production") &&
				window.__REDUX_DEVTOOLS_EXTENSION__;
		} catch (e) {}
		if (!extensionConnector) {
			return fn(set, get, api);
		}
		let connection = void 0;
		let isRecording = true;
		api.setState = (state, replace, nameOrAction) => {
			const r = set(state, replace);
			if (!isRecording) return r;
			const action =
				nameOrAction === void 0
					? {
							type: anonymousActionType || findCallerName(new Error().stack) || "anonymous",
						}
					: typeof nameOrAction === "string"
						? { type: nameOrAction }
						: nameOrAction;
			if (store === void 0) {
				connection == null ? void 0 : connection.send(action, get());
				return r;
			}
			connection == null
				? void 0
				: connection.send(
						{
							...action,
							type: `${store}/${action.type}`,
						},
						{
							...getTrackedConnectionState(options.name),
							[store]: api.getState(),
						},
					);
			return r;
		};
		let unsubscribeFromStore;
		api.devtools = {
			cleanup: () => {
				unsubscribeFromStore == null ? void 0 : unsubscribeFromStore();
				unsubscribeFromStore = void 0;
				removeStoreFromTrackedConnections(options.name, store, api);
				if (
					(store === void 0 || !trackedConnections.has(options.name)) &&
					connection &&
					typeof connection.unsubscribe === "function"
				) {
					connection.unsubscribe();
				}
			},
		};
		const setStateFromDevtools = (...a) => {
			const originalIsRecording = isRecording;
			isRecording = false;
			set(...a);
			isRecording = originalIsRecording;
		};
		const initialState = fn(api.setState, get, api);
		const actionCreatorObjects =
			actionCreators && getActionCreatorObjects(initialState, actionCreators);
		const connectionInformation = extractConnectionInformation(store, extensionConnector, {
			...options,
			actionCreators: actionCreatorObjects,
		});
		connection = connectionInformation.connection;
		const findActionCreator = (name) => {
			const actionCreator =
				actionCreatorObjects == null
					? void 0
					: actionCreatorObjects.find((candidate) => candidate.name === name);
			if (!actionCreator && actionCreators && store === void 0) {
				console.error(
					`[zustand devtools middleware] Action type "${name}" not found in actionCreators`,
				);
			}
			return actionCreator;
		};
		if (connectionInformation.type === "untracked") {
			connection == null ? void 0 : connection.init(initialState);
		} else {
			connectionInformation.stores[connectionInformation.store] = api;
			connection == null
				? void 0
				: connection.init(
						Object.fromEntries(
							Object.entries(connectionInformation.stores).map(([key, store2]) => [
								key,
								key === connectionInformation.store ? initialState : store2.getState(),
							]),
						),
					);
		}
		if (shouldDispatchFromDevtools(api)) {
			let didWarnAboutReservedActionType = false;
			const originalDispatch = api.dispatch;
			api.dispatch = (...args) => {
				if (
					(import_meta.env ? import_meta.env.MODE : void 0) !== "production" &&
					args[0].type === "__setState" &&
					!didWarnAboutReservedActionType
				) {
					console.warn(
						'[zustand devtools middleware] "__setState" action type is reserved to set state from the devtools. Avoid using it.',
					);
					didWarnAboutReservedActionType = true;
				}
				originalDispatch(...args);
			};
		}
		unsubscribeFromStore = connection.subscribe((message) => {
			var _a;
			const reviver = typeof options.serialize === "object" ? options.serialize.reviver : void 0;
			switch (message.type) {
				case "ACTION": {
					if (typeof message.payload !== "string") {
						if (shouldDispatchFromDevtools(api)) {
							console.error(
								'[zustand devtools middleware] The action dropdown is not supported with the redux middleware. Dispatch a custom action in JSON format instead, e.g. { "type": "increment" }',
							);
							return;
						}
						if (!actionCreators) {
							console.error("[zustand devtools middleware] Unsupported action format");
							return;
						}
						const actionCreator2 = findActionCreator(message.payload.name);
						if (!actionCreator2) return;
						const args2 = parseDropdownArgs(message.payload, reviver);
						if (!args2) return;
						return actionCreator2.func(...args2);
					}
					let action;
					try {
						action = JSON.parse(message.payload, reviver);
					} catch (e) {
						let errorMessage = `[zustand devtools middleware] Malformed JSON. When dispatching custom actions, please format the payload as a JSON string.
              Examples:`;
						if (shouldDispatchFromDevtools(api)) {
							errorMessage += `
              - { "type": "increment", "amount": 1 }
              - { "type": "reset" }
              `;
						} else {
							errorMessage += `
              - { "type": "increment" }
              - { "type": "increment", "args": [1] }
              If you have args with default values or want to be \`undefined\`, prefer using the object syntax so you can omit them.
              - { "type": "increment", "args": { "amount": 1 } }
              `;
						}
						console.error(errorMessage.replace(/\n\s+/g, "\n"));
						return;
					}
					if (action.type === "__setState") {
						if (store === void 0) {
							if (!("state" in action)) {
								console.warn(
									`
                  [zustand devtools middleware] Calling __setState without a state property.
                  This may not be what you intended, you should explicitly set the state you want to set.
                  Example: { "type": "__setState", "state": { "foo": "bar" } }
                  `.replace(/\n\s+/g, "\n"),
								);
								return;
							}
							setStateFromDevtools(action.state);
							return;
						}
						if (Object.keys(action.state).length !== 1) {
							console.error(
								`
                [zustand devtools middleware] Unsupported __setState action format.
                When using 'store' option in devtools(), the 'state' should have only one key, which is a value of 'store' that was passed in devtools(),
                and value of this only key should be a state object. Example: { "type": "__setState", "state": { "abc123Store": { "foo": "bar" } } }
                `.replace(/\n\s+/g, "\n"),
							);
						}
						const stateFromDevtools = action.state[store];
						if (stateFromDevtools === void 0 || stateFromDevtools === null) {
							return;
						}
						if (JSON.stringify(api.getState()) !== JSON.stringify(stateFromDevtools)) {
							setStateFromDevtools(stateFromDevtools);
						}
						return;
					}
					if (shouldDispatchFromDevtools(api)) {
						api.dispatch(action);
						return;
					}
					const actionCreator = findActionCreator(action.type);
					if (!actionCreator) return;
					const args = action.args;
					return actionCreator.func(
						...(Array.isArray(args)
							? args
							: actionCreator.args.map((name) => (args == null ? void 0 : args[name]))),
					);
				}
				case "DISPATCH":
					switch (message.payload.type) {
						case "RESET":
							setStateFromDevtools(initialState);
							if (store === void 0) {
								return connection == null ? void 0 : connection.init(api.getState());
							}
							return connection == null
								? void 0
								: connection.init(getTrackedConnectionState(options.name));
						case "COMMIT":
							if (store === void 0) {
								connection == null ? void 0 : connection.init(api.getState());
								return;
							}
							return connection == null
								? void 0
								: connection.init(getTrackedConnectionState(options.name));
						case "ROLLBACK":
							return parseJsonThen(message.state, reviver, (state) => {
								if (store === void 0) {
									setStateFromDevtools(state);
									connection == null ? void 0 : connection.init(api.getState());
									return;
								}
								setStateFromDevtools(state[store]);
								connection == null
									? void 0
									: connection.init(getTrackedConnectionState(options.name));
							});
						case "JUMP_TO_STATE":
						case "JUMP_TO_ACTION":
							return parseJsonThen(message.state, reviver, (state) => {
								if (store === void 0) {
									setStateFromDevtools(state);
									return;
								}
								if (JSON.stringify(api.getState()) !== JSON.stringify(state[store])) {
									setStateFromDevtools(state[store]);
								}
							});
						case "IMPORT_STATE": {
							const { nextLiftedState } = message.payload;
							const lastComputedState =
								(_a = nextLiftedState.computedStates.slice(-1)[0]) == null ? void 0 : _a.state;
							if (!lastComputedState) return;
							if (store === void 0) {
								setStateFromDevtools(lastComputedState);
							} else {
								setStateFromDevtools(lastComputedState[store]);
							}
							connection == null
								? void 0
								: connection.send(
										null,
										// FIXME no-any
										nextLiftedState,
									);
							return;
						}
						case "PAUSE_RECORDING":
							return (isRecording = !isRecording);
					}
					return;
			}
		});
		return initialState;
	};
/** @line 60 */
(n, o = {}) =>
	(r, s, t) => {
		let { enabled: e, anonymousActionType: l, store: i, actionCreators: c, ...y } = o,
			h;
		try {
			h =
				(e ?? (x.env ? x.env.MODE : void 0) !== "production") &&
				window.__REDUX_DEVTOOLS_EXTENSION__;
		} catch {}
		if (!h) return n(r, s, t);
		let a,
			O = !0;
		t.setState = (d, f, m) => {
			let v = r(d, f);
			if (!O) return v;
			let g =
				m === void 0
					? { type: l || X(new Error().stack) || "anonymous" }
					: typeof m == "string"
						? { type: m }
						: m;
			return i === void 0
				? (a?.send(g, s()), v)
				: (a?.send({ ...g, type: `${i}/${g.type}` }, { ...E(y.name), [i]: t.getState() }), v);
		};
		let S;
		t.devtools = {
			cleanup: () => {
				(S?.(),
					(S = void 0),
					H(y.name, i, t),
					(i === void 0 || !C.has(y.name)) &&
						a &&
						typeof a.unsubscribe == "function" &&
						a.unsubscribe());
			},
		};
		let p = (...d) => {
				let f = O;
				((O = !1), r(...d), (O = f));
			},
			_ = n(t.setState, s, t),
			u = c && V(_, c),
			b = z(i, h, { ...y, actionCreators: u });
		a = b.connection;
		let I = (d) => {
			let f = u?.find((m) => m.name === d);
			return (
				!f &&
					c &&
					i === void 0 &&
					console.error(
						`[zustand devtools middleware] Action type "${d}" not found in actionCreators`,
					),
				f
			);
		};
		if (
			(b.type === "untracked"
				? a?.init(_)
				: ((b.stores[b.store] = t),
					a?.init(
						Object.fromEntries(
							Object.entries(b.stores).map(([d, f]) => [d, d === b.store ? _ : f.getState()]),
						),
					)),
			j(t))
		) {
			let d = !1,
				f = t.dispatch;
			t.dispatch = (...m) => {
				((x.env ? x.env.MODE : void 0) !== "production" &&
					m[0].type === "__setState" &&
					!d &&
					(console.warn(
						'[zustand devtools middleware] "__setState" action type is reserved to set state from the devtools. Avoid using it.',
					),
					(d = !0)),
					f(...m));
			};
		}
		return (
			(S = a.subscribe((d) => {
				var f;
				let m = typeof y.serialize == "object" ? y.serialize.reviver : void 0;
				switch (d.type) {
					case "ACTION": {
						if (typeof d.payload != "string") {
							if (j(t)) {
								console.error(
									'[zustand devtools middleware] The action dropdown is not supported with the redux middleware. Dispatch a custom action in JSON format instead, e.g. { "type": "increment" }',
								);
								return;
							}
							if (!c) {
								console.error("[zustand devtools middleware] Unsupported action format");
								return;
							}
							let w = I(d.payload.name);
							if (!w) return;
							let k = tt(d.payload, m);
							return k ? w.func(...k) : void 0;
						}
						let v;
						try {
							v = JSON.parse(d.payload, m);
						} catch {
							let k = `[zustand devtools middleware] Malformed JSON. When dispatching custom actions, please format the payload as a JSON string.
              Examples:`;
							(j(t)
								? (k += `
              - { "type": "increment", "amount": 1 }
              - { "type": "reset" }
              `)
								: (k += `
              - { "type": "increment" }
              - { "type": "increment", "args": [1] }
              If you have args with default values or want to be \`undefined\`, prefer using the object syntax so you can omit them.
              - { "type": "increment", "args": { "amount": 1 } }
              `),
								console.error(
									k.replace(
										/\n\s+/g,
										`
`,
									),
								));
							return;
						}
						if (v.type === "__setState") {
							if (i === void 0) {
								if (!("state" in v)) {
									console.warn(
										`
                  [zustand devtools middleware] Calling __setState without a state property.
                  This may not be what you intended, you should explicitly set the state you want to set.
                  Example: { "type": "__setState", "state": { "foo": "bar" } }
                  `.replace(
											/\n\s+/g,
											`
`,
										),
									);
									return;
								}
								p(v.state);
								return;
							}
							Object.keys(v.state).length !== 1 &&
								console.error(
									`
                [zustand devtools middleware] Unsupported __setState action format.
                When using 'store' option in devtools(), the 'state' should have only one key, which is a value of 'store' that was passed in devtools(),
                and value of this only key should be a state object. Example: { "type": "__setState", "state": { "abc123Store": { "foo": "bar" } } }
                `.replace(
										/\n\s+/g,
										`
`,
									),
								);
							let w = v.state[i];
							if (w == null) return;
							JSON.stringify(t.getState()) !== JSON.stringify(w) && p(w);
							return;
						}
						if (j(t)) {
							t.dispatch(v);
							return;
						}
						let g = I(v.type);
						if (!g) return;
						let T = v.args;
						return g.func(...(Array.isArray(T) ? T : g.args.map((w) => T?.[w])));
					}
					case "DISPATCH":
						switch (d.payload.type) {
							case "RESET":
								return (p(_), i === void 0 ? a?.init(t.getState()) : a?.init(E(y.name)));
							case "COMMIT":
								if (i === void 0) {
									a?.init(t.getState());
									return;
								}
								return a?.init(E(y.name));
							case "ROLLBACK":
								return J(d.state, m, (v) => {
									if (i === void 0) {
										(p(v), a?.init(t.getState()));
										return;
									}
									(p(v[i]), a?.init(E(y.name)));
								});
							case "JUMP_TO_STATE":
							case "JUMP_TO_ACTION":
								return J(d.state, m, (v) => {
									if (i === void 0) {
										p(v);
										return;
									}
									JSON.stringify(t.getState()) !== JSON.stringify(v[i]) && p(v[i]);
								});
							case "IMPORT_STATE": {
								let { nextLiftedState: v } = d.payload,
									g = (f = v.computedStates.slice(-1)[0]) == null ? void 0 : f.state;
								if (!g) return;
								(p(i === void 0 ? g : g[i]), a?.send(null, v));
								return;
							}
							case "PAUSE_RECORDING":
								return (O = !O);
						}
						return;
				}
			})),
			_
		);
	};
/** @line 60 */
(e, t = {}) =>
	(r, n, i) => {
		let c,
			v,
			h,
			{ enabled: g, anonymousActionType: S, store: b, actionCreators: O, ...w } = t;
		try {
			c =
				(null != g ? g : (o.env ? o.env.MODE : void 0) !== "production") &&
				window.__REDUX_DEVTOOLS_EXTENSION__;
		} catch (e) {}
		if (!c) return e(r, n, i);
		let _ = !0;
		((i.setState = (e, t, o) => {
			let a = r(e, t);
			if (!_) return a;
			let s =
				void 0 === o
					? {
							type:
								S ||
								(function (e) {
									var t, r, n;
									if (!e) return;
									let o = e.split("\n"),
										i = o.findIndex((e) => e.includes("api.setState"));
									if (i < 0) return;
									let a = (null == (t = o[i + 1]) ? void 0 : t.trim()) || "";
									return (
										(null == (r = u.exec(a)) ? void 0 : r[1]) ||
										(null == (n = d.exec(a)) ? void 0 : n[1])
									);
								})(Error().stack) ||
								"anonymous",
						}
					: "string" == typeof o
						? { type: o }
						: o;
			return (
				void 0 === b
					? null == h || h.send(s, n())
					: null == h ||
						h.send({ ...s, type: `${b}/${s.type}` }, { ...l(w.name), [b]: i.getState() }),
				a
			);
		}),
			(i.devtools = {
				cleanup: () => {
					(null == v || v(),
						(v = void 0),
						((e, t, r) => {
							if (void 0 === t) return;
							let n = s.get(e);
							(null == n ? void 0 : n.stores[t]) === r &&
								(delete n.stores[t], 0 === Object.keys(n.stores).length && s.delete(e));
						})(w.name, b, i),
						(void 0 === b || !s.has(w.name)) &&
							h &&
							"function" == typeof h.unsubscribe &&
							h.unsubscribe());
				},
			}));
		let E = (...e) => {
				let t = _;
				((_ = !1), r(...e), (_ = t));
			},
			j = e(i.setState, n, i),
			k =
				O &&
				(function (e, t) {
					let r = new Map(),
						n = Object.entries(t)
							.map(([e, t]) => {
								let r;
								return {
									matcher:
										((r = e
											.replace(/[.+?^${}()|[\]\\]/g, "\\$&")
											.replace(/\*\*|\*/g, (e) => ("**" === e ? ".*" : "[^.]*"))),
										RegExp(`^${r}$`)),
									picked: t,
									key: e,
								};
							})
							.sort((e, t) => {
								let r = e.key.includes("**"),
									n = t.key.includes("**");
								if (r !== n) return r ? -1 : 1;
								let o = e.key.includes("*") && !r;
								return o !== (t.key.includes("*") && !n)
									? o
										? -1
										: 1
									: e.key.length - t.key.length;
							});
					for (let [t, o] of p(e))
						for (let { matcher: e, picked: i } of n)
							if (e.test(t)) {
								if (!1 === i) {
									r.delete(t);
									continue;
								}
								r.set(t, y(t, o));
							}
					for (let [e, n] of Object.entries(t)) "function" == typeof n && r.set(e, y(e, n));
					return Array.from(r.values());
				})(j, O),
			I = ((e, t, r) => {
				if (void 0 === e) return { type: "untracked", connection: t.connect(r) };
				let n = s.get(r.name);
				if (n) return { type: "tracked", store: e, ...n };
				let o = { connection: t.connect(r), stores: {} };
				return (s.set(r.name, o), { type: "tracked", store: e, ...o });
			})(b, c, { ...w, actionCreators: k });
		h = I.connection;
		let N = (e) => {
			let t = null == k ? void 0 : k.find((t) => t.name === e);
			return (
				!t &&
					O &&
					void 0 === b &&
					console.error(
						`[zustand devtools middleware] Action type "${e}" not found in actionCreators`,
					),
				t
			);
		};
		if (
			("untracked" === I.type
				? null == h || h.init(j)
				: ((I.stores[I.store] = i),
					null == h ||
						h.init(
							Object.fromEntries(
								Object.entries(I.stores).map(([e, t]) => [e, e === I.store ? j : t.getState()]),
							),
						)),
			a(i))
		) {
			let e = !1,
				t = i.dispatch;
			i.dispatch = (...r) => {
				((o.env ? o.env.MODE : void 0) === "production" ||
					"__setState" !== r[0].type ||
					e ||
					(console.warn(
						'[zustand devtools middleware] "__setState" action type is reserved to set state from the devtools. Avoid using it.',
					),
					(e = !0)),
					t(...r));
			};
		}
		return (
			(v = h.subscribe((e) => {
				var t;
				let r = "object" == typeof w.serialize ? w.serialize.reviver : void 0;
				switch (e.type) {
					case "ACTION": {
						let t;
						if ("string" != typeof e.payload) {
							if (a(i))
								return void console.error(
									'[zustand devtools middleware] The action dropdown is not supported with the redux middleware. Dispatch a custom action in JSON format instead, e.g. { "type": "increment" }',
								);
							if (!O)
								return void console.error(
									"[zustand devtools middleware] Unsupported action format",
								);
							let t = N(e.payload.name);
							if (!t) return;
							let n = m(e.payload, r);
							if (!n) return;
							return t.func(...n);
						}
						try {
							t = JSON.parse(e.payload, r);
						} catch (t) {
							let e = `[zustand devtools middleware] Malformed JSON. When dispatching custom actions, please format the payload as a JSON string.
              Examples:`;
							(a(i)
								? (e += `
              - { "type": "increment", "amount": 1 }
              - { "type": "reset" }
              `)
								: (e += `
              - { "type": "increment" }
              - { "type": "increment", "args": [1] }
              If you have args with default values or want to be \`undefined\`, prefer using the object syntax so you can omit them.
              - { "type": "increment", "args": { "amount": 1 } }
              `),
								console.error(e.replace(/\n\s+/g, "\n")));
							return;
						}
						if ("__setState" === t.type) {
							if (void 0 === b) {
								if (!("state" in t))
									return void console.warn(
										`
                  [zustand devtools middleware] Calling __setState without a state property.
                  This may not be what you intended, you should explicitly set the state you want to set.
                  Example: { "type": "__setState", "state": { "foo": "bar" } }
                  `.replace(/\n\s+/g, "\n"),
									);
								E(t.state);
								return;
							}
							1 !== Object.keys(t.state).length &&
								console.error(
									`
                [zustand devtools middleware] Unsupported __setState action format.
                When using 'store' option in devtools(), the 'state' should have only one key, which is a value of 'store' that was passed in devtools(),
                and value of this only key should be a state object. Example: { "type": "__setState", "state": { "abc123Store": { "foo": "bar" } } }
                `.replace(/\n\s+/g, "\n"),
								);
							let e = t.state[b];
							if (null == e) return;
							JSON.stringify(i.getState()) !== JSON.stringify(e) && E(e);
							return;
						}
						if (a(i)) return void i.dispatch(t);
						let n = N(t.type);
						if (!n) return;
						let o = t.args;
						return n.func(
							...(Array.isArray(o) ? o : n.args.map((e) => (null == o ? void 0 : o[e]))),
						);
					}
					case "DISPATCH":
						switch (e.payload.type) {
							case "RESET":
								if ((E(j), void 0 === b)) return null == h ? void 0 : h.init(i.getState());
								return null == h ? void 0 : h.init(l(w.name));
							case "COMMIT":
								if (void 0 === b) {
									null == h || h.init(i.getState());
									break;
								}
								return null == h ? void 0 : h.init(l(w.name));
							case "ROLLBACK":
								return f(e.state, r, (e) => {
									if (void 0 === b) {
										(E(e), null == h || h.init(i.getState()));
										return;
									}
									(E(e[b]), null == h || h.init(l(w.name)));
								});
							case "JUMP_TO_STATE":
							case "JUMP_TO_ACTION":
								return f(e.state, r, (e) => {
									void 0 === b
										? E(e)
										: JSON.stringify(i.getState()) !== JSON.stringify(e[b]) && E(e[b]);
								});
							case "IMPORT_STATE": {
								let { nextLiftedState: r } = e.payload,
									n = null == (t = r.computedStates.slice(-1)[0]) ? void 0 : t.state;
								if (!n) return;
								(void 0 === b ? E(n) : E(n[b]), null == h || h.send(null, r));
								break;
							}
							case "PAUSE_RECORDING":
								return (_ = !_);
						}
						return;
				}
			})),
			j
		);
	};
/** @line 60 */
(set, get, api) => {
	const { enabled, anonymousActionType, store, actionCreators, ...options } = devtoolsOptions;
	let extensionConnector;
	try {
		extensionConnector =
			(enabled != null
				? enabled
				: (import_meta.env ? import_meta.env.MODE : void 0) !== "production") &&
			window.__REDUX_DEVTOOLS_EXTENSION__;
	} catch (e) {}
	if (!extensionConnector) {
		return fn(set, get, api);
	}
	let connection = void 0;
	let isRecording = true;
	api.setState = (state, replace, nameOrAction) => {
		const r = set(state, replace);
		if (!isRecording) return r;
		const action =
			nameOrAction === void 0
				? {
						type: anonymousActionType || findCallerName(new Error().stack) || "anonymous",
					}
				: typeof nameOrAction === "string"
					? { type: nameOrAction }
					: nameOrAction;
		if (store === void 0) {
			connection == null ? void 0 : connection.send(action, get());
			return r;
		}
		connection == null
			? void 0
			: connection.send(
					{
						...action,
						type: `${store}/${action.type}`,
					},
					{
						...getTrackedConnectionState(options.name),
						[store]: api.getState(),
					},
				);
		return r;
	};
	let unsubscribeFromStore;
	api.devtools = {
		cleanup: () => {
			unsubscribeFromStore == null ? void 0 : unsubscribeFromStore();
			unsubscribeFromStore = void 0;
			removeStoreFromTrackedConnections(options.name, store, api);
			if (
				(store === void 0 || !trackedConnections.has(options.name)) &&
				connection &&
				typeof connection.unsubscribe === "function"
			) {
				connection.unsubscribe();
			}
		},
	};
	const setStateFromDevtools = (...a) => {
		const originalIsRecording = isRecording;
		isRecording = false;
		set(...a);
		isRecording = originalIsRecording;
	};
	const initialState = fn(api.setState, get, api);
	const actionCreatorObjects =
		actionCreators && getActionCreatorObjects(initialState, actionCreators);
	const connectionInformation = extractConnectionInformation(store, extensionConnector, {
		...options,
		actionCreators: actionCreatorObjects,
	});
	connection = connectionInformation.connection;
	const findActionCreator = (name) => {
		const actionCreator =
			actionCreatorObjects == null
				? void 0
				: actionCreatorObjects.find((candidate) => candidate.name === name);
		if (!actionCreator && actionCreators && store === void 0) {
			console.error(
				`[zustand devtools middleware] Action type "${name}" not found in actionCreators`,
			);
		}
		return actionCreator;
	};
	if (connectionInformation.type === "untracked") {
		connection == null ? void 0 : connection.init(initialState);
	} else {
		connectionInformation.stores[connectionInformation.store] = api;
		connection == null
			? void 0
			: connection.init(
					Object.fromEntries(
						Object.entries(connectionInformation.stores).map(([key, store2]) => [
							key,
							key === connectionInformation.store ? initialState : store2.getState(),
						]),
					),
				);
	}
	if (shouldDispatchFromDevtools(api)) {
		let didWarnAboutReservedActionType = false;
		const originalDispatch = api.dispatch;
		api.dispatch = (...args) => {
			if (
				(import_meta.env ? import_meta.env.MODE : void 0) !== "production" &&
				args[0].type === "__setState" &&
				!didWarnAboutReservedActionType
			) {
				console.warn(
					'[zustand devtools middleware] "__setState" action type is reserved to set state from the devtools. Avoid using it.',
				);
				didWarnAboutReservedActionType = true;
			}
			originalDispatch(...args);
		};
	}
	unsubscribeFromStore = connection.subscribe((message) => {
		var _a;
		const reviver = typeof options.serialize === "object" ? options.serialize.reviver : void 0;
		switch (message.type) {
			case "ACTION": {
				if (typeof message.payload !== "string") {
					if (shouldDispatchFromDevtools(api)) {
						console.error(
							'[zustand devtools middleware] The action dropdown is not supported with the redux middleware. Dispatch a custom action in JSON format instead, e.g. { "type": "increment" }',
						);
						return;
					}
					if (!actionCreators) {
						console.error("[zustand devtools middleware] Unsupported action format");
						return;
					}
					const actionCreator2 = findActionCreator(message.payload.name);
					if (!actionCreator2) return;
					const args2 = parseDropdownArgs(message.payload, reviver);
					if (!args2) return;
					return actionCreator2.func(...args2);
				}
				let action;
				try {
					action = JSON.parse(message.payload, reviver);
				} catch (e) {
					let errorMessage = `[zustand devtools middleware] Malformed JSON. When dispatching custom actions, please format the payload as a JSON string.
              Examples:`;
					if (shouldDispatchFromDevtools(api)) {
						errorMessage += `
              - { "type": "increment", "amount": 1 }
              - { "type": "reset" }
              `;
					} else {
						errorMessage += `
              - { "type": "increment" }
              - { "type": "increment", "args": [1] }
              If you have args with default values or want to be \`undefined\`, prefer using the object syntax so you can omit them.
              - { "type": "increment", "args": { "amount": 1 } }
              `;
					}
					console.error(errorMessage.replace(/\n\s+/g, "\n"));
					return;
				}
				if (action.type === "__setState") {
					if (store === void 0) {
						if (!("state" in action)) {
							console.warn(
								`
                  [zustand devtools middleware] Calling __setState without a state property.
                  This may not be what you intended, you should explicitly set the state you want to set.
                  Example: { "type": "__setState", "state": { "foo": "bar" } }
                  `.replace(/\n\s+/g, "\n"),
							);
							return;
						}
						setStateFromDevtools(action.state);
						return;
					}
					if (Object.keys(action.state).length !== 1) {
						console.error(
							`
                [zustand devtools middleware] Unsupported __setState action format.
                When using 'store' option in devtools(), the 'state' should have only one key, which is a value of 'store' that was passed in devtools(),
                and value of this only key should be a state object. Example: { "type": "__setState", "state": { "abc123Store": { "foo": "bar" } } }
                `.replace(/\n\s+/g, "\n"),
						);
					}
					const stateFromDevtools = action.state[store];
					if (stateFromDevtools === void 0 || stateFromDevtools === null) {
						return;
					}
					if (JSON.stringify(api.getState()) !== JSON.stringify(stateFromDevtools)) {
						setStateFromDevtools(stateFromDevtools);
					}
					return;
				}
				if (shouldDispatchFromDevtools(api)) {
					api.dispatch(action);
					return;
				}
				const actionCreator = findActionCreator(action.type);
				if (!actionCreator) return;
				const args = action.args;
				return actionCreator.func(
					...(Array.isArray(args)
						? args
						: actionCreator.args.map((name) => (args == null ? void 0 : args[name]))),
				);
			}
			case "DISPATCH":
				switch (message.payload.type) {
					case "RESET":
						setStateFromDevtools(initialState);
						if (store === void 0) {
							return connection == null ? void 0 : connection.init(api.getState());
						}
						return connection == null
							? void 0
							: connection.init(getTrackedConnectionState(options.name));
					case "COMMIT":
						if (store === void 0) {
							connection == null ? void 0 : connection.init(api.getState());
							return;
						}
						return connection == null
							? void 0
							: connection.init(getTrackedConnectionState(options.name));
					case "ROLLBACK":
						return parseJsonThen(message.state, reviver, (state) => {
							if (store === void 0) {
								setStateFromDevtools(state);
								connection == null ? void 0 : connection.init(api.getState());
								return;
							}
							setStateFromDevtools(state[store]);
							connection == null
								? void 0
								: connection.init(getTrackedConnectionState(options.name));
						});
					case "JUMP_TO_STATE":
					case "JUMP_TO_ACTION":
						return parseJsonThen(message.state, reviver, (state) => {
							if (store === void 0) {
								setStateFromDevtools(state);
								return;
							}
							if (JSON.stringify(api.getState()) !== JSON.stringify(state[store])) {
								setStateFromDevtools(state[store]);
							}
						});
					case "IMPORT_STATE": {
						const { nextLiftedState } = message.payload;
						const lastComputedState =
							(_a = nextLiftedState.computedStates.slice(-1)[0]) == null ? void 0 : _a.state;
						if (!lastComputedState) return;
						if (store === void 0) {
							setStateFromDevtools(lastComputedState);
						} else {
							setStateFromDevtools(lastComputedState[store]);
						}
						connection == null
							? void 0
							: connection.send(
									null,
									// FIXME no-any
									nextLiftedState,
								);
						return;
					}
					case "PAUSE_RECORDING":
						return (isRecording = !isRecording);
				}
				return;
		}
	});
	return initialState;
};
/** @line 60 */
(r, s, t) => {
	let { enabled: e, anonymousActionType: l, store: i, actionCreators: c, ...y } = o,
		h;
	try {
		h =
			(e ?? (x.env ? x.env.MODE : void 0) !== "production") && window.__REDUX_DEVTOOLS_EXTENSION__;
	} catch {}
	if (!h) return n(r, s, t);
	let a,
		O = !0;
	t.setState = (d, f, m) => {
		let v = r(d, f);
		if (!O) return v;
		let g =
			m === void 0
				? { type: l || X(new Error().stack) || "anonymous" }
				: typeof m == "string"
					? { type: m }
					: m;
		return i === void 0
			? (a?.send(g, s()), v)
			: (a?.send({ ...g, type: `${i}/${g.type}` }, { ...E(y.name), [i]: t.getState() }), v);
	};
	let S;
	t.devtools = {
		cleanup: () => {
			(S?.(),
				(S = void 0),
				H(y.name, i, t),
				(i === void 0 || !C.has(y.name)) &&
					a &&
					typeof a.unsubscribe == "function" &&
					a.unsubscribe());
		},
	};
	let p = (...d) => {
			let f = O;
			((O = !1), r(...d), (O = f));
		},
		_ = n(t.setState, s, t),
		u = c && V(_, c),
		b = z(i, h, { ...y, actionCreators: u });
	a = b.connection;
	let I = (d) => {
		let f = u?.find((m) => m.name === d);
		return (
			!f &&
				c &&
				i === void 0 &&
				console.error(
					`[zustand devtools middleware] Action type "${d}" not found in actionCreators`,
				),
			f
		);
	};
	if (
		(b.type === "untracked"
			? a?.init(_)
			: ((b.stores[b.store] = t),
				a?.init(
					Object.fromEntries(
						Object.entries(b.stores).map(([d, f]) => [d, d === b.store ? _ : f.getState()]),
					),
				)),
		j(t))
	) {
		let d = !1,
			f = t.dispatch;
		t.dispatch = (...m) => {
			((x.env ? x.env.MODE : void 0) !== "production" &&
				m[0].type === "__setState" &&
				!d &&
				(console.warn(
					'[zustand devtools middleware] "__setState" action type is reserved to set state from the devtools. Avoid using it.',
				),
				(d = !0)),
				f(...m));
		};
	}
	return (
		(S = a.subscribe((d) => {
			var f;
			let m = typeof y.serialize == "object" ? y.serialize.reviver : void 0;
			switch (d.type) {
				case "ACTION": {
					if (typeof d.payload != "string") {
						if (j(t)) {
							console.error(
								'[zustand devtools middleware] The action dropdown is not supported with the redux middleware. Dispatch a custom action in JSON format instead, e.g. { "type": "increment" }',
							);
							return;
						}
						if (!c) {
							console.error("[zustand devtools middleware] Unsupported action format");
							return;
						}
						let w = I(d.payload.name);
						if (!w) return;
						let k = tt(d.payload, m);
						return k ? w.func(...k) : void 0;
					}
					let v;
					try {
						v = JSON.parse(d.payload, m);
					} catch {
						let k = `[zustand devtools middleware] Malformed JSON. When dispatching custom actions, please format the payload as a JSON string.
              Examples:`;
						(j(t)
							? (k += `
              - { "type": "increment", "amount": 1 }
              - { "type": "reset" }
              `)
							: (k += `
              - { "type": "increment" }
              - { "type": "increment", "args": [1] }
              If you have args with default values or want to be \`undefined\`, prefer using the object syntax so you can omit them.
              - { "type": "increment", "args": { "amount": 1 } }
              `),
							console.error(
								k.replace(
									/\n\s+/g,
									`
`,
								),
							));
						return;
					}
					if (v.type === "__setState") {
						if (i === void 0) {
							if (!("state" in v)) {
								console.warn(
									`
                  [zustand devtools middleware] Calling __setState without a state property.
                  This may not be what you intended, you should explicitly set the state you want to set.
                  Example: { "type": "__setState", "state": { "foo": "bar" } }
                  `.replace(
										/\n\s+/g,
										`
`,
									),
								);
								return;
							}
							p(v.state);
							return;
						}
						Object.keys(v.state).length !== 1 &&
							console.error(
								`
                [zustand devtools middleware] Unsupported __setState action format.
                When using 'store' option in devtools(), the 'state' should have only one key, which is a value of 'store' that was passed in devtools(),
                and value of this only key should be a state object. Example: { "type": "__setState", "state": { "abc123Store": { "foo": "bar" } } }
                `.replace(
									/\n\s+/g,
									`
`,
								),
							);
						let w = v.state[i];
						if (w == null) return;
						JSON.stringify(t.getState()) !== JSON.stringify(w) && p(w);
						return;
					}
					if (j(t)) {
						t.dispatch(v);
						return;
					}
					let g = I(v.type);
					if (!g) return;
					let T = v.args;
					return g.func(...(Array.isArray(T) ? T : g.args.map((w) => T?.[w])));
				}
				case "DISPATCH":
					switch (d.payload.type) {
						case "RESET":
							return (p(_), i === void 0 ? a?.init(t.getState()) : a?.init(E(y.name)));
						case "COMMIT":
							if (i === void 0) {
								a?.init(t.getState());
								return;
							}
							return a?.init(E(y.name));
						case "ROLLBACK":
							return J(d.state, m, (v) => {
								if (i === void 0) {
									(p(v), a?.init(t.getState()));
									return;
								}
								(p(v[i]), a?.init(E(y.name)));
							});
						case "JUMP_TO_STATE":
						case "JUMP_TO_ACTION":
							return J(d.state, m, (v) => {
								if (i === void 0) {
									p(v);
									return;
								}
								JSON.stringify(t.getState()) !== JSON.stringify(v[i]) && p(v[i]);
							});
						case "IMPORT_STATE": {
							let { nextLiftedState: v } = d.payload,
								g = (f = v.computedStates.slice(-1)[0]) == null ? void 0 : f.state;
							if (!g) return;
							(p(i === void 0 ? g : g[i]), a?.send(null, v));
							return;
						}
						case "PAUSE_RECORDING":
							return (O = !O);
					}
					return;
			}
		})),
		_
	);
};
/** @line 60 */
(r, n, i) => {
	let c,
		v,
		h,
		{ enabled: g, anonymousActionType: S, store: b, actionCreators: O, ...w } = t;
	try {
		c =
			(null != g ? g : (o.env ? o.env.MODE : void 0) !== "production") &&
			window.__REDUX_DEVTOOLS_EXTENSION__;
	} catch (e) {}
	if (!c) return e(r, n, i);
	let _ = !0;
	((i.setState = (e, t, o) => {
		let a = r(e, t);
		if (!_) return a;
		let s =
			void 0 === o
				? {
						type:
							S ||
							(function (e) {
								var t, r, n;
								if (!e) return;
								let o = e.split("\n"),
									i = o.findIndex((e) => e.includes("api.setState"));
								if (i < 0) return;
								let a = (null == (t = o[i + 1]) ? void 0 : t.trim()) || "";
								return (
									(null == (r = u.exec(a)) ? void 0 : r[1]) ||
									(null == (n = d.exec(a)) ? void 0 : n[1])
								);
							})(Error().stack) ||
							"anonymous",
					}
				: "string" == typeof o
					? { type: o }
					: o;
		return (
			void 0 === b
				? null == h || h.send(s, n())
				: null == h ||
					h.send({ ...s, type: `${b}/${s.type}` }, { ...l(w.name), [b]: i.getState() }),
			a
		);
	}),
		(i.devtools = {
			cleanup: () => {
				(null == v || v(),
					(v = void 0),
					((e, t, r) => {
						if (void 0 === t) return;
						let n = s.get(e);
						(null == n ? void 0 : n.stores[t]) === r &&
							(delete n.stores[t], 0 === Object.keys(n.stores).length && s.delete(e));
					})(w.name, b, i),
					(void 0 === b || !s.has(w.name)) &&
						h &&
						"function" == typeof h.unsubscribe &&
						h.unsubscribe());
			},
		}));
	let E = (...e) => {
			let t = _;
			((_ = !1), r(...e), (_ = t));
		},
		j = e(i.setState, n, i),
		k =
			O &&
			(function (e, t) {
				let r = new Map(),
					n = Object.entries(t)
						.map(([e, t]) => {
							let r;
							return {
								matcher:
									((r = e
										.replace(/[.+?^${}()|[\]\\]/g, "\\$&")
										.replace(/\*\*|\*/g, (e) => ("**" === e ? ".*" : "[^.]*"))),
									RegExp(`^${r}$`)),
								picked: t,
								key: e,
							};
						})
						.sort((e, t) => {
							let r = e.key.includes("**"),
								n = t.key.includes("**");
							if (r !== n) return r ? -1 : 1;
							let o = e.key.includes("*") && !r;
							return o !== (t.key.includes("*") && !n) ? (o ? -1 : 1) : e.key.length - t.key.length;
						});
				for (let [t, o] of p(e))
					for (let { matcher: e, picked: i } of n)
						if (e.test(t)) {
							if (!1 === i) {
								r.delete(t);
								continue;
							}
							r.set(t, y(t, o));
						}
				for (let [e, n] of Object.entries(t)) "function" == typeof n && r.set(e, y(e, n));
				return Array.from(r.values());
			})(j, O),
		I = ((e, t, r) => {
			if (void 0 === e) return { type: "untracked", connection: t.connect(r) };
			let n = s.get(r.name);
			if (n) return { type: "tracked", store: e, ...n };
			let o = { connection: t.connect(r), stores: {} };
			return (s.set(r.name, o), { type: "tracked", store: e, ...o });
		})(b, c, { ...w, actionCreators: k });
	h = I.connection;
	let N = (e) => {
		let t = null == k ? void 0 : k.find((t) => t.name === e);
		return (
			!t &&
				O &&
				void 0 === b &&
				console.error(
					`[zustand devtools middleware] Action type "${e}" not found in actionCreators`,
				),
			t
		);
	};
	if (
		("untracked" === I.type
			? null == h || h.init(j)
			: ((I.stores[I.store] = i),
				null == h ||
					h.init(
						Object.fromEntries(
							Object.entries(I.stores).map(([e, t]) => [e, e === I.store ? j : t.getState()]),
						),
					)),
		a(i))
	) {
		let e = !1,
			t = i.dispatch;
		i.dispatch = (...r) => {
			((o.env ? o.env.MODE : void 0) === "production" ||
				"__setState" !== r[0].type ||
				e ||
				(console.warn(
					'[zustand devtools middleware] "__setState" action type is reserved to set state from the devtools. Avoid using it.',
				),
				(e = !0)),
				t(...r));
		};
	}
	return (
		(v = h.subscribe((e) => {
			var t;
			let r = "object" == typeof w.serialize ? w.serialize.reviver : void 0;
			switch (e.type) {
				case "ACTION": {
					let t;
					if ("string" != typeof e.payload) {
						if (a(i))
							return void console.error(
								'[zustand devtools middleware] The action dropdown is not supported with the redux middleware. Dispatch a custom action in JSON format instead, e.g. { "type": "increment" }',
							);
						if (!O)
							return void console.error("[zustand devtools middleware] Unsupported action format");
						let t = N(e.payload.name);
						if (!t) return;
						let n = m(e.payload, r);
						if (!n) return;
						return t.func(...n);
					}
					try {
						t = JSON.parse(e.payload, r);
					} catch (t) {
						let e = `[zustand devtools middleware] Malformed JSON. When dispatching custom actions, please format the payload as a JSON string.
              Examples:`;
						(a(i)
							? (e += `
              - { "type": "increment", "amount": 1 }
              - { "type": "reset" }
              `)
							: (e += `
              - { "type": "increment" }
              - { "type": "increment", "args": [1] }
              If you have args with default values or want to be \`undefined\`, prefer using the object syntax so you can omit them.
              - { "type": "increment", "args": { "amount": 1 } }
              `),
							console.error(e.replace(/\n\s+/g, "\n")));
						return;
					}
					if ("__setState" === t.type) {
						if (void 0 === b) {
							if (!("state" in t))
								return void console.warn(
									`
                  [zustand devtools middleware] Calling __setState without a state property.
                  This may not be what you intended, you should explicitly set the state you want to set.
                  Example: { "type": "__setState", "state": { "foo": "bar" } }
                  `.replace(/\n\s+/g, "\n"),
								);
							E(t.state);
							return;
						}
						1 !== Object.keys(t.state).length &&
							console.error(
								`
                [zustand devtools middleware] Unsupported __setState action format.
                When using 'store' option in devtools(), the 'state' should have only one key, which is a value of 'store' that was passed in devtools(),
                and value of this only key should be a state object. Example: { "type": "__setState", "state": { "abc123Store": { "foo": "bar" } } }
                `.replace(/\n\s+/g, "\n"),
							);
						let e = t.state[b];
						if (null == e) return;
						JSON.stringify(i.getState()) !== JSON.stringify(e) && E(e);
						return;
					}
					if (a(i)) return void i.dispatch(t);
					let n = N(t.type);
					if (!n) return;
					let o = t.args;
					return n.func(...(Array.isArray(o) ? o : n.args.map((e) => (null == o ? void 0 : o[e]))));
				}
				case "DISPATCH":
					switch (e.payload.type) {
						case "RESET":
							if ((E(j), void 0 === b)) return null == h ? void 0 : h.init(i.getState());
							return null == h ? void 0 : h.init(l(w.name));
						case "COMMIT":
							if (void 0 === b) {
								null == h || h.init(i.getState());
								break;
							}
							return null == h ? void 0 : h.init(l(w.name));
						case "ROLLBACK":
							return f(e.state, r, (e) => {
								if (void 0 === b) {
									(E(e), null == h || h.init(i.getState()));
									return;
								}
								(E(e[b]), null == h || h.init(l(w.name)));
							});
						case "JUMP_TO_STATE":
						case "JUMP_TO_ACTION":
							return f(e.state, r, (e) => {
								void 0 === b
									? E(e)
									: JSON.stringify(i.getState()) !== JSON.stringify(e[b]) && E(e[b]);
							});
						case "IMPORT_STATE": {
							let { nextLiftedState: r } = e.payload,
								n = null == (t = r.computedStates.slice(-1)[0]) ? void 0 : t.state;
							if (!n) return;
							(void 0 === b ? E(n) : E(n[b]), null == h || h.send(null, r));
							break;
						}
						case "PAUSE_RECORDING":
							return (_ = !_);
					}
					return;
			}
		})),
		j
	);
};
/** @line 72 */
(state, replace, nameOrAction) => {
	const r = set(state, replace);
	if (!isRecording) return r;
	const action =
		nameOrAction === void 0
			? {
					type: anonymousActionType || findCallerName(new Error().stack) || "anonymous",
				}
			: typeof nameOrAction === "string"
				? { type: nameOrAction }
				: nameOrAction;
	if (store === void 0) {
		connection == null ? void 0 : connection.send(action, get());
		return r;
	}
	connection == null
		? void 0
		: connection.send(
				{
					...action,
					type: `${store}/${action.type}`,
				},
				{
					...getTrackedConnectionState(options.name),
					[store]: api.getState(),
				},
			);
	return r;
};
/** @line 72 */
(d, f, m) => {
	let v = r(d, f);
	if (!O) return v;
	let g =
		m === void 0
			? { type: l || X(new Error().stack) || "anonymous" }
			: typeof m == "string"
				? { type: m }
				: m;
	return i === void 0
		? (a?.send(g, s()), v)
		: (a?.send({ ...g, type: `${i}/${g.type}` }, { ...E(y.name), [i]: t.getState() }), v);
};
/** @line 72 */
(e, t, o) => {
	let a = r(e, t);
	if (!_) return a;
	let s =
		void 0 === o
			? {
					type:
						S ||
						(function (e) {
							var t, r, n;
							if (!e) return;
							let o = e.split("\n"),
								i = o.findIndex((e) => e.includes("api.setState"));
							if (i < 0) return;
							let a = (null == (t = o[i + 1]) ? void 0 : t.trim()) || "";
							return (
								(null == (r = u.exec(a)) ? void 0 : r[1]) ||
								(null == (n = d.exec(a)) ? void 0 : n[1])
							);
						})(Error().stack) ||
						"anonymous",
				}
			: "string" == typeof o
				? { type: o }
				: o;
	return (
		void 0 === b
			? null == h || h.send(s, n())
			: null == h || h.send({ ...s, type: `${b}/${s.type}` }, { ...l(w.name), [b]: i.getState() }),
		a
	);
};
/** @line 96 */
() => {
	unsubscribeFromStore == null ? void 0 : unsubscribeFromStore();
	unsubscribeFromStore = void 0;
	removeStoreFromTrackedConnections(options.name, store, api);
	if (
		(store === void 0 || !trackedConnections.has(options.name)) &&
		connection &&
		typeof connection.unsubscribe === "function"
	) {
		connection.unsubscribe();
	}
};
/** @line 96 */
() => {
	(S?.(),
		(S = void 0),
		H(y.name, i, t),
		(i === void 0 || !C.has(y.name)) && a && typeof a.unsubscribe == "function" && a.unsubscribe());
};
/** @line 96 */
() => {
	(null == v || v(),
		(v = void 0),
		((e, t, r) => {
			if (void 0 === t) return;
			let n = s.get(e);
			(null == n ? void 0 : n.stores[t]) === r &&
				(delete n.stores[t], 0 === Object.keys(n.stores).length && s.delete(e));
		})(w.name, b, i),
		(void 0 === b || !s.has(w.name)) && h && "function" == typeof h.unsubscribe && h.unsubscribe());
};
/** @line 119 */
(name) => {
	const actionCreator =
		actionCreatorObjects == null
			? void 0
			: actionCreatorObjects.find((candidate) => candidate.name === name);
	if (!actionCreator && actionCreators && store === void 0) {
		console.error(
			`[zustand devtools middleware] Action type "${name}" not found in actionCreators`,
		);
	}
	return actionCreator;
};
/** @line 119 */
(d) => {
	let f = u?.find((m) => m.name === d);
	return (
		!f &&
			c &&
			i === void 0 &&
			console.error(`[zustand devtools middleware] Action type "${d}" not found in actionCreators`),
		f
	);
};
/** @line 119 */
(e) => {
	let t = null == k ? void 0 : k.find((t) => t.name === e);
	return (
		!t &&
			O &&
			void 0 === b &&
			console.error(`[zustand devtools middleware] Action type "${e}" not found in actionCreators`),
		t
	);
};
/** @line 146 */
(...args) => {
	if (
		(import_meta.env ? import_meta.env.MODE : void 0) !== "production" &&
		args[0].type === "__setState" &&
		!didWarnAboutReservedActionType
	) {
		console.warn(
			'[zustand devtools middleware] "__setState" action type is reserved to set state from the devtools. Avoid using it.',
		);
		didWarnAboutReservedActionType = true;
	}
	originalDispatch(...args);
};
/** @line 146 */
(...m) => {
	((x.env ? x.env.MODE : void 0) !== "production" &&
		m[0].type === "__setState" &&
		!d &&
		(console.warn(
			'[zustand devtools middleware] "__setState" action type is reserved to set state from the devtools. Avoid using it.',
		),
		(d = !0)),
		f(...m));
};
/** @line 146 */
(...r) => {
	((o.env ? o.env.MODE : void 0) === "production" ||
		"__setState" !== r[0].type ||
		e ||
		(console.warn(
			'[zustand devtools middleware] "__setState" action type is reserved to set state from the devtools. Avoid using it.',
		),
		(e = !0)),
		t(...r));
};
/** @line 156 */
(message) => {
	var _a;
	const reviver = typeof options.serialize === "object" ? options.serialize.reviver : void 0;
	switch (message.type) {
		case "ACTION": {
			if (typeof message.payload !== "string") {
				if (shouldDispatchFromDevtools(api)) {
					console.error(
						'[zustand devtools middleware] The action dropdown is not supported with the redux middleware. Dispatch a custom action in JSON format instead, e.g. { "type": "increment" }',
					);
					return;
				}
				if (!actionCreators) {
					console.error("[zustand devtools middleware] Unsupported action format");
					return;
				}
				const actionCreator2 = findActionCreator(message.payload.name);
				if (!actionCreator2) return;
				const args2 = parseDropdownArgs(message.payload, reviver);
				if (!args2) return;
				return actionCreator2.func(...args2);
			}
			let action;
			try {
				action = JSON.parse(message.payload, reviver);
			} catch (e) {
				let errorMessage = `[zustand devtools middleware] Malformed JSON. When dispatching custom actions, please format the payload as a JSON string.
              Examples:`;
				if (shouldDispatchFromDevtools(api)) {
					errorMessage += `
              - { "type": "increment", "amount": 1 }
              - { "type": "reset" }
              `;
				} else {
					errorMessage += `
              - { "type": "increment" }
              - { "type": "increment", "args": [1] }
              If you have args with default values or want to be \`undefined\`, prefer using the object syntax so you can omit them.
              - { "type": "increment", "args": { "amount": 1 } }
              `;
				}
				console.error(errorMessage.replace(/\n\s+/g, "\n"));
				return;
			}
			if (action.type === "__setState") {
				if (store === void 0) {
					if (!("state" in action)) {
						console.warn(
							`
                  [zustand devtools middleware] Calling __setState without a state property.
                  This may not be what you intended, you should explicitly set the state you want to set.
                  Example: { "type": "__setState", "state": { "foo": "bar" } }
                  `.replace(/\n\s+/g, "\n"),
						);
						return;
					}
					setStateFromDevtools(action.state);
					return;
				}
				if (Object.keys(action.state).length !== 1) {
					console.error(
						`
                [zustand devtools middleware] Unsupported __setState action format.
                When using 'store' option in devtools(), the 'state' should have only one key, which is a value of 'store' that was passed in devtools(),
                and value of this only key should be a state object. Example: { "type": "__setState", "state": { "abc123Store": { "foo": "bar" } } }
                `.replace(/\n\s+/g, "\n"),
					);
				}
				const stateFromDevtools = action.state[store];
				if (stateFromDevtools === void 0 || stateFromDevtools === null) {
					return;
				}
				if (JSON.stringify(api.getState()) !== JSON.stringify(stateFromDevtools)) {
					setStateFromDevtools(stateFromDevtools);
				}
				return;
			}
			if (shouldDispatchFromDevtools(api)) {
				api.dispatch(action);
				return;
			}
			const actionCreator = findActionCreator(action.type);
			if (!actionCreator) return;
			const args = action.args;
			return actionCreator.func(
				...(Array.isArray(args)
					? args
					: actionCreator.args.map((name) => (args == null ? void 0 : args[name]))),
			);
		}
		case "DISPATCH":
			switch (message.payload.type) {
				case "RESET":
					setStateFromDevtools(initialState);
					if (store === void 0) {
						return connection == null ? void 0 : connection.init(api.getState());
					}
					return connection == null
						? void 0
						: connection.init(getTrackedConnectionState(options.name));
				case "COMMIT":
					if (store === void 0) {
						connection == null ? void 0 : connection.init(api.getState());
						return;
					}
					return connection == null
						? void 0
						: connection.init(getTrackedConnectionState(options.name));
				case "ROLLBACK":
					return parseJsonThen(message.state, reviver, (state) => {
						if (store === void 0) {
							setStateFromDevtools(state);
							connection == null ? void 0 : connection.init(api.getState());
							return;
						}
						setStateFromDevtools(state[store]);
						connection == null ? void 0 : connection.init(getTrackedConnectionState(options.name));
					});
				case "JUMP_TO_STATE":
				case "JUMP_TO_ACTION":
					return parseJsonThen(message.state, reviver, (state) => {
						if (store === void 0) {
							setStateFromDevtools(state);
							return;
						}
						if (JSON.stringify(api.getState()) !== JSON.stringify(state[store])) {
							setStateFromDevtools(state[store]);
						}
					});
				case "IMPORT_STATE": {
					const { nextLiftedState } = message.payload;
					const lastComputedState =
						(_a = nextLiftedState.computedStates.slice(-1)[0]) == null ? void 0 : _a.state;
					if (!lastComputedState) return;
					if (store === void 0) {
						setStateFromDevtools(lastComputedState);
					} else {
						setStateFromDevtools(lastComputedState[store]);
					}
					connection == null
						? void 0
						: connection.send(
								null,
								// FIXME no-any
								nextLiftedState,
							);
					return;
				}
				case "PAUSE_RECORDING":
					return (isRecording = !isRecording);
			}
			return;
	}
};
/** @line 156 */
(d) => {
	var f;
	let m = typeof y.serialize == "object" ? y.serialize.reviver : void 0;
	switch (d.type) {
		case "ACTION": {
			if (typeof d.payload != "string") {
				if (j(t)) {
					console.error(
						'[zustand devtools middleware] The action dropdown is not supported with the redux middleware. Dispatch a custom action in JSON format instead, e.g. { "type": "increment" }',
					);
					return;
				}
				if (!c) {
					console.error("[zustand devtools middleware] Unsupported action format");
					return;
				}
				let w = I(d.payload.name);
				if (!w) return;
				let k = tt(d.payload, m);
				return k ? w.func(...k) : void 0;
			}
			let v;
			try {
				v = JSON.parse(d.payload, m);
			} catch {
				let k = `[zustand devtools middleware] Malformed JSON. When dispatching custom actions, please format the payload as a JSON string.
              Examples:`;
				(j(t)
					? (k += `
              - { "type": "increment", "amount": 1 }
              - { "type": "reset" }
              `)
					: (k += `
              - { "type": "increment" }
              - { "type": "increment", "args": [1] }
              If you have args with default values or want to be \`undefined\`, prefer using the object syntax so you can omit them.
              - { "type": "increment", "args": { "amount": 1 } }
              `),
					console.error(
						k.replace(
							/\n\s+/g,
							`
`,
						),
					));
				return;
			}
			if (v.type === "__setState") {
				if (i === void 0) {
					if (!("state" in v)) {
						console.warn(
							`
                  [zustand devtools middleware] Calling __setState without a state property.
                  This may not be what you intended, you should explicitly set the state you want to set.
                  Example: { "type": "__setState", "state": { "foo": "bar" } }
                  `.replace(
								/\n\s+/g,
								`
`,
							),
						);
						return;
					}
					p(v.state);
					return;
				}
				Object.keys(v.state).length !== 1 &&
					console.error(
						`
                [zustand devtools middleware] Unsupported __setState action format.
                When using 'store' option in devtools(), the 'state' should have only one key, which is a value of 'store' that was passed in devtools(),
                and value of this only key should be a state object. Example: { "type": "__setState", "state": { "abc123Store": { "foo": "bar" } } }
                `.replace(
							/\n\s+/g,
							`
`,
						),
					);
				let w = v.state[i];
				if (w == null) return;
				JSON.stringify(t.getState()) !== JSON.stringify(w) && p(w);
				return;
			}
			if (j(t)) {
				t.dispatch(v);
				return;
			}
			let g = I(v.type);
			if (!g) return;
			let T = v.args;
			return g.func(...(Array.isArray(T) ? T : g.args.map((w) => T?.[w])));
		}
		case "DISPATCH":
			switch (d.payload.type) {
				case "RESET":
					return (p(_), i === void 0 ? a?.init(t.getState()) : a?.init(E(y.name)));
				case "COMMIT":
					if (i === void 0) {
						a?.init(t.getState());
						return;
					}
					return a?.init(E(y.name));
				case "ROLLBACK":
					return J(d.state, m, (v) => {
						if (i === void 0) {
							(p(v), a?.init(t.getState()));
							return;
						}
						(p(v[i]), a?.init(E(y.name)));
					});
				case "JUMP_TO_STATE":
				case "JUMP_TO_ACTION":
					return J(d.state, m, (v) => {
						if (i === void 0) {
							p(v);
							return;
						}
						JSON.stringify(t.getState()) !== JSON.stringify(v[i]) && p(v[i]);
					});
				case "IMPORT_STATE": {
					let { nextLiftedState: v } = d.payload,
						g = (f = v.computedStates.slice(-1)[0]) == null ? void 0 : f.state;
					if (!g) return;
					(p(i === void 0 ? g : g[i]), a?.send(null, v));
					return;
				}
				case "PAUSE_RECORDING":
					return (O = !O);
			}
			return;
	}
};
/** @line 156 */
(e) => {
	var t;
	let r = "object" == typeof w.serialize ? w.serialize.reviver : void 0;
	switch (e.type) {
		case "ACTION": {
			let t;
			if ("string" != typeof e.payload) {
				if (a(i))
					return void console.error(
						'[zustand devtools middleware] The action dropdown is not supported with the redux middleware. Dispatch a custom action in JSON format instead, e.g. { "type": "increment" }',
					);
				if (!O)
					return void console.error("[zustand devtools middleware] Unsupported action format");
				let t = N(e.payload.name);
				if (!t) return;
				let n = m(e.payload, r);
				if (!n) return;
				return t.func(...n);
			}
			try {
				t = JSON.parse(e.payload, r);
			} catch (t) {
				let e = `[zustand devtools middleware] Malformed JSON. When dispatching custom actions, please format the payload as a JSON string.
              Examples:`;
				(a(i)
					? (e += `
              - { "type": "increment", "amount": 1 }
              - { "type": "reset" }
              `)
					: (e += `
              - { "type": "increment" }
              - { "type": "increment", "args": [1] }
              If you have args with default values or want to be \`undefined\`, prefer using the object syntax so you can omit them.
              - { "type": "increment", "args": { "amount": 1 } }
              `),
					console.error(e.replace(/\n\s+/g, "\n")));
				return;
			}
			if ("__setState" === t.type) {
				if (void 0 === b) {
					if (!("state" in t))
						return void console.warn(
							`
                  [zustand devtools middleware] Calling __setState without a state property.
                  This may not be what you intended, you should explicitly set the state you want to set.
                  Example: { "type": "__setState", "state": { "foo": "bar" } }
                  `.replace(/\n\s+/g, "\n"),
						);
					E(t.state);
					return;
				}
				1 !== Object.keys(t.state).length &&
					console.error(
						`
                [zustand devtools middleware] Unsupported __setState action format.
                When using 'store' option in devtools(), the 'state' should have only one key, which is a value of 'store' that was passed in devtools(),
                and value of this only key should be a state object. Example: { "type": "__setState", "state": { "abc123Store": { "foo": "bar" } } }
                `.replace(/\n\s+/g, "\n"),
					);
				let e = t.state[b];
				if (null == e) return;
				JSON.stringify(i.getState()) !== JSON.stringify(e) && E(e);
				return;
			}
			if (a(i)) return void i.dispatch(t);
			let n = N(t.type);
			if (!n) return;
			let o = t.args;
			return n.func(...(Array.isArray(o) ? o : n.args.map((e) => (null == o ? void 0 : o[e]))));
		}
		case "DISPATCH":
			switch (e.payload.type) {
				case "RESET":
					if ((E(j), void 0 === b)) return null == h ? void 0 : h.init(i.getState());
					return null == h ? void 0 : h.init(l(w.name));
				case "COMMIT":
					if (void 0 === b) {
						null == h || h.init(i.getState());
						break;
					}
					return null == h ? void 0 : h.init(l(w.name));
				case "ROLLBACK":
					return f(e.state, r, (e) => {
						if (void 0 === b) {
							(E(e), null == h || h.init(i.getState()));
							return;
						}
						(E(e[b]), null == h || h.init(l(w.name)));
					});
				case "JUMP_TO_STATE":
				case "JUMP_TO_ACTION":
					return f(e.state, r, (e) => {
						void 0 === b ? E(e) : JSON.stringify(i.getState()) !== JSON.stringify(e[b]) && E(e[b]);
					});
				case "IMPORT_STATE": {
					let { nextLiftedState: r } = e.payload,
						n = null == (t = r.computedStates.slice(-1)[0]) ? void 0 : t.state;
					if (!n) return;
					(void 0 === b ? E(n) : E(n[b]), null == h || h.send(null, r));
					break;
				}
				case "PAUSE_RECORDING":
					return (_ = !_);
			}
			return;
	}
};
/** @line 261 */
(state) => {
	if (store === void 0) {
		setStateFromDevtools(state);
		connection == null ? void 0 : connection.init(api.getState());
		return;
	}
	setStateFromDevtools(state[store]);
	connection == null ? void 0 : connection.init(getTrackedConnectionState(options.name));
};
/** @line 261 */
(v) => {
	if (i === void 0) {
		(p(v), a?.init(t.getState()));
		return;
	}
	(p(v[i]), a?.init(E(y.name)));
};
/** @line 261 */
(e) => {
	if (void 0 === b) {
		(E(e), null == h || h.init(i.getState()));
		return;
	}
	(E(e[b]), null == h || h.init(l(w.name)));
};
/** @line 272 */
(state) => {
	if (store === void 0) {
		setStateFromDevtools(state);
		return;
	}
	if (JSON.stringify(api.getState()) !== JSON.stringify(state[store])) {
		setStateFromDevtools(state[store]);
	}
};
/** @line 272 */
(v) => {
	if (i === void 0) {
		p(v);
		return;
	}
	JSON.stringify(t.getState()) !== JSON.stringify(v[i]) && p(v[i]);
};
/** @line 272 */
(e) => {
	void 0 === b ? E(e) : JSON.stringify(i.getState()) !== JSON.stringify(e[b]) && E(e[b]);
};
/** @line 306 */
(stringified, reviver, fn) => {
	let parsed;
	try {
		parsed = JSON.parse(stringified, reviver);
	} catch (e) {
		console.error("[zustand devtools middleware] Could not parse the received json", e);
	}
	if (parsed !== void 0) fn(parsed);
};
/** @line 306 */
(n, o, r) => {
	let s;
	try {
		s = JSON.parse(n, o);
	} catch (t) {
		console.error("[zustand devtools middleware] Could not parse the received json", t);
	}
	s !== void 0 && r(s);
};
/** @line 306 */
(e, t, r) => {
	let n;
	try {
		n = JSON.parse(e, t);
	} catch (e) {
		console.error("[zustand devtools middleware] Could not parse the received json", e);
	}
	void 0 !== n && r(n);
};
/** @line 318 */
(function maskToRegex(mask) {
	const escaped = mask
		.replace(/[.+?^${}()|[\]\\]/g, "\\$&")
		.replace(/\*\*|\*/g, (wildcard) => (wildcard === "**" ? ".*" : "[^.]*"));
	return new RegExp(`^${escaped}$`);
});
/** @line 323 */
(state, walked = /* @__PURE__ */ new Map()) => {
	var _a;
	if (!isPlainObject(state)) return [];
	const known = walked.get(state);
	if (known) return known;
	walked.set(state, []);
	const functions = [];
	for (const key of Object.keys(state)) {
		const value = (_a = Object.getOwnPropertyDescriptor(state, key)) == null ? void 0 : _a.value;
		if (typeof value === "function") {
			functions.push([key, value]);
		} else {
			for (const [path, func] of getStateFunctions(value, walked)) {
				functions.push([`${key}.${path}`, func]);
			}
		}
	}
	walked.set(state, functions);
	return functions;
};
/** @line 323 */
(n, o = new Map()) => {
	var r;
	if (!Z(n)) return [];
	let s = o.get(n);
	if (s) return s;
	o.set(n, []);
	let t = [];
	for (let e of Object.keys(n)) {
		let l = (r = Object.getOwnPropertyDescriptor(n, e)) == null ? void 0 : r.value;
		if (typeof l == "function") t.push([e, l]);
		else for (let [i, c] of P(l, o)) t.push([`${e}.${i}`, c]);
	}
	return (o.set(n, t), t);
};
/** @line 323 */
(e, t = new Map()) => {
	var r;
	if ("object" != typeof e || null === e || Object.getPrototypeOf(e) !== Object.prototype)
		return [];
	let n = t.get(e);
	if (n) return n;
	t.set(e, []);
	let o = [];
	for (let n of Object.keys(e)) {
		let i = null == (r = Object.getOwnPropertyDescriptor(e, n)) ? void 0 : r.value;
		if ("function" == typeof i) o.push([n, i]);
		else for (let [e, r] of p(i, t)) o.push([`${n}.${e}`, r]);
	}
	return (t.set(e, o), o);
};
/** @line 344 */
(func) => {
	var _a, _b;
	const tokens = ((_a = func.toString().match(sourceTokenRe)) != null ? _a : []).filter(
		(token) => !/^\/[/*]/.test(token),
	);
	const arrowParam =
		(_b = /^(?:async\s+)?([^\s(=]+)\s*=>/.exec(tokens.join(""))) == null ? void 0 : _b[1];
	if (arrowParam) return [arrowParam];
	const params = [""];
	let depth = 0;
	let inDefaultValue = false;
	for (const token of tokens.slice(tokens.indexOf("(") + 1)) {
		if (depth === 0) {
			if (token === ")") break;
			if (token === ",") {
				params.push("");
				inDefaultValue = false;
				continue;
			}
			if (token === "=") inDefaultValue = true;
		}
		if ("([{".includes(token)) depth++;
		if (")]}".includes(token)) depth--;
		if (!inDefaultValue) params[params.length - 1] += token;
	}
	return params.map((param) => param.trim()).filter((param) => param && !param.startsWith("..."));
};
/** @line 344 */
(n) => {
	var o, r;
	let s = ((o = n.toString().match(Q)) != null ? o : []).filter((c) => !/^\/[/*]/.test(c)),
		t = (r = /^(?:async\s+)?([^\s(=]+)\s*=>/.exec(s.join(""))) == null ? void 0 : r[1];
	if (t) return [t];
	let e = [""],
		l = 0,
		i = !1;
	for (let c of s.slice(s.indexOf("(") + 1)) {
		if (l === 0) {
			if (c === ")") break;
			if (c === ",") {
				(e.push(""), (i = !1));
				continue;
			}
			c === "=" && (i = !0);
		}
		("([{".includes(c) && l++, ")]}".includes(c) && l--, i || (e[e.length - 1] += c));
	}
	return e.map((c) => c.trim()).filter((c) => c && !c.startsWith("..."));
};
/** @line 344 */
(e) => {
	var t, r;
	let n = (null != (t = e.toString().match(v)) ? t : []).filter((e) => !/^\/[/*]/.test(e)),
		o = null == (r = /^(?:async\s+)?([^\s(=]+)\s*=>/.exec(n.join(""))) ? void 0 : r[1];
	if (o) return [o];
	let i = [""],
		a = 0,
		s = !1;
	for (let e of n.slice(n.indexOf("(") + 1)) {
		if (0 === a) {
			if (")" === e) break;
			if ("," === e) {
				(i.push(""), (s = !1));
				continue;
			}
			"=" === e && (s = !0);
		}
		("([{".includes(e) && a++, ")]}".includes(e) && a--, s || (i[i.length - 1] += e));
	}
	return i.map((e) => e.trim()).filter((e) => e && !e.startsWith("..."));
};
/** @line 371 */
(function getActionCreatorObjects(state, actionCreators) {
	const actions = /* @__PURE__ */ new Map();
	const matchers = Object.entries(actionCreators)
		.map(([key, picked]) => ({
			matcher: maskToRegex(key),
			picked,
			key,
		}))
		.sort((a, b) => {
			const aIsDoubleWildcard = a.key.includes("**");
			const bIsDoubleWildcard = b.key.includes("**");
			if (aIsDoubleWildcard !== bIsDoubleWildcard) {
				return aIsDoubleWildcard ? -1 : 1;
			}
			const aIsSingleWildcard = a.key.includes("*") && !aIsDoubleWildcard;
			const bIsSingleWildcard = b.key.includes("*") && !bIsDoubleWildcard;
			if (aIsSingleWildcard !== bIsSingleWildcard) {
				return aIsSingleWildcard ? -1 : 1;
			}
			return a.key.length - b.key.length;
		});
	for (const [name, func] of getStateFunctions(state)) {
		for (const { matcher, picked } of matchers) {
			if (matcher.test(name)) {
				if (picked === false) {
					actions.delete(name);
					continue;
				}
				actions.set(name, createActionCreatorObject(name, func));
			}
		}
	}
	for (const [name, picked] of Object.entries(actionCreators)) {
		if (typeof picked === "function") {
			actions.set(name, createActionCreatorObject(name, picked));
		}
	}
	return Array.from(actions.values());
});
/** @line 371 */
(function V(n, o) {
	let r = new Map(),
		s = Object.entries(o)
			.map(([t, e]) => ({ matcher: K(t), picked: e, key: t }))
			.sort((t, e) => {
				let l = t.key.includes("**"),
					i = e.key.includes("**");
				if (l !== i) return l ? -1 : 1;
				let c = t.key.includes("*") && !l,
					y = e.key.includes("*") && !i;
				return c !== y ? (c ? -1 : 1) : t.key.length - e.key.length;
			});
	for (let [t, e] of P(n))
		for (let { matcher: l, picked: i } of s)
			if (l.test(t)) {
				if (i === !1) {
					r.delete(t);
					continue;
				}
				r.set(t, R(t, e));
			}
	for (let [t, e] of Object.entries(o)) typeof e == "function" && r.set(t, R(t, e));
	return Array.from(r.values());
});
/** @line 377 */
(a, b) => {
	const aIsDoubleWildcard = a.key.includes("**");
	const bIsDoubleWildcard = b.key.includes("**");
	if (aIsDoubleWildcard !== bIsDoubleWildcard) {
		return aIsDoubleWildcard ? -1 : 1;
	}
	const aIsSingleWildcard = a.key.includes("*") && !aIsDoubleWildcard;
	const bIsSingleWildcard = b.key.includes("*") && !bIsDoubleWildcard;
	if (aIsSingleWildcard !== bIsSingleWildcard) {
		return aIsSingleWildcard ? -1 : 1;
	}
	return a.key.length - b.key.length;
};
/** @line 377 */
(t, e) => {
	let l = t.key.includes("**"),
		i = e.key.includes("**");
	if (l !== i) return l ? -1 : 1;
	let c = t.key.includes("*") && !l,
		y = e.key.includes("*") && !i;
	return c !== y ? (c ? -1 : 1) : t.key.length - e.key.length;
};
/** @line 377 */
(e, t) => {
	let r = e.key.includes("**"),
		n = t.key.includes("**");
	if (r !== n) return r ? -1 : 1;
	let o = e.key.includes("*") && !r;
	return o !== (t.key.includes("*") && !n) ? (o ? -1 : 1) : e.key.length - t.key.length;
};
/** @line 408 */
({ args, rest }, reviver) => {
	var _a;
	const parse = (arg) => (arg ? JSON.parse(arg, reviver) : void 0);
	try {
		const restArgs = (_a = parse(rest)) != null ? _a : [];
		if (!Array.isArray(restArgs)) throw new Error("...rest is not an array");
		return [...args.map(parse), ...restArgs];
	} catch (e) {
		console.error(
			'[zustand devtools middleware] Could not parse the arguments from the action dropdown. Each one must be JSON, e.g. 5, "foo" or { "by": 5 }, and ...rest a JSON array.',
			e,
		);
		return void 0;
	}
};
/** @line 408 */
({ args: n, rest: o }, r) => {
	var s;
	let t = (e) => (e ? JSON.parse(e, r) : void 0);
	try {
		let e = (s = t(o)) != null ? s : [];
		if (!Array.isArray(e)) throw new Error("...rest is not an array");
		return [...n.map(t), ...e];
	} catch (e) {
		console.error(
			'[zustand devtools middleware] Could not parse the arguments from the action dropdown. Each one must be JSON, e.g. 5, "foo" or { "by": 5 }, and ...rest a JSON array.',
			e,
		);
		return;
	}
};
/** @line 408 */
({ args: e, rest: t }, r) => {
	var n;
	let o = (e) => (e ? JSON.parse(e, r) : void 0);
	try {
		let r = null != (n = o(t)) ? n : [];
		if (!Array.isArray(r)) throw Error("...rest is not an array");
		return [...e.map(o), ...r];
	} catch (e) {
		console.error(
			'[zustand devtools middleware] Could not parse the arguments from the action dropdown. Each one must be JSON, e.g. 5, "foo" or { "by": 5 }, and ...rest a JSON array.',
			e,
		);
		return;
	}
};
/** @line 424 */
(fn) => (set, get, api) => {
	const origSubscribe = api.subscribe;
	api.subscribe = (selector, optListener, options) => {
		let listener = selector;
		if (optListener) {
			const equalityFn = (options == null ? void 0 : options.equalityFn) || Object.is;
			let currentSlice = selector(api.getState());
			listener = (state) => {
				const nextSlice = selector(state);
				if (!equalityFn(currentSlice, nextSlice)) {
					const previousSlice = currentSlice;
					optListener((currentSlice = nextSlice), previousSlice);
				}
			};
			if (options == null ? void 0 : options.fireImmediately) {
				optListener(currentSlice, currentSlice);
			}
		}
		return origSubscribe(listener);
	};
	const initialState = fn(set, get, api);
	return initialState;
};
/** @line 424 */
(n) => (o, r, s) => {
	let t = s.subscribe;
	return (
		(s.subscribe = (l, i, c) => {
			let y = l;
			if (i) {
				let h = c?.equalityFn || Object.is,
					a = l(s.getState());
				((y = (O) => {
					let S = l(O);
					if (!h(a, S)) {
						let p = a;
						i((a = S), p);
					}
				}),
					c?.fireImmediately && i(a, a));
			}
			return t(y);
		}),
		n(o, r, s)
	);
};
/** @line 424 */
(e) => (t, r, n) => {
	let o = n.subscribe;
	return (
		(n.subscribe = (e, t, r) => {
			let i = e;
			if (t) {
				let o = (null == r ? void 0 : r.equalityFn) || Object.is,
					a = e(n.getState());
				((i = (r) => {
					let n = e(r);
					if (!o(a, n)) {
						let e = a;
						t((a = n), e);
					}
				}),
					(null == r ? void 0 : r.fireImmediately) && t(a, a));
			}
			return o(i);
		}),
		e(t, r, n)
	);
};
/** @line 424 */
(set, get, api) => {
	const origSubscribe = api.subscribe;
	api.subscribe = (selector, optListener, options) => {
		let listener = selector;
		if (optListener) {
			const equalityFn = (options == null ? void 0 : options.equalityFn) || Object.is;
			let currentSlice = selector(api.getState());
			listener = (state) => {
				const nextSlice = selector(state);
				if (!equalityFn(currentSlice, nextSlice)) {
					const previousSlice = currentSlice;
					optListener((currentSlice = nextSlice), previousSlice);
				}
			};
			if (options == null ? void 0 : options.fireImmediately) {
				optListener(currentSlice, currentSlice);
			}
		}
		return origSubscribe(listener);
	};
	const initialState = fn(set, get, api);
	return initialState;
};
/** @line 424 */
(o, r, s) => {
	let t = s.subscribe;
	return (
		(s.subscribe = (l, i, c) => {
			let y = l;
			if (i) {
				let h = c?.equalityFn || Object.is,
					a = l(s.getState());
				((y = (O) => {
					let S = l(O);
					if (!h(a, S)) {
						let p = a;
						i((a = S), p);
					}
				}),
					c?.fireImmediately && i(a, a));
			}
			return t(y);
		}),
		n(o, r, s)
	);
};
/** @line 424 */
(t, r, n) => {
	let o = n.subscribe;
	return (
		(n.subscribe = (e, t, r) => {
			let i = e;
			if (t) {
				let o = (null == r ? void 0 : r.equalityFn) || Object.is,
					a = e(n.getState());
				((i = (r) => {
					let n = e(r);
					if (!o(a, n)) {
						let e = a;
						t((a = n), e);
					}
				}),
					(null == r ? void 0 : r.fireImmediately) && t(a, a));
			}
			return o(i);
		}),
		e(t, r, n)
	);
};
/** @line 426 */
(selector, optListener, options) => {
	let listener = selector;
	if (optListener) {
		const equalityFn = (options == null ? void 0 : options.equalityFn) || Object.is;
		let currentSlice = selector(api.getState());
		listener = (state) => {
			const nextSlice = selector(state);
			if (!equalityFn(currentSlice, nextSlice)) {
				const previousSlice = currentSlice;
				optListener((currentSlice = nextSlice), previousSlice);
			}
		};
		if (options == null ? void 0 : options.fireImmediately) {
			optListener(currentSlice, currentSlice);
		}
	}
	return origSubscribe(listener);
};
/** @line 426 */
(l, i, c) => {
	let y = l;
	if (i) {
		let h = c?.equalityFn || Object.is,
			a = l(s.getState());
		((y = (O) => {
			let S = l(O);
			if (!h(a, S)) {
				let p = a;
				i((a = S), p);
			}
		}),
			c?.fireImmediately && i(a, a));
	}
	return t(y);
};
/** @line 426 */
(e, t, r) => {
	let i = e;
	if (t) {
		let o = (null == r ? void 0 : r.equalityFn) || Object.is,
			a = e(n.getState());
		((i = (r) => {
			let n = e(r);
			if (!o(a, n)) {
				let e = a;
				t((a = n), e);
			}
		}),
			(null == r ? void 0 : r.fireImmediately) && t(a, a));
	}
	return o(i);
};
/** @line 431 */
(state) => {
	const nextSlice = selector(state);
	if (!equalityFn(currentSlice, nextSlice)) {
		const previousSlice = currentSlice;
		optListener((currentSlice = nextSlice), previousSlice);
	}
};
/** @line 453 */
(function createJSONStorage(getStorage, options) {
	let storage;
	try {
		storage = getStorage();
	} catch (e) {
		return;
	}
	const persistStorage = {
		getItem: (name) => {
			var _a;
			const parse = (str2) => {
				if (str2 === null) {
					return null;
				}
				return JSON.parse(str2, options == null ? void 0 : options.reviver);
			};
			const str = (_a = storage.getItem(name)) != null ? _a : null;
			if (isPromiseLike(str)) {
				return str.then(parse);
			}
			return parse(str);
		},
		setItem: (name, newValue) =>
			storage.setItem(name, JSON.stringify(newValue, options == null ? void 0 : options.replacer)),
		removeItem: (name) => storage.removeItem(name),
	};
	return persistStorage;
});
/** @line 453 */
(function F(n, o) {
	let r;
	try {
		r = n();
	} catch {
		return;
	}
	return {
		getItem: (t) => {
			var e;
			let l = (c) => (c === null ? null : JSON.parse(c, o?.reviver)),
				i = (e = r.getItem(t)) != null ? e : null;
			return N(i) ? i.then(l) : l(i);
		},
		setItem: (t, e) => r.setItem(t, JSON.stringify(e, o?.replacer)),
		removeItem: (t) => r.removeItem(t),
	};
});
/** @line 453 */
(function S(e, t) {
	let r;
	try {
		r = e();
	} catch (e) {
		return;
	}
	return {
		getItem: (e) => {
			var n;
			let o = (e) => (null === e ? null : JSON.parse(e, null == t ? void 0 : t.reviver)),
				i = null != (n = r.getItem(e)) ? n : null;
			return b(i) ? i.then(o) : o(i);
		},
		setItem: (e, n) => r.setItem(e, JSON.stringify(n, null == t ? void 0 : t.replacer)),
		removeItem: (e) => r.removeItem(e),
	};
});
/** @line 461 */
(name) => {
	var _a;
	const parse = (str2) => {
		if (str2 === null) {
			return null;
		}
		return JSON.parse(str2, options == null ? void 0 : options.reviver);
	};
	const str = (_a = storage.getItem(name)) != null ? _a : null;
	if (isPromiseLike(str)) {
		return str.then(parse);
	}
	return parse(str);
};
/** @line 461 */
(t) => {
	var e;
	let l = (c) => (c === null ? null : JSON.parse(c, o?.reviver)),
		i = (e = r.getItem(t)) != null ? e : null;
	return N(i) ? i.then(l) : l(i);
};
/** @line 461 */
(e) => {
	var n;
	let o = (e) => (null === e ? null : JSON.parse(e, null == t ? void 0 : t.reviver)),
		i = null != (n = r.getItem(e)) ? n : null;
	return b(i) ? i.then(o) : o(i);
};
/** @line 486 */
(fn) => (input) => {
	try {
		const result = fn(input);
		return isPromiseLike(result) ? result : toSyncThenable(result);
	} catch (error) {
		return {
			then(_onFulfilled, onRejected) {
				return onRejected ? toThenable(onRejected)(error) : this;
			},
		};
	}
};
/** @line 486 */
(e) => (t) => {
	try {
		let r = e(t);
		return b(r)
			? r
			: {
					then(e) {
						return e ? O(e)(r) : this;
					},
				};
	} catch (e) {
		return {
			then(t, r) {
				return r ? O(r)(e) : this;
			},
		};
	}
};
/** @line 486 */
(input) => {
	try {
		const result = fn(input);
		return isPromiseLike(result) ? result : toSyncThenable(result);
	} catch (error) {
		return {
			then(_onFulfilled, onRejected) {
				return onRejected ? toThenable(onRejected)(error) : this;
			},
		};
	}
};
/** @line 486 */
(t) => {
	try {
		let r = e(t);
		return b(r)
			? r
			: {
					then(e) {
						return e ? O(e)(r) : this;
					},
				};
	} catch (e) {
		return {
			then(t, r) {
				return r ? O(r)(e) : this;
			},
		};
	}
};
/** @line 498 */
(config, baseOptions) => (set, get, api) => {
	let options = {
		storage: createJSONStorage(() => window.localStorage),
		partialize: (state) => state,
		version: 0,
		merge: (persistedState, currentState) => ({
			...currentState,
			...persistedState,
		}),
		...baseOptions,
	};
	let hasHydrated = false;
	let hydrationVersion = 0;
	const hydrationListeners = /* @__PURE__ */ new Set();
	const finishHydrationListeners = /* @__PURE__ */ new Set();
	let storage = options.storage;
	if (!storage) {
		return config(
			(...args) => {
				console.warn(
					`[zustand persist middleware] Unable to update item '${options.name}', the given storage is currently unavailable.`,
				);
				set(...args);
			},
			get,
			api,
		);
	}
	const setItem = () => {
		const state = options.partialize({ ...get() });
		return storage.setItem(options.name, {
			state,
			version: options.version,
		});
	};
	const savedSetState = api.setState;
	api.setState = (...args) => {
		savedSetState(...args);
		return setItem();
	};
	const configResult = config(
		(...args) => {
			set(...args);
			return setItem();
		},
		get,
		api,
	);
	api.getInitialState = () => configResult;
	let stateFromStorage;
	const hydrate = () => {
		var _a, _b;
		if (!storage) return;
		const currentVersion = ++hydrationVersion;
		hasHydrated = false;
		hydrationListeners.forEach((cb) => {
			var _a2;
			return cb((_a2 = get()) != null ? _a2 : configResult);
		});
		const postRehydrationCallback =
			((_b = options.onRehydrateStorage) == null
				? void 0
				: _b.call(options, (_a = get()) != null ? _a : configResult)) || void 0;
		return toThenable(storage.getItem.bind(storage))(options.name)
			.then((deserializedStorageValue) => {
				if (deserializedStorageValue) {
					if (
						typeof deserializedStorageValue.version === "number" &&
						deserializedStorageValue.version !== options.version
					) {
						if (options.migrate) {
							const migration = options.migrate(
								deserializedStorageValue.state,
								deserializedStorageValue.version,
							);
							if (isPromiseLike(migration)) {
								return migration.then((result) => [true, result]);
							}
							return [true, migration];
						}
						console.error(
							`State loaded from storage couldn't be migrated since no migrate function was provided`,
						);
					} else {
						return [false, deserializedStorageValue.state];
					}
				}
				return [false, void 0];
			})
			.then((migrationResult) => {
				var _a2;
				if (currentVersion !== hydrationVersion) {
					return;
				}
				const [migrated, migratedState] = migrationResult;
				stateFromStorage = options.merge(migratedState, (_a2 = get()) != null ? _a2 : configResult);
				set(stateFromStorage, true);
				if (migrated) {
					return setItem();
				}
			})
			.then(() => {
				if (currentVersion !== hydrationVersion) {
					return;
				}
				postRehydrationCallback == null ? void 0 : postRehydrationCallback(get(), void 0);
				stateFromStorage = get();
				hasHydrated = true;
				finishHydrationListeners.forEach((cb) => cb(stateFromStorage));
			})
			.then(
				() => void 0,
				(e) => {
					if (currentVersion !== hydrationVersion) {
						return;
					}
					postRehydrationCallback == null ? void 0 : postRehydrationCallback(void 0, e);
				},
			);
	};
	api.persist = {
		setOptions: (newOptions) => {
			options = {
				...options,
				...newOptions,
			};
			if (newOptions.storage) {
				storage = newOptions.storage;
			}
		},
		clearStorage: () => {
			++hydrationVersion;
			storage == null ? void 0 : storage.removeItem(options.name);
		},
		getOptions: () => options,
		rehydrate: () => {
			try {
				return Promise.resolve(hydrate());
			} catch (error) {
				return Promise.reject(error);
			}
		},
		hasHydrated: () => hasHydrated,
		onHydrate: (cb) => {
			hydrationListeners.add(cb);
			return () => {
				hydrationListeners.delete(cb);
			};
		},
		onFinishHydration: (cb) => {
			finishHydrationListeners.add(cb);
			return () => {
				finishHydrationListeners.delete(cb);
			};
		},
	};
	if (!options.skipHydration) {
		hydrate();
	}
	return stateFromStorage || configResult;
};
/** @line 498 */
(n, o) => (r, s, t) => {
	let e = {
			storage: F(() => window.localStorage),
			partialize: (u) => u,
			version: 0,
			merge: (u, b) => ({ ...b, ...u }),
			...o,
		},
		l = !1,
		i = 0,
		c = new Set(),
		y = new Set(),
		h = e.storage;
	if (!h)
		return n(
			(...u) => {
				(console.warn(
					`[zustand persist middleware] Unable to update item '${e.name}', the given storage is currently unavailable.`,
				),
					r(...u));
			},
			s,
			t,
		);
	let a = () => {
			let u = e.partialize({ ...s() });
			return h.setItem(e.name, { state: u, version: e.version });
		},
		O = t.setState;
	t.setState = (...u) => (O(...u), a());
	let S = n((...u) => (r(...u), a()), s, t);
	t.getInitialState = () => S;
	let p,
		_ = () => {
			var u, b;
			if (!h) return;
			let I = ++i;
			((l = !1),
				c.forEach((f) => {
					var m;
					return f((m = s()) != null ? m : S);
				}));
			let d =
				((b = e.onRehydrateStorage) == null ? void 0 : b.call(e, (u = s()) != null ? u : S)) ||
				void 0;
			return A(h.getItem.bind(h))(e.name)
				.then((f) => {
					if (f)
						if (typeof f.version == "number" && f.version !== e.version) {
							if (e.migrate) {
								let m = e.migrate(f.state, f.version);
								return N(m) ? m.then((v) => [!0, v]) : [!0, m];
							}
							console.error(
								"State loaded from storage couldn't be migrated since no migrate function was provided",
							);
						} else return [!1, f.state];
					return [!1, void 0];
				})
				.then((f) => {
					var m;
					if (I !== i) return;
					let [v, g] = f;
					if (((p = e.merge(g, (m = s()) != null ? m : S)), r(p, !0), v)) return a();
				})
				.then(() => {
					I === i && (d?.(s(), void 0), (p = s()), (l = !0), y.forEach((f) => f(p)));
				})
				.then(
					() => {},
					(f) => {
						I === i && d?.(void 0, f);
					},
				);
		};
	return (
		(t.persist = {
			setOptions: (u) => {
				((e = { ...e, ...u }), u.storage && (h = u.storage));
			},
			clearStorage: () => {
				(++i, h?.removeItem(e.name));
			},
			getOptions: () => e,
			rehydrate: () => {
				try {
					return Promise.resolve(_());
				} catch (u) {
					return Promise.reject(u);
				}
			},
			hasHydrated: () => l,
			onHydrate: (u) => (
				c.add(u),
				() => {
					c.delete(u);
				}
			),
			onFinishHydration: (u) => (
				y.add(u),
				() => {
					y.delete(u);
				}
			),
		}),
		e.skipHydration || _(),
		p || S
	);
};
/** @line 498 */
(e, t) => (r, n, o) => {
	let i,
		a = {
			storage: S(() => window.localStorage),
			partialize: (e) => e,
			version: 0,
			merge: (e, t) => ({ ...t, ...e }),
			...t,
		},
		s = !1,
		l = 0,
		u = new Set(),
		d = new Set(),
		c = a.storage;
	if (!c)
		return e(
			(...e) => {
				(console.warn(
					`[zustand persist middleware] Unable to update item '${a.name}', the given storage is currently unavailable.`,
				),
					r(...e));
			},
			n,
			o,
		);
	let f = () => {
			let e = a.partialize({ ...n() });
			return c.setItem(a.name, { state: e, version: a.version });
		},
		p = o.setState;
	o.setState = (...e) => (p(...e), f());
	let v = e((...e) => (r(...e), f()), n, o);
	o.getInitialState = () => v;
	let y = () => {
		var e, t;
		if (!c) return;
		let o = ++l;
		((s = !1),
			u.forEach((e) => {
				var t;
				return e(null != (t = n()) ? t : v);
			}));
		let p =
			(null == (t = a.onRehydrateStorage) ? void 0 : t.call(a, null != (e = n()) ? e : v)) ||
			void 0;
		return O(c.getItem.bind(c))(a.name)
			.then((e) => {
				if (e)
					if ("number" != typeof e.version || e.version === a.version) return [!1, e.state];
					else {
						if (a.migrate) {
							let t = a.migrate(e.state, e.version);
							return b(t) ? t.then((e) => [!0, e]) : [!0, t];
						}
						console.error(
							"State loaded from storage couldn't be migrated since no migrate function was provided",
						);
					}
				return [!1, void 0];
			})
			.then((e) => {
				var t;
				if (o !== l) return;
				let [s, u] = e;
				if ((r((i = a.merge(u, null != (t = n()) ? t : v)), !0), s)) return f();
			})
			.then(() => {
				o === l && (null == p || p(n(), void 0), (i = n()), (s = !0), d.forEach((e) => e(i)));
			})
			.then(
				() => void 0,
				(e) => {
					o === l && (null == p || p(void 0, e));
				},
			);
	};
	return (
		(o.persist = {
			setOptions: (e) => {
				((a = { ...a, ...e }), e.storage && (c = e.storage));
			},
			clearStorage: () => {
				(++l, null == c || c.removeItem(a.name));
			},
			getOptions: () => a,
			rehydrate: () => {
				try {
					return Promise.resolve(y());
				} catch (e) {
					return Promise.reject(e);
				}
			},
			hasHydrated: () => s,
			onHydrate: (e) => (
				u.add(e),
				() => {
					u.delete(e);
				}
			),
			onFinishHydration: (e) => (
				d.add(e),
				() => {
					d.delete(e);
				}
			),
		}),
		a.skipHydration || y(),
		i || v
	);
};
/** @line 498 */
(set, get, api) => {
	let options = {
		storage: createJSONStorage(() => window.localStorage),
		partialize: (state) => state,
		version: 0,
		merge: (persistedState, currentState) => ({
			...currentState,
			...persistedState,
		}),
		...baseOptions,
	};
	let hasHydrated = false;
	let hydrationVersion = 0;
	const hydrationListeners = /* @__PURE__ */ new Set();
	const finishHydrationListeners = /* @__PURE__ */ new Set();
	let storage = options.storage;
	if (!storage) {
		return config(
			(...args) => {
				console.warn(
					`[zustand persist middleware] Unable to update item '${options.name}', the given storage is currently unavailable.`,
				);
				set(...args);
			},
			get,
			api,
		);
	}
	const setItem = () => {
		const state = options.partialize({ ...get() });
		return storage.setItem(options.name, {
			state,
			version: options.version,
		});
	};
	const savedSetState = api.setState;
	api.setState = (...args) => {
		savedSetState(...args);
		return setItem();
	};
	const configResult = config(
		(...args) => {
			set(...args);
			return setItem();
		},
		get,
		api,
	);
	api.getInitialState = () => configResult;
	let stateFromStorage;
	const hydrate = () => {
		var _a, _b;
		if (!storage) return;
		const currentVersion = ++hydrationVersion;
		hasHydrated = false;
		hydrationListeners.forEach((cb) => {
			var _a2;
			return cb((_a2 = get()) != null ? _a2 : configResult);
		});
		const postRehydrationCallback =
			((_b = options.onRehydrateStorage) == null
				? void 0
				: _b.call(options, (_a = get()) != null ? _a : configResult)) || void 0;
		return toThenable(storage.getItem.bind(storage))(options.name)
			.then((deserializedStorageValue) => {
				if (deserializedStorageValue) {
					if (
						typeof deserializedStorageValue.version === "number" &&
						deserializedStorageValue.version !== options.version
					) {
						if (options.migrate) {
							const migration = options.migrate(
								deserializedStorageValue.state,
								deserializedStorageValue.version,
							);
							if (isPromiseLike(migration)) {
								return migration.then((result) => [true, result]);
							}
							return [true, migration];
						}
						console.error(
							`State loaded from storage couldn't be migrated since no migrate function was provided`,
						);
					} else {
						return [false, deserializedStorageValue.state];
					}
				}
				return [false, void 0];
			})
			.then((migrationResult) => {
				var _a2;
				if (currentVersion !== hydrationVersion) {
					return;
				}
				const [migrated, migratedState] = migrationResult;
				stateFromStorage = options.merge(migratedState, (_a2 = get()) != null ? _a2 : configResult);
				set(stateFromStorage, true);
				if (migrated) {
					return setItem();
				}
			})
			.then(() => {
				if (currentVersion !== hydrationVersion) {
					return;
				}
				postRehydrationCallback == null ? void 0 : postRehydrationCallback(get(), void 0);
				stateFromStorage = get();
				hasHydrated = true;
				finishHydrationListeners.forEach((cb) => cb(stateFromStorage));
			})
			.then(
				() => void 0,
				(e) => {
					if (currentVersion !== hydrationVersion) {
						return;
					}
					postRehydrationCallback == null ? void 0 : postRehydrationCallback(void 0, e);
				},
			);
	};
	api.persist = {
		setOptions: (newOptions) => {
			options = {
				...options,
				...newOptions,
			};
			if (newOptions.storage) {
				storage = newOptions.storage;
			}
		},
		clearStorage: () => {
			++hydrationVersion;
			storage == null ? void 0 : storage.removeItem(options.name);
		},
		getOptions: () => options,
		rehydrate: () => {
			try {
				return Promise.resolve(hydrate());
			} catch (error) {
				return Promise.reject(error);
			}
		},
		hasHydrated: () => hasHydrated,
		onHydrate: (cb) => {
			hydrationListeners.add(cb);
			return () => {
				hydrationListeners.delete(cb);
			};
		},
		onFinishHydration: (cb) => {
			finishHydrationListeners.add(cb);
			return () => {
				finishHydrationListeners.delete(cb);
			};
		},
	};
	if (!options.skipHydration) {
		hydrate();
	}
	return stateFromStorage || configResult;
};
/** @line 498 */
(r, s, t) => {
	let e = {
			storage: F(() => window.localStorage),
			partialize: (u) => u,
			version: 0,
			merge: (u, b) => ({ ...b, ...u }),
			...o,
		},
		l = !1,
		i = 0,
		c = new Set(),
		y = new Set(),
		h = e.storage;
	if (!h)
		return n(
			(...u) => {
				(console.warn(
					`[zustand persist middleware] Unable to update item '${e.name}', the given storage is currently unavailable.`,
				),
					r(...u));
			},
			s,
			t,
		);
	let a = () => {
			let u = e.partialize({ ...s() });
			return h.setItem(e.name, { state: u, version: e.version });
		},
		O = t.setState;
	t.setState = (...u) => (O(...u), a());
	let S = n((...u) => (r(...u), a()), s, t);
	t.getInitialState = () => S;
	let p,
		_ = () => {
			var u, b;
			if (!h) return;
			let I = ++i;
			((l = !1),
				c.forEach((f) => {
					var m;
					return f((m = s()) != null ? m : S);
				}));
			let d =
				((b = e.onRehydrateStorage) == null ? void 0 : b.call(e, (u = s()) != null ? u : S)) ||
				void 0;
			return A(h.getItem.bind(h))(e.name)
				.then((f) => {
					if (f)
						if (typeof f.version == "number" && f.version !== e.version) {
							if (e.migrate) {
								let m = e.migrate(f.state, f.version);
								return N(m) ? m.then((v) => [!0, v]) : [!0, m];
							}
							console.error(
								"State loaded from storage couldn't be migrated since no migrate function was provided",
							);
						} else return [!1, f.state];
					return [!1, void 0];
				})
				.then((f) => {
					var m;
					if (I !== i) return;
					let [v, g] = f;
					if (((p = e.merge(g, (m = s()) != null ? m : S)), r(p, !0), v)) return a();
				})
				.then(() => {
					I === i && (d?.(s(), void 0), (p = s()), (l = !0), y.forEach((f) => f(p)));
				})
				.then(
					() => {},
					(f) => {
						I === i && d?.(void 0, f);
					},
				);
		};
	return (
		(t.persist = {
			setOptions: (u) => {
				((e = { ...e, ...u }), u.storage && (h = u.storage));
			},
			clearStorage: () => {
				(++i, h?.removeItem(e.name));
			},
			getOptions: () => e,
			rehydrate: () => {
				try {
					return Promise.resolve(_());
				} catch (u) {
					return Promise.reject(u);
				}
			},
			hasHydrated: () => l,
			onHydrate: (u) => (
				c.add(u),
				() => {
					c.delete(u);
				}
			),
			onFinishHydration: (u) => (
				y.add(u),
				() => {
					y.delete(u);
				}
			),
		}),
		e.skipHydration || _(),
		p || S
	);
};
/** @line 498 */
(r, n, o) => {
	let i,
		a = {
			storage: S(() => window.localStorage),
			partialize: (e) => e,
			version: 0,
			merge: (e, t) => ({ ...t, ...e }),
			...t,
		},
		s = !1,
		l = 0,
		u = new Set(),
		d = new Set(),
		c = a.storage;
	if (!c)
		return e(
			(...e) => {
				(console.warn(
					`[zustand persist middleware] Unable to update item '${a.name}', the given storage is currently unavailable.`,
				),
					r(...e));
			},
			n,
			o,
		);
	let f = () => {
			let e = a.partialize({ ...n() });
			return c.setItem(a.name, { state: e, version: a.version });
		},
		p = o.setState;
	o.setState = (...e) => (p(...e), f());
	let v = e((...e) => (r(...e), f()), n, o);
	o.getInitialState = () => v;
	let y = () => {
		var e, t;
		if (!c) return;
		let o = ++l;
		((s = !1),
			u.forEach((e) => {
				var t;
				return e(null != (t = n()) ? t : v);
			}));
		let p =
			(null == (t = a.onRehydrateStorage) ? void 0 : t.call(a, null != (e = n()) ? e : v)) ||
			void 0;
		return O(c.getItem.bind(c))(a.name)
			.then((e) => {
				if (e)
					if ("number" != typeof e.version || e.version === a.version) return [!1, e.state];
					else {
						if (a.migrate) {
							let t = a.migrate(e.state, e.version);
							return b(t) ? t.then((e) => [!0, e]) : [!0, t];
						}
						console.error(
							"State loaded from storage couldn't be migrated since no migrate function was provided",
						);
					}
				return [!1, void 0];
			})
			.then((e) => {
				var t;
				if (o !== l) return;
				let [s, u] = e;
				if ((r((i = a.merge(u, null != (t = n()) ? t : v)), !0), s)) return f();
			})
			.then(() => {
				o === l && (null == p || p(n(), void 0), (i = n()), (s = !0), d.forEach((e) => e(i)));
			})
			.then(
				() => void 0,
				(e) => {
					o === l && (null == p || p(void 0, e));
				},
			);
	};
	return (
		(o.persist = {
			setOptions: (e) => {
				((a = { ...a, ...e }), e.storage && (c = e.storage));
			},
			clearStorage: () => {
				(++l, null == c || c.removeItem(a.name));
			},
			getOptions: () => a,
			rehydrate: () => {
				try {
					return Promise.resolve(y());
				} catch (e) {
					return Promise.reject(e);
				}
			},
			hasHydrated: () => s,
			onHydrate: (e) => (
				u.add(e),
				() => {
					u.delete(e);
				}
			),
			onFinishHydration: (e) => (
				d.add(e),
				() => {
					d.delete(e);
				}
			),
		}),
		a.skipHydration || y(),
		i || v
	);
};
/** @line 548 */
() => {
	var _a, _b;
	if (!storage) return;
	const currentVersion = ++hydrationVersion;
	hasHydrated = false;
	hydrationListeners.forEach((cb) => {
		var _a2;
		return cb((_a2 = get()) != null ? _a2 : configResult);
	});
	const postRehydrationCallback =
		((_b = options.onRehydrateStorage) == null
			? void 0
			: _b.call(options, (_a = get()) != null ? _a : configResult)) || void 0;
	return toThenable(storage.getItem.bind(storage))(options.name)
		.then((deserializedStorageValue) => {
			if (deserializedStorageValue) {
				if (
					typeof deserializedStorageValue.version === "number" &&
					deserializedStorageValue.version !== options.version
				) {
					if (options.migrate) {
						const migration = options.migrate(
							deserializedStorageValue.state,
							deserializedStorageValue.version,
						);
						if (isPromiseLike(migration)) {
							return migration.then((result) => [true, result]);
						}
						return [true, migration];
					}
					console.error(
						`State loaded from storage couldn't be migrated since no migrate function was provided`,
					);
				} else {
					return [false, deserializedStorageValue.state];
				}
			}
			return [false, void 0];
		})
		.then((migrationResult) => {
			var _a2;
			if (currentVersion !== hydrationVersion) {
				return;
			}
			const [migrated, migratedState] = migrationResult;
			stateFromStorage = options.merge(migratedState, (_a2 = get()) != null ? _a2 : configResult);
			set(stateFromStorage, true);
			if (migrated) {
				return setItem();
			}
		})
		.then(() => {
			if (currentVersion !== hydrationVersion) {
				return;
			}
			postRehydrationCallback == null ? void 0 : postRehydrationCallback(get(), void 0);
			stateFromStorage = get();
			hasHydrated = true;
			finishHydrationListeners.forEach((cb) => cb(stateFromStorage));
		})
		.then(
			() => void 0,
			(e) => {
				if (currentVersion !== hydrationVersion) {
					return;
				}
				postRehydrationCallback == null ? void 0 : postRehydrationCallback(void 0, e);
			},
		);
};
/** @line 548 */
() => {
	var u, b;
	if (!h) return;
	let I = ++i;
	((l = !1),
		c.forEach((f) => {
			var m;
			return f((m = s()) != null ? m : S);
		}));
	let d =
		((b = e.onRehydrateStorage) == null ? void 0 : b.call(e, (u = s()) != null ? u : S)) || void 0;
	return A(h.getItem.bind(h))(e.name)
		.then((f) => {
			if (f)
				if (typeof f.version == "number" && f.version !== e.version) {
					if (e.migrate) {
						let m = e.migrate(f.state, f.version);
						return N(m) ? m.then((v) => [!0, v]) : [!0, m];
					}
					console.error(
						"State loaded from storage couldn't be migrated since no migrate function was provided",
					);
				} else return [!1, f.state];
			return [!1, void 0];
		})
		.then((f) => {
			var m;
			if (I !== i) return;
			let [v, g] = f;
			if (((p = e.merge(g, (m = s()) != null ? m : S)), r(p, !0), v)) return a();
		})
		.then(() => {
			I === i && (d?.(s(), void 0), (p = s()), (l = !0), y.forEach((f) => f(p)));
		})
		.then(
			() => {},
			(f) => {
				I === i && d?.(void 0, f);
			},
		);
};
/** @line 548 */
() => {
	var e, t;
	if (!c) return;
	let o = ++l;
	((s = !1),
		u.forEach((e) => {
			var t;
			return e(null != (t = n()) ? t : v);
		}));
	let p =
		(null == (t = a.onRehydrateStorage) ? void 0 : t.call(a, null != (e = n()) ? e : v)) || void 0;
	return O(c.getItem.bind(c))(a.name)
		.then((e) => {
			if (e)
				if ("number" != typeof e.version || e.version === a.version) return [!1, e.state];
				else {
					if (a.migrate) {
						let t = a.migrate(e.state, e.version);
						return b(t) ? t.then((e) => [!0, e]) : [!0, t];
					}
					console.error(
						"State loaded from storage couldn't be migrated since no migrate function was provided",
					);
				}
			return [!1, void 0];
		})
		.then((e) => {
			var t;
			if (o !== l) return;
			let [s, u] = e;
			if ((r((i = a.merge(u, null != (t = n()) ? t : v)), !0), s)) return f();
		})
		.then(() => {
			o === l && (null == p || p(n(), void 0), (i = n()), (s = !0), d.forEach((e) => e(i)));
		})
		.then(
			() => void 0,
			(e) => {
				o === l && (null == p || p(void 0, e));
			},
		);
};
/** @line 558 */
(deserializedStorageValue) => {
	if (deserializedStorageValue) {
		if (
			typeof deserializedStorageValue.version === "number" &&
			deserializedStorageValue.version !== options.version
		) {
			if (options.migrate) {
				const migration = options.migrate(
					deserializedStorageValue.state,
					deserializedStorageValue.version,
				);
				if (isPromiseLike(migration)) {
					return migration.then((result) => [true, result]);
				}
				return [true, migration];
			}
			console.error(
				`State loaded from storage couldn't be migrated since no migrate function was provided`,
			);
		} else {
			return [false, deserializedStorageValue.state];
		}
	}
	return [false, void 0];
};
/** @line 558 */
(f) => {
	if (f)
		if (typeof f.version == "number" && f.version !== e.version) {
			if (e.migrate) {
				let m = e.migrate(f.state, f.version);
				return N(m) ? m.then((v) => [!0, v]) : [!0, m];
			}
			console.error(
				"State loaded from storage couldn't be migrated since no migrate function was provided",
			);
		} else return [!1, f.state];
	return [!1, void 0];
};
/** @line 558 */
(e) => {
	if (e)
		if ("number" != typeof e.version || e.version === a.version) return [!1, e.state];
		else {
			if (a.migrate) {
				let t = a.migrate(e.state, e.version);
				return b(t) ? t.then((e) => [!0, e]) : [!0, t];
			}
			console.error(
				"State loaded from storage couldn't be migrated since no migrate function was provided",
			);
		}
	return [!1, void 0];
};
/** @line 579 */
(migrationResult) => {
	var _a2;
	if (currentVersion !== hydrationVersion) {
		return;
	}
	const [migrated, migratedState] = migrationResult;
	stateFromStorage = options.merge(migratedState, (_a2 = get()) != null ? _a2 : configResult);
	set(stateFromStorage, true);
	if (migrated) {
		return setItem();
	}
};
/** @line 579 */
(f) => {
	var m;
	if (I !== i) return;
	let [v, g] = f;
	if (((p = e.merge(g, (m = s()) != null ? m : S)), r(p, !0), v)) return a();
};
/** @line 579 */
(e) => {
	var t;
	if (o !== l) return;
	let [s, u] = e;
	if ((r((i = a.merge(u, null != (t = n()) ? t : v)), !0), s)) return f();
};
/** @line 593 */
() => {
	if (currentVersion !== hydrationVersion) {
		return;
	}
	postRehydrationCallback == null ? void 0 : postRehydrationCallback(get(), void 0);
	stateFromStorage = get();
	hasHydrated = true;
	finishHydrationListeners.forEach((cb) => cb(stateFromStorage));
};
/** @line 593 */
() => {
	I === i && (d?.(s(), void 0), (p = s()), (l = !0), y.forEach((f) => f(p)));
};
/** @line 593 */
() => {
	o === l && (null == p || p(n(), void 0), (i = n()), (s = !0), d.forEach((e) => e(i)));
};
/** @line 654 */
(function ssrSafe(config, isSSR = typeof window === "undefined") {
	return (set, get, api) => {
		if (!isSSR) {
			return config(set, get, api);
		}
		const ssrSet = () => {
			throw new Error("Cannot set state of Zustand store in SSR");
		};
		api.setState = ssrSet;
		return config(ssrSet, get, api);
	};
});
/** @line 654 */
(function at(n, o = typeof window > "u") {
	return (r, s, t) => {
		if (!o) return n(r, s, t);
		let e = () => {
			throw new Error("Cannot set state of Zustand store in SSR");
		};
		return ((t.setState = e), n(e, s, t));
	};
});
/** @line 654 */
(function _(e, t = "u" < typeof window) {
	return (r, n, o) => {
		if (!t) return e(r, n, o);
		let i = () => {
			throw Error("Cannot set state of Zustand store in SSR");
		};
		return ((o.setState = i), e(i, n, o));
	};
});
/** @line 655 */
(set, get, api) => {
	if (!isSSR) {
		return config(set, get, api);
	}
	const ssrSet = () => {
		throw new Error("Cannot set state of Zustand store in SSR");
	};
	api.setState = ssrSet;
	return config(ssrSet, get, api);
};
/** @line 655 */
(r, s, t) => {
	if (!o) return n(r, s, t);
	let e = () => {
		throw new Error("Cannot set state of Zustand store in SSR");
	};
	return ((t.setState = e), n(e, s, t));
};
/** @line 655 */
(r, n, o) => {
	if (!t) return e(r, n, o);
	let i = () => {
		throw Error("Cannot set state of Zustand store in SSR");
	};
	return ((o.setState = i), e(i, n, o));
};
/**
 * @package zustand
 * @version 5.1.0
 * @source https://unpkg.com/zustand@5.1.0/esm/react.mjs
 * @license MIT
 */
/** @line 5 */
(function useStore(api, selector = identity) {
	const slice = import_react.default.useSyncExternalStore(
		api.subscribe,
		import_react.default.useCallback(() => selector(api.getState()), [api, selector]),
		() => selector(api.getInitialState()),
	);
	import_react.default.useDebugValue(slice);
	return slice;
});
/** @line 5 */
(function K(t, e = St) {
	let n = v.default.useSyncExternalStore(
		t.subscribe,
		v.default.useCallback(() => e(t.getState()), [t, e]),
		() => e(t.getInitialState()),
	);
	return (v.default.useDebugValue(n), n);
});
/** @line 14 */
(createState) => {
	const api = createStore(createState);
	const useBoundStore = (selector) => useStore(api, selector);
	Object.assign(useBoundStore, api);
	return useBoundStore;
};
/**
 * @package zustand
 * @version 5.1.0
 * @source https://unpkg.com/zustand@5.1.0/esm/vanilla.mjs
 * @license MIT
 */
/** @line 1 */
(createState) => {
	let state;
	const listeners = /* @__PURE__ */ new Set();
	const setState = (partial, replace) => {
		const nextState = typeof partial === "function" ? partial(state) : partial;
		if (!Object.is(nextState, state)) {
			const previousState = state;
			state = (replace != null ? replace : typeof nextState !== "object" || nextState === null)
				? nextState
				: Object.assign({}, state, nextState);
			listeners.forEach((listener) => listener(state, previousState));
		}
	};
	const getState = () => state;
	const getInitialState = () => initialState;
	const subscribe = (listener) => {
		listeners.add(listener);
		return () => listeners.delete(listener);
	};
	const api = { setState, getState, getInitialState, subscribe };
	const initialState = (state = createState(setState, getState, api));
	return api;
};
/** @line 1 */
(t) => {
	let e,
		n = new Set(),
		r = (l, j) => {
			let E = typeof l == "function" ? l(e) : l;
			if (!Object.is(E, e)) {
				let W = e;
				((e = (j ?? (typeof E != "object" || E === null)) ? E : Object.assign({}, e, E)),
					n.forEach((Q) => Q(e, W)));
			}
		},
		u = () => e,
		p = {
			setState: r,
			getState: u,
			getInitialState: () => c,
			subscribe: (l) => (n.add(l), () => n.delete(l)),
		},
		c = (e = t(r, u, p));
	return p;
};
/** @line 1 */
(e) => {
	let t,
		n = new Set(),
		r = (e, r) => {
			let o = "function" == typeof e ? e(t) : e;
			if (!Object.is(o, t)) {
				let e = t;
				((t = (null != r ? r : "object" != typeof o || null === o) ? o : Object.assign({}, t, o)),
					n.forEach((n) => n(t, e)));
			}
		},
		o = () => t,
		u = {
			setState: r,
			getState: o,
			getInitialState: () => a,
			subscribe: (e) => (n.add(e), () => n.delete(e)),
		},
		a = (t = e(r, o, u));
	return u;
};
/** @line 4 */
(partial, replace) => {
	const nextState = typeof partial === "function" ? partial(state) : partial;
	if (!Object.is(nextState, state)) {
		const previousState = state;
		state = (replace != null ? replace : typeof nextState !== "object" || nextState === null)
			? nextState
			: Object.assign({}, state, nextState);
		listeners.forEach((listener) => listener(state, previousState));
	}
};
/** @line 4 */
(l, j) => {
	let E = typeof l == "function" ? l(e) : l;
	if (!Object.is(E, e)) {
		let W = e;
		((e = (j ?? (typeof E != "object" || E === null)) ? E : Object.assign({}, e, E)),
			n.forEach((Q) => Q(e, W)));
	}
};
/** @line 4 */
(e, r) => {
	let o = "function" == typeof e ? e(t) : e;
	if (!Object.is(o, t)) {
		let e = t;
		((t = (null != r ? r : "object" != typeof o || null === o) ? o : Object.assign({}, t, o)),
			n.forEach((n) => n(t, e)));
	}
};
