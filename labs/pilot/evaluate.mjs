import { loadCatalog } from "../../tools/catalog/source.mjs";
import { version } from "@fox-dive/technologies/generated";
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import { build } from "esbuild";
import { compile } from "../../tools/catalog/compile.mjs";
import assert from "node:assert/strict";
import { cases } from "./cases.mjs";
const read = (p) => readFileSync(p, "utf8");
const json = (p) => JSON.parse(read(p));
const dir = "../generated/pilot";
const baseline = json("baseline.json");
const catalog = loadCatalog();
// The historical page subset omits optional integration targets such as Preact.
const entries = catalog.entries
  .filter((d) => d.checks.length)
  .map(({ integratesWith, ...entry }) => entry);
const original = compile(entries.filter((d) => baseline.includes(d.id)));
const updated = compile(entries);
const pilot = entries.filter((d) => !baseline.includes(d.id));
const names = new Map(pilot.map((d) => [d.name, d.id]));
const manifest = json(dir + "/manifest.json");
assert.equal(manifest.length, cases.length);
for (const { i, id, pkg } of manifest) {
  assert.deepEqual([id, pkg], cases[i].slice(0, 2));
  if (id)
    assert(
      pilot.some((d) => d.id === id),
      id,
    );
}
const harness = await build({
  stdin: {
    contents: `
 import {discover} from '../../packages/browser/discover.mjs'
 import {engine} from '../../packages/parser/index.mjs'
 import {mergePage} from '../../packages/engine/rules.mjs'
 globalThis.setup=async(wasm,db,signals,plans)=>{
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
 const scan=await engine(bytes(wasm),bytes(db),signals)
 globalThis.score=(html,js)=>{
 const doc=new DOMParser().parseFromString(html,'text/html')
 const base=doc.createElement('base')
 base.href='https://fixture.invalid/'
 doc.head.prepend(base)
 const trials=[]
 for(let round=0;round<8;round++){
 for(const side of (round%2?[1,0]:[0,1])){
 const {plan,rules}=plans[side]
 const start=performance.now()
 const {page}=discover(plan,doc,location,{getEntriesByType:()=>[]})
 const hits=[]
 mergePage(hits,page,rules)

 scan([js])
 const total=performance.now()-start
 trials.push({round,side,total,hits:hits.map(f=>[f.name,f.level])})
 }}
 return trials
 }
 }`,
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
  format: "iife",
});
const browser = await chromium.launch();
const results = [];
try {
  const page = await browser.newPage();
  await page.route("**/*", (r) => r.abort());
  await page.addScriptTag({ content: harness.outputFiles[0].text });
  const b64 = (f) => readFileSync("../../dist/assets/" + f).toString("base64");
  await page.evaluate(
    (args) => setup(...args),
    [
      b64("engine.wasm"),
      b64("catalog.bin"),
      json("../../dist/assets/signals.json"),
      [original, updated],
    ],
  );
  for (const { i, id, pkg, bytes } of manifest) {
    const trials = await page.evaluate(
      (args) => score(...args),
      [read(dir + "/" + i + ".html"), read(dir + "/" + i + ".js")],
    );
    const times = [0, 1].map((side) =>
      trials.filter((t) => t.side === side && t.round >= 2).map((t) => t.total),
    );
    const before = trials[0].hits,
      after = trials[1].hits;
    const lost = before.filter(
      ([n, l]) => !after.some(([k, v]) => k === n && (v === l || v === "Confirmed match")),
    );
    const hits = after.filter(([n]) => names.has(n)).map(([n, l]) => [names.get(n), l]);
    const matched = hits.some(([k, l]) => k === id && l !== "Review");
    results.push({ id, pkg, bytes, matched, hits, lost, times });
    console.log(id, matched, hits);
  }
} finally {
  await browser.close();
}
const median = (values) => {
  const v = [...values].sort((a, b) => a - b);
  return (v[2] + v[3]) / 2;
};
const ms = [0, 1].map((i) => results.reduce((s, r) => s + median(r.times[i]), 0));
const summary = {
  version,
  pilot: pilot.length,
  targets: manifest.filter((d) => d.id).length,
  matched: results.filter((r) => r.matched).length,
  confirmed: results.flatMap((r) => r.hits).filter(([, l]) => l === "Confirmed match").length,
  unexpected: results.flatMap((r) => r.hits.filter(([k]) => k !== r.id)),
  lost: results.flatMap((r) => r.lost),
  ms,
  change: ms[1] / ms[0] - 1,
};
console.log(summary);
writeFileSync(
  "../generated/pilot/results.json",
  JSON.stringify({ summary, results }, null, 2) + "\n",
);
