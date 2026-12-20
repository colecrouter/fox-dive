import { readFileSync as read } from "node:fs";
import { extract } from "../lab/extract.mjs";
import { detect, merge } from "../lab/detect.mjs";
const file = (name) => read(new URL(name, import.meta.url));
export const cases = JSON.parse(file("../lab/timing.json")).map(
  ({ app, tool, bytes }) => {
    const dir = "../generated/apps/" + app + "/" + tool + "/";
    const chunks = JSON.parse(file(dir + "ok.json")).files.map((f) =>
      file(dir + f).toString(),
    );
    return { app, tool, bytes, chunks };
  },
);
export function js() {
  const db = JSON.parse(file("db.json"), (_, v) =>
    Array.isArray(v) ? new Set(v) : v,
  );
  return (chunks, debug = false) => {
    const obs = merge(chunks.map((c) => extract(c, true)));
    return debug ? obs : detect(obs, db);
  };
}
export async function wasm() {
  const {
    instance: { exports: w },
  } = await WebAssembly.instantiate(file("engine.wasm"), {});
  const db = file("db.json");
  let ptr = w.reserve(db.length);
  new Uint8Array(w.memory.buffer, ptr, db.length).set(db);
  w.load(db.length);
  const enc = new TextEncoder(),
    dec = new TextDecoder();
  return (chunks, debug = false) => {
    w.reset();
    for (const c of chunks) {
      const cap = 3 * c.length;
      ptr = w.reserve(cap);
      const { written } = enc.encodeInto(
        c,
        new Uint8Array(w.memory.buffer, ptr, cap),
      );
      if (w.chunk(written)) throw Error("Oxc parser diagnostic");
    }
    const len = w.finish(debug);
    return JSON.parse(
      dec.decode(new Uint8Array(w.memory.buffer, w.output(), len)),
    );
  };
}
