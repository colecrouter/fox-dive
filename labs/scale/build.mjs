import { extract } from "../lab/extract.mjs";
import { build } from "esbuild";
import { minify } from "@swc/core";
import { build as vite } from "vite";
import { JSDOM } from "jsdom";
import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
} from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { packages } from "../lab/detect.mjs";
import { wasm } from "../pipeline/engines.mjs";
const engine = await wasm();
const versions = JSON.parse(read("scale/versions.json"));
const wider = Object.entries(
  JSON.parse(read("scale/package.json")).dependencies,
)
  .filter(([, v]) => v === "latest")
  .map(([k]) => k);
const dir = resolve("scale"),
  out = resolve("generated/scale");
mkdirSync(out, { recursive: true });
const define = { "process.env.NODE_ENV": '"production"', ngDevMode: "false" };
const es = async (contents, minify, root = dir, alias = {}) =>
  build({
    absWorkingDir: root,
    stdin: { contents, resolveDir: root },
    bundle: true,
    write: false,
    platform: "browser",
    target: "es2022",
    minify,
    legalComments: "none",
    define,
    alias,
    metafile: true,
    logLevel: "silent",
  });
const text = (r) => r.outputFiles[0].text;
const source = (p) => `import * as ref from '${p}';globalThis.ref=ref`;
const background = {
  helpers: ["tslib"],
  react: ["react", "react-dom/client"],
  redux: ["redux", "reselect", "immer"],
  signals: ["@solidjs/signals"],
};
const feature = (chunks) => engine(chunks, true);
const samples = [];
async function ref(key, paths, root, alias = {}) {
  const path = out + "/" + key + ".json";
  const chunks = [],
    swc = [];
  for (const p of paths)
    for (const min of [true, false]) {
      const script = text(await es(source(p), min, root, alias));
      chunks.push(script);
      if (!min && !key.startsWith("extra-"))
        swc.push(
          (await minify(script, { compress: true, mangle: true, ecma: 2022 }))
            .code,
        );
    }
  if (swc.length)
    write(out + "/" + key + ".swc.json", JSON.stringify(feature(swc)));
  const features = feature(chunks);
  if (root === process.cwd())
    features.functions = [
      ...new Set(chunks.flatMap((c) => [...extract(c, true).functions])),
    ];
  write(path, JSON.stringify(features));
}
const inputs = {
  RxJS: `import {of} from 'PKG';import {map,filter,reduce} from 'PKG/operators';of(1,2,3).pipe(filter(x=>x>1),map(x=>x*2),reduce((a,b)=>a+b,0)).subscribe(x=>globalThis.out=x)`,
  Effect: `import * as E from 'PKG/Effect';globalThis.out=E.runSync(E.map(E.succeed(globalThis.input),x=>x+4))`,
  jQuery: `import $ from 'PKG';globalThis.out=+$('<b>').text(globalThis.input+4).text()`,
  Angular: `import {computed,signal} from 'PKG';const s=signal(globalThis.input);globalThis.out=computed(()=>s()+4)()`,
  Vue: `import {createApp,h} from 'PKG';createApp({render:()=>h('b',String(globalThis.input+4))}).mount('#app');globalThis.out=+document.querySelector('b').textContent`,
  Solid: `import {createRoot,createMemo,createSignal} from 'PKG';globalThis.out=createRoot(()=>{const [n]=createSignal(globalThis.input);return createMemo(()=>n()+4)()})`,
  Query: `import {QueryClient} from 'PKG';const c=new QueryClient();c.setQueryData(['key'],globalThis.input+4);globalThis.out=c.getQueryData(['key']);c.clear()`,
  Zustand: `import {createStore} from 'PKG/vanilla';const s=createStore(()=>({n:globalThis.input}));s.setState({n:s.getState().n+4});globalThis.out=s.getState().n`,
  MobX: `import {observable,computed} from 'PKG';const state=observable({n:globalThis.input});globalThis.out=computed(()=>state.n+4).get()`,
  Toolkit: `import {configureStore,createSlice} from 'PKG';const s=createSlice({name:'total',initialState:globalThis.input,reducers:{inc:n=>n+4}});const st=configureStore({reducer:s.reducer});st.dispatch(s.actions.inc());globalThis.out=st.getState()`,
};
async function fixture(name, p) {
  if (name !== "Svelte") return inputs[name].replaceAll("PKG", p);
  const { compile } = await import(p + "/compiler");
  const code = compile("<script>let {n}=$props();</script><b>{n+4}</b>", {
    generate: "client",
    dev: false,
  }).js.code;
  return (
    code.replace("export default function", "function") +
    `\nimport {mount,flushSync} from 'svelte';mount(${code.match(/export default function (\w+)/)[1]},{target:document.body,props:{n:globalThis.input}});flushSync();globalThis.out=+document.querySelector('b').textContent`
  );
}
let failures = 0;
async function attempt(key, fn) {
  try {
    await fn();
  } catch (e) {
    console.log("ERROR", key, String(e).slice(0, 330));
    failures++;
  }
}
for (const [name, paths] of Object.entries({ ...packages, ...background }))
  await attempt(name, () => ref(name, paths, process.cwd()));
for (const [name, [pkg, ...releases]] of Object.entries(versions)) {
  console.log(name);
  releases.push(JSON.parse(read("scale/fresh.json"))[name]);
  for (const [i, version] of releases.entries()) {
    const p = name.toLowerCase() + i;
    assert.equal(
      JSON.parse(read(dir + "/node_modules/" + p + "/package.json")).version,
      version,
    );
    const alias =
      name === "Svelte"
        ? { svelte: p }
        : name === "Effect"
          ? { effect: p }
          : {};
    if (i === 1 || i === 3) {
      await attempt(p, () =>
        ref(
          p,
          name === "Svelte"
            ? [p + "/internal/client", p]
            : [p + (name === "Zustand" ? "/vanilla" : "")],
          dir,
          alias,
        ),
      );
      continue;
    }
    await attempt(p, async () => {
      const cache = out + "/" + p + ".cases.json";
      const code = await fixture(name, p),
        entry = dir + "/fixture.mjs";
      write(entry, code);
      const unmin = await es(code, false, dir, alias);
      const used = Object.entries(unmin.metafile.outputs)
        .flatMap(([, o]) => Object.entries(o.inputs))
        .some(
          ([key, value]) =>
            key.includes("node_modules/" + p + "/") && value.bytesInOutput > 0,
        );
      assert(used, "no emitted target module for " + p);
      const v = await vite({
        configFile: false,
        define,
        logLevel: "silent",
        resolve: { alias },
        build: {
          write: false,
          target: "es2022",
          modulePreload: false,
          rollupOptions: { input: entry },
        },
      });
      assert.equal(v.output.length, 1);
      const chunks = {
        esbuild: text(await es(code, true, dir, alias)),
        SWC: (
          await minify(text(unmin), {
            compress: true,
            mangle: true,
            ecma: 2022,
          })
        ).code,
        Vite: v.output[0].code,
      };
      const group = [];
      for (const [tool, js] of Object.entries(chunks)) {
        const { window: w } = new JSDOM('<body><div id="app"></div></body>', {
          runScripts: "outside-only",
          url: "https://fixture.invalid/",
        });
        try {
          w.input = 6;
          w.eval(js);
          assert.equal(w.out, 10, tool);
        } finally {
          w.close();
        }
        write(out + "/" + p + "-" + tool + ".js", js);
        group.push({ name, version, tool, i, p, bytes: Buffer.byteLength(js) });
      }
      samples.push(...group);
      write(cache, JSON.stringify(group));
    });
  }
}
for (const p of wider)
  await attempt("extra-" + p, () => ref("extra-" + p, [p], dir));
console.log(
  "cases",
  samples.length,
  "extra",
  wider.length,
  "failures",
  failures,
);
write(out + "/cases.json", JSON.stringify({ samples, wider }));
process.exitCode = failures ? 1 : 0;
