// Recover the original base-key layout from the reviewed reference snapshot.
import { readFileSync as read } from "node:fs";
import { definitions, names, json } from "../../tools/fingerprints/source.mjs";
export function baseline(development = false) {
  const db = read("packages/fingerprints/data/catalog.bin");
  if (development) return db;
  const supported = new Set(
    definitions
      .filter((d) => json(d.dir + "/../technology.json").status === "supported")
      .flatMap(names),
  );
  const parts = [];
  for (let i = 0; i < db.length;) {
    const start = i,
      end = db.indexOf(0, i),
      name = db.toString("utf8", i, end);
    i = end + 1;
    for (let j = 0; j < 3; j++) i += 4 + 12 * db.readUInt32LE(i);
    if (supported.has(name)) parts.push(db.subarray(start, i));
  }
  return Buffer.concat(parts);
}
