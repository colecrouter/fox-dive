import { test } from "vitest";
import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { engine } from "@fox-dive/parser";
const run = await engine(
	read("dist/assets/engine.wasm"),
	read("dist/assets/catalog.bin"),
	JSON.parse(read("dist/assets/signals.json", "utf8")),
);
const rx = `function C(){}function B(){}
C.prototype.lift=function(op){let out=new C;out.source=this;out.operator=op;return out}
C.prototype.subscribe=function(x){return this._trySubscribe(x)}
C.prototype._trySubscribe=function(x){return this._subscribe(x)}`;
const effect = `const k=Symbol.for("effect/Effect"),v={_A:x,_E:y,_R:z},p={[k]:v,[Symbol.iterator](){return new Wrap(this)}}`;
const toolkit = `function slice(name,actions,caseReducers){let r,other;return {name,actions,caseReducers,reducer:function(s,a){return r(s,a)},getInitialState:function(){return r.getInitialState()}}}`;
const store = `function store(init){let s,t,l=new Set,m=new Set;
const setState=(x,y)=>{const next=typeof x==='function'?x(s):x;
if(!Object.is(next,s)){let old=s;s=(y??(typeof next!=='object'||next===null))?next:Object.assign({},s,next);l.forEach(f=>f(s,old))}};
const getState=()=>s,api={setState,getState,getInitialState:()=>initial,subscribe:f=>(l.add(f),()=>l.delete(f))};
const initial=s=init(setState,getState,api);return api}`;
const compatibleStore = `let state={count:0};const listeners=new Set();
const getState=()=>state,setState=(patch,replace)=>{
const previous=state;if(Object.is(patch,state)) return;
state=replace?patch:Object.assign({},state,patch);listeners.forEach(listener=>listener(state,previous))};
const subscribe=listener=>(listeners.add(listener),()=>listeners.delete(listener));
globalThis.store={getState,setState,subscribe};`;
const bisector = `function search(l,r,d){return {left:l,right:r,center:function(a,x,lo,hi){
var i=l(a,x,lo,hi-1);return i>lo&&d(a[i-1],x)>-d(a[i],x)?i-1:i}}}`;
for (const [name, code, changes] of [
	[
		"d3-array",
		bisector,
		[
			["var i=", "var l=r,i="],
			["l(a,x,", "l(x,a,"],
			["hi-1", "hi"],
			["?i-1", "?lo-1"],
		],
	],
	[
		"RxJS",
		rx,
		[
			["new C", "new B"],
			["out.operator=op", "{let op;out.operator=op}"],
			["C.prototype.subscribe", "B.prototype.subscribe"],
			["return out", "return this"],
		],
	],
	[
		"Effect",
		effect,
		[
			["const k", "const Symbol=fake;const k"],
			["[k]", "[fake]"],
			["Wrap(this)", "Wrap(x)"],
			["_R:z", "_B:z"],
		],
	],
	[
		"Toolkit",
		toolkit,
		[
			["r.getInitialState", "other.getInitialState"],
			["return r.getInitialState", "let r;return r.getInitialState"],
			["return r(s,a)", "return r(s)"],
		],
	],
	[
		"Zustand",
		store,
		[
			["()=>s,", "()=>t,"],
			["l.delete", "m.delete"],
			["f=>f(s,old)", "f=>{let s;f(s,old)}"],
			["let s,t", "let Object,s,t"],
			["init(setState,getState,api)", "init(setState,getState,{})"],
			["getInitialState:()=>initial", "getInitialState:()=>s"],
		],
	],
] as const) {
	test(name + " resolves shared bindings", () => assert.deepEqual(run([code]).shapes, [name]));
	for (const [before, after] of changes)
		test(name + " rejects " + after, () =>
			assert.deepEqual(run([code.replace(before, after)]).shapes, []),
		);
}
test("Zustand leaves a working compatible three-method store unattributed", () => {
	assert.deepEqual(run([compatibleStore]).shapes, []);
});
test("Zustand leaves an object-only store factory with a compatible API unattributed", () => {
	const objectStore = store.replace("(y??(typeof next!=='object'||next===null))", "y");
	assert.deepEqual(run([objectStore]).shapes, []);
});
test("Zustand links destroy to the active subscription set in the older factory", () => {
	const withDestroy = store.replace("getInitialState:()=>initial", "destroy:()=>l.clear()");
	assert.deepEqual(run([withDestroy]).shapes, ["Zustand"]);
	assert.deepEqual(run([withDestroy.replace("l.clear()", "m.clear()")]).shapes, []);
	assert.deepEqual(run([withDestroy.replace("()=>l.clear()", "()=>()=>l.clear()")]).shapes, []);
});
test("Zustand recognizes the legacy initializer folded into the state declaration", () => {
	const folded = store
		.replace("let s,t", "let t")
		.replace("getInitialState:()=>initial", "destroy:()=>l.clear()")
		.replace("const initial=s=init", "var s=init");
	assert.deepEqual(run([folded]).shapes, ["Zustand"]);
	assert.deepEqual(
		run([folded.replace("init(setState,getState,api)", "init(setState,getState,{})")]).shapes,
		[],
	);
});
test("Zustand requires the initial-state getter to return the initial binding directly", () => {
	const thunk = store.replace("()=>initial", "()=>{return ()=>{return initial}}");
	assert.deepEqual(run([store]).shapes, ["Zustand"]);
	assert.deepEqual(run([thunk]).shapes, []);
});
test("Zustand recognizes a lowered replacement ternary with the fallback first", () => {
	const lowered = store.replace(
		"y??(typeof next!=='object'||next===null)",
		"y==null?typeof next!=='object'||!next:y",
	);
	assert.deepEqual(run([lowered]).shapes, ["Zustand"]);
	assert.deepEqual(run([lowered.replace("y==null?", "x==null?")]).shapes, []);
});
test("Zustand follows a lowered typeof helper through its lexical binding", () => {
	const helper = `function typeOf(value) {
		return typeOf=typeof Symbol==="function" && typeof Symbol.iterator==="symbol"
			? v=>typeof v : v=>v && v.constructor===Symbol?"symbol":typeof v, typeOf(value);
	}`;
	const lowered = helper + store.replace("typeof next", "typeOf(next)");
	assert.deepEqual(run([lowered]).shapes, ["Zustand"]);
	const lookalike =
		"function typeOf(value){return value.type}" + store.replace("typeof next", "typeOf(next)");
	assert.deepEqual(run([lookalike]).shapes, []);
});
test("Zustand recognizes the SWC guard around its typeof helper", () => {
	const helper =
		'function typeOf(v){return v && typeof Symbol!=="undefined" && v.constructor===Symbol?"symbol":typeof v}';
	const lowered =
		helper +
		store.replace(
			"y??(typeof next!=='object'||next===null)",
			'y!==null && y!==void 0?y:(typeof next==="undefined"?"undefined":typeOf(next))!=="object"||next===null',
		);
	assert.deepEqual(run([lowered]).shapes, ["Zustand"]);
	assert.deepEqual(
		run([lowered.replace('typeof next==="undefined"', 'typeof s==="undefined"')]).shapes,
		[],
	);
	const minified = lowered.replace('typeof next==="undefined"', "void 0===next");
	assert.deepEqual(run([minified]).shapes, ["Zustand"]);
	assert.deepEqual(run([minified.replace("void 0===next", "void 0===s")]).shapes, []);
});
test("Zustand recognizes an inlined SWC typeof helper", () => {
	const inlined = store.replace(
		"typeof next",
		'(void 0===next?"undefined":next&&"u">typeof Symbol&&next.constructor===Symbol?"symbol":typeof next)',
	);
	assert.deepEqual(run([inlined]).shapes, ["Zustand"]);
	assert.deepEqual(
		run([inlined.replace("next.constructor===Symbol", "next.constructor===Map")]).shapes,
		[],
	);
});
test("Zustand recognizes esbuild's shortened undefined guard", () => {
	const helper =
		'function typeOf(v){return v && typeof Symbol!=="undefined" && v.constructor===Symbol?"symbol":typeof v}';
	const shortened =
		helper + store.replace("typeof next", '(typeof next>"u"?"undefined":typeOf(next))');
	assert.deepEqual(run([shortened]).shapes, ["Zustand"]);
	assert.deepEqual(run([shortened.replace('typeof next>"u"', 'typeof s>"u"')]).shapes, []);
});
test("Zustand checks the source of a bundled SWC namespace helper", () => {
	const guarded = store.replace(
		"typeof next",
		'(typeof next==="undefined"?"undefined":ns._(next))',
	);
	const bundled = `function module(load) {const ns=load("./node_modules/@swc/helpers/esm/_type_of.js");${guarded}}`;
	assert.deepEqual(run([bundled]).shapes, ["Zustand"]);
	assert.deepEqual(
		run([bundled.replace("@swc/helpers/esm/_type_of.js", "local/type.js")]).shapes,
		[],
	);
	assert.deepEqual(run([bundled.replace("ns._(next)", "ns.other(next)")]).shapes, []);
	const imported =
		'import * as ns from "@swc/helpers/_/_type_of";' +
		guarded.replace("ns._(next)", "(0,ns._)(next)");
	assert.deepEqual(run([imported]).shapes, ["Zustand"]);
	assert.deepEqual(run([imported.replace("@swc/helpers/_/_type_of", "unrelated")]).shapes, []);
});
test("Zustand checks the guarded namespace call when the loader uses a numeric module ID", () => {
	const guarded = store.replace("typeof next", '(typeof next>"u"?"undefined":(0,ns._)(next))');
	const bundled = `function module(load) {const ns=load(123);${guarded}}`;
	assert.deepEqual(run([bundled]).shapes, ["Zustand"]);
	for (const nearMiss of [
		bundled.replace('(typeof next>"u"?"undefined":(0,ns._)(next))', "(0,ns._)(next)"),
		bundled.replace("ns._", "ns.kind"),
		bundled.replace('typeof next>"u"', 'typeof s>"u"'),
	]) {
		assert.deepEqual(run([nearMiss]).shapes, []);
	}
});
test("Zustand recognizes only the null exception to the non-object replacement policy", () => {
	assert.deepEqual(run([store]).shapes, ["Zustand"]);
	assert.deepEqual(run([store.replace("next===null", "!next")]).shapes, ["Zustand"]);
	for (const replacement of ["Array.isArray(next)", "next instanceof Map", "s===null"]) {
		assert.deepEqual(run([store.replace("next===null", replacement)]).shapes, []);
	}
});
test("Zustand recognizes a minified setter that reuses the partial parameter", () => {
	const reused = store.replace("const next=", "x=").replaceAll("next", "x");
	assert.deepEqual(run([reused]).shapes, ["Zustand"]);
	assert.deepEqual(run([reused.replace("?x(s):x", "?x(t):x")]).shapes, []);
});
test("chunks aggregate hits and reset between scans", () => {
	assert.deepEqual(run([effect, rx, store, toolkit]).shapes, [
		"RxJS",
		"Effect",
		"Zustand",
		"Toolkit",
	]);
	assert.deepEqual(run(["const plain=1"]).hits, []);
});

for (const [name, methods] of [
	[
		"CKEditor",
		"enableReadOnlyMode(){} disableReadOnlyMode(){} initPlugins(){} getData(){} setData(){}",
	],
	["ProseMirror", "filterTransaction(){} applyTransaction(){} applyInner(){} reconfigure(){}"],
] as const) {
	test(name + " requires instance methods on one class", () => {
		assert.deepEqual(run([`class a {${methods}}`]).shapes, [name]);
		assert.deepEqual(run([`class a {${methods.replace(" ", "} class b {")}}`]).shapes, []);
		assert.deepEqual(run([`class a {static ${methods}}`]).shapes, []);
	});
}

test("ProseMirror CommonJS keeps transaction methods in one instance descriptor list", () => {
	const methods = ["filterTransaction", "applyTransaction", "applyInner", "reconfigure"].map(
		(key) => `{key:"${key}",value:function(){}}`,
	);
	assert.deepEqual(run([`a(b,[${methods.join(",")}],[])`]).shapes, ["ProseMirror"]);
	assert.deepEqual(run([`a(b,[${methods.slice(1).join(",")}],[${methods[0]}])`]).shapes, []);
});

test("Bootstrap registry diagnostic survives bundling but quoted source stays inert", () => {
	const message =
		"`Bootstrap doesn't allow more than one instance per element. Bound instance: ${Array.from(n.keys())[0]}.`";
	const code = `console.error(${message})`;
	assert.deepEqual(run([code]).shapes, ["Bootstrap"]);
	assert.deepEqual(run([JSON.stringify(code)]).shapes, []);
	assert.deepEqual(run([code.replace("Bootstrap", "CoreUI")]).shapes, []);
});

test("D3 symbols forward the draw invocation to separate type and size accessors", () => {
	const draw = "function s(){t.apply(this,arguments).draw(c,+n.apply(this,arguments))}";
	assert.deepEqual(run([draw]).shapes, ["d3-shape"]);
	assert.deepEqual(run([draw.replace("n.apply", "t.apply")]).shapes, []);
	assert.deepEqual(run([draw.replace("+n.apply(this,arguments)", "size")]).shapes, []);
});
