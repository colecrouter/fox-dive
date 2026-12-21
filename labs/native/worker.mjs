import { engine } from "./engine.mjs";
import { structure } from "../ownership/structure.mjs";
import { store } from "../resilience/store.mjs";
const cache = new Map();
async function file(path) {
  const response = await fetch(chrome.runtime.getURL(path));
  if (!response.ok) throw Error(path);
  return new Uint8Array(await response.arrayBuffer());
}
async function bench({ i, mode }) {
  const start = performance.now();
  if (!cache.has(mode)) {
    const [bytes, db, signals] = await Promise.all([
      file(mode + ".wasm"),
      file("db.bin"),
      file("signals.json"),
    ]);
    cache.set(
      mode,
      await engine(
        bytes,
        db,
        JSON.parse(new TextDecoder().decode(signals)),
        mode === "legacy" ? { store, structure } : null,
      ),
    );
  }
  const ready = performance.now();
  const chunks = JSON.parse(new TextDecoder().decode(await file(i + ".json")));
  const loaded = performance.now();
  const result = cache.get(mode)(chunks);
  return {
    ...result,
    init: ready - start,
    read: loaded - ready,
    total: performance.now() - start,
  };
}
chrome.runtime.onMessage.addListener((req, sender, reply) => {
  bench(req).then(reply, (e) => reply({ error: String(e), stack: e.stack }));
  return true;
});
