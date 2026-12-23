import { engine } from "../../packages/parser/index.mjs";
import { wasm } from "./inventory.mts";
import assert from "node:assert/strict";

export function unpack(bytes: Buffer) {
  const end = bytes.indexOf(0);
  assert(end > 0);
  const pkg = bytes.toString("utf8", 0, end);
  const start = end + 9;
  const n = bytes.readUInt32LE(start - 4);
  const size = start + 4 + 12 * n;
  const width = bytes.length === size + n ? 1 : 2;
  assert.equal(bytes.length, size + n * width);
  const groups = new Map<string, number>();
  for (let i = 0; i < n; i++)
    groups.set(
      bytes.toString("hex", start + i * 12, start + 12 + i * 12),
      bytes.readUIntLE(size + i * width, width),
    );
  return { pkg, groups, db: bytes.subarray(0, size) };
}
export async function scanner(bytes: Buffer) {
  const { pkg, groups, db } = unpack(bytes);
  const scan = await engine(wasm, db, []);
  return (chunks: string[]) => {
    const found = new Set<number>();
    const { hits } = scan(chunks, (name: string, key: string) => {
      if (name === pkg) found.add(groups.get(key)!);
    });
    return { legacy: hits.includes(pkg), votes: found.size, matched: found.size >= 2 };
  };
}
