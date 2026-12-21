import { structure } from "./structure.mjs";
import assert from "node:assert/strict";
import test from "node:test";
const rx = `
function Observable(){}
function Other(){}
Observable.prototype.lift=function(op){let out=new Observable(); out.source=this; out.operator=op; return out}
Observable.prototype.subscribe=function(sub){return this._trySubscribe(sub)}
Observable.prototype._trySubscribe=function(sub){return this._subscribe(sub)}
`;
const effect = `
const brand=Symbol.for('effect/Effect'), variance={_A:id,_R:id,_E:id}
const runtime={[brand]:variance,[Symbol.iterator](){return new Single(new Wrap(this))}}
`;
test("minimal equivalent implementations match", () =>
  assert.deepEqual(structure(rx + effect), new Set(["RxJS", "Effect"])));
for (const [code, old, replacement] of [
  [rx, "new Observable", "new Other"],
  [rx, "out.operator=op", "{let op; out.operator=op}"],
  [rx, "Observable.prototype.subscribe", "Other.prototype.subscribe"],
  [rx, "out.source=this", "out.source=op"],
  [rx, "return out", "return this"],
  [effect, "[brand]", "[unknown]"],
  [effect, "_A:id", "_B:id"],
  [effect, "Wrap(this)", "Wrap(variance)"],
  [effect, "[Symbol.iterator]", "iterator"],
  [effect, "const brand", "const Symbol=fake;const brand"],
])
  test("reject " + replacement, () =>
    assert.equal(structure(code.replace(old, replacement)).size, 0),
  );
