import { build } from "esbuild";
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { basename } from "node:path";
export async function fixtures() {
  const files = {},
    apps = [];
  const cases = {
    vue: "import {createApp,h} from 'vue';createApp({render:()=>h('p','test')}).mount('#app')",
    react:
      "import {createRoot} from 'react-dom/client';import {createElement} from 'react';createRoot(document.querySelector('#app')).render(createElement('p',null,'test'))",
    solid:
      "import {delegateEvents} from 'solid-js/web';document.getElementById('app').$$click=()=>{};delegateEvents(['click'])",
    vanilla: "document.querySelector('#app').textContent='control'",
  };
  for (const [name, contents] of Object.entries(cases)) {
    const out = await build({
      stdin: {
        contents:
          contents +
          ";window.loadChunk=()=>import('rxjs').then(({of})=>of(1).subscribe(console.log))",
        resolveDir: process.cwd(),
      },
      bundle: true,
      minify: true,
      write: false,
      metafile: true,
      format: "esm",
      splitting: true,
      outdir: "generated/probe",
      alias: name === "solid" ? { "solid-js": "solid1" } : {},
      entryNames: name,
      chunkNames: name + "-[hash]",
    });
    for (const f of out.outputFiles) files["/" + basename(f.path)] = f.text;
    const truth = {};
    for (const [path, output] of Object.entries(out.metafile.outputs)) {
      truth[basename(path)] = [
        ...new Set(
          Object.entries(output.inputs)
            .filter(([_, v]) => v.bytesInOutput)
            .map(([p]) => p.match(/node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1])
            .filter(Boolean),
        ),
      ];
    }
    apps.push({ name, truth });
  }
  return { files, apps };
}
export async function measure(apps, page, base, open) {
  const rows = [];
  for (const { name, truth } of apps) {
    await page.goto(base + "/bench/" + name);
    await page.waitForFunction(() => typeof window.loadChunk === "function");
    const popup = await open();
    for (const lazy of [false, true]) {
      if (lazy) {
        await page.evaluate(() => window.loadChunk().then(() => true));
        await popup.evaluate('document.querySelector("#again").click()');
      }
      const report = await popup.report();
      const observed = await popup.evaluate(
        `Array.from(document.querySelectorAll('#results summary'),s=>[s.firstChild.textContent,s.lastChild.textContent])`,
      );
      const included = [
        ...new Set(
          Object.entries(truth)
            .filter(([, ids]) => lazy || !ids.includes("rxjs"))
            .flatMap(([, ids]) => ids),
        ),
      ];
      const ids = {
        Vue: "@vue/runtime-dom",
        React: "react",
        "React DOM": "react-dom",
        Solid: "solid1",
        RxJS: "rxjs",
      };
      const unexpected = observed.filter(
        ([n, level]) =>
          level === "Confirmed match" && !included.includes(ids[n] ?? n),
      );
      const timing = await popup.evaluate(
        "Array.from(document.querySelectorAll('#metrics b'),b=>parseInt(b.textContent))",
      );
      rows.push({
        name,
        lazy,
        included,
        observed,
        unexpected,
        timing,
        coverage: report.match(/\d+ of \d+ scripts/)?.[0],
      });
      console.log(rows.at(-1));
      assert.equal(
        observed.some(([n]) => n === "RxJS"),
        lazy,
      );
      if (name === "solid") assert(observed.some(([n]) => n === "Solid"));
    }
  }
  writeFileSync(
    process.argv.includes("--stress")
      ? "tools/benchmark/apps-stress.json"
      : "tools/benchmark/apps.json",
    JSON.stringify(rows, null, 2),
  );
  assert.deepEqual(
    rows.flatMap((r) => r.unexpected),
    [],
  );
}
