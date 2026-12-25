// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package pinia
 * @version 4.1.1
 * @source https://unpkg.com/pinia@4.1.1/dist/pinia.js
 * @license MIT
 */
/** @line 77 */
() => {
	const pinia = hasInjectionContext() && inject(piniaSymbol);
	if (!pinia && !IS_CLIENT) diagnostics.PINIA_R1004({}, { method: "error" });
	return pinia || activePinia;
};
/** @line 135 */
() =>
	typeof window === "object" && window.window === window
		? window
		: typeof self === "object" && self.self === self
			? self
			: typeof global === "object" && global.global === global
				? global
				: typeof globalThis === "object"
					? globalThis
					: { HTMLElement: null };
/** @line 136 */
(function bom(blob, { autoBom = false } = {}) {
	if (
		autoBom &&
		/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(blob.type)
	)
		return new Blob([String.fromCharCode(65279), blob], { type: blob.type });
	return blob;
});
/** @line 140 */
(function download(url, name, opts) {
	const xhr = new XMLHttpRequest();
	xhr.open("GET", url);
	xhr.responseType = "blob";
	xhr.onload = function () {
		saveAs(xhr.response, name, opts);
	};
	xhr.onerror = function () {
		console.error("could not download file");
	};
	xhr.send();
});
/** @line 140 */
(function sr(e, t, n) {
	let r = new XMLHttpRequest();
	(r.open("GET", e),
		(r.responseType = "blob"),
		(r.onload = function () {
			$o(r.response, t, n);
		}),
		(r.onerror = function () {
			console.error("could not download file");
		}),
		r.send());
});
/** @line 152 */
(function corsEnabled(url) {
	const xhr = new XMLHttpRequest();
	xhr.open("HEAD", url, false);
	try {
		xhr.send();
	} catch (e) {}
	return xhr.status >= 200 && xhr.status <= 299;
});
/** @line 152 */
(function Mo(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
});
/** @line 152 */
(function rT(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch (e) {}
	return t.status >= 200 && t.status <= 299;
});
/** @line 160 */
(function click(node) {
	try {
		node.dispatchEvent(new MouseEvent("click"));
	} catch (e) {
		const evt = new MouseEvent("click", {
			bubbles: true,
			cancelable: true,
			view: window,
			detail: 0,
			screenX: 80,
			screenY: 20,
			clientX: 80,
			clientY: 20,
			ctrlKey: false,
			altKey: false,
			shiftKey: false,
			metaKey: false,
			button: 0,
			relatedTarget: null,
		});
		node.dispatchEvent(evt);
	}
});
/** @line 160 */
(function zt(e) {
	try {
		e.dispatchEvent(new MouseEvent("click"));
	} catch {
		let n = new MouseEvent("click", {
			bubbles: !0,
			cancelable: !0,
			view: window,
			detail: 0,
			screenX: 80,
			screenY: 20,
			clientX: 80,
			clientY: 20,
			ctrlKey: !1,
			altKey: !1,
			shiftKey: !1,
			metaKey: !1,
			button: 0,
			relatedTarget: null,
		});
		e.dispatchEvent(n);
	}
});
/** @line 160 */
(function rb(e) {
	try {
		e.dispatchEvent(new MouseEvent("click"));
	} catch (n) {
		let t = new MouseEvent("click", {
			bubbles: !0,
			cancelable: !0,
			view: window,
			detail: 0,
			screenX: 80,
			screenY: 20,
			clientX: 80,
			clientY: 20,
			ctrlKey: !1,
			altKey: !1,
			shiftKey: !1,
			metaKey: !1,
			button: 0,
			relatedTarget: null,
		});
		e.dispatchEvent(t);
	}
});
/** @line 186 */
(function downloadSaveAs(blob, name = "download", opts) {
	const a = document.createElement("a");
	a.download = name;
	a.rel = "noopener";
	if (typeof blob === "string") {
		a.href = blob;
		if (a.origin !== location.origin) {
			if (corsEnabled(a.href)) download(blob, name, opts);
			else {
				a.target = "_blank";
				click(a);
			}
		} else click(a);
	} else {
		a.href = URL.createObjectURL(blob);
		setTimeout(function () {
			URL.revokeObjectURL(a.href);
		}, 4e4);
		setTimeout(function () {
			click(a);
		}, 0);
	}
});
/** @line 186 */
(function Xc(e, t = "download", n) {
	let r = document.createElement("a");
	((r.download = t),
		(r.rel = "noopener"),
		typeof e == "string"
			? ((r.href = e),
				r.origin !== location.origin
					? Mo(r.href)
						? sr(e, t, n)
						: ((r.target = "_blank"), zt(r))
					: zt(r))
			: ((r.href = URL.createObjectURL(e)),
				setTimeout(function () {
					URL.revokeObjectURL(r.href);
				}, 4e4),
				setTimeout(function () {
					zt(r);
				}, 0)));
});
/** @line 186 */
(function (e, t = "download", n) {
	let r = document.createElement("a");
	((r.download = t),
		(r.rel = "noopener"),
		"string" == typeof e
			? ((r.href = e),
				r.origin !== location.origin
					? rT(r.href)
						? rO(e, t, n)
						: ((r.target = "_blank"), rb(r))
					: rb(r))
			: ((r.href = URL.createObjectURL(e)),
				setTimeout(function () {
					URL.revokeObjectURL(r.href);
				}, 4e4),
				setTimeout(function () {
					rb(r);
				}, 0)));
});
/** @line 209 */
(function msSaveAs(blob, name = "download", opts) {
	if (typeof blob === "string") {
		if (corsEnabled(blob)) download(blob, name, opts);
		else {
			const a = document.createElement("a");
			a.href = blob;
			a.target = "_blank";
			setTimeout(function () {
				click(a);
			});
		}
	} else navigator.msSaveOrOpenBlob(bom(blob, opts), name);
});
/** @line 209 */
(function qc(e, t = "download", n) {
	if (typeof e == "string")
		if (Mo(e)) sr(e, t, n);
		else {
			let r = document.createElement("a");
			((r.href = e),
				(r.target = "_blank"),
				setTimeout(function () {
					zt(r);
				}));
		}
	else navigator.msSaveOrOpenBlob(zc(e, n), t);
});
/** @line 209 */
(function (e, t = "download", n) {
	if ("string" == typeof e)
		if (rT(e)) rO(e, t, n);
		else {
			let t = document.createElement("a");
			((t.href = e),
				(t.target = "_blank"),
				setTimeout(function () {
					rb(t);
				}));
		}
	else
		navigator.msSaveOrOpenBlob(
			(function (e, { autoBom: t = !1 } = {}) {
				return t &&
					/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type)
					? new Blob([String.fromCharCode(65279), e], { type: e.type })
					: e;
			})(e, n),
			t,
		);
});
/** @line 222 */
(function fileSaverSaveAs(blob, name, opts, popup) {
	popup = popup || open("", "_blank");
	if (popup) popup.document.title = popup.document.body.innerText = "downloading...";
	if (typeof blob === "string") return download(blob, name, opts);
	const force = blob.type === "application/octet-stream";
	const isSafari = /constructor/i.test(String(_global.HTMLElement)) || "safari" in _global;
	const isChromeIOS = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((isChromeIOS || (force && isSafari) || isMacOSWebView) && typeof FileReader !== "undefined") {
		const reader = new FileReader();
		reader.onloadend = function () {
			let url = reader.result;
			if (typeof url !== "string") {
				popup = null;
				throw new Error("Wrong reader.result type");
			}
			url = isChromeIOS ? url : url.replace(/^data:[^;]*;/, "data:attachment/file;");
			if (popup) popup.location.href = url;
			else location.assign(url);
			popup = null;
		};
		reader.readAsDataURL(blob);
	} else {
		const url = URL.createObjectURL(blob);
		if (popup) popup.location.assign(url);
		else location.href = url;
		popup = null;
		setTimeout(function () {
			URL.revokeObjectURL(url);
		}, 4e4);
	}
});
/** @line 222 */
(function Jc(e, t, n, r) {
	if (
		((r = r || open("", "_blank")),
		r && (r.document.title = r.document.body.innerText = "downloading..."),
		typeof e == "string")
	)
		return sr(e, t, n);
	let o = e.type === "application/octet-stream",
		s = /constructor/i.test(String(Po.HTMLElement)) || "safari" in Po,
		i = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((i || (o && s) || Uo) && typeof FileReader < "u") {
		let c = new FileReader();
		((c.onloadend = function () {
			let a = c.result;
			if (typeof a != "string") throw ((r = null), new Error("Wrong reader.result type"));
			((a = i ? a : a.replace(/^data:[^;]*;/, "data:attachment/file;")),
				r ? (r.location.href = a) : location.assign(a),
				(r = null));
		}),
			c.readAsDataURL(e));
	} else {
		let c = URL.createObjectURL(e);
		(r ? r.location.assign(c) : (location.href = c),
			(r = null),
			setTimeout(function () {
				URL.revokeObjectURL(c);
			}, 4e4));
	}
});
/** @line 222 */
(function (e, t, n, r) {
	if (
		((r = r || open("", "_blank")) &&
			(r.document.title = r.document.body.innerText = "downloading..."),
		"string" == typeof e)
	)
		return rO(e, t, n);
	let o = "application/octet-stream" === e.type,
		i = /constructor/i.test(String(rm.HTMLElement)) || "safari" in rm,
		s = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((s || (o && i) || rI) && "u" > typeof FileReader) {
		let t = new FileReader();
		((t.onloadend = function () {
			let e = t.result;
			if ("string" != typeof e) throw ((r = null), Error("Wrong reader.result type"));
			((e = s ? e : e.replace(/^data:[^;]*;/, "data:attachment/file;")),
				r ? (r.location.href = e) : location.assign(e),
				(r = null));
		}),
			t.readAsDataURL(e));
	} else {
		let t = URL.createObjectURL(e);
		(r ? r.location.assign(t) : (location.href = t),
			(r = null),
			setTimeout(function () {
				URL.revokeObjectURL(t);
			}, 4e4));
	}
});
/** @line 231 */
(function () {
	let url = reader.result;
	if (typeof url !== "string") {
		popup = null;
		throw new Error("Wrong reader.result type");
	}
	url = isChromeIOS ? url : url.replace(/^data:[^;]*;/, "data:attachment/file;");
	if (popup) popup.location.href = url;
	else location.assign(url);
	popup = null;
});
/** @line 231 */
(function () {
	let a = c.result;
	if (typeof a != "string") throw ((r = null), new Error("Wrong reader.result type"));
	((a = i ? a : a.replace(/^data:[^;]*;/, "data:attachment/file;")),
		r ? (r.location.href = a) : location.assign(a),
		(r = null));
});
/** @line 231 */
(function () {
	let e = t.result;
	if ("string" != typeof e) throw ((r = null), Error("Wrong reader.result type"));
	((e = s ? e : e.replace(/^data:[^;]*;/, "data:attachment/file;")),
		r ? (r.location.href = e) : location.assign(e),
		(r = null));
});
/** @line 260 */
(function toastMessage(message, type) {
	const piniaMessage = "\u{1F34D} " + message;
	if (type === "error") console.error(piniaMessage);
	else if (type === "warn") console.warn(piniaMessage);
	else console.debug(piniaMessage);
});
/** @line 260 */
(function x(e, t) {
	let n = "\u{1F34D} " + e;
	t === "error" ? console.error(n) : t === "warn" ? console.warn(n) : console.debug(n);
});
/** @line 260 */
(function rk(e, t) {
	let n = "🍍 " + e;
	"error" === t ? console.error(n) : "warn" === t ? console.warn(n) : console.debug(n);
});
/** @line 294 */
(async function actionGlobalCopyState(pinia) {
	if (checkClipboardAccess()) return;
	try {
		await navigator.clipboard.writeText(JSON.stringify(pinia.state.value));
		toastMessage("Global state copied to clipboard.");
	} catch (error) {
		if (checkNotFocusedError(error)) return;
		toastMessage(`Failed to serialize the state. Check the console for more details.`, "error");
		console.error(error);
	}
});
/** @line 305 */
(async function actionGlobalPasteState(pinia) {
	if (checkClipboardAccess()) return;
	try {
		loadStoresState(pinia, await navigator.clipboard.readText());
		toastMessage("Global state pasted from clipboard.");
	} catch (error) {
		if (checkNotFocusedError(error)) return;
		toastMessage(
			`Failed to deserialize the state from clipboard. Check the console for more details.`,
			"error",
		);
		console.error(error);
	}
});
/** @line 316 */
(async function actionGlobalSaveState(pinia) {
	try {
		saveAs(
			new Blob([JSON.stringify(pinia.state.value)], { type: "text/plain;charset=utf-8" }),
			"pinia-state.json",
		);
	} catch (error) {
		toastMessage(
			`Failed to export the state as JSON. Check the console for more details.`,
			"error",
		);
		console.error(error);
	}
});
/** @line 325 */
(function getFileOpener() {
	if (!fileInput) {
		fileInput = document.createElement("input");
		fileInput.type = "file";
		fileInput.accept = ".json";
	}
	function openFile() {
		return new Promise((resolve, reject) => {
			fileInput.onchange = async () => {
				const files = fileInput.files;
				if (!files) return resolve(null);
				const file = files.item(0);
				if (!file) return resolve(null);
				return resolve({
					text: await file.text(),
					file,
				});
			};
			fileInput.oncancel = () => resolve(null);
			fileInput.onerror = reject;
			fileInput.click();
		});
	}
	return openFile;
});
/** @line 325 */
(function ta() {
	me || ((me = document.createElement("input")), (me.type = "file"), (me.accept = ".json"));
	function e() {
		return new Promise((t, n) => {
			((me.onchange = async () => {
				let r = me.files;
				if (!r) return t(null);
				let o = r.item(0);
				return t(o ? { text: await o.text(), file: o } : null);
			}),
				(me.oncancel = () => t(null)),
				(me.onerror = n),
				me.click());
		});
	}
	return e;
});
/** @line 331 */
(function openFile() {
	return new Promise((resolve, reject) => {
		fileInput.onchange = async () => {
			const files = fileInput.files;
			if (!files) return resolve(null);
			const file = files.item(0);
			if (!file) return resolve(null);
			return resolve({
				text: await file.text(),
				file,
			});
		};
		fileInput.oncancel = () => resolve(null);
		fileInput.onerror = reject;
		fileInput.click();
	});
});
/** @line 331 */
(function e() {
	return new Promise((t, n) => {
		((me.onchange = async () => {
			let r = me.files;
			if (!r) return t(null);
			let o = r.item(0);
			return t(o ? { text: await o.text(), file: o } : null);
		}),
			(me.oncancel = () => t(null)),
			(me.onerror = n),
			me.click());
	});
});
/** @line 331 */
(function () {
	return new Promise((e, t) => {
		((m.onchange = async () => {
			let t = m.files;
			if (!t) return e(null);
			let n = t.item(0);
			return n ? e({ text: await n.text(), file: n }) : e(null);
		}),
			(m.oncancel = () => e(null)),
			(m.onerror = t),
			m.click());
	});
});
/** @line 332 */
(resolve, reject) => {
	fileInput.onchange = async () => {
		const files = fileInput.files;
		if (!files) return resolve(null);
		const file = files.item(0);
		if (!file) return resolve(null);
		return resolve({
			text: await file.text(),
			file,
		});
	};
	fileInput.oncancel = () => resolve(null);
	fileInput.onerror = reject;
	fileInput.click();
};
/** @line 332 */
(t, n) => {
	((me.onchange = async () => {
		let r = me.files;
		if (!r) return t(null);
		let o = r.item(0);
		return t(o ? { text: await o.text(), file: o } : null);
	}),
		(me.oncancel = () => t(null)),
		(me.onerror = n),
		me.click());
};
/** @line 332 */
(e, t) => {
	((m.onchange = async () => {
		let t = m.files;
		if (!t) return e(null);
		let n = t.item(0);
		return n ? e({ text: await n.text(), file: n }) : e(null);
	}),
		(m.oncancel = () => e(null)),
		(m.onerror = t),
		m.click());
};
/** @line 333 */
async () => {
	const files = fileInput.files;
	if (!files) return resolve(null);
	const file = files.item(0);
	if (!file) return resolve(null);
	return resolve({
		text: await file.text(),
		file,
	});
};
/** @line 333 */
async () => {
	let r = me.files;
	if (!r) return t(null);
	let o = r.item(0);
	return t(o ? { text: await o.text(), file: o } : null);
};
/** @line 333 */
async () => {
	let t = m.files;
	if (!t) return e(null);
	let n = t.item(0);
	return n ? e({ text: await n.text(), file: n }) : e(null);
};
/** @line 350 */
(async function actionGlobalOpenStateFile(pinia) {
	try {
		const result = await getFileOpener()();
		if (!result) return;
		const { text, file } = result;
		loadStoresState(pinia, text);
		toastMessage(`Global state imported from "${file.name}".`);
	} catch (error) {
		toastMessage(
			`Failed to import the state from JSON. Check the console for more details.`,
			"error",
		);
		console.error(error);
	}
});
/** @line 350 */
(async function na(e) {
	try {
		let t = await ta()();
		if (!t) return;
		let { text: n, file: r } = t;
		(Ko(e, n), x(`Global state imported from "${r.name}".`));
	} catch (t) {
		(x("Failed to import the state from JSON. Check the console for more details.", "error"),
			console.error(t));
	}
});
/** @line 362 */
(function loadStoresState(pinia, json) {
	const state = JSON.parse(json, (key, value) => (key === "__proto__" ? void 0 : value));
	if (!state || typeof state !== "object" || Array.isArray(state))
		throw new Error("Invalid state: expected an object.");
	for (const key in state) {
		const storeState = Object.hasOwn(pinia.state.value, key) && pinia.state.value[key];
		if (storeState) Object.assign(storeState, state[key]);
		else pinia.state.value[key] = state[key];
	}
});
/** @line 362 */
(function Ko(e, t) {
	let n = JSON.parse(t, (r, o) => (r === "__proto__" ? void 0 : o));
	if (!n || typeof n != "object" || Array.isArray(n))
		throw new Error("Invalid state: expected an object.");
	for (let r in n) {
		let o = Object.hasOwn(e.state.value, r) && e.state.value[r];
		o ? Object.assign(o, n[r]) : (e.state.value[r] = n[r]);
	}
});
/** @line 362 */
(function rD(e, t) {
	let n = JSON.parse(t, (e, t) => ("__proto__" === e ? void 0 : t));
	if (!n || "object" != typeof n || Array.isArray(n))
		throw Error("Invalid state: expected an object.");
	for (let t in n) {
		let r = Object.hasOwn(e.state.value, t) && e.state.value[t];
		r ? Object.assign(r, n[t]) : (e.state.value[t] = n[t]);
	}
});
/** @line 386 */
(function formatStoreForInspectorState(store) {
	if (isPinia(store)) {
		const storeNames = Array.from(store._s.keys());
		const storeMap = store._s;
		return {
			state: storeNames.map((storeId) => ({
				editable: true,
				key: storeId,
				value: store.state.value[storeId],
			})),
			getters: storeNames
				.filter((id) => storeMap.get(id)._getters)
				.map((id) => {
					const store2 = storeMap.get(id);
					return {
						editable: false,
						key: id,
						value: store2._getters.reduce((getters, key) => {
							getters[key] = store2[key];
							return getters;
						}, {}),
					};
				}),
		};
	}
	const state = {
		state: Object.keys(store.$state).map((key) => ({
			editable: true,
			key,
			value: store.$state[key],
		})),
	};
	if (store._getters && store._getters.length)
		state.getters = store._getters.map((getterName) => ({
			editable: isWritableComputed(store, getterName),
			key: getterName,
			value: store[getterName],
		}));
	if (store._customProperties.size)
		state.customProperties = Array.from(store._customProperties).map((key) => ({
			editable: true,
			key,
			value: store[key],
		}));
	return state;
});
/** @line 396 */
(id) => {
	const store2 = storeMap.get(id);
	return {
		editable: false,
		key: id,
		value: store2._getters.reduce((getters, key) => {
			getters[key] = store2[key];
			return getters;
		}, {}),
	};
};
/** @line 396 */
(o) => {
	let s = r.get(o);
	return { editable: !1, key: o, value: s._getters.reduce((i, c) => ((i[c] = s[c]), i), {}) };
};
/** @line 426 */
(function formatEventData(events) {
	if (!events) return {};
	if (Array.isArray(events))
		return events.reduce(
			(data, event) => {
				data.keys.push(event.key);
				data.operations.push(event.type);
				data.oldValue[event.key] = event.oldValue;
				data.newValue[event.key] = event.newValue;
				return data;
			},
			{
				oldValue: {},
				keys: [],
				operations: [],
				newValue: {},
			},
		);
	else
		return {
			operation: formatDisplay(events.type),
			key: formatDisplay(events.key),
			oldValue: events.oldValue,
			newValue: events.newValue,
		};
});
/** @line 426 */
(function ia(e) {
	return e
		? Array.isArray(e)
			? e.reduce(
					(t, n) => (
						t.keys.push(n.key),
						t.operations.push(n.type),
						(t.oldValue[n.key] = n.oldValue),
						(t.newValue[n.key] = n.newValue),
						t
					),
					{ oldValue: {}, keys: [], operations: [], newValue: {} },
				)
			: { operation: se(e.type), key: se(e.key), oldValue: e.oldValue, newValue: e.newValue }
		: {};
});
/** @line 428 */
(data, event) => {
	data.keys.push(event.key);
	data.operations.push(event.type);
	data.oldValue[event.key] = event.oldValue;
	data.newValue[event.key] = event.newValue;
	return data;
};
/** @line 428 */
(t, n) => (
	t.keys.push(n.key),
	t.operations.push(n.type),
	(t.oldValue[n.key] = n.oldValue),
	(t.newValue[n.key] = n.newValue),
	t
);
/** @line 475 */
(function registerPiniaDevtools(app, pinia) {
	setupDevToolsPlugin(
		{
			id: "dev.esm.pinia",
			label: "Pinia \u{1F34D}",
			logo: "https://pinia.vuejs.org/logo.svg",
			packageName: "pinia",
			homepage: "https://pinia.vuejs.org",
			componentStateTypes,
			app,
		},
		(api) => {
			if (typeof api.now !== "function")
				toastMessage(
					"You seem to be using an outdated version of Vue Devtools. Are you still using the Beta release instead of the stable one? You can find the links at https://devtools.vuejs.org/guide/installation.html.",
				);
			api.addTimelineLayer({
				id: MUTATIONS_LAYER_ID,
				label: `Pinia \u{1F34D}`,
				color: 15064968,
			});
			api.addInspector({
				id: INSPECTOR_ID,
				label: "Pinia \u{1F34D}",
				icon: "storage",
				treeFilterPlaceholder: "Search stores",
				actions: [
					{
						icon: "content_copy",
						action: () => {
							actionGlobalCopyState(pinia);
						},
						tooltip: "Serialize and copy the state",
					},
					{
						icon: "content_paste",
						action: async () => {
							await actionGlobalPasteState(pinia);
							api.sendInspectorTree(INSPECTOR_ID);
							api.sendInspectorState(INSPECTOR_ID);
						},
						tooltip: "Replace the state with the content of your clipboard",
					},
					{
						icon: "save",
						action: () => {
							actionGlobalSaveState(pinia);
						},
						tooltip: "Save the state as a JSON file",
					},
					{
						icon: "folder_open",
						action: async () => {
							await actionGlobalOpenStateFile(pinia);
							api.sendInspectorTree(INSPECTOR_ID);
							api.sendInspectorState(INSPECTOR_ID);
						},
						tooltip: "Import the state from a JSON file",
					},
				],
				nodeActions: [
					{
						icon: "restore",
						tooltip: 'Reset the state (with "$reset")',
						action: (nodeId) => {
							const store = pinia._s.get(nodeId);
							if (!store)
								toastMessage(`Cannot reset "${nodeId}" store because it wasn't found.`, "warn");
							else if (typeof store.$reset !== "function")
								toastMessage(
									`Cannot reset "${nodeId}" store because it doesn't have a "$reset" method implemented.`,
									"warn",
								);
							else {
								store.$reset();
								toastMessage(`Store "${nodeId}" reset.`);
							}
						},
					},
				],
			});
			api.on.inspectComponent((payload) => {
				const proxy = payload.componentInstance && payload.componentInstance.proxy;
				if (proxy && proxy._pStores) {
					const piniaStores = payload.componentInstance.proxy._pStores;
					Object.values(piniaStores).forEach((store) => {
						payload.instanceData.state.push({
							type: getStoreType(store.$id),
							key: "state",
							editable: true,
							value: store._isOptionsAPI
								? {
										_custom: {
											value: toRaw(store.$state),
											actions: [
												{
													icon: "restore",
													tooltip: "Reset the state of this store",
													action: () => store.$reset(),
												},
											],
										},
									}
								: Object.keys(store.$state).reduce((state, key) => {
										state[key] = store.$state[key];
										return state;
									}, {}),
						});
						if (store._getters && store._getters.length)
							payload.instanceData.state.push({
								type: getStoreType(store.$id),
								key: "getters",
								editable: false,
								value: store._getters.reduce((getters, key) => {
									try {
										getters[key] = store[key];
									} catch (error) {
										getters[key] = error;
									}
									return getters;
								}, {}),
							});
					});
				}
			});
			api.on.getInspectorTree((payload) => {
				if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
					let stores = [pinia];
					stores = stores.concat(Array.from(pinia._s.values()));
					payload.rootNodes = (
						payload.filter
							? stores.filter((store) =>
									"$id" in store
										? store.$id.toLowerCase().includes(payload.filter.toLowerCase())
										: PINIA_ROOT_LABEL.toLowerCase().includes(payload.filter.toLowerCase()),
								)
							: stores
					).map(formatStoreForInspectorTree);
				}
			});
			globalThis.$pinia = pinia;
			api.on.getInspectorState((payload) => {
				if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
					const inspectedStore = payload.nodeId === "_root" ? pinia : pinia._s.get(payload.nodeId);
					if (!inspectedStore) return;
					if (inspectedStore) {
						if (payload.nodeId !== "_root") globalThis.$store = toRaw(inspectedStore);
						payload.state = formatStoreForInspectorState(inspectedStore);
					}
				}
			});
			api.on.editInspectorState((payload) => {
				if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
					const inspectedStore = payload.nodeId === "_root" ? pinia : pinia._s.get(payload.nodeId);
					if (!inspectedStore) return toastMessage(`store "${payload.nodeId}" not found`, "error");
					const { path } = payload;
					if (!isPinia(inspectedStore)) {
						if (
							path.length !== 1 ||
							(!inspectedStore._customProperties.has(path[0]) &&
								!isWritableComputed(inspectedStore, path[0])) ||
							path[0] in inspectedStore.$state
						)
							path.unshift("$state");
					} else path.unshift("state");
					isTimelineActive = false;
					payload.set(inspectedStore, path, payload.state.value);
					isTimelineActive = true;
				}
			});
			api.on.editComponentState((payload) => {
				if (payload.type.startsWith("\u{1F34D}")) {
					const storeId = payload.type.replace(/^🍍\s*/, "");
					const store = pinia._s.get(storeId);
					if (!store) return toastMessage(`store "${storeId}" not found`, "error");
					const { path } = payload;
					if (path[0] !== "state")
						return toastMessage(`Invalid path for store "${storeId}":
${path}
Only state can be modified.`);
					path[0] = "$state";
					isTimelineActive = false;
					payload.set(store, path, payload.state.value);
					isTimelineActive = true;
				}
			});
		},
	);
});
/** @line 475 */
(function la(e, t) {
	yt(
		{
			id: "dev.esm.pinia",
			label: "Pinia \u{1F34D}",
			logo: "https://pinia.vuejs.org/logo.svg",
			packageName: "pinia",
			homepage: "https://pinia.vuejs.org",
			componentStateTypes: qt,
			app: e,
		},
		(n) => {
			(typeof n.now != "function" &&
				x(
					"You seem to be using an outdated version of Vue Devtools. Are you still using the Beta release instead of the stable one? You can find the links at https://devtools.vuejs.org/guide/installation.html.",
				),
				n.addTimelineLayer({ id: Ve, label: "Pinia \u{1F34D}", color: 15064968 }),
				n.addInspector({
					id: j,
					label: "Pinia \u{1F34D}",
					icon: "storage",
					treeFilterPlaceholder: "Search stores",
					actions: [
						{
							icon: "content_copy",
							action: () => {
								Zc(t);
							},
							tooltip: "Serialize and copy the state",
						},
						{
							icon: "content_paste",
							action: async () => {
								(await Qc(t), n.sendInspectorTree(j), n.sendInspectorState(j));
							},
							tooltip: "Replace the state with the content of your clipboard",
						},
						{
							icon: "save",
							action: () => {
								ea(t);
							},
							tooltip: "Save the state as a JSON file",
						},
						{
							icon: "folder_open",
							action: async () => {
								(await na(t), n.sendInspectorTree(j), n.sendInspectorState(j));
							},
							tooltip: "Import the state from a JSON file",
						},
					],
					nodeActions: [
						{
							icon: "restore",
							tooltip: 'Reset the state (with "$reset")',
							action: (r) => {
								let o = t._s.get(r);
								o
									? typeof o.$reset != "function"
										? x(
												`Cannot reset "${r}" store because it doesn't have a "$reset" method implemented.`,
												"warn",
											)
										: (o.$reset(), x(`Store "${r}" reset.`))
									: x(`Cannot reset "${r}" store because it wasn't found.`, "warn");
							},
						},
					],
				}),
				n.on.inspectComponent((r) => {
					let o = r.componentInstance && r.componentInstance.proxy;
					if (o && o._pStores) {
						let s = r.componentInstance.proxy._pStores;
						Object.values(s).forEach((i) => {
							(r.instanceData.state.push({
								type: Jt(i.$id),
								key: "state",
								editable: !0,
								value: i._isOptionsAPI
									? {
											_custom: {
												value: T(i.$state),
												actions: [
													{
														icon: "restore",
														tooltip: "Reset the state of this store",
														action: () => i.$reset(),
													},
												],
											},
										}
									: Object.keys(i.$state).reduce((c, a) => ((c[a] = i.$state[a]), c), {}),
							}),
								i._getters &&
									i._getters.length &&
									r.instanceData.state.push({
										type: Jt(i.$id),
										key: "getters",
										editable: !1,
										value: i._getters.reduce((c, a) => {
											try {
												c[a] = i[a];
											} catch (u) {
												c[a] = u;
											}
											return c;
										}, {}),
									}));
						});
					}
				}),
				n.on.getInspectorTree((r) => {
					if (r.app === e && r.inspectorId === j) {
						let o = [t];
						((o = o.concat(Array.from(t._s.values()))),
							(r.rootNodes = (
								r.filter
									? o.filter((s) =>
											"$id" in s
												? s.$id.toLowerCase().includes(r.filter.toLowerCase())
												: Bo.toLowerCase().includes(r.filter.toLowerCase()),
										)
									: o
							).map(oa)));
					}
				}),
				(globalThis.$pinia = t),
				n.on.getInspectorState((r) => {
					if (r.app === e && r.inspectorId === j) {
						let o = r.nodeId === "_root" ? t : t._s.get(r.nodeId);
						if (!o) return;
						o && (r.nodeId !== "_root" && (globalThis.$store = T(o)), (r.state = sa(o)));
					}
				}),
				n.on.editInspectorState((r) => {
					if (r.app === e && r.inspectorId === j) {
						let o = r.nodeId === "_root" ? t : t._s.get(r.nodeId);
						if (!o) return x(`store "${r.nodeId}" not found`, "error");
						let { path: s } = r;
						(ir(o)
							? s.unshift("state")
							: (s.length !== 1 ||
									(!o._customProperties.has(s[0]) && !Fo(o, s[0])) ||
									s[0] in o.$state) &&
								s.unshift("$state"),
							(Je = !1),
							r.set(o, s, r.state.value),
							(Je = !0));
					}
				}),
				n.on.editComponentState((r) => {
					if (r.type.startsWith("\u{1F34D}")) {
						let o = r.type.replace(/^🍍\s*/, ""),
							s = t._s.get(o);
						if (!s) return x(`store "${o}" not found`, "error");
						let { path: i } = r;
						if (i[0] !== "state")
							return x(`Invalid path for store "${o}":
${i}
Only state can be modified.`);
						((i[0] = "$state"), (Je = !1), r.set(s, i, r.state.value), (Je = !0));
					}
				}));
		},
	);
});
/** @line 484 */
(api) => {
	if (typeof api.now !== "function")
		toastMessage(
			"You seem to be using an outdated version of Vue Devtools. Are you still using the Beta release instead of the stable one? You can find the links at https://devtools.vuejs.org/guide/installation.html.",
		);
	api.addTimelineLayer({
		id: MUTATIONS_LAYER_ID,
		label: `Pinia \u{1F34D}`,
		color: 15064968,
	});
	api.addInspector({
		id: INSPECTOR_ID,
		label: "Pinia \u{1F34D}",
		icon: "storage",
		treeFilterPlaceholder: "Search stores",
		actions: [
			{
				icon: "content_copy",
				action: () => {
					actionGlobalCopyState(pinia);
				},
				tooltip: "Serialize and copy the state",
			},
			{
				icon: "content_paste",
				action: async () => {
					await actionGlobalPasteState(pinia);
					api.sendInspectorTree(INSPECTOR_ID);
					api.sendInspectorState(INSPECTOR_ID);
				},
				tooltip: "Replace the state with the content of your clipboard",
			},
			{
				icon: "save",
				action: () => {
					actionGlobalSaveState(pinia);
				},
				tooltip: "Save the state as a JSON file",
			},
			{
				icon: "folder_open",
				action: async () => {
					await actionGlobalOpenStateFile(pinia);
					api.sendInspectorTree(INSPECTOR_ID);
					api.sendInspectorState(INSPECTOR_ID);
				},
				tooltip: "Import the state from a JSON file",
			},
		],
		nodeActions: [
			{
				icon: "restore",
				tooltip: 'Reset the state (with "$reset")',
				action: (nodeId) => {
					const store = pinia._s.get(nodeId);
					if (!store)
						toastMessage(`Cannot reset "${nodeId}" store because it wasn't found.`, "warn");
					else if (typeof store.$reset !== "function")
						toastMessage(
							`Cannot reset "${nodeId}" store because it doesn't have a "$reset" method implemented.`,
							"warn",
						);
					else {
						store.$reset();
						toastMessage(`Store "${nodeId}" reset.`);
					}
				},
			},
		],
	});
	api.on.inspectComponent((payload) => {
		const proxy = payload.componentInstance && payload.componentInstance.proxy;
		if (proxy && proxy._pStores) {
			const piniaStores = payload.componentInstance.proxy._pStores;
			Object.values(piniaStores).forEach((store) => {
				payload.instanceData.state.push({
					type: getStoreType(store.$id),
					key: "state",
					editable: true,
					value: store._isOptionsAPI
						? {
								_custom: {
									value: toRaw(store.$state),
									actions: [
										{
											icon: "restore",
											tooltip: "Reset the state of this store",
											action: () => store.$reset(),
										},
									],
								},
							}
						: Object.keys(store.$state).reduce((state, key) => {
								state[key] = store.$state[key];
								return state;
							}, {}),
				});
				if (store._getters && store._getters.length)
					payload.instanceData.state.push({
						type: getStoreType(store.$id),
						key: "getters",
						editable: false,
						value: store._getters.reduce((getters, key) => {
							try {
								getters[key] = store[key];
							} catch (error) {
								getters[key] = error;
							}
							return getters;
						}, {}),
					});
			});
		}
	});
	api.on.getInspectorTree((payload) => {
		if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
			let stores = [pinia];
			stores = stores.concat(Array.from(pinia._s.values()));
			payload.rootNodes = (
				payload.filter
					? stores.filter((store) =>
							"$id" in store
								? store.$id.toLowerCase().includes(payload.filter.toLowerCase())
								: PINIA_ROOT_LABEL.toLowerCase().includes(payload.filter.toLowerCase()),
						)
					: stores
			).map(formatStoreForInspectorTree);
		}
	});
	globalThis.$pinia = pinia;
	api.on.getInspectorState((payload) => {
		if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
			const inspectedStore = payload.nodeId === "_root" ? pinia : pinia._s.get(payload.nodeId);
			if (!inspectedStore) return;
			if (inspectedStore) {
				if (payload.nodeId !== "_root") globalThis.$store = toRaw(inspectedStore);
				payload.state = formatStoreForInspectorState(inspectedStore);
			}
		}
	});
	api.on.editInspectorState((payload) => {
		if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
			const inspectedStore = payload.nodeId === "_root" ? pinia : pinia._s.get(payload.nodeId);
			if (!inspectedStore) return toastMessage(`store "${payload.nodeId}" not found`, "error");
			const { path } = payload;
			if (!isPinia(inspectedStore)) {
				if (
					path.length !== 1 ||
					(!inspectedStore._customProperties.has(path[0]) &&
						!isWritableComputed(inspectedStore, path[0])) ||
					path[0] in inspectedStore.$state
				)
					path.unshift("$state");
			} else path.unshift("state");
			isTimelineActive = false;
			payload.set(inspectedStore, path, payload.state.value);
			isTimelineActive = true;
		}
	});
	api.on.editComponentState((payload) => {
		if (payload.type.startsWith("\u{1F34D}")) {
			const storeId = payload.type.replace(/^🍍\s*/, "");
			const store = pinia._s.get(storeId);
			if (!store) return toastMessage(`store "${storeId}" not found`, "error");
			const { path } = payload;
			if (path[0] !== "state")
				return toastMessage(`Invalid path for store "${storeId}":
${path}
Only state can be modified.`);
			path[0] = "$state";
			isTimelineActive = false;
			payload.set(store, path, payload.state.value);
			isTimelineActive = true;
		}
	});
};
/** @line 484 */
(n) => {
	(typeof n.now != "function" &&
		x(
			"You seem to be using an outdated version of Vue Devtools. Are you still using the Beta release instead of the stable one? You can find the links at https://devtools.vuejs.org/guide/installation.html.",
		),
		n.addTimelineLayer({ id: Ve, label: "Pinia \u{1F34D}", color: 15064968 }),
		n.addInspector({
			id: j,
			label: "Pinia \u{1F34D}",
			icon: "storage",
			treeFilterPlaceholder: "Search stores",
			actions: [
				{
					icon: "content_copy",
					action: () => {
						Zc(t);
					},
					tooltip: "Serialize and copy the state",
				},
				{
					icon: "content_paste",
					action: async () => {
						(await Qc(t), n.sendInspectorTree(j), n.sendInspectorState(j));
					},
					tooltip: "Replace the state with the content of your clipboard",
				},
				{
					icon: "save",
					action: () => {
						ea(t);
					},
					tooltip: "Save the state as a JSON file",
				},
				{
					icon: "folder_open",
					action: async () => {
						(await na(t), n.sendInspectorTree(j), n.sendInspectorState(j));
					},
					tooltip: "Import the state from a JSON file",
				},
			],
			nodeActions: [
				{
					icon: "restore",
					tooltip: 'Reset the state (with "$reset")',
					action: (r) => {
						let o = t._s.get(r);
						o
							? typeof o.$reset != "function"
								? x(
										`Cannot reset "${r}" store because it doesn't have a "$reset" method implemented.`,
										"warn",
									)
								: (o.$reset(), x(`Store "${r}" reset.`))
							: x(`Cannot reset "${r}" store because it wasn't found.`, "warn");
					},
				},
			],
		}),
		n.on.inspectComponent((r) => {
			let o = r.componentInstance && r.componentInstance.proxy;
			if (o && o._pStores) {
				let s = r.componentInstance.proxy._pStores;
				Object.values(s).forEach((i) => {
					(r.instanceData.state.push({
						type: Jt(i.$id),
						key: "state",
						editable: !0,
						value: i._isOptionsAPI
							? {
									_custom: {
										value: T(i.$state),
										actions: [
											{
												icon: "restore",
												tooltip: "Reset the state of this store",
												action: () => i.$reset(),
											},
										],
									},
								}
							: Object.keys(i.$state).reduce((c, a) => ((c[a] = i.$state[a]), c), {}),
					}),
						i._getters &&
							i._getters.length &&
							r.instanceData.state.push({
								type: Jt(i.$id),
								key: "getters",
								editable: !1,
								value: i._getters.reduce((c, a) => {
									try {
										c[a] = i[a];
									} catch (u) {
										c[a] = u;
									}
									return c;
								}, {}),
							}));
				});
			}
		}),
		n.on.getInspectorTree((r) => {
			if (r.app === e && r.inspectorId === j) {
				let o = [t];
				((o = o.concat(Array.from(t._s.values()))),
					(r.rootNodes = (
						r.filter
							? o.filter((s) =>
									"$id" in s
										? s.$id.toLowerCase().includes(r.filter.toLowerCase())
										: Bo.toLowerCase().includes(r.filter.toLowerCase()),
								)
							: o
					).map(oa)));
			}
		}),
		(globalThis.$pinia = t),
		n.on.getInspectorState((r) => {
			if (r.app === e && r.inspectorId === j) {
				let o = r.nodeId === "_root" ? t : t._s.get(r.nodeId);
				if (!o) return;
				o && (r.nodeId !== "_root" && (globalThis.$store = T(o)), (r.state = sa(o)));
			}
		}),
		n.on.editInspectorState((r) => {
			if (r.app === e && r.inspectorId === j) {
				let o = r.nodeId === "_root" ? t : t._s.get(r.nodeId);
				if (!o) return x(`store "${r.nodeId}" not found`, "error");
				let { path: s } = r;
				(ir(o)
					? s.unshift("state")
					: (s.length !== 1 ||
							(!o._customProperties.has(s[0]) && !Fo(o, s[0])) ||
							s[0] in o.$state) &&
						s.unshift("$state"),
					(Je = !1),
					r.set(o, s, r.state.value),
					(Je = !0));
			}
		}),
		n.on.editComponentState((r) => {
			if (r.type.startsWith("\u{1F34D}")) {
				let o = r.type.replace(/^🍍\s*/, ""),
					s = t._s.get(o);
				if (!s) return x(`store "${o}" not found`, "error");
				let { path: i } = r;
				if (i[0] !== "state")
					return x(`Invalid path for store "${o}":
${i}
Only state can be modified.`);
				((i[0] = "$state"), (Je = !1), r.set(s, i, r.state.value), (Je = !0));
			}
		}));
};
/** @line 484 */
(t) => {
	("function" != typeof t.now &&
		rk(
			"You seem to be using an outdated version of Vue Devtools. Are you still using the Beta release instead of the stable one? You can find the links at https://devtools.vuejs.org/guide/installation.html.",
		),
		t.addTimelineLayer({ id: rM, label: "Pinia 🍍", color: 0xe5df88 }),
		t.addInspector({
			id: rx,
			label: "Pinia 🍍",
			icon: "storage",
			treeFilterPlaceholder: "Search stores",
			actions: [
				{
					icon: "content_copy",
					action: () => {
						!(async function (e) {
							if (!rR())
								try {
									(await navigator.clipboard.writeText(JSON.stringify(e.state.value)),
										rk("Global state copied to clipboard."));
								} catch (e) {
									if (rA(e)) return;
									(rk(
										"Failed to serialize the state. Check the console for more details.",
										"error",
									),
										console.error(e));
								}
						})(o);
					},
					tooltip: "Serialize and copy the state",
				},
				{
					icon: "content_paste",
					action: async () => {
						(await (async function (e) {
							if (!rR())
								try {
									(rD(e, await navigator.clipboard.readText()),
										rk("Global state pasted from clipboard."));
								} catch (e) {
									if (rA(e)) return;
									(rk(
										"Failed to deserialize the state from clipboard. Check the console for more details.",
										"error",
									),
										console.error(e));
								}
						})(o),
							t.sendInspectorTree(rx),
							t.sendInspectorState(rx));
					},
					tooltip: "Replace the state with the content of your clipboard",
				},
				{
					icon: "save",
					action: () => {
						!(async function (e) {
							try {
								rw(
									new Blob([JSON.stringify(e.state.value)], { type: "text/plain;charset=utf-8" }),
									"pinia-state.json",
								);
							} catch (e) {
								(rk(
									"Failed to export the state as JSON. Check the console for more details.",
									"error",
								),
									console.error(e));
							}
						})(o);
					},
					tooltip: "Save the state as a JSON file",
				},
				{
					icon: "folder_open",
					action: async () => {
						(await (async function (e) {
							try {
								let t = await (!m &&
									(((m = document.createElement("input")).type = "file"), (m.accept = ".json")),
								function () {
									return new Promise((e, t) => {
										((m.onchange = async () => {
											let t = m.files;
											if (!t) return e(null);
											let n = t.item(0);
											return n ? e({ text: await n.text(), file: n }) : e(null);
										}),
											(m.oncancel = () => e(null)),
											(m.onerror = t),
											m.click());
									});
								})();
								if (!t) return;
								let { text: n, file: r } = t;
								(rD(e, n), rk(`Global state imported from "${r.name}".`));
							} catch (e) {
								(rk(
									"Failed to import the state from JSON. Check the console for more details.",
									"error",
								),
									console.error(e));
							}
						})(o),
							t.sendInspectorTree(rx),
							t.sendInspectorState(rx));
					},
					tooltip: "Import the state from a JSON file",
				},
			],
			nodeActions: [
				{
					icon: "restore",
					tooltip: 'Reset the state (with "$reset")',
					action: (e) => {
						let t = o._s.get(e);
						t
							? "function" != typeof t.$reset
								? rk(
										`Cannot reset "${e}" store because it doesn't have a "$reset" method implemented.`,
										"warn",
									)
								: (t.$reset(), rk(`Store "${e}" reset.`))
							: rk(`Cannot reset "${e}" store because it wasn't found.`, "warn");
					},
				},
			],
		}),
		t.on.inspectComponent((e) => {
			let t = e.componentInstance && e.componentInstance.proxy;
			t &&
				t._pStores &&
				Object.values(e.componentInstance.proxy._pStores).forEach((t) => {
					(e.instanceData.state.push({
						type: rH(t.$id),
						key: "state",
						editable: !0,
						value: t._isOptionsAPI
							? {
									_custom: {
										value: eW(t.$state),
										actions: [
											{
												icon: "restore",
												tooltip: "Reset the state of this store",
												action: () => t.$reset(),
											},
										],
									},
								}
							: Object.keys(t.$state).reduce((e, n) => ((e[n] = t.$state[n]), e), {}),
					}),
						t._getters &&
							t._getters.length &&
							e.instanceData.state.push({
								type: rH(t.$id),
								key: "getters",
								editable: !1,
								value: t._getters.reduce((e, n) => {
									try {
										e[n] = t[n];
									} catch (t) {
										e[n] = t;
									}
									return e;
								}, {}),
							}));
				});
		}),
		t.on.getInspectorTree((t) => {
			if (t.app === e && t.inspectorId === rx) {
				let e = [o];
				((e = e.concat(Array.from(o._s.values()))),
					(t.rootNodes = (
						t.filter
							? e.filter((e) =>
									"$id" in e
										? e.$id.toLowerCase().includes(t.filter.toLowerCase())
										: rV.toLowerCase().includes(t.filter.toLowerCase()),
								)
							: e
					).map(rL)));
			}
		}),
		(globalThis.$pinia = o),
		t.on.getInspectorState((t) => {
			if (t.app === e && t.inspectorId === rx) {
				let e = "_root" === t.nodeId ? o : o._s.get(t.nodeId);
				e &&
					e &&
					("_root" !== t.nodeId && (globalThis.$store = eW(e)),
					(t.state = (function (e) {
						if (rN(e)) {
							let t = Array.from(e._s.keys()),
								n = e._s;
							return {
								state: t.map((t) => ({ editable: !0, key: t, value: e.state.value[t] })),
								getters: t
									.filter((e) => n.get(e)._getters)
									.map((e) => {
										let t = n.get(e);
										return {
											editable: !1,
											key: e,
											value: t._getters.reduce((e, n) => ((e[n] = t[n]), e), {}),
										};
									}),
							};
						}
						let t = {
							state: Object.keys(e.$state).map((t) => ({
								editable: !0,
								key: t,
								value: e.$state[t],
							})),
						};
						return (
							e._getters &&
								e._getters.length &&
								(t.getters = e._getters.map((t) => ({ editable: rP(e, t), key: t, value: e[t] }))),
							e._customProperties.size &&
								(t.customProperties = Array.from(e._customProperties).map((t) => ({
									editable: !0,
									key: t,
									value: e[t],
								}))),
							t
						);
					})(e)));
			}
		}),
		t.on.editInspectorState((t) => {
			if (t.app === e && t.inspectorId === rx) {
				let e = "_root" === t.nodeId ? o : o._s.get(t.nodeId);
				if (!e) return rk(`store "${t.nodeId}" not found`, "error");
				let { path: n } = t;
				(rN(e)
					? n.unshift("state")
					: (1 !== n.length ||
							(!e._customProperties.has(n[0]) && !rP(e, n[0])) ||
							n[0] in e.$state) &&
						n.unshift("$state"),
					(rU = !1),
					t.set(e, n, t.state.value),
					(rU = !0));
			}
		}),
		t.on.editComponentState((e) => {
			if (e.type.startsWith("🍍")) {
				let t = e.type.replace(/^🍍\s*/, ""),
					n = o._s.get(t);
				if (!n) return rk(`store "${t}" not found`, "error");
				let { path: r } = e;
				if ("state" !== r[0])
					return rk(`Invalid path for store "${t}":
${r}
Only state can be modified.`);
				((r[0] = "$state"), (rU = !1), e.set(n, r, e.state.value), (rU = !0));
			}
		}));
};
/** @line 499 */
() => {
	!(async function (e) {
		if (!rR())
			try {
				(await navigator.clipboard.writeText(JSON.stringify(e.state.value)),
					rk("Global state copied to clipboard."));
			} catch (e) {
				if (rA(e)) return;
				(rk("Failed to serialize the state. Check the console for more details.", "error"),
					console.error(e));
			}
	})(o);
};
/** @line 506 */
async () => {
	(await (async function (e) {
		if (!rR())
			try {
				(rD(e, await navigator.clipboard.readText()), rk("Global state pasted from clipboard."));
			} catch (e) {
				if (rA(e)) return;
				(rk(
					"Failed to deserialize the state from clipboard. Check the console for more details.",
					"error",
				),
					console.error(e));
			}
	})(o),
		t.sendInspectorTree(rx),
		t.sendInspectorState(rx));
};
/** @line 515 */
() => {
	!(async function (e) {
		try {
			rw(
				new Blob([JSON.stringify(e.state.value)], { type: "text/plain;charset=utf-8" }),
				"pinia-state.json",
			);
		} catch (e) {
			(rk("Failed to export the state as JSON. Check the console for more details.", "error"),
				console.error(e));
		}
	})(o);
};
/** @line 522 */
async () => {
	(await (async function (e) {
		try {
			let t = await (!m &&
				(((m = document.createElement("input")).type = "file"), (m.accept = ".json")),
			function () {
				return new Promise((e, t) => {
					((m.onchange = async () => {
						let t = m.files;
						if (!t) return e(null);
						let n = t.item(0);
						return n ? e({ text: await n.text(), file: n }) : e(null);
					}),
						(m.oncancel = () => e(null)),
						(m.onerror = t),
						m.click());
				});
			})();
			if (!t) return;
			let { text: n, file: r } = t;
			(rD(e, n), rk(`Global state imported from "${r.name}".`));
		} catch (e) {
			(rk("Failed to import the state from JSON. Check the console for more details.", "error"),
				console.error(e));
		}
	})(o),
		t.sendInspectorTree(rx),
		t.sendInspectorState(rx));
};
/** @line 533 */
(nodeId) => {
	const store = pinia._s.get(nodeId);
	if (!store) toastMessage(`Cannot reset "${nodeId}" store because it wasn't found.`, "warn");
	else if (typeof store.$reset !== "function")
		toastMessage(
			`Cannot reset "${nodeId}" store because it doesn't have a "$reset" method implemented.`,
			"warn",
		);
	else {
		store.$reset();
		toastMessage(`Store "${nodeId}" reset.`);
	}
};
/** @line 533 */
(r) => {
	let o = t._s.get(r);
	o
		? typeof o.$reset != "function"
			? x(
					`Cannot reset "${r}" store because it doesn't have a "$reset" method implemented.`,
					"warn",
				)
			: (o.$reset(), x(`Store "${r}" reset.`))
		: x(`Cannot reset "${r}" store because it wasn't found.`, "warn");
};
/** @line 533 */
(e) => {
	let t = o._s.get(e);
	t
		? "function" != typeof t.$reset
			? rk(
					`Cannot reset "${e}" store because it doesn't have a "$reset" method implemented.`,
					"warn",
				)
			: (t.$reset(), rk(`Store "${e}" reset.`))
		: rk(`Cannot reset "${e}" store because it wasn't found.`, "warn");
};
/** @line 544 */
(payload) => {
	const proxy = payload.componentInstance && payload.componentInstance.proxy;
	if (proxy && proxy._pStores) {
		const piniaStores = payload.componentInstance.proxy._pStores;
		Object.values(piniaStores).forEach((store) => {
			payload.instanceData.state.push({
				type: getStoreType(store.$id),
				key: "state",
				editable: true,
				value: store._isOptionsAPI
					? {
							_custom: {
								value: toRaw(store.$state),
								actions: [
									{
										icon: "restore",
										tooltip: "Reset the state of this store",
										action: () => store.$reset(),
									},
								],
							},
						}
					: Object.keys(store.$state).reduce((state, key) => {
							state[key] = store.$state[key];
							return state;
						}, {}),
			});
			if (store._getters && store._getters.length)
				payload.instanceData.state.push({
					type: getStoreType(store.$id),
					key: "getters",
					editable: false,
					value: store._getters.reduce((getters, key) => {
						try {
							getters[key] = store[key];
						} catch (error) {
							getters[key] = error;
						}
						return getters;
					}, {}),
				});
		});
	}
};
/** @line 544 */
(r) => {
	let o = r.componentInstance && r.componentInstance.proxy;
	if (o && o._pStores) {
		let s = r.componentInstance.proxy._pStores;
		Object.values(s).forEach((i) => {
			(r.instanceData.state.push({
				type: Jt(i.$id),
				key: "state",
				editable: !0,
				value: i._isOptionsAPI
					? {
							_custom: {
								value: T(i.$state),
								actions: [
									{
										icon: "restore",
										tooltip: "Reset the state of this store",
										action: () => i.$reset(),
									},
								],
							},
						}
					: Object.keys(i.$state).reduce((c, a) => ((c[a] = i.$state[a]), c), {}),
			}),
				i._getters &&
					i._getters.length &&
					r.instanceData.state.push({
						type: Jt(i.$id),
						key: "getters",
						editable: !1,
						value: i._getters.reduce((c, a) => {
							try {
								c[a] = i[a];
							} catch (u) {
								c[a] = u;
							}
							return c;
						}, {}),
					}));
		});
	}
};
/** @line 544 */
(e) => {
	let t = e.componentInstance && e.componentInstance.proxy;
	t &&
		t._pStores &&
		Object.values(e.componentInstance.proxy._pStores).forEach((t) => {
			(e.instanceData.state.push({
				type: rH(t.$id),
				key: "state",
				editable: !0,
				value: t._isOptionsAPI
					? {
							_custom: {
								value: eW(t.$state),
								actions: [
									{
										icon: "restore",
										tooltip: "Reset the state of this store",
										action: () => t.$reset(),
									},
								],
							},
						}
					: Object.keys(t.$state).reduce((e, n) => ((e[n] = t.$state[n]), e), {}),
			}),
				t._getters &&
					t._getters.length &&
					e.instanceData.state.push({
						type: rH(t.$id),
						key: "getters",
						editable: !1,
						value: t._getters.reduce((e, n) => {
							try {
								e[n] = t[n];
							} catch (t) {
								e[n] = t;
							}
							return e;
						}, {}),
					}));
		});
};
/** @line 548 */
(store) => {
	payload.instanceData.state.push({
		type: getStoreType(store.$id),
		key: "state",
		editable: true,
		value: store._isOptionsAPI
			? {
					_custom: {
						value: toRaw(store.$state),
						actions: [
							{
								icon: "restore",
								tooltip: "Reset the state of this store",
								action: () => store.$reset(),
							},
						],
					},
				}
			: Object.keys(store.$state).reduce((state, key) => {
					state[key] = store.$state[key];
					return state;
				}, {}),
	});
	if (store._getters && store._getters.length)
		payload.instanceData.state.push({
			type: getStoreType(store.$id),
			key: "getters",
			editable: false,
			value: store._getters.reduce((getters, key) => {
				try {
					getters[key] = store[key];
				} catch (error) {
					getters[key] = error;
				}
				return getters;
			}, {}),
		});
};
/** @line 548 */
(i) => {
	(r.instanceData.state.push({
		type: Jt(i.$id),
		key: "state",
		editable: !0,
		value: i._isOptionsAPI
			? {
					_custom: {
						value: T(i.$state),
						actions: [
							{
								icon: "restore",
								tooltip: "Reset the state of this store",
								action: () => i.$reset(),
							},
						],
					},
				}
			: Object.keys(i.$state).reduce((c, a) => ((c[a] = i.$state[a]), c), {}),
	}),
		i._getters &&
			i._getters.length &&
			r.instanceData.state.push({
				type: Jt(i.$id),
				key: "getters",
				editable: !1,
				value: i._getters.reduce((c, a) => {
					try {
						c[a] = i[a];
					} catch (u) {
						c[a] = u;
					}
					return c;
				}, {}),
			}));
};
/** @line 581 */
(payload) => {
	if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
		let stores = [pinia];
		stores = stores.concat(Array.from(pinia._s.values()));
		payload.rootNodes = (
			payload.filter
				? stores.filter((store) =>
						"$id" in store
							? store.$id.toLowerCase().includes(payload.filter.toLowerCase())
							: PINIA_ROOT_LABEL.toLowerCase().includes(payload.filter.toLowerCase()),
					)
				: stores
		).map(formatStoreForInspectorTree);
	}
};
/** @line 581 */
(r) => {
	if (r.app === e && r.inspectorId === j) {
		let o = [t];
		((o = o.concat(Array.from(t._s.values()))),
			(r.rootNodes = (
				r.filter
					? o.filter((s) =>
							"$id" in s
								? s.$id.toLowerCase().includes(r.filter.toLowerCase())
								: Bo.toLowerCase().includes(r.filter.toLowerCase()),
						)
					: o
			).map(oa)));
	}
};
/** @line 589 */
(payload) => {
	if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
		const inspectedStore = payload.nodeId === "_root" ? pinia : pinia._s.get(payload.nodeId);
		if (!inspectedStore) return;
		if (inspectedStore) {
			if (payload.nodeId !== "_root") globalThis.$store = toRaw(inspectedStore);
			payload.state = formatStoreForInspectorState(inspectedStore);
		}
	}
};
/** @line 589 */
(r) => {
	if (r.app === e && r.inspectorId === j) {
		let o = r.nodeId === "_root" ? t : t._s.get(r.nodeId);
		if (!o) return;
		o && (r.nodeId !== "_root" && (globalThis.$store = T(o)), (r.state = sa(o)));
	}
};
/** @line 589 */
(t) => {
	if (t.app === e && t.inspectorId === rx) {
		let e = "_root" === t.nodeId ? o : o._s.get(t.nodeId);
		e &&
			e &&
			("_root" !== t.nodeId && (globalThis.$store = eW(e)),
			(t.state = (function (e) {
				if (rN(e)) {
					let t = Array.from(e._s.keys()),
						n = e._s;
					return {
						state: t.map((t) => ({ editable: !0, key: t, value: e.state.value[t] })),
						getters: t
							.filter((e) => n.get(e)._getters)
							.map((e) => {
								let t = n.get(e);
								return {
									editable: !1,
									key: e,
									value: t._getters.reduce((e, n) => ((e[n] = t[n]), e), {}),
								};
							}),
					};
				}
				let t = {
					state: Object.keys(e.$state).map((t) => ({ editable: !0, key: t, value: e.$state[t] })),
				};
				return (
					e._getters &&
						e._getters.length &&
						(t.getters = e._getters.map((t) => ({ editable: rP(e, t), key: t, value: e[t] }))),
					e._customProperties.size &&
						(t.customProperties = Array.from(e._customProperties).map((t) => ({
							editable: !0,
							key: t,
							value: e[t],
						}))),
					t
				);
			})(e)));
	}
};
/** @line 599 */
(payload) => {
	if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
		const inspectedStore = payload.nodeId === "_root" ? pinia : pinia._s.get(payload.nodeId);
		if (!inspectedStore) return toastMessage(`store "${payload.nodeId}" not found`, "error");
		const { path } = payload;
		if (!isPinia(inspectedStore)) {
			if (
				path.length !== 1 ||
				(!inspectedStore._customProperties.has(path[0]) &&
					!isWritableComputed(inspectedStore, path[0])) ||
				path[0] in inspectedStore.$state
			)
				path.unshift("$state");
		} else path.unshift("state");
		isTimelineActive = false;
		payload.set(inspectedStore, path, payload.state.value);
		isTimelineActive = true;
	}
};
/** @line 599 */
(r) => {
	if (r.app === e && r.inspectorId === j) {
		let o = r.nodeId === "_root" ? t : t._s.get(r.nodeId);
		if (!o) return x(`store "${r.nodeId}" not found`, "error");
		let { path: s } = r;
		(ir(o)
			? s.unshift("state")
			: (s.length !== 1 || (!o._customProperties.has(s[0]) && !Fo(o, s[0])) || s[0] in o.$state) &&
				s.unshift("$state"),
			(Je = !1),
			r.set(o, s, r.state.value),
			(Je = !0));
	}
};
/** @line 599 */
(t) => {
	if (t.app === e && t.inspectorId === rx) {
		let e = "_root" === t.nodeId ? o : o._s.get(t.nodeId);
		if (!e) return rk(`store "${t.nodeId}" not found`, "error");
		let { path: n } = t;
		(rN(e)
			? n.unshift("state")
			: (1 !== n.length || (!e._customProperties.has(n[0]) && !rP(e, n[0])) || n[0] in e.$state) &&
				n.unshift("$state"),
			(rU = !1),
			t.set(e, n, t.state.value),
			(rU = !0));
	}
};
/** @line 612 */
(payload) => {
	if (payload.type.startsWith("\u{1F34D}")) {
		const storeId = payload.type.replace(/^🍍\s*/, "");
		const store = pinia._s.get(storeId);
		if (!store) return toastMessage(`store "${storeId}" not found`, "error");
		const { path } = payload;
		if (path[0] !== "state")
			return toastMessage(`Invalid path for store "${storeId}":
${path}
Only state can be modified.`);
		path[0] = "$state";
		isTimelineActive = false;
		payload.set(store, path, payload.state.value);
		isTimelineActive = true;
	}
};
/** @line 612 */
(r) => {
	if (r.type.startsWith("\u{1F34D}")) {
		let o = r.type.replace(/^🍍\s*/, ""),
			s = t._s.get(o);
		if (!s) return x(`store "${o}" not found`, "error");
		let { path: i } = r;
		if (i[0] !== "state")
			return x(`Invalid path for store "${o}":
${i}
Only state can be modified.`);
		((i[0] = "$state"), (Je = !1), r.set(s, i, r.state.value), (Je = !0));
	}
};
/** @line 612 */
(e) => {
	if (e.type.startsWith("🍍")) {
		let t = e.type.replace(/^🍍\s*/, ""),
			n = o._s.get(t);
		if (!n) return rk(`store "${t}" not found`, "error");
		let { path: r } = e;
		if ("state" !== r[0])
			return rk(`Invalid path for store "${t}":
${r}
Only state can be modified.`);
		((r[0] = "$state"), (rU = !1), e.set(n, r, e.state.value), (rU = !0));
	}
};
/** @line 627 */
(function addStoreToDevtools(app, store) {
	if (!componentStateTypes.includes(getStoreType(store.$id)))
		componentStateTypes.push(getStoreType(store.$id));
	setupDevToolsPlugin(
		{
			id: "dev.esm.pinia",
			label: "Pinia \u{1F34D}",
			logo: "https://pinia.vuejs.org/logo.svg",
			packageName: "pinia",
			homepage: "https://pinia.vuejs.org",
			componentStateTypes,
			app,
			settings: {
				logStoreChanges: {
					label: "Notify about new/deleted stores",
					type: "boolean",
					defaultValue: true,
				},
			},
		},
		(api) => {
			const now = typeof api.now === "function" ? api.now.bind(api) : Date.now;
			store.$onAction(({ after, onError, name, args }) => {
				const groupId = runningActionId++;
				api.addTimelineEvent({
					layerId: MUTATIONS_LAYER_ID,
					event: {
						time: now(),
						title: "\u{1F6EB} " + name,
						subtitle: "start",
						data: {
							store: formatDisplay(store.$id),
							action: formatDisplay(name),
							args,
						},
						groupId,
					},
				});
				after((result) => {
					activeAction = void 0;
					api.addTimelineEvent({
						layerId: MUTATIONS_LAYER_ID,
						event: {
							time: now(),
							title: "\u{1F6EC} " + name,
							subtitle: "end",
							data: {
								store: formatDisplay(store.$id),
								action: formatDisplay(name),
								args,
								result,
							},
							groupId,
						},
					});
				});
				onError((error) => {
					activeAction = void 0;
					api.addTimelineEvent({
						layerId: MUTATIONS_LAYER_ID,
						event: {
							time: now(),
							logType: "error",
							title: "\u{1F4A5} " + name,
							subtitle: "end",
							data: {
								store: formatDisplay(store.$id),
								action: formatDisplay(name),
								args,
								error,
							},
							groupId,
						},
					});
				});
			}, true);
			store._customProperties.forEach((name) => {
				watch2(
					() => unref(store[name]),
					(newValue, oldValue) => {
						api.notifyComponentUpdate();
						api.sendInspectorState(INSPECTOR_ID);
						if (isTimelineActive)
							api.addTimelineEvent({
								layerId: MUTATIONS_LAYER_ID,
								event: {
									time: now(),
									title: "Change",
									subtitle: name,
									data: {
										newValue,
										oldValue,
									},
									groupId: activeAction,
								},
							});
					},
					{ deep: true },
				);
			});
			store.$subscribe(
				({ events, type }, state) => {
					api.notifyComponentUpdate();
					api.sendInspectorState(INSPECTOR_ID);
					if (!isTimelineActive) return;
					const eventData = {
						time: now(),
						title: formatMutationType(type),
						data: assign$1({ store: formatDisplay(store.$id) }, formatEventData(events)),
						groupId: activeAction,
					};
					if (type === "patch function") eventData.subtitle = "\u2935\uFE0F";
					else if (type === "patch object") eventData.subtitle = "\u{1F9E9}";
					else if (events && !Array.isArray(events)) eventData.subtitle = events.type;
					if (events)
						eventData.data["rawEvent(s)"] = {
							_custom: {
								display: "DebuggerEvent",
								type: "object",
								tooltip: "raw DebuggerEvent[]",
								value: events,
							},
						};
					api.addTimelineEvent({
						layerId: MUTATIONS_LAYER_ID,
						event: eventData,
					});
				},
				{
					detached: true,
					flush: "sync",
				},
			);
			const hotUpdate = store._hotUpdate;
			store._hotUpdate = markRaw((newStore) => {
				hotUpdate(newStore);
				api.addTimelineEvent({
					layerId: MUTATIONS_LAYER_ID,
					event: {
						time: now(),
						title: "\u{1F525} " + store.$id,
						subtitle: "HMR update",
						data: {
							store: formatDisplay(store.$id),
							info: formatDisplay(`HMR update`),
						},
					},
				});
				api.notifyComponentUpdate();
				api.sendInspectorTree(INSPECTOR_ID);
				api.sendInspectorState(INSPECTOR_ID);
			});
			const { $dispose } = store;
			store.$dispose = () => {
				$dispose();
				api.notifyComponentUpdate();
				api.sendInspectorTree(INSPECTOR_ID);
				api.sendInspectorState(INSPECTOR_ID);
				api.getSettings().logStoreChanges &&
					toastMessage(`Disposed "${store.$id}" store \u{1F5D1}`);
			};
			api.notifyComponentUpdate();
			api.sendInspectorTree(INSPECTOR_ID);
			api.sendInspectorState(INSPECTOR_ID);
			api.getSettings().logStoreChanges && toastMessage(`"${store.$id}" store installed \u{1F195}`);
		},
	);
});
/** @line 627 */
(function ua(e, t) {
	(qt.includes(Jt(t.$id)) || qt.push(Jt(t.$id)),
		yt(
			{
				id: "dev.esm.pinia",
				label: "Pinia \u{1F34D}",
				logo: "https://pinia.vuejs.org/logo.svg",
				packageName: "pinia",
				homepage: "https://pinia.vuejs.org",
				componentStateTypes: qt,
				app: e,
				settings: {
					logStoreChanges: {
						label: "Notify about new/deleted stores",
						type: "boolean",
						defaultValue: !0,
					},
				},
			},
			(n) => {
				let r = typeof n.now == "function" ? n.now.bind(n) : Date.now;
				(t.$onAction(({ after: i, onError: c, name: a, args: u }) => {
					let _ = Go++;
					(n.addTimelineEvent({
						layerId: Ve,
						event: {
							time: r(),
							title: "\u{1F6EB} " + a,
							subtitle: "start",
							data: { store: se(t.$id), action: se(a), args: u },
							groupId: _,
						},
					}),
						i((l) => {
							((Se = void 0),
								n.addTimelineEvent({
									layerId: Ve,
									event: {
										time: r(),
										title: "\u{1F6EC} " + a,
										subtitle: "end",
										data: { store: se(t.$id), action: se(a), args: u, result: l },
										groupId: _,
									},
								}));
						}),
						c((l) => {
							((Se = void 0),
								n.addTimelineEvent({
									layerId: Ve,
									event: {
										time: r(),
										logType: "error",
										title: "\u{1F4A5} " + a,
										subtitle: "end",
										data: { store: se(t.$id), action: se(a), args: u, error: l },
										groupId: _,
									},
								}));
						}));
				}, !0),
					t._customProperties.forEach((i) => {
						Dn(
							() => kt(t[i]),
							(c, a) => {
								(n.notifyComponentUpdate(),
									n.sendInspectorState(j),
									Je &&
										n.addTimelineEvent({
											layerId: Ve,
											event: {
												time: r(),
												title: "Change",
												subtitle: i,
												data: { newValue: c, oldValue: a },
												groupId: Se,
											},
										}));
							},
							{ deep: !0 },
						);
					}),
					t.$subscribe(
						({ events: i, type: c }, a) => {
							if ((n.notifyComponentUpdate(), n.sendInspectorState(j), !Je)) return;
							let u = {
								time: r(),
								title: ca(c),
								data: aa({ store: se(t.$id) }, ia(i)),
								groupId: Se,
							};
							(c === "patch function"
								? (u.subtitle = "\u2935\uFE0F")
								: c === "patch object"
									? (u.subtitle = "\u{1F9E9}")
									: i && !Array.isArray(i) && (u.subtitle = i.type),
								i &&
									(u.data["rawEvent(s)"] = {
										_custom: {
											display: "DebuggerEvent",
											type: "object",
											tooltip: "raw DebuggerEvent[]",
											value: i,
										},
									}),
								n.addTimelineEvent({ layerId: Ve, event: u }));
						},
						{ detached: !0, flush: "sync" },
					));
				let o = t._hotUpdate;
				t._hotUpdate = ve((i) => {
					(o(i),
						n.addTimelineEvent({
							layerId: Ve,
							event: {
								time: r(),
								title: "\u{1F525} " + t.$id,
								subtitle: "HMR update",
								data: { store: se(t.$id), info: se("HMR update") },
							},
						}),
						n.notifyComponentUpdate(),
						n.sendInspectorTree(j),
						n.sendInspectorState(j));
				});
				let { $dispose: s } = t;
				((t.$dispose = () => {
					(s(),
						n.notifyComponentUpdate(),
						n.sendInspectorTree(j),
						n.sendInspectorState(j),
						n.getSettings().logStoreChanges && x(`Disposed "${t.$id}" store \u{1F5D1}`));
				}),
					n.notifyComponentUpdate(),
					n.sendInspectorTree(j),
					n.sendInspectorState(j),
					n.getSettings().logStoreChanges && x(`"${t.$id}" store installed \u{1F195}`));
			},
		));
});
/** @line 642 */
(api) => {
	const now = typeof api.now === "function" ? api.now.bind(api) : Date.now;
	store.$onAction(({ after, onError, name, args }) => {
		const groupId = runningActionId++;
		api.addTimelineEvent({
			layerId: MUTATIONS_LAYER_ID,
			event: {
				time: now(),
				title: "\u{1F6EB} " + name,
				subtitle: "start",
				data: {
					store: formatDisplay(store.$id),
					action: formatDisplay(name),
					args,
				},
				groupId,
			},
		});
		after((result) => {
			activeAction = void 0;
			api.addTimelineEvent({
				layerId: MUTATIONS_LAYER_ID,
				event: {
					time: now(),
					title: "\u{1F6EC} " + name,
					subtitle: "end",
					data: {
						store: formatDisplay(store.$id),
						action: formatDisplay(name),
						args,
						result,
					},
					groupId,
				},
			});
		});
		onError((error) => {
			activeAction = void 0;
			api.addTimelineEvent({
				layerId: MUTATIONS_LAYER_ID,
				event: {
					time: now(),
					logType: "error",
					title: "\u{1F4A5} " + name,
					subtitle: "end",
					data: {
						store: formatDisplay(store.$id),
						action: formatDisplay(name),
						args,
						error,
					},
					groupId,
				},
			});
		});
	}, true);
	store._customProperties.forEach((name) => {
		watch2(
			() => unref(store[name]),
			(newValue, oldValue) => {
				api.notifyComponentUpdate();
				api.sendInspectorState(INSPECTOR_ID);
				if (isTimelineActive)
					api.addTimelineEvent({
						layerId: MUTATIONS_LAYER_ID,
						event: {
							time: now(),
							title: "Change",
							subtitle: name,
							data: {
								newValue,
								oldValue,
							},
							groupId: activeAction,
						},
					});
			},
			{ deep: true },
		);
	});
	store.$subscribe(
		({ events, type }, state) => {
			api.notifyComponentUpdate();
			api.sendInspectorState(INSPECTOR_ID);
			if (!isTimelineActive) return;
			const eventData = {
				time: now(),
				title: formatMutationType(type),
				data: assign$1({ store: formatDisplay(store.$id) }, formatEventData(events)),
				groupId: activeAction,
			};
			if (type === "patch function") eventData.subtitle = "\u2935\uFE0F";
			else if (type === "patch object") eventData.subtitle = "\u{1F9E9}";
			else if (events && !Array.isArray(events)) eventData.subtitle = events.type;
			if (events)
				eventData.data["rawEvent(s)"] = {
					_custom: {
						display: "DebuggerEvent",
						type: "object",
						tooltip: "raw DebuggerEvent[]",
						value: events,
					},
				};
			api.addTimelineEvent({
				layerId: MUTATIONS_LAYER_ID,
				event: eventData,
			});
		},
		{
			detached: true,
			flush: "sync",
		},
	);
	const hotUpdate = store._hotUpdate;
	store._hotUpdate = markRaw((newStore) => {
		hotUpdate(newStore);
		api.addTimelineEvent({
			layerId: MUTATIONS_LAYER_ID,
			event: {
				time: now(),
				title: "\u{1F525} " + store.$id,
				subtitle: "HMR update",
				data: {
					store: formatDisplay(store.$id),
					info: formatDisplay(`HMR update`),
				},
			},
		});
		api.notifyComponentUpdate();
		api.sendInspectorTree(INSPECTOR_ID);
		api.sendInspectorState(INSPECTOR_ID);
	});
	const { $dispose } = store;
	store.$dispose = () => {
		$dispose();
		api.notifyComponentUpdate();
		api.sendInspectorTree(INSPECTOR_ID);
		api.sendInspectorState(INSPECTOR_ID);
		api.getSettings().logStoreChanges && toastMessage(`Disposed "${store.$id}" store \u{1F5D1}`);
	};
	api.notifyComponentUpdate();
	api.sendInspectorTree(INSPECTOR_ID);
	api.sendInspectorState(INSPECTOR_ID);
	api.getSettings().logStoreChanges && toastMessage(`"${store.$id}" store installed \u{1F195}`);
};
/** @line 642 */
(n) => {
	let r = typeof n.now == "function" ? n.now.bind(n) : Date.now;
	(t.$onAction(({ after: i, onError: c, name: a, args: u }) => {
		let _ = Go++;
		(n.addTimelineEvent({
			layerId: Ve,
			event: {
				time: r(),
				title: "\u{1F6EB} " + a,
				subtitle: "start",
				data: { store: se(t.$id), action: se(a), args: u },
				groupId: _,
			},
		}),
			i((l) => {
				((Se = void 0),
					n.addTimelineEvent({
						layerId: Ve,
						event: {
							time: r(),
							title: "\u{1F6EC} " + a,
							subtitle: "end",
							data: { store: se(t.$id), action: se(a), args: u, result: l },
							groupId: _,
						},
					}));
			}),
			c((l) => {
				((Se = void 0),
					n.addTimelineEvent({
						layerId: Ve,
						event: {
							time: r(),
							logType: "error",
							title: "\u{1F4A5} " + a,
							subtitle: "end",
							data: { store: se(t.$id), action: se(a), args: u, error: l },
							groupId: _,
						},
					}));
			}));
	}, !0),
		t._customProperties.forEach((i) => {
			Dn(
				() => kt(t[i]),
				(c, a) => {
					(n.notifyComponentUpdate(),
						n.sendInspectorState(j),
						Je &&
							n.addTimelineEvent({
								layerId: Ve,
								event: {
									time: r(),
									title: "Change",
									subtitle: i,
									data: { newValue: c, oldValue: a },
									groupId: Se,
								},
							}));
				},
				{ deep: !0 },
			);
		}),
		t.$subscribe(
			({ events: i, type: c }, a) => {
				if ((n.notifyComponentUpdate(), n.sendInspectorState(j), !Je)) return;
				let u = { time: r(), title: ca(c), data: aa({ store: se(t.$id) }, ia(i)), groupId: Se };
				(c === "patch function"
					? (u.subtitle = "\u2935\uFE0F")
					: c === "patch object"
						? (u.subtitle = "\u{1F9E9}")
						: i && !Array.isArray(i) && (u.subtitle = i.type),
					i &&
						(u.data["rawEvent(s)"] = {
							_custom: {
								display: "DebuggerEvent",
								type: "object",
								tooltip: "raw DebuggerEvent[]",
								value: i,
							},
						}),
					n.addTimelineEvent({ layerId: Ve, event: u }));
			},
			{ detached: !0, flush: "sync" },
		));
	let o = t._hotUpdate;
	t._hotUpdate = ve((i) => {
		(o(i),
			n.addTimelineEvent({
				layerId: Ve,
				event: {
					time: r(),
					title: "\u{1F525} " + t.$id,
					subtitle: "HMR update",
					data: { store: se(t.$id), info: se("HMR update") },
				},
			}),
			n.notifyComponentUpdate(),
			n.sendInspectorTree(j),
			n.sendInspectorState(j));
	});
	let { $dispose: s } = t;
	((t.$dispose = () => {
		(s(),
			n.notifyComponentUpdate(),
			n.sendInspectorTree(j),
			n.sendInspectorState(j),
			n.getSettings().logStoreChanges && x(`Disposed "${t.$id}" store \u{1F5D1}`));
	}),
		n.notifyComponentUpdate(),
		n.sendInspectorTree(j),
		n.sendInspectorState(j),
		n.getSettings().logStoreChanges && x(`"${t.$id}" store installed \u{1F195}`));
};
/** @line 642 */
(e) => {
	let n = "function" == typeof e.now ? e.now.bind(e) : Date.now;
	(t.$onAction(({ after: r, onError: o, name: i, args: s }) => {
		let a = rz++;
		(e.addTimelineEvent({
			layerId: rM,
			event: {
				time: n(),
				title: "🛫 " + i,
				subtitle: "start",
				data: { store: rC(t.$id), action: rC(i), args: s },
				groupId: a,
			},
		}),
			r((r) => {
				((O = void 0),
					e.addTimelineEvent({
						layerId: rM,
						event: {
							time: n(),
							title: "🛬 " + i,
							subtitle: "end",
							data: { store: rC(t.$id), action: rC(i), args: s, result: r },
							groupId: a,
						},
					}));
			}),
			o((r) => {
				((O = void 0),
					e.addTimelineEvent({
						layerId: rM,
						event: {
							time: n(),
							logType: "error",
							title: "💥 " + i,
							subtitle: "end",
							data: { store: rC(t.$id), action: rC(i), args: s, error: r },
							groupId: a,
						},
					}));
			}));
	}, !0),
		t._customProperties.forEach((r) => {
			tp(
				() => eQ(t[r]),
				(t, o) => {
					(e.notifyComponentUpdate(),
						e.sendInspectorState(rx),
						rU &&
							e.addTimelineEvent({
								layerId: rM,
								event: {
									time: n(),
									title: "Change",
									subtitle: r,
									data: { newValue: t, oldValue: o },
									groupId: O,
								},
							}));
				},
				{ deep: !0 },
			);
		}),
		t.$subscribe(
			({ events: r, type: o }, i) => {
				if ((e.notifyComponentUpdate(), e.sendInspectorState(rx), !rU)) return;
				let s = {
					time: n(),
					title: (function (e) {
						switch (e) {
							case "direct":
								return "mutation";
							case "patch function":
							case "patch object":
								return "$patch";
							default:
								return "unknown";
						}
					})(o),
					data: r$(
						{ store: rC(t.$id) },
						r
							? Array.isArray(r)
								? r.reduce(
										(e, t) => (
											e.keys.push(t.key),
											e.operations.push(t.type),
											(e.oldValue[t.key] = t.oldValue),
											(e.newValue[t.key] = t.newValue),
											e
										),
										{ oldValue: {}, keys: [], operations: [], newValue: {} },
									)
								: {
										operation: rC(r.type),
										key: rC(r.key),
										oldValue: r.oldValue,
										newValue: r.newValue,
									}
							: {},
					),
					groupId: O,
				};
				("patch function" === o
					? (s.subtitle = "⤵️")
					: "patch object" === o
						? (s.subtitle = "🧩")
						: r && !Array.isArray(r) && (s.subtitle = r.type),
					r &&
						(s.data["rawEvent(s)"] = {
							_custom: {
								display: "DebuggerEvent",
								type: "object",
								tooltip: "raw DebuggerEvent[]",
								value: r,
							},
						}),
					e.addTimelineEvent({ layerId: rM, event: s }));
			},
			{ detached: !0, flush: "sync" },
		));
	let r = t._hotUpdate;
	t._hotUpdate = eF((o) => {
		(r(o),
			e.addTimelineEvent({
				layerId: rM,
				event: {
					time: n(),
					title: "🔥 " + t.$id,
					subtitle: "HMR update",
					data: { store: rC(t.$id), info: rC("HMR update") },
				},
			}),
			e.notifyComponentUpdate(),
			e.sendInspectorTree(rx),
			e.sendInspectorState(rx));
	});
	let { $dispose: o } = t;
	((t.$dispose = () => {
		(o(),
			e.notifyComponentUpdate(),
			e.sendInspectorTree(rx),
			e.sendInspectorState(rx),
			e.getSettings().logStoreChanges && rk(`Disposed "${t.$id}" store 🗑`));
	}),
		e.notifyComponentUpdate(),
		e.sendInspectorTree(rx),
		e.sendInspectorState(rx),
		e.getSettings().logStoreChanges && rk(`"${t.$id}" store installed 🆕`));
};
/** @line 644 */
({ after, onError, name, args }) => {
	const groupId = runningActionId++;
	api.addTimelineEvent({
		layerId: MUTATIONS_LAYER_ID,
		event: {
			time: now(),
			title: "\u{1F6EB} " + name,
			subtitle: "start",
			data: {
				store: formatDisplay(store.$id),
				action: formatDisplay(name),
				args,
			},
			groupId,
		},
	});
	after((result) => {
		activeAction = void 0;
		api.addTimelineEvent({
			layerId: MUTATIONS_LAYER_ID,
			event: {
				time: now(),
				title: "\u{1F6EC} " + name,
				subtitle: "end",
				data: {
					store: formatDisplay(store.$id),
					action: formatDisplay(name),
					args,
					result,
				},
				groupId,
			},
		});
	});
	onError((error) => {
		activeAction = void 0;
		api.addTimelineEvent({
			layerId: MUTATIONS_LAYER_ID,
			event: {
				time: now(),
				logType: "error",
				title: "\u{1F4A5} " + name,
				subtitle: "end",
				data: {
					store: formatDisplay(store.$id),
					action: formatDisplay(name),
					args,
					error,
				},
				groupId,
			},
		});
	});
};
/** @line 644 */
({ after: i, onError: c, name: a, args: u }) => {
	let _ = Go++;
	(n.addTimelineEvent({
		layerId: Ve,
		event: {
			time: r(),
			title: "\u{1F6EB} " + a,
			subtitle: "start",
			data: { store: se(t.$id), action: se(a), args: u },
			groupId: _,
		},
	}),
		i((l) => {
			((Se = void 0),
				n.addTimelineEvent({
					layerId: Ve,
					event: {
						time: r(),
						title: "\u{1F6EC} " + a,
						subtitle: "end",
						data: { store: se(t.$id), action: se(a), args: u, result: l },
						groupId: _,
					},
				}));
		}),
		c((l) => {
			((Se = void 0),
				n.addTimelineEvent({
					layerId: Ve,
					event: {
						time: r(),
						logType: "error",
						title: "\u{1F4A5} " + a,
						subtitle: "end",
						data: { store: se(t.$id), action: se(a), args: u, error: l },
						groupId: _,
					},
				}));
		}));
};
/** @line 660 */
(result) => {
	activeAction = void 0;
	api.addTimelineEvent({
		layerId: MUTATIONS_LAYER_ID,
		event: {
			time: now(),
			title: "\u{1F6EC} " + name,
			subtitle: "end",
			data: {
				store: formatDisplay(store.$id),
				action: formatDisplay(name),
				args,
				result,
			},
			groupId,
		},
	});
};
/** @line 660 */
(l) => {
	((Se = void 0),
		n.addTimelineEvent({
			layerId: Ve,
			event: {
				time: r(),
				title: "\u{1F6EC} " + a,
				subtitle: "end",
				data: { store: se(t.$id), action: se(a), args: u, result: l },
				groupId: _,
			},
		}));
};
/** @line 678 */
(error) => {
	activeAction = void 0;
	api.addTimelineEvent({
		layerId: MUTATIONS_LAYER_ID,
		event: {
			time: now(),
			logType: "error",
			title: "\u{1F4A5} " + name,
			subtitle: "end",
			data: {
				store: formatDisplay(store.$id),
				action: formatDisplay(name),
				args,
				error,
			},
			groupId,
		},
	});
};
/** @line 678 */
(l) => {
	((Se = void 0),
		n.addTimelineEvent({
			layerId: Ve,
			event: {
				time: r(),
				logType: "error",
				title: "\u{1F4A5} " + a,
				subtitle: "end",
				data: { store: se(t.$id), action: se(a), args: u, error: l },
				groupId: _,
			},
		}));
};
/** @line 698 */
(name) => {
	watch2(
		() => unref(store[name]),
		(newValue, oldValue) => {
			api.notifyComponentUpdate();
			api.sendInspectorState(INSPECTOR_ID);
			if (isTimelineActive)
				api.addTimelineEvent({
					layerId: MUTATIONS_LAYER_ID,
					event: {
						time: now(),
						title: "Change",
						subtitle: name,
						data: {
							newValue,
							oldValue,
						},
						groupId: activeAction,
					},
				});
		},
		{ deep: true },
	);
};
/** @line 698 */
(i) => {
	Dn(
		() => kt(t[i]),
		(c, a) => {
			(n.notifyComponentUpdate(),
				n.sendInspectorState(j),
				Je &&
					n.addTimelineEvent({
						layerId: Ve,
						event: {
							time: r(),
							title: "Change",
							subtitle: i,
							data: { newValue: c, oldValue: a },
							groupId: Se,
						},
					}));
		},
		{ deep: !0 },
	);
};
/** @line 699 */
(newValue, oldValue) => {
	api.notifyComponentUpdate();
	api.sendInspectorState(INSPECTOR_ID);
	if (isTimelineActive)
		api.addTimelineEvent({
			layerId: MUTATIONS_LAYER_ID,
			event: {
				time: now(),
				title: "Change",
				subtitle: name,
				data: {
					newValue,
					oldValue,
				},
				groupId: activeAction,
			},
		});
};
/** @line 699 */
(c, a) => {
	(n.notifyComponentUpdate(),
		n.sendInspectorState(j),
		Je &&
			n.addTimelineEvent({
				layerId: Ve,
				event: {
					time: r(),
					title: "Change",
					subtitle: i,
					data: { newValue: c, oldValue: a },
					groupId: Se,
				},
			}));
};
/** @line 717 */
({ events, type }, state) => {
	api.notifyComponentUpdate();
	api.sendInspectorState(INSPECTOR_ID);
	if (!isTimelineActive) return;
	const eventData = {
		time: now(),
		title: formatMutationType(type),
		data: assign$1({ store: formatDisplay(store.$id) }, formatEventData(events)),
		groupId: activeAction,
	};
	if (type === "patch function") eventData.subtitle = "\u2935\uFE0F";
	else if (type === "patch object") eventData.subtitle = "\u{1F9E9}";
	else if (events && !Array.isArray(events)) eventData.subtitle = events.type;
	if (events)
		eventData.data["rawEvent(s)"] = {
			_custom: {
				display: "DebuggerEvent",
				type: "object",
				tooltip: "raw DebuggerEvent[]",
				value: events,
			},
		};
	api.addTimelineEvent({
		layerId: MUTATIONS_LAYER_ID,
		event: eventData,
	});
};
/** @line 717 */
({ events: i, type: c }, a) => {
	if ((n.notifyComponentUpdate(), n.sendInspectorState(j), !Je)) return;
	let u = { time: r(), title: ca(c), data: aa({ store: se(t.$id) }, ia(i)), groupId: Se };
	(c === "patch function"
		? (u.subtitle = "\u2935\uFE0F")
		: c === "patch object"
			? (u.subtitle = "\u{1F9E9}")
			: i && !Array.isArray(i) && (u.subtitle = i.type),
		i &&
			(u.data["rawEvent(s)"] = {
				_custom: {
					display: "DebuggerEvent",
					type: "object",
					tooltip: "raw DebuggerEvent[]",
					value: i,
				},
			}),
		n.addTimelineEvent({ layerId: Ve, event: u }));
};
/** @line 717 */
({ events: r, type: o }, i) => {
	if ((e.notifyComponentUpdate(), e.sendInspectorState(rx), !rU)) return;
	let s = {
		time: n(),
		title: (function (e) {
			switch (e) {
				case "direct":
					return "mutation";
				case "patch function":
				case "patch object":
					return "$patch";
				default:
					return "unknown";
			}
		})(o),
		data: r$(
			{ store: rC(t.$id) },
			r
				? Array.isArray(r)
					? r.reduce(
							(e, t) => (
								e.keys.push(t.key),
								e.operations.push(t.type),
								(e.oldValue[t.key] = t.oldValue),
								(e.newValue[t.key] = t.newValue),
								e
							),
							{ oldValue: {}, keys: [], operations: [], newValue: {} },
						)
					: { operation: rC(r.type), key: rC(r.key), oldValue: r.oldValue, newValue: r.newValue }
				: {},
		),
		groupId: O,
	};
	("patch function" === o
		? (s.subtitle = "⤵️")
		: "patch object" === o
			? (s.subtitle = "🧩")
			: r && !Array.isArray(r) && (s.subtitle = r.type),
		r &&
			(s.data["rawEvent(s)"] = {
				_custom: {
					display: "DebuggerEvent",
					type: "object",
					tooltip: "raw DebuggerEvent[]",
					value: r,
				},
			}),
		e.addTimelineEvent({ layerId: rM, event: s }));
};
/** @line 745 */
(newStore) => {
	hotUpdate(newStore);
	api.addTimelineEvent({
		layerId: MUTATIONS_LAYER_ID,
		event: {
			time: now(),
			title: "\u{1F525} " + store.$id,
			subtitle: "HMR update",
			data: {
				store: formatDisplay(store.$id),
				info: formatDisplay(`HMR update`),
			},
		},
	});
	api.notifyComponentUpdate();
	api.sendInspectorTree(INSPECTOR_ID);
	api.sendInspectorState(INSPECTOR_ID);
};
/** @line 745 */
(i) => {
	(o(i),
		n.addTimelineEvent({
			layerId: Ve,
			event: {
				time: r(),
				title: "\u{1F525} " + t.$id,
				subtitle: "HMR update",
				data: { store: se(t.$id), info: se("HMR update") },
			},
		}),
		n.notifyComponentUpdate(),
		n.sendInspectorTree(j),
		n.sendInspectorState(j));
};
/** @line 764 */
() => {
	$dispose();
	api.notifyComponentUpdate();
	api.sendInspectorTree(INSPECTOR_ID);
	api.sendInspectorState(INSPECTOR_ID);
	api.getSettings().logStoreChanges && toastMessage(`Disposed "${store.$id}" store \u{1F5D1}`);
};
/** @line 764 */
() => {
	(s(),
		n.notifyComponentUpdate(),
		n.sendInspectorTree(j),
		n.sendInspectorState(j),
		n.getSettings().logStoreChanges && x(`Disposed "${t.$id}" store \u{1F5D1}`));
};
/** @line 787 */
(function patchActionForGrouping(store, actionNames, wrapWithProxy) {
	const actions = actionNames.reduce((storeActions, actionName) => {
		storeActions[actionName] = toRaw(store)[actionName];
		return storeActions;
	}, {});
	for (const actionName in actions)
		store[actionName] = function () {
			const _actionId = runningActionId;
			const trackedStore = wrapWithProxy
				? new Proxy(store, {
						get(...args) {
							activeAction = _actionId;
							return Reflect.get(...args);
						},
						set(...args) {
							activeAction = _actionId;
							return Reflect.set(...args);
						},
					})
				: store;
			activeAction = _actionId;
			const retValue = actions[actionName].apply(trackedStore, arguments);
			activeAction = void 0;
			return retValue;
		};
});
/** @line 787 */
(function ko(e, t, n) {
	let r = t.reduce((o, s) => ((o[s] = T(e)[s]), o), {});
	for (let o in r)
		e[o] = function () {
			let s = Go,
				i = n
					? new Proxy(e, {
							get(...a) {
								return ((Se = s), Reflect.get(...a));
							},
							set(...a) {
								return ((Se = s), Reflect.set(...a));
							},
						})
					: e;
			Se = s;
			let c = r[o].apply(i, arguments);
			return ((Se = void 0), c);
		};
});
/** @line 787 */
(function rG(e, t, n) {
	let r = t.reduce((t, n) => ((t[n] = eW(e)[n]), t), {});
	for (let t in r)
		e[t] = function () {
			let o = rz,
				i = n
					? new Proxy(e, {
							get: (...e) => ((O = o), Reflect.get(...e)),
							set: (...e) => ((O = o), Reflect.set(...e)),
						})
					: e;
			O = o;
			let s = r[t].apply(i, arguments);
			return ((O = void 0), s);
		};
});
/** @line 792 */
(function () {
	const _actionId = runningActionId;
	const trackedStore = wrapWithProxy
		? new Proxy(store, {
				get(...args) {
					activeAction = _actionId;
					return Reflect.get(...args);
				},
				set(...args) {
					activeAction = _actionId;
					return Reflect.set(...args);
				},
			})
		: store;
	activeAction = _actionId;
	const retValue = actions[actionName].apply(trackedStore, arguments);
	activeAction = void 0;
	return retValue;
});
/** @line 792 */
(function () {
	let s = Go,
		i = n
			? new Proxy(e, {
					get(...a) {
						return ((Se = s), Reflect.get(...a));
					},
					set(...a) {
						return ((Se = s), Reflect.set(...a));
					},
				})
			: e;
	Se = s;
	let c = r[o].apply(i, arguments);
	return ((Se = void 0), c);
});
/** @line 792 */
(function () {
	let o = rz,
		i = n
			? new Proxy(e, {
					get: (...e) => ((O = o), Reflect.get(...e)),
					set: (...e) => ((O = o), Reflect.set(...e)),
				})
			: e;
	O = o;
	let s = r[t].apply(i, arguments);
	return ((O = void 0), s);
});
/** @line 813 */
(function devtoolsPlugin({ app, store, options }) {
	if (store.$id.startsWith("__hot:")) return;
	store._isOptionsAPI = !!options.state;
	if (!store._p._testing) {
		patchActionForGrouping(store, Object.keys(options.actions), store._isOptionsAPI);
		const originalHotUpdate = store._hotUpdate;
		toRaw(store)._hotUpdate = function (newStore) {
			originalHotUpdate.apply(this, arguments);
			patchActionForGrouping(
				store,
				Object.keys(newStore._hmrPayload.actions),
				!!store._isOptionsAPI,
			);
		};
	}
	addStoreToDevtools(app, store);
});
/** @line 813 */
(function fa({ app: e, store: t, options: n }) {
	if (!t.$id.startsWith("__hot:")) {
		if (((t._isOptionsAPI = !!n.state), !t._p._testing)) {
			ko(t, Object.keys(n.actions), t._isOptionsAPI);
			let r = t._hotUpdate;
			T(t)._hotUpdate = function (o) {
				(r.apply(this, arguments), ko(t, Object.keys(o._hmrPayload.actions), !!t._isOptionsAPI));
			};
		}
		ua(e, t);
	}
});
/** @line 813 */
(function rK({ app: e, store: t, options: n }) {
	if (!t.$id.startsWith("__hot:")) {
		if (((t._isOptionsAPI = !!n.state), !t._p._testing)) {
			rG(t, Object.keys(n.actions), t._isOptionsAPI);
			let e = t._hotUpdate;
			eW(t)._hotUpdate = function (n) {
				(e.apply(this, arguments), rG(t, Object.keys(n._hmrPayload.actions), !!t._isOptionsAPI));
			};
		}
		(rj.includes(rH(t.$id)) || rj.push(rH(t.$id)),
			nD(
				{
					id: "dev.esm.pinia",
					label: "Pinia 🍍",
					logo: "https://pinia.vuejs.org/logo.svg",
					packageName: "pinia",
					homepage: "https://pinia.vuejs.org",
					componentStateTypes: rj,
					app: e,
					settings: {
						logStoreChanges: {
							label: "Notify about new/deleted stores",
							type: "boolean",
							defaultValue: !0,
						},
					},
				},
				(e) => {
					let n = "function" == typeof e.now ? e.now.bind(e) : Date.now;
					(t.$onAction(({ after: r, onError: o, name: i, args: s }) => {
						let a = rz++;
						(e.addTimelineEvent({
							layerId: rM,
							event: {
								time: n(),
								title: "🛫 " + i,
								subtitle: "start",
								data: { store: rC(t.$id), action: rC(i), args: s },
								groupId: a,
							},
						}),
							r((r) => {
								((O = void 0),
									e.addTimelineEvent({
										layerId: rM,
										event: {
											time: n(),
											title: "🛬 " + i,
											subtitle: "end",
											data: { store: rC(t.$id), action: rC(i), args: s, result: r },
											groupId: a,
										},
									}));
							}),
							o((r) => {
								((O = void 0),
									e.addTimelineEvent({
										layerId: rM,
										event: {
											time: n(),
											logType: "error",
											title: "💥 " + i,
											subtitle: "end",
											data: { store: rC(t.$id), action: rC(i), args: s, error: r },
											groupId: a,
										},
									}));
							}));
					}, !0),
						t._customProperties.forEach((r) => {
							tp(
								() => eQ(t[r]),
								(t, o) => {
									(e.notifyComponentUpdate(),
										e.sendInspectorState(rx),
										rU &&
											e.addTimelineEvent({
												layerId: rM,
												event: {
													time: n(),
													title: "Change",
													subtitle: r,
													data: { newValue: t, oldValue: o },
													groupId: O,
												},
											}));
								},
								{ deep: !0 },
							);
						}),
						t.$subscribe(
							({ events: r, type: o }, i) => {
								if ((e.notifyComponentUpdate(), e.sendInspectorState(rx), !rU)) return;
								let s = {
									time: n(),
									title: (function (e) {
										switch (e) {
											case "direct":
												return "mutation";
											case "patch function":
											case "patch object":
												return "$patch";
											default:
												return "unknown";
										}
									})(o),
									data: r$(
										{ store: rC(t.$id) },
										r
											? Array.isArray(r)
												? r.reduce(
														(e, t) => (
															e.keys.push(t.key),
															e.operations.push(t.type),
															(e.oldValue[t.key] = t.oldValue),
															(e.newValue[t.key] = t.newValue),
															e
														),
														{ oldValue: {}, keys: [], operations: [], newValue: {} },
													)
												: {
														operation: rC(r.type),
														key: rC(r.key),
														oldValue: r.oldValue,
														newValue: r.newValue,
													}
											: {},
									),
									groupId: O,
								};
								("patch function" === o
									? (s.subtitle = "⤵️")
									: "patch object" === o
										? (s.subtitle = "🧩")
										: r && !Array.isArray(r) && (s.subtitle = r.type),
									r &&
										(s.data["rawEvent(s)"] = {
											_custom: {
												display: "DebuggerEvent",
												type: "object",
												tooltip: "raw DebuggerEvent[]",
												value: r,
											},
										}),
									e.addTimelineEvent({ layerId: rM, event: s }));
							},
							{ detached: !0, flush: "sync" },
						));
					let r = t._hotUpdate;
					t._hotUpdate = eF((o) => {
						(r(o),
							e.addTimelineEvent({
								layerId: rM,
								event: {
									time: n(),
									title: "🔥 " + t.$id,
									subtitle: "HMR update",
									data: { store: rC(t.$id), info: rC("HMR update") },
								},
							}),
							e.notifyComponentUpdate(),
							e.sendInspectorTree(rx),
							e.sendInspectorState(rx));
					});
					let { $dispose: o } = t;
					((t.$dispose = () => {
						(o(),
							e.notifyComponentUpdate(),
							e.sendInspectorTree(rx),
							e.sendInspectorState(rx),
							e.getSettings().logStoreChanges && rk(`Disposed "${t.$id}" store 🗑`));
					}),
						e.notifyComponentUpdate(),
						e.sendInspectorTree(rx),
						e.sendInspectorState(rx),
						e.getSettings().logStoreChanges && rk(`"${t.$id}" store installed 🆕`));
				},
			));
	}
});
/** @line 830 */
(function createPinia() {
	const scope = effectScope(true);
	const state = scope.run(() => ref({}));
	let _p = [];
	let toBeInstalled = [];
	const pinia = markRaw({
		install(app) {
			setActivePinia(pinia);
			pinia._a = app;
			app.provide(piniaSymbol, pinia);
			app.config.globalProperties.$pinia = pinia;
			if (
				typeof __VUE_PROD_DEVTOOLS__ !== "undefined" &&
				__VUE_PROD_DEVTOOLS__ &&
				true &&
				IS_CLIENT
			)
				registerPiniaDevtools(app, pinia);
			toBeInstalled.forEach((plugin) => _p.push(plugin));
			toBeInstalled = [];
		},
		use(plugin) {
			if (!this._a) toBeInstalled.push(plugin);
			else _p.push(plugin);
			return this;
		},
		_p,
		_a: null,
		_e: scope,
		_s: /* @__PURE__ */ new Map(),
		state,
	});
	if (
		typeof __VUE_PROD_DEVTOOLS__ !== "undefined" &&
		__VUE_PROD_DEVTOOLS__ &&
		true &&
		IS_CLIENT &&
		typeof Proxy !== "undefined"
	)
		pinia.use(devtoolsPlugin);
	return pinia;
});
/** @line 830 */
(function da() {
	let e = Vt(!0),
		t = e.run(() => Ke({})),
		n = [],
		r = [],
		o = ve({
			install(s) {
				(Ot(o),
					(o._a = s),
					s.provide(Zt, o),
					(s.config.globalProperties.$pinia = o),
					typeof __VUE_PROD_DEVTOOLS__ < "u" && __VUE_PROD_DEVTOOLS__ && Ze && la(s, o),
					r.forEach((i) => n.push(i)),
					(r = []));
			},
			use(s) {
				return (this._a ? n.push(s) : r.push(s), this);
			},
			_p: n,
			_a: null,
			_e: e,
			_s: new Map(),
			state: t,
		});
	return (
		typeof __VUE_PROD_DEVTOOLS__ < "u" &&
			__VUE_PROD_DEVTOOLS__ &&
			Ze &&
			typeof Proxy < "u" &&
			o.use(fa),
		o
	);
});
/** @line 836 */
({
	method(app) {
		setActivePinia(pinia);
		pinia._a = app;
		app.provide(piniaSymbol, pinia);
		app.config.globalProperties.$pinia = pinia;
		if (typeof __VUE_PROD_DEVTOOLS__ !== "undefined" && __VUE_PROD_DEVTOOLS__ && true && IS_CLIENT)
			registerPiniaDevtools(app, pinia);
		toBeInstalled.forEach((plugin) => _p.push(plugin));
		toBeInstalled = [];
	},
});
/** @line 836 */
({
	method(s) {
		(Ot(o),
			(o._a = s),
			s.provide(Zt, o),
			(s.config.globalProperties.$pinia = o),
			typeof __VUE_PROD_DEVTOOLS__ < "u" && __VUE_PROD_DEVTOOLS__ && Ze && la(s, o),
			r.forEach((i) => n.push(i)),
			(r = []));
	},
});
/** @line 867 */
(function disposePinia(pinia) {
	pinia._e.stop();
	pinia._s.clear();
	pinia._p.splice(0);
	pinia.state.value = {};
	pinia._a = null;
});
/** @line 867 */
(function pa(e) {
	(e._e.stop(), e._s.clear(), e._p.splice(0), (e.state.value = {}), (e._a = null));
});
/** @line 917 */
(function acceptHMRUpdate(initialUseStore, hot) {
	if (true) return () => {};
	return (newModule) => {
		const pinia = hot.data.pinia || initialUseStore._pinia;
		if (!pinia) return;
		hot.data.pinia = pinia;
		for (const exportName in newModule) {
			const useStore = newModule[exportName];
			if (isUseStore(useStore) && pinia._s.has(useStore.$id)) {
				const id = useStore.$id;
				if (id !== initialUseStore.$id) {
					diagnostics.PINIA_R1005({
						from: initialUseStore.$id,
						to: id,
					});
					return hot.invalidate();
				}
				const existingStore = pinia._s.get(id);
				if (!existingStore) {
					console.log(`[Pinia]: skipping hmr because store doesn't exist yet`);
					return;
				}
				useStore(pinia, existingStore);
			}
		}
	};
});
/** @line 919 */
(newModule) => {
	const pinia = hot.data.pinia || initialUseStore._pinia;
	if (!pinia) return;
	hot.data.pinia = pinia;
	for (const exportName in newModule) {
		const useStore = newModule[exportName];
		if (isUseStore(useStore) && pinia._s.has(useStore.$id)) {
			const id = useStore.$id;
			if (id !== initialUseStore.$id) {
				diagnostics.PINIA_R1005({
					from: initialUseStore.$id,
					to: id,
				});
				return hot.invalidate();
			}
			const existingStore = pinia._s.get(id);
			if (!existingStore) {
				console.log(`[Pinia]: skipping hmr because store doesn't exist yet`);
				return;
			}
			useStore(pinia, existingStore);
		}
	}
};
/** @line 946 */
(function addSubscription(subscriptions, callback, detached, onCleanup = noop) {
	subscriptions.add(callback);
	const removeSubscription = () => {
		subscriptions.delete(callback) && onCleanup();
	};
	if (!detached && getCurrentScope()) onScopeDispose(removeSubscription);
	return removeSubscription;
});
/** @line 946 */
(function xo(e, t, n, r = nr) {
	e.add(t);
	let o = () => {
		e.delete(t) && r();
	};
	return (!n && je() && lt(o), o);
});
/** @line 971 */
(function mergeReactiveObjects(target2, patchToApply) {
	if (target2 instanceof Map && patchToApply instanceof Map)
		patchToApply.forEach((value, key) => target2.set(key, value));
	else if (target2 instanceof Set && patchToApply instanceof Set)
		patchToApply.forEach(target2.add, target2);
	for (const key in patchToApply) {
		if (!Object.hasOwn(patchToApply, key)) continue;
		const subPatch = patchToApply[key];
		const targetValue = target2[key];
		if (
			isPlainObject2(targetValue) &&
			isPlainObject2(subPatch) &&
			Object.hasOwn(target2, key) &&
			!isRef(subPatch) &&
			!isReactive(subPatch)
		) {
			target2[key] = mergeReactiveObjects(targetValue, subPatch);
			const targetRef = toRaw(target2)[key];
			if (isRef(targetRef) && isShallow(targetRef)) triggerRef(targetRef);
		} else target2[key] = subPatch;
	}
	return target2;
});
/** @line 971 */
(function rr(e, t) {
	e instanceof Map && t instanceof Map
		? t.forEach((n, r) => e.set(r, n))
		: e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!Object.hasOwn(t, n)) continue;
		let r = t[n],
			o = e[n];
		if (Ao(o) && Ao(r) && Object.hasOwn(e, n) && !I(r) && !W(r)) {
			e[n] = rr(o, r);
			let s = T(e)[n];
			I(s) && M(s) && On(s);
		} else e[n] = r;
	}
	return e;
});
/** @line 1010 */
(function createOptionsStore(id, options, pinia, hot) {
	const { state, actions, getters } = options;
	const initialState = pinia.state.value[id];
	let store;
	function setup() {
		if (!initialState && true) pinia.state.value[id] = state ? state() : {};
		const localState = false
			? toRefs(ref(state ? state() : {}).value)
			: toRefs(pinia.state.value[id]);
		return assign(
			localState,
			actions,
			Object.keys(getters || {}).reduce((computedGetters, name) => {
				if (false)
					diagnostics.PINIA_R1002({
						name,
						id,
					});
				computedGetters[name] = markRaw(
					computed2(() => {
						setActivePinia(pinia);
						const store2 = pinia._s.get(id);
						return getters[name].call(store2, store2);
					}),
				);
				return computedGetters;
			}, {}),
		);
	}
	store = createSetupStore(id, setup, options, pinia, hot, true);
	return store;
});
/** @line 1010 */
(function ya(e, t, n, r) {
	let { state: o, actions: s, getters: i } = t,
		c = n.state.value[e],
		a;
	function u() {
		c || (n.state.value[e] = o ? o() : {});
		let _ = vn(n.state.value[e]);
		return ue(
			_,
			s,
			Object.keys(i || {}).reduce(
				(l, p) => (
					(l[p] = ve(
						In(() => {
							Ot(n);
							let d = n._s.get(e);
							return i[p].call(d, d);
						}),
					)),
					l
				),
				{},
			),
		);
	}
	return ((a = zo(e, u, t, n, r, !0)), a);
});
/** @line 1014 */
(function setup() {
	if (!initialState && true) pinia.state.value[id] = state ? state() : {};
	const localState = false
		? toRefs(ref(state ? state() : {}).value)
		: toRefs(pinia.state.value[id]);
	return assign(
		localState,
		actions,
		Object.keys(getters || {}).reduce((computedGetters, name) => {
			if (false)
				diagnostics.PINIA_R1002({
					name,
					id,
				});
			computedGetters[name] = markRaw(
				computed2(() => {
					setActivePinia(pinia);
					const store2 = pinia._s.get(id);
					return getters[name].call(store2, store2);
				}),
			);
			return computedGetters;
		}, {}),
	);
});
/** @line 1014 */
(function u() {
	c || (n.state.value[e] = o ? o() : {});
	let _ = vn(n.state.value[e]);
	return ue(
		_,
		s,
		Object.keys(i || {}).reduce(
			(l, p) => (
				(l[p] = ve(
					In(() => {
						Ot(n);
						let d = n._s.get(e);
						return i[p].call(d, d);
					}),
				)),
				l
			),
			{},
		),
	);
});
/** @line 1019 */
(computedGetters, name) => {
	if (false)
		diagnostics.PINIA_R1002({
			name,
			id,
		});
	computedGetters[name] = markRaw(
		computed2(() => {
			setActivePinia(pinia);
			const store2 = pinia._s.get(id);
			return getters[name].call(store2, store2);
		}),
	);
	return computedGetters;
};
/** @line 1019 */
(l, p) => (
	(l[p] = ve(
		In(() => {
			Ot(n);
			let d = n._s.get(e);
			return i[p].call(d, d);
		}),
	)),
	l
);
/** @line 1035 */
(function createSetupStore($id, setup, options = {}, pinia, hot, isOptionsStore) {
	let scope;
	const optionsForPlugin = assign({ actions: {} }, options);
	if (false) throw new Error("Pinia destroyed");
	const $subscribeOptions = { deep: true };
	if (false)
		$subscribeOptions.onTrigger = (event) => {
			if (isListening) debuggerEvents = event;
			else if (isListening === false && !store._hotUpdating) {
				if (Array.isArray(debuggerEvents)) debuggerEvents.push(event);
				else
					console.error(
						"\u{1F34D} debuggerEvents should be an array. This is most likely an internal Pinia bug.",
					);
			}
		};
	let isListening;
	let isSyncListening;
	let subscriptions = /* @__PURE__ */ new Set();
	let actionSubscriptions = /* @__PURE__ */ new Set();
	let debuggerEvents;
	const initialState = pinia.state.value[$id];
	if (!isOptionsStore && !initialState && true) pinia.state.value[$id] = {};
	const hotState = /* @__PURE__ */ ref({});
	let activeListener;
	function $patch(partialStateOrMutator) {
		let subscriptionMutation;
		isListening = isSyncListening = false;
		if (false) debuggerEvents = [];
		if (typeof partialStateOrMutator === "function") {
			partialStateOrMutator(pinia.state.value[$id]);
			subscriptionMutation = {
				type: "patch function",
				storeId: $id,
				events: debuggerEvents,
			};
		} else {
			mergeReactiveObjects(pinia.state.value[$id], partialStateOrMutator);
			subscriptionMutation = {
				type: "patch object",
				payload: partialStateOrMutator,
				storeId: $id,
				events: debuggerEvents,
			};
		}
		const myListenerId = (activeListener = /* @__PURE__ */ Symbol());
		nextTick().then(() => {
			if (activeListener === myListenerId) isListening = true;
		});
		isSyncListening = true;
		triggerSubscriptions(subscriptions, subscriptionMutation, pinia.state.value[$id]);
	}
	const $reset = isOptionsStore
		? function $reset2() {
				const { state } = options;
				const newState = state ? state() : {};
				this.$patch(($state) => {
					assign($state, newState);
				});
			}
		: false
			? () => {
					throw new Error(
						`\u{1F34D}: Store "${$id}" is built using the setup syntax and does not implement $reset().`,
					);
				}
			: noop;
	function $dispose() {
		scope.stop();
		subscriptions.clear();
		actionSubscriptions.clear();
		if (false) {
			const registeredStore = pinia._s.get($id);
			if (registeredStore && registeredStore !== store) diagnostics.PINIA_R1008({ id: $id });
		}
		pinia._s.delete($id);
	}
	const action = (fn, name = "") => {
		if (ACTION_MARKER in fn) {
			fn[ACTION_NAME] = name;
			return fn;
		}
		const wrappedAction = function () {
			setActivePinia(pinia);
			const args = Array.from(arguments);
			const afterCallbackSet = /* @__PURE__ */ new Set();
			const onErrorCallbackSet = /* @__PURE__ */ new Set();
			function after(callback) {
				afterCallbackSet.add(callback);
			}
			function onError(callback) {
				onErrorCallbackSet.add(callback);
			}
			triggerSubscriptions(actionSubscriptions, {
				args,
				name: wrappedAction[ACTION_NAME],
				store,
				after,
				onError,
			});
			let ret;
			try {
				ret = fn.apply(this && this.$id === $id ? this : store, args);
			} catch (error) {
				triggerSubscriptions(onErrorCallbackSet, error);
				throw error;
			}
			if (ret instanceof Promise)
				return ret
					.then((value) => {
						triggerSubscriptions(afterCallbackSet, value);
						return value;
					})
					.catch((error) => {
						triggerSubscriptions(onErrorCallbackSet, error);
						return Promise.reject(error);
					});
			triggerSubscriptions(afterCallbackSet, ret);
			return ret;
		};
		wrappedAction[ACTION_MARKER] = true;
		wrappedAction[ACTION_NAME] = name;
		return wrappedAction;
	};
	const _hmrPayload = /* @__PURE__ */ markRaw({
		actions: {},
		getters: {},
		state: [],
		stateKeys: {},
		hotState,
	});
	const partialStore = {
		_p: pinia,
		$id,
		$onAction: addSubscription.bind(null, actionSubscriptions),
		$patch,
		$reset,
		$subscribe(callback, options2 = {}) {
			if (subscriptions.has(callback)) {
				if (false) diagnostics.PINIA_R1007({ id: $id });
				return noop;
			}
			const removeSubscription = addSubscription(subscriptions, callback, options2.detached, () =>
				stopWatcher(),
			);
			const stopWatcher = scope.run(() =>
				watch2(
					() => pinia.state.value[$id],
					(state) => {
						if (options2.flush === "sync" ? isSyncListening : isListening)
							callback(
								{
									storeId: $id,
									type: "direct",
									events: debuggerEvents,
								},
								state,
							);
					},
					assign({}, $subscribeOptions, options2),
				),
			);
			return removeSubscription;
		},
		$dispose,
	};
	const store = reactive(
		typeof __VUE_PROD_DEVTOOLS__ !== "undefined" && __VUE_PROD_DEVTOOLS__ && true && IS_CLIENT
			? assign(
					{
						_hmrPayload,
						_customProperties: markRaw(/* @__PURE__ */ new Set()),
					},
					partialStore,
				)
			: partialStore,
	);
	pinia._s.set($id, store);
	const setupStore = ((pinia._a && pinia._a.runWithContext) || fallbackRunWithContext)(() =>
		pinia._e.run(() => (scope = effectScope()).run(() => setup({ action }))),
	);
	for (const key in setupStore) {
		const prop = setupStore[key];
		if ((isRef(prop) && !isComputed(prop)) || isReactive(prop)) {
			if (false) hotState.value[key] = toRef(setupStore, key);
			else if (!isOptionsStore) {
				if (initialState && shouldHydrate(prop)) {
					if (isRef(prop)) prop.value = initialState[key];
					else {
						if (prop instanceof Set || prop instanceof Map) prop.clear();
						else if (Array.isArray(prop)) prop.length = 0;
						mergeReactiveObjects(prop, initialState[key]);
					}
				}
				pinia.state.value[$id][key] = prop;
			}
			if (false) {
				_hmrPayload.state.push(key);
				const stateValue = isRef(prop) ? prop.value : prop;
				if (isPlainObject2(stateValue) && !(isRef(prop) && isShallow(prop)))
					_hmrPayload.stateKeys[key] = Object.keys(stateValue);
			}
		} else if (typeof prop === "function") {
			setupStore[key] = false ? prop : action(prop, key);
			if (false) _hmrPayload.actions[key] = prop;
			optionsForPlugin.actions[key] = prop;
		} else if (false) {
			if (isComputed(prop)) {
				_hmrPayload.getters[key] = isOptionsStore ? options.getters[key] : prop;
				if (IS_CLIENT) (setupStore._getters || (setupStore._getters = markRaw([]))).push(key);
			}
		}
	}
	assign(store, setupStore);
	assign(toRaw(store), setupStore);
	Object.defineProperty(store, "$state", {
		get: () => (false ? hotState.value : pinia.state.value[$id]),
		set: (state) => {
			if (false) throw new Error("cannot set hotState");
			$patch(($state) => {
				assign($state, state);
			});
		},
	});
	if (false)
		store._hotUpdate = markRaw((newStore) => {
			store._hotUpdating = true;
			Object.keys(store._hmrPayload.getters).forEach((key) => {
				if (!(key in newStore._hmrPayload.getters)) delete store[key];
			});
			Object.keys(store._hmrPayload.actions).forEach((key) => {
				if (!(key in newStore._hmrPayload.actions)) delete store[key];
			});
			newStore._hmrPayload.state.forEach((stateKey) => {
				if (stateKey in store.$state) {
					const newStateTarget = newStore.$state[stateKey];
					const oldStateSource = store.$state[stateKey];
					const newStoreProperty = toRaw(newStore)[stateKey];
					if (!(isRef(newStoreProperty) && isShallow(newStoreProperty))) {
						if (
							Object.hasOwn(newStore._hmrPayload.stateKeys, stateKey) &&
							typeof newStateTarget === "object" &&
							isPlainObject2(newStateTarget) &&
							isPlainObject2(oldStateSource)
						) {
							if (isShallow(newStoreProperty)) {
								for (const key in oldStateSource)
									if (Object.hasOwn(oldStateSource, key) && key in newStateTarget)
										newStateTarget[key] = oldStateSource[key];
								triggerRef(newStoreProperty);
							} else patchObject(newStateTarget, oldStateSource);
							const oldStateKeys = store._hmrPayload.stateKeys[stateKey];
							if (oldStateKeys) {
								for (const key in oldStateSource)
									if (Object.hasOwn(oldStateSource, key) && !oldStateKeys.includes(key))
										newStateTarget[key] = oldStateSource[key];
							}
							if (isShallow(newStoreProperty)) triggerRef(newStoreProperty);
						} else newStore.$state[stateKey] = oldStateSource;
					}
				}
				store[stateKey] = toRef(newStore.$state, stateKey);
			});
			Object.keys(store.$state).forEach((stateKey) => {
				if (!(stateKey in newStore.$state)) delete store[stateKey];
			});
			isListening = false;
			isSyncListening = false;
			pinia.state.value[$id] = toRef(newStore._hmrPayload, "hotState");
			isSyncListening = true;
			nextTick().then(() => {
				isListening = true;
			});
			for (const actionName in newStore._hmrPayload.actions) {
				const actionFn = newStore[actionName];
				store[actionName] = action(actionFn, actionName);
			}
			for (const getterName in newStore._hmrPayload.getters) {
				const getter = newStore._hmrPayload.getters[getterName];
				const getterValue = isOptionsStore
					? computed2(() => {
							setActivePinia(pinia);
							return getter.call(store, store);
						})
					: getter;
				store[getterName] = getterValue;
			}
			store._hmrPayload = newStore._hmrPayload;
			store._getters = newStore._getters;
			store._hotUpdating = false;
		});
	if (typeof __VUE_PROD_DEVTOOLS__ !== "undefined" && __VUE_PROD_DEVTOOLS__ && true && IS_CLIENT) {
		const nonEnumerable = {
			writable: true,
			configurable: true,
			enumerable: false,
		};
		["_p", "_hmrPayload", "_getters", "_customProperties"].forEach((p) => {
			Object.defineProperty(store, p, assign({ value: store[p] }, nonEnumerable));
		});
	}
	pinia._p.forEach((extender) => {
		const extensions = scope.run(() =>
			extender({
				store,
				app: pinia._a,
				pinia,
				options: optionsForPlugin,
			}),
		);
		if (typeof __VUE_PROD_DEVTOOLS__ !== "undefined" && __VUE_PROD_DEVTOOLS__ && true && IS_CLIENT)
			Object.keys(extensions || {}).forEach((key) => store._customProperties.add(key));
		if (false)
			for (const key in extensions) {
				const value = extensions[key];
				if (typeof value === "object" && !isRef(value) && !isReactive(value) && !value?.__v_skip)
					diagnostics.PINIA_R1006({
						key,
						id: $id,
					});
			}
		assign(store, extensions);
	});
	if (false) diagnostics.PINIA_R1003({ id: store.$id });
	if (initialState && isOptionsStore && options.hydrate)
		options.hydrate(store.$state, initialState);
	isListening = true;
	isSyncListening = true;
	return store;
});
/** @line 1035 */
(function zo(e, t, n = {}, r, o, s) {
	let i,
		c = ue({ actions: {} }, n),
		a = { deep: !0 },
		u,
		_,
		l = new Set(),
		p = new Set(),
		d,
		f = r.state.value[e];
	!s && !f && (r.state.value[e] = {});
	let O = Ke({}),
		E;
	function h(v) {
		let m;
		((u = _ = !1),
			typeof v == "function"
				? (v(r.state.value[e]), (m = { type: "patch function", storeId: e, events: d }))
				: (rr(r.state.value[e], v),
					(m = { type: "patch object", payload: v, storeId: e, events: d })));
		let V = (E = Symbol());
		(Lr().then(() => {
			E === V && (u = !0);
		}),
			(_ = !0),
			qe(l, m, r.state.value[e]));
	}
	let w = s
		? function () {
				let { state: m } = n,
					V = m ? m() : {};
				this.$patch((X) => {
					ue(X, V);
				});
			}
		: nr;
	function S() {
		(i.stop(), l.clear(), p.clear(), r._s.delete(e));
	}
	let U = (v, m = "") => {
			if (Lo in v) return ((v[tr] = m), v);
			let V = function () {
				Ot(r);
				let X = Array.from(arguments),
					q = new Set(),
					ee = new Set();
				function Ae(L) {
					q.add(L);
				}
				function te(L) {
					ee.add(L);
				}
				qe(p, { args: X, name: V[tr], store: y, after: Ae, onError: te });
				let N;
				try {
					N = v.apply(this && this.$id === e ? this : y, X);
				} catch (L) {
					throw (qe(ee, L), L);
				}
				return N instanceof Promise
					? N.then((L) => (qe(q, L), L)).catch((L) => (qe(ee, L), Promise.reject(L)))
					: (qe(q, N), N);
			};
			return ((V[Lo] = !0), (V[tr] = m), V);
		},
		G = ve({ actions: {}, getters: {}, state: [], stateKeys: {}, hotState: O }),
		k = {
			_p: r,
			$id: e,
			$onAction: xo.bind(null, p),
			$patch: h,
			$reset: w,
			$subscribe(v, m = {}) {
				if (l.has(v)) return nr;
				let V = xo(l, v, m.detached, () => X()),
					X = i.run(() =>
						Dn(
							() => r.state.value[e],
							(q) => {
								(m.flush === "sync" ? _ : u) && v({ storeId: e, type: "direct", events: d }, q);
							},
							ue({}, a, m),
						),
					);
				return V;
			},
			$dispose: S,
		},
		y = He(
			typeof __VUE_PROD_DEVTOOLS__ < "u" && __VUE_PROD_DEVTOOLS__ && Ze
				? ue({ _hmrPayload: G, _customProperties: ve(new Set()) }, k)
				: k,
		);
	r._s.set(e, y);
	let R = ((r._a && r._a.runWithContext) || ga)(() =>
		r._e.run(() => (i = Vt()).run(() => t({ action: U }))),
	);
	for (let v in R) {
		let m = R[v];
		(I(m) && !ma(m)) || W(m)
			? s ||
				(f &&
					Yo(m) &&
					(I(m)
						? (m.value = f[v])
						: (m instanceof Set || m instanceof Map
								? m.clear()
								: Array.isArray(m) && (m.length = 0),
							rr(m, f[v]))),
				(r.state.value[e][v] = m))
			: typeof m == "function" && ((R[v] = U(m, v)), (c.actions[v] = m));
	}
	if (
		(ue(y, R),
		ue(T(y), R),
		Object.defineProperty(y, "$state", {
			get: () => r.state.value[e],
			set: (v) => {
				h((m) => {
					ue(m, v);
				});
			},
		}),
		typeof __VUE_PROD_DEVTOOLS__ < "u" && __VUE_PROD_DEVTOOLS__ && Ze)
	) {
		let v = { writable: !0, configurable: !0, enumerable: !1 };
		["_p", "_hmrPayload", "_getters", "_customProperties"].forEach((m) => {
			Object.defineProperty(y, m, ue({ value: y[m] }, v));
		});
	}
	return (
		r._p.forEach((v) => {
			let m = i.run(() => v({ store: y, app: r._a, pinia: r, options: c }));
			(typeof __VUE_PROD_DEVTOOLS__ < "u" &&
				__VUE_PROD_DEVTOOLS__ &&
				Ze &&
				Object.keys(m || {}).forEach((V) => y._customProperties.add(V)),
				ue(y, m));
		}),
		f && s && n.hydrate && n.hydrate(y.$state, f),
		(u = !0),
		(_ = !0),
		y
	);
});
/** @line 1042 */
(event) => {
	if (isListening) debuggerEvents = event;
	else if (isListening === false && !store._hotUpdating) {
		if (Array.isArray(debuggerEvents)) debuggerEvents.push(event);
		else
			console.error(
				"\u{1F34D} debuggerEvents should be an array. This is most likely an internal Pinia bug.",
			);
	}
};
/** @line 1062 */
(function $patch(partialStateOrMutator) {
	let subscriptionMutation;
	isListening = isSyncListening = false;
	if (false) debuggerEvents = [];
	if (typeof partialStateOrMutator === "function") {
		partialStateOrMutator(pinia.state.value[$id]);
		subscriptionMutation = {
			type: "patch function",
			storeId: $id,
			events: debuggerEvents,
		};
	} else {
		mergeReactiveObjects(pinia.state.value[$id], partialStateOrMutator);
		subscriptionMutation = {
			type: "patch object",
			payload: partialStateOrMutator,
			storeId: $id,
			events: debuggerEvents,
		};
	}
	const myListenerId = (activeListener = /* @__PURE__ */ Symbol());
	nextTick().then(() => {
		if (activeListener === myListenerId) isListening = true;
	});
	isSyncListening = true;
	triggerSubscriptions(subscriptions, subscriptionMutation, pinia.state.value[$id]);
});
/** @line 1062 */
(function h(v) {
	let m;
	((u = _ = !1),
		typeof v == "function"
			? (v(r.state.value[e]), (m = { type: "patch function", storeId: e, events: d }))
			: (rr(r.state.value[e], v),
				(m = { type: "patch object", payload: v, storeId: e, events: d })));
	let V = (E = Symbol());
	(Lr().then(() => {
		E === V && (u = !0);
	}),
		(_ = !0),
		qe(l, m, r.state.value[e]));
});
/** @line 1090 */
(function $reset2() {
	const { state } = options;
	const newState = state ? state() : {};
	this.$patch(($state) => {
		assign($state, newState);
	});
});
/** @line 1090 */
(function () {
	let { state: m } = n,
		V = m ? m() : {};
	this.$patch((X) => {
		ue(X, V);
	});
});
/** @line 1099 */
(function $dispose() {
	scope.stop();
	subscriptions.clear();
	actionSubscriptions.clear();
	if (false) {
		const registeredStore = pinia._s.get($id);
		if (registeredStore && registeredStore !== store) diagnostics.PINIA_R1008({ id: $id });
	}
	pinia._s.delete($id);
});
/** @line 1114 */
(fn, name = "") => {
	if (ACTION_MARKER in fn) {
		fn[ACTION_NAME] = name;
		return fn;
	}
	const wrappedAction = function () {
		setActivePinia(pinia);
		const args = Array.from(arguments);
		const afterCallbackSet = /* @__PURE__ */ new Set();
		const onErrorCallbackSet = /* @__PURE__ */ new Set();
		function after(callback) {
			afterCallbackSet.add(callback);
		}
		function onError(callback) {
			onErrorCallbackSet.add(callback);
		}
		triggerSubscriptions(actionSubscriptions, {
			args,
			name: wrappedAction[ACTION_NAME],
			store,
			after,
			onError,
		});
		let ret;
		try {
			ret = fn.apply(this && this.$id === $id ? this : store, args);
		} catch (error) {
			triggerSubscriptions(onErrorCallbackSet, error);
			throw error;
		}
		if (ret instanceof Promise)
			return ret
				.then((value) => {
					triggerSubscriptions(afterCallbackSet, value);
					return value;
				})
				.catch((error) => {
					triggerSubscriptions(onErrorCallbackSet, error);
					return Promise.reject(error);
				});
		triggerSubscriptions(afterCallbackSet, ret);
		return ret;
	};
	wrappedAction[ACTION_MARKER] = true;
	wrappedAction[ACTION_NAME] = name;
	return wrappedAction;
};
/** @line 1114 */
(v, m = "") => {
	if (Lo in v) return ((v[tr] = m), v);
	let V = function () {
		Ot(r);
		let X = Array.from(arguments),
			q = new Set(),
			ee = new Set();
		function Ae(L) {
			q.add(L);
		}
		function te(L) {
			ee.add(L);
		}
		qe(p, { args: X, name: V[tr], store: y, after: Ae, onError: te });
		let N;
		try {
			N = v.apply(this && this.$id === e ? this : y, X);
		} catch (L) {
			throw (qe(ee, L), L);
		}
		return N instanceof Promise
			? N.then((L) => (qe(q, L), L)).catch((L) => (qe(ee, L), Promise.reject(L)))
			: (qe(q, N), N);
	};
	return ((V[Lo] = !0), (V[tr] = m), V);
};
/** @line 1114 */
(t, n = "") => {
	if (rZ in t) return ((t[rX] = n), t);
	let o = function () {
		let n;
		r_(r);
		let i = Array.from(arguments),
			s = new Set(),
			a = new Set();
		rJ(d, {
			args: i,
			name: o[rX],
			store: O,
			after: function (e) {
				s.add(e);
			},
			onError: function (e) {
				a.add(e);
			},
		});
		try {
			n = t.apply(this && this.$id === e ? this : O, i);
		} catch (e) {
			throw (rJ(a, e), e);
		}
		return n instanceof Promise
			? n.then((e) => (rJ(s, e), e)).catch((e) => (rJ(a, e), Promise.reject(e)))
			: (rJ(s, n), n);
	};
	return ((o[rZ] = !0), (o[rX] = n), o);
};
/** @line 1119 */
(function () {
	setActivePinia(pinia);
	const args = Array.from(arguments);
	const afterCallbackSet = /* @__PURE__ */ new Set();
	const onErrorCallbackSet = /* @__PURE__ */ new Set();
	function after(callback) {
		afterCallbackSet.add(callback);
	}
	function onError(callback) {
		onErrorCallbackSet.add(callback);
	}
	triggerSubscriptions(actionSubscriptions, {
		args,
		name: wrappedAction[ACTION_NAME],
		store,
		after,
		onError,
	});
	let ret;
	try {
		ret = fn.apply(this && this.$id === $id ? this : store, args);
	} catch (error) {
		triggerSubscriptions(onErrorCallbackSet, error);
		throw error;
	}
	if (ret instanceof Promise)
		return ret
			.then((value) => {
				triggerSubscriptions(afterCallbackSet, value);
				return value;
			})
			.catch((error) => {
				triggerSubscriptions(onErrorCallbackSet, error);
				return Promise.reject(error);
			});
	triggerSubscriptions(afterCallbackSet, ret);
	return ret;
});
/** @line 1119 */
(function () {
	Ot(r);
	let X = Array.from(arguments),
		q = new Set(),
		ee = new Set();
	function Ae(L) {
		q.add(L);
	}
	function te(L) {
		ee.add(L);
	}
	qe(p, { args: X, name: V[tr], store: y, after: Ae, onError: te });
	let N;
	try {
		N = v.apply(this && this.$id === e ? this : y, X);
	} catch (L) {
		throw (qe(ee, L), L);
	}
	return N instanceof Promise
		? N.then((L) => (qe(q, L), L)).catch((L) => (qe(ee, L), Promise.reject(L)))
		: (qe(q, N), N);
});
/** @line 1119 */
(function () {
	let n;
	r_(r);
	let i = Array.from(arguments),
		s = new Set(),
		a = new Set();
	rJ(d, {
		args: i,
		name: o[rX],
		store: O,
		after: function (e) {
			s.add(e);
		},
		onError: function (e) {
			a.add(e);
		},
	});
	try {
		n = t.apply(this && this.$id === e ? this : O, i);
	} catch (e) {
		throw (rJ(a, e), e);
	}
	return n instanceof Promise
		? n.then((e) => (rJ(s, e), e)).catch((e) => (rJ(a, e), Promise.reject(e)))
		: (rJ(s, n), n);
});
/** @line 1171 */
({
	method(callback, options2 = {}) {
		if (subscriptions.has(callback)) {
			if (false) diagnostics.PINIA_R1007({ id: $id });
			return noop;
		}
		const removeSubscription = addSubscription(subscriptions, callback, options2.detached, () =>
			stopWatcher(),
		);
		const stopWatcher = scope.run(() =>
			watch2(
				() => pinia.state.value[$id],
				(state) => {
					if (options2.flush === "sync" ? isSyncListening : isListening)
						callback(
							{
								storeId: $id,
								type: "direct",
								events: debuggerEvents,
							},
							state,
						);
				},
				assign({}, $subscribeOptions, options2),
			),
		);
		return removeSubscription;
	},
});
/** @line 1171 */
({
	method(v, m = {}) {
		if (l.has(v)) return nr;
		let V = xo(l, v, m.detached, () => X()),
			X = i.run(() =>
				Dn(
					() => r.state.value[e],
					(q) => {
						(m.flush === "sync" ? _ : u) && v({ storeId: e, type: "direct", events: d }, q);
					},
					ue({}, a, m),
				),
			);
		return V;
	},
});
/** @line 1171 */
({
	method(t, n = {}) {
		if (f.has(t)) return rY;
		let o = rq(f, t, n.detached, () => i()),
			i = s.run(() =>
				tp(
					() => r.state.value[e],
					(r) => {
						("sync" === n.flush ? l : a) && t({ storeId: e, type: "direct", events: void 0 }, r);
					},
					r8({}, p, n),
				),
			);
		return o;
	},
});
/** @line 1177 */
() =>
	watch2(
		() => pinia.state.value[$id],
		(state) => {
			if (options2.flush === "sync" ? isSyncListening : isListening)
				callback(
					{
						storeId: $id,
						type: "direct",
						events: debuggerEvents,
					},
					state,
				);
		},
		assign({}, $subscribeOptions, options2),
	);
/** @line 1177 */
() =>
	Dn(
		() => r.state.value[e],
		(q) => {
			(m.flush === "sync" ? _ : u) && v({ storeId: e, type: "direct", events: d }, q);
		},
		ue({}, a, m),
	);
/** @line 1177 */
() =>
	tp(
		() => r.state.value[e],
		(r) => {
			("sync" === n.flush ? l : a) && t({ storeId: e, type: "direct", events: void 0 }, r);
		},
		r8({}, p, n),
	);
/** @line 1241 */
(newStore) => {
	store._hotUpdating = true;
	Object.keys(store._hmrPayload.getters).forEach((key) => {
		if (!(key in newStore._hmrPayload.getters)) delete store[key];
	});
	Object.keys(store._hmrPayload.actions).forEach((key) => {
		if (!(key in newStore._hmrPayload.actions)) delete store[key];
	});
	newStore._hmrPayload.state.forEach((stateKey) => {
		if (stateKey in store.$state) {
			const newStateTarget = newStore.$state[stateKey];
			const oldStateSource = store.$state[stateKey];
			const newStoreProperty = toRaw(newStore)[stateKey];
			if (!(isRef(newStoreProperty) && isShallow(newStoreProperty))) {
				if (
					Object.hasOwn(newStore._hmrPayload.stateKeys, stateKey) &&
					typeof newStateTarget === "object" &&
					isPlainObject2(newStateTarget) &&
					isPlainObject2(oldStateSource)
				) {
					if (isShallow(newStoreProperty)) {
						for (const key in oldStateSource)
							if (Object.hasOwn(oldStateSource, key) && key in newStateTarget)
								newStateTarget[key] = oldStateSource[key];
						triggerRef(newStoreProperty);
					} else patchObject(newStateTarget, oldStateSource);
					const oldStateKeys = store._hmrPayload.stateKeys[stateKey];
					if (oldStateKeys) {
						for (const key in oldStateSource)
							if (Object.hasOwn(oldStateSource, key) && !oldStateKeys.includes(key))
								newStateTarget[key] = oldStateSource[key];
					}
					if (isShallow(newStoreProperty)) triggerRef(newStoreProperty);
				} else newStore.$state[stateKey] = oldStateSource;
			}
		}
		store[stateKey] = toRef(newStore.$state, stateKey);
	});
	Object.keys(store.$state).forEach((stateKey) => {
		if (!(stateKey in newStore.$state)) delete store[stateKey];
	});
	isListening = false;
	isSyncListening = false;
	pinia.state.value[$id] = toRef(newStore._hmrPayload, "hotState");
	isSyncListening = true;
	nextTick().then(() => {
		isListening = true;
	});
	for (const actionName in newStore._hmrPayload.actions) {
		const actionFn = newStore[actionName];
		store[actionName] = action(actionFn, actionName);
	}
	for (const getterName in newStore._hmrPayload.getters) {
		const getter = newStore._hmrPayload.getters[getterName];
		const getterValue = isOptionsStore
			? computed2(() => {
					setActivePinia(pinia);
					return getter.call(store, store);
				})
			: getter;
		store[getterName] = getterValue;
	}
	store._hmrPayload = newStore._hmrPayload;
	store._getters = newStore._getters;
	store._hotUpdating = false;
};
/** @line 1249 */
(stateKey) => {
	if (stateKey in store.$state) {
		const newStateTarget = newStore.$state[stateKey];
		const oldStateSource = store.$state[stateKey];
		const newStoreProperty = toRaw(newStore)[stateKey];
		if (!(isRef(newStoreProperty) && isShallow(newStoreProperty))) {
			if (
				Object.hasOwn(newStore._hmrPayload.stateKeys, stateKey) &&
				typeof newStateTarget === "object" &&
				isPlainObject2(newStateTarget) &&
				isPlainObject2(oldStateSource)
			) {
				if (isShallow(newStoreProperty)) {
					for (const key in oldStateSource)
						if (Object.hasOwn(oldStateSource, key) && key in newStateTarget)
							newStateTarget[key] = oldStateSource[key];
					triggerRef(newStoreProperty);
				} else patchObject(newStateTarget, oldStateSource);
				const oldStateKeys = store._hmrPayload.stateKeys[stateKey];
				if (oldStateKeys) {
					for (const key in oldStateSource)
						if (Object.hasOwn(oldStateSource, key) && !oldStateKeys.includes(key))
							newStateTarget[key] = oldStateSource[key];
				}
				if (isShallow(newStoreProperty)) triggerRef(newStoreProperty);
			} else newStore.$state[stateKey] = oldStateSource;
		}
	}
	store[stateKey] = toRef(newStore.$state, stateKey);
};
/** @line 1311 */
(extender) => {
	const extensions = scope.run(() =>
		extender({
			store,
			app: pinia._a,
			pinia,
			options: optionsForPlugin,
		}),
	);
	if (typeof __VUE_PROD_DEVTOOLS__ !== "undefined" && __VUE_PROD_DEVTOOLS__ && true && IS_CLIENT)
		Object.keys(extensions || {}).forEach((key) => store._customProperties.add(key));
	if (false)
		for (const key in extensions) {
			const value = extensions[key];
			if (typeof value === "object" && !isRef(value) && !isReactive(value) && !value?.__v_skip)
				diagnostics.PINIA_R1006({
					key,
					id: $id,
				});
		}
	assign(store, extensions);
};
/** @line 1311 */
(v) => {
	let m = i.run(() => v({ store: y, app: r._a, pinia: r, options: c }));
	(typeof __VUE_PROD_DEVTOOLS__ < "u" &&
		__VUE_PROD_DEVTOOLS__ &&
		Ze &&
		Object.keys(m || {}).forEach((V) => y._customProperties.add(V)),
		ue(y, m));
};
/** @line 1311 */
(e) => {
	let t = s.run(() => e({ store: O, app: r._a, pinia: r, options: c }));
	("u" > typeof __VUE_PROD_DEVTOOLS__ &&
		__VUE_PROD_DEVTOOLS__ &&
		rd &&
		Object.keys(t || {}).forEach((e) => O._customProperties.add(e)),
		r8(O, t));
};
/** @line 1336 */
(function defineStore(id, setup, setupOptions) {
	let options;
	const isSetupStore = typeof setup === "function";
	options = isSetupStore ? setupOptions : setup;
	function useStore(pinia, hot) {
		const hasContext = hasInjectionContext();
		pinia = (false ? null : pinia) || (hasContext ? inject(piniaSymbol, null) : null);
		if (pinia) setActivePinia(pinia);
		if (false)
			throw new Error(
				'[\u{1F34D}]: "getActivePinia()" was called but there was no active Pinia. Are you trying to use a store before calling "app.use(pinia)"?\nSee https://pinia.vuejs.org/core-concepts/outside-component-usage.html for help.\nThis will fail in production.',
			);
		pinia = activePinia;
		if (!pinia._s.has(id)) {
			if (isSetupStore) createSetupStore(id, setup, options, pinia);
			else createOptionsStore(id, options, pinia);
			if (false) useStore._pinia = pinia;
		}
		const store = pinia._s.get(id);
		if (false) {
			const hotId = "__hot:" + id;
			const newStore = isSetupStore
				? createSetupStore(hotId, setup, options, pinia, true)
				: createOptionsStore(hotId, assign({}, options), pinia, true);
			hot._hotUpdate(newStore);
			delete pinia.state.value[hotId];
			pinia._s.delete(hotId);
		}
		if (false) {
			const currentInstance2 = getCurrentInstance();
			if (currentInstance2 && currentInstance2.proxy && !hot) {
				const vm = currentInstance2.proxy;
				const cache = "_pStores" in vm ? vm._pStores : (vm._pStores = {});
				cache[id] = store;
			}
		}
		return store;
	}
	useStore.$id = id;
	return useStore;
});
/** @line 1336 */
(function Oa(e, t, n) {
	let r,
		o = typeof t == "function";
	r = o ? n : t;
	function s(i, c) {
		let a = wn();
		return (
			(i = i || (a ? Mt(Zt, null) : null)),
			i && Ot(i),
			(i = or),
			i._s.has(e) || (o ? zo(e, t, r, i) : ya(e, r, i)),
			i._s.get(e)
		);
	}
	return ((s.$id = e), s);
});
/** @line 1340 */
(function useStore(pinia, hot) {
	const hasContext = hasInjectionContext();
	pinia = (false ? null : pinia) || (hasContext ? inject(piniaSymbol, null) : null);
	if (pinia) setActivePinia(pinia);
	if (false)
		throw new Error(
			'[\u{1F34D}]: "getActivePinia()" was called but there was no active Pinia. Are you trying to use a store before calling "app.use(pinia)"?\nSee https://pinia.vuejs.org/core-concepts/outside-component-usage.html for help.\nThis will fail in production.',
		);
	pinia = activePinia;
	if (!pinia._s.has(id)) {
		if (isSetupStore) createSetupStore(id, setup, options, pinia);
		else createOptionsStore(id, options, pinia);
		if (false) useStore._pinia = pinia;
	}
	const store = pinia._s.get(id);
	if (false) {
		const hotId = "__hot:" + id;
		const newStore = isSetupStore
			? createSetupStore(hotId, setup, options, pinia, true)
			: createOptionsStore(hotId, assign({}, options), pinia, true);
		hot._hotUpdate(newStore);
		delete pinia.state.value[hotId];
		pinia._s.delete(hotId);
	}
	if (false) {
		const currentInstance2 = getCurrentInstance();
		if (currentInstance2 && currentInstance2.proxy && !hot) {
			const vm = currentInstance2.proxy;
			const cache = "_pStores" in vm ? vm._pStores : (vm._pStores = {});
			cache[id] = store;
		}
	}
	return store;
});
/** @line 1340 */
(function s(i, c) {
	let a = wn();
	return (
		(i = i || (a ? Mt(Zt, null) : null)),
		i && Ot(i),
		(i = or),
		i._s.has(e) || (o ? zo(e, t, r, i) : ya(e, r, i)),
		i._s.get(e)
	);
});
/** @line 1407 */
(function mapStores(...stores) {
	if (false) {
		diagnostics.PINIA_R1001();
		stores = stores[0];
	}
	return stores.reduce((reduced, useStore) => {
		reduced[useStore.$id + mapStoreSuffix] = function () {
			return useStore(this.$pinia);
		};
		return reduced;
	}, {});
});
/** @line 1407 */
(function Na(...e) {
	return e.reduce(
		(t, n) => (
			(t[n.$id + Xo] = function () {
				return n(this.$pinia);
			}),
			t
		),
		{},
	);
});
/** @line 1427 */
(function mapState(useStore, keysOrMapper) {
	return Array.isArray(keysOrMapper)
		? keysOrMapper.reduce((reduced, key) => {
				reduced[key] = function () {
					return useStore(this.$pinia)[key];
				};
				return reduced;
			}, {})
		: Object.keys(keysOrMapper).reduce((reduced, key) => {
				reduced[key] = function () {
					const store = useStore(this.$pinia);
					const storeKey = keysOrMapper[key];
					return typeof storeKey === "function" ? storeKey.call(this, store) : store[storeKey];
				};
				return reduced;
			}, {});
});
/** @line 1427 */
(function qo(e, t) {
	return Array.isArray(t)
		? t.reduce(
				(n, r) => (
					(n[r] = function () {
						return e(this.$pinia)[r];
					}),
					n
				),
				{},
			)
		: Object.keys(t).reduce(
				(n, r) => (
					(n[r] = function () {
						let o = e(this.$pinia),
							s = t[r];
						return typeof s == "function" ? s.call(this, o) : o[s];
					}),
					n
				),
				{},
			);
});
/** @line 1427 */
(function r7(e, t) {
	return Array.isArray(t)
		? t.reduce(
				(t, n) => (
					(t[n] = function () {
						return e(this.$pinia)[n];
					}),
					t
				),
				{},
			)
		: Object.keys(t).reduce(
				(n, r) => (
					(n[r] = function () {
						let n = e(this.$pinia),
							o = t[r];
						return "function" == typeof o ? o.call(this, n) : n[o];
					}),
					n
				),
				{},
			);
});
/** @line 1433 */
(reduced, key) => {
	reduced[key] = function () {
		const store = useStore(this.$pinia);
		const storeKey = keysOrMapper[key];
		return typeof storeKey === "function" ? storeKey.call(this, store) : store[storeKey];
	};
	return reduced;
};
/** @line 1433 */
(n, r) => (
	(n[r] = function () {
		let o = e(this.$pinia),
			s = t[r];
		return typeof s == "function" ? s.call(this, o) : o[s];
	}),
	n
);
/** @line 1433 */
(n, r) => (
	(n[r] = function () {
		let n = e(this.$pinia),
			o = t[r];
		return "function" == typeof o ? o.call(this, n) : n[o];
	}),
	n
);
/** @line 1434 */
(function () {
	const store = useStore(this.$pinia);
	const storeKey = keysOrMapper[key];
	return typeof storeKey === "function" ? storeKey.call(this, store) : store[storeKey];
});
/** @line 1434 */
(function () {
	let o = e(this.$pinia),
		s = t[r];
	return typeof s == "function" ? s.call(this, o) : o[s];
});
/** @line 1434 */
(function () {
	let n = e(this.$pinia),
		o = t[r];
	return "function" == typeof o ? o.call(this, n) : n[o];
});
/** @line 1455 */
(function mapActions(useStore, keysOrMapper) {
	return Array.isArray(keysOrMapper)
		? keysOrMapper.reduce((reduced, key) => {
				reduced[key] = function (...args) {
					return useStore(this.$pinia)[key](...args);
				};
				return reduced;
			}, {})
		: Object.keys(keysOrMapper).reduce((reduced, key) => {
				reduced[key] = function (...args) {
					return useStore(this.$pinia)[keysOrMapper[key]](...args);
				};
				return reduced;
			}, {});
});
/** @line 1455 */
(function Sa(e, t) {
	return Array.isArray(t)
		? t.reduce(
				(n, r) => (
					(n[r] = function (...o) {
						return e(this.$pinia)[r](...o);
					}),
					n
				),
				{},
			)
		: Object.keys(t).reduce(
				(n, r) => (
					(n[r] = function (...o) {
						return e(this.$pinia)[t[r]](...o);
					}),
					n
				),
				{},
			);
});
/** @line 1461 */
(reduced, key) => {
	reduced[key] = function (...args) {
		return useStore(this.$pinia)[keysOrMapper[key]](...args);
	};
	return reduced;
};
/** @line 1476 */
(function mapWritableState(useStore, keysOrMapper) {
	return Array.isArray(keysOrMapper)
		? keysOrMapper.reduce((reduced, key) => {
				reduced[key] = {
					get() {
						return useStore(this.$pinia)[key];
					},
					set(value) {
						return (useStore(this.$pinia)[key] = value);
					},
				};
				return reduced;
			}, {})
		: Object.keys(keysOrMapper).reduce((reduced, key) => {
				reduced[key] = {
					get() {
						return useStore(this.$pinia)[keysOrMapper[key]];
					},
					set(value) {
						return (useStore(this.$pinia)[keysOrMapper[key]] = value);
					},
				};
				return reduced;
			}, {});
});
/** @line 1476 */
(function ba(e, t) {
	return Array.isArray(t)
		? t.reduce(
				(n, r) => (
					(n[r] = {
						get() {
							return e(this.$pinia)[r];
						},
						set(o) {
							return (e(this.$pinia)[r] = o);
						},
					}),
					n
				),
				{},
			)
		: Object.keys(t).reduce(
				(n, r) => (
					(n[r] = {
						get() {
							return e(this.$pinia)[t[r]];
						},
						set(o) {
							return (e(this.$pinia)[t[r]] = o);
						},
					}),
					n
				),
				{},
			);
});
/** @line 1477 */
(reduced, key) => {
	reduced[key] = {
		get() {
			return useStore(this.$pinia)[key];
		},
		set(value) {
			return (useStore(this.$pinia)[key] = value);
		},
	};
	return reduced;
};
/** @line 1477 */
(n, r) => (
	(n[r] = {
		get() {
			return e(this.$pinia)[r];
		},
		set(o) {
			return (e(this.$pinia)[r] = o);
		},
	}),
	n
);
/** @line 1487 */
(reduced, key) => {
	reduced[key] = {
		get() {
			return useStore(this.$pinia)[keysOrMapper[key]];
		},
		set(value) {
			return (useStore(this.$pinia)[keysOrMapper[key]] = value);
		},
	};
	return reduced;
};
/** @line 1487 */
(n, r) => (
	(n[r] = {
		get() {
			return e(this.$pinia)[t[r]];
		},
		set(o) {
			return (e(this.$pinia)[t[r]] = o);
		},
	}),
	n
);
/** @line 1508 */
(function storeToRefs(store) {
	const rawStore = toRaw(store);
	const refs = {};
	for (const key in rawStore) {
		const value = rawStore[key];
		if (value?.effect)
			refs[key] = computed2({
				get: () => store[key],
				set(value2) {
					store[key] = value2;
				},
			});
		else if (isRef(value) || isReactive(value)) refs[key] = toRef(store, key);
	}
	return refs;
});
/** @line 1508 */
(function wa(e) {
	let t = T(e),
		n = {};
	for (let r in t) {
		let o = t[r];
		o?.effect
			? (n[r] = In({
					get: () => e[r],
					set(s) {
						e[r] = s;
					},
				}))
			: (I(o) || W(o)) && (n[r] = Nn(e, r));
	}
	return n;
});
