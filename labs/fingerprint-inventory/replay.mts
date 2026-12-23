// Replay actual bundles during a clean collection, without saving them.
import { ids, pack, file, load, plan, hashes, selections } from "./inventory.mts";
import { scanner } from "./scan.mts";
import { collect, observe } from "./collect.mts";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { extractTree } from "../../tools/fingerprints/training/extract.mts";
const { parse } = createRequire(resolve("tools/fingerprints/training/package.json"))("acorn");

const all = ids.map((id) => load(id));
const votes = plan(all);
const scan = await scanner(pack(votes));
const plain = await scanner(pack(new Map(selections().map((s) => [hashes(s)[0], hashes(s)[0]]))));
for (const id of ids) {
  const bytes = await collect(id, (label, js) => {
    const result = scan([js]);
    console.log(label, plain([js]).votes, result.votes);
    assert.equal(result.matched, id === "redux" || id === "toolkit");
    if (label === "redux min") {
      const paired = new Set<string>();
      extractTree(
        parse(js, { ecmaVersion: "latest", sourceType: "module" }),
        (fn: { start: number; end: number }, h: string) => {
          const original = selections().find((s) => hashes(s)[0] === votes.get(h));
          if (!original) return;
          const chunks = [original, "(" + js.slice(fn.start, fn.end) + ")"];
          assert.deepEqual(scan(chunks), { legacy: true, votes: 1, matched: false });
          paired.add(h);
        },
      );
      assert.equal(paired.size, 2);
      console.log("Verified mixed-build duplicates for both selections");
    }
  });
  assert(bytes.equals(readFileSync(file(id))), "Changed inventory for " + id);
}

// Diagnostic probes. A future parser fix should make these disagreements disappear.
for (const expression of ['"\\uD800"', '"A"', "({a=false,b}=x)", "({a,b}=x)"]) {
  const probe = observe(
    "probe",
    `function check(x){let a,b;const y=${expression};return x.a+x.b+x.c+x.d+x.e+x.f+y+a+b;}`,
  );
  console.log(expression, probe.runtimeOnly.length, probe.extractorOnly.length);
}
