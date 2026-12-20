import { build as es } from "esbuild";
import { build as vite } from "vite";
import webpack from "webpack";
import { minify } from "@swc/core";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { JSDOM } from "jsdom";
import assert from "node:assert/strict";

const dir = resolve("generated");
mkdirSync(dir, { recursive: true });
const fixtures = [];
function add(id, truth, code, expected = 6) {
  fixtures.push({ id, truth, code, expected });
}
for (const [suffix, r, e, j] of [
  ["", "rxjs", "effect", "jquery"],
  ["-old", "rxold", "effectold", "jqold"],
]) {
  add(
    "stream" + suffix,
    ["rxjs"],
    `import {of,map,filter,reduce} from "${r}"; of(1,2,3).pipe(filter(x=>x>1),map(x=>x*2),reduce((a,b)=>a+b,0)).subscribe(x=>globalThis.out=x)`,
    10,
  );
  add(
    "subject" + suffix,
    ["rxjs"],
    `import {BehaviorSubject} from "${r}"; const s=new BehaviorSubject(6); s.subscribe(x=>globalThis.out=x)`,
  );
  add(
    "identity" + suffix,
    ["rxjs"],
    `import {identity} from "${r}"; globalThis.out=identity(globalThis.input)`,
  );
  add(
    "runtime" + suffix,
    ["effect"],
    `import * as E from "${e}/Effect"; globalThis.out=E.runSync(E.map(E.succeed(globalThis.input),x=>x+1))`,
    7,
  );
  add(
    "option" + suffix,
    ["effect"],
    `import * as O from "${e}/Option"; globalThis.out=O.getOrElse(O.map(O.some(globalThis.input),x=>x+1),()=>0)`,
    7,
  );
  add(
    "pipe" + suffix,
    ["effect"],
    `import {pipe} from "${e}/Function"; globalThis.out=pipe(globalThis.input,x=>x+1)`,
    7,
  );
  add(
    "dom" + suffix,
    ["jquery"],
    `import $ from "${j}"; globalThis.out=+$("<p>").text(globalThis.input).text()`,
  );
}
add(
  "mixed",
  ["effect", "rxjs", "jquery"],
  `import {of} from 'rxjs'; import * as E from 'effect/Effect'; import $ from 'jquery'; of(globalThis.input).subscribe(x=>globalThis.out=+$('<div>').text(E.runSync(E.succeed(x))).text())`,
);
add(
  "functional",
  [],
  `import {pipe,inc} from 'ramda'; import {sum} from 'lodash-es'; globalThis.out=pipe(sum,inc)([2,3])`,
);
add(
  "schema",
  [],
  `import {z} from 'zod'; import dayjs from 'dayjs'; globalThis.out=z.number().parse(dayjs('2025-07-01').month())`,
);
add(
  "actor",
  [],
  `import {createActor,fromTransition} from 'xstate';const a=createActor(fromTransition(x=>x,6)).start();globalThis.out=a.getSnapshot().context`,
);
add(
  "ui",
  [],
  `import {h,render} from 'preact';render(h('p',{},6),document.body);globalThis.out=+document.body.textContent`,
);
add(
  "decoy",
  [],
  `globalThis.labels=['rxjs','jQuery','effect/Effect','Observable','Subscription','@@observable'];globalThis.out=globalThis.input`,
);
add(
  "lookalike",
  [],
  `globalThis.api={subscribe(){},unsubscribe(){},closed:false,next(){},complete(){},error(){},pipe(){},lift(){},asObservable(){}};globalThis.out=globalThis.input`,
);
const holdoutStart = fixtures.length;
add(
  "promise",
  ["rxjs"],
  `import {firstValueFrom,of} from "rxjs"; globalThis.out=firstValueFrom(of(globalThis.input))`,
);
add(
  "subscription",
  ["rxjs"],
  `import {Subscription} from "rxjs";const s=new Subscription(()=>globalThis.out=globalThis.input);s.unsubscribe()`,
);
add(
  "data",
  ["effect"],
  `import * as D from 'effect/Data';class Row extends D.Class{};globalThis.out=new Row({n:globalThis.input}).n`,
);
add(
  "array",
  ["effect"],
  `import * as A from 'effect/Array';globalThis.out=A.map([globalThis.input],x=>x)[0]`,
);
add(
  "slim",
  ["jquery"],
  `import $ from 'jquery/dist/jquery.slim.js';globalThis.out=+$('<p>').text(globalThis.input).text()`,
);
add(
  "cash",
  [],
  `import $ from 'cash-dom';globalThis.out=+$('<p>').text(globalThis.input).text()`,
);
add(
  "signals",
  [],
  `import {signal,computed} from '@preact/signals-core';const x=signal(globalThis.input);globalThis.out=computed(()=>x.value).value`,
);
add(
  "fp",
  [],
  `import {some,getOrElse} from 'fp-ts/lib/Option.js';globalThis.out=getOrElse(()=>0)(some(globalThis.input))`,
);
add(
  "other-stream",
  [],
  `import {of,reduce} from 'most';globalThis.out=reduce((a,b)=>a+b,0,of(globalThis.input))`,
);
add("plain", [], "globalThis.out=globalThis.input");
const tools = ["esbuild", "Vite", "webpack", "SWC"];
const bundle = (code, minify) =>
  es({
    stdin: { contents: code, resolveDir: process.cwd() },
    write: false,
    platform: "browser",
    bundle: true,
    minify,
    legalComments: "none",
    target: "es2020",
  }).then((r) => r.outputFiles[0].text);
for (const p of ["rxjs", "effect", "jquery", "tslib"]) {
  const src = `import * as lib from "${p}"; globalThis.lib=lib`;
  for (const min of [false, true])
    writeFileSync(dir + "/" + p + "-" + min + ".js", await bundle(src, min));
}
for (const { id, code, expected } of fixtures) {
  console.log(id);
  const entry = dir + "/" + id + ".mjs";
  writeFileSync(entry, code);
  const output = [await bundle(code, true)];
  const v = await vite({
    configFile: false,
    logLevel: "error",
    build: {
      write: false,
      target: "es2020",
      modulePreload: false,
      rollupOptions: { input: entry },
    },
  });
  assert.equal(v.output.length, 1);
  output.push(v.output[0].code);
  await new Promise((ok, fail) =>
    webpack(
      {
        entry,
        mode: "production",
        devtool: false,
        output: { path: dir, filename: id + "-webpack.js" },
      },
      (err, stats) =>
        err || stats.hasErrors() ? fail(err || Error(stats.toString())) : ok(),
    ),
  );
  output.push(readFileSync(dir + "/" + id + "-webpack.js", "utf8"));
  output.push(
    (
      await minify(await bundle(code, false), {
        compress: true,
        mangle: true,
        ecma: 2020,
      })
    ).code,
  );
  for (const [i, js] of output.entries()) {
    const file = id + "-" + tools[i];
    writeFileSync(dir + "/" + file + ".js", js);
    const { window } = new JSDOM("<body></body>", {
      runScripts: "outside-only",
    });
    window.input = 6;
    window.eval(js);
    assert.equal(await window.out, expected, file);
    window.close();
  }
}
for (const t of tools)
  console.log(
    "identity equals plain",
    t,
    readFileSync(dir + "/identity-" + t + ".js").equals(
      readFileSync(dir + "/plain-" + t + ".js"),
    ),
  );
writeFileSync(
  dir + "/manifest.json",
  JSON.stringify({ tools, fixtures, holdoutStart }, null, 2),
);
