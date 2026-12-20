import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { engine } from "./engine.mjs";
const run = await engine(
  read("native/engine.wasm"),
  read("ownership/reselected.bin"),
  JSON.parse(read("native/signals.json")),
);
const rx = `function C(){}function B(){}
C.prototype.lift=function(op){let out=new C;out.source=this;out.operator=op;return out}
C.prototype.subscribe=function(x){return this._trySubscribe(x)}
C.prototype._trySubscribe=function(x){return this._subscribe(x)}`;
const effect = `const k=Symbol.for("effect/Effect"),v={_A:x,_E:y,_R:z},p={[k]:v,[Symbol.iterator](){return new Wrap(this)}}`;
const toolkit = `function slice(name,actions,caseReducers){let r,other;return {name,actions,caseReducers,reducer:function(s,a){return r(s,a)},getInitialState:function(){return r.getInitialState()}}}`;
const store = `function store(){let s,t,l=new Set,m=new Set;const setState=(x,y)=>{if(!Object.is(x,s)){let old=s;s=Object.assign({},s,x);l.forEach(f=>f(s,old))}};return{setState,getState:()=>s,subscribe:f=>(l.add(f),()=>l.delete(f))}}`;
for (const [name, code, changes] of [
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
]) {
  test(name + " resolves shared bindings", () =>
    assert.deepEqual(run([code]).shapes, [name]),
  );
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
