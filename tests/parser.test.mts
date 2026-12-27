import { test } from "node:test";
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
const store = `function store(){let s,t,l=new Set,m=new Set;const setState=(x,y)=>{if(!Object.is(x,s)){let old=s;s=Object.assign({},s,x);l.forEach(f=>f(s,old))}};return{setState,getState:()=>s,subscribe:f=>(l.add(f),()=>l.delete(f))}}`;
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
		],
	],
] as const) {
	test(name + " resolves shared bindings", () => assert.deepEqual(run([code]).shapes, [name]));
	for (const [before, after] of changes)
		test(name + " rejects " + after, () =>
			assert.deepEqual(run([code.replace(before, after)]).shapes, []),
		);
}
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
	assert.deepEqual(run([`a(b,[${methods}],[])`]).shapes, ["ProseMirror"]);
	assert.deepEqual(run([`a(b,[${methods.slice(1)}],[${methods[0]}])`]).shapes, []);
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
