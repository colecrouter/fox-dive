import { store } from "./store.mjs";
import assert from "node:assert/strict";
import test from "node:test";
const fixture = `function make(){
 let state, other
 const listeners=new Set(), more=new Set()
 const getState=()=>state
 const setState=(next,replace)=>{
   if(!Object.is(next,state)){
    const old=state
    state=replace?next:Object.assign({},state,next)
    listeners.forEach(fn=>fn(state,old))
   }
 }
 const subscribe=fn=>{listeners.add(fn);return ()=>listeners.delete(fn)}
 return {setState,getState,subscribe}
}`;
test("a hand-written equivalent can match", () =>
  assert.equal(store(fixture), true));
for (const [before, after] of [
  ["()=>state", "()=>other"],
  ["listeners.delete", "more.delete"],
  ["fn=>fn(state,old)", "fn=>{let state;fn(state,old)}"],
  ["()=>listeners.delete(fn)", "(fn)=>listeners.delete(fn)"],
  ["state=replace", "other=replace"],
  ["let state", "let Object;let state"],
])
  test("reject " + after, () =>
    assert.equal(store(fixture.replace(before, after)), false),
  );
