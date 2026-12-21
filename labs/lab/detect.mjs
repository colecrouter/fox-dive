import { extract } from "./extract.mjs";
import { build } from "esbuild";
export const packages = {
  RxJS: ["rxjs"],
  Effect: ["effect"],
  jQuery: ["jquery"],
  Angular: ["@angular/core"],
  Vue: ["vue"],
  Svelte: ["svelte/internal/client", "svelte"],
  Solid: ["solid-js", "solid1"],
  Query: ["@tanstack/query-core"],
  Zustand: ["zustand/vanilla"],
  MobX: ["mobx"],
  Toolkit: ["@reduxjs/toolkit"],
};
const background = {
  helpers: ["tslib"],
  react: ["react", "react-dom/client"],
  redux: ["redux", "reselect", "immer"],
  signals: ["@solidjs/signals"],
};
const keys = ["strings", "properties", "functions"];
export function merge(parts) {
  return Object.fromEntries(
    [...keys, "shapes"].map((k) => [
      k,
      new Set(parts.flatMap((o) => [...o[k]])),
    ]),
  );
}
export async function reference() {
  const refs = {};
  for (const [name, list] of Object.entries({ ...packages, ...background })) {
    const parts = [];
    for (const p of list)
      for (const minify of [true, false]) {
        const result = await build({
          stdin: {
            contents: 'import * as ref from "' + p + '";globalThis.ref=ref',
            resolveDir: process.cwd(),
          },
          bundle: true,
          write: false,
          target: "es2022",
          minify,
          define: {
            "process.env.NODE_ENV": '"production"',
            ngDevMode: "false",
          },
          legalComments: "none",
        });
        parts.push(extract(result.outputFiles[0].text, true));
      }
    refs[name] = merge(parts);
  }
  const db = {};
  for (const name in packages) {
    db[name] = {};
    for (const k of keys) {
      let unique = refs[name][k];
      for (const other in refs)
        if (other !== name) unique = unique.difference(refs[other][k]);
      db[name][k] = unique;
    }
  }
  return db;
}
export function detect(obs, db) {
  const has = (...names) => names.every((n) => obs.properties.has(n));
  const str = (...names) => names.every((n) => obs.strings.has(n));
  const count = (re) => [...obs.strings].filter((s) => re.test(s)).length;
  const curated = {
    RxJS: str("UnsubscriptionError") && has("unsubscribe", "_finalizers"),
    Effect: count(/^~?effect\//) >= 2,
    jQuery:
      has("jquery", "addBack") &&
      str("jQuery requires a window with a document"),
    Angular:
      has("ɵcmp", "ɵfac") ||
      count(
        /^ng(?:Version|DevMode|InjectableDef|ComponentDef|Zone)|^ng-version|^__ngContext__/,
      ) >= 2,
    Vue:
      has("__v_isRef", "__v_isReactive") &&
      (has("__vue_app__") || str("data-v-app")),
    Svelte: count(/^https:\/\/svelte\.dev\/e\//) >= 2,
    Solid:
      str("solid-proxy", "solid-track") ||
      str("solid.LiveSource", "solid.LiveResumeFrom"),
    Query: has("getQueryCache", "defaultQueryOptions", "setQueryData"),
    Zustand: has("setState", "getState", "getInitialState", "subscribe"),
    MobX: str("mobx administration") && has("mobxGuid"),
    Toolkit: str("RTK_autoBatch") && has("caseReducers", "reducerPath"),
  };
  return Object.keys(packages).map((name) => {
    const hits = keys.map((k) => [...obs[k].intersection(db[name][k])]);
    const [s, p, f] = hits.map((x) => x.length);
    const automatic = f >= 2;
    const rule = curated[name];
    const initial =
      (rule && (f >= 1 || s >= 2 || p >= 6)) || (f >= 5 && (s >= 2 || p >= 6));
    const high =
      initial ||
      (name === "Zustand" && rule && obs.shapes.has("store")) ||
      (name === "Toolkit" &&
        str("rtk-slice-createasyncthunk") &&
        has("caseReducers", "reducerPath") &&
        f >= 2);
    const confidence = automatic ? "high" : high || rule ? "review" : "none";
    return {
      name,
      rule,
      automatic,
      initial,
      high,
      confidence,
      s,
      p,
      f,
      evidence: hits.map((a) => a.slice(0, 5)),
    };
  });
}
