// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package xstate
 * @version 5.33.5
 * @source https://unpkg.com/xstate@5.33.5/dist/StateMachine-ae06a22b.esm.js
 * @license MIT
 */
/** @line 5 */
(function memo(object, key, fn) {
	let memoizedData = cache.get(object);
	if (!memoizedData) {
		memoizedData = {
			[key]: fn(),
		};
		cache.set(object, memoizedData);
	} else if (!(key in memoizedData)) {
		memoizedData[key] = fn();
	}
	return memoizedData[key];
});
/** @line 5 */
(function Y(n, t, e) {
	let s = ke.get(n);
	return (s ? t in s || (s[t] = e()) : ((s = { [t]: e() }), ke.set(n, s)), s[t]);
});
/** @line 19 */
(action) => {
	if (typeof action === "string") {
		return {
			type: action,
		};
	}
	if (typeof action === "function") {
		if ("resolve" in action) {
			return {
				type: action.type,
			};
		}
		return {
			type: action.name,
		};
	}
	return action;
};
/** @line 19 */
(n) =>
	typeof n == "string"
		? { type: n }
		: typeof n == "function"
			? "resolve" in n
				? { type: n.type }
				: { type: n.name }
			: n;
/** @line 19 */
(t) =>
	"string" == typeof t
		? { type: t }
		: "function" == typeof t
			? "resolve" in t
				? { type: t.type }
				: { type: t.name }
			: t;
/** @line 38 */
({
	method(config, options) {
		this.config = config;
		this.key = void 0;
		this.id = void 0;
		this.type = void 0;
		this.path = void 0;
		this.states = void 0;
		this.history = void 0;
		this.entry = void 0;
		this.exit = void 0;
		this.parent = void 0;
		this.machine = void 0;
		this.meta = void 0;
		this.output = void 0;
		this.order = -1;
		this.description = void 0;
		this.tags = [];
		this.transitions = void 0;
		this.always = void 0;
		this.parent = options._parent;
		this.key = options._key;
		this.machine = options._machine;
		this.path = this.parent ? this.parent.path.concat(this.key) : [];
		this.id = this.config.id || [this.machine.id, ...this.path].join(STATE_DELIMITER);
		this.type =
			this.config.type ||
			(this.config.states && Object.keys(this.config.states).length
				? "compound"
				: this.config.history
					? "history"
					: "atomic");
		this.description = this.config.description;
		this.order = this.machine.idMap.size;
		this.machine.idMap.set(this.id, this);
		this.states = this.config.states
			? mapValues(this.config.states, (stateConfig, key) => {
					const stateNode = new _StateNode(stateConfig, {
						_parent: this,
						_key: key,
						_machine: this.machine,
					});
					return stateNode;
				})
			: EMPTY_OBJECT;
		if (this.type === "compound" && !this.config.initial) {
			throw new Error(
				`No initial state specified for compound state node "#${this.id}". Try adding { initial: "${Object.keys(this.states)[0]}" } to the state config.`,
			);
		}
		this.history = this.config.history === true ? "shallow" : this.config.history || false;
		this.entry = toArray(this.config.entry).slice();
		this.exit = toArray(this.config.exit).slice();
		this.meta = this.config.meta;
		this.output = this.type === "final" || !this.parent ? this.config.output : void 0;
		this.tags = toArray(config.tags).slice();
	},
});
/** @line 38 */
({
	method(t, e) {
		if (
			((this.config = t),
			(this.key = void 0),
			(this.id = void 0),
			(this.type = void 0),
			(this.path = void 0),
			(this.states = void 0),
			(this.history = void 0),
			(this.entry = void 0),
			(this.exit = void 0),
			(this.parent = void 0),
			(this.machine = void 0),
			(this.meta = void 0),
			(this.output = void 0),
			(this.order = -1),
			(this.description = void 0),
			(this.tags = []),
			(this.transitions = void 0),
			(this.always = void 0),
			(this.parent = e._parent),
			(this.key = e._key),
			(this.machine = e._machine),
			(this.path = this.parent ? this.parent.path.concat(this.key) : []),
			(this.id = this.config.id || [this.machine.id, ...this.path].join(Et)),
			(this.type =
				this.config.type ||
				(this.config.states && Object.keys(this.config.states).length
					? "compound"
					: this.config.history
						? "history"
						: "atomic")),
			(this.description = this.config.description),
			(this.order = this.machine.idMap.size),
			this.machine.idMap.set(this.id, this),
			(this.states = this.config.states
				? kt(
						this.config.states,
						(s, i) => new n(s, { _parent: this, _key: i, _machine: this.machine }),
					)
				: kn),
			this.type === "compound" && !this.config.initial)
		)
			throw new Error(
				`No initial state specified for compound state node "#${this.id}". Try adding { initial: "${Object.keys(this.states)[0]}" } to the state config.`,
			);
		((this.history = this.config.history === !0 ? "shallow" : this.config.history || !1),
			(this.entry = _(this.config.entry).slice()),
			(this.exit = _(this.config.exit).slice()),
			(this.meta = this.config.meta),
			(this.output = this.type === "final" || !this.parent ? this.config.output : void 0),
			(this.tags = _(t.tags).slice()));
	},
});
/** @line 127 */
({
	method() {
		this.transitions = formatTransitions(this);
		if (this.config.always) {
			this.always = toTransitionConfigArray(this.config.always).map((t) =>
				formatTransition(this, NULL_EVENT, t),
			);
		}
		Object.keys(this.states).forEach((key) => {
			this.states[key]._initialize();
		});
	},
});
/** @line 127 */
({
	method() {
		((this.transitions = ce(this)),
			this.config.always && (this.always = k(this.config.always).map((t) => x(this, Tt, t))),
			Object.keys(this.states).forEach((t) => {
				this.states[t]._initialize();
			}));
	},
});
/** @line 138 */
({
	method() {
		return {
			id: this.id,
			key: this.key,
			version: this.machine.version,
			type: this.type,
			initial: this.initial
				? {
						target: this.initial.target,
						source: this,
						actions: this.initial.actions.map(toSerializableAction),
						eventType: null,
						reenter: false,
						meta: this.initial.meta,
						description: this.initial.description,
						toJSON: () => ({
							target: this.initial.target.map((t) => `#${t.id}`),
							source: `#${this.id}`,
							actions: this.initial.actions.map(toSerializableAction),
							eventType: null,
							meta: this.initial.meta,
							description: this.initial.description,
						}),
					}
				: void 0,
			history: this.history,
			states: mapValues(this.states, (state) => state.definition),
			on: this.on,
			transitions: [...this.transitions.values()].flat().map((t) => ({
				...t,
				actions: t.actions.map(toSerializableAction),
			})),
			entry: this.entry.map(toSerializableAction),
			exit: this.exit.map(toSerializableAction),
			meta: this.meta,
			order: this.order || -1,
			output: this.output,
			invoke: this.invoke,
			description: this.description,
			tags: this.tags,
		};
	},
});
/** @line 138 */
({
	method() {
		return {
			id: this.id,
			key: this.key,
			version: this.machine.version,
			type: this.type,
			initial: this.initial
				? {
						target: this.initial.target,
						source: this,
						actions: this.initial.actions.map(st),
						eventType: null,
						reenter: !1,
						meta: this.initial.meta,
						description: this.initial.description,
						toJSON: () => ({
							target: this.initial.target.map((t) => `#${t.id}`),
							source: `#${this.id}`,
							actions: this.initial.actions.map(st),
							eventType: null,
							meta: this.initial.meta,
							description: this.initial.description,
						}),
					}
				: void 0,
			history: this.history,
			states: kt(this.states, (t) => t.definition),
			on: this.on,
			transitions: [...this.transitions.values()]
				.flat()
				.map((t) => ({ ...t, actions: t.actions.map(st) })),
			entry: this.entry.map(st),
			exit: this.exit.map(st),
			meta: this.meta,
			order: this.order || -1,
			output: this.output,
			invoke: this.invoke,
			description: this.description,
			tags: this.tags,
		};
	},
});
/** @line 152 */
() => ({
	target: this.initial.target.map((t) => `#${t.id}`),
	source: `#${this.id}`,
	actions: this.initial.actions.map(toSerializableAction),
	eventType: null,
	meta: this.initial.meta,
	description: this.initial.description,
});
/** @line 185 */
({
	method() {
		return memo(this, "invoke", () =>
			toArray(this.config.invoke).map((invokeConfig, i) => {
				const { src, systemId } = invokeConfig;
				const resolvedId = invokeConfig.id ?? createInvokeId(this.id, i);
				const sourceName =
					typeof src === "string" ? src : `xstate.invoke.${createInvokeId(this.id, i)}`;
				return {
					...invokeConfig,
					src: sourceName,
					id: resolvedId,
					systemId,
					toJSON() {
						const { onDone, onError, ...invokeDefValues } = invokeConfig;
						return {
							...invokeDefValues,
							type: "xstate.invoke",
							src: sourceName,
							id: resolvedId,
						};
					},
				};
			}),
		);
	},
});
/** @line 185 */
({
	method() {
		return Y(this, "invoke", () =>
			_(this.config.invoke).map((t, e) => {
				let { src: s, systemId: i } = t,
					r = t.id ?? $t(this.id, e),
					o = typeof s == "string" ? s : `xstate.invoke.${$t(this.id, e)}`;
				return {
					...t,
					src: o,
					id: r,
					systemId: i,
					toJSON() {
						let { onDone: a, onError: u, ...h } = t;
						return { ...h, type: "xstate.invoke", src: o, id: r };
					},
				};
			}),
		);
	},
});
/** @line 186 */
() =>
	toArray(this.config.invoke).map((invokeConfig, i) => {
		const { src, systemId } = invokeConfig;
		const resolvedId = invokeConfig.id ?? createInvokeId(this.id, i);
		const sourceName =
			typeof src === "string" ? src : `xstate.invoke.${createInvokeId(this.id, i)}`;
		return {
			...invokeConfig,
			src: sourceName,
			id: resolvedId,
			systemId,
			toJSON() {
				const { onDone, onError, ...invokeDefValues } = invokeConfig;
				return {
					...invokeDefValues,
					type: "xstate.invoke",
					src: sourceName,
					id: resolvedId,
				};
			},
		};
	});
/** @line 186 */
() =>
	_(this.config.invoke).map((t, e) => {
		let { src: s, systemId: i } = t,
			r = t.id ?? $t(this.id, e),
			o = typeof s == "string" ? s : `xstate.invoke.${$t(this.id, e)}`;
		return {
			...t,
			src: o,
			id: r,
			systemId: i,
			toJSON() {
				let { onDone: a, onError: u, ...h } = t;
				return { ...h, type: "xstate.invoke", src: o, id: r };
			},
		};
	});
/** @line 186 */
(invokeConfig, i) => {
	const { src, systemId } = invokeConfig;
	const resolvedId = invokeConfig.id ?? createInvokeId(this.id, i);
	const sourceName = typeof src === "string" ? src : `xstate.invoke.${createInvokeId(this.id, i)}`;
	return {
		...invokeConfig,
		src: sourceName,
		id: resolvedId,
		systemId,
		toJSON() {
			const { onDone, onError, ...invokeDefValues } = invokeConfig;
			return {
				...invokeDefValues,
				type: "xstate.invoke",
				src: sourceName,
				id: resolvedId,
			};
		},
	};
};
/** @line 186 */
(t, e) => {
	let { src: s, systemId: i } = t,
		r = t.id ?? $t(this.id, e),
		o = typeof s == "string" ? s : `xstate.invoke.${$t(this.id, e)}`;
	return {
		...t,
		src: o,
		id: r,
		systemId: i,
		toJSON() {
			let { onDone: a, onError: u, ...h } = t;
			return { ...h, type: "xstate.invoke", src: o, id: r };
		},
	};
};
/** @line 216 */
({
	method() {
		return memo(this, "on", () => {
			const transitions = this.transitions;
			return [...transitions]
				.flatMap(([descriptor, t]) => t.map((t2) => [descriptor, t2]))
				.reduce((map, [descriptor, transition2]) => {
					map[descriptor] = map[descriptor] || [];
					map[descriptor].push(transition2);
					return map;
				}, {});
		});
	},
});
/** @line 216 */
({
	method() {
		return Y(this, "on", () =>
			[...this.transitions]
				.flatMap(([e, s]) => s.map((i) => [e, i]))
				.reduce((e, [s, i]) => ((e[s] = e[s] || []), e[s].push(i), e), {}),
		);
	},
});
/** @line 217 */
() => {
	const transitions = this.transitions;
	return [...transitions]
		.flatMap(([descriptor, t]) => t.map((t2) => [descriptor, t2]))
		.reduce((map, [descriptor, transition2]) => {
			map[descriptor] = map[descriptor] || [];
			map[descriptor].push(transition2);
			return map;
		}, {});
};
/** @line 217 */
() =>
	[...this.transitions]
		.flatMap(([e, s]) => s.map((i) => [e, i]))
		.reduce((e, [s, i]) => ((e[s] = e[s] || []), e[s].push(i), e), {});
/** @line 234 */
({
	method(snapshot, event) {
		const eventType = event.type;
		const actions = [];
		let selectedTransition;
		const candidates = memo(this, `candidates-${eventType}`, () => getCandidates(this, eventType));
		for (const candidate of candidates) {
			const { guard } = candidate;
			const resolvedContext = snapshot.context;
			let guardPassed = false;
			try {
				guardPassed = !guard || evaluateGuard(guard, resolvedContext, event, snapshot);
			} catch (err) {
				const guardType =
					typeof guard === "string" ? guard : typeof guard === "object" ? guard.type : void 0;
				throw new Error(`Unable to evaluate guard ${guardType ? `'${guardType}' ` : ""}in transition for event '${eventType}' in state node '${this.id}':
${err.message}`);
			}
			if (guardPassed) {
				actions.push(...candidate.actions);
				selectedTransition = candidate;
				break;
			}
		}
		return selectedTransition ? [selectedTransition] : void 0;
	},
});
/** @line 234 */
({
	method(t, e) {
		let s = e.type,
			i = [],
			r,
			o = Y(this, `candidates-${s}`, () => oe(this, s));
		for (let a of o) {
			let { guard: u } = a,
				h = t.context,
				p = !1;
			try {
				p = !u || E(u, h, e, t);
			} catch (f) {
				let c = typeof u == "string" ? u : typeof u == "object" ? u.type : void 0;
				throw new Error(`Unable to evaluate guard ${c ? `'${c}' ` : ""}in transition for event '${s}' in state node '${this.id}':
${f.message}`);
			}
			if (p) {
				(i.push(...a.actions), (r = a));
				break;
			}
		}
		return r ? [r] : void 0;
	},
});
/** @line 261 */
({
	method() {
		return memo(this, "events", () => {
			const { states } = this;
			const events = new Set(this.ownEvents);
			if (states) {
				for (const stateId of Object.keys(states)) {
					const state = states[stateId];
					if (state.states) {
						for (const event of state.events) {
							events.add(`${event}`);
						}
					}
				}
			}
			return Array.from(events);
		});
	},
});
/** @line 261 */
({
	method() {
		return Y(this, "events", () => {
			let { states: t } = this,
				e = new Set(this.ownEvents);
			if (t)
				for (let s of Object.keys(t)) {
					let i = t[s];
					if (i.states) for (let r of i.events) e.add(`${r}`);
				}
			return Array.from(e);
		});
	},
});
/** @line 262 */
() => {
	const { states } = this;
	const events = new Set(this.ownEvents);
	if (states) {
		for (const stateId of Object.keys(states)) {
			const state = states[stateId];
			if (state.states) {
				for (const event of state.events) {
					events.add(`${event}`);
				}
			}
		}
	}
	return Array.from(events);
};
/** @line 262 */
() => {
	let { states: t } = this,
		e = new Set(this.ownEvents);
	if (t)
		for (let s of Object.keys(t)) {
			let i = t[s];
			if (i.states) for (let r of i.events) e.add(`${r}`);
		}
	return Array.from(e);
};
/** @line 286 */
({
	method() {
		const keys = Object.keys(Object.fromEntries(this.transitions));
		const events = new Set(
			keys.filter((descriptor) => {
				return this.transitions
					.get(descriptor)
					.some(
						(transition2) =>
							!(!transition2.target && !transition2.actions.length && !transition2.reenter),
					);
			}),
		);
		return Array.from(events);
	},
});
/** @line 286 */
({
	method() {
		let t = Object.keys(Object.fromEntries(this.transitions)),
			e = new Set(
				t.filter((s) =>
					this.transitions.get(s).some((i) => !(!i.target && !i.actions.length && !i.reenter)),
				),
			);
		return Array.from(e);
	},
});
/** @line 286 */
({
	method() {
		return Array.from(
			new Set(
				Object.keys(Object.fromEntries(this.transitions)).filter((t) =>
					this.transitions.get(t).some((t) => !(!t.target && !t.actions.length && !t.reenter)),
				),
			),
		);
	},
});
/** @line 288 */
(descriptor) => {
	return this.transitions
		.get(descriptor)
		.some(
			(transition2) =>
				!(!transition2.target && !transition2.actions.length && !transition2.reenter),
		);
};
/** @line 297 */
({
	method(config, implementations) {
		this.config = config;
		this.version = void 0;
		this.schemas = void 0;
		this.implementations = void 0;
		this.options = void 0;
		this.__xstatenode = true;
		this.idMap = /* @__PURE__ */ new Map();
		this.root = void 0;
		this.id = void 0;
		this.states = void 0;
		this.events = void 0;
		this.id = config.id || "(machine)";
		this.implementations = {
			actors: implementations?.actors ?? {},
			actions: implementations?.actions ?? {},
			delays: implementations?.delays ?? {},
			guards: implementations?.guards ?? {},
		};
		this.version = this.config.version;
		this.schemas = this.config.schemas;
		this.options = {
			maxIterations: Infinity,
			...this.config.options,
		};
		this.transition = this.transition.bind(this);
		this.getInitialSnapshot = this.getInitialSnapshot.bind(this);
		this.getPersistedSnapshot = this.getPersistedSnapshot.bind(this);
		this.restoreSnapshot = this.restoreSnapshot.bind(this);
		this.start = this.start.bind(this);
		this.root = new StateNode(config, {
			_key: this.id,
			_machine: this,
		});
		this.root._initialize();
		formatRouteTransitions(this.root);
		this.states = this.root.states;
		this.events = this.root.events;
	},
});
/** @line 297 */
({
	method(t, e) {
		((this.config = t),
			(this.version = void 0),
			(this.schemas = void 0),
			(this.implementations = void 0),
			(this.options = void 0),
			(this.__xstatenode = !0),
			(this.idMap = new Map()),
			(this.root = void 0),
			(this.id = void 0),
			(this.states = void 0),
			(this.events = void 0),
			(this.id = t.id || "(machine)"),
			(this.implementations = {
				actors: e?.actors ?? {},
				actions: e?.actions ?? {},
				delays: e?.delays ?? {},
				guards: e?.guards ?? {},
			}),
			(this.version = this.config.version),
			(this.schemas = this.config.schemas),
			(this.options = { maxIterations: 1 / 0, ...this.config.options }),
			(this.transition = this.transition.bind(this)),
			(this.getInitialSnapshot = this.getInitialSnapshot.bind(this)),
			(this.getPersistedSnapshot = this.getPersistedSnapshot.bind(this)),
			(this.restoreSnapshot = this.restoreSnapshot.bind(this)),
			(this.start = this.start.bind(this)),
			(this.root = new K(t, { _key: this.id, _machine: this })),
			this.root._initialize(),
			ue(this.root),
			(this.states = this.root.states),
			(this.events = this.root.events));
	},
});
/** @line 349 */
({
	method(implementations) {
		const { actions, guards, actors, delays } = this.implementations;
		return new _StateMachine(this.config, {
			actions: {
				...actions,
				...implementations.actions,
			},
			guards: {
				...guards,
				...implementations.guards,
			},
			actors: {
				...actors,
				...implementations.actors,
			},
			delays: {
				...delays,
				...implementations.delays,
			},
		});
	},
});
/** @line 375 */
({
	method(config) {
		const resolvedStateValue = resolveStateValue(this.root, config.value);
		const nodeSet = getAllStateNodes(getStateNodes(this.root, resolvedStateValue));
		return createMachineSnapshot(
			{
				_nodes: [...nodeSet],
				context: config.context || {},
				children: {},
				status: isInFinalState(nodeSet, this.root) ? "done" : config.status || "active",
				output: config.output,
				error: config.error,
				historyValue: config.historyValue,
			},
			this,
		);
	},
});
/** @line 375 */
({
	method(t) {
		let e = me(this.root, t.value),
			s = et(j(this.root, e));
		return H(
			{
				_nodes: [...s],
				context: t.context || {},
				children: {},
				status: ft(s, this.root) ? "done" : t.status || "active",
				output: t.output,
				error: t.error,
				historyValue: t.historyValue,
			},
			this,
		);
	},
});
/** @line 420 */
({
	method(actorScope, initEvent, internalQueue) {
		const { context } = this.config;
		const preInitial = createMachineSnapshot(
			{
				context: typeof context !== "function" && context ? context : {},
				_nodes: [this.root],
				children: {},
				status: "active",
			},
			this,
		);
		if (typeof context === "function") {
			const assignment = ({ spawn, event, self: self2 }) =>
				context({
					spawn,
					input: event.input,
					self: self2,
				});
			return resolveActionsAndContext(
				preInitial,
				initEvent,
				actorScope,
				[assign(assignment)],
				internalQueue,
				void 0,
			);
		}
		return preInitial;
	},
});
/** @line 420 */
({
	method(t, e, s) {
		let { context: i } = this.config,
			r = H(
				{
					context: typeof i != "function" && i ? i : {},
					_nodes: [this.root],
					children: {},
					status: "active",
				},
				this,
			);
		return typeof i == "function"
			? O(
					r,
					e,
					t,
					[A(({ spawn: a, event: u, self: h }) => i({ spawn: a, input: u.input, self: h }))],
					s,
					void 0,
				)
			: r;
	},
});
/** @line 420 */
({
	method(t, e, s) {
		let { context: i } = this.config,
			n = tD(
				{
					context: "function" != typeof i && i ? i : {},
					_nodes: [this.root],
					children: {},
					status: "active",
				},
				this,
			);
		return "function" == typeof i
			? t$(
					n,
					e,
					t,
					[t6(({ spawn: t, event: e, self: s }) => i({ spawn: t, input: e.input, self: s }))],
					s,
					void 0,
				)
			: n;
	},
});
/** @line 449 */
({
	method(actorScope, input) {
		const initEvent = createInitEvent(input);
		const internalQueue = [];
		let snapshot = createMachineSnapshot(
			{
				context:
					typeof this.config.context !== "function" && this.config.context
						? this.config.context
						: {},
				_nodes: [this.root],
				children: {},
				status: "active",
			},
			this,
		);
		try {
			snapshot = this._getPreInitialState(actorScope, initEvent, internalQueue);
			const [nextState] = initialMicrostep(
				this.root,
				snapshot,
				actorScope,
				initEvent,
				internalQueue,
			);
			const { snapshot: macroState } = macrostep(nextState, initEvent, actorScope, internalQueue);
			return macroState;
		} catch (error) {
			return cloneMachineSnapshot(snapshot, {
				status: "error",
				error,
			});
		}
	},
});
/** @line 449 */
({
	method(t, e) {
		let s = Q(e),
			i = [],
			r = H(
				{
					context:
						typeof this.config.context != "function" && this.config.context
							? this.config.context
							: {},
					_nodes: [this.root],
					children: {},
					status: "active",
				},
				this,
			);
		try {
			r = this._getPreInitialState(t, s, i);
			let [o] = ht(this.root, r, t, s, i),
				{ snapshot: a } = D(o, s, t, i);
			return a;
		} catch (o) {
			return b(r, { status: "error", error: o });
		}
	},
});
/** @line 449 */
({
	method(t, e) {
		let s = l(e),
			i = [],
			n = tD(
				{
					context:
						"function" != typeof this.config.context && this.config.context
							? this.config.context
							: {},
					_nodes: [this.root],
					children: {},
					status: "active",
				},
				this,
			);
		try {
			n = this._getPreInitialState(t, s, i);
			let [e] = tw(this.root, n, t, s, i),
				{ snapshot: r } = tT(e, s, t, i);
			return r;
		} catch (t) {
			return tV(n, { status: "error", error: t });
		}
	},
});
/** @line 472 */
({
	method(snapshot) {
		Object.values(snapshot.children).forEach((child) => {
			if (child.getSnapshot().status === "active") {
				child.start();
			}
		});
	},
});
/** @line 479 */
({
	method(stateId) {
		const fullPath = toStatePath(stateId);
		const relativePath = fullPath.slice(1);
		const resolvedStateId = isStateId(fullPath[0])
			? fullPath[0].slice(STATE_IDENTIFIER2.length)
			: fullPath[0];
		const stateNode = this.idMap.get(resolvedStateId);
		if (!stateNode) {
			throw new Error(
				`Child state node '#${resolvedStateId}' does not exist on machine '${this.id}'`,
			);
		}
		return getStateNodeByPath(stateNode, relativePath);
	},
});
/** @line 479 */
({
	method(t) {
		let e = ct(t),
			s = e.slice(1),
			i = U(e[0]) ? e[0].slice($n.length) : e[0],
			r = this.idMap.get(i);
		if (!r) throw new Error(`Child state node '#${i}' does not exist on machine '${this.id}'`);
		return F(r, s);
	},
});
/** @line 498 */
({
	method(snapshot, _actorScope) {
		const children = {};
		const snapshotChildren = snapshot.children;
		Object.keys(snapshotChildren).forEach((actorId) => {
			const actorData = snapshotChildren[actorId];
			const childState = actorData.snapshot;
			const src = actorData.src;
			const logic = typeof src === "string" ? resolveReferencedActor(this, src) : src;
			if (!logic) {
				return;
			}
			const actorRef = createActor(logic, {
				id: actorId,
				parent: _actorScope.self,
				syncSnapshot: actorData.syncSnapshot,
				snapshot: childState,
				src,
				systemId: actorData.systemId,
			});
			children[actorId] = actorRef;
		});
		function resolveHistoryReferencedState(root, referenced) {
			if (referenced instanceof StateNode) {
				return referenced;
			}
			try {
				return root.machine.getStateNodeById(referenced.id);
			} catch {}
		}
		function reviveHistoryValue(root, historyValue) {
			if (!historyValue || typeof historyValue !== "object") {
				return {};
			}
			const revived = {};
			for (const key in historyValue) {
				const arr = historyValue[key];
				for (const item of arr) {
					const resolved = resolveHistoryReferencedState(root, item);
					if (!resolved) {
						continue;
					}
					revived[key] ??= [];
					revived[key].push(resolved);
				}
			}
			return revived;
		}
		const revivedHistoryValue = reviveHistoryValue(this.root, snapshot.historyValue);
		const restoredSnapshot = createMachineSnapshot(
			{
				...snapshot,
				children,
				_nodes: Array.from(getAllStateNodes(getStateNodes(this.root, snapshot.value))),
				historyValue: revivedHistoryValue,
			},
			this,
		);
		const seen = /* @__PURE__ */ new Set();
		function reviveContext(contextPart, children2) {
			if (seen.has(contextPart)) {
				return;
			}
			seen.add(contextPart);
			for (const key in contextPart) {
				const value = contextPart[key];
				if (value && typeof value === "object") {
					if ("xstate$$type" in value && value.xstate$$type === $$ACTOR_TYPE) {
						contextPart[key] = children2[value.id];
						continue;
					}
					reviveContext(value, children2);
				}
			}
		}
		reviveContext(restoredSnapshot.context, children);
		return restoredSnapshot;
	},
});
/** @line 498 */
({
	method(t, e) {
		let s = {},
			i = t.children;
		Object.keys(i).forEach((f) => {
			let c = i[f],
				d = c.snapshot,
				l = c.src,
				y = typeof l == "string" ? tt(this, l) : l;
			if (!y) return;
			let g = v(y, {
				id: f,
				parent: e.self,
				syncSnapshot: c.syncSnapshot,
				snapshot: d,
				src: l,
				systemId: c.systemId,
			});
			s[f] = g;
		});
		function r(f, c) {
			if (c instanceof K) return c;
			try {
				return f.machine.getStateNodeById(c.id);
			} catch {}
		}
		function o(f, c) {
			if (!c || typeof c != "object") return {};
			let d = {};
			for (let l in c) {
				let y = c[l];
				for (let g of y) {
					let B = r(f, g);
					B && ((d[l] ??= []), d[l].push(B));
				}
			}
			return d;
		}
		let a = o(this.root, t.historyValue),
			u = H(
				{ ...t, children: s, _nodes: Array.from(et(j(this.root, t.value))), historyValue: a },
				this,
			),
			h = new Set();
		function p(f, c) {
			if (!h.has(f)) {
				h.add(f);
				for (let d in f) {
					let l = f[d];
					if (l && typeof l == "object") {
						if ("xstate$$type" in l && l.xstate$$type === ut) {
							f[d] = c[l.id];
							continue;
						}
						p(l, c);
					}
				}
			}
		}
		return (p(u.context, s), u);
	},
});
/** @line 498 */
(function (t, e) {
	if (!e || "object" != typeof e) return {};
	let s = {};
	for (let i in e)
		for (let n of e[i]) {
			let e = (function (t, e) {
				if (e instanceof t7) return e;
				try {
					return t.machine.getStateNodeById(e.id);
				} catch {}
			})(t, n);
			e && ((s[i] ??= []), s[i].push(e));
		}
	return s;
});
/** @line 501 */
(actorId) => {
	const actorData = snapshotChildren[actorId];
	const childState = actorData.snapshot;
	const src = actorData.src;
	const logic = typeof src === "string" ? resolveReferencedActor(this, src) : src;
	if (!logic) {
		return;
	}
	const actorRef = createActor(logic, {
		id: actorId,
		parent: _actorScope.self,
		syncSnapshot: actorData.syncSnapshot,
		snapshot: childState,
		src,
		systemId: actorData.systemId,
	});
	children[actorId] = actorRef;
};
/** @line 501 */
(f) => {
	let c = i[f],
		d = c.snapshot,
		l = c.src,
		y = typeof l == "string" ? tt(this, l) : l;
	if (!y) return;
	let g = v(y, {
		id: f,
		parent: e.self,
		syncSnapshot: c.syncSnapshot,
		snapshot: d,
		src: l,
		systemId: c.systemId,
	});
	s[f] = g;
};
/** @line 501 */
(t) => {
	let n = i[t],
		r = n.snapshot,
		o = n.src,
		a = "string" == typeof o ? E(this, o) : o;
	if (!a) return;
	let u = C(a, {
		id: t,
		parent: e.self,
		syncSnapshot: n.syncSnapshot,
		snapshot: r,
		src: o,
		systemId: n.systemId,
	});
	s[t] = u;
};
/** @line 528 */
(function reviveHistoryValue(root, historyValue) {
	if (!historyValue || typeof historyValue !== "object") {
		return {};
	}
	const revived = {};
	for (const key in historyValue) {
		const arr = historyValue[key];
		for (const item of arr) {
			const resolved = resolveHistoryReferencedState(root, item);
			if (!resolved) {
				continue;
			}
			revived[key] ??= [];
			revived[key].push(resolved);
		}
	}
	return revived;
});
/** @line 528 */
(function o(f, c) {
	if (!c || typeof c != "object") return {};
	let d = {};
	for (let l in c) {
		let y = c[l];
		for (let g of y) {
			let B = r(f, g);
			B && ((d[l] ??= []), d[l].push(B));
		}
	}
	return d;
});
/** @line 554 */
(function reviveContext(contextPart, children2) {
	if (seen.has(contextPart)) {
		return;
	}
	seen.add(contextPart);
	for (const key in contextPart) {
		const value = contextPart[key];
		if (value && typeof value === "object") {
			if ("xstate$$type" in value && value.xstate$$type === $$ACTOR_TYPE) {
				contextPart[key] = children2[value.id];
				continue;
			}
			reviveContext(value, children2);
		}
	}
});
/** @line 554 */
(function p(f, c) {
	if (!h.has(f)) {
		h.add(f);
		for (let d in f) {
			let l = f[d];
			if (l && typeof l == "object") {
				if ("xstate$$type" in l && l.xstate$$type === ut) {
					f[d] = c[l.id];
					continue;
				}
				p(l, c);
			}
		}
	}
});
/**
 * @package xstate
 * @version 5.33.5
 * @source https://unpkg.com/xstate@5.33.5/dist/assign-1f0d7720.esm.js
 * @license MIT
 */
/** @line 3 */
(function createSpawner(actorScope, { machine, context }, event, spawnedChildren) {
	const spawn = (src, options) => {
		if (typeof src === "string") {
			const logic = resolveReferencedActor(machine, src);
			if (!logic) {
				throw new Error(`Actor logic '${src}' not implemented in machine '${machine.id}'`);
			}
			const actorRef = createActor(logic, {
				id: options?.id,
				parent: actorScope.self,
				syncSnapshot: options?.syncSnapshot,
				input:
					typeof options?.input === "function"
						? options.input({
								context,
								event,
								self: actorScope.self,
							})
						: options?.input,
				src,
				systemId: options?.systemId,
			});
			spawnedChildren[actorRef.id] = actorRef;
			return actorRef;
		} else {
			const actorRef = createActor(src, {
				id: options?.id,
				parent: actorScope.self,
				syncSnapshot: options?.syncSnapshot,
				input: options?.input,
				src,
				systemId: options?.systemId,
			});
			return actorRef;
		}
	};
	return (src, options) => {
		const actorRef = spawn(src, options);
		spawnedChildren[actorRef.id] = actorRef;
		actorScope.defer(() => {
			if (actorRef._processingStatus === ProcessingStatus.Stopped) {
				return;
			}
			actorRef.start();
		});
		return actorRef;
	};
});
/** @line 3 */
(function In(n, { machine: t, context: e }, s, i) {
	let r = (o, a) => {
		if (typeof o == "string") {
			let u = tt(t, o);
			if (!u) throw new Error(`Actor logic '${o}' not implemented in machine '${t.id}'`);
			let h = v(u, {
				id: a?.id,
				parent: n.self,
				syncSnapshot: a?.syncSnapshot,
				input:
					typeof a?.input == "function"
						? a.input({ context: e, event: s, self: n.self })
						: a?.input,
				src: o,
				systemId: a?.systemId,
			});
			return ((i[h.id] = h), h);
		} else
			return v(o, {
				id: a?.id,
				parent: n.self,
				syncSnapshot: a?.syncSnapshot,
				input: a?.input,
				src: o,
				systemId: a?.systemId,
			});
	};
	return (o, a) => {
		let u = r(o, a);
		return (
			(i[u.id] = u),
			n.defer(() => {
				u._processingStatus !== m.Stopped && u.start();
			}),
			u
		);
	};
});
/** @line 7 */
(src, options) => {
	if (typeof src === "string") {
		const logic = resolveReferencedActor(machine, src);
		if (!logic) {
			throw new Error(`Actor logic '${src}' not implemented in machine '${machine.id}'`);
		}
		const actorRef = createActor(logic, {
			id: options?.id,
			parent: actorScope.self,
			syncSnapshot: options?.syncSnapshot,
			input:
				typeof options?.input === "function"
					? options.input({
							context,
							event,
							self: actorScope.self,
						})
					: options?.input,
			src,
			systemId: options?.systemId,
		});
		spawnedChildren[actorRef.id] = actorRef;
		return actorRef;
	} else {
		const actorRef = createActor(src, {
			id: options?.id,
			parent: actorScope.self,
			syncSnapshot: options?.syncSnapshot,
			input: options?.input,
			src,
			systemId: options?.systemId,
		});
		return actorRef;
	}
};
/** @line 7 */
(o, a) => {
	if (typeof o == "string") {
		let u = tt(t, o);
		if (!u) throw new Error(`Actor logic '${o}' not implemented in machine '${t.id}'`);
		let h = v(u, {
			id: a?.id,
			parent: n.self,
			syncSnapshot: a?.syncSnapshot,
			input:
				typeof a?.input == "function" ? a.input({ context: e, event: s, self: n.self }) : a?.input,
			src: o,
			systemId: a?.systemId,
		});
		return ((i[h.id] = h), h);
	} else
		return v(o, {
			id: a?.id,
			parent: n.self,
			syncSnapshot: a?.syncSnapshot,
			input: a?.input,
			src: o,
			systemId: a?.systemId,
		});
};
/** @line 7 */
(r, o) => {
	if ("string" != typeof r)
		return C(r, {
			id: o?.id,
			parent: t.self,
			syncSnapshot: o?.syncSnapshot,
			input: o?.input,
			src: r,
			systemId: o?.systemId,
		});
	{
		let a = E(e, r);
		if (!a) throw Error(`Actor logic '${r}' not implemented in machine '${e.id}'`);
		let u = C(a, {
			id: o?.id,
			parent: t.self,
			syncSnapshot: o?.syncSnapshot,
			input:
				"function" == typeof o?.input ? o.input({ context: s, event: i, self: t.self }) : o?.input,
			src: r,
			systemId: o?.systemId,
		});
		return ((n[u.id] = u), u);
	}
};
/** @line 39 */
(src, options) => {
	const actorRef = spawn(src, options);
	spawnedChildren[actorRef.id] = actorRef;
	actorScope.defer(() => {
		if (actorRef._processingStatus === ProcessingStatus.Stopped) {
			return;
		}
		actorRef.start();
	});
	return actorRef;
};
/** @line 39 */
(o, a) => {
	let u = r(o, a);
	return (
		(i[u.id] = u),
		n.defer(() => {
			u._processingStatus !== m.Stopped && u.start();
		}),
		u
	);
};
/** @line 39 */
(r, o) => {
	let a = ((r, o) => {
		if ("string" != typeof r)
			return C(r, {
				id: o?.id,
				parent: t.self,
				syncSnapshot: o?.syncSnapshot,
				input: o?.input,
				src: r,
				systemId: o?.systemId,
			});
		{
			let a = E(e, r);
			if (!a) throw Error(`Actor logic '${r}' not implemented in machine '${e.id}'`);
			let u = C(a, {
				id: o?.id,
				parent: t.self,
				syncSnapshot: o?.syncSnapshot,
				input:
					"function" == typeof o?.input
						? o.input({ context: s, event: i, self: t.self })
						: o?.input,
				src: r,
				systemId: o?.systemId,
			});
			return ((n[u.id] = u), u);
		}
	})(r, o);
	return (
		(n[a.id] = a),
		t.defer(() => {
			a._processingStatus !== N.Stopped && a.start();
		}),
		a
	);
};
/** @line 52 */
(function resolveAssign(actorScope, snapshot, actionArgs, actionParams, { assignment }) {
	if (!snapshot.context) {
		throw new Error(
			"Cannot assign to undefined `context`. Ensure that `context` is defined in the machine config.",
		);
	}
	const spawnedChildren = {};
	const assignArgs = {
		context: snapshot.context,
		event: actionArgs.event,
		spawn: createSpawner(actorScope, snapshot, actionArgs.event, spawnedChildren),
		self: actorScope.self,
		system: actorScope.system,
	};
	let partialUpdate = {};
	if (typeof assignment === "function") {
		partialUpdate = assignment(assignArgs, actionParams);
	} else {
		for (const key of Object.keys(assignment)) {
			const propAssignment = assignment[key];
			partialUpdate[key] =
				typeof propAssignment === "function"
					? propAssignment(assignArgs, actionParams)
					: propAssignment;
		}
	}
	const updatedContext = Object.assign({}, snapshot.context, partialUpdate);
	return [
		cloneMachineSnapshot(snapshot, {
			context: updatedContext,
			children: Object.keys(spawnedChildren).length
				? {
						...snapshot.children,
						...spawnedChildren,
					}
				: snapshot.children,
		}),
		void 0,
		void 0,
	];
});
/** @line 52 */
(function An(n, t, e, s, { assignment: i }) {
	if (!t.context)
		throw new Error(
			"Cannot assign to undefined `context`. Ensure that `context` is defined in the machine config.",
		);
	let r = {},
		o = {
			context: t.context,
			event: e.event,
			spawn: In(n, t, e.event, r),
			self: n.self,
			system: n.system,
		},
		a = {};
	if (typeof i == "function") a = i(o, s);
	else
		for (let h of Object.keys(i)) {
			let p = i[h];
			a[h] = typeof p == "function" ? p(o, s) : p;
		}
	let u = Object.assign({}, t.context, a);
	return [
		b(t, { context: u, children: Object.keys(r).length ? { ...t.children, ...r } : t.children }),
		void 0,
		void 0,
	];
});
/** @line 52 */
(function t2(t, e, s, i, { assignment: n }) {
	if (!e.context)
		throw Error(
			"Cannot assign to undefined `context`. Ensure that `context` is defined in the machine config.",
		);
	let r = {},
		o = {
			context: e.context,
			event: s.event,
			spawn: (function (t, { machine: e, context: s }, i, n) {
				return (r, o) => {
					let a = ((r, o) => {
						if ("string" != typeof r)
							return C(r, {
								id: o?.id,
								parent: t.self,
								syncSnapshot: o?.syncSnapshot,
								input: o?.input,
								src: r,
								systemId: o?.systemId,
							});
						{
							let a = E(e, r);
							if (!a) throw Error(`Actor logic '${r}' not implemented in machine '${e.id}'`);
							let u = C(a, {
								id: o?.id,
								parent: t.self,
								syncSnapshot: o?.syncSnapshot,
								input:
									"function" == typeof o?.input
										? o.input({ context: s, event: i, self: t.self })
										: o?.input,
								src: r,
								systemId: o?.systemId,
							});
							return ((n[u.id] = u), u);
						}
					})(r, o);
					return (
						(n[a.id] = a),
						t.defer(() => {
							a._processingStatus !== N.Stopped && a.start();
						}),
						a
					);
				};
			})(t, e, s.event, r),
			self: t.self,
			system: t.system,
		},
		a = {};
	if ("function" == typeof n) a = n(o, i);
	else
		for (let t of Object.keys(n)) {
			let e = n[t];
			a[t] = "function" == typeof e ? e(o, i) : e;
		}
	let u = Object.assign({}, e.context, a);
	return [
		tV(e, { context: u, children: Object.keys(r).length ? { ...e.children, ...r } : e.children }),
		void 0,
		void 0,
	];
});
/**
 * @package xstate
 * @version 5.33.5
 * @source https://unpkg.com/xstate@5.33.5/dist/log-6a5e50a8.esm.js
 * @license MIT
 */
/** @line 53 */
(function emit(eventOrExpr) {
	function emit2(_args, _params) {}
	emit2.type = "xstate.emit";
	emit2.event = eventOrExpr;
	emit2.resolve = resolveEmit;
	emit2.execute = executeEmit;
	return emit2;
});
/** @line 53 */
(function rt(n) {
	function t(e, s) {}
	return ((t.type = "xstate.emit"), (t.event = n), (t.resolve = On), (t.execute = Mn), t);
});
/** @line 161 */
(function resolveSendTo(
	actorScope,
	snapshot,
	args,
	actionParams,
	{ to, event: eventOrExpr, id, delay },
	extra,
) {
	const delaysMap = snapshot.machine.implementations.delays;
	if (typeof eventOrExpr === "string") {
		throw new Error(
			// oxlint-disable-next-line typescript/restrict-template-expressions
			`Only event objects may be used with sendTo; use sendTo({ type: "${eventOrExpr}" }) instead`,
		);
	}
	const resolvedEvent =
		typeof eventOrExpr === "function" ? eventOrExpr(args, actionParams) : eventOrExpr;
	let resolvedDelay;
	if (typeof delay === "string") {
		const configDelay = delaysMap && delaysMap[delay];
		resolvedDelay =
			typeof configDelay === "function" ? configDelay(args, actionParams) : configDelay;
	} else {
		resolvedDelay = typeof delay === "function" ? delay(args, actionParams) : delay;
	}
	const resolvedTarget = typeof to === "function" ? to(args, actionParams) : to;
	let targetActorRef;
	if (typeof resolvedTarget === "string") {
		if (resolvedTarget === SpecialTargets.Parent) {
			targetActorRef = actorScope.self._parent;
		} else if (resolvedTarget === SpecialTargets.Internal) {
			targetActorRef = actorScope.self;
		} else if (resolvedTarget.startsWith("#_")) {
			targetActorRef = snapshot.children[resolvedTarget.slice(2)];
		} else {
			targetActorRef = extra.deferredActorIds?.includes(resolvedTarget)
				? resolvedTarget
				: snapshot.children[resolvedTarget];
		}
		if (!targetActorRef) {
			throw new Error(
				`Unable to send event to actor '${resolvedTarget}' from machine '${snapshot.machine.id}'.`,
			);
		}
	} else {
		targetActorRef = resolvedTarget || actorScope.self;
	}
	return [
		snapshot,
		{
			to: targetActorRef,
			targetId: typeof resolvedTarget === "string" ? resolvedTarget : void 0,
			event: resolvedEvent,
			id,
			delay: resolvedDelay,
		},
		void 0,
	];
});
/** @line 161 */
(function Rn(n, t, e, s, { to: i, event: r, id: o, delay: a }, u) {
	let h = t.machine.implementations.delays;
	if (typeof r == "string")
		throw new Error(
			`Only event objects may be used with sendTo; use sendTo({ type: "${r}" }) instead`,
		);
	let p = typeof r == "function" ? r(e, s) : r,
		f;
	if (typeof a == "string") {
		let l = h && h[a];
		f = typeof l == "function" ? l(e, s) : l;
	} else f = typeof a == "function" ? a(e, s) : a;
	let c = typeof i == "function" ? i(e, s) : i,
		d;
	if (typeof c == "string") {
		if (
			(c === it.Parent
				? (d = n.self._parent)
				: c === it.Internal
					? (d = n.self)
					: c.startsWith("#_")
						? (d = t.children[c.slice(2)])
						: (d = u.deferredActorIds?.includes(c) ? c : t.children[c]),
			!d)
		)
			throw new Error(`Unable to send event to actor '${c}' from machine '${t.machine.id}'.`);
	} else d = c || n.self;
	return [
		t,
		{ to: d, targetId: typeof c == "string" ? c : void 0, event: p, id: o, delay: f },
		void 0,
	];
});
/** @line 161 */
(function en(t, e, s, i, { to: n, event: r, id: o, delay: a }, u) {
	let c,
		h,
		l = e.machine.implementations.delays;
	if ("string" == typeof r)
		throw Error(`Only event objects may be used with sendTo; use sendTo({ type: "${r}" }) instead`);
	let f = "function" == typeof r ? r(s, i) : r;
	if ("string" == typeof a) {
		let t = l && l[a];
		c = "function" == typeof t ? t(s, i) : t;
	} else c = "function" == typeof a ? a(s, i) : a;
	let d = "function" == typeof n ? n(s, i) : n;
	if ("string" == typeof d) {
		if (
			!(h =
				d === ei.Parent
					? t.self._parent
					: d === ei.Internal
						? t.self
						: d.startsWith("#_")
							? e.children[d.slice(2)]
							: u.deferredActorIds?.includes(d)
								? d
								: e.children[d])
		)
			throw Error(`Unable to send event to actor '${d}' from machine '${e.machine.id}'.`);
	} else h = d || t.self;
	return [
		e,
		{ to: h, targetId: "string" == typeof d ? d : void 0, event: f, id: o, delay: c },
		void 0,
	];
});
/** @line 217 */
(function executeSendTo(actorScope, params) {
	actorScope.defer(() => {
		const { to, event, delay, id } = params;
		if (typeof delay === "number") {
			actorScope.system.scheduler.schedule(actorScope.self, to, event, delay, id);
			return;
		}
		actorScope.system._relay(
			actorScope.self,
			// at this point, in a deferred task, it should already be mutated by retryResolveSendTo
			// if it initially started as a string
			to,
			event.type === XSTATE_ERROR ? createErrorActorEvent(actorScope.self.id, event.data) : event,
		);
	});
});
/** @line 217 */
(function jn(n, t) {
	n.defer(() => {
		let { to: e, event: s, delay: i, id: r } = t;
		if (typeof i == "number") {
			n.system.scheduler.schedule(n.self, e, s, i, r);
			return;
		}
		n.system._relay(n.self, e, s.type === Ht ? It(n.self.id, s.data) : s);
	});
});
/** @line 220 */
() => {
	const { to, event, delay, id } = params;
	if (typeof delay === "number") {
		actorScope.system.scheduler.schedule(actorScope.self, to, event, delay, id);
		return;
	}
	actorScope.system._relay(
		actorScope.self,
		// at this point, in a deferred task, it should already be mutated by retryResolveSendTo
		// if it initially started as a string
		to,
		event.type === XSTATE_ERROR ? createErrorActorEvent(actorScope.self.id, event.data) : event,
	);
};
/** @line 220 */
() => {
	let { to: e, event: s, delay: i, id: r } = t;
	if (typeof i == "number") {
		n.system.scheduler.schedule(n.self, e, s, i, r);
		return;
	}
	n.system._relay(n.self, e, s.type === Ht ? It(n.self.id, s.data) : s);
};
/** @line 248 */
(function sendTo(to, eventOrExpr, options) {
	function sendTo2(_args, _params) {}
	sendTo2.type = "xstate.sendTo";
	sendTo2.to = to;
	sendTo2.event = eventOrExpr;
	sendTo2.id = options?.id;
	sendTo2.delay = options?.delay;
	sendTo2.resolve = resolveSendTo;
	sendTo2.retryResolve = retryResolveSendTo;
	sendTo2.execute = executeSendTo;
	return sendTo2;
});
/** @line 248 */
(function P(n, t, e) {
	function s(i, r) {}
	return (
		(s.type = "xstate.sendTo"),
		(s.to = n),
		(s.event = t),
		(s.id = e?.id),
		(s.delay = e?.delay),
		(s.resolve = Rn),
		(s.retryResolve = Cn),
		(s.execute = jn),
		s
	);
});
/** @line 283 */
(function resolveEnqueueActions(actorScope, snapshot, args, actionParams, { collect }) {
	const actions = [];
	const enqueue = function enqueue2(action) {
		actions.push(action);
	};
	enqueue.assign = (...args2) => {
		actions.push(assign(...args2));
	};
	enqueue.cancel = (...args2) => {
		actions.push(cancel(...args2));
	};
	enqueue.raise = (...args2) => {
		actions.push(raise(...args2));
	};
	enqueue.sendTo = (...args2) => {
		actions.push(sendTo(...args2));
	};
	enqueue.sendParent = (...args2) => {
		actions.push(sendParent(...args2));
	};
	enqueue.spawnChild = (...args2) => {
		actions.push(spawnChild(...args2));
	};
	enqueue.stopChild = (...args2) => {
		actions.push(stopChild(...args2));
	};
	enqueue.emit = (...args2) => {
		actions.push(emit(...args2));
	};
	collect(
		{
			context: args.context,
			event: args.event,
			enqueue,
			check: (guard) => evaluateGuard(guard, snapshot.context, args.event, snapshot),
			self: actorScope.self,
			system: actorScope.system,
		},
		actionParams,
	);
	return [snapshot, void 0, actions];
});
/** @line 283 */
(function Dn(n, t, e, s, { collect: i }) {
	let r = [],
		o = function (u) {
			r.push(u);
		};
	return (
		(o.assign = (...a) => {
			r.push(A(...a));
		}),
		(o.cancel = (...a) => {
			r.push(M(...a));
		}),
		(o.raise = (...a) => {
			r.push(L(...a));
		}),
		(o.sendTo = (...a) => {
			r.push(P(...a));
		}),
		(o.sendParent = (...a) => {
			r.push(Pt(...a));
		}),
		(o.spawnChild = (...a) => {
			r.push(R(...a));
		}),
		(o.stopChild = (...a) => {
			r.push(w(...a));
		}),
		(o.emit = (...a) => {
			r.push(rt(...a));
		}),
		i(
			{
				context: e.context,
				event: e.event,
				enqueue: o,
				check: (a) => E(a, t.context, e.event, t),
				self: n.self,
				system: n.system,
			},
			s,
		),
		[t, void 0, r]
	);
});
/** @line 389 */
(function log(
	value = ({ context, event }) => ({
		context,
		event,
	}),
	label,
) {
	function log2(_args, _params) {}
	log2.type = "xstate.log";
	log2.value = value;
	log2.label = label;
	log2.resolve = resolveLog;
	log2.execute = executeLog;
	return log2;
});
/** @line 389 */
(function gt(n = ({ context: e, event: s }) => ({ context: e, event: s }), t) {
	function e(s, i) {}
	return (
		(e.type = "xstate.log"), (e.value = n), (e.label = t), (e.resolve = Ln), (e.execute = Pn), e
	);
});
/**
 * @package xstate
 * @version 5.33.5
 * @source https://unpkg.com/xstate@5.33.5/dist/raise-effbee0c.esm.js
 * @license MIT
 */
/** @line 22 */
({
	method(event) {
		const enqueued = {
			value: event,
			next: null,
		};
		if (this._current) {
			this._last.next = enqueued;
			this._last = enqueued;
			return;
		}
		this._current = enqueued;
		this._last = enqueued;
		if (this._active) {
			this.flush();
		}
	},
});
/** @line 22 */
({
	method(t) {
		let e = { value: t, next: null };
		if (this._current) {
			((this._last.next = e), (this._last = e));
			return;
		}
		((this._current = e), (this._last = e), this._active && this.flush());
	},
});
/** @line 38 */
({
	method() {
		while (this._current) {
			const consumed = this._current;
			this._process(consumed.value);
			this._current = consumed.next;
		}
		this._last = null;
	},
});
/** @line 38 */
({
	method() {
		for (; this._current;) {
			let t = this._current;
			(this._process(t.value), (this._current = t.next));
		}
		this._last = null;
	},
});
/** @line 132 */
(function matchesState(parentStateId, childStateId) {
	const parentStateValue = toStateValue(parentStateId);
	const childStateValue = toStateValue(childStateId);
	if (typeof childStateValue === "string") {
		if (typeof parentStateValue === "string") {
			return childStateValue === parentStateValue;
		}
		return false;
	}
	if (typeof parentStateValue === "string") {
		return parentStateValue in childStateValue;
	}
	return Object.keys(parentStateValue).every((key) => {
		if (!(key in childStateValue)) {
			return false;
		}
		return matchesState(parentStateValue[key], childStateValue[key]);
	});
});
/** @line 132 */
(function at(n, t) {
	let e = zt(n),
		s = zt(t);
	return typeof s == "string"
		? typeof e == "string"
			? s === e
			: !1
		: typeof e == "string"
			? e in s
			: Object.keys(e).every((i) => (i in s ? at(e[i], s[i]) : !1));
});
/** @line 132 */
(function p(t, e) {
	let s = v(t),
		i = v(e);
	return "string" == typeof i
		? "string" == typeof s && i === s
		: "string" == typeof s
			? s in i
			: Object.keys(s).every((t) => t in i && p(s[t], i[t]));
});
/** @line 153 */
(function toStatePath(stateId) {
	if (isArray(stateId)) {
		return stateId;
	}
	const result = [];
	let segment = "";
	for (let i = 0; i < stateId.length; i++) {
		const char = stateId.charCodeAt(i);
		switch (char) {
			// \
			case 92:
				segment += stateId[i + 1];
				i++;
				continue;
			// .
			case 46:
				result.push(segment);
				segment = "";
				continue;
		}
		segment += stateId[i];
	}
	result.push(segment);
	return result;
});
/** @line 153 */
(function ct(n) {
	if (Kt(n)) return n;
	let t = [],
		e = "";
	for (let s = 0; s < n.length; s++) {
		switch (n.charCodeAt(s)) {
			case 92:
				((e += n[s + 1]), s++);
				continue;
			case 46:
				(t.push(e), (e = ""));
				continue;
		}
		e += n[s];
	}
	return (t.push(e), t);
});
/** @line 180 */
(function toStateValue(stateValue) {
	if (isMachineSnapshot(stateValue)) {
		return stateValue.value;
	}
	if (typeof stateValue !== "string") {
		return stateValue;
	}
	const statePath = toStatePath(stateValue);
	return pathToStateValue(statePath);
});
/** @line 180 */
(function zt(n) {
	if (jt(n)) return n.value;
	if (typeof n != "string") return n;
	let t = ct(n);
	return At(t);
});
/** @line 190 */
(function pathToStateValue(statePath) {
	if (statePath.length === 1) {
		return statePath[0];
	}
	const value = {};
	let marker = value;
	for (let i = 0; i < statePath.length - 1; i++) {
		if (i === statePath.length - 2) {
			marker[statePath[i]] = statePath[i + 1];
		} else {
			const previous = marker;
			marker = {};
			previous[statePath[i]] = marker;
		}
	}
	return value;
});
/** @line 190 */
(function At(n) {
	if (n.length === 1) return n[0];
	let t = {},
		e = t;
	for (let s = 0; s < n.length - 1; s++)
		if (s === n.length - 2) e[n[s]] = n[s + 1];
		else {
			let i = e;
			((e = {}), (i[n[s]] = e));
		}
	return t;
});
/** @line 190 */
(function g(t) {
	if (1 === t.length) return t[0];
	let e = {},
		s = e;
	for (let e = 0; e < t.length - 1; e++)
		if (e === t.length - 2) s[t[e]] = t[e + 1];
		else {
			let i = s;
			((s = {}), (i[t[e]] = s));
		}
	return e;
});
/** @line 207 */
(function mapValues(collection, iteratee) {
	const result = {};
	const collectionKeys = Object.keys(collection);
	for (let i = 0; i < collectionKeys.length; i++) {
		const key = collectionKeys[i];
		result[key] = iteratee(collection[key], key, collection, i);
	}
	return result;
});
/** @line 207 */
(function kt(n, t) {
	let e = {},
		s = Object.keys(n);
	for (let i = 0; i < s.length; i++) {
		let r = s[i];
		e[r] = t(n[r], r, n, i);
	}
	return e;
});
/** @line 244 */
(function toTransitionConfigArray(configLike) {
	return toArrayStrict(configLike).map((transitionLike) => {
		if (typeof transitionLike === "undefined" || typeof transitionLike === "string") {
			return {
				target: transitionLike,
			};
		}
		return transitionLike;
	});
});
/** @line 244 */
(function x(t) {
	var e;
	return (S((e = t)) ? e : [e]).map((t) =>
		void 0 === t || "string" == typeof t ? { target: t } : t,
	);
});
/** @line 260 */
(function toObserver(nextHandler, errorHandler, completionHandler) {
	const isObserver = typeof nextHandler === "object";
	const self2 = isObserver ? nextHandler : void 0;
	return {
		next: (isObserver ? nextHandler.next : nextHandler)?.bind(self2),
		error: (isObserver ? nextHandler.error : errorHandler)?.bind(self2),
		complete: (isObserver ? nextHandler.complete : completionHandler)?.bind(self2),
	};
});
/** @line 260 */
(function z(n, t, e) {
	let s = typeof n == "object",
		i = s ? n : void 0;
	return {
		next: (s ? n.next : n)?.bind(i),
		error: (s ? n.error : t)?.bind(i),
		complete: (s ? n.complete : e)?.bind(i),
	};
});
/** @line 260 */
(function I(t, e, s) {
	let i = "object" == typeof t,
		n = i ? t : void 0;
	return {
		next: (i ? t.next : t)?.bind(n),
		error: (i ? t.error : e)?.bind(n),
		complete: (i ? t.complete : s)?.bind(n),
	};
});
/** @line 272 */
(function resolveReferencedActor(machine, src) {
	const match = src.match(/^xstate\.invoke\.(\d+)\.(.*)/);
	if (!match) {
		return machine.implementations.actors[src];
	}
	const [, indexStr, nodeId] = match;
	const node = machine.getStateNodeById(nodeId);
	const invokeConfig = node.config.invoke;
	return (Array.isArray(invokeConfig) ? invokeConfig[indexStr] : invokeConfig).src;
});
/** @line 272 */
(function tt(n, t) {
	let e = t.match(/^xstate\.invoke\.(\d+)\.(.*)/);
	if (!e) return n.implementations.actors[t];
	let [, s, i] = e,
		o = n.getStateNodeById(i).config.invoke;
	return (Array.isArray(o) ? o[s] : o).src;
});
/** @line 298 */
(function matchesEventDescriptor(eventType, descriptor) {
	if (descriptor === eventType) {
		return true;
	}
	if (descriptor === WILDCARD) {
		return true;
	}
	if (!descriptor.endsWith(".*")) {
		return false;
	}
	const partialEventTokens = descriptor.split(".");
	const eventTokens = eventType.split(".");
	for (let tokenIndex = 0; tokenIndex < partialEventTokens.length; tokenIndex++) {
		const partialEventToken = partialEventTokens[tokenIndex];
		const eventToken = eventTokens[tokenIndex];
		if (partialEventToken === "*") {
			const isLastToken = tokenIndex === partialEventTokens.length - 1;
			return isLastToken;
		}
		if (partialEventToken !== eventToken) {
			return false;
		}
	}
	return true;
});
/** @line 298 */
(function Ot(n, t) {
	if (t === n || t === Je) return !0;
	if (!t.endsWith(".*")) return !1;
	let e = t.split("."),
		s = n.split(".");
	for (let i = 0; i < e.length; i++) {
		let r = e[i],
			o = s[i];
		if (r === "*") return i === e.length - 1;
		if (r !== o) return !1;
	}
	return !0;
});
/** @line 298 */
(function $(t, e) {
	if (e === t || "*" === e) return !0;
	if (!e.endsWith(".*")) return !1;
	let s = e.split("."),
		i = t.split(".");
	for (let t = 0; t < s.length; t++) {
		let e = s[t],
			n = i[t];
		if ("*" === e) return t === s.length - 1;
		if (e !== n) return !1;
	}
	return !0;
});
/** @line 328 */
(function createSystem(rootActor, options) {
	const children = /* @__PURE__ */ new Map();
	const keyedActors = /* @__PURE__ */ new Map();
	const reverseKeyedActors = /* @__PURE__ */ new WeakMap();
	const inspectionObservers = /* @__PURE__ */ new Set();
	const timerMap = {};
	const { clock, logger } = options;
	const scheduler = {
		schedule: (source, target, event, delay, id = Math.random().toString(36).slice(2)) => {
			const scheduledEvent = {
				source,
				target,
				event,
				delay,
				id,
				startedAt: Date.now(),
			};
			const scheduledEventId = createScheduledEventId(source, id);
			system._snapshot._scheduledEvents[scheduledEventId] = scheduledEvent;
			const timeout = clock.setTimeout(() => {
				delete timerMap[scheduledEventId];
				delete system._snapshot._scheduledEvents[scheduledEventId];
				system._relay(source, target, event);
			}, delay);
			timerMap[scheduledEventId] = timeout;
		},
		cancel: (source, id) => {
			const scheduledEventId = createScheduledEventId(source, id);
			const timeout = timerMap[scheduledEventId];
			delete timerMap[scheduledEventId];
			delete system._snapshot._scheduledEvents[scheduledEventId];
			if (timeout !== void 0) {
				clock.clearTimeout(timeout);
			}
		},
		cancelAll: (actorRef) => {
			for (const scheduledEventId in system._snapshot._scheduledEvents) {
				const scheduledEvent = system._snapshot._scheduledEvents[scheduledEventId];
				if (scheduledEvent.source === actorRef) {
					scheduler.cancel(actorRef, scheduledEvent.id);
				}
			}
		},
	};
	const sendInspectionEvent = (event) => {
		if (!inspectionObservers.size) {
			return;
		}
		const resolvedInspectionEvent = {
			...event,
			rootId: rootActor.sessionId,
		};
		inspectionObservers.forEach((observer) => observer.next?.(resolvedInspectionEvent));
	};
	const system = {
		_snapshot: {
			_scheduledEvents: (options?.snapshot && options.snapshot.scheduler) ?? {},
		},
		_bookId: () => `x:${idCounter++}`,
		_register: (sessionId, actorRef) => {
			children.set(sessionId, actorRef);
			return sessionId;
		},
		_unregister: (actorRef) => {
			children.delete(actorRef.sessionId);
			const systemId = reverseKeyedActors.get(actorRef);
			if (systemId !== void 0) {
				keyedActors.delete(systemId);
				reverseKeyedActors.delete(actorRef);
			}
		},
		get: (systemId) => {
			return keyedActors.get(systemId);
		},
		getAll: () => {
			return Object.fromEntries(keyedActors.entries());
		},
		_set: (systemId, actorRef) => {
			const existing = keyedActors.get(systemId);
			if (existing && existing !== actorRef) {
				throw new Error(`Actor with system ID '${systemId}' already exists.`);
			}
			keyedActors.set(systemId, actorRef);
			reverseKeyedActors.set(actorRef, systemId);
		},
		inspect: (observerOrFn) => {
			const observer = toObserver(observerOrFn);
			inspectionObservers.add(observer);
			return {
				unsubscribe() {
					inspectionObservers.delete(observer);
				},
			};
		},
		_sendInspectionEvent: sendInspectionEvent,
		_relay: (source, target, event) => {
			system._sendInspectionEvent({
				type: "@xstate.event",
				sourceRef: source,
				actorRef: target,
				event,
			});
			target._send(event);
		},
		scheduler,
		getSnapshot: () => {
			return {
				_scheduledEvents: {
					...system._snapshot._scheduledEvents,
				},
			};
		},
		start: () => {
			const scheduledEvents = system._snapshot._scheduledEvents;
			system._snapshot._scheduledEvents = {};
			for (const scheduledId in scheduledEvents) {
				const { source, target, event, delay, id } = scheduledEvents[scheduledId];
				scheduler.schedule(source, target, event, delay, id);
			}
		},
		_clock: clock,
		_logger: logger,
	};
	return system;
});
/** @line 328 */
(function Mt(n, t) {
	let e = new Map(),
		s = new Map(),
		i = new WeakMap(),
		r = new Set(),
		o = {},
		{ clock: a, logger: u } = t,
		h = {
			schedule: (c, d, l, y, g = Math.random().toString(36).slice(2)) => {
				let B = { source: c, target: d, event: l, delay: y, id: g, startedAt: Date.now() },
					J = Wt(c, g);
				f._snapshot._scheduledEvents[J] = B;
				let Re = a.setTimeout(() => {
					(delete o[J], delete f._snapshot._scheduledEvents[J], f._relay(c, d, l));
				}, y);
				o[J] = Re;
			},
			cancel: (c, d) => {
				let l = Wt(c, d),
					y = o[l];
				(delete o[l], delete f._snapshot._scheduledEvents[l], y !== void 0 && a.clearTimeout(y));
			},
			cancelAll: (c) => {
				for (let d in f._snapshot._scheduledEvents) {
					let l = f._snapshot._scheduledEvents[d];
					l.source === c && h.cancel(c, l.id);
				}
			},
		},
		p = (c) => {
			if (!r.size) return;
			let d = { ...c, rootId: n.sessionId };
			r.forEach((l) => l.next?.(d));
		},
		f = {
			_snapshot: { _scheduledEvents: (t?.snapshot && t.snapshot.scheduler) ?? {} },
			_bookId: () => `x:${Ge++}`,
			_register: (c, d) => (e.set(c, d), c),
			_unregister: (c) => {
				e.delete(c.sessionId);
				let d = i.get(c);
				d !== void 0 && (s.delete(d), i.delete(c));
			},
			get: (c) => s.get(c),
			getAll: () => Object.fromEntries(s.entries()),
			_set: (c, d) => {
				let l = s.get(c);
				if (l && l !== d) throw new Error(`Actor with system ID '${c}' already exists.`);
				(s.set(c, d), i.set(d, c));
			},
			inspect: (c) => {
				let d = z(c);
				return (
					r.add(d),
					{
						unsubscribe() {
							r.delete(d);
						},
					}
				);
			},
			_sendInspectionEvent: p,
			_relay: (c, d, l) => {
				(f._sendInspectionEvent({ type: "@xstate.event", sourceRef: c, actorRef: d, event: l }),
					d._send(l));
			},
			scheduler: h,
			getSnapshot: () => ({ _scheduledEvents: { ...f._snapshot._scheduledEvents } }),
			start: () => {
				let c = f._snapshot._scheduledEvents;
				f._snapshot._scheduledEvents = {};
				for (let d in c) {
					let { source: l, target: y, event: g, delay: B, id: J } = c[d];
					h.schedule(l, y, g, B, J);
				}
			},
			_clock: a,
			_logger: u,
		};
	return f;
});
/** @line 328 */
(function j(t, e) {
	let s = new Map(),
		i = new Map(),
		n = new WeakMap(),
		r = new Set(),
		o = {},
		{ clock: a, logger: u } = e,
		c = {
			schedule: (t, e, s, i, n = Math.random().toString(36).slice(2)) => {
				let r = { source: t, target: e, event: s, delay: i, id: n, startedAt: Date.now() },
					u = T(t, n);
				h._snapshot._scheduledEvents[u] = r;
				let c = a.setTimeout(() => {
					(delete o[u], delete h._snapshot._scheduledEvents[u], h._relay(t, e, s));
				}, i);
				o[u] = c;
			},
			cancel: (t, e) => {
				let s = T(t, e),
					i = o[s];
				(delete o[s], delete h._snapshot._scheduledEvents[s], void 0 !== i && a.clearTimeout(i));
			},
			cancelAll: (t) => {
				for (let e in h._snapshot._scheduledEvents) {
					let s = h._snapshot._scheduledEvents[e];
					s.source === t && c.cancel(t, s.id);
				}
			},
		},
		h = {
			_snapshot: { _scheduledEvents: (e?.snapshot && e.snapshot.scheduler) ?? {} },
			_bookId: () => `x:${O++}`,
			_register: (t, e) => (s.set(t, e), t),
			_unregister: (t) => {
				s.delete(t.sessionId);
				let e = n.get(t);
				void 0 !== e && (i.delete(e), n.delete(t));
			},
			get: (t) => i.get(t),
			getAll: () => Object.fromEntries(i.entries()),
			_set: (t, e) => {
				let s = i.get(t);
				if (s && s !== e) throw Error(`Actor with system ID '${t}' already exists.`);
				(i.set(t, e), n.set(e, t));
			},
			inspect: (t) => {
				let e = I(t);
				return (
					r.add(e),
					{
						unsubscribe() {
							r.delete(e);
						},
					}
				);
			},
			_sendInspectionEvent: (e) => {
				if (!r.size) return;
				let s = { ...e, rootId: t.sessionId };
				r.forEach((t) => t.next?.(s));
			},
			_relay: (t, e, s) => {
				(h._sendInspectionEvent({ type: "@xstate.event", sourceRef: t, actorRef: e, event: s }),
					e._send(s));
			},
			scheduler: c,
			getSnapshot: () => ({ _scheduledEvents: { ...h._snapshot._scheduledEvents } }),
			start: () => {
				let t = h._snapshot._scheduledEvents;
				for (let e in ((h._snapshot._scheduledEvents = {}), t)) {
					let { source: s, target: i, event: n, delay: r, id: o } = t[e];
					c.schedule(s, i, n, r, o);
				}
			},
			_clock: a,
			_logger: u,
		};
	return h;
});
/** @line 339 */
(source, target, event, delay, id = Math.random().toString(36).slice(2)) => {
	const scheduledEvent = {
		source,
		target,
		event,
		delay,
		id,
		startedAt: Date.now(),
	};
	const scheduledEventId = createScheduledEventId(source, id);
	system._snapshot._scheduledEvents[scheduledEventId] = scheduledEvent;
	const timeout = clock.setTimeout(() => {
		delete timerMap[scheduledEventId];
		delete system._snapshot._scheduledEvents[scheduledEventId];
		system._relay(source, target, event);
	}, delay);
	timerMap[scheduledEventId] = timeout;
};
/** @line 339 */
(c, d, l, y, g = Math.random().toString(36).slice(2)) => {
	let B = { source: c, target: d, event: l, delay: y, id: g, startedAt: Date.now() },
		J = Wt(c, g);
	f._snapshot._scheduledEvents[J] = B;
	let Re = a.setTimeout(() => {
		(delete o[J], delete f._snapshot._scheduledEvents[J], f._relay(c, d, l));
	}, y);
	o[J] = Re;
};
/** @line 357 */
(source, id) => {
	const scheduledEventId = createScheduledEventId(source, id);
	const timeout = timerMap[scheduledEventId];
	delete timerMap[scheduledEventId];
	delete system._snapshot._scheduledEvents[scheduledEventId];
	if (timeout !== void 0) {
		clock.clearTimeout(timeout);
	}
};
/** @line 357 */
(c, d) => {
	let l = Wt(c, d),
		y = o[l];
	(delete o[l], delete f._snapshot._scheduledEvents[l], y !== void 0 && a.clearTimeout(y));
};
/** @line 357 */
(t, e) => {
	let s = T(t, e),
		i = o[s];
	(delete o[s], delete h._snapshot._scheduledEvents[s], void 0 !== i && a.clearTimeout(i));
};
/** @line 366 */
(actorRef) => {
	for (const scheduledEventId in system._snapshot._scheduledEvents) {
		const scheduledEvent = system._snapshot._scheduledEvents[scheduledEventId];
		if (scheduledEvent.source === actorRef) {
			scheduler.cancel(actorRef, scheduledEvent.id);
		}
	}
};
/** @line 366 */
(c) => {
	for (let d in f._snapshot._scheduledEvents) {
		let l = f._snapshot._scheduledEvents[d];
		l.source === c && h.cancel(c, l.id);
	}
};
/** @line 375 */
(event) => {
	if (!inspectionObservers.size) {
		return;
	}
	const resolvedInspectionEvent = {
		...event,
		rootId: rootActor.sessionId,
	};
	inspectionObservers.forEach((observer) => observer.next?.(resolvedInspectionEvent));
};
/** @line 375 */
(c) => {
	if (!r.size) return;
	let d = { ...c, rootId: n.sessionId };
	r.forEach((l) => l.next?.(d));
};
/** @line 394 */
(actorRef) => {
	children.delete(actorRef.sessionId);
	const systemId = reverseKeyedActors.get(actorRef);
	if (systemId !== void 0) {
		keyedActors.delete(systemId);
		reverseKeyedActors.delete(actorRef);
	}
};
/** @line 394 */
(c) => {
	e.delete(c.sessionId);
	let d = i.get(c);
	d !== void 0 && (s.delete(d), i.delete(c));
};
/** @line 394 */
(t) => {
	s.delete(t.sessionId);
	let e = n.get(t);
	void 0 !== e && (i.delete(e), n.delete(t));
};
/** @line 408 */
(systemId, actorRef) => {
	const existing = keyedActors.get(systemId);
	if (existing && existing !== actorRef) {
		throw new Error(`Actor with system ID '${systemId}' already exists.`);
	}
	keyedActors.set(systemId, actorRef);
	reverseKeyedActors.set(actorRef, systemId);
};
/** @line 408 */
(c, d) => {
	let l = s.get(c);
	if (l && l !== d) throw new Error(`Actor with system ID '${c}' already exists.`);
	(s.set(c, d), i.set(d, c));
};
/** @line 408 */
(t, e) => {
	let s = i.get(t);
	if (s && s !== e) throw Error(`Actor with system ID '${t}' already exists.`);
	(i.set(t, e), n.set(e, t));
};
/** @line 443 */
() => {
	const scheduledEvents = system._snapshot._scheduledEvents;
	system._snapshot._scheduledEvents = {};
	for (const scheduledId in scheduledEvents) {
		const { source, target, event, delay, id } = scheduledEvents[scheduledId];
		scheduler.schedule(source, target, event, delay, id);
	}
};
/** @line 443 */
() => {
	let t = h._snapshot._scheduledEvents;
	for (let e in ((h._snapshot._scheduledEvents = {}), t)) {
		let { source: s, target: i, event: n, delay: r, id: o } = t[e];
		c.schedule(s, i, n, r, o);
	}
};
/** @line 472 */
(function (ProcessingStatus2) {
	ProcessingStatus2[(ProcessingStatus2["NotStarted"] = 0)] = "NotStarted";
	ProcessingStatus2[(ProcessingStatus2["Running"] = 1)] = "Running";
	ProcessingStatus2[(ProcessingStatus2["Stopped"] = 2)] = "Stopped";
	return ProcessingStatus2;
});
/** @line 472 */
(function (n) {
	return (
		(n[(n.NotStarted = 0)] = "NotStarted"),
		(n[(n.Running = 1)] = "Running"),
		(n[(n.Stopped = 2)] = "Stopped"),
		n
	);
});
/** @line 504 */
({
	method(logic, options) {
		this.logic = logic;
		this._snapshot = void 0;
		this.clock = void 0;
		this.options = void 0;
		this.id = void 0;
		this.mailbox = new Mailbox(this._process.bind(this));
		this.observers = /* @__PURE__ */ new Set();
		this.eventListeners = /* @__PURE__ */ new Map();
		this.logger = void 0;
		this._processingStatus = ProcessingStatus.NotStarted;
		this._parent = void 0;
		this._syncSnapshot = void 0;
		this.ref = void 0;
		this._actorScope = void 0;
		this.systemId = void 0;
		this.sessionId = void 0;
		this.system = void 0;
		this._doneEvent = void 0;
		this.src = void 0;
		this._deferred = [];
		const resolvedOptions = {
			...defaultOptions,
			...options,
		};
		const { clock, logger, parent, syncSnapshot, id, systemId, inspect } = resolvedOptions;
		this.system = parent
			? parent.system
			: createSystem(this, {
					clock,
					logger,
				});
		if (inspect && !parent) {
			this.system.inspect(toObserver(inspect));
		}
		this.sessionId = this.system._bookId();
		this.id = id ?? this.sessionId;
		this.logger = options?.logger ?? this.system._logger;
		this.clock = options?.clock ?? this.system._clock;
		this._parent = parent;
		this._syncSnapshot = syncSnapshot;
		this.options = resolvedOptions;
		this.src = resolvedOptions.src ?? logic;
		this.ref = this;
		this._actorScope = {
			self: this,
			id: this.id,
			sessionId: this.sessionId,
			logger: this.logger,
			defer: (fn) => {
				this._deferred.push(fn);
			},
			system: this.system,
			stopChild: (child) => {
				if (child._parent !== this) {
					throw new Error(
						`Cannot stop child actor ${child.id} of ${this.id} because it is not a child`,
					);
				}
				child._stop();
			},
			emit: (emittedEvent) => {
				const listeners = this.eventListeners.get(emittedEvent.type);
				const wildcardListener = this.eventListeners.get("*");
				if (!listeners && !wildcardListener) {
					return;
				}
				const allListeners = [
					...(listeners ? listeners.values() : []),
					...(wildcardListener ? wildcardListener.values() : []),
				];
				for (const handler of allListeners) {
					try {
						handler(emittedEvent);
					} catch (err) {
						reportUnhandledError(err);
					}
				}
			},
			actionExecutor: (action) => {
				const exec = () => {
					this._actorScope.system._sendInspectionEvent({
						type: "@xstate.action",
						actorRef: this,
						action: {
							type: action.type,
							params: action.params,
						},
					});
					if (!action.exec) {
						return;
					}
					const saveExecutingCustomAction = executingCustomAction;
					try {
						executingCustomAction = true;
						action.exec(action.info, action.params);
					} finally {
						executingCustomAction = saveExecutingCustomAction;
					}
				};
				if (this._processingStatus === ProcessingStatus.Running) {
					exec();
				} else {
					this._deferred.push(exec);
				}
			},
		};
		this.send = this.send.bind(this);
		this.system._sendInspectionEvent({
			type: "@xstate.actor",
			actorRef: this,
		});
		if (systemId) {
			this.systemId = systemId;
			this.system._set(systemId, this);
		}
		this._initState(options?.snapshot ?? options?.state);
		if (systemId && this._snapshot.status !== "active") {
			this.system._unregister(this);
		}
	},
});
/** @line 504 */
({
	method(t, e) {
		((this.logic = t),
			(this._snapshot = void 0),
			(this.clock = void 0),
			(this.options = void 0),
			(this.id = void 0),
			(this.mailbox = new ot(this._process.bind(this))),
			(this.observers = new Set()),
			(this.eventListeners = new Map()),
			(this.logger = void 0),
			(this._processingStatus = m.NotStarted),
			(this._parent = void 0),
			(this._syncSnapshot = void 0),
			(this.ref = void 0),
			(this._actorScope = void 0),
			(this.systemId = void 0),
			(this.sessionId = void 0),
			(this.system = void 0),
			(this._doneEvent = void 0),
			(this.src = void 0),
			(this._deferred = []));
		let s = { ...Ue, ...e },
			{ clock: i, logger: r, parent: o, syncSnapshot: a, id: u, systemId: h, inspect: p } = s;
		((this.system = o ? o.system : Mt(this, { clock: i, logger: r })),
			p && !o && this.system.inspect(z(p)),
			(this.sessionId = this.system._bookId()),
			(this.id = u ?? this.sessionId),
			(this.logger = e?.logger ?? this.system._logger),
			(this.clock = e?.clock ?? this.system._clock),
			(this._parent = o),
			(this._syncSnapshot = a),
			(this.options = s),
			(this.src = s.src ?? t),
			(this.ref = this),
			(this._actorScope = {
				self: this,
				id: this.id,
				sessionId: this.sessionId,
				logger: this.logger,
				defer: (f) => {
					this._deferred.push(f);
				},
				system: this.system,
				stopChild: (f) => {
					if (f._parent !== this)
						throw new Error(
							`Cannot stop child actor ${f.id} of ${this.id} because it is not a child`,
						);
					f._stop();
				},
				emit: (f) => {
					let c = this.eventListeners.get(f.type),
						d = this.eventListeners.get("*");
					if (!c && !d) return;
					let l = [...(c ? c.values() : []), ...(d ? d.values() : [])];
					for (let y of l)
						try {
							y(f);
						} catch (g) {
							S(g);
						}
				},
				actionExecutor: (f) => {
					let c = () => {
						if (
							(this._actorScope.system._sendInspectionEvent({
								type: "@xstate.action",
								actorRef: this,
								action: { type: f.type, params: f.params },
							}),
							!f.exec)
						)
							return;
						let d = mt;
						try {
							((mt = !0), f.exec(f.info, f.params));
						} finally {
							mt = d;
						}
					};
					this._processingStatus === m.Running ? c() : this._deferred.push(c);
				},
			}),
			(this.send = this.send.bind(this)),
			this.system._sendInspectionEvent({ type: "@xstate.actor", actorRef: this }),
			h && ((this.systemId = h), this.system._set(h, this)),
			this._initState(e?.snapshot ?? e?.state),
			h && this._snapshot.status !== "active" && this.system._unregister(this));
	},
});
/** @line 504 */
({
	method(t, e) {
		((this.logic = t),
			(this._snapshot = void 0),
			(this.clock = void 0),
			(this.options = void 0),
			(this.id = void 0),
			(this.mailbox = new o(this._process.bind(this))),
			(this.observers = new Set()),
			(this.eventListeners = new Map()),
			(this.logger = void 0),
			(this._processingStatus = N.NotStarted),
			(this._parent = void 0),
			(this._syncSnapshot = void 0),
			(this.ref = void 0),
			(this._actorScope = void 0),
			(this.systemId = void 0),
			(this.sessionId = void 0),
			(this.system = void 0),
			(this._doneEvent = void 0),
			(this.src = void 0),
			(this._deferred = []));
		let s = { ...M, ...e },
			{ clock: i, logger: n, parent: r, syncSnapshot: a, id: u, systemId: c, inspect: h } = s;
		((this.system = r ? r.system : j(this, { clock: i, logger: n })),
			h && !r && this.system.inspect(I(h)),
			(this.sessionId = this.system._bookId()),
			(this.id = u ?? this.sessionId),
			(this.logger = e?.logger ?? this.system._logger),
			(this.clock = e?.clock ?? this.system._clock),
			(this._parent = r),
			(this._syncSnapshot = a),
			(this.options = s),
			(this.src = s.src ?? t),
			(this.ref = this),
			(this._actorScope = {
				self: this,
				id: this.id,
				sessionId: this.sessionId,
				logger: this.logger,
				defer: (t) => {
					this._deferred.push(t);
				},
				system: this.system,
				stopChild: (t) => {
					if (t._parent !== this)
						throw Error(`Cannot stop child actor ${t.id} of ${this.id} because it is not a child`);
					t._stop();
				},
				emit: (t) => {
					let e = this.eventListeners.get(t.type),
						s = this.eventListeners.get("*");
					if (e || s)
						for (let i of [...(e ? e.values() : []), ...(s ? s.values() : [])])
							try {
								i(t);
							} catch (t) {
								f(t);
							}
				},
				actionExecutor: (t) => {
					let e = () => {
						if (
							(this._actorScope.system._sendInspectionEvent({
								type: "@xstate.action",
								actorRef: this,
								action: { type: t.type, params: t.params },
							}),
							!t.exec)
						)
							return;
						let e = A;
						try {
							((A = !0), t.exec(t.info, t.params));
						} finally {
							A = e;
						}
					};
					this._processingStatus === N.Running ? e() : this._deferred.push(e);
				},
			}),
			(this.send = this.send.bind(this)),
			this.system._sendInspectionEvent({ type: "@xstate.actor", actorRef: this }),
			c && ((this.systemId = c), this.system._set(c, this)),
			this._initState(e?.snapshot ?? e?.state),
			c && "active" !== this._snapshot.status && this.system._unregister(this));
	},
});
/** @line 583 */
(emittedEvent) => {
	const listeners = this.eventListeners.get(emittedEvent.type);
	const wildcardListener = this.eventListeners.get("*");
	if (!listeners && !wildcardListener) {
		return;
	}
	const allListeners = [
		...(listeners ? listeners.values() : []),
		...(wildcardListener ? wildcardListener.values() : []),
	];
	for (const handler of allListeners) {
		try {
			handler(emittedEvent);
		} catch (err) {
			reportUnhandledError(err);
		}
	}
};
/** @line 583 */
(f) => {
	let c = this.eventListeners.get(f.type),
		d = this.eventListeners.get("*");
	if (!c && !d) return;
	let l = [...(c ? c.values() : []), ...(d ? d.values() : [])];
	for (let y of l)
		try {
			y(f);
		} catch (g) {
			S(g);
		}
};
/** @line 583 */
(t) => {
	let e = this.eventListeners.get(t.type),
		s = this.eventListeners.get("*");
	if (e || s)
		for (let i of [...(e ? e.values() : []), ...(s ? s.values() : [])])
			try {
				i(t);
			} catch (t) {
				f(t);
			}
};
/** @line 598 */
(action) => {
	const exec = () => {
		this._actorScope.system._sendInspectionEvent({
			type: "@xstate.action",
			actorRef: this,
			action: {
				type: action.type,
				params: action.params,
			},
		});
		if (!action.exec) {
			return;
		}
		const saveExecutingCustomAction = executingCustomAction;
		try {
			executingCustomAction = true;
			action.exec(action.info, action.params);
		} finally {
			executingCustomAction = saveExecutingCustomAction;
		}
	};
	if (this._processingStatus === ProcessingStatus.Running) {
		exec();
	} else {
		this._deferred.push(exec);
	}
};
/** @line 598 */
(f) => {
	let c = () => {
		if (
			(this._actorScope.system._sendInspectionEvent({
				type: "@xstate.action",
				actorRef: this,
				action: { type: f.type, params: f.params },
			}),
			!f.exec)
		)
			return;
		let d = mt;
		try {
			((mt = !0), f.exec(f.info, f.params));
		} finally {
			mt = d;
		}
	};
	this._processingStatus === m.Running ? c() : this._deferred.push(c);
};
/** @line 599 */
() => {
	this._actorScope.system._sendInspectionEvent({
		type: "@xstate.action",
		actorRef: this,
		action: {
			type: action.type,
			params: action.params,
		},
	});
	if (!action.exec) {
		return;
	}
	const saveExecutingCustomAction = executingCustomAction;
	try {
		executingCustomAction = true;
		action.exec(action.info, action.params);
	} finally {
		executingCustomAction = saveExecutingCustomAction;
	}
};
/** @line 599 */
() => {
	if (
		(this._actorScope.system._sendInspectionEvent({
			type: "@xstate.action",
			actorRef: this,
			action: { type: f.type, params: f.params },
		}),
		!f.exec)
	)
		return;
	let d = mt;
	try {
		((mt = !0), f.exec(f.info, f.params));
	} finally {
		mt = d;
	}
};
/** @line 643 */
({
	method(persistedState) {
		try {
			this._snapshot = persistedState
				? this.logic.restoreSnapshot
					? this.logic.restoreSnapshot(persistedState, this._actorScope)
					: persistedState
				: this.logic.getInitialSnapshot(this._actorScope, this.options?.input);
		} catch (err) {
			this._snapshot = {
				status: "error",
				output: void 0,
				error: err,
			};
		}
	},
});
/** @line 657 */
({
	method(snapshot, event) {
		this._snapshot = snapshot;
		let deferredFn;
		while ((deferredFn = this._deferred.shift())) {
			try {
				deferredFn();
			} catch (err) {
				this._deferred.length = 0;
				this._snapshot = {
					...snapshot,
					status: "error",
					error: err,
				};
			}
		}
		switch (this._snapshot.status) {
			case "active":
				for (const observer of this.observers) {
					try {
						observer.next?.(snapshot);
					} catch (err) {
						reportUnhandledError(err);
					}
				}
				break;
			case "done":
				for (const observer of this.observers) {
					try {
						observer.next?.(snapshot);
					} catch (err) {
						reportUnhandledError(err);
					}
				}
				this._stopProcedure();
				this._complete();
				this._doneEvent = createDoneActorEvent(this.id, this._snapshot.output);
				if (this._parent) {
					this.system._relay(this, this._parent, this._doneEvent);
				}
				break;
			case "error":
				this._error(this._snapshot.error);
				break;
		}
		this.system._sendInspectionEvent({
			type: "@xstate.snapshot",
			actorRef: this,
			event,
			snapshot,
		});
	},
});
/** @line 657 */
({
	method(t, e) {
		this._snapshot = t;
		let s;
		for (; (s = this._deferred.shift());)
			try {
				s();
			} catch (i) {
				((this._deferred.length = 0), (this._snapshot = { ...t, status: "error", error: i }));
			}
		switch (this._snapshot.status) {
			case "active":
				for (let i of this.observers)
					try {
						i.next?.(t);
					} catch (r) {
						S(r);
					}
				break;
			case "done":
				for (let i of this.observers)
					try {
						i.next?.(t);
					} catch (r) {
						S(r);
					}
				(this._stopProcedure(),
					this._complete(),
					(this._doneEvent = ze(this.id, this._snapshot.output)),
					this._parent && this.system._relay(this, this._parent, this._doneEvent));
				break;
			case "error":
				this._error(this._snapshot.error);
				break;
		}
		this.system._sendInspectionEvent({
			type: "@xstate.snapshot",
			actorRef: this,
			event: e,
			snapshot: t,
		});
	},
});
/** @line 783 */
({
	method(nextListenerOrObserver, errorListener, completeListener) {
		const observer = toObserver(nextListenerOrObserver, errorListener, completeListener);
		if (this._processingStatus !== ProcessingStatus.Stopped) {
			this.observers.add(observer);
		} else {
			switch (this._snapshot.status) {
				case "done":
					try {
						observer.complete?.();
					} catch (err) {
						reportUnhandledError(err);
					}
					break;
				case "error": {
					const err = this._snapshot.error;
					if (!observer.error) {
						reportUnhandledError(err);
					} else {
						try {
							observer.error(err);
						} catch (err2) {
							reportUnhandledError(err2);
						}
					}
					break;
				}
			}
		}
		return {
			unsubscribe: () => {
				this.observers.delete(observer);
			},
		};
	},
});
/** @line 783 */
({
	method(t, e, s) {
		let i = z(t, e, s);
		if (this._processingStatus !== m.Stopped) this.observers.add(i);
		else
			switch (this._snapshot.status) {
				case "done":
					try {
						i.complete?.();
					} catch (r) {
						S(r);
					}
					break;
				case "error": {
					let r = this._snapshot.error;
					if (!i.error) S(r);
					else
						try {
							i.error(r);
						} catch (o) {
							S(o);
						}
					break;
				}
			}
		return {
			unsubscribe: () => {
				this.observers.delete(i);
			},
		};
	},
});
/** @line 783 */
({
	method(t, e, s) {
		let i = I(t, e, s);
		if (this._processingStatus !== N.Stopped) this.observers.add(i);
		else
			switch (this._snapshot.status) {
				case "done":
					try {
						i.complete?.();
					} catch (t) {
						f(t);
					}
					break;
				case "error": {
					let t = this._snapshot.error;
					if (i.error)
						try {
							i.error(t);
						} catch (t) {
							f(t);
						}
					else f(t);
				}
			}
		return {
			unsubscribe: () => {
				this.observers.delete(i);
			},
		};
	},
});
/** @line 818 */
({
	method(type, handler) {
		let listeners = this.eventListeners.get(type);
		if (!listeners) {
			listeners = /* @__PURE__ */ new Set();
			this.eventListeners.set(type, listeners);
		}
		const wrappedHandler = handler.bind(void 0);
		listeners.add(wrappedHandler);
		return {
			unsubscribe: () => {
				listeners.delete(wrappedHandler);
			},
		};
	},
});
/** @line 818 */
({
	method(t, e) {
		let s = this.eventListeners.get(t);
		s || ((s = new Set()), this.eventListeners.set(t, s));
		let i = e.bind(void 0);
		return (
			s.add(i),
			{
				unsubscribe: () => {
					s.delete(i);
				},
			}
		);
	},
});
/** @line 832 */
({
	method(selector, equalityFn = Object.is) {
		return {
			subscribe: (observerOrFn) => {
				const observer = toObserver(observerOrFn);
				const snapshot = this.getSnapshot();
				let previousSelected = selector(snapshot);
				return this.subscribe((snapshot2) => {
					const nextSelected = selector(snapshot2);
					if (!equalityFn(previousSelected, nextSelected)) {
						previousSelected = nextSelected;
						observer.next?.(nextSelected);
					}
				});
			},
			get: () => selector(this.getSnapshot()),
		};
	},
});
/** @line 832 */
({
	method(t, e = Object.is) {
		return {
			subscribe: (s) => {
				let i = z(s),
					r = this.getSnapshot(),
					o = t(r);
				return this.subscribe((a) => {
					let u = t(a);
					e(o, u) || ((o = u), i.next?.(u));
				});
			},
			get: () => t(this.getSnapshot()),
		};
	},
});
/** @line 832 */
({
	method(t, e = Object.is) {
		return {
			subscribe: (s) => {
				let i = I(s),
					n = t(this.getSnapshot());
				return this.subscribe((s) => {
					let r = t(s);
					e(n, r) || ((n = r), i.next?.(r));
				});
			},
			get: () => t(this.getSnapshot()),
		};
	},
});
/** @line 834 */
(observerOrFn) => {
	const observer = toObserver(observerOrFn);
	const snapshot = this.getSnapshot();
	let previousSelected = selector(snapshot);
	return this.subscribe((snapshot2) => {
		const nextSelected = selector(snapshot2);
		if (!equalityFn(previousSelected, nextSelected)) {
			previousSelected = nextSelected;
			observer.next?.(nextSelected);
		}
	});
};
/** @line 834 */
(s) => {
	let i = z(s),
		r = this.getSnapshot(),
		o = t(r);
	return this.subscribe((a) => {
		let u = t(a);
		e(o, u) || ((o = u), i.next?.(u));
	});
};
/** @line 834 */
(s) => {
	let i = I(s),
		n = t(this.getSnapshot());
	return this.subscribe((s) => {
		let r = t(s);
		e(n, r) || ((n = r), i.next?.(r));
	});
};
/** @line 838 */
(snapshot2) => {
	const nextSelected = selector(snapshot2);
	if (!equalityFn(previousSelected, nextSelected)) {
		previousSelected = nextSelected;
		observer.next?.(nextSelected);
	}
};
/** @line 851 */
({
	method() {
		if (this._processingStatus === ProcessingStatus.Running) {
			return this;
		}
		if (this._syncSnapshot) {
			this.subscribe({
				next: (snapshot) => {
					if (snapshot.status === "active") {
						this.system._relay(this, this._parent, {
							type: `xstate.snapshot.${this.id}`,
							snapshot,
						});
					}
				},
				error: () => {},
			});
		}
		this.system._register(this.sessionId, this);
		if (this.systemId) {
			this.system._set(this.systemId, this);
		}
		this._processingStatus = ProcessingStatus.Running;
		const initEvent = createInitEvent(this.options.input);
		this.system._sendInspectionEvent({
			type: "@xstate.event",
			sourceRef: this._parent,
			actorRef: this,
			event: initEvent,
		});
		const status = this._snapshot.status;
		switch (status) {
			case "done":
				this.update(this._snapshot, initEvent);
				return this;
			case "error":
				this._error(this._snapshot.error);
				return this;
		}
		if (!this._parent) {
			this.system.start();
		}
		if (this.logic.start) {
			try {
				this.logic.start(this._snapshot, this._actorScope);
			} catch (err) {
				this._snapshot = {
					...this._snapshot,
					status: "error",
					error: err,
				};
				this._error(err);
				return this;
			}
		}
		this.update(this._snapshot, initEvent);
		if (this.options.devTools) {
			this.attachDevTools();
		}
		this.mailbox.start();
		return this;
	},
});
/** @line 851 */
({
	method() {
		if (this._processingStatus === m.Running) return this;
		(this._syncSnapshot &&
			this.subscribe({
				next: (s) => {
					s.status === "active" &&
						this.system._relay(this, this._parent, {
							type: `xstate.snapshot.${this.id}`,
							snapshot: s,
						});
				},
				error: () => {},
			}),
			this.system._register(this.sessionId, this),
			this.systemId && this.system._set(this.systemId, this),
			(this._processingStatus = m.Running));
		let t = Q(this.options.input);
		switch (
			(this.system._sendInspectionEvent({
				type: "@xstate.event",
				sourceRef: this._parent,
				actorRef: this,
				event: t,
			}),
			this._snapshot.status)
		) {
			case "done":
				return (this.update(this._snapshot, t), this);
			case "error":
				return (this._error(this._snapshot.error), this);
		}
		if ((this._parent || this.system.start(), this.logic.start))
			try {
				this.logic.start(this._snapshot, this._actorScope);
			} catch (s) {
				return (
					(this._snapshot = { ...this._snapshot, status: "error", error: s }), this._error(s), this
				);
			}
		return (
			this.update(this._snapshot, t),
			this.options.devTools && this.attachDevTools(),
			this.mailbox.start(),
			this
		);
	},
});
/** @line 851 */
({
	method() {
		if (this._processingStatus === N.Running) return this;
		(this._syncSnapshot &&
			this.subscribe({
				next: (t) => {
					"active" === t.status &&
						this.system._relay(this, this._parent, {
							type: `xstate.snapshot.${this.id}`,
							snapshot: t,
						});
				},
				error: () => {},
			}),
			this.system._register(this.sessionId, this),
			this.systemId && this.system._set(this.systemId, this),
			(this._processingStatus = N.Running));
		let t = l(this.options.input);
		switch (
			(this.system._sendInspectionEvent({
				type: "@xstate.event",
				sourceRef: this._parent,
				actorRef: this,
				event: t,
			}),
			this._snapshot.status)
		) {
			case "done":
				return (this.update(this._snapshot, t), this);
			case "error":
				return (this._error(this._snapshot.error), this);
		}
		if ((this._parent || this.system.start(), this.logic.start))
			try {
				this.logic.start(this._snapshot, this._actorScope);
			} catch (t) {
				return (
					(this._snapshot = { ...this._snapshot, status: "error", error: t }), this._error(t), this
				);
			}
		return (
			this.update(this._snapshot, t),
			this.options.devTools && this.attachDevTools(),
			this.mailbox.start(),
			this
		);
	},
});
/** @line 858 */
(snapshot) => {
	if (snapshot.status === "active") {
		this.system._relay(this, this._parent, {
			type: `xstate.snapshot.${this.id}`,
			snapshot,
		});
	}
};
/** @line 922 */
({
	method(event) {
		let nextState;
		let caughtError;
		try {
			nextState = this.logic.transition(this._snapshot, event, this._actorScope);
		} catch (err) {
			caughtError = {
				err,
			};
		}
		if (caughtError) {
			const { err } = caughtError;
			this._snapshot = {
				...this._snapshot,
				status: "error",
				error: err,
			};
			this._error(err);
			return;
		}
		this.update(nextState, event);
		if (event.type === XSTATE_STOP) {
			this._stopProcedure();
			this._complete();
		}
	},
});
/** @line 922 */
({
	method(t) {
		let e, s;
		try {
			e = this.logic.transition(this._snapshot, t, this._actorScope);
		} catch (i) {
			s = { err: i };
		}
		if (s) {
			let { err: i } = s;
			((this._snapshot = { ...this._snapshot, status: "error", error: i }), this._error(i));
			return;
		}
		(this.update(e, t), t.type === T && (this._stopProcedure(), this._complete()));
	},
});
/** @line 951 */
({
	method() {
		if (this._processingStatus === ProcessingStatus.Stopped) {
			return this;
		}
		this.mailbox.clear();
		if (this._processingStatus === ProcessingStatus.NotStarted) {
			this._processingStatus = ProcessingStatus.Stopped;
			return this;
		}
		this.mailbox.enqueue({
			type: XSTATE_STOP,
		});
		return this;
	},
});
/** @line 951 */
({
	method() {
		return this._processingStatus === m.Stopped
			? this
			: (this.mailbox.clear(),
				this._processingStatus === m.NotStarted
					? ((this._processingStatus = m.Stopped), this)
					: (this.mailbox.enqueue({ type: T }), this));
	},
});
/** @line 951 */
({
	method() {
		return (
			this._processingStatus === N.Stopped ||
				((this.mailbox.clear(), this._processingStatus === N.NotStarted)
					? (this._processingStatus = N.Stopped)
					: this.mailbox.enqueue({ type: u })),
			this
		);
	},
});
/** @line 973 */
({
	method() {
		for (const observer of this.observers) {
			try {
				observer.complete?.();
			} catch (err) {
				reportUnhandledError(err);
			}
		}
		this.observers.clear();
		this.eventListeners.clear();
	},
});
/** @line 973 */
({
	method() {
		for (let t of this.observers)
			try {
				t.complete?.();
			} catch (e) {
				S(e);
			}
		(this.observers.clear(), this.eventListeners.clear());
	},
});
/** @line 984 */
({
	method(err) {
		if (!this.observers.size) {
			if (!this._parent) {
				reportUnhandledError(err);
			}
			this.eventListeners.clear();
			return;
		}
		let reportError = false;
		for (const observer of this.observers) {
			const errorListener = observer.error;
			reportError ||= !errorListener;
			try {
				errorListener?.(err);
			} catch (err2) {
				reportUnhandledError(err2);
			}
		}
		this.observers.clear();
		this.eventListeners.clear();
		if (reportError) {
			reportUnhandledError(err);
		}
	},
});
/** @line 984 */
({
	method(t) {
		if (!this.observers.size) {
			(this._parent || S(t), this.eventListeners.clear());
			return;
		}
		let e = !1;
		for (let s of this.observers) {
			let i = s.error;
			e ||= !i;
			try {
				i?.(t);
			} catch (r) {
				S(r);
			}
		}
		(this.observers.clear(), this.eventListeners.clear(), e && S(t));
	},
});
/** @line 1008 */
({
	method(err) {
		this._stopProcedure();
		this._reportError(err);
		if (this._parent) {
			this.system._relay(this, this._parent, createErrorActorEvent(this.id, err));
		}
	},
});
/** @line 1008 */
({
	method(t) {
		(this._stopProcedure(),
			this._reportError(t),
			this._parent && this.system._relay(this, this._parent, It(this.id, t)));
	},
});
/** @line 1020 */
({
	method() {
		if (this._processingStatus !== ProcessingStatus.Running) {
			return this;
		}
		this.system.scheduler.cancelAll(this);
		this.mailbox.clear();
		this.mailbox = new Mailbox(this._process.bind(this));
		this._processingStatus = ProcessingStatus.Stopped;
		this.system._unregister(this);
		return this;
	},
});
/** @line 1020 */
({
	method() {
		return this._processingStatus !== m.Running
			? this
			: (this.system.scheduler.cancelAll(this),
				this.mailbox.clear(),
				(this.mailbox = new ot(this._process.bind(this))),
				(this._processingStatus = m.Stopped),
				this.system._unregister(this),
				this);
	},
});
/** @line 1020 */
({
	method() {
		return (
			this._processingStatus !== N.Running ||
				(this.system.scheduler.cancelAll(this),
				this.mailbox.clear(),
				(this.mailbox = new o(this._process.bind(this))),
				(this._processingStatus = N.Stopped),
				this.system._unregister(this)),
			this
		);
	},
});
/** @line 1057 */
({
	method() {
		const { devTools } = this.options;
		if (devTools) {
			const resolvedDevToolsAdapter = typeof devTools === "function" ? devTools : devToolsAdapter;
			resolvedDevToolsAdapter(this);
		}
	},
});
/** @line 1213 */
(function cancel(sendId) {
	function cancel2(_args, _params) {}
	cancel2.type = "xstate.cancel";
	cancel2.sendId = sendId;
	cancel2.resolve = resolveCancel;
	cancel2.execute = executeCancel;
	return cancel2;
});
/** @line 1213 */
(function M(n) {
	function t(e, s) {}
	return ((t.type = "xstate.cancel"), (t.sendId = n), (t.resolve = He), (t.execute = Ye), t);
});
/** @line 1223 */
(function resolveSpawn(
	actorScope,
	snapshot,
	actionArgs,
	_actionParams,
	{ id, systemId, src, input, syncSnapshot },
) {
	const logic = typeof src === "string" ? resolveReferencedActor(snapshot.machine, src) : src;
	const resolvedId = typeof id === "function" ? id(actionArgs) : id;
	let actorRef;
	let resolvedInput = void 0;
	if (logic) {
		resolvedInput =
			typeof input === "function"
				? input({
						context: snapshot.context,
						event: actionArgs.event,
						self: actorScope.self,
					})
				: input;
		actorRef = createActor(logic, {
			id: resolvedId,
			src,
			parent: actorScope.self,
			syncSnapshot,
			systemId,
			input: resolvedInput,
		});
	}
	return [
		cloneMachineSnapshot(snapshot, {
			children: {
				...snapshot.children,
				[resolvedId]: actorRef,
			},
		}),
		{
			id,
			systemId,
			actorRef,
			src,
			input: resolvedInput,
		},
		void 0,
	];
});
/** @line 1223 */
(function Ke(n, t, e, s, { id: i, systemId: r, src: o, input: a, syncSnapshot: u }) {
	let h = typeof o == "string" ? tt(t.machine, o) : o,
		p = typeof i == "function" ? i(e) : i,
		f,
		c;
	return (
		h &&
			((c = typeof a == "function" ? a({ context: t.context, event: e.event, self: n.self }) : a),
			(f = v(h, { id: p, src: o, parent: n.self, syncSnapshot: u, systemId: r, input: c }))),
		[
			b(t, { children: { ...t.children, [p]: f } }),
			{ id: i, systemId: r, actorRef: f, src: o, input: c },
			void 0,
		]
	);
});
/** @line 1223 */
(function B(t, e, s, i, { id: n, systemId: r, src: o, input: a, syncSnapshot: u }) {
	let c,
		h,
		l = "string" == typeof o ? E(e.machine, o) : o,
		f = "function" == typeof n ? n(s) : n;
	return (
		l &&
			((h = "function" == typeof a ? a({ context: e.context, event: s.event, self: t.self }) : a),
			(c = C(l, { id: f, src: o, parent: t.self, syncSnapshot: u, systemId: r, input: h }))),
		[
			tV(e, { children: { ...e.children, [f]: c } }),
			{ id: n, systemId: r, actorRef: c, src: o, input: h },
			void 0,
		]
	);
});
/** @line 1262 */
(function executeSpawn(actorScope, { actorRef }) {
	if (!actorRef) {
		return;
	}
	actorScope.defer(() => {
		if (actorRef._processingStatus === ProcessingStatus.Stopped) {
			return;
		}
		actorRef.start();
	});
});
/** @line 1275 */
(function spawnChild(...[src, { id, systemId, input, syncSnapshot = false } = {}]) {
	function spawnChild2(_args, _params) {}
	spawnChild2.type = "xstate.spawnChild";
	spawnChild2.id = id;
	spawnChild2.systemId = systemId;
	spawnChild2.src = src;
	spawnChild2.input = input;
	spawnChild2.syncSnapshot = syncSnapshot;
	spawnChild2.resolve = resolveSpawn;
	spawnChild2.execute = executeSpawn;
	return spawnChild2;
});
/** @line 1275 */
(function R(...[n, { id: t, systemId: e, input: s, syncSnapshot: i = !1 } = {}]) {
	function r(o, a) {}
	return (
		(r.type = "xstate.spawnChild"),
		(r.id = t),
		(r.systemId = e),
		(r.src = n),
		(r.input = s),
		(r.syncSnapshot = i),
		(r.resolve = Ke),
		(r.execute = Ve),
		r
	);
});
/** @line 1294 */
(function resolveStop(_, snapshot, args, actionParams, { actorRef }) {
	const actorRefOrString = typeof actorRef === "function" ? actorRef(args, actionParams) : actorRef;
	const resolvedActorRef =
		typeof actorRefOrString === "string" ? snapshot.children[actorRefOrString] : actorRefOrString;
	let children = snapshot.children;
	if (resolvedActorRef) {
		children = {
			...children,
		};
		delete children[resolvedActorRef.id];
	}
	return [
		cloneMachineSnapshot(snapshot, {
			children,
		}),
		resolvedActorRef,
		void 0,
	];
});
/** @line 1294 */
(function Ne(n, t, e, s, { actorRef: i }) {
	let r = typeof i == "function" ? i(e, s) : i,
		o = typeof r == "string" ? t.children[r] : r,
		a = t.children;
	return (o && ((a = { ...a }), delete a[o.id]), [b(t, { children: a }), o, void 0]);
});
/** @line 1294 */
(function W(t, e, s, i, { actorRef: n }) {
	let r = "function" == typeof n ? n(s, i) : n,
		o = "string" == typeof r ? e.children[r] : r,
		a = e.children;
	return (o && ((a = { ...a }), delete a[o.id]), [tV(e, { children: a }), o, void 0]);
});
/** @line 1310 */
(function unregisterRecursively(actorScope, actorRef) {
	const snapshot = actorRef.getSnapshot();
	if (snapshot && "children" in snapshot) {
		for (const child of Object.values(snapshot.children)) {
			unregisterRecursively(actorScope, child);
		}
	}
	actorScope.system._unregister(actorRef);
});
/** @line 1320 */
(function executeStop(actorScope, actorRef) {
	if (!actorRef) {
		return;
	}
	unregisterRecursively(actorScope, actorRef);
	if (actorRef._processingStatus !== ProcessingStatus.Running) {
		actorScope.stopChild(actorRef);
		return;
	}
	actorScope.defer(() => {
		actorScope.stopChild(actorRef);
	});
});
/** @line 1320 */
(function Ze(n, t) {
	if (t) {
		if ((Ft(n, t), t._processingStatus !== m.Running)) {
			n.stopChild(t);
			return;
		}
		n.defer(() => {
			n.stopChild(t);
		});
	}
});
/** @line 1320 */
(function q(t, e) {
	if (e) {
		if (
			(!(function t(e, s) {
				let i = s.getSnapshot();
				if (i && "children" in i) for (let s of Object.values(i.children)) t(e, s);
				e.system._unregister(s);
			})(t, e),
			e._processingStatus !== N.Running)
		)
			return void t.stopChild(e);
		t.defer(() => {
			t.stopChild(e);
		});
	}
});
/** @line 1350 */
(function stopChild(actorRef) {
	function stop2(_args, _params) {}
	stop2.type = "xstate.stopChild";
	stop2.actorRef = actorRef;
	stop2.resolve = resolveStop;
	stop2.execute = executeStop;
	return stop2;
});
/** @line 1350 */
(function w(n) {
	function t(e, s) {}
	return ((t.type = "xstate.stopChild"), (t.actorRef = n), (t.resolve = Ne), (t.execute = Ze), t);
});
/** @line 1368 */
(function checkStateIn(snapshot, _, { stateValue }) {
	if (typeof stateValue === "string" && isStateId(stateValue)) {
		const target = snapshot.machine.getStateNodeById(stateValue);
		return snapshot._nodes.some((sn) => sn === target);
	}
	return snapshot.matches(stateValue);
});
/** @line 1368 */
(function Fe(n, t, { stateValue: e }) {
	if (typeof e == "string" && U(e)) {
		let s = n.machine.getStateNodeById(e);
		return n._nodes.some((i) => i === s);
	}
	return n.matches(e);
});
/** @line 1368 */
(function G(t, e, { stateValue: s }) {
	if ("string" == typeof s && tc(s)) {
		let e = t.machine.getStateNodeById(s);
		return t._nodes.some((t) => t === e);
	}
	return t.matches(s);
});
/** @line 1525 */
(function evaluateGuard(guard, context, event, snapshot) {
	const { machine } = snapshot;
	const isInline = typeof guard === "function";
	const resolved = isInline
		? guard
		: machine.implementations.guards[typeof guard === "string" ? guard : guard.type];
	if (!isInline && !resolved) {
		throw new Error(
			`Guard '${typeof guard === "string" ? guard : guard.type}' is not implemented.'.`,
		);
	}
	if (typeof resolved !== "function") {
		return evaluateGuard(resolved, context, event, snapshot);
	}
	const guardArgs = {
		context,
		event,
	};
	const guardParams =
		isInline || typeof guard === "string"
			? void 0
			: "params" in guard
				? typeof guard.params === "function"
					? guard.params({
							context,
							event,
						})
					: guard.params
				: void 0;
	if (!("check" in resolved)) {
		return resolved(guardArgs, guardParams);
	}
	const builtinGuard = resolved;
	return builtinGuard.check(
		snapshot,
		guardArgs,
		resolved,
		// this holds all params
	);
});
/** @line 1525 */
(function E(n, t, e, s) {
	let { machine: i } = s,
		r = typeof n == "function",
		o = r ? n : i.implementations.guards[typeof n == "string" ? n : n.type];
	if (!r && !o)
		throw new Error(`Guard '${typeof n == "string" ? n : n.type}' is not implemented.'.`);
	if (typeof o != "function") return E(o, t, e, s);
	let a = { context: t, event: e },
		u =
			r || typeof n == "string"
				? void 0
				: "params" in n
					? typeof n.params == "function"
						? n.params({ context: t, event: e })
						: n.params
					: void 0;
	return "check" in o ? o.check(s, a, o) : o(a, u);
});
/** @line 1525 */
(function te(t, e, s, i) {
	let { machine: n } = i,
		r = "function" == typeof t,
		o = r ? t : n.implementations.guards["string" == typeof t ? t : t.type];
	if (!r && !o) throw Error(`Guard '${"string" == typeof t ? t : t.type}' is not implemented.'.`);
	if ("function" != typeof o) return te(o, e, s, i);
	let a = { context: e, event: s },
		u =
			r || "string" == typeof t
				? void 0
				: "params" in t
					? "function" == typeof t.params
						? t.params({ context: e, event: s })
						: t.params
					: void 0;
	return "check" in o ? o.check(i, a, o) : o(a, u);
});
/** @line 1562 */
(function getProperAncestors(stateNode, toStateNode) {
	const ancestors = [];
	if (toStateNode === stateNode) {
		return ancestors;
	}
	let m = stateNode.parent;
	while (m && m !== toStateNode) {
		ancestors.push(m);
		m = m.parent;
	}
	return ancestors;
});
/** @line 1562 */
(function C(n, t) {
	let e = [];
	if (t === n) return e;
	let s = n.parent;
	for (; s && s !== t;) (e.push(s), (s = s.parent));
	return e;
});
/** @line 1576 */
(function getAllStateNodes(stateNodes) {
	const nodeSet = new Set(stateNodes);
	const adjList = getAdjList(nodeSet);
	for (const s of nodeSet) {
		if (s.type === "compound" && (!adjList.get(s) || !adjList.get(s).length)) {
			getInitialStateNodesWithTheirAncestors(s).forEach((sn) => nodeSet.add(sn));
		} else {
			if (s.type === "parallel") {
				for (const child of getChildren(s)) {
					if (child.type === "history") {
						continue;
					}
					if (!nodeSet.has(child)) {
						const initialStates = getInitialStateNodesWithTheirAncestors(child);
						for (const initialStateNode of initialStates) {
							nodeSet.add(initialStateNode);
						}
					}
				}
			}
		}
	}
	for (const s of nodeSet) {
		let m = s.parent;
		while (m) {
			nodeSet.add(m);
			m = m.parent;
		}
	}
	return nodeSet;
});
/** @line 1576 */
(function et(n) {
	let t = new Set(n),
		e = ie(t);
	for (let s of t)
		if (s.type === "compound" && (!e.get(s) || !e.get(s).length)) Xt(s).forEach((i) => t.add(i));
		else if (s.type === "parallel") {
			for (let i of W(s))
				if (i.type !== "history" && !t.has(i)) {
					let r = Xt(i);
					for (let o of r) t.add(o);
				}
		}
	for (let s of t) {
		let i = s.parent;
		for (; i;) (t.add(i), (i = i.parent));
	}
	return t;
});
/** @line 1576 */
(function tr(t) {
	let e = new Set(t),
		s = to(e);
	for (let t of e)
		if ("compound" !== t.type || (s.get(t) && s.get(t).length)) {
			if ("parallel" === t.type) {
				for (let s of ti(t)) if ("history" !== s.type && !e.has(s)) for (let t of td(s)) e.add(t);
			}
		} else td(t).forEach((t) => e.add(t));
	for (let t of e) {
		let s = t.parent;
		for (; s;) (e.add(s), (s = s.parent));
	}
	return e;
});
/** @line 1612 */
(function getValueFromAdj(baseNode, adjList) {
	const childStateNodes = adjList.get(baseNode);
	if (!childStateNodes) {
		return {};
	}
	if (baseNode.type === "compound") {
		const childStateNode = childStateNodes[0];
		if (childStateNode) {
			if (isAtomicStateNode(childStateNode)) {
				return childStateNode.key;
			}
		} else {
			return {};
		}
	}
	const stateValue = {};
	for (const childStateNode of childStateNodes) {
		stateValue[childStateNode.key] = getValueFromAdj(childStateNode, adjList);
	}
	return stateValue;
});
/** @line 1612 */
(function se(n, t) {
	let e = t.get(n);
	if (!e) return {};
	if (n.type === "compound") {
		let i = e[0];
		if (i) {
			if (G(i)) return i.key;
		} else return {};
	}
	let s = {};
	for (let i of e) s[i.key] = se(i, t);
	return s;
});
/** @line 1633 */
(function getAdjList(stateNodes) {
	const adjList = /* @__PURE__ */ new Map();
	for (const s of stateNodes) {
		if (!adjList.has(s)) {
			adjList.set(s, []);
		}
		if (s.parent) {
			if (!adjList.has(s.parent)) {
				adjList.set(s.parent, []);
			}
			adjList.get(s.parent).push(s);
		}
	}
	return adjList;
});
/** @line 1633 */
(function ie(n) {
	let t = new Map();
	for (let e of n)
		(t.has(e) || t.set(e, []),
			e.parent && (t.has(e.parent) || t.set(e.parent, []), t.get(e.parent).push(e)));
	return t;
});
/** @line 1648 */
(function ta(t, e) {
	return (function t(e, s) {
		let i = s.get(e);
		if (!i) return {};
		if ("compound" === e.type) {
			let t = i[0];
			if (!t) return {};
			if (ts(t)) return t.key;
		}
		let n = {};
		for (let e of i) n[e.key] = t(e, s);
		return n;
	})(t, to(tr(e)));
});
/** @line 1652 */
(function isInFinalState(stateNodeSet, stateNode) {
	if (stateNode.type === "compound") {
		return getChildren(stateNode).some((s) => s.type === "final" && stateNodeSet.has(s));
	}
	if (stateNode.type === "parallel") {
		return getChildren(stateNode).every((sn) => isInFinalState(stateNodeSet, sn));
	}
	return stateNode.type === "final";
});
/** @line 1652 */
(function ft(n, t) {
	return t.type === "compound"
		? W(t).some((e) => e.type === "final" && n.has(e))
		: t.type === "parallel"
			? W(t).every((e) => ft(n, e))
			: t.type === "final";
});
/** @line 1652 */
(function tu(t, e) {
	return "compound" === e.type
		? ti(e).some((e) => "final" === e.type && t.has(e))
		: "parallel" === e.type
			? ti(e).every((e) => tu(t, e))
			: "final" === e.type;
});
/** @line 1662 */
(function getCandidates(stateNode, receivedEventType) {
	const exactMatch = stateNode.transitions.get(receivedEventType);
	const wildcardCandidates = [...stateNode.transitions.keys()]
		.filter(
			(eventDescriptor) =>
				eventDescriptor !== receivedEventType &&
				matchesEventDescriptor(receivedEventType, eventDescriptor),
		)
		.sort((a, b) => b.length - a.length)
		.flatMap((key) => stateNode.transitions.get(key));
	return exactMatch ? [...exactMatch, ...wildcardCandidates] : wildcardCandidates;
});
/** @line 1662 */
(function oe(n, t) {
	let e = n.transitions.get(t),
		s = [...n.transitions.keys()]
			.filter((i) => i !== t && Ot(t, i))
			.sort((i, r) => r.length - i.length)
			.flatMap((i) => n.transitions.get(i));
	return e ? [...e, ...s] : s;
});
/** @line 1669 */
(function getDelayedTransitions(stateNode) {
	const afterConfig = stateNode.config.after;
	if (!afterConfig) {
		return [];
	}
	const mutateEntryExit = (delay) => {
		const afterEvent = createAfterEvent(delay, stateNode.id);
		const eventType = afterEvent.type;
		stateNode.entry.push(
			raise(afterEvent, {
				id: eventType,
				delay,
			}),
		);
		stateNode.exit.push(cancel(eventType));
		return eventType;
	};
	const delayedTransitions = Object.keys(afterConfig).flatMap((delay) => {
		const configTransition = afterConfig[delay];
		const resolvedTransition =
			typeof configTransition === "string"
				? {
						target: configTransition,
					}
				: configTransition;
		const resolvedDelay = Number.isNaN(+delay) ? delay : +delay;
		const eventType = mutateEntryExit(resolvedDelay);
		return toArray(resolvedTransition).map((transition2) => ({
			...transition2,
			event: eventType,
			delay: resolvedDelay,
		}));
	});
	return delayedTransitions.map((delayedTransition) => {
		const { delay } = delayedTransition;
		return {
			...formatTransition(stateNode, delayedTransition.event, delayedTransition),
			delay,
		};
	});
});
/** @line 1669 */
(function ae(n) {
	let t = n.config.after;
	if (!t) return [];
	let e = (i) => {
		let r = qe(i, n.id),
			o = r.type;
		return (n.entry.push(L(r, { id: o, delay: i })), n.exit.push(M(o)), o);
	};
	return Object.keys(t)
		.flatMap((i) => {
			let r = t[i],
				o = typeof r == "string" ? { target: r } : r,
				a = Number.isNaN(+i) ? i : +i,
				u = e(a);
			return _(o).map((h) => ({ ...h, event: u, delay: a }));
		})
		.map((i) => {
			let { delay: r } = i;
			return { ...x(n, i.event, i), delay: r };
		});
});
/** @line 1674 */
(delay) => {
	const afterEvent = createAfterEvent(delay, stateNode.id);
	const eventType = afterEvent.type;
	stateNode.entry.push(
		raise(afterEvent, {
			id: eventType,
			delay,
		}),
	);
	stateNode.exit.push(cancel(eventType));
	return eventType;
};
/** @line 1674 */
(i) => {
	let r = qe(i, n.id),
		o = r.type;
	return (n.entry.push(L(r, { id: o, delay: i })), n.exit.push(M(o)), o);
};
/** @line 1684 */
(delay) => {
	const configTransition = afterConfig[delay];
	const resolvedTransition =
		typeof configTransition === "string"
			? {
					target: configTransition,
				}
			: configTransition;
	const resolvedDelay = Number.isNaN(+delay) ? delay : +delay;
	const eventType = mutateEntryExit(resolvedDelay);
	return toArray(resolvedTransition).map((transition2) => ({
		...transition2,
		event: eventType,
		delay: resolvedDelay,
	}));
};
/** @line 1684 */
(i) => {
	let r = t[i],
		o = typeof r == "string" ? { target: r } : r,
		a = Number.isNaN(+i) ? i : +i,
		u = e(a);
	return _(o).map((h) => ({ ...h, event: u, delay: a }));
};
/** @line 1684 */
(s) => {
	var i;
	let n,
		r,
		o = e[s],
		a = Number.isNaN(+s) ? s : +s,
		u =
			((i = t.id),
			(r = (n = { type: `xstate.after.${a}.${i}` }).type),
			t.entry.push(tL(n, { id: r, delay: a })),
			t.exit.push(J(r)),
			r);
	return _("string" == typeof o ? { target: o } : o).map((t) => ({ ...t, event: u, delay: a }));
};
/** @line 1707 */
(function formatTransition(stateNode, descriptor, transitionConfig) {
	const normalizedTarget = normalizeTarget(transitionConfig.target);
	const reenter = transitionConfig.reenter ?? false;
	const target = resolveTarget(stateNode, normalizedTarget);
	const transition2 = {
		...transitionConfig,
		actions: toArray(transitionConfig.actions),
		guard: transitionConfig.guard,
		target,
		source: stateNode,
		reenter,
		eventType: descriptor,
		toJSON: () => ({
			...transition2,
			source: `#${stateNode.id}`,
			target: target ? target.map((t) => `#${t.id}`) : void 0,
		}),
	};
	return transition2;
});
/** @line 1707 */
(function x(n, t, e) {
	let s = Vt(e.target),
		i = e.reenter ?? !1,
		r = nn(n, s),
		o = {
			...e,
			actions: _(e.actions),
			guard: e.guard,
			target: r,
			source: n,
			reenter: i,
			eventType: t,
			toJSON: () => ({ ...o, source: `#${n.id}`, target: r ? r.map((a) => `#${a.id}`) : void 0 }),
		};
	return o;
});
/** @line 1707 */
(function th(t, e, s) {
	let i = w(s.target),
		n = s.reenter ?? !1,
		r = (function (t, e) {
			if (void 0 !== e)
				return e.map((e) => {
					if ("string" != typeof e) return e;
					if (tc(e)) return t.machine.getStateNodeById(e);
					let s = "." === e[0];
					if (s && !t.parent) return tv(t, e.slice(1));
					let i = s ? t.key + e : e;
					if (t.parent)
						try {
							return tv(t.parent, i);
						} catch (e) {
							throw Error(`Invalid transition definition for state node '${t.id}':
${e.message}`);
						}
					throw Error(
						`Invalid target: "${e}" is not a valid target from the root node. Did you mean ".${e}"?`,
					);
				});
		})(t, i),
		o = {
			...s,
			actions: _(s.actions),
			guard: s.guard,
			target: r,
			source: t,
			reenter: n,
			eventType: e,
			toJSON: () => ({ ...o, source: `#${t.id}`, target: r ? r.map((t) => `#${t.id}`) : void 0 }),
		};
	return o;
});
/** @line 1719 */
() => ({
	...transition2,
	source: `#${stateNode.id}`,
	target: target ? target.map((t) => `#${t.id}`) : void 0,
});
/** @line 1727 */
(function formatTransitions(stateNode) {
	const transitions = /* @__PURE__ */ new Map();
	if (stateNode.config.on) {
		for (const descriptor of Object.keys(stateNode.config.on)) {
			if (descriptor === NULL_EVENT) {
				throw new Error(
					'Null events ("") cannot be specified as a transition key. Use `always: { ... }` instead.',
				);
			}
			const transitionsConfig = stateNode.config.on[descriptor];
			transitions.set(
				descriptor,
				toTransitionConfigArray(transitionsConfig).map((t) =>
					formatTransition(stateNode, descriptor, t),
				),
			);
		}
	}
	if (stateNode.config.onDone) {
		const descriptor = `xstate.done.state.${stateNode.id}`;
		transitions.set(
			descriptor,
			toTransitionConfigArray(stateNode.config.onDone).map((t) =>
				formatTransition(stateNode, descriptor, t),
			),
		);
	}
	for (const invokeDef of stateNode.invoke) {
		if (invokeDef.onDone) {
			const descriptor = `xstate.done.actor.${invokeDef.id}`;
			transitions.set(
				descriptor,
				toTransitionConfigArray(invokeDef.onDone).map((t) =>
					formatTransition(stateNode, descriptor, t),
				),
			);
		}
		if (invokeDef.onError) {
			const descriptor = `xstate.error.actor.${invokeDef.id}`;
			transitions.set(
				descriptor,
				toTransitionConfigArray(invokeDef.onError).map((t) =>
					formatTransition(stateNode, descriptor, t),
				),
			);
		}
		if (invokeDef.onSnapshot) {
			const descriptor = `xstate.snapshot.${invokeDef.id}`;
			transitions.set(
				descriptor,
				toTransitionConfigArray(invokeDef.onSnapshot).map((t) =>
					formatTransition(stateNode, descriptor, t),
				),
			);
		}
	}
	for (const delayedTransition of stateNode.after) {
		let existing = transitions.get(delayedTransition.eventType);
		if (!existing) {
			existing = [];
			transitions.set(delayedTransition.eventType, existing);
		}
		existing.push(delayedTransition);
	}
	return transitions;
});
/** @line 1727 */
(function ce(n) {
	let t = new Map();
	if (n.config.on)
		for (let e of Object.keys(n.config.on)) {
			if (e === Tt)
				throw new Error(
					'Null events ("") cannot be specified as a transition key. Use `always: { ... }` instead.',
				);
			let s = n.config.on[e];
			t.set(
				e,
				k(s).map((i) => x(n, e, i)),
			);
		}
	if (n.config.onDone) {
		let e = `xstate.done.state.${n.id}`;
		t.set(
			e,
			k(n.config.onDone).map((s) => x(n, e, s)),
		);
	}
	for (let e of n.invoke) {
		if (e.onDone) {
			let s = `xstate.done.actor.${e.id}`;
			t.set(
				s,
				k(e.onDone).map((i) => x(n, s, i)),
			);
		}
		if (e.onError) {
			let s = `xstate.error.actor.${e.id}`;
			t.set(
				s,
				k(e.onError).map((i) => x(n, s, i)),
			);
		}
		if (e.onSnapshot) {
			let s = `xstate.snapshot.${e.id}`;
			t.set(
				s,
				k(e.onSnapshot).map((i) => x(n, s, i)),
			);
		}
	}
	for (let e of n.after) {
		let s = t.get(e.eventType);
		(s || ((s = []), t.set(e.eventType, s)), s.push(e));
	}
	return t;
});
/** @line 1771 */
(function formatRouteTransitions(rootStateNode) {
	const routeTransitions = [];
	const collectRoutes = (states) => {
		Object.values(states).forEach((sn) => {
			if (sn.config.route && sn.config.id) {
				const routeId = sn.config.id;
				const userGuard = sn.config.route.guard;
				const routeMatches = ({ event }) => event.to === `#${routeId}`;
				const transition2 = {
					...sn.config.route,
					guard: userGuard ? and([routeMatches, userGuard]) : routeMatches,
					target: `#${routeId}`,
				};
				routeTransitions.push(formatTransition(rootStateNode, "xstate.route", transition2));
			}
			if (sn.states) {
				collectRoutes(sn.states);
			}
		});
	};
	collectRoutes(rootStateNode.states);
	if (routeTransitions.length > 0) {
		rootStateNode.transitions.set("xstate.route", routeTransitions);
	}
});
/** @line 1771 */
(function ue(n) {
	let t = [],
		e = (s) => {
			Object.values(s).forEach((i) => {
				if (i.config.route && i.config.id) {
					let r = i.config.id,
						o = i.config.route.guard,
						a = ({ event: h }) => h.to === `#${r}`,
						u = { ...i.config.route, guard: o ? Rt([a, o]) : a, target: `#${r}` };
					t.push(x(n, "xstate.route", u));
				}
				i.states && e(i.states);
			});
		};
	(e(n.states), t.length > 0 && n.transitions.set("xstate.route", t));
});
/** @line 1773 */
(states) => {
	Object.values(states).forEach((sn) => {
		if (sn.config.route && sn.config.id) {
			const routeId = sn.config.id;
			const userGuard = sn.config.route.guard;
			const routeMatches = ({ event }) => event.to === `#${routeId}`;
			const transition2 = {
				...sn.config.route,
				guard: userGuard ? and([routeMatches, userGuard]) : routeMatches,
				target: `#${routeId}`,
			};
			routeTransitions.push(formatTransition(rootStateNode, "xstate.route", transition2));
		}
		if (sn.states) {
			collectRoutes(sn.states);
		}
	});
};
/** @line 1773 */
(s) => {
	Object.values(s).forEach((i) => {
		if (i.config.route && i.config.id) {
			let r = i.config.id,
				o = i.config.route.guard,
				a = ({ event: h }) => h.to === `#${r}`,
				u = { ...i.config.route, guard: o ? Rt([a, o]) : a, target: `#${r}` };
			t.push(x(n, "xstate.route", u));
		}
		i.states && e(i.states);
	});
};
/** @line 1774 */
(sn) => {
	if (sn.config.route && sn.config.id) {
		const routeId = sn.config.id;
		const userGuard = sn.config.route.guard;
		const routeMatches = ({ event }) => event.to === `#${routeId}`;
		const transition2 = {
			...sn.config.route,
			guard: userGuard ? and([routeMatches, userGuard]) : routeMatches,
			target: `#${routeId}`,
		};
		routeTransitions.push(formatTransition(rootStateNode, "xstate.route", transition2));
	}
	if (sn.states) {
		collectRoutes(sn.states);
	}
};
/** @line 1774 */
(i) => {
	if (i.config.route && i.config.id) {
		let r = i.config.id,
			o = i.config.route.guard,
			a = ({ event: h }) => h.to === `#${r}`,
			u = { ...i.config.route, guard: o ? Rt([a, o]) : a, target: `#${r}` };
		t.push(x(n, "xstate.route", u));
	}
	i.states && e(i.states);
};
/** @line 1798 */
(function formatInitialTransition(stateNode, _target) {
	const resolvedTarget =
		typeof _target === "string"
			? stateNode.states[_target]
			: _target
				? stateNode.states[_target.target]
				: void 0;
	if (!resolvedTarget && _target) {
		throw new Error(
			// oxlint-disable-next-line typescript/restrict-template-expressions, typescript/no-base-to-string
			`Initial state node "${_target}" not found on parent state node #${stateNode.id}`,
		);
	}
	const transition2 = {
		source: stateNode,
		actions: !_target || typeof _target === "string" ? [] : toArray(_target.actions),
		eventType: null,
		reenter: false,
		target: resolvedTarget ? [resolvedTarget] : [],
		meta: typeof _target === "object" ? _target.meta : void 0,
		description: typeof _target === "object" ? _target.description : void 0,
		toJSON: () => ({
			...transition2,
			source: `#${stateNode.id}`,
			target: resolvedTarget ? [`#${resolvedTarget.id}`] : [],
		}),
	};
	return transition2;
});
/** @line 1798 */
(function fe(n, t) {
	let e = typeof t == "string" ? n.states[t] : t ? n.states[t.target] : void 0;
	if (!e && t) throw new Error(`Initial state node "${t}" not found on parent state node #${n.id}`);
	let s = {
		source: n,
		actions: !t || typeof t == "string" ? [] : _(t.actions),
		eventType: null,
		reenter: !1,
		target: e ? [e] : [],
		meta: typeof t == "object" ? t.meta : void 0,
		description: typeof t == "object" ? t.description : void 0,
		toJSON: () => ({ ...s, source: `#${n.id}`, target: e ? [`#${e.id}`] : [] }),
	};
	return s;
});
/** @line 1798 */
(function (t, e) {
	let s = "string" == typeof e ? t.states[e] : e ? t.states[e.target] : void 0;
	if (!s && e) throw Error(`Initial state node "${e}" not found on parent state node #${t.id}`);
	let i = {
		source: t,
		actions: e && "string" != typeof e ? _(e.actions) : [],
		eventType: null,
		reenter: !1,
		target: s ? [s] : [],
		meta: "object" == typeof e ? e.meta : void 0,
		description: "object" == typeof e ? e.description : void 0,
		toJSON: () => ({ ...i, source: `#${t.id}`, target: s ? [`#${s.id}`] : [] }),
	};
	return i;
});
/** @line 1821 */
(function resolveTarget(stateNode, targets) {
	if (targets === void 0) {
		return void 0;
	}
	return targets.map((target) => {
		if (typeof target !== "string") {
			return target;
		}
		if (isStateId(target)) {
			return stateNode.machine.getStateNodeById(target);
		}
		const isInternalTarget = target[0] === STATE_DELIMITER;
		if (isInternalTarget && !stateNode.parent) {
			return getStateNodeByPath(stateNode, target.slice(1));
		}
		const resolvedTarget = isInternalTarget ? stateNode.key + target : target;
		if (stateNode.parent) {
			try {
				const targetStateNode = getStateNodeByPath(stateNode.parent, resolvedTarget);
				return targetStateNode;
			} catch (err) {
				throw new Error(`Invalid transition definition for state node '${stateNode.id}':
${err.message}`);
			}
		} else {
			throw new Error(
				`Invalid target: "${target}" is not a valid target from the root node. Did you mean ".${target}"?`,
			);
		}
	});
});
/** @line 1821 */
(function nn(n, t) {
	if (t !== void 0)
		return t.map((e) => {
			if (typeof e != "string") return e;
			if (U(e)) return n.machine.getStateNodeById(e);
			let s = e[0] === Et;
			if (s && !n.parent) return F(n, e.slice(1));
			let i = s ? n.key + e : e;
			if (n.parent)
				try {
					return F(n.parent, i);
				} catch (r) {
					throw new Error(`Invalid transition definition for state node '${n.id}':
${r.message}`);
				}
			else
				throw new Error(
					`Invalid target: "${e}" is not a valid target from the root node. Did you mean ".${e}"?`,
				);
		});
});
/** @line 1826 */
(target) => {
	if (typeof target !== "string") {
		return target;
	}
	if (isStateId(target)) {
		return stateNode.machine.getStateNodeById(target);
	}
	const isInternalTarget = target[0] === STATE_DELIMITER;
	if (isInternalTarget && !stateNode.parent) {
		return getStateNodeByPath(stateNode, target.slice(1));
	}
	const resolvedTarget = isInternalTarget ? stateNode.key + target : target;
	if (stateNode.parent) {
		try {
			const targetStateNode = getStateNodeByPath(stateNode.parent, resolvedTarget);
			return targetStateNode;
		} catch (err) {
			throw new Error(`Invalid transition definition for state node '${stateNode.id}':
${err.message}`);
		}
	} else {
		throw new Error(
			`Invalid target: "${target}" is not a valid target from the root node. Did you mean ".${target}"?`,
		);
	}
};
/** @line 1826 */
(e) => {
	if (typeof e != "string") return e;
	if (U(e)) return n.machine.getStateNodeById(e);
	let s = e[0] === Et;
	if (s && !n.parent) return F(n, e.slice(1));
	let i = s ? n.key + e : e;
	if (n.parent)
		try {
			return F(n.parent, i);
		} catch (r) {
			throw new Error(`Invalid transition definition for state node '${n.id}':
${r.message}`);
		}
	else
		throw new Error(
			`Invalid target: "${e}" is not a valid target from the root node. Did you mean ".${e}"?`,
		);
};
/** @line 1826 */
(e) => {
	if ("string" != typeof e) return e;
	if (tc(e)) return t.machine.getStateNodeById(e);
	let s = "." === e[0];
	if (s && !t.parent) return tv(t, e.slice(1));
	let i = s ? t.key + e : e;
	if (t.parent)
		try {
			return tv(t.parent, i);
		} catch (e) {
			throw Error(`Invalid transition definition for state node '${t.id}':
${e.message}`);
		}
	throw Error(
		`Invalid target: "${e}" is not a valid target from the root node. Did you mean ".${e}"?`,
	);
};
/** @line 1852 */
(function resolveHistoryDefaultTransition(stateNode) {
	const normalizedTarget = normalizeTarget(stateNode.config.target);
	if (!normalizedTarget) {
		if (stateNode.parent.type === "parallel") {
			return {
				target: [stateNode.parent],
			};
		}
		return stateNode.parent.initial;
	}
	return {
		target: normalizedTarget.map((t) =>
			typeof t === "string" ? getStateNodeByPath(stateNode.parent, t) : t,
		),
	};
});
/** @line 1852 */
(function de(n) {
	let t = Vt(n.config.target);
	return t
		? { target: t.map((e) => (typeof e == "string" ? F(n.parent, e) : e)) }
		: n.parent.type === "parallel"
			? { target: [n.parent] }
			: n.parent.initial;
});
/** @line 1852 */
(function tl(t) {
	let e = w(t.config.target);
	return e
		? { target: e.map((e) => ("string" == typeof e ? tv(t.parent, e) : e)) }
		: "parallel" === t.parent.type
			? { target: [t.parent] }
			: t.parent.initial;
});
/** @line 1869 */
(function getInitialStateNodesWithTheirAncestors(stateNode) {
	const states = getInitialStateNodes(stateNode);
	for (const initialState of states) {
		for (const ancestor of getProperAncestors(initialState, stateNode)) {
			states.add(ancestor);
		}
	}
	return states;
});
/** @line 1869 */
(function Xt(n) {
	let t = he(n);
	for (let e of t) for (let s of C(e, n)) t.add(s);
	return t;
});
/** @line 1878 */
(function getInitialStateNodes(stateNode) {
	const set = /* @__PURE__ */ new Set();
	function iter(descStateNode) {
		if (set.has(descStateNode)) {
			return;
		}
		set.add(descStateNode);
		if (descStateNode.type === "compound") {
			iter(descStateNode.initial.target[0]);
		} else if (descStateNode.type === "parallel") {
			for (const child of getChildren(descStateNode)) {
				iter(child);
			}
		}
	}
	iter(stateNode);
	return set;
});
/** @line 1878 */
(function he(n) {
	let t = new Set();
	function e(s) {
		if (!t.has(s)) {
			if ((t.add(s), s.type === "compound")) e(s.initial.target[0]);
			else if (s.type === "parallel") for (let i of W(s)) e(i);
		}
	}
	return (e(n), t);
});
/** @line 1878 */
(function tp(t) {
	let e = new Set();
	return (
		!(function t(s) {
			if (!e.has(s)) {
				if ((e.add(s), "compound" === s.type)) t(s.initial.target[0]);
				else if ("parallel" === s.type) for (let e of ti(s)) t(e);
			}
		})(t),
		e
	);
});
/** @line 1878 */
(function t(s) {
	if (!e.has(s)) {
		if ((e.add(s), "compound" === s.type)) t(s.initial.target[0]);
		else if ("parallel" === s.type) for (let e of ti(s)) t(e);
	}
});
/** @line 1880 */
(function iter(descStateNode) {
	if (set.has(descStateNode)) {
		return;
	}
	set.add(descStateNode);
	if (descStateNode.type === "compound") {
		iter(descStateNode.initial.target[0]);
	} else if (descStateNode.type === "parallel") {
		for (const child of getChildren(descStateNode)) {
			iter(child);
		}
	}
});
/** @line 1880 */
(function e(s) {
	if (!t.has(s)) {
		if ((t.add(s), s.type === "compound")) e(s.initial.target[0]);
		else if (s.type === "parallel") for (let i of W(s)) e(i);
	}
});
/** @line 1897 */
(function getStateNode(stateNode, stateKey) {
	if (isStateId(stateKey)) {
		return stateNode.machine.getStateNodeById(stateKey);
	}
	if (!stateNode.states) {
		throw new Error(
			`Unable to retrieve child state '${stateKey}' from '${stateNode.id}'; no child states exist.`,
		);
	}
	const result = stateNode.states[stateKey];
	if (!result) {
		throw new Error(`Child state '${stateKey}' does not exist on '${stateNode.id}'`);
	}
	return result;
});
/** @line 1897 */
(function X(n, t) {
	if (U(t)) return n.machine.getStateNodeById(t);
	if (!n.states)
		throw new Error(`Unable to retrieve child state '${t}' from '${n.id}'; no child states exist.`);
	let e = n.states[t];
	if (!e) throw new Error(`Child state '${t}' does not exist on '${n.id}'`);
	return e;
});
/** @line 1897 */
(function ty(t, e) {
	if (tc(e)) return t.machine.getStateNodeById(e);
	if (!t.states)
		throw Error(`Unable to retrieve child state '${e}' from '${t.id}'; no child states exist.`);
	let s = t.states[e];
	if (!s) throw Error(`Child state '${e}' does not exist on '${t.id}'`);
	return s;
});
/** @line 1916 */
(function getStateNodeByPath(stateNode, statePath) {
	if (typeof statePath === "string" && isStateId(statePath)) {
		try {
			return stateNode.machine.getStateNodeById(statePath);
		} catch {}
	}
	const arrayStatePath = toStatePath(statePath).slice();
	let currentStateNode = stateNode;
	while (arrayStatePath.length) {
		const key = arrayStatePath.shift();
		if (!key.length) {
			break;
		}
		currentStateNode = getStateNode(currentStateNode, key);
	}
	return currentStateNode;
});
/** @line 1916 */
(function F(n, t) {
	if (typeof t == "string" && U(t))
		try {
			return n.machine.getStateNodeById(t);
		} catch {}
	let e = ct(t).slice(),
		s = n;
	for (; e.length;) {
		let i = e.shift();
		if (!i.length) break;
		s = X(s, i);
	}
	return s;
});
/** @line 1916 */
(function tv(t, e) {
	if ("string" == typeof e && tc(e))
		try {
			return t.machine.getStateNodeById(e);
		} catch {}
	let s = y(e).slice(),
		i = t;
	for (; s.length;) {
		let t = s.shift();
		if (!t.length) break;
		i = ty(i, t);
	}
	return i;
});
/** @line 1942 */
(function getStateNodes(stateNode, stateValue) {
	if (typeof stateValue === "string") {
		const childStateNode = stateNode.states[stateValue];
		if (!childStateNode) {
			throw new Error(`State '${stateValue}' does not exist on '${stateNode.id}'`);
		}
		return [stateNode, childStateNode];
	}
	const childStateKeys = Object.keys(stateValue);
	const childStateNodes = childStateKeys
		.map((subStateKey) => getStateNode(stateNode, subStateKey))
		.filter(Boolean);
	return [stateNode.machine.root, stateNode].concat(
		childStateNodes,
		childStateKeys.reduce((allSubStateNodes, subStateKey) => {
			const subStateNode = getStateNode(stateNode, subStateKey);
			if (!subStateNode) {
				return allSubStateNodes;
			}
			const subStateNodes = getStateNodes(subStateNode, stateValue[subStateKey]);
			return allSubStateNodes.concat(subStateNodes);
		}, []),
	);
});
/** @line 1942 */
(function j(n, t) {
	if (typeof t == "string") {
		let i = n.states[t];
		if (!i) throw new Error(`State '${t}' does not exist on '${n.id}'`);
		return [n, i];
	}
	let e = Object.keys(t),
		s = e.map((i) => X(n, i)).filter(Boolean);
	return [n.machine.root, n].concat(
		s,
		e.reduce((i, r) => {
			let o = X(n, r);
			if (!o) return i;
			let a = j(o, t[r]);
			return i.concat(a);
		}, []),
	);
});
/** @line 1942 */
(function tg(t, e) {
	if ("string" == typeof e) {
		let s = t.states[e];
		if (!s) throw Error(`State '${e}' does not exist on '${t.id}'`);
		return [t, s];
	}
	let s = Object.keys(e),
		i = s.map((e) => ty(t, e)).filter(Boolean);
	return [t.machine.root, t].concat(
		i,
		s.reduce((s, i) => {
			let n = ty(t, i);
			if (!n) return s;
			let r = tg(n, e[i]);
			return s.concat(r);
		}, []),
	);
});
/** @line 1952 */
(allSubStateNodes, subStateKey) => {
	const subStateNode = getStateNode(stateNode, subStateKey);
	if (!subStateNode) {
		return allSubStateNodes;
	}
	const subStateNodes = getStateNodes(subStateNode, stateValue[subStateKey]);
	return allSubStateNodes.concat(subStateNodes);
};
/** @line 1952 */
(i, r) => {
	let o = X(n, r);
	if (!o) return i;
	let a = j(o, t[r]);
	return i.concat(a);
};
/** @line 1961 */
(function transitionAtomicNode(stateNode, stateValue, snapshot, event) {
	const childStateNode = getStateNode(stateNode, stateValue);
	const next = childStateNode.next(snapshot, event);
	if (!next || !next.length) {
		return stateNode.next(snapshot, event);
	}
	return next;
});
/** @line 1961 */
(function sn(n, t, e, s) {
	let r = X(n, t).next(e, s);
	return !r || !r.length ? n.next(e, s) : r;
});
/** @line 1969 */
(function transitionCompoundNode(stateNode, stateValue, snapshot, event) {
	const subStateKeys = Object.keys(stateValue);
	const childStateNode = getStateNode(stateNode, subStateKeys[0]);
	const next = transitionNode(childStateNode, stateValue[subStateKeys[0]], snapshot, event);
	if (!next || !next.length) {
		return stateNode.next(snapshot, event);
	}
	return next;
});
/** @line 1969 */
(function rn(n, t, e, s) {
	let i = Object.keys(t),
		r = X(n, i[0]),
		o = dt(r, t[i[0]], e, s);
	return !o || !o.length ? n.next(e, s) : o;
});
/** @line 1978 */
(function transitionParallelNode(stateNode, stateValue, snapshot, event) {
	const allInnerTransitions = [];
	for (const subStateKey of Object.keys(stateValue)) {
		const subStateValue = stateValue[subStateKey];
		if (!subStateValue) {
			continue;
		}
		const subStateNode = getStateNode(stateNode, subStateKey);
		const innerTransitions = transitionNode(subStateNode, subStateValue, snapshot, event);
		if (innerTransitions) {
			allInnerTransitions.push(...innerTransitions);
		}
	}
	if (!allInnerTransitions.length) {
		return stateNode.next(snapshot, event);
	}
	return allInnerTransitions;
});
/** @line 1978 */
(function on(n, t, e, s) {
	let i = [];
	for (let r of Object.keys(t)) {
		let o = t[r];
		if (!o) continue;
		let a = X(n, r),
			u = dt(a, o, e, s);
		u && i.push(...u);
	}
	return i.length ? i : n.next(e, s);
});
/** @line 1996 */
(function transitionNode(stateNode, stateValue, snapshot, event) {
	if (typeof stateValue === "string") {
		return transitionAtomicNode(stateNode, stateValue, snapshot, event);
	}
	if (Object.keys(stateValue).length === 1) {
		return transitionCompoundNode(stateNode, stateValue, snapshot, event);
	}
	return transitionParallelNode(stateNode, stateValue, snapshot, event);
});
/** @line 1996 */
(function dt(n, t, e, s) {
	return typeof t == "string"
		? sn(n, t, e, s)
		: Object.keys(t).length === 1
			? rn(n, t, e, s)
			: on(n, t, e, s);
});
/** @line 2013 */
(function isDescendant(childStateNode, parentStateNode) {
	let marker = childStateNode;
	while (marker.parent && marker.parent !== parentStateNode) {
		marker = marker.parent;
	}
	return marker.parent === parentStateNode;
});
/** @line 2020 */
(function hasIntersection(s1, s2) {
	const set1 = new Set(s1);
	const set2 = new Set(s2);
	for (const item of set1) {
		if (set2.has(item)) {
			return true;
		}
	}
	for (const item of set2) {
		if (set1.has(item)) {
			return true;
		}
	}
	return false;
});
/** @line 2035 */
(function removeConflictingTransitions(enabledTransitions, stateNodeSet, historyValue) {
	const filteredTransitions = /* @__PURE__ */ new Set();
	for (const t1 of enabledTransitions) {
		let t1Preempted = false;
		const transitionsToRemove = /* @__PURE__ */ new Set();
		for (const t2 of filteredTransitions) {
			if (
				hasIntersection(
					computeExitSet([t1], stateNodeSet, historyValue),
					computeExitSet([t2], stateNodeSet, historyValue),
				)
			) {
				if (isDescendant(t1.source, t2.source)) {
					transitionsToRemove.add(t2);
				} else {
					t1Preempted = true;
					break;
				}
			}
		}
		if (!t1Preempted) {
			for (const t3 of transitionsToRemove) {
				filteredTransitions.delete(t3);
			}
			filteredTransitions.add(t1);
		}
	}
	return Array.from(filteredTransitions);
});
/** @line 2035 */
(function le(n, t, e) {
	let s = new Set();
	for (let i of n) {
		let r = !1,
			o = new Set();
		for (let a of s)
			if (cn(xt([i], t, e), xt([a], t, e)))
				if (I(i.source, a.source)) o.add(a);
				else {
					r = !0;
					break;
				}
		if (!r) {
			for (let a of o) s.delete(a);
			s.add(i);
		}
	}
	return Array.from(s);
});
/** @line 2035 */
(function t_(t, e, s) {
	let i = new Set();
	for (let n of t) {
		let t = !1,
			r = new Set();
		for (let o of i)
			if (
				(function (t, e) {
					let s = new Set(t),
						i = new Set(e);
					for (let t of s) if (i.has(t)) return !0;
					for (let t of i) if (s.has(t)) return !0;
					return !1;
				})(tx([n], e, s), tx([o], e, s))
			)
				if (tm(n.source, o.source)) r.add(o);
				else {
					t = !0;
					break;
				}
		if (!t) {
			for (let t of r) i.delete(t);
			i.add(n);
		}
	}
	return Array.from(i);
});
/** @line 2059 */
(function findLeastCommonAncestor(stateNodes) {
	const [head, ...tail] = stateNodes;
	for (const ancestor of getProperAncestors(head, void 0)) {
		if (tail.every((sn) => isDescendant(sn, ancestor))) {
			return ancestor;
		}
	}
});
/** @line 2067 */
(function getEffectiveTargetStates(transition2, historyValue) {
	if (!transition2.target) {
		return [];
	}
	const targets = /* @__PURE__ */ new Set();
	for (const targetNode of transition2.target) {
		if (isHistoryNode(targetNode)) {
			if (historyValue[targetNode.id]) {
				for (const node of historyValue[targetNode.id]) {
					targets.add(node);
				}
			} else {
				for (const node of getEffectiveTargetStates(
					resolveHistoryDefaultTransition(targetNode),
					historyValue,
				)) {
					targets.add(node);
				}
			}
		} else {
			targets.add(targetNode);
		}
	}
	return [...targets];
});
/** @line 2067 */
(function Ct(n, t) {
	if (!n.target) return [];
	let e = new Set();
	for (let s of n.target)
		if ($(s))
			if (t[s.id]) for (let i of t[s.id]) e.add(i);
			else for (let i of Ct(de(s), t)) e.add(i);
		else e.add(s);
	return [...e];
});
/** @line 2089 */
(function getTransitionDomain(transition2, historyValue) {
	const targetStates = getEffectiveTargetStates(transition2, historyValue);
	if (!targetStates) {
		return;
	}
	if (
		!transition2.reenter &&
		targetStates.every(
			(target) => target === transition2.source || isDescendant(target, transition2.source),
		)
	) {
		return transition2.source;
	}
	const lca = findLeastCommonAncestor(targetStates.concat(transition2.source));
	if (lca) {
		return lca;
	}
	if (transition2.reenter) {
		return;
	}
	return transition2.source.machine.root;
});
/** @line 2089 */
(function pe(n, t) {
	let e = Ct(n, t);
	if (!e) return;
	if (!n.reenter && e.every((i) => i === n.source || I(i, n.source))) return n.source;
	let s = un(e.concat(n.source));
	if (s) return s;
	if (!n.reenter) return n.source.machine.root;
});
/** @line 2089 */
(function tS(t, e) {
	let s = tb(t, e);
	if (!s) return;
	if (!t.reenter && s.every((e) => e === t.source || tm(e, t.source))) return t.source;
	let i = (function (t) {
		let [e, ...s] = t;
		for (let t of tn(e, void 0)) if (s.every((e) => tm(e, t))) return t;
	})(s.concat(t.source));
	return i || (t.reenter ? void 0 : t.source.machine.root);
});
/** @line 2108 */
(function computeExitSet(transitions, stateNodeSet, historyValue) {
	const statesToExit = /* @__PURE__ */ new Set();
	for (const t of transitions) {
		if (t.target?.length) {
			const domain = getTransitionDomain(t, historyValue);
			if (t.reenter && t.source === domain) {
				statesToExit.add(domain);
			}
			for (const stateNode of stateNodeSet) {
				if (isDescendant(stateNode, domain)) {
					statesToExit.add(stateNode);
				}
			}
		}
	}
	return [...statesToExit];
});
/** @line 2108 */
(function xt(n, t, e) {
	let s = new Set();
	for (let i of n)
		if (i.target?.length) {
			let r = pe(i, e);
			i.reenter && i.source === r && s.add(r);
			for (let o of t) I(o, r) && s.add(o);
		}
	return [...s];
});
/** @line 2108 */
(function tx(t, e, s) {
	let i = new Set();
	for (let n of t)
		if (n.target?.length) {
			let t = tS(n, s);
			for (let s of (n.reenter && n.source === t && i.add(t), e)) tm(s, t) && i.add(s);
		}
	return [...i];
});
/** @line 2125 */
(function areStateNodeCollectionsEqual(prevStateNodes, nextStateNodeSet) {
	if (prevStateNodes.length !== nextStateNodeSet.size) {
		return false;
	}
	for (const node of prevStateNodes) {
		if (!nextStateNodeSet.has(node)) {
			return false;
		}
	}
	return true;
});
/** @line 2136 */
(function initialMicrostep(root, preInitialState, actorScope, initEvent, internalQueue) {
	return microstep(
		[
			{
				target: [...getInitialStateNodes(root)],
				source: root,
				reenter: true,
				actions: [],
				eventType: null,
				toJSON: null,
			},
		],
		preInitialState,
		actorScope,
		initEvent,
		true,
		internalQueue,
	);
});
/** @line 2136 */
(function ht(n, t, e, s, i) {
	return wt(
		[{ target: [...he(n)], source: n, reenter: !0, actions: [], eventType: null, toJSON: null }],
		t,
		e,
		s,
		!0,
		i,
	);
});
/** @line 2148 */
(function microstep(transitions, currentSnapshot, actorScope, event, isInitial, internalQueue) {
	const actions = [];
	if (!transitions.length) {
		return [currentSnapshot, actions];
	}
	const originalExecutor = actorScope.actionExecutor;
	actorScope.actionExecutor = (action) => {
		actions.push(action);
		originalExecutor(action);
	};
	try {
		const mutStateNodeSet = new Set(currentSnapshot._nodes);
		let historyValue = currentSnapshot.historyValue;
		const filteredTransitions = removeConflictingTransitions(
			transitions,
			mutStateNodeSet,
			historyValue,
		);
		let nextState = currentSnapshot;
		if (!isInitial) {
			[nextState, historyValue] = exitStates(
				nextState,
				event,
				actorScope,
				filteredTransitions,
				mutStateNodeSet,
				historyValue,
				internalQueue,
				actorScope.actionExecutor,
			);
		}
		nextState = resolveActionsAndContext(
			nextState,
			event,
			actorScope,
			filteredTransitions.flatMap((t) => t.actions),
			internalQueue,
			void 0,
		);
		nextState = enterStates(
			nextState,
			event,
			actorScope,
			filteredTransitions,
			mutStateNodeSet,
			internalQueue,
			historyValue,
			isInitial,
		);
		const nextStateNodes = [...mutStateNodeSet];
		if (nextState.status === "done") {
			nextState = resolveActionsAndContext(
				nextState,
				event,
				actorScope,
				nextStateNodes.sort((a, b) => b.order - a.order).flatMap((state) => state.exit),
				internalQueue,
				void 0,
			);
		}
		try {
			if (
				historyValue === currentSnapshot.historyValue &&
				areStateNodeCollectionsEqual(currentSnapshot._nodes, mutStateNodeSet)
			) {
				return [nextState, actions];
			}
			return [
				cloneMachineSnapshot(nextState, {
					_nodes: nextStateNodes,
					historyValue,
				}),
				actions,
			];
		} catch (e) {
			throw e;
		}
	} finally {
		actorScope.actionExecutor = originalExecutor;
	}
});
/** @line 2148 */
(function wt(n, t, e, s, i, r) {
	let o = [];
	if (!n.length) return [t, o];
	let a = e.actionExecutor;
	e.actionExecutor = (u) => {
		(o.push(u), a(u));
	};
	try {
		let u = new Set(t._nodes),
			h = t.historyValue,
			p = le(n, u, h),
			f = t;
		(i || ([f, h] = pn(f, s, e, p, u, h, r, e.actionExecutor)),
			(f = O(
				f,
				s,
				e,
				p.flatMap((d) => d.actions),
				r,
				void 0,
			)),
			(f = hn(f, s, e, p, u, r, h, i)));
		let c = [...u];
		f.status === "done" &&
			(f = O(
				f,
				s,
				e,
				c.sort((d, l) => l.order - d.order).flatMap((d) => d.exit),
				r,
				void 0,
			));
		try {
			return h === t.historyValue && fn(t._nodes, u)
				? [f, o]
				: [b(f, { _nodes: c, historyValue: h }), o];
		} catch (d) {
			throw d;
		}
	} finally {
		e.actionExecutor = a;
	}
});
/** @line 2148 */
(function tI(t, e, s, i, n, r) {
	let o = [];
	if (!t.length) return [e, o];
	let a = s.actionExecutor;
	s.actionExecutor = (t) => {
		(o.push(t), a(t));
	};
	try {
		let a = new Set(e._nodes),
			u = e.historyValue,
			h = t_(t, a, u),
			l = e;
		(n ||
			([l, u] = (function (t, e, s, i, n, r, o, a) {
				let u,
					c = t,
					h = tx(i, n, r);
				for (let t of (h.sort((t, e) => e.order - t.order), h))
					for (let e of (function (t) {
						return Object.keys(t.states)
							.map((e) => t.states[e])
							.filter((t) => "history" === t.type);
					})(t)) {
						let s;
						((s = "deep" === e.history ? (e) => ts(e) && tm(e, t) : (e) => e.parent === t),
							((u ??= { ...r })[e.id] = Array.from(n).filter(s)));
					}
				for (let t of h)
					((c = t$(c, e, s, [...t.exit, ...t.invoke.map((t) => U(t.id))], o, void 0)), n.delete(t));
				return [c, u || r];
			})(l, i, s, h, a, u, r, s.actionExecutor)),
			(l = t$(
				l,
				i,
				s,
				h.flatMap((t) => t.actions),
				r,
				void 0,
			)),
			(l = (function (t, e, s, i, n, r, o, a) {
				let u = t,
					h = new Set(),
					l = new Set();
				((function (t, e, s, i) {
					for (let n of t) {
						let t = tS(n, e);
						for (let r of n.target || [])
							(!tf(r) && (n.source !== r || n.source !== t || n.reenter) && (i.add(r), s.add(r)),
								tE(r, e, s, i));
						for (let r of tb(n, e)) {
							let o = tn(r, t);
							(t?.type === "parallel" && o.push(t),
								tk(i, e, s, o, !n.source.parent && n.reenter ? void 0 : t));
						}
					}
				})(i, o, l, h),
					a && l.add(t.machine.root));
				let f = new Set();
				for (let t of [...h].sort((t, e) => t.order - e.order)) {
					n.add(t);
					let i = [];
					for (let e of (i.push(...t.entry), t.invoke))
						i.push(z(e.src, { ...e, syncSnapshot: !!e.onSnapshot }));
					if (l.has(t)) {
						let e = t.initial.actions;
						i.push(...e);
					}
					if (
						((u = t$(
							u,
							e,
							s,
							i,
							r,
							t.invoke.map((t) => t.id),
						)),
						"final" === t.type)
					) {
						let i = t.parent,
							o = i?.type === "parallel" ? i : i?.parent,
							a = o || t;
						for (
							i?.type === "compound" &&
							r.push(c(i.id, void 0 !== t.output ? b(t.output, u.context, e, s.self) : void 0));
							o?.type === "parallel" && !f.has(o) && tu(n, o);
						)
							(f.add(o), r.push(c(o.id)), (a = o), (o = o.parent));
						if (o) continue;
						u = tV(u, {
							status: "done",
							output: (function (t, e, s, i, n) {
								if (void 0 === i.output) return;
								let r = c(
									n.id,
									void 0 !== n.output && n.parent ? b(n.output, t.context, e, s.self) : void 0,
								);
								return b(i.output, t.context, r, s.self);
							})(u, e, s, u.machine.root, a),
						});
					}
				}
				return u;
			})(l, i, s, h, a, r, u, n)));
		let f = [...a];
		"done" === l.status &&
			(l = t$(
				l,
				i,
				s,
				f.sort((t, e) => e.order - t.order).flatMap((t) => t.exit),
				r,
				void 0,
			));
		try {
			if (
				u === e.historyValue &&
				(function (t, e) {
					if (t.length !== e.size) return !1;
					for (let s of t) if (!e.has(s)) return !1;
					return !0;
				})(e._nodes, a)
			)
				return [l, o];
			return [tV(l, { _nodes: f, historyValue: u }), o];
		} catch (t) {
			throw t;
		}
	} finally {
		s.actionExecutor = a;
	}
});
/** @line 2198 */
(function getMachineOutput(snapshot, event, actorScope, rootNode, rootCompletionNode) {
	if (rootNode.output === void 0) {
		return;
	}
	const doneStateEvent = createDoneStateEvent(
		rootCompletionNode.id,
		rootCompletionNode.output !== void 0 && rootCompletionNode.parent
			? resolveOutput(rootCompletionNode.output, snapshot.context, event, actorScope.self)
			: void 0,
	);
	return resolveOutput(rootNode.output, snapshot.context, doneStateEvent, actorScope.self);
});
/** @line 2198 */
(function dn(n, t, e, s, i) {
	if (s.output === void 0) return;
	let r = St(i.id, i.output !== void 0 && i.parent ? bt(i.output, n.context, t, e.self) : void 0);
	return bt(s.output, n.context, r, e.self);
});
/** @line 2205 */
(function enterStates(
	currentSnapshot,
	event,
	actorScope,
	filteredTransitions,
	mutStateNodeSet,
	internalQueue,
	historyValue,
	isInitial,
) {
	let nextSnapshot = currentSnapshot;
	const statesToEnter = /* @__PURE__ */ new Set();
	const statesForDefaultEntry = /* @__PURE__ */ new Set();
	computeEntrySet(filteredTransitions, historyValue, statesForDefaultEntry, statesToEnter);
	if (isInitial) {
		statesForDefaultEntry.add(currentSnapshot.machine.root);
	}
	const completedNodes = /* @__PURE__ */ new Set();
	for (const stateNodeToEnter of [...statesToEnter].sort((a, b) => a.order - b.order)) {
		mutStateNodeSet.add(stateNodeToEnter);
		const actions = [];
		actions.push(...stateNodeToEnter.entry);
		for (const invokeDef of stateNodeToEnter.invoke) {
			actions.push(
				spawnChild(invokeDef.src, {
					...invokeDef,
					syncSnapshot: !!invokeDef.onSnapshot,
				}),
			);
		}
		if (statesForDefaultEntry.has(stateNodeToEnter)) {
			const initialActions = stateNodeToEnter.initial.actions;
			actions.push(...initialActions);
		}
		nextSnapshot = resolveActionsAndContext(
			nextSnapshot,
			event,
			actorScope,
			actions,
			internalQueue,
			stateNodeToEnter.invoke.map((invokeDef) => invokeDef.id),
		);
		if (stateNodeToEnter.type === "final") {
			const parent = stateNodeToEnter.parent;
			let ancestorMarker = parent?.type === "parallel" ? parent : parent?.parent;
			let rootCompletionNode = ancestorMarker || stateNodeToEnter;
			if (parent?.type === "compound") {
				internalQueue.push(
					createDoneStateEvent(
						parent.id,
						stateNodeToEnter.output !== void 0
							? resolveOutput(stateNodeToEnter.output, nextSnapshot.context, event, actorScope.self)
							: void 0,
					),
				);
			}
			while (
				ancestorMarker?.type === "parallel" &&
				!completedNodes.has(ancestorMarker) &&
				isInFinalState(mutStateNodeSet, ancestorMarker)
			) {
				completedNodes.add(ancestorMarker);
				internalQueue.push(createDoneStateEvent(ancestorMarker.id));
				rootCompletionNode = ancestorMarker;
				ancestorMarker = ancestorMarker.parent;
			}
			if (ancestorMarker) {
				continue;
			}
			nextSnapshot = cloneMachineSnapshot(nextSnapshot, {
				status: "done",
				output: getMachineOutput(
					nextSnapshot,
					event,
					actorScope,
					nextSnapshot.machine.root,
					rootCompletionNode,
				),
			});
		}
	}
	return nextSnapshot;
});
/** @line 2205 */
(function hn(n, t, e, s, i, r, o, a) {
	let u = n,
		h = new Set(),
		p = new Set();
	(ln(s, o, p, h), a && p.add(n.machine.root));
	let f = new Set();
	for (let c of [...h].sort((d, l) => d.order - l.order)) {
		i.add(c);
		let d = [];
		d.push(...c.entry);
		for (let l of c.invoke) d.push(R(l.src, { ...l, syncSnapshot: !!l.onSnapshot }));
		if (p.has(c)) {
			let l = c.initial.actions;
			d.push(...l);
		}
		if (
			((u = O(
				u,
				t,
				e,
				d,
				r,
				c.invoke.map((l) => l.id),
			)),
			c.type === "final")
		) {
			let l = c.parent,
				y = l?.type === "parallel" ? l : l?.parent,
				g = y || c;
			for (
				l?.type === "compound" &&
				r.push(St(l.id, c.output !== void 0 ? bt(c.output, u.context, t, e.self) : void 0));
				y?.type === "parallel" && !f.has(y) && ft(i, y);
			)
				(f.add(y), r.push(St(y.id)), (g = y), (y = y.parent));
			if (y) continue;
			u = b(u, { status: "done", output: dn(u, t, e, u.machine.root, g) });
		}
	}
	return u;
});
/** @line 2260 */
(function computeEntrySet(transitions, historyValue, statesForDefaultEntry, statesToEnter) {
	for (const t of transitions) {
		const domain = getTransitionDomain(t, historyValue);
		for (const s of t.target || []) {
			if (
				!isHistoryNode(s) && // if the target is different than the source then it will *definitely* be entered
				(t.source !== s || // we know that the domain can't lie within the source
					// if it's different than the source then it's outside of it and it means that the target has to be entered as well
					t.source !== domain || // reentering transitions always enter the target, even if it's the source itself
					t.reenter)
			) {
				statesToEnter.add(s);
				statesForDefaultEntry.add(s);
			}
			addDescendantStatesToEnter(s, historyValue, statesForDefaultEntry, statesToEnter);
		}
		const targetStates = getEffectiveTargetStates(t, historyValue);
		for (const s of targetStates) {
			const ancestors = getProperAncestors(s, domain);
			if (domain?.type === "parallel") {
				ancestors.push(domain);
			}
			addAncestorStatesToEnter(
				statesToEnter,
				historyValue,
				statesForDefaultEntry,
				ancestors,
				!t.source.parent && t.reenter ? void 0 : domain,
			);
		}
	}
});
/** @line 2260 */
(function ln(n, t, e, s) {
	for (let i of n) {
		let r = pe(i, t);
		for (let a of i.target || [])
			(!$(a) && (i.source !== a || i.source !== r || i.reenter) && (s.add(a), e.add(a)),
				q(a, t, e, s));
		let o = Ct(i, t);
		for (let a of o) {
			let u = C(a, r);
			(r?.type === "parallel" && u.push(r),
				ye(s, t, e, u, !i.source.parent && i.reenter ? void 0 : r));
		}
	}
});
/** @line 2260 */
(function (t, e, s, i) {
	for (let n of t) {
		let t = tS(n, e);
		for (let r of n.target || [])
			(!tf(r) && (n.source !== r || n.source !== t || n.reenter) && (i.add(r), s.add(r)),
				tE(r, e, s, i));
		for (let r of tb(n, e)) {
			let o = tn(r, t);
			(t?.type === "parallel" && o.push(t),
				tk(i, e, s, o, !n.source.parent && n.reenter ? void 0 : t));
		}
	}
});
/** @line 2287 */
(function addDescendantStatesToEnter(
	stateNode,
	historyValue,
	statesForDefaultEntry,
	statesToEnter,
) {
	if (isHistoryNode(stateNode)) {
		if (historyValue[stateNode.id]) {
			const historyStateNodes = historyValue[stateNode.id];
			for (const s of historyStateNodes) {
				statesToEnter.add(s);
				addDescendantStatesToEnter(s, historyValue, statesForDefaultEntry, statesToEnter);
			}
			for (const s of historyStateNodes) {
				addProperAncestorStatesToEnter(
					s,
					stateNode.parent,
					statesToEnter,
					historyValue,
					statesForDefaultEntry,
				);
			}
		} else {
			const historyDefaultTransition = resolveHistoryDefaultTransition(stateNode);
			for (const s of historyDefaultTransition.target) {
				statesToEnter.add(s);
				if (historyDefaultTransition === stateNode.parent?.initial) {
					statesForDefaultEntry.add(stateNode.parent);
				}
				addDescendantStatesToEnter(s, historyValue, statesForDefaultEntry, statesToEnter);
			}
			for (const s of historyDefaultTransition.target) {
				addProperAncestorStatesToEnter(
					s,
					stateNode.parent,
					statesToEnter,
					historyValue,
					statesForDefaultEntry,
				);
			}
		}
	} else {
		if (stateNode.type === "compound") {
			const [initialState] = stateNode.initial.target;
			if (!isHistoryNode(initialState)) {
				statesToEnter.add(initialState);
				statesForDefaultEntry.add(initialState);
			}
			addDescendantStatesToEnter(initialState, historyValue, statesForDefaultEntry, statesToEnter);
			addProperAncestorStatesToEnter(
				initialState,
				stateNode,
				statesToEnter,
				historyValue,
				statesForDefaultEntry,
			);
		} else {
			if (stateNode.type === "parallel") {
				for (const child of getChildren(stateNode).filter((sn) => !isHistoryNode(sn))) {
					if (![...statesToEnter].some((s) => isDescendant(s, child))) {
						if (!isHistoryNode(child)) {
							statesToEnter.add(child);
							statesForDefaultEntry.add(child);
						}
						addDescendantStatesToEnter(child, historyValue, statesForDefaultEntry, statesToEnter);
					}
				}
			}
		}
	}
});
/** @line 2287 */
(function q(n, t, e, s) {
	if ($(n))
		if (t[n.id]) {
			let i = t[n.id];
			for (let r of i) (s.add(r), q(r, t, e, s));
			for (let r of i) vt(r, n.parent, s, t, e);
		} else {
			let i = de(n);
			for (let r of i.target) (s.add(r), i === n.parent?.initial && e.add(n.parent), q(r, t, e, s));
			for (let r of i.target) vt(r, n.parent, s, t, e);
		}
	else if (n.type === "compound") {
		let [i] = n.initial.target;
		($(i) || (s.add(i), e.add(i)), q(i, t, e, s), vt(i, n, s, t, e));
	} else if (n.type === "parallel")
		for (let i of W(n).filter((r) => !$(r)))
			[...s].some((r) => I(r, i)) || ($(i) || (s.add(i), e.add(i)), q(i, t, e, s));
});
/** @line 2287 */
(function tE(t, e, s, i) {
	var n, r;
	if (tf(t))
		if (e[t.id]) {
			let r = e[t.id];
			for (let t of r) (i.add(t), tE(t, e, s, i));
			for (let o of r) {
				((n = t.parent), tk(i, e, s, tn(o, n)));
			}
		} else {
			let n = tl(t);
			for (let r of n.target)
				(i.add(r), n === t.parent?.initial && s.add(t.parent), tE(r, e, s, i));
			for (let o of n.target) {
				((r = t.parent), tk(i, e, s, tn(o, r)));
			}
		}
	else if ("compound" === t.type) {
		let [n] = t.initial.target;
		(tf(n) || (i.add(n), s.add(n)), tE(n, e, s, i), tk(i, e, s, tn(n, t)));
	} else if ("parallel" === t.type)
		for (let n of ti(t).filter((t) => !tf(t)))
			[...i].some((t) => tm(t, n)) || (tf(n) || (i.add(n), s.add(n)), tE(n, e, s, i));
});
/** @line 2335 */
(function addAncestorStatesToEnter(
	statesToEnter,
	historyValue,
	statesForDefaultEntry,
	ancestors,
	reentrancyDomain,
) {
	for (const anc of ancestors) {
		if (!reentrancyDomain || isDescendant(anc, reentrancyDomain)) {
			statesToEnter.add(anc);
		}
		if (anc.type === "parallel") {
			for (const child of getChildren(anc).filter((sn) => !isHistoryNode(sn))) {
				if (![...statesToEnter].some((s) => isDescendant(s, child))) {
					statesToEnter.add(child);
					addDescendantStatesToEnter(child, historyValue, statesForDefaultEntry, statesToEnter);
				}
			}
		}
	}
});
/** @line 2335 */
(function ye(n, t, e, s, i) {
	for (let r of s)
		if (((!i || I(r, i)) && n.add(r), r.type === "parallel"))
			for (let o of W(r).filter((a) => !$(a)))
				[...n].some((a) => I(a, o)) || (n.add(o), q(o, t, e, n));
});
/** @line 2335 */
(function tk(t, e, s, i, n) {
	for (let r of i)
		if (((!n || tm(r, n)) && t.add(r), "parallel" === r.type))
			for (let i of ti(r).filter((t) => !tf(t)))
				[...t].some((t) => tm(t, i)) || (t.add(i), tE(i, e, s, t));
});
/** @line 2353 */
(function exitStates(
	currentSnapshot,
	event,
	actorScope,
	transitions,
	mutStateNodeSet,
	historyValue,
	internalQueue,
	_actionExecutor,
) {
	let nextSnapshot = currentSnapshot;
	const statesToExit = computeExitSet(transitions, mutStateNodeSet, historyValue);
	statesToExit.sort((a, b) => b.order - a.order);
	let changedHistory;
	for (const exitStateNode of statesToExit) {
		for (const historyNode of getHistoryNodes(exitStateNode)) {
			let predicate;
			if (historyNode.history === "deep") {
				predicate = (sn) => isAtomicStateNode(sn) && isDescendant(sn, exitStateNode);
			} else {
				predicate = (sn) => {
					return sn.parent === exitStateNode;
				};
			}
			changedHistory ??= {
				...historyValue,
			};
			changedHistory[historyNode.id] = Array.from(mutStateNodeSet).filter(predicate);
		}
	}
	for (const s of statesToExit) {
		nextSnapshot = resolveActionsAndContext(
			nextSnapshot,
			event,
			actorScope,
			[...s.exit, ...s.invoke.map((def) => stopChild(def.id))],
			internalQueue,
			void 0,
		);
		mutStateNodeSet.delete(s);
	}
	return [nextSnapshot, changedHistory || historyValue];
});
/** @line 2353 */
(function pn(n, t, e, s, i, r, o, a) {
	let u = n,
		h = xt(s, i, r);
	h.sort((f, c) => c.order - f.order);
	let p;
	for (let f of h)
		for (let c of an(f)) {
			let d;
			(c.history === "deep" ? (d = (l) => G(l) && I(l, f)) : (d = (l) => l.parent === f),
				(p ??= { ...r }),
				(p[c.id] = Array.from(i).filter(d)));
		}
	for (let f of h)
		((u = O(u, t, e, [...f.exit, ...f.invoke.map((c) => w(c.id))], o, void 0)), i.delete(f));
	return [u, p || r];
});
/** @line 2385 */
(function resolveAndExecuteActionsWithContext(
	currentSnapshot,
	event,
	actorScope,
	actions,
	extra,
	retries,
) {
	const { machine } = currentSnapshot;
	let intermediateSnapshot = currentSnapshot;
	for (const action of actions) {
		const isInline = typeof action === "function";
		const resolvedAction = isInline
			? action
			: // the existing type of `.actions` assumes non-nullable `TExpressionAction`
				// it's fine to cast this here to get a common type and lack of errors in the rest of the code
				// our logic below makes sure that we call those 2 "variants" correctly
				getAction(machine, typeof action === "string" ? action : action.type);
		const actionArgs = {
			context: intermediateSnapshot.context,
			event,
			self: actorScope.self,
			system: actorScope.system,
		};
		const actionParams =
			isInline || typeof action === "string"
				? void 0
				: "params" in action
					? typeof action.params === "function"
						? action.params({
								context: intermediateSnapshot.context,
								event,
							})
						: action.params
					: void 0;
		if (!resolvedAction || !("resolve" in resolvedAction)) {
			actorScope.actionExecutor({
				type:
					typeof action === "string"
						? action
						: typeof action === "object"
							? action.type
							: action.name || "(anonymous)",
				info: actionArgs,
				params: actionParams,
				exec: resolvedAction,
			});
			continue;
		}
		const builtinAction = resolvedAction;
		const [nextState, params, actions2] = builtinAction.resolve(
			actorScope,
			intermediateSnapshot,
			actionArgs,
			actionParams,
			resolvedAction,
			// this holds all params
			extra,
		);
		intermediateSnapshot = nextState;
		if ("retryResolve" in builtinAction) {
			retries?.push([builtinAction, params]);
		}
		if ("execute" in builtinAction) {
			actorScope.actionExecutor({
				type: builtinAction.type,
				info: actionArgs,
				params,
				exec: builtinAction.execute.bind(null, actorScope, params),
			});
		}
		if (actions2) {
			intermediateSnapshot = resolveAndExecuteActionsWithContext(
				intermediateSnapshot,
				event,
				actorScope,
				actions2,
				extra,
				retries,
			);
		}
	}
	return intermediateSnapshot;
});
/** @line 2385 */
(function ge(n, t, e, s, i, r) {
	let { machine: o } = n,
		a = n;
	for (let u of s) {
		let h = typeof u == "function",
			p = h ? u : yn(o, typeof u == "string" ? u : u.type),
			f = { context: a.context, event: t, self: e.self, system: e.system },
			c =
				h || typeof u == "string"
					? void 0
					: "params" in u
						? typeof u.params == "function"
							? u.params({ context: a.context, event: t })
							: u.params
						: void 0;
		if (!p || !("resolve" in p)) {
			e.actionExecutor({
				type: typeof u == "string" ? u : typeof u == "object" ? u.type : u.name || "(anonymous)",
				info: f,
				params: c,
				exec: p,
			});
			continue;
		}
		let d = p,
			[l, y, g] = d.resolve(e, a, f, c, p, i);
		((a = l),
			"retryResolve" in d && r?.push([d, y]),
			"execute" in d &&
				e.actionExecutor({ type: d.type, info: f, params: y, exec: d.execute.bind(null, e, y) }),
			g && (a = ge(a, t, e, g, i, r)));
	}
	return a;
});
/** @line 2439 */
(function resolveActionsAndContext(
	currentSnapshot,
	event,
	actorScope,
	actions,
	internalQueue,
	deferredActorIds,
) {
	const retries = deferredActorIds ? [] : void 0;
	const nextState = resolveAndExecuteActionsWithContext(
		currentSnapshot,
		event,
		actorScope,
		actions,
		{
			internalQueue,
			deferredActorIds,
		},
		retries,
	);
	retries?.forEach(([builtinAction, params]) => {
		builtinAction.retryResolve(actorScope, nextState, params);
	});
	return nextState;
});
/** @line 2439 */
(function O(n, t, e, s, i, r) {
	let o = r ? [] : void 0,
		a = ge(n, t, e, s, { internalQueue: i, deferredActorIds: r }, o);
	return (
		o?.forEach(([u, h]) => {
			u.retryResolve(e, a, h);
		}),
		a
	);
});
/** @line 2439 */
(function t$(t, e, s, i, n, r) {
	let o = r ? [] : void 0,
		a = (function t(e, s, i, n, r, o) {
			let { machine: a } = e,
				u = e;
			for (let e of n) {
				var c;
				let n = "function" == typeof e,
					h = n ? e : ((c = "string" == typeof e ? e : e.type), a.implementations.actions[c]),
					l = { context: u.context, event: s, self: i.self, system: i.system },
					f =
						n || "string" == typeof e
							? void 0
							: "params" in e
								? "function" == typeof e.params
									? e.params({ context: u.context, event: s })
									: e.params
								: void 0;
				if (!h || !("resolve" in h)) {
					i.actionExecutor({
						type:
							"string" == typeof e ? e : "object" == typeof e ? e.type : e.name || "(anonymous)",
						info: l,
						params: f,
						exec: h,
					});
					continue;
				}
				let [d, p, y] = h.resolve(i, u, l, f, h, r);
				((u = d),
					"retryResolve" in h && o?.push([h, p]),
					"execute" in h &&
						i.actionExecutor({
							type: h.type,
							info: l,
							params: p,
							exec: h.execute.bind(null, i, p),
						}),
					y && (u = t(u, s, i, y, r, o)));
			}
			return u;
		})(t, e, s, i, { internalQueue: n, deferredActorIds: r }, o);
	return (
		o?.forEach(([t, e]) => {
			t.retryResolve(s, a, e);
		}),
		a
	);
});
/** @line 2450 */
(function macrostep(snapshot, event, actorScope, internalQueue) {
	let nextSnapshot = snapshot;
	const microsteps = [];
	function addMicrostep(step, event2, transitions) {
		actorScope.system._sendInspectionEvent({
			type: "@xstate.microstep",
			actorRef: actorScope.self,
			event: event2,
			snapshot: step[0],
			_transitions: transitions,
		});
		microsteps.push(step);
	}
	if (event.type === XSTATE_STOP) {
		nextSnapshot = cloneMachineSnapshot(stopChildren(nextSnapshot, event, actorScope), {
			status: "stopped",
		});
		addMicrostep([nextSnapshot, []], event, []);
		return {
			snapshot: nextSnapshot,
			microsteps,
		};
	}
	let nextEvent = event;
	if (nextEvent.type !== XSTATE_INIT) {
		const currentEvent = nextEvent;
		const isErr = isErrorActorEvent(currentEvent);
		const transitions = selectTransitions(currentEvent, nextSnapshot);
		if (isErr && !transitions.length) {
			nextSnapshot = cloneMachineSnapshot(stopChildren(nextSnapshot, currentEvent, actorScope), {
				status: "error",
				error: currentEvent.error,
			});
			addMicrostep([nextSnapshot, []], currentEvent, []);
			return {
				snapshot: nextSnapshot,
				microsteps,
			};
		}
		const step = microstep(
			transitions,
			snapshot,
			actorScope,
			nextEvent,
			false,
			// isInitial
			internalQueue,
		);
		nextSnapshot = step[0];
		addMicrostep(step, currentEvent, transitions);
	}
	let shouldSelectEventlessTransitions = true;
	const maxIterations = snapshot.machine.options?.maxIterations ?? Infinity;
	let iterationCount = 0;
	while (nextSnapshot.status === "active") {
		iterationCount++;
		if (iterationCount > maxIterations) {
			throw new Error(
				`Infinite loop detected: the machine has processed more than ${maxIterations} microsteps without reaching a stable state. This usually happens when there's a cycle of transitions (e.g., eventless transitions or raised events causing state A -> B -> C -> A).`,
			);
		}
		let enabledTransitions = shouldSelectEventlessTransitions
			? selectEventlessTransitions(nextSnapshot, nextEvent)
			: [];
		const previousState = enabledTransitions.length ? nextSnapshot : void 0;
		if (!enabledTransitions.length) {
			if (!internalQueue.length) {
				break;
			}
			nextEvent = internalQueue.shift();
			enabledTransitions = selectTransitions(nextEvent, nextSnapshot);
		}
		const step = microstep(
			enabledTransitions,
			nextSnapshot,
			actorScope,
			nextEvent,
			false,
			internalQueue,
		);
		nextSnapshot = step[0];
		shouldSelectEventlessTransitions = nextSnapshot !== previousState;
		addMicrostep(step, nextEvent, enabledTransitions);
	}
	if (nextSnapshot.status !== "active") {
		stopChildren(nextSnapshot, nextEvent, actorScope);
	}
	return {
		snapshot: nextSnapshot,
		microsteps,
	};
});
/** @line 2450 */
(function D(n, t, e, s) {
	let i = n,
		r = [];
	function o(f, c, d) {
		(e.system._sendInspectionEvent({
			type: "@xstate.microstep",
			actorRef: e.self,
			event: c,
			snapshot: f[0],
			_transitions: d,
		}),
			r.push(f));
	}
	if (t.type === T)
		return (
			(i = b(_t(i, t, e), { status: "stopped" })), o([i, []], t, []), { snapshot: i, microsteps: r }
		);
	let a = t;
	if (a.type !== Ut) {
		let f = a,
			c = Xe(f),
			d = Gt(f, i);
		if (c && !d.length)
			return (
				(i = b(_t(i, f, e), { status: "error", error: f.error })),
				o([i, []], f, []),
				{ snapshot: i, microsteps: r }
			);
		let l = wt(d, n, e, a, !1, s);
		((i = l[0]), o(l, f, d));
	}
	let u = !0,
		h = n.machine.options?.maxIterations ?? 1 / 0,
		p = 0;
	for (; i.status === "active";) {
		if ((p++, p > h))
			throw new Error(
				`Infinite loop detected: the machine has processed more than ${h} microsteps without reaching a stable state. This usually happens when there's a cycle of transitions (e.g., eventless transitions or raised events causing state A -> B -> C -> A).`,
			);
		let f = u ? gn(i, a) : [],
			c = f.length ? i : void 0;
		if (!f.length) {
			if (!s.length) break;
			((a = s.shift()), (f = Gt(a, i)));
		}
		let d = wt(f, i, e, a, !1, s);
		((i = d[0]), (u = i !== c), o(d, a, f));
	}
	return (i.status !== "active" && _t(i, a, e), { snapshot: i, microsteps: r });
});
/** @line 2450 */
(function tT(t, e, s, i) {
	let n = t,
		r = [];
	function o(t, e, i) {
		(s.system._sendInspectionEvent({
			type: "@xstate.microstep",
			actorRef: s.self,
			event: e,
			snapshot: t[0],
			_transitions: i,
		}),
			r.push(t));
	}
	if (e.type === u)
		return (
			o([(n = tV(tO(n, e, s), { status: "stopped" })), []], e, []), { snapshot: n, microsteps: r }
		);
	let c = e;
	if (c.type !== a) {
		let e = c,
			a = e.type.startsWith("xstate.error.actor"),
			u = tj(e, n);
		if (a && !u.length)
			return (
				o([(n = tV(tO(n, e, s), { status: "error", error: e.error })), []], e, []),
				{ snapshot: n, microsteps: r }
			);
		let h = tI(u, t, s, c, !1, i);
		((n = h[0]), o(h, e, u));
	}
	let h = !0,
		l = t.machine.options?.maxIterations ?? 1 / 0,
		f = 0;
	for (; "active" === n.status;) {
		if (++f > l)
			throw Error(
				`Infinite loop detected: the machine has processed more than ${l} microsteps without reaching a stable state. This usually happens when there's a cycle of transitions (e.g., eventless transitions or raised events causing state A -> B -> C -> A).`,
			);
		let t = h
				? (function (t, e) {
						let s = new Set();
						for (let i of t._nodes.filter(ts))
							t: for (let n of [i].concat(tn(i, void 0)))
								if (n.always) {
									for (let i of n.always)
										if (void 0 === i.guard || te(i.guard, t.context, e, t)) {
											s.add(i);
											break t;
										}
								}
						return t_(Array.from(s), new Set(t._nodes), t.historyValue);
					})(n, c)
				: [],
			e = t.length ? n : void 0;
		if (!t.length) {
			if (!i.length) break;
			t = tj((c = i.shift()), n);
		}
		let r = tI(t, n, s, c, !1, i);
		((h = (n = r[0]) !== e), o(r, c, t));
	}
	return ("active" !== n.status && tO(n, c, s), { snapshot: n, microsteps: r });
});
/** @line 2453 */
(function addMicrostep(step, event2, transitions) {
	actorScope.system._sendInspectionEvent({
		type: "@xstate.microstep",
		actorRef: actorScope.self,
		event: event2,
		snapshot: step[0],
		_transitions: transitions,
	});
	microsteps.push(step);
});
/** @line 2453 */
(function o(f, c, d) {
	(e.system._sendInspectionEvent({
		type: "@xstate.microstep",
		actorRef: e.self,
		event: c,
		snapshot: f[0],
		_transitions: d,
	}),
		r.push(f));
});
/** @line 2542 */
(function selectEventlessTransitions(nextState, event) {
	const enabledTransitionSet = /* @__PURE__ */ new Set();
	const atomicStates = nextState._nodes.filter(isAtomicStateNode);
	for (const stateNode of atomicStates) {
		loop: for (const s of [stateNode].concat(getProperAncestors(stateNode, void 0))) {
			if (!s.always) {
				continue;
			}
			for (const transition2 of s.always) {
				if (
					transition2.guard === void 0 ||
					evaluateGuard(transition2.guard, nextState.context, event, nextState)
				) {
					enabledTransitionSet.add(transition2);
					break loop;
				}
			}
		}
	}
	return removeConflictingTransitions(
		Array.from(enabledTransitionSet),
		new Set(nextState._nodes),
		nextState.historyValue,
	);
});
/** @line 2542 */
(function gn(n, t) {
	let e = new Set(),
		s = n._nodes.filter(G);
	for (let i of s)
		t: for (let r of [i].concat(C(i, void 0)))
			if (r.always) {
				for (let o of r.always)
					if (o.guard === void 0 || E(o.guard, n.context, t, n)) {
						e.add(o);
						break t;
					}
			}
	return le(Array.from(e), new Set(n._nodes), n.historyValue);
});
/** @line 2581 */
(function can(event) {
	const transitionData = this.machine.getTransitionData(this, event);
	return (
		!!transitionData?.length && // Check that at least one transition is not forbidden
		transitionData.some((t) => t.target !== void 0 || t.actions.length)
	);
});
/** @line 2581 */
(function (t) {
	let e = this.machine.getTransitionData(this, t);
	return !!e?.length && e.some((t) => void 0 !== t.target || t.actions.length);
});
/** @line 2604 */
(function getMeta() {
	return this._nodes.reduce((acc, stateNode) => {
		if (stateNode.meta !== void 0) {
			acc[stateNode.id] = stateNode.meta;
		}
		return acc;
	}, {});
});
/** @line 2604 */
(function () {
	return this._nodes.reduce((t, e) => (e.meta !== void 0 && (t[e.id] = e.meta), t), {});
});
/** @line 2604 */
(function () {
	return this._nodes.reduce((t, e) => (void 0 !== e.meta && (t[e.id] = e.meta), t), {});
});
/** @line 2612 */
(function createMachineSnapshot(config, machine) {
	return {
		status: config.status,
		output: config.output,
		error: config.error,
		machine,
		context: config.context,
		_nodes: config._nodes,
		value: getStateValue(machine.root, config._nodes),
		tags: new Set(config._nodes.flatMap((sn) => sn.tags)),
		children: config.children,
		historyValue: config.historyValue || {},
		matches: machineSnapshotMatches,
		hasTag: machineSnapshotHasTag,
		can: machineSnapshotCan,
		getMeta: machineSnapshotGetMeta,
		toJSON: machineSnapshotToJSON,
	};
});
/** @line 2637 */
(function serializeHistoryValue(historyValue) {
	if (typeof historyValue !== "object" || historyValue === null) {
		return {};
	}
	const result = {};
	for (const key in historyValue) {
		const value = historyValue[key];
		if (Array.isArray(value)) {
			result[key] = value.map((item) => ({
				id: item.id,
			}));
		}
	}
	return result;
});
/** @line 2637 */
(function xn(n) {
	if (typeof n != "object" || n === null) return {};
	let t = {};
	for (let e in n) {
		let s = n[e];
		Array.isArray(s) && (t[e] = s.map((i) => ({ id: i.id })));
	}
	return t;
});
/** @line 2652 */
(function getPersistedSnapshot(snapshot, options) {
	const {
		_nodes: nodes,
		tags,
		machine,
		children,
		context,
		can: can2,
		hasTag: hasTag2,
		matches: matches2,
		getMeta: getMeta2,
		toJSON: toJSON2,
		...jsonValues
	} = snapshot;
	const childrenJson = {};
	for (const id in children) {
		const child = children[id];
		childrenJson[id] = {
			snapshot: child.getPersistedSnapshot(options),
			src: child.src,
			systemId: child.systemId,
			syncSnapshot: child._syncSnapshot,
		};
	}
	const persisted = {
		...jsonValues,
		context: persistContext(context),
		children: childrenJson,
		historyValue: serializeHistoryValue(jsonValues.historyValue),
	};
	return persisted;
});
/** @line 2652 */
(function ve(n, t) {
	let {
			_nodes: e,
			tags: s,
			machine: i,
			children: r,
			context: o,
			can: a,
			hasTag: u,
			matches: h,
			getMeta: p,
			toJSON: f,
			...c
		} = n,
		d = {};
	for (let y in r) {
		let g = r[y];
		d[y] = {
			snapshot: g.getPersistedSnapshot(t),
			src: g.src,
			systemId: g.systemId,
			syncSnapshot: g._syncSnapshot,
		};
	}
	return { ...c, context: _e(o), children: d, historyValue: xn(c.historyValue) };
});
/** @line 2684 */
(function persistContext(contextPart) {
	let copy;
	for (const key in contextPart) {
		const value = contextPart[key];
		if (value && typeof value === "object") {
			if ("sessionId" in value && "send" in value && "ref" in value) {
				copy ??= Array.isArray(contextPart)
					? contextPart.slice()
					: {
							...contextPart,
						};
				copy[key] = {
					xstate$$type: $$ACTOR_TYPE,
					id: value.id,
				};
			} else {
				const result = persistContext(value);
				if (result !== value) {
					copy ??= Array.isArray(contextPart)
						? contextPart.slice()
						: {
								...contextPart,
							};
					copy[key] = result;
				}
			}
		}
	}
	return copy ?? contextPart;
});
/** @line 2684 */
(function _e(n) {
	let t;
	for (let e in n) {
		let s = n[e];
		if (s && typeof s == "object")
			if ("sessionId" in s && "send" in s && "ref" in s)
				((t ??= Array.isArray(n) ? n.slice() : { ...n }), (t[e] = { xstate$$type: ut, id: s.id }));
			else {
				let i = _e(s);
				i !== s && ((t ??= Array.isArray(n) ? n.slice() : { ...n }), (t[e] = i));
			}
	}
	return t ?? n;
});
/** @line 2711 */
(function resolveRaise(
	_,
	snapshot,
	args,
	actionParams,
	{ event: eventOrExpr, id, delay },
	{ internalQueue },
) {
	const delaysMap = snapshot.machine.implementations.delays;
	if (typeof eventOrExpr === "string") {
		throw new Error(
			// oxlint-disable-next-line typescript/restrict-template-expressions
			`Only event objects may be used with raise; use raise({ type: "${eventOrExpr}" }) instead`,
		);
	}
	const resolvedEvent =
		typeof eventOrExpr === "function" ? eventOrExpr(args, actionParams) : eventOrExpr;
	let resolvedDelay;
	if (typeof delay === "string") {
		const configDelay = delaysMap && delaysMap[delay];
		resolvedDelay =
			typeof configDelay === "function" ? configDelay(args, actionParams) : configDelay;
	} else {
		resolvedDelay = typeof delay === "function" ? delay(args, actionParams) : delay;
	}
	if (typeof resolvedDelay !== "number") {
		internalQueue.push(resolvedEvent);
	}
	return [
		snapshot,
		{
			event: resolvedEvent,
			id,
			delay: resolvedDelay,
		},
		void 0,
	];
});
/** @line 2711 */
(function wn(n, t, e, s, { event: i, id: r, delay: o }, { internalQueue: a }) {
	let u = t.machine.implementations.delays;
	if (typeof i == "string")
		throw new Error(
			`Only event objects may be used with raise; use raise({ type: "${i}" }) instead`,
		);
	let h = typeof i == "function" ? i(e, s) : i,
		p;
	if (typeof o == "string") {
		let f = u && u[o];
		p = typeof f == "function" ? f(e, s) : f;
	} else p = typeof o == "function" ? o(e, s) : o;
	return (typeof p != "number" && a.push(h), [t, { event: h, id: r, delay: p }, void 0]);
});
/** @line 2711 */
(function tJ(t, e, s, i, { event: n, id: r, delay: o }, { internalQueue: a }) {
	let u,
		c = e.machine.implementations.delays;
	if ("string" == typeof n)
		throw Error(`Only event objects may be used with raise; use raise({ type: "${n}" }) instead`);
	let h = "function" == typeof n ? n(s, i) : n;
	if ("string" == typeof o) {
		let t = c && c[o];
		u = "function" == typeof t ? t(s, i) : t;
	} else u = "function" == typeof o ? o(s, i) : o;
	return ("number" != typeof u && a.push(h), [e, { event: h, id: r, delay: u }, void 0]);
});
/** @line 2741 */
(function executeRaise(actorScope, params) {
	const { event, delay, id } = params;
	if (typeof delay === "number") {
		actorScope.defer(() => {
			const self2 = actorScope.self;
			actorScope.system.scheduler.schedule(self2, self2, event, delay, id);
		});
		return;
	}
});
/** @line 2741 */
(function En(n, t) {
	let { event: e, delay: s, id: i } = t;
	if (typeof s == "number") {
		n.defer(() => {
			let r = n.self;
			n.system.scheduler.schedule(r, r, e, s, i);
		});
		return;
	}
});
/** @line 2741 */
(function tB(t, e) {
	let { event: s, delay: i, id: n } = e;
	if ("number" == typeof i)
		return void t.defer(() => {
			let e = t.self;
			t.system.scheduler.schedule(e, e, s, i, n);
		});
});
/** @line 2761 */
(function raise(eventOrExpr, options) {
	function raise2(_args, _params) {}
	raise2.type = "xstate.raise";
	raise2.event = eventOrExpr;
	raise2.id = options?.id;
	raise2.delay = options?.delay;
	raise2.resolve = resolveRaise;
	raise2.execute = executeRaise;
	return raise2;
});
/** @line 2761 */
(function L(n, t) {
	function e(s, i) {}
	return (
		(e.type = "xstate.raise"),
		(e.event = n),
		(e.id = t?.id),
		(e.delay = t?.delay),
		(e.resolve = wn),
		(e.execute = En),
		e
	);
});
/**
 * @package xstate
 * @version 5.33.5
 * @source https://unpkg.com/xstate@5.33.5/dist/xstate-actors.esm.js
 * @license MIT
 */
/** @line 137 */
(function fromTransition(transition2, initialContext) {
	return {
		config: transition2,
		transition: (snapshot, event, actorScope) => {
			return {
				...snapshot,
				context: transition2(snapshot.context, event, actorScope),
			};
		},
		getInitialSnapshot: (_, input) => {
			return {
				status: "active",
				output: void 0,
				error: void 0,
				context:
					typeof initialContext === "function"
						? initialContext({
								input,
							})
						: initialContext,
			};
		},
		getPersistedSnapshot: (snapshot) => snapshot,
		restoreSnapshot: (snapshot) => snapshot,
	};
});
/** @line 137 */
(function Lt(n, t) {
	return {
		config: n,
		transition: (e, s, i) => ({ ...e, context: n(e.context, s, i) }),
		getInitialSnapshot: (e, s) => ({
			status: "active",
			output: void 0,
			error: void 0,
			context: typeof t == "function" ? t({ input: s }) : t,
		}),
		getPersistedSnapshot: (e) => e,
		restoreSnapshot: (e) => e,
	};
});
/** @line 137 */
(function tz(t, e) {
	return {
		config: t,
		transition: (e, s, i) => ({ ...e, context: t(e.context, s, i) }),
		getInitialSnapshot: (t, s) => ({
			status: "active",
			output: void 0,
			error: void 0,
			context: "function" == typeof e ? e({ input: s }) : e,
		}),
		getPersistedSnapshot: (t) => t,
		restoreSnapshot: (t) => t,
	};
});
/** @line 264 */
(function fromCallback(callback) {
	const logic = {
		config: callback,
		start: (state, actorScope) => {
			const { self: self2, system, emit: emit2 } = actorScope;
			const callbackState = {
				receivers: void 0,
				dispose: void 0,
			};
			instanceStates.set(self2, callbackState);
			callbackState.dispose = callback({
				input: state.input,
				system,
				self: self2,
				sendBack: (event) => {
					if (self2.getSnapshot().status === "stopped") {
						return;
					}
					if (self2._parent) {
						system._relay(self2, self2._parent, event);
					}
				},
				receive: (listener) => {
					callbackState.receivers ??= /* @__PURE__ */ new Set();
					callbackState.receivers.add(listener);
				},
				emit: emit2,
			});
		},
		transition: (state, event, actorScope) => {
			const callbackState = instanceStates.get(actorScope.self);
			if (event.type === XSTATE_STOP) {
				state = {
					...state,
					status: "stopped",
					error: void 0,
				};
				instanceStates.delete(actorScope.self);
				callbackState.receivers?.clear();
				callbackState.dispose?.();
				return state;
			}
			callbackState.receivers?.forEach((receiver) => receiver(event));
			return state;
		},
		getInitialSnapshot: (_, input) => {
			return {
				status: "active",
				output: void 0,
				error: void 0,
				input,
			};
		},
		getPersistedSnapshot: (snapshot) => snapshot,
		restoreSnapshot: (snapshot) => snapshot,
	};
	return logic;
});
/** @line 264 */
(function we(n) {
	return {
		config: n,
		start: (e, s) => {
			let { self: i, system: r, emit: o } = s,
				a = { receivers: void 0, dispose: void 0 };
			(Dt.set(i, a),
				(a.dispose = n({
					input: e.input,
					system: r,
					self: i,
					sendBack: (u) => {
						i.getSnapshot().status !== "stopped" && i._parent && r._relay(i, i._parent, u);
					},
					receive: (u) => {
						((a.receivers ??= new Set()), a.receivers.add(u));
					},
					emit: o,
				})));
		},
		transition: (e, s, i) => {
			let r = Dt.get(i.self);
			return s.type === T
				? ((e = { ...e, status: "stopped", error: void 0 }),
					Dt.delete(i.self),
					r.receivers?.clear(),
					r.dispose?.(),
					e)
				: (r.receivers?.forEach((o) => o(s)), e);
		},
		getInitialSnapshot: (e, s) => ({ status: "active", output: void 0, error: void 0, input: s }),
		getPersistedSnapshot: (e) => e,
		restoreSnapshot: (e) => e,
	};
});
/** @line 264 */
(function tq(t) {
	return {
		config: t,
		start: (e, s) => {
			let { self: i, system: n, emit: r } = s,
				o = { receivers: void 0, dispose: void 0 };
			(tW.set(i, o),
				(o.dispose = t({
					input: e.input,
					system: n,
					self: i,
					sendBack: (t) => {
						"stopped" !== i.getSnapshot().status && i._parent && n._relay(i, i._parent, t);
					},
					receive: (t) => {
						((o.receivers ??= new Set()), o.receivers.add(t));
					},
					emit: r,
				})));
		},
		transition: (t, e, s) => {
			let i = tW.get(s.self);
			return (
				e.type === u
					? ((t = { ...t, status: "stopped", error: void 0 }),
						tW.delete(s.self),
						i.receivers?.clear(),
						i.dispose?.())
					: i.receivers?.forEach((t) => t(e)),
				t
			);
		},
		getInitialSnapshot: (t, e) => ({ status: "active", output: void 0, error: void 0, input: e }),
		getPersistedSnapshot: (t) => t,
		restoreSnapshot: (t) => t,
	};
});
/** @line 267 */
(state, actorScope) => {
	const { self: self2, system, emit: emit2 } = actorScope;
	const callbackState = {
		receivers: void 0,
		dispose: void 0,
	};
	instanceStates.set(self2, callbackState);
	callbackState.dispose = callback({
		input: state.input,
		system,
		self: self2,
		sendBack: (event) => {
			if (self2.getSnapshot().status === "stopped") {
				return;
			}
			if (self2._parent) {
				system._relay(self2, self2._parent, event);
			}
		},
		receive: (listener) => {
			callbackState.receivers ??= /* @__PURE__ */ new Set();
			callbackState.receivers.add(listener);
		},
		emit: emit2,
	});
};
/** @line 267 */
(e, s) => {
	let { self: i, system: r, emit: o } = s,
		a = { receivers: void 0, dispose: void 0 };
	(Dt.set(i, a),
		(a.dispose = n({
			input: e.input,
			system: r,
			self: i,
			sendBack: (u) => {
				i.getSnapshot().status !== "stopped" && i._parent && r._relay(i, i._parent, u);
			},
			receive: (u) => {
				((a.receivers ??= new Set()), a.receivers.add(u));
			},
			emit: o,
		})));
};
/** @line 267 */
(e, s) => {
	let { self: i, system: n, emit: r } = s,
		o = { receivers: void 0, dispose: void 0 };
	(tW.set(i, o),
		(o.dispose = t({
			input: e.input,
			system: n,
			self: i,
			sendBack: (t) => {
				"stopped" !== i.getSnapshot().status && i._parent && n._relay(i, i._parent, t);
			},
			receive: (t) => {
				((o.receivers ??= new Set()), o.receivers.add(t));
			},
			emit: r,
		})));
};
/** @line 297 */
(state, event, actorScope) => {
	const callbackState = instanceStates.get(actorScope.self);
	if (event.type === XSTATE_STOP) {
		state = {
			...state,
			status: "stopped",
			error: void 0,
		};
		instanceStates.delete(actorScope.self);
		callbackState.receivers?.clear();
		callbackState.dispose?.();
		return state;
	}
	callbackState.receivers?.forEach((receiver) => receiver(event));
	return state;
};
/** @line 297 */
(e, s, i) => {
	let r = Dt.get(i.self);
	return s.type === T
		? ((e = { ...e, status: "stopped", error: void 0 }),
			Dt.delete(i.self),
			r.receivers?.clear(),
			r.dispose?.(),
			e)
		: (r.receivers?.forEach((o) => o(s)), e);
};
/** @line 297 */
(t, e, s) => {
	let i = tW.get(s.self);
	return (
		e.type === u
			? ((t = { ...t, status: "stopped", error: void 0 }),
				tW.delete(s.self),
				i.receivers?.clear(),
				i.dispose?.())
			: i.receivers?.forEach((t) => t(e)),
		t
	);
};
/** @line 408 */
(function fromObservable(observableCreator) {
	const logic = {
		config: observableCreator,
		transition: (snapshot, event) => {
			if (snapshot.status !== "active") {
				return snapshot;
			}
			switch (event.type) {
				case XSTATE_OBSERVABLE_NEXT: {
					const newSnapshot = {
						...snapshot,
						context: event.data,
					};
					return newSnapshot;
				}
				case XSTATE_OBSERVABLE_ERROR:
					return {
						...snapshot,
						status: "error",
						error: event.data,
						input: void 0,
						_subscription: void 0,
					};
				case XSTATE_OBSERVABLE_COMPLETE:
					return {
						...snapshot,
						status: "done",
						input: void 0,
						_subscription: void 0,
					};
				case XSTATE_STOP:
					snapshot._subscription.unsubscribe();
					return {
						...snapshot,
						status: "stopped",
						input: void 0,
						_subscription: void 0,
					};
				default:
					return snapshot;
			}
		},
		getInitialSnapshot: (_, input) => {
			return {
				status: "active",
				output: void 0,
				error: void 0,
				context: void 0,
				input,
				_subscription: void 0,
			};
		},
		start: (state, { self: self2, system, emit: emit2 }) => {
			if (state.status === "done") {
				return;
			}
			state._subscription = observableCreator({
				input: state.input,
				system,
				self: self2,
				emit: emit2,
			}).subscribe({
				next: (value) => {
					system._relay(self2, self2, {
						type: XSTATE_OBSERVABLE_NEXT,
						data: value,
					});
				},
				error: (err) => {
					system._relay(self2, self2, {
						type: XSTATE_OBSERVABLE_ERROR,
						data: err,
					});
				},
				complete: () => {
					system._relay(self2, self2, {
						type: XSTATE_OBSERVABLE_COMPLETE,
					});
				},
			});
		},
		getPersistedSnapshot: ({ _subscription, ...state }) => state,
		restoreSnapshot: (state) => ({
			...state,
			_subscription: void 0,
		}),
	};
	return logic;
});
/** @line 408 */
(function Ee(n) {
	return {
		config: n,
		transition: (e, s) => {
			if (e.status !== "active") return e;
			switch (s.type) {
				case Se:
					return { ...e, context: s.data };
				case lt:
					return { ...e, status: "error", error: s.data, input: void 0, _subscription: void 0 };
				case pt:
					return { ...e, status: "done", input: void 0, _subscription: void 0 };
				case T:
					return (
						e._subscription.unsubscribe(),
						{ ...e, status: "stopped", input: void 0, _subscription: void 0 }
					);
				default:
					return e;
			}
		},
		getInitialSnapshot: (e, s) => ({
			status: "active",
			output: void 0,
			error: void 0,
			context: void 0,
			input: s,
			_subscription: void 0,
		}),
		start: (e, { self: s, system: i, emit: r }) => {
			e.status !== "done" &&
				(e._subscription = n({ input: e.input, system: i, self: s, emit: r }).subscribe({
					next: (o) => {
						i._relay(s, s, { type: Se, data: o });
					},
					error: (o) => {
						i._relay(s, s, { type: lt, data: o });
					},
					complete: () => {
						i._relay(s, s, { type: pt });
					},
				}));
		},
		getPersistedSnapshot: ({ _subscription: e, ...s }) => s,
		restoreSnapshot: (e) => ({ ...e, _subscription: void 0 }),
	};
});
/** @line 408 */
(function tH(t) {
	return {
		config: t,
		transition: (t, e) => {
			if ("active" !== t.status) return t;
			switch (e.type) {
				case tU:
					return { ...t, context: e.data };
				case tF:
					return { ...t, status: "error", error: e.data, input: void 0, _subscription: void 0 };
				case tG:
					return { ...t, status: "done", input: void 0, _subscription: void 0 };
				case u:
					return (
						t._subscription.unsubscribe(),
						{ ...t, status: "stopped", input: void 0, _subscription: void 0 }
					);
				default:
					return t;
			}
		},
		getInitialSnapshot: (t, e) => ({
			status: "active",
			output: void 0,
			error: void 0,
			context: void 0,
			input: e,
			_subscription: void 0,
		}),
		start: (e, { self: s, system: i, emit: n }) => {
			"done" !== e.status &&
				(e._subscription = t({ input: e.input, system: i, self: s, emit: n }).subscribe({
					next: (t) => {
						i._relay(s, s, { type: tU, data: t });
					},
					error: (t) => {
						i._relay(s, s, { type: tF, data: t });
					},
					complete: () => {
						i._relay(s, s, { type: tG });
					},
				}));
		},
		getPersistedSnapshot: ({ _subscription: t, ...e }) => e,
		restoreSnapshot: (t) => ({ ...t, _subscription: void 0 }),
	};
});
/** @line 412 */
(snapshot, event) => {
	if (snapshot.status !== "active") {
		return snapshot;
	}
	switch (event.type) {
		case XSTATE_OBSERVABLE_NEXT: {
			const newSnapshot = {
				...snapshot,
				context: event.data,
			};
			return newSnapshot;
		}
		case XSTATE_OBSERVABLE_ERROR:
			return {
				...snapshot,
				status: "error",
				error: event.data,
				input: void 0,
				_subscription: void 0,
			};
		case XSTATE_OBSERVABLE_COMPLETE:
			return {
				...snapshot,
				status: "done",
				input: void 0,
				_subscription: void 0,
			};
		case XSTATE_STOP:
			snapshot._subscription.unsubscribe();
			return {
				...snapshot,
				status: "stopped",
				input: void 0,
				_subscription: void 0,
			};
		default:
			return snapshot;
	}
};
/** @line 412 */
(e, s) => {
	if (e.status !== "active") return e;
	switch (s.type) {
		case Se:
			return { ...e, context: s.data };
		case lt:
			return { ...e, status: "error", error: s.data, input: void 0, _subscription: void 0 };
		case pt:
			return { ...e, status: "done", input: void 0, _subscription: void 0 };
		case T:
			return (
				e._subscription.unsubscribe(),
				{ ...e, status: "stopped", input: void 0, _subscription: void 0 }
			);
		default:
			return e;
	}
};
/** @line 412 */
(t, e) => {
	if ("active" !== t.status) return t;
	switch (e.type) {
		case tU:
			return { ...t, context: e.data };
		case tF:
			return { ...t, status: "error", error: e.data, input: void 0, _subscription: void 0 };
		case tG:
			return { ...t, status: "done", input: void 0, _subscription: void 0 };
		case u:
			return (
				t._subscription.unsubscribe(),
				{ ...t, status: "stopped", input: void 0, _subscription: void 0 }
			);
		default:
			return t;
	}
};
/** @line 462 */
(state, { self: self2, system, emit: emit2 }) => {
	if (state.status === "done") {
		return;
	}
	state._subscription = observableCreator({
		input: state.input,
		system,
		self: self2,
		emit: emit2,
	}).subscribe({
		next: (value) => {
			system._relay(self2, self2, {
				type: XSTATE_OBSERVABLE_NEXT,
				data: value,
			});
		},
		error: (err) => {
			system._relay(self2, self2, {
				type: XSTATE_OBSERVABLE_ERROR,
				data: err,
			});
		},
		complete: () => {
			system._relay(self2, self2, {
				type: XSTATE_OBSERVABLE_COMPLETE,
			});
		},
	});
};
/** @line 462 */
(e, { self: s, system: i, emit: r }) => {
	e.status !== "done" &&
		(e._subscription = n({ input: e.input, system: i, self: s, emit: r }).subscribe({
			next: (o) => {
				i._relay(s, s, { type: Se, data: o });
			},
			error: (o) => {
				i._relay(s, s, { type: lt, data: o });
			},
			complete: () => {
				i._relay(s, s, { type: pt });
			},
		}));
};
/** @line 462 */
(e, { self: s, system: i, emit: n }) => {
	"done" !== e.status &&
		(e._subscription = t({ input: e.input, system: i, self: s, emit: n }).subscribe({
			next: (t) => {
				i._relay(s, s, { type: tU, data: t });
			},
			error: (t) => {
				i._relay(s, s, { type: tF, data: t });
			},
			complete: () => {
				i._relay(s, s, { type: tG });
			},
		}));
};
/** @line 559 */
(function fromEventObservable(lazyObservable) {
	const logic = {
		config: lazyObservable,
		transition: (state, event) => {
			if (state.status !== "active") {
				return state;
			}
			switch (event.type) {
				case XSTATE_OBSERVABLE_ERROR:
					return {
						...state,
						status: "error",
						error: event.data,
						input: void 0,
						_subscription: void 0,
					};
				case XSTATE_OBSERVABLE_COMPLETE:
					return {
						...state,
						status: "done",
						input: void 0,
						_subscription: void 0,
					};
				case XSTATE_STOP:
					state._subscription.unsubscribe();
					return {
						...state,
						status: "stopped",
						input: void 0,
						_subscription: void 0,
					};
				default:
					return state;
			}
		},
		getInitialSnapshot: (_, input) => {
			return {
				status: "active",
				output: void 0,
				error: void 0,
				context: void 0,
				input,
				_subscription: void 0,
			};
		},
		start: (state, { self: self2, system, emit: emit2 }) => {
			if (state.status === "done") {
				return;
			}
			state._subscription = lazyObservable({
				input: state.input,
				system,
				self: self2,
				emit: emit2,
			}).subscribe({
				next: (value) => {
					if (self2._parent) {
						system._relay(self2, self2._parent, value);
					}
				},
				error: (err) => {
					system._relay(self2, self2, {
						type: XSTATE_OBSERVABLE_ERROR,
						data: err,
					});
				},
				complete: () => {
					system._relay(self2, self2, {
						type: XSTATE_OBSERVABLE_COMPLETE,
					});
				},
			});
		},
		getPersistedSnapshot: ({ _subscription, ...snapshot }) => snapshot,
		restoreSnapshot: (snapshot) => ({
			...snapshot,
			_subscription: void 0,
		}),
	};
	return logic;
});
/** @line 559 */
(function Te(n) {
	return {
		config: n,
		transition: (e, s) => {
			if (e.status !== "active") return e;
			switch (s.type) {
				case lt:
					return { ...e, status: "error", error: s.data, input: void 0, _subscription: void 0 };
				case pt:
					return { ...e, status: "done", input: void 0, _subscription: void 0 };
				case T:
					return (
						e._subscription.unsubscribe(),
						{ ...e, status: "stopped", input: void 0, _subscription: void 0 }
					);
				default:
					return e;
			}
		},
		getInitialSnapshot: (e, s) => ({
			status: "active",
			output: void 0,
			error: void 0,
			context: void 0,
			input: s,
			_subscription: void 0,
		}),
		start: (e, { self: s, system: i, emit: r }) => {
			e.status !== "done" &&
				(e._subscription = n({ input: e.input, system: i, self: s, emit: r }).subscribe({
					next: (o) => {
						s._parent && i._relay(s, s._parent, o);
					},
					error: (o) => {
						i._relay(s, s, { type: lt, data: o });
					},
					complete: () => {
						i._relay(s, s, { type: pt });
					},
				}));
		},
		getPersistedSnapshot: ({ _subscription: e, ...s }) => s,
		restoreSnapshot: (e) => ({ ...e, _subscription: void 0 }),
	};
});
/** @line 559 */
(function tK(t) {
	return {
		config: t,
		transition: (t, e) => {
			if ("active" !== t.status) return t;
			switch (e.type) {
				case tF:
					return { ...t, status: "error", error: e.data, input: void 0, _subscription: void 0 };
				case tG:
					return { ...t, status: "done", input: void 0, _subscription: void 0 };
				case u:
					return (
						t._subscription.unsubscribe(),
						{ ...t, status: "stopped", input: void 0, _subscription: void 0 }
					);
				default:
					return t;
			}
		},
		getInitialSnapshot: (t, e) => ({
			status: "active",
			output: void 0,
			error: void 0,
			context: void 0,
			input: e,
			_subscription: void 0,
		}),
		start: (e, { self: s, system: i, emit: n }) => {
			"done" !== e.status &&
				(e._subscription = t({ input: e.input, system: i, self: s, emit: n }).subscribe({
					next: (t) => {
						s._parent && i._relay(s, s._parent, t);
					},
					error: (t) => {
						i._relay(s, s, { type: tF, data: t });
					},
					complete: () => {
						i._relay(s, s, { type: tG });
					},
				}));
		},
		getPersistedSnapshot: ({ _subscription: t, ...e }) => e,
		restoreSnapshot: (t) => ({ ...t, _subscription: void 0 }),
	};
});
/** @line 563 */
(state, event) => {
	if (state.status !== "active") {
		return state;
	}
	switch (event.type) {
		case XSTATE_OBSERVABLE_ERROR:
			return {
				...state,
				status: "error",
				error: event.data,
				input: void 0,
				_subscription: void 0,
			};
		case XSTATE_OBSERVABLE_COMPLETE:
			return {
				...state,
				status: "done",
				input: void 0,
				_subscription: void 0,
			};
		case XSTATE_STOP:
			state._subscription.unsubscribe();
			return {
				...state,
				status: "stopped",
				input: void 0,
				_subscription: void 0,
			};
		default:
			return state;
	}
};
/** @line 563 */
(e, s) => {
	if (e.status !== "active") return e;
	switch (s.type) {
		case lt:
			return { ...e, status: "error", error: s.data, input: void 0, _subscription: void 0 };
		case pt:
			return { ...e, status: "done", input: void 0, _subscription: void 0 };
		case T:
			return (
				e._subscription.unsubscribe(),
				{ ...e, status: "stopped", input: void 0, _subscription: void 0 }
			);
		default:
			return e;
	}
};
/** @line 563 */
(t, e) => {
	if ("active" !== t.status) return t;
	switch (e.type) {
		case tF:
			return { ...t, status: "error", error: e.data, input: void 0, _subscription: void 0 };
		case tG:
			return { ...t, status: "done", input: void 0, _subscription: void 0 };
		case u:
			return (
				t._subscription.unsubscribe(),
				{ ...t, status: "stopped", input: void 0, _subscription: void 0 }
			);
		default:
			return t;
	}
};
/** @line 605 */
(state, { self: self2, system, emit: emit2 }) => {
	if (state.status === "done") {
		return;
	}
	state._subscription = lazyObservable({
		input: state.input,
		system,
		self: self2,
		emit: emit2,
	}).subscribe({
		next: (value) => {
			if (self2._parent) {
				system._relay(self2, self2._parent, value);
			}
		},
		error: (err) => {
			system._relay(self2, self2, {
				type: XSTATE_OBSERVABLE_ERROR,
				data: err,
			});
		},
		complete: () => {
			system._relay(self2, self2, {
				type: XSTATE_OBSERVABLE_COMPLETE,
			});
		},
	});
};
/** @line 605 */
(e, { self: s, system: i, emit: r }) => {
	e.status !== "done" &&
		(e._subscription = n({ input: e.input, system: i, self: s, emit: r }).subscribe({
			next: (o) => {
				s._parent && i._relay(s, s._parent, o);
			},
			error: (o) => {
				i._relay(s, s, { type: lt, data: o });
			},
			complete: () => {
				i._relay(s, s, { type: pt });
			},
		}));
};
/** @line 605 */
(e, { self: s, system: i, emit: n }) => {
	"done" !== e.status &&
		(e._subscription = t({ input: e.input, system: i, self: s, emit: n }).subscribe({
			next: (t) => {
				s._parent && i._relay(s, s._parent, t);
			},
			error: (t) => {
				i._relay(s, s, { type: tF, data: t });
			},
			complete: () => {
				i._relay(s, s, { type: tG });
			},
		}));
};
/** @line 739 */
(function fromPromise(promiseCreator) {
	const logic = {
		config: promiseCreator,
		transition: (state, event, scope) => {
			if (state.status !== "active") {
				return state;
			}
			switch (event.type) {
				case XSTATE_PROMISE_RESOLVE: {
					const resolvedValue = event.data;
					return {
						...state,
						status: "done",
						output: resolvedValue,
						input: void 0,
					};
				}
				case XSTATE_PROMISE_REJECT:
					return {
						...state,
						status: "error",
						error: event.data,
						input: void 0,
					};
				case XSTATE_STOP: {
					controllerMap.get(scope.self)?.abort();
					controllerMap.delete(scope.self);
					return {
						...state,
						status: "stopped",
						input: void 0,
					};
				}
				default:
					return state;
			}
		},
		start: (state, { self: self2, system, emit: emit2 }) => {
			if (state.status !== "active") {
				return;
			}
			const controller = new AbortController();
			controllerMap.set(self2, controller);
			const resolvedPromise = Promise.resolve(
				promiseCreator({
					input: state.input,
					system,
					self: self2,
					signal: controller.signal,
					emit: emit2,
				}),
			);
			resolvedPromise.then(
				(response) => {
					if (self2.getSnapshot().status !== "active") {
						return;
					}
					controllerMap.delete(self2);
					system._relay(self2, self2, {
						type: XSTATE_PROMISE_RESOLVE,
						data: response,
					});
				},
				(errorData) => {
					if (self2.getSnapshot().status !== "active") {
						return;
					}
					controllerMap.delete(self2);
					system._relay(self2, self2, {
						type: XSTATE_PROMISE_REJECT,
						data: errorData,
					});
				},
			);
		},
		getInitialSnapshot: (_, input) => {
			return {
				status: "active",
				output: void 0,
				error: void 0,
				input,
			};
		},
		getPersistedSnapshot: (snapshot) => snapshot,
		restoreSnapshot: (snapshot) => snapshot,
	};
	return logic;
});
/** @line 739 */
(function Ie(n) {
	return {
		config: n,
		transition: (e, s, i) => {
			if (e.status !== "active") return e;
			switch (s.type) {
				case be: {
					let r = s.data;
					return { ...e, status: "done", output: r, input: void 0 };
				}
				case xe:
					return { ...e, status: "error", error: s.data, input: void 0 };
				case T:
					return (
						nt.get(i.self)?.abort(), nt.delete(i.self), { ...e, status: "stopped", input: void 0 }
					);
				default:
					return e;
			}
		},
		start: (e, { self: s, system: i, emit: r }) => {
			if (e.status !== "active") return;
			let o = new AbortController();
			(nt.set(s, o),
				Promise.resolve(n({ input: e.input, system: i, self: s, signal: o.signal, emit: r })).then(
					(u) => {
						s.getSnapshot().status === "active" &&
							(nt.delete(s), i._relay(s, s, { type: be, data: u }));
					},
					(u) => {
						s.getSnapshot().status === "active" &&
							(nt.delete(s), i._relay(s, s, { type: xe, data: u }));
					},
				));
		},
		getInitialSnapshot: (e, s) => ({ status: "active", output: void 0, error: void 0, input: s }),
		getPersistedSnapshot: (e) => e,
		restoreSnapshot: (e) => e,
	};
});
/** @line 739 */
(function tZ(t) {
	return {
		config: t,
		transition: (t, e, s) => {
			if ("active" !== t.status) return t;
			switch (e.type) {
				case tQ: {
					let s = e.data;
					return { ...t, status: "done", output: s, input: void 0 };
				}
				case tX:
					return { ...t, status: "error", error: e.data, input: void 0 };
				case u:
					return (
						tY.get(s.self)?.abort(), tY.delete(s.self), { ...t, status: "stopped", input: void 0 }
					);
				default:
					return t;
			}
		},
		start: (e, { self: s, system: i, emit: n }) => {
			if ("active" !== e.status) return;
			let r = new AbortController();
			(tY.set(s, r),
				Promise.resolve(t({ input: e.input, system: i, self: s, signal: r.signal, emit: n })).then(
					(t) => {
						"active" === s.getSnapshot().status &&
							(tY.delete(s), i._relay(s, s, { type: tQ, data: t }));
					},
					(t) => {
						"active" === s.getSnapshot().status &&
							(tY.delete(s), i._relay(s, s, { type: tX, data: t }));
					},
				));
		},
		getInitialSnapshot: (t, e) => ({ status: "active", output: void 0, error: void 0, input: e }),
		getPersistedSnapshot: (t) => t,
		restoreSnapshot: (t) => t,
	};
});
/** @line 742 */
(state, event, scope) => {
	if (state.status !== "active") {
		return state;
	}
	switch (event.type) {
		case XSTATE_PROMISE_RESOLVE: {
			const resolvedValue = event.data;
			return {
				...state,
				status: "done",
				output: resolvedValue,
				input: void 0,
			};
		}
		case XSTATE_PROMISE_REJECT:
			return {
				...state,
				status: "error",
				error: event.data,
				input: void 0,
			};
		case XSTATE_STOP: {
			controllerMap.get(scope.self)?.abort();
			controllerMap.delete(scope.self);
			return {
				...state,
				status: "stopped",
				input: void 0,
			};
		}
		default:
			return state;
	}
};
/** @line 742 */
(e, s, i) => {
	if (e.status !== "active") return e;
	switch (s.type) {
		case be: {
			let r = s.data;
			return { ...e, status: "done", output: r, input: void 0 };
		}
		case xe:
			return { ...e, status: "error", error: s.data, input: void 0 };
		case T:
			return (
				nt.get(i.self)?.abort(), nt.delete(i.self), { ...e, status: "stopped", input: void 0 }
			);
		default:
			return e;
	}
};
/** @line 742 */
(t, e, s) => {
	if ("active" !== t.status) return t;
	switch (e.type) {
		case tQ: {
			let s = e.data;
			return { ...t, status: "done", output: s, input: void 0 };
		}
		case tX:
			return { ...t, status: "error", error: e.data, input: void 0 };
		case u:
			return (
				tY.get(s.self)?.abort(), tY.delete(s.self), { ...t, status: "stopped", input: void 0 }
			);
		default:
			return t;
	}
};
/** @line 778 */
(state, { self: self2, system, emit: emit2 }) => {
	if (state.status !== "active") {
		return;
	}
	const controller = new AbortController();
	controllerMap.set(self2, controller);
	const resolvedPromise = Promise.resolve(
		promiseCreator({
			input: state.input,
			system,
			self: self2,
			signal: controller.signal,
			emit: emit2,
		}),
	);
	resolvedPromise.then(
		(response) => {
			if (self2.getSnapshot().status !== "active") {
				return;
			}
			controllerMap.delete(self2);
			system._relay(self2, self2, {
				type: XSTATE_PROMISE_RESOLVE,
				data: response,
			});
		},
		(errorData) => {
			if (self2.getSnapshot().status !== "active") {
				return;
			}
			controllerMap.delete(self2);
			system._relay(self2, self2, {
				type: XSTATE_PROMISE_REJECT,
				data: errorData,
			});
		},
	);
};
/** @line 778 */
(e, { self: s, system: i, emit: r }) => {
	if (e.status !== "active") return;
	let o = new AbortController();
	(nt.set(s, o),
		Promise.resolve(n({ input: e.input, system: i, self: s, signal: o.signal, emit: r })).then(
			(u) => {
				s.getSnapshot().status === "active" &&
					(nt.delete(s), i._relay(s, s, { type: be, data: u }));
			},
			(u) => {
				s.getSnapshot().status === "active" &&
					(nt.delete(s), i._relay(s, s, { type: xe, data: u }));
			},
		));
};
/** @line 778 */
(e, { self: s, system: i, emit: n }) => {
	if ("active" !== e.status) return;
	let r = new AbortController();
	(tY.set(s, r),
		Promise.resolve(t({ input: e.input, system: i, self: s, signal: r.signal, emit: n })).then(
			(t) => {
				"active" === s.getSnapshot().status &&
					(tY.delete(s), i._relay(s, s, { type: tQ, data: t }));
			},
			(t) => {
				"active" === s.getSnapshot().status &&
					(tY.delete(s), i._relay(s, s, { type: tX, data: t }));
			},
		));
};
/** @line 797 */
(response) => {
	if (self2.getSnapshot().status !== "active") {
		return;
	}
	controllerMap.delete(self2);
	system._relay(self2, self2, {
		type: XSTATE_PROMISE_RESOLVE,
		data: response,
	});
};
/** @line 797 */
(u) => {
	s.getSnapshot().status === "active" && (nt.delete(s), i._relay(s, s, { type: be, data: u }));
};
/** @line 797 */
(t) => {
	"active" === s.getSnapshot().status && (tY.delete(s), i._relay(s, s, { type: tQ, data: t }));
};
/**
 * @package xstate
 * @version 5.33.5
 * @source https://unpkg.com/xstate@5.33.5/dist/xstate-dev.esm.js
 * @license MIT
 */
/** @line 2 */
(function getGlobal() {
	if (typeof globalThis !== "undefined") {
		return globalThis;
	}
	if (typeof self !== "undefined") {
		return self;
	}
	if (typeof window !== "undefined") {
		return window;
	}
	if (typeof global !== "undefined") {
		return global;
	}
});
/** @line 2 */
(function De() {
	if (typeof globalThis < "u") return globalThis;
	if (typeof self < "u") return self;
	if (typeof window < "u") return window;
	if (typeof global < "u") return global;
});
/** @line 32 */
(t) => {
	if ("u" < typeof window) return;
	let e = (function () {
		let t =
			"u" > typeof globalThis
				? globalThis
				: "u" > typeof self
					? self
					: "u" > typeof window
						? window
						: "u" > typeof global
							? global
							: void 0;
		if (t.__xstate__) return t.__xstate__;
	})();
	e && e.register(t);
};
/**
 * @package xstate
 * @version 5.33.5
 * @source https://unpkg.com/xstate@5.33.5/dist/xstate.esm.js
 * @license MIT
 */
/** @line 59 */
(function assertEvent(event, type) {
	const types = toArray(type);
	const matches2 = types.some((descriptor) => matchesEventDescriptor(event.type, descriptor));
	if (!matches2) {
		const typesText =
			types.length === 1
				? `type matching "${types[0]}"`
				: `one of types matching "${types.join('", "')}"`;
		throw new Error(`Expected event ${JSON.stringify(event)} to have ${typesText}`);
	}
});
/** @line 59 */
(function Bn(n, t) {
	let e = _(t);
	if (!e.some((i) => Ot(n.type, i))) {
		let i =
			e.length === 1 ? `type matching "${e[0]}"` : `one of types matching "${e.join('", "')}"`;
		throw new Error(`Expected event ${JSON.stringify(n)} to have ${i}`);
	}
});
/** @line 59 */
(function ey(t, e) {
	let s = _(e);
	if (!s.some((e) => $(t.type, e))) {
		let e =
			1 === s.length ? `type matching "${s[0]}"` : `one of types matching "${s.join('", "')}"`;
		throw Error(`Expected event ${JSON.stringify(t)} to have ${e}`);
	}
});
/** @line 126 */
(function mapState(snapshot, mapper) {
	const results = [];
	const findMapper = (currentMapper, nodePath) => {
		let mapper2 = currentMapper;
		for (const key of nodePath) {
			if (!mapper2?.states) {
				return void 0;
			}
			const states = mapper2.states;
			if (!(key in states)) {
				return void 0;
			}
			mapper2 = states[key];
		}
		return mapper2;
	};
	const visited = /* @__PURE__ */ new Set();
	for (const atomicNode of snapshot._nodes.filter(isAtomicStateNode)) {
		let current = atomicNode;
		while (current && !visited.has(current)) {
			visited.add(current);
			const nodeMapper = findMapper(mapper, current.path);
			if (nodeMapper?.map) {
				results.push({
					stateNode: current,
					result: nodeMapper.map(snapshot),
				});
			}
			current = current.parent;
		}
	}
	return results;
});
/** @line 126 */
(function Jn(n, t) {
	let e = [],
		s = (r, o) => {
			let a = r;
			for (let u of o) {
				if (!a?.states) return;
				let h = a.states;
				if (!(u in h)) return;
				a = h[u];
			}
			return a;
		},
		i = new Set();
	for (let r of n._nodes.filter(G)) {
		let o = r;
		for (; o && !i.has(o);) {
			i.add(o);
			let a = s(t, o.path);
			(a?.map && e.push({ stateNode: o, result: a.map(n) }), (o = o.parent));
		}
	}
	return e;
});
/** @line 128 */
(currentMapper, nodePath) => {
	let mapper2 = currentMapper;
	for (const key of nodePath) {
		if (!mapper2?.states) {
			return void 0;
		}
		const states = mapper2.states;
		if (!(key in states)) {
			return void 0;
		}
		mapper2 = states[key];
	}
	return mapper2;
};
/** @line 128 */
(r, o) => {
	let a = r;
	for (let u of o) {
		if (!a?.states) return;
		let h = a.states;
		if (!(u in h)) return;
		a = h[u];
	}
	return a;
};
/** @line 161 */
(function createInertActorScope(actorLogic) {
	const self2 = createActor(actorLogic);
	const freshSystem = createSystem(self2, {
		clock: self2.system._clock,
		logger: self2.system._logger,
	});
	self2.system = freshSystem;
	const inertActorScope = {
		self: self2,
		defer: () => {},
		id: "",
		logger: () => {},
		sessionId: "",
		stopChild: () => {},
		system: freshSystem,
		emit: () => {},
		actionExecutor: () => {},
	};
	return inertActorScope;
});
/** @line 161 */
(function N(n) {
	let t = v(n),
		e = Mt(t, { clock: t.system._clock, logger: t.system._logger });
	return (
		(t.system = e),
		{
			self: t,
			defer: () => {},
			id: "",
			logger: () => {},
			sessionId: "",
			stopChild: () => {},
			system: e,
			emit: () => {},
			actionExecutor: () => {},
		}
	);
});
/** @line 244 */
(function setup({ schemas, actors, actions, guards, delays }) {
	return {
		assign,
		sendTo,
		raise,
		log,
		cancel,
		stopChild,
		enqueueActions,
		emit,
		spawnChild,
		createStateConfig: (config) => config,
		createAction: (fn) => fn,
		createMachine: (config) =>
			createMachine(
				{
					...config,
					schemas,
				},
				{
					actors,
					actions,
					guards,
					delays,
				},
			),
		extend: (extended) =>
			setup({
				schemas,
				actors,
				actions: {
					...actions,
					...extended.actions,
				},
				guards: {
					...guards,
					...extended.guards,
				},
				delays: {
					...delays,
					...extended.delays,
				},
			}),
	};
});
/** @line 272 */
(extended) =>
	setup({
		schemas,
		actors,
		actions: {
			...actions,
			...extended.actions,
		},
		guards: {
			...guards,
			...extended.guards,
		},
		delays: {
			...delays,
			...extended.delays,
		},
	});
/** @line 294 */
({
	method() {
		this.timeouts = /* @__PURE__ */ new Map();
		this._now = 0;
		this._id = 0;
		this._flushing = false;
		this._flushingInvalidated = false;
	},
});
/** @line 294 */
({
	method() {
		((this.timeouts = new Map()),
			(this._now = 0),
			(this._id = 0),
			(this._flushing = !1),
			(this._flushingInvalidated = !1));
	},
});
/** @line 307 */
({
	method(fn, timeout) {
		this._flushingInvalidated = this._flushing;
		const id = this.getId();
		this.timeouts.set(id, {
			start: this.now(),
			timeout,
			fn,
		});
		return id;
	},
});
/** @line 307 */
({
	method(t, e) {
		this._flushingInvalidated = this._flushing;
		let s = this.getId();
		return (this.timeouts.set(s, { start: this.now(), timeout: e, fn: t }), s);
	},
});
/** @line 328 */
({
	method() {
		if (this._flushing) {
			this._flushingInvalidated = true;
			return;
		}
		this._flushing = true;
		const sorted = [...this.timeouts].sort(([_idA, timeoutA], [_idB, timeoutB]) => {
			const endA = timeoutA.start + timeoutA.timeout;
			const endB = timeoutB.start + timeoutB.timeout;
			return endB > endA ? -1 : 1;
		});
		for (const [id, timeout] of sorted) {
			if (this._flushingInvalidated) {
				this._flushingInvalidated = false;
				this._flushing = false;
				this.flushTimeouts();
				return;
			}
			if (this.now() - timeout.start >= timeout.timeout) {
				this.timeouts.delete(id);
				timeout.fn.call(null);
			}
		}
		this._flushing = false;
	},
});
/** @line 328 */
({
	method() {
		if (this._flushing) {
			this._flushingInvalidated = !0;
			return;
		}
		this._flushing = !0;
		let t = [...this.timeouts].sort(([e, s], [i, r]) => {
			let o = s.start + s.timeout;
			return r.start + r.timeout > o ? -1 : 1;
		});
		for (let [e, s] of t) {
			if (this._flushingInvalidated) {
				((this._flushingInvalidated = !1), (this._flushing = !1), this.flushTimeouts());
				return;
			}
			this.now() - s.start >= s.timeout && (this.timeouts.delete(e), s.fn.call(null));
		}
		this._flushing = !1;
	},
});
/** @line 328 */
({
	method() {
		if (this._flushing) {
			this._flushingInvalidated = !0;
			return;
		}
		for (let [t, e] of ((this._flushing = !0),
		[...this.timeouts].sort(([t, e], [s, i]) => {
			let n = e.start + e.timeout;
			return i.start + i.timeout > n ? -1 : 1;
		}))) {
			if (this._flushingInvalidated) {
				((this._flushingInvalidated = !1), (this._flushing = !1), this.flushTimeouts());
				return;
			}
			this.now() - e.start >= e.timeout && (this.timeouts.delete(t), e.fn.call(null));
		}
		this._flushing = !1;
	},
});
/** @line 334 */
([_idA, timeoutA], [_idB, timeoutB]) => {
	const endA = timeoutA.start + timeoutA.timeout;
	const endB = timeoutB.start + timeoutB.timeout;
	return endB > endA ? -1 : 1;
};
/** @line 382 */
(function toPromise(actor) {
	return new Promise((resolve, reject) => {
		actor.subscribe({
			complete: () => {
				resolve(actor.getSnapshot().output);
			},
			error: reject,
		});
	});
});
/** @line 399 */
(function transition(logic, snapshot, event) {
	const executableActions = [];
	const actorScope = createInertActorScope(logic);
	actorScope.actionExecutor = (action) => {
		executableActions.push(action);
	};
	const nextSnapshot = logic.transition(snapshot, event, actorScope);
	return [nextSnapshot, executableActions];
});
/** @line 399 */
(function Xn(n, t, e) {
	let s = [],
		i = N(n);
	return (
		(i.actionExecutor = (o) => {
			s.push(o);
		}),
		[n.transition(t, e, i), s]
	);
});
/** @line 416 */
(function initialTransition(logic, ...[input]) {
	const executableActions = [];
	const actorScope = createInertActorScope(logic);
	actorScope.actionExecutor = (action) => {
		executableActions.push(action);
	};
	const nextSnapshot = logic.getInitialSnapshot(actorScope, input);
	return [nextSnapshot, executableActions];
});
/** @line 416 */
(function Gn(n, ...[t]) {
	let e = [],
		s = N(n);
	return (
		(s.actionExecutor = (r) => {
			e.push(r);
		}),
		[n.getInitialSnapshot(s, t), e]
	);
});
/** @line 447 */
(function getInitialMicrosteps(machine, ...[input]) {
	const actorScope = createInertActorScope(machine);
	const initEvent = createInitEvent(input);
	const internalQueue = [];
	const preInitialSnapshot = machine._getPreInitialState(actorScope, initEvent, internalQueue);
	const first = initialMicrostep(
		machine.root,
		preInitialSnapshot,
		actorScope,
		initEvent,
		internalQueue,
	);
	const { microsteps } = macrostep(first[0], initEvent, actorScope, internalQueue);
	return [first, ...microsteps];
});
/** @line 447 */
(function Hn(n, ...[t]) {
	let e = N(n),
		s = Q(t),
		i = [],
		r = n._getPreInitialState(e, s, i),
		o = ht(n.root, r, e, s, i),
		{ microsteps: a } = D(o[0], s, e, i);
	return [o, ...a];
});
/** @line 483 */
(function getNextTransitions(state) {
	const potentialTransitions = [];
	const atomicStates = state._nodes.filter(isAtomicStateNode);
	const visited = /* @__PURE__ */ new Set();
	for (const stateNode of atomicStates) {
		for (const s of [stateNode].concat(getProperAncestors(stateNode, void 0))) {
			if (visited.has(s.id)) {
				continue;
			}
			visited.add(s.id);
			for (const [, transitions] of s.transitions) {
				potentialTransitions.push(...transitions);
			}
			if (s.always) {
				potentialTransitions.push(...s.always);
			}
		}
	}
	return potentialTransitions;
});
/** @line 483 */
(function Yn(n) {
	let t = [],
		e = n._nodes.filter(G),
		s = new Set();
	for (let i of e)
		for (let r of [i].concat(C(i, void 0)))
			if (!s.has(r.id)) {
				s.add(r.id);
				for (let [, o] of r.transitions) t.push(...o);
				r.always && t.push(...r.always);
			}
	return t;
});
/** @line 483 */
(function e$(t) {
	let e = [],
		s = t._nodes.filter(ts),
		i = new Set();
	for (let t of s)
		for (let s of [t].concat(tn(t, void 0)))
			if (!i.has(s.id)) {
				for (let [, t] of (i.add(s.id), s.transitions)) e.push(...t);
				s.always && e.push(...s.always);
			}
	return e;
});
/** @line 540 */
(function waitFor(actorRef, predicate, options) {
	const resolvedOptions = {
		...defaultWaitForOptions,
		...options,
	};
	return new Promise((res, rej) => {
		const { signal } = resolvedOptions;
		if (signal?.aborted) {
			rej(signal.reason);
			return;
		}
		let done = false;
		const handle =
			resolvedOptions.timeout === Infinity
				? void 0
				: setTimeout(() => {
						dispose();
						rej(new Error(`Timeout of ${resolvedOptions.timeout} ms exceeded`));
					}, resolvedOptions.timeout);
		const dispose = () => {
			clearTimeout(handle);
			done = true;
			sub?.unsubscribe();
			if (abortListener) {
				signal.removeEventListener("abort", abortListener);
			}
		};
		function checkEmitted(emitted) {
			if (predicate(emitted)) {
				dispose();
				res(emitted);
			}
		}
		let abortListener;
		let sub;
		checkEmitted(actorRef.getSnapshot());
		if (done) {
			return;
		}
		if (signal) {
			abortListener = () => {
				dispose();
				rej(signal.reason);
			};
			signal.addEventListener("abort", abortListener);
		}
		sub = actorRef.subscribe({
			next: checkEmitted,
			error: (err) => {
				dispose();
				rej(err);
			},
			complete: () => {
				dispose();
				rej(new Error(`Actor terminated without satisfying predicate`));
			},
		});
		if (done) {
			sub.unsubscribe();
		}
	});
});
/** @line 540 */
(function Vn(n, t, e) {
	let s = { ...Kn, ...e };
	return new Promise((i, r) => {
		let { signal: o } = s;
		if (o?.aborted) {
			r(o.reason);
			return;
		}
		let a = !1,
			u =
				s.timeout === 1 / 0
					? void 0
					: setTimeout(() => {
							(h(), r(new Error(`Timeout of ${s.timeout} ms exceeded`)));
						}, s.timeout),
			h = () => {
				(clearTimeout(u), (a = !0), c?.unsubscribe(), f && o.removeEventListener("abort", f));
			};
		function p(d) {
			t(d) && (h(), i(d));
		}
		let f, c;
		(p(n.getSnapshot()),
			!a &&
				(o &&
					((f = () => {
						(h(), r(o.reason));
					}),
					o.addEventListener("abort", f)),
				(c = n.subscribe({
					next: p,
					error: (d) => {
						(h(), r(d));
					},
					complete: () => {
						(h(), r(new Error("Actor terminated without satisfying predicate")));
					},
				})),
				a && c.unsubscribe()));
	});
});
/** @line 540 */
(function eO(t, e, s) {
	let i = { ...eT, ...s };
	return new Promise((s, n) => {
		let r,
			o,
			{ signal: a } = i;
		if (a?.aborted) return void n(a.reason);
		let u = !1,
			c =
				1 / 0 === i.timeout
					? void 0
					: setTimeout(() => {
							(h(), n(Error(`Timeout of ${i.timeout} ms exceeded`)));
						}, i.timeout),
			h = () => {
				(clearTimeout(c), (u = !0), o?.unsubscribe(), r && a.removeEventListener("abort", r));
			};
		function l(t) {
			e(t) && (h(), s(t));
		}
		(l(t.getSnapshot()),
			!u &&
				(a &&
					((r = () => {
						(h(), n(a.reason));
					}),
					a.addEventListener("abort", r)),
				(o = t.subscribe({
					next: l,
					error: (t) => {
						(h(), n(t));
					},
					complete: () => {
						(h(), n(Error("Actor terminated without satisfying predicate")));
					},
				})),
				u && o.unsubscribe()));
	});
});
/** @line 545 */
(res, rej) => {
	const { signal } = resolvedOptions;
	if (signal?.aborted) {
		rej(signal.reason);
		return;
	}
	let done = false;
	const handle =
		resolvedOptions.timeout === Infinity
			? void 0
			: setTimeout(() => {
					dispose();
					rej(new Error(`Timeout of ${resolvedOptions.timeout} ms exceeded`));
				}, resolvedOptions.timeout);
	const dispose = () => {
		clearTimeout(handle);
		done = true;
		sub?.unsubscribe();
		if (abortListener) {
			signal.removeEventListener("abort", abortListener);
		}
	};
	function checkEmitted(emitted) {
		if (predicate(emitted)) {
			dispose();
			res(emitted);
		}
	}
	let abortListener;
	let sub;
	checkEmitted(actorRef.getSnapshot());
	if (done) {
		return;
	}
	if (signal) {
		abortListener = () => {
			dispose();
			rej(signal.reason);
		};
		signal.addEventListener("abort", abortListener);
	}
	sub = actorRef.subscribe({
		next: checkEmitted,
		error: (err) => {
			dispose();
			rej(err);
		},
		complete: () => {
			dispose();
			rej(new Error(`Actor terminated without satisfying predicate`));
		},
	});
	if (done) {
		sub.unsubscribe();
	}
};
/** @line 545 */
(i, r) => {
	let { signal: o } = s;
	if (o?.aborted) {
		r(o.reason);
		return;
	}
	let a = !1,
		u =
			s.timeout === 1 / 0
				? void 0
				: setTimeout(() => {
						(h(), r(new Error(`Timeout of ${s.timeout} ms exceeded`)));
					}, s.timeout),
		h = () => {
			(clearTimeout(u), (a = !0), c?.unsubscribe(), f && o.removeEventListener("abort", f));
		};
	function p(d) {
		t(d) && (h(), i(d));
	}
	let f, c;
	(p(n.getSnapshot()),
		!a &&
			(o &&
				((f = () => {
					(h(), r(o.reason));
				}),
				o.addEventListener("abort", f)),
			(c = n.subscribe({
				next: p,
				error: (d) => {
					(h(), r(d));
				},
				complete: () => {
					(h(), r(new Error("Actor terminated without satisfying predicate")));
				},
			})),
			a && c.unsubscribe()));
};
/** @line 545 */
(s, n) => {
	let r,
		o,
		{ signal: a } = i;
	if (a?.aborted) return void n(a.reason);
	let u = !1,
		c =
			1 / 0 === i.timeout
				? void 0
				: setTimeout(() => {
						(h(), n(Error(`Timeout of ${i.timeout} ms exceeded`)));
					}, i.timeout),
		h = () => {
			(clearTimeout(c), (u = !0), o?.unsubscribe(), r && a.removeEventListener("abort", r));
		};
	function l(t) {
		e(t) && (h(), s(t));
	}
	(l(t.getSnapshot()),
		!u &&
			(a &&
				((r = () => {
					(h(), n(a.reason));
				}),
				a.addEventListener("abort", r)),
			(o = t.subscribe({
				next: l,
				error: (t) => {
					(h(), n(t));
				},
				complete: () => {
					(h(), n(Error("Actor terminated without satisfying predicate")));
				},
			})),
			u && o.unsubscribe()));
};
